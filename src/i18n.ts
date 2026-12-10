export const languages = ['hu', 'en'] as const;
export type Lang = (typeof languages)[number];

export const otherLang = (lang: Lang): Lang => (lang === 'hu' ? 'en' : 'hu');

type RouteKey =
  | 'home'
  | 'about'
  | 'products'
  | 'category'
  | 'product'
  | 'quote'
  | 'thanks'
  | 'contact'
  | 'imprint'
  | 'privacy';

const routes: Record<RouteKey, Record<Lang, string>> = {
  home: { hu: '/hu/', en: '/en/' },
  about: { hu: '/hu/rolunk/', en: '/en/about/' },
  products: { hu: '/hu/termekek/', en: '/en/products/' },
  category: { hu: '/hu/termekek/', en: '/en/products/' },
  product: { hu: '/hu/termek/', en: '/en/product/' },
  quote: { hu: '/hu/ajanlatkeres/', en: '/en/quote/' },
  thanks: { hu: '/hu/koszonjuk/', en: '/en/thank-you/' },
  contact: { hu: '/hu/kapcsolat/', en: '/en/contact/' },
  imprint: { hu: '/hu/impresszum/', en: '/en/imprint/' },
  privacy: { hu: '/hu/adatvedelem/', en: '/en/privacy/' },
};

/** URL of a page in the given language; `param` is the category or product id. */
export function path(lang: Lang, key: RouteKey, param?: string): string {
  const base = routes[key][lang];
  return param ? `${base}${param}/` : base;
}

/** Picks the *_hu or *_en field of a content entry. */
export function pick(data: Record<string, unknown>, field: string, lang: Lang): string {
  const value = data[`${field}_${lang}`] ?? data[`${field}_hu`];
  return typeof value === 'string' ? value : '';
}

export function formatPrice(price: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'hu' ? 'hu-HU' : 'en-GB', {
    style: 'currency',
    currency: 'HUF',
    maximumFractionDigits: 0,
  }).format(price);
}

