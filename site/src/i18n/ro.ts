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

export const ro: Strings = {
  lang: "ro",
  dir: "ltr",
  locale: "ro-RO",
  home: "/ro/",
  title: "HyperGesture: navigare prin gesturi pentru HyperOS, compatibilă cu orice launcher",
  description:
    "Aplicație gratuită, open-source, care readuce gesturile „Înapoi”, „Acasă” și „Recente” în HyperOS atunci când utilizați Nova, Niagara, Lawnchair sau orice alt launcher. Funcționează fără root, ADB sau computer.",
  skip: "Treci la conținut",
  brandLabel: "Pagina principală HyperGesture",
  nav: { label: "Secțiuni", install: "Instalează", privacy: "Confidențialitate", github: "GitHub" },
  language: { label: "Limba", current: "Română" },

  hero: {
    title: "Launcherul tău, gesturile tale",
    lede: "HyperOS renunță la gesturi atunci când schimbați lansatorul. HyperGesture le readuce fără root, ADB sau computer.",
    download: "Descărcați fișierul APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "ro-RO")}, Android ${facts.minAndroid}+`,
    howTo: "Cum se instalează",
    qrLabel: "Cod QR care deschide pagina de descărcare a fișierului APK",
    qrText: "Ești pe computer? Scanează cu camera telefonului pentru a deschide pagina de descărcare pe dispozitivul mobil.",
    caption: "O glisare laterală afișează aceeași proeminență întunecată și aceeași săgeată ca și butonul „Înapoi” propriu al HyperOS.",
  },

  gestures: [
    { name: "Înapoi", how: "Glisați din marginea stângă sau dreaptă" },
    { name: "Acasă", how: "Glisați în sus de la marginea de jos" },
    { name: "Aplicații recente", how: "Glisați în sus din partea de jos și mențineți apăsat" },
    { name: "Aplicația anterioară", how: "Glisați spre dreapta de-a lungul marginii inferioare" },
    { name: "Următoarea aplicație", how: "Glisați spre stânga de-a lungul marginii inferioare" },
    { name: "Cerc pentru căutare", how: "Atingeți și mențineți apăsat în mijlocul marginii inferioare, cu Google ca asistent implicit" },
    { name: "Ecranul principal în modul landscape", how: "Prima glisare în sus afișează o pastilă, iar a doua, efectuată în termen de 2 secunde, duce la ecranul principal" },
  ],

  facts: {
    version: "Versiune",
    size: "Dimensiune",
    needs: "Necesită",
    needsValue: `Android ${facts.minAndroid} sau o versiune mai recentă`,
    license: "Licență",
    licenseValue: "Gratuit, licență GPL-3.0-or-later",
    cert: "Certificat de semnare SHA-256",
    affiliation: "Afiliație",
    affiliationValue: `Nu are nicio legătură cu Xiaomi. <a href="${links.repo}">Sursa pe GitHub</a>`,
  },

  why: {
    title: "HyperOS a dezactivat gesturile. Această aplicație le reactivează.",
    big: "HyperOS asociază gesturile pe ecran complet cu lansatorul implicit. Dacă treci la Nova, Niagara sau Lawnchair, telefonul revine la cele trei butoane.",
    body: `HyperGesture este o aplicație gratuită, open-source, care readuce gesturile. Funcționează fără root, ADB, Shizuku sau computer și este compatibilă cu orice telefon cu Android ${facts.minAndroid} sau o versiune mai recentă.`,
    limitsTitle: "Ce nu poate face",
    limits:
      "Aplicația nu poate activa navigarea prin gesturi specifică sistemului HyperOS; numai sistemul are permisiunea să facă acest lucru. Poate deschide setările de navigare, astfel încât să puteți ascunde bara cu cele trei butoane. Dacă HyperOS resetează modul de navigare după o repornire, aplicația afișează acest lucru, dar nu îl poate modifica înapoi.",
  },

  moves: {
    title: "Gesturi pentru „Înapoi”, „Acasă” și „Aplicații recente” pentru HyperOS",
    optional: "Activează comutarea între aplicații",
    circle: "Activați funcția „Circle to Search”",
    note: "Trageți degetul înapoi înainte de a-l ridica și nu se va întâmpla nimic. Fiecare distanță și întârziere pot fi reglate în setările Gesturi.",
  },

  install: {
    title: "Instalează",
    intro: "HyperGesture nu se găsește în Play Store, așa că Android pune câteva întrebări suplimentare la prima utilizare. Procesul durează aproximativ cinci minute.",
    more: `Preferi actualizările automate? <a href="${links.obtainium}">Adaug-o la Obtainium </a>sau vezi toate versiunile pe <a href="${links.releases}">pagina de lansări</a>. Sau activează opțiunea „Actualizări” din HyperGesture, iar aplicația va verifica pe GitHub dacă există o nouă versiune atunci când o deschizi, cel mult o dată pe zi.`,
    optional: "(opțional)",
    steps: [
      {
        title: "Descărcați fișierul APK",
        body: ["Atingeți butonul „Descărcați” de pe telefon. Dacă browserul vă solicită acest lucru, permiteți instalarea aplicațiilor necunoscute, apoi deschideți fișierul <code>hypergesture.apk</code>."],
      },
      {
        title: "Ocoliți Play Protect",
        body: ["HyperGesture nu se află în Play Store, așa că Google nu a mai întâlnit-o până acum. Este posibil să vedeți una dintre acestea."],
        dialogs: [
          { name: "Se recomandă scanarea aplicației", action: "Atingeți aplicația Scan." },
          { name: "Trimite aplicația pentru verificare de securitate", action: "Atingeți „Trimiteți acum” sau „Nu trimiteți”." },
          {
            name: "Aplicația a fost blocată pentru a vă proteja dispozitivul",
            action:
              "Afișat în Brazilia, India și pe alte piețe pentru aplicațiile cu un serviciu de accesibilitate. Dezactivați Play Protect pentru a efectua instalarea. Deschideți Play Store, atingeți fotografia de profil, apoi Play Protect, rotița de setări și dezactivați opțiunea „Scanare aplicații cu Play Protect”. Instalați HyperGesture, apoi reactivați scanarea.",
          },
        ],
      },
      {
        title: "Permite setările restricționate",
        body: [
          "Android blochează accesul la funcțiile de accesibilitate pentru aplicațiile instalate dintr-un browser până când îi acorzi permisiunea. Încearcă mai întâi pasul 4, pentru ca Android să afișeze opțiunea.",
          `Apoi ${path("Setări &gt; Aplicații &gt; HyperGesture &gt; meniu &gt; Permite setări restricționate")}`,
        ],
      },
      {
        title: "Activează-o",
        body: [path("Setări &gt; Accesibilitate &gt; HyperGesture &gt; activat"), "Deschideți HyperGesture. Prima fișă ar trebui să indice că gesturile sunt activate. Încercați să glisați cu degetul."],
      },
      {
        title: "Pe HyperOS, menține-o activă",
        body: ["În lista de setări, atingeți „Pornire automată” și permiteți această opțiune. Apoi atingeți „Informații despre aplicație”, deschideți „Alimentare” și selectați „Fără restricții”, ceea ce permite aplicației să ruleze în fundal."],
      },
      {
        title: "Comutare între aplicații",
        optional: true,
        body: ["Activați glisarea laterală, atingeți „Acordă” și permiteți accesul la utilizare."],
      },
    ],
  },

  privacy: {
    title: "Confidențialitate",
    strips: "Aplicația detectează gesturile doar în benzi înguste de-a lungul marginilor din stânga, dreapta și jos.",
    claim: "Serviciul de gesturi nu citește niciodată conținutul ecranului sau ceea ce tastați și nu transmite nimic de pe telefonul dvs.",
    body: [
      "Gesturile necesită un serviciu de accesibilitate, ceea ce reprezintă o autorizație importantă. Această aplicație monitorizează doar atingerile pe benzi înguste de-a lungul marginilor ecranului și transformă o glisare în comanda „Înapoi”, „Acasă”, „Aplicații recente” sau trecerea la o altă aplicație.",
      "Când funcția de comutare între aplicații este activată, aplicația înregistrează aplicațiile pe care le-ați utilizat în ultimele șase ore, iar lista respectivă rămâne stocată în memoria telefonului.",
      "Aplicația se conectează la internet doar pentru a verifica dacă există actualizări, funcție care este dezactivată până când o activați. Apoi, solicită API-ului GitHub Releases cea mai recentă versiune, cel mult o dată pe zi, la deschiderea aplicației. Permisiunile INTERNET și REQUEST_INSTALL_PACKAGES sunt necesare doar pentru această verificare și pentru actualizarea pe care aplicația o propune spre instalare.",
      "La fel ca aplicația, acest site web funcționează fără reclame, fără trackere și fără a necesita un cont.",
      `Codul este public sub licența GPL-3.0, iar fiecare versiune este compilată pe baza acestuia. <a href="${links.repo}">Citiți codul sursă</a>.`,
    ],
  },

  footer: {
    blurb: `Gratuită și open source, dezvoltată împreună cu <a href="${links.contributors}">colaboratorii săi</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Proiect",
    source: "Cod sursă",
    releases: "Versiuni",
    report: "Raportează o problemă",
    license: "Licență GPL-3.0-or-later. Nu există trackere pe acest site.",
    trademarks:
      "Xiaomi, HyperOS și MIUI sunt mărci comerciale ale Xiaomi. HyperGesture nu are nicio legătură cu Xiaomi. Android este o marcă comercială a Google LLC.",
    machine: `Tradus cu DeepL. Vorbitorii nativi sunt invitați să revizuiască textul și să contribuie.`,
  },

  notFound: {
    title: "Pagina nu a fost găsită",
    body: "Această pagină nu există.",
    back: "Accesați pagina principală a HyperGesture",
  },
};
