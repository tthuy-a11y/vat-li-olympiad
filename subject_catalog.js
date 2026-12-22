/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — SUBJECT CONFIG, 6 DOMAINS, 6 WORLD TRADITIONS,
   4 PROGRESSIVE LEVELS (L6–12), CLASSIC LIBRARY & INTERNATIONAL CONTEST ATLAS
   ========================================================================== */

window.SUBJECT_CONFIG = {
  subjectKey: 'physics',
  storagePrefix: 'vatli_',
  brandTitle: 'Vật Lí Olympiad',
  brandSymbol: '⚡',
  encyclopediaLabel: 'Định Luật & Công Thức',
  levels: [1, 2, 3, 4],
  levelCodePrefix: { 1: 'C1', 2: 'C2', 3: 'C3', 4: 'C4' },
  levelShort: {
    1: 'Cấp 1 (L6–7)',
    2: 'Cấp 2 (L8–9 Chuyên)',
    3: 'Cấp 3 (L10–11)',
    4: 'Cấp 4 (QG & QT)'
  },
  levelPill: {
    1: 'Cấp 1·6-7',
    2: 'Cấp 2·8-9',
    3: 'Cấp 3·10-11',
    4: 'Cấp 4·QG-QT'
  },
  keypadTokens: [
    { label: 'a/b', insert: '/', title: 'Phân số' },
    { label: '−', insert: '-', title: 'Dấu âm' },
    { label: '×10ⁿ', insert: 'e', title: 'Ký hiệu mũ khoa học (ví dụ 3e8)' },
    { label: '√', insert: '√(', title: 'Căn bậc hai' },
    { label: 'π', insert: 'π', title: 'Số Pi' },
    { label: 'Ω', insert: 'Ω', title: 'Ôm (Điện trở)' },
    { label: 'μ', insert: 'μ', title: 'Micro / Hệ số ma sát' },
    { label: 'Δ', insert: 'Δ', title: 'Độ biến thiên Delta' }
  ]
};

window.DOMAIN_CATALOG_V15 = [
  { key: 'mech', order: 1, icon: '①', short: 'Cơ học & Động lực', label: 'Trục 1: Cơ Học, Động Lực Học, Bảo Toàn & Vật Rắn' },
  { key: 'thermo', order: 2, icon: '②', short: 'Nhiệt & Khí lý tưởng', label: 'Trục 2: Nhiệt Học, Chuyển Pha & Nhiệt Động Lực Học' },
  { key: 'elec', order: 3, icon: '③', short: 'Điện & Từ trường', label: 'Trục 3: Mạch Điện, Tĩnh Điện, Cảm Ứng Điện Từ & RLC' },
  { key: 'opt', order: 4, icon: '④', short: 'Quang hình & Sóng ánh sáng', label: 'Trục 4: Quang Hình Học, Hệ Thấu Kính – Lăng Kính & Giao Thoa' },
  { key: 'wave', order: 5, icon: '⑤', short: 'Dao động, Sóng & Lượng tử', label: 'Trục 5: Dao Động Cơ, Sóng Âm/Cơ & Vật Lý Hiện Đại' },
  { key: 'exp', order: 6, icon: '⑥', short: 'Thực nghiệm & Đồ thị', label: 'Trục 6: Phương Pháp Thực Nghiệm, Hộp Đen, Thứ Nguyên & Sai Số' }
];

