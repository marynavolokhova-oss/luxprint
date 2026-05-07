/**
 * SITE CONFIG
 * Усі дані сайту в одному файлі. Змінили тут — оновилось скрізь.
 */

export const SITE = {
  name: 'LuxPrint',
  fullName: 'LuxPrint — Студія друку та вишивки',
  tagline: 'Рекламно-виробнича компанія',
  url: 'https://luxprintstudio.com',
  description: 'Друк, брендування, вишивка. Власне виробництво у Рівному, доставка по всій Україні. Тираж від 2 одиниць.',
  locale: 'uk-UA',
  lang: 'uk',
} as const;

export const CONTACTS = {
  phones: [
    { display: '+38 (067) 936 83 14', tel: '+380679368314' },
    { display: '+38 (050) 435 09 97', tel: '+380504350997' },
  ],
  email: 'lux.print.rv@gmail.com',
  address: {
    short: 'м. Рівне, вул. Гагаріна 39, офіс 24',
    full: 'м. Рівне, вул. Гагаріна 39, офіс 24',
    city: 'Рівне',
    region: 'Рівненська область',
    country: 'Україна',
    postalCode: '33013',
    coordinates: {
      lat: 50.6199,
      lng: 26.2516,
    },
  },
  delivery: 'по всій Україні',
  workingHours: 'Пн-Пт 9:00-18:00',
  socials: {
    telegram: 'https://t.me/luxprint_studio',
    instagram: 'https://www.instagram.com/lux_print_studio/',
    facebook: 'https://www.facebook.com/Maestro.Lux.Print/',
    viber: 'viber://chat?number=%2B380679368314',
  },
} as const;

export const NAV_MAIN = [
  {
    label: 'Послуги',
    href: '/poslugy/',
    submenu: [
      { label: 'Друк та поліграфія', href: '/poslugy/druk/', color: 'lemon' },
      { label: 'Сувенірна продукція', href: '/poslugy/suveniry/', color: 'sky' },
      { label: 'Вишивка', href: '/poslugy/vyshyvka/', color: 'mint' },
    ],
  },
  { label: 'Портфоліо', href: '/portfolio/' },
  { label: 'Для бізнесу', href: '/dlya-biznesu/' },
  { label: 'Контакти', href: '/kontakty/' },
] as const;

export const NAV_FOOTER = {
  poslugy: {
    title: 'Послуги',
    links: [
      { label: 'Друк та поліграфія', href: '/poslugy/druk/' },
      { label: 'Сувенірна продукція', href: '/poslugy/suveniry/' },
      { label: 'Вишивка', href: '/poslugy/vyshyvka/' },
      { label: 'Для бізнесу', href: '/dlya-biznesu/' },
    ],
  },
  company: {
    title: 'Компанія',
    links: [
      { label: 'Портфоліо', href: '/portfolio/' },
      { label: 'Часті питання', href: '/faq/' },
      { label: 'Контакти', href: '/kontakty/' },
    ],
  },
} as const;

export const TRUST_BADGES = [
  { icon: 'factory', text: 'Власне виробництво\nта контроль якості' },
  { icon: 'package', text: 'Тираж від 2х\nодиниць' },
  { icon: 'medal', text: '10+', subtext: 'Років досвіду' },
] as const;

export const ADVANTAGES = [
  {
    number: '01',
    title: 'Повний цикл',
    description: 'Від ідеї та дизайну — до готової продукції з доставкою.',
    color: 'mint',
  },
  {
    number: '02',
    title: 'Досвід',
    description: 'Понад 10 років перетворюємо ідеї на реальність.',
    color: 'sand',
  },
  {
    number: '03',
    title: 'Індивідуальні рішення',
    description: 'Підбираємо матеріали, технології та дизайн під ваші задачі та бюджет.',
    color: 'sky',
  },
  {
    number: '04',
    title: 'Якість',
    description: 'Контролюємо кожен етап виробництва — щоб ви отримували бездоганний результат.',
    color: 'lemon',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: "Зв'яжіться з нами",
    description: 'Напишіть чи зателефонуйте — розкажіть, що хочете надрукувати чи забрендувати. Навіть якщо у вас ще немає готового макета — ми допоможемо з дизайном.',
  },
  {
    number: '02',
    title: 'Узгодьте деталі',
    description: 'Наші спеціалісти підберуть матеріали, адаптують ваш дизайн або створять новий з нуля. Ви отримаєте фінальний макет та чіткий прорахунок вартості.',
  },
  {
    number: '03',
    title: 'Друкуймо',
    description: 'Після затвердження макета ми одразу запускаємо продукцію в виробництво. Через кілька днів готова продукція буде у вас — з доставкою по всій Україні.',
  },
] as const;

// Категорії послуг (для хабів і головної)
export const SERVICE_CATEGORIES = [
  {
    slug: 'druk',
    title: 'Друк та поліграфія',
    color: 'lemon',
    href: '/poslugy/druk/',
    items: [
      'Друк на банерах',
      'УФ друк',
      'Друк на тканині та одязі',
      'Шовкодрук',
      'Друк кольоровий та ч/б',
      'Друк ч/б',
      'Друк на металі та пластику',
    ],
  },
  {
    slug: 'suveniry',
    title: 'Сувенірна продукція',
    color: 'sky',
    href: '/poslugy/suveniry/',
    items: [
      'Друк на чашках',
      'Брендування одягу',
      'Корпоративні подарунки',
      'Брендування блокнотів, ручок, брелків',
      'Виготовлення та друк екосумок',
    ],
  },
  {
    slug: 'vyshyvka',
    title: "Комп'ютерна вишивка",
    color: 'mint',
    href: '/poslugy/vyshyvka/',
    items: [
      'Вишивка на текстилі',
      'Вишивка логотипів',
      'Брендування спецодягу та форми',
      'Виготовлення шевронів',
      'Вишивка на шкірі та інших матеріалах',
    ],
  },
] as const;
