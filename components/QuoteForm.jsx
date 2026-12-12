'use client';

import { EMAIL } from '../lib/site';

// Quote form without a backend: it composes an e-mail in the visitor's own mail
// program. Nothing is stored or sent by the website.
const F = {
  en: {
    company: 'Company', contact: 'Contact person', country: 'Delivery country',
    products: 'Products and quantities', productsHint: 'e.g. 500 × flexible delineator 75 cm, white',
    specs: 'Color, logo or packaging requirements', date: 'Required by',
    fwd: 'Do you work with a freight forwarder?', yes: 'Yes', no: 'No', unsure: 'Not sure',
    optional: '(optional)', submit: 'Prepare e-mail',
    note: 'The button opens your e-mail program with your request filled in. Nothing is sent until you press send there.',
    subject: 'Quote request', fallback: 'If no e-mail program opens, write to',
  },
  de: {
    company: 'Firma', contact: 'Ansprechpartner', country: 'Lieferland',
    products: 'Produkte und Mengen', productsHint: 'z. B. 500 × flexibler Leitpfosten 75 cm, weiß',
    specs: 'Farbe, Logo oder Verpackung', date: 'Gewünschter Termin',
    fwd: 'Arbeiten Sie mit einer Spedition?', yes: 'Ja', no: 'Nein', unsure: 'Weiß nicht',
    optional: '(optional)', submit: 'E-Mail vorbereiten',
    note: 'Der Button öffnet Ihr E-Mail-Programm mit der ausgefüllten Anfrage. Gesendet wird erst, wenn Sie dort auf Senden klicken.',
    subject: 'Angebotsanfrage', fallback: 'Falls sich kein E-Mail-Programm öffnet, schreiben Sie an',
  },
  nl: {
    company: 'Bedrijf', contact: 'Contactpersoon', country: 'Land van levering',
    products: 'Producten en aantallen', productsHint: 'bijv. 500 × flexibele afzetpaal 75 cm, wit',
    specs: 'Kleur, logo of verpakking', date: 'Gewenste datum',
    fwd: 'Werkt u met een expediteur?', yes: 'Ja', no: 'Nee', unsure: 'Weet ik niet',
    optional: '(optioneel)', submit: 'E-mail voorbereiden',
    note: 'De knop opent uw e-mailprogramma met de ingevulde aanvraag. Er wordt pas iets verzonden als u daar op verzenden klikt.',
    subject: 'Offerteaanvraag', fallback: 'Opent er geen e-mailprogramma? Schrijf dan naar',
  },
  fr: {
    company: 'Entreprise', contact: 'Interlocuteur', country: 'Pays de livraison',
    products: 'Produits et quantités', productsHint: 'p. ex. 500 × balise flexible 75 cm, blanche',
    specs: 'Couleur, logo ou emballage', date: 'Date souhaitée',
    fwd: 'Travaillez-vous avec un transitaire ?', yes: 'Oui', no: 'Non', unsure: 'Je ne sais pas',
    optional: '(facultatif)', submit: 'Préparer l’e-mail',
    note: 'Le bouton ouvre votre messagerie avec la demande pré-remplie. Rien n’est envoyé tant que vous n’avez pas cliqué sur Envoyer.',
    subject: 'Demande de devis', fallback: 'Si aucune messagerie ne s’ouvre, écrivez à',
  },
};

export default function QuoteForm({ lang }) {
  const f = F[lang] || F.en;

  function onSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k) => String(d.get(k) || '').trim();
    const lines = [
      [f.company, v('company')],
      [f.contact, v('contact')],
      [f.country, v('country')],
      [f.products, '\n' + v('products')],
      [f.specs, v('specs')],
      [f.date, v('date')],
      [f.fwd, v('fwd')],
    ].filter(([, val]) => val.trim());
    const body = lines.map(([k, val]) => `${k}: ${val}`).join('\n\n') + '\n';
    const subject = `${f.subject}: ${v('company')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>{f.company}<input name="company" required autoComplete="organization" /></label>
      <label>{f.contact}<input name="contact" required autoComplete="name" /></label>
      <label>{f.country}<input name="country" required autoComplete="country-name" /></label>
      <label>{f.date} <span className="opt">{f.optional}</span><input name="date" /></label>
      <label className="full">{f.products}
        <textarea name="products" required placeholder={f.productsHint} />
      </label>
      <label className="full">{f.specs} <span className="opt">{f.optional}</span><input name="specs" /></label>
      <label>{f.fwd}
        <select name="fwd" defaultValue="">
          <option value="">–</option>
          <option value={f.yes}>{f.yes}</option>
          <option value={f.no}>{f.no}</option>
          <option value={f.unsure}>{f.unsure}</option>
        </select>
      </label>
      <div className="full form-foot">
        <button className="btn" type="submit">{f.submit}</button>
        <p className="muted small" style={{ margin: 0, flex: '1 1 260px' }}>
          {f.note} {f.fallback} <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    </form>
  );
}
