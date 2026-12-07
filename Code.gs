/**
 * GOOGLE APPS SCRIPT — FULL 7-TAB DATABASE CHO THANH HƯƠNG SHOP ĐÀ NẴNG
 * Các Sheet tự động tạo: BaoGia, SanPham, DanhMuc, ImageSlider, KhachHangNoiGi, Blog, CauHinhCMS
 */

const ADMIN_USER = "admin"; // Đổi tên đăng nhập Admin của bạn tại đây
const ADMIN_PASS = "thanhhuong@2026"; // Đổi mật khẩu Admin của bạn tại đây
const NOTIFY_EMAIL = ""; // (Tùy chọn) Điền Gmail nhận thông báo khi có khách gửi báo giá

const SEED_CATEGORIES = [
  "Sành Sứ Bàn Ăn",
  "Thủy Tinh & Pha Lê",
  "Bình Hoa & Nội Thất",
  "Ấm Trà Nghệ Thuật",
  "Gia Dụng Nhà Bếp",
];

const SEED_PRODUCTS = [
  {
    id: "sp-01",
    sku: "TH-SS-016",
    name: "Bộ Đồ Ăn Gốm Sứ Men Ngọc 16 Món",
    category: "Sành Sứ Bàn Ăn",
    brand: "Bát Tràng Artisan",
    badge: "Nổi bật",
    price: 1250000,
    showPrice: false,
    visible: true,
    material: "Sứ xương cao cấp phủ men ngọc rạn nhẹ",
    dimensions: "6 chén cơm, 4 đĩa tròn, 2 tô canh, 4 gác đũa",
    weight: "4.8 kg",
    origin: "Bát Tràng, Việt Nam",
    warranty: "Đổi mới 1-1 trong 7 ngày",
    heatResistance: "Chịu nhiệt -20°C đến 220°C",
    viewsCount: 342,
    cartAdds: 89,
    description: "Sắc men ngọc dịu mắt giúp mâm cơm gia đình thêm ấm cúng.",
  },
  {
    id: "sp-02",
    sku: "TH-BH-003",
    name: "Bộ 3 Bình Hoa Gốm Nhám Nghệ Thuật",
    category: "Bình Hoa & Nội Thất",
    brand: "Thanh Hương Studio",
    badge: "Mới về",
    price: 680000,
    showPrice: false,
    visible: true,
    material: "Gốm đất nung phủ men lì tự nhiên",
    dimensions: "Cao 18cm · 22cm · 26cm",
    weight: "2.1 kg",
    origin: "Thủ công Việt Nam",
    warranty: "Bảo hành men màu trọn đời",
    heatResistance: "Chống thấm nước tuyệt đối",
    viewsCount: 256,
    cartAdds: 64,
    description:
      "Ba dáng bình tối giản phối màu kem cát, đất nung và xanh xô thơm.",
  },
  {
    id: "sp-03",
    sku: "TH-PL-104",
    name: "Bộ Bình Rót & 4 Ly Pha Lê Khắc Rãnh",
    category: "Thủy Tinh & Pha Lê",
    brand: "Bohemia Crystal",
    badge: "Được ưa chuộng",
    price: 1490000,
    showPrice: false,
    visible: true,
    material: "Pha lê không chì độ trong suốt cao",
    dimensions: "Bình 1.1L + 4 ly chân cao 280ml",
    weight: "2.6 kg",
    origin: "Nhập khẩu châu Âu",
    warranty: "Bảo hành độ trong suốt 24 tháng",
    heatResistance: "Chịu nhiệt 0°C – 70°C",
    viewsCount: 398,
    cartAdds: 112,
    description: "Đường cắt rãnh dọc phản chiếu ánh sáng lấp lánh sang trọng.",
  },
  {
    id: "sp-04",
    sku: "TH-AT-209",
    name: "Bộ Ấm Trà Sứ Vẽ Lam Kèm Khay Tre",
    category: "Ấm Trà Nghệ Thuật",
    brand: "Thanh Hương Heritage",
    badge: "Nổi bật",
    price: 890000,
    showPrice: false,
    visible: true,
    material: "Sứ trắng vẽ tay men lam & quai mây đan",
    dimensions: "Ấm 650ml + 4 chén + 4 đĩa lót + khay tre",
    weight: "1.9 kg",
    origin: "Làng gốm truyền thống",
    warranty: "Đổi mới 1-1 nếu lỗi men",
    heatResistance: "Chịu sốc nhiệt nước sôi 100°C",
    viewsCount: 289,
    cartAdds: 73,
    description:
      "Họa tiết hoa cúc cổ điển vẽ tay tinh xảo kết hợp quai mây cách nhiệt.",
  },
  {
    id: "sp-05",
    sku: "TH-GD-305",
    name: "Set 5 Hũ Thủy Tinh Nắp Gỗ Tràm & Ống Đũa Sứ",
    category: "Gia Dụng Nhà Bếp",
    brand: "Lock&Glass Home",
    badge: "Mới về",
    price: 540000,
    showPrice: false,
    visible: true,
    material: "Thủy tinh Borosilicate + gỗ tràm",
    dimensions: "450ml – 1.800ml (5 hũ + 1 ống sứ)",
    weight: "2.4 kg",
    origin: "Tuyển chọn Thanh Hương",
    warranty: "Bảo hành ron kín khí 12 tháng",
    heatResistance: "Chịu nhiệt -20°C đến 150°C",
    viewsCount: 310,
    cartAdds: 95,
    description: "Bảo quản hạt cà phê, ngũ cốc, gia vị khô chống ẩm tuyệt đối.",
  },
  {
    id: "sp-06",
    sku: "TH-NT-402",
    name: "Đèn Bàn Gốm Sứ Khắc Rãnh Chao Vải Linen",
    category: "Bình Hoa & Nội Thất",
    brand: "Thanh Hương Studio",
    badge: "",
    price: 1120000,
    showPrice: false,
    visible: true,
    material: "Thân gốm sứ men mờ & chao vải linen",
    dimensions: "Cao 42cm · Chao 26cm",
    weight: "2.2 kg",
    origin: "Thiết kế nội thất",
    warranty: "Bảo hành phần điện 24 tháng",
    heatResistance: "220V – 50Hz, bóng LED E27 7W",
    viewsCount: 194,
    cartAdds: 41,
    description:
      "Ánh sáng vàng ấm dịu mắt kết hợp thân gốm tạo hình điêu khắc mềm mại.",
  },
  {
    id: "sp-07",
    sku: "TH-SS-006",
    name: "Bộ 6 Chén Cơm Sứ Trắng Viền Men Ngọc",
    category: "Sành Sứ Bàn Ăn",
    brand: "Bát Tràng Artisan",
    badge: "",
    price: 360000,
    showPrice: false,
    visible: true,
    material: "Sứ cao cấp nung nhiệt độ cao",
    dimensions: "Đường kính 11.5cm · Cao 6cm",
    weight: "1.3 kg",
    origin: "Bát Tràng, Việt Nam",
    warranty: "Đổi mới 1-1 nếu sứt mẻ",
    heatResistance: "An toàn lò vi sóng & máy rửa chén",
    viewsCount: 220,
    cartAdds: 58,
    description: "Dáng chén vừa tay, lòng sâu giữ nhiệt tốt.",
  },
  {
    id: "sp-08",
    sku: "TH-PL-084",
    name: "Bộ 4 Ly Pha Lê Chân Cao Thân Khía",
    category: "Thủy Tinh & Pha Lê",
    brand: "Bohemia Crystal",
    badge: "",
    price: 720000,
    showPrice: false,
    visible: true,
    material: "Pha lê cao cấp siêu nhẹ",
    dimensions: "300ml · Cao 22cm",
    weight: "1.1 kg",
    origin: "Nhập khẩu châu Âu",
    warranty: "Bảo hành độ trong suốt 24 tháng",
    heatResistance: "Chịu nhiệt 0°C – 70°C",
    viewsCount: 175,
    cartAdds: 46,
    description: "Miệng ly cắt laser mỏng tinh tế.",
  },
  {
    id: "sp-09",
    sku: "TH-BH-009",
    name: "Bình Hoa Gốm Terracotta Quai Tròn Cỡ Trung",
    category: "Bình Hoa & Nội Thất",
    brand: "Thanh Hương Studio",
    badge: "",
    price: 290000,
    showPrice: false,
    visible: true,
    material: "Đất nung tự nhiên mộc mạc",
    dimensions: "Cao 21cm · Bụng 16cm",
    weight: "0.9 kg",
    origin: "Thủ công Việt Nam",
    warranty: "Đổi mới 7 ngày",
    heatResistance: "Chống thấm bên trong",
    viewsCount: 155,
    cartAdds: 38,
    description: "Tông màu đất nung ấm áp gần gũi thiên nhiên.",
  },
  {
    id: "sp-10",
    sku: "TH-AT-210",
    name: "Bộ Khay Tre Đan & 4 Chén Trà Men Lam",
    category: "Ấm Trà Nghệ Thuật",
    brand: "Thanh Hương Heritage",
    badge: "",
    price: 490000,
    showPrice: false,
    visible: true,
    material: "Sứ vẽ lam & tre tự nhiên",
    dimensions: "Khay 36×24cm + 4 chén",
    weight: "1.2 kg",
    origin: "Làng nghề truyền thống",
    warranty: "Bảo hành khay tre 12 tháng",
    heatResistance: "Chịu nhiệt 100°C",
    viewsCount: 148,
    cartAdds: 32,
    description: "Bộ chén trà nhỏ gọn kèm khay tre đan tinh xảo.",
  },
  {
    id: "sp-11",
    sku: "TH-GD-311",
    name: "Bộ 3 Hũ Thủy Tinh Chịu Nhiệt Đựng Hạt & Trà",
    category: "Gia Dụng Nhà Bếp",
    brand: "Lock&Glass Home",
    badge: "Nổi bật",
    price: 320000,
    showPrice: false,
    visible: true,
    material: "Thủy tinh Borosilicate + nắp gỗ",
    dimensions: "600ml · 900ml · 1.200ml",
    weight: "1.1 kg",
    origin: "Tuyển chọn Thanh Hương",
    warranty: "Bảo hành ron kín khí 12 tháng",
    heatResistance: "Chịu nhiệt -20°C đến 150°C",
    viewsCount: 190,
    cartAdds: 52,
    description:
      "Thành thủy tinh dày dặn trong suốt giúp giữ bếp luôn ngăn nắp.",
  },
  {
    id: "sp-12",
    sku: "TH-PL-012",
    name: "Tô Thủy Tinh Trang Trí Bàn Trà Ánh Hổ Phách",
    category: "Thủy Tinh & Pha Lê",
    brand: "Thanh Hương Studio",
    badge: "Mới về",
    price: 410000,
    showPrice: false,
    visible: true,
    material: "Thủy tinh thổi thủ công dày dặn",
    dimensions: "Đường kính 18cm · Cao 8.5cm",
    weight: "0.85 kg",
    origin: "Tuyển chọn Thanh Hương",
    warranty: "Đổi mới 7 ngày",
    heatResistance: "Chịu nhiệt 0°C – 80°C",
    viewsCount: 132,
    cartAdds: 27,
    description: "Tạo điểm nhấn tinh tế cho bàn trà, bàn đầu giường.",
  },
];

