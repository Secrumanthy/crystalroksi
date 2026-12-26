// =========================================================================
// ПОДБОРКА ФОТОГРАФИЙ СФИНКСОВ И ТИПОВ ПОКРОВА (PEXELS CDN)
// =========================================================================
const SPHYNX_PHOTOS = {
  heroMain: 'https://images.pexels.com/photos/7085477/pexels-photo-7085477.jpeg?auto=compress&cs=tinysrgb&w=1000',
  heroFloat: 'https://images.pexels.com/photos/3218843/pexels-photo-3218843.jpeg?auto=compress&cs=tinysrgb&w=700',

  // Карточки блока «О породе» (горизонтальные 3:2 кадры с чистым светом и акцентом на сюжет каждой карточки)
  breedEyes: 'https://images.pexels.com/photos/34574282/pexels-photo-34574282.jpeg?auto=compress&cs=tinysrgb&w=1000',
  breedBlanket: 'https://images.pexels.com/photos/35537068/pexels-photo-35537068.jpeg?auto=compress&cs=tinysrgb&w=1000',
  breedPlayful: 'https://images.pexels.com/photos/33000548/pexels-photo-33000548.jpeg?auto=compress&cs=tinysrgb&w=1000',
  breedCompany: 'https://images.pexels.com/photos/17685048/pexels-photo-17685048.jpeg?auto=compress&cs=tinysrgb&w=1000',

  // 4 типа покрова
  coatNaked: 'https://images.pexels.com/photos/3218840/pexels-photo-3218840.jpeg?auto=compress&cs=tinysrgb&w=1000',
  coatVelour: 'https://images.pexels.com/photos/6218986/pexels-photo-6218986.jpeg?auto=compress&cs=tinysrgb&w=1000',
  coatFlock: 'https://images.pexels.com/photos/8079455/pexels-photo-8079455.jpeg?auto=compress&cs=tinysrgb&w=1000',
  coatBrush: 'https://images.pexels.com/photos/13712941/pexels-photo-13712941.jpeg?auto=compress&cs=tinysrgb&w=1000',

  // Котята, производители, ветераны и видео
  kitten1: 'https://images.pexels.com/photos/3218843/pexels-photo-3218843.jpeg?auto=compress&cs=tinysrgb&w=900',
  kitten2: 'https://images.pexels.com/photos/6218986/pexels-photo-6218986.jpeg?auto=compress&cs=tinysrgb&w=900',
  kitten3: 'https://images.pexels.com/photos/3210053/pexels-photo-3210053.jpeg?auto=compress&cs=tinysrgb&w=900',

  breederKukla: 'https://images.pexels.com/photos/9313904/pexels-photo-9313904.jpeg?auto=compress&cs=tinysrgb&w=900',
  breederTsar: 'https://images.pexels.com/photos/7085478/pexels-photo-7085478.jpeg?auto=compress&cs=tinysrgb&w=900',
  breederGotika: 'https://images.pexels.com/photos/3472158/pexels-photo-3472158.jpeg?auto=compress&cs=tinysrgb&w=900',
  breederDaryana: 'https://images.pexels.com/photos/9973270/pexels-photo-9973270.jpeg?auto=compress&cs=tinysrgb&w=900',

  retiredEtalon: 'https://images.pexels.com/photos/10326363/pexels-photo-10326363.jpeg?auto=compress&cs=tinysrgb&w=900',
  retiredEseniya: 'https://images.pexels.com/photos/3224677/pexels-photo-3224677.jpeg?auto=compress&cs=tinysrgb&w=900',
  retiredJuliana: 'https://images.pexels.com/photos/5372484/pexels-photo-5372484.jpeg?auto=compress&cs=tinysrgb&w=900',
  retiredCordial: 'https://images.pexels.com/photos/7085477/pexels-photo-7085477.jpeg?auto=compress&cs=tinysrgb&w=900'
};

