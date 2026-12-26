/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — GLOBAL WORLD ARCHIVE & PRECISION SVG EDITION
   60 Core Topics (240 Problems & 240 5-Stage SVG Virtual Labs) • 24 Exam Sets
   100% 3-Way Solutions Across All 240 Problems • 60 Parametric Drills •
   8 Global Traditions • 20 World Organizations • 20 Textbooks • 24 Competitions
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
  { key: 'mech', order: 1, icon: '①', short: 'Cơ học, Thủy lực & Thiên văn', label: 'Trục 1: Cơ Học, Vận Tốc Tương Đối, Mômen, Bernoulli, Biến Khối Lượng – Coriolis & Thiên Văn' },
  { key: 'thermo', order: 2, icon: '②', short: 'Nhiệt học, Mao dẫn & Bức xạ', label: 'Trục 2: Nhiệt Học, Nở Nhiệt, Dẫn Nhiệt Fourier, Mao Dẫn Laplace, Chu Trình p–V & Bức Xạ Vật Đen' },
  { key: 'elec', order: 3, icon: '③', short: 'Điện, Từ, Đẳng thế & Quá độ', label: 'Trục 3: Tĩnh Điện Gauss, Mạch Cầu – Lập Phương Δ↔Y, Trường Lorentz, Ảnh Điện & Quá Độ RC/RL/LC' },
  { key: 'opt', order: 4, icon: '④', short: 'Quang hình, Quang cụ & Sóng ánh sáng', label: 'Trục 4: Gương Phẳng Quay, Thấu Kính – Mắt – Hiển Vi – Thiên Văn, Bản Mỏng, Cách Tử & Phân Cực' },
  { key: 'wave', order: 5, icon: '⑤', short: 'Dao động ghép, Sóng, Lượng tử & Vũ trụ', label: 'Trục 5: Dao Động Ghép – Phách Âm, Sóng Âm (dB / Doppler), Hố Thế De Broglie & Tương Đối Tính – Lỗ Đen' },
  { key: 'exp', order: 6, icon: '⑥', short: 'Thực nghiệm, Hộp đen & Thứ nguyên', label: 'Trục 6: Phương Pháp Thực Nghiệm, Thước Du Xích, Hộp Đen, Sai Số Hồi Quy & Thứ Nguyên Buckingham Π' }
];

window.TRADITION_CATALOG_V15 = [
  { key: 'vn', flag: '🇻🇳 VN', short: 'Việt Nam (Chuyên & VPhO)', label: 'Việt Nam: Vào 10 Chuyên Lý (KHTN, ĐHSP, PTNK, Ams, Lam Sơn, PBC) • Olympic 30/4 • Hùng Vương • Duyên Hải • VPhO & TST' },
  { key: 'ru_eu', flag: '🇷🇺 Nga/Kvant', short: 'Nga & Đông Âu (Kvant / Vseros)', label: 'Nga & Đông Âu: Tạp chí Kvant • All-Russian (Vseros) • Savchenko • Irodov • Krotov • Moscow PhO & MIPT Phystech' },
  { key: 'eu_cont', flag: '🇪🇺 Lục địa Âu', short: 'Lục địa Âu (EuPhO / Kalda / Đức / Séc)', label: 'Châu Âu Lục Địa: EuPhO • Jaan Kalda (Estonia–Phần Lan) • Đức (IPN PhysikOlympiade) • Séc (FYKOS) • Ba Lan (OF) • EOES' },
  { key: 'uk_eu', flag: '🇬🇧 Anh/Commonwealth', short: 'Anh & Khối TVC (Oxford BPhO / Isaac)', label: 'Anh Quốc & Khối Thịnh Vượng Chung: Oxford British Physics Olympiad (JPC, IPC, SPC, BPhO Round 1–2) & Isaac Physics Cambridge' },
  { key: 'us', flag: '🇺🇸🇨🇦 Bắc Mỹ', short: 'Mỹ & Canada (F=ma / USAPhO / SIN)', label: 'Bắc Mỹ: AAPT (F=ma, USAPhO, PhysicsBowl) • Princeton PUPC • Online PhO (OPhO) • Waterloo SIN & CAP Canada' },
  { key: 'asia', flag: '🌏 Châu Á – Úc', short: 'Châu Á – Úc (APhO/CPhO/INPhO/IJSO)', label: 'Châu Á – TBD: APhO • IJSO • Trung Quốc (CPhO – CPS) • Ấn Độ (INPhO – HBCSE) • Nhật Bản (JPhO) • Singapore (SJPO/SPhO) • Úc (ASOE)' },
  { key: 'latam', flag: '🌎 Ibero/Mỹ Latinh', short: 'Ibero-America (OIbF / OBF)', label: 'Mỹ Latinh & Bán đảo Iberia: Olimpiada Iberoamericana de Física (OIbF) • Brazil (OBF & OBFEP) • Mexico (OMF)' },
  { key: 'intl', flag: '🌍 Toàn Cầu', short: 'Toàn Cầu (IPhO / IYPT / Physics Cup)', label: 'Đỉnh Cao Toàn Cầu: International Physics Olympiad (IPhO) • Physics Cup TalTech • Giải Đấu Vật Lý Trẻ Quốc Tế (IYPT)' }
];

window.LEVEL_METADATA = {
  1: {
    grade: 1,
    baseTitle: 'Cấp Độ 1 (Lớp 6–7 • 17 CĐ • 68 Bài) — Nền Tảng KHTN & Vật Lí Thiếu Niên Quốc Tế: Đồ Thị & Vận Tốc Tương Đối, Archimedes, Pascal, Hooke & Máy Cơ, Ma Sát – Dù Nhảy, Nở Nhiệt – Chuyển Thể – Gió Biển, Tĩnh Điện – La Bàn, Gương – Trắc Quang – Lọc Màu, Sonar, Thiên Văn Eratosthenes, Năng Lượng Xanh & Đo Lường',
    sub: 'Nguồn chuẩn: KHTN GDPT 2018 • Oxford BPhO Junior (JPC) • Physik-Wettbewerb (Đức) • Vanda Global • Kangaroo Science • IJSO Junior',
    color: '#10b981'
  },
  2: {
    grade: 2,
    baseTitle: 'Cấp Độ 2 (Lớp 8–9 • 19 CĐ • 76 Bài) — Chuyên Lý, IJSO & Thực Nghiệm Châu Âu: Ròng Rọc, Mômen – Cực Trị Cơ Học, Bình Thông Nhau – Bernoulli – Xi-Phông, Chuyển Pha – Rót Ca Lặp – Dẫn Nhiệt Fourier, Mạch Cầu – Lập Phương Δ↔Y – Mạng Thang – Đèn Phi Tuyến, Gương Quay – Lưỡng Chất Phẳng – Mắt – Quang Cụ, Âm dB & Hộp Đen',
    sub: 'Nguồn chuẩn: Vào 10 Chuyên Lý (KHTN, ĐHSP, PTNK, Ams) • IJSO Quốc tế • EOES Châu Âu • BPhO Intermediate (IPC) • SJPO Singapore • Vseros & Maxwell Gr.7–9',
    color: '#0284c7'
  },
  3: {
    grade: 3,
    baseTitle: 'Cấp Độ 3 (Lớp 10–11 • 12 CĐ • 48 Bài) — Chuyên THPT & Quốc Gia Các Cường Quốc: Va Chạm – Nêm, Cua Nghiêng – Phi Quán Tính, Chu Trình p–V, Mao Dẫn Laplace & Độ Ẩm, Kirchhoff, Định Lý Gauss & Điện Môi, Trường Lorentz, Dao Động Ghép – Phách, Lăng Kính – Bản Mỏng – Cách Tử – Phân Cực & Sai Số',
    sub: 'Nguồn chuẩn: Olympic 30/4 & Duyên Hải • AAPT F=ma & USAPhO (Mỹ) • Waterloo SIN (Canada) • Oxford BPhO R1 • CPhO (Trung Quốc) • INPhO (Ấn Độ) • Savchenko',
    color: '#7c3aed'
  },
  4: {
    grade: 4,
    baseTitle: 'Cấp Độ 4 (Lớp 11–12 • 12 CĐ • 48 Bài) — Đỉnh Cao VPhO, EuPhO, APhO, Kvant & IPhO: Vật Rắn – Kepler, Biến Khối Lượng – Xích Rơi – Coriolis, Đoạn Nhiệt – Carnot, Bức Xạ Stefan–Boltzmann, Cảm Ứng – RLC – Quá Độ RL/LC – Áp Suất Laser, Ảnh Điện – Lưới Vô Hạn, Quang Hệ, Bohr – De Broglie – Hố Thế & Tương Đối Tính – Lỗ Đen',
    sub: 'Nguồn chuẩn: VPhO & TST Việt Nam • EuPhO & Jaan Kalda • Kvant & Vseros Nga • Princeton PUPC • Asian Physics Olympiad (APhO) • IPhO (1967–2025)',
    color: '#f59e0b'
  }
};