const SEED_SLIDES = [
  {
    id: "sl-1",
    badge: "Showroom 10 Lê Hồng Phong",
    title: "Không Gian Trưng Bày Sành Sứ & Nội Thất",
    desc: "Hàng trăm mẫu mã sắp xếp tinh gọn, mở cửa 08:00 – 21:00 mỗi ngày.",
    cat: "",
    btnText: "",
    image: "",
  },
  {
    id: "sl-2",
    badge: "Bộ Sưu Tập Bàn Ăn",
    title: "Gốm Sứ Men Ngọc & Sứ Xương Cao Cấp",
    desc: "An toàn với máy rửa chén, nung khử chì ở 1.300°C.",
    cat: "Sành Sứ Bàn Ăn",
    btnText: "Xem Sành Sứ Bàn Ăn",
    image: "",
  },
  {
    id: "sl-3",
    badge: "Thủy Tinh & Pha Lê",
    title: "Pha Lê Không Chì Ánh Kim Lấp Lánh",
    desc: "Lựa chọn hoàn hảo cho bàn tiệc và quà tặng tân gia.",
    cat: "Thủy Tinh & Pha Lê",
    btnText: "Xem Thủy Tinh & Pha Lê",
    image: "",
  },
  {
    id: "sl-4",
    badge: "Nghệ Thuật Thưởng Trà",
    title: "Ấm Chén Vẽ Lam Thủ Công & Khay Tre",
    desc: "Nét đẹp truyền thống hòa quyện phong cách sống hiện đại.",
    cat: "Ấm Trà Nghệ Thuật",
    btnText: "Xem Ấm Trà Nghệ Thuật",
    image: "",
  },
];