export const ui = {
  hu: {
    langName: 'Magyar',
    switchTo: 'English',
    nav: { home: 'Kezdőlap', about: 'Rólunk', products: 'Termékek', quote: 'Ajánlatkérés', contact: 'Kapcsolat' },
    menu: 'Menü',
    heroCta: 'Ajánlatot kérek',
    heroSecondary: 'Termékek megtekintése',
    uspTitle: 'Miért minket válasszon?',
    usps: [
      { title: 'Tartós minőség', text: 'Ütésálló, hosszú élettartamú műanyag termékek napi ipari használatra.' },
      { title: 'Élelmiszeripari kivitel', text: 'Élelmiszerrel érintkezhető, könnyen tisztítható rekeszek és ládák.' },
      { title: 'Gyors kiszolgálás', text: 'Raktárról, rövid határidővel szállítunk – kis és nagy tételben is.' },
      { title: 'Egyedi igények', text: 'Színre, méretre, feliratozásra szabott megoldások, bérmunka is.' },
    ],
    categoriesTitle: 'Termékkategóriák',
    featuredTitle: 'Kiemelt termékek',
    sectorsTitle: 'Kiknek ajánljuk?',
    sectors: ['Mezőgazdaság', 'Élelmiszeripar', 'Húsipar', 'Raktározás és logisztika', 'Ipar és gyártás', 'Kereskedelem'],
    ctaTitle: 'Nem találja, amit keres?',
    ctaText: 'Írja meg, mire van szüksége, és 1 munkanapon belül ajánlatot küldünk.',
    productCount: (n: number) => `${n} termék`,
    allProducts: 'Összes termék',
    allCategories: 'Összes',
    search: 'Keresés a termékek között…',
    noResults: 'Nincs a keresésnek megfelelő termék.',
    details: 'Részletek',
    code: 'Cikkszám',
    specs: 'Műszaki adatok',
    spec: {
      dimensions: 'Méretek',
      weight: 'Tömeg',
      volume: 'Térfogat',
      load_capacity: 'Teherbírás',
      material: 'Anyag',
      colors: 'Színek',
      food_safe: 'Élelmiszeripari',
    },
    yes: 'Igen',
    price: 'Ár',
    priceOnRequest: 'Ár ajánlatkérés alapján',
    priceNoteDefault: '+ ÁFA / db',
    datasheet: 'Adatlap letöltése (PDF)',
    requestQuote: 'Ajánlatot kérek erre a termékre',
    related: 'Kapcsolódó termékek',
    breadcrumbHome: 'Kezdőlap',
    quoteTitle: 'Ajánlatkérés',
    quoteIntro: 'Töltse ki az űrlapot, és rövid időn belül személyre szabott ajánlatot küldünk.',
    form: {
      name: 'Név',
      company: 'Cégnév',
      phone: 'Telefonszám',
      email: 'E-mail cím',
      product: 'Termék',
      productNone: '– Válasszon terméket (nem kötelező) –',
      quantity: 'Mennyiség',
      message: 'Üzenet',
      consent: 'Elolvastam és elfogadom az',
      consentLink: 'adatkezelési tájékoztatót',
      submit: 'Ajánlatkérés elküldése',
      required: 'kötelező',
    },
    thanksTitle: 'Köszönjük megkeresését!',
    thanksText: 'Ajánlatkérését megkaptuk, hamarosan felvesszük Önnel a kapcsolatot.',
    backHome: 'Vissza a kezdőlapra',
    contactTitle: 'Kapcsolat',
    contact: {
      office: 'Székhely',
      site: 'Telephely',
      phone: 'Telefon',
      email: 'E-mail',
      taxNumber: 'Adószám',
      regNumber: 'Cégjegyzékszám',
      hours: 'Nyitvatartás',
    },
    footer: { imprint: 'Impresszum', privacy: 'Adatkezelési tájékoztató', rights: 'Minden jog fenntartva.' },
  },
  en: {
    langName: 'English',
    switchTo: 'Magyar',
    nav: { home: 'Home', about: 'About us', products: 'Products', quote: 'Request a quote', contact: 'Contact' },
    menu: 'Menu',
    heroCta: 'Request a quote',
    heroSecondary: 'Browse products',
    uspTitle: 'Why choose us?',
    usps: [
      { title: 'Lasting quality', text: 'Impact-resistant, long-life plastic products built for daily industrial use.' },
      { title: 'Food-grade', text: 'Food-contact approved crates and boxes that are easy to clean.' },
      { title: 'Fast service', text: 'Delivered from stock at short notice – small and large quantities alike.' },
      { title: 'Custom solutions', text: 'Colours, sizes and printing tailored to you, contract manufacturing too.' },
    ],
    categoriesTitle: 'Product categories',
    featuredTitle: 'Featured products',
    sectorsTitle: 'Who we serve',
    sectors: ['Agriculture', 'Food processing', 'Meat industry', 'Warehousing & logistics', 'Industry & manufacturing', 'Retail'],
    ctaTitle: "Can't find what you need?",
    ctaText: 'Tell us what you are looking for and we will send you a quote within 1 working day.',
    productCount: (n: number) => `${n} product${n === 1 ? '' : 's'}`,
    allProducts: 'All products',
    allCategories: 'All',
    search: 'Search products…',
    noResults: 'No products match your search.',
    details: 'Details',
    code: 'Item no.',
    specs: 'Specifications',
    spec: {
      dimensions: 'Dimensions',
      weight: 'Weight',
      volume: 'Volume',
      load_capacity: 'Load capacity',
      material: 'Material',
      colors: 'Colours',
      food_safe: 'Food-grade',
    },
    yes: 'Yes',
    price: 'Price',
    priceOnRequest: 'Price on request',
    priceNoteDefault: '+ VAT / piece',
    datasheet: 'Download datasheet (PDF)',
    requestQuote: 'Request a quote for this product',
    related: 'Related products',
    breadcrumbHome: 'Home',
    quoteTitle: 'Request a quote',
    quoteIntro: 'Fill in the form and we will send you a tailored offer shortly.',
    form: {
      name: 'Name',
      company: 'Company',
      phone: 'Phone',
      email: 'Email',
      product: 'Product',
      productNone: '– Choose a product (optional) –',
      quantity: 'Quantity',
      message: 'Message',
      consent: 'I have read and accept the',
      consentLink: 'privacy notice',
      submit: 'Send request',
      required: 'required',
    },
    thanksTitle: 'Thank you for your enquiry!',
    thanksText: 'We have received your request and will get back to you shortly.',
    backHome: 'Back to the home page',
    contactTitle: 'Contact',
    contact: {
      office: 'Registered office',
      site: 'Warehouse',
      phone: 'Phone',
      email: 'Email',
      taxNumber: 'Tax number',
      regNumber: 'Company reg. no.',
      hours: 'Opening hours',
    },
    footer: { imprint: 'Imprint', privacy: 'Privacy notice', rights: 'All rights reserved.' },
  },
} as const;
