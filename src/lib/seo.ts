/**
 * SEO settings and per-page metadata (titles, descriptions, keywords, structured data).
 * Domain: `site` in astro.config.mjs — canonical, sitemap.xml and robots.txt are built from it.
 */

export const SITE = {
  name: 'Kafka',
  /** Default description (home page and pages without their own). */
  description:
    'KAFKA — платформа автоматизации ресторанов в Казахстане от OSU Technology. Своё приложение и QR-меню, AI-ассистент в WhatsApp, доставка, агрегаторы и программа лояльности. Работает с iiko и r_keeper.',
  /** Sharing image, 1200×630 (regenerate: node scripts/og.mjs). */
  ogImage: '/og.png',
  logo: '/logo.png',
  /**
   * Ownership confirmation: content of the meta tag from
   * Google Search Console (google-site-verification) and Yandex Webmaster (yandex-verification).
   * Empty — the tag is not output.
   */
  googleVerification: '',
  yandexVerification: '',
  /** Yandex Metrica counter number; empty — the counter is not connected. */
  yandexMetrikaId: '',
  /** Contacts (also hard-coded in the footers of design/project/*.dc.html — change both). */
  phone: '+77475557604',
  email: 'info@kafka.kz',
  address: {
    streetAddress: 'пр. Назарбаева, 119',
    addressLocality: 'Алматы',
    addressCountry: 'KZ',
  },
};

export interface Crumb {
  name: string;
  path: string;
}

export interface PageMeta {
  /** Site path without trailing slash. */
  path: string;
  /** Artboard in design/project/ (without .dc.html). */
  file: string;
  title: string;
  description: string;
  keywords?: string;
  breadcrumbs?: Crumb[];
  /** Output FAQPage markup from `faq` ([{q, a}]) in the artboard's renderVals() — only if the FAQ is visible on the page. */
  faqSchema?: boolean;
  /** Extra JSON-LD nodes for the page. */
  schema?: object[];
}

const home: Crumb = { name: 'Главная', path: '/' };
const integrations: Crumb = { name: 'Интеграции', path: '/integrations' };

export const HOME: Omit<PageMeta, 'file'> = {
  path: '/',
  faqSchema: true,
  title: 'Kafka — приложение, доставка и лояльность для ресторанов в Казахстане',
  description: SITE.description,
  keywords:
    'приложение для ресторана, мобильное приложение для ресторана, приложение для кафе, своё приложение доставки еды, сайт для ресторана с онлайн-заказом, онлайн-заказ для ресторана, QR-меню, электронное меню для ресторана, меню по QR-коду, автоматизация ресторана, автоматизация кафе, автоматизация общепита, платформа для ресторанов, программа для ресторана, доставка для ресторана, своя доставка еды, программа лояльности для ресторана, бонусная программа для кафе, кешбэк для гостей, CRM для ресторана, WhatsApp-бот для заказов, чат-бот для ресторана, Telegram-бот для заказов еды, AI-ассистент для ресторана, прямые заказы без комиссии агрегаторов, агрегаторы Wolt Glovo Яндекс Еда Choco, интеграция iiko, интеграция r_keeper, Kaspi Pay для ресторана, Webkassa, ресторанный бизнес Казахстан, Алматы, Астана, Шымкент, Караганда',
  schema: [
    {
      '@type': 'SoftwareApplication',
      name: 'Kafka',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      inLanguage: ['ru', 'kk', 'en'],
      description:
        'Модульная платформа автоматизации ресторанов: своё приложение, сайт и QR-меню, AI-бот для заказов в WhatsApp и Telegram, агрегаторы Wolt, Glovo, Yandex Eats и Choco в одном окне, доставка, CRM, программа лояльности, бэк-офис и обучение персонала. Фиксированная подписка без комиссии с заказа.',
      featureList: [
        'Приложение, сайт и QR-меню',
        'AI-бот для заказов в WhatsApp и Telegram',
        'Агрегаторы Wolt, Glovo, Yandex Eats, Choco в одном окне',
        'Онлайн-оплаты и фискализация: TipTopPay, Apple Pay, Google Pay, Webkassa',
        'Управление доставкой и курьерами',
        'CRM и аналитика',
        'Маркетинг и программа лояльности',
        'Fidele — скидка растёт с каждым визитом',
        'Бэк-офис, ЭДО и 1С',
        'Обучение персонала',
        'AI-ассистент руководителя',
      ],
      // Offers with real prices are added to /pricing once the placeholder
      // prices are confirmed — see docs/GEO-TODO.md («Цены и цифры»).
    },
  ],
};

