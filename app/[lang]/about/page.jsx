import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import CtaBand from '../../../components/CtaBand';
import { COMPANY, EMAIL, NAV, PAGE_LANGS, UI, WHATSAPP, WHATSAPP_DISPLAY, pageMeta, pathsFor } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_LANGS.map((lang) => ({ lang }));
}

// Only business-confirmed facts here (see CLAUDE.md → Content Accuracy).
const T = {
  en: {
    title: 'About FM Traffic — Road-Safety Equipment Supplier from Istanbul | FM Traffic',
    desc: 'FM Traffic is the international brand of FM Trafik, a road-safety equipment company based in Istanbul, Türkiye, supplying European municipalities, contractors and distributors.',
    h1: 'About FM Traffic',
    lead: 'FM Traffic is the international brand of FM Trafik, a road-safety equipment company based in Istanbul, Türkiye. We supply municipalities, contractors and distributors in Europe with a CE-certified range of more than 500 items.',
    supplyTitle: 'How we supply',
    supply: 'We are a supplier, not a manufacturer: we source and supply a broad range of road-safety equipment from Türkiye. Goods are delivered EXW Türkiye and collected by your freight forwarder, and we deliver 99% of orders on time.',
    valuesTitle: 'What we stand for',
    values: [
      ['Clear facts', 'We state what we can deliver and confirm the lead time with every quote.'],
      ['Documentation', 'CE documentation is available on request for the products you order.'],
      ['Your brand', 'Products in your color, with your logo and in your packaging.'],
      ['Straightforward trade', 'Most industrial goods enter the EU duty-free under the EU–Türkiye Customs Union with an A.TR certificate.'],
    ],
    detailsTitle: 'Company details',
    brand: 'Brand', based: 'Based in', basedValue: 'Istanbul, Türkiye', web: 'Turkish website',
    legalName: 'Company', address: 'Address', phone: 'Phone',
  },
  de: {
    title: 'Über FM Traffic — Lieferant für Verkehrssicherheit aus Istanbul | FM Traffic',
    desc: 'FM Traffic ist die internationale Marke von FM Trafik, einem Unternehmen für Verkehrssicherheitsprodukte mit Sitz in Istanbul, Türkei, für Kommunen, Bauunternehmen und Händler in Europa.',
    h1: 'Über FM Traffic',
    lead: 'FM Traffic ist die internationale Marke von FM Trafik, einem Unternehmen für Verkehrssicherheitsprodukte mit Sitz in Istanbul, Türkei. Wir beliefern Kommunen, Bauunternehmen und Händler in Europa mit einem CE-zertifizierten Sortiment von über 500 Artikeln.',
    supplyTitle: 'So liefern wir',
    supply: 'Wir sind Lieferant, nicht Hersteller: Wir beschaffen und liefern ein breites Sortiment an Verkehrssicherheitsprodukten aus der Türkei. Die Lieferung erfolgt EXW Türkei, Ihre Spedition holt die Ware ab, und 99 % der Aufträge liefern wir pünktlich.',
    valuesTitle: 'Wofür wir stehen',
    values: [
      ['Klare Angaben', 'Wir sagen, was wir liefern können, und bestätigen die Lieferzeit mit jedem Angebot.'],
      ['Dokumentation', 'CE-Unterlagen erhalten Sie auf Anfrage für die bestellten Produkte.'],
      ['Ihre Marke', 'Produkte in Ihrer Farbe, mit Ihrem Logo und in Ihrer Verpackung.'],
      ['Unkomplizierter Handel', 'Die meisten Industriewaren gelangen im Rahmen der Zollunion EU–Türkei mit A.TR zollfrei in die EU.'],
    ],
    detailsTitle: 'Unternehmensangaben',
    brand: 'Marke', based: 'Sitz', basedValue: 'Istanbul, Türkei', web: 'Türkische Website',
    legalName: 'Unternehmen', address: 'Anschrift', phone: 'Telefon',
  },
  nl: {
    title: 'Over FM Traffic — leverancier van verkeersveiligheid uit Istanbul | FM Traffic',
    desc: 'FM Traffic is het internationale merk van FM Trafik, een bedrijf in verkeersveiligheidsproducten gevestigd in Istanbul, Turkije, voor gemeenten, aannemers en distributeurs in Europa.',
    h1: 'Over FM Traffic',
    lead: 'FM Traffic is het internationale merk van FM Trafik, een bedrijf in verkeersveiligheidsproducten gevestigd in Istanbul, Turkije. Wij leveren gemeenten, aannemers en distributeurs in Europa een CE-gecertificeerd assortiment van meer dan 500 artikelen.',
    supplyTitle: 'Zo leveren wij',
    supply: 'Wij zijn leverancier, geen fabrikant: wij kopen in en leveren een breed assortiment verkeersveiligheidsproducten vanuit Turkije. De levering is EXW Turkije, uw expediteur haalt de goederen op, en 99% van de bestellingen leveren wij op tijd.',
    valuesTitle: 'Waar wij voor staan',
    values: [
      ['Duidelijke feiten', 'Wij zeggen wat wij kunnen leveren en bevestigen de levertijd bij elke offerte.'],
      ['Documentatie', 'CE-documentatie is op aanvraag beschikbaar voor de bestelde producten.'],
      ['Uw merk', 'Producten in uw kleur, met uw logo en in uw verpakking.'],
      ['Eenvoudige handel', 'De meeste industriële goederen komen dankzij de douane-unie EU–Turkije met A.TR zonder invoerrechten de EU binnen.'],
    ],
    detailsTitle: 'Bedrijfsgegevens',
    brand: 'Merk', based: 'Vestiging', basedValue: 'Istanbul, Turkije', web: 'Turkse website',
    legalName: 'Bedrijf', address: 'Adres', phone: 'Telefoon',
  },
  fr: {
    title: 'À propos de FM Traffic — fournisseur de sécurité routière à Istanbul | FM Traffic',
    desc: 'FM Traffic est la marque internationale de FM Trafik, entreprise d’équipements de sécurité routière basée à Istanbul, Turquie, au service des collectivités, entreprises de travaux et distributeurs en Europe.',
    h1: 'À propos de FM Traffic',
    lead: 'FM Traffic est la marque internationale de FM Trafik, une entreprise d’équipements de sécurité routière basée à Istanbul, en Turquie. Nous fournissons aux collectivités, entreprises de travaux et distributeurs en Europe une gamme certifiée CE de plus de 500 références.',
    supplyTitle: 'Notre mode de fourniture',
    supply: 'Nous sommes fournisseur, pas fabricant : nous sélectionnons et fournissons une large gamme d’équipements de sécurité routière depuis la Turquie. La livraison se fait EXW Turquie, votre transitaire enlève la marchandise, et nous livrons 99 % des commandes à l’heure.',
    valuesTitle: 'Nos engagements',
    values: [
      ['Des faits clairs', 'Nous indiquons ce que nous pouvons livrer et confirmons le délai avec chaque devis.'],
      ['Documentation', 'La documentation CE est disponible sur demande pour les produits commandés.'],
      ['Votre marque', 'Des produits à votre couleur, avec votre logo et dans votre emballage.'],
      ['Un commerce simple', 'Grâce à l’union douanière UE–Turquie, la plupart des produits industriels entrent dans l’UE sans droits de douane avec un certificat A.TR.'],
    ],
    detailsTitle: 'Informations sur l’entreprise',
    brand: 'Marque', based: 'Siège', basedValue: 'Istanbul, Turquie', web: 'Site en turc',
    legalName: 'Société', address: 'Adresse', phone: 'Téléphone',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang];
  return pageMeta(params.lang, '/about/', t.title, t.desc);
}

