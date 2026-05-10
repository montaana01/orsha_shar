import { site } from '@/content/site';

export type PublicPhone = {
  number: string;
  label: string;
};

export type PublicLink = {
  label: string;
  href: string;
  note?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const publicBusinessProfile = {
  displayName: 'Орша Шар',
  businessType: 'Магазин воздушных шаров',
  shortDescription:
    'Шары, фотозоны и декор в Орше. Оформление праздников, композиции под заказ и доставка по городу.',
  address: {
    full: 'Витебская область, Оршанский район, Орша, улица Ивана Черняховского, 55',
    streetAddress: 'улица Ивана Черняховского, 55',
    addressLocality: 'Орша',
    addressRegion: 'Витебская область',
    addressCountry: 'BY',
  },
  openingHours: {
    text: 'Ежедневно 8:00-20:00',
    opens: '08:00',
    closes: '20:00',
    daysOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ] as const,
  },
  serviceAreas: ['Орша', 'Бабиничи', 'Оршанский район'],
} as const;

export const publicPhones: PublicPhone[] = [
  { number: site.contacts.phones[0], label: 'Заказ шаров' },
  { number: site.contacts.phones[1], label: 'Оформление фотозон' },
];

export const publicLinks: PublicLink[] = [
  { label: 'Сайт', href: site.url, note: 'orsha-shar.by' },
  { label: 'Instagram', href: site.socials.instagram, note: '@orsha_shar' },
  { label: 'Telegram', href: site.socials.telegram, note: '@orshashar' },
  { label: 'OK', href: site.socials.ok, note: 'orsha_shar' },
  { label: 'VK', href: site.socials.vk, note: 'orsha_shar' },
];

export const publicSocialLinks = publicLinks.filter((link) => link.href !== site.url);

export const publicServiceList = [
  'Фотозоны: пайетки, шары и индивидуальные баннеры',
  'Фонтаны из шаров: латекс, фольга, сердца, звезды, цифры и другие композиции',
  'Коробки-сюрпризы с шарами и персональной надписью',
  'Букеты из шаров для подарка и поздравления',
  'Фигуры из шаров под референс или вашу идею',
  'Цифры на день рождения и юбилей',
  'Тематическое оформление: свадьбы, выпускные, линейки, выписка из роддома',
  'Шары Bubbles с надписью и наполнением',
];

export const publicOrderSteps = [
  'Напишите дату, район, что нужно, желаемые цвета и бюджет.',
  'Согласуем детали: размер, надписи, наполнение, время и адрес.',
  'Подтвердим заказ и договоримся о доставке или передаче.',
];

export const publicTrustFacts = [
  'Публичный адрес компании указан в карточках Google и Яндекс.',
  'Часы связи и работы указаны в публичных профилях: ежедневно с 8:00 до 20:00.',
  'На сайте опубликованы рабочие телефоны, почта, Instagram, Telegram и другие профили.',
  'Каталог и примеры работ доступны на сайте и в открытых социальных профилях.',
];

export const aboutFaqs: FaqItem[] = [
  {
    question: 'Где находится Орша Шар?',
    answer:
      'Публичный адрес компании: Витебская область, Оршанский район, Орша, улица Ивана Черняховского, 55.',
  },
  {
    question: 'Когда можно связаться по заказу?',
    answer: 'По публичным данным компании рабочее время указано как ежедневное: с 8:00 до 20:00.',
  },
  {
    question: 'Куда вы доставляете заказы?',
    answer:
      'На сайте и в публичных профилях компания указывает Оршу и Оршанский район. Условия и точное время доставки согласуются при заказе.',
  },
  {
    question: 'Какие данные нужно прислать для расчета?',
    answer:
      'Обычно нужны дата, район, желаемые цвета, формат оформления и ориентир по бюджету. По фото или референсу тоже можно собрать заказ.',
  },
];
