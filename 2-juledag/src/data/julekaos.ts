/** Festkaos: tilfeldige utfordringer. Ingen fasiter her, så denne filen er trygg å redigere. */
export interface Kaos { tittel: string; tekst: string; sekunder?: number }

export const JULEKAOS: Kaos[] = [
  { tittel: 'Låtkuppet', tekst: 'Velg neste låt på anlegget. Ingen har lov til å klage før den er ferdig.' },
  { tittel: 'Alltid jeg', tekst: 'Fortell om den dummeste tingen du har kjøpt på nett.', sekunder: 30 },
  { tittel: 'Skålmesteren', tekst: 'Hold en skål for noe helt ubetydelig i rommet. Alle skåler med det de har i glasset.', sekunder: 20 },
  { tittel: 'Fem på ti', tekst: 'Nevn fem ting du alltid leter etter på vei ut døra. Ti sekunder.', sekunder: 10 },
  { tittel: 'DJ Munn', tekst: 'Lag et beat drop med bare munnen. Bygg opp, og så: slipp.', sekunder: 20 },
  { tittel: 'Telefonroulette', tekst: 'La personen til høyre velge en emoji. Send den til den tredje siste du chattet med, eller stå over.' },
  { tittel: 'Dansegulvet', tekst: 'Dans som om du er på bryllup med onkelen din på dansegulvet.', sekunder: 20 },
  { tittel: 'Aksentbytte', tekst: 'Snakk med valgfri dialekt til neste luke er spilt.' },
  { tittel: 'Fryseleken', tekst: 'Noen skrur på musikk og stopper den når de vil. Første som rører seg, er ute.', sekunder: 40 },
  { tittel: 'Vaskeseddel', tekst: 'List opp fire ting du gjorde i går, som om du sto i et politiavhør.', sekunder: 20 },
  { tittel: 'Navneleken', tekst: 'Si navnet på alle i rommet, og et dyr de ligner på. Vær snill.', sekunder: 30 },
  { tittel: 'Refrenget', tekst: 'Syng et refreng der alle ordene er byttet ut med «skinke».', sekunder: 20 },
  { tittel: 'Vannpause', tekst: 'Alle henter et glass vann. Sistemann tilbake får ingen bonus.' },
  { tittel: 'Sjangerskifte', tekst: 'Syng «Bæ, bæ, lille lam» som rockeballade.', sekunder: 25 },
  { tittel: 'Bildet', tekst: 'Ta et gruppebilde der alle ser ut som et band som nettopp er oppløst.', sekunder: 30 },
  { tittel: 'Komplimentkanonen', tekst: 'Gi tre komplimenter til tre ulike folk på femten sekunder.', sekunder: 15 },
]
