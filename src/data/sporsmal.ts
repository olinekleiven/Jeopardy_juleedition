/* ╔══════════════════════════════════════════════════════════════╗
   ║   STOPP!  HER LIGGER ALLE SPØRSMÅL OG FASITER.               ║
   ║   Skal du spille selv, må du IKKE bla nedover i denne filen. ║
   ╚══════════════════════════════════════════════════════════════╝

   Slik redigerer du (etter jul, eller få noen andre til å gjøre det):
     - Hvert spørsmål er én blokk { ... }. Endre teksten mellom hermetegnene.
     - bilde / lyd er filnavn i src/assets/bilder og src/assets/lyd.
     - dobbel: true gjør luken til en Dobbel Jeopardy.
     - Kjør «npm run build» etterpå. Ny spillfil havner i dist/index.html.





























































   ...siste sjanse til å snu.





























































*/

export type KategoriId = 'film' | 'hjerne' | 'jul' | 'musikk' | 'sted'
export type Verdi = 100 | 200 | 300 | 400 | 500

export interface Kategori {
  id: KategoriId
  /** Kort tittel på brettet */
  kort: string
  /** Liten undertekst på brettet */
  under: string
  /** Full tittel i spørsmålsvisningen */
  navn: string
}

export interface Sporsmal {
  id: string
  kategori: KategoriId
  poeng: Verdi
  sporsmal: string
  /** Valgfri stor linje under spørsmålet, f.eks. en tallrekke */
  tavle?: string
  /** Stemnings- og instrumenthint som alltid vises (brukes når det ikke finnes lydklipp) */
  stemning?: string[]
  fasit: string
  forklaring: string
  /** Ekstra hint som verten kan vise ved behov */
  hint?: string
  bilde?: string
  /** Tekst som erstatter bildet hvis det ikke kan vises */
  bildeReserve?: string
  bildeKreditering?: string
  lyd?: string
  /** Tekst som erstatter lyden hvis den ikke kan spilles */
  lydReserve?: string
  dobbel?: boolean
}

export const KATEGORIER: Kategori[] = [
  { id: 'film', kort: 'Film / serie', under: 'Hvilken har denne sangen?', navn: 'Hvilken film/serie har denne sangen?' },
  { id: 'hjerne', kort: 'Hjernetrim', under: 'Tenk deg godt om', navn: 'Hjernetrim' },
  { id: 'jul', kort: 'Jul', under: 'Mat, film og tradisjoner', navn: 'Jul' },
  { id: 'musikk', kort: 'Musikk', under: 'Fra 70-tallet til i dag', navn: 'Musikk' },
  { id: 'sted', kort: 'Hvor er dette?', under: 'Se godt på bildet', navn: 'Hvor er dette?' },
]

export const VERDIER: Verdi[] = [100, 200, 300, 400, 500]