window.SUBJECT_SYLLABUS_BLUEPRINT = [
  /* CẤP 1 (L6–7 • 13 Chuyên đề = 52 Bài) */
  { id: 101, grade: 1, domain: 'mech', rank: 1, vizId: 'phys_101_motion', traditions: ['vn', 'asia'], shortTitle: 'Đồ Thị Chuyển Động x(t) & Bài Toán Hai Xe Gặp Nhau' },
  { id: 109, grade: 1, domain: 'mech', rank: 2, vizId: 'phys_109_relmotion', traditions: ['ru_eu', 'vn', 'asia'], shortTitle: 'Vận Tốc Tương Đối, Cano Xuôi–Ngược Dòng, Thang Cuốn & Đua Vòng Tròn' },
  { id: 102, grade: 1, domain: 'mech', rank: 3, vizId: 'phys_102_archimedes', traditions: ['ru_eu', 'vn'], shortTitle: 'Đòn Bẩy, Khối Lượng Riêng & Lực Đẩy Archimedes' },
  { id: 107, grade: 1, domain: 'mech', rank: 4, vizId: 'phys_107_pascal', traditions: ['uk_eu', 'eu_cont', 'ru_eu'], shortTitle: 'Áp Suất Chất Rắn – Thủy Tĩnh, Bình Thông Nhau & Máy Ép Thủy Lực Pascal' },
  { id: 110, grade: 1, domain: 'mech', rank: 5, vizId: 'phys_110_hooke_machine', traditions: ['vn', 'uk_eu', 'ru_eu'], shortTitle: 'Định Luật Hooke (Cắt & Ghép Lò Xo), Mặt Phẳng Nghiêng Có Ma Sát & Trục Tời' },
  { id: 113, grade: 1, domain: 'mech', rank: 6, vizId: 'phys_113_astro_time', traditions: ['intl', 'eu_cont', 'us'], shortTitle: 'Thiên Văn Thiếu Niên: Thí Nghiệm Eratosthenes, Chu Kỳ Tuần Trăng, Tín Hiệu Sao Hỏa & Buồng Tối' },
  { id: 103, grade: 1, domain: 'thermo', rank: 7, vizId: 'phys_103_calorim', traditions: ['vn', 'asia'], shortTitle: 'Truyền Nhiệt & Phương Trình Cân Bằng Nhiệt Cơ Bản' },
  { id: 111, grade: 1, domain: 'thermo', rank: 8, vizId: 'phys_111_thermal_exp', traditions: ['uk_eu', 'vn', 'asia'], shortTitle: 'Sự Nở Vì Nhiệt, Hiệu Chỉnh Nhiệt Kế Lệch Thang, Bình Tràn & Đồng Hồ Quả Lắc' },
  { id: 108, grade: 1, domain: 'elec', rank: 9, vizId: 'phys_108_circuit1', traditions: ['uk_eu', 'asia', 'eu_cont'], shortTitle: 'Mạch Điện Sơ Cấp, Dòng Điện Định Nghĩa (I = q/t) & Điện Năng Tiêu Thụ (kWh)' },
  { id: 112, grade: 1, domain: 'elec', rank: 10, vizId: 'phys_112_electrostat_mag', traditions: ['vn', 'uk_eu', 'us'], shortTitle: 'Tĩnh Điện Học (Chia Sẻ Điện Tích, Đếm Electron), Từ Trường La Bàn & Nam Châm Điện' },
  { id: 104, grade: 1, domain: 'opt', rank: 11, vizId: 'phys_104_mirror', traditions: ['vn', 'uk_eu'], shortTitle: 'Bóng Tối – Bóng Nửa Tối, Nhật Thực & Phản Xạ Gương Phẳng' },
  { id: 105, grade: 1, domain: 'wave', rank: 12, vizId: 'phys_105_echo', traditions: ['asia', 'us'], shortTitle: 'Tần Số Âm, Truyền Âm Đa Môi Trường & Tiếng Vang Sonar' },
  { id: 106, grade: 1, domain: 'exp', rank: 13, vizId: 'phys_106_measure', traditions: ['uk_eu', 'asia'], shortTitle: 'Độ Chia Nhỏ Nhất, Thước Kẹp Du Xích & Đọc Đồ Thị Thực Nghiệm' },
  { id: 114, grade: 1, domain: 'exp', rank: 14, vizId: 'phys_114_green_energy', traditions: ['uk_eu', 'eu_cont', 'asia'], shortTitle: 'Vật Lí Năng Lượng Đời Sống: Bình Thái Dương Năng, Pin Sạc Dự Phòng mAh, Bếp Gas & Điện Gió' },
  { id: 115, grade: 1, domain: 'mech', rank: 15, vizId: 'phys_115_friction_drag', traditions: ['vn', 'uk_eu', 'ru_eu'], shortTitle: 'Ma Sát Nghỉ – Ma Sát Trượt, Tốc Độ Giới Hạn Nhảy Dù & Ròng Rọc Cố Định Giữ Cân Bằng' },
  { id: 116, grade: 1, domain: 'opt', rank: 16, vizId: 'phys_116_photometry_color', traditions: ['uk_eu', 'ru_eu', 'asia'], shortTitle: 'Trắc Quang Học (Độ Rọi Nghịch Đảo Bình Phương), Kính Tiềm Vọng & Lọc Màu Ánh Sáng RGB' },
  { id: 117, grade: 1, domain: 'thermo', rank: 17, vizId: 'phys_117_melting_breeze', traditions: ['vn', 'uk_eu', 'asia'], shortTitle: 'Đồ Thị Nóng Chảy Băng Phiến T(t), Tỉ Số Nhiệt Dung Pha Rắn–Lỏng, Bay Hơi Làm Lạnh & Gió Biển' },

  /* CẤP 2 (L8–9 • 15 Chuyên đề = 60 Bài) */
  { id: 201, grade: 2, domain: 'mech', rank: 1, vizId: 'phys_201_pulley', traditions: ['vn', 'ru_eu'], shortTitle: 'Hệ Ròng Rọc Động, Liên Kết Động Học Dây & Công Cơ Học' },
  { id: 209, grade: 2, domain: 'mech', rank: 2, vizId: 'phys_209_torque_ladder', traditions: ['vn', 'ru_eu', 'us'], shortTitle: 'Cân Bằng Mômen Vật Rắn: Thang Tựa Tường, Đĩa Khoét Lỗ (Khối Lượng Âm) & Điều Kiện Lật' },
  { id: 207, grade: 2, domain: 'mech', rank: 3, vizId: 'phys_207_fluid', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Bình Thông Nhau Đa Chất Lỏng, Piston Thủy Tĩnh & Lưu Lượng Dòng Chảy (S₁v₁ = S₂v₂)' },
  { id: 212, grade: 2, domain: 'mech', rank: 4, vizId: 'phys_212_bernoulli_siphon', traditions: ['ru_eu', 'us', 'eu_cont'], shortTitle: 'Định Luật Torricelli, Tầm Phun Xa Cực Đại, Lưu Lượng Kế Venturi & Giới Hạn Ống Xi-Phông' },
  { id: 202, grade: 2, domain: 'thermo', rank: 5, vizId: 'phys_202_phase', traditions: ['vn', 'asia'], shortTitle: 'Cân Bằng Nhiệt Chuyển Pha Nước Đá – Nước – Hơi Nước' },
  { id: 214, grade: 2, domain: 'thermo', rank: 6, vizId: 'phys_214_heat_engine_cond', traditions: ['eu_cont', 'ru_eu', 'vn'], shortTitle: 'Dẫn Nhiệt Fourier Tường Ghép, Tiêu Thụ Nhiên Liệu Ô Tô, Làm Nguội Newton & Đóng Băng Hồ' },
  { id: 203, grade: 2, domain: 'elec', rank: 7, vizId: 'phys_203_bridge', traditions: ['vn', 'ru_eu'], shortTitle: 'Mạch Cầu Điện Trở & Cực Đại Công Suất Trên Biến Trở' },
  { id: 211, grade: 2, domain: 'elec', rank: 8, vizId: 'phys_211_nonlinear_heater', traditions: ['vn', 'ru_eu', 'uk_eu'], shortTitle: 'Ấm Điện Đa Dây Đốt, Chiết Áp Phân Áp Có Tải, Đun Nước Hao Phí Tuyến Tính & Ghép Đèn Cực Đại' },
  { id: 215, grade: 2, domain: 'elec', rank: 9, vizId: 'phys_215_star_delta_sym', traditions: ['ru_eu', 'eu_cont', 'vn'], shortTitle: 'Đối Xứng Đẳng Thế Khối Lập Phương 12 Điện Trở (5R/6, 7R/12, 3R/4) & Biến Đổi Sao–Tam Giác' },
  { id: 205, grade: 2, domain: 'elec', rank: 10, vizId: 'phys_205_emag', traditions: ['asia', 'uk_eu'], shortTitle: 'Lực Từ, Khung Dây Từ Trường & Cảm Ứng Sơ Cấp (Quy Tắc Lenz)' },
  { id: 210, grade: 2, domain: 'opt', rank: 11, vizId: 'phys_210_mirror_rot', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Hệ Hai Gương Phẳng Hợp Góc, Gương Quay, Vận Tốc Ảnh Động & Đường Đi Ngắn Nhất Fermat' },
  { id: 204, grade: 2, domain: 'opt', rank: 12, vizId: 'phys_204_lens', traditions: ['vn', 'asia'], shortTitle: 'Khúc Xạ Snell, Phản Xạ Toàn Phần & Hệ Thấu Kính Mỏng' },
  { id: 213, grade: 2, domain: 'opt', rank: 13, vizId: 'phys_213_eye_micro_tele', traditions: ['vn', 'uk_eu', 'asia'], shortTitle: 'Quang Học Mắt (Kính Cận – Kính Viễn), Kính Hiển Vi & Kính Thiên Văn Khúc Xạ' },
  { id: 208, grade: 2, domain: 'wave', rank: 14, vizId: 'phys_208_decibel', traditions: ['asia', 'uk_eu', 'us'], shortTitle: 'Truyền Sóng Cơ, Mức Cường Độ Âm (L = 10 log₁₀(I/I₀) dB) & Hiệu Ứng Doppler' },
  { id: 206, grade: 2, domain: 'exp', rank: 15, vizId: 'phys_206_blackbox', traditions: ['vn', 'ru_eu'], shortTitle: 'Hộp Đen Điện Trở & Sai Số Mắc Vôn Kế – Ampe Kế Thực' },
  { id: 216, grade: 2, domain: 'mech', rank: 16, vizId: 'phys_216_mech_extrema', traditions: ['vn', 'ru_eu', 'us'], shortTitle: 'Cực Trị Cơ Học Chuyên Lý: Góc Kéo Tối Ưu Có Ma Sát, Khoảng Cách Ngắn Nhất Hai Tàu & Bập Bênh' },
  { id: 217, grade: 2, domain: 'thermo', rank: 17, vizId: 'phys_217_calorim_pour', traditions: ['vn', 'ru_eu', 'eu_cont'], shortTitle: 'Thực Nghiệm Nhiệt Học Chuyên Lý: Rót Ca Nước Qua Lại Hai Bình, Nhiệt Dung Ẩn & Bơm Nhiệt COP' },
  { id: 218, grade: 2, domain: 'elec', rank: 18, vizId: 'phys_218_ladder_ring_iv', traditions: ['vn', 'ru_eu', 'uk_eu'], shortTitle: 'Mạch Điện Chuyên Lý Nâng Cao: Mạng Thang Điện Trở Hữu Hạn, Khung Vòng Tròn & Đèn Phi Tuyến I(U)' },
  { id: 219, grade: 2, domain: 'opt', rank: 19, vizId: 'phys_219_diopter_doublet', traditions: ['vn', 'asia', 'ru_eu'], shortTitle: 'Thực Nghiệm Quang Học Chuyên Lý: Lưỡng Chất Phẳng (Cá Nhìn Chim), Bản Mặt Song Song & Thấu Kính Ghép' },

  /* CẤP 3 (L10–11 • 12 Chuyên đề = 48 Bài) */
  { id: 301, grade: 3, domain: 'mech', rank: 1, vizId: 'phys_301_collide', traditions: ['us', 'vn', 'ru_eu'], shortTitle: 'Bảo Toàn Động Lượng – Cơ Năng, Va Chạm & Nêm Di Động' },
  { id: 307, grade: 3, domain: 'mech', rank: 2, vizId: 'phys_307_circproj', traditions: ['us', 'ru_eu', 'vn'], shortTitle: 'Động Lực Học Chuyển Động Tròn, Ném Xiên Cực Trị & Hệ Quy Chiếu Phi Quán Tính' },
  { id: 302, grade: 3, domain: 'thermo', rank: 3, vizId: 'phys_302_pvcycle', traditions: ['vn', 'ru_eu'], shortTitle: 'Chu Trình Khí Lý Tưởng p–V & Hiệu Suất Động Cơ Nhiệt' },
  { id: 309, grade: 3, domain: 'thermo', rank: 4, vizId: 'phys_309_surface_capillary', traditions: ['ru_eu', 'vn', 'eu_cont'], shortTitle: 'Sức Căng Bề Mặt, Mao Dẫn Jurin, Áp Suất Laplace Bong Bóng Kép & Ngưng Tụ Hơi Nước Bão Hòa' },
  { id: 303, grade: 3, domain: 'elec', rank: 5, vizId: 'phys_303_kirchhoff', traditions: ['vn', 'us'], shortTitle: 'Định Luật Kirchhoff & Mạch Tụ Điện Chuyển Khóa Bảo Toàn Điện Tích' },
  { id: 310, grade: 3, domain: 'elec', rank: 6, vizId: 'phys_310_gauss_dielectric', traditions: ['ru_eu', 'us', 'eu_cont'], shortTitle: 'Định Lý Gauss (Hốc Cầu Đều Trường), Tụ Điện Lồng Kim Loại – Điện Môi & Công Rút Điện Môi' },
  { id: 308, grade: 3, domain: 'elec', rank: 7, vizId: 'phys_308_lorentz', traditions: ['us', 'asia', 'uk_eu'], shortTitle: 'Hạt Mang Điện Trong Trường Điện Từ: Bộ Lọc Wien, Khối Phổ Bainbridge, Cyclotron & Hall' },
  { id: 304, grade: 3, domain: 'opt', rank: 8, vizId: 'phys_304_prism', traditions: ['vn', 'uk_eu'], shortTitle: 'Góc Lệch Cực Tiểu Lăng Kính & Giao Thoa Ánh Sáng Khe Young' },
  { id: 312, grade: 3, domain: 'opt', rank: 9, vizId: 'phys_312_thinfilm_grating', traditions: ['uk_eu', 'asia', 'vn'], shortTitle: 'Giao Thoa Bản Mỏng Chống Phản Xạ, Vân Tròn Newton, Cách Tử Nhiễu Xạ & Phân Cực Malus' },
  { id: 305, grade: 3, domain: 'wave', rank: 10, vizId: 'phys_305_shm', traditions: ['vn', 'us'], shortTitle: 'Con Lắc Lò Xo Thẳng Đứng & Sóng Dừng Trên Dây Đàn Hồi' },
  { id: 311, grade: 3, domain: 'wave', rank: 11, vizId: 'phys_311_coupled_beats', traditions: ['us', 'ru_eu', 'vn'], shortTitle: 'Dao Động Ghép Hai Vật (Khối Lượng Rút Gọn μ & Mode Chuẩn), Phách Âm & Tổng Hợp Vuông Pha' },
  { id: 306, grade: 3, domain: 'exp', rank: 12, vizId: 'phys_306_pendexp', traditions: ['uk_eu', 'us'], shortTitle: 'Thực Nghiệm Con Lắc Đơn Đo g & Quy Tắc Truyền Sai Số' },

  /* CẤP 4 (L11–12 • 12 Chuyên đề = 48 Bài) */
  { id: 401, grade: 4, domain: 'mech', rank: 1, vizId: 'phys_401_rigid', traditions: ['vn', 'us', 'intl'], shortTitle: 'Vật Rắn Lăn Không Trượt, Mômen Động Lượng & Quỹ Đạo Thiên Văn Kepler' },
  { id: 409, grade: 4, domain: 'mech', rank: 2, vizId: 'phys_409_varmass_coriolis', traditions: ['ru_eu', 'us', 'intl'], shortTitle: 'Khối Lượng Biến Thiên (Xích Rơi 3λgx, Tên Lửa Tsiolkovsky), Đai Quay Căng & Lực Coriolis' },
  { id: 402, grade: 4, domain: 'thermo', rank: 3, vizId: 'phys_402_adiabat', traditions: ['ru_eu', 'intl'], shortTitle: 'Quá Trình Đoạn Nhiệt Poisson & Hiệu Suất Chu Trình Carnot' },
  { id: 410, grade: 4, domain: 'thermo', rank: 4, vizId: 'phys_410_stat_radiation', traditions: ['eu_cont', 'intl', 'us'], shortTitle: 'Bức Xạ Vật Đen Stefan–Boltzmann, Màn Chắn Bức Xạ, Dịch Chuyển Wien & Khí Quyển Boltzmann' },
  { id: 403, grade: 4, domain: 'elec', rank: 5, vizId: 'phys_403_induct', traditions: ['vn', 'asia', 'intl'], shortTitle: 'Thanh Dẫn Trượt Trong Từ Trường & Cực Trị Cộng Hưởng Mạch RLC' },
  { id: 411, grade: 4, domain: 'elec', rank: 6, vizId: 'phys_411_rl_lc_poynting', traditions: ['eu_cont', 'ru_eu', 'intl'], shortTitle: 'Quá Độ Ngắt Khóa Cuộn Cảm RL, Dao Động Điện Từ Ghép C₁–L–C₂, Áp Suất Bức Xạ Laser & Hãm Từ' },
  { id: 407, grade: 4, domain: 'elec', rank: 7, vizId: 'phys_407_imginf', traditions: ['ru_eu', 'eu_cont', 'vn'], shortTitle: 'Phương Pháp Ảnh Điện, Mạng Điện Trở Lưới Vô Hạn & Quá Trình Quá Độ Mạch RC' },
  { id: 404, grade: 4, domain: 'opt', rank: 8, vizId: 'phys_404_optaxis', traditions: ['vn', 'ru_eu'], shortTitle: 'Quang Hệ Đồng Trục Đa Thấu Kính & Dịch Chuyển Ảnh' },
  { id: 405, grade: 4, domain: 'wave', rank: 9, vizId: 'phys_405_modern', traditions: ['vn', 'intl'], shortTitle: 'Hiệu Ứng Quang Điện Einstein, Nguyên Tử Bohr & Phản Ứng Hạt Nhân' },
  { id: 412, grade: 4, domain: 'wave', rank: 10, vizId: 'phys_412_debroglie_well', traditions: ['intl', 'us', 'uk_eu'], shortTitle: 'Bước Sóng De Broglie, Hố Thế Lượng Tử 1D, Dịch Chuyển Đỏ Tương Đối Tính & Lỗ Đen Schwarzschild' },
  { id: 408, grade: 4, domain: 'wave', rank: 11, vizId: 'phys_408_relativ', traditions: ['intl', 'us', 'asia'], shortTitle: 'Tương Đối Tính Hẹp Einstein (γ, Tứ Xung Lượng), Tán Xạ Compton & Phân Rã Hạt' },
  { id: 406, grade: 4, domain: 'exp', rank: 12, vizId: 'phys_406_iphoexp', traditions: ['intl', 'uk_eu', 'latam'], shortTitle: 'Phân Tích Thứ Nguyên Buckingham Π & Tuyến Tính Hóa Hồi Quy IPhO' }
];

window.CURRICULUM_TAXONOMY_V15 = {};
window.SUBJECT_SYLLABUS_BLUEPRINT.forEach(it => {
  window.CURRICULUM_TAXONOMY_V15[it.id] = { domain: it.domain, rank: it.rank, traditions: it.traditions };
});

/* ==========================================================================
   20 TỔ CHỨC VẬT LÍ QUỐC TẾ & KHO ĐỀ / HỌC LIỆU MỞ CHÍNH THỨC TRÊN THẾ GIỚI
   ========================================================================== */
window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES = [
  {
    code: 'IPhO-Archive',
    region: 'Toàn Cầu • Đỉnh Cao Olympiad (1967 – nay)',
    tradition: 'intl',
    grades: [3, 4],
    name: 'International Physics Olympiad (IPhO) — Official Syllabus & 1967–2025 Archive',
    host: 'Ủy ban Olympiad Vật lí Quốc tế (khai sinh năm 1967 tại Warszawa, Ba Lan)',
    officialUrl: 'https://www.ipho-new.org/',
    openResources: 'Toàn bộ đề thi Lý thuyết (3 bài lớn × 5 giờ) và Thực nghiệm (1–2 bài × 5 giờ) cùng đáp án chi tiết từ năm 1967 đến nay và bản Đề cương IPhO chuẩn hóa.',
    howToUse: 'Nguồn chuẩn cao nhất thế giới để rèn tư duy tách bài toán nghiên cứu phức tạp (sóng hấp dẫn, lỗ đen, bán dẫn, quang lượng tử) thành chuỗi câu hỏi sơ cấp giải được từng bước.',
    sampleTopicIds: [401, 405, 408, 409, 412],
    sampleExamSetId: 'phys_exam_20'
  },
  {
    code: 'AAPT-USAPHO',
    region: 'Hoa Kỳ • Hiệp Hội Giáo Viên Vật Lí Mỹ (AAPT)',
    tradition: 'us',
    grades: [2, 3, 4],
    name: 'AAPT & AIP — Kỳ Thi F=ma, USAPhO & PhysicsBowl Official Past Exams',
    host: 'American Association of Physics Teachers (AAPT) & American Institute of Physics',
    officialUrl: 'https://www.aapt.org/physicsteam/PT-landing.cfm',
    openResources: 'Kho đề và lời giải chính thức hơn 20 năm của kỳ thi F=ma (25 câu Cơ học sâu trong 75 phút), USAPhO (6 bài tự luận lớn 3 giờ) và giải quốc tế PhysicsBowl.',
    howToUse: 'Luyện đề F=ma để đạt phản xạ cực nhanh về Cơ học vật rắn, thủy tĩnh, va chạm, thiên văn Kepler và phân tích thứ nguyên; luyện USAPhO cho Điện từ & Tương đối tính.',
    sampleTopicIds: [209, 301, 307, 311, 409],
    sampleExamSetId: 'phys_exam_11'
  },
  {
    code: 'OXFORD-BPHO',
    region: 'Vương Quốc Anh • Đại Học Oxford',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    name: 'British Physics Olympiad (BPhO — University of Oxford Department of Physics)',
    host: 'Khoa Vật lí Đại học Oxford (Vương Quốc Anh)',
    officialUrl: 'https://www.bpho.org.uk/past-papers',
    openResources: 'Kho đề mở miễn phí kèm hướng dẫn chấm đầy đủ cho mọi lứa tuổi: Junior Physics Challenge (Lớp 8–9), Intermediate (Lớp 10–11), Senior (Lớp 11) và BPhO Round 1 & Round 2 (Lớp 12).',
    howToUse: 'Hệ thống phân tầng mượt nhất bằng tiếng Anh từ THCS đến Quốc tế, nổi tiếng với các bài toán thực nghiệm đo đạc, mạch điện, âm học decibel và quang học thực tế.',
    sampleTopicIds: [106, 110, 111, 211, 312],
    sampleExamSetId: 'phys_exam_04'
  },
  {
    code: 'CAMBRIDGE-ISAAC',
    region: 'Vương Quốc Anh • Đại Học Cambridge',
    tradition: 'uk_eu',
    grades: [2, 3, 4],
    name: 'Isaac Physics — University of Cambridge Cavendish Laboratory',
    host: 'Phòng thí nghiệm Cavendish, Đại học Cambridge & Bộ Giáo dục Anh',
    officialUrl: 'https://isaacphysics.org/',
    openResources: 'Hơn 3000 bài toán phân bậc kỹ năng tự chấm trực tuyến, chuyên mục Extraordinary Problems và cẩm nang Mastering Essential Pre-University Physics.',
    howToUse: 'Cực mạnh để rèn kỷ luật biến đổi đại số chữ (symbolic manipulation), kiểm chứng thứ nguyên và xét giới hạn biên trước khi thay số.',
    sampleTopicIds: [213, 303, 311, 403, 411],
    sampleExamSetId: 'phys_exam_12'
  },
  {
    code: 'KALDA-TALTECH',
    region: 'Estonia & Bắc Âu • Đại Học TalTech',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Jaan Kalda Olympiad Study Guides, Physics Cup & Estonian–Finnish Olympiad',
    host: 'GS. Jaan Kalda (Tallinn University of Technology — Đồng Chủ tịch EuPhO)',
    officialUrl: 'https://physicscup.ee/',
    openResources: 'Bộ tài liệu huyền thoại Kalda Handouts (Mechanics, Circuits, Kinematics, Thermodynamics, Optics, Wave Optics), kho 200 bài Estonian–Finnish PhO và giải toàn cầu Physics Cup.',
    howToUse: 'Kho phương pháp giải nhanh số 1 thế giới về mạch điện lưới vô hạn, phương pháp ảnh điện, vi phân ảo, bất biến đoạn nhiệt và quang hình.',
    sampleTopicIds: [215, 310, 402, 407, 411],
    sampleExamSetId: 'phys_exam_19'
  },
  {
    code: 'EUPHO-OFFICIAL',
    region: 'Châu Âu & Khách Mời Quốc Tế • 40+ Quốc Gia',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'European Physics Olympiad (EuPhO — Đề Ngắn 1 Trang Khám Phá Sâu)',
    host: 'Ủy ban Học thuật Olympiad Vật lí Châu Âu (khai sinh năm 2017)',
    officialUrl: 'https://eupho.ee/',
    openResources: 'Toàn bộ đề Lý thuyết (chỉ gói gọn trên 1 trang giấy cho 3 bài!) và Thực nghiệm mô phỏng/thiết bị thật kèm lời giải đa cách chính thức.',
    howToUse: 'Trái ngược với đề dài nhiều câu gợi ý nhỏ, EuPhO buộc thí sinh tự xây dựng mô hình, tự chọn phép xấp xỉ hợp lý và kiểm soát quá trình quá độ RC/RL.',
    sampleTopicIds: [309, 310, 407, 410, 411],
    sampleExamSetId: 'phys_exam_17'
  },
  {
    code: 'KVANT-VSEROS-RU',
    region: 'Nga & Đông Âu • Viện Hàn Lâm RAS & MIPT',
    tradition: 'ru_eu',
    grades: [1, 2, 3, 4],
    name: 'Tạp Chí Kvant, All-Russian Olympiad (Vseros) & Trường Vật Lí Kỹ Thuật MIPT',
    host: 'Viện Hàn lâm Khoa học Nga (RAS), Viện Vật lí Kỹ thuật Moscow (MIPT) & ĐHQG MSU',
    officialUrl: 'https://kvant.mccme.ru/',
    openResources: 'Kho lưu trữ mở hơn 50 năm tạp chí toán–lý Kvant, đề thi 4 vòng Vseros từ Lớp 7 đến Lớp 11, Moscow Physics Olympiad và đề Phystech MIPT.',
    howToUse: 'Cái nôi của những bài toán đẹp như thơ: bình thông nhau đa chất lỏng, tảng băng ngậm chì, hộp đen điện trở, nêm di động và chọn hệ quy chiếu phi quán tính.',
    sampleTopicIds: [109, 201, 210, 215, 409],
    sampleExamSetId: 'phys_exam_09'
  },
  {
    code: 'CHARLES-FYKOS-CZ',
    region: 'CH Séc & Trung Âu • Đại Học Charles Praha',
    tradition: 'eu_cont',
    grades: [2, 3, 4],
    name: 'FYKOS Physics Correspondence Seminar & Fyziklání (Charles University)',
    host: 'Khoa Toán – Lý, Đại học Charles (Praha, Cộng hòa Séc)',
    officialUrl: 'https://fykos.org/',
    openResources: 'Seminar giải toán qua thư quốc tế bằng tiếng Anh FYKOS (35+ năm đề và lời giải chuyên sâu) cùng kho đề giải đồng đội tốc độ lớn nhất Châu Âu Fyziklání.',
    howToUse: 'Mỗi đợt FYKOS gồm cả bài thực nghiệm tự làm tại nhà (experimental problem) và các bài cơ – nhiệt – điện – thiên văn cực kỳ sáng tạo.',
    sampleTopicIds: [212, 214, 309, 404, 410],
    sampleExamSetId: 'phys_exam_14'
  },
  {
    code: 'IPN-DE-PHYSIK',
    region: 'CHLB Đức • Viện Leibniz IPN Kiel & DPG',
    tradition: 'eu_cont',
    grades: [1, 2, 3, 4],
    name: 'PhysikOlympiade in Deutschland & GYPT (IPN Kiel & Hội Vật Lí Đức DPG)',
    host: 'Viện Nghiên cứu Giáo dục Khoa học và Toán học Leibniz (IPN Kiel) & DPG',
    officialUrl: 'https://www.scienceolympiaden.de/ipho',
    openResources: 'Kho đề 4 vòng tuyển chọn đội tuyển Đức, ngân hàng bài tập trực tuyến Orpheus-Seminare và giải tranh biện vật lý trẻ Đức GYPT.',
    howToUse: 'Chuẩn mực Đức về tính chính xác của phép đo, máy ép thủy lực, công – điện năng thực tế và trình bày báo cáo thực nghiệm không sai sót.',
    sampleTopicIds: [107, 111, 214, 302, 306],
    sampleExamSetId: 'phys_exam_03'
  },
  {
    code: 'PTF-PL-OF',
    region: 'Ba Lan • Cái Nôi Khai Sinh IPhO (1967)',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Olimpiada Fizyczna (Hội Vật Lí Ba Lan — Polskie Towarzystwo Fizyczne)',
    host: 'Hội Vật lí Ba Lan (PTF) & Đại học Warszawa (tổ chức từ năm 1951)',
    officialUrl: 'https://www.kgof.edu.pl/',
    openResources: 'Hơn 70 kỳ lưu trữ đầy đủ đề Lý thuyết và Thực hành Olimpiada Fizyczna từ Vòng I tới Chung kết toàn quốc tại Warszawa.',
    howToUse: 'Rất mạnh về nhiệt động khí thực, quang sóng giao thoa – nhiễu xạ, dao động phi tuyến và phân tích sai số thực nghiệm.',
    sampleTopicIds: [304, 312, 402, 404, 410],
    sampleExamSetId: 'phys_exam_15'
  },
  {
    code: 'PUPC-OPHO-US',
    region: 'Hoa Kỳ & Quốc Tế • ĐH Princeton & OPhO',
    tradition: 'us',
    grades: [3, 4],
    name: 'Princeton University Physics Competition (PUPC) & Online Physics Olympiad (OPhO)',
    host: 'Khoa Vật lí Đại học Princeton & Hội đồng OPhO Quốc tế',
    officialUrl: 'https://pupc.princeton.edu/',
    openResources: 'Đề thi Onsite (90 phút tự luận tốc độ cao) & Online (1 tuần giải bài toán nghiên cứu tiền tiến) của PUPC và kho đề OPhO Open & Invitational.',
    howToUse: 'Cầu nối trực tiếp từ Vật lí Olympiad THPT lên cơ học thiên thể hiện đại, tương đối tính hẹp Einstein và vật lý thống kê đại học.',
    sampleTopicIds: [310, 401, 408, 409, 412],
    sampleExamSetId: 'phys_exam_18'
  },
  {
    code: 'WATERLOO-CAP-CA',
    region: 'Canada • ĐH Waterloo & Hiệp Hội Vật Lí Canada',
    tradition: 'us',
    grades: [2, 3, 4],
    name: 'Sir Isaac Newton (SIN) Exam (Waterloo) & CAP High School Prize Exam',
    host: 'Khoa Vật lí & Thiên văn ĐH Waterloo (từ 1969) & Canadian Association of Physicists (CAP)',
    officialUrl: 'https://uwaterloo.ca/sir-isaac-newton-exam/',
    openResources: 'Tuyển tập hơn 50 năm đề thi SIN giàu tính hài hước khoa học và kho đề tự luận/trắc nghiệm tuyển chọn đội tuyển Canada CAP Prize Exam.',
    howToUse: 'Đề SIN đặc biệt xuất sắc ở mảng chuyển động tương đối, hiệu ứng Doppler âm học, vòng quay thẳng đứng và định luật bảo toàn cơ học.',
    sampleTopicIds: [109, 208, 301, 311],
    sampleExamSetId: 'phys_exam_13'
  },
  {
    code: 'CPS-CPHO-CN',
    region: 'Trung Quốc • Hội Vật Lí Trung Quốc (CPS)',
    tradition: 'asia',
    grades: [3, 4],
    name: 'Chinese Physics Olympiad (CPhO — Vòng Sơ Loại, Bán Kết & Chung Kết Quốc Gia)',
    host: 'Hội Vật lí Trung Quốc (Chinese Physical Society — CPS) & ĐH Bắc Kinh / Thanh Hoa',
    officialUrl: 'http://www.cps-net.org.cn/',
    openResources: 'Hệ thống đề CPhO 3 vòng (Tháng 9 & Tháng 10 hàng năm) nổi tiếng có kỹ thuật giải tích sơ cấp, hình học quỹ đạo và trường điện từ sâu bậc nhất thế giới.',
    howToUse: 'Thử thách đỉnh cao để rèn quỹ đạo hạt mang điện trong trường điện từ chéo (xicloit, khối phổ Bainbridge), vật rắn nhiều bậc tự do và quang hệ.',
    sampleTopicIds: [308, 310, 401, 403, 411],
    sampleExamSetId: 'phys_exam_16'
  },
  {
    code: 'HBCSE-INPHO-IN',
    region: 'Ấn Độ • Viện Tata TIFR – HBCSE & IAPT',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Indian National Physics Olympiad (INPhO), NSEP & INJSO Official Archive',
    host: 'Trung tâm Giáo dục Khoa học Homi Bhabha (HBCSE – TIFR, Mumbai) & IAPT',
    officialUrl: 'https://olympiads.hbcse.tifr.res.in/how-to-prepare/past-papers/',
    openResources: 'Kho đề tiếng Anh miễn phí 100% kèm đáp án chi tiết của INJSO (Khoa học trẻ U16), NSEP (Vòng 1) và INPhO (Vòng 2 tự luận 3 giờ từ 2008–nay).',
    howToUse: 'Nguồn đề tiếng Anh cực kỳ chuẩn mực, kết hợp nhuần nhuyễn nhiệt động lực học, máy gia tốc cyclotron, cảm ứng điện từ và vật lý hạt nhân.',
    sampleTopicIds: [202, 213, 302, 308, 405],
    sampleExamSetId: 'phys_exam_14'
  },
  {
    code: 'APHO-ASIA',
    region: 'Châu Á – Thái Bình Dương • 25+ Quốc Gia',
    tradition: 'asia',
    grades: [4],
    name: 'Asian Physics Olympiad (APhO — Đấu Trường Khắc Nghiệt Nhất Trước IPhO)',
    host: 'Ban Thư ký Olympiad Vật lí Châu Á (khai sinh năm 2000)',
    officialUrl: 'https://apho.org/',
    openResources: 'Tuyển tập 25 năm đề Lý thuyết & Thực nghiệm APhO (vốn thường được đánh giá có độ khó tính toán và mô hình hóa vượt cả IPhO).',
    howToUse: 'Bài kiểm tra bản lĩnh cuối cùng cho học sinh đội tuyển Quốc gia về cộng hưởng phi tuyến, hiệu ứng Hall lượng tử/bán dẫn, tương đối tính và cơ học chất lưu.',
    sampleTopicIds: [401, 403, 409, 411, 412],
    sampleExamSetId: 'phys_exam_19'
  },
  {
    code: 'IPS-SINGAPORE',
    region: 'Singapore • Viện Vật Lí Singapore & ĐH NUS',
    tradition: 'asia',
    grades: [1, 2, 3, 4],
    name: 'Singapore Junior Physics Olympiad (SJPO) & Singapore Physics Olympiad (SPhO)',
    host: 'Institute of Physics Singapore (IPS), ĐH Quốc gia Singapore (NUS) & Bộ Giáo dục Singapore',
    officialUrl: 'https://www.PhysicsOlympiadSG.com/',
    openResources: 'Hệ thống đề SJPO (dành cho học sinh THCS Sec 1–4) và SPhO (dành cho THPT JC 1–2) viết bằng tiếng Anh rõ ràng, giàu tính ứng dụng kỹ thuật.',
    howToUse: 'Bước đệm tuyệt vời cho học sinh Lớp 7–9 chuyển từ Vật lí KHTN sang các bài toán Sonar, lưu lượng dòng chảy, mạch cầu và sóng cơ quốc tế.',
    sampleTopicIds: [105, 112, 207, 212, 208],
    sampleExamSetId: 'phys_exam_07'
  },
  {
    code: 'JPHO-ASOE-PAC',
    region: 'Nhật Bản & Úc • JPhO & Australian Science Innovations',
    tradition: 'asia',
    grades: [1, 2, 3, 4],
    name: 'Physics Challenge Japan (JPhO) & Australian Physics Olympiad (ASOE)',
    host: 'Ủy ban JPhO Nhật Bản & Australian Science Innovations (ASI, Canberra)',
    officialUrl: 'https://www.asi.edu.au/program/australian-science-olympiads/',
    openResources: 'Kho đề và đáp án mở hoàn toàn của ASOE Physics (Úc, 2007–nay), Big Science Competition (THCS) và báo cáo thực nghiệm Physics Challenge Nhật Bản.',
    howToUse: 'Đề Úc & Nhật Bản cực mạnh về kỹ năng đọc đồ thị thực nghiệm lạ, xử lý điểm đo dị biệt (outliers) và mô hình hóa thiết bị đời sống.',
    sampleTopicIds: [106, 113, 204, 304, 306],
    sampleExamSetId: 'phys_exam_05'
  },
  {
    code: 'EOES-IJSO-LAB',
    region: 'Liên Minh Châu Âu & Quốc Tế Trẻ (U16–U17)',
    tradition: 'eu_cont',
    grades: [1, 2, 3],
    name: 'EOES (European Olympiad of Experimental Science) & IJSO Physics Archive',
    host: 'Hiệp hội EOES Châu Âu & Ủy ban Khoa học Trẻ Quốc tế IJSO',
    officialUrl: 'https://eoes.science/',
    openResources: 'Kho đề Lý thuyết – Thực nghiệm liên môn Lý – Hóa – Sinh của IJSO (50+ nước) và nhiệm vụ phòng thí nghiệm 4 giờ của EOES Châu Âu.',
    howToUse: 'Rèn nền tảng đo khối lượng riêng, nhiệt lượng kế chuyển pha, khúc xạ ánh sáng, âm học cộng hưởng và truyền sai số ngay từ Lớp 8–10.',
    sampleTopicIds: [103, 202, 212, 213, 208],
    sampleExamSetId: 'phys_exam_10'
  },
  {
    code: 'OIBF-OBF-LATAM',
    region: 'Ibero-America & Brazil • 22 Quốc Gia',
    tradition: 'latam',
    grades: [2, 3, 4],
    name: 'Olimpiada Iberoamericana de Física (OIbF) & Olimpíada Brasileira de Física (OBF)',
    host: 'Hội Vật lí Tây Ban Nha – Bồ Đào Nha – Mỹ Latinh & Hội Vật lí Brazil (SBF)',
    officialUrl: 'http://www.sbfisica.org.br/v1/olimpiada/',
    openResources: 'Kho đề mở từ năm 1991–nay của OIbF và 3 vòng thi OBF (từ Lớp 8 THCS đến Lớp 12 THPT tại Brazil), bao gồm cả vòng Thực nghiệm sáng tạo.',
    howToUse: 'Cung cấp nhiều bài toán thú vị về thiên văn vật lý Nam bán cầu, thủy điện, nhiệt động khí quyển và phân tích thứ nguyên Buckingham Π.',
    sampleTopicIds: [113, 212, 302, 406, 410],
    sampleExamSetId: 'phys_exam_15'
  },
  {
    code: 'IYPT-MIT-OPEN',
    region: 'Giải Tranh Biện Vật Lí Thế Giới & Học Liệu Mở MIT',
    tradition: 'intl',
    grades: [2, 3, 4],
    name: 'IYPT (Physics World Cup), IYPT Reference Kit & MIT OpenCourseWare (8.01–8.04)',
    host: 'International Young Physicists\' Tournament (từ 1988) & Học viện Công nghệ MIT',
    officialUrl: 'https://www.iypt.org/problems/',
    openResources: 'Bộ 17 bài toán nghiên cứu mở hàng năm của IYPT (iypt.org), kho tài liệu tham khảo IYPT Kit và bài giảng/đề thi Walter Lewin – Kleppner MIT OCW 8.012/8.022.',
    howToUse: 'Phát triển tư duy nhà vật lý thực nghiệm: tự thiết lập giả thuyết, quay video tốc độ cao phân tích chuyển động và bảo vệ mô hình trước phản biện.',
    sampleTopicIds: [309, 311, 406, 409, 410],
    sampleExamSetId: 'phys_exam_20'
  }
];

/* ==========================================================================
   20 BỘ GIÁO TRÌNH & TUYỂN TẬP OLYMPIAD VẬT LÍ KINH ĐIỂN TOÀN CẦU
   ========================================================================== */
window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    badge: '🇻🇳 Tủ Sách Chuyên Vật Lí Việt Nam (THCS – THPT)',
    title: 'Giải Toán Vật Lí & Tài Liệu Giáo Khoa Chuyên Vật Lí (Bộ 6 Tập)',
    authors: 'Bùi Quang Hân, Vũ Thanh Khiết, Nguyễn Thế Khôi, Phạm Quý Tư, Tô Giang',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    focus: 'Hệ thống hóa phương pháp giải toán Cơ – Nhiệt – Điện – Quang – Hiện đại từ thi vào 10 Chuyên Lý đến Olympic 30/4 và VPhO.',
    whyGreat: 'Xây dựng tư duy phân tích hiện tượng đa giai đoạn, mạch cầu điện trở, cân bằng nhiệt chuyển pha và quang hình cực kỳ bài bản.',
    sampleIds: [201, 202, 203, 204]
  },
  {
    badge: '🇻🇳 Tinh Hoa Bồi Dưỡng Đội Tuyển Quốc Gia',
    title: 'Bồi Dưỡng Học Sinh Giỏi Vật Lí THPT & Tuyển Tập Đề Thi VPhO – TST',
    authors: 'GS. Dương Trọng Bài, Đàm Trung Đồn, Nguyễn Thượng Chung, Vũ Quang',
    tradition: 'vn',
    grades: [3, 4],
    focus: 'Cơ học vật rắn, nhiệt động lực học chất khí, điện từ cảm ứng thanh trượt, dao động – sóng và quang hệ đồng trục nhiều thành phần.',
    whyGreat: 'Tổng kết trực tiếp kinh nghiệm huấn luyện đội tuyển Việt Nam dự thi APhO và IPhO qua nhiều thập kỷ.',
    sampleIds: [302, 401, 403, 404]
  },
  {
    badge: '🇷🇺 Kinh Điển Trường Phái Novosibirsk & Kvant',
    title: 'Tuyển Tập 2000 Bài Toán Vật Lí Chọn Lọc Savchenko (Задачи по физике)',
    authors: 'O.Ya. Savchenko & Tập thể Giáo sư Đại học Tổng hợp Quốc gia Novosibirsk',
    tradition: 'ru_eu',
    grades: [2, 3, 4],
    focus: 'Khai thác đối xứng, liên kết động học vi phân, ném xiên cực trị trên mặt nghiêng, ảnh điện và quá trình đoạn nhiệt khí lý tưởng.',
    whyGreat: 'Được mệnh danh là cuốn sách rèn trực giác Vật lí sắc bén nhất thế giới — giải bài toán khó bằng 3 dòng lập luận thay vì 3 trang tích phân.',
    sampleIds: [201, 301, 307, 407]
  },
  {
    badge: '🇷🇺 Nền Tảng Vật Lí Đại Cương Định Lượng Nga',
    title: 'Problems in General Physics & Aptitude Test Problems in Physics',
    authors: 'I.E. Irodov & S.S. Krotov (Mir Publishers Moscow)',
    tradition: 'ru_eu',
    grades: [3, 4],
    focus: 'Bao phủ toàn bộ 6 phân môn từ động lực học chất điểm – vật rắn, điện từ trường Lorentz–Maxwell tới quang sóng, nguyên tử Bohr và tương đối tính.',
    whyGreat: 'Sách gối đầu giường của mọi thí sinh USAPhO, INPhO, CPhO và VPhO để làm chủ kỹ năng tính toán chữ và vectơ không sai sót.',
    sampleIds: [308, 401, 405, 408]
  },
  {
    badge: '🇷🇺 Nghệ Thuật Vật Lí Trực Quan Cho THCS – THPT',
    title: 'Tuyển Tập Bài Toán Vật Lí Tạp Chí Kvant & 200 Puzzling Physics Problems',
    authors: 'Péter Gnädig, Gyula Honyek, Ken Riley (Cambridge) & Ban Biên Tập Kvant',
    tradition: 'ru_eu',
    grades: [1, 2, 3, 4],
    focus: 'Những nghịch lý vật lý đời thực: tảng băng ngậm viên bi chì, bóng heli trong xe tăng tốc, mạng lưới điện trở vô hạn và hộp đen.',
    whyGreat: 'Phá vỡ lối mòn áp công thức máy móc, dạy học sinh nhìn thấu định luật bảo toàn ẩn sau hiện tượng bất ngờ.',
    sampleIds: [107, 206, 207, 307]
  },
  {
    badge: '🇺🇸 Kinh Thánh Cơ Học Cổ Điển Bắc Mỹ',
    title: 'Introduction to Classical Mechanics & Problems and Solutions',
    authors: 'David Morin (Harvard University — Cambridge University Press)',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Bảo toàn động lượng – mômen động lượng, hệ quy chiếu phi quán tính, dao động bé, chuyển động tâm lực Kepler và động học tương đối tính hẹp.',
    whyGreat: 'Hình thành thói quen vàng sau mỗi lời giải: kiểm tra thứ nguyên (dimensional check) và xét các giới hạn suy biến (m → 0, α → 90°, v ≪ c).',
    sampleIds: [301, 307, 401, 408]
  },
  {
    badge: '🇺🇸 Chuẩn Vật Lí Đại Cương Mở Rộng MIT',
    title: 'An Introduction to Mechanics & Electricity and Magnetism (3rd Ed.)',
    authors: 'Daniel Kleppner, Robert Kolenkow (MIT) & Edward M. Purcell, David J. Morin (Harvard)',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Cơ học hệ biến khối lượng, con lắc quay, tĩnh điện Gauss – ảnh điện, cảm ứng Faraday–Lenz, hiệu ứng Hall và nguồn gốc tương đối tính của từ trường.',
    whyGreat: 'Hai giáo trình chuẩn mực bậc nhất được Hội đồng AAPT khuyến nghị chính thức cho đội tuyển USAPhO Mỹ.',
    sampleIds: [303, 308, 403, 407]
  },
  {
    badge: '🇺🇸🇬🇧 Bách Khoa Nền Tảng Cho Mọi Học Sinh Chuyên',
    title: 'Fundamentals of Physics (Halliday – Resnick – Walker) & Physics (Krane)',
    authors: 'David Halliday, Robert Resnick, Jearl Walker & Kenneth S. Krane',
    tradition: 'us',
    grades: [1, 2, 3],
    focus: 'Trình bày trực quan từ gốc mọi khái niệm cơ, nhiệt, thủy tĩnh, điện từ, âm học decibel, quang học và vật lý hiện đại kèm câu hỏi Flying Circus.',
    whyGreat: 'Cầu nối êm ái nhất giúp học sinh Lớp 8–10 xây dựng bức tranh vật lý thống nhất và chuẩn hóa hệ đơn vị quốc tế SI.',
    sampleIds: [101, 108, 208, 304]
  },
  {
    badge: '🇪🇪🇫🇮 Cẩm Nang Chiến Thuật Giải Nhanh Châu Âu',
    title: 'Jaan Kalda Physics Olympiad Study Guides (Mechanics, Circuits, Thermo, Optics)',
    authors: 'GS. Jaan Kalda (Tallinn University of Technology, Estonia)',
    tradition: 'eu_cont',
    grades: [3, 4],
    focus: ' hơn 70 kỹ thuật giải toán độc đáo: đối xứng lưới mạch vô hạn, quá độ RC/RL không cần giải vi phân, bất biến quang học và xấp xỉ bậc nhỏ.',
    whyGreat: 'Tài liệu mở cô đọng nhất hành tinh cho thí sinh chuẩn bị thi EuPhO, Physics Cup, VPhO và IPhO.',
    sampleIds: [303, 402, 404, 407]
  },
  {
    badge: '🇬🇧 Trường Phái Thực Nghiệm & Tư Duy Cavendish',
    title: 'Mastering Essential Pre-University Physics & Oxford BPhO Compendium',
    authors: 'Anton Machacek, Mark Warner (Cambridge / Oxford BPhO Committee)',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    focus: 'Đo lường thực nghiệm, truyền sai số, tuyến tính hóa đồ thị, mạch điện cảm biến, sóng dừng và hiệu ứng quang điện.',
    whyGreat: 'Giúp học sinh THCS & THPT rèn kỹ năng đọc vạch chia, khử điểm đo sai số thô và viết lời giải mạch lạc chuẩn Anh Quốc.',
    sampleIds: [106, 108, 208, 306]
  },
  {
    badge: '🇨🇳 Hệ Thống Chuyên Khảo CPhO Trung Hoa',
    title: 'A Guide to Physics Problems & Tuyển Tập Chuyên Đề CPhO ĐH Bắc Kinh',
    authors: 'Sidney Cahn, Boris Nadgorny & Nhóm Giáo sư ĐH Bắc Kinh – ĐH Khoa học Kỹ thuật USTC',
    tradition: 'asia',
    grades: [3, 4],
    focus: 'Quỹ đạo hạt tích điện trong trường điện từ phức hợp, quang hình học ma trận/đồng trục, chuyển pha hơi bão hòa và cơ học thiên văn.',
    whyGreat: 'Rèn độ chính xác tuyệt đối trong các bài toán nhiều thành phần có điều kiện biên hình học khắt khe.',
    sampleIds: [308, 401, 403, 404]
  },
  {
    badge: '🇮🇳 Tuyển Tập Tư Duy Khái Niệm & Đề INPhO Ấn Độ',
    title: 'Concepts of Physics (2 Tập) & HBCSE Indian National Physics Olympiad Archive',
    authors: 'GS. H.C. Verma (IIT Kanpur) & Hội đồng Khoa học HBCSE – TIFR Mumbai',
    tradition: 'asia',
    grades: [2, 3, 4],
    focus: 'Giải thích bản chất lực ma sát, lực căng, sóng âm, ống cộng hưởng, lăng kính, máy gia tốc cyclotron và vật lý hạt nhân cực kỳ trong sáng.',
    whyGreat: 'Hệ thống câu hỏi Objective I & II của H.C. Verma là bài thuốc đặc trị mọi ngộ nhận khái niệm trước khi thi trắc nghiệm Đúng/Sai.',
    sampleIds: [204, 208, 304, 308]
  },
  {
    badge: '🇨🇦 Tuyển Tập Vật Lí Sáng Tạo Waterloo',
    title: 'Sir Isaac Newton (SIN) Book of Physics Problems (University of Waterloo)',
    authors: 'Khoa Vật lí & Thiên văn Đại học Waterloo (Ontario, Canada)',
    tradition: 'us',
    grades: [2, 3],
    focus: 'Chuyển động tương đối hai chiều, hiệu ứng Doppler âm thanh, bảo toàn động lượng – năng lượng và vòng quay mặt phẳng thẳng đứng.',
    whyGreat: 'Mỗi đề bài là một câu chuyện dí dỏm, khơi dậy niềm say mê Vật lí và khả năng tóm tắt mô hình nhanh.',
    sampleIds: [105, 208, 301, 307]
  },
  {
    badge: '🇩🇪🇨🇿 Tinh Hoa Thực Nghiệm Đức & Tiệp Khắc',
    title: 'Tuyển Tập PhysikOlympiade (IPN Kiel) & 35 Năm Seminar FYKOS (Praha)',
    authors: 'Viện Leibniz IPN Kiel (Đức) & Khoa Toán–Lý ĐH Charles Praha (CH Séc)',
    tradition: 'eu_cont',
    grades: [1, 2, 3, 4],
    focus: 'Cơ học chất lưu (Pascal, Venturi), nhiệt lượng kế thực tế, dao động liên kết và phương pháp ước lượng Fermi.',
    whyGreat: 'Dạy học sinh cách kiểm chứng mô hình lý thuyết bằng chính các thí nghiệm tự chế thông minh và chuẩn xác.',
    sampleIds: [107, 207, 305, 306]
  },
  {
    badge: '🇵🇱🇷🇴 Truyền Thống Đông – Trung Âu Khai Sinh IPhO',
    title: '70 Năm Olimpiada Fizyczna (Ba Lan) & Romanian Masters of Physics',
    authors: 'Waldemar Gorzkowski (Chủ tịch IPhO lâu năm, Viện Hàn lâm Ba Lan) & PTF',
    tradition: 'eu_cont',
    grades: [3, 4],
    focus: 'Chu trình nhiệt động lực học tổng quát, giao thoa – nhiễu xạ quang học, hiệu ứng Compton và xử lý hồi quy dữ liệu thực nghiệm.',
    whyGreat: 'Lưu giữ phong cách ra đề cổ điển thanh lịch, kết hợp sâu sắc hình học và vật lý thống kê.',
    sampleIds: [302, 304, 406, 408]
  },
  {
    badge: '🇸🇬🇦🇺🇯🇵 Olympiad Khoa Học Trẻ Châu Á – Thái Bình Dương',
    title: 'Tuyển Tập IJSO, SJPO Singapore, ASOE Physics (Úc) & JPhO (Nhật Bản)',
    authors: 'Ủy ban IJSO Quốc tế, Viện IPS Singapore, ASI Úc & JPhO Nhật Bản',
    tradition: 'asia',
    grades: [1, 2, 3],
    focus: 'Đồ thị chuyển động đa chặng, lực đẩy Archimedes, công suất mạch điện sinh hoạt, sonar hải dương học và sai số dụng cụ đo.',
    whyGreat: 'Nguồn bài tập thực tiễn phong phú nhất cho học sinh Lớp 6–9 phát triển tư duy khoa học định lượng sớm.',
    sampleIds: [101, 102, 105, 106, 108]
  },
  {
    badge: '🇪🇺 Thực Nghiệm Tích Hợp Liên Môn Châu Âu',
    title: 'European Olympiad of Experimental Science (EOES) Physics Lab Tasks',
    authors: 'Hội đồng Khoa học EOES Liên minh Châu Âu',
    tradition: 'eu_cont',
    grades: [1, 2, 3],
    focus: 'Đo chiết suất chất lỏng, tiêu cự hệ thấu kính, đặc tuyến V–A linh kiện phi tuyến, cộng hưởng âm học và truyền nhiệt.',
    whyGreat: 'Huấn luyện kỹ năng biến công thức phi tuyến thành đường thẳng hồi quy y = ax + b để trích xuất hằng số vật lý.',
    sampleIds: [103, 204, 206, 306]
  },
  {
    badge: '🌎 Tinh Hoa Vật Lí Ibero-America & Brazil',
    title: 'Tuyển Tập Đề Thi Olimpiada Iberoamericana de Física (OIbF) & OBF Brazil',
    authors: 'Hội đồng OIbF (22 quốc gia) & Hội Vật lí Brazil (Sociedade Brasileira de Física)',
    tradition: 'latam',
    grades: [2, 3, 4],
    focus: 'Cơ học thiên văn, thủy lực đập nước, nhiệt động khí quyển, bức xạ mặt trời và phân tích thứ nguyên Buckingham Π.',
    whyGreat: 'Đem lại góc nhìn vật lý gắn liền với thiên nhiên, năng lượng tái tạo và vũ trụ học vô cùng cuốn hút.',
    sampleIds: [107, 207, 401, 406]
  },
  {
    badge: '🏆 Nghệ Thuật Thứ Nguyên & Trực Giác Vật Lí Hiện Đại',
    title: 'The Art of Insight in Science and Engineering & Street-Fighting Mathematics',
    authors: 'Sanjoy Mahajan (MIT / Caltech — MIT Press, Học liệu mở CC-BY-NC-SA)',
    tradition: 'intl',
    grades: [3, 4],
    focus: 'Định lý thứ nguyên Buckingham Π, quy luật tỉ lệ (scaling laws), bất biến đối xứng và ước lượng bậc độ lớn trong vật lý nghiên cứu.',
    whyGreat: 'Vũ khí bí mật giúp kiểm tra đúng/sai của mọi đáp số phức tạp trong vòng 15 giây tại phòng thi IPhO và APhO.',
    sampleIds: [306, 401, 406]
  },
  {
    badge: '🌍 Đỉnh Cao Vật Lí Thế Giới (1967 – Nay)',
    title: 'International Physics Olympiad (IPhO) & Asian Physics Olympiad (APhO) Proceedings',
    authors: 'Hội đồng Khoa học các Quốc gia Đăng cai IPhO & APhO',
    tradition: 'intl',
    grades: [4],
    focus: 'Các bài toán chuyên khảo đa mô hình kết hợp Cơ học – Nhiệt động – Điện từ – Quang lượng tử – Tương đối tính và Thực nghiệm chuẩn nghiên cứu.',
    whyGreat: 'Đích đến hội tụ trọn vẹn tinh hoa của mọi trường phái Vật lí trên toàn thế giới.',
    sampleIds: [403, 405, 406, 408]
  }
];

