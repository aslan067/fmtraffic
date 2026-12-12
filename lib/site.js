// Shared site constants and UI strings for the header, footer and sub-pages.

export const HOST = 'https://fmtraffic.com';
export const LANGS = ['en', 'de', 'nl', 'fr'];
// Languages that have product, "how we work" and contact pages (now all site languages).
export const PAGE_LANGS = ['en', 'de', 'nl', 'fr'];

export const WHATSAPP = 'https://wa.me/905454888381';
export const EMAIL = 'info@fmtrafik.com';

export const mailto = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

// Canonical + hreflang block for a sub-page that exists in PAGE_LANGS.
export function pageAlternates(lang, path) {
  const languages = Object.fromEntries(PAGE_LANGS.map((l) => [l, `${HOST}/${l}${path}`]));
  languages['x-default'] = `${HOST}/en${path}`;
  return { canonical: `${HOST}/${lang}${path}`, languages };
}

export const UI = {
  en: {
    products: 'Products',
    howWeWork: 'How we work',
    contact: 'Contact',
    home: 'Home',
    range: 'Product range',
    rangeNote: 'Further sizes, colors and variants on request.',
    ordering: 'Ordering',
    orderingPoints: [
      'CE-certified products; CE documentation on request.',
      'OEM / private label: color, logo and packaging.',
      'Delivery EXW Türkiye; lead time depends on the order.',
      'B2B pricing for volume orders.',
    ],
    quoteFor: (name) => `Quote request: ${name}`,
    requestQuote: 'Request a quote',
    whatsapp: 'WhatsApp',
    otherCategories: 'Other product lines',
    footerLine: '© FM Traffic. Road-safety equipment supplier based in Türkiye.',
  },
  de: {
    products: 'Produkte',
    howWeWork: 'So arbeiten wir',
    contact: 'Kontakt',
    home: 'Startseite',
    range: 'Sortiment',
    rangeNote: 'Weitere Größen, Farben und Varianten auf Anfrage.',
    ordering: 'Bestellung',
    orderingPoints: [
      'CE-zertifizierte Produkte; CE-Unterlagen auf Anfrage.',
      'OEM / Private Label: Farbe, Logo und Verpackung.',
      'Lieferung EXW Türkei; die Lieferzeit hängt vom Auftrag ab.',
      'B2B-Preise für Großmengen.',
    ],
    quoteFor: (name) => `Angebotsanfrage: ${name}`,
    requestQuote: 'Angebot anfragen',
    whatsapp: 'WhatsApp',
    otherCategories: 'Weitere Produktlinien',
    footerLine: '© FM Traffic. Lieferant für Verkehrssicherheitsprodukte mit Sitz in der Türkei.',
  },
  nl: {
    products: 'Producten',
    howWeWork: 'Zo werken wij',
    contact: 'Contact',
    home: 'Home',
    range: 'Assortiment',
    rangeNote: 'Andere maten, kleuren en varianten op aanvraag.',
    ordering: 'Bestellen',
    orderingPoints: [
      'CE-gecertificeerde producten; CE-documentatie op aanvraag.',
      'OEM / private label: kleur, logo en verpakking.',
      'Levering EXW Turkije; de levertijd hangt af van de bestelling.',
      'B2B-prijzen voor grote volumes.',
    ],
    quoteFor: (name) => `Offerteaanvraag: ${name}`,
    requestQuote: 'Offerte aanvragen',
    whatsapp: 'WhatsApp',
    otherCategories: 'Andere productlijnen',
    footerLine: '© FM Traffic. Leverancier van verkeersveiligheidsproducten, gevestigd in Turkije.',
  },
  fr: {
    products: 'Produits',
    howWeWork: 'Notre fonctionnement',
    contact: 'Contact',
    home: 'Accueil',
    range: 'Gamme',
    rangeNote: 'Autres tailles, couleurs et variantes sur demande.',
    ordering: 'Commande',
    orderingPoints: [
      'Produits certifiés CE ; documentation CE sur demande.',
      'OEM / marque privée : couleur, logo et emballage.',
      'Livraison EXW Turquie ; le délai dépend de la commande.',
      'Tarifs B2B pour les volumes.',
    ],
    quoteFor: (name) => `Demande de devis : ${name}`,
    requestQuote: 'Demander un devis',
    whatsapp: 'WhatsApp',
    otherCategories: 'Autres gammes de produits',
    footerLine: '© FM Traffic. Fournisseur d’équipements de sécurité routière basé en Turquie.',
  },
};

