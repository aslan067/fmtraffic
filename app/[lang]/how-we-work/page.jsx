import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import { HOW } from '../../../lib/howWeWork';
import { HOST, PAGE_LANGS, UI, WHATSAPP, mailto, pageAlternates } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_LANGS.map((lang) => ({ lang }));
}

// Only business-confirmed facts here (see CLAUDE.md → Content Accuracy).
const T = HOW;

export function generateMetadata({ params }) {
  const t = T[params.lang];
  return { title: t.title, description: t.desc, alternates: pageAlternates(params.lang, '/how-we-work/') };
}

export default function HowWeWork({ params }) {
  const { lang } = params;
  const t = T[lang];
  const ui = UI[lang];
  const paths = Object.fromEntries(PAGE_LANGS.map((l) => [l, `/${l}/how-we-work/`]));
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SiteHeader lang={lang} paths={paths} active="how-we-work" />
      <main>
        <section className="page-head">
          <div className="container narrow">
            <h1>{t.h1}</h1>
            <p className="lead">{t.lead}</p>
          </div>
        </section>

        <section className="container" aria-labelledby="steps-title">
          <h2 id="steps-title">{t.stepsTitle}</h2>
          <ol className="grid steps">
            {t.steps.map(([h, p], i) => (
              <li key={i} className="card">
                <span className="stepno" aria-hidden="true">{i + 1}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="band-alt">
          <div className="container grid twocol">
            {t.sections.map(([h, p], i) => (
              <article key={i} className="card">
                <h2>{h}</h2>
                <p className="muted">{p}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container narrow" aria-labelledby="faq-title">
          <h2 id="faq-title">{t.faqTitle}</h2>
          {t.faq.map(([q, a], i) => (
            <details key={i} className="faq">
              <summary>{q}</summary>
              <p className="muted">{a}</p>
            </details>
          ))}
        </section>

        <section className="band-navy">
          <div className="container why">
            <h2>{t.ctaTitle}</h2>
            <div className="cta">
              <a className="btn" href={mailto(t.quote)}>{t.quote}</a>
              <a className="btn secondary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{ui.whatsapp}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} footerLine={ui.footerLine} />
    </>
  );
}
