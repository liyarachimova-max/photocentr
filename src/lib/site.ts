// Central, editable site configuration. All unknown data is kept here as
// editable placeholders so the owner can update contact details, brand name,
// and service copy without touching component code.

export const site = {
  brand: {
    name: 'Фотоцентр',
    tagline: 'Фото на документы и печать',
  },
  phone: '+7 (985) 874-01-79',
  phoneHref: '+79858740179',
  phone2: '+7 (909) 913-01-71',
  phone2Href: '+79099130171',
  whatsapp: 'https://wa.me/79858740179',
  telegram: 'https://t.me/fotocentr_msk',
  email: 'vse-0171@yandex.ru',
  address: 'Москва, ул. Молодогвардейская, д. 25, корп. 1',
  addressNote: 'Вход с двора дома',
  addressHref: 'https://yandex.ru/maps/?text=Москва, Молодогвардейская улица, 25к1',
  hours: 'Будни: 11:00–20:00 · Сб–Вс: выходной',
  hoursShort: 'Будни 11–20',
  mapEmbed:
    'https://yandex.ru/map-widget/v1/?ll=37.617635%2C55.755814&z=12',
  privacyUrl: '/privacy',
} as const;

export const services: {
  id: string;
  title: string;
  image: string;
  items: string[];
  cta: string;
  featured?: boolean;
  note?: string;
}[] = [
  {
    id: 'foto-na-dokumenty',
    title: 'Фото на документы',
    image:
      'https://images.pexels.com/photos/36697247/pexels-photo-36697247.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    items: [
      'Фото на российский паспорт',
      'Фото на загранпаспорт',
      'Фото на визу',
      'Фото на водительское удостоверение',
      'Фото на удостоверения и пропуска',
      'Фото для анкет и личных дел',
      'Электронная версия фотографии',
    ],
    cta: 'Заказать фото',
    featured: true,
    note: 'Подготовим фотографию по требованиям конкретного документа',
  },
  {
    id: 'kopirovanie-i-pechat',
    title: 'Копирование, печать и оформление',
    image:
      'https://images.pexels.com/photos/9301887/pexels-photo-9301887.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    items: [
      'Ксерокопирование',
      'Чёрно-белая печать',
      'Цветная печать',
      'Распечатка документов',
      'Печать с телефона',
      'Печать с электронной почты',
      'Сканирование документов',
      'Ламинирование документов',
      'Ламинирование различных форматов',
      'Брошюрирование',
      'Переплёт документов и материалов',
    ],
    cta: 'Заказать печать',
  },
  {
    id: 'pechat-fotografiy',
    title: 'Печать фотографий',
    image:
      'https://images.pexels.com/photos/5842/people-vintage-photo-memories.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    items: [
      'Печать фотографий с телефона',
      'Печать семейных фотографий',
      'Печать фотографий разных форматов',
      'Печать памятных снимков',
    ],
    cta: 'Напечатать фотографии',
  },
];

export const polygraphy: { title: string }[] = [
  { title: 'Визитки' },
  { title: 'Листовки' },
  { title: 'Флаеры' },
  { title: 'Буклеты' },
  { title: 'Календари' },
  { title: 'Плакаты и постеры' },
  { title: 'Печать на подушках' },
  { title: 'Сувенирная продукция' },
  { title: 'Индивидуальные изделия с фотографиями' },
  { title: 'Другие виды печатной продукции' },
];

export const serviceSelectOptions = [
  'Фото на документы',
  'Ксерокопия',
  'Чёрно-белая печать',
  'Цветная печать',
  'Сканирование',
  'Печать фотографий',
  'Ламинирование',
  'Брошюрирование',
  'Визитки',
  'Листовки',
  'Печать на подушках',
  'Другая полиграфия',
  'Индивидуальный заказ',
];