// Display phone for WhatsApp (same number as WHATSAPP above).
export const WHATSAPP_DISPLAY = '+90 545 488 83 81';

// Company details for the legal notice, footer and schema.
// Every field stays null until the business has confirmed it; null fields are not rendered.
export const COMPANY = {
  // Taken from the About page of trafikgerecleri.com (same company), Dec 2026.
  legalName: 'FM Trafik Güvenlik Teknoloji Sanayi ve Ticaret Limited Şirketi',
  address: 'Cihangir Mahallesi, Güvercin Caddesi No: 4/266\nArtaş Ticaret ve Sanayi Merkezi\nAvcılar / İstanbul\nTürkiye',
  phone: '+90 212 909 12 28',
  registry: null, // trade registry office and number (not published yet)
  mersis: '0388090082500001', // MERSIS (Turkish central business registry) number
  taxId: 'Avcılar Vergi Dairesi, 3880900825', // tax office and tax number
  manager: null, // managing director / authorised representative (not published yet)
};

// Labels for the header, footer and the newer pages.
export const NAV = {
  en: {
    products: 'Products', applications: 'Applications', howWeWork: 'How we work', about: 'About us', contact: 'Contact',
    quote: 'Request a quote', legal: 'Legal notice', privacy: 'Privacy', company: 'Company', support: 'Ordering',
    allProducts: 'All products', tagline: 'Road-safety equipment for European projects, supplied from Istanbul, Türkiye.',
    menu: 'Menu', turkish: 'Turkish site',
  },
  de: {
    products: 'Produkte', applications: 'Anwendungen', howWeWork: 'So arbeiten wir', about: 'Über uns', contact: 'Kontakt',
    quote: 'Angebot anfragen', legal: 'Impressum', privacy: 'Datenschutz', company: 'Unternehmen', support: 'Bestellung',
    allProducts: 'Alle Produkte', tagline: 'Verkehrssicherheitsprodukte für europäische Projekte, geliefert aus Istanbul, Türkei.',
    menu: 'Menü', turkish: 'Türkische Website',
  },
  nl: {
    products: 'Producten', applications: 'Toepassingen', howWeWork: 'Zo werken wij', about: 'Over ons', contact: 'Contact',
    quote: 'Offerte aanvragen', legal: 'Colofon', privacy: 'Privacy', company: 'Bedrijf', support: 'Bestellen',
    allProducts: 'Alle producten', tagline: 'Verkeersveiligheidsproducten voor Europese projecten, geleverd vanuit Istanbul, Turkije.',
    menu: 'Menu', turkish: 'Turkse website',
  },
  fr: {
    products: 'Produits', applications: 'Applications', howWeWork: 'Notre fonctionnement', about: 'À propos', contact: 'Contact',
    quote: 'Demander un devis', legal: 'Mentions légales', privacy: 'Confidentialité', company: 'Entreprise', support: 'Commande',
    allProducts: 'Tous les produits', tagline: 'Équipements de sécurité routière pour les projets européens, livrés depuis Istanbul, Turquie.',
    menu: 'Menu', turkish: 'Site en turc',
  },
};

// Standard metadata for a sub-page available in all PAGE_LANGS.
export function pageMeta(lang, path, title, description) {
  return {
    title,
    description,
    alternates: pageAlternates(lang, path),
    openGraph: { type: 'website', url: `${HOST}/${lang}${path}`, title, description, siteName: 'FM Traffic', images: [{ url: `${HOST}/og-image.svg`, width: 1200, height: 630 }] },
  };
}

export const pathsFor = (path) => Object.fromEntries(PAGE_LANGS.map((l) => [l, `/${l}${path}`]));
