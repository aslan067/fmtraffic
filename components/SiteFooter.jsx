import { CATEGORIES } from '../lib/catalog';
import { COMPANY, EMAIL, NAV, WHATSAPP, WHATSAPP_DISPLAY } from '../lib/site';

export default function SiteFooter({ lang }) {
  const n = NAV[lang] || NAV.en;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="hazard" aria-hidden="true" />
      <div className="container footer-grid">
        <div>
          <a className="logo logo-light" href={`/${lang}/`} aria-label="FM Traffic, home">
            <svg width="30" height="30" viewBox="0 0 128 128" aria-hidden="true">
              <rect width="128" height="128" rx="24" fill="#f7b500" />
              <path d="M64 16l28 88H36L64 16z" fill="#0f2a44" />
              <path d="M64 42l14 46H50l14-46z" fill="#f7b500" />
            </svg>
            <strong>FM Traffic</strong>
          </a>
          <p className="footer-tagline">{n.tagline}</p>
          {COMPANY.legalName && <p className="footer-small">{COMPANY.legalName}</p>}
        </div>

        <nav aria-label={n.products}>
          <h2>{n.products}</h2>
          <ul>
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}><a href={`/${lang}/products/${c.slug}/`}>{c[lang].name}</a></li>
            ))}
            <li><a href={`/${lang}/products/`}>{n.allProducts} →</a></li>
          </ul>
        </nav>

        <nav aria-label={n.company}>
          <h2>{n.company}</h2>
          <ul>
            <li><a href={`/${lang}/about/`}>{n.about}</a></li>
            <li><a href={`/${lang}/applications/`}>{n.applications}</a></li>
            <li><a href={`/${lang}/how-we-work/`}>{n.howWeWork}</a></li>
            <li><a href={`/${lang}/contact/`}>{n.quote}</a></li>
          </ul>
        </nav>

        <div>
          <h2>{n.contact}</h2>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a></li>
            {COMPANY.phone && <li>{COMPANY.phone}</li>}
            <li>Istanbul, Türkiye</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <small>© {year} FM Traffic</small>
          <nav aria-label="Legal">
            <a href={`/${lang}/legal-notice/`}>{n.legal}</a>
            <a href={`/${lang}/privacy/`}>{n.privacy}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
