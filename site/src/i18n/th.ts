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

export const th: Strings = {
  lang: "th",
  dir: "ltr",
  locale: "th-TH",
  home: "/th/",
  title: "HyperGesture: การนำทางด้วยท่าทางสำหรับ HyperOS, ใช้ได้กับตัวเปิดแอป (launcher) ใดก็ได้",
  description:
    "แอปฟรีและโอเพนซอร์สที่นำท่าทาง Back, Home และ Recents กลับมาใช้ในHyperOS เมื่อคุณใช้Nova, Niagara, Lawnchair หรือตัวเปิดแอป (launcher) อื่นๆ แอปนี้ทำงานได้โดยไม่ต้องรูท (root), ADB หรือคอมพิวเตอร์",
  skip: "ไปตรงสู่เนื้อหา",
  brandLabel: "หน้าหลัก HyperGesture",
  nav: { label: "ส่วนต่าง ๆ", install: "ติดตั้ง", privacy: "ความเป็นส่วนตัว", github: "GitHub" },
  language: { label: "ภาษา", current: "ไทย" },

  hero: {
    title: "Launcher ของคุณ, ท่าทางของคุณ",
    lede: "HyperOS จะยกเลิกการควบคุมด้วยท่าทางเมื่อคุณเปลี่ยนตัวเปิดแอป (launcher) HyperGesture ช่วยนำท่าทางเหล่านั้นกลับมาได้โดยไม่ต้องใช้สิทธิ์ root, ADB หรือคอมพิวเตอร์",
    download: "ดาวน์โหลด APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "th-TH")}, Android ${facts.minAndroid}+`,
    howTo: "วิธีติดตั้ง",
    qrLabel: "รหัส QR ที่ใช้เปิดหน้าดาวน์โหลดไฟล์ APK",
    qrText: "กำลังใช้คอมพิวเตอร์อยู่ใช่ไหม? สแกนด้วยกล้องโทรศัพท์เพื่อเปิดลิงก์ดาวน์โหลดที่นั่น",
    caption: "การปัดจากด้านข้างจะแสดงส่วนนูนสีมืดและลูกศรที่เหมือนกับปุ่ม \"กลับ\" ของ HyperOS เอง",
  },

  gestures: [
    { name: "กลับ", how: "ปัดเข้าจากขอบซ้ายหรือขวา" },
    { name: "หน้าหลัก", how: "ปัดขึ้นจากขอบล่าง" },
    { name: "แอปที่เพิ่งติดตั้ง", how: "ปัดขึ้นจากด้านล่างและกดค้าง" },
    { name: "แอปก่อนหน้านี้", how: "ปัดไปทางขวาตามขอบล่าง" },
    { name: "แอปถัดไป", how: "ปัดไปทางซ้ายตามขอบล่าง" },
    { name: "Circle to Search", how: "แตะและกดค้างที่ส่วนกลางของขอบล่าง โดยใช้ Google เป็นผู้ช่วยเริ่มต้น" },
    { name: "หน้าหลักในโหมดแนวนอน", how: "การปัดขึ้นครั้งแรกจะแสดงรูปเม็ดยา และการปัดขึ้นครั้งที่สองภายใน 2 วินาทีจะกลับไปยังหน้าหลัก" },
  ],

  facts: {
    version: "เวอร์ชัน",
    size: "ขนาด",
    needs: "ต้องการ",
    needsValue: `Android ${facts.minAndroid} หรือเวอร์ชันใหม่กว่า`,
    license: "ใบอนุญาต",
    licenseValue: "ฟรี, GPL-3.0-or-later",
    cert: "SHA-256 ของใบรับรองการลงนาม",
    affiliation: "ความเกี่ยวข้อง",
    affiliationValue: `ไม่มีความเกี่ยวข้องกับXiaomi <a href="${links.repo}">แหล่งที่มาบนGitHub</a>`,
  },

  why: {
    title: "HyperOS ได้ปิดฟังก์ชันการควบคุมด้วยท่าทางของคุณแล้ว แอปนี้จะเปิดฟังก์ชันดังกล่าวกลับมา",
    big: "HyperOS ผสานการทำงานของท่าทางบนหน้าจอเต็มเข้ากับตัวเปิดแอปมาตรฐาน หากเปลี่ยนไปใช้ Nova, Niagara หรือ Lawnchair โทรศัพท์จะกลับสู่โหมดสามปุ่ม",
    body: `HyperGesture เป็นแอปฟรีแบบโอเพนซอร์สที่นำการควบคุมด้วยท่าทางกลับมาใช้งานได้อีกครั้ง แอปนี้ทำงานได้โดยไม่ต้องรูทเครื่อง, ADB, Shizuku หรือคอมพิวเตอร์ และยังสามารถใช้งานได้กับโทรศัพท์ทุกรุ่นที่ติดตั้งระบบ Android ${facts.minAndroid} หรือเวอร์ชันใหม่กว่า`,
    limitsTitle: "สิ่งที่แอปนี้ทำไม่ได้",
    limits:
      "แอปนี้ไม่สามารถเปิดระบบนำทางด้วยท่าทางของ HyperOS ได้เอง เพราะมีเพียงระบบเท่านั้นที่มีสิทธิ์ทำเช่นนั้น แอปนี้สามารถเปิดการตั้งค่าการนำทางเพื่อให้คุณสามารถซ่อนแถบปุ่มสามปุ่มได้ หากHyperOS ตั้งค่าโหมดการนำทางใหม่หลังจากรีบูต แอปจะแสดงโหมดดังกล่าว แต่ไม่สามารถปรับกลับได้",
  },

  moves: {
    title: "ท่าทาง \"กลับ\", \"หน้าหลัก\" และ \"แอปที่เปิดล่าสุด\" สำหรับHyperOS",
    optional: "เปิดการสลับแอป",
    circle: "เปิดใช้งาน Circle to Search",
    note: "ดึงนิ้วกลับก่อนที่จะยกขึ้น และจะไม่มีอะไรเกิดขึ้น ทุกค่าระยะทางและเวลาหน่วงสามารถปรับได้ในส่วนตั้งค่าท่าทาง",
  },

  install: {
    title: "ติดตั้ง",
    intro: "HyperGesture ไม่มีใน Play Store ดังนั้น Android จะถามคำถามเพิ่มเติมเล็กน้อยในครั้งแรก การติดตั้งใช้เวลาประมาณ 5 นาที",
    more: `ชอบการอัปเดตอัตโนมัติไหม? <a href="${links.obtainium}">เพิ่มแอปนี้ลงใน Obtainium </a>หรือดูทุกเวอร์ชันบนหน้า<a href="${links.releases}">การปล่อยเวอร์ชัน</a> หรือเปิดตัวเลือก "อัปเดต" (Updates) ใน HyperGesture และแอปจะตรวจสอบ GitHub เพื่อหาเวอร์ชันใหม่เมื่อคุณเปิดแอป โดยทำเช่นนี้สูงสุดวันละครั้ง`,
    optional: "(ไม่จำเป็น)",
    steps: [
      {
        title: "ดาวน์โหลดไฟล์APK",
        body: ["แตะ \"ดาวน์โหลด\" บนโทรศัพท์ของคุณ หากเบราว์เซอร์ของคุณถาม ให้อนุญาตการติดตั้งแอปจากแหล่งที่ไม่รู้จัก แล้วเปิดไฟล์ <code>hypergesture.apk</code>"],
      },
      {
        title: "ผ่าน Play Protect",
        body: ["HyperGesture ไม่มีใน Play Store ดังนั้น Google จึงยังไม่เคยเห็นแอปนี้มาก่อน คุณอาจเห็นข้อความหนึ่งในต่อไปนี้"],
        dialogs: [
          { name: "แนะนำให้สแกนแอป", action: "แตะที่แอป Scan." },
          { name: "ส่งแอปเพื่อตรวจสอบความปลอดภัย", action: "แตะ “ส่งครั้งนี้” หรือ “ไม่ส่ง”" },
          {
            name: "แอปถูกบล็อกเพื่อปกป้องอุปกรณ์ของคุณ",
            action:
              "แสดงในบราซิล อินเดีย และตลาดอื่นๆ สำหรับแอปที่มีบริการความสะดวกในการใช้งาน ปิด Play Protect เพื่อติดตั้ง เปิด Play Store แตะรูปโปรไฟล์ของคุณ แล้วแตะ Play Protect แตะไอคอนรูปเฟืองการตั้งค่า และปิดตัวเลือก “สแกนแอปด้วย Play Protect” ติดตั้งHyperGesture แล้วเปิดการสแกนกลับขึ้นมา",
          },
        ],
      },
      {
        title: "อนุญาตการตั้งค่าที่จำกัด",
        body: [
          "ระบบ Android จะบล็อกสิทธิ์การเข้าถึงสำหรับแอปที่ติดตั้งจากเบราว์เซอร์ จนกว่าคุณจะอนุญาต ให้ลองทำตามขั้นตอนที่ 4 ก่อน เพื่อให้ระบบ Android แสดงตัวเลือกนี้",
          ` ${path("ตั้งค่า &gt; แอป &gt; HyperGesture &gt; เมนู &gt; อนุญาตการตั้งค่าที่จำกัด")}`,
        ],
      },
      {
        title: "เปิดใช้งาน",
        body: [path("ตั้งค่า &gt; ความสะดวกในการใช้งาน &gt; HyperGesture &gt; เปิด"), "เปิดHyperGesture บัตรแรกควรแสดงข้อความว่า “เปิดใช้งานท่าทางแล้ว” ลองปัดดู"],
      },
      {
        title: "บนHyperOS, ให้แอปนี้ทำงานต่อไป",
        body: ["ในรายการตั้งค่า ให้แตะที่ \"Autostart\" และอนุญาต จากนั้นแตะที่ \"App info\" เปิด \"Power\" และเลือก \"No restrictions\" เพื่อให้แอปสามารถทำงานในพื้นหลังได้"],
      },
      {
        title: "เปลี่ยนแอป",
        optional: true,
        body: ["เปิดการปัดข้าง แตะ \"อนุญาต\" และอนุญาตให้เข้าถึงการใช้งาน"],
      },
    ],
  },

  privacy: {
    title: "ความเป็นส่วนตัว",
    strips: "แอปนี้รับข้อมูลการสัมผัสเฉพาะในแถบแคบๆ ที่อยู่ตามขอบซ้าย ขวา และล่างเท่านั้น",
    claim: "บริการท่าทางนี้ไม่เคยอ่านเนื้อหาบนหน้าจอหรือสิ่งที่คุณพิมพ์ และไม่ส่งข้อมูลใดๆ ออกจากโทรศัพท์ของคุณ",
    body: [
      "การใช้ท่าทางต้องใช้บริการการเข้าถึง (accessibility service) ซึ่งการอนุญาตใช้งานบริการนี้ถือเป็นเรื่องที่มีความสำคัญสูง แอปนี้เพียงติดตามการสัมผัสในแถบแคบตามขอบหน้าจอ และแปลงการปัดเป็นคำสั่ง “กลับ” “หน้าหลัก” “แอปที่เปิดล่าสุด” หรือการเปลี่ยนไปใช้แอปอื่น",
      "เมื่อเปิดฟังก์ชันการสลับแอป แอปนี้จะอ่านข้อมูลว่าแอปใดที่คุณได้ใช้ในช่วงหกชั่วโมงที่ผ่านมา และรายชื่อดังกล่าวจะถูกเก็บไว้ในหน่วยความจำของโทรศัพท์ของคุณ",
      "แอปนี้จะเชื่อมต่ออินเทอร์เน็ตเฉพาะเพื่อตรวจสอบการอัปเดตเท่านั้น ซึ่งฟังก์ชันนี้จะถูกปิดไว้จนกว่าคุณจะเปิดใช้งาน หลังจากนั้นแอปจะส่งคำขอไปยัง API Releases ของ GitHub เพื่อตรวจสอบเวอร์ชันล่าสุด โดยจะส่งคำขอสูงสุดวันละครั้งเมื่อคุณเปิดแอป สิทธิ์ INTERNET และ REQUEST_INSTALL_PACKAGES มีอยู่เพียงเพื่อวัตถุประสงค์ในการตรวจสอบดังกล่าวและเพื่อติดตั้งการอัปเดตที่แอปเสนอให้เท่านั้น",
      "เช่นเดียวกับแอป เว็บไซต์นี้ทำงานโดยไม่มีโฆษณา ตัวติดตาม หรือบัญชีผู้ใช้",
      `โค้ดถูกเผยแพร่ภายใต้ใบอนุญาตGPL-3.0 และทุกเวอร์ชันที่ปล่อยออกมาก็ถูกสร้างขึ้นจากโค้ดนี้ <a href="${links.repo}">อ่านโค้ดต้นฉบับ</a>`,
    ],
  },

  footer: {
    blurb: `ฟรีและโอเพนซอร์ส พัฒนาร่วมกับ<a href="${links.contributors}">ผู้ร่วมพัฒนา </a><a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "โครงการ",
    source: "รหัสแหล่ง",
    releases: "เวอร์ชัน",
    report: "แจ้งปัญหา",
    license: "ใบอนุญาต GPL-3.0-or-later ไม่มีตัวติดตามบนเว็บไซต์นี้",
    trademarks:
      "Xiaomi, HyperOS และ MIUI เป็นเครื่องหมายการค้าของ Xiaomi HyperGesture ไม่มีความเกี่ยวข้องกับ Xiaomi Android เป็นเครื่องหมายการค้าของ Google LLC.",
    machine: `แปลด้วยDeepL ผู้พูดภาษาต้นฉบับสามารถตรวจสอบและร่วมปรับปรุงได้`,
  },

  notFound: {
    title: "ไม่พบหน้า",
    body: "หน้านี้ไม่มีอยู่",
    back: "ไปที่หน้าหลักของHyperGesture",
  },
};