const SEED_TESTIMONIALS = [
  {
    id: "t-1",
    author: "Chị Ngọc Lan — Q. Hải Châu, Đà Nẵng",
    stars: 5,
    quote:
      "Xem mẫu trên web rồi lưu vào giỏ gửi shop, nhân viên gọi báo giá rất nhanh và hẹn mình ghé 10 Lê Hồng Phong xem trực tiếp.",
  },
  {
    id: "t-2",
    author: "Anh Hoàng Minh — Q. Sơn Trà, Đà Nẵng",
    stars: 5,
    quote:
      "Quán mình nhập sỉ ly pha lê và hũ thủy tinh nắp gỗ ở Thanh Hương Shop suốt 3 năm nay. Giá báo sỉ cực kỳ tốt, hàng luôn sẵn kho.",
  },
  {
    id: "t-3",
    author: "Cô Thu Hà — Q. Thanh Khê, Đà Nẵng",
    stars: 5,
    quote:
      "Nhân viên tư vấn rất có tâm, gửi hình thật qua Zalo và giao tận nhà ở Thanh Khê trong buổi sáng.",
  },
];

const SEED_BLOGS = [
  {
    id: "blog-1",
    category: "Kiến thức Sành Sứ",
    title:
      "Cách Phân Biệt Sứ Xương Cao Cấp Và Sứ Thường Khi Chọn Bộ Đồ Ăn Gia Đình",
    status: "Đã xuất bản",
    readTime: "4 phút đọc",
    date: "04/12/2026",
    relatedCategory: "Sành Sứ Bàn Ăn",
    excerpt:
      "Bí quyết kiểm tra độ thấu quang, âm thanh khi gõ nhẹ và lớp men nung khử chì.",
    content:
      "Khi chọn mua bộ đồ ăn sử dụng hằng ngày cho gia đình, chất liệu xương sứ và lớp men phủ quyết định trực tiếp đến độ bền lẫn sự an toàn sức khỏe.",
    image: "",
  },
  {
    id: "blog-2",
    category: "Bảo quản Thủy Tinh",
    title: "Bí Quyết Giữ Ly Pha Lê & Thủy Tinh Luôn Sáng Bóng Như Mới Tại Nhà",
    status: "Đã xuất bản",
    readTime: "3 phút đọc",
    date: "29/11/2026",
    relatedCategory: "Thủy Tinh & Pha Lê",
    excerpt:
      "Chỉ với giấm trắng hoặc chanh tươi, bộ ly pha lê sẽ sáng lấp lánh trở lại.",
    content:
      "Ngâm ly trong nước ấm pha một ít giấm trắng hoặc nước cốt chanh khoảng 5 phút, sau đó tráng sạch và lau khô bằng khăn microfiber.",
    image: "",
  },
  {
    id: "blog-3",
    category: "Quà Tặng Tân Gia",
    title:
      "Gợi Ý 5 Món Quà Tân Gia Sành Sứ – Thủy Tinh Sang Trọng, Ý Nghĩa Tại Đà Nẵng",
    status: "Đã xuất bản",
    readTime: "5 phút đọc",
    date: "22/11/2026",
    relatedCategory: "Ấm Trà Nghệ Thuật",
    excerpt:
      "Gợi ý quà tân gia thiết thực từ bộ ấm trà vẽ lam đến set hũ thủy tinh nắp gỗ.",
    content:
      "Tại Thanh Hương Shop (10 Lê Hồng Phong, Hải Châu), cửa hàng hỗ trợ gói hộp quà sang trọng và kèm thiệp chúc mừng miễn phí.",
    image: "",
  },
  {
    id: "blog-4",
    category: "Trang trí Nội Thất",
    title:
      "Nghệ Thuật Phối Bình Hoa Gốm Nhám & Đèn Bàn Cho Phòng Khách Tối Giản",
    status: "Bản nháp",
    readTime: "4 phút đọc",
    date: "15/11/2026",
    relatedCategory: "Bình Hoa & Nội Thất",
    excerpt:
      "Quy tắc bộ 3 độ cao cùng ánh sáng vàng ấm 3000K giúp phòng khách thêm ấm áp.",
    content:
      "Áp dụng quy tắc nhóm 3 bình hoa có chiều cao chênh lệch nhau (18cm – 22cm – 26cm) với các tông màu đất nung, kem cát và xanh xô thơm.",
    image: "",
  },
];

