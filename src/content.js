export const dictionary = {
  title: ['Piramit Travel — Sayohat agentligi', 'Piramit Travel — Туристическое агентство'],
  home: ['Bosh sahifa', 'Главная'],
  about: ['Biz haqimizda', 'О нас'],
  tours: ['Yo‘nalishlar', 'Направления'],
  services: ['Xizmatlar', 'Услуги'],
  contact: ['Bog‘lanish', 'Связаться'],
  hero: ['Orzuingizdagi sayohat shu yerdan boshlanadi', 'Путешествие вашей мечты начинается здесь'],
  discover: ['Turlarni ko‘rish', 'Смотреть туры'],
  scroll: ['Pastga suring', 'Листайте вниз'],
  sound: ['Ovoz', 'Звук'],
  world: ['Dunyoni', 'Откройте'],
  explore: ['kashf eting', 'мир с нами'],
  company: [
    'Piramit Travel — Toshkentdagi sayohat agentligi. Istanbul ko‘chalaridan Maldiv orollarigacha sizga mos yo‘nalish, parvoz va mehmonxonani birga tanlaymiz.',
    'Piramit Travel — туристическое агентство в Ташкенте. От улиц Стамбула до Мальдивских островов — вместе подберём маршрут, перелёт и отель под ваш бюджет.',
  ],
  popular: ['Mashhur', 'Популярные'],
  origin: ['Toshkentdan parvozlar', 'Вылеты из Ташкента'],
  previous: ['Oldingi yo‘nalish', 'Предыдущее направление'],
  next: ['Keyingi yo‘nalish', 'Следующее направление'],
  video: ['Harbin turini ko‘rish', 'Смотреть тур в Харбин'],
  planning: ['Sayohatga tayyorgarlik', 'Подготовка к путешествию'],
  consultation: ['Maslahat olish', 'Консультация'],
  question: ['Qayerga', 'Куда'],
  fly: ['uchamiz?', 'летим?'],
  location: ['Toshkent, Bobur ko‘chasi, 44B', 'Ташкент, ул. Бабура, 44B'],
  office: ['Ofis', 'Офис'],
  channels: ['Ijtimoiy tarmoqlar', 'Социальные сети'],
  top: ['Yuqoriga', 'Наверх'],
  date: ['Uchish sanasi', 'Дата вылета'],
  people: ['Sayohatchilar', 'Туристы'],
  less: ['Bir kishi kam', 'Убрать туриста'],
  more: ['Bir kishi ko‘p', 'Добавить туриста'],
  send: ['Telegram’da yozish', 'Написать в Telegram'],
  hint: [
    'Narx va bo‘sh joylarni bilish uchun Telegram’da tayyor xabarni yuboring.',
    'Для уточнения цены и наличия мест отправьте готовое сообщение в Telegram.',
  ],
  close: ['Yopish', 'Закрыть'],
  menu: ['Menyu', 'Меню'],
  language: ['Til', 'Язык'],
  credit: ['3D model', '3D-модель'],
}

