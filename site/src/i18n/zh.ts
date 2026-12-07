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

export const zh: Strings = {
  lang: "zh-CN",
  dir: "ltr",
  locale: "zh-CN",
  home: "/zh/",
  title: "HyperGesture：适用于HyperOS的手势导航，支持任意启动器",
  description:
    "这是一款免费的开源应用，当您使用Nova、Niagara、Lawnchair或其他任何启动器时，可让“返回”、“主屏”和“最近任务”手势功能在HyperOS系统中恢复。该应用无需获取root权限、ADB或连接电脑即可运行。",
  skip: "跳转至内容",
  brandLabel: "HyperGesture 主页",
  nav: { label: "栏目", install: "安装", privacy: "隐私政策", github: "GitHub" },
  language: { label: "语言", current: "简体中文" },

  hero: {
    title: "您的启动器，您的手势",
    lede: "当您切换启动器时，HyperOS会取消手势功能。HyperGesture无需获取root权限、使用ADB或连接电脑，即可恢复这些手势功能。",
    download: "下载APK",
    downloadFacts: `${facts.version}、${formatSize(facts.apkBytes, "zh-CN")}、Android ${facts.minAndroid}+`,
    howTo: "安装指南",
    qrLabel: "扫描此二维码即可下载APK",
    qrText: "正在使用电脑？请用手机摄像头扫描二维码，即可在手机上打开下载链接。",
    caption: "向侧面滑动时，会显示与HyperOS原生“返回”按钮相同的深色凸起和箭头。",
  },

  gestures: [
    { name: "返回", how: "从屏幕左侧或右侧边缘向内滑动" },
    { name: "首页", how: "从屏幕底部向上滑动" },
    { name: "近期应用", how: "从屏幕底部向上滑动并长按" },
    { name: "上一款应用", how: "沿底部边缘向右滑动" },
    { name: "下一款应用", how: "沿底部边缘向左滑动" },
    { name: "画圈搜索", how: "长按底部边缘中央，默认助手为Google" },
    { name: "横屏模式下的首页", how: "第一次向上滑动会显示一个药丸图标，2秒内再次向上滑动即可返回主屏幕" },
  ],

  facts: {
    version: "版本",
    size: "大小",
    needs: "需求",
    needsValue: `Android ${facts.minAndroid}或更高版本`,
    license: "许可协议",
    licenseValue: "免费，GPL-3.0-or-later",
    cert: "签名证书SHA-256",
    affiliation: "所属机构",
    affiliationValue: `与Xiaomi无关联。<a href="${links.repo}">源代码在GitHub上</a>`,
  },

  why: {
    title: "HyperOS 关闭了您的手势功能。本应用可将其重新启用。",
    big: "HyperOS 将全屏手势功能与原生启动器绑定。若切换至 Nova、Niagara 或 Lawnchair，手机将恢复为三键导航模式。",
    body: `HyperGesture 是一款免费的开源应用，可恢复手势导航功能。它无需获取root权限、ADB、Shizuku或电脑即可运行，并且适用于任何搭载 Android ${facts.minAndroid} 或更高版本的手机。`,
    limitsTitle: "该应用无法实现的功能",
    limits:
      "该应用无法开启HyperOS自带的手势导航功能，只有系统本身才具备此权限。它可打开导航设置界面，以便您隐藏三键导航栏。如果HyperOS在重启后重置了导航模式，该应用会显示该状态，但无法将其恢复原状。",
  },

  moves: {
    title: "HyperOS的“返回”、“主屏幕”和“最近任务”手势功能",
    optional: "开启应用切换功能",
    circle: "开启“画圈搜索”功能",
    note: "在抬起手指前先将手指向后滑动，则不会触发任何操作。所有距离和延迟参数均可在“手势设置”中进行调整。",
  },

  install: {
    title: "安装",
    intro: "由于 HyperGesture 未在 Google Play 商店上架，因此首次安装时 Android 系统会额外询问几个问题。整个过程大约需要五分钟。",
    more: `更喜欢自动更新？<a href="${links.obtainium}">将其添加到Obtainium</a>，或查看<a href="${links.releases}">发布</a>页面上的每个版本。或者在HyperGesture中开启“更新”功能，应用会在您打开时检查GitHub是否有新版本，每天最多检查一次。`,
    optional: "（可选）",
    steps: [
      {
        title: "下载APK",
        body: ["在手机上点击“下载”。如果浏览器提示，请允许安装未知来源的应用，然后打开<code>hypergesture.apk</code>文件。"],
      },
      {
        title: "绕过Play Protect",
        body: ["HyperGesture 未在 Google Play 商店上架，因此 Google 此前未曾见过该应用。您可能会看到以下其中一种提示。"],
        dialogs: [
          { name: "建议进行应用扫描", action: "点击“Scan”应用。" },
          { name: "提交应用进行安全检查", action: "请点击“本次发送”或“不发送”。" },
          {
            name: "为保护您的设备，该应用已被屏蔽",
            action:
              "在巴西、印度及其他部分市场，该应用因提供辅助功能服务而显示相关提示。安装前请关闭Play Protect。打开Google Play商店，点击您的个人头像，依次选择“Play Protect”→“设置”图标，然后关闭“使用Play Protect扫描应用”选项。安装HyperGesture后，再重新开启该扫描功能。",
          },
        ],
      },
      {
        title: "允许受限设置",
        body: [
          "Android 会默认阻止通过浏览器安装的应用访问辅助功能，除非您主动允许。请先尝试执行第 4 步，以便 Android 显示该选项。",
          `然后${path("设置 &gt; 应用 &gt; HyperGesture &gt; 菜单 &gt; 允许受限设置")}`,
        ],
      },
      {
        title: "开启该功能",
        body: [path("设置 &gt; 辅助功能 &gt; HyperGesture &gt; 开启"), "打开HyperGesture。第一张卡片应显示“手势已开启”。试着滑动一下。"],
      },
      {
        title: "在HyperOS上，让它持续运行",
        body: ["在“设置”列表中，点击“自动启动”并授予权限。然后点击“应用信息”，打开“电源”选项，选择“无限制”，这样应用即可在后台运行。"],
      },
      {
        title: "切换应用",
        optional: true,
        body: ["开启侧滑手势，点击“允许”，并授予“使用”权限。"],
      },
    ],
  },

  privacy: {
    title: "隐私政策",
    strips: "该应用仅在屏幕左侧、右侧和底部边缘的窄条区域内响应手势。",
    claim: "该手势服务绝不会读取您的屏幕内容或输入内容，也不会将任何信息从您的手机发送出去。",
    body: [
      "手势操作需要启用辅助功能服务，这是一种权限授予后影响较大的功能。该应用仅监听屏幕边缘狭窄区域内的触摸操作，并将滑动手势转换为“返回”、“主屏幕”、“最近任务”或切换至其他应用。",
      "开启应用切换功能后，该应用会读取您在过去六小时内使用过的应用，该列表将保存在手机内存中。",
      "该应用仅在检查更新时连接网络，此功能默认处于关闭状态，需手动开启。开启后，应用会在您每次打开应用时向 GitHub 的 Releases API 查询最新版本，每天最多一次。INTERNET 和 REQUEST_INSTALL_PACKAGES 权限仅用于此检查以及应用提供的更新安装操作。",
      "与该应用一样，本网站运行时不包含广告、追踪器，也无需注册账号。",
      `该代码遵循GPL-3.0协议开源，每个版本均基于此代码构建。<a href="${links.repo}">请查阅源代码</a>。`,
    ],
  },

  footer: {
    blurb: `免费且开源，由<a href="${links.contributors}">贡献者</a>共同开发。<a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "项目",
    source: "源代码",
    releases: "版本更新",
    report: "报告问题",
    license: "采用GPL-3.0-or-later许可证。本网站不包含任何追踪器。",
    trademarks:
      "Xiaomi、HyperOS 和 MIUI 是 Xiaomi 的商标。HyperGesture 与 Xiaomi 无关联。Android 是 Google LLC 的商标。",
    machine: `本文由DeepL翻译。欢迎母语者审阅并提供修改建议。`,
  },

  notFound: {
    title: "页面未找到",
    body: "该页面不存在。",
    back: "前往HyperGesture主页",
  },
};
