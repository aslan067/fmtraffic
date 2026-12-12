import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import CtaBand from '../../../components/CtaBand';
import { APPLICATIONS } from '../../../lib/applications';
import { CATEGORIES, findCategory } from '../../../lib/catalog';
import { NAV, PAGE_LANGS, UI, pageMeta, pathsFor } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_LANGS.map((lang) => ({ lang }));
}

const T = {
  en: {
    title: 'Road-Safety Products by Application | FM Traffic',
    desc: 'Road-safety equipment for municipalities, road works, car parks, logistics and industrial sites, and for distributors with private label.',
    h1: 'Products by application',
    lead: 'Find the right road-safety equipment for your type of project. Each application links to the product lines that fit it.',
    lines: 'Suitable product lines',
    all: 'All eleven product lines, with private label on request.',
    howLink: 'How private label works',
    ctaTitle: 'Not sure which products fit your project?',
    ctaText: 'Send us a short description and we suggest the right items.',
  },
  de: {
    title: 'Verkehrssicherheitsprodukte nach Anwendung | FM Traffic',
    desc: 'Verkehrssicherheitsprodukte für Kommunen, Baustellen, Parkhäuser, Logistik und Industrie sowie für Händler mit Private Label.',
    h1: 'Produkte nach Anwendung',
    lead: 'Finden Sie die passenden Verkehrssicherheitsprodukte für Ihre Art von Projekt. Jede Anwendung verweist auf die geeigneten Produktlinien.',
    lines: 'Geeignete Produktlinien',
    all: 'Alle elf Produktlinien, auf Wunsch als Private Label.',
    howLink: 'So funktioniert Private Label',
    ctaTitle: 'Unsicher, welche Produkte zu Ihrem Projekt passen?',
    ctaText: 'Senden Sie uns eine kurze Beschreibung, und wir schlagen die passenden Artikel vor.',
  },
  nl: {
    title: 'Verkeersveiligheidsproducten per toepassing | FM Traffic',
    desc: 'Verkeersveiligheidsproducten voor gemeenten, wegwerkzaamheden, parkeergarages, logistiek en industrie, en voor distributeurs met private label.',
    h1: 'Producten per toepassing',
    lead: 'Vind de juiste verkeersveiligheidsproducten voor uw type project. Elke toepassing verwijst naar de productlijnen die erbij passen.',
    lines: 'Geschikte productlijnen',
    all: 'Alle elf productlijnen, op aanvraag als private label.',
    howLink: 'Zo werkt private label',
    ctaTitle: 'Twijfelt u welke producten bij uw project passen?',
    ctaText: 'Stuur ons een korte beschrijving en wij stellen de juiste artikelen voor.',
  },
  fr: {
    title: 'Produits de sécurité routière par application | FM Traffic',
    desc: 'Équipements de sécurité routière pour les collectivités, les chantiers, les parkings, la logistique et les sites industriels, et pour les distributeurs en marque privée.',
    h1: 'Produits par application',
    lead: 'Trouvez les équipements de sécurité routière adaptés à votre type de projet. Chaque application renvoie aux gammes qui conviennent.',
    lines: 'Gammes adaptées',
    all: 'Les onze gammes, en marque privée sur demande.',
    howLink: 'Comment fonctionne la marque privée',
    ctaTitle: 'Vous ne savez pas quels produits conviennent à votre projet ?',
    ctaText: 'Envoyez-nous une courte description et nous vous proposons les bons articles.',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang];
  return pageMeta(params.lang, '/applications/', t.title, t.desc);
}

export default function Applications({ params }) {
  const { lang } = params;
  const t = T[lang];
  const n = NAV[lang];
  const ui = UI[lang];

  return (
    <>
      <SiteHeader lang={lang} paths={pathsFor('/applications/')} active="applications" />
      <main>
        <section className="page-head">
          <div className="container narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href={`/${lang}/`}>{ui.home}</a> <span aria-hidden="true">›</span> {n.applications}
            </nav>
            <h1>{t.h1}</h1>
            <p className="lead">{t.lead}</p>
          </div>
        </section>

        {APPLICATIONS.map((a, i) => (
          <section key={a.key} id={a.key} className={i % 2 ? 'band-alt' : undefined} aria-labelledby={`${a.key}-title`}>
            <div className="container page-hero">
              <div>
                <h2 id={`${a.key}-title`}>{a[lang].title}</h2>
                <p className="lead">{a[lang].desc}</p>
                <h3 style={{ fontSize: '1rem' }}>{t.lines}</h3>
                {a.slugs.length ? (
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {a.slugs.map((s) => (
                      <li key={s}><a className="tag" href={`/${lang}/products/${s}/`}>{findCategory(s)[lang].name}</a></li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <p>{t.all}</p>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {CATEGORIES.map((c) => (
                        <li key={c.slug}><a className="tag" href={`/${lang}/products/${c.slug}/`}>{c[lang].name}</a></li>
                      ))}
                    </ul>
                    <p><a className="textlink" href={`/${lang}/how-we-work/`}>{t.howLink} →</a></p>
                  </>
                )}
              </div>
              <div className="photo">
                <img src={`/products/${a.image}.webp`} alt={a[lang].title} width="640" height="640" loading="lazy" />
              </div>
            </div>
          </section>
        ))}

        <CtaBand lang={lang} title={t.ctaTitle} text={t.ctaText} />
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
