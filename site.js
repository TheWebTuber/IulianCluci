"use strict";

const labels = {
  nl: {
    skip: "Naar de inhoud", eyebrow: "Concept · Voorbeeldinhoud",
    experience: "Ervaring", education: "Opleiding", projects: "Projecten",
    gallery: "In beeld", top: "Naar boven", viewProjects: "Bekijk projecten", language: "Taal",
    email: "Stuur een e-mail", sampleEmail: "Voorbeeldadres", emailSubject: "Kennismaken met Iulian Cluci",
    description: "Concept voor het professionele portfolio van Iulian Cluci, met voorbeeldinhoud.",
  },
  en: {
    skip: "Skip to content", eyebrow: "Draft · Sample content",
    experience: "Experience", education: "Education", projects: "Projects",
    gallery: "In pictures", top: "Back to top", viewProjects: "View projects", language: "Language",
    email: "Send an email", sampleEmail: "Example address", emailSubject: "Getting in touch with Iulian Cluci",
    description: "Draft professional portfolio for Iulian Cluci, with sample content.",
  },
};

const categories = ["experience", "education", "projects"];
const emailLink = document.getElementById("email-link");
const emailAddress = new URL(emailLink.href).pathname;
const isSampleEmail = emailAddress.toLowerCase().endsWith("@example.com");
const languageControl = document.querySelector(".languages");
const buttons = [...languageControl.querySelectorAll("button[data-lang]")];
let currentLanguage;

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createEntry(entry) {
  const item = document.createElement("li");
  if (entry.meta) item.append(makeElement("p", entry.meta, "entry-meta"));
  item.append(makeElement("h3", entry.title));
  if (entry.text) item.append(makeElement("p", entry.text));
  if (entry.tags?.length) {
    const tags = document.createElement("ul");
    tags.className = "tags";
    tags.append(...entry.tags.map(tag => makeElement("li", tag)));
    item.append(tags);
  }
  return item;
}

function setLanguage(language) {
  currentLanguage = language;
  const dictionary = labels[language];
  const profile = PROFILE[language];
  document.documentElement.lang = language;
  languageControl.setAttribute("aria-label", dictionary.language);
  for (const element of document.querySelectorAll("[data-copy]")) {
    element.textContent = dictionary[element.dataset.copy];
  }
  for (const element of document.querySelectorAll('meta[name="description"], meta[property="og:description"]')) {
    element.content = dictionary.description;
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  emailLink.href = "mailto:" + emailAddress + "?subject=" + encodeURIComponent(dictionary.emailSubject);

  const role = document.getElementById("profile-role");
  role.textContent = profile.role;
  role.hidden = !profile.role;
  const intro = document.getElementById("profile-intro");
  intro.textContent = profile.intro;
  intro.hidden = !profile.intro;

  let hasSections = false;
  for (const category of categories) {
    const section = document.querySelector('section[data-section="' + category + '"]');
    const link = document.querySelector('a[data-section="' + category + '"]');
    const entries = profile[category];
    section.querySelector(".entries").replaceChildren(...entries.map(createEntry));
    section.hidden = link.hidden = entries.length === 0;
    hasSections ||= entries.length > 0;
  }
  document.querySelector(".navigation").hidden = !hasSections;
  document.getElementById("profile-sections").hidden = !hasSections;
  document.getElementById("profile-action").hidden = profile.projects.length === 0;

  for (const photo of PROFILE.photos) {
    const img = document.querySelector('[data-photo-slot="' + photo.slot + '"] img');
    if (img) img.alt = photo.alt[language] || "";
  }
}

function languageFromUrl() {
  return new URLSearchParams(location.search).get("lang") === "en" ? "en" : "nl";
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try { history.replaceState(null, "", url); }
    catch (error) { if (error.name !== "SecurityError") throw error; }
    setLanguage(language);
  });
}
setLanguage(languageFromUrl());
languageControl.hidden = false;
document.getElementById("email-address").textContent = " · " + emailAddress;
document.getElementById("email-note").hidden = !isSampleEmail;
if (!isSampleEmail) emailLink.removeAttribute("aria-describedby");

for (const photo of PROFILE.photos) {
  if (!photo.file) continue;
  const frame = document.querySelector('[data-photo-slot="' + photo.slot + '"]');
  const img = new Image();
  img.decoding = "async";
  img.addEventListener("load", () => {
    img.alt = photo.alt[currentLanguage] || "";
    frame.append(img);
    frame.hidden = false;
    if (photo.slot !== "portrait") document.getElementById("fotos").hidden = false;
  }, { once: true });
  img.src = "assets/images/" + encodeURIComponent(photo.file);
}