export const SPORSMAL: Sporsmal[] = [
  // ───────────── FILM / SERIE ─────────────
  {
    id: 'film-100', kategori: 'film', poeng: 100,
    sporsmal: 'En kanadisk superstjerne synger om et hjerte som aldri gir seg. Hvilken film fra 1997 hører låten til?',
    stemning: ['Sår irsk fløyte i introen', 'Stille start', 'Enormt toneartskifte mot slutten', 'Vind i håret'],
    hint: 'Det var plass til to på den døra.',
    fasit: 'Titanic',
    forklaring: 'Céline Dion synger «My Heart Will Go On», skrevet av James Horner og Will Jennings.',
  },
  {
    id: 'film-200', kategori: 'film', poeng: 200,
    sporsmal: 'Den danske komponisten bak Olsenbanden-musikken laget også musikken til en norsk filmklassiker fra 1975. Hvilken?',
    stemning: ['Sprelsk og jazzete', 'Storband', 'Motordur', 'Folkefest i fjellheimen'],
    hint: 'Bilen heter Il Tempo Gigante.',
    fasit: 'Flåklypa Grand Prix',
    forklaring: 'Bent Fabricius-Bjerre skrev musikken til både Olsenbanden og Reodor Felgen.',
  },
  {
    id: 'film-300', kategori: 'film', poeng: 300,
    sporsmal: 'Beethoven skrev melodien, men i en actionfilm fra 1988 tilhører den skurkene. Hvilken film – som folk hvert år krangler om er en julefilm?',
    lyd: 'klipp-1.mp3',
    lydReserve: 'Korverk fra 1824. Høytidelig og mektig, i dag også Europas hymne.',
    hint: 'En barbeint politimann, en skyskraper og et firmajulebord som går skikkelig galt.',
    fasit: 'Die Hard',
    forklaring: '«Ode til gleden» følger Hans Gruber og gjengen, og bryter løs når hvelvet åpnes.',
  },
  {
    id: 'film-400', kategori: 'film', poeng: 400,
    sporsmal: 'Denne ragtime-låten fra 1902 ble en hit på nytt over 70 år senere, takket være en film om to svindlere. Filmen vant sju Oscar. Hva heter den?',
    lyd: 'klipp-2.mp3',
    lydReserve: 'Spretten ragtime på piano av Scott Joplin. Lyden av stumfilm, bowlerhatt og isbil.',
    hint: 'Robert Redford og Paul Newman spiller hovedrollene.',
    fasit: 'Stikket (The Sting)',
    forklaring: 'Låten er «The Entertainer» av Scott Joplin. Filmen kom i 1973.',
  },
  {
    id: 'film-500', kategori: 'film', poeng: 500,
    sporsmal: 'En av Norges mest kjente melodier følger to roende tvillinger i en Oscar-vinnende film fra 2010. Hvilken film?',
    lyd: 'klipp-3.mp3',
    lydReserve: 'Edvard Grieg, 1875. Starter på tå i mørket, og ender i fullt kaos blant troll.',
    hint: 'Tvillingene mener at en medstudent har stjålet ideen deres.',
    fasit: 'The Social Network',
    forklaring: '«I Dovregubbens hall» følger Winklevoss-tvillingene på regattaen i Henley. Filmen handler om starten på Facebook.',
  },

  // ───────────── HJERNETRIM ─────────────
  {
    id: 'hjerne-100', kategori: 'hjerne', poeng: 100,
    sporsmal: 'Noen måneder har 30 dager, andre har 31. Hvor mange måneder har 28 dager?',
    hint: 'Les spørsmålet én gang til. Sakte.',
    fasit: 'Alle tolv',
    forklaring: 'Alle måneder har 28 dager. De fleste har bare noen til på lager.',
  },
  {
    id: 'hjerne-200', kategori: 'hjerne', poeng: 200,
    sporsmal: 'Hvilken bokstav kommer til slutt?',
    tavle: 'E  T  T  F  F  S  S  Å  N  ?',
    hint: 'Dette lærte dere før dere begynte på skolen. Bruk fingrene.',
    fasit: 'T',
    forklaring: 'Forbokstavene i tallene: en, to, tre, fire, fem, seks, sju, åtte, ni – og ti.',
  },
  {
    id: 'hjerne-300', kategori: 'hjerne', poeng: 300, dobbel: true,
    sporsmal: 'Seks venner ønsker hverandre god jul. Alle klemmer alle nøyaktig én gang. Hvor mange klemmer blir det?',
    hint: 'Når Kari klemmer Ola, har Ola også klemt Kari.',
    fasit: '15 klemmer',
    forklaring: 'Den første klemmer 5, den neste 4 nye, så 3, 2 og 1. 5 + 4 + 3 + 2 + 1 = 15.',
  },
  {
    id: 'hjerne-400', kategori: 'hjerne', poeng: 400,
    sporsmal: 'Tre gaver er merket SOKKER, SJOKOLADE og LITT AV BEGGE. Alle tre lappene er feil. Du får ta ut én ting fra én gave. Hvilken må du velge for å vite hva som er i alle tre?',
    hint: 'Hvilken gave vet du helt sikkert at bare inneholder én slags ting?',
    fasit: 'Den merket LITT AV BEGGE',
    forklaring: 'Lappen er feil, så den gaven har bare én sort. Trekker du en sokk, er den SOKKER. Da må SJOKOLADE-lappen stå på blandingen, og SOKKER-lappen på sjokoladen.',
  },
  {
    id: 'hjerne-500', kategori: 'hjerne', poeng: 500,
    sporsmal: 'Hva blir neste linje?',
    tavle: '1\n11\n21\n1211\n111221\n?',
    hint: 'Ikke regn. Les linjene høyt, siffer for siffer.',
    fasit: '312211',
    forklaring: 'Hver linje beskriver den forrige. 111221 leses «tre enere, to toere, én ener» – altså 31 22 11.',
  },

  // ───────────── JUL ─────────────
  {
    id: 'jul-100', kategori: 'jul', poeng: 100,
    sporsmal: 'Hva slags treslag er det tradisjon for å legge i bunnen av gryta når pinnekjøttet skal dampes?',
    hint: 'Treet er hvitt og svart, og står i norske viser.',
    fasit: 'Bjørk',
    forklaring: 'Barkfrie bjørkepinner. Mange mener det er de som har gitt pinnekjøttet navnet.',
  },
  {
    id: 'jul-200', kategori: 'jul', poeng: 200,
    sporsmal: 'I «Alene hjemme» fra 1990 glemmer familien McCallister sønnen Kevin. Hvilken by er de på vei til på juleferie?',
    hint: 'Byen har et ganske høyt tårn.',
    fasit: 'Paris',
    forklaring: 'Moren kommer på det midt over Atlanteren. I oppfølgeren rotet de seg til Florida, mens Kevin havnet i New York.',
  },
  {
    id: 'jul-300', kategori: 'jul', poeng: 300,
    sporsmal: 'Denne julemelodien høres i utallige amerikanske filmer. Men hvilket land kommer den egentlig fra?',
    lyd: 'klipp-4.mp3',
    lydReserve: '«Carol of the Bells»: fire toner som gjentas om og om igjen, raskt og litt nifst.',
    hint: 'Den ble først fremført i Kyiv i 1916.',
    fasit: 'Ukraina',
    forklaring: 'Mykola Leontovytsj laget den av en folkesang om en svale som varsler et godt år. På engelsk heter den «Carol of the Bells».',
  },
  {
    id: 'jul-400', kategori: 'jul', poeng: 400,
    sporsmal: 'På NRK snakker prinsen, stemoren og Askepott alle med den samme mannsstemmen. Hvem er det som leser i «Tre nøtter til Askepott»?',
    hint: 'Han var skuespiller. Fornavnet er kort, og etternavnet begynner på R.',
    fasit: 'Knut Risan',
    forklaring: 'Han leste alle rollene alene. For mange starter ikke julaften før de hører stemmen hans.',
  },
  {
    id: 'jul-500', kategori: 'jul', poeng: 500,
    sporsmal: 'I Catalonia fôrer barna en julefigur i ukene før jul. Så slår de den med kjepper og synger til den bæsjer gaver. Hva slags ting er figuren?',
    hint: 'Den har pledd, ansikt og nisselue. Uten pynten kunne du ha fyrt med den.',
    fasit: 'En tømmerstokk',
    forklaring: 'Den heter Tió de Nadal, «julestokken». Gavene ligger under pleddet. Vanlig oppførsel i Catalonia, altså.',
  },

  // ───────────── MUSIKK ─────────────
  {
    id: 'musikk-100', kategori: 'musikk', poeng: 100,
    sporsmal: 'I 2004 fekk Odd Nordstoga heile landet til å syngje med på ein kveldssong om eit dyr som slett ikkje var stille. Kva dyr?',
    hint: 'Det kan godt liggje på julebordet i kveld.',
    fasit: 'Ein gris',
    forklaring: 'Songen heiter «Kveldssong for deg og meg», men alle kallar han berre «Grisen».',
  },
  {
    id: 'musikk-200', kategori: 'musikk', poeng: 200,
    sporsmal: 'Et av tidenes mest kjente platecover viser baksiden av en olabukse foran røde og hvite striper. Hvilket Bruce Springsteen-album fra 1984 er det?',
    hint: 'Tittelsangen blir ofte misforstått som en jublende hyllest til hjemlandet.',
    fasit: 'Born in the U.S.A.',
    forklaring: 'Bildet er tatt av Annie Leibovitz. Sju av låtene på albumet ble topp ti-hits i USA.',
  },
  {
    id: 'musikk-300', kategori: 'musikk', poeng: 300,
    sporsmal: 'Kate Bush ga ut «Running Up That Hill» i 1985. I 2022 gikk den til topps i Storbritannia. Hvilken TV-serie hadde skylden?',
    hint: 'Ungdommer på sykkel, 80-tallet og en verden som er opp ned.',
    fasit: 'Stranger Things',
    forklaring: 'Låten redder Max i sesong 4. Det tok 37 år fra utgivelse til førsteplass.',
  },
  {
    id: 'musikk-400', kategori: 'musikk', poeng: 400, dobbel: true,
    sporsmal: 'I 1991 kom Olav Stedje på VG-lista med supportarsongen til Sogndal Fotball. Tittelen er tre ord på klingande sognamål. Kva heiter songen?',
    hint: 'Omsett til bokmål: «Stå nå på».',
    fasit: 'Stao no pao',
    forklaring: 'Der resten av landet seier «å», seier ein i Sogn «ao». Full pott til den som syng refrenget.',
  },
  {
    id: 'musikk-500', kategori: 'musikk', poeng: 500,
    sporsmal: 'Den samme nordmannen skrev «La det swinge», Secret Gardens «Nocturne» og melodien til «You Raise Me Up». Hva heter han?',
    hint: 'Han er fra Kristiansand. Fornavnet er Rolf.',
    fasit: 'Rolf Løvland',
    forklaring: 'Han vant Eurovision to ganger, i 1985 og 1995. «You Raise Me Up» er spilt inn i hundrevis av versjoner.',
  },

  // ───────────── HVOR ER DETTE? ─────────────
  {
    id: 'sted-100', kategori: 'sted', poeng: 100,
    sporsmal: 'Hva heter denne bygda ved Sognefjorden?',
    bilde: 'bilde-1.jpg',
    bildeReserve: 'En hvit fjordhotell-rekke ved Sognefjorden, frukthager i bakken – og det er ikke Balestrand.',
    bildeKreditering: 'Foto: Odd Roar Aalborg / Wikimedia Commons, CC BY-SA 4.0',
    hint: 'Navnet begynner på L, og bygda er kjent for frukt og bær.',
    fasit: 'Leikanger',
    forklaring: 'Leikanger Fjordhotel, sett fra fjorden. Bygda ligger på solsiden av Sognefjorden.',
  },
  {
    id: 'sted-200', kategori: 'sted', poeng: 200,
    sporsmal: 'Hvilken stavkirke er dette?',
    bilde: 'bilde-2.jpg',
    bildeReserve: 'Norges eldste stavkirke. Den ligger ved Lustrafjorden og står på UNESCOs verdensarvliste.',
    bildeKreditering: 'Foto: Bjørn Erik Pedersen / Wikimedia Commons, CC BY-SA 4.0',
    hint: 'Fjorden bak er Lustrafjorden.',
    fasit: 'Urnes stavkirke',
    forklaring: 'Bygd rundt 1130 og regnet som den eldste stavkirken som står. På UNESCOs verdensarvliste siden 1979.',
  },
  {
    id: 'sted-300', kategori: 'sted', poeng: 300,
    sporsmal: 'Det ligner på Vestlandet, men er det ikke. Hva heter landsbyen – eller i det minste landet?',
    bilde: 'bilde-3.jpg',
    bildeReserve: 'En landsby klemt mellom en innsjø og bratte alper, kjent for saltgruver. I Kina har de bygd en kopi av den.',
    bildeKreditering: 'Foto: C.Stadler/Bwag / Wikimedia Commons, CC BY-SA 4.0 (beskåret)',
    hint: 'Landet er kjent for wienerbrød som ikke heter wienerbrød, og for Mozart.',
    fasit: 'Hallstatt, Østerrike',
    forklaring: 'Landsbyen er så populær at det er bygd en kopi av den i Kina. Verten avgjør om bare landet er nok til poeng.',
  },
  {
    id: 'sted-400', kategori: 'sted', poeng: 400,
    sporsmal: 'Munker bygde klostre på toppen av steinsøyler. Hva heter stedet?',
    bilde: 'bilde-4.jpg',
    bildeReserve: 'Klostre på toppen av høye steinsøyler i Hellas. Navnet betyr omtrent «svevende i luften».',
    bildeKreditering: 'Foto: Bernard Gagnon / Wikimedia Commons, CC BY-SA 4.0',
    hint: 'Landet er Hellas. James Bond klatret her i «For Your Eyes Only».',
    fasit: 'Meteora, Hellas',
    forklaring: 'Bildet viser klosteret Roussanou. Før i tiden ble folk og varer heist opp i nett og kurver.',
  },
  {
    id: 'sted-500', kategori: 'sted', poeng: 500,
    sporsmal: 'Folk har bodd i huler her i tusenvis av år. Hva heter byen?',
    bilde: 'bilde-5.jpg',
    bildeReserve: 'Italiensk by der folk bodde i huler hogd inn i fjellet. Europeisk kulturhovedstad i 2019.',
    bildeKreditering: 'Foto: Gigi.Parentini / Wikimedia Commons, CC BY-SA 4.0',
    hint: 'Byen ligger sør i Italia. James Bond kjørte Aston Martin i ring på torget her i «No Time to Die».',
    fasit: 'Matera, Italia',
    forklaring: 'De gamle huleboligene kalles Sassi. Matera var europeisk kulturhovedstad i 2019.',
  },
]

export const FINALE = {
  kategori: 'Norge møter Europa',
  sporsmal: 'Den over 20 meter høye Fridtjov den frøkne på Vangsnes ble avduket i juli 1913. Statuen var en gave til det norske folk. Hvem ga den?',
  fasit: 'Keiser Wilhelm II av Tyskland',
  forklaring: 'Keiseren elsket Sognefjorden og kom hit nesten hver sommer. Han var selv til stede ved avdukingen, sammen med kong Haakon. Et år senere var det krig.',
  sekunder: 45,
}
