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

export const vi: Strings = {
  lang: "vi",
  dir: "ltr",
  locale: "vi-VN",
  home: "/vi/",
  title: "HyperGesture: điều hướng bằng cử chỉ cho HyperOS, tương thích với mọi trình khởi chạy",
  description:
    "Ứng dụng miễn phí, mã nguồn mở giúp khôi phục các cử chỉ Quay lại, Màn hình chính và Ứng dụng gần đây trên HyperOS khi cậu dùng Nova, Niagara, Lawnchair hoặc bất kỳ trình khởi chạy nào khác. Ứng dụng hoạt động mà không cần root, ADB hay máy tính.",
  skip: "Bỏ qua đến nội dung",
  brandLabel: "Trang chủ HyperGesture",
  nav: { label: "Các phần", install: "Cài đặt", privacy: "Chính sách quyền riêng tư", github: "GitHub" },
  language: { label: "Ngôn ngữ", current: "Tiếng Việt" },

  hero: {
    title: "Trình khởi chạy của cậu, các cử chỉ của cậu",
    lede: "HyperOS sẽ loại bỏ các cử chỉ khi cậu chuyển sang trình khởi chạy khác. HyperGesture giúp khôi phục chúng mà không cần root, ADB hay máy tính.",
    download: "Tải xuống APK",
    downloadFacts: `${facts.version}, ${formatSize(facts.apkBytes, "vi-VN")}, Android ${facts.minAndroid}+`,
    howTo: "Cách cài đặt",
    qrLabel: "Mã QR để mở liên kết tải xuống tệp APK",
    qrText: "Đang dùng máy tính à? Hãy quét bằng camera điện thoại để mở liên kết tải xuống ngay tại đó nhé.",
    caption: "Khi vuốt sang bên, cậu sẽ thấy phần lồi màu tối và mũi tên giống hệt nút Quay lại của chính HyperOS.",
  },

  gestures: [
    { name: "Quay lại", how: "Vuốt vào từ mép trái hoặc mép phải" },
    { name: "Trang chủ", how: "Vuốt lên từ mép dưới" },
    { name: "Các ứng dụng gần đây", how: "Vuốt lên từ dưới cùng và giữ" },
    { name: "Ứng dụng trước đó", how: "Vuốt sang phải dọc theo cạnh dưới" },
    { name: "Ứng dụng tiếp theo", how: "Vuốt sang trái dọc theo cạnh dưới" },
    { name: "Vẽ vòng tròn để tìm kiếm", how: "Chạm và giữ vào giữa cạnh dưới màn hình, với Google làm trợ lý mặc định" },
    { name: "Màn hình chính ở chế độ ngang", how: "Lần vuốt lên đầu tiên sẽ hiển thị biểu tượng hình viên thuốc, và lần vuốt thứ hai trong vòng 2 giây sẽ đưa cậu về màn hình chính" },
  ],

  facts: {
    version: "Phiên bản",
    size: "Dung lượng",
    needs: "Cần",
    needsValue: `Android ${facts.minAndroid} trở lên`,
    license: "Giấy phép",
    licenseValue: "Miễn phí, theo giấy phép GPL-3.0-or-later",
    cert: "Chứng chỉ ký số SHA-256",
    affiliation: "Thông tin liên kết",
    affiliationValue: `Không liên kết với Xiaomi. <a href="${links.repo}">Nguồn trên GitHub</a>`,
  },

  why: {
    title: "HyperOS đã tắt tính năng cử chỉ của cậu. Ứng dụng này sẽ bật lại tính năng đó.",
    big: "HyperOS tích hợp các cử chỉ toàn màn hình vào trình khởi chạy mặc định. Nếu chuyển sang Nova, Niagara hoặc Lawnchair, điện thoại sẽ quay lại chế độ ba nút.",
    body: `HyperGesture là một ứng dụng miễn phí, mã nguồn mở giúp khôi phục lại các cử chỉ điều hướng. Ứng dụng này hoạt động mà không cần root, ADB, Shizuku hay máy tính, và cũng tương thích với bất kỳ điện thoại nào chạy Android ${facts.minAndroid} trở lên.`,
    limitsTitle: "Những gì ứng dụng này không thể làm",
    limits:
      "Ứng dụng này không thể bật tính năng điều hướng bằng cử chỉ của chính HyperOS, vì chỉ hệ thống mới được phép làm điều đó. Ứng dụng có thể mở cài đặt điều hướng để cậu ẩn thanh ba nút. Nếu HyperOS thiết lập lại chế độ điều hướng sau khi khởi động lại, ứng dụng sẽ hiển thị thông báo này nhưng không thể khôi phục lại cài đặt cũ.",
  },

  moves: {
    title: "Các cử chỉ Quay lại, Màn hình chính và Ứng dụng gần đây cho HyperOS",
    optional: "Bật tính năng chuyển đổi ứng dụng",
    circle: "Bật tính năng \"Vẽ vòng tròn để tìm kiếm\"",
    note: "Hãy kéo ngón tay về phía sau trước khi nhấc lên thì sẽ chẳng có gì xảy ra cả. Mọi khoảng cách và độ trễ đều có thể điều chỉnh trong phần Cài đặt cử chỉ.",
  },

  install: {
    title: "Cài đặt",
    intro: "HyperGesture không có trên Play Store, nên lần đầu cài đặt, Android sẽ hỏi thêm vài câu hỏi. Quá trình này mất khoảng năm phút.",
    more: `Thích cập nhật tự động không? <a href="${links.obtainium}">Thêm ứng dụng vào Obtainium</a>, hoặc xem tất cả các bản build trên <a href="${links.releases}">trang phát hành</a>. Hoặc bật tính năng Cập nhật trong HyperGesture, ứng dụng sẽ tự động kiểm tra GitHub để tìm bản phát hành mới mỗi khi cậu mở ứng dụng, tối đa một lần mỗi ngày.`,
    optional: "(tùy chọn)",
    steps: [
      {
        title: "Tải xuống tệp APK",
        body: ["Nhấn vào \"Tải xuống\" trên điện thoại của cậu nhé. Nếu trình duyệt hỏi, hãy cho phép cài đặt ứng dụng không rõ nguồn gốc, sau đó mở tệp <code>hypergesture.apk</code>."],
      },
      {
        title: "Vượt qua Play Protect",
        body: ["HyperGesture không có trên Play Store, nên Google chưa từng ghi nhận ứng dụng này trước đây. Cậu có thể sẽ thấy một trong những thông báo sau đây."],
        dialogs: [
          { name: "Nên quét ứng dụng trước khi cài đặt", action: "Nhấn vào ứng dụng Scan." },
          { name: "Gửi ứng dụng để kiểm tra bảo mật", action: "Nhấn vào \"Gửi ngay\" hoặc \"Không gửi\"." },
          {
            name: "Ứng dụng đã bị chặn để bảo vệ thiết bị của cậu",
            action:
              "Ứng dụng này xuất hiện ở Brazil, Ấn Độ và một số thị trường khác dành cho các ứng dụng có dịch vụ hỗ trợ người khuyết tật. Tắt Play Protect để cài đặt nhé. Mở Play Store, nhấn vào ảnh đại diện của cậu, sau đó chọn Play Protect, biểu tượng bánh răng cài đặt, rồi tắt tùy chọn \"Quét ứng dụng bằng Play Protect\". Cài đặt HyperGesture xong, hãy bật lại tính năng quét này nhé.",
          },
        ],
      },
      {
        title: "Cho phép các cài đặt bị hạn chế",
        body: [
          "Android sẽ chặn quyền truy cập tính năng hỗ trợ người khuyết tật đối với các ứng dụng cài đặt từ trình duyệt cho đến khi cậu cho phép. Hãy thử thực hiện bước 4 trước tiên để Android hiển thị tùy chọn này nhé.",
          `Sau đó ${path("Cài đặt &gt; Ứng dụng &gt; HyperGesture &gt; menu &gt; Cho phép cài đặt bị hạn chế")}`,
        ],
      },
      {
        title: "Bật tính năng này lên",
        body: [path("Cài đặt &gt; Trợ năng &gt; HyperGesture &gt; bật"), "Mở ứng dụng HyperGesture lên nhé. Thẻ đầu tiên sẽ hiển thị thông báo \"Các cử chỉ đã được bật\". Thử vuốt xem sao."],
      },
      {
        title: "Trên HyperOS, hãy giữ ứng dụng này luôn chạy nhé",
        body: ["Trong danh sách Cài đặt, nhấn vào Tự khởi động và cho phép nhé. Sau đó nhấn vào Thông tin ứng dụng, mở mục Nguồn và chọn Không có hạn chế, điều này sẽ cho phép ứng dụng chạy ngầm."],
      },
      {
        title: "Chuyển đổi giữa các ứng dụng",
        optional: true,
        body: ["Bật tính năng vuốt ngang, nhấn \"Cho phép\" và cấp quyền truy cập \"Sử dụng\"."],
      },
    ],
  },

  privacy: {
    title: "Chính sách quyền riêng tư",
    strips: "Ứng dụng chỉ nhận diện cử chỉ ở các dải hẹp dọc theo cạnh trái, phải và dưới màn hình.",
    claim: "Dịch vụ cử chỉ này không bao giờ đọc nội dung màn hình hay những gì cậu gõ, và cũng không gửi bất kỳ dữ liệu nào ra khỏi điện thoại của cậu.",
    body: [
      "Các cử chỉ cần sử dụng dịch vụ hỗ trợ truy cập, đây là một quyền truy cập khá mạnh mẽ. Ứng dụng này chỉ theo dõi các thao tác chạm vào các dải hẹp dọc theo viền màn hình và biến động tác vuốt thành các lệnh Quay lại, Màn hình chính, Ứng dụng gần đây hoặc chuyển sang ứng dụng khác.",
      "Khi tính năng chuyển đổi ứng dụng được bật, ứng dụng sẽ ghi nhận những ứng dụng cậu đã dùng trong sáu giờ qua, và danh sách đó sẽ được lưu trong bộ nhớ của điện thoại.",
      "Ứng dụng chỉ kết nối mạng để kiểm tra cập nhật, tính năng này sẽ bị tắt cho đến khi cậu bật lên. Sau đó, ứng dụng sẽ truy vấn API Releases của GitHub để lấy phiên bản mới nhất, tối đa một lần mỗi ngày khi cậu mở ứng dụng. Các quyền INTERNET và REQUEST_INSTALL_PACKAGES chỉ tồn tại để phục vụ cho việc kiểm tra này và bản cập nhật mà ứng dụng đề xuất cài đặt.",
      "Giống như ứng dụng, trang web này hoạt động mà không có quảng cáo, trình theo dõi hay yêu cầu tài khoản.",
      `Mã nguồn được công khai theo giấy phép GPL-3.0 và mọi bản phát hành đều được xây dựng dựa trên mã này. <a href="${links.repo}">Hãy đọc mã nguồn</a> nhé.`,
    ],
  },

  footer: {
    blurb: `Miễn phí và mã nguồn mở, được phát triển cùng <a href="${links.contributors}">các cộng tác viên</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Dự án",
    source: "Mã nguồn",
    releases: "Các bản phát hành",
    report: "Báo cáo sự cố",
    license: "Giấy phép GPL-3.0-or-later. Trang web này không có trình theo dõi.",
    trademarks:
      "Xiaomi, HyperOS và MIUI là các nhãn hiệu của Xiaomi. HyperGesture không liên kết với Xiaomi. Android là nhãn hiệu của Google LLC.",
    machine: `Được dịch bằng DeepL. Mời các bạn bản ngữ xem lại và đóng góp nhé.`,
  },

  notFound: {
    title: "Không tìm thấy trang",
    body: "Trang này không tồn tại.",
    back: "Truy cập trang chủ của HyperGesture",
  },
};
