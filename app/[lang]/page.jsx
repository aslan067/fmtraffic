import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import CtaBand from '../../components/CtaBand';
import { APPLICATIONS } from '../../lib/applications';
import { CATEGORIES, findCategory } from '../../lib/catalog';
import { HOW } from '../../lib/howWeWork';
import { EMAIL, HOST } from '../../lib/site';

import en from '../../locales/en.json';
import de from '../../locales/de.json';
import nl from '../../locales/nl.json';
import fr from '../../locales/fr.json';

const DICTS = { en, de, nl, fr };
const SUPPORTED = Object.keys(DICTS);

const SCHEMA_DESC = {
  en: 'Road-safety equipment supplier based in Istanbul, Türkiye, serving European buyers. Delineators, traffic cones, speed bumps, barriers, line marking and warning lights.',
  de: 'Lieferant für Verkehrssicherheitsprodukte mit Sitz in Istanbul, Türkei, für europäische Abnehmer. Leitpfosten, Leitkegel, Bodenschwellen, Absperrungen, Markierung und Warnleuchten.',
  nl: 'Leverancier van verkeersveiligheidsproducten in Istanbul, Turkije, voor Europese afnemers. Afzetpalen, kegels, drempels, barrières, markering en waarschuwingslichten.',
  fr: 'Fournisseur d’équipements de sécurité routière basé à Istanbul, Turquie, pour les acheteurs européens. Balises, cônes, ralentisseurs, barrières, marquage et feux.',
};

// Product photos shown in the hero (file names in public/products, category slugs for the caption).
const HERO = [
  ['delineator-75-flexible', 'delineators'],
  ['cone-75-3band', 'traffic-cones'],
  ['speed-bump-rubber', 'speed-bumps'],
  ['water-barrier-50x80x120', 'barriers'],
];

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 7L9 18l-5-5" fill="none" stroke="var(--brand)" strokeWidth="2.5" />
  </svg>
);

export default function Page({ params }) {
  const lang = SUPPORTED.includes(params.lang) ? params.lang : 'en';
  const t = DICTS[lang];
  const how = HOW[lang];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FM Traffic',
    url: HOST,
    logo: `${HOST}/favicon.svg`,
    email: EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+905454888381',
      contactType: 'sales',
      areaServed: 'EU',
      availableLanguage: ['English', 'German', 'Dutch', 'French'],
    },
    description: SCHEMA_DESC[lang],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader lang={lang} />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">{t.eyebrow}</span>
              <h1 id="hero-title">{t.heroTitle}</h1>
              <p className="lead">{t.heroDesc}</p>
              <div className="cta">
                <a className="btn" href={`/${lang}/contact/`}>{t.quote}</a>
                <a className="btn secondary" href={`/${lang}/products/`}>{t.browse}</a>
              </div>
            </div>
            <div className="hero-collage">
              {HERO.map(([img, slug]) => (
                <figure key={img}>
                  <img src={`/products/${img}.webp`} alt={findCategory(slug)[lang].name} width="640" height="640" />
                  <figcaption>{findCategory(slug)[lang].name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="trust tight" aria-label="Key facts">
          <div className="container">
            <ul>
              {t.trust.map(([big, small]) => (
                <li key={big}><strong>{big}</strong><span>{small}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="products" aria-labelledby="products-title">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 id="products-title">{t.productsTitle}</h2>
                <p className="muted">{t.productsDesc}</p>
              </div>
              <a className="textlink" href={`/${lang}/products/`}>{t.allProducts} →</a>
            </div>
            <div className="grid cards">
              {CATEGORIES.map((c) => (
                <a key={c.slug} className="card linkcard product" href={`/${lang}/products/${c.slug}/`}>
                  <img className="cover" src={`/categories/${c.slug}.webp`} alt={c[lang].name} width="960" height="720" loading="lazy" />
                  <h3>{c[lang].name}</h3>
                  <p>{c[lang].short}</p>
                  <span className="more">{t.viewRange} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="band-alt" aria-labelledby="apps-title">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 id="apps-title">{t.appsTitle}</h2>
                <p className="muted">{t.appsDesc}</p>
              </div>
              <a className="textlink" href={`/${lang}/applications/`}>{t.appsLink} →</a>
            </div>
            <div className="grid apps">
              {APPLICATIONS.map((a) => (
                <a key={a.key} className="card linkcard app-card" href={`/${lang}/applications/#${a.key}`}>
                  <h3>{a[lang].title}</h3>
                  <p>{a[lang].desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="steps-title">
          <div className="container">
            <div className="section-head">
              <h2 id="steps-title">{how.stepsTitle}</h2>
              <a className="textlink" href={`/${lang}/how-we-work/`}>{t.stepsLink} →</a>
            </div>
            <ol className="grid steps">
              {how.steps.map(([h, p], i) => (
                <li key={i} className="card">
                  <span className="stepno" aria-hidden="true">{i + 1}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band-alt" aria-labelledby="about-title">
          <div className="container split">
            <div>
              <span className="eyebrow">{t.aboutEyebrow}</span>
              <h2 id="about-title">{t.aboutTitle}</h2>
              <p className="lead">{t.aboutText}</p>
              <a className="textlink" href={`/${lang}/about/`}>{t.aboutLink} →</a>
            </div>
            <ul className="list card">
              {t.aboutPoints.map((b) => (
                <li key={b}><Check /><span>{b}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand lang={lang} />
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
