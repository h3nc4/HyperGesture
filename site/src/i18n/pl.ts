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

export const pl: Strings = {
  lang: "pl",
  dir: "ltr",
  locale: "pl-PL",
  home: "/pl/",
  title: "HyperGesture: nawigacja gestami dla HyperOS, z dowolnym launcherem",
  description:
    "Darmowa aplikacja typu open source, która przywraca gesty „Wstecz”, „Ekran główny” i „Ostatnie aplikacje” w systemie HyperOS, gdy korzystasz z Nova, Niagara, Lawnchair lub dowolnego innego launchera. Działa bez rootowania, ADB ani komputera.",
  skip: "Przejdź do treści",
  brandLabel: "Strona główna HyperGesture",
  nav: { label: "Sekcje", install: "Zainstaluj", privacy: "Polityka prywatności", github: "GitHub" },
  language: { label: "Język", current: "Polski" },

  hero: {
    title: "Twój launcher, twoje gesty",
    lede: "HyperOS wyłącza gesty po zmianie launchera. HyperGesture przywraca je bez rootowania, ADB’a ani komputera.",
    download: "Pobierz plik APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "pl-PL")}, Android ${facts.minAndroid}+`,
    howTo: "Jak zainstalować",
    qrLabel: "Kod QR, który otwiera plik APK do pobrania",
    qrText: "Korzystasz z komputera? Zeskanuj kod aparatem w telefonie, żeby otworzyć link do pobrania.",
    caption: "Przesunięcie palcem w bok wyświetla ten sam ciemny wygłębienie i strzałkę, co przycisk „Wstecz” w systemie HyperOS.",
  },

  gestures: [
    { name: "Powrót", how: "Przesuń palcem od lewej lub prawej krawędzi" },
    { name: "Strona główna", how: "Przesuń palcem w górę od dolnej krawędzi" },
    { name: "Najnowsze aplikacje", how: "Przesuń palcem w górę od dołu i przytrzymaj" },
    { name: "Poprzednia aplikacja", how: "Przesuń palcem w prawo wzdłuż dolnej krawędzi" },
    { name: "Następna aplikacja", how: "Przesuń palcem w lewo wzdłuż dolnej krawędzi" },
    { name: "Narysuj okrąg, żeby wyszukać", how: "Dotknij i przytrzymaj środek dolnej krawędzi ekranu, a Google będzie domyślnym asystentem" },
    { name: "Strona główna w orientacji poziomej", how: "Pierwsze przesunięcie w górę wyświetla pigułkę, a drugie w ciągu 2 sekund przenosi cię do ekranu głównego" },
  ],

  facts: {
    version: "Wersja",
    size: "Rozmiar",
    needs: "Wymagania",
    needsValue: `Android ${facts.minAndroid} lub nowszy`,
    license: "Licencja",
    licenseValue: "Darmowa, na licencji GPL-3.0-or-later",
    cert: "Certyfikat podpisu SHA-256",
    affiliation: "Powiązania",
    affiliationValue: `Nie ma to nic wspólnego z Xiaomi. <a href="${links.repo}">Źródło na GitHub</a>`,
  },

  why: {
    title: "HyperOS wyłączył twoje gesty. Ta aplikacja je ponownie włącza.",
    big: "HyperOS wiąże gesty pełnoekranowe z domyślnym launcherem. Przełącz się na Nova, Niagara lub Lawnchair, a telefon wróci do trybu trzech przycisków.",
    body: `HyperGesture to darmowa aplikacja typu open source, która przywraca obsługę gestów. Działa bez rootowania, ADB, Shizuku ani komputera, a także na każdym telefonie z systemem Android ${facts.minAndroid} lub nowszym.`,
    limitsTitle: "Czego ta aplikacja nie potrafi",
    limits:
      "Aplikacja nie może włączyć natywnej nawigacji gestowej w HyperOS – tylko system ma do tego uprawnienia. Pozwala za to otworzyć ustawienia nawigacji, dzięki czemu możesz ukryć pasek z trzema przyciskami. Jeśli HyperOS zresetuje tryb nawigacji po ponownym uruchomieniu, aplikacja to pokaże, ale nie będzie mogła przywrócić poprzednich ustawień.",
  },

  moves: {
    title: "Gesty „Wstecz”, „Ekran główny” i „Ostatnie aplikacje” dla systemu HyperOS",
    optional: "Włącz przełączanie między aplikacjami",
    circle: "Włącz funkcję „Circle to Search”",
    note: "Cofnij palec przed podniesieniem, a nic się nie stanie. Każdy dystans i opóźnienie można dostosować w ustawieniach gestów.",
  },

  install: {
    title: "Zainstaluj",
    intro: "Aplikacji HyperGesture nie ma w Sklepie Play, więc przy pierwszej instalacji system Android zadaje kilka dodatkowych pytań. Zajmuje to około pięciu minut.",
    more: `Wolisz automatyczne aktualizacje? <a href="${links.obtainium}">Dodaj aplikację do Obtainium</a> albo sprawdź wszystkie wersje na <a href="${links.releases}">stronie z wydaniami</a>. Możesz też włączyć opcję „Aktualizacje” w aplikacji HyperGesture – wtedy przy każdym uruchomieniu (maksymalnie raz dziennie) aplikacja sprawdzi na GitHub, czy pojawiła się nowa wersja.`,
    optional: "(opcjonalnie)",
    steps: [
      {
        title: "Pobierz plik APK",
        body: ["Kliknij „Pobierz” na swoim telefonie. Jeśli przeglądarka zapyta, zezwól na instalację nieznanych aplikacji, a potem otwórz plik <code>hypergesture.apk</code>."],
      },
      {
        title: "Omiń zabezpieczenia Play Protect",
        body: ["Aplikacji HyperGesture nie ma w Sklepie Play, więc Google jej wcześniej nie widziało. Możesz zobaczyć jeden z poniższych komunikatów."],
        dialogs: [
          { name: "Zalecane sprawdzenie aplikacji", action: "Kliknij aplikację „Scan”." },
          { name: "Wyślij aplikację do kontroli bezpieczeństwa", action: "Tym razem wybierz „Wyślij” albo „Nie wysyłaj”." },
          {
            name: "Aplikacja została zablokowana, żeby chronić twoje urządzenie",
            action:
              "Aplikacja jest dostępna w Brazylii, Indiach i na niektórych innych rynkach jako aplikacja z usługą ułatwień dostępu. Żeby ją zainstalować, wyłącz Play Protect. Otwórz Sklep Play, kliknij swoje zdjęcie profilowe, potem wybierz Play Protect, ikonę koła zębatego, a następnie wyłącz opcję „Skanuj aplikacje za pomocą Play Protect”. Zainstaluj HyperGesture, a potem włącz skanowanie z powrotem.",
          },
        ],
      },
      {
        title: "Zezwól na ustawienia z ograniczeniami",
        body: [
          "System Android blokuje dostęp do funkcji ułatwień dla aplikacji zainstalowanych z przeglądarki, dopóki tego nie zezwolisz. Najpierw spróbuj wykonać krok 4, żeby Android wyświetlił tę opcję.",
          `Następnie ${path("Ustawienia &gt; Aplikacje &gt; HyperGesture &gt; menu &gt; Zezwól na ustawienia z ograniczeniami")}`,
        ],
      },
      {
        title: "Włącz to",
        body: [path("Ustawienia &gt; Dostępność &gt; HyperGesture &gt; włącz"), "Uruchom HyperGesture. Na pierwszej karcie powinno być napisane „Gesty są włączone”. Spróbuj przesunąć palcem."],
      },
      {
        title: "W systemie HyperOS nie wyłączaj jej",
        body: ["Na liście ustawień kliknij „Autostart” i zezwól na to. Następnie kliknij „Informacje o aplikacji”, otwórz sekcję „Zasilanie” i wybierz opcję „Bez ograniczeń”, co pozwoli aplikacji działać w tle."],
      },
      {
        title: "Przełączaj się między aplikacjami",
        optional: true,
        body: ["Włącz przesuwanie w bok, kliknij „Zezwól” i zezwól na dostęp do funkcji użytkowania."],
      },
    ],
  },

  privacy: {
    title: "Polityka prywatności",
    strips: "Aplikacja wykrywa gesty tylko w wąskich paskach wzdłuż lewej, prawej i dolnej krawędzi ekranu.",
    claim: "Usługa gestów nigdy nie odczytuje zawartości ekranu ani tego, co wpisujesz, i nie wysyła żadnych danych z twojego telefonu.",
    body: [
      "Gesty wymagają włączenia usługi ułatwień dostępu, a to dość poważna sprawa. Ta aplikacja monitoruje tylko dotknięcia w wąskich paskach wzdłuż krawędzi ekranu i zamienia przesunięcie palcem w powrót, ekran główny, ostatnie aplikacje albo przejście do innej aplikacji.",
      "Gdy funkcja przełączania aplikacji jest włączona, aplikacja odczytuje, z jakich aplikacji korzystałeś w ciągu ostatnich sześciu godzin, a lista ta pozostaje w pamięci telefonu.",
      "Aplikacja łączy się z internetem tylko po to, żeby sprawdzić dostępność aktualizacji, a ta funkcja jest wyłączona, dopóki jej nie włączysz. Następnie aplikacja sprawdza najnowszą wersję za pomocą API Releases serwisu GitHub, maksymalnie raz dziennie, gdy ją otworzysz. Uprawnienia INTERNET i REQUEST_INSTALL_PACKAGES są potrzebne wyłącznie do tej kontroli i do zainstalowania proponowanej aktualizacji.",
      "Tak jak aplikacja, ta strona działa bez reklam, modułów śledzących i konta.",
      `Kod jest udostępniony na licencji GPL-3.0, a każda wersja jest tworzona na jego podstawie. <a href="${links.repo}">Zapoznaj się z kodem źródłowym</a>.`,
    ],
  },

  footer: {
    blurb: `Bezpłatna i open source, stworzona wspólnie z <a href="${links.contributors}">jej współtwórcami</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Projekt",
    source: "Kod źródłowy",
    releases: "Wersje",
    report: "Zgłoś problem",
    license: "Licencja GPL-3.0-or-later. Na tej stronie nie ma żadnych trackerów.",
    trademarks:
      "Xiaomi, HyperOS i MIUI to znaki towarowe firmy Xiaomi. HyperGesture nie jest powiązany z firmą Xiaomi. Android to znak towarowy firmy Google LLC.",
    machine: `Tłumaczenie wykonane za pomocą DeepL. Zapraszamy native speakerów do sprawdzenia tekstu i wniesienia swojego wkładu.`,
  },

  notFound: {
    title: "Nie znaleziono strony",
    body: "Ta strona nie istnieje.",
    back: "Przejdź do strony głównej HyperGesture",
  },
};