window.TRADITION_CATALOG_V15 = [
  { key: 'vn', flag: 'VN', short: 'Chuyên & HSG Việt Nam', label: 'Việt Nam: Vào 10 Chuyên Lý (KHTN, ĐHSP, PTNK, Ams, Lam Sơn, PBC) • HSG Tỉnh • Olympic 30/4 • Duyên Hải • VPhO' },
  { key: 'ru_eu', flag: 'Nga/Đông Âu', short: 'Trường phái Nga (Kvant/Savchenko)', label: 'Nga & Đông Âu: Tạp chí Kvant • All-Russian Olympiad • Savchenko • Irodov • Krotov • Moscow Physics Olympiad' },
  { key: 'us', flag: 'Mỹ/Bắc Mỹ', short: 'Bắc Mỹ (F=ma / USAPhO / PUPC)', label: 'Bắc Mỹ: F=ma • USAPhO • Physics Bowl (AAPT) • Princeton PUPC • Sir Isaac Newton (SIN Waterloo)' },
  { key: 'asia', flag: 'Châu Á/IJSO', short: 'Châu Á – TBD (IJSO / SJPO / APhO)', label: 'Châu Á – TBD: IJSO Quốc tế • SJPO & SPhO Singapore • APhO • HKPhO • Vanda & ASOE Úc' },
  { key: 'uk_eu', flag: 'Anh/Châu Âu', short: 'Châu Âu (BPhO / EuPhO)', label: 'Anh & Châu Âu: British Physics Olympiad (BPhO) • EuPhO • Estonian–Finnish Physics Olympiad' },
  { key: 'intl', flag: 'IPhO', short: 'Đỉnh cao IPhO Quốc Tế', label: 'Olympiad Vật Lý Quốc Tế (IPhO): Bài toán Lý thuyết đa mô hình & Xử lý số liệu Thực nghiệm' }
];

window.LEVEL_METADATA = {
  1: {
    grade: 1,
    baseTitle: 'Cấp Độ 1 (Lớp 6–7) — Nền Tảng KHTN Vật Lí: Đồ Thị Chuyển Động, Archimedes, Nhiệt Cơ Bản, Gương Phẳng, Tiếng Vang & Đo Lường',
    sub: 'Nguồn chuẩn: KHTN GDPT 2018 • Vanda Science • Kangaroo Science • IJSO Junior • Tuyển chọn THCS Singapore & Anh',
    color: '#10b981'
  },
  2: {
    grade: 2,
    baseTitle: 'Cấp Độ 2 (Lớp 8–9) — HSG THCS, Tuyển Sinh Vào 10 Chuyên Lý & IJSO: Hệ Ròng Rọc, Chuyển Pha, Mạch Cầu, Thấu Kính & Hộp Đen',
    sub: 'Nguồn chuẩn: Đề vào 10 Chuyên KHTN, ĐHSP, PTNK, Hà Nội – Ams • HSG Vật lí 9 Cấp Tỉnh • IJSO Quốc tế • SJPO Singapore',
    color: '#0284c7'
  },
  3: {
    grade: 3,
    baseTitle: 'Cấp Độ 3 (Lớp 10–11) — Chuyên THPT & Olympic Khu Vực: Bảo Toàn Va Chạm, Chu Trình p–V, Kirchhoff, Lăng Kính – Young & Dao Động',
    sub: 'Nguồn chuẩn: Olympic 30/4 • Duyên hải & Đồng bằng Bắc Bộ • Kỳ thi F=ma & Physics Bowl (Mỹ) • BPhO (Anh) • Savchenko',
    color: '#7c3aed'
  },
  4: {
    grade: 4,
    baseTitle: 'Cấp Độ 4 (Lớp 11–12) — HSG Quốc Gia VPhO & Quốc Tế APhO / IPhO: Vật Rắn – Kepler, Đoạn Nhiệt, Cảm Ứng Ray Từ, Quang Hệ & Lượng Tử',
    sub: 'Nguồn chuẩn: Đề thi HSG Quốc gia VPhO • Asian Physics Olympiad (APhO) • EuPhO • Kvant Nga • Tuyển tập IPhO',
    color: '#f59e0b'
  }
};

