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

export const id: Strings = {
  lang: "id",
  dir: "ltr",
  locale: "id-ID",
  home: "/id/",
  title: "HyperGesture: navigasi gestur untuk HyperOS, kompatibel dengan semua peluncur (launcher)",
  description:
    "Aplikasi gratis dan sumber terbuka yang mengembalikan gestur Kembali, Beranda, dan Aplikasi Terbaru ke HyperOS saat Anda menggunakan Nova, Niagara, Lawnchair, atau peluncur lainnya. Aplikasi ini berfungsi tanpa perlu akses root, ADB, atau komputer.",
  skip: "Lompat ke konten",
  brandLabel: "Beranda HyperGesture",
  nav: { label: "Bagian", install: "Instal", privacy: "Privasi", github: "GitHub" },
  language: { label: "Bahasa", current: "Bahasa Indonesia" },

  hero: {
    title: "Launcher Anda, gerakan Anda",
    lede: "HyperOS akan menghapus fitur gestur saat Anda mengganti launcher. HyperGesture mengembalikannya tanpa perlu root, ADB, atau komputer.",
    download: "Unduh APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "id-ID")}, Android ${facts.minAndroid}+`,
    howTo: "Cara menginstal",
    qrLabel: "Kode QR yang membuka tautan unduhan APK",
    qrText: "Sedang menggunakan komputer? Pindai dengan kamera ponsel Anda untuk membuka tautan unduhan di sana.",
    caption: "Geser ke samping akan menampilkan tonjolan gelap dan panah yang sama seperti tombol Kembali bawaan HyperOS.",
  },

  gestures: [
    { name: "Kembali", how: "Geser dari tepi kiri atau kanan" },
    { name: "Beranda", how: "Geser ke atas dari tepi bawah" },
    { name: "Aplikasi terbaru", how: "Geser ke atas dari bagian bawah dan tahan" },
    { name: "Aplikasi sebelumnya", how: "Geser ke kanan di sepanjang tepi bawah" },
    { name: "Aplikasi berikutnya", how: "Geser ke kiri di sepanjang tepi bawah" },
    { name: "Lingkaran untuk Mencari", how: "Tekan dan tahan bagian tengah tepi bawah layar, dengan Google sebagai asisten bawaan" },
    { name: "Beranda dalam mode lanskap", how: "Geser ke atas pertama kali akan menampilkan ikon pil, dan geser ke atas kedua dalam waktu 2 detik akan kembali ke layar Beranda" },
  ],

  facts: {
    version: "Versi",
    size: "Ukuran",
    needs: "Kebutuhan",
    needsValue: `Android ${facts.minAndroid} atau yang lebih baru`,
    license: "Lisensi",
    licenseValue: "Gratis, berlisensi GPL-3.0-or-later",
    cert: "Sertifikat tanda tangan SHA-256",
    affiliation: "Afiliasi",
    affiliationValue: `Tidak berafiliasi dengan Xiaomi. <a href="${links.repo}">Sumber di GitHub</a>`,
  },

  why: {
    title: "HyperOS telah menonaktifkan fitur gestur Anda. Aplikasi ini mengaktifkannya kembali.",
    big: "HyperOS mengintegrasikan gestur layar penuh ke dalam peluncur bawaan. Jika Anda beralih ke Nova, Niagara, atau Lawnchair, ponsel akan kembali ke tampilan tiga tombol.",
    body: `HyperGesture adalah aplikasi gratis dan sumber terbuka yang mengembalikan fitur gestur. Aplikasi ini berfungsi tanpa perlu root, ADB, Shizuku, atau komputer, dan juga kompatibel dengan semua ponsel yang menjalankan Android ${facts.minAndroid} atau versi yang lebih baru.`,
    limitsTitle: "Fitur yang tidak tersedia",
    limits:
      "Aplikasi ini tidak dapat mengaktifkan navigasi gestur bawaan HyperOS; hanya sistem yang berwenang melakukannya. Aplikasi ini dapat membuka pengaturan navigasi sehingga Anda dapat menyembunyikan bilah tiga tombol. Jika HyperOS mengatur ulang mode navigasi setelah reboot, aplikasi ini akan menampilkannya tetapi tidak dapat mengembalikannya ke pengaturan semula.",
  },

  moves: {
    title: "Gerakan Kembali, Beranda, dan Aplikasi Terbaru untuk HyperOS",
    optional: "Aktifkan Pengalihan Aplikasi",
    circle: "Aktifkan Circle to Search",
    note: "Tarik jari Anda ke belakang sebelum mengangkatnya, dan tidak akan terjadi apa-apa. Semua jarak dan penundaan dapat disesuaikan di pengaturan Gestur.",
  },

  install: {
    title: "Instal",
    intro: "HyperGesture tidak tersedia di Play Store, sehingga Android akan menanyakan beberapa pertanyaan tambahan saat pertama kali menggunakannya. Prosesnya memakan waktu sekitar lima menit.",
    more: `Lebih suka pembaruan otomatis? <a href="${links.obtainium}">Tambahkan ke Obtainium</a>, atau lihat setiap build di <a href="${links.releases}">halaman rilis</a>. Atau aktifkan Pembaruan di dalam HyperGesture, dan aplikasi ini akan memeriksa GitHub untuk rilis baru saat Anda membukanya, paling banyak sekali sehari.`,
    optional: "(opsional)",
    steps: [
      {
        title: "Unduh APK",
        body: ["Ketuk \"Unduh\" di ponsel Anda. Jika browser Anda meminta izin, izinkan pemasangan aplikasi yang tidak dikenal, lalu buka berkas <code>hypergesture.apk</code>."],
      },
      {
        title: "Melewati Play Protect",
        body: ["HyperGesture tidak tersedia di Play Store, sehingga Google belum pernah melihatnya sebelumnya. Anda mungkin akan melihat salah satu dari ini."],
        dialogs: [
          { name: "Disarankan untuk memindai aplikasi ini", action: "Ketuk aplikasi Scan." },
          { name: "Kirim aplikasi untuk pemeriksaan keamanan", action: "Ketuk \"Kirim\" kali ini atau \"Jangan kirim\"." },
          {
            name: "Aplikasi diblokir untuk melindungi perangkat Anda",
            action:
              "Tampil di Brasil, India, dan beberapa pasar lain untuk aplikasi yang menggunakan layanan aksesibilitas. Matikan Play Protect sebelum menginstal. Buka Play Store, ketuk foto profil Anda, lalu pilih Play Protect, ikon roda gigi pengaturan, dan matikan opsi \"Pindai aplikasi dengan Play Protect\". Instal HyperGesture, lalu aktifkan kembali pemindaian tersebut.",
          },
        ],
      },
      {
        title: "Izinkan pengaturan terbatas",
        body: [
          "Android memblokir aksesibilitas untuk aplikasi yang diinstal dari browser hingga Anda mengizinkannya. Cobalah langkah 4 terlebih dahulu agar Android menampilkan opsi tersebut.",
          `Kemudian ${path("Pengaturan &gt; Aplikasi &gt; HyperGesture &gt; menu &gt; Izinkan pengaturan terbatas")}`,
        ],
      },
      {
        title: "Aktifkan",
        body: [path("Pengaturan &gt; Aksesibilitas &gt; HyperGesture &gt; aktif"), "Buka HyperGesture. Kartu pertama seharusnya bertuliskan \"Gestur aktif\". Coba lakukan sapuan jari."],
      },
      {
        title: "Di HyperOS, biarkan aplikasi ini tetap berjalan",
        body: ["Di daftar Pengaturan, ketuk Autostart dan izinkan. Kemudian ketuk Info Aplikasi, buka Pengaturan Daya, dan pilih Tanpa batasan, yang memungkinkan aplikasi berjalan di latar belakang."],
      },
      {
        title: "Beralih antar aplikasi",
        optional: true,
        body: ["Aktifkan fitur geser ke samping, ketuk \"Setujui\", dan izinkan akses Penggunaan."],
      },
    ],
  },

  privacy: {
    title: "Privasi",
    strips: "Aplikasi ini hanya mendeteksi gerakan di bagian tipis sepanjang tepi kiri, kanan, dan bawah.",
    claim: "Layanan gestur ini tidak pernah membaca layar Anda atau apa yang Anda ketik, dan tidak mengirimkan apa pun dari ponsel Anda.",
    body: [
      "Gerakan-gerakan ini memerlukan layanan aksesibilitas, yang merupakan izin yang cukup signifikan untuk diberikan. Aplikasi ini hanya memantau sentuhan pada strip tipis di sepanjang tepi layar dan mengubah gerakan mengusap menjadi tombol Kembali, Beranda, Aplikasi Terbaru, atau beralih ke aplikasi lain.",
      "Saat fitur peralihan aplikasi diaktifkan, aplikasi ini akan mencatat aplikasi mana saja yang Anda gunakan dalam enam jam terakhir, dan daftar tersebut akan tetap tersimpan di memori ponsel Anda.",
      "Aplikasi ini hanya terhubung ke internet untuk memeriksa pembaruan, yang dinonaktifkan hingga Anda mengaktifkannya. Setelah itu, aplikasi ini meminta informasi rilis terbaru dari API Releases GitHub, paling banyak sekali sehari saat Anda membuka aplikasi. Izin INTERNET dan REQUEST_INSTALL_PACKAGES hanya digunakan untuk pemeriksaan tersebut dan pembaruan yang ditawarkan untuk diinstal.",
      "Sama seperti aplikasinya, situs web ini beroperasi tanpa iklan, pelacak, atau akun.",
      `Kode sumbernya tersedia secara publik di bawah lisensi GPL-3.0, dan setiap rilis dibangun berdasarkan kode tersebut. <a href="${links.repo}">Baca kode sumbernya</a>.`,
    ],
  },

  footer: {
    blurb: `Gratis dan sumber terbuka, dikembangkan bersama <a href="${links.contributors}">para kontributornya</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Proyek",
    source: "Kode sumber",
    releases: "Rilis",
    report: "Laporkan masalah",
    license: "Lisensi GPL-3.0-or-later. Tidak ada pelacak di situs ini.",
    trademarks:
      "Xiaomi, HyperOS, dan MIUI adalah merek dagang milik Xiaomi. HyperGesture tidak berafiliasi dengan Xiaomi. Android adalah merek dagang milik Google LLC.",
    machine: `Diterjemahkan menggunakan DeepL. Penutur asli dipersilakan untuk meninjau dan berkontribusi.`,
  },

  notFound: {
    title: "Halaman tidak ditemukan",
    body: "Halaman ini tidak ada.",
    back: "Kunjungi halaman utama HyperGesture",
  },
};
