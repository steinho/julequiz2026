// Legg inn bilde, godkjente svar, hint og forklaring for hver luke.
const QUIZ_CONFIG = {
  maxAttempts: 5,
  days: Array.from({ length: 24 }, (_, index) => ({
    day: index + 1,
    image: "",
    answers: [],
    hint: "",
    explanation: ""
  }))
};

QUIZ_CONFIG.days[0] = {
  day: 1,
  image: "./bilder/pilfink.jpg",
  answers: ['pilfink','pilfinken'],
  hint: "Ikke ukjent idrettstjerne figureres....",
  explanation: "Finn Kristian Jagge rir på en pil - Pilfink"
};

QUIZ_CONFIG.days[1] = {
  day: 2,
  image: "./bilder/vipe.jpg",
  answers: ['vipe'],
  hint: "Vi skal til fugleverden i dag",
  explanation: "En E i VIP lounge - vipe"
};

QUIZ_CONFIG.days[2] = {
  day: 3,
  image: "./bilder/bengalbieter.jpg",
  answers: ['bengalbieter'],
  hint: "Strekker rettskrivingen litt og høyere vanskelighetsgrad - ikke påtruffet i noreg - kan være lurt å google litt i https://nortaxa.artsdatabanken.no/",
  explanation: "Bengal-tiger som biter vilt rundt seg - bengalbieter"
};

QUIZ_CONFIG.days[3] = {
  day: 4,
  image: "./bilder/stangselleri.jpg",
  answers: ['stangselleri'],
  hint: "Grønnsak som ofte brukes i salater og supper. Kanskje er du på sporet men ikke spesifikk nok..",
  explanation: "Stang-seller-i - stangselleri"
};

QUIZ_CONFIG.days[4] = {
  day: 5,
  image: "./bilder/bloddraapesvermer.jpg",
  answers: ['bloddråpesvermer','bloddråpesvermere'],
  hint: "Insekt som øfte flyr høyt til fjells",
  explanation: "Bloddråpe-svermer/sverming - bloddraapesvermer"
};