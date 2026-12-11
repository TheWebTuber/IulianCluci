"use strict";

const PROFILE = {
  nl: {
    role: "Voorbeeldprofiel · Softwareontwikkeling",
    intro: "Ik vind het leuk om een lastig probleem terug te brengen tot een kleine, bruikbare oplossing. Ik bouw die stap voor stap en test of ze werkt in de praktijk.",
    experience: [
      { title: "Meewerken aan een webapp", meta: "Voorbeeldrol · Ontwikkeling", text: "Een formulier bouwen, feedback uit een codereview verwerken en foutmeldingen testen met ongeldige invoer." },
      { title: "Gebruikers helpen met technische vragen", meta: "Voorbeeldrol · IT-ondersteuning", text: "Een probleem reproduceren, de oorzaak uitzoeken en kort opschrijven hoe een collega het kan oplossen." },
    ],
    education: [
      { title: "Een opleiding richting ICT", meta: "Voorbeeld · Instelling en periode in te vullen", text: "Hier kan Iulian een programmeeropdracht beschrijven en vertellen wat hij daarvan heeft geleerd." },
    ],
    projects: [
      { title: "Een dashboard voor lopende taken", meta: "Voorbeeldproject · Webapp", text: "Een dashboard ontwerpen dat taken groepeert op status. Met filters kun je snel zien wat aandacht nodig heeft, ook op mobiel.", tags: ["HTML", "CSS", "JavaScript"] },
      { title: "CSV-bestanden automatisch controleren", meta: "Voorbeeldproject · Automatisering", text: "Een script schrijven dat ontbrekende velden en dubbele regels opspoort en in een kort rapport laat zien waar de invoer moet worden gecorrigeerd.", tags: ["Python", "CSV", "CLI"] },
    ],
  },
  en: {
    role: "Sample profile · Software development",
    intro: "I enjoy breaking a tricky problem down into a small, useful solution. I build it step by step and test whether it works in practice.",
    experience: [
      { title: "Contributing to a web app", meta: "Sample role · Development", text: "Building a form, acting on code review feedback and testing error messages with invalid input." },
      { title: "Helping users with technical questions", meta: "Sample role · IT support", text: "Reproducing a problem, tracing its cause and writing down the steps a colleague can use to fix it." },
    ],
    education: [
      { title: "An ICT programme", meta: "Example · Institution and dates to be added", text: "Iulian can use this space to describe a programming assignment and explain what he learned from it." },
    ],
    projects: [
      { title: "A dashboard for work in progress", meta: "Sample project · Web app", text: "Designing a dashboard that groups tasks by status. Filters make it easy to see what needs attention, including on mobile.", tags: ["HTML", "CSS", "JavaScript"] },
      { title: "Checking CSV files automatically", meta: "Sample project · Automation", text: "Writing a script that finds missing fields and duplicate rows, then produces a short report showing where the input needs correcting.", tags: ["Python", "CSV", "CLI"] },
    ],
  },
  photos: [
    { slot: "portrait", file: "", alt: { nl: "Portret van Iulian Cluci", en: "Portrait of Iulian Cluci" } },
    { slot: "second", file: "", alt: { nl: "", en: "" } },
    { slot: "third", file: "", alt: { nl: "", en: "" } },
  ],
};
