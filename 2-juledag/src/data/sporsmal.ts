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

export type KategoriId = 'musikk' | 'laat' | 'nostalgi' | 'bar' | 'film' | 'kjendis' | 'idrett' | 'teit'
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
  { id: 'musikk', kort: 'Musikk', under: 'Skru opp', navn: 'Musikk' },
  { id: 'laat', kort: 'Dårlig forklart låt', under: 'Gjett tittelen', navn: 'Dårlig forklart låt' },
  { id: 'nostalgi', kort: '2000-tallet', under: 'Du var kul da', navn: '2000-tallet' },
  { id: 'bar', kort: 'Barkunnskap', under: 'Teori, ikke praksis', navn: 'Barkunnskap' },
  { id: 'film', kort: 'Film og serier', under: 'Du har sett den to ganger', navn: 'Film og serier' },
  { id: 'kjendis', kort: 'Kjendiser', under: 'Hvem er det snakk om?', navn: 'Kjendiser' },
  { id: 'idrett', kort: 'Idrett', under: 'Sofaekspertene samles', navn: 'Idrett' },
  { id: 'teit', kort: 'Teit fakta', under: 'Helt sant, helt ubrukelig', navn: 'Teit fakta' },
]

export const VERDIER: Verdi[] = [100, 200, 300, 400, 500]

