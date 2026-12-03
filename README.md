# Julequiz 2026

En julekalender med bildegåter laget med HTML, CSS og JavaScript. Åpne `index.html` i en nettleser, eller publiser hele mappen som et statisk nettsted. Ingen installasjon eller innlogging er nødvendig.

## Legg til oppgaver

Legg bildefilene i en mappe kalt `bilder` i denne mappen. Åpne `quiz-data.js` og legg inn bilde, minst ett godkjent svar og eventuelt et hint, en forklaring og en lenke for hver luke. Erstatt den automatiske `days`-listen med en liste som inneholder alle 24 lukene i rekkefølge. Eksempel:

```js
const QUIZ_CONFIG = {
  maxAttempts: 5,
  days: [
    { day: 1, image: "bilder/luke01.jpg", answers: ["pilfink", "pilfinken"], hint: "En liten fugl.", explanation: "Her kan du skrive en forklaring." },
    { day: 2, image: "", answers: [], explanation: "" },
    // Fortsett med luke 3 til og med 23.
    { day: 24, image: "", answers: [], explanation: "" }
  ]
};
```

En enklere måte er å beholde den automatiske listen og legge inn oppgavene etterpå, rett under `QUIZ_CONFIG`:

```js
QUIZ_CONFIG.days[0] = {
  day: 1,
  image: "bilder/luke01.jpg",
  answers: ["pilfink", "pilfinken"],
  hint: "En liten fugl.",
  explanation: "Her kan du skrive en forklaring.",
  link: "https://example.org/arter/pilfink"
};
```

Bruk indeks `1` for luke 2 og så videre. Endringer inne i `Array.from` brukes på alle lukene; legg derfor hver oppgave inn separat slik som i eksempelet. Bildestien må stemme nøyaktig med filnavnet, inkludert filtypen (for eksempel `.png` eller `.jpg`). Hint og lenke er valgfrie: utelat feltet eller la teksten være tom hvis det ikke skal brukes. Erstatt eksempeladressen med en fullstendig `https://`- eller `http://`-adresse til informasjon om arten. Lenken vises bare etter riktig svar og åpnes i en ny fane. Når både svar og et bilde som kan lastes er på plass, er luken klar. Mangler ett av dem, vises «Quiz ikke klar» først når datoen er nådd. Endre `maxAttempts` for å velge en annen forsøksgrense; den må være et positivt heltall.

## Slik fungerer kalenderen

Lukene åpnes ved midnatt på datoen i `Europe/Oslo` og er tilgjengelige også etter jul. Dersom det finnes et hint, kan brukeren velge «Vis hint». Svar ignorerer store og små bokstaver og innledende og avsluttende mellomrom. Alle gjett vises. Riktig svar avslutter oppgaven med en grønn hake og viser fasit og forklaring. Etter siste feilaktige forsøk markeres luken med et rødt kryss, uten at fasit eller forklaring vises. Da kan brukeren velge «Prøv på nytt» for å nullstille denne luken og slette dens tidligere gjett. Andre luker påvirkes ikke.

Gjett og status lagres i nettleserens `localStorage` på den enkelte enheten. De deles ikke mellom nettlesere eller enheter og kan forsvinne når nettleserdata slettes. Dersom lagring feiler, vises en advarsel. Lagring for lokalt åpnede filer (`file://`) kan variere mellom nettlesere; bruk gjerne en lokal webserver dersom nettleseren ikke tillater dette.

Datolåsen bruker enhetens klokke, som kan endres. Svarene ligger i en offentlig JavaScript-fil og kan leses av besøkende. Kalenderen er derfor ikke en sikker tilgangssperre.

## Lisens

Kildekoden er tilgjengelig under [MIT-lisensen](LICENSE). Opphavsretts- og lisensteksten må følge med ved kopiering eller viderebruk. Bilder som legges til, er ikke automatisk omfattet av lisensen.
