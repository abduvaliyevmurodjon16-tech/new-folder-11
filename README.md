# Hujjat Yo‘riqchi

O‘zbek tilidagi, davlat hujjatlarini olish jarayonini bosqichma-bosqich tushuntiruvchi oddiy web-ilova.

## Ishga tushirish

AI chat va backend uchun Node.js 18+ kerak. API kalitini hech qachon `app.js`, `index.html` yoki repozitoriyga yozmang.

PowerShell oynasida loyiha papkasiga o‘ting va OpenAI API kalitini muhit o‘zgaruvchisiga kiriting:

```powershell
$env:OPENAI_API_KEY = "o'zingizning_api_kalitingiz"
node .\server.js
```

So‘ng `http://localhost:8000` manzilini brauzerda oching. Kalit sozlanmagan bo‘lsa, sayt ochiladi, lekin AI savollarga javob bera olmaydi. OpenAI API ishlatish uchun API hisobi va to‘lov talab qilinishi mumkin. Modelni o‘zgartirish uchun `OPENAI_MODEL` muhit o‘zgaruvchisidan foydalaning.

API kalitini OpenAI hisobingizdagi [API keys sahifasidan](https://platform.openai.com/api-keys) yarating. Kalitni chat oynasiga yozmang va hech kim bilan ulashmang.

Faqat yo‘riqnomalarni ko‘rish uchun `index.html` faylini brauzerda ochish mumkin; AI chat `server.js` orqali ishlaydi.

## Yo‘riqnomalarni yangilash

`app.js` faylidagi `guides` ro‘yxatiga xizmat qo‘shish yoki mavjud yo‘riqnomani tahrirlash mumkin. Davlat xizmatlari talablari, to‘lovlari va muddatlari o‘zgarishi mumkin; matnlarni ommaga taqdim etishdan oldin rasmiy manbalar bilan tekshiring.

Hozirgi ro‘yxatda ID-karta, pasport, tug‘ilganlik va nikoh hujjatlari hamda ularning dublikatlari, oilaviy holat, ism-familiya o‘zgarishi, vafot qaydi, manzil, sudlanganlik, daromad, kadastr, avtomobil, pensiya va haydovchilikka oid yo‘riqnomalar bor.

Saytdagi chat OpenAI Responses API orqali erkin savollarga AI javobi beradi, suhbatning so‘nggi xabarlarini kontekst sifatida yuboradi va mos kelsa saytdagi tegishli yo‘riqnomani ham qo‘shadi. API so‘rovlari brauzerdan emas, serverdan yuboriladi; maxfiy API kaliti sahifaga chiqarilmaydi. To‘lov, muddat va rasmiy talablarni davlat portalidan tekshirish kerak.

Qidiruv mavjud yo‘riqnomalarning nomi, tavsifi va qadamlarini tekshiradi. Mos yo‘riqnoma topilmasa, umumiy ariza topshirish qadamlarini hamda rasmiy portalga havolani ko‘rsatadi.