function ensureSheet(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length)
      .setFontWeight("bold")
      .setBackground("#F2EAE0");
  }
  return sh;
}

function initDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const baoGia = ensureSheet(ss, "BaoGia", [
    "Mã Yêu Cầu",
    "Thời Gian",
    "Khách Hàng",
    "SĐT / Zalo",
    "Kênh Liên Hệ",
    "Số Lượng",
    "Chi Tiết Sản Phẩm",
    "Ghi Chú Nội Bộ",
    "Trạng Thái",
  ]);
  const sanPham = ensureSheet(ss, "SanPham", [
    "ID",
    "SKU",
    "Tên Sản Phẩm",
    "Danh Mục",
    "Thương Hiệu",
    "Ticker",
    "Giá Tham Khảo",
    "Công Khai Giá",
    "Hiển Thị",
    "Chất Liệu",
    "Kích Thước",
    "Trọng Lượng",
    "Xuất Xứ",
    "Bảo Hành",
    "Chịu Nhiệt",
    "Lượt Xem",
    "Lượt Lưu Giỏ",
    "Mô Tả",
    "Ảnh (URL/Data)",
  ]);
  const danhMuc = ensureSheet(ss, "DanhMuc", ["Tên Danh Mục"]);
  const slider = ensureSheet(ss, "ImageSlider", [
    "ID",
    "Nhãn",
    "Tiêu Đề",
    "Mô Tả",
    "Danh Mục Liên Kết",
    "Nút CTA",
    "Ảnh",
  ]);
  const nhanXet = ensureSheet(ss, "KhachHangNoiGi", [
    "ID",
    "Khách Hàng",
    "Số Sao",
    "Nội Dung",
  ]);
  const blog = ensureSheet(ss, "Blog", [
    "ID",
    "Chuyên Mục",
    "Tiêu Đề",
    "Trạng Thái",
    "Thời Gian Đọc",
    "Ngày Đăng",
    "Danh Mục Liên Quan",
    "Tóm Tắt SEO",
    "Nội Dung",
    "Ảnh Bìa",
  ]);
  const cms = ensureSheet(ss, "CauHinhCMS", ["Key", "Giá Trị"]);

  if (danhMuc.getLastRow() <= 1) {
    SEED_CATEGORIES.forEach((c) => danhMuc.appendRow([c]));
  }
  if (sanPham.getLastRow() <= 1) {
    SEED_PRODUCTS.forEach((p) =>
      sanPham.appendRow([
        p.id,
        p.sku,
        p.name,
        p.category,
        p.brand,
        p.badge,
        p.price,
        p.showPrice,
        p.visible,
        p.material,
        p.dimensions,
        p.weight,
        p.origin,
        p.warranty,
        p.heatResistance,
        p.viewsCount,
        p.cartAdds,
        p.description,
        p.image || "",
      ]),
    );
  }
  if (slider.getLastRow() <= 1) {
    SEED_SLIDES.forEach((sl) =>
      slider.appendRow([
        sl.id,
        sl.badge,
        sl.title,
        sl.desc,
        sl.cat,
        sl.btnText,
        sl.image,
      ]),
    );
  }
  if (nhanXet.getLastRow() <= 1) {
    SEED_TESTIMONIALS.forEach((t) =>
      nhanXet.appendRow([t.id, t.author, t.stars, t.quote]),
    );
  }
  if (blog.getLastRow() <= 1) {
    SEED_BLOGS.forEach((b) =>
      blog.appendRow([
        b.id,
        b.category,
        b.title,
        b.status,
        b.readTime,
        b.date,
        b.relatedCategory,
        b.excerpt,
        b.content,
        b.image,
      ]),
    );
  }
  if (cms.getLastRow() <= 1) {
    cms.appendRow(["hotline", "093 548 3842"]);
    cms.appendRow(["hours", "08:00 – 21:00"]);
    cms.appendRow(["address", "10 Lê Hồng Phong, Quận Hải Châu, TP. Đà Nẵng"]);
    cms.appendRow([
      "bannerTitle",
      "Tinh Hoa Sành Sứ & Thủy Tinh Cho Không Gian Sống Đà Nẵng",
    ]);
    cms.appendRow(["adminPass", ADMIN_PASS]);
  }
  return { baoGia, sanPham, danhMuc, slider, nhanXet, blog, cms };
}

