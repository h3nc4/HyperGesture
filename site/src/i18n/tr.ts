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

export const tr: Strings = {
  lang: "tr",
  dir: "ltr",
  locale: "tr-TR",
  home: "/tr/",
  title: "HyperGesture: Herhangi bir başlatıcıyla kullanılabilen, HyperOS için hareketle gezinme özelliği",
  description:
    "Nova, Niagara, Lawnchair veya başka herhangi bir başlatıcı kullandığınızda HyperOS'a Geri, Ana Sayfa ve Son Kullanılanlar hareketlerini geri getiren ücretsiz, açık kaynaklı uygulama. Root, ADB veya bilgisayar gerektirmeden çalışır.",
  skip: "İçeriğe atla",
  brandLabel: "HyperGesture ana sayfası",
  nav: { label: "Bölümler", install: "Yükle", privacy: "Gizlilik", github: "GitHub" },
  language: { label: "Dil", current: "Türkçe" },

  hero: {
    title: "Sizin başlatıcınız, sizin hareketleriniz",
    lede: "HyperOS, başlatıcıyı değiştirdiğinizde hareketleri devre dışı bırakır. HyperGesture, root, ADB veya bilgisayar gerektirmeden bu hareketleri geri getirir.",
    download: "APK'yi indirin",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "tr-TR")}, Android ${facts.minAndroid}+`,
    howTo: "Nasıl kurulur?",
    qrLabel: "APK dosyasını indiren QR kodu",
    qrText: "Bilgisayarda mısınız? Telefonunuzun kamerasıyla tarayarak indirme sayfasını açın.",
    caption: "Yana kaydırma hareketi, HyperOS'un kendi \"Geri\" düğmesiyle aynı koyu renkli çıkıntıyı ve oku gösterir.",
  },

  gestures: [
    { name: "Geri", how: "Sol veya sağ kenardan içeriye doğru kaydırın" },
    { name: "Ana Sayfa", how: "Alt kenardan yukarı doğru kaydırın" },
    { name: "Son kullanılan uygulamalar", how: "Alttan yukarı doğru kaydırın ve basılı tutun" },
    { name: "Önceki uygulama", how: "Alt kenar boyunca sağa kaydırın" },
    { name: "Sonraki uygulama", how: "Alt kenar boyunca sola kaydırın" },
    { name: "Arama için daire çiz", how: "Alt kenarın ortasına dokunup basılı tutun; varsayılan asistan olarak Google kullanılır." },
    { name: "Yatay modda ana ekran", how: "İlk yukarı kaydırma hareketinde bir hap simgesi görünür; 2 saniye içinde yapılan ikinci kaydırma hareketi ise Ana Ekran'a götürür." },
  ],

  facts: {
    version: "Sürüm",
    size: "Boyut",
    needs: "Gereksinimler",
    needsValue: `Android ${facts.minAndroid} veya daha yeni sürümler`,
    license: "Lisans",
    licenseValue: "Ücretsiz, GPL-3.0-or-later",
    cert: "SHA-256 imza sertifikası",
    affiliation: "Bağlantı",
    affiliationValue: `Xiaomi ile herhangi bir bağlantısı yoktur. <a href="${links.repo}">Kaynak: GitHub</a>`,
  },

  why: {
    title: "HyperOS, hareketlerinizi devre dışı bırakmıştı. Bu uygulama ise bunları yeniden etkinleştirir.",
    big: "HyperOS, tam ekran hareketlerini stok başlatıcıya bağlar. Nova, Niagara veya Lawnchair'a geçtiğinizde telefon sizi tekrar üç düğmeli moduna geri döndürür.",
    body: `HyperGesture, hareketleri geri getiren ücretsiz, açık kaynaklı bir uygulamadır. Root, ADB, Shizuku veya bilgisayar gerektirmeden çalışır ve Android ${facts.minAndroid} veya daha yeni sürümleri yüklü herhangi bir telefonda da çalışır.`,
    limitsTitle: "Yapamadığı şeyler",
    limits:
      "HyperOS'un kendi hareketle gezinme özelliğini etkinleştiremez; bunu yalnızca sistem yapabilir. Gezinme ayarlarını açarak üç düğmeli çubuğu gizlemenizi sağlar. HyperOS, yeniden başlatmanın ardından gezinme modunu sıfırlarsa, uygulama bunu gösterir ancak eski haline geri döndüremez.",
  },

  moves: {
    title: "HyperOS için Geri, Ana Sayfa ve Son Kullanılanlar hareketleri",
    optional: "Uygulama değiştirme özelliğini etkinleştir",
    circle: "\"Circle to Search\" özelliğini etkinleştirin",
    note: "Parmağınızı kaldırmadan önce geri çekerseniz hiçbir şey olmaz. Her türlü mesafe ve gecikme, Hareket ayarlarından ayarlanabilir.",
  },

  install: {
    title: "Yükle",
    intro: "HyperGesture, Play Store'da bulunmadığından, Android ilk kez yükleme sırasında birkaç ek soru sorar. İşlem yaklaşık beş dakika sürer.",
    more: `Otomatik güncellemeleri mi tercih ediyorsunuz? <a href="${links.obtainium}">Uygulamayı Obtainium'a ekleyin </a>veya <a href="${links.releases}">sürümler </a>sayfasında tüm sürümleri inceleyin. Ya da HyperGesture içindeki Güncellemeler seçeneğini etkinleştirin; uygulama açıldığında, en fazla günde bir kez GitHub'da yeni bir sürüm olup olmadığını kontrol eder.`,
    optional: "(isteğe bağlı)",
    steps: [
      {
        title: "APK'yi indirin",
        body: ["Telefonunuzda \"İndir\"e dokunun. Tarayıcınız sorarsa, bilinmeyen uygulamaların yüklenmesine izin verin, ardından <code>hypergesture.apk</code> dosyasını açın."],
      },
      {
        title: "Play Protect'i aşın",
        body: ["HyperGesture, Play Store'da bulunmadığından Google tarafından daha önce görülmemiştir. Aşağıdakilerden birini görebilirsiniz."],
        dialogs: [
          { name: "Uygulamanın taranması önerilir", action: "\"Scan\" uygulamasına dokunun." },
          { name: "Uygulamayı güvenlik kontrolü için gönderin", action: "Bu sefer \"Gönder\" veya \"Gönderme\" seçeneğine dokunun." },
          {
            name: "Cihazınızı korumak için uygulama engellendi",
            action:
              "Brezilya, Hindistan ve erişilebilirlik hizmeti sunan uygulamaların bulunduğu diğer bazı pazarlarda gösterilir. Yükleme için Play Protect'i kapatın. Play Store'u açın, profil resminize dokunun, ardından Play Protect'e, ayarlar dişli simgesine dokunun ve \"Play Protect ile uygulamaları tara\" seçeneğini kapatın. HyperGesture'ı yükleyin, ardından taramayı tekrar açın.",
          },
        ],
      },
      {
        title: "Kısıtlı ayarlara izin ver",
        body: [
          "Android, siz izin verene kadar tarayıcıdan yüklenen uygulamaların erişilebilirlik özelliklerine erişimini engeller. Android'in bu seçeneği göstermesi için önce 4. adımı deneyin.",
          `Sonra ${path("Ayarlar &gt; Uygulamalar &gt; HyperGesture &gt; menü &gt; Kısıtlı ayarlara izin ver")}`,
        ],
      },
      {
        title: "Etkinleştir",
        body: [path("Ayarlar &gt; Erişilebilirlik &gt; HyperGesture &gt; açık"), "HyperGesture'ı açın. İlk kartta \"Hareketler açık\" yazmalıdır. Bir kaydırma hareketi deneyin."],
      },
      {
        title: "HyperOS'ta uygulamayı çalışır durumda tutun",
        body: ["Ayarlar listesinde \"Otomatik Başlat\" seçeneğine dokunun ve izin verin. Ardından \"Uygulama Bilgisi\"ne dokunun, \"Güç\" seçeneğini açın ve uygulamanın arka planda çalışmasına izin veren \"Kısıtlama yok\" seçeneğini seçin."],
      },
      {
        title: "Uygulamalar arasında geçiş yap",
        optional: true,
        body: ["Yanlara kaydırma özelliğini etkinleştirin, \"İzin Ver\"e dokunun ve \"Kullanım\" erişimine izin verin."],
      },
    ],
  },

  privacy: {
    title: "Gizlilik",
    strips: "Sadece sol, sağ ve alt kenarlar boyunca ince şeritler halinde ses algılar.",
    claim: "Hareket hizmeti, ekranınızı veya yazdıklarınızı asla okumaz ve telefonunuzdan dışarıya hiçbir bilgi göndermez.",
    body: [
      "Hareketlerin çalışması için bir erişilebilirlik hizmeti gerekir; bu, izin verilmesi gereken oldukça kapsamlı bir özelliktir. Bu uygulama yalnızca ekran kenarları boyunca ince şeritler halinde dokunmaları izler ve kaydırma hareketini Geri, Ana Sayfa, Son Kullanılanlar veya başka bir uygulamaya geçişe dönüştürür.",
      "Uygulama geçişi özelliği etkinleştirildiğinde, son altı saat içinde hangi uygulamaları kullandığınızı okur ve bu liste telefonunuzun belleğinde saklanır.",
      "Uygulama, yalnızca güncelleme kontrolü için çevrimiçi olur ve bu özellik, siz etkinleştirene kadar kapalıdır. Ardından, uygulamayı her açtığınızda en fazla günde bir kez GitHub'ın Releases API'sinden en son sürümü sorgular. INTERNET ve REQUEST_INSTALL_PACKAGES izinleri, yalnızca bu kontrol ve yüklemeniz için sunulan güncelleme amacıyla kullanılır.",
      "Uygulama gibi, bu web sitesi de reklamlar, izleme araçları veya hesap gerektirmeden çalışır.",
      `Kod, GPL-3.0 lisansı altında herkese açıktır ve her sürüm bu koddan derlenir. <a href="${links.repo}">Kaynak kodunu okuyun</a>.`,
    ],
  },

  footer: {
    blurb: `Ücretsiz ve açık kaynaklıdır; <a href="${links.contributors}">katkıda bulunanlarla</a> birlikte geliştirilmiştir. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Proje",
    source: "Kaynak kodu",
    releases: "Sürümler",
    report: "Bir sorunu bildir",
    license: "GPL-3.0-or-later lisansı. Bu sitede izleme araçları bulunmamaktadır.",
    trademarks:
      "Xiaomi, HyperOS ve MIUI, Xiaomi'in ticari markalarıdır. HyperGesture, Xiaomi ile herhangi bir bağlantısı bulunmamaktadır. Android, Google LLC'nin ticari markasıdır.",
    machine: `DeepL ile çevrilmiştir. Ana dili İngilizce olan kullanıcıların çeviriyi gözden geçirip katkıda bulunmaları memnuniyetle karşılanır.`,
  },

  notFound: {
    title: "Sayfa bulunamadı",
    body: "Bu sayfa mevcut değil.",
    back: "HyperGesture ana sayfasına git",
  },
};