window.SUBJECT_SYLLABUS_BLUEPRINT = [
  { id: 101, grade: 1, domain: 'mech', rank: 1, vizId: 'phys_101_motion', traditions: ['vn', 'asia'], shortTitle: 'Đồ Thị Chuyển Động & Hai Xe Gặp Nhau' },
  { id: 102, grade: 1, domain: 'mech', rank: 2, vizId: 'phys_102_archimedes', traditions: ['ru_eu', 'vn'], shortTitle: 'Đòn Bẩy, Khối Lượng Riêng & Lực Đẩy Archimedes' },
  { id: 103, grade: 1, domain: 'thermo', rank: 3, vizId: 'phys_103_calorim', traditions: ['vn', 'asia'], shortTitle: 'Truyền Nhiệt & Cân Bằng Nhiệt Cơ Bản' },
  { id: 104, grade: 1, domain: 'opt', rank: 4, vizId: 'phys_104_mirror', traditions: ['vn', 'uk_eu'], shortTitle: 'Bóng Tối – Bóng Nửa Tối & Phản Xạ Gương Phẳng' },
  { id: 105, grade: 1, domain: 'wave', rank: 5, vizId: 'phys_105_echo', traditions: ['asia', 'us'], shortTitle: 'Tần Số Âm & Bài Toán Tiếng Vang Sonar' },
  { id: 106, grade: 1, domain: 'exp', rank: 6, vizId: 'phys_106_measure', traditions: ['uk_eu', 'asia'], shortTitle: 'Độ Chia Nhỏ Nhất & Đọc Đồ Thị Thực Nghiệm' },

  { id: 201, grade: 2, domain: 'mech', rank: 1, vizId: 'phys_201_pulley', traditions: ['vn', 'ru_eu'], shortTitle: 'Hệ Ròng Rọc, Liên Kết Động Học & Công Cơ Học' },
  { id: 202, grade: 2, domain: 'thermo', rank: 2, vizId: 'phys_202_phase', traditions: ['vn', 'asia'], shortTitle: 'Cân Bằng Nhiệt Chuyển Pha Nước Đá – Hơi Nước' },
  { id: 203, grade: 2, domain: 'elec', rank: 3, vizId: 'phys_203_bridge', traditions: ['vn', 'ru_eu'], shortTitle: 'Mạch Cầu Điện Trở & Công Suất Cực Đại Biến Trở' },
  { id: 204, grade: 2, domain: 'opt', rank: 4, vizId: 'phys_204_lens', traditions: ['vn', 'asia'], shortTitle: 'Khúc Xạ, Phản Xạ Toàn Phần & Hệ Thấu Kính' },
  { id: 205, grade: 2, domain: 'elec', rank: 5, vizId: 'phys_205_emag', traditions: ['asia', 'uk_eu'], shortTitle: 'Lực Từ & Cảm Ứng Điện Từ Sơ Cấp (Quy Tắc Lenz)' },
  { id: 206, grade: 2, domain: 'exp', rank: 6, vizId: 'phys_206_blackbox', traditions: ['vn', 'ru_eu'], shortTitle: 'Hộp Đen Điện Trở & Sai Số Mắc Vôn–Ampe Kế' },

  { id: 301, grade: 3, domain: 'mech', rank: 1, vizId: 'phys_301_collide', traditions: ['us', 'vn', 'ru_eu'], shortTitle: 'Bảo Toàn Động Lượng – Cơ Năng & Nêm Di Động' },
  { id: 302, grade: 3, domain: 'thermo', rank: 2, vizId: 'phys_302_pvcycle', traditions: ['vn', 'ru_eu'], shortTitle: 'Chu Trình Khí Lý Tưởng p–V & Hiệu Suất Nhiệt' },
  { id: 303, grade: 3, domain: 'elec', rank: 3, vizId: 'phys_303_kirchhoff', traditions: ['vn', 'us'], shortTitle: 'Định Luật Kirchhoff & Mạch Tụ Điện Chuyển Khóa' },
  { id: 304, grade: 3, domain: 'opt', rank: 4, vizId: 'phys_304_prism', traditions: ['vn', 'uk_eu'], shortTitle: 'Góc Lệch Cực Tiểu Lăng Kính & Giao Thoa Khe Young' },
  { id: 305, grade: 3, domain: 'wave', rank: 5, vizId: 'phys_305_shm', traditions: ['vn', 'us'], shortTitle: 'Con Lắc Lò Xo Thẳng Đứng & Sóng Dừng Trên Dây' },
  { id: 306, grade: 3, domain: 'exp', rank: 6, vizId: 'phys_306_pendexp', traditions: ['uk_eu', 'us'], shortTitle: 'Thực Nghiệm Con Lắc Đơn Đo g & Truyền Sai Số' },

  { id: 401, grade: 4, domain: 'mech', rank: 1, vizId: 'phys_401_rigid', traditions: ['vn', 'us', 'intl'], shortTitle: 'Vật Rắn Lăn Không Trượt & Quỹ Đạo Thiên Văn Kepler' },
  { id: 402, grade: 4, domain: 'thermo', rank: 2, vizId: 'phys_402_adiabat', traditions: ['ru_eu', 'intl'], shortTitle: 'Quá Trình Đoạn Nhiệt Poisson & Chu Trình Carnot' },
  { id: 403, grade: 4, domain: 'elec', rank: 3, vizId: 'phys_403_induct', traditions: ['vn', 'asia', 'intl'], shortTitle: 'Thanh Dẫn Trượt Trong Từ Trường & Cực Trị Mạch RLC' },
  { id: 404, grade: 4, domain: 'opt', rank: 4, vizId: 'phys_404_optaxis', traditions: ['vn', 'ru_eu'], shortTitle: 'Quang Hệ Đồng Trục & Dịch Chuyển Thấu Kính – Ảnh' },
  { id: 405, grade: 4, domain: 'wave', rank: 5, vizId: 'phys_405_modern', traditions: ['vn', 'intl'], shortTitle: 'Quang Điện Einstein, Nguyên Tử Bohr & Hạt Nhân' },
  { id: 406, grade: 4, domain: 'exp', rank: 6, vizId: 'phys_406_iphoexp', traditions: ['intl', 'uk_eu'], shortTitle: 'Phân Tích Thứ Nguyên Buckingham Π & Hồi Quy IPhO' }
];

