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
const products: Crumb = { name: 'Продукты', path: '/products' };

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
    breadcrumbs: [home, products],
  },
  {
    path: '/qr-menu',
    file: 'QrMenu',
    title: 'QR-меню для ресторана — электронное меню с заказом и оплатой — Kafka',
    description:
      'Электронное QR-меню для ресторанов и кафе: гость заказывает и платит без официанта и без приложения. Меню и стоп-лист из iiko или r_keeper, оплата онлайн, чеки Webkassa. Запуск от 3 дней.',
    keywords:
      'QR-меню, QR-меню для ресторана, QR-меню для кафе, электронное меню, электронное меню для ресторана, меню по QR-коду, заказ по QR-коду, заказ с QR за столом, оплата по QR-коду в ресторане, бесконтактное меню, онлайн-меню для кафе, QR-меню Казахстан, QR-меню Алматы, QR-меню Астана',
    breadcrumbs: [home, products, { name: 'QR-меню', path: '/qr-menu' }],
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
    breadcrumbs: [home, products, { name: 'AI-бот в WhatsApp', path: '/whatsapp-ai' }],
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
    path: '/mobile-app',
    file: 'MobileApp',
    title: 'Мобильное приложение для ресторана и кафе под ваш бренд — Kafka',
    description:
      'Своё приложение для ресторана в App Store и Google Play, сайт с онлайн-заказом и Telegram Mini App. Меню и стоп-лист из iiko или r_keeper, онлайн-оплата, бонусы. Без комиссии с заказа.',
    keywords:
      'мобильное приложение для ресторана, приложение для ресторана, приложение для кафе, приложение для кофейни, приложение для доставки еды, своё приложение для ресторана, брендированное приложение, разработка приложения для ресторана, создать приложение для кафе, сайт для ресторана, сайт для ресторана с онлайн-заказом, онлайн-заказ для ресторана, Telegram Mini App для ресторана, прямые заказы без комиссии, приложение для ресторана Казахстан, Алматы, Астана',
    breadcrumbs: [home, products, { name: 'Мобильное приложение', path: '/mobile-app' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Мобильное приложение и сайт для ресторана',
        serviceType: 'Разработка брендированного приложения и сайта с онлайн-заказом',
        description:
          'Приложение под бренд ресторана в App Store и Google Play, веб-приложение, сайт с онлайн-заказом и Telegram Mini App. Меню и стоп-лист синхронизируются с iiko или r_keeper, онлайн-оплата и бонусы гостей.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/aggregators',
    file: 'Aggregators',
    title: 'Агрегаторы в одном окне — Wolt, Glovo, Яндекс Еда, Choco — Kafka',
    description:
      'Все заказы Wolt, Glovo, Yandex Eats и Choco в одном окне и сразу в кассе iiko или r_keeper. Меню и стоп-лист синхронизируются автоматически. Один планшет вместо четырёх, запуск от 3 дней.',
    keywords:
      'агрегаторы в одном окне, все агрегаторы в одном планшете, заказы Wolt Glovo Яндекс Еда в одном окне, управление агрегаторами доставки, агрегаторы доставки для ресторана, Wolt Glovo Yandex Eats Choco, агрегаторы в кассу, заказы с агрегаторов в iiko, заказы с агрегаторов в r_keeper, синхронизация стоп-листа, один планшет вместо четырёх, Choco для ресторана, Chocofood, Казахстан, Алматы, Астана',
    breadcrumbs: [home, products, { name: 'Агрегаторы в одном окне', path: '/aggregators' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Агрегаторы доставки в одном окне',
        serviceType: 'Объединение заказов агрегаторов доставки и передача в кассу',
        description:
          'Заказы Wolt, Glovo, Yandex Eats и Choco в одном окне и автоматически в кассе iiko, r_keeper, 1С или Poster; меню и стоп-лист синхронизируются во всех агрегаторах.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/delivery',
    file: 'Delivery',
    title: 'Доставка для ресторана — автоматический выбор курьерской службы — Kafka',
    description:
      'Модуль доставки Kafka для ресторанов и кафе: сравнивает курьерские службы по цене и времени и сам выбирает лучшую для каждого заказа. Свои курьеры и службы доставки в одном окне.',
    keywords:
      'доставка для ресторана, своя доставка еды, служба доставки для ресторана, курьерская доставка для кафе, программа для доставки еды, управление курьерами, логистика доставки еды, автоматизация доставки, выбор курьерской службы, доставка без агрегаторов, доставка еды Казахстан, Алматы, Астана',
    breadcrumbs: [home, products, { name: 'Доставка', path: '/delivery' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Модуль доставки для ресторанов',
        serviceType: 'Автоматизация доставки и выбор курьерской службы',
        description:
          'Для каждого заказа модуль сравнивает курьерские службы по цене и времени и выбирает лучшую; свои курьеры и внешние службы в одном окне, заказы — в кассе iiko или r_keeper.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/crm',
    file: 'Crm',
    title: 'CRM для ресторана и кафе — база гостей и аналитика — Kafka',
    description:
      'CRM для ресторанов: карточка гостя по всем каналам, история и статусы заказов, средний чек и частота визитов, меню-инжиниринг и аналитика по точкам. Работает с iiko и r_keeper.',
    keywords:
      'CRM для ресторана, CRM для кафе, CRM для общепита, CRM для кофейни, база гостей ресторана, учёт гостей, карточка гостя, аналитика ресторана, аналитика продаж ресторана, меню-инжиниринг, анализ меню ресторана, сегментация гостей, рассылки гостям ресторана, CRM Казахстан, Алматы, Астана',
    breadcrumbs: [home, products, { name: 'CRM и аналитика', path: '/crm' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'CRM для ресторанов',
        serviceType: 'CRM, база гостей и аналитика для ресторанов и кафе',
        description:
          'Карточка гостя по всем каналам продаж, история и статусы заказов, меню-инжиниринг, аналитика по каналам и точкам, сегменты для рассылок.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/loyalty',
    file: 'Loyalty',
    title: 'Программа лояльности для ресторана и кафе — бонусы и рассылки — Kafka',
    description:
      'Программа лояльности для ресторанов и кафе: бонусы, промокоды и уровни гостей, сегменты и рассылки в push, SMS и WhatsApp, мини-игры в приложении. Работает с iiko и r_keeper.',
    keywords:
      'программа лояльности для ресторана, программа лояльности для кафе, программа лояльности для кофейни, бонусная программа для ресторана, бонусная система для кафе, бонусная карта, электронная карта лояльности, кешбэк для гостей, промокоды для ресторана, push-рассылки, WhatsApp-рассылка гостям, SMS-рассылка ресторана, удержание гостей, программа лояльности Казахстан, Алматы, Астана',
    breadcrumbs: [home, products, { name: 'Программа лояльности', path: '/loyalty' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Программа лояльности для ресторанов',
        serviceType: 'Бонусная программа, уровни гостей и рассылки',
        description:
          'Бонусы, промокоды и прогрессивные уровни гостей, рассылки в push, SMS и WhatsApp по сегментам, мини-игры в приложении.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/fidele',
    file: 'Fidele',
    title: 'Fidele — программа лояльности со скидкой за визиты подряд — Kafka',
    description:
      'Fidele — программа лояльности для кофеен и ресторанов, где скидка растёт с каждым визитом подряд. Пропустил срок — серия начинается заново. Гостям выгодно возвращаться, а не ждать акций.',
    keywords:
      'Fidele, Fidele лояльность, скидка за визиты, растущая скидка, накопительная скидка, программа лояльности для кофейни, программа лояльности для кафе, геймификация лояльности, серия визитов, удержание гостей, частота визитов, Казахстан, Алматы',
    breadcrumbs: [home, products, { name: 'Fidele', path: '/fidele' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Fidele — программа лояльности со скидкой за визиты подряд',
        serviceType: 'Программа лояльности с растущей скидкой',
        description:
          'Скидка гостя растёт с каждым визитом подряд; если гость пропустил срок, серия начинается заново.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/back-office',
    file: 'BackOffice',
    title: 'Бэк-офис ресторана — ЭДО, закупки и оприходование в 1С — Kafka',
    description:
      'Бэк-офис для ресторанов и кафе: электронный документооборот с поставщиками, оприходование накладных и ЭСФ в 1С без ручного ввода, заказы поставщикам по остаткам в пару кликов.',
    keywords:
      'бэк-офис ресторана, учёт в ресторане, складской учёт в ресторане, закупки ресторана, ЭДО для ресторана, электронный документооборот с поставщиками, ЭСФ, оприходование в 1С, интеграция 1С для ресторана, 1С для ресторана, заказ поставщикам, автоматизация закупок, Казахстан, Алматы, Астана',
    breadcrumbs: [home, products, { name: 'Бэк-офис и 1С', path: '/back-office' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Бэк-офис для ресторанов',
        serviceType: 'ЭДО с поставщиками, закупки и оприходование в 1С',
        description:
          'Электронный документооборот с поставщиками, оприходование накладных и ЭСФ в 1С без ручного ввода, заказы поставщикам по остаткам.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/ai-assistant',
    file: 'AiAssistant',
    title: 'AI-ассистент для владельца ресторана — отчёты по точкам в чате — Kafka',
    description:
      'AI-ассистент руководителя ресторана: спросите в чате о выручке, отменах и продажах — и сразу получите цифры и графики по каждой точке. Без ручного сбора отчётов.',
    keywords:
      'AI-ассистент руководителя, AI для управления рестораном, AI-аналитика для ресторана, искусственный интеллект для ресторана, AI для владельца ресторана, отчёты по точкам, управление сетью ресторанов, отчёт по выручке ресторана, аналитика сети ресторанов, Казахстан',
    breadcrumbs: [home, products, { name: 'AI-ассистент', path: '/ai-assistant' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'AI-ассистент руководителя ресторана',
        serviceType: 'AI-аналитика и отчёты по точкам в чате',
        description:
          'Владелец или управляющий задаёт вопрос в чате и получает цифры и графики по каждой точке: выручка, отмены, средний чек, продажи блюд.',
        areaServed: { '@type': 'Country', name: 'Казахстан' },
      },
    ],
  },
  {
    path: '/training',
    file: 'Training',
    title: 'Обучение персонала ресторана — видеокурсы по iiko, r_keeper и сервису — Kafka',
    description:
      'Видеоплатформа для обучения персонала ресторана: курсы по работе в iiko и r_keeper, стандарты сервиса вашего заведения, прогресс каждого сотрудника. Новички готовы к смене быстрее.',
    keywords:
      'обучение персонала ресторана, обучение официантов, обучение кассиров, обучение бариста, стандарты сервиса, стандарты обслуживания в ресторане, обучение работе в iiko, обучение r_keeper, видеокурсы для персонала, онлайн-обучение персонала общепита, Казахстан',
    breadcrumbs: [home, products, { name: 'Обучение персонала', path: '/training' }],
    faqSchema: true,
    schema: [
      {
        '@type': 'Service',
        name: 'Обучение персонала ресторанов',
        serviceType: 'Видеоплатформа для обучения персонала общепита',
        description:
          'Видеокурсы по работе на кассах iiko и r_keeper, по работе с Kafka и стандартам сервиса заведения; прогресс каждого сотрудника по точкам.',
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
    title: 'Интеграция r_keeper (rkeeper) с доставкой и агрегаторами — Kafka',
    description:
      'Интеграция rkeeper (R-Keeper) с приложением, сайтом, QR-меню, WhatsApp-ботом и агрегаторами Wolt, Glovo, Яндекс Еда, Choco. Заказы сразу в кассу, единое меню и стоп-лист. Запуск от 3 дней.',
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
