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

export const ja: Strings = {
  lang: "ja",
  dir: "ltr",
  locale: "ja-JP",
  home: "/ja/",
  title: "HyperGesture：HyperOS向けのジェスチャーナビゲーション。どのランチャーでも利用可能",
  description:
    "Nova、Niagara、Lawnchair、その他のランチャーを使用している際に、HyperOSで「戻る」「ホーム」「最近使ったアプリ」のジェスチャーを復活させる無料のオープンソースアプリだ。ルート権限、ADB、パソコンがなくても動作する。",
  skip: "コンテンツへスキップ",
  brandLabel: "HyperGestureのホーム",
  nav: { label: "セクション", install: "インストール", privacy: "プライバシー", github: "GitHub" },
  language: { label: "言語", current: "日本語" },

  hero: {
    title: "自分だけのランチャー、自分だけのジェスチャー",
    lede: "HyperOSでは、ランチャーを切り替えるとジェスチャー機能が利用できなくなる。HyperGestureを使えば、ルート権限やADB、パソコンを使わずにジェスチャー機能を復活させることができる。",
    download: "APKをダウンロード",
    downloadFacts: `v${facts.version}、${formatSize(facts.apkBytes, "ja-JP")}、Android ${facts.minAndroid}+`,
    howTo: "インストール方法",
    qrLabel: "APKのダウンロードページへ移動するQRコード",
    qrText: "パソコンを利用中か？ スマートフォンのカメラでスキャンすると、そのページからダウンロードを開始できる。",
    caption: "横にスワイプすると、HyperOS独自の「戻る」ボタンと同じ、暗い隆起部分と矢印が表示される。",
  },

  gestures: [
    { name: "戻る", how: "画面の左端または右端からスワイプする" },
    { name: "ホーム", how: "画面の下端から上にスワイプする" },
    { name: "最近のアプリ", how: "画面下部から上にスワイプして長押しする" },
    { name: "以前のアプリ", how: "画面下端を右にスワイプする" },
    { name: "次のアプリ", how: "画面下端を左にスワイプする" },
    { name: "円を描いて検索", how: "画面下端の中央を長押しすると、Googleがデフォルトのアシスタントとして起動する" },
    { name: "横向き表示時のホーム画面", how: "最初に上にスワイプするとピルが表示され、2秒以内に2回目のスワイプを行うとホーム画面に戻る" },
  ],

  facts: {
    version: "バージョン",
    size: "サイズ",
    needs: "必要事項",
    needsValue: `Android ${facts.minAndroid} 以降`,
    license: "ライセンス",
    licenseValue: "無料、GPL-3.0-or-later",
    cert: "署名証明書 SHA-256",
    affiliation: "所属",
    affiliationValue: `Xiaomiとは一切関係がない。<a href="${links.repo}">GitHub上のソース</a>`,
  },

  why: {
    title: "HyperOSによってジェスチャー機能がオフになってしまった。このアプリで再び有効にできる。",
    big: "HyperOSでは、フルスクリーンジェスチャーが標準ランチャーに紐付けられている。Nova、Niagara、またはLawnchairに切り替えると、端末は3つのボタン操作に戻ってしまう。",
    body: `HyperGestureは、ジェスチャー機能を復活させる無料のオープンソースアプリだ。ルート権限、ADB、Shizuku、あるいはパソコンを必要とせず動作し、Android ${facts.minAndroid}以降のすべての端末で動作する。`,
    limitsTitle: "できないこと",
    limits:
      "HyperOS独自のジェスチャーナビゲーションを有効にすることはできない。それを許可されているのはシステムのみだ。ナビゲーション設定を開くことはできるため、3ボタンバーを非表示にすることができる。再起動後にHyperOSがナビゲーションモードをリセットした場合、アプリはそれを表示するが、元の状態に戻すことはできない。",
  },

  moves: {
    title: "HyperOS向けの「戻る」「ホーム」「最近使ったアプリ」ジェスチャー",
    optional: "アプリ切り替えを有効にする",
    circle: "「Circle to Search」を有効にする",
    note: "指を持ち上げる前に引き戻せば、何も起こらない。ジェスチャー設定では、すべての距離と遅延を調整できる。",
  },

  install: {
    title: "インストール",
    intro: "HyperGestureはPlayストアには掲載されていないため、初回起動時にAndroidからいくつかの追加の確認が行われる。所要時間は約5分だ。",
    more: `自動更新を希望する場合は、<a href="${links.obtainium}">Obtainiumに追加するか</a>、<a href="${links.releases}">リリースページですべてのビルド</a>を確認する。あるいは、HyperGesture内で「更新」をオンにすると、アプリを開いた際にGitHubで新しいリリースを確認する（1日最大1回）。`,
    optional: "（任意）",
    steps: [
      {
        title: "APKをダウンロード",
        body: ["スマホで「ダウンロード」をタップする。ブラウザから確認を求められた場合は、不明なアプリのインストールを許可し、<code>hypergesture.apk</code>を開く。"],
      },
      {
        title: "Play Protectの制限を回避する",
        body: ["HyperGestureはPlayストアには掲載されていないため、Googleはこれまでこのアプリを認識していない。以下のようなメッセージが表示される場合がある。"],
        dialogs: [
          { name: "アプリのスキャンを推奨する", action: "「Scan」アプリをタップする。" },
          { name: "セキュリティチェックのためにアプリを送信する", action: "「今回は送信」または「送信しない」をタップする。" },
          {
            name: "端末を保護するため、アプリがブロックされた",
            action:
              "ブラジル、インド、およびその他のいくつかの市場では、アクセシビリティサービスを利用するアプリとして表示される。インストールするにはPlay Protectをオフにする必要がある。Playストアを開き、プロフィール写真をタップし、次にPlay Protect、設定の歯車アイコンの順にタップして、「Play Protectでアプリをスキャンする」をオフにする。HyperGestureをインストールした後、スキャン機能を再びオンにする。",
          },
        ],
      },
      {
        title: "制限付き設定を許可する",
        body: [
          "Androidでは、ブラウザからインストールしたアプリに対するアクセシビリティへのアクセスは、許可するまでブロックされる。まず手順4を試してみると、Androidにそのオプションが表示される。",
          `その後 ${path("設定 &gt; アプリ &gt; HyperGesture &gt; メニュー &gt; 制限付き設定を許可")}`,
        ],
      },
      {
        title: "有効にする",
        body: [path("設定 &gt; アクセシビリティ &gt; HyperGesture &gt; オン"), "HyperGestureを開く。最初のカードに「ジェスチャーがオンになっています」と表示されるはずだ。スワイプを試してみよう。"],
      },
      {
        title: "HyperOSでは、アプリを常時実行しておく",
        body: ["設定リストで「自動起動」をタップし、許可する。次に「アプリ情報」をタップし、「電源」を開いて「制限なし」を選択すると、バックグラウンドで実行できるようになる。"],
      },
      {
        title: "アプリを切り替える",
        optional: true,
        body: ["横スワイプを有効にし、「許可」をタップして「使用状況」へのアクセスを許可する。"],
      },
    ],
  },

  privacy: {
    title: "プライバシー",
    strips: "左、右、下部の縁に沿った細い帯状の領域でのみジェスチャーを検知する。",
    claim: "このジェスチャーサービスは、画面の内容や入力内容を一切読み取らず、端末から外部へデータを送信することもない。",
    body: [
      "ジェスチャー機能にはアクセシビリティサービスが必要だが、これを許可するのは大きな権限となる。このアプリは、画面の端に沿った細い帯状の領域でのタッチのみを検知し、スワイプ操作を「戻る」「ホーム」「最近使ったアプリ」への移動、あるいは別のアプリへの切り替えに変換する。",
      "アプリ切り替え機能を有効にすると、過去6時間に使用したアプリを読み取り、そのリストは端末のメモリに保持される。",
      "このアプリがインターネットに接続するのは、更新チェックを行う場合のみであり、ユーザーが有効にするまではこの機能は無効になっている。その後、アプリを開くたびに（1日最大1回）、GitHubのReleases APIに問い合わせて最新のリリースを確認する。「INTERNET」および「REQUEST_INSTALL_PACKAGES」の権限は、このチェックと、そのチェックに基づいて提示される更新のインストール処理のためにのみ存在する。",
      "このアプリと同様、このウェブサイトも広告やトラッカー、アカウントなしで動作する。",
      `コードはGPL-3.0の下で公開されており、すべてのリリースはこれに基づいてビルドされている。<a href="${links.repo}">ソースコードを参照のこと</a>。`,
    ],
  },

  footer: {
    blurb: `無料かつオープンソースで、<a href="${links.contributors}">貢献者たち</a>と共に開発されている。<a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "プロジェクト",
    source: "ソースコード",
    releases: "リリース情報",
    report: "問題を報告する",
    license: "ライセンスはGPL-3.0-or-laterだ。このサイトにはトラッカーは一切ない。",
    trademarks:
      "Xiaomi、HyperOS、MIUIはXiaomiの商標である。HyperGestureはXiaomiとは一切関係がない。AndroidはGoogle LLCの商標である。",
    machine: `DeepLで翻訳した。ネイティブスピーカーの方による校正や協力をお待ちしている。`,
  },

  notFound: {
    title: "ページが見つかりません",
    body: "このページは存在しない。",
    back: "HyperGestureのホームページへ",
  },
};
