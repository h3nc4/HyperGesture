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

export const it: Strings = {
  lang: "it",
  dir: "ltr",
  locale: "it-IT",
  home: "/it/",
  title: "HyperGesture: navigazione tramite gesti per HyperOS, con qualsiasi launcher",
  description:
    "App gratuita e open source che riporta i gesti \"Indietro\", \"Home\" e \"App recenti\" su HyperOS quando usi Nova, Niagara, Lawnchair o qualsiasi altro launcher. Funziona senza root, ADB o computer.",
  skip: "Vai al contenuto",
  brandLabel: "Home di HyperGesture",
  nav: { label: "Sezioni", install: "Installa", privacy: "Privacy", github: "GitHub" },
  language: { label: "Lingua", current: "Italiano" },

  hero: {
    title: "Il tuo launcher, i tuoi gesti",
    lede: "HyperOS disattiva i gesti quando cambi launcher. HyperGesture li ripristina senza bisogno di root, ADB o un computer.",
    download: "Scarica l'APK",
    downloadFacts: `${facts.version}, ${formatSize(facts.apkBytes, "it-IT")}, Android ${facts.minAndroid}+`,
    howTo: "Come installarla",
    qrLabel: "Codice QR che apre il download dell'APK",
    qrText: "Sei al computer? Scansiona il codice con la fotocamera del tuo telefono per aprire il link di download direttamente lì.",
    caption: "Scorrendo lateralmente compaiono lo stesso rigonfiamento scuro e la stessa freccia del pulsante \"Indietro\" di HyperOS.",
  },

  gestures: [
    { name: "Indietro", how: "Scorri dal bordo sinistro o destro" },
    { name: "Home", how: "Scorri verso l'alto dal bordo inferiore" },
    { name: "App recenti", how: "Scorri verso l'alto dal bordo inferiore e tieni premuto" },
    { name: "App precedente", how: "Scorri verso destra lungo il bordo inferiore" },
    { name: "App successiva", how: "Scorri verso sinistra lungo il bordo inferiore" },
    { name: "Circolo per la ricerca", how: "Tocca e tieni premuto al centro del bordo inferiore, con Google come assistente predefinito" },
    { name: "Home in modalità orizzontale", how: "Il primo scorrimento verso l’alto mostra una pillola, mentre un secondo scorrimento entro 2 secondi ti porta alla schermata Home" },
  ],

  facts: {
    version: "Versione",
    size: "Dimensioni",
    needs: "Requisiti",
    needsValue: `Android ${facts.minAndroid} o versioni successive`,
    license: "Licenza",
    licenseValue: "Gratuita, licenza GPL-3.0-or-later",
    cert: "Certificato di firma SHA-256",
    affiliation: "Affiliazione",
    affiliationValue: `Non affiliato a Xiaomi. <a href="${links.repo}">Codice sorgente su GitHub</a>`,
  },

  why: {
    title: "HyperOS ha disattivato i tuoi gesti. Questa app li riattiva.",
    big: "HyperOS associa i gesti a schermo intero al launcher predefinito. Se passi a Nova, Niagara o Lawnchair, il telefono torna alla modalità a tre pulsanti.",
    body: `HyperGesture è un'app gratuita e open source che riporta in vita i gesti. Funziona senza root, ADB, Shizuku o computer, ed è compatibile con qualsiasi telefono con Android ${facts.minAndroid} o versioni successive.`,
    limitsTitle: "Cosa non può fare",
    limits:
      "Non può attivare la navigazione tramite gesti propria di HyperOS: solo il sistema è autorizzato a farlo. Può aprire le impostazioni di navigazione in modo da poter nascondere la barra dei tre pulsanti. Se HyperOS ripristina la modalità di navigazione dopo un riavvio, l’app la mostra ma non può riportarla com’era prima.",
  },

  moves: {
    title: "Gesti \"Indietro\", \"Home\" e \"App recenti\" per HyperOS",
    optional: "Attiva il cambio di app",
    circle: "Attiva \"Circle to Search\"",
    note: "Tira indietro il dito prima di sollevarlo e non succede nulla. Ogni distanza e ritardo è regolabile nelle impostazioni dei gesti.",
  },

  install: {
    title: "Installa",
    intro: "HyperGesture non è disponibile sul Play Store, quindi la prima volta Android ti farà qualche domanda in più. Ci vogliono circa cinque minuti.",
    more: `Preferisci gli aggiornamenti automatici? <a href="${links.obtainium}">Aggiungila a Obtainium </a>oppure dai un’occhiata a tutte le build nella <a href="${links.releases}">pagina delle versioni</a>. Oppure attiva la funzione "Aggiornamenti" all’interno di HyperGesture: l’app controllerà su GitHub se ci sono nuove versioni quando la apri, al massimo una volta al giorno.`,
    optional: "(facoltativo)",
    steps: [
      {
        title: "Scarica l'APK",
        body: ["Tocca \"Scarica\" sul tuo telefono. Se il browser te lo chiede, autorizza l'installazione di app sconosciute, poi apri il file <code>hypergesture.apk</code>."],
      },
      {
        title: "Come aggirare Play Protect",
        body: ["HyperGesture non è presente sul Play Store, quindi Google non l’ha mai vista prima. Potresti vedere uno di questi messaggi."],
        dialogs: [
          { name: "Si consiglia di eseguire una scansione dell'app", action: "Tocca l'app Scan." },
          { name: "Invia l'app per il controllo di sicurezza", action: "Tocca \"Invia questa volta\" oppure \"Non inviare\"." },
          {
            name: "App bloccata per proteggere il tuo dispositivo",
            action:
              "Visibile in Brasile, India e in alcuni altri mercati per le app con un servizio di accessibilità. Disattiva Play Protect per l'installazione. Apri il Play Store, tocca la tua foto del profilo, poi Play Protect, l'icona a forma di ingranaggio delle impostazioni e disattiva \"Scansiona le app con Play Protect\". Installa HyperGesture, poi riattiva la scansione.",
          },
        ],
      },
      {
        title: "Consenti impostazioni limitate",
        body: [
          "Android blocca l'accesso alle funzioni di accessibilità per le app installate dal browser finché non lo autorizzi. Prova prima il passaggio 4, così Android ti mostrerà l'opzione.",
          `Poi ${path("Impostazioni &gt; App &gt; HyperGesture &gt; menu &gt; Consenti impostazioni limitate")}`,
        ],
      },
      {
        title: "Attivala",
        body: [path("Impostazioni &gt; Accessibilità &gt; HyperGesture &gt; attiva"), "Apri HyperGesture. La prima scheda dovrebbe indicare che i gesti sono attivi. Prova a scorrere con il dito."],
      },
      {
        title: "Su HyperOS, continua a usarla",
        body: ["Nell'elenco delle impostazioni, tocca \"Avvio automatico\" e autorizzalo. Poi tocca \"Informazioni sull'app\", apri \"Energia\" e seleziona \"Nessuna restrizione\", così l'app potrà funzionare in background."],
      },
      {
        title: "Cambia app",
        optional: true,
        body: ["Attiva lo scorrimento laterale, tocca \"Concedi\" e autorizza l'accesso alle funzioni di utilizzo."],
      },
    ],
  },

  privacy: {
    title: "Privacy",
    strips: "Rileva i gesti solo in sottili strisce lungo i bordi sinistro, destro e inferiore.",
    claim: "Il servizio di navigazione gestuale non legge mai lo schermo né ciò che digiti, e non invia alcun dato dal tuo telefono.",
    body: [
      "I gesti richiedono un servizio di accessibilità, che è una funzione piuttosto potente da abilitare. Questa app si limita a rilevare i tocchi in sottili strisce lungo i bordi dello schermo e trasforma uno scorrimento in \"Indietro\", \"Home\", \"App recenti\" o nel passaggio a un'altra app.",
      "Quando la funzione di cambio app è attiva, l'app rileva quali app hai usato nelle ultime sei ore e quell'elenco rimane in memoria sul tuo telefono.",
      "L'app si connette a Internet solo per verificare la presenza di aggiornamenti, funzione che rimane disattivata finché non la attivi tu. A quel punto, interroga l'API Releases di GitHub per trovare l'ultima versione disponibile, al massimo una volta al giorno quando apri l'app. Le autorizzazioni INTERNET e REQUEST_INSTALL_PACKAGES servono esclusivamente per quella verifica e per l'aggiornamento che ti propone di installare.",
      "Proprio come l'app, questo sito web funziona senza pubblicità, tracker o account.",
      `Il codice è pubblico sotto licenza GPL-3.0 e ogni versione viene compilata a partire da esso. <a href="${links.repo}">Leggi il codice sorgente</a>.`,
    ],
  },

  footer: {
    blurb: `Gratuita e open source, realizzata grazie <a href="${links.contributors}">ai suoi collaboratori</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Progetto",
    source: "Codice sorgente",
    releases: "Versioni",
    report: "Segnala un problema",
    license: "Licenza GPL-3.0-or-later. Nessun tracker su questo sito.",
    trademarks:
      "Xiaomi, HyperOS e MIUI sono marchi registrati di Xiaomi. HyperGesture non è affiliato a Xiaomi. Android è un marchio registrato di Google LLC.",
    machine: `Tradotto con DeepL. I madrelingua sono invitati a rileggerlo e a dare il proprio contributo.`,
  },

  notFound: {
    title: "Pagina non trovata",
    body: "Questa pagina non esiste.",
    back: "Vai alla home page di HyperGesture",
  },
};
