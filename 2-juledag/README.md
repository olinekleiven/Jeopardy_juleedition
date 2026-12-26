# 🪩 2. juledag-Jeopardy – festutgaven

**Ikke åpne `src/data/sporsmal.ts` hvis du skal spille selv.** Der ligger alle spørsmål og fasiter.

## Start spillet (enklest)

1. Dobbeltklikk på `2-juledag-Jeopardy.html`. Bruk Google Chrome.
2. Trykk **Fullskjerm** på startsiden, eller tasten **F**. **Esc** går ut igjen.
3. Trykk **Start spillet**, skriv inn navnene på spillerne (2–8, eller opptil 15 i lag) og trykk **Til brettet**.

Introlåten starter ved første klikk (nettleseren tillater ikke lyd før det). Den tones ut når brettet åpnes, og kan skrus av øverst til høyre.

Du trenger verken nett eller installasjon. Bilder, lyd og skrifter ligger inne i filen.

## Turrekkefølge

Spillerne velger luke på omgang, i rekkefølgen de ble lagt inn. Den som valgte, svarer først. Trykk **Kan ikke. Neste: …** når noen passer eller svarer feil.

## På TV

1. Koble Mac-en til TV-en med HDMI (eller AirPlay) og velg skjermduplisering.
2. Velg TV-en som lydutgang på Mac-en, så lydklippene kommer der.
3. Åpne spillet i Chrome og trykk **F**.

## Slik styrer du en luke

1. Klikk på en luke. Spørsmålet vises, fasiten er skjult.
2. **Vis hint** ved behov. Avtal gjerne på forhånd om hint skal koste noe.
3. **Vis fasit**, og deretter **Del ut poeng**.
4. Trykk ✓ for riktig og ✕ for feil. Flere kan få poeng. Trykk på nytt for å fjerne.
5. **Tilbake til brettet**. Luken er nå brukt.

Feil i poengene? **Angre poeng** tar bort siste registrering. **Rett forrige** åpner poengene på forrige luke igjen.

Menyen øverst til høyre har regler, «Hopp til finalen» (hvis kvelden blir sein) og «Start på nytt».

Spillet lagres hele tiden i nettleseren. Lukker du vinduet, åpner du samme fil i samme nettleser og trykker **Fortsett spillet**.

## For utviklere

Krever Node.js 20.19 eller nyere.

```bash
npm install
npm start        # utviklingsversjon i nettleseren
npm run build    # lager ny spillfil: dist/index.html
```

| Fil | Innhold |
| --- | --- |
| `src/data/sporsmal.ts` | Alle spørsmål, fasiter, hint og finalen. **SPOILER** |
| `src/data/julekaos.ts` | Festkaos-utfordringene |
| `src/spill/tilstand.ts` | Spillregler, poeng, angre og lagring |
| `src/spill/lyd.ts` | Lydeffekter |
| `src/komponenter/` | Én fil per skjermbilde |
| `src/assets/` | Bilder og lydklipp. **SPOILER** |

## Vercel

Importer repoet og sett **Root Directory** til `2-juledag`. Resten (Vite, `npm run build`, `dist`) finner Vercel selv.

## Rettigheter

Introlåten er en egen housevariant av «Jingle Bells» (1857). Lydklippene er egne innspillinger av melodier som er falt i det fri, laget med FluidR3-lydbiblioteket.
Skriftene er Limelight, Antonio og Figtree (SIL Open Font License).

## Gruppechallenge

Etter hver femte luke. Rediger i `src/data/gruppechallenge.ts` (ingen fasiter). «Se scenen» og «Spill soundtracket» åpner YouTube og krever nett.
