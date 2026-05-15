export type Lang = "en" | "ru" | "tj";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "tj", label: "TJ" },
];

export const translations = {
  en: {
    nav: { home: "Home", about: "About", contact: "Contact", cta: "Get Started" },
    home: {
      badge: "Dushanbe's Trusted English School",
      title1: "Learn English with",
      titleHighlight: "Confidence",
      subtitle:
        "Improve your English skills with experienced teachers in a modern, supportive environment. From beginner conversation to IELTS — we'll get you there.",
      ctaPrimary: "Get Started",
      ctaSecondary: "Learn More",
      stat1: "Happy Students",
      stat2: "Expert Teachers",
      stat3: "In Dushanbe",
      rating: "Student rating",
      whyTitle: "Why Choose Us",
      whyDesc: "Everything you need to master English in one welcoming place.",
      features: [
        { title: "Experienced Teachers", desc: "Certified instructors with years of practical English teaching experience." },
        { title: "Small Group Classes", desc: "Personalized attention with optimal class sizes for active participation." },
        { title: "Modern Curriculum", desc: "Updated materials aligned with international Cambridge and IELTS standards." },
        { title: "Speaking Focus", desc: "Real conversation practice from day one to build true confidence." },
      ],
      communityTitle: "A community built around your progress",
      communityDesc:
        "Our classrooms are designed for interaction, not lectures. From day one, you'll be speaking, listening, and thinking in English — surrounded by classmates who cheer on your wins.",
      communityList: [
        "Free placement test",
        "Flexible morning & evening schedules",
        "Cambridge & IELTS prep tracks",
        "Conversation clubs every week",
      ],
      methodTitle: "Lessons that actually stick",
      methodDesc:
        "Our methodology blends communicative teaching, real-world materials, and personalized feedback so you remember what you learn — and use it the very next day.",
      discover: "Discover our approach",
      testimonialsTitle: "What our students say",
      testimonialsDesc: "Real stories from learners across Dushanbe.",
      testimonials: [
        { name: "Farzona R.", role: "IELTS 7.5 Achiever", text: "Oxford EC completely changed my approach to English. The teachers are patient, professional, and truly invested in your progress." },
        { name: "Daler S.", role: "Business English Student", text: "The small group format meant I actually got to speak every lesson. My confidence at work has grown enormously." },
        { name: "Madina K.", role: "Teen Course", text: "I love coming to class every week. The lessons are fun, engaging, and I've made real friends here." },
      ],
      ctaTitle: "Ready to start speaking English?",
      ctaDesc: "Book a free placement test and find the perfect class for your level.",
    },
    about: {
      badge: "About Us",
      title: "A modern English school with a personal touch",
      subtitle:
        "Oxford Educational Center has been helping students in Dushanbe unlock new opportunities through English since 2017.",
      whoTitle: "Who we are",
      whoP1:
        "We're a team of passionate language teachers and learners who believe that English should open doors — to study, to work, to travel, and to new friendships. Our center in the heart of Dushanbe is a space where students of every level feel welcome, supported, and challenged in just the right amount.",
      whoP2:
        "From beginners building their first sentences to professionals polishing presentations, our courses are crafted around what learners really need: real practice, honest feedback, and a clear path forward.",
      values: [
        { title: "Our Mission", text: "To make high-quality English education accessible, engaging, and effective for every student in Tajikistan." },
        { title: "Our Vision", text: "A generation of confident, globally-minded communicators ready to take on any opportunity that comes their way." },
        { title: "Our Approach", text: "Communicative methodology, small groups, and consistent practice — language learned by using it, not memorizing it." },
      ],
      teachersTitle: "Meet our teachers",
      teachersDesc: "Qualified, friendly, and genuinely invested in your progress.",
      teachers: [
        { name: "Sarah Johnson", role: "Senior IELTS Instructor", bio: "CELTA-certified with 10+ years preparing students for IELTS and academic English." },
        { name: "Nodira Karimova", role: "General English Lead", bio: "Specializes in communicative methods for adult learners and teen courses." },
        { name: "James Miller", role: "Business English", bio: "Former corporate trainer focused on workplace communication and presentations." },
        { name: "Shahnoza Ali", role: "Young Learners", bio: "Passionate about making English fun and natural for children aged 7–14." },
      ],
    },
    contact: {
      badge: "Get in Touch",
      title: "Let's talk about your English journey",
      subtitle: "Reach out by WhatsApp, phone, or Instagram — or drop by our center in Dushanbe.",
      whatsappTitle: "Chat on WhatsApp",
      whatsappDesc: "Fastest way to reach us — usually replies within minutes.",
      whatsappBtn: "Open WhatsApp",
      callTitle: "Call us",
      callDesc: "Talk to our team directly during working hours.",
      callBtn: "Call now",
      instagramTitle: "Follow on Instagram",
      instagramDesc: "Tips, student stories, and updates from the center.",
      instagramBtn: "Open Instagram",
      infoTitle: "Visit us",
      phone: "Phone",
      address: "Address",
      hours: "Working hours",
      mapTitle: "Find us in Dushanbe",
    },
    footer: {
      tagline:
        "Empowering students in Dushanbe to speak English with confidence through experienced teachers and modern, communicative methods.",
      quickLinks: "Quick Links",
      contact: "Contact",
      rights: "All rights reserved.",
      madeIn: "Made with care in Dushanbe.",
    },
    common: { whatsappTooltip: "Chat on WhatsApp", fastestReply: "Fastest reply" },
  },

  ru: {
    nav: { home: "Главная", about: "О нас", contact: "Контакты", cta: "Начать" },
    home: {
      badge: "Доверенная школа английского в Душанбе",
      title1: "Учите английский с",
      titleHighlight: "уверенностью",
      subtitle:
        "Развивайте навыки английского с опытными преподавателями в современной и дружеской атмосфере. От разговорного уровня до IELTS — мы поможем достичь цели.",
      ctaPrimary: "Начать",
      ctaSecondary: "Узнать больше",
      stat1: "Довольных студентов",
      stat2: "Опытных преподавателей",
      stat3: "В Душанбе",
      rating: "Оценка студентов",
      whyTitle: "Почему мы",
      whyDesc: "Всё необходимое для освоения английского в одном уютном месте.",
      features: [
        { title: "Опытные преподаватели", desc: "Сертифицированные педагоги с многолетним опытом преподавания." },
        { title: "Малые группы", desc: "Индивидуальный подход и активное участие на каждом занятии." },
        { title: "Современная программа", desc: "Материалы по международным стандартам Cambridge и IELTS." },
        { title: "Фокус на разговор", desc: "Живое общение с первого дня для настоящей уверенности." },
      ],
      communityTitle: "Сообщество, которое поддерживает ваш прогресс",
      communityDesc:
        "Наши классы созданы для общения, а не для лекций. С первого дня вы будете говорить, слушать и думать на английском — рядом с одноклассниками, которые радуются вашим успехам.",
      communityList: [
        "Бесплатное тестирование уровня",
        "Гибкое утреннее и вечернее расписание",
        "Подготовка к Cambridge и IELTS",
        "Разговорные клубы каждую неделю",
      ],
      methodTitle: "Уроки, которые действительно запоминаются",
      methodDesc:
        "Наша методика сочетает коммуникативное обучение, реальные материалы и персональную обратную связь, чтобы вы помнили и использовали изученное уже на следующий день.",
      discover: "Узнать о нашем подходе",
      testimonialsTitle: "Что говорят наши студенты",
      testimonialsDesc: "Реальные истории учеников из Душанбе.",
      testimonials: [
        { name: "Фарзона Р.", role: "IELTS 7.5", text: "Oxford EC полностью изменил мой подход к английскому. Преподаватели терпеливые и по-настоящему заинтересованные." },
        { name: "Далер С.", role: "Деловой английский", text: "Малая группа дала возможность говорить на каждом уроке. Моя уверенность на работе сильно выросла." },
        { name: "Мадина К.", role: "Подростковый курс", text: "Обожаю приходить на занятия. Уроки увлекательные, и я нашла настоящих друзей." },
      ],
      ctaTitle: "Готовы начать говорить по-английски?",
      ctaDesc: "Запишитесь на бесплатное тестирование и подберите идеальную группу.",
    },
    about: {
      badge: "О нас",
      title: "Современная школа английского с личным подходом",
      subtitle:
        "Oxford Educational Center с 2017 года помогает студентам в Душанбе открывать новые возможности через английский язык.",
      whoTitle: "Кто мы",
      whoP1:
        "Мы — команда увлечённых преподавателей и учеников, которые верят, что английский открывает двери: к учёбе, работе, путешествиям и новой дружбе. Наш центр в сердце Душанбе — пространство, где студенты любого уровня чувствуют себя комфортно.",
      whoP2:
        "От начинающих до профессионалов — наши курсы построены вокруг того, что действительно нужно ученикам: настоящая практика, честная обратная связь и понятный путь развития.",
      values: [
        { title: "Наша миссия", text: "Делать качественное обучение английскому доступным, увлекательным и эффективным для каждого студента в Таджикистане." },
        { title: "Наше видение", text: "Поколение уверенных, мыслящих глобально людей, готовых к любым возможностям." },
        { title: "Наш подход", text: "Коммуникативная методика, малые группы и постоянная практика — язык изучается через использование." },
      ],
      teachersTitle: "Наши преподаватели",
      teachersDesc: "Квалифицированные, дружелюбные и искренне заинтересованные в вашем прогрессе.",
      teachers: [
        { name: "Сара Джонсон", role: "Старший инструктор IELTS", bio: "Сертификат CELTA, 10+ лет подготовки к IELTS и академическому английскому." },
        { name: "Нодира Каримова", role: "Общий английский", bio: "Специализируется на коммуникативных методах для взрослых и подростков." },
        { name: "Джеймс Миллер", role: "Деловой английский", bio: "Бывший корпоративный тренер, фокус на бизнес-коммуникации." },
        { name: "Шахноза Али", role: "Дети", bio: "Делает английский весёлым и естественным для детей 7–14 лет." },
      ],
    },
    contact: {
      badge: "Связаться с нами",
      title: "Поговорим о вашем пути в английском",
      subtitle: "Напишите в WhatsApp, позвоните или загляните в наш центр в Душанбе.",
      whatsappTitle: "Написать в WhatsApp",
      whatsappDesc: "Самый быстрый способ — обычно отвечаем за несколько минут.",
      whatsappBtn: "Открыть WhatsApp",
      callTitle: "Позвонить",
      callDesc: "Свяжитесь с нашей командой в рабочие часы.",
      callBtn: "Позвонить",
      instagramTitle: "Instagram",
      instagramDesc: "Советы, истории студентов и новости центра.",
      instagramBtn: "Открыть Instagram",
      infoTitle: "Приходите к нам",
      phone: "Телефон",
      address: "Адрес",
      hours: "Часы работы",
      mapTitle: "Найдите нас в Душанбе",
    },
    footer: {
      tagline:
        "Помогаем студентам в Душанбе уверенно говорить по-английски с опытными преподавателями и современной методикой.",
      quickLinks: "Навигация",
      contact: "Контакты",
      rights: "Все права защищены.",
      madeIn: "Сделано с любовью в Душанбе.",
    },
    common: { whatsappTooltip: "Написать в WhatsApp", fastestReply: "Быстрый ответ" },
  },

  tj: {
    nav: { home: "Асосӣ", about: "Дар бораи мо", contact: "Тамос", cta: "Оғоз" },
    home: {
      badge: "Мактаби боэътимоди забони англисӣ дар Душанбе",
      title1: "Англисиро бо",
      titleHighlight: "эътимод омӯзед",
      subtitle:
        "Малакаҳои англисии худро бо муаллимони ботаҷриба дар муҳити муосир ва дастгирикунанда такмил диҳед. Аз сатҳи ибтидоӣ то IELTS — мо шуморо ба ҳадаф мерасонем.",
      ctaPrimary: "Оғоз кунед",
      ctaSecondary: "Бештар донед",
      stat1: "Донишҷӯёни хушбахт",
      stat2: "Муаллимони варзида",
      stat3: "Дар Душанбе",
      rating: "Баҳои донишҷӯён",
      whyTitle: "Чаро мо",
      whyDesc: "Ҳама чизи лозима барои омӯзиши англисӣ дар як ҷой.",
      features: [
        { title: "Муаллимони ботаҷриба", desc: "Муаллимони сертификатдор бо солҳои таҷрибаи амалӣ." },
        { title: "Гурӯҳҳои хурд", desc: "Таваҷҷӯҳи фардӣ ва иштироки фаъолона." },
        { title: "Барномаи муосир", desc: "Маводи нав мутобиқи стандартҳои Cambridge ва IELTS." },
        { title: "Тамаркуз ба гуфтор", desc: "Гуфтугӯи воқеӣ аз рӯзи аввал барои эътимоди ҳақиқӣ." },
      ],
      communityTitle: "Ҷомеае, ки пешрафти шуморо дастгирӣ мекунад",
      communityDesc:
        "Синфхонаҳои мо барои муошират сохта шудаанд, на барои лексия. Аз рӯзи аввал шумо бо англисӣ ҳарф мезанед, гӯш мекунед ва фикр мекунед.",
      communityList: [
        "Санҷиши сатҳи ройгон",
        "Ҷадвали мутобиқшаванда",
        "Омодагӣ ба Cambridge ва IELTS",
        "Клубҳои гуфтугӯ ҳар ҳафта",
      ],
      methodTitle: "Дарсҳое, ки дар хотир мемонанд",
      methodDesc:
        "Методологияи мо таълими коммуникативӣ, маводи воқеӣ ва бозгашти фардиро омезиш медиҳад.",
      discover: "Бо равиши мо шинос шавед",
      testimonialsTitle: "Донишҷӯёни мо чӣ мегӯянд",
      testimonialsDesc: "Ҳикояҳои воқеӣ аз омӯзандагон дар Душанбе.",
      testimonials: [
        { name: "Фарзона Р.", role: "IELTS 7.5", text: "Oxford EC муносибати маро ба англисӣ комилан тағйир дод. Муаллимон сабр ва дилсӯзанд." },
        { name: "Далер С.", role: "Англисии тиҷоратӣ", text: "Гурӯҳи хурд ба ман имкон дод дар ҳар дарс ҳарф занам. Эътимодам дар кор хеле афзуд." },
        { name: "Мадина К.", role: "Курси наврасон", text: "Омадан ба дарсро дӯст медорам. Дарсҳо ҷолибанд ва ман дӯстони наве ёфтам." },
      ],
      ctaTitle: "Барои сӯҳбат бо англисӣ омодаед?",
      ctaDesc: "Санҷиши ройгони сатҳро фармоиш диҳед ва гурӯҳи мувофиқро интихоб кунед.",
    },
    about: {
      badge: "Дар бораи мо",
      title: "Мактаби муосири англисӣ бо муносибати шахсӣ",
      subtitle:
        "Oxford Educational Center аз соли 2017 ба донишҷӯёни Душанбе кӯмак мекунад, то имкониятҳои навро тавассути англисӣ кушоянд.",
      whoTitle: "Мо кистем",
      whoP1:
        "Мо як гурӯҳ муаллимон ва омӯзандагони пуршавқем, ки боварӣ дорем англисӣ дарҳоро мекушояд — ба таҳсил, кор, сафар ва дӯстиҳои нав.",
      whoP2:
        "Аз шурӯъкунандагон то мутахассисон — курсҳои мо дар атрофи он чизе сохта шудаанд, ки омӯзандагон воқеан ниёз доранд: амалияи воқеӣ, бозгашти ростқавлона ва роҳи равшан.",
      values: [
        { title: "Рисолати мо", text: "Таълими сифатноки англисиро барои ҳар як донишҷӯ дар Тоҷикистон дастрас ва самаранок гардонем." },
        { title: "Биниши мо", text: "Насли муоширатчиёни боэътимод ва ҷаҳонандеш, омода ба ҳама имкониятҳо." },
        { title: "Равиши мо", text: "Методологияи коммуникативӣ, гурӯҳҳои хурд ва амалияи мунтазам." },
      ],
      teachersTitle: "Бо муаллимони мо шинос шавед",
      teachersDesc: "Соҳибихтисос, дӯстона ва дар пешрафти шумо самимӣ сармоягузор.",
      teachers: [
        { name: "Сара Ҷонсон", role: "Сармуаллими IELTS", bio: "Сертификати CELTA, бештар аз 10 сол омодагӣ ба IELTS." },
        { name: "Нодира Каримова", role: "Англисии умумӣ", bio: "Тахассус дар методҳои коммуникативӣ барои калонсолон." },
        { name: "Ҷеймс Миллер", role: "Англисии тиҷоратӣ", bio: "Тренери собиқи корпоративӣ, тамаркуз ба муоширати корӣ." },
        { name: "Шаҳноза Алӣ", role: "Кӯдакон", bio: "Англисиро барои кӯдакони 7–14-сола шавқовар мегардонад." },
      ],
    },
    contact: {
      badge: "Тамос",
      title: "Биёед дар бораи сафари англисии шумо сӯҳбат кунем",
      subtitle: "Тавассути WhatsApp, телефон ё Instagram тамос гиред — ё ба маркази мо дар Душанбе ташриф оред.",
      whatsappTitle: "Дар WhatsApp бинависед",
      whatsappDesc: "Роҳи зудтарин — одатан дар чанд дақиқа ҷавоб медиҳем.",
      whatsappBtn: "Кушодани WhatsApp",
      callTitle: "Занг занед",
      callDesc: "Дар соатҳои корӣ бевосита бо мо ҳарф занед.",
      callBtn: "Занг задан",
      instagramTitle: "Instagram",
      instagramDesc: "Маслиҳат, ҳикояҳои донишҷӯён ва навигариҳо.",
      instagramBtn: "Кушодани Instagram",
      infoTitle: "Ба мо ташриф оред",
      phone: "Телефон",
      address: "Суроға",
      hours: "Соатҳои корӣ",
      mapTitle: "Моро дар Душанбе ёбед",
    },
    footer: {
      tagline:
        "Ба донишҷӯёни Душанбе кӯмак мекунем, то бо англисӣ боэътимод ҳарф зананд.",
      quickLinks: "Пайвандҳо",
      contact: "Тамос",
      rights: "Ҳамаи ҳуқуқҳо ҳифз шудаанд.",
      madeIn: "Бо муҳаббат дар Душанбе сохта шудааст.",
    },
    common: { whatsappTooltip: "Дар WhatsApp нависед", fastestReply: "Ҷавоби зуд" },
  },
} as const;

export type Translations = typeof translations.en;