export const destinations = [
  {
    image: 'istanbul',
    code: 'IST',
    city: ['Istanbul', 'Стамбул'],
    country: ['Turkiya', 'Турция'],
    story: [
      'Tongni Bosfor bo‘yida kutib oling. Sultonahmad maydonidan Galata minorasigacha sayr qiling va oqshomda kemadan ikki qit’a chiroqlarini tomosha qiling.',
      'Встретьте утро у Босфора. Прогуляйтесь от площади Султанахмет до Галатской башни, а вечером полюбуйтесь огнями двух континентов с борта парома.',
    ],
  },
  {
    image: 'maldives',
    code: 'MLE',
    city: ['Maldiv orollari', 'Мальдивы'],
    country: ['Maldiv Respublikasi', 'Мальдивская Республика'],
    story: [
      'Oq qumli sohil yoki suv ustidagi villa tanlang. Kunduzi marjon riflarida suzing, quyosh botganda esa Hind okeani bo‘ylab qayiqda sayr qiling.',
      'Выберите виллу на белоснежном пляже или над водой. Днём исследуйте коралловый риф с маской, а на закате отправьтесь на морскую прогулку.',
    ],
  },
  {
    image: 'dubai',
    code: 'DXB',
    city: ['Dubay', 'Дубай'],
    country: ['BAA', 'ОАЭ'],
    story: [
      'Jumayra sohilida dam oling, Burj Xalifadan shaharni kuzating yoki sahroda quyosh botishini kutib oling. Oilaviy dam olish uchun ham dastur tanlaymiz.',
      'Отдохните на пляже Джумейра, взгляните на город с Бурдж-Халифы или встретьте закат в пустыне. Для поездки с детьми подберём семейную программу.',
    ],
  },
  {
    image: 'phuket',
    code: 'HKT',
    city: ['Pxuket', 'Пхукет'],
    country: ['Tailand', 'Таиланд'],
    story: [
      'Andaman dengizidagi orollarni qayiqda aylaning. Sokin plyajlar, eski shahar ko‘chalari va tungi bozorlar orasidan o‘z marshrutingizni tuzing.',
      'Исследуйте острова Андаманского моря на лодке. Составьте свой маршрут по тихим пляжам, улочкам старого города и ночным рынкам.',
    ],
  },
  {
    image: 'giza',
    code: 'CAI',
    city: ['Qohira', 'Каир'],
    country: ['Misr', 'Египет'],
    story: [
      'Giza ehromlari va Sfinksni yaqindan ko‘ring. Eski Qohiradagi bozorlarni aylanib, kechqurun Nil bo‘yida sayr qiling.',
      'Увидьте пирамиды Гизы и Сфинкса вблизи. Загляните на рынки старого Каира и завершите день прогулкой по набережной Нила.',
    ],
  },
  {
    image: 'harbin',
    code: 'HRB',
    city: ['Harbin', 'Харбин'],
    country: ['Xitoy', 'Китай'],
    story: [
      'Pekindan Harbinning muz saroylarigacha davom etadigan 8 kunlik qishki sayohat. Yabulida chang‘i uching va Snow Village qishlog‘ida qorli manzaralardan bahramand bo‘ling.',
      'Зимнее путешествие на 8 дней от Пекина до ледовых дворцов Харбина. Покатайтесь на лыжах в Ябули и прогуляйтесь по заснеженной деревне Snow Village.',
    ],
  },
]

export const services = [
  {
    name: ['Tur paketlari', 'Пакетные туры'],
    detail: [
      'Sana va budjetingizga qarab parvoz, mehmonxona, transfer va ekskursiyalarni bir safarga jamlaymiz. Har bir taklif narxiga nimalar kirishini oldindan tushuntiramiz.',
      'Подберём перелёт, отель, трансфер и экскурсии под ваши даты и бюджет. Заранее расскажем, что входит в стоимость каждого тура.',
    ],
  },
  {
    name: ['Aviachiptalar', 'Авиабилеты'],
    detail: [
      'To‘g‘ridan to‘g‘ri va boshqa aeroport orqali uchadigan reyslarni solishtiramiz. Bagaj, uchish vaqti va tarif shartlarini hisobga olib chipta tanlaymiz.',
      'Сравним прямые рейсы и перелёты с пересадками. Поможем выбрать билет с учётом багажа, времени в пути и условий тарифа.',
    ],
  },
  {
    name: ['Mehmonxonalar', 'Бронирование отелей'],
    detail: [
      'Sohilga yaqin dam olish maskani yoki shahar markazidagi mehmonxona izlayapsizmi? Joylashuv, xona turi va ovqatlanish bo‘yicha mos variantlarni topamiz.',
      'Курорт у моря или отель в центре города? Предложим варианты по расположению, категории номера и типу питания.',
    ],
  },
  {
    name: ['Viza bo‘yicha yordam', 'Визовая поддержка'],
    detail: [
      'Tanlagan yo‘nalishingiz uchun zarur hujjatlarni aniqlash va arizani tayyorlashga ko‘maklashamiz.',
      'Поможем уточнить список документов для вашей поездки и подготовить заявление на визу.',
    ],
  },
]

export const manager = 'https://t.me/Piramit_Travel8'
export const reel = 'https://www.instagram.com/piramittravel/reel/Dg2mK2Govh9/'
