const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const rootDirectory = __dirname;
const port = Number(process.env.PORT || 8000);
const maxBodyBytes = 32 * 1024;
const publicFiles = new Set(["app.js", "index.html", "styles.css"]);
const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".md", "text/plain; charset=utf-8"]
]);

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(data));
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    return parsed.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(parsed.hostname) &&
      parsed.port === String(port);
  } catch {
    return false;
  }
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let tooLarge = false;
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      if (tooLarge) return;
      body += chunk;
      if (Buffer.byteLength(body, "utf8") > maxBodyBytes) {
        tooLarge = true;
        body = "";
      }
    });
    request.on("end", () => {
      if (tooLarge) {
        reject(Object.assign(new Error("So‘rov hajmi juda katta."), { statusCode: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error("So‘rov formati noto‘g‘ri."), { statusCode: 400 }));
      }
    });
    request.on("error", reject);
  });
}

function validateChatRequest(body) {
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return "Kamida bitta savol yuboring.";
  }
  if (body.messages.length > 20) {
    return "Suhbat juda uzun. Yangi suhbat boshlang.";
  }
  if (!body.messages.every((message) =>
    message &&
    ["user", "assistant"].includes(message.role) &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.content.length <= 4000
  )) {
    return "Xabar formati noto‘g‘ri yoki xabar juda uzun.";
  }
  if (body.context !== undefined && (typeof body.context !== "string" || body.context.length > 8000)) {
    return "Yo‘riqnoma ma’lumoti noto‘g‘ri.";
  }
  return null;
}

async function handleChat(request, response) {
  if (!process.env.OPENAI_API_KEY) {
    sendJson(response, 503, {
      error: "AI hali sozlanmagan. README.md dagi ko‘rsatma orqali OPENAI_API_KEY ni kiriting va serverni qayta ishga tushiring."
    });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    if (!response.destroyed) {
      sendJson(response, error.statusCode || 400, { error: error.message });
    }
    return;
  }

  const validationError = validateChatRequest(body);
  if (validationError) {
    sendJson(response, 400, { error: validationError });
    return;
  }

  const context = body.context?.trim()
    ? `\n\nTegishli saytdagi yo‘riqnoma:\n${body.context.trim()}`
    : "";
  const instructions = [
    "Siz o‘zbek tilida gapiradigan, foydalanuvchiga sodda va muloyim yordam beradigan AI yordamchisiz.",
    "Foydalanuvchi istalgan mavzuda so‘rashi mumkin; savolni tushunib, bevosita va foydali javob bering.",
    "O‘zbekiston davlat hujjatlari haqidagi savollarda mavjud kontekstdan foydalaning, lekin joriy talab, to‘lov, muddat yoki qonun bandlarini to‘qib chiqarmang. Ular o‘zgarishi mumkinligini aytib, my.gov.uz yoki vakolatli idorada tekshirishni tavsiya qiling.",
    "Savol noaniq bo‘lsa, qisqa aniqlashtiruvchi savol bering. Keraksiz shaxsiy ma’lumot yoki parol/API kalit so‘ramang.",
    "Javobni oddiy matnda yozing; markdown ishlatish mumkin."
  ].join(" ");

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        input: [
          { role: "system", content: `${instructions}${context}` },
          ...body.messages.map(({ role, content }) => ({ role, content }))
        ],
        max_output_tokens: 900
      })
    });

    if (!upstream.ok) {
      console.error(`OpenAI API returned HTTP ${upstream.status}.`);
      sendJson(response, 502, { error: "AI xizmati hozir javob bera olmadi. API sozlamasi va hisob holatini tekshirib, qayta urinib ko‘ring." });
      return;
    }

    const result = await upstream.json();
    const answer = result.output_text || result.output
      ?.flatMap((item) => item.content || [])
      .filter((item) => item.type === "output_text")
      .map((item) => item.text)
      .join("\n");

    if (typeof answer !== "string" || !answer.trim()) {
      console.error("OpenAI API response contained no text output.");
      sendJson(response, 502, { error: "AI javobi bo‘sh keldi. Iltimos, qayta urinib ko‘ring." });
      return;
    }

    sendJson(response, 200, { answer: answer.trim() });
  } catch (error) {
    console.error(`AI request failed: ${error.name}`);
    sendJson(response, 502, { error: "AI xizmatiga ulanib bo‘lmadi. Internet aloqasini tekshirib, qayta urinib ko‘ring." });
  }
}

function serveStatic(request, response, pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    sendJson(response, 400, { error: "Manzil formati noto‘g‘ri." });
    return;
  }

  const requestedPath = path.resolve(rootDirectory, `.${decodedPath === "/" ? "/index.html" : decodedPath}`);
  const relativePath = path.relative(rootDirectory, requestedPath);
  if (relativePath.startsWith("..") || path.isAbsolute(relativePath) || !publicFiles.has(relativePath)) {
    sendJson(response, 403, { error: "Bu faylga ruxsat yo‘q." });
    return;
  }

  fs.stat(requestedPath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Sahifa topilmadi.");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes.get(path.extname(requestedPath)) || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    fs.createReadStream(requestedPath).pipe(response);
  });
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, "http://127.0.0.1");

  if (requestUrl.pathname === "/api/status" && request.method === "GET") {
    sendJson(response, 200, { configured: Boolean(process.env.OPENAI_API_KEY) });
    return;
  }
  if (requestUrl.pathname === "/api/chat" && request.method === "POST") {
    if (!isAllowedOrigin(request.headers.origin)) {
      sendJson(response, 403, { error: "Bu manbadan so‘rov yuborishga ruxsat berilmagan." });
      return;
    }
    void handleChat(request, response);
    return;
  }
  if (requestUrl.pathname.startsWith("/api/")) {
    sendJson(response, 404, { error: "API manzili topilmadi." });
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }
  serveStatic(request, response, requestUrl.pathname);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Hujjat Yo‘riqchi: http://localhost:${port}`);
  if (!process.env.OPENAI_API_KEY) {
    console.log("AI sozlanmagan. OPENAI_API_KEY muhit o‘zgaruvchisini o‘rnating.");
  }
});