// =========================================================================
// ДАННЫЕ ПИТОМНИКА EMERALD ROKSI (CRYSTAL ROKSI)
// =========================================================================
const COAT_TYPES = [
  {
    id: 'naked',
    name: 'Голые',
    alias: '«Резиновые» / «пластилиновые»',
    code: 'DSX Naked',
    photo: SPHYNX_PHOTOS.coatNaked,
    desc: 'Абсолютно бесшёрстные кошки с горячей, эластичной, бархатистой кожей и выразительными складочками. Обычно «резиновые» котята рождаются бесшёрстными. Обожают спать под одеялом и чувствовать тепло человека.',
    care: 'Купание мягким шампунем раз в 1–2 недели или протирание влажными салфетками без спирта, защита от прямого солнца.'
  },
  {
    id: 'velour',
    name: 'Велюр',
    alias: 'Нежный микро-ворс 2–3 мм',
    code: 'DSX Velour',
    photo: SPHYNX_PHOTOS.coatVelour,
    desc: 'Кожа покрыта мягкими, чуть более длинными волосками (2–3 мм), напоминающими нежный бархат. С возрастом этот нежный пушок может выпадать, и велюровые сфинксы «раздеваются» до полностью голого состояния.',
    care: 'Минимальный уход за кожей, регулярная чистка ушек и аккуратное подстригание когтей.'
  },
  {
    id: 'flock',
    name: 'Флок',
    alias: 'Эффект опушённости персика',
    code: 'DSX Flock',
    photo: SPHYNX_PHOTOS.coatFlock,
    desc: 'Кожа покрыта очень короткими мягкими волосками, которые напоминают опушённость спелого персика. Визуально кошка кажется почти голой, а на ощупь — невероятно мягкой, словно тёплая замша.',
    care: 'Периодическое купание тёплой водой и уютная лежанка без сквозняков.'
  },
  {
    id: 'brush',
    name: 'Браш',
    alias: 'От англ. «brush» — щётка, щетинистый',
    code: 'DSX Brush',
    photo: SPHYNX_PHOTOS.coatBrush,
    desc: 'Кошки с мягкой или слегка извитой шерстью. Брашевые сфинксы могут периодически «одеваться» и «раздеваться», сохраняя при этом тот же «целовательный», человекоориентированный характер донского сфинкса.',
    care: 'Не требуют частого мытья, как полностью голые сфинксы, при этом сохраняют высокий температурный обмен породы.'
  }
];