window.CURRICULUM_TAXONOMY_V15 = {};
window.SUBJECT_SYLLABUS_BLUEPRINT.forEach(it => {
  window.CURRICULUM_TAXONOMY_V15[it.id] = { domain: it.domain, rank: it.rank, traditions: it.traditions };
});

window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    badge: '🇻🇳 Tủ Sách Chuyên Vật Lí Việt Nam',
    title: 'Giải Toán Vật Lí & Bồi Dưỡng Học Sinh Giỏi Vật Lí THCS – THPT',
    authors: 'Bùi Quang Hân, Vũ Thanh Khiết, Nguyễn Thế Khôi, Phạm Quý Tư',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    focus: 'Hệ thống hóa toàn diện phương pháp giải toán Cơ – Nhiệt – Điện – Quang từ thi vào 10 Chuyên Lý tới VPhO.',
    whyGreat: 'Xây dựng nền tảng lập luận chặt chẽ, phân loại dạng bài mạch cầu, ròng rọc, cân bằng nhiệt và quang hình kinh điển.',
    sampleIds: [201, 203, 204, 302]
  },
  {
    badge: '🇷🇺 Trường Phái Vật Lí Nga Kinh Điển',
    title: 'Tuyển Tập Bài Tập Vật Lí Savchenko & Tạp Chí Kvant',
    authors: 'O.Ya. Savchenko, I.E. Irodov, S.S. Krotov (Kvant Physics)',
    tradition: 'ru_eu',
    grades: [2, 3, 4],
    focus: 'Khai thác đối xứng, bất biến, hệ quy chiếu chuyển động và xấp xỉ vi phân nhỏ không cần giải tích nặng nề.',
    whyGreat: 'Rèn trực giác vật lý sâu sắc: nhìn thấu bản chất lực liên kết, cực trị ma sát và điện từ cảm ứng chỉ qua vài dòng biến đổi.',
    sampleIds: [201, 301, 402, 403]
  },
  {
    badge: '🇺🇸 Chuẩn Tuyển Chọn Đội Tuyển Mỹ',
    title: 'Introduction to Classical Mechanics & Kỳ Thi F=ma – USAPhO',
    authors: 'David Morin (Harvard), AAPT U.S. Physics Team',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Cơ học cổ điển nâng cao, kiểm chứng giới hạn đặc biệt (limiting cases), phân tích thứ nguyên và đồ thị thực nghiệm.',
    whyGreat: 'Hình thành thói quen tự kiểm chứng công thức bằng thứ nguyên và xét các trường hợp suy biến m → 0, m → ∞.',
    sampleIds: [301, 305, 401, 406]
  },
  {
    badge: '🇸🇬 Olympiad Khoa Học Trẻ & Châu Á',
    title: 'IJSO, SJPO Singapore & Asian Physics Olympiad (APhO)',
    authors: 'International Junior Science Olympiad & Institute of Physics Singapore',
    tradition: 'asia',
    grades: [1, 2, 3, 4],
    focus: 'Kết nối hiện tượng tự nhiên, cảm biến thực nghiệm, sonar, quang học đời sống với mô hình toán – lý chính xác.',
    whyGreat: 'Cầu nối hoàn hảo cho học sinh Lớp 6–9 tiến lên tư duy thực nghiệm định lượng chuẩn quốc tế.',
    sampleIds: [101, 105, 202, 204]
  },
  {
    badge: '🇬🇧 Trường Phái Thực Nghiệm Anh & Châu Âu',
    title: 'British Physics Olympiad (BPhO) & European Physics Olympiad (EuPhO)',
    authors: 'University of Oxford BPhO Committee & Jaan Kalda (Estonia)',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    focus: 'Bài toán mở gắn với thiết bị đo thật, sai số dụng cụ, hộp đen mạch điện và phương pháp giải nhanh Kalda Study Guides.',
    whyGreat: 'Rèn kỹ năng tuyến tính hóa dữ liệu đo để tìm hằng số vật lý từ hệ số góc và tung độ gốc đồ thị.',
    sampleIds: [106, 206, 306, 406]
  },
  {
    badge: '🌍 Đỉnh Cao Vật Lí Thế Giới',
    title: 'Tuyển Tập Bài Toán Lý Thuyết & Thực Nghiệm IPhO (1967–2025)',
    authors: 'International Physics Olympiad Academic Committees',
    tradition: 'intl',
    grades: [4],
    focus: 'Các bài toán đa tầng kết hợp cơ – nhiệt – điện từ – quang – lượng tử và xử lý dữ liệu thí nghiệm chuẩn nghiên cứu.',
    whyGreat: 'Mỗi bài toán lớn được chia nhỏ thành chuỗi bước dẫn dắt sư phạm từ mô hình đơn giản tới hiệu ứng tinh tế.',
    sampleIds: [401, 403, 405, 406]
  }
];

