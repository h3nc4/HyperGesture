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

export const cs: Strings = {
  lang: "cs",
  dir: "ltr",
  locale: "cs-CZ",
  home: "/cs/",
  title: "HyperGesture: navigace pomocí gest pro HyperOS, kompatibilní s jakýmkoli launcherem",
  description:
    "Bezplatná aplikace s otevřeným zdrojovým kódem, která vrací gesta „Zpět“, „Domů“ a „Nedávné“ do systému HyperOS při použití spouštěčů Nova, Niagara, Lawnchair nebo jakéhokoli jiného. Funguje bez rootování, ADB ani počítače.",
  skip: "Přejít na obsah",
  brandLabel: "Domovská stránka HyperGesture",
  nav: { label: "Sekce", install: "Nainstalovat", privacy: "Ochrana osobních údajů", github: "GitHub" },
  language: { label: "Jazyk", current: "Čeština" },

  hero: {
    title: "Váš launcher, vaše gesta",
    lede: "HyperOS přestane podporovat gesta, jakmile změníte spouštěč. HyperGesture je obnoví bez rootování, ADBu nebo počítače.",
    download: "Stáhnout APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "cs-CZ")}, Android ${facts.minAndroid}+`,
    howTo: "Jak nainstalovat",
    qrLabel: "QR kód, který otevře odkaz ke stažení souboru APK",
    qrText: "Jste na počítači? Naskenujte kód fotoaparátem telefonu a otevřete odkaz ke stažení přímo tam.",
    caption: "Při přejetí prstem do strany se zobrazí stejné tmavé vyvýšení a šipka jako u vlastního tlačítka Zpět v systému HyperOS.",
  },

  gestures: [
    { name: "Zpět", how: "Přejeďte prstem od levého nebo pravého okraje" },
    { name: "Domů", how: "Přejeďte prstem nahoru od spodního okraje" },
    { name: "Nejnovější aplikace", how: "Přejeďte prstem nahoru od spodního okraje a podržte" },
    { name: "Předchozí aplikace", how: "Přejeďte prstem doprava podél spodního okraje" },
    { name: "Další aplikace", how: "Přejeďte prstem doleva podél spodního okraje" },
    { name: "Kruh pro vyhledávání", how: "Dlouhým stisknutím středu spodního okraje, s Googlem jako výchozím asistentem" },
    { name: "Úvodní stránka v režimu na šířku", how: "První přejetím prstem nahoru se zobrazí pilulka a druhé přejetí do 2 sekund přenese uživatele na domovskou obrazovku." },
  ],

  facts: {
    version: "Verze",
    size: "Velikost",
    needs: "Požadavky",
    needsValue: `Android ${facts.minAndroid} nebo novější`,
    license: "Licence",
    licenseValue: "Zdarma, licence GPL-3.0-or-later",
    cert: "Podpisový certifikát SHA-256",
    affiliation: "Přidružení",
    affiliationValue: `Není spojeno se společností Xiaomi. <a href="${links.repo}">Zdroj na GitHub</a>`,
  },

  why: {
    title: "Systém HyperOS vám vypnul gesta. Tato aplikace je znovu zapne.",
    big: "HyperOS propojuje gesta na celé obrazovce s výchozím spouštěčem. Přepněte na Nova, Niagara nebo Lawnchair a telefon se vrátí k ovládání pomocí tří tlačítek.",
    body: `HyperGesture je bezplatná aplikace s otevřeným zdrojovým kódem, která vrací gesta zpět. Funguje bez rootování, ADB, Shizuku nebo počítače a funguje také na jakémkoli telefonu s Androidem ${facts.minAndroid} nebo novějším.`,
    limitsTitle: "Co aplikace neumí",
    limits:
      "Aplikace nemůže zapnout vlastní gestovou navigaci systému HyperOS, k tomu je oprávněn pouze samotný systém. Může však otevřít nastavení navigace, abyste mohli skrýt lištu se třemi tlačítky. Pokud systém HyperOS po restartu resetuje režim navigace, aplikace to sice zobrazí, ale nemůže to vrátit zpět.",
  },

  moves: {
    title: "Gesta „Zpět“, „Domů“ a „Nedávné“ pro systém HyperOS",
    optional: "Zapnout přepínání mezi aplikacemi",
    circle: "Zapněte funkci „Circle to Search“",
    note: "Pokud prst před zvednutím stáhnete zpět, nic se nestane. Ve nastavení gest lze upravit všechny vzdálenosti a zpoždění.",
  },

  install: {
    title: "Nainstalovat",
    intro: "Aplikace HyperGesture není k dispozici v Obchodě Play, takže systém Android při prvním spuštění položí několik doplňujících otázek. Celý proces trvá asi pět minut.",
    more: `Dáváte přednost automatickým aktualizacím? <a href="${links.obtainium}">Přidejte si aplikaci do Obtainium </a>nebo si prohlédněte všechny verze na <a href="${links.releases}">stránce s vydanými verzemi</a>. Nebo zapněte aktualizace přímo v aplikaci HyperGesture – ta pak při každém spuštění, maximálně jednou denně, zkontroluje na GitHub, zda je k dispozici nová verze.`,
    optional: "(volitelné)",
    steps: [
      {
        title: "Stáhnout soubor APK",
        body: ["Klepněte na tlačítko Stáhnout ve svém telefonu. Pokud vás prohlížeč vyzve, povolte instalaci neznámých aplikací a poté otevřete soubor <code>hypergesture.apk</code>."],
      },
      {
        title: "Jak obejít Play Protect",
        body: ["Aplikace HyperGesture není k dispozici v Obchodě Play, takže ji Google dosud nezaznamenal. Může se vám zobrazit jedna z těchto zpráv."],
        dialogs: [
          { name: "Doporučujeme provést kontrolu aplikace", action: "Klepněte na aplikaci Scan." },
          { name: "Odeslat aplikaci k bezpečnostní kontrole", action: "Klepněte na „Odeslat“ nebo „Neodesílat“." },
          {
            name: "Aplikace byla zablokována z důvodu ochrany vašeho zařízení",
            action:
              "Zobrazuje se v Brazílii, Indii a na některých dalších trzích u aplikací s funkcí usnadnění přístupu. Pro instalaci vypněte službu Play Protect. Otevřete Obchod Play, klepněte na svou profilovou fotku, poté na Play Protect, ikonu nastavení (ozubené kolečko) a vypněte možnost „Skenovat aplikace pomocí Play Protect“. Nainstalujte aplikaci HyperGesture a poté skenování znovu zapněte.",
          },
        ],
      },
      {
        title: "Povolit omezená nastavení",
        body: [
          "Systém Android blokuje přístup k funkcím usnadnění pro aplikace nainstalované z prohlížeče, dokud jej nepovolíte. Nejprve zkuste krok 4, aby systém Android tuto možnost zobrazil.",
          `Potom ${path("Nastavení &gt; Aplikace &gt; HyperGesture &gt; menu &gt; Povolit omezená nastavení")}`,
        ],
      },
      {
        title: "Zapnout",
        body: [path("Nastavení &gt; Usnadnění přístupu &gt; HyperGesture &gt; zapnout"), "Spusťte aplikaci HyperGesture. Na první kartě by mělo být uvedeno „Gesta jsou zapnutá“. Zkuste přejet prstem."],
      },
      {
        title: "Na HyperOS ji nechte spuštěnou",
        body: ["V seznamu nastavení klepněte na položku „Autostart“ a povolte ji. Poté klepněte na „Informace o aplikaci“, otevřete položku „Napájení“ a vyberte možnost „Žádná omezení“, což umožní spuštění aplikace na pozadí."],
      },
      {
        title: "Přepínání aplikací",
        optional: true,
        body: ["Zapněte posun prstem do strany, klepněte na „Povolit“ a udělejte oprávnění k použití."],
      },
    ],
  },

  privacy: {
    title: "Ochrana osobních údajů",
    strips: "Snímač reaguje pouze na úzké pruhy podél levého, pravého a spodního okraje.",
    claim: "Služba pro ovládání gesty nikdy nečte obsah vaší obrazovky ani to, co píšete, a z vašeho telefonu nic neodesílá.",
    body: [
      "Gesta vyžadují službu usnadnění přístupu, což je poměrně rozsáhlé oprávnění. Tato aplikace sleduje pouze dotyky v úzkých pruzích podél okrajů obrazovky a přeměňuje přejetí prstem na akci „Zpět“, „Domů“, „Nedávné“ nebo přepnutí do jiné aplikace.",
      "Je-li zapnuto přepínání mezi aplikacemi, aplikace zaznamenává, které aplikace jste používali v posledních šesti hodinách, a tento seznam zůstává v paměti vašeho telefonu.",
      "Aplikace se připojuje k internetu pouze za účelem kontroly aktualizací, která je ve výchozím nastavení vypnutá, dokud ji nezapnete. Poté požádá API GitHubu pro nejnovější verzi, a to maximálně jednou denně při otevření aplikace. Oprávnění INTERNET a REQUEST_INSTALL_PACKAGES slouží výhradně k této kontrole a k instalaci nabízených aktualizací.",
      "Stejně jako aplikace funguje i tento web bez reklam, sledovacích nástrojů a bez nutnosti registrace.",
      `Kód je zveřejněn pod licencí GPL-3.0 a každá verze je z něj sestavena. <a href="${links.repo}">Přečtěte si zdrojový kód</a>.`,
    ],
  },

  footer: {
    blurb: `Bezplatná a open source, vytvořena ve spolupráci <a href="${links.contributors}">s přispěvateli</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Projekt",
    source: "Zdrojový kód",
    releases: "Vydání",
    report: "Nahlásit problém",
    license: "Licence GPL-3.0-or-later. Na tomto webu nejsou žádné sledovací nástroje.",
    trademarks:
      "Xiaomi, HyperOS a MIUI jsou ochranné známky společnosti Xiaomi. HyperGesture není spojen se společností Xiaomi. Android je ochranná známka společnosti Google LLC.",
    machine: `Přeloženo pomocí DeepL. Rodilí mluvčí jsou vítáni, aby text zkontrolovali a přispěli k jeho vylepšení.`,
  },

  notFound: {
    title: "Stránka nebyla nalezena",
    body: "Tato stránka neexistuje.",
    back: "Přejít na domovskou stránku HyperGesture",
  },
};