function readAllData() {
  const s = initDatabase();

  const categories = s.danhMuc
    .getDataRange()
    .getValues()
    .slice(1)
    .map((r) => String(r[0]))
    .filter(Boolean);

  const products = s.sanPham
    .getDataRange()
    .getValues()
    .slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      id: String(r[0]),
      sku: String(r[1]),
      name: String(r[2]),
      category: String(r[3]),
      brand: String(r[4]),
      badge: String(r[5] || ""),
      price: Number(r[6] || 0),
      showPrice: r[7] === true || r[7] === "TRUE",
      visible: r[8] !== false && r[8] !== "FALSE",
      material: String(r[9]),
      dimensions: String(r[10]),
      weight: String(r[11]),
      origin: String(r[12]),
      warranty: String(r[13]),
      heatResistance: String(r[14]),
      viewsCount: Number(r[15] || 0),
      cartAdds: Number(r[16] || 0),
      description: String(r[17] || ""),
      image: String(r[18] || ""),
    }));

  const slides = s.slider
    .getDataRange()
    .getValues()
    .slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      id: String(r[0]),
      badge: String(r[1]),
      title: String(r[2]),
      desc: String(r[3]),
      cat: String(r[4]),
      btnText: String(r[5]),
      image: String(r[6] || ""),
    }));

  const testimonials = s.nhanXet
    .getDataRange()
    .getValues()
    .slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      id: String(r[0]),
      author: String(r[1]),
      stars: Number(r[2] || 5),
      quote: String(r[3]),
    }));

  const blogPosts = s.blog
    .getDataRange()
    .getValues()
    .slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      id: String(r[0]),
      category: String(r[1]),
      title: String(r[2]),
      status: String(r[3] || "Đã xuất bản"),
      readTime: String(r[4] || "4 phút đọc"),
      date: String(r[5] || ""),
      relatedCategory: String(r[6] || ""),
      excerpt: String(r[7] || ""),
      content: String(r[8] || ""),
      image: String(r[9] || ""),
    }));

  const cmsObj = {};
  s.cms
    .getDataRange()
    .getValues()
    .slice(1)
    .forEach((r) => {
      if (r[0]) cmsObj[String(r[0])] = String(r[1] || "");
    });

  const quotes = {};
  s.baoGia
    .getDataRange()
    .getValues()
    .slice(1)
    .forEach((r) => {
      const code = String(r[0] || "");
      if (!code) return;
      let items = [];
      try {
        items = JSON.parse(r[6]);
      } catch (err) {
        items = [
          { name: String(r[6]), variantLabel: "", qty: Number(r[5] || 1) },
        ];
      }
      quotes[code] = {
        code,
        time: String(r[1] || ""),
        customer: String(r[2] || ""),
        phone: String(r[3] || ""),
        channel: String(r[4] || ""),
        itemCount: Number(r[5] || 0),
        items,
        note: String(r[7] || ""),
        status: String(r[8] || "Mới tiếp nhận"),
      };
    });

  return {
    categories,
    products,
    slides,
    testimonials,
    blogPosts,
    cms: cmsObj,
    quotes,
  };
}