const BREED_STORY_CARDS = [
  {
    num: '01',
    tag: 'Облик и взгляд',
    icon: 'ph-sparkle',
    title: 'Инопланетный взгляд и грация статуэтки',
    photo: SPHYNX_PHOTOS.breedEyes,
    photoAlt: 'Крупный план выразительных голубых глаз донского сфинкса',
    text: 'Существует версия, что сфинксы — это инопланетные пришельцы, и, по-моему, это совершенно не удивительно. Если долго глядеть в эти глаза, можно увидеть в них целую вселенную. Некоторые уверены, что сфинкс — родом из Древнего Египта: хоть исторически к котам это не имеет отношения, своей изящностью они действительно напоминают древние статуэтки — настолько это мистические и таинственные животные.'
  },
  {
    num: '02',
    tag: 'Быт и семья',
    icon: 'ph-house-line',
    title: 'Чувствуют настроение и спят под одеялом',
    photo: SPHYNX_PHOTOS.breedBlanket,
    photoAlt: 'Спокойный сфинкс отдыхает на светлой кровати у солнечного окна',
    text: 'Они тонко чувствуют настрой хозяина: если вы готовы поиграть — поддержат любую затею, если заняты — найдут себе дело сами. Ночью любят забираться под одеяло и класть голову на подушку, словно человек. Питомцы не кусаются и не царапаются, отлично подходят семьям с маленькими детьми, не пугливы, стойко переносят водные процедуры, стрижку когтей и походы к ветеринару, с удовольствием принимают похвалу и любят позировать перед гостями.'
  },
  {
    num: '03',
    tag: 'Характер',
    icon: 'ph-heart',
    title: '«Целовательные» коты: от непоседы к мудрости',
    photo: SPHYNX_PHOTOS.breedPlayful,
    photoAlt: 'Сфинкс на руках, уютно укутанный в тёплый плед',
    text: 'В младенчестве, познавая мир, донской сфинкс — это комок бесконечной энергии: носится по квартире, запрыгивает на самые высокие шкафы и пролезает в самые дальние и тесные углы. С возрастом котик приобретает мудрую степенность и рассудительность. Их часто называют «целовательными» котами — они нежно выражают любовь, «бодаются», подставляют голову и пузико для ласк.'
  },
  {
    num: '04',
    tag: 'Важно знать',
    icon: 'ph-users-three',
    title: 'Человекоориентированность и компания',
    photo: SPHYNX_PHOTOS.breedCompany,
    photoAlt: 'Два донских сфинкса отдыхают рядом друг с другом',
    text: 'Донские кошки — социальные, очень тактильные животные, которые живут в контакте с человеком. Но в этом и их слабость: они трудно переносят длительное одиночество. Если ваш жизненный уклад предполагает регулярные долгие командировки, стоит подумать о другой породе — или завести Дончаку напарника по играм. Миролюбивый характер позволит ему легко сдружиться и с другим котом, и с небольшой собакой.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'С какими документами переезжает котёнок?',
    a: 'Переезд возможен после полной вакцинации, карантина и актировки в клубе «РосКош» (система WCF). Вместе с малышом передаются метрика WCF, ветеринарный паспорт с отметками о прививках и рекомендации по уходу.'
  },
  {
    q: 'Возможна ли бережная доставка по России и Европе?',
    a: 'Да. Выпускники питомника живут не только в Калининградской области, но и в Москве, Сочи, Краснодарском крае, Улан-Удэ, Петропавловске-Камчатском, Таллине и Шауляе. Помогаем организовать проверенную авиа- или автодоставку.'
  },
  {
    q: 'Как ухаживать за кожей донского сфинкса?',
    a: 'Полностью голых сфинксов достаточно купать мягким шампунем раз в 1–2 недели или протирать салфетками без спирта, а также защищать от прямого палящего солнца. Велюр, флок и браш требуют ещё меньше водных процедур.'
  },
  {
    q: 'Как сфинксы уживаются с детьми и другими животными?',
    a: 'Отлично. Котята растут в домашней атмосфере, приучены к рукам, не проявляют агрессии и обожают общение. Поскольку порода очень человекоориентирована и не любит долгого одиночества, компания второго питомца только приветствуется.'
  },
  {
    q: 'Как происходит резервирование котёнка?',
    a: 'После знакомства с малышом (лично в г. Гурьевске или по видеосвязи) мы закрепляем за вами выбранного котёнка. До момента переезда вы регулярно получаете фото и видео его взросления.'
  },
  {
    q: 'Как проходит адаптация в новом доме?',
    a: 'Все котята приучены к лотку, когтеточке и сбалансированному питанию. Первые 2–3 дня малышу важно тепло, спокойный голос и привычный наполнитель — мы остаёмся на связи и подсказываем на каждом этапе.'
  }
];

// Отзывы владельцев реальных выпускников для блока «Приветы из дома»
const HOME_GREETINGS = [
  {
    id: 'g1',
    petName: 'Ophelia',
    city: 'г. Москва',
    year: 'Выпускница 2025',
    coat: 'Голубой биколор · DSX a 03',
    owner: 'Анна К.',
    photo: SPHYNX_PHOTOS.retiredEseniya,
    text: 'Офелия приехала к нам в Москву абсолютно спокойной и ласковой — в первый же вечер залезла под одеяло и замурчала. С лотком и когтеточкой ни одной промашки, а Оксана всегда на связи и подсказывает по любым мелочам.'
  },
  {
    id: 'g2',
    petName: 'Diamond',
    city: 'г. Сочи',
    year: 'Выпускник 2024',
    coat: 'Голубой · DSX a',
    owner: 'Дмитрий и Елена',
    photo: SPHYNX_PHOTOS.retiredEtalon,
    text: 'Очень переживали за переезд из Калининграда в Сочи, но доставка прошла идеально. Даймонд — настоящий член семьи: обожает детей, ни разу не выпустил когти и встречает у двери лучше любой собаки.'
  },
  {
    id: 'g3',
    petName: 'Baby',
    city: 'г. Петропавловск-Камчатский',
    year: 'Выпускница 2023',
    coat: 'Голубой с белым · DSX a 09',
    owner: 'Марина С.',
    photo: SPHYNX_PHOTOS.kitten1,
    text: 'Наша малышка пролетела через всю страну и покорила всех с первой минуты! Невероятно умная, горячая на ощупь и «целовательная». Спасибо Оксане за грамотное выращивание и подробнейшую памятку по уходу.'
  },
  {
    id: 'g4',
    petName: 'Fayaks',
    city: 'г. Таллин, Эстония',
    year: 'Выпускник 2024',
    coat: 'Голубой с белым · DSX a 09',
    owner: 'Кристина М.',
    photo: SPHYNX_PHOTOS.breederTsar,
    text: 'Долго искали питомник с документами WCF и живыми отзывами. Файакс вырос в роскошного, грациозного кота с инопланетными глазами — обожает гостей, позирует на камеру и спокойно переносит купание.'
  },
  {
    id: 'g5',
    petName: 'Hector',
    city: 'г. Светлогорск',
    year: 'Выпускник 2024',
    coat: 'Голубой · DSX a',
    owner: 'Сергей В.',
    photo: SPHYNX_PHOTOS.coatNaked,
    text: 'Приезжали знакомиться в Гурьевск лично — в доме чистота, тепло, котята ухоженные и ручные. Гектор сразу выбрал меня на руки. С тех пор спит исключительно на подушке рядом.'
  },
  {
    id: 'g6',
    petName: 'Chantal',
    city: 'г. Улан-Удэ',
    year: 'Выпускница 2023',
    coat: 'Голубой с белым · DSX a 09',
    owner: 'Ольга Т.',
    photo: SPHYNX_PHOTOS.coatVelour,
    text: 'Шанталь мгновенно подружилась с нашим вторым котом — теперь неразлучны. Кожа бархатная, характер золотой. Очень рады, что доверились именно питомнику Emerald Roksi.'
  }
];