export const PAGES: PageMeta[] = [
  {
    path: '/products',
    file: 'Products',
    title: 'Модули Kafka — приложение, QR-меню, WhatsApp-бот, CRM для ресторана',
    description:
      'Модули Kafka для ресторанов и кафе: мобильное приложение и QR-меню, AI-бот для заказов в WhatsApp и Telegram, агрегаторы в одном окне, доставка, CRM, лояльность, бэк-офис и 1С.',
    keywords:
      'мобильное приложение для ресторана, приложение для доставки еды, брендированное приложение для кафе, QR-меню для ресторана, QR-меню для кафе, электронное меню, заказ по QR-коду за столом, оплата по QR-коду, WhatsApp-бот для заказов, WhatsApp для ресторана, Telegram-бот для заказов, AI-ассистент для ресторана, агрегаторы в одном окне, заказы Wolt Glovo Яндекс Еда Choco в одном окне, управление доставкой, курьерская доставка для ресторана, CRM для ресторана, база гостей ресторана, рассылки гостям, программа лояльности для ресторана, бонусная карта кафе, кешбэк, Fidele, бэк-офис ресторана, учёт в ресторане, интеграция с 1С, обучение персонала ресторана, Казахстан',
    breadcrumbs: [home, { name: 'Продукты', path: '/products' }],
  },
  {
    path: '/qr-menu',
    file: 'QrMenu',
    title: 'QR-меню для ресторана — электронное меню с заказом и оплатой — Kafka',
    description:
      'Электронное QR-меню для ресторанов и кафе: гость заказывает и платит без официанта и без приложения. Меню и стоп-лист из iiko или r_keeper, оплата онлайн, чеки Webkassa. Запуск от 3 дней.',
    keywords:
      'QR-меню, QR-меню для ресторана, QR-меню для кафе, электронное меню, электронное меню для ресторана, меню по QR-коду, заказ по QR-коду, заказ с QR за столом, оплата по QR-коду в ресторане, бесконтактное меню, онлайн-меню для кафе, QR-меню Казахстан, QR-меню Алматы, QR-меню Астана',
    breadcrumbs: [home, { name: 'Продукты', path: '/products' }, { name: 'QR-меню', path: '/qr-menu' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Электронное QR-меню для ресторанов',
        serviceType: 'QR-меню с заказом и оплатой за столом',
        description:
          'Электронное меню по QR-коду на столе: гость заказывает и оплачивает без официанта и без скачивания приложения. Меню, цены и стоп-лист синхронизируются с iiko или r_keeper, заказ сразу попадает в кассу, оплата через TipTopPay, Apple Pay и Google Pay, чеки через Webkassa.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/whatsapp-ai',
    file: 'WhatsappAi',
    title: 'AI-бот для ресторана в WhatsApp — приём заказов без оператора — Kafka',
    description:
      'AI-ассистент для ресторана в WhatsApp и Telegram: отвечает гостям, собирает заказ по меню, выставляет счёт и передаёт оплаченный заказ в кассу. Русский и казахский, без комиссии с заказа.',
    keywords:
      'WhatsApp-бот для заказов, WhatsApp-бот для ресторана, чат-бот для ресторана, чат-бот для доставки еды, приём заказов в WhatsApp, WhatsApp Business для ресторана, WhatsApp Business API, Telegram-бот для заказов еды, Telegram-бот для кафе, AI-ассистент для ресторана, ИИ для ресторана, нейросеть для ресторана, автоответчик для заказов, AI-бот Казахстан',
    breadcrumbs: [home, { name: 'Продукты', path: '/products' }, { name: 'AI-бот в WhatsApp', path: '/whatsapp-ai' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'AI-бот для приёма заказов в WhatsApp и Telegram',
        serviceType: 'AI-ассистент для приёма заказов и оплаты в мессенджерах',
        description:
          'Бот отвечает гостям в WhatsApp и Telegram на русском и казахском, собирает заказ по меню из iiko или r_keeper, выставляет счёт и передаёт оплаченный заказ в кассу и на кухню без участия оператора.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/integrations',
    file: 'Integrations',
    title: 'Интеграции Kafka — r_keeper, iiko, 1С, Poster, Wolt, Glovo, Kaspi',
    description:
      'Kafka подключается к r_keeper, iiko, 1С и Poster, агрегаторам Wolt, Glovo, Yandex Eats и Choco, к TipTopPay, Webkassa, WhatsApp и Telegram. Без смены кассы.',
    keywords:
      'интеграция r_keeper, интеграция rkeeper, интеграция iiko, iiko доставка, iiko агрегаторы, интеграция 1С для ресторана, интеграция Poster, интеграция с кассой ресторана, интеграция Wolt, интеграция Glovo, интеграция Яндекс Еда, интеграция Yandex Eats, интеграция Choco, Kaspi Pay для ресторана, оплата Kaspi, Webkassa, онлайн-касса, ОФД, TipTopPay, интеграция WhatsApp, интеграция Telegram, агрегаторы в кассу, заказы с агрегаторов в iiko, заказы с агрегаторов в r_keeper, синхронизация меню и стоп-листа, Казахстан',
    breadcrumbs: [home, integrations],
  },
  {
    path: '/integrations/rkeeper',
    file: 'IntegrationRkeeper',
    title: 'Интеграция r_keeper (R-Keeper) с доставкой и агрегаторами — Kafka',
    description:
      'Интеграция r_keeper с приложением, сайтом, WhatsApp-ботом и агрегаторами Wolt, Glovo, Yandex Eats, Choco. Заказы сразу в кассу, единое меню и стоп-лист. Запуск от 3 дней.',
    keywords:
      'интеграция r_keeper, интеграция rkeeper, интеграция r-keeper, интеграция R-Keeper 7, р кипер, ркипер интеграция, эр кипер, r_keeper доставка, r_keeper delivery, r_keeper агрегаторы, r_keeper Wolt, r_keeper Glovo, r_keeper Яндекс Еда, r_keeper Yandex Eats, r_keeper Choco, r_keeper приложение, r_keeper сайт, r_keeper QR-меню, r_keeper WhatsApp, r_keeper стоп-лист, r_keeper Kaspi, r_keeper Казахстан, r_keeper Алматы, r_keeper Астана, заказы в r_keeper автоматически',
    breadcrumbs: [home, integrations, { name: 'r_keeper', path: '/integrations/rkeeper' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Интеграция с r_keeper',
        serviceType: 'Интеграция кассы r_keeper с каналами продаж и агрегаторами',
        description:
          'Подключение кассы r_keeper (R-Keeper) к приложению, сайту, QR-меню, WhatsApp- и Telegram-боту и агрегаторам Wolt, Glovo, Yandex Eats и Choco: заказы автоматически попадают в кассу, меню и стоп-лист синхронизируются.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/integrations/iiko',
    file: 'IntegrationIiko',
    title: 'Интеграция iiko с доставкой и агрегаторами — Kafka',
    description:
      'Интеграция iiko с приложением, сайтом, QR-меню, WhatsApp-ботом и агрегаторами Wolt, Glovo, Yandex Eats, Choco. Заказы сразу в кассу, единое меню и стоп-лист. Запуск от 3 дней.',
    keywords:
      'интеграция iiko, iiko доставка, iiko агрегаторы, iiko Wolt, iiko Glovo, iiko Яндекс Еда, iiko Yandex Eats, iiko Choco, iiko приложение, iiko сайт, iiko QR-меню, iiko WhatsApp, iiko стоп-лист, iiko Казахстан, iiko Алматы, iiko Астана, айко интеграция, интеграция айко, заказы в iiko автоматически',
    breadcrumbs: [home, integrations, { name: 'iiko', path: '/integrations/iiko' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Интеграция с iiko',
        serviceType: 'Интеграция кассы iiko с каналами продаж и агрегаторами',
        description:
          'Подключение кассы iiko к приложению, сайту, QR-меню, WhatsApp- и Telegram-боту и агрегаторам Wolt, Glovo, Yandex Eats и Choco: заказы автоматически попадают в кассу, меню и стоп-лист синхронизируются.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/integrations/wolt',
    file: 'IntegrationWolt',
    title: 'Интеграция Wolt с кассой ресторана — iiko, r_keeper — Kafka',
    description:
      'Подключение Wolt к iiko, r_keeper, 1С и Poster через Kafka: заказы в одно окно и сразу в кассу, синхронизация меню и стоп-листа. Kafka — без комиссии с заказа. Запуск от 3 дней.',
    keywords:
      'интеграция Wolt, подключить ресторан к Wolt, Wolt для ресторанов, Wolt интеграция с кассой, Wolt iiko, Wolt r_keeper, заказы Wolt в кассу, агрегаторы в одном окне, один планшет вместо четырёх, синхронизация меню и стоп-листа, Wolt Казахстан, Wolt Алматы, Wolt Астана',
    breadcrumbs: [home, integrations, { name: 'Wolt', path: '/integrations/wolt' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Интеграция Wolt с кассой ресторана',
        serviceType: 'Подключение агрегатора Wolt к POS и каналам продаж',
        description:
          'Подключение Wolt к кассам iiko, r_keeper, 1С и Poster через Kafka: заказы из Wolt приходят в одно окно вместе с другими агрегаторами и автоматически попадают в кассу, меню и стоп-лист синхронизируются.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/integrations/glovo',
    file: 'IntegrationGlovo',
    title: 'Интеграция Glovo с iiko и R-Keeper — Kafka',
    description:
      'Подключение Glovo к iiko, r_keeper, 1С и Poster через Kafka: заказы в одно окно и сразу в кассу, меню и стоп-лист синхронизируются. Kafka — без комиссии с заказа. Запуск от 3 дней.',
    keywords:
      'интеграция Glovo, подключить ресторан к Glovo, Glovo для партнёров, Glovo интеграция с кассой, Glovo iiko, Glovo r_keeper, заказы Glovo в кассу, агрегаторы в одном окне, один планшет вместо четырёх, синхронизация меню и стоп-листа, Glovo Казахстан, Glovo Алматы, Glovo Астана',
    breadcrumbs: [home, integrations, { name: 'Glovo', path: '/integrations/glovo' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Интеграция Glovo с кассой ресторана',
        serviceType: 'Подключение агрегатора Glovo к POS и каналам продаж',
        description:
          'Подключение Glovo к кассам iiko, r_keeper, 1С и Poster через Kafka: заказы из Glovo приходят в одно окно вместе с другими агрегаторами и автоматически попадают в кассу, меню и стоп-лист синхронизируются.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/integrations/yandex',
    file: 'IntegrationYandex',
    title: 'Интеграция Яндекс Еды с POS-системой ресторана — Kafka',
    description:
      'Подключение Яндекс Еды (Yandex Eats) к iiko, r_keeper, 1С и Poster: заказы сразу в кассу, единое меню и стоп-лист, все агрегаторы в одном окне. Запуск от 3 рабочих дней.',
    keywords:
      'интеграция Яндекс Еда, интеграция Yandex Eats, подключить ресторан к Яндекс Еде, Яндекс Еда для ресторанов, Яндекс Еда iiko, Яндекс Еда r_keeper, заказы Яндекс Еды в кассу, агрегаторы в одном окне, один планшет вместо четырёх, синхронизация меню и стоп-листа, Яндекс Еда Казахстан, Яндекс Еда Алматы, Яндекс Еда Астана',
    breadcrumbs: [home, integrations, { name: 'Яндекс Еда', path: '/integrations/yandex' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Интеграция Яндекс Еды с кассой ресторана',
        serviceType: 'Подключение агрегатора Яндекс Еда (Yandex Eats) к POS и каналам продаж',
        description:
          'Подключение Яндекс Еды (Yandex Eats) к кассам iiko, r_keeper, 1С и Poster через Kafka: заказы приходят в одно окно вместе с другими агрегаторами и автоматически попадают в кассу, меню и стоп-лист синхронизируются.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/pricing',
    file: 'Pricing',
    title: 'Тарифы Kafka — стоимость приложения и доставки для ресторана',
    description:
      'Тарифы Kafka Старт, Рост и Сеть: фиксированная подписка за модули и точки без комиссии с заказа. Посчитайте стоимость для своего заведения.',
    keywords:
      'стоимость приложения для ресторана, сколько стоит приложение для ресторана, цена приложения для кафе, стоимость QR-меню, цена программы лояльности, стоимость автоматизации ресторана, тарифы для ресторанов, подписка без комиссии с заказа, доставка без комиссии, цена интеграции r_keeper, цена интеграции iiko, стоимость WhatsApp-бота, тенге, Казахстан',
    breadcrumbs: [home, { name: 'Тарифы', path: '/pricing' }],
    faqSchema: true,
  },
  {
    path: '/partners',
    file: 'Partners',
    title: 'Партнёрская программа Kafka для дилеров и интеграторов',
    description:
      'Партнёрская программа Kafka для дилеров r_keeper и iiko, интеграторов и агентств: вознаграждение за подключённые заведения и поддержка внедрений.',
    keywords:
      'партнёрская программа для дилеров, партнёрская программа для интеграторов, дилер r_keeper, дилер iiko, интегратор ресторанных систем, агентское вознаграждение, реферальная программа, партнёрство HoReCa, Казахстан',
    breadcrumbs: [home, { name: 'Партнёрам', path: '/partners' }],
  },
];

export const abs = (path: string, site: URL) => new URL(path, site).href.replace(/\/$/, path === '/' ? '/' : '');

/** JSON-LD for a page: organization + website on every page, breadcrumbs, FAQ and extra nodes. */
export function pageSchema(
  site: URL,
  page: Pick<PageMeta, 'path' | 'breadcrumbs' | 'schema'>,
  faq?: { q: string; a: string }[],
) {
  const orgId = abs('/', site) + '#organization';
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE.name,
      alternateName: 'KAFKA.KZ',
      url: abs('/', site),
      logo: abs(SITE.logo, site),
      description: SITE.description,
      // Disambiguation from Apache Kafka / Franz Kafka: the brand is always
      // described as the restaurant platform by OSU Technology (docs/GEO-TODO.md).
      parentOrganization: { '@type': 'Organization', name: 'OSU Technology' },
      areaServed: { '@type': 'Country', name: 'Казахстан' },
      telephone: SITE.phone,
      email: SITE.email,
      address: { '@type': 'PostalAddress', ...SITE.address },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: 'KZ',
        availableLanguage: ['ru', 'kk'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': abs('/', site) + '#website',
      name: SITE.name,
      url: abs('/', site),
      inLanguage: 'ru',
      publisher: { '@id': orgId },
    },
  ];
  if (page.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: abs(c.path, site),
      })),
    });
  }
  if (faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  for (const node of page.schema ?? []) graph.push({ provider: { '@id': orgId }, url: abs(page.path, site), ...node });
  return { '@context': 'https://schema.org', '@graph': graph };
}
