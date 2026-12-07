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

export const hi: Strings = {
  lang: "hi",
  dir: "ltr",
  locale: "hi-IN",
  home: "/hi/",
  title: "HyperGesture: किसी भी लॉन्चर के साथ HyperOS के लिए जेस्चर नेविगेशन",
  description:
    "मुफ्त, ओपन-सोर्स ऐप जो जब आप Nova, Niagara, Lawnchair या किसी अन्य लॉन्चर का उपयोग करते हैं, तो बैक, होम और हालिया जेस्चर को HyperOS में वापस लाता है। यह रूट, ADB या कंप्यूटर के बिना काम करता है।",
  skip: "सामग्री पर जाएँ",
  brandLabel: "HyperGesture होम",
  nav: { label: "अनुभाग", install: "इंस्टॉल करें", privacy: "गोपनीयता", github: "GitHub" },
  language: { label: "भाषा", current: "हिन्दी" },

  hero: {
    title: "आपका लॉन्चर, आपके इशारे",
    lede: "HyperOS जब आप लॉन्चर बदलते हैं तो जेस्चर हटा देता है। HyperGesture उन्हें रूट, ADB या कंप्यूटर के बिना वापस लाता है।",
    download: "APKडाउनलोड करें",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "hi-IN")}, Android ${facts.minAndroid}+`,
    howTo: "कैसे स्थापित करें",
    qrLabel: "QR कोड जो APK डाउनलोड खोलता है",
    qrText: "कंप्यूटर पर हैं? डाउनलोड खोलने के लिए अपने फोन के कैमरे से स्कैन करें।",
    caption: "एक साइड स्वाइप HyperOS के अपने बैक की तरह ही वही डार्क उभार और तीर दिखाता है।",
  },

  gestures: [
    { name: "वापस", how: "बाएँ या दाएँ किनारे से स्वाइप करें" },
    { name: "होम", how: "नीचे की किनारी से ऊपर स्वाइप करें" },
    { name: "हाल की ऐप्स", how: "नीचे से ऊपर स्वाइप करें और दबाए रखें" },
    { name: "पिछली ऐप", how: "नीचे की किनारी पर दाईं ओर स्वाइप करें" },
    { name: "अगला ऐप", how: "नीचे की किनारी पर बाएँ स्वाइप करें" },
    { name: "सर्कल टू सर्च", how: "निचले किनारे के बीच में टच करके होल्ड करें, डिफ़ॉल्ट असिस्टेंट के रूप में गूगल" },
    { name: "लैंडस्केप में होम", how: "पहला ऊपर स्वाइप एक पिल दिखाता है, और 2 सेकंड के भीतर दूसरा स्वाइप होम पर जाता है" },
  ],

  facts: {
    version: "संस्करण",
    size: "आकार",
    needs: "आवश्यकताएँ",
    needsValue: `एंड्रॉइड ${facts.minAndroid} या नया`,
    license: "लाइसेंस",
    licenseValue: "नि:शुल्क, GPL-3.0-or-later",
    cert: "हस्ताक्षर प्रमाणपत्रSHA-256",
    affiliation: "एफिलिएशन",
    affiliationValue: `Xiaomi से संबद्ध नहीं। <a href="${links.repo}">स्रोत GitHub पर</a>।`,
  },

  why: {
    title: "HyperOS ने आपके जेस्चर बंद कर दिए। यह उन्हें वापस चालू कर देता है।",
    big: "HyperOS पूर्ण-स्क्रीन जेस्चर को स्टॉक लॉन्चर से जोड़ता है। Nova, Niagara या Lawnchair पर स्विच करें और फोन आपको तीन बटनों पर वापस ले आता है।",
    body: `HyperGesture एक मुफ्त, ओपन-सोर्स ऐप है जो जेस्चर को वापस लाता है। यह रूट, ADB, Shizuku या कंप्यूटर के बिना काम करता है, और यह Android ${facts.minAndroid} या उससे नए संस्करण वाले किसी भी फोन पर भी काम करता है।`,
    limitsTitle: "यह क्या नहीं कर सकता",
    limits:
      "यह HyperOS के अपने जेस्चर नेविगेशन को चालू नहीं कर सकता, ऐसा करने की अनुमति केवल सिस्टम को ही है। यह नेविगेशन सेटिंग्स खोल सकता है ताकि आप तीन-बटन बार को छिपा सकें। यदि HyperOS पुनरारंभ के बाद नेविगेशन मोड को रीसेट करता है, तो ऐप इसे दिखाता है लेकिन इसे वापस नहीं बदल सकता।",
  },

  moves: {
    title: "HyperOSके लिए बैक, होम और हालिया जेस्चर",
    optional: "ऐप स्विचिंग चालू करें",
    circle: "सर्कल टू सर्च चालू करें",
    note: "उठाने से पहले अपनी उंगली पीछे खींचें और कुछ नहीं होता। सभी दूरी और विलंब जेस्चर सेटिंग्स में समायोज्य हैं।",
  },

  install: {
    title: "इंस्टॉल करें",
    intro: "HyperGesture Play Store पर नहीं है, इसलिए Android पहली बार कुछ अतिरिक्त प्रश्न पूछता है। इसमें लगभग पाँच मिनट लगते हैं।",
    more: `क्या आप स्वचालित अपडेट पसंद करते हैं? <a href="${links.obtainium}">इसे Obtainium में जोड़ें</a>, या <a href="${links.releases}">रिलीज़ पेज</a> पर हर बिल्ड देखें। या HyperGesture के अंदर अपडेट चालू करें, और यह जब आप इसे खोलते हैं, अधिकतम दिन में एक बार, एक नई रिलीज़ के लिए GitHub की जाँच करता है।`,
    optional: "(वैकल्पिक)",
    steps: [
      {
        title: "APK डाउनलोड करें",
        body: ["अपने फोन पर डाउनलोड पर टैप करें। यदि आपका ब्राउज़र पूछे, तो अज्ञात ऐप्स इंस्टॉल करने की अनुमति दें, फिर <code>hypergesture.apk</code> खोलें।"],
      },
      {
        title: "Play Protect को पार करें",
        body: ["HyperGesture Play Store पर नहीं है, इसलिए Google ने इसे पहले नहीं देखा है। आपको इनमें से कोई एक दिख सकता है।"],
        dialogs: [
          { name: "ऐप स्कैन की सिफारिश की जाती है", action: "Scan ऐप पर टैप करें।" },
          { name: "सुरक्षा जांच के लिए ऐप भेजें", action: "इस बार भेजें या न भेजें पर टैप करें।" },
          {
            name: "आपके डिवाइस की सुरक्षा के लिए ऐप अवरुद्ध है",
            action:
              "यह ब्राज़ील, भारत और कुछ अन्य बाज़ारों में एक्सेसिबिलिटी सेवा वाले ऐप्स के लिए दिखाया जाता है। इंस्टॉल करने के लिए Play Protect बंद करें। Play Store खोलें, अपनी प्रोफ़ाइल तस्वीर पर टैप करें, फिर Play Protect, सेटिंग्स गियर पर टैप करें, और 'Play Protect से ऐप्स स्कैन करें' बंद करें। HyperGesture इंस्टॉल करें, फिर स्कैन वापस चालू करें।",
          },
        ],
      },
      {
        title: "प्रतिबंधित सेटिंग्स की अनुमति दें",
        body: [
          "Android ब्राउज़र से इंस्टॉल की गई ऐप्स के लिए एक्सेसिबिलिटी एक्सेस तब तक ब्लॉक करता है जब तक आप इसे अनुमति नहीं देते। पहले चरण 4 आज़माएँ ताकि Android विकल्प दिखाए।",
          `फिर ${path("सेटिंग्स &gt; ऐप्स &gt; HyperGesture &gt; मेनू &gt; प्रतिबंधित सेटिंग्स की अनुमति दें")}`,
        ],
      },
      {
        title: "इसे चालू करें",
        body: [path("सेटिंग्स &gt; सुलभता &gt; HyperGesture &gt; चालू"), "HyperGesture खोलें। पहले कार्ड पर लिखा होना चाहिए: 'जेस्चर चालू हैं'। एक स्वाइप आज़माएँ।"],
      },
      {
        title: "HyperOS पर इसे चालू रखें",
        body: ["सेटअप सूची में Autostart पर टैप करें और अनुमति दें। फिर App info पर टैप करें, Power खोलें और No restrictions चुनें, जिससे यह बैकग्राउंड में चल सके।"],
      },
      {
        title: "ऐप्स स्विच करें",
        optional: true,
        body: ["साइड-स्वाइप चालू करें, 'अनुमति दें' पर टैप करें और उपयोग की अनुमति दें।"],
      },
    ],
  },

  privacy: {
    title: "गोपनीयता",
    strips: "यह केवल बाएँ, दाएँ और निचले किनारों पर पतली पट्टियों में सुनता है।",
    claim: "जेस्चर सेवा कभी भी आपकी स्क्रीन या आपके द्वारा टाइप की गई सामग्री को नहीं पढ़ती, और यह आपके फोन से कुछ भी बाहर नहीं भेजती।",
    body: [
      "जेस्चर के लिए एक्सेसिबिलिटी सर्विस की आवश्यकता होती है, जो एक शक्तिशाली अनुमति है। यह केवल स्क्रीन के किनारों पर पतली पट्टियों में स्पर्शों की निगरानी करता है और स्वाइप को बैक, होम, हालिया या किसी अन्य ऐप में स्विच में बदल देता है।",
      "ऐप चालू होने पर यह पढ़ता है कि आपने पिछले छह घंटों में कौन-कौन से ऐप्स इस्तेमाल किए, और वह सूची आपके फोन की मेमोरी में रहती है।",
      "यह ऐप केवल अपडेट की जाँच के लिए ऑनलाइन जाता है, जो तब तक बंद रहता है जब तक आप इसे चालू नहीं करते। फिर यह ऐप खोलने पर दिन में अधिकतम एक बार GitHub की Releases API से नवीनतम रिलीज़ की जानकारी मांगता है। INTERNET और REQUEST_INSTALL_PACKAGES अनुमतियाँ केवल उसी जाँच और उस अपडेट के लिए मौजूद हैं जिसे यह इंस्टॉल करने की पेशकश करता है।",
      "ऐप की तरह, यह वेबसाइट बिना विज्ञापनों, ट्रैकरों या खाते के काम करती है।",
      `कोड GPL-3.0 के तहत सार्वजनिक है, और हर रिलीज़ इसी से बनाई जाती है। <a href="${links.repo}">स्रोत पढ़ें</a>।`,
    ],
  },

  footer: {
    blurb: `नि:शुल्क और ओपन सोर्स, <a href="${links.contributors}">इसके योगदानकर्ताओं</a> के साथ निर्मित। <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "परियोजना",
    source: "स्रोत कोड",
    releases: "रिलीज़",
    report: "समस्या की रिपोर्ट करें",
    license: "लाइसेंसGPL-3.0-or-later। इस साइट पर कोई ट्रैकर नहीं हैं।",
    trademarks:
      "Xiaomi, HyperOS और MIUI Xiaomi के ट्रेडमार्क हैं। HyperGesture का Xiaomi से कोई संबंध नहीं है। Android Google LLC का ट्रेडमार्क है।",
    machine: `DeepL द्वारा अनुवादित। मूल भाषियों का समीक्षा करने और योगदान करने के लिए स्वागत है।`,
  },

  notFound: {
    title: "पृष्ठ नहीं मिला",
    body: "यह पृष्ठ मौजूद नहीं है।",
    back: "HyperGesture के होम पेज पर जाएँ",
  },
};
