import { EMAIL, LANGS, NAV, WHATSAPP, WHATSAPP_DISPLAY } from '../lib/site';

// `paths` maps each language to the same page in that language; missing entries
// fall back to that language's home page. `active` marks the current nav item.
export default function SiteHeader({ lang, paths = {}, active }) {
  const n = NAV[lang] || NAV.en;
  const hrefFor = (l) => paths[l] || `/${l}/`;
  const items = [
    ['products', `/${lang}/products/`, n.products],
    ['applications', `/${lang}/applications/`, n.applications],
    ['how-we-work', `/${lang}/how-we-work/`, n.howWeWork],
    ['about', `/${lang}/about/`, n.about],
    ['contact', `/${lang}/contact/`, n.contact],
  ];

  return (
    <header className="site-header">
      <div className="utility">
        <div className="container utility-row">
          <div className="utility-contact">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a>
          </div>
          <div className="langs" role="navigation" aria-label="Language">
            {LANGS.map((l) => (
              <a
                key={l}
                className="lang"
                href={hrefFor(l)}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? 'page' : undefined}
              >
                {l.toUpperCase()}
              </a>
            ))}
            <a className="lang ext" href="https://fmtrafik.com/" hrefLang="tr" lang="tr" title={n.turkish}>
              TR <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container navbar">
        <a className="logo" href={`/${lang}/`} aria-label="FM Traffic, home">
          <svg width="34" height="34" viewBox="0 0 128 128" aria-hidden="true">
            <rect width="128" height="128" rx="24" fill="#f7b500" />
            <path d="M64 16l28 88H36L64 16z" fill="#0f2a44" />
            <path d="M64 42l14 46H50l14-46z" fill="#f7b500" />
          </svg>
          <span className="logo-text">
            <strong>FM Traffic</strong>
            <small>Road safety equipment</small>
          </span>
        </a>

        <nav className="mainnav" aria-label="Main navigation">
          {items.map(([key, href, label]) => (
            <a key={key} href={href} aria-current={active === key ? 'page' : undefined}>{label}</a>
          ))}
        </nav>

        <a className="btn btn-sm" href={`/${lang}/contact/`}>{n.quote}</a>
      </div>
    </header>
  );
}
