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

export const ar: Strings = {
  lang: "ar",
  dir: "rtl",
  locale: "ar-AE",
  home: "/ar/",
  title: "HyperGesture: التنقل بالإيماءات لنظام HyperOS، مع أي مشغل",
  description:
    "تطبيق مجاني ومفتوح المصدر يعيد إيماءات «الرجوع» و«الشاشة الرئيسية» و«التطبيقات الأخيرة» إلى نظام HyperOS عند استخدام Nova أو Niagara أو Lawnchair أو أي مشغل آخر. يعمل دون الحاجة إلى حقوق الروت أو ADB أو جهاز كمبيوتر.",
  skip: "الانتقال إلى المحتوى",
  brandLabel: "الصفحة الرئيسية لـ HyperGesture",
  nav: { label: "الأقسام", install: "تثبيت", privacy: "الخصوصية", github: "GitHub" },
  language: { label: "اللغة", current: "العربية" },

  hero: {
    title: "مشغل التطبيقات الخاص بك، إيماءاتك",
    lede: "يتم إيقاف تشغيل الإيماءات في نظام HyperOS عند تغيير المشغل. يعيد تطبيق HyperGesture تشغيلها دون الحاجة إلى الوصول إلى الجذر أو ADB أو جهاز كمبيوتر.",
    download: "تنزيل ملف APK",
    downloadFacts: `${facts.version}، ${formatSize(facts.apkBytes, "ar-AE")}، أندرويد ${facts.minAndroid}+`,
    howTo: "كيفية التثبيت",
    qrLabel: "رمز QR يفتح رابط تنزيل ملف APK",
    qrText: "هل تستخدم جهاز كمبيوتر؟ امسح الرمز ضوئيًا بكاميرا هاتفك لفتح رابط التنزيل هناك.",
    caption: "يؤدي التمرير الجانبي إلى ظهور نفس الانتفاخ الداكن والسهم الموجودين في زر «الرجوع» الخاص بنظام HyperOS.",
  },

  gestures: [
    { name: "العودة", how: "مرر من الحافة اليسرى أو اليمنى" },
    { name: "الصفحة الرئيسية", how: "اسحب لأعلى من الحافة السفلية" },
    { name: "التطبيقات الحديثة", how: "اسحب لأعلى من الأسفل واستمر في السحب" },
    { name: "التطبيق السابق", how: "مرر إصبعك إلى اليمين على طول الحافة السفلية" },
    { name: "التطبيق التالي", how: "مرر إصبعك إلى اليسار على طول الحافة السفلية" },
    { name: "دائرة للبحث", how: "المس وسط الحافة السفلية واضغط باستمرار، مع تعيين Google كمساعد افتراضي" },
    { name: "الصفحة الرئيسية في الوضع الأفقي", how: "يؤدي التمرير الأول لأعلى إلى ظهور أيقونة على شكل حبة دواء، أما التمرير الثاني في غضون ثانيتين فيؤدي إلى العودة إلى الشاشة الرئيسية" },
  ],

  facts: {
    version: "الإصدار",
    size: "الحجم",
    needs: "المتطلبات",
    needsValue: `Android ${facts.minAndroid} أو أحدث`,
    license: "الترخيص",
    licenseValue: "مجاني، رخصة GPL-3.0-or-later",
    cert: "شهادة التوقيع SHA-256",
    affiliation: "الانتماء",
    affiliationValue: `لا علاقة له بشركة Xiaomi. <a href="${links.repo}">المصدر على GitHub</a>`,
  },

  why: {
    title: "لقد قام نظام HyperOS بإيقاف تشغيل الإيماءات. هذا التطبيق يعيد تشغيلها.",
    big: "يربط نظام HyperOS الإيماءات في وضع ملء الشاشة بمشغل التطبيقات الأصلي. وعند التبديل إلى Nova أو Niagara أو Lawnchair، يعيدك الهاتف إلى نظام الأزرار الثلاثة.",
    body: `HyperGesture هو تطبيق مجاني مفتوح المصدر يعيد ميزة التنقل بالإيماءات. يعمل دون الحاجة إلى حقوق الروت أو ADB أو Shizuku أو جهاز كمبيوتر، كما أنه يعمل على أي هاتف يعمل بنظام أندرويد ${facts.minAndroid} أو أحدث.`,
    limitsTitle: "ما لا يمكنه فعله",
    limits:
      "لا يمكن للتطبيق تشغيل ميزة التنقل بالإيماءات الخاصة بنظام HyperOS، حيث إن النظام وحده هو الذي يُسمح له بذلك. يمكنه فتح إعدادات التنقل حتى تتمكن من إخفاء شريط الأزرار الثلاثة. إذا أعاد نظام HyperOS ضبط وضع التنقل بعد إعادة التشغيل، فإن التطبيق يعرض ذلك ولكنه لا يستطيع إعادة تغييره.",
  },

  moves: {
    title: "إيماءات «الرجوع» و«الشاشة الرئيسية» و«التطبيقات الأخيرة» لنظام HyperOS",
    optional: "تشغيل ميزة التبديل بين التطبيقات",
    circle: "قم بتشغيل ميزة «Circle to Search»",
    note: "اسحب إصبعك للخلف قبل رفعه ولن يحدث شيء. يمكن ضبط كل المسافات والتأخيرات في إعدادات الإيماءات.",
  },

  install: {
    title: "تثبيت",
    intro: "تطبيق HyperGesture غير متوفر في متجر Play Store، لذا يطرح نظام أندرويد بعض الأسئلة الإضافية عند تثبيته لأول مرة. تستغرق العملية حوالي خمس دقائق.",
    more: `هل تفضل التحديثات التلقائية؟ <a href="${links.obtainium}">أضف التطبيق إلى Obtainium</a>، أو اطلع على كل إصدار في <a href="${links.releases}">صفحة الإصدارات</a>. أو قم بتفعيل خيار «التحديثات» داخل تطبيق HyperGesture، وسيقوم التطبيق بالتحقق من GitHub بحثًا عن إصدار جديد عند فتحه، بحد أقصى مرة واحدة يوميًا.`,
    optional: "(اختياري)",
    steps: [
      {
        title: "تنزيل ملف APK",
        body: ["انقر على «تنزيل» على هاتفك. إذا طلب منك المتصفح ذلك، فاسمح له بتثبيت التطبيقات غير المعروفة، ثم افتح ملف <code>hypergesture.apk</code>."],
      },
      {
        title: "تجاوز Play Protect",
        body: ["تطبيق HyperGesture غير متوفر في متجر Play Store، لذا لم يسبق لـ Google رؤيته من قبل. قد ترى أحد هذه الرسائل."],
        dialogs: [
          { name: "يُنصح بإجراء فحص للتطبيق", action: "انقر على تطبيق Scan." },
          { name: "إرسال التطبيق لإجراء فحص الأمان", action: "انقر على «إرسال» هذه المرة أو «عدم الإرسال»." },
          {
            name: "تم حظر التطبيق لحماية جهازك",
            action:
              "يظهر هذا الخيار في البرازيل والهند وبعض الأسواق الأخرى للتطبيقات التي تدعم خدمة إمكانية الوصول. قم بإيقاف تشغيل «Play Protect» لتتمكن من التثبيت. افتح متجر Play Store، وانقر على صورة ملفك الشخصي، ثم على «Play Protect»، ثم على رمز الترس للإعدادات، وقم بإيقاف تشغيل خيار «فحص التطبيقات باستخدام Play Protect». قم بتثبيت تطبيق HyperGesture، ثم أعد تشغيل خيار الفحص.",
          },
        ],
      },
      {
        title: "السماح بالإعدادات المقيدة",
        body: [
          "يحظر نظام أندرويد وصول التطبيقات المثبتة من المتصفح إلى ميزات إمكانية الوصول حتى تسمح بذلك. جرب الخطوة 4 أولاً حتى يعرض نظام أندرويد الخيار.",
          `ثم ${path("الإعدادات &gt; التطبيقات &gt; HyperGesture &gt; القائمة &gt; السماح بالإعدادات المقيدة")}`,
        ],
      },
      {
        title: "قم بتشغيله",
        body: [path("الإعدادات &gt; سهولة الاستخدام &gt; HyperGesture &gt; تشغيل"), "افتح تطبيق HyperGesture. يجب أن تظهر على البطاقة الأولى عبارة «الإيماءات قيد التشغيل». جرب التمرير."],
      },
      {
        title: "على نظام HyperOS، حافظ على تشغيله",
        body: ["في قائمة الإعدادات، انقر على «التشغيل التلقائي» وقم بالسماح به. ثم انقر على «معلومات التطبيق»، وافتح «الطاقة» واختر «بدون قيود»، مما يسمح له بالعمل في الخلفية."],
      },
      {
        title: "التبديل بين التطبيقات",
        optional: true,
        body: ["قم بتشغيل ميزة التمرير الجانبي، ثم انقر على «منح» واسمح بالوصول إلى «الاستخدام»."],
      },
    ],
  },

  privacy: {
    title: "الخصوصية",
    strips: "يستجيب فقط عند تمرير الإصبع على شرائط رفيعة على الحواف اليسرى واليمنى والسفلية.",
    claim: "لا تقرأ خدمة الإيماءات أبدًا ما يظهر على شاشتك أو ما تكتبه، ولا ترسل أي شيء من هاتفك.",
    body: [
      "تتطلب الإيماءات خدمة إمكانية الوصول، وهو أمر قوي يجب منحه. يقتصر هذا التطبيق على رصد اللمسات في شرائط رفيعة على طول حواف الشاشة، ويحول التمرير إلى «الرجوع» أو «الشاشة الرئيسية» أو «التطبيقات الأخيرة» أو التبديل إلى تطبيق آخر.",
      "عند تشغيل ميزة التبديل بين التطبيقات، يقوم التطبيق بقراءة التطبيقات التي استخدمتها خلال الساعات الست الماضية، وتبقى تلك القائمة مخزنة في ذاكرة هاتفك.",
      "لا يتصل التطبيق بالإنترنت إلا للتحقق من وجود تحديثات، وتكون هذه الميزة معطلة حتى تقوم بتفعيلها. بعد ذلك، يطلب التطبيق من واجهة برمجة تطبيقات الإصدارات (Releases API) الخاصة بـ GitHub أحدث إصدار، بحد أقصى مرة واحدة يوميًا عند فتح التطبيق. ولا تُستخدم أذونات INTERNET و REQUEST_INSTALL_PACKAGES إلا لهذا الغرض وللتحديث الذي يعرضه التطبيق للتثبيت.",
      "مثل التطبيق، يعمل هذا الموقع الإلكتروني بدون إعلانات أو أدوات تتبع أو حساب.",
      `الكود مفتوح المصدر بموجب رخصة GPL-3.0، ويتم بناء كل إصدار بناءً عليه. <a href="${links.repo}">اقرأ الكود المصدري</a>.`,
    ],
  },

  footer: {
    blurb: `مجاني ومفتوح المصدر، تم تطويره بمساهمة <a href="${links.contributors}">المساهمين فيه</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "المشروع",
    source: "كود المصدر",
    releases: "الإصدارات",
    report: "الإبلاغ عن مشكلة",
    license: "ترخيص GPL-3.0-or-later. لا توجد أدوات تتبع على هذا الموقع.",
    trademarks:
      "Xiaomi وHyperOS وMIUI هي علامات تجارية مملوكة لشركة Xiaomi. لا ترتبط HyperGesture بشركة Xiaomi. Android هي علامة تجارية مملوكة لشركة Google LLC.",
    machine: `تمت الترجمة باستخدام DeepL. نرحب بالمتحدثين الأصليين لمراجعة الترجمة والمساهمة فيها.`,
  },

  notFound: {
    title: "الصفحة غير موجودة",
    body: "هذه الصفحة غير موجودة.",
    back: "انتقل إلى الصفحة الرئيسية لـ HyperGesture",
  },
};