window.US_INTL_CONTEST_GUIDE = [
  {
    region: 'Việt Nam • Lớp 8–9',
    ages: '13–15 tuổi',
    name: 'Tuyển Sinh Vào Lớp 10 Chuyên Vật Lí (KHTN, ĐHSP, PTNK, Hà Nội – Ams)',
    format: '4–6 bài tự luận (120–150 phút): Cơ học ròng rọc/chuyển động, Nhiệt chuyển pha, Mạch cầu/biến trở, Quang hình & Thực nghiệm.',
    signature: 'Đòi hỏi lập luận chặt chẽ, biện luận nhiều trường hợp vật lý và kỹ năng cực trị đại số trên mạch điện / hệ thấu kính.',
    sampleId: 203,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế Trẻ • Dưới 16 tuổi',
    ages: '12–15 tuổi',
    name: 'International Junior Science Olympiad (IJSO — Phần Vật Lí & Thực Nghiệm)',
    format: 'Trắc nghiệm 30 câu + Lý thuyết tự luận + Bài thi Thực nghiệm nhóm liên môn Lý – Hóa – Sinh.',
    signature: 'Chú trọng lực đẩy Archimedes, truyền nhiệt, mạch điện cảm biến, quang học mắt/kính và đọc đồ thị thực nghiệm.',
    sampleId: 202,
    sampleExam: 1
  },
  {
    region: 'Mỹ (AAPT) • THCS & THPT',
    ages: '14–18 tuổi',
    name: 'Kỳ Thi F=ma & USA Physics Olympiad (USAPhO)',
    format: 'F=ma: 25 câu Cơ học sâu trong 75 phút; USAPhO: 6 bài tự luận lớn trong 180 phút.',
    signature: 'Tốc độ nhận diện định luật bảo toàn, va chạm, chuyển động quay, thiên văn Kepler và phân tích thứ nguyên cực nhanh.',
    sampleId: 301,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 10–11',
    ages: '15–17 tuổi',
    name: 'Olympic Truyền Thống 30/4 & Trại Hè Duyên Hải – Đồng Bằng Bắc Bộ',
    format: '5–6 bài tự luận chuyên sâu (180 phút) riêng cho Khối 10 và Khối 11 Chuyên Lý.',
    signature: 'Bài toán chu trình nhiệt động p–V, hệ cơ liên kết, tĩnh điện – dòng không đổi, từ trường và dao động cơ học sâu.',
    sampleId: 302,
    sampleExam: 1
  },
  {
    region: 'Nga & Đông Âu • Lớp 7–12',
    ages: '12–18 tuổi',
    name: 'All-Russian Physics Olympiad & Tuyển Tập Tạp Chí Kvant',
    format: '5 bài tự luận sáng tạo mỗi khối lớp (4–5 giờ) + vòng thực nghiệm "hộp đen".',
    signature: 'Ít tính toán cơ bắp, cực mạnh về chọn hệ quy chiếu thông minh, nguyên lý đối xứng và mô hình hóa hiện tượng bất ngờ.',
    sampleId: 206,
    sampleExam: 1
  },
  {
    region: 'Anh & Châu Âu • Lớp 9–12',
    ages: '14–18 tuổi',
    name: 'British Physics Olympiad (BPhO) & European Physics Olympiad (EuPhO)',
    format: 'Đề bài ngắn gọn (EuPhO 5 câu chỉ 1 trang giấy!) nhưng mở rộng chiều sâu khám phá tự do.',
    signature: 'Đề cao khả năng tự đặt ẩn, ước lượng sai số và tuyến tính hóa dữ liệu đo thực tế.',
    sampleId: 306,
    sampleExam: 1
  },
  {
    region: 'Việt Nam & Châu Á • Lớp 11–12',
    ages: '16–18 tuổi',
    name: 'HSG Quốc Gia Vật Lí (VPhO) & Asian Physics Olympiad (APhO)',
    format: '2 ngày thi Lý thuyết (180 phút/ngày) + Thực hành, bao quát toàn bộ 6 trục Vật lí đại cương nâng cao.',
    signature: 'Kết hợp nhuần nhuyễn vật rắn, nhiệt thống kê, cảm ứng điện từ, quang hệ, dao động sóng và lượng tử.',
    sampleId: 403,
    sampleExam: 1
  },
  {
    region: 'Toàn Cầu • Đỉnh Cao THPT',
    ages: '16–19 tuổi',
    name: 'International Physics Olympiad (IPhO)',
    format: '3 bài toán Lý thuyết lớn (5 giờ) + 1–2 bài Thực nghiệm chuẩn phòng lab nghiên cứu (5 giờ).',
    signature: 'Đưa các khám phá vật lý hiện đại, thiên văn, bán dẫn, sóng hấp dẫn về dạng bài toán sơ cấp giải được từng bước.',
    sampleId: 406,
    sampleExam: 1
  }
];
