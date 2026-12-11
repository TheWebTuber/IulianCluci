# Iulian Cluci — portfolio

Open `index.html` om het concept te bekijken. De site is statisch en gebruikt geen externe fonts of scripts. Nederlands is de standaard. Open `?lang=en` voor de Engelse versie.

De rollen, opleidingen en projecten in `profile.js` zijn voorbeeldinhoud voor het gesprek met Iulian. Vervang ze in beide talen door de gegevens die Iulian bevestigt. Laat lege rubrieken als `[]` staan. Het menu toont alleen rubrieken met inhoud. Vervang bij publicatie ook het conceptlabel en de omschrijving in `index.html` en `site.js`. Haal daarna de `noindex`-tag weg als de site in zoekresultaten mag verschijnen.

De e-mailknop opent de ingestelde mailapp. Vervang in `index.html` het adres in `href="mailto:iulian@example.com"` door het bevestigde adres. Het voorbeeldadres kan geen mail ontvangen. Zodra het adres is gewijzigd, verdwijnt de aanduiding voor het voorbeeldadres automatisch.

## Drie foto's toevoegen

1. Plaats de foto's in `assets/images/`. Gebruik bijvoorbeeld `portret.jpg`, `foto-2.jpg` en `foto-3.jpg`. WebP en PNG werken ook.
2. Schrijf in `profile.js` bij elk fotoslot de echte bestandsnaam achter `file:`. Vul bij de twee galerijfoto’s een korte Nederlandse en Engelse alt-tekst in als ze betekenisvolle informatie tonen.
3. Het eerste slot is het portret. De andere twee verschijnen in de galerij. Controleer de uitsnede op mobiel. Lege slots en foto’s die niet laden, worden verborgen. Het portretvak toont zonder foto het IC-monogram.

Voor GitHub Pages kan `index.html` in de hoofdmap van de publicatiebranch staan, samen met de CSS, scripts en map `assets/`.
