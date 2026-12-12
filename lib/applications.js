// Application segments (used on the home page and the Applications page).
// `slugs` refer to CATEGORIES in lib/catalog.js. An empty list means "all product lines".
export const APPLICATIONS = [
  {
    key: 'municipalities',
    image: 'delineator-75-flexible',
    slugs: ['delineators', 'speed-bumps', 'road-studs', 'line-marking', 'safety-mirrors'],
    en: { title: 'Municipalities & public works', desc: 'Guidance, traffic calming and visibility on streets, junctions and pedestrian crossings.' },
    de: { title: 'Kommunen & öffentliche Hand', desc: 'Leitung, Verkehrsberuhigung und Sichtbarkeit an Straßen, Kreuzungen und Fußgängerüberwegen.' },
    nl: { title: 'Gemeenten & openbare werken', desc: 'Geleiding, verkeersremming en zichtbaarheid op straten, kruispunten en oversteekplaatsen.' },
    fr: { title: 'Collectivités & travaux publics', desc: 'Guidage, modération de la vitesse et visibilité sur les rues, carrefours et passages piétons.' },
  },
  {
    key: 'roadworks',
    image: 'cone-75-3band',
    slugs: ['traffic-cones', 'barriers', 'warning-lights', 'safety-tapes'],
    en: { title: 'Road works & contractors', desc: 'Temporary traffic management to close off lanes and mark work zones.' },
    de: { title: 'Baustellen & Bauunternehmen', desc: 'Baustellenabsicherung zum Sperren von Fahrstreifen und Kennzeichnen von Arbeitsbereichen.' },
    nl: { title: 'Wegwerkzaamheden & aannemers', desc: 'Tijdelijke verkeersmaatregelen om rijstroken af te zetten en werkvakken te markeren.' },
    fr: { title: 'Chantiers & entreprises de travaux', desc: 'Signalisation temporaire pour fermer des voies et délimiter les zones de travaux.' },
  },
  {
    key: 'sites',
    image: 'column-guard',
    slugs: ['parking', 'column-protection', 'speed-bumps', 'safety-mirrors', 'safety-tapes'],
    en: { title: 'Car parks, logistics & industrial sites', desc: 'Protect columns and walls, control parking and mark walkways and loading areas.' },
    de: { title: 'Parkhäuser, Logistik & Industrie', desc: 'Säulen und Wände schützen, Parkflächen regeln sowie Gehwege und Ladezonen kennzeichnen.' },
    nl: { title: 'Parkeergarages, logistiek & industrie', desc: 'Kolommen en wanden beschermen, parkeren regelen en looppaden en laadzones markeren.' },
    fr: { title: 'Parkings, logistique & sites industriels', desc: 'Protéger poteaux et murs, gérer le stationnement et marquer cheminements et zones de chargement.' },
  },
  {
    key: 'distributors',
    image: 'speed-bump-rubber',
    slugs: [],
    en: { title: 'Distributors & private label', desc: 'Stock the full range under our name or yours, with your color, logo and packaging.' },
    de: { title: 'Händler & Private Label', desc: 'Das gesamte Sortiment unter unserem oder Ihrem Namen, mit Ihrer Farbe, Ihrem Logo und Ihrer Verpackung.' },
    nl: { title: 'Distributeurs & private label', desc: 'Het volledige assortiment onder onze of uw naam, met uw kleur, logo en verpakking.' },
    fr: { title: 'Distributeurs & marque privée', desc: 'Toute la gamme sous notre nom ou le vôtre, avec votre couleur, votre logo et votre emballage.' },
  },
];
