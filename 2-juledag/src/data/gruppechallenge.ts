/** Gruppechallenge: kommer etter hver femte luke, i denne rekkefølgen. Ingen fasiter her, trygg å redigere. */
export interface Gruppechallenge {
  tittel: string
  tekst: string
  /** Hva dere skal stemme på */
  stem: string
  /** Sekunder på klokka (per person hvis perPerson) */
  sekunder?: number
  perPerson?: boolean
  /** Egen spillmekanikk i stedet for avstemning */
  lek?: 'kategori'
  /** Lenker åpnes i ny fane og krever nett */
  scene?: string
  musikk?: string
}

export const HVER = 5
export const GRUPPEPOENG = 500
/** Sekunder hver person har på å svare i kategorileken */
export const SVARTID = 8
export const KATEGORIFORSLAG = [
  'Ølmerker',
  'Ting man angrer på dagen derpå',
  'Norske artister',
  'Ting du finner i en festivalcamp',
  'Drinker',
  'Taylor Swift-låter',
  'Sjekkereplikker',
  'Realityserier',
  'Unnskyldninger for å gå hjem tidlig',
  'Norske byer med ø, å eller æ',
  'Ting i en damebag',
  'Pizzafyll',
  'Filmer med Leonardo DiCaprio',
  'Karaokelåter',
  'Ting du ikke sier på første date',
  'Land som har vunnet Eurovision',
  'Harry Potter-figurer',
  'Ting folk lyver om på CV-en',
  'Fotballklubber',
  'Boyband og jentegrupper',
  'Dansetrekk',
  'Ting som ligger i Vinmonopol-posen',
  'Superhelter',
  'Dyr som begynner på S',
]

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`

export const GRUPPECHALLENGER: Gruppechallenge[] = [
  { tittel: 'Kategori!', lek: 'kategori', tekst: '', stem: '' },
  { tittel: 'Lipsync-battle', tekst: 'Velg din egen låt på mobilen og gi alt på refrenget. Ingen lyd fra deg, bare innlevelse. Rekvisitter er lov.', stem: 'Hvem eide scenen?', sekunder: 30, perPerson: true },
  { tittel: 'To sannheter og en løgn', tekst: 'Festutgaven: Alle tre påstandene må handle om noe som har skjedd på fest, ferie eller jobb. De andre gjetter løgnen.', stem: 'Hvem løy best?' },
  { tittel: 'Sjangerroulette', tekst: 'Personen til venstre velger en låt og en sjanger: opera, dødsmetall, barnesang eller country. Du synger refrenget.', stem: 'Hvem fortjener platekontrakt?', sekunder: 25, perPerson: true },
  { tittel: 'Kategori: omkampen', lek: 'kategori', tekst: '', stem: '' },
  { tittel: 'Verste sjekkereplikk', tekst: 'Sjekk opp en lampe. Bruk den dårligste replikken du kan, og vær dypt seriøs. Lampa har hørt det før.', stem: 'Hvem ville lampa dratt hjem med?', sekunder: 15, perPerson: true },
  { tittel: 'Limbo', tekst: 'Finn et kosteskaft og sett på musikk. Alle går under, og skaftet senkes for hver runde. Stem på den med best stil, ikke lavest rygg.', stem: 'Hvem hadde den beste stilen?' },
  { tittel: 'Nytt dansetrekk', tekst: 'Finn opp et dansetrekk, gi det et navn og lær det bort til resten. Alle må danse det.', stem: 'Hvilket trekk blir vårens store greie?', sekunder: 25, perPerson: true },
  { tittel: 'Bryllupstalen', tekst: 'Personen til høyre for deg gifter seg med en gjenstand i rommet. Hold talen.', stem: 'Hvem holdt den beste talen?', sekunder: 30, perPerson: true },
  { tittel: 'Statsministerens dans', tekst: 'Se Hugh Grant danse gjennom Downing Street i «Love Actually». Så setter dere på «Jump (For My Love)», og alle danser sin egen versjon gjennom stua. Trapp gir stilpoeng.', stem: 'Hvem var den beste statsministeren?', sekunder: 30, perPerson: true, scene: yt('NxfkdHO0l3M'), musikk: yt('uyTVyCp7xrw') },
  { tittel: 'Reality-innsjekk', tekst: 'Du sjekker inn på et realityshow. Presenter deg selv rett i kamera: hvem du er, hvorfor du vinner, og hva du ikke tåler ved folk.', stem: 'Hvem ville vi sett på TV?', sekunder: 20, perPerson: true },
  { tittel: 'Luftgitar-VM', tekst: 'Sett på en rockelåt. Alle spiller samtidig: intro, solo og gitarknusing.', stem: 'Hvem er verdensmester?', sekunder: 45 },
  { tittel: 'Hvem her?', tekst: 'Verten leser: Hvem kommer for sent til sin egen begravelse? Hvem ville overlevd kortest på en øde øy? Hvem har mest rot på mobilen? Alle peker for hver.', stem: 'Hvem ble pekt på flest ganger?' },
  { tittel: 'Albumcoveret', tekst: 'Du gir ut debutalbum. Si tittelen, og ta posituren til coveret. Noen tar bilde av alle.', stem: 'Hvilket album ville solgt best?', sekunder: 20, perPerson: true },
  { tittel: 'Dagen derpå-catwalk', tekst: 'Gå catwalk som deg selv i morgen tidlig. Solbriller og pledd er lov.', stem: 'Hvem kjente vi oss mest igjen i?', sekunder: 15, perPerson: true },
]
