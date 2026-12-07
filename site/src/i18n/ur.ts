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

export const ur: Strings = {
  lang: "ur",
  dir: "rtl",
  locale: "ur-PK",
  home: "/ur/",
  title: "HyperGesture: HyperOS کے لیے اشاروں پر مبنی نیویگیشن، کسی بھی لانچر کے ساتھ",
  description:
    "ایک مفت، اوپن سورس ایپ جو Back، Home اور Recents جیسٹرز کو واپس HyperOS میں لاتی ہے جب آپ Nova، Niagara، Lawnchair یا کسی بھی دوسرے لانچر کا استعمال کرتے ہیں۔ یہ روٹ، ADB یا کمپیوٹر کے بغیر کام کرتی ہے۔",
  skip: "مواد پر جائیں",
  brandLabel: "HyperGesture ہوم",
  nav: { label: "سیکشنز", install: "انسٹال کریں", privacy: "رازداری", github: "GitHub" },
  language: { label: "زبان", current: "اردو" },

  hero: {
    title: "آپ کا لانچر، آپ کے اشارے",
    lede: "HyperOS جب آپ لانچر تبدیل کرتے ہیں تو اشاروں کو ختم کر دیتا ہے۔ HyperGesture انہیں روٹ، ADB یا کمپیوٹر کے بغیر واپس لاتا ہے۔",
    download: "APK ڈاؤن لوڈ کریں",
    downloadFacts: `v${facts.version}، ${formatSize(facts.apkBytes, "ur-PK")}، Android ${facts.minAndroid}+`,
    howTo: "کیسے انسٹال کریں",
    qrLabel: "QR کوڈ جو APK ڈاؤن لوڈ کھولتا ہے",
    qrText: "کمپیوٹر پر ہیں؟ ڈاؤن لوڈ کھولنے کے لیے اپنے فون کے کیمرے سے اسکین کریں۔",
    caption: "ایک سائیڈ سویپ HyperOS کے اپنے بیک بٹن جیسا ہی سیاہ ابھار اور تیر دکھاتا ہے۔",
  },

  gestures: [
    { name: "واپس", how: "بائیں یا دائیں کنارے سے سوائپ کریں" },
    { name: "ہوم", how: "نیچے کے کنارے سے اوپر سوائپ کریں" },
    { name: "حالیہ ایپس", how: "نیچے سے اوپر سوائپ کریں اور دبائے رکھیں" },
    { name: "پچھلی ایپ", how: "نیچے والے کنارے کے ساتھ دائیں جانب سوائپ کریں" },
    { name: "اگلی ایپ", how: "نیچے کے کنارے سے بائیں جانب سوائپ کریں" },
    { name: "سرکل ٹو سرچ", how: "نیچے کے کنارے کے درمیان والے حصے کو ٹچ اور ہولڈ کریں، گوگل بطور ڈیفالٹ اسسٹنٹ" },
    { name: "لینڈسکیپ میں ہوم", how: "پہلی اوپر کی طرف سوائپ ایک گولیاں نما آئیکن دکھاتی ہے، اور دو سیکنڈ کے اندر دوسری سوائپ ہوم پر لے جاتی ہے۔" },
  ],

  facts: {
    version: "ورژن",
    size: "سائز",
    needs: "ضروریات",
    needsValue: `Android ${facts.minAndroid} یا اس سے نیا`,
    license: "لائسنس",
    licenseValue: "مفت، GPL-3.0-or-later",
    cert: "دستخطی سرٹیفکیٹ SHA-256",
    affiliation: "وابستگی",
    affiliationValue: `Xiaomi سے وابستہ نہیں۔ <a href="${links.repo}">ماخذ GitHub پر</a>۔`,
  },

  why: {
    title: "HyperOS نے آپ کے اشارے بند کر دیے تھے۔ یہ انہیں دوبارہ آن کر دیتا ہے۔",
    big: "HyperOS فل اسکرین اشاروں کو اسٹاک لانچر سے منسلک کرتا ہے۔ Nova، Niagara یا Lawnchair پر سوئچ کریں اور فون آپ کو تین بٹنوں پر واپس لے آتا ہے۔",
    body: `HyperGesture ایک مفت، اوپن سورس ایپ ہے جو اشاروں کو واپس لاتی ہے۔ یہ روٹ، ADB، Shizuku یا کمپیوٹر کے بغیر کام کرتی ہے، اور یہ Android ${facts.minAndroid} یا اس سے نئے ورژن والے کسی بھی فون پر بھی کام کرتی ہے۔`,
    limitsTitle: "جو یہ نہیں کر سکتا",
    limits:
      "یہ HyperOS کے اپنے اشارتی نیویگیشن کو آن نہیں کر سکتا، صرف سسٹم ہی ایسا کر سکتا ہے۔ یہ نیویگیشن سیٹنگز کھول سکتا ہے تاکہ آپ تین بٹن والی بار کو چھپا سکیں۔ اگر HyperOS ریبوٹ کے بعد نیویگیشن موڈ کو ری سیٹ کر دے تو ایپ اسے دکھا تو سکتی ہے لیکن واپس تبدیل نہیں کر سکتی۔",
  },

  moves: {
    title: "HyperOS کے لیے بیک، ہوم اور حالیہ جیسٹرز",
    optional: "ایپ سوئچنگ آن کریں",
    circle: "سرکل ٹو سرچ آن کریں",
    note: "اٹھانے سے پہلے انگلی کو پیچھے کی طرف کھینچیں، تو کچھ نہیں ہوتا۔ ہر فاصلہ اور تاخیر اشاروں کی ترتیبات میں ایڈجسٹ کی جا سکتی ہے۔",
  },

  install: {
    title: "انسٹال کریں",
    intro: "HyperGesture پلے اسٹور پر دستیاب نہیں ہے، اس لیے اینڈرائیڈ پہلی بار چند اضافی سوالات پوچھتا ہے۔ اس میں تقریباً پانچ منٹ لگتے ہیں۔",
    more: `کیا آپ خودکار اپ ڈیٹس کو ترجیح دیتے ہیں؟ <a href="${links.obtainium}">اسے Obtainium میں شامل کریں</a>، یا <a href="${links.releases}">ریلیزز صفحے</a> پر ہر بلڈ دیکھیں۔ یا HyperGesture میں اپ ڈیٹس آن کریں، اور یہ زیادہ سے زیادہ روزانہ ایک بار جب آپ اسے کھولیں گے تو نئی ریلیز کے لیے GitHub چیک کرے گا۔`,
    optional: "(اختیاری)",
    steps: [
      {
        title: "APK ڈاؤن لوڈ کریں",
        body: ["اپنے فون پر ڈاؤن لوڈ پر ٹیپ کریں۔ اگر آپ کا براؤزر پوچھے تو اسے نامعلوم ایپس انسٹال کرنے کی اجازت دیں، پھر <code>hypergesture.apk</code> کھولیں۔"],
      },
      {
        title: "Play Protect کو نظر انداز کریں",
        body: ["HyperGesture پلے اسٹور پر دستیاب نہیں ہے، اس لیے گوگل نے اسے پہلے نہیں دیکھا۔ آپ کو ان میں سے کوئی ایک نظر آ سکتا ہے۔"],
        dialogs: [
          { name: "ایپ اسکین کی سفارش کی جاتی ہے", action: "ایپ اسکین پر ٹیپ کریں۔" },
          { name: "ایپ کو سیکیورٹی چیک کے لیے بھیجیں", action: "اس بار بھیجیں یا بھیجیں نہیں پر ٹیپ کریں۔" },
          {
            name: "آپ کے آلے کی حفاظت کے لیے ایپ بلاک کر دی گئی ہے",
            action:
              "ایکسیسِبِلٹی سروس والی ایپس کے لیے برازیل، بھارت اور چند دیگر مارکیٹس میں دکھائی جاتی ہے۔ انسٹال کرنے کے لیے Play Protect بند کریں۔ Play Store کھولیں، اپنی پروفائل تصویر پر ٹیپ کریں، پھر Play Protect، سیٹنگز گیئر پر ٹیپ کریں، اور 'Scan apps with Play Protect' بند کریں۔HyperGesture انسٹال کریں، پھر اسکین دوبارہ آن کریں۔",
          },
        ],
      },
      {
        title: "محدود شدہ ترتیبات کی اجازت دیں",
        body: [
          "اینڈرائیڈ براؤزر سے انسٹال کی گئی ایپس کے لیے رسائی کو تب تک بلاک کرتا ہے جب تک آپ اجازت نہ دیں۔ پہلے مرحلہ 4 آزمائیں تاکہ اینڈرائیڈ آپشن دکھائے۔",
          `پھر ${path("سیٹنگز &gt; ایپس &gt; HyperGesture &gt; مینو &gt; محدود ترتیبات کی اجازت")}`,
        ],
      },
      {
        title: "اسے آن کریں",
        body: [path("سیٹنگز &gt; رسائی &gt; HyperGesture &gt; آن"), "HyperGesture کھولیں۔ پہلے کارڈ پر لکھا ہونا چاہیے: \"جسٹرز آن ہیں۔\" ایک سوائپ آزمائیں۔"],
      },
      {
        title: "HyperOS پر اسے چلتا رکھیں",
        body: ["سیٹ اپ کی فہرست میں Autostart پر ٹیپ کریں اور اجازت دیں۔ پھر App info پر ٹیپ کریں، Power کو آن کریں اور No restrictions منتخب کریں، جس سے یہ بیک گراؤنڈ میں چل سکتی ہے۔"],
      },
      {
        title: "ایپس تبدیل کریں",
        optional: true,
        body: ["سائیڈ ویز سوائپ آن کریں، 'اجازت دیں' پر ٹیپ کریں اور استعمال تک رسائی کی اجازت دیں۔"],
      },
    ],
  },

  privacy: {
    title: "رازداری",
    strips: "یہ صرف بائیں، دائیں اور نچلے کناروں کے باریک پٹیوں میں سنتا ہے۔",
    claim: "یہ اشاروں کی سروس آپ کی اسکرین یا آپ کی ٹائپنگ کبھی نہیں پڑھتی، اور یہ آپ کے فون سے کچھ بھی باہر نہیں بھیجتی۔",
    body: [
      " اشاروں کے لیے ایک رسائی سروس درکار ہوتی ہے، جو ایک طاقتور اجازت ہے۔ یہ صرف اسکرین کے کناروں پر باریک پٹیوں میں ٹچز کو دیکھتی ہے اور سوائپ کو بیک، ہوم، حالیہ یا کسی دوسری ایپ میں سوئچ میں تبدیل کر دیتی ہے۔",
      "ایپ کے فعال ہونے پر یہ پڑھتی ہے کہ آپ نے پچھلے چھ گھنٹوں میں کون سی ایپس استعمال کیں، اور وہ فہرست آپ کے فون کی میموری میں رہتی ہے۔",
      "یہ ایپ صرف اپ ڈیٹ چیک کے لیے آن لائن جاتی ہے، جو آپ کے آن کرنے تک بند رہتی ہے۔ پھر یہ ایپ ہر بار کھلنے پر زیادہ سے زیادہ ایک بار GitHub کی Releases API سے تازہ ترین ریلیز کی معلومات طلب کرتی ہے۔ INTERNET اور REQUEST_INSTALL_PACKAGES کی اجازتیں صرف اسی چیک اور پیش کی جانے والی اپ ڈیٹ کے لیے ہیں۔",
      "ایپ کی طرح، یہ ویب سائٹ بغیر اشتہارات، ٹریکر یا اکاؤنٹ کے کام کرتی ہے۔",
      `کوڈ GPL-3.0 کے تحت عوامی ہے، اور ہر ریلیز اسی سے بنائی جاتی ہے۔ <a href="${links.repo}">ماخذ کوڈ پڑھ</a>یں۔`,
    ],
  },

  footer: {
    blurb: `مفت اور اوپن سورس، <a href="${links.contributors}">اپنے شراکت داروں</a> کے ساتھ تیار کردہ۔ <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "پروجیکٹ",
    source: "ماخذ کوڈ",
    releases: "ریلیزز",
    report: "مسئلے کی اطلاع دیں",
    license: "لائسنسGPL-3.0-or-later۔ اس سائٹ پر کوئی ٹریکر نہیں ہے۔",
    trademarks:
      "Xiaomi، HyperOS اور MIUI Xiaomi کے ٹریڈ مارکس ہیں۔ HyperGesture کا Xiaomi سے کوئی تعلق نہیں ہے۔ Android Google LLC کا ٹریڈ مارک ہے۔",
    machine: `DeepL کے ذریعے ترجمہ کیا گیا۔ مادری زبان بولنے والے اس کا جائزہ لینے اور تعاون کرنے کے لیے خوش آمدید ہیں۔`,
  },

  notFound: {
    title: "صفحہ نہیں ملا",
    body: "یہ صفحہ موجود نہیں ہے۔",
    back: "HyperGesture کے ہوم پیج پر جائیں۔",
  },
};
