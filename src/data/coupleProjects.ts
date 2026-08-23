export type CoupleProjectTheme = "ivory" | "noir" | "garden" | "azure" | "rouge" | "sunset" | "slate";

export type CoupleProject = {
  slug: string;
  names: string;
  monogram: string;
  concept: string;
  mood: string;
  description: string;
  category: "Свадебный проект" | "Редакционный концепт";
  theme: CoupleProjectTheme;
  accent: string;
  date: string;
  dateLong: string;
  venue: string;
  location: string;
  invitation: string;
  detail: string;
  dressCode: string;
  palette: string[];
  images: string[];
  coverImage?: string;
  coverPosition?: string;
};

function images(slug: string) {
  return Array.from({ length: 6 }, (_, index) => `/couples/${slug}/${String(index + 1).padStart(2, "0")}.jpg`);
}

export const coupleProjects: CoupleProject[] = [
  {
    slug: "vladimir-anastasia",
    names: "Владимир & Анастасия",
    monogram: "В · А",
    concept: "Atelier Noir",
    mood: "Свет, рояль и тихая классика",
    description: "Воздушная монохромная история с камерной типографикой и акцентом на портреты пары.",
    category: "Свадебный проект",
    theme: "ivory",
    accent: "#9b725c",
    date: "12 · 06 · 2027",
    dateLong: "12 июня 2027",
    venue: "Дом приёмов",
    location: "Москва",
    invitation: "Мы выбрали день, который хотим разделить с самыми близкими. Будем счастливы видеть вас рядом.",
    detail: "Камерный ужин, живая музыка и вечер без лишней официальности.",
    dressCode: "Black tie · молочный, графит и глубокий чёрный",
    palette: ["#f3efe7", "#c6b19d", "#6c625c", "#171717"],
    images: images("vladimir-anastasia"),
    coverPosition: "50% 35%"
  },
  {
    slug: "vova-polina",
    names: "Вова & Полина",
    monogram: "В · П",
    concept: "Riviera Table",
    mood: "Летний ужин под открытым небом",
    description: "Сайт, построенный вокруг деталей сервировки, голубой палитры и ощущения длинного летнего стола.",
    category: "Свадебный проект",
    theme: "azure",
    accent: "#db7652",
    date: "19 · 07 · 2027",
    dateLong: "19 июля 2027",
    venue: "Лесная веранда",
    location: "Московская область",
    invitation: "В этот вечер лес станет нашим домом, а один длинный стол соберёт всех, кого мы любим.",
    detail: "Церемония в соснах, ужин на воздухе и танцы до последних огней.",
    dressCode: "Garden chic · небесный, шалфей и тёплый персиковый",
    palette: ["#d9edf0", "#83b7c8", "#f0a278", "#f5eee2"],
    coverImage: "/couples/vova-polina/cover.jpg",
    images: images("vova-polina")
  },
  {
    slug: "gleb-maria",
    names: "Глеб & Мария",
    monogram: "Г · М",
    concept: "Maison Lumière",
    mood: "Французская редакционная история",
    description: "Тёплый свет старого особняка, журнальная вёрстка и деликатные предметные детали.",
    category: "Свадебный проект",
    theme: "ivory",
    accent: "#7e2639",
    date: "07 · 08 · 2027",
    dateLong: "7 августа 2027",
    venue: "Особняк на Волхонке",
    location: "Москва",
    invitation: "Наша новая глава начинается здесь. Приглашаем вас стать частью этого дня и его самых тёплых воспоминаний.",
    detail: "Церемония в парадной гостиной и ужин при свечах.",
    dressCode: "Modern formal · айвори, шоколад и винный",
    palette: ["#eee7d9", "#b9a58b", "#5b4337", "#7e2639"],
    images: images("gleb-maria")
  },
  {
    slug: "danila-maria",
    names: "Данила & Мария",
    monogram: "Д · М",
    concept: "Modern Classic",
    mood: "Городская церемония без лишнего декора",
    description: "Чистая композиция, архитектурные линии и современная классика в белом пространстве.",
    category: "Свадебный проект",
    theme: "slate",
    accent: "#a78c78",
    date: "21 · 08 · 2027",
    dateLong: "21 августа 2027",
    venue: "Дом культуры",
    location: "Екатеринбург",
    invitation: "Будем счастливы, если этот городской день станет нашим общим праздником.",
    detail: "Неспешный welcome, церемония и ужин в кругу семьи и друзей.",
    dressCode: "City formal · белый, чёрный и оттенки камня",
    palette: ["#f4f1eb", "#c8bdb2", "#77736f", "#242526"],
    images: images("danila-maria")
  },
  {
    slug: "kristina-nikita",
    names: "Кристина & Никита",
    monogram: "К · Н",
    concept: "La Famiglia",
    mood: "Семейный праздник в итальянском ритме",
    description: "Мягкий свет, природные фактуры и типографика с характером южного семейного ужина.",
    category: "Свадебный проект",
    theme: "rouge",
    accent: "#a33d32",
    date: "04 · 09 · 2027",
    dateLong: "4 сентября 2027",
    venue: "Villa Verde",
    location: "Сочи",
    invitation: "Собираем нашу семью за одним столом — с долгими разговорами, музыкой и самым важным словом «да».",
    detail: "Церемония в саду и семейный ужин в итальянском стиле.",
    dressCode: "Italian garden · сливочный, оливковый и томатный",
    palette: ["#f3ead9", "#9da477", "#a33d32", "#5a392f"],
    images: images("kristina-nikita")
  },
  {
    slug: "mikhail-kristina",
    names: "Михаил & Кристина",
    monogram: "М · К",
    concept: "After Dark",
    mood: "Кинематографичный вечер в золоте",
    description: "Контрастная история с направленным светом, крупными титрами и атмосферой закрытой премьеры.",
    category: "Свадебный проект",
    theme: "noir",
    accent: "#c5904e",
    date: "18 · 09 · 2027",
    dateLong: "18 сентября 2027",
    venue: "Noir Hall",
    location: "Санкт-Петербург",
    invitation: "В этот вечер свет погаснет только затем, чтобы началась наша главная история.",
    detail: "Коктейльный welcome, церемония в полумраке и поздний ужин.",
    dressCode: "Evening black · чёрный, шампань и винтажное золото",
    palette: ["#0e0e0f", "#3d332b", "#c5904e", "#ece1d1"],
    images: images("mikhail-kristina")
  },
  {
    slug: "nikita-yulia",
    names: "Никита & Юлия",
    monogram: "Н · Ю",
    concept: "White Sonata",
    mood: "Современное приглашение как музыкальная партитура",
    description: "Другой взгляд на светлую фотосерию: ритмичная сетка, много воздуха и музыкальный образ.",
    category: "Свадебный проект",
    theme: "ivory",
    accent: "#71806a",
    date: "02 · 10 · 2027",
    dateLong: "2 октября 2027",
    venue: "Белый зал",
    location: "Москва",
    invitation: "У каждой истории есть своя мелодия. Мы хотим, чтобы в этот день вы услышали нашу.",
    detail: "Дневная церемония, камерный концерт и праздничный ужин.",
    dressCode: "Soft formal · жемчужный, дымчатый и шалфей",
    palette: ["#faf8f2", "#d7d2c8", "#889283", "#2d312d"],
    images: images("nikita-yulia")
  },
  {
    slug: "polina-alexander",
    names: "Полина & Александр",
    monogram: "П · А",
    concept: "City Vows",
    mood: "Графичная свадьба в городе",
    description: "Архитектурная чёрно-белая подача, строгие поля и небольшие рукописные акценты.",
    category: "Свадебный проект",
    theme: "slate",
    accent: "#8a2941",
    date: "16 · 10 · 2027",
    dateLong: "16 октября 2027",
    venue: "Петровский пассаж",
    location: "Москва",
    invitation: "Город видел тысячи историй. В этот день мы хотим оставить в нём нашу — вместе с вами.",
    detail: "Церемония в центре города и ужин в историческом интерьере.",
    dressCode: "Urban chic · графит, молочный и ягодный акцент",
    palette: ["#e9e7e2", "#a8a7a3", "#333538", "#8a2941"],
    images: images("polina-alexander")
  },
  {
    slug: "sergey-darya",
    names: "Сергей & Дарья",
    monogram: "С · Д",
    concept: "Garden Ceremony",
    mood: "Свежая зелень и утренний свет",
    description: "Живая садовая эстетика, мягкая асимметрия и спокойная зелёная палитра.",
    category: "Свадебный проект",
    theme: "garden",
    accent: "#56755b",
    date: "28 · 05 · 2027",
    dateLong: "28 мая 2027",
    venue: "Ботанический сад",
    location: "Екатеринбург",
    invitation: "В конце весны сад станет местом, где начнётся наша семья. Приходите разделить этот момент.",
    detail: "Церемония у воды, сезонный ужин и вечерняя прогулка по саду.",
    dressCode: "Botanical · шалфей, эвкалипт, песочный и белый",
    palette: ["#e8eddf", "#a7b890", "#56755b", "#efe4d0"],
    images: images("sergey-darya")
  },
  {
    slug: "jimmy-thea",
    names: "Джимми & Теа",
    monogram: "J · T",
    concept: "Island Celebration",
    mood: "Солнечный праздник у океана",
    description: "Редакционный концепт с ярким светом, крупными фотографиями и лёгким курортным настроением.",
    category: "Редакционный концепт",
    theme: "sunset",
    accent: "#ef7e4d",
    date: "SUMMER · 2027",
    dateLong: "лето 2027",
    venue: "Ocean House",
    location: "островной берег",
    invitation: "Один солнечный день, океан и все любимые люди рядом — именно так мы представляем начало нашей новой главы.",
    detail: "Церемония у воды, ужин на закате и вечеринка под открытым небом.",
    dressCode: "Island formal · белый, песочный и оттенки заката",
    palette: ["#fff1dc", "#edc29b", "#ef7e4d", "#456f7a"],
    images: images("jimmy-thea")
  },
  {
    slug: "dua-callum",
    names: "Дуа & Каллум",
    monogram: "D · C",
    concept: "Dolce Vita",
    mood: "Итальянская мода и свадебный репортаж",
    description: "Редакционный концепт в духе fashion-журнала: контрастные кадры, поля цвета слоновой кости и couture-детали.",
    category: "Редакционный концепт",
    theme: "ivory",
    accent: "#b99a55",
    date: "ITALIA · 2027",
    dateLong: "сентябрь 2027",
    venue: "Villa d'Oro",
    location: "Италия",
    invitation: "Несколько дней под итальянским солнцем, чтобы праздновать любовь без спешки.",
    detail: "Welcome dinner, церемония на вилле и воскресный завтрак.",
    dressCode: "Italian couture · ivory, navy и старое золото",
    palette: ["#f1eadc", "#d7c59d", "#182437", "#b99a55"],
    images: images("dua-callum")
  },
  {
    slug: "ida-oleg",
    names: "Ида & Олег",
    monogram: "И · О",
    concept: "Highland Vows",
    mood: "Монументальный пейзаж и чистая форма",
    description: "Редакционный концепт с холодной палитрой, широкими планами и ощущением церемонии на краю мира.",
    category: "Редакционный концепт",
    theme: "slate",
    accent: "#7890a0",
    date: "14 · 08 · 2027",
    dateLong: "14 августа 2027",
    venue: "Mountain Plateau",
    location: "Кавказ",
    invitation: "Там, где горы встречаются с небом, мы скажем друг другу самое важное слово.",
    detail: "Церемония на плато и ужин с видом на вечерние горы.",
    dressCode: "Minimal formal · белый, угольный и ледяной голубой",
    palette: ["#edf0ef", "#a7b2b5", "#52646c", "#171a1c"],
    images: images("ida-oleg")
  },
  {
    slug: "candice-steven",
    names: "Кэндис & Стивен",
    monogram: "C · S",
    concept: "Country House",
    mood: "Тёплый семейный дом и осенние цветы",
    description: "Редакционный концепт с плёночной фактурой, домашним светом и спокойной загородной эстетикой.",
    category: "Редакционный концепт",
    theme: "garden",
    accent: "#9d5547",
    date: "03 · 10 · 2027",
    dateLong: "3 октября 2027",
    venue: "White House Farm",
    location: "загородная усадьба",
    invitation: "Приглашаем вас в дом, который на один вечер наполнится музыкой, цветами и всеми нашими близкими.",
    detail: "Семейная церемония, ужин у камина и танцы во дворе.",
    dressCode: "Country formal · кремовый, терракота и лесной зелёный",
    palette: ["#efe8da", "#c59b7f", "#9d5547", "#425144"],
    images: images("candice-steven")
  }
];

export function getCoupleProject(slug: string) {
  return coupleProjects.find((project) => project.slug === slug);
}
