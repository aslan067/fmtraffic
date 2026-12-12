import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import CtaBand from '../../../components/CtaBand';
import { CATEGORIES } from '../../../lib/catalog';
import { NAV, PAGE_LANGS, UI, pageMeta, pathsFor } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_LANGS.map((lang) => ({ lang }));
}

const T = {
  en: {
    title: 'Road-Safety Products: Delineators, Cones, Speed Bumps & More | FM Traffic',
    desc: 'Eleven road-safety product lines from FM Traffic: delineators, traffic cones, speed bumps, barriers, line marking, warning lights, parking, road studs, mirrors, column protection and tapes.',
    lead: 'Eleven product lines for road works, traffic calming, parking and site safety. Further sizes, colors and variants on request.',
    view: 'View range',
  },
  de: {
    title: 'Verkehrssicherheitsprodukte: Leitpfosten, Leitkegel, Bodenschwellen | FM Traffic',
    desc: 'Elf Produktlinien von FM Traffic: Leitpfosten, Leitkegel, Bodenschwellen, Absperrungen, Markierung, Warnleuchten, Parkplatz, Straßennägel, Spiegel, Rammschutz und Markierungsbänder.',
    lead: 'Elf Produktlinien für Baustellen, Verkehrsberuhigung, Parkflächen und Betriebssicherheit. Weitere Größen, Farben und Varianten auf Anfrage.',
    view: 'Sortiment ansehen',
  },
  nl: {
    title: 'Verkeersveiligheidsproducten: afzetpalen, kegels, drempels | FM Traffic',
    desc: 'Elf productlijnen van FM Traffic: afzetpalen, verkeerskegels, verkeersdrempels, barrières, wegmarkering, waarschuwingslichten, parkeren, wegdekreflectoren, spiegels, aanrijbeveiliging en tapes.',
    lead: 'Elf productlijnen voor wegwerkzaamheden, verkeersremming, parkeren en veiligheid op het terrein. Andere maten, kleuren en varianten op aanvraag.',
    view: 'Assortiment bekijken',
  },
  fr: {
    title: 'Produits de sécurité routière : balises, cônes, ralentisseurs | FM Traffic',
    desc: 'Onze gammes FM Traffic : balises, cônes, ralentisseurs, barrières, marquage, feux, stationnement, plots routiers, miroirs, protections de poteaux et rubans.',
    lead: 'Onze gammes de produits pour les chantiers, la modération de la vitesse, le stationnement et la sécurité des sites. Autres tailles, couleurs et variantes sur demande.',
    view: 'Voir la gamme',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang];
  return pageMeta(params.lang, '/products/', t.title, t.desc);
}

export default function Products({ params }) {
  const { lang } = params;
  const t = T[lang];
  const n = NAV[lang];
  const ui = UI[lang];

  return (
    <>
      <SiteHeader lang={lang} paths={pathsFor('/products/')} active="products" />
      <main>
        <section className="page-head">
          <div className="container narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href={`/${lang}/`}>{ui.home}</a> <span aria-hidden="true">›</span> {n.products}
            </nav>
            <h1>{n.products}</h1>
            <p className="lead">{t.lead}</p>
          </div>
        </section>

        <section>
          <div className="container grid cards">
            {CATEGORIES.map((c) => (
              <a key={c.slug} className="card linkcard product" href={`/${lang}/products/${c.slug}/`}>
                <img className="cover" src={`/categories/${c.slug}.webp`} alt={c[lang].name} width="960" height="720" loading="lazy" />
                <h2 style={{ fontSize: '1.1rem' }}>{c[lang].name}</h2>
                <p className="muted" style={{ margin: 0 }}>{c[lang].short}</p>
                <span className="more">{t.view} →</span>
              </a>
            ))}
          </div>
        </section>

        <CtaBand lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
