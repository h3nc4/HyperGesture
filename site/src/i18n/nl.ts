// Copyright (C) 2026  Henrique Almeida <me@h3nc4.com>
//
// This file is part of HyperGesture.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { facts, formatSize, links } from "../facts";
import type { Strings } from "./en";

// Strings holding markup are rendered with set:html, so they are written here and never taken from input.
const path = (text: string) => `<span class="path">${text}</span>`;

export const nl: Strings = {
  lang: "nl",
  dir: "ltr",
  locale: "nl-NL",
  home: "/nl/",
  title: "HyperGesture: gebarennavigatie voor HyperOS, met elke launcher",
  description:
    "Gratis, open-source app die de gebaren ‘Terug’, ‘Home’ en ‘Recente apps’ weer beschikbaar maakt in HyperOS als je Nova, Niagara, Lawnchair of een andere launcher gebruikt. Het werkt zonder root, ADB of een computer.",
  skip: "Ga naar de inhoud",
  brandLabel: "HyperGesture-startpagina",
  nav: { label: "Rubrieken", install: "Installeren", privacy: "Privacy", github: "GitHub" },
  language: { label: "Taal", current: "Nederlands" },

  hero: {
    title: "Jouw launcher, jouw gebaren",
    lede: "HyperOS schakelt gebaren uit als je van launcher wisselt. HyperGesture brengt ze weer terug zonder root, ADB of een computer.",
    download: "APK downloaden",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "nl-NL")}, Android ${facts.minAndroid}+`,
    howTo: "Hoe installeer je de app?",
    qrLabel: "QR-code waarmee je de APK-download opent",
    qrText: "Zit je achter je computer? Scan dan met je telefooncamera om de download daar te openen.",
    caption: "Als je naar de zijkant veegt, zie je dezelfde donkere bult en pijl als bij de eigen ‘Terug’-knop van HyperOS.",
  },

  gestures: [
    { name: "Terug", how: "Veeg vanaf de linker- of rechterrand naar binnen" },
    { name: "Home", how: "Veeg omhoog vanaf de onderrand" },
    { name: "Recente apps", how: "Veeg vanaf de onderkant omhoog en houd vast" },
    { name: "Vorige app", how: "Veeg naar rechts langs de onderrand" },
    { name: "Volgende app", how: "Veeg naar links langs de onderrand" },
    { name: "Cirkel om te zoeken", how: "Houd het midden van de onderrand ingedrukt, met Google als standaardassistent" },
    { name: "Startpagina in liggende modus", how: "Bij de eerste veegbeweging omhoog verschijnt een pil, en als je binnen 2 seconden nog een keer veegt, ga je naar het startscherm" },
  ],

  facts: {
    version: "Versie",
    size: "Grootte",
    needs: "Vereisten",
    needsValue: `Android ${facts.minAndroid} of nieuwer`,
    license: "Licentie",
    licenseValue: "Gratis, GPL-3.0-or-later",
    cert: "SHA-256-certificaat",
    affiliation: "Aansluiting",
    affiliationValue: `Geen banden met Xiaomi. <a href="${links.repo}">Bron op GitHub</a>`,
  },

  why: {
    title: "HyperOS heeft je gebaren uitgeschakeld. Hiermee schakel je ze weer in.",
    big: "HyperOS koppelt gebaren op volledig scherm aan de standaard launcher. Schakel je over naar Nova, Niagara of Lawnchair, dan schakelt de telefoon terug naar drie knoppen.",
    body: `HyperGesture is een gratis, open-source-app die de gebaren weer terugbrengt. Hij werkt zonder root, ADB, Shizuku of een computer, en hij werkt ook op elke telefoon met Android ${facts.minAndroid} of nieuwer.`,
    limitsTitle: "Wat het niet kan",
    limits:
      "De app kan de eigen gebarennavigatie van HyperOS niet inschakelen; alleen het systeem mag dat doen. Je kunt er wel de navigatie-instellingen mee openen, zodat je de balk met drie knoppen kunt verbergen. Als HyperOS de navigatiemodus na een herstart terugzet, laat de app dat wel zien, maar kan hij het niet weer terugzetten.",
  },

  moves: {
    title: "Gebaren voor ‘Terug’, ‘Home’ en ‘Recente apps’ voor HyperOS",
    optional: "Schakel het wisselen tussen apps in",
    circle: "Schakel ‘Circle to Search’ in",
    note: "Trek je vinger terug voordat je hem optilt, dan gebeurt er niets. Alle afstanden en vertragingen kun je aanpassen in de gebareninstellingen.",
  },

  install: {
    title: "Installeren",
    intro: "HyperGesture staat niet in de Play Store, dus Android stelt de eerste keer een paar extra vragen. Het duurt ongeveer vijf minuten.",
    more: `Liever automatische updates? <a href="${links.obtainium}">Voeg de app toe aan Obtainium</a>, of bekijk alle builds op de <a href="${links.releases}">releasepagina</a>. Of schakel ‘Updates’ in binnen HyperGesture, dan controleert de app bij het openen of er een nieuwe release op GitHub staat, maximaal één keer per dag.`,
    optional: "(optioneel)",
    steps: [
      {
        title: "Download de APK",
        body: ["Tik op ‘Downloaden’ op je telefoon. Als je browser erom vraagt, geef dan toestemming om onbekende apps te installeren en open vervolgens <code>hypergesture.apk</code>."],
      },
      {
        title: "Om Play Protect te omzeilen",
        body: ["HyperGesture staat niet in de Play Store, dus Google heeft het nog niet gezien. Misschien zie je een van deze meldingen."],
        dialogs: [
          { name: "App-scan aanbevolen", action: "Tik op de Scan-app." },
          { name: "Stuur de app op voor een veiligheidscontrole", action: "Tik nu op ‘Verzenden’ of ‘Niet verzenden’." },
          {
            name: "App geblokkeerd om je toestel te beschermen",
            action:
              "Wordt weergegeven in Brazilië, India en enkele andere markten voor apps met een toegankelijkheidsdienst. Schakel Play Protect uit om de app te installeren. Open de Play Store, tik op je profielfoto, vervolgens op Play Protect, het tandwieltje voor instellingen, en schakel ‘Apps scannen met Play Protect’ uit. Installeer HyperGesture en schakel de scan daarna weer in.",
          },
        ],
      },
      {
        title: "Beperkte instellingen toestaan",
        body: [
          "Android blokkeert de toegang tot toegankelijkheidsfuncties voor apps die via een browser zijn geïnstalleerd, totdat je dit toestaat. Probeer eerst stap 4, zodat Android de optie laat zien.",
          `Dan ${path("Instellingen &gt; Apps &gt; HyperGesture &gt; menu &gt; Beperkte instellingen toestaan")}`,
        ],
      },
      {
        title: "Schakel het in",
        body: [path("Instellingen &gt; Toegankelijkheid &gt; HyperGesture &gt; aan"), "Open HyperGesture. Op de eerste kaart zou moeten staan: ‘Gebaren zijn ingeschakeld’. Probeer eens te vegen."],
      },
      {
        title: "Op HyperOS: laat het gewoon draaien",
        body: ["Tik in de lijst met instellingen op ‘Autostart’ en geef toestemming. Tik vervolgens op ‘App-info’, open ‘Energiebeheer’ en kies ‘Geen beperkingen’, zodat de app op de achtergrond kan draaien."],
      },
      {
        title: "Van app wisselen",
        optional: true,
        body: ["Schakel ‘zijwaarts vegen’ in, tik op ‘Toestaan’ en geef toestemming voor ‘Gebruik’."],
      },
    ],
  },

  privacy: {
    title: "Privacy",
    strips: "De app reageert alleen op smalle stroken langs de linker-, rechter- en onderrand.",
    claim: "De gebarendienst leest nooit je scherm of wat je typt, en er wordt niets vanaf je telefoon verzonden.",
    body: [
      "Gebaren hebben een toegankelijkheidsdienst nodig, en dat is best een ingrijpende bevoegdheid om toe te staan. Deze app let alleen op aanrakingen in smalle stroken langs de randen van het scherm en zet een veegbeweging om in ‘Terug’, ‘Home’, ‘Recente apps’ of een overstap naar een andere app.",
      "Als de app is ingeschakeld, registreert hij welke apps je de afgelopen zes uur hebt gebruikt, en die lijst blijft in het geheugen van je telefoon opgeslagen.",
      "De app maakt alleen verbinding met internet om te controleren of er updates zijn; deze functie staat uitgeschakeld totdat je hem inschakelt. Vervolgens vraagt de app via de Releases API van GitHub naar de nieuwste versie, maximaal één keer per dag wanneer je de app opent. De machtigingen INTERNET en REQUEST_INSTALL_PACKAGES zijn alleen nodig voor die controle en de update die de app je aanbiedt om te installeren.",
      "Net als de app werkt deze website zonder advertenties, trackers of een account.",
      `De code is openbaar onder de GPL-3.0 en elke release is daarop gebaseerd. <a href="${links.repo}">Bekijk de broncode</a>.`,
    ],
  },

  footer: {
    blurb: `Gratis en open source, gemaakt in samenwerking met <a href="${links.contributors}">de bijdragers</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Project",
    source: "Broncode",
    releases: "Releases",
    report: "Een probleem melden",
    license: "Licentie: GPL-3.0-or-later. Geen trackers op deze site.",
    trademarks:
      "Xiaomi, HyperOS en MIUI zijn handelsmerken van Xiaomi. HyperGesture is niet gelieerd aan Xiaomi. Android is een handelsmerk van Google LLC.",
    machine: `Vertaald met DeepL. Moedertaalsprekers zijn van harte welkom om de tekst te controleren en bij te dragen.`,
  },

  notFound: {
    title: "Pagina niet gevonden",
    body: "Deze pagina bestaat niet.",
    back: "Ga naar de startpagina van HyperGesture",
  },
};
