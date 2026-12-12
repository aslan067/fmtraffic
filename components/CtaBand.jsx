import { NAV, WHATSAPP } from '../lib/site';
import en from '../locales/en.json';
import de from '../locales/de.json';
import nl from '../locales/nl.json';
import fr from '../locales/fr.json';

const DICTS = { en, de, nl, fr };

// Closing call-to-action band used at the bottom of most pages.
export default function CtaBand({ lang, title, text }) {
  const t = DICTS[lang] || en;
  const n = NAV[lang] || NAV.en;
  return (
    <section className="band-navy" aria-labelledby="cta-title">
      <div className="container split">
        <div>
          <h2 id="cta-title">{title || t.ctaTitle}</h2>
          <p className="lead">{text || t.ctaText}</p>
        </div>
        <div className="cta">
          <a className="btn" href={`/${lang}/contact/`}>{n.quote}</a>
          <a className="btn secondary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