export default function About({ params }) {
  const { lang } = params;
  const t = T[lang];
  const n = NAV[lang];
  const ui = UI[lang];

  return (
    <>
      <SiteHeader lang={lang} paths={pathsFor('/about/')} active="about" />
      <main>
        <section className="page-head">
          <div className="container narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href={`/${lang}/`}>{ui.home}</a> <span aria-hidden="true">›</span> {n.about}
            </nav>
            <h1>{t.h1}</h1>
            <p className="lead">{t.lead}</p>
          </div>
        </section>

        <section className="container narrow" aria-labelledby="supply-title">
          <h2 id="supply-title">{t.supplyTitle}</h2>
          <p className="lead" style={{ color: 'var(--text)' }}>{t.supply}</p>
        </section>

        <section className="band-alt" aria-labelledby="values-title">
          <div className="container">
            <h2 id="values-title">{t.valuesTitle}</h2>
            <div className="grid twocol" style={{ marginTop: 18 }}>
              {t.values.map(([h, p]) => (
                <article key={h} className="card app-card">
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container narrow" aria-labelledby="details-title">
          <h2 id="details-title">{t.detailsTitle}</h2>
          <dl className="facts" style={{ marginTop: 16 }}>
            {COMPANY.legalName && (<><dt>{t.legalName}</dt><dd>{COMPANY.legalName}</dd></>)}
            <dt>{t.brand}</dt><dd>FM Traffic</dd>
            {COMPANY.address ? (<><dt>{t.address}</dt><dd style={{ whiteSpace: 'pre-line' }}>{COMPANY.address}</dd></>) : (<><dt>{t.based}</dt><dd>{t.basedValue}</dd></>)}
            {COMPANY.phone && (<><dt>{t.phone}</dt><dd>{COMPANY.phone}</dd></>)}
            <dt>E-mail</dt><dd><a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
            <dt>WhatsApp</dt><dd><a className="textlink" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a></dd>
            <dt>{t.web}</dt><dd><a className="textlink" href="https://fmtrafik.com/" hrefLang="tr">fmtrafik.com</a></dd>
          </dl>
        </section>

        <CtaBand lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