const state = {
  faq: FAQ_ITEMS,
  reviews: HOME_GREETINGS,
  mode: 'site',
  page: 'home',
  adminTab: 'kittens',
  activeCoatId: 'naked',
  activeTimelineYear: '2024',
  openShowStories: {},
  activeMapCity: 'kaliningrad',
  hoveredMapCity: null,
  openFaq: 0,
  kittenFilter: 'all',
  archiveSearch: '',
  archiveYear: 'all',

  settings: {
    heroPhoto: '',
    portraitPhoto: '',
    certPhoto: '',
    quote: '«Красота — это понятие многозначное… Кто-то считает, что человек красив своей внешностью. Для других красота выражается в поступках людей, их идеях, целях, в благородстве души. Животным не дано понимать, что такое собственная красота. Оценить и подметить её сможет только человек…»',
    tagline: 'Донской сфинкс — это тепло кожи, интеллект и преданность, которые чувствуешь с первого прикосновения.',
    breeder: 'Оксана Бойко',
    phone: '8 909 777 50 26',
    telegram: '+79097775026',
    email: 'Oksana.boyko.81@mail.ru',
    city: 'Россия, Калининградская область, г. Гурьевск',
    club: 'WCF · РОО ФК «РосКош» (г. Москва)',
    welcomeText: 'Питомник донских сфинксов Emerald Roksi (Crystal Roksi). Заводчик Оксана Бойко. Наши котята растут в семье, в атмосфере ласки и тепла, переезжают в новый дом с метрикой WCF и прививками по возрасту.'
  },

  kittens: [
    {
      id: 'k1',
      name: 'Елисей Emerald Roksi',
      gender: 'Кот (1.0)',
      birthDate: '14.10.2026',
      dsx: 'DSX 1.0 a 09',
      colorPlain: 'Голубой с белым (биколор)',
      coat: 'Голый',
      mother: 'Kykla NatalyDon (окрас n)',
      father: 'Etalon Emerald Roksi (окрас a)',
      status: 'Свободен',
      photo: SPHYNX_PHOTOS.kitten1,
      note: 'Очень ласковый, ручной мальчик с выразительными миндалевидными глазами и мягкими складочками. Первый бежит встречать у двери и засыпает на плече.'
    },
    {
      id: 'k2',
      name: 'Есения Младшая Emerald Roksi',
      gender: 'Кошка (0.1)',
      birthDate: '14.10.2026',
      dsx: 'DSX 0.1 g',
      colorPlain: 'Голубо-кремовая черепаха',
      coat: 'Велюр',
      mother: 'Kykla NatalyDon (окрас n)',
      father: 'Etalon Emerald Roksi (окрас a)',
      status: 'Свободен',
      photo: SPHYNX_PHOTOS.kitten2,
      note: 'Изящная девочка с нежным персиковым напылением велюра и аристократичной осанкой античной статуэтки. Любит тихие игры и тепло.'
    },
    {
      id: 'k3',
      name: 'Ерофей Emerald Roksi',
      gender: 'Кот (1.0)',
      birthDate: '14.10.2026',
      dsx: 'DSX 1.0 e',
      colorPlain: 'Кремовый',
      coat: 'Флок',
      mother: 'Kykla NatalyDon (окрас n)',
      father: 'Etalon Emerald Roksi (окрас a)',
      status: 'Резерв',
      photo: SPHYNX_PHOTOS.kitten3,
      note: 'Тёплый кремовый окрас, спокойный и рассудительный характер. Готовится к переезду после полной вакцинации и актировки в клубе.'
    }
  ],

  breeders: [
    {
      name: 'Kykla NatalyDon',
      role: 'Племенная кошка',
      dsx: 'DSX 0.1 n (black)',
      birth: '16.08.2024',
      parents: 'Отец: Filipp NatalyDon (GICH)',
      titles: 'Племенная программа Emerald Roksi',
      photo: SPHYNX_PHOTOS.breederKukla
    },
    {
      name: 'Samara Emerald Roksi',
      role: 'Племенная кошка',
      dsx: 'DSX 0.1 g (голубой черепаховый)',
      birth: '07.08.2025',
      parents: 'Питомник Emerald Roksi',
      titles: '—',
      photo: SPHYNX_PHOTOS.breederTsar
    },
    {
      name: 'Slava Emerald Roksi',
      role: 'Племенная кошка',
      dsx: 'DSX 0.1 g (голубой черепаховый)',
      birth: '07.08.2025',
      parents: 'Питомник Emerald Roksi',
      titles: '—',
      photo: SPHYNX_PHOTOS.breederTsar
    },
    {
      name: 'Gotika Don Moy Kapriz & Ketrin Ket* RU',
      role: 'Племенная кошка',
      dsx: 'DSX 0.1 g (голубой черепаховый)',
      birth: '01.04.2022',
      parents: 'Питомник «Дон Мой Каприз» & Ketrin Ket* RU (Марина Калинина и Екатерина Попова)',
      titles: 'Чемпион породы AFC (Осенний блюз, 2 место среди взрослых)',
      photo: SPHYNX_PHOTOS.breederGotika
    },
    {
      name: 'Daryana Gold TaMerLan',
      role: 'Племенная кошка',
      dsx: 'DSX 0.1 f 33 (чёрная черепаха пойнт)',
      birth: '28.04.2022',
      parents: 'Питомник Gold TaMerLan (Татьяна Мерзликина)',
      titles: 'CAC WCF, Nom BIS, Best Opposite Sex, Лучшая II в породе AFC',
      photo: SPHYNX_PHOTOS.breederDaryana
    }
  ],

  retired: [
    {
      name: 'Etalon Cattery «Emerald Roksi»',
      dsx: 'DSX 1.0 a (голубой)',
      achievements: 'Best Opp.Sex, Nom BIS (WCF FAVORITE CAT’S). Отец многих выпускников 2025–2026 гг.',
      photo: SPHYNX_PHOTOS.retiredEtalon
    },
    {
      name: 'Eseniya Cattery «Emerald Roksi»',
      dsx: 'DSX 0.1 a 03 (голубой биколор)',
      achievements: 'General выставки, Best in Show редких пород — 1 место, Best of Best — 3 место, Nom BIS.',
      photo: SPHYNX_PHOTOS.retiredEseniya
    },
    {
      name: 'Juliana Gold TaMerLan',
      dsx: 'DSX 0.1 a 33 (блю-пойнт)',
      achievements: 'CAC WCF, Лучшая в окрасе AFC. Заслуженный отдых в любящей семье.',
      photo: SPHYNX_PHOTOS.retiredJuliana
    },
    {
      name: 'Cordial Gold TaMerLan',
      dsx: 'DSX 1.0 a 09 (голубой с белым)',
      achievements: 'Чемпион AFC, Международный чемпион (открыт GICH), 3 место BEST of BEST WCF.',
      photo: SPHYNX_PHOTOS.retiredCordial
    }
  ],

  // Полная база 32 выпускников
  archive: [
    { name: 'Цветик', date: '01.05.2026', year: '2026', color: 'DSX 1.0 g (голубой черепаховый)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Светлый' },
    { name: 'Цирилла', date: '01.05.2026', year: '2026', color: 'DSX 1.0 а (голубой)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Гурьевск' },
    { name: 'Царь Николай', date: '01.05.2026', year: '2026', color: 'DSX 1.0 а (голубой)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'Удержан питомником' },
    { name: 'Тайфун', date: '01.05.2026', year: '2026', color: 'DSX 1.0 е (кремовый)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'Huligan', date: '07.11.2025', year: '2025', color: 'DSX 1.0 а (голубой)', father: 'Etalon Emerald Roksi', mother: 'Kykla NatalyDon (г. Ставрополь)', city: 'г. Калининград' },
    { name: 'Umnitsa', date: '02.10.2025', year: '2025', color: 'DSX 0.1 g (голубой черепаховый)', father: 'Etalon Emerald Roksi', mother: 'Daryana Gold TaMerLan', city: 'п. Взморье' },
    { name: 'Uran', date: '02.10.2025', year: '2025', color: 'DSX 1.0 n (чёрный)', father: 'Etalon Emerald Roksi', mother: 'Daryana Gold TaMerLan', city: 'г. Калининград' },
    { name: 'Serge', date: '07.08.2025', year: '2025', color: 'DSX 1.0 а (голубой)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'S* Caerus', date: '07.08.2025', year: '2025', color: 'DSX 1.0 е (кремовый)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'Stepa', date: '07.08.2025', year: '2025', color: 'DSX 1.0 a (blue)', father: 'Etalon Emerald Roksi', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'Obereg', date: '26.05.2025', year: '2025', color: 'DSX 1.0 a (blue)', father: 'Etalon a Emerald Roksi', mother: 'Eseniya a 03 Emerald Roksi', city: 'г. Калининград' },
    { name: 'Ophelia', date: '26.05.2025', year: '2025', color: 'DSX 0.1 a03 (blue bicolor)', father: 'Etalon a Emerald Roksi', mother: 'Eseniya a 03 Emerald Roksi', city: 'г. Москва' },
    { name: 'Hector', date: '27.10.2024', year: '2024', color: 'DSX 1.0 а (голубой)', father: 'Cordial Gold TaMerLan а09', mother: 'Daryana Gold TaMerLan f 33', city: 'г. Светлогорск' },
    { name: 'Elton', date: '04.03.2024', year: '2024', color: 'DSX e09 (кремовый с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Daryana Gold TaMerLan f 33', city: 'п. Ясное' },
    { name: 'Daiquiri', date: '19.01.2024', year: '2024', color: 'DSX g09', father: 'Cordial a09 Gold TaMerLan', mother: 'Gotika g Don Moy Kapriz+ Ketrin Ket* RU', city: 'г. Москва' },
    { name: 'Dayana', date: '19.01.2024', year: '2024', color: 'DSX g09 (голубо-кремовая черепаха с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika g Don Moy Kapriz+ Ketrin Ket* RU', city: 'г. Москва' },
    { name: 'Danara', date: '19.01.2024', year: '2024', color: 'DSX 0.1 f09 (чёрная черепаха с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'Краснодарский край' },
    { name: 'Diamond', date: '19.01.2024', year: '2024', color: 'DSX 1.0 а (голубой)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Сочи' },
    { name: 'Daromir', date: '19.01.2024', year: '2024', color: 'DSX 1.0 e09 (кремовый с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'Damian', date: '19.01.2024', year: '2024', color: 'DSX 1.0 a09 (голубой с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'Краснодарский край' },
    { name: 'Favorit', date: '17.04.2024', year: '2024', color: 'DSX 1.0 a09 (голубой с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Juliana Gold TaMerLan a 33', city: 'г. Калининград' },
    { name: 'Fayaks', date: '17.04.2024', year: '2024', color: 'DSX 1.0 a09 (голубой с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Juliana Gold TaMerLan a 33', city: 'г. Таллин, Эстония' },
    { name: 'Ferz', date: '17.04.2024', year: '2024', color: 'DSX 1.0 a (голубой)', father: 'Cordial Gold TaMerLan a 09', mother: 'Juliana Gold TaMerLan a 33', city: 'г. Таллин, Эстония' },
    { name: 'Агата', date: '2023', year: '2023', color: 'DSX 0.1 a (голубой)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'Алтай', date: '2023', year: '2023', color: 'DSX 1.0 е 09 (кремовый с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Гурьевск' },
    { name: 'Азарт', date: '2023', year: '2023', color: 'DSX 1.0 а 09 (голубой с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'п. Б. Исаково' },
    { name: 'Аксия', date: '2023', year: '2023', color: 'DSX 0.1 g (голубо-кремовая черепаха)', father: 'Cordial Gold TaMerLan a 09', mother: 'Gotika Don Moy Kapriz & Ketrin Ket* RU g', city: 'г. Калининград' },
    { name: 'Baby', date: '2023', year: '2023', color: 'DSX 0.1 а 09 (голубой с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Daryana Gold TaMerLan f 33', city: 'г. Петропавловск-Камчатский' },
    { name: 'Bulat', date: '2023', year: '2023', color: 'DSX 1.0 d 09 (красный с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Daryana Gold TaMerLan f 33', city: 'г. Калининград' },
    { name: 'Brend', date: '2023', year: '2023', color: 'DSX 1.0 a (голубой)', father: 'Cordial Gold TaMerLan a 09', mother: 'Daryana Gold TaMerLan f 33', city: 'г. Шауляй, Литва' },
    { name: 'Chantal', date: '2023', year: '2023', color: 'DSX 0.1 а 09 (голубой с белым)', father: 'Cordial Gold TaMerLan a 09', mother: 'Juliana Gold TaMerLan a 33', city: 'г. Улан-Удэ' },
    { name: 'Cedric', date: '2023', year: '2023', color: 'DSX 1.0 a (голубой)', father: 'Cordial Gold TaMerLan a 09', mother: 'Juliana Gold TaMerLan a 33', city: 'г. Москва' }
  ],

  shows: [
    {
      id: 's1',
      group: '2024',
      date: '8–9 июня 2024',
      title: 'Международная выставка кошек «FAVORITE CAT’S» (WCF)',
      city: 'г. Калининград',
      judges: 'Судьи: Людмила Маркова, Наталия Белова, Анжела Лихачёва',
      results: 'Есения — General выставки, 1 место Best in Show редких пород, 3 место Best of Best, Nom BIS. Эталон — Best Opp.Sex, Nom BIS. Отмечена молодая Дайкири.',
      story: [
        '8 июня я представила своё молодое подрастающее поколение: Дайкири (м. Готика + п. Кордиал), Есению (м. Дарьяна + п. Кордиал) и Эталона (м. Дарьяна + п. Кордиал).',
        'Дайкири хорошо показалась и очень понравилась экспертам в своём развитии. Есения стала General выставки, взяла 1 место Best in Show редких пород, 3 место Best of Best и Nom BIS. Эталон показался прекрасно, получил отличное описание, Best Opp.Sex и Nom BIS.',
        'Выставка была большой, живой, было представлено много достойных животных — мы получили огромное удовольствие от участия!'
      ]
    },
    {
      id: 's2',
      group: 'press',
      date: 'Лето 2024',
      title: 'Публикация в журнале «Друг» о породе донской сфинкс',
      city: 'Всероссийское издание · ФК «РосКош»',
      judges: 'Благодарность президенту ФК «РосКош» Марине Михайловне Литвиной',
      results: 'Главный российский журнал о животных с более чем 35-летней историей посвятил летний выпуск породе донской сфинкс и личному опыту знакомства с ней.',
      story: [
        'Главный российский журнал «Друг» уже более 35 лет представляет самую актуальную и интересную информацию о животных. В летнем издании лицо журнала — наш любимый Донской сфинкс и удивительная история возникновения этой породы.',
        'На обложке журнала — красавица Берегиня из питомника «Дон Мой Каприз» (заводчик Марина Калинина).',
        'Выражаю огромную благодарность президенту ФК «РосКош» Марине Михайловне Литвиной за предоставленную возможность поделиться на страницах журнала «Друг» личным опытом знакомства с породой Донской сфинкс. Спасибо, «Друг»!'
      ]
    },
    {
      id: 's3',
      group: '2023',
      date: '8 октября 2023',
      title: 'Национальная выставка кошек AFC «Осенний блюз»',
      city: 'г. Калининград',
      judges: 'Экспертная комиссия Association of Feline Clubs (AFC)',
      results: 'Gotika закрыла титул чемпиона породы (2 место Best среди взрослых). Cordial закрыл титул международного чемпиона и открыл Большого международного чемпиона (3 место Best среди взрослых).',
      story: [
        'На выставке «Осенний блюз» выступали наши родители-производители: Gotika (питомник Don Moy Kapriz & Ketrin* Ket, заводчики Марина Калинина и Екатерина Попова) и Cordial (питомник Gold TaMerLan, заводчик Татьяна Мерзликина).',
        'Экспертам животные показали себя отлично: Gotika закрыла титул чемпиона породы и заняла 2 место среди взрослых, а Кордиал закрыл титул международного чемпиона, открыл Большого международного чемпиона и взял 3 место Best среди взрослых.'
      ]
    },
    {
      id: 's4',
      group: '2023',
      date: '3–4 июня 2023',
      title: 'Международная выставка WCF (клуб «Фаворит»)',
      city: 'г. Калининград',
      judges: 'Судьи международной категории: Mrs. Татьяна Есина (AB, WCF), Mrs. Наталья Белова (AB, WCF), Mrs. В. Черняк (AB, WCF)',
      results: 'Daryana и Juliana закрыли CAC; Daryana — Nom BIS, Best opposite sex. Cordial — 4 место Ring ADULT, 4 место Fan show, Nom BIS, 3 место BEST of BEST, открыл CACIB.',
      story: [
        'Выставлялись Cordial, Daryana и Juliana (питомник Gold TaMerLan, Татьяна Мерзликина).',
        'Кардюша молодец — с честью и достоинством выступил, взял 3 место BEST of BEST и открыл CACIB! Девочки тоже умнички — волновались, но отлично справились со всеми рингами.',
        'Благодарим организатора выставки клуб «Фаворит» WCF и судей международной категории за высокие оценки и тёплые описания.'
      ]
    },
    {
      id: 's5',
      group: '2023',
      date: '21 мая 2023',
      title: 'Международная выставка кошек AFC (АНКЛК «ШОУ КОТ»)',
      city: 'г. Калининград',
      judges: 'Эксперты: О. А. Евмакова, А. В. Горюнова · Организатор: АНКЛК «Шоу кот»',
      results: 'Cordial — Чемпион AFC, Лучший в породе и окрасе, 5 место в ринге взрослых, 4 место в Congress males. Daryana — два CAC, Лучшая II в породе и окрасе. Juliana — два CAC, Лучшая в окрасе.',
      story: [
        'Мы подумали, что погреться ещё успеем, а вот на выставку опаздывать нельзя. Собрали три чемодана: в первый аккуратно положили Царя-батюшку Cordial и очень попросили потерпеть дорогу; во второй с криками «Ура, я наконец надену каблуки» не по-кошачьи запрыгнула Daryana; а вот третья мадам Juliana заставила попотеть — сказала «Не поеду, спать пойду». Ловили всей семьёй, в чемодан сажали всей роднёй!',
        'В итоге все выступили достойно — даже та красотка, что не хотела садиться в чемодан: Cordial с гордостью примерил титул Чемпиона AFC и стал Лучшим в породе и окрасе, Daryana получила две оценки CAC и звание Лучшей II в породе, а Juliana заработала две оценки CAC и титул Лучшей в окрасе.',
        'От души благодарим наших экспертов О. А. Евмакову и А. В. Горюнову, а также АНКЛК «Шоу кот» за прекрасную организацию выставки.'
      ]
    }
  ],

  videos: [
    {
      id: 'v1',
      title: 'Первые игры малышей помёта «Е» — велюр и голые сфинксы',
      duration: '01:24',
      date: 'Ноябрь 2026',
      source: 'VK Видео',
      photo: SPHYNX_PHOTOS.kitten1,
      desc: 'Показываем, насколько малыши контактные и любознательные: как реагируют на голос и обожают сидеть на руках.'
    },
    {
      id: 'v2',
      title: 'Победа Есении и Эталона на выставке WCF FAVORITE CAT’S',
      duration: '02:15',
      date: 'Июнь 2024',
      source: 'VK Видео',
      photo: SPHYNX_PHOTOS.retiredEseniya,
      desc: 'Фрагмент ринга редких пород и награждения Best in Show в Калининграде.'
    },
    {
      id: 'v3',
      title: 'Уход за кожей голого донского сфинкса дома',
      duration: '03:10',
      date: 'Памятка владельцам',
      source: 'Rutube',
      photo: SPHYNX_PHOTOS.coatNaked,
      desc: 'Простые правила купания и ухода, чтобы кожа сфинкса оставалась бархатной и здоровой.'
    }
  ]
};