function rewriteSheetRows(sheet, headers, rows) {
  sheet.clearContents();
  sheet.appendRow(headers);
  sheet
    .getRange(1, 1, 1, headers.length)
    .setFontWeight("bold")
    .setBackground("#F2EAE0");
  rows.forEach((row) => sheet.appendRow(row));
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function verifyToken(token) {
  if (!token) return false;
  const saved =
    PropertiesService.getScriptProperties().getProperty("ADMIN_TOKEN");
  return saved && token === saved;
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "bootstrap";
  const d = readAllData();

  if (action === "bootstrap") {
    return jsonResponse({
      ok: true,
      cms: {
        hotline: d.cms.hotline,
        hours: d.cms.hours,
        address: d.cms.address,
        bannerTitle: d.cms.bannerTitle,
      },
      categories: d.categories,
      products: d.products,
      slides: d.slides,
      testimonials: d.testimonials,
      blogPosts: d.blogPosts.filter((b) => b.status !== "Bản nháp"),
    });
  }

  if (action === "quote_status") {
    const code = String((e.parameter && e.parameter.code) || "").toUpperCase();
    const q = d.quotes[code];
    if (!q)
      return jsonResponse({ ok: false, error: "Không tìm thấy mã yêu cầu" });
    return jsonResponse({
      ok: true,
      quote: {
        code: q.code,
        time: q.time,
        customer: q.customer,
        itemCount: q.itemCount,
        status: q.status,
      },
    });
  }

  if (action === "admin_data") {
    const token = (e && e.parameter && e.parameter.token) || "";
    if (!verifyToken(token))
      return jsonResponse({ ok: false, error: "Unauthorized" });
    return jsonResponse({
      ok: true,
      cms: d.cms,
      categories: d.categories,
      products: d.products,
      slides: d.slides,
      testimonials: d.testimonials,
      blogPosts: d.blogPosts,
      quotes: d.quotes,
    });
  }

  return jsonResponse({
    ok: true,
    message: "Thanh Huong Shop 7-Tab Database Ready",
  });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return jsonResponse({ ok: false, error: "Invalid JSON" });
  }

  const action = body.action || "";
  const s = initDatabase();

  if (action === "create_quote") {
    const code =
      body.code || "BG-" + Math.floor(100000 + Math.random() * 900000);
    const timeStr = Utilities.formatDate(
      new Date(),
      "Asia/Ho_Chi_Minh",
      "dd/MM/yyyy HH:mm",
    );
    const items = Array.isArray(body.items) ? body.items : [];
    const itemCount = items.reduce((sum, i) => sum + (i.qty || 1), 0);
    s.baoGia.appendRow([
      code,
      timeStr,
      body.customer || "",
      body.phone || "",
      body.channel || "",
      itemCount,
      JSON.stringify(items),
      body.note || "",
      "Mới tiếp nhận",
    ]);

    if (NOTIFY_EMAIL) {
      const listTxt = items
        .map((it) => `- ${it.name} (${it.variantLabel || ""}) x${it.qty}`)
        .join("\n");
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        `[Thanh Hương Shop] Yêu cầu báo giá mới ${code}`,
        `Khách: ${body.customer}\nSĐT/Zalo: ${body.phone}\n\nSản phẩm:\n${listTxt}`,
      );
    }
    return jsonResponse({ ok: true, code });
  }

  if (action === "track_stat") {
    const rows = s.sanPham.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(body.productId)) {
        if (body.type === "view")
          s.sanPham.getRange(i + 1, 16).setValue(Number(rows[i][15] || 0) + 1);
        if (body.type === "cart")
          s.sanPham
            .getRange(i + 1, 17)
            .setValue(Number(rows[i][16] || 0) + Number(body.qty || 1));
        break;
      }
    }
    return jsonResponse({ ok: true });
  }

  if (action === "admin_login") {
    let savedPass = ADMIN_PASS;
    s.cms
      .getDataRange()
      .getValues()
      .slice(1)
      .forEach((r) => {
        if (r[0] === "adminPass" && r[1]) savedPass = String(r[1]);
      });
    if (body.user === ADMIN_USER && body.pass === savedPass) {
      const token = Utilities.getUuid();
      PropertiesService.getScriptProperties().setProperty("ADMIN_TOKEN", token);
      return jsonResponse({ ok: true, token });
    }
    return jsonResponse({ ok: false, error: "Sai tài khoản hoặc mật khẩu" });
  }

  if (action === "admin_save") {
    if (!verifyToken(body.token))
      return jsonResponse({ ok: false, error: "Unauthorized" });

    if (Array.isArray(body.categories)) {
      rewriteSheetRows(
        s.danhMuc,
        ["Tên Danh Mục"],
        body.categories.map((c) => [c]),
      );
    }
    if (Array.isArray(body.products)) {
      rewriteSheetRows(
        s.sanPham,
        [
          "ID",
          "SKU",
          "Tên Sản Phẩm",
          "Danh Mục",
          "Thương Hiệu",
          "Ticker",
          "Giá Tham Khảo",
          "Công Khai Giá",
          "Hiển Thị",
          "Chất Liệu",
          "Kích Thước",
          "Trọng Lượng",
          "Xuất Xứ",
          "Bảo Hành",
          "Chịu Nhiệt",
          "Lượt Xem",
          "Lượt Lưu Giỏ",
          "Mô Tả",
          "Ảnh (URL/Data)",
        ],
        body.products.map((p) => [
          p.id,
          p.sku,
          p.name,
          p.category,
          p.brand,
          p.badge || "",
          p.price || 0,
          !!p.showPrice,
          p.visible !== false,
          p.material || "",
          p.dimensions || "",
          p.weight || "",
          p.origin || "",
          p.warranty || "",
          p.heatResistance || "",
          p.viewsCount || 0,
          p.cartAdds || 0,
          p.description || "",
          p.image && !p.image.startsWith("data:image/jpeg;base64,/9j/4AAQ")
            ? p.image
            : "",
        ]),
      );
    }
    if (Array.isArray(body.slides)) {
      rewriteSheetRows(
        s.slider,
        [
          "ID",
          "Nhãn",
          "Tiêu Đề",
          "Mô Tả",
          "Danh Mục Liên Kết",
          "Nút CTA",
          "Ảnh",
        ],
        body.slides.map((sl) => [
          sl.id,
          sl.badge || "",
          sl.title || "",
          sl.desc || "",
          sl.cat || "",
          sl.btnText || "",
          sl.image && !sl.image.startsWith("data:image/jpeg;base64,/9j/4AAQ")
            ? sl.image
            : "",
        ]),
      );
    }
    if (Array.isArray(body.testimonials)) {
      rewriteSheetRows(
        s.nhanXet,
        ["ID", "Khách Hàng", "Số Sao", "Nội Dung"],
        body.testimonials.map((t) => [t.id, t.author, t.stars || 5, t.quote]),
      );
    }
    if (Array.isArray(body.blogPosts)) {
      rewriteSheetRows(
        s.blog,
        [
          "ID",
          "Chuyên Mục",
          "Tiêu Đề",
          "Trạng Thái",
          "Thời Gian Đọc",
          "Ngày Đăng",
          "Danh Mục Liên Quan",
          "Tóm Tắt SEO",
          "Nội Dung",
          "Ảnh Bìa",
        ],
        body.blogPosts.map((b) => [
          b.id,
          b.category,
          b.title,
          b.status || "Đã xuất bản",
          b.readTime || "",
          b.date || "",
          b.relatedCategory || "",
          b.excerpt || "",
          b.content || "",
          b.image && !b.image.startsWith("data:image/jpeg;base64,/9j/4AAQ")
            ? b.image
            : "",
        ]),
      );
    }
    if (body.cms && typeof body.cms === "object") {
      const cmsRows = Object.entries(body.cms).map(([k, v]) => [k, String(v)]);
      if (body.adminPass) cmsRows.push(["adminPass", body.adminPass]);
      rewriteSheetRows(s.cms, ["Key", "Giá Trị"], cmsRows);
    }
    if (body.quotes && typeof body.quotes === "object") {
      const rows = s.baoGia.getDataRange().getValues();
      const rowMap = {};
      for (let i = 1; i < rows.length; i++) rowMap[String(rows[i][0])] = i + 1;
      Object.values(body.quotes).forEach((q) => {
        if (rowMap[q.code]) {
          s.baoGia.getRange(rowMap[q.code], 8).setValue(q.note || "");
          s.baoGia
            .getRange(rowMap[q.code], 9)
            .setValue(q.status || "Mới tiếp nhận");
        }
      });
    }
    return jsonResponse({ ok: true });
  }

  return jsonResponse({ ok: false, error: "Unknown action" });
}
