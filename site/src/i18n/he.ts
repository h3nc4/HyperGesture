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

export const he: Strings = {
  lang: "he",
  dir: "rtl",
  locale: "he-IL",
  home: "/he/",
  title: "HyperGesture: ניווט באמצעות מחוות ל-HyperOS, עם כל משגר",
  description:
    "אפליקציה חינמית בקוד פתוח שמחזירה את מחוות \"חזרה\", \"בית\" ו\"פעולות אחרונות\" ל-HyperOS כשאתם משתמשים ב-Nova, Niagara, Lawnchair או כל משגר אחר. היא פועלת ללא גישה לרוט, ADB או מחשב.",
  skip: "דלג לתוכן",
  brandLabel: "דף הבית של HyperGesture",
  nav: { label: "סעיפים", install: "התקן", privacy: "פרטיות", github: "GitHub" },
  language: { label: "שפה", current: "עברית" },

  hero: {
    title: "המשגר שלך, המחוות שלך",
    lede: "HyperOS מבטל את תמיכת המחוות כאשר מחליפים את המשגר. HyperGesture מחזיר אותן ללא צורך ב-root, ADB או מחשב.",
    download: "הורדת קובץ ה-APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "he-IL")}, אנדרואיד ${facts.minAndroid}+`,
    howTo: "כיצד להתקין",
    qrLabel: "קוד QR לפתיחת הורדת ה-APK",
    qrText: "משתמשים במחשב? סרקו את הקוד עם מצלמת הטלפון כדי לפתוח את הקישור להורדה.",
    caption: "החלקה הצידה מציגה את אותה בליטה כהה וחץ כמו כפתור ה\"חזרה\" של HyperOS עצמה.",
  },

  gestures: [
    { name: "חזרה", how: "החלק פנימה מהקצה השמאלי או הימני" },
    { name: "דף הבית", how: "החלק כלפי מעלה מהקצה התחתון" },
    { name: "אפליקציות אחרונות", how: "החלק כלפי מעלה מהתחתית והחזק" },
    { name: "האפליקציה הקודמת", how: "החלק ימינה לאורך הקצה התחתון" },
    { name: "האפליקציה הבאה", how: "החלק שמאלה לאורך הקצה התחתון" },
    { name: "Circle to Search", how: "לחץ והחזק את מרכז הקצה התחתון, כאשר Google מוגדר כעוזר ברירת המחדל" },
    { name: "דף הבית במצב רוחבי", how: "בהחלקה הראשונה כלפי מעלה מוצגת גלולה, והחלקה שנייה תוך 2 שניות מעבירה למסך הבית" },
  ],

  facts: {
    version: "גרסה",
    size: "גודל",
    needs: "נדרש",
    needsValue: `Android ${facts.minAndroid} או גרסה חדשה יותר`,
    license: "רישיון",
    licenseValue: "חינמית, רישיון GPL-3.0-or-later",
    cert: "תעודת חתימה SHA-256",
    affiliation: "שייכות",
    affiliationValue: `אין קשר ל-Xiaomi. <a href="${links.repo}">המקור ב-GitHub</a>`,
  },

  why: {
    title: "HyperOS כיבה את מחוות המשתמש שלכם. האפליקציה הזו מפעילה אותן מחדש.",
    big: "HyperOS מקשר מחוות במסך מלא למפעיל המובנה. אם תעברו ל-Nova, Niagara או Lawnchair, הטלפון יחזיר אתכם למצב של שלושה כפתורים.",
    body: `HyperGesture היא אפליקציה חינמית בקוד פתוח שמחזירה את תכונת הניווט באמצעות מחוות. היא פועלת ללא צורך ב-root, ADB, Shizuku או מחשב, והיא תואמת לכל טלפון עם מערכת ההפעלה אנדרואיד ${facts.minAndroid} או גרסה חדשה יותר.`,
    limitsTitle: "מה האפליקציה לא יכולה לעשות",
    limits:
      "האפליקציה אינה יכולה להפעיל את הניווט באמצעות מחוות של HyperOS עצמה; רק המערכת רשאית לעשות זאת. היא יכולה לפתוח את הגדרות הניווט כדי שתוכלו להסתיר את שורת שלושת הכפתורים. אם HyperOS מאפסת את מצב הניווט לאחר אתחול מחדש, האפליקציה מציגה זאת אך אינה יכולה לשנות זאת בחזרה.",
  },

  moves: {
    title: "מחוות \"חזרה\", \"דף הבית\" ו\"פעולות אחרונות\" עבור HyperOS",
    optional: "הפעל מעבר בין אפליקציות",
    circle: "הפעל את \"Circle to Search\"",
    note: "משוך את האצבע לאחור לפני הרמתה, ולא יקרה דבר. ניתן לכוונן כל מרחק ועיכוב בהגדרות המחוות.",
  },

  install: {
    title: "התקן",
    intro: "HyperGesture אינה זמינה ב-Play Store, ולכן מערכת ההפעלה אנדרואיד מציגה מספר שאלות נוספות בפעם הראשונה. התהליך אורך כ-5 דקות.",
    more: `מעדיפים עדכונים אוטומטיים? <a href="${links.obtainium}">הוסיפו את האפליקציה ל-Obtainium</a>, או צפו בכל הגרסאות בדף <a href="${links.releases}">המהדורות</a>. לחלופין, הפעילו את האפשרות "עדכונים" בתוך HyperGesture, והאפליקציה תבדוק ב-GitHub אם יש גרסה חדשה כשאתם פותחים אותה, פעם ביום לכל היותר.`,
    optional: "(אופציונלי)",
    steps: [
      {
        title: "הורד את קובץ ה-APK",
        body: ["לחצו על \"הורד\" בטלפון שלכם. אם הדפדפן מבקש אישור, אפשרו לו להתקין אפליקציות לא מוכרות, ולאחר מכן פתחו את הקובץ <code>hypergesture.apk</code>."],
      },
      {
        title: "עקוף את Play Protect",
        body: ["HyperGesture אינה מופיעה ב-Play Store, ולכן גוגל לא ראתה אותה בעבר. ייתכן שתראה את אחת מהאפשרויות הבאות."],
        dialogs: [
          { name: "מומלץ לבצע סריקת האפליקציה", action: "הקש על האפליקציה \"Scan\"." },
          { name: "שלח את האפליקציה לבדיקת אבטחה", action: "הקש על \"שלח הפעם\" או על \"אל תשלח\"." },
          {
            name: "האפליקציה נחסמה כדי להגן על המכשיר שלך",
            action:
              "מוצג בברזיל, בהודו ובכמה שווקים נוספים עבור אפליקציות עם שירות נגישות. יש לכבות את Play Protect לצורך ההתקנה. פתחו את Play Store, לחצו על תמונת הפרופיל שלכם, לאחר מכן על Play Protect, על סמל גלגל השיניים של ההגדרות, וכבו את האפשרות \"סרוק אפליקציות עם Play Protect\". התקינו את HyperGesture, ולאחר מכן הפעילו מחדש את הסריקה.",
          },
        ],
      },
      {
        title: "אפשר הגדרות מוגבלות",
        body: [
          "אנדרואיד חוסם את הגישה לאפשרויות הנגישות עבור אפליקציות המותקנות מדפדפן, עד שתאפשר זאת. נסה תחילה לבצע את שלב 4 פעם אחת, כדי שאנדרואיד יציג את האפשרות.",
          `ואז ${path("הגדרות &gt; אפליקציות &gt; HyperGesture &gt; תפריט &gt; אפשר הגדרות מוגבלות")}`,
        ],
      },
      {
        title: "הפעל אותה",
        body: [path("הגדרות &gt; נגישות &gt; HyperGesture &gt; מופעל"), "פתחו את HyperGesture. בכרטיס הראשון אמור להופיע הכיתוב \"מחוות מופעלות\". נסו להחליק."],
      },
      {
        title: "ב-HyperOS, שמרו על פעולתה",
        body: ["ברשימת ההגדרות, הקש על \"הפעלה אוטומטית\" והרשה זאת. לאחר מכן, הקש על \"פרטי האפליקציה\", פתח את \"צריכת חשמל\" ובחר \"ללא הגבלות\", מה שמאפשר לאפליקציה לפעול ברקע."],
      },
      {
        title: "החלפת אפליקציות",
        optional: true,
        body: ["הפעל את החלקה הצידית, הקש על \"אשר\" והרשה גישה לשימוש."],
      },
    ],
  },

  privacy: {
    title: "פרטיות",
    strips: "האפליקציה מזהה מחוות רק ברצועות צרות לאורך הקצוות השמאליים, הימניים והתחתונים.",
    claim: "שירות המחוות לעולם אינו קורא את תוכן המסך או את מה שאתם מקלידים, ואינו שולח שום מידע מהטלפון שלכם.",
    body: [
      "מחוות דורשות שירות נגישות, וזה דבר בעל השפעה רבה. האפליקציה הזו עוקבת רק אחר נגיעות ברצועות צרות לאורך קצוות המסך, והופכת החלקה למחוות \"חזרה\", \"בית\", \"פעולות אחרונות\" או מעבר לאפליקציה אחרת.",
      "כאשר האפליקציה מופעלת, היא קוראת אילו אפליקציות השתמשת בהן בשש השעות האחרונות, והרשימה הזו נשמרת בזיכרון הטלפון שלך.",
      "האפליקציה מתחברת לאינטרנט אך ורק לצורך בדיקת עדכונים, אשר כבויה עד שתפעיל אותה. לאחר מכן, היא פונה ל-API של GitHub Releases כדי לבדוק אם קיימת גרסה חדשה, לכל היותר פעם אחת ביום עם פתיחת האפליקציה. ההרשאות INTERNET ו-REQUEST_INSTALL_PACKAGES קיימות אך ורק לצורך בדיקה זו ולצורך ההתקנה של העדכון המוצע.",
      "כמו האפליקציה, גם אתר זה פועל ללא פרסומות, מעקבים או צורך בחשבון.",
      `הקוד פתוח תחת רישיון GPL-3.0, וכל גרסה נבנית על בסיסו. <a href="${links.repo}">קראו את קוד המקור</a>.`,
    ],
  },

  footer: {
    blurb: `חינמית וקוד פתוח, נבנתה בשיתוף <a href="${links.contributors}">התורמים</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "פרויקט",
    source: "קוד מקור",
    releases: "גרסאות",
    report: "דווח על בעיה",
    license: "רישיון GPL-3.0-or-later. אין מעקבים באתר זה.",
    trademarks:
      "Xiaomi, HyperOS ו-MIUI הם סימנים מסחריים של Xiaomi. HyperGesture אינה קשורה ל-Xiaomi. Android הוא סימן מסחרי של Google LLC.",
    machine: `תורגם באמצעות DeepL. דוברי השפה כשפת אם מוזמנים לעיין בתרגום ולתרום.`,
  },

  notFound: {
    title: "הדף לא נמצא",
    body: "דף זה אינו קיים.",
    back: "עבור לדף הבית של HyperGesture",
  },
};
