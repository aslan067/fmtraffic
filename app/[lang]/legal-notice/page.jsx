import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import { COMPANY, EMAIL, NAV, PAGE_LANGS, WHATSAPP, WHATSAPP_DISPLAY, pageMeta, pathsFor } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_LANGS.map((lang) => ({ lang }));
}

// Legal notice (Impressum). Company fields come from COMPANY in lib/site.js and are
// shown only once the business has confirmed them.
const T = {
  en: {
    provider: 'Provider', brand: 'Brand', address: 'Address', phone: 'Phone', registry: 'Trade registry', taxId: 'Tax number', mersis: 'MERSIS no. (central business registry)', manager: 'Represented by',
    contentTitle: 'Content', content: 'We prepare the content of this website with care, but we cannot guarantee that it is complete, correct and up to date at all times. Product information is for orientation; the specification confirmed in your quote applies.',
    linksTitle: 'External links', links: 'This website links to other websites. We have no influence on their content and are not responsible for it.',
  },
  de: {
    provider: 'Anbieter', brand: 'Marke', address: 'Anschrift', phone: 'Telefon', registry: 'Handelsregister', taxId: 'Steuernummer', mersis: 'MERSIS-Nr. (zentrales Unternehmensregister)', manager: 'Vertreten durch',
    contentTitle: 'Inhalte', content: 'Wir erstellen die Inhalte dieser Website mit Sorgfalt, können aber keine Gewähr für Vollständigkeit, Richtigkeit und Aktualität übernehmen. Produktangaben dienen der Orientierung; maßgeblich ist die im Angebot bestätigte Ausführung.',
    linksTitle: 'Externe Links', links: 'Diese Website enthält Links zu anderen Websites. Auf deren Inhalte haben wir keinen Einfluss und übernehmen dafür keine Verantwortung.',
  },
  nl: {
    provider: 'Aanbieder', brand: 'Merk', address: 'Adres', phone: 'Telefoon', registry: 'Handelsregister', taxId: 'Belastingnummer', mersis: 'MERSIS-nr. (centraal bedrijfsregister)', manager: 'Vertegenwoordigd door',
    contentTitle: 'Inhoud', content: 'Wij stellen de inhoud van deze website zorgvuldig samen, maar kunnen niet garanderen dat deze altijd volledig, juist en actueel is. Productinformatie is bedoeld ter oriëntatie; de in uw offerte bevestigde uitvoering is bepalend.',
    linksTitle: 'Externe links', links: 'Deze website bevat links naar andere websites. Wij hebben geen invloed op de inhoud daarvan en zijn daarvoor niet verantwoordelijk.',
  },
  fr: {
    provider: 'Éditeur', brand: 'Marque', address: 'Adresse', phone: 'Téléphone', registry: 'Registre du commerce', taxId: 'Numéro fiscal', mersis: 'N° MERSIS (registre central des entreprises)', manager: 'Représentée par',
    contentTitle: 'Contenu', content: 'Nous préparons le contenu de ce site avec soin, sans pouvoir garantir qu’il soit à tout moment complet, exact et à jour. Les informations produits sont indicatives ; la spécification confirmée dans votre devis fait foi.',
    linksTitle: 'Liens externes', links: 'Ce site contient des liens vers d’autres sites. Nous n’avons aucune influence sur leur contenu et n’en sommes pas responsables.',
  },
};

const TITLE = { en: 'Legal notice | FM Traffic', de: 'Impressum | FM Traffic', nl: 'Colofon | FM Traffic', fr: 'Mentions légales | FM Traffic' };

export function generateMetadata({ params }) {
  const m = pageMeta(params.lang, '/legal-notice/', TITLE[params.lang], TITLE[params.lang].split(' |')[0] + ' — FM Traffic');
  return { ...m, robots: { index: true, follow: true } };
}

export default function LegalNotice({ params }) {
  const { lang } = params;
  const t = T[lang];
  const n = NAV[lang];
  const row = (label, value) => value ? (<><dt>{label}</dt><dd style={{ whiteSpace: 'pre-line' }}>{value}</dd></>) : null;

  return (
    <>
      <SiteHeader lang={lang} paths={pathsFor('/legal-notice/')} />
      <main>
        <section className="page-head">
          <div className="container narrow"><h1>{n.legal}</h1></div>
        </section>
        <section className="container narrow prose">
          <dl className="facts">
            {row(t.provider, COMPANY.legalName)}
            {row(t.brand, 'FM Traffic')}
            {row(t.address, COMPANY.address)}
            {row(t.phone, COMPANY.phone)}
            <dt>E-mail</dt><dd><a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
            <dt>WhatsApp</dt><dd><a className="textlink" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a></dd>
            {row(t.manager, COMPANY.manager)}
            {row(t.registry, COMPANY.registry)}
            {row(t.mersis, COMPANY.mersis)}
            {row(t.taxId, COMPANY.taxId)}
          </dl>
          <h2>{t.contentTitle}</h2>
          <p>{t.content}</p>
          <h2>{t.linksTitle}</h2>
          <p>{t.links}</p>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
