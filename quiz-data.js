// Legg inn bilde, godkjente svar, hint, forklaring og lenke for hver luke.
const QUIZ_CONFIG = {
  maxAttempts: 5,
  days: Array.from({ length: 24 }, (_, index) => ({
    day: index + 1,
    image: "",
    answers: [],
    hint: "",
    explanation: "",
    link: ""
  }))
};

QUIZ_CONFIG.days[0] = {
  day: 1,
  image: "./bilder/pilfink.jpg",
  answers: ['pilfink','pilfinken'],
  hint: "Ikke ukjent idrettstjerne figureres....",
  explanation: "Finn Kristian Jagge rir på en pil - Pilfink",
  link: "https://lille.snl.no/pilfink"
};

QUIZ_CONFIG.days[1] = {
  day: 2,
  image: "./bilder/vipe.jpg",
  answers: ['vipe'],
  hint: "Vi skal til fugleverden i dag",
  explanation: "En E i VIP lounge - vipe",
  link: "https://lille.snl.no/vipe"
};

QUIZ_CONFIG.days[2] = {
  day: 3,
  image: "./bilder/bengalbieter.jpg",
  answers: ['bengalbieter'],
  hint: "Strekker rettskrivingen litt og høyere vanskelighetsgrad - ikke påtruffet i noreg - kan være lurt å google litt i https://nortaxa.artsdatabanken.no/",
  explanation: "Bengal-tiger som biter vilt rundt seg - bengalbieter",
  link: "https://snl.no/bengalbieter"
};

QUIZ_CONFIG.days[3] = {
  day: 4,
  image: "./bilder/stangselleri.jpg",
  answers: ['stangselleri'],
  hint: "Grønnsak som ofte brukes i salater og supper. Kanskje er du på sporet men ikke spesifikk nok..",
  explanation: "Stang-seller-i - stangselleri",
  link: "https://www.bama.no/ravarer/gronnsaker/stangselleri"
};

QUIZ_CONFIG.days[4] = {
  day: 5,
  image: "./bilder/bloddraapesvermer.jpg",
  answers: ['bloddråpesvermer','bloddråpesvermere'],
  hint: "Insekt som øfte flyr høyt til fjells",
  explanation: "Bloddråpe-svermer/sverming - bloddraapesvermer",
  link: "https://artsdatabanken.no/arter/takson/28828/beskrivelse"
};

QUIZ_CONFIG.days[5] = {
  day: 6,
  image: "./bilder/vortebiter.jpg",
  answers: ['vortebiter'],
  hint: "Nei denne er for lett",
  explanation: "Vorte-biter - vortebiter",
  link: "https://artsdatabanken.no/arter/takson/71824/beskrivelse"
};

QUIZ_CONFIG.days[6] = {
  day: 7,
  image: "./bilder/grizzlybjorn.jpg",
  answers: ['grizzlybjørn'],
  hint: "En velldig stemt S-lyd i navnet - til gris å være",
  explanation: "Gris-ly-bjørn - grizzlybjørn",
  link: "https://snl.no/grizzlybj%C3%B8rn"
};

QUIZ_CONFIG.days[7] = {
  day: 8,
  image: "./bilder/flekkmarihand.jpg",
  answers: ['flekkmarihånd'],
  hint: "Ikke ukjent skuespiller det her.... minner om google muligheter her https://nortaxa.artsdatabanken.no/",
  explanation: "Flekk-mari-hånd - flekkmarihånd",
  link: "https://artsdatabanken.no/arter/takson/132188/beskrivelse"
};

QUIZ_CONFIG.days[8] = {
  day: 9,
  image: "./bilder/nattergal.jpg",
  answers: ['nattergal'],
  hint: "Nei - for lett",
  explanation: "Natte-r-gal - nattergal",
  link: "https://snl.no/nattergal"
};

QUIZ_CONFIG.days[9] = {
  day: 10,
  image: "./bilder/rodrev.jpg",
  answers: ['rødrev'],
  hint: "Også for lett - spør heller en venn.",
  explanation: "Rød-rev - rødrev",
  link: "https://artsdatabanken.no/arter/takson/31176/beskrivelse"
};

QUIZ_CONFIG.days[10] = {
  day: 11,
  image: "./bilder/havert.jpg",
  answers: ['havert'],
  hint: "Marint dyr",
  explanation: "Hav-ert - havert",
  link: "https://snl.no/havert"
};

QUIZ_CONFIG.days[11] = {
  day: 12,
  image: "./bilder/notteskrike.jpg",
  answers: ['nøtteskrike'],
  hint: "Fugleriket",
  explanation: "Nøtte-skrike - nøtteskrike",
  link: "https://snl.no/nøtteskrike"
};

QUIZ_CONFIG.days[12] = {
  day: 13,
  image: "./bilder/kulefisk.jpg",
  answers: ['kulefisk','kulefisker'],
  hint: "Eksotisk fisk",
  explanation: "Kule-fisk - kulefisk, kulefisker",
  link: "https://snl.no/kulefisker"
};

QUIZ_CONFIG.days[13] = {
  day: 14,
  image: "./bilder/elg.jpg",
  answers: ['elg'],
  hint: "Dyreriket",
  explanation: "El-g - elg",
  link: "https://snl.no/elg"
};

QUIZ_CONFIG.days[14] = {
  day: 15,
  image: "./bilder/fiskemake.jpg",
  answers: ['fiskemåke'],
  hint: "Fugleriket",
  explanation: "Fiske-måke - fiskemåke",
  link: "https://snl.no/fiskemåke"
};

QUIZ_CONFIG.days[15] = {
  day: 16,
  image: "./bilder/tarnseiler.jpg",
  answers: ['tårnseiler'],
  hint: "Atter en føggel",
  explanation: "Tårn-seiler - tårnseiler",
  link: "https://snl.no/tårnseiler"
};

QUIZ_CONFIG.days[16] = {
  day: 17,
  image: "./bilder/snabeluer.jpg",
  answers: ['snabeluer'],
  hint: "Fisk",
  explanation: "Snabel-uer - snabeluer",
  link: "https://snl.no/snabeluer"
};

QUIZ_CONFIG.days[17] = {
  day: 18,
  image: "./bilder/brushane.jpg",
  answers: ['brushane'],
  hint: "Fugleriket",
  explanation: "Brus-hane - brushane",
  link: "https://snl.no/brushane"
};

QUIZ_CONFIG.days[18] = {
  day: 19,
  image: "./bilder/gullbasse.jpg",
  answers: ['gullbasse'],
  hint: "Insektriket",
  explanation: "Gull-basse - gullbasse",
  link: "https://snl.no/gullbasse"
};

QUIZ_CONFIG.days[19] = {
  day: 20,
  image: "./bilder/tranebaer.jpg",
  answers: ['tranebær'],
  hint: "Planteverden",
  explanation: "Trane-bær - tranebær",
  link: "https://snl.no/tranebær"
};