# Piramit Travel

**Piramit Travel.html** faylini Chrome yoki Edge brauzerida oching. Dizayn, samolyot, rasmlar, shriftlar va ovoz internetsiz ishlaydi. Instagram, Telegram va xarita havolalari internet talab qiladi.

## Loyihani ishga tushirish

Loyiha Node.js 24 va npm 11 bilan sinovdan o‘tdi. Yangi kompyuterda loyiha papkasidan quyidagi buyruqlarni bajaring.

```sh
npm ci
npm run dev
```

Lokal manzil [127.0.0.1:5173](http://127.0.0.1:5173). Asosiy manzil sifatida domenning ildiz papkasi ko‘zda tutilgan.

| Buyruq | Natija |
| --- | --- |
| `npm run build` | Hosting uchun optimallashtirilgan `dist/` papkasi |
| `npm run preview` | Yig‘ilgan saytni mahalliy HTTP serverda tekshirish |
| `npm run standalone` | `dist/` va alohida ochiladigan `Piramit Travel.html` faylini qayta yaratish |
| `npm test` | Ishlab turgan lokal serverdagi saytni Chrome’da sinash |
| `npm test -- --offline` | Alohida HTML faylini tarmoqsiz sinash |
| `npm run poster` | Lokal serverdagi 3D modeldan WebGL ishlamaydigan qurilmalar uchun rasm olish |

Test va zaxira rasm yaratish uchun kompyuterda Google Chrome o‘rnatilgan bo‘lishi kerak. Testlar Telegram havolasini ochishni taqlid qiladi. Hech kimga xabar jo‘natilmaydi. Ekran rasmlari `.work/` ichiga saqlanadi.

## Kontent va aloqa

- `src/content.js` ichida o‘zbekcha va ruscha matnlar, tur tavsiflari, xizmatlar, menejer va video havolalari bor. Narxlar va mavjud joylarni agentdan aniqlash kerak. Yo‘nalishlar va manzil tavsiflari sayohat g‘oyalari sifatida berilgan.
- Tur oynasi sana va odamlar sonidan Telegram uchun xabar tayyorlaydi. Foydalanuvchi xabarni o‘zi yuboradi. Sayt arizalarni saqlamaydi, avtomatik bron qilmaydi va to‘lov qabul qilmaydi.
- `src/travel.js` galereya, so‘rov shakli va aloqa bo‘limini boshqaradi. Telefon va ofis o‘zgarsa, shu faylni tekshiring. Asosiy ijtimoiy havolalar `index.html` ichida ham bor.
- `src/flight.js` samolyot harakati va kamerani boshqaradi. `src/jet.js`, `src/jet.vert` va `src/jet.frag` ranglar, chiziqlar, chiroqlar va akslarni hosil qiladi. Grafik tezlatkich bo‘lmasa `public/images/jet.webp` ko‘rinadi.
- `public/images/piramit-travel.png` foydalanuvchi bergan asl rasm. `public/mark.svg` kichik o‘lcham va samolyot dumiga moslab qayta chizilgan belgi.
- `src/sound.js` Web Audio orqali shamol va past ohanglarni hosil qiladi. Ovoz faqat tugma bosilganda boshlanadi.

## Manbalar

Aloqa ma’lumotlari [Piramit Travel sayti](https://piramittravel.uz/) va [Instagram profili](https://www.instagram.com/piramittravel/) asosida yozildi. Harbin sayohati [agentlik videosi](https://www.instagram.com/piramittravel/reel/Dg2mK2Govh9/) asosida tavsiflandi. So‘rov tugmasi [Telegram kanalida](https://t.me/s/PIRAMMITTRAVEL) telefon raqamiga biriktirilgan [menejerga](https://t.me/Piramit_Travel8) yo‘naltiradi. Agentlik video va rasmlarining nusxalari joylanmagan.

[SPYLT namunasi](https://prince-elie.github.io/Spylt-awward-clone/) katta sarlavhalar, aylantirish bilan boshqariladigan sahnalar va gorizontal galereya uchun vizual yo‘nalish berdi.

A320 modeli [amvlab](https://github.com/amvlab/aircraft-models) muallifligida [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) bilan tarqatilgan. Modelga maxsus qora va oltin dizayn, yorug‘lik va animatsiya qo‘shildi. Litsenziya `public/3d/LICENSE.txt` ichida. Three.js va shriftlar litsenziyalari `public/licenses/` ichida.

Fon va yo‘nalishlar uchun tasvirlar maxsus yaratilgan. Ular mehmonxona yoki paketdagi xizmatni tasdiqlovchi fotosuratlar emas. [Tasvirlar ro‘yxati va yaratish matnlari](ASSETS.md).