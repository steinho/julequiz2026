"use strict";

const STORAGE_KEY = "julequiz2026-v1";
const calendar = document.getElementById("calendar");
const dialog = document.getElementById("quiz-dialog");
const content = document.getElementById("quiz-content");
const storageWarning = document.getElementById("storage-warning");
const configError = document.getElementById("config-error");
let progress = {};
let activeDay = null;
let requestId = 0;

function showStorageWarning() {
  storageWarning.textContent = "Svarene kunne ikke lagres eller leses fra nettleseren. Du kan spille videre, men fremgangen kan gå tapt når siden lukkes.";
  storageWarning.hidden = false;
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Ugyldige lagrede data");
    for (const [day, state] of Object.entries(parsed)) {
      if (!/^(?:[1-9]|1\d|2[0-4])$/.test(day) || !state || !Array.isArray(state.guesses) ||
          !state.guesses.every(guess => typeof guess === "string") ||
          !["playing", "correct", "exhausted"].includes(state.status)) {
        throw new Error("Ugyldige lagrede data");
      }
    }
    return parsed;
  } catch (error) {
    console.error("Kunne ikke lese lagret fremgang:", error);
    showStorageWarning();
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Kunne ikke lagre fremgang:", error);
    showStorageWarning();
  }
}

function norwegianDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Oslo", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const get = type => Number(parts.find(part => part.type === type).value);
  return get("year") * 10000 + get("month") * 100 + get("day");
}

function isUnlocked(day) {
  return norwegianDate() >= 20261200 + day;
}

function isConfigured(quiz) {
  return quiz && typeof quiz.image === "string" && quiz.image.trim() &&
    Array.isArray(quiz.answers) && quiz.answers.length > 0 &&
    quiz.answers.every(answer => typeof answer === "string" && answer.trim()) &&
    typeof quiz.explanation === "string";
}

function validateConfig() {
  if (!Number.isInteger(QUIZ_CONFIG.maxAttempts) || QUIZ_CONFIG.maxAttempts < 1 ||
      !Array.isArray(QUIZ_CONFIG.days) || QUIZ_CONFIG.days.length !== 24 ||
      QUIZ_CONFIG.days.some((quiz, index) => !quiz || quiz.day !== index + 1)) {
    throw new Error("Kontroller at maks antall forsøk er et positivt heltall, og at kalenderen inneholder lukene 1–24 i riktig rekkefølge.");
  }
  if (QUIZ_CONFIG.days.some(quiz => quiz.hint !== undefined && typeof quiz.hint !== "string")) {
    throw new Error("Hint må være tekst.");
  }
  for (const quiz of QUIZ_CONFIG.days) {
    if (quiz.link === undefined || quiz.link === "") continue;
    if (typeof quiz.link !== "string") {
      throw new Error(`Lenken for luke ${quiz.day} må være en nettadresse.`);
    }
    let url;
    try {
      url = new URL(quiz.link);
    } catch (error) {
      throw new Error(`Lenken for luke ${quiz.day} er ikke en gyldig nettadresse.`, { cause: error });
    }
    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error(`Lenken for luke ${quiz.day} må begynne med http:// eller https://.`);
    }
  }
}

function normalize(value) {
  return value.trim().normalize("NFC").toLocaleLowerCase("nb-NO");
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderCalendar() {
  calendar.replaceChildren();
  for (const quiz of QUIZ_CONFIG.days) {
    const unlocked = isUnlocked(quiz.day);
    const state = progress[quiz.day];
    const finished = state && (state.status !== "playing" || state.guesses.length >= QUIZ_CONFIG.maxAttempts);
    const correct = finished && state.status === "correct";
    const status = !unlocked ? "Åpner " + quiz.day + ". desember" :
      finished ? (correct ? "Riktig svar" : "Forsøk brukt opp") :
        isConfigured(quiz) ? "Åpne luke" : "Quiz ikke klar";
    const button = makeElement("button", "door");
    button.type = "button";
    button.disabled = !unlocked;
    button.setAttribute("aria-label", `Luke ${quiz.day}: ${status}`);
    const mark = makeElement("span", finished ? `door-mark door-mark-${correct ? "correct" : "exhausted"}` : "door-mark",
      finished ? (correct ? "✓" : "✕") : "✳");
    mark.setAttribute("aria-hidden", "true");
    button.append(mark, makeElement("span", "door-number", String(quiz.day)),
      makeElement("span", "door-status", status));
    button.addEventListener("click", () => openQuiz(quiz.day));
    calendar.append(button);
  }
}

function openQuiz(day) {
  if (!isUnlocked(day)) {
    renderCalendar();
    return;
  }
  activeDay = day;
  const currentRequest = ++requestId;
  const quiz = QUIZ_CONFIG.days[day - 1];
  document.getElementById("dialog-date").textContent = `${day}. desember 2026`;
  document.getElementById("dialog-title").textContent = `Luke ${day}`;
  content.replaceChildren();
  if (!dialog.open) dialog.showModal();
  if (!isConfigured(quiz)) {
    content.append(makeElement("p", "loading", "Quiz ikke klar ennå. Kom tilbake senere!"));
    return;
  }

  content.append(makeElement("p", "loading", "Laster bildet …"));
  const image = new Image();
  image.className = "quiz-image";
  image.alt = `Bildegåte for luke ${day}`;
  image.onload = () => {
    if (activeDay === day && currentRequest === requestId && dialog.open) renderQuiz(quiz, image);
  };
  image.onerror = () => {
    if (activeDay === day && currentRequest === requestId && dialog.open) {
      content.replaceChildren(makeElement("p", "loading", "Quiz ikke klar ennå. Bildet mangler eller kunne ikke lastes."));
    }
  };
  image.src = quiz.image;
}

function renderQuiz(quiz, image) {
  const state = progress[quiz.day] || { guesses: [], status: "playing" };
  const hintWasOpen = content.querySelector(".quiz-hint")?.open || false;
  content.replaceChildren(image);
  if (quiz.hint && quiz.hint.trim()) {
    const hint = makeElement("details", "quiz-hint");
    hint.open = hintWasOpen;
    hint.append(makeElement("summary", "", "Vis hint"), makeElement("p", "", quiz.hint));
    content.append(hint);
  }
  const finished = state.status !== "playing" || state.guesses.length >= QUIZ_CONFIG.maxAttempts;
  if (finished) {
    const result = makeElement("div", "result");
    result.append(makeElement("strong", "", state.status === "correct" ? "Riktig svar! ✨" : "Ingen forsøk igjen."));
    if (state.status === "correct") {
      result.append(makeElement("p", "", `Fasit: ${quiz.answers.join(", ")}`));
      if (quiz.explanation.trim()) result.append(makeElement("p", "", quiz.explanation));
      if (quiz.link) {
        const link = makeElement("a", "species-link", "Les mer om arten (åpnes i ny fane)");
        link.href = quiz.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        result.append(link);
      }
    }
    content.append(result);
    if (state.status !== "correct") {
      const reset = makeElement("button", "reset-quiz", "Prøv på nytt");
      reset.type = "button";
      reset.addEventListener("click", () => {
        if (!isUnlocked(quiz.day)) {
          dialog.close();
          renderCalendar();
          return;
        }
        delete progress[quiz.day];
        saveProgress();
        renderCalendar();
        renderQuiz(quiz, image);
      });
      content.append(makeElement("p", "reset-note", "Når du prøver på nytt, slettes gjett for denne luken."), reset);
    }
  } else {
    content.append(makeElement("p", "quiz-prompt", "Hvilken art er dette?"));
    const form = makeElement("form", "answer-form");
    const input = makeElement("input");
    input.type = "text";
    input.required = true;
    input.autocomplete = "off";
    input.maxLength = 200;
    input.setAttribute("aria-label", "Ditt svar");
    input.placeholder = "Skriv svaret ditt";
    const submit = makeElement("button", "", "Gjett");
    submit.type = "submit";
    form.append(input, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const guess = input.value.trim();
      if (!guess) {
        input.setCustomValidity("Skriv inn et svar.");
        input.reportValidity();
        return;
      }
      if (!isUnlocked(quiz.day)) {
        dialog.close();
        renderCalendar();
        return;
      }
      state.guesses.push(guess);
      if (quiz.answers.some(answer => normalize(answer) === normalize(guess))) state.status = "correct";
      else if (state.guesses.length >= QUIZ_CONFIG.maxAttempts) state.status = "exhausted";
      progress[quiz.day] = state;
      saveProgress();
      renderCalendar();
      renderQuiz(quiz, image);
    });
    input.addEventListener("input", () => input.setCustomValidity(""));
    content.append(form, makeElement("p", "attempts", `${QUIZ_CONFIG.maxAttempts - state.guesses.length} forsøk igjen`));
    input.focus();
  }
  if (state.guesses.length) {
    content.append(makeElement("h3", "", "Dine gjett"));
    const guesses = makeElement("ol", "guesses");
    for (const guess of state.guesses) guesses.append(makeElement("li", "", guess));
    content.append(guesses);
  }
}

document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => { activeDay = null; requestId++; });
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !configError.hidden) return;
  if (!document.hidden) {
    renderCalendar();
    if (activeDay !== null && !isUnlocked(activeDay)) dialog.close();
  }
});

try {
  validateConfig();
  progress = loadProgress();
  renderCalendar();
  let lastDate = norwegianDate();
  setInterval(() => {
    const currentDate = norwegianDate();
    if (currentDate !== lastDate) {
      lastDate = currentDate;
      renderCalendar();
      if (activeDay !== null && !isUnlocked(activeDay)) dialog.close();
    }
  }, 60000);
} catch (error) {
  console.error("Kunne ikke starte julequizen:", error);
  configError.textContent = `Kalenderen kunne ikke startes. ${error.message}`;
  configError.hidden = false;
}