export const SPORSMAL: Sporsmal[] = [
  {
    id: 'musikk-100', kategori: 'musikk', poeng: 100,
    sporsmal: 'Hør på melodien. Hvilken kveld i året synges denne over hele verden, som regel av folk som ikke kan teksten?',
    lyd: 'klipp-1.mp3',
    lydReserve: 'En skotsk vise alle holder hender til, rett etter en nedtelling.',
    hint: 'Det er bare noen dager til.',
    fasit: 'Nyttårsaften',
    forklaring: 'Sangen er «Auld Lang Syne», med tekst av skotten Robert Burns. Den synges når klokka slår tolv.',
  },
  {
    id: 'musikk-200', kategori: 'musikk', poeng: 200,
    sporsmal: 'Hvilken DJ fra Bergen gjorde tropical house til folkeeie med «Firestone»?',
    hint: 'Artistnavnet er satt sammen av fornavnet og etternavnet.',
    fasit: 'Kygo',
    forklaring: 'Kyrre Gørvell-Dahll. Han spilte på avslutningen av OL i Rio i 2016.',
  },
  {
    id: 'musikk-300', kategori: 'musikk', poeng: 300,
    sporsmal: '«Mr. Brightside» har fått fulle folk til å hoppe siden 2003. Hvilket band står bak?',
    hint: 'Navnet betyr «morderne».',
    fasit: 'The Killers',
    forklaring: 'Bandet er fra Las Vegas. Låten har tilbrakt flere hundre uker på den britiske singellista.',
  },
  {
    id: 'musikk-400', kategori: 'musikk', poeng: 400,
    sporsmal: 'Denne melodien er over 300 år gammel. Hvilket band lånte den til hiten «Memories» i 2019?',
    lyd: 'klipp-2.mp3',
    lydReserve: 'Rolig barokkmusikk som brukes i halvparten av alle bryllup.',
    hint: 'Vokalisten heter Adam Levine.',
    fasit: 'Maroon 5',
    forklaring: 'Originalen er «Canon» av Johann Pachelbel. Akkordrekka går igjen i utallige poplåter.',
  },
  {
    id: 'musikk-500', kategori: 'musikk', poeng: 500,
    sporsmal: 'Rihanna fikk kjempehit med «Umbrella». Men hvilken superstjerne ble tilbudt låten først?',
    hint: 'Prinsessen av pop.',
    fasit: 'Britney Spears',
    forklaring: 'Plateselskapet hennes takket nei, fordi de mente de hadde nok låter til albumet.',
  },
  {
    id: 'laat-100', kategori: 'laat', poeng: 100,
    sporsmal: 'En jente på sytten er kongelig på dansegulvet en fredagskveld. Hvilken låt?',
    hint: 'Svensk, glitrende og umulig å stå stille til.',
    fasit: 'Dancing Queen',
    forklaring: 'ABBA, 1976. Dørvakten spurte tydeligvis ikke om leg.',
  },
  {
    id: 'laat-200', kategori: 'laat', poeng: 200,
    sporsmal: 'En mann blir tatt på fersken av kjæresten. Kompisen gir ham verdens dårligste juridiske råd: Nekt for alt. Hvilken låt?',
    hint: 'Jamaicansk-amerikansk artist, også kjent for «Boombastic».',
    fasit: 'It Wasn’t Me',
    forklaring: 'Shaggy, 2000. Det var definitivt ham.',
  },
  {
    id: 'laat-300', kategori: 'laat', poeng: 300, dobbel: true,
    sporsmal: 'En kvinne ringer eksen over tusen ganger for å si unnskyld. Han tar den aldri. Hvilken låt?',
    hint: 'Tittelen er det du sier når du tar telefonen.',
    fasit: 'Hello',
    forklaring: 'Adele, 2015. Den første låten som ble lastet ned over en million ganger på én uke i USA.',
  },
  {
    id: 'laat-400', kategori: 'laat', poeng: 400,
    sporsmal: 'To brødre med briller lover å gå vanvittig langt for kjærligheten, og så like langt en gang til. Hvilken låt?',
    hint: 'Tittelen har et tall i parentes.',
    fasit: 'I’m Gonna Be (500 Miles)',
    forklaring: 'The Proclaimers fra Skottland, 1988. Til sammen 1000 miles, altså rundt 1600 kilometer.',
  },
  {
    id: 'laat-500', kategori: 'laat', poeng: 500,
    sporsmal: 'En kvinne vandaliserer bilen til eksen med nøkkel og balltre, og håper han har lært. Hvilken låt?',
    hint: 'Country. Tittelen handler om hva han bør tenke på neste gang.',
    fasit: 'Before He Cheats',
    forklaring: 'Carrie Underwood, 2005. Hun vant «American Idol» samme år.',
  },
  {
    id: 'nostalgi-100', kategori: 'nostalgi', poeng: 100,
    sporsmal: 'Hvor kunne du dulte borti crushet ditt, logge av og på for oppmerksomhet, og ha sangtekster i statusen?',
    hint: 'Tre bokstaver og en liten grønn figur.',
    fasit: 'MSN Messenger',
    forklaring: 'Microsoft la ned tjenesten i 2013. Brukernavnene lever dessverre videre i minnet.',
  },
  {
    id: 'nostalgi-200', kategori: 'nostalgi', poeng: 200,
    sporsmal: 'I 2005 toppet en animert figur på usynlig moped hitlistene med ren støy. Hva het den?',
    hint: 'Et sprøtt amfibium.',
    fasit: 'Crazy Frog',
    forklaring: 'Låten «Axel F» slo Coldplay på den britiske lista. Lyden ble laget av en svensk tenåring som hermet etter en tohjuling.',
  },
  {
    id: 'nostalgi-300', kategori: 'nostalgi', poeng: 300,
    sporsmal: 'VG drev et nettsamfunn der halve ungdomsskolen skrev i hverandres gjestebøker. Hva het det?',
    hint: 'Et tettsted på internett.',
    fasit: 'Nettby',
    forklaring: 'Det ble startet i 2006 og lagt ned i 2010, da alle hadde flyttet til Facebook.',
  },
  {
    id: 'nostalgi-400', kategori: 'nostalgi', poeng: 400,
    sporsmal: 'Rundt 2005 hadde alle et gult gummiarmbånd med teksten LIVESTRONG. Hvilken idrettsstjerne sto bak?',
    hint: 'Han syklet fort. Mistenkelig fort.',
    fasit: 'Lance Armstrong',
    forklaring: 'Armbåndene samlet inn penger til kreftsaken. I 2012 mistet han alle sine sju Tour de France-seire på grunn av doping.',
  },
  {
    id: 'nostalgi-500', kategori: 'nostalgi', poeng: 500,
    sporsmal: 'En papirtynn klapptelefon fra 2004 ble solgt i over 130 millioner eksemplarer. Hva het den?',
    hint: 'Navnet uttales som en barberhøvel på engelsk.',
    fasit: 'Motorola Razr',
    forklaring: 'Modellen het V3. Å avslutte en samtale har aldri føltes så kult siden.',
  },
  {
    id: 'bar-100', kategori: 'bar', poeng: 100,
    sporsmal: 'Mynte, lime, sukker, soda og isbiter. Hvilket brennevin mangler for at det skal bli en mojito?',
    hint: 'Piratenes favoritt.',
    fasit: 'Rom',
    forklaring: 'Lys rom. Drinken kommer fra Cuba.',
  },
  {
    id: 'bar-200', kategori: 'bar', poeng: 200,
    sporsmal: 'Hvilken plante lages tequila av?',
    hint: 'Den ligner en kaktus, men er det ikke.',
    fasit: 'Agave',
    forklaring: 'Blå agave, for å være nøyaktig. Den er ikke en kaktus, men i slekt med asparges.',
  },
  {
    id: 'bar-300', kategori: 'bar', poeng: 300,
    sporsmal: 'Like deler gin, Campari og rød vermut. Hva heter drinken?',
    hint: 'Italiensk, rød og bitter.',
    fasit: 'Negroni',
    forklaring: 'Den skal være oppkalt etter grev Camillo Negroni fra Firenze, rundt 1919.',
  },
  {
    id: 'bar-400', kategori: 'bar', poeng: 400,
    sporsmal: 'Linie Akevitt blir sendt på sjøreise før den tappes. Hvilken linje krysser den to ganger?',
    hint: 'Den går midt rundt jorda.',
    fasit: 'Ekvator',
    forklaring: 'Tradisjonen startet med et usolgt parti som kom hjem fra Indonesia i 1807, og smakte bedre enn da det dro.',
  },
  {
    id: 'bar-500', kategori: 'bar', poeng: 500,
    sporsmal: 'I whiskybransjen snakker man om «englenes andel». Hva er det?',
    hint: 'Det forsvinner fra fatet uten at noen har drukket det.',
    fasit: 'Det som fordamper fra fatet',
    forklaring: 'Rundt to prosent forsvinner hvert år. Englene over Skottland har det altså ganske bra.',
  },
  {
    id: 'film-100', kategori: 'film', poeng: 100,
    sporsmal: 'Tre menn våkner i Las Vegas uten brudgom, men med en tiger på badet. Hvilken film?',
    hint: 'Tittelen er det noen her kommer til å ha i morgen.',
    fasit: 'The Hangover',
    forklaring: 'Filmen kom i 2009. Tigeren tilhørte Mike Tyson.',
  },
  {
    id: 'film-200', kategori: 'film', poeng: 200,
    sporsmal: 'Hvilken norsk serie gjorde elevene på Hartvig Nissens skole verdensberømte?',
    hint: 'Fire bokstaver. Noora, Eva, Isak og William.',
    fasit: 'SKAM',
    forklaring: 'NRK-serien gikk fra 2015 til 2017 og fikk egne versjoner i blant annet Frankrike, Italia og USA.',
  },
  {
    id: 'film-300', kategori: 'film', poeng: 300,
    sporsmal: 'Hvilken ukedag går jentene i rosa i «Mean Girls»?',
    hint: 'Midt i uka.',
    fasit: 'Onsdag',
    forklaring: '«On Wednesdays we wear pink.»',
  },
  {
    id: 'film-400', kategori: 'film', poeng: 400,
    sporsmal: 'Michael Scott er verdens beste sjef, i hvert fall ifølge koppen. Hva heter papirfirmaet i den amerikanske «The Office»?',
    hint: 'To ord. Forbokstavene er D og M.',
    fasit: 'Dunder Mifflin',
    forklaring: 'Avdelingen ligger i Scranton i Pennsylvania.',
  },
  {
    id: 'film-500', kategori: 'film', poeng: 500,
    sporsmal: 'I «Superbad» får Fogell seg falsk legitimasjon med bare ett navn på. Hvilket?',
    hint: 'Høres ut som en skotsk elsker.',
    fasit: 'McLovin',
    forklaring: 'Ifølge kortet er han 25 år, organdonor og fra Hawaii.',
  },
  {
    id: 'kjendis-100', kategori: 'kjendis', poeng: 100,
    sporsmal: 'Hvilken kjendis passer til ledetrådene?',
    stemning: ['Enormt, blondt hår', 'Countrystjerne', 'Jobber fra ni til fem', 'Har sin egen fornøyelsespark'],
    hint: 'Hun ber Jolene om å la mannen hennes være i fred.',
    fasit: 'Dolly Parton',
    forklaring: 'Countrydronningen står bak «Jolene» og «9 to 5», og parken heter Dollywood. Hun har også gitt bort over 200 millioner barnebøker.',
  },
  {
    id: 'kjendis-200', kategori: 'kjendis', poeng: 200,
    sporsmal: '«That’s hot.» Hvilken kjendis gjorde dette til sitt faste uttrykk på 2000-tallet?',
    hint: 'Etternavnet står på hoteller over hele verden.',
    fasit: 'Paris Hilton',
    forklaring: 'Hun registrerte det til og med som varemerke.',
  },
  {
    id: 'kjendis-300', kategori: 'kjendis', poeng: 300,
    sporsmal: '«I’mma let you finish.» Hvem sa dette da han tok mikrofonen fra Taylor Swift på scenen i 2009?',
    hint: 'Rapper som senere byttet navn til to bokstaver.',
    fasit: 'Kanye West',
    forklaring: 'Det skjedde på MTV Video Music Awards. Han mente Beyoncé burde ha vunnet.',
  },
  {
    id: 'kjendis-400', kategori: 'kjendis', poeng: 400,
    sporsmal: 'Hvilken kjendis passer til ledetrådene?',
    stemning: ['Spiller bass i et rockeband', 'Ble et meme ved å spise alene på en benk', 'Hevnet hunden sin', 'Unnviker kuler i sakte film'],
    hint: 'Han valgte den røde pillen.',
    fasit: 'Keanu Reeves',
    forklaring: '«The Matrix», «John Wick» og memet «Sad Keanu». Bandet heter Dogstar.',
  },
  {
    id: 'kjendis-500', kategori: 'kjendis', poeng: 500,
    sporsmal: '«Is this chicken, what I have, or is this fish?» Hvilken popstjerne lurte på dette på reality-TV i 2003, med en boks tunfisk i hånda?',
    hint: 'Hun deler etternavn med en gul tegneseriefamilie.',
    fasit: 'Jessica Simpson',
    forklaring: 'Boksen var fra merket Chicken of the Sea, så helt ulogisk var det ikke. Serien het «Newlyweds».',
  },
  {
    id: 'idrett-100', kategori: 'idrett', poeng: 100,
    sporsmal: 'Hvilken norsk fotballspiller har feiret mål ved å sette seg ned og meditere?',
    hint: 'Fra Bryne. Høy, blond og umulig å stoppe.',
    fasit: 'Erling Braut Haaland',
    forklaring: 'Han har sagt at meditasjon gir ham ro. Motstanderne har det motsatte problemet.',
  },
  {
    id: 'idrett-200', kategori: 'idrett', poeng: 200,
    sporsmal: 'Under fotball-VM i 2014 ble italieneren Giorgio Chiellini bitt i skulderen. Hvem bet?',
    hint: 'Han kommer fra Uruguay og spilte for Liverpool.',
    fasit: 'Luis Suárez',
    forklaring: 'Uruguayaneren ble utestengt i fire måneder. Det var tredje gang han bet en motspiller.',
  },
  {
    id: 'idrett-300', kategori: 'idrett', poeng: 300,
    sporsmal: '«Your boys took a hell of a beating!» Hvilken norsk kommentator ropte dette etter at Norge slo England i 1981?',
    hint: 'Fornavnet er Bjørge.',
    fasit: 'Bjørge Lillelien',
    forklaring: 'Han ramset opp kjente briter på direkten, fra Lord Nelson til Maggie Thatcher.',
  },
  {
    id: 'idrett-400', kategori: 'idrett', poeng: 400,
    sporsmal: 'Det norske curlinglaget ble verdensberømt under OL i Vancouver i 2010, og det skyldtes ikke steinene. Hva var det?',
    hint: 'Se ned. Lenger ned.',
    fasit: 'Buksene',
    forklaring: 'Rutete golfbukser i rødt, hvitt og blått. De fikk sin egen Facebook-side med hundretusenvis av fans, og laget tok sølv.',
  },
  {
    id: 'idrett-500', kategori: 'idrett', poeng: 500,
    sporsmal: 'Usain Bolt satte verdensrekorder under OL i Beijing i 2008. Hva levde han stort sett på der?',
    hint: 'Hurtigmat for verdens hurtigste mann.',
    fasit: 'Chicken nuggets',
    forklaring: 'Han har selv anslått rundt 1000 nuggets på ti dager, fordi han ikke var glad i den lokale maten.',
  },
  {
    id: 'teit-100', kategori: 'teit', poeng: 100,
    sporsmal: 'Noen skilpadder kan ta opp oksygen gjennom en kroppsdel det er lite verdig å puste med. Hvilken?',
    hint: 'Du sitter antakelig på din akkurat nå.',
    fasit: 'Rumpa',
    forklaring: 'De gjør det når de ligger i dvale under isen. Prøv å la være å tenke på det neste gang du er i dyrehagen.',
  },
  {
    id: 'teit-200', kategori: 'teit', poeng: 200,
    sporsmal: 'I Sveits er det ulovlig å ha bare én av dette kjæledyret, fordi det blir ensomt. Hvilket dyr?',
    hint: 'Lite, lodent, og verken fra havet eller et svin.',
    fasit: 'Marsvin',
    forklaring: 'Dør det ene, finnes det folk som leier ut et marsvin som selskap. Et ekte escortemarsvin, altså.',
  },
  {
    id: 'teit-300', kategori: 'teit', poeng: 300,
    sporsmal: 'Hans Majestet Kongens Garde har en generalmajor som bor i Edinburgh Zoo. Hva slags dyr er han?',
    hint: 'Han går alltid i kjole og hvitt.',
    fasit: 'Pingvin',
    forklaring: 'Sir Nils Olav er en kongepingvin. Han inspiserer gardistene når de kommer på besøk, og ble forfremmet til generalmajor i 2023.',
  },
  {
    id: 'teit-400', kategori: 'teit', poeng: 400, dobbel: true,
    sporsmal: 'Hvilket dyr har fingeravtrykk som ligner så mye på våre at de er vanskelige å skille, selv i mikroskop?',
    hint: 'Den bor i Australia og spiser eukalyptus.',
    fasit: 'Koala',
    forklaring: 'Den perfekte forbryter: søt, treg og sover rundt 20 timer i døgnet.',
  },
  {
    id: 'teit-500', kategori: 'teit', poeng: 500,
    sporsmal: 'I 1518 klarte ikke hundrevis av mennesker i Strasbourg å slutte med noe. Det varte i ukevis. Hva drev de med?',
    hint: 'Noen her kommer til å gjøre det samme i kveld.',
    fasit: 'De danset',
    forklaring: 'Dansepesten er dokumentert, men ingen vet sikkert hvorfor den skjedde. Byen løste det ved å hyre inn musikere, noe som gjorde alt verre.',
  },
]

export const FINALE = {
  kategori: 'Nattmat',
  sporsmal: 'Pizza Grandiosa har reddet flere nachspiel enn noen annen rett. Men i hvilken norsk kommune blir den laget?',
  fasit: 'Stranda',
  forklaring: 'Fabrikken ligger på Sunnmøre, og den første Grandiosaen kom i 1980. Kommunen har under 5000 innbyggere og har mettet hele landet.',
  sekunder: 45,
}