/* ==========================================================================
   24 KỲ THI VẬT LÍ TRẺ, QUỐC GIA & QUỐC TẾ TIÊU BIỂU TRÊN KHẮP THẾ GIỚI
   ========================================================================== */
window.US_INTL_CONTEST_GUIDE = [
  {
    region: 'Quốc Tế Trẻ • Lớp 7–10 (Thiên Văn & Vật Lí Thiên Thể)',
    ages: '12–16 tuổi',
    name: 'International Astronomy Olympiad (IAO Junior) & IOAA-Jr',
    format: 'Bài thi Lý thuyết + Xử lý số liệu quan sát bầu trời dành cho học sinh thiếu niên yêu thiên văn và vật lý vũ trụ.',
    signature: 'Đo bán kính Trái Đất Eratosthenes, chu kỳ giao hội Mặt Trăng – hành tinh, thời gian trễ tàu thăm dò và buồng tối Mặt Trời.',
    sampleId: 113,
    sampleExam: 1
  },
  {
    region: 'Nga (MIPT & Moscow) • Lớp 7–9 THCS',
    ages: '12–15 tuổi',
    name: 'Vseros Junior Stage & Maxwell Physics Olympiad (Lớp 7–8 Toàn Nga)',
    format: '4 bài tự luận sáng tạo + 1–2 bài thực nghiệm dành riêng cho học sinh Lớp 7–8 toàn Liên bang Nga (tiền thân Vseros THPT).',
    signature: 'Tuyệt phẩm về cano rơi phao, thang cuốn siêu thị, cắt ghép lò xo Hooke, nhiệt kế lệch thang, gương phẳng quay và khối lập phương điện trở.',
    sampleId: 109,
    sampleExam: 1
  },
  {
    region: 'Vương Quốc Anh (Oxford) • Lớp 7–9',
    ages: '12–15 tuổi',
    name: 'BPhO Junior Physics Challenge (JPC — Đại Học Oxford)',
    format: '2 bài thi trực tuyến × 25 phút dành riêng cho học sinh THCS (Years 9–10 Anh), phủ rộng áp suất, mạch điện sơ cấp, âm thanh, quang học và thiên văn.',
    signature: 'Khơi gợi óc tò mò vật lý qua các tình huống thực tế: pin dự phòng mAh, máy ép thủy lực, thước kẹp và đồ thị chuyển động.',
    sampleId: 108,
    sampleExam: 4
  },
  {
    region: 'Quốc Tế & Singapore • Lớp 6–10',
    ages: '11–16 tuổi',
    name: 'Vanda International Science Competition & Kangaroo Science',
    format: '25 câu hỏi phân bậc từ tư duy khái niệm, đọc biểu đồ thí nghiệm đến bài toán tự luận trả lời ngắn không dùng máy tính phức tạp.',
    signature: 'Rèn kỹ năng đọc số liệu bình chia độ, bóng tối – nhật thực, cân bằng đòn bẩy và truyền nhiệt cho học sinh Lớp 6–8.',
    sampleId: 104,
    sampleExam: 1
  },
  {
    region: 'CHLB Đức • Lớp 7–10 Trẻ',
    ages: '12–16 tuổi',
    name: 'MNU Physik-Wettbewerb & JuniorScienceOlympiade (IPN Kiel — Đức)',
    format: 'Các vòng thi giải toán kèm thí nghiệm đo đạc tại nhà và tại trường dành cho học sinh THCS toàn Liên bang Đức trước tuổi thi IPhO.',
    signature: 'Chú trọng độ chính xác của đơn vị SI, áp suất thủy tĩnh bình thông nhau, điện năng tiêu thụ kWh và nhiệt lượng kế.',
    sampleId: 107,
    sampleExam: 1
  },
  {
    region: 'Singapore (IPS) • Lớp 7–10 THCS',
    ages: '12–16 tuổi',
    name: 'Singapore Junior Physics Olympiad (SJPO — Viện Vật Lí Singapore)',
    format: 'Vòng General (50 câu tư duy định lượng sâu trong 2 giờ) + Vòng Special (tự luận nâng cao) dành cho học sinh THCS Singapore và khu vực.',
    signature: 'Nổi bật với các bài toán Sonar hải dương, phương trình liên tục dòng chảy, mạch điện hỗn hợp và sóng cơ học.',
    sampleId: 207,
    sampleExam: 3
  },
  {
    region: 'Việt Nam • Lớp 8–9 THCS',
    ages: '13–15 tuổi',
    name: 'Tuyển Sinh Vào Lớp 10 Chuyên Vật Lí (KHTN, ĐHSP, PTNK, Hà Nội – Ams, Lam Sơn)',
    format: '4–6 bài tự luận lớn (120–150 phút): Cơ học ròng rọc/thủy tĩnh, Nhiệt chuyển pha, Mạch cầu/cực trị biến trở, Hệ thấu kính & Hộp đen thực nghiệm.',
    signature: 'Đòi hỏi lập luận chặt chẽ, biện luận nhiều trường hợp vật lý và kỹ năng cực trị đại số (Cauchy / Tam thức bậc hai) trên mạch điện.',
    sampleId: 203,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế Trẻ (50+ Nước) • Dưới 16 Tuổi',
    ages: '12–15 tuổi',
    name: 'International Junior Science Olympiad (IJSO — Phân Môn Vật Lí)',
    format: '3 bài thi (Trắc nghiệm MCQ + Lý thuyết tự luận + Thực nghiệm nhóm 3 học sinh) tích hợp Lý – Hóa – Sinh.',
    signature: 'Xoáy sâu vào Archimedes đa pha, chuyển pha nước đá – hơi nước, khúc xạ – thấu kính mắt, cộng hưởng âm và mạch cảm biến.',
    sampleId: 208,
    sampleExam: 3
  },
  {
    region: 'Liên Minh Châu Âu • Dưới 17 Tuổi',
    ages: '14–16 tuổi',
    name: 'European Olympiad of Experimental Science (EOES / EUSO)',
    format: '2 nhiệm vụ phòng thí nghiệm tích hợp kéo dài 4 giờ/ngày giải quyết các bài toán đo đạc vật lý môi trường, quang học và âm học.',
    signature: 'Kiểm tra kỹ năng dựng đồ thị thực nghiệm, tính độ dốc hồi quy tuyến tính và đánh giá mức cường độ âm decibel.',
    sampleId: 208,
    sampleExam: 2
  },
  {
    region: 'Vương Quốc Anh (Oxford) • Lớp 10–11',
    ages: '14–17 tuổi',
    name: 'BPhO Intermediate (IPC) & Senior Physics Challenge (SPC)',
    format: '60 phút kết hợp trắc nghiệm khái niệm sắc bén và các bài tự luận ngắn đòi hỏi giải thích bản chất hiện tượng vật lý.',
    signature: 'Đặt bẫy tinh tế về sai số vôn–ampe kế, cảm ứng điện từ Lenz, sóng dừng trên dây và giao thoa khe Young.',
    sampleId: 205,
    sampleExam: 1
  },
  {
    region: 'Hoa Kỳ (AAPT) • THCS & THPT',
    ages: '14–18 tuổi',
    name: 'Kỳ Thi Tuyển Chọn F=ma & PhysicsBowl (Hiệp Hội AAPT Mỹ)',
    format: 'F=ma: 25 câu Cơ học sâu trong 75 phút (vòng lọc gắt gao vào USAPhO); PhysicsBowl: 40 câu tốc độ trong 45 phút thi đấu toàn cầu.',
    signature: 'Đỉnh cao tốc độ nhận diện bảo toàn động lượng – mômen động lượng, cua nghiêng có ma sát, vật rắn lăn và thiên văn Kepler.',
    sampleId: 307,
    sampleExam: 1
  },
  {
    region: 'Canada (Waterloo & CAP) • THPT',
    ages: '15–18 tuổi',
    name: 'Sir Isaac Newton (SIN) Exam & CAP High School Prize Exam',
    format: 'SIN (12 bài toán tư duy sâu trong 120 phút tại ĐH Waterloo); CAP Exam (trắc nghiệm + 3 bài tự luận lớn tuyển đội tuyển IPhO Canada).',
    signature: 'Bài toán có bối cảnh sáng tạo độc nhất Bắc Mỹ về hiệu ứng Doppler, vòng quay thẳng đứng, va chạm hai chiều và quang học.',
    sampleId: 307,
    sampleExam: 3
  },
  {
    region: 'Việt Nam • Lớp 10–11 Chuyên THPT',
    ages: '15–17 tuổi',
    name: 'Olympic Truyền Thống 30/4 & Trại Hè Duyên Hải – Đồng Bằng Bắc Bộ',
    format: '5–6 bài tự luận chuyên sâu (180 phút) biên soạn riêng cho Khối 10 và Khối 11 của các trường THPT Chuyên toàn quốc.',
    signature: 'Rất mạnh về chu trình nhiệt động p–V, nêm di động, mạch tụ điện chuyển khóa, quỹ đạo hạt trong từ trường và dao động lò xo.',
    sampleId: 302,
    sampleExam: 1
  },
  {
    region: 'Hoa Kỳ (AAPT & Princeton) • THPT Đỉnh Cao',
    ages: '15–18 tuổi',
    name: 'USA Physics Olympiad (USAPhO) & Princeton Physics Competition (PUPC)',
    format: 'USAPhO gồm 6 bài tự luận lớn (2 phần × 90 phút); PUPC Onsite (90 phút) do Khoa Vật lí ĐH Princeton ra đề cho nhiều điểm thi quốc tế.',
    signature: 'Bao quát sâu trường điện từ Lorentz (khối phổ Bainbridge, cảm biến Hall), quá độ mạch RC/RL, nhiệt thống kê và tương đối tính hẹp.',
    sampleId: 308,
    sampleExam: 1
  },
  {
    region: 'Vương Quốc Anh (Oxford) • Lớp 12 Đỉnh Cao',
    ages: '16–18 tuổi',
    name: 'British Physics Olympiad Round 1 & Round 2 (BPhO)',
    format: 'Round 1 (2 giờ 40 phút gồm Section 1 ngắn & Section 2 chuyên khảo dài); Round 2 (3 giờ tuyển đội tuyển Vương Quốc Anh tại Oxford).',
    signature: 'Đề cao khả năng mô hình hóa vật lý thực tế, tuyến tính hóa dữ liệu đo con lắc/quang điện và cộng vận tốc tương đối tính.',
    sampleId: 306,
    sampleExam: 1
  },
  {
    region: 'CH Séc & Trung Âu • THPT Quốc Tế',
    ages: '15–19 tuổi',
    name: 'FYKOS International Physics Seminar & Giải Đồng Đội Fyziklání (Praha)',
    format: 'FYKOS gồm 6 đợt giải toán & thực nghiệm suốt năm học; Fyziklání quy tụ hàng nghìn thí sinh đồng đội giải tốc độ trực tiếp tại Praha.',
    signature: 'Kết hợp hài hòa giữa cơ học thiên văn, quang hệ thấu kính, thủy động lực học và kỹ năng thực nghiệm sáng tạo.',
    sampleId: 404,
    sampleExam: 1
  },
  {
    region: 'Estonia, Phần Lan & Toàn Cầu • THPT – ĐH',
    ages: '15–20 tuổi',
    name: 'Estonian–Finnish Physics Olympiad & Giải Toàn Cầu Physics Cup (TalTech)',
    format: 'Estonian–Finnish (5 giờ thi khắc nghiệt chọn đồng thời 2 đội tuyển quốc gia); Physics Cup phát hành mỗi tháng 1 bài toán cực khó có gợi ý tuần.',
    signature: 'Đỉnh cao nghệ thuật giải toán không dùng máy tính cơ bắp: ảnh điện, lưới điện trở vô hạn, bất biến đoạn nhiệt và quang học sóng.',
    sampleId: 407,
    sampleExam: 2
  },
  {
    region: 'Ba Lan, Đức & Romania • THPT Châu Âu',
    ages: '15–19 tuổi',
    name: 'Olimpiada Fizyczna (Ba Lan), PhysikOlympiade (Đức) & Romanian Masters (RMPh)',
    format: '3–4 vòng tuyển chọn quốc gia khắt khe, kết thúc bằng 5 giờ Lý thuyết + 5 giờ Thực nghiệm chuẩn IPhO.',
    signature: 'Thử thách toàn diện về chu trình Carnot – Poisson, giao thoa – tán xạ Compton và xử lý sai số hồi quy thực nghiệm.',
    sampleId: 402,
    sampleExam: 1
  },
  {
    region: 'Châu Âu & Quốc Tế (40+ Nước) • THPT',
    ages: '15–19 tuổi',
    name: 'European Physics Olympiad (EuPhO)',
    format: '3 bài Lý thuyết chỉ in trên 1 trang giấy (5 giờ) + 1–2 bài Thực nghiệm (5 giờ), chấm điểm thưởng cho các hướng giải sáng tạo.',
    signature: 'Không cầm tay chỉ việc bằng các ý a, b, c nhỏ — thí sinh phải tự phát hiện định luật bảo toàn năng lượng hoặc đối xứng để mở khóa.',
    sampleId: 407,
    sampleExam: 4
  },
  {
    region: 'Trung Quốc (CPS) • THPT Đỉnh Cao',
    ages: '15–18 tuổi',
    name: 'Chinese Physics Olympiad (CPhO — Bán Kết Tỉnh & Chung Kết Quốc Gia)',
    format: 'Bài thi tự luận 3 giờ với mật độ biến đổi hình học – giải tích dày đặc, sàng lọc từ hàng trăm nghìn học sinh chuyên Lý.',
    signature: 'Cực kỳ sâu về chuyển động vật rắn lăn không trượt, hệ hạt mang điện trong trường điện từ, mạch xoay chiều RLC và quang hệ.',
    sampleId: 403,
    sampleExam: 1
  },
  {
    region: 'Ấn Độ (HBCSE – TIFR) & Nhật Bản • THPT',
    ages: '15–18 tuổi',
    name: 'NSEP / Indian National Physics Olympiad (INPhO) & Japan JPhO',
    format: 'NSEP sàng lọc toàn quốc → INPhO (5–6 bài tự luận sâu trong 3 giờ bằng tiếng Anh) → Trại OCSC tại Viện Tata Mumbai.',
    signature: 'Bài toán thanh lịch, gắn kết chặt chẽ máy gia tốc Cyclotron, mẫu nguyên tử Bohr, hiệu ứng quang điện và nhiệt động học.',
    sampleId: 308,
    sampleExam: 2
  },
  {
    region: 'Ibero-America (22 Nước) • THPT',
    ages: '15–18 tuổi',
    name: 'Olimpiada Iberoamericana de Física (OIbF) & Olimpíada Brasileira (OBF)',
    format: 'Thi Lý thuyết (4–5 giờ) + Thực nghiệm (4 giờ) quy tụ đội tuyển các quốc gia Mỹ Latinh, Tây Ban Nha và Bồ Đào Nha.',
    signature: 'Giàu bài toán mô hình hóa thiên nhiên, thứ nguyên Buckingham Π, quỹ đạo vệ tinh và năng lượng tái tạo.',
    sampleId: 406,
    sampleExam: 1
  },
  {
    region: 'Nga & Việt Nam • Đỉnh Cao Quốc Gia',
    ages: '15–19 tuổi',
    name: 'All-Russian Physics Olympiad (Vseros) & HSG Quốc Gia Vật Lí (VPhO / TST)',
    format: 'VPhO gồm 2 ngày thi Lý thuyết (180p/ngày, 10 bài lớn) + Thực hành TST; Vseros gồm 5 bài lý thuyết sáng tạo + 2 bài thực nghiệm hộp đen.',
    signature: 'Phủ kín 6 trục Vật lí nâng cao với yêu cầu cao nhất về bản chất vật lý, chọn hệ quy chiếu tối ưu và kỹ thuật cực trị.',
    sampleId: 407,
    sampleExam: 1
  },
  {
    region: 'Toàn Cầu (90+ Quốc Gia) • Đỉnh Cao Thế Giới',
    ages: '16–19 tuổi',
    name: 'Asian Physics Olympiad (APhO), IPhO & Giải Đấu Tranh Biện Thế Giới (IYPT)',
    format: 'APhO & IPhO: 3 bài Lý thuyết lớn (5 giờ) + Thực nghiệm (5 giờ); IYPT: đấu vật lý đồng đội (Physics Fights) bảo vệ 17 đề tài nghiên cứu mở.',
    signature: 'Đỉnh cao trí tuệ Vật lí phổ thông thế giới: từ cơ học thiên văn, điện động lực học, lượng tử – hạt nhân tới tương đối tính Einstein.',
    sampleId: 408,
    sampleExam: 4
  }
];
