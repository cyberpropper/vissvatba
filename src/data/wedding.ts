export type ScheduleItem = {
  time: string;
  title: string;
  description: string;
};

export type WeddingPhoto = {
  src: string;
  alt: string;
  caption: string;
  date: string;
};

export const wedding = {
  couple: {
    groom: "Алексей",
    bride: "Марина",
    short: "А & М"
  },
  date: {
    iso: "2027-08-14T15:30:00+07:00",
    display: "14 августа 2027",
    numeric: "14 / 08 / 2027",
    rsvpDeadline: "2027-07-20",
    rsvpDeadlineDisplay: "20 июля 2027"
  },
  invitation:
    "14 августа мы соберём у озера людей, без которых не представляем нашу историю. Приезжайте провести этот летний день вместе: смеяться, обниматься, танцевать и стать свидетелями начала нашей семьи.",
  universalGreeting: "Наши дорогие!",
  schedule: [
    {
      time: "15:30",
      title: "Встречаемся у воды",
      description: "Лимонад, игристое и неспешные разговоры на деревянной террасе."
    },
    {
      time: "16:00",
      title: "Главные слова",
      description: "Выходим на причал, слушаем озеро и обещаем друг другу самое важное."
    },
    {
      time: "17:00",
      title: "Ужин длинного стола",
      description: "Сезонная кухня, истории друзей и закат в панорамных окнах."
    },
    {
      time: "22:30",
      title: "Огни на берегу",
      description: "Десерт, музыка и тёплый свет костров перед дорогой домой."
    }
  ] satisfies ScheduleItem[],
  venue: {
    name: "Лесная резиденция «Тихая вода»",
    address: "Алтайский край, берег озера Ая, Приозёрная улица, 12",
    gatheringTime: "Сбор гостей в 15:30",
    mapUrl:
      "https://yandex.ru/maps/?text=%D0%BE%D0%B7%D0%B5%D1%80%D0%BE%20%D0%90%D1%8F%20%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BA%D1%80%D0%B0%D0%B9",
    routeUrl:
      "https://yandex.ru/maps/?rtext=~%D0%BE%D0%B7%D0%B5%D1%80%D0%BE%20%D0%90%D1%8F%20%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BA%D1%80%D0%B0%D0%B9&rtt=auto",
    photo: "/images/venue-tihaya-voda.jpg"
  },
  wishes: {
    gifts:
      "Мы не составляем список вещей: если захотите сделать подарок, вложите его в конверт — он станет частью нашего будущего путешествия.",
    flowers:
      "Вместо больших букетов привезите одну ветку, небольшой горшочек с травами или открытку с парой строк от себя."
  },
  dressCode: {
    text:
      "Для нас главное — ваше присутствие. Но нам будет особенно приятно, если образ поддержит спокойную природную палитру праздника.",
    colors: [
      { name: "Шампанское", hex: "#d9c3a5" },
      { name: "Шалфей", hex: "#87977b" },
      { name: "Пыльная роза", hex: "#b9868a" },
      { name: "Вино", hex: "#67283a" },
      { name: "Графит", hex: "#303234" }
    ]
  },
  organizer: {
    name: "Алина Соколова",
    phone: "+7 (999) 000-14-08",
    phoneHref: "tel:+79990001408",
    whatsapp:
      "https://wa.me/79990001408?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A3%20%D0%BC%D0%B5%D0%BD%D1%8F%20%D0%B2%D0%BE%D0%BF%D1%80%D0%BE%D1%81%20%D0%BE%20%D1%81%D0%B2%D0%B0%D0%B4%D1%8C%D0%B1%D0%B5%20%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D1%8F%20%D0%B8%20%D0%9C%D0%B0%D1%80%D0%B8%D0%BD%D1%8B.",
    telegram: "https://t.me/+79990001408"
  },
  menu: {
    meals: ["Утиная ножка с молодой морковью", "Форель с печёным картофелем", "Полента с лесными грибами"],
    drinks: ["Сухое красное", "Сухое белое", "Игристое", "Домашний лимонад", "Травяной чай"]
  },
  transfer: {
    available: true,
    text: "От общей точки сбора до озера и обратно поедет гостевой автобус. Отметьте в анкете, нужно ли оставить для вас место."
  },
  photos: [
    {
      src: "/images/alexey-marina-wide.jpg",
      alt: "Алексей и Марина гуляют по летнему лугу",
      caption: "Ветер, трава и никаких планов",
      date: "Август 2025"
    },
    {
      src: "/images/alexey-marina-lake.jpg",
      alt: "Алексей и Марина сидят на деревянном пирсе у озера",
      caption: "Наш любимый вечер у воды",
      date: "Июль 2026"
    },
    {
      src: "/images/alexey-marina-coast.jpg",
      alt: "Алексей и Марина изучают карту на морском побережье",
      caption: "Карта снова была вверх ногами",
      date: "Октябрь 2026"
    },
    {
      src: "/images/venue-tihaya-voda.jpg",
      alt: "Деревянная лесная резиденция с панорамными окнами у озера",
      caption: "Здесь начнётся новая глава",
      date: "14 августа 2027"
    }
  ] satisfies WeddingPhoto[]
} as const;

export type WeddingData = typeof wedding;
