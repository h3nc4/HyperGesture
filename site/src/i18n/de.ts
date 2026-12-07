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

export const de: Strings = {
  lang: "de",
  dir: "ltr",
  locale: "de-DE",
  home: "/de/",
  title: "HyperGesture: Gestensteuerung für HyperOS, mit jedem Launcher",
  description:
    "Kostenlose Open-Source-App, die die Gesten „Zurück“, „Startseite“ und „Zuletzt verwendet“ wieder in HyperOS integriert, wenn du Nova, Niagara, Lawnchair oder einen anderen Launcher verwendest. Sie funktioniert ohne Root-Zugriff, ADB oder einen Computer.",
  skip: "Zum Inhalt springen",
  brandLabel: "HyperGesture-Startseite",
  nav: { label: "Abschnitte", install: "Installieren", privacy: "Datenschutz", github: "GitHub" },
  language: { label: "Sprache", current: "Deutsch" },

  hero: {
    title: "Dein Launcher, deine Gesten",
    lede: "HyperOS deaktiviert die Gesten, wenn du den Launcher wechselst. HyperGesture bringt sie zurück – ganz ohne Root-Zugriff, ADB oder einen Computer.",
    download: "APK herunterladen",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "de-DE")}, Android ${facts.minAndroid}+`,
    howTo: "So installierst du die App",
    qrLabel: "QR-Code, der den APK-Download öffnet",
    qrText: "Bist du am Computer? Scanne den Code mit deiner Handykamera, um den Download dort zu öffnen.",
    caption: "Ein Wisch zur Seite zeigt dieselbe dunkle Ausbuchtung und denselben Pfeil wie die HyperOS-eigene „Zurück“-Taste.",
  },

  gestures: [
    { name: "Zurück", how: "Wische vom linken oder rechten Rand nach innen" },
    { name: "Startseite", how: "Wische vom unteren Rand nach oben" },
    { name: "Aktuelle Apps", how: "Wische vom unteren Rand nach oben und halte den Finger gedrückt" },
    { name: "Vorherige App", how: "Wische am unteren Rand nach rechts" },
    { name: "Nächste App", how: "Wische am unteren Rand nach links" },
    { name: "Zum Suchen den Kreis ziehen", how: "Berühre die Mitte des unteren Bildschirminrandes und halte sie gedrückt – Google ist dabei der Standard-Assistent" },
    { name: "Startseite im Querformat", how: "Beim ersten Wischen nach oben erscheint eine Pille, und ein zweites Wischen innerhalb von 2 Sekunden bringt dich auf den Startbildschirm." },
  ],

  facts: {
    version: "Version",
    size: "Größe",
    needs: "Voraussetzungen",
    needsValue: `Android ${facts.minAndroid} oder neuer`,
    license: "Lizenz",
    licenseValue: "Kostenlos, GPL-3.0-or-later",
    cert: "Signaturzertifikat SHA-256",
    affiliation: "Zugehörigkeit",
    affiliationValue: `Keine Verbindung zu Xiaomi. <a href="${links.repo}">Quelle auf GitHub</a>`,
  },

  why: {
    title: "HyperOS hat deine Gesten deaktiviert. Damit schaltest du sie wieder ein.",
    big: "HyperOS bindet Vollbild-Gesten in den Standard-Launcher ein. Wenn du zu Nova, Niagara oder Lawnchair wechselst, kehrt das Smartphone wieder zur Drei-Tasten-Steuerung zurück.",
    body: `HyperGesture ist eine kostenlose Open-Source-App, die die Gesten wieder einführt. Sie funktioniert ohne Root-Zugriff, ADB, Shizuku oder einen Computer und läuft auf jedem Smartphone mit Android ${facts.minAndroid} oder neuer.`,
    limitsTitle: "Was die App nicht kann",
    limits:
      "Die App kann die HyperOS-eigene Gestensteuerung nicht aktivieren – das darf nur das System selbst. Sie kann die Navigationseinstellungen öffnen, damit du die Leiste mit den drei Tasten ausblenden kannst. Wenn HyperOS den Navigationsmodus nach einem Neustart zurücksetzt, zeigt die App dies zwar an, kann die Einstellung aber nicht wieder ändern.",
  },

  moves: {
    title: "„Zurück“, „Startseite“ und „Zuletzt verwendet“ – Gesten für HyperOS",
    optional: "App-Wechsel aktivieren",
    circle: "„Circle to Search“ aktivieren",
    note: "Zieh deinen Finger zurück, bevor du ihn anhebst, und es passiert nichts. Alle Abstände und Verzögerungen lassen sich in den Gesteneinstellungen anpassen.",
  },

  install: {
    title: "Installieren",
    intro: "Da HyperGesture nicht im Play Store erhältlich ist, stellt Android beim ersten Mal ein paar zusätzliche Fragen. Das dauert etwa fünf Minuten.",
    more: `Bevorzugst du automatische Updates? <a href="${links.obtainium}">Füge die App bei Obtainium hinzu</a> oder schau dir alle Builds auf der <a href="${links.releases}">Release-Seite</a> an. Oder aktiviere „Updates“ in HyperGesture – dann überprüft die App beim Öffnen höchstens einmal täglich GitHub auf eine neue Version.`,
    optional: "(optional)",
    steps: [
      {
        title: "APK herunterladen",
        body: ["Tippe auf deinem Smartphone auf „Herunterladen“. Wenn dein Browser dich fragt, erlaube die Installation unbekannter Apps und öffne dann die Datei <code>hypergesture.apk</code>."],
      },
      {
        title: "Play Protect umgehen",
        body: ["HyperGesture ist nicht im Play Store erhältlich, daher hat Google die App bisher noch nicht gesehen. Möglicherweise wird dir eine der folgenden Meldungen angezeigt."],
        dialogs: [
          { name: "App-Scan empfohlen", action: "Tippe auf die „Scan“-App." },
          { name: "App zur Sicherheitsprüfung senden", action: "Tippe diesmal auf „Senden“ oder „Nicht senden“." },
          {
            name: "App wurde zum Schutz deines Geräts blockiert",
            action:
              "Wird in Brasilien, Indien und einigen anderen Märkten für Apps mit einem Barrierefreiheitsdienst angezeigt. Deaktiviere Play Protect für die Installation. Öffne den Play Store, tippe auf dein Profilbild, dann auf „Play Protect“, das Zahnrad-Symbol für die Einstellungen und deaktiviere „Apps mit Play Protect scannen“. Installiere HyperGesture und aktiviere den Scan anschließend wieder.",
          },
        ],
      },
      {
        title: "Eingeschränkte Einstellungen zulassen",
        body: [
          "Android blockiert den Zugriff auf Barrierefreiheitsfunktionen für Apps, die über einen Browser installiert wurden, bis du dies erlaubst. Versuche zunächst Schritt 4, damit Android die Option anzeigt.",
          `Dann ${path("Einstellungen &gt; Apps &gt; HyperGesture &gt; Menü &gt; „Eingeschränkte Einstellungen zulassen“")}`,
        ],
      },
      {
        title: "Aktivieren",
        body: [path("Einstellungen &gt; Barrierefreiheit &gt; HyperGesture &gt; aktivieren"), "Öffne HyperGesture. Auf der ersten Karte sollte stehen: „Gesten sind aktiviert“. Probier mal einen Wisch aus."],
      },
      {
        title: "Auf HyperOS läuft sie weiterhin",
        body: ["Tippe in der Einstellungsliste auf „Autostart“ und erlaube dies. Tippe anschließend auf „App-Info“, öffne „Energie“ und wähle „Keine Einschränkungen“, damit die App im Hintergrund laufen kann."],
      },
      {
        title: "Zwischen Apps wechseln",
        optional: true,
        body: ["Aktiviere das seitliche Wischen, tippe auf „Zulassen“ und erlaube den Zugriff auf die Nutzung."],
      },
    ],
  },

  privacy: {
    title: "Datenschutz",
    strips: "Die App erkennt Gesten nur in schmalen Streifen entlang des linken, rechten und unteren Randes.",
    claim: "Der Gesten-Dienst liest weder deinen Bildschirm noch deine Eingaben aus und sendet keine Daten von deinem Smartphone.",
    body: [
      "Für Gesten ist ein Barrierefreiheitsdienst erforderlich, was eine weitreichende Berechtigung darstellt. Diese App überwacht lediglich Berührungen in schmalen Streifen entlang der Bildschirmränder und wandelt ein Wischen in die Funktionen „Zurück“, „Startseite“, „Zuletzt verwendet“ oder den Wechsel zu einer anderen App um.",
      "Wenn die App-Umschaltung aktiviert ist, erfasst sie, welche Apps du in den letzten sechs Stunden genutzt hast, und diese Liste bleibt im Speicher deines Handys gespeichert.",
      "Die App verbindet sich nur zur Überprüfung auf Updates mit dem Internet; diese Funktion ist standardmäßig deaktiviert, bis du sie einschaltest. Dann fragt sie die Releases-API von GitHub nach der neuesten Version ab – höchstens einmal täglich, wenn du die App öffnest. Die Berechtigungen „INTERNET“ und „REQUEST_INSTALL_PACKAGES“ dienen ausschließlich dieser Überprüfung und der Installation des angebotenen Updates.",
      "Genau wie die App funktioniert auch diese Website ohne Werbung, Tracker oder Konto.",
      `Der Code ist unter der GPL-3.0 öffentlich zugänglich, und jede Version wird darauf basierend erstellt. <a href="${links.repo}">Lies den Quellcode</a>.`,
    ],
  },

  footer: {
    blurb: `Kostenlos und Open Source, gemeinsam mit <a href="${links.contributors}">den Mitwirkenden</a> entwickelt. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Projekt",
    source: "Quellcode",
    releases: "Veröffentlichungen",
    report: "Ein Problem melden",
    license: "Lizenz: GPL-3.0-or-later. Keine Tracker auf dieser Seite.",
    trademarks:
      "Xiaomi, HyperOS und MIUI sind Marken von Xiaomi. HyperGesture steht in keiner Verbindung zu Xiaomi. Android ist eine Marke von Google LLC.",
    machine: `Übersetzt mit DeepL. Muttersprachler sind herzlich eingeladen, den Text zu überprüfen und mitzuhelfen.`,
  },

  notFound: {
    title: "Seite nicht gefunden",
    body: "Diese Seite existiert nicht.",
    back: "Zur HyperGesture-Startseite",
  },
};
