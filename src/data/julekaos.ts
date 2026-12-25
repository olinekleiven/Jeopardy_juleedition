/** Julekaos: tilfeldige utfordringer. Ingen fasiter her, så denne filen er trygg å redigere. */
export interface Kaos { tittel: string; tekst: string; sekunder?: number }

export const JULEKAOS: Kaos[] = [
  { tittel: 'Allsang!', tekst: 'Syng refrenget på en julesang dere alle kan. Den som synger høyest, bestemmer neste luke.' },
  { tittel: 'Bysprint', tekst: 'Nevn fem norske byer på ti sekunder.', sekunder: 10 },
  { tittel: 'Tungebryter', tekst: 'Si «Ibsens ripsbusker og andre buskvekster» tre ganger så fort du kan.' },
  { tittel: 'Filmmim', tekst: 'Mim en julefilm uten å si et ord. De andre har 45 sekunder på å gjette.', sekunder: 45 },
  { tittel: 'Nynn og gjett', tekst: 'Nynn en kjent julesang med lukket munn. Den som gjetter først, får bonusen.' },
  { tittel: '80-tallet ringte', tekst: 'Nevn fem artister eller band fra 80-tallet på 15 sekunder.', sekunder: 15 },
  { tittel: 'Norsktime', tekst: 'Bøy substantivet «et juletre» i alle former. De andre dømmer – uten nåde.' },
  { tittel: 'Dialektprøven', tekst: 'Beskriv julemiddagen i 20 sekunder på en dialekt som ikke er din egen.', sekunder: 20 },
  { tittel: 'Boss-øyeblikket', tekst: 'Spill luftgitar som om du var Bruce Springsteen på siste ekstranummer. Rommet gir terningkast.', sekunder: 20 },
  { tittel: 'Sju slag på 15', tekst: 'Nevn alle de sju sortene du ville ha bakt til jul. Du har 15 sekunder.', sekunder: 15 },
  { tittel: 'Frys!', tekst: 'Alle blir til en julekrybbe. Den som rører seg først, henter mer brus.', sekunder: 30 },
  { tittel: 'Skryterunden', tekst: 'Gi personen til venstre for deg et ekte kompliment. På rim.' },
  { tittel: 'Værmelding', tekst: 'Les værmeldingen for julenatten på Nordpolen så dramatisk du klarer.', sekunder: 20 },
  { tittel: 'Generasjonsbytte', tekst: 'Den yngste forklarer et ord den eldste ikke kan. Den eldste forklarer et ord den yngste ikke kan.' },
  { tittel: 'Ett minutts stillhet', tekst: 'Ingen får le på 30 sekunder. Alle andre metoder enn kiling er lov.', sekunder: 30 },
  { tittel: 'Alfabetjul', tekst: 'Gå på rundgang: et juleord på A, så B, så C. Den som nøler i tre sekunder, er ute.' },
]
