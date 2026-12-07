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

export const bn: Strings = {
  lang: "bn",
  dir: "ltr",
  locale: "bn-BD",
  home: "/bn/",
  title: "HyperGesture: যেকোনো লঞ্চারের সাথে HyperOS-এর জন্য অঙ্গভঙ্গি নেভিগেশন",
  description:
    "HyperOS-এ ব্যাক, হোম এবং রিসেন্টস অঙ্গভঙ্গি ফিরিয়ে আনে এমন একটি ফ্রি, ওপেন-সোর্স অ্যাপ, যখন আপনি Nova, Niagara, Lawnchair বা অন্য কোনো লঞ্চার ব্যবহার করেন। এটি রুট, ADB বা কম্পিউটার ছাড়াই কাজ করে।",
  skip: "বিষয়ে সরাসরি যান",
  brandLabel: "HyperGesture হোম",
  nav: { label: "বিভাগসমূহ", install: "ইনস্টল", privacy: "গোপনীয়তা", github: "GitHub" },
  language: { label: "ভাষা", current: "বাংলা" },

  hero: {
    title: "আপনার লঞ্চার, আপনার অঙ্গভঙ্গি",
    lede: "HyperOS লঞ্চার পরিবর্তন করার সময় অঙ্গভঙ্গি মুছে ফেলে। HyperGesture সেগুলো রুট, ADB বা কম্পিউটার ছাড়াই ফিরিয়ে আনে।",
    download: "APK ডাউনলোড করুন",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "bn-BD")}, Android ${facts.minAndroid}+`,
    howTo: "কিভাবে ইনস্টল করবেন",
    qrLabel: "APK ডাউনলোড খুলতে QR কোড",
    qrText: "কম্পিউটারে? ডাউনলোড খুলতে আপনার ফোনের ক্যামেরা দিয়ে স্ক্যান করুন।",
    caption: "পাশের দিকে সোয়াইপ করলে HyperOS-এর নিজস্ব ব্যাক আইকনের মতোই একই অন্ধকার বেলুন এবং তীর দেখা যায়।",
  },

  gestures: [
    { name: "পেছনে", how: "বাম বা ডান প্রান্ত থেকে সোয়াইপ করুন" },
    { name: "হোম", how: "নীচের প্রান্ত থেকে উপরে সোয়াইপ করুন" },
    { name: "সাম্প্রতিক অ্যাপস", how: "নীচ থেকে উপরে সোয়াইপ করুন এবং ধরে রাখুন" },
    { name: "পূর্ববর্তী অ্যাপ", how: "নীচের প্রান্ত বরাবর ডানদিকে সোয়াইপ করুন" },
    { name: "পরবর্তী অ্যাপ", how: "নীচের প্রান্ত বরাবর বাম দিকে সোয়াইপ করুন" },
    { name: " সার্কেল টু সার্চ", how: "নিচের প্রান্তের মাঝখানে স্পর্শ করে ধরে রাখুন, ডিফল্ট সহকারী হিসেবে গুগল" },
    { name: "ল্যান্ডস্কেপে হোম", how: "প্রথম swipe up একটি পিল দেখায়, এবং ২ সেকেন্ডের মধ্যে দ্বিতীয় swipe up হোমে নিয়ে যায়" },
  ],

  facts: {
    version: "সংস্করণ",
    size: "আকার",
    needs: "প্রয়োজন",
    needsValue: `Android ${facts.minAndroid} বা তার পরবর্তী সংস্করণ`,
    license: "লাইসেন্স",
    licenseValue: "বিনামূল্যে, GPL-3.0-or-later",
    cert: "স্বাক্ষর সার্টিফিকেট SHA-256",
    affiliation: "অফিলিয়েশন",
    affiliationValue: `Xiaomi-এর সাথে কোনো সম্পর্ক নেই। <a href="${links.repo}">উৎস GitHub-এ।</a>`,
  },

  why: {
    title: "HyperOS আপনার অঙ্গভঙ্গি বন্ধ করে দিয়েছে। এটি সেগুলো আবার চালু করে।",
    big: "HyperOS পুরো স্ক্রিন জেসচারগুলোকে স্টক লঞ্চারের সাথে যুক্ত করে। Nova, Niagara বা Lawnchair-এ স্যুইচ করলে ফোন আপনাকে আবার তিনটি বোতামে ফিরিয়ে নিয়ে যায়।",
    body: `HyperGesture একটি বিনামূল্যের, ওপেন-সোর্স অ্যাপ যা অঙ্গভঙ্গিগুলো ফিরিয়ে আনে। এটি রুট, ADB, Shizuku বা কম্পিউটার ছাড়াই কাজ করে, এবং এটি Android ${facts.minAndroid} বা তার পরবর্তী সংস্করণ সহ যেকোনো ফোনেও কাজ করে।`,
    limitsTitle: "এটি কী করতে পারে না",
    limits:
      "এটি HyperOS-এর নিজস্ব জেসচার নেভিগেশন চালু করতে পারে না, শুধুমাত্র সিস্টেমই তা করতে পারে। এটি নেভিগেশন সেটিংস খুলতে পারে যাতে আপনি তিন-বোতাম বারটি লুকিয়ে রাখতে পারেন। যদি HyperOS রিবুটের পর নেভিগেশন মোড রিসেট করে, অ্যাপটি তা দেখাবে কিন্তু আবার পরিবর্তন করতে পারবে না।",
  },

  moves: {
    title: "HyperOS-এর জন্য ব্যাক, হোম এবং সাম্প্রতিক জেসচার",
    optional: "অ্যাপ সুইচিং চালু করুন",
    circle: "সার্কেল টু সার্চ চালু করুন",
    note: "উঠানোর আগে আঙুল পিছনে টেনে রাখুন, তাহলে কিছুই হবে না। প্রতিটি দূরত্ব ও বিলম্ব জেসচার সেটিংসে সামঞ্জস্যযোগ্য।",
  },

  install: {
    title: "ইনস্টল",
    intro: "HyperGesture প্লে স্টোর-এ নেই, তাই প্রথমবার অ্যান্ড্রয়েড কয়েকটি অতিরিক্ত প্রশ্ন জিজ্ঞাসা করে। এতে প্রায় পাঁচ মিনিট সময় লাগে।",
    more: `স্বয়ংক্রিয় আপডেট পছন্দ করেন? <a href="${links.obtainium}">এটিকে Obtainium-এ যোগ করুন</a>, অথবা <a href="${links.releases}">রিলিজ </a>পৃষ্ঠায় প্রতিটি বিল্ড দেখুন। অথবা HyperGesture-এর ভিতরে Updates চালু করুন, এটি সর্বোচ্চ দিনে একবার যখন আপনি এটি খুলবেন তখন নতুন রিলিজের জন্য GitHub পরীক্ষা করবে।`,
    optional: "(ঐচ্ছিক)",
    steps: [
      {
        title: "APK ডাউনলোড করুন",
        body: ["আপনার ফোনে ডাউনলোড ট্যাপ করুন। যদি আপনার ব্রাউজার জিজ্ঞাসা করে, অজানা অ্যাপ ইনস্টল করার অনুমতি দিন, তারপর <code>hypergesture.apk</code> খুলুন।"],
      },
      {
        title: "প্লে প্রোটেক্ট অতিক্রম করুন",
        body: ["HyperGesture প্লে স্টোর-এ নেই, তাই গুগল এটি আগে দেখেনি। আপনি এর মধ্যে একটি দেখতে পারেন।"],
        dialogs: [
          { name: "অ্যাপ স্ক্যান করার পরামর্শ দেওয়া হচ্ছে", action: "Scan অ্যাপে ট্যাপ করুন।" },
          { name: "নিরাপত্তা পরীক্ষার জন্য অ্যাপ পাঠান", action: "এবার পাঠাও অথবা পাঠাও না।" },
          {
            name: "আপনার ডিভাইস সুরক্ষিত রাখতে অ্যাপটি ব্লক করা হয়েছে",
            action:
              "অ্যাক্সেসিবিলিটি সার্ভিস যুক্ত অ্যাপগুলির জন্য ব্রাজিল, ভারত ও অন্যান্য কিছু বাজারে প্রদর্শিত। ইনস্টলের জন্য Play Protect বন্ধ করুন। Play Store খুলুন, আপনার প্রোফাইল ছবিতে ট্যাপ করুন, তারপর Play Protect, সেটিংস গিয়ারে ট্যাপ করুন, এবং 'Scan apps with Play Protect' বন্ধ করুন। HyperGesture ইনস্টল করুন, তারপর স্ক্যান আবার চালু করুন।",
          },
        ],
      },
      {
        title: "সীমিত সেটিংস অনুমতি দিন",
        body: [
          "অ্যান্ড্রয়েড ব্রাউজার থেকে ইনস্টল করা অ্যাপগুলির অ্যাক্সেসিবিলিটি অ্যাক্সেস ব্লক করে রাখে যতক্ষণ না আপনি অনুমতি দেন। প্রথমে ধাপ ৪ একবার চেষ্টা করুন যাতে অ্যান্ড্রয়েড অপশনটি দেখায়।",
          `তারপর ${path("সেটিংস &gt; অ্যাপস &gt; HyperGesture &gt; মেনু &gt; সীমাবদ্ধ সেটিংস অনুমোদন করুন")}`,
        ],
      },
      {
        title: "চালু করুন",
        body: [path("সেটিংস &gt; অ্যাক্সেসিবিলিটি &gt; HyperGesture &gt; চালু"), "HyperGesture খুলুন। প্রথম কার্ডে লেখা থাকা উচিত 'জেসচার চালু আছে'। একটি সোয়াইপ করে দেখুন।"],
      },
      {
        title: "HyperOS-এ এটি চালু রাখুন",
        body: ["সেটআপ তালিকায় Autostart-এ ট্যাপ করুন এবং অনুমতি দিন। তারপর App info-এ ট্যাপ করুন, Power চালু করুন এবং No restrictions নির্বাচন করুন, যা এটিকে পটভূমিতে চলতে দেয়।"],
      },
      {
        title: "অ্যাপ পরিবর্তন করুন",
        optional: true,
        body: ["পাশ বরাবর সোয়াইপ চালু করুন, 'অনুমতি দিন' ট্যাপ করুন এবং ব্যবহারের অ্যাক্সেস অনুমোদন করুন।"],
      },
    ],
  },

  privacy: {
    title: "গোপনীয়তা",
    strips: "এটি শুধুমাত্র বাম, ডান এবং নীচের প্রান্ত বরাবর পাতলা স্ট্রিপে শোনায়।",
    claim: "এই জেসচার সার্ভিস কখনোই আপনার স্ক্রিন বা আপনি যা টাইপ করেন তা পড়ে না, এবং এটি আপনার ফোন থেকে কোনো তথ্য পাঠায় না।",
    body: [
      "জেসচারগুলির জন্য একটি অ্যাক্সেসিবিলিটি সার্ভিস প্রয়োজন, যা অনুমোদন করা একটি শক্তিশালী বিষয়। এটি শুধুমাত্র স্ক্রিনের প্রান্ত বরাবর পাতলা স্ট্রিপে স্পর্শ পর্যবেক্ষণ করে এবং সোয়াইপকে ব্যাক, হোম, সাম্প্রতিক বা অন্য অ্যাপে সুইচ-এ পরিণত করে।",
      "অ্যাপ সুইচিং চালু হলে এটি গত ছয় ঘণ্টায় আপনি যে অ্যাপগুলো ব্যবহার করেছেন সেগুলো পড়ে এবং সেই তালিকা আপনার ফোনের মেমরিতে থাকে।",
      "অ্যাপটি শুধুমাত্র আপডেট পরীক্ষা করার জন্য অনলাইনে সংযুক্ত হয়, যা আপনি চালু না করা পর্যন্ত বন্ধ থাকে। তারপর এটি GitHub-এর Releases API-কে সর্বশেষ রিলিজের জন্য অনুরোধ করে, দিনে সর্বোচ্চ একবার যখন আপনি অ্যাপটি খুলবেন। INTERNET এবং REQUEST_INSTALL_PACKAGES পার্মিশনগুলো শুধুমাত্র সেই পরীক্ষা এবং প্রস্তাবিত আপডেট ইনস্টল করার জন্যই থাকে।",
      "অ্যাপের মতো, এই ওয়েবসাইটটি বিজ্ঞাপন, ট্র্যাকার বা কোনো অ্যাকাউন্ট ছাড়াই কাজ করে।",
      `কোডটি GPL-3.0-এর অধীনে পাবলিক, এবং প্রতিটি রিলিজ এর থেকেই তৈরি। <a href="${links.repo}">সোর্স কোডটি পড়ুন</a>।`,
    ],
  },

  footer: {
    blurb: `বিনামূল্যে ও মুক্ত উৎস, <a href="${links.contributors}">এর অবদানকারীদের</a> নিয়ে নির্মিত। <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "প্রজেক্ট",
    source: "সোর্স কোড",
    releases: "রিলিজসমূহ",
    report: "সমস্যা রিপোর্ট করুন",
    license: "লাইসেন্সGPL-3.0-or-later। এই সাইটে কোনো ট্র্যাকার নেই।",
    trademarks:
      "Xiaomi, HyperOS এবং MIUI হল Xiaomi-এর ট্রেডমার্ক। HyperGesture Xiaomi-এর সাথে সম্পর্কিত নয়। Android হল Google LLC-এর ট্রেডমার্ক।",
    machine: `DeepL দিয়ে অনুবাদ করা হয়েছে। মাতৃভাষাভাষীরা পর্যালোচনা ও অবদান করার জন্য স্বাগত।`,
  },

  notFound: {
    title: "পৃষ্ঠা পাওয়া যায়নি",
    body: "এই পৃষ্ঠাটি নেই।",
    back: "HyperGesture-এর হোম পেজে যান",
  },
};
