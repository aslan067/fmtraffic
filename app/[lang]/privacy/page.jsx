import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import { COMPANY, EMAIL, NAV, PAGE_LANGS, pageMeta, pathsFor } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_LANGS.map((lang) => ({ lang }));
}

// Privacy notice. Keep it in line with what the site actually does: static pages on
// GitHub Pages, no cookies, no analytics, no third-party scripts or fonts, and a quote
// form that only opens the visitor's own e-mail program.
const T = {
  en: {
    title: 'Privacy notice | FM Traffic',
    updated: 'Last updated: December 2026',
    sections: [
      ['Who is responsible', (c) => `The controller for this website is ${c}. You can reach us at`],
      ['What we process', 'We only process the personal data you send us yourself: e-mails, WhatsApp messages and the details you enter in the quote form. The quote form does not send or store anything on this website; it opens your own e-mail program with your request filled in. We use your details to answer your enquiry and to handle your order (Art. 6(1)(b) GDPR), and keep them only as long as needed for that and for statutory retention periods.'],
      ['Hosting', 'This website is hosted on GitHub Pages, a service of GitHub, Inc. When you visit the site, GitHub may process technical data such as your IP address in server logs to deliver the pages and keep them secure (Art. 6(1)(f) GDPR). Details are in GitHub’s privacy statement.'],
      ['WhatsApp', 'If you contact us on WhatsApp, your message is also processed by WhatsApp (Meta). If you prefer not to use WhatsApp, please write to us by e-mail.'],
      ['Cookies and analytics', 'This website sets no cookies and uses no analytics or tracking tools. It does not load fonts or scripts from third parties.'],
      ['Your rights', 'Under the GDPR you have the right to access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a data protection supervisory authority. To use your rights, write to'],
    ],
  },
  de: {
    title: 'Datenschutzerklärung | FM Traffic',
    updated: 'Stand: Dezember 2026',
    sections: [
      ['Verantwortlicher', (c) => `Verantwortlich für diese Website ist ${c}. Sie erreichen uns unter`],
      ['Welche Daten wir verarbeiten', 'Wir verarbeiten nur personenbezogene Daten, die Sie uns selbst senden: E-Mails, WhatsApp-Nachrichten und die Angaben, die Sie in das Anfrageformular eintragen. Das Formular sendet und speichert auf dieser Website nichts; es öffnet Ihr eigenes E-Mail-Programm mit der ausgefüllten Anfrage. Wir verwenden Ihre Angaben, um Ihre Anfrage zu beantworten und Ihren Auftrag abzuwickeln (Art. 6 Abs. 1 lit. b DSGVO), und speichern sie nur so lange, wie es dafür und für gesetzliche Aufbewahrungsfristen nötig ist.'],
      ['Hosting', 'Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc. Beim Aufruf der Seiten kann GitHub technische Daten wie Ihre IP-Adresse in Server-Logs verarbeiten, um die Seiten auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). Einzelheiten finden Sie in der Datenschutzerklärung von GitHub.'],
      ['WhatsApp', 'Wenn Sie uns über WhatsApp kontaktieren, wird Ihre Nachricht auch von WhatsApp (Meta) verarbeitet. Wenn Sie das nicht möchten, schreiben Sie uns bitte per E-Mail.'],
      ['Cookies und Analyse', 'Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Tools. Sie lädt keine Schriften oder Skripte von Drittanbietern.'],
      ['Ihre Rechte', 'Nach der DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Um Ihre Rechte auszuüben, schreiben Sie an'],
    ],
  },
  nl: {
    title: 'Privacyverklaring | FM Traffic',
    updated: 'Laatst bijgewerkt: december 2026',
    sections: [
      ['Verwerkingsverantwoordelijke', (c) => `Verantwoordelijk voor deze website is ${c}. U bereikt ons via`],
      ['Welke gegevens wij verwerken', 'Wij verwerken alleen persoonsgegevens die u ons zelf stuurt: e-mails, WhatsApp-berichten en de gegevens die u in het offerteformulier invult. Het formulier verzendt en bewaart niets op deze website; het opent uw eigen e-mailprogramma met de ingevulde aanvraag. Wij gebruiken uw gegevens om uw aanvraag te beantwoorden en uw bestelling af te handelen (art. 6 lid 1 sub b AVG), en bewaren ze alleen zolang dat daarvoor en voor wettelijke bewaartermijnen nodig is.'],
      ['Hosting', 'Deze website wordt gehost op GitHub Pages, een dienst van GitHub, Inc. Bij een bezoek kan GitHub technische gegevens zoals uw IP-adres in serverlogs verwerken om de pagina’s te leveren en te beveiligen (art. 6 lid 1 sub f AVG). Meer informatie vindt u in de privacyverklaring van GitHub.'],
      ['WhatsApp', 'Als u ons via WhatsApp benadert, wordt uw bericht ook door WhatsApp (Meta) verwerkt. Wilt u dat niet, schrijf ons dan per e-mail.'],
      ['Cookies en analyse', 'Deze website plaatst geen cookies en gebruikt geen analyse- of trackingtools. Er worden geen lettertypen of scripts van derden geladen.'],
      ['Uw rechten', 'Op grond van de AVG hebt u recht op inzage, rectificatie, wissing, beperking van de verwerking, overdraagbaarheid van gegevens en bezwaar, en het recht een klacht in te dienen bij een toezichthoudende autoriteit. Om uw rechten uit te oefenen, schrijft u naar'],
    ],
  },
  fr: {
    title: 'Politique de confidentialité | FM Traffic',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      ['Responsable du traitement', (c) => `Le responsable du traitement pour ce site est ${c}. Vous pouvez nous joindre à`],
      ['Données traitées', 'Nous traitons uniquement les données personnelles que vous nous envoyez vous-même : e-mails, messages WhatsApp et informations saisies dans le formulaire de devis. Le formulaire n’envoie et n’enregistre rien sur ce site ; il ouvre votre propre messagerie avec la demande pré-remplie. Nous utilisons vos données pour répondre à votre demande et traiter votre commande (art. 6, par. 1, point b du RGPD) et ne les conservons que le temps nécessaire à cette fin et aux obligations légales de conservation.'],
      ['Hébergement', 'Ce site est hébergé sur GitHub Pages, un service de GitHub, Inc. Lors de votre visite, GitHub peut traiter des données techniques comme votre adresse IP dans des journaux serveur afin de fournir les pages et d’en assurer la sécurité (art. 6, par. 1, point f du RGPD). Les détails figurent dans la déclaration de confidentialité de GitHub.'],
      ['WhatsApp', 'Si vous nous contactez via WhatsApp, votre message est également traité par WhatsApp (Meta). Si vous préférez ne pas utiliser WhatsApp, écrivez-nous par e-mail.'],
      ['Cookies et mesure d’audience', 'Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience ou de suivi. Il ne charge ni polices ni scripts de tiers.'],
      ['Vos droits', 'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation du traitement, de portabilité et d’opposition, ainsi que du droit d’introduire une réclamation auprès d’une autorité de contrôle. Pour exercer vos droits, écrivez à'],
    ],
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang];
  return pageMeta(params.lang, '/privacy/', t.title, t.title.split(' |')[0] + ' — FM Traffic');
}

export default function Privacy({ params }) {
  const { lang } = params;
  const t = T[lang];
  const n = NAV[lang];
  const controller = COMPANY.legalName ? `${COMPANY.legalName} (FM Traffic)` : 'FM Traffic';
  const mail = <> <a className="textlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>;

  return (
    <>
      <SiteHeader lang={lang} paths={pathsFor('/privacy/')} />
      <main>
        <section className="page-head">
          <div className="container narrow">
            <h1>{n.privacy}</h1>
            <p className="muted">{t.updated}</p>
          </div>
        </section>
        <section className="container narrow prose">
          {t.sections.map(([h, p], i) => (
            <div key={h}>
              <h2 style={i === 0 ? { marginTop: 0 } : undefined}>{h}</h2>
              {typeof p === 'function' ? <p>{p(controller)}{mail}</p> : <p>{p}{i === t.sections.length - 1 ? mail : null}</p>}
            </div>
          ))}
          {COMPANY.address && <p style={{ whiteSpace: 'pre-line' }}>{COMPANY.address}</p>}
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
