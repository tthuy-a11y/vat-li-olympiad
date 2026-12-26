/* ==========================================================================
   TOÁN – TIN OLYMPIAD STUDIO V18 — UNIFIED CONTROLLER
   Subtractive Visual Calm • Synchronized Text↔Diagram Walkthrough • Mastery Map
   Spoiler-Free 256 Practice Vault • Sketch Overlay • Context Math Keypad
   ========================================================================== */

(function () {
  const CFG = window.SUBJECT_CONFIG || {};
  const LEVELS = Array.isArray(CFG.levels) && CFG.levels.length ? CFG.levels : [1, 2, 3, 4];
  const STORAGE_PREFIX = CFG.storagePrefix || 'stem_';
  const LEVEL_SHORT = CFG.levelShort || {
    1: 'Cấp 1 (L6–7)',
    2: 'Cấp 2 (L8–9 Chuyên)',
    3: 'Cấp 3 (L10–11)',
    4: 'Cấp 4 (QG & QT)'
  };
  const LEVEL_PILL = CFG.levelPill || {
    1: 'Cấp 1',
    2: 'Cấp 2',
    3: 'Cấp 3',
    4: 'Cấp 4'
  };
  function levelLabel(g) { return LEVEL_SHORT[g] || ('Cấp ' + g); }
  function levelPill(g) { return LEVEL_PILL[g] || ('Cấp ' + g); }

  const problems = window.PROBLEMS_DATA || [];
  let currentId = null;
  let gradeFilter = String(LEVELS[0]);
  let subExam = 1;               // 1..4
  let activeSolIdx = 0;          // 0 = Cách 1 focused by default
  let currentStage = 0;          // 0 = Tự giải, 1 = Ý tưởng, 2 = Nhịp chứng minh đầu, 3 = Trọn chứng minh & Đa cách, 4 = Đáp án cuối
  let activeAppView = 'studio';  // 'studio' | 'curriculum' | 'vault' | 'library'
  let libSubTab = (Array.isArray(window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES) && window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES.length > 0) ? 'orgs' : 'books'; // 'orgs' | 'books' | 'atlas' | 'formulas'
  let orgsTradFilter = 'all';
  let orgsGradeFilter = 'all';
  let orgsSearchQuery = '';
  let activeSolPane = 'idea';    // 'idea' | 'proof' | 'formula' | 'trap' | 'variants'
  let problemCollapsed = false;
  let formulaDrawerOpen = false; // Spoiler-free formula, operation & application primer
  let formulaAtlasGrade = 'all';
  let formulaAtlasDomain = 'all';
  let formulaAtlasQuery = '';

  // Vault (256-Problem Practice Catalog) filters & spoiler-free state
  let catalogGradeFilter = 'all';
  let catalogTradFilter = 'all';
  let catalogStatusFilter = 'all'; // 'all' | 'todo' | 'review' | 'done'
  let catalogSearchQuery = '';
  let catalogShowAnswers = false;  // Default FALSE = Spoiler-Free student practice!

  // Walkthrough, Progressive Proof & Socratic Hints
  let walkthroughTimer = null;
  let hintOpen = false;
  let hintUnlocked = 1;          // 1..3 unlocked count
  let activeHintViewTier = 1;    // Single active visible hint card for visual compactness
  let proofChunksShown = 2;      // Progressive proof step reveal count at Stage 2

  // Mastery & Attempt Coaching State
  let solvedSet = new Set();     // Backward-compatible keys "101-1"
  let masteryMap = {};           // "101-1" -> 'star' | 'solved' | 'review'
  let attemptCountByExam = {};   // "101-1" -> wrong attempt counter
  let usedHintByExam = {};       // "101-1" -> boolean
  let viewedSolByExam = {};      // "101-1" -> boolean
  let notesMap = {};             // "101-1" -> personal scratchpad text
  let stepMasteryMap = {};       // "101-1:W1:S1" -> boolean

  // 4-Question Smart Practice Sprint
  let sprintItems = [];          // [{ id, examNum, code, shortTitle }]
  let sprintIdx = 0;

  const STAGE_PILL_LABELS = [
    '0·Gốc',
    'B1',
    'B2',
    'B3',
    '4·Đáp án'
  ];

  const STAGE_PILL_TITLES = [
    'Bước 0: Hình gốc ban đầu (Tự giải không lộ đáp án)',
    'Bước 1: Mở gợi mở ý tưởng & bước dựng đầu tiên',
    'Bước 2: Nhịp chứng minh từng bước đồng bộ với mô hình',
    'Bước 3: Đối chiếu đa cách giải & bẫy sai lầm',
    'Bước 4: Kết luận & hình đáp án hoàn chỉnh'
  ];

  const VIZ_STAGE_CAPTIONS = {
    g6_lockers: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cả 100 chiếc tủ từ #1 đến #100 đều đang <b>ĐÓNG</b> trước khi học sinh đi qua.',
      '👣 <b>Bước 1/4:</b> Học sinh #1 đi qua mở toàn bộ 100 chiếc tủ (mọi bội số của 1).',
      '🔎 <b>Bước 2/4:</b> Sau lượt HS #10, xét Tủ #9 — các ước bắt cặp <code>(1,9)</code> còn ước <code>(3×3)★</code> đứng lẻ một mình làm tủ <b>MỞ</b>!',
      '⚖️ <b>Bước 3/4:</b> Xét Tủ #24 sau lượt HS #36 — có 8 ước đi đủ 4 cặp <code>(1,24), (2,12), (3,8), (4,6)</code> nên Mở rồi Đóng triệt tiêu!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sau đủ 100 lượt, chỉ đúng <b>10 tủ số chính phương</b> (1, 4, 9, 16, 25, 36, 49, 64, 81, 100) còn MỞ!'
    ],
    g6_telescope: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phân số đầu tiên <code>1/(1×2) = 1 − 1/2</code> phủ đúng nửa bên phải <code>[1/2, 1]</code> của thanh đơn vị.',
      '👣 <b>Bước 1/4:</b> Ghép thêm mảnh thứ hai <code>1/(2×3) = 1/2 − 1/3</code> nối khít vào mốc <code>1/2</code>, triệt tiêu <code>−1/2 + 1/2</code>!',
      '🔎 <b>Bước 2/4:</b> Ghép tới <code>N = 4</code> mảnh — toàn bộ các vách nối ở giữa triệt tiêu dây chuyền, chỉ còn trống đoạn đỏ <code>[0, 1/5]</code>.',
      '📐 <b>Bước 3/4:</b> Mở rộng tới <code>N = 15</code> mảnh — tổng độ dài luôn bằng <code>1</code> trừ đi mẩu đỏ còn thiếu <code>1/(N+1)</code> ở đầu trái.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>N = 99</code>, các số hạng giữa khử sạch, còn lại <b>S = 1 − 1/100 = 99/100</b>!'
    ],
    g6_venn: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Lớp có 40 bạn: CLB Toán 25 bạn, CLB Python 22 bạn và 5 bạn chỉ chơi Cờ vua ở bên ngoài.',
      '👣 <b>Bước 1/4:</b> Tách 5 bạn Cờ vua ra khỏi vùng xét ⇒ Hợp hai vòng tròn <code>|Toán ∪ Python|</code> có đúng <code>40 − 5 = 35</code> bạn.',
      '🔎 <b>Bước 2/4:</b> Đối chiếu thanh độ dài: tổng <code>25 + 22 = 47</code> vượt quá <code>35</code> là vì phần giao ở giữa bị cộng lặp 2 lần!',
      '📐 <b>Bước 3/4:</b> Số bạn ở phần giao chính bằng phần đếm thừa: <code>47 − 35 = 12</code> bạn (suy ra Chỉ Toán = 13, Chỉ Python = 10).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có đúng <b>12 học sinh</b> tham gia cả hai CLB (kiểm chứng: <code>13 + 12 + 10 + 5 = 40</code>)!'
    ],
    g6_drone: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tại <code>t = 0h</code>, An (8 km/h) và Bình (7 km/h) cách nhau 30 km; Drone (20 km/h) bắt đầu xuất phát từ xe An.',
      '👣 <b>Bước 1/4:</b> Drone bay tới gặp xe Bình lần đầu tại <code>t ≈ 1.11 giờ</code> rồi lập tức quay đầu bay ngược về phía An.',
      '🔎 <b>Bước 2/4:</b> Drone gặp lại An tại <code>t ≈ 1.59 giờ</code> — thay vì cộng vô hạn đoạn zíc-zắc, hãy nhìn trục thời gian tổng!',
      '📐 <b>Bước 3/4:</b> Hai xe đạp tiến lại gần nhau với vận tốc gộp <code>8 + 7 = 15 km/h</code> nên sẽ chạm mặt sau đúng <code>30 / 15 = 2 giờ</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Drone bay đều 20 km/h liên tục suốt đúng 2.00 giờ ⇒ Tổng quãng đường = <b>20 × 2 = 40 km</b>!'
    ],
    g6_modlcm: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Minh họa xếp hàng theo nhóm 3, nhóm 4, nhóm 5 với một sĩ số thử ban đầu (chưa thỏa thiếu đều 1 người).',
      '👣 <b>Bước 1/4:</b> Ý tưởng đột phá — Mượn thêm <b>"+1 Học sinh ảo"</b> (vòng tròn vàng) đứng lấp vào ô trống ở hàng cuối!',
      '🔎 <b>Bước 2/4:</b> Khi có thêm 1 học sinh ảo, cả 3 kiểu xếp hàng 3, 4, 5 đều phải vừa khít không dư ⇒ <code>N + 1</code> là bội chung của 3, 4, 5.',
      '📐 <b>Bước 3/4:</b> Ta có <code>BCNN(3, 4, 5) = 60</code>; trong khoảng từ 100 đến 150 chỉ có duy nhất bội chung <code>N + 1 = 120</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trả lại 1 học sinh ảo ⇒ Sĩ số thật của khối là <b>N = 120 − 1 = 119 học sinh</b>!'
    ],
    g6_twosquares: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông trái cạnh 8 cm đặt sát hình vuông phải cạnh <code>x</code> chưa biết. Cần tìm diện tích tam giác xanh <code>ACF</code>.',
      '👣 <b>Bước 1/4:</b> Kẻ đường chéo phụ <code>BF</code> — cả <code>AC</code> và <code>BF</code> đều tạo góc 45° với đáy nên <b>BF song song với đáy AC</b>!',
      '🔎 <b>Bước 2/4:</b> Khi cạnh <code>x</code> thay đổi, đỉnh <code>F</code> chỉ trượt dọc đường ray song song với <code>AC</code> nên chiều cao hạ xuống <code>AC</code> không đổi!',
      '🧲 <b>Bước 3/4:</b> Kéo trượt chậm đỉnh <code>F</code> trùng khít về <code>B</code> (<code>x → 0</code>) — tam giác <code>ACF</code> giữ nguyên diện tích và biến thành <code>△ABC</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> <b>S(ACF) = S(ABC) = (8 × 8) / 2 = 32 cm²</b> (bất biến với mọi giá trị <code>x</code>)!'
    ],
    g7_pigeonhole: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ba khay phân loại màu (Đỏ, Xanh, Đen) đang trống 0 chiếc; vạch đứt xanh là mục tiêu 6 chiếc (3 đôi) cùng màu.',
      '👣 <b>Bước 1/4:</b> Kịch bản xấu nhất — 3 chiếc đầu tiên rơi rải đều mỗi màu 1 chiếc <code>[1, 1, 1]</code>, chưa ghép được đôi nào.',
      '🔎 <b>Bước 2/4:</b> Tiếp tục bốc xấu nhất lên 9 chiếc <code>[3, 3, 3]</code> — số tất luôn bị san phẳng để cản không cho cột nào bứt lên 6.',
      '⚠️ <b>Bước 3/4:</b> Trạng thái kẹt cực đại tại <b>15 chiếc</b> <code>[5, 5, 5]</code> — cả 3 cột đều sát nút vạch 6 chiếc nhưng vẫn chưa đủ 3 đôi cùng màu!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bốc thêm chiếc thứ <b>16</b> bắt buộc rơi vào 1 trong 3 cột ⇒ Chắc chắn đạt <b>6 chiếc cùng màu</b> (Đáp số: <b>16</b>)!'
    ],
    g7_gridpaths: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sơ đồ lưới phố từ <code>A(0,0)</code> đến <code>B(6,4)</code> (chỉ đi Đông/Bắc), ngã tư <code>X(3,2)</code> bị rào chắn công trường ✕.',
      '👣 <b>Bước 1/4:</b> Xuất phát từ <code>A = 1</code>, cộng dồn số cách đi theo từng đường chéo tới <code>x + y = 3</code> (mỗi nút = Trái + Dưới).',
      '🔎 <b>Bước 2/4:</b> Làn sóng chạm đường chéo <code>x + y = 5</code> chứa công trường <code>X(3,2)</code> — khóa cứng số đường đi qua <code>X</code> bằng <b>0</b>!',
      '📐 <b>Bước 3/4:</b> Cộng dồn tiếp vòng qua công trường tới đường chéo <code>x + y = 8</code> trên bảng quy hoạch động.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đích <code>B(6,4)</code> nhận đúng <b>110 lộ trình</b> (khớp công thức phần bù <code>C(10,4) − C(5,2)×C(5,2) = 210 − 100 = 110</code>)!'
    ],
    g7_lever: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bên trái có 300 ml dung dịch A (15%), điểm tựa đặt tại nồng độ mục tiêu 25%; cần tìm lượng dung dịch B (40%) bên phải.',
      '👣 <b>Bước 1/4:</b> Xác định độ dài hai cánh tay đòn tới điểm tựa 25%: bên trái <code>25 − 15 = 10</code>, bên phải <code>40 − 25 = 15</code>.',
      '🔎 <b>Bước 2/4:</b> Thử rót 130 ml bình B — mô-men phải (<code>130×15 = 1950</code>) chưa đủ thắng mô-men trái (<code>300×10 = 3000</code>), thanh còn nghiêng trái.',
      '⚖️ <b>Bước 3/4:</b> Thử rót 300 ml bình B — mô-men phải (<code>4500</code>) nặng hơn mô-men trái làm thanh đòn bẩy nghiêng hẳn sang phải.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cân bằng mô-men <code>300 × 10 = V_B × 15</code> ⇒ Rót chính xác <b>V_B = 200 ml</b> dung dịch 40%!'
    ],
    g7_antbox: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Hình hộp chữ nhật <code>12 × 5 × 4 cm</code>; con kiến cần bò trên bề mặt từ đỉnh <code>A</code> tới đỉnh đối diện <code>B</code>.',
      '👣 <b>Bước 1/4:</b> Xét đường bò vượt qua điểm <code>P</code> trên cạnh chung giữa mặt trước (12×4) và mặt nắp trên (12×5).',
      '🔎 <b>Bước 2/4:</b> Mở phẳng chậm nắp hộp 3D xuống cùng mặt phẳng 2D với mặt trước thành hình chữ nhật trải phẳng <code>12 × (4 + 5)</code>!',
      '📐 <b>Bước 3/4:</b> Dịch điểm <code>P</code> về vị trí thẳng hàng để kéo căng đường gấp khúc <code>AP + PB</code> thành đoạn thẳng <code>AB</code> ngắn nhất!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Áp dụng Pythagore trên hình phẳng tối ưu: <b>AB = √(12² + 9²) = √225 = 15 cm</b>!'
    ],
    g7_laser: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phòng gương chữ nhật <code>6 m × 4 m</code> với 4 cảm biến góc A, B, C, D; tia laser phóng góc 45° từ góc <code>A(0,0)</code>.',
      '👣 <b>Bước 1/4:</b> Nhịp 1 — Tia laser đi chéo 45° chạm gương trên lần đầu tiên tại tọa độ <code>(4, 4)</code> (#1).',
      '🔎 <b>Bước 2/4:</b> Nhịp 2 &amp; 3 — Tia bật sang chạm gương phải tại <code>(6, 2)</code> (#2) rồi chạm tiếp gương dưới tại <code>(4, 0)</code> (#3).',
      '⚡ <b>Bước 3/4:</b> Nhịp 4 — Từ <code>(4, 0)</code> tia laser bắn trúng thẳng cảm biến góc <b>D(0, 4)</b> sau đúng <b>3 lần phản xạ</b>!',
      '🎯 <b>Đáp án cuối &amp; Nhân bản gương (Bước 4/4):</b> Lật gương thành ô vuông ảo <code>BCNN(6,4) = 12 m</code> (2 ngang × 3 dọc) ⇒ Cắt <code>(2−1)+(3−1) = 3</code> vách tới góc <b>D</b>!'
    ],
    g7_domino: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bàn cờ vua <code>8 × 8</code> bị cắt bỏ 2 ô ở hai góc đối diện <code>(0,0)</code> và <code>(7,7)</code>, còn lại 62 ô trống.',
      '👣 <b>Bước 1/4:</b> Đánh dấu màu Sáng (S) và Tối (T) — hai góc đối diện cùng nằm trên đường chéo chẵn nên đều là ô <b>SÁNG</b> (còn 30 Sáng, 32 Tối)!',
      '🚫 <b>Bước 2/4:</b> Mỗi viên Domino luôn phủ 1 Sáng + 1 Tối ⇒ Đặt tối đa 30 viên chỉ phủ được 30 Sáng + 30 Tối, luôn dư ra <b>2 ô Tối lẻ loi</b>!',
      '✨ <b>Bước 3/4:</b> Mở rộng Định lý Gomory — nếu cắt 1 Sáng + 1 Tối bất kỳ, vẽ đường chu trình khép kín Hamilton đi qua 64 ô bàn cờ.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bỏ 2 góc đối diện thì <b>KHÔNG THỂ lát kín</b>; còn bỏ 1 ô Sáng + 1 ô Tối bất kỳ thì luôn lát kín được 31 viên!'
    ],
    g8_modpower: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát chữ số tận cùng (đồng hồ <code>mod 10</code>) của tổng <code>2ᵏ + 3ᵏ + 7ᵏ</code> bắt đầu từ <code>k = 1</code>.',
      '👣 <b>Bước 1/4:</b> Tăng lên <code>k = 2</code>: ta có <code>2² ≡ 4</code>, <code>3² ≡ 9</code>, <code>7² ≡ 9 (mod 10)</code> ⇒ Tổng tận cùng là <code>(4+9+9) mod 10 = 2</code>.',
      '🔎 <b>Bước 2/4:</b> Mở trọn bảng 4 cột <code>k = 1..4</code> — cả ba lũy thừa <code>2ᵏ, 3ᵏ, 7ᵏ</code> đều lặp lại chữ số tận cùng theo <b>chu kỳ 4 nhịp</b>!',
      '📐 <b>Bước 3/4:</b> Kiểm chứng tại <code>k = 6</code> (chia 4 dư 2) — bộ ba chữ số tận cùng quay lại <code>(4, 9, 9)</code> giống hệt bậc <code>k = 2</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vì <code>2026 = 4 × 506 + 2</code> (dư 2), chữ số tận cùng bằng đúng nhịp 2: <b>(4 + 9 + 9) mod 10 = 2</b>!'
    ],
    g8_sfft: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhánh đường cong thực <code>1/x + 1/y = 1/6</code> (hay <code>xy − 6x − 6y = 0</code>), cần lọc các điểm tọa độ nguyên dương.',
      '👣 <b>Bước 1/4:</b> Kẻ hai đường tiệm cận vàng <code>x = 6</code> và <code>y = 6</code> — vì <code>1/x &lt; 1/6</code> nên mọi nghiệm nguyên dương đều có <code>x &gt; 6, y &gt; 6</code>.',
      '🔎 <b>Bước 2/4:</b> Thủ thuật nhân tử Simon (SFFT) — cộng bù ô góc vuông <b>6 × 6 = 36</b> vào hai vế để đóng thành tích <code>(x − 6)(y − 6) = 36</code>!',
      '📐 <b>Bước 3/4:</b> Số <code>36 = 2² × 3²</code> có <code>(2+1)(2+1) = 9</code> ước dương ⇒ Xuất hiện đúng 9 điểm lưới nguyên màu xanh trên đồ thị!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phương trình có đúng <b>9 cặp nghiệm nguyên dương</b> (bấm vào từng nút nghiệm để xem hình chữ nhật diện tích tương ứng)!'
    ],
    g8_masspoints: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác <code>ABC</code> có diện tích 120 cm², <code>BD:DC = 1:2</code>, <code>AE:EC = 3:1</code>, hai đường cắt nhau tại <code>P</code>. Tìm <code>S(ABP)</code>.',
      '👣 <b>Bước 1/4:</b> Đặt quả nặng <code>m<sub>C</sub> = 3</code> ⇒ Cân bằng đòn bẩy <code>BC</code> tại điểm tựa <code>D</code> suy ra <code>m<sub>B</sub> = 6</code> và khối lượng gộp tại D là <code>m<sub>D</sub> = 9</code>.',
      '🔎 <b>Bước 2/4:</b> Cân bằng cạnh <code>AC</code> tại <code>E</code> cho <code>m<sub>A</sub> = 1</code> ⇒ Trên thanh <code>AD</code> cân bằng tại P ta thu được ngay tỉ số <b>AP : PD = 9 : 1</b>!',
      '📐 <b>Bước 3/4:</b> Ta có <code>S(ABD) = (1/3)·120 = 40 cm²</code>; mà <code>AP/AD = 9/10</code> nên <code>S(ABP) = (9/10) × 40 = 36 cm²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> <b>S(ABP) = 36 cm²</b> (ba mảnh quanh P có diện tích 36 cm², 72 cm², 12 cm² cộng lại đúng bằng 120 cm²)!'
    ],
    g8_geomprob: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hình vuông tọa độ <code>60 × 60 = 3600</code> biểu diễn cặp thời điểm đến <code>(x, y)</code> ngẫu nhiên của An và Bình.',
      '👣 <b>Bước 1/4:</b> Kẻ đường chéo tâm <code>y = x</code> — nơi hai bạn đến đúng cùng một lúc (chênh lệch 0 phút).',
      '🔎 <b>Bước 2/4:</b> Mở rộng sang hai bên đường chéo <code>±15</code> phút để tạo thành dải lục giác xanh <code>|x − y| ≤ 15</code> (miền gặp được nhau)!',
      '📐 <b>Bước 3/4:</b> Trừ phần bù — hai tam giác vuông màu đỏ không gặp nhau ở hai góc có cạnh <code>60 − 15 = 45</code>, ghép lại thành hình vuông <code>45² = 2025</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xác suất gặp nhau = <b>(3600 − 2025) / 3600 = 7/16</b> (43.75%), đối chiếu trực tiếp với 500 chấm mô phỏng!'
    ],
    g8_cauchy: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát đồ thị biểu thức <code>P = 4/x + 9/y</code> (với <code>x + y = 5</code>) tại một vị trí thử ban đầu <code>x = 1.20</code>.',
      '👣 <b>Bước 1/4:</b> Thử đoán điểm đối xứng <code>x = y = 2.5</code> ⇒ Được <code>P = 5.200</code>, chấm cam vẫn nằm lệch bên phải đáy thấp nhất của đường cong!',
      '🚫 <b>Bước 2/4:</b> Cảnh báo bẫy Cauchy sai (<code>4.80</code>) — đường đứt đỏ 4.80 nằm lơ lửng dưới đáy vì điều kiện dấu bằng <code>4/x = 9/y</code> và <code>x = y</code> xung đột!',
      '📐 <b>Bước 3/4:</b> Dùng bất đẳng thức Cauchy–Schwarz (Titu): <code>4/x + 9/y ≥ (2+3)² / (x+y) = 25/5 = 5</code>, dấu bằng khi <code>x/2 = y/3 = 1</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị nhỏ nhất <b>P<sub>min</sub> = 5</b> đạt được chính xác tại điểm rơi <b>(x = 2, y = 3)</b>!'
    ],
    g8_nim: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mô hình thu nhỏ 21 viên sỏi (cùng chia 5 dư 1 giống 2026 viên), mỗi lượt được bốc từ 1 đến 4 viên.',
      '👣 <b>Bước 1/4:</b> Phân tích ngược từ cuối — <code>0</code> là Thua (L); từ <code>1, 2, 3, 4</code> đều bốc hết về 0 trong 1 nước nên mang nhãn Thắng (W).',
      '🔎 <b>Bước 2/4:</b> Mở ô số <code>5</code> — bốc 1, 2, 3 hay 4 viên từ 5 đều để lại <code>{4, 3, 2, 1}</code> toàn vị trí Thắng cho đối thủ ⇒ <b>5 là Tử huyệt (L)</b>!',
      '📐 <b>Bước 3/4:</b> Quy nạp chu kỳ 5 — mọi bội số của 5 (<code>0, 5, 10, 15, 20, ..., 2025</code>) đều là các chốt Tử huyệt (L)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vì <code>2026 ≡ 1 (mod 5)</code>, An (đi trước) chắc chắn thắng bằng cách <b>bốc 1 viên ở nước đầu</b> rồi luôn bốc bù tròn 5!'
    ],
    g9_vieta: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Parabol <code>y = x² − 4x + 1</code> cắt trục hoành tại hai nghiệm vô tỉ <code>x₁, x₂</code> với <code>x₁ + x₂ = 4</code>, <code>x₁x₂ = 1</code>.',
      '👣 <b>Bước 1/4:</b> Khởi tạo tổng bậc 1 từ Định lý Viète: <b>S₁ = x₁ + x₂ = 4</b> (không giải nghiệm căn thức).',
      '🔎 <b>Bước 2/4:</b> Nâng lên tổng bình phương bậc 2: <b>S₂ = S₁² − 2P = 4² − 2(1) = 14</b>.',
      '📐 <b>Bước 3/4:</b> Dùng hệ thức truy hồi Newton <code>Sₙ = 4·Sₙ₋₁ − Sₙ₋₂</code> để tính bậc 3: <b>S₃ = 4(14) − 4 = 52</b>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Áp dụng thêm một nhịp truy hồi cho bậc 4: <b>S₄ = x₁⁴ + x₂⁴ = 4(52) − 14 = 194</b>!'
    ],
    g9_circles: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai đường tròn bán kính <code>R₁ = 9</code> và <code>R₂ = 4</code> tiếp xúc ngoài trên mặt đất; tìm bán kính viên bi nhỏ <code>r</code> kẹt ở giữa.',
      '👣 <b>Bước 1/4:</b> Dựng hình thang vuông nối hai tâm lớn <code>O₁O₂</code> — tính theo Pythagore được đoạn tiếp điểm lớn trên đất là <code>2√(R₁R₂) = 12 cm</code>!',
      '🔎 <b>Bước 2/4:</b> Dựng tiếp hai hình thang vuông nhỏ nối tâm viên bi <code>r</code> với hai tâm lớn ⇒ Hai đoạn tiếp điểm con là <code>2√(9r)</code> và <code>2√(4r)</code>.',
      '📐 <b>Bước 3/4:</b> Cộng hai đoạn thẳng trên mặt đất: <code>2√(9r) + 2√(4r) = 12</code> ⇒ Chia cả hai vế cho <code>2√(36r)</code> thu được <code>1/√r = 1/3 + 1/2 = 5/6</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>√r = 6/5</code> bình phương lên thu được bán kính viên bi <b>r = 36/25 = 1.44 cm</b>!'
    ],
    g9_fibbinary: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát cơ sở tại độ dài <code>n = 2</code> bit: có <b>3 chuỗi hợp lệ</b> (<code>00, 01, 10</code>), chỉ loại chuỗi <code>11</code>.',
      '👣 <b>Bước 1/4:</b> Xét <code>n = 3</code> bit — phân hoạch thành 2 nhánh rời nhau theo đuôi: kết thúc bằng <code>"0"</code> (3 chuỗi) + kết thúc bằng <code>"01"</code> (2 chuỗi) = <b>5 chuỗi</b>.',
      '🔎 <b>Bước 2/4:</b> Thiết lập công thức truy hồi Fibonacci <code>F(n) = F(n−1) + F(n−2)</code> và mở bảng tới <code>n = 5</code> (<code>F(5) = 13</code>).',
      '📐 <b>Bước 3/4:</b> Cộng dồn tuần tự từng cột lên tới <code>n = 8</code>: <code>F(6) = 21 → F(7) = 34 → F(8) = 55</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>n = 10</code> bit: <code>F(9) = 89</code> ⇒ <b>F(10) = 89 + 55 = 144 chuỗi nhị phân</b> hợp lệ!'
    ],
    g9_orthocenter: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tam giác nhọn <code>ABC</code> (cạnh 13, 14, 15) nội tiếp đường tròn <code>(O)</code>, ba đường cao đồng quy tại trực tâm <code>H</code>. Tìm <code>AH</code>.',
      '👣 <b>Bước 1/4:</b> Kéo dài đường cao <code>AD</code> cắt đường tròn <code>(O)</code> tại <code>H\'</code> — chứng minh được <b>H\' đối xứng với trực tâm H qua cạnh BC</b> (<code>DH = DH\'</code>)!',
      '🔎 <b>Bước 2/4:</b> Dùng phương tích hai dây cắt nhau tại <code>D</code>: <code>AD·DH\' = BD·DC = 5 × 9 = 45</code>; biết <code>AD = 12</code> tính ra <code>DH = 3.75 ⇒ AH = 8.25</code>!',
      '📐 <b>Bước 3/4:</b> Kẻ thêm đường kính phụ <code>BK</code> — tứ giác <code>AHCK</code> là hình bình hành nên chứng minh được định lý bất biến <b>AH = 2·OM</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thử kéo trượt đỉnh <code>A</code> trên cung tròn — hình dạng tam giác đổi nhưng <b>AH = 33/4 = 8.25</b> luôn bất biến!'
    ],
    g9_expdioph: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng thử các số mũ tự nhiên <code>x = 0, 1, 2...</code> cho phương trình nghiệm nguyên <code>2ˣ + 57 = y²</code>.',
      '👣 <b>Bước 1/4:</b> Bật sàng đồng dư <code>mod 3</code> — mọi ô <b>x LẺ</b> đều làm vế trái chia 3 dư 2 nên bị gạch đỏ loại sạch (vì <code>y² mod 3 ∈ {0, 1}</code>)!',
      '🔎 <b>Bước 2/4:</b> Thay <code>x = 2k</code> (chẵn) để đưa về hiệu hai bình phương: <code>y² − (2ᵏ)² = 57 ⇔ (y − 2ᵏ)(y + 2ᵏ) = 57 = 1×57 = 3×19</code>!',
      '📐 <b>Bước 3/4:</b> Đối chiếu góc nhìn kẹp bình phương — với mọi <code>x = 2k ≥ 10</code>, <code>2²ᵏ + 57</code> luôn bị kẹp chặt giữa <code>(2ᵏ)²</code> và <code>(2ᵏ + 1)²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải cặp ước <code>(3, 19)</code> được <code>2ᵏ = 8 ⇒ k = 3</code> ⇒ Nghiệm nguyên không âm duy nhất là <b>(x, y) = (6, 11)</b>!'
    ],
    g9_markov: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tại <code>n = 0</code> giây, con bọ xuất phát ở đỉnh <code>A</code> của tam giác <code>ABC</code> với xác suất <code>P₀ = 1</code> (100%).',
      '👣 <b>Bước 1/4:</b> Sau <code>n = 1</code> giây, con bọ bắt buộc nhảy sang <code>B</code> hoặc <code>C</code> nên xác suất nó đứng ở <code>A</code> sụt về <b>P₁ = 0</b>.',
      '🔎 <b>Bước 2/4:</b> Tính tiếp tới <code>n = 3</code> giây theo hệ thức truy hồi trạng thái <code>aₙ = 2ⁿ⁻¹ − aₙ₋₁</code> (số đường về A ở bước n bằng số đường không ở A bước trước).',
      '📐 <b>Bước 3/4:</b> Dừng tại đúng mốc đề hỏi <code>n = 6</code> giây: <code>a₆ = 22</code> lộ trình về A trên không gian mẫu <code>2⁶ = 64</code> ⇒ <b>P₆ = 22/64 = 11/32</b>!',
      '🎯 <b>Đáp án cuối &amp; Hội tụ Markov (Bước 4/4):</b> Chốt đáp án <b>11/32</b> (34.38%) và quan sát đồ thị hội tụ êm về phân phối dừng <code>1/3</code>!'
    ],
    g6_placevalue: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Ava viết số 3 chữ số <code>N = abc</code>; Brandon viết thêm chữ số <code>d</code> vào bên phải làm số tăng đúng <code>2024</code>.',
      '👣 <b>Bước 1/4:</b> Dịch hàng thập phân — viết thêm <code>d</code> biến <code>N</code> thành <b>10 khối N</b> cộng thêm mẩu đơn vị <code>d</code> (tức <code>10N + d</code>).',
      '🔎 <b>Bước 2/4:</b> Trừ đi 1 khối <code>N</code> gốc ban đầu ⇒ Phần chênh lệch <code>2024</code> chính là <b>9N + d = 2024</b>!',
      '📐 <b>Bước 3/4:</b> Vì <code>0 ≤ d ≤ 9</code> và <code>2024</code> chia <code>9</code> dư <code>8</code> (<code>2+0+2+4 = 8</code>), chữ số ghép đuôi bắt buộc là <b>d = 8</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thương số <code>2016 ÷ 9 = 224</code> ⇒ Số gốc <code>224</code>, viết thêm <b>8</b> được <code>2248</code> (<code>2248 − 224 = 2024</code>)!'
    ],
    g6_coinstack: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồng xu Vàng dày <code>1 mm</code>, đồng xu Bạc dày <code>3 mm</code>. Cần xếp cột xu cao đúng <code>8 mm</code> (thứ tự có phân biệt).',
      '👣 <b>Bước 1/4:</b> Nhóm dùng <code>0</code> xu Bạc (8 xu Vàng 1 mm): chỉ có duy nhất <b>1 cột</b>.',
      '🔎 <b>Bước 2/4:</b> Nhóm dùng <code>1</code> xu Bạc + <code>5</code> xu Vàng (6 đồng xu): dịch chuyển xu Bạc qua 6 tầng tạo thêm <b>6 cột</b>.',
      '📐 <b>Bước 3/4:</b> Nhóm dùng <code>2</code> xu Bạc + <code>2</code> xu Vàng (4 đồng xu): chọn 2 trong 4 vị trí đặt xu Bạc có <code>C(4,2) = 6</code> cột!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng cộng có <b>1 + 6 + 6 = 13 cách xếp</b> (khớp bảng truy hồi <code>F(h) = F(h−1) + F(h−3)</code> tại <code>h = 8</code>)!'
    ],
    g7_mountains: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai đỉnh núi vuông góc 90° cao <code>8 ft</code> và <code>12 ft</code> (sườn dốc 45°), tổng diện tích tranh kính là <code>183 ft²</code>.',
      '👣 <b>Bước 1/4:</b> Tách hai ngọn núi rời nhau — mỗi tam giác vuông cân cao <code>H</code> có đáy <code>2H</code> nên diện tích là <code>H²</code> (<code>8² = 64</code> và <code>12² = 144</code>).',
      '🔎 <b>Bước 2/4:</b> Khi hai sườn 45° giao nhau ở độ cao <code>h</code>, miền chồng lấn ở giữa cũng là tam giác vuông cân diện tích <b>h²</b>!',
      '📐 <b>Bước 3/4:</b> Kéo trượt hai đỉnh núi lại gần tới khi diện tích hợp <code>64 + 144 − h² = 208 − h²</code> giảm về đúng <code>183 ft²</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>208 − h² = 183 ⇒ h² = 25</code> chốt độ cao giao điểm <b>h = 5 ft</b>!'
    ],
    g7_infcheese: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tảng phô mai hình vuông nguyên vẹn (diện tích <code>1</code>) trước khi Sarika, Dev và Rajiv luân phiên cắt một nửa.',
      '👣 <b>Bước 1/4:</b> Nhát cắt thứ 1 — Sarika ăn nửa bên trái (<code>1/2</code> tảng phô mai).',
      '🔎 <b>Bước 2/4:</b> Hết Vòng 1 (3 lượt): Sarika <code>1/2</code>, Dev <code>1/4</code>, Rajiv <code>1/8</code> ⇒ Tỉ lệ phần ăn giữa ba bạn là <b>4 : 2 : 1</b>!',
      '📐 <b>Bước 3/4:</b> Vòng 2 lặp lại tự đồng dạng y hệt trên mẩu góc <code>1/8</code> còn lại (<code>1/16</code>, <code>1/32</code>, <code>1/64</code>), giữ nguyên tỉ lệ <code>4 : 2 : 1</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khi ăn tới vô hạn, Sarika chiếm đúng <code>4</code> phần trên <code>4 + 2 + 1 = 7</code> phần ⇒ Đáp số <b>4/7</b>!'
    ],
    g8_passcode: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mật khẩu gồm 4 ô khóa lấy từ <code>{1..9}</code> (không có 0), cần đúng 1 số chẵn và đúng 1 số nguyên tố.',
      '👣 <b>Bước 1/4:</b> Phân hoạch <code>{1..9}</code> thành 4 rổ rời nhau nhờ chữ số bản lề <b>{2}</b> (vừa chẵn vừa nguyên tố), <code>{4,6,8}</code>, <code>{3,5,7}</code> và <code>{1,9}</code>!',
      '🔎 <b>Bước 2/4:</b> Nhánh 1 (Có số <code>2</code>): chọn 1 trong 4 ô đặt số <code>2</code>, cả 3 ô kia chỉ được lấy từ <code>{1, 9}</code> ⇒ <code>4 × 2³ = 32</code> mã.',
      '📐 <b>Bước 3/4:</b> Nhánh 2 (Không có số <code>2</code>): đặt 1 số từ <code>{4,6,8}</code> và 1 số từ <code>{3,5,7}</code> vào <code>4×3 = 12</code> cặp ô, 2 ô còn lại từ <code>{1,9}</code> ⇒ <code>12 × 9 × 4 = 432</code> mã.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai nhánh rời nhau: <b>32 + 432 = 464 mật khẩu</b> hợp lệ!'
    ],
    g8_median25: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chia 25 số <code>1..25</code> thành 5 hàng (5 nhóm); cách chia tự nhiên đang cho trung vị của 5 trung vị là <code>M = 13</code>.',
      '👣 <b>Bước 1/4:</b> Sắp mỗi hàng tăng dần từ trái qua phải và sắp cột trung vị (cột 3) tăng dần từ trên xuống ⇒ <code>M</code> nằm ở <b>tâm bảng (3, 3)</b>.',
      '🔎 <b>Bước 2/4:</b> Khóa góc trái-trên <code>3 × 3</code> (9 ô màu vàng) — cả 9 ô này đều <code>≤</code> trung vị hàng của chúng và <code>≤ M</code> ⇒ Bắt buộc <b>M ≥ 9</b>!',
      '📐 <b>Bước 3/4:</b> Dồn đúng 9 số nhỏ nhất <code>{1..9}</code> lấp đầy khối góc <code>3 × 3</code> (ba nhóm đầu có trung vị <code>3, 6, 9</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Dãy 5 trung vị <code>[3, 6, 9, 12, 17]</code> đạt cực tiểu chính xác <b>M<sub>min</sub> = 9</b>!'
    ],
    g9_semicircle: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nửa đường tròn lớn đường kính <code>AB</code> có dây <code>CD = 16 ∥ AB</code> tiếp xúc với nửa đường tròn khoét bên dưới.',
      '👣 <b>Bước 1/4:</b> Hạ <code>OM ⊥ CD</code> từ tâm lớn <code>O</code> ⇒ <code>MC = MD = 8</code>, và khoảng cách giữa hai đường song song <code>CD, AB</code> bằng đúng bán kính nhỏ <b>r</b>!',
      '🔎 <b>Bước 2/4:</b> Dựng tam giác vuông <code>△OMC</code> có cạnh huyền <code>R</code> và hai cạnh góc vuông <code>r, 8</code> ⇒ <b>R² − r² = 8² = 64</b>!',
      '📐 <b>Bước 3/4:</b> Thử suy biến cực hạn <code>r → 0</code>: dây <code>CD = 16</code> hạ xuống thành đường kính <code>AB = 16 (R = 8)</code> ⇒ Diện tích nửa hình tròn = <code>32π</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Diện tích phần tô đậm = <code>½π(R² − r²) = ½π(64) = <b>32π</b></code> (<b>k = 32</b> bất biến dù kéo đổi R hay dịch tâm nhỏ)!'
    ],
    g9_percolation: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng <code>6 × 6</code> của đề Chuyên Toán Hà Nội 2024–2025: ô trắng kề cạnh <code>≥ 2</code> ô đỏ sẽ hóa đỏ ở bước kế tiếp.',
      '👣 <b>Bước 1/4:</b> Thử <code>k = 5</code> ô chéo: chu vi ban đầu <code>P₀ = 20 &lt; 24</code> nên lan tối đa 25 ô rồi bị đóng băng — chứng tỏ Chu vi <code>P</code> không bao giờ tăng!',
      '🔎 <b>Bước 2/4:</b> Đặt <code>k = 6</code> ô trên đường chéo chính — tổng chu vi ban đầu (viền xanh lá) đạt đúng <b>P₀ = 4 × 6 = 24</b>!',
      '📐 <b>Bước 3/4:</b> Lan truyền qua 2 nhịp sóng — số ô đỏ tăng vọt nhưng đồng hồ <b>Chu vi P = 24</b> giữ nguyên bất biến!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phủ đỏ kín cả <code>36/36</code> ô với <code>P = 24</code> ⇒ Giá trị nhỏ nhất cần tìm là <b>k<sub>min</sub> = 6</b>!'
    ],
    g6_proj3d: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Tháp bậc thang 14 khối lập phương (<code>9 + 4 + 1</code>). Kéo thanh xoay 3D để quan sát từ mọi hướng.',
      '👣 <b>Bước 1/4 (Chiếu Bằng — Xanh lá):</b> Chiếu thẳng từ trên xuống được hình vuông 2D <code>3 × 3 = 9 cm²</code> (bằng luôn mặt đáy!).',
      '🔎 <b>Bước 2/4 (Chiếu Đứng — Xanh dương):</b> Chiếu thẳng từ phía trước được bậc thang 2D <code>3 + 2 + 1 = 6 cm²</code> (bằng mặt sau!).',
      '📐 <b>Bước 3/4 (Chiếu Cạnh — Vàng cam):</b> Chiếu từ bên phải cũng được bậc thang 2D <code>3 + 2 + 1 = 6 cm²</code> (bằng mặt trái!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối không có hốc lõm nên <b>S<sub>tp</sub> = 2 × (9 + 6 + 6) = 42 cm²</b>!'
    ],
    g6_cubenet: [
      '🖼️ <b>Hình 2D ban đầu (Bước 0/4):</b> Lưới phẳng 6 ô bậc thang chữ Z đánh số <code>1..6</code>. Kéo thanh trượt để gấp mượt lên không gian 3D!',
      '👣 <b>Bước 1/4 (Cách 1 ô thẳng hàng):</b> Hàng giữa có <code>[3] — [4] — [5]</code> ⇒ Gập lên thấy ngay <b>3 đối diện 5</b> (<code>c = 5</code>)!',
      '🔎 <b>Bước 2/4 (Xoay góc chữ L 90°):</b> Xoay ô <code>[1]</code> quanh góc chung xuống cạnh <code>[3]</code> thành <code>[1\']–[3]–[4]</code> ⇒ <b>1 đối diện 4</b> (<code>a = 4</code>)!',
      '📐 <b>Bước 3/4 (Khép kín 100% lập phương 3D):</b> Cặp duy nhất còn lại đóng kín mặt Trước &amp; Sau là <b>2 đối diện 6</b> (<code>b = 6</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ba mặt đối diện của <code>(1, 2, 3)</code> là <code>(4, 6, 5)</code> ⇒ Số cần tìm là <b>465</b>!'
    ],
    g7_paintcube: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Khối hộp <code>6 × 5 × 4 = 120</code> khối sơn đỏ kín 6 mặt (Vàng: 3 mặt, Xanh dương: 2 mặt, Xanh lá: 1 mặt).',
      '👣 <b>Bước 1/4 (Tách lớp 3D):</b> Bung khối hộp 3D để thấy nhóm 1 mặt sơn chính là <b>6 tấm hình chữ nhật phẳng 2D</b> nằm giữa 6 mặt!',
      '🔎 <b>Bước 2/4 (Hạ chiều bóc viền 2D):</b> Mỗi mặt <code>A × B</code> bóc viền 1 ô còn lõi phẳng <code>(A−2)(B−2)</code>: <code>4×3 = 12</code>, <code>4×2 = 8</code>, <code>3×2 = 6</code>!',
      '📐 <b>Bước 3/4 (Kiểm chứng lõi trong 0 mặt):</b> Khối lõi không dính sơn bên trong cùng có kích thước <code>4 × 3 × 2 = 24</code> khối.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số khối sơn đúng 1 mặt = <b>2 × (12 + 8 + 6) = 52 khối</b> (<code>8 + 36 + 52 + 24 = 120</code>)!'
    ],
    g7_water3d: [
      '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Bể kính <code>12 × 5 × 10 dm</code> đặt nằm ngang chứa nước cao đều <code>7 dm</code> (diện tích mặt bên <code>12 × 7 = 84 dm²</code>).',
      '👣 <b>Bước 1/4 (Hạ chiều 3D → 2D):</b> Nghiêng bể quanh cạnh đáy <code>5 dm</code> — chiều rộng 5 dm không đổi nên mặt cắt nước biến thành <b>Hình thang vuông 2D</b>!',
      '🔎 <b>Bước 2/4 (Tâm xoay bất biến M):</b> Mặt nước xoay quanh đúng trung điểm cố định <code>M(6, 7)</code>: bên phải dâng bao nhiêu thì bên trái hạ bấy nhiêu!',
      '📐 <b>Bước 3/4 (Chạm mép nắp 10 dm):</b> Vách phải đạt <code>10 dm</code> (tăng <code>+3 dm</code>) ⇒ Vách trái hạ <code>−3 dm</code> xuống <code>7 − 3 = 4 dm</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đường trung bình hình thang <code>(x + 10)/2 = 7</code> ⇒ Cột nước vách trái cao <b>x = 4 dm</b>!'
    ],
    g6_ternarycoin: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Kho báu 27 đồng xu (1 xu giả nhẹ hơn) trước chiếc cân hai đĩa không có quả cân.',
      '👣 <b>Bước 1/4:</b> Lần cân 1 — Chia đều 3 nhóm <code>9 – 9 – 9</code> (mặt bàn ngoài là đĩa ảo thứ 3) ⇒ Thu hẹp về đúng <b>9 xu</b>!',
      '🔎 <b>Bước 2/4:</b> Lần cân 2 — Chia 9 xu nghi vấn thành <code>3 – 3 – 3</code> ⇒ Thu hẹp về đúng <b>3 xu</b>!',
      '📐 <b>Bước 3/4:</b> Lần cân 3 — Chia 3 xu cuối thành <code>1 – 1 – 1</code> ⇒ Chỉ định chính xác <b>1 đồng xu giả</b>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cận dưới lượng thông tin <code>⌈log₃ 27⌉ = 3</code> ⇒ Ít nhất <b>3 lần cân</b>!'
    ],
    g7_picklattice: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tứ giác lồi <code>ABCD</code> nối 4 nút lưới <code>A(1,1), B(7,2), C(5,6), D(1,5)</code>.',
      '👣 <b>Bước 1/4:</b> Cách 1 (Đóng khung chữ nhật <code>6 × 5 = 30</code>): trừ 3 tam giác vuông góc <code>3 + 4 + 2 = 9</code> còn <b>21</b>!',
      '🔎 <b>Bước 2/4:</b> Cách 2 (Định lý Pick): đếm được <code>I = 18</code> điểm xanh trong lòng và <code>B = 8</code> điểm vàng trên biên (có <code>(6,4)</code> giữa BC)!',
      '📐 <b>Bước 3/4:</b> Thay vào công thức Georg Pick: <code>S = I + B/2 − 1 = 18 + 8/2 − 1 = 21</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cả 3 phương pháp (Khung bù trừ, Pick, Dây giày Shoelace) đều cho <b>S = 21</b>!'
    ],
    g8_logiccircle: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thử gán cả 5 người là Kẻ nói dối <code>[F,F,F,F,F]</code> — mâu thuẫn đỏ rực vì tất cả đều hóa ra nói thật!',
      '👣 <b>Bước 1/4:</b> Luật 1 (Cấm <code>T–T</code>): hai Hiệp sĩ không thể đứng cạnh nhau ⇒ Số Hiệp sĩ tối đa là <code>⌊5/2⌋ = 2</code>!',
      '🔎 <b>Bước 2/4:</b> Luật 2 (Cấm <code>F–F–F</code>): thử gán chỉ 1 Hiệp sĩ <code>[T,F,F,F,F]</code> — người <code>F</code> ở giữa hai chữ F vẫn bị mâu thuẫn!',
      '📐 <b>Bước 3/4:</b> Gán cấu hình <code>[T, F, T, F, F]</code> — cả 5 vòng tròn bật sáng xanh lá tự nhất quán 100%!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trên bàn tròn có chính xác <b>2 Hiệp sĩ</b>!'
    ],
    g8_origami: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tờ giấy hình chữ nhật <code>ABCD</code> kích thước <code>16 cm × 12 cm</code> trước khi gấp.',
      '👣 <b>Bước 1/4:</b> Gấp 45% đưa <code>A</code> tiến về <code>C</code> — xuất hiện đường chéo <code>AC = 20 cm</code> và nếp gấp trung trực <code>EF ⊥ AC</code> tại trung điểm <code>M</code>!',
      '🔎 <b>Bước 2/4:</b> Gấp 80% — xét cặp tam giác đồng dạng <code>△AME ~ △CBA</code> (<code>3–4–5</code>): từ <code>AM = 10</code> suy ra <code>ME = 7.5 cm</code>!',
      '📐 <b>Bước 3/4:</b> Gấp khít 100% đỉnh <code>A</code> trùng <code>C</code> — tứ giác <code>AECF</code> là hình thoi cạnh <code>12.5 cm</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ dài nếp gấp <b>EF = 2 × 7.5 = 15 cm</b>!'
    ],
    g8_tournament: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thử <code>m = 11</code> người khỏe (55 ván) + 2 người ốm (6 ván) = 61 ván (nhỏ hơn 83 ván).',
      '👣 <b>Bước 1/4:</b> Tăng lên <code>m = 12</code> người khỏe (<code>C(12,2) = 66</code> ván) + 6 ván = 72 ván (vẫn nhỏ hơn 83).',
      '🔎 <b>Bước 2/4:</b> Xét <code>m = 13</code> người khỏe (<code>C(13,2) = 78</code> ván): nếu 2 người ốm KHÔNG đấu nhau sẽ thành <code>78 + 6 = 84 ≠ 83</code>!',
      '📐 <b>Bước 3/4:</b> Bật ván đấu trực tiếp <code>A–B</code> giữa 2 người ốm (giảm từ +6 xuống +5 ván) ⇒ Khớp chuẩn <code>78 + 5 = 83</code> ván!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải có <code>13 + 2 =</code> <b>15 kỳ thủ</b> tham dự ban đầu!'
    ],
    g9_digitsum: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chặn <code>S(n) ≤ 28, S(S(n)) ≤ 10</code> thu hẹp miền về <code>[1987 .. 2024]</code>; sàng <code>mod 9</code> ép <code>n ⋮ 3</code>!',
      '👣 <b>Bước 1/4:</b> Mở nghiệm đầu tiên <code>n = 1989</code>: <code>1989 + 27 + 9 = 2025</code> ★!',
      '🔎 <b>Bước 2/4:</b> Bật sáng toàn bộ 4 nghiệm trên lưới 13 ứng viên, soi nghiệm thứ hai <code>1995 + 24 + 6 = 2025</code> ★!',
      '📐 <b>Bước 3/4:</b> Kiểm tra khúc <code>200x</code>: <code>2007 + 9 + 9 = 2025</code> ★!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nghiệm thứ tư <code>2013 + 6 + 6 = 2025</code> ★ ⇒ Có chính xác <b>4 nghiệm</b>!'
    ],
    g9_polyaux: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bốn điểm đã biết <code>(1,1), (2,2), (3,3), (4,4)</code> nằm thẳng hàng trên đường đứt đỏ <code>y = x</code>.',
      '👣 <b>Bước 1/4:</b> Đặt đa thức phụ <code>Q(x) = P(x) − x</code> có đủ 4 nghiệm <code>1, 2, 3, 4</code> ⇒ <code>Q(x) = (x−1)(x−2)(x−3)(x−4)</code>!',
      '🔎 <b>Bước 2/4:</b> Vẽ đường cong bậc 4 màu xanh lá <code>P(x)</code> uốn lượn cắt đường thẳng <code>y = x</code> đúng 4 lần trong <code>[1..4]</code>!',
      '📐 <b>Bước 3/4:</b> Vừa qua <code>x = 4</code>, số hạng bậc bốn phóng vọt đường cong lên cao thêm đúng <code>4! = 24</code> đơn vị so với bẫy <code>y = 5</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị chính xác là <b>P(5) = 24 + 5 = 29</b>!'
    ],
    g9_scheduling: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu đồ thời gian 8 nhóm đăng ký phòng Lab AI từ <code>8h</code> đến <code>18h</code>.',
      '🚫 <b>Bước 1/4:</b> Bẫy Tham lam sai "Chọn nhóm đến sớm nhất" — chọn <code>A[8,14)</code> chiếm 6 tiếng làm cả ngày chỉ xếp được <b>2 nhóm</b>!',
      '✅ <b>Bước 2/4:</b> Tham lam chuẩn "Chọn nhóm KẾT THÚC sớm nhất" — chọn được chuỗi rời nhau <b>B → D → F → G = 4 nhóm</b>!',
      '📐 <b>Bước 3/4:</b> Chứng minh không thể có 5 nhóm: dựng 4 đường đinh ghim vàng <code>10.5h, 12.5h, 14.5h, 16.5h</code> đâm xuyên sạch cả 8 ca!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Xếp được tối đa <b>4 nhóm nghiên cứu</b>!'
    ],
    g6_numbase: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mẫu khoáng vật <code>89 g</code> ở đĩa Trái; bộ 7 quả cân nhị phân <code>[64, 32, 16, 8, 4, 2, 1 g]</code> đang ở trạng thái <code>0</code>.',
      '👣 <b>Bước 1/4:</b> Vì <code>1+2+...+32 = 63 &lt; 89</code>, bắt buộc bật quả <b>64 g</b> (còn thiếu <code>89 − 64 = 25 g</code>).',
      '🔎 <b>Bước 2/4:</b> Bỏ qua <code>32 g</code> (&gt; 25), bật tiếp quả <b>16 g</b> (tổng <code>80 g</code>, còn thiếu <code>9 g</code>).',
      '📐 <b>Bước 3/4:</b> Bật quả <b>8 g</b> (tổng <code>88 g</code>, còn thiếu đúng <code>1 g</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bật quả <b>1 g</b> ⇒ Mã nhị phân <code>(1011001)₂ = 89 g</code> thăng bằng với đúng <b>4 quả cân</b>!'
    ],
    g7_starsbars: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hàng <code>10</code> ngôi sao (10 vé thưởng giống nhau) cần chia cho 4 câu lạc bộ (mỗi CLB <code>≥ 1</code> vé).',
      '👣 <b>Bước 1/4:</b> Giữa 10 ngôi sao xuất hiện chính xác <b>9 khe trống</b> đánh số <code>#1 .. #9</code> (không tính 2 đầu ngoài cùng).',
      '🔎 <b>Bước 2/4:</b> Đặt <b>3 thanh vách ngăn</b> vào 3 khe khác nhau (ví dụ <code>#2, #5, #6</code> chia thành <code>2 + 3 + 1 + 4 = 10</code>)!',
      '📐 <b>Bước 3/4:</b> Thiết lập song ánh 1–1: mỗi cách chọn 3 khe trong 9 khe ứng với duy nhất 1 bộ nghiệm nguyên dương!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng số cách phân chia là <b>C(9, 3) = 84 cách</b>!'
    ],
    g8_expectation: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> <code>10</code> học sinh nhặt ngẫu nhiên 10 chiếc mũ; đếm số học sinh nhặt đúng mũ của mình.',
      '👣 <b>Bước 1/4:</b> Khảo sát mẫu nhỏ <code>N = 3</code> (6 hoán vị): trung bình số mũ đúng là <code>(3+1+1+1+0+0)/6 = 1.000</code>!',
      '🔎 <b>Bước 2/4:</b> Quay lại <code>N = 10</code>: mỗi biến chỉ thị <code>Iₖ</code> có kỳ vọng <code>E[Iₖ] = 1/10</code> (không cần các biến độc lập!).',
      '📐 <b>Bước 3/4:</b> Cộng tuyến tính 10 học sinh: <code>E[X] = 10 × (1/10) = 1</code>, khớp với trung bình 1000 ván Monte Carlo!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Kỳ vọng số học sinh nhận đúng mũ luôn bằng <b>1</b> (bất biến với mọi <code>N ≥ 1</code>)!'
    ],
    g9_germainrelay: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Biểu thức AIME gồm 5 thừa số <code>x⁴ + 324</code> ở Tử số chia cho 5 thừa số <code>x⁴ + 324</code> ở Mẫu số.',
      '👣 <b>Bước 1/4:</b> Phát hiện <code>324 = 4 × 3⁴</code> — kích hoạt đồng nhất thức Sophie Germain <code>a⁴ + 4b⁴</code>!',
      '🔎 <b>Bước 2/4:</b> Tách mỗi ngoặc thành <code>f(x − 3)·f(x + 3)</code> với <code>f(t) = t² + 9</code> (bước nhảy đúng 6 đơn vị!).',
      '📐 <b>Bước 3/4:</b> Gạch chéo triệt tiêu sạch 9 cặp mắt xích chung từ <code>f(7)</code> đến <code>f(55)</code> giữa tử và mẫu!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chỉ còn sót <code>f(61) / f(1) = (61² + 9) / (1² + 9) = 3730 / 10 =</code> <b>373</b>!'
    ]
  };

  const FONT_SCALES = [0.92, 1.0, 1.08, 1.16];
  let fontScaleIdx = 1;
  let layoutMode = 'balanced';   // 'balanced' | 'viz-lg' | 'stack-xl' | 'custom'
  let customLeftRatio = null;    // 0.34 .. 0.66 when dragged via #split-resizer
  let themeMode = 'dark';        // 'dark' | 'light' | 'ocean'
  let soundEnabled = false;      // Opt-in quiet classroom default
  let searchQuery = '';
  let cinemaOpen = false;
  let lastSavedProbId = null;
  let lastSavedExam = 1;

  let recentRegionFilter = 'all';
  let recentGradeFilter = 'all';
  let domainFilter = 'all';
  let traditionFilter = 'all';
  let groupedStripMode = true;
  let libTradFilter = 'all';
  let libGradeFilter = 'all';
  let activeVizKey = null;

  // Sketch overlay state
  let sketchOpen = false;
  let sketchColor = '#f43f5e';
  let sketchPassthrough = false;
  let sketchDrawing = false;
  let sketchCtx = null;

  // Load persisted preferences & progress (isolated per STEM subject via STORAGE_PREFIX)
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'solved_v1') || '[]');
    if (Array.isArray(saved)) solvedSet = new Set(saved);

    const savedMastery = JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'mastery_v1') || '{}');
    if (savedMastery && typeof savedMastery === 'object') masteryMap = savedMastery;
    solvedSet.forEach(k => { if (!masteryMap[k]) masteryMap[k] = 'solved'; });

    const savedNotes = JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'notes_v1') || '{}');
    if (savedNotes && typeof savedNotes === 'object') notesMap = savedNotes;

    const savedSteps = JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'steps_v45') || '{}');
    if (savedSteps && typeof savedSteps === 'object') stepMasteryMap = savedSteps;

    const savedTheme = localStorage.getItem('olympiad_theme_v1');
    if (savedTheme === 'light' || savedTheme === 'ocean' || savedTheme === 'dark') {
      themeMode = savedTheme;
    } else if (document.documentElement.classList.contains('light')) {
      themeMode = 'light';
    }
    const savedScaleIdx = parseInt(localStorage.getItem('olympiad_fscale_v1') || '1', 10);
    if (!Number.isNaN(savedScaleIdx) && savedScaleIdx >= 0 && savedScaleIdx < FONT_SCALES.length) {
      fontScaleIdx = savedScaleIdx;
    }
    const savedLayout = localStorage.getItem('olympiad_layout_v1');
    if (savedLayout === 'balanced' || savedLayout === 'viz-lg' || savedLayout === 'stack-xl' || savedLayout === 'custom') {
      layoutMode = savedLayout;
    }
    const savedRatio = parseFloat(localStorage.getItem('olympiad_split_ratio_v18') || '');
    if (!Number.isNaN(savedRatio) && savedRatio >= 0.34 && savedRatio <= 0.66) {
      customLeftRatio = savedRatio;
    }
    soundEnabled = localStorage.getItem('olympiad_sound_v18') === '1';

    const lastSession = JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'last_prob_v1') || 'null');
    if (lastSession && lastSession.id) {
      lastSavedProbId = parseInt(lastSession.id, 10);
      lastSavedExam = parseInt(lastSession.exam || 1, 10) || 1;
    }
  } catch (_) {}

  function saveSolved() {
    try {
      localStorage.setItem(STORAGE_PREFIX + 'solved_v1', JSON.stringify(Array.from(solvedSet)));
      localStorage.setItem(STORAGE_PREFIX + 'mastery_v1', JSON.stringify(masteryMap));
    } catch (_) {}
  }

  function saveSessionBookmark() {
    if (!currentId) return;
    try {
      localStorage.setItem(STORAGE_PREFIX + 'last_prob_v1', JSON.stringify({ id: currentId, exam: subExam }));
    } catch (_) {}
  }

  function stopWalkthroughTimer() {
    if (walkthroughTimer) {
      clearInterval(walkthroughTimer);
      walkthroughTimer = null;
    }
    const autoBtn = document.getElementById('btn-viz-auto');
    if (autoBtn) autoBtn.textContent = '⏯';
  }

  function buildTradFlagMap() {
    const map = {};
    (window.TRADITION_CATALOG_V15 || []).forEach(t => {
      if (t && t.key) map[t.key] = t.flag || t.short || t.key;
    });
    return map;
  }
  function tradFlagsOf(p) {
    const map = buildTradFlagMap();
    const arr = (p && Array.isArray(p.traditions)) ? p.traditions : ['vn'];
    return arr.map(k => map[k] || 'QT').join(' · ');
  }

  function examsCountOf(p) {
    return 1 + (p.exam2 ? 1 : 0) + (p.exam3 ? 1 : 0) + (p.exam4 ? 1 : 0);
  }

  function countAllExams(list) {
    return (list || problems).reduce((acc, p) => acc + examsCountOf(p), 0);
  }

  function solvedCountOfType(id) {
    return (solvedSet.has(id + '-1') ? 1 : 0)
      + (solvedSet.has(id + '-2') ? 1 : 0)
      + (solvedSet.has(id + '-3') ? 1 : 0)
      + (solvedSet.has(id + '-4') ? 1 : 0);
  }

  function starsHtml(n) {
    const on = Math.max(1, Math.min(5, n || 1));
    const off = 5 - on;
    return '<span class="stars-on">' + '★'.repeat(on) + '</span>'
      + (off > 0 ? '<span class="stars-off">' + '★'.repeat(off) + '</span>' : '');
  }

  function masteryStatusOf(key) {
    if (masteryMap[key] === 'star') return 'star';
    if (solvedSet.has(key)) return masteryMap[key] === 'review' ? 'review' : 'solved';
    if (masteryMap[key] === 'review') return 'review';
    return 'todo';
  }

  function stripViDiacritics(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  function normalizeAns(s) {
    let out = String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s*;\s*/g, ',')
      .replace(/\s+/g, ' ');
    if (!out.includes('(') && /^\-?\d+,\d+$/.test(out)) {
      out = out.replace(',', '.');
    } else if (out.includes('(') || out.includes(',')) {
      out = out.replace(/\s*,\s*/g, ',');
    }
    return out;
  }

  function candidateNormForms(s) {
    const base = normalizeAns(s);
    const forms = new Set([base, stripViDiacritics(base)]);
    const addVariant = (v) => {
      if (!v) return;
      const nv = normalizeAns(v);
      const sv = stripViDiacritics(nv);
      forms.add(nv);
      forms.add(sv);
      // Normalize radical forms: "2*sqrt(3)", "2sqrt(3)", "2 căn 3", "2 can 3" <-> "2√3"
      const radNorm = sv
        .replace(/\*?\s*(?:sqrt|can)\s*\(\s*(\d+)\s*\)/g, '√$1')
        .replace(/\*?\s*can\s+(\d+)/g, '√$1')
        .replace(/√\s*\(\s*(\d+)\s*\)/g, '√$1')
        .replace(/\s*([+\-])\s*/g, '$1')
        .replace(/\s+/g, '');
      if (radNorm && radNorm !== sv) {
        forms.add(radNorm);
      }
      const noSpace = nv.replace(/\s+/g, '');
      if (noSpace) forms.add(noSpace);
      // Unordered multi-root / coordinate set canonicalization when comma-separated outside parens
      if (!nv.includes('(') && nv.includes(',')) {
        const sortedTokens = nv.split(',').map(x => x.trim()).filter(Boolean).sort().join(',');
        if (sortedTokens) forms.add(sortedTokens);
      }
      // Normalize "32 pi" / "32pi" <-> "32π"
      if (/pi\b/.test(sv)) {
        const piForm = nv.replace(/\s*pi\b/g, 'π');
        forms.add(piForm);
        forms.add(stripViDiacritics(piForm));
      }
      if (nv.includes('π')) {
        const asciiPi = nv.replace(/\s*π/g, 'pi');
        forms.add(asciiPi);
        forms.add(stripViDiacritics(asciiPi));
      }
      // Normalize natural Vietnamese "không thể" <-> "không" and "có thể" <-> "có"
      if (sv === 'khong the' || sv === 'khong') {
        forms.add('không');
        forms.add('khong');
        forms.add('không thể');
        forms.add('khong the');
      }
      if (sv === 'co the' || sv === 'co') {
        forms.add('có');
        forms.add('co');
        forms.add('có thể');
        forms.add('co the');
      }
    };
    addVariant(base);
    const afterColon = base.replace(/^(đáp số|dap so|đs|ds|ans|answer)\s*[:=]\s*/i, '').trim();
    addVariant(afterColon);
    if (afterColon.includes('=') && !afterColon.includes(',')) {
      const rhs = afterColon.split('=').pop().trim();
      if (rhs) addVariant(rhs);
    }
    return Array.from(forms).filter(Boolean);
  }

  function parseSimpleFraction(s) {
    const clean = normalizeAns(s);
    const m = clean.match(/^(-?\d+)\/([1-9]\d*)$/);
    if (!m) return null;
    return { num: parseInt(m[1], 10), den: parseInt(m[2], 10), raw: clean };
  }

  const SUP_DIGIT_MAP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' };
  function parseScientificNumericValue(rawStr, unitStr) {
    if (rawStr === null || rawStr === undefined) return NaN;
    let s = String(rawStr).trim();
    if (!s) return NaN;
    // Strip optional trailing SI unit if student included it
    if (unitStr) {
      const escU = String(unitStr).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      s = s.replace(new RegExp('\\s*' + escU + '\\s*$', 'i'), '').trim();
    }
    s = s.replace(/%$/, '').trim();
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, ch => SUP_DIGIT_MAP[ch] || ch);
    s = s.replace(/[−–—]/g, '-');
    // Convert comma decimal "9,8" -> "9.8" when single comma without parentheses
    if (!s.includes('(') && /^-?\d+,\d+(?:[eE×x*].*)?$/.test(s)) {
      s = s.replace(',', '.');
    }
    // Convert "6.02 × 10^23" or "6.02*10^-4" or "6.02x10^5" -> "6.02e23"
    s = s.replace(/\s*(?:×|x|\*)\s*10\s*\^?\s*\(?([+\-]?\d+)\)?/i, 'e$1');
    const frac = s.match(/^([+\-]?\d+(?:\.\d+)?)\s*\/\s*([+\-]?\d+(?:\.\d+)?)$/);
    if (frac) {
      const den = parseFloat(frac[2]);
      return den !== 0 ? parseFloat(frac[1]) / den : NaN;
    }
    if (/^[+\-]?(?:\d+\.?\d*|\.\d+)(?:e[+\-]?\d+)?$/i.test(s)) {
      return parseFloat(s);
    }
    return NaN;
  }

  function gradeScientificAnswer(rawInputStr, acceptedList, toleranceObj, unitStr) {
    const trimmedInput = String(rawInputStr || '').trim();
    if (!trimmedInput) return { status: 'empty', raw: '' };

    let cleanedForForms = trimmedInput;
    if (unitStr) {
      const escU = String(unitStr).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      cleanedForForms = cleanedForForms.replace(new RegExp('\\s*' + escU + '\\s*$', 'i'), '').trim();
    }
    const raw = normalizeAns(cleanedForForms);
    const list = Array.isArray(acceptedList) ? acceptedList : [];

    const userForms = candidateNormForms(cleanedForForms);
    const acceptedForms = new Set();
    list.forEach(a => candidateNormForms(a).forEach(f => acceptedForms.add(f)));
    if (userForms.some(uf => acceptedForms.has(uf))) {
      return { status: 'correct', raw };
    }

    // Numeric / Scientific Notation & Physical Tolerance Matching
    const uVal = parseScientificNumericValue(cleanedForForms, unitStr);
    if (!Number.isNaN(uVal) && Number.isFinite(uVal)) {
      if (toleranceObj && typeof toleranceObj === 'object' && typeof toleranceObj.value === 'number') {
        const target = toleranceObj.value;
        const rel = typeof toleranceObj.relTol === 'number' ? toleranceObj.relTol : 0.012;
        const abs = typeof toleranceObj.absTol === 'number' ? toleranceObj.absTol : 1e-9;
        if (Math.abs(uVal - target) <= Math.max(abs, Math.abs(target) * rel)) {
          return { status: 'correct', raw };
        }
      }
      for (const a of list) {
        const aStr = String(a || '').trim();
        // Do not apply approximate float matching to integer/code strings with >1 token
        if (/[;,]/.test(aStr) && !/^-?\d+,\d+$/.test(aStr)) continue;
        const aVal = parseScientificNumericValue(aStr, unitStr);
        if (!Number.isNaN(aVal) && Number.isFinite(aVal)) {
          const isDecimalOrSci = /[.eE×^]/.test(aStr) || /^-?\d+,\d+$/.test(aStr) || Boolean(toleranceObj);
          const relTol = (toleranceObj && typeof toleranceObj.relTol === 'number')
            ? toleranceObj.relTol
            : (isDecimalOrSci ? 0.008 : 1e-9);
          const absTol = (toleranceObj && typeof toleranceObj.absTol === 'number')
            ? toleranceObj.absTol
            : 1e-9;
          if (Math.abs(uVal - aVal) <= Math.max(absTol, Math.abs(aVal) * relTol)) {
            // Check if user entered an unsimplified integer fraction when canonical answer is reduced fraction
            const uFrac = parseSimpleFraction(cleanedForForms);
            const aFrac = parseSimpleFraction(aStr);
            if (uFrac && aFrac && (uFrac.num !== aFrac.num || uFrac.den !== aFrac.den)) {
              return { status: 'unsimplified', raw: uFrac.raw };
            }
            return { status: 'correct', raw };
          }
        }
      }
    }

    for (const uf of userForms) {
      const uFrac = parseSimpleFraction(uf);
      if (!uFrac) continue;
      for (const a of list) {
        const aFrac = parseSimpleFraction(a);
        if (aFrac && uFrac.num * aFrac.den === aFrac.num * uFrac.den) {
          return { status: 'unsimplified', raw: uFrac.raw };
        }
      }
    }
    return { status: 'wrong', raw };
  }

  // Optional gentle harmonic chime on right answer (opt-in only)
  function playGentleSuccessChime() {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.26);
      });
    } catch (_) {}
  }

  window.toggleSoundFeedback = function () {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem('olympiad_sound_v18', soundEnabled ? '1' : '0'); } catch (_) {}
    syncSoundButtonUI();
    if (soundEnabled) playGentleSuccessChime();
  };

  function syncSoundButtonUI() {
    const btn = document.getElementById('btn-sound-toggle');
    if (btn) {
      btn.textContent = soundEnabled ? '🔔 Âm báo: Đang bật nhẹ' : '🔕 Âm báo: Đang tắt';
    }
  }

  // ==========================================================================
  // DISPLAY SETTINGS, THEME & RESIZABLE SPLIT-PANE
  // ==========================================================================
  function applyThemeClasses() {
    document.documentElement.classList.toggle('light', themeMode === 'light');
    document.documentElement.classList.toggle('ocean', themeMode === 'ocean');
    const btn = document.getElementById('btn-theme');
    if (btn) {
      const lblMap = {
        dark: 'Đang dùng: Tối Aurora → Đổi sang Sáng',
        light: 'Đang dùng: Sáng Sapphire → Đổi sang Ocean',
        ocean: 'Đang dùng: Xanh Ocean → Đổi sang Tối'
      };
      btn.textContent = lblMap[themeMode] || 'Đổi giao diện Sáng / Tối';
    }
  }

  window.toggleTheme = function () {
    const order = ['dark', 'light', 'ocean'];
    themeMode = order[(order.indexOf(themeMode) + 1) % order.length];
    try { localStorage.setItem('olympiad_theme_v1', themeMode); } catch (_) {}
    applyThemeClasses();
  };

  function applyFontScale() {
    const sc = FONT_SCALES[fontScaleIdx] || 1.0;
    document.documentElement.style.setProperty('--font-scale', String(sc));
    const lbl = document.getElementById('font-scale-lbl');
    if (lbl) lbl.textContent = Math.round(sc * 100) + '%';
  }

  window.changeFontScale = function (delta) {
    fontScaleIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, fontScaleIdx + delta));
    try { localStorage.setItem('olympiad_fscale_v1', String(fontScaleIdx)); } catch (_) {}
    applyFontScale();
  };

  function applyLayoutMode() {
    const ws = document.getElementById('workspace-top');
    if (ws) {
      ws.classList.toggle('layout-viz-lg', layoutMode === 'viz-lg');
      ws.classList.toggle('layout-stack-xl', layoutMode === 'stack-xl');
      if (layoutMode === 'custom' && customLeftRatio) {
        ws.style.setProperty('--left-col', customLeftRatio.toFixed(3) + 'fr');
        ws.style.setProperty('--right-col', (1 - customLeftRatio).toFixed(3) + 'fr');
      } else {
        ws.style.removeProperty('--left-col');
        ws.style.removeProperty('--right-col');
      }
    }
    document.querySelectorAll('[data-lmode]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lmode') === layoutMode);
    });
    const wideBtn = document.getElementById('btn-viz-wide');
    if (wideBtn) {
      wideBtn.textContent = layoutMode === 'viz-lg' ? '⚖️ Cân đối' : '↔ Rộng';
    }
    if (sketchOpen) resizeSketchCanvas(true);
  }

  function syncStickyTopOffset() {
    const tb = document.querySelector('.topbar');
    if (!tb) return;
    const h = Math.max(46, Math.round(tb.getBoundingClientRect().height || tb.offsetHeight || 50));
    document.documentElement.style.setProperty('--sticky-top', (h + 10) + 'px');
  }

  window.setLayoutMode = function (mode) {
    layoutMode = mode;
    try { localStorage.setItem('olympiad_layout_v1', layoutMode); } catch (_) {}
    applyLayoutMode();
  };

  window.toggleQuickWideViz = function () {
    window.setLayoutMode(layoutMode === 'viz-lg' ? 'balanced' : 'viz-lg');
  };

  function initSplitPaneResizer() {
    const handle = document.getElementById('split-resizer');
    const ws = document.getElementById('workspace-top');
    if (!handle || !ws) return;
    let dragging = false;

    handle.addEventListener('pointerdown', (e) => {
      if (window.innerWidth < 1100 || layoutMode === 'stack-xl') return;
      dragging = true;
      handle.classList.add('dragging');
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = ws.getBoundingClientRect();
      if (rect.width < 600) return;
      const ratio = Math.max(0.35, Math.min(0.65, (e.clientX - rect.left) / rect.width));
      customLeftRatio = ratio;
      layoutMode = 'custom';
      applyLayoutMode();
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('dragging');
      try {
        localStorage.setItem('olympiad_layout_v1', 'custom');
        if (customLeftRatio) localStorage.setItem('olympiad_split_ratio_v18', String(customLeftRatio));
      } catch (_) {}
    };
    handle.addEventListener('pointerup', stopDrag);
    handle.addEventListener('pointercancel', stopDrag);
    handle.addEventListener('dblclick', () => {
      customLeftRatio = null;
      window.setLayoutMode('balanced');
    });
  }

  window.toggleVizCinema = function (force) {
    cinemaOpen = typeof force === 'boolean' ? force : !cinemaOpen;
    const card = document.getElementById('viz-studio-card');
    const bd = document.getElementById('cinema-backdrop');
    const btn = document.getElementById('btn-viz-cinema');
    if (card) card.classList.toggle('cinema-open', cinemaOpen);
    if (bd) bd.classList.toggle('hidden', !cinemaOpen);
    if (btn) btn.textContent = cinemaOpen ? '✕ Đóng (Esc)' : '⛶ Phóng to';
    if (sketchOpen) setTimeout(() => resizeSketchCanvas(true), 50);
  };

  window.toggleDisplayPopover = function (e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const hub = document.getElementById('stem-hub-popover');
    if (hub) hub.classList.add('hidden');
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.toggle('hidden');
  };

  window.toggleStemHubPopover = function (e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.add('hidden');
    const hub = document.getElementById('stem-hub-popover');
    if (hub) hub.classList.toggle('hidden');
  };

  // ==========================================================================
  // 4 NON-OVERLAPPING WINDOWS & SUB-VIEWS
  // ==========================================================================
  window.switchAppView = function (viewName) {
    const valid = ['studio', 'curriculum', 'vault', 'library'];
    activeAppView = valid.includes(viewName) ? viewName : 'studio';
    valid.forEach(v => {
      const el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('hidden', v !== activeAppView);
    });
    document.querySelectorAll('[data-appview]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-appview') === activeAppView);
    });
    const pop = document.getElementById('display-popover');
    if (pop) pop.classList.add('hidden');

    if (activeAppView === 'curriculum') {
      renderStrip();
    } else if (activeAppView === 'vault') {
      renderCatalogTable();
      if (typeof window.syncVaultExtendedPanels === 'function') {
        window.syncVaultExtendedPanels();
      }
    } else if (activeAppView === 'library') {
      window.switchLibrarySubTab(libSubTab);
    }
  };

  window.switchLibrarySubTab = function (sub) {
    const hasOrgs = Array.isArray(window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES) && window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES.length > 0;
    if (sub === 'orgs' && hasOrgs) libSubTab = 'orgs';
    else if (sub === 'atlas' || sub === 'formulas' || sub === 'books') libSubTab = sub;
    else libSubTab = hasOrgs ? 'orgs' : 'books';

    const orgsP = document.getElementById('orgs-archives-panel');
    const booksP = document.getElementById('books-library-panel');
    const atlasP = document.getElementById('recent-panel');
    const formP = document.getElementById('formulas-atlas-panel');
    const bOrgs = document.getElementById('btn-lib-tab-orgs');
    const bBooks = document.getElementById('btn-lib-tab-books');
    const bAtlas = document.getElementById('btn-lib-tab-atlas');
    const bForm = document.getElementById('btn-lib-tab-formulas');

    if (bOrgs) bOrgs.classList.toggle('hidden', !hasOrgs);
    if (orgsP) orgsP.classList.toggle('hidden', !hasOrgs || libSubTab !== 'orgs');
    if (booksP) booksP.classList.toggle('hidden', libSubTab !== 'books');
    if (atlasP) atlasP.classList.toggle('hidden', libSubTab !== 'atlas');
    if (formP) formP.classList.toggle('hidden', libSubTab !== 'formulas');

    if (bOrgs) bOrgs.classList.toggle('btn-primary', libSubTab === 'orgs');
    if (bBooks) bBooks.classList.toggle('btn-primary', libSubTab === 'books');
    if (bAtlas) bAtlas.classList.toggle('btn-primary', libSubTab === 'atlas');
    if (bForm) bForm.classList.toggle('btn-primary', libSubTab === 'formulas');

    if (libSubTab === 'orgs') renderOrgsArchivesPanel();
    else if (libSubTab === 'books') renderLibraryPanel();
    else if (libSubTab === 'atlas') renderRecentVault();
    else renderFormulaAtlasPanel();
  };

  window.openFormulaAtlasForGrade = function (g) {
    formulaAtlasGrade = g ? String(g) : 'all';
    libSubTab = 'formulas';
    window.switchAppView('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Backward-compatible window toggles
  window.switchVaultSubTab = function (tab) {
    if (tab === 'recent') {
      libSubTab = 'atlas';
      window.switchAppView('library');
    } else {
      window.switchAppView('vault');
    }
  };

  window.toggleLibrary = function () {
    if (activeAppView === 'library' && libSubTab === 'books') {
      window.switchAppView('studio');
    } else {
      libSubTab = 'books';
      window.switchAppView('library');
    }
  };

  window.toggleRecentContests = function () {
    if (activeAppView === 'library' && libSubTab === 'atlas') {
      window.switchAppView('studio');
    } else {
      libSubTab = 'atlas';
      window.switchAppView('library');
    }
  };

  window.toggleCatalog = function () {
    if (activeAppView === 'vault') {
      window.switchAppView('studio');
    } else {
      window.switchAppView('vault');
    }
  };

  // ==========================================================================
  // CONTEXT MATH KEYPAD, PERSONAL SCRATCHPAD & TRANSPARENT SKETCH OVERLAY
  // ==========================================================================
  window.insertMathToken = function (e, tok) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const inp = document.getElementById('ans-input');
    if (!inp) return;
    inp.focus();
    if (tok === 'CLEAR') {
      inp.value = '';
      return;
    }
    const start = typeof inp.selectionStart === 'number' ? inp.selectionStart : inp.value.length;
    const end = typeof inp.selectionEnd === 'number' ? inp.selectionEnd : inp.value.length;
    inp.value = inp.value.slice(0, start) + tok + inp.value.slice(end);
    const nextPos = start + tok.length;
    try { inp.setSelectionRange(nextPos, nextPos); } catch (_) {}
  };

  function currentExamKey() {
    return (currentId || 101) + '-' + subExam;
  }

  window.toggleTextScratchpad = function (force) {
    const dr = document.getElementById('text-scratchpad-drawer');
    const btn = document.getElementById('btn-scratchpad');
    if (!dr) return;
    const open = typeof force === 'boolean' ? force : dr.classList.contains('hidden');
    dr.classList.toggle('hidden', !open);
    if (btn) btn.classList.toggle('active-tool', open);
    if (open) {
      syncScratchpadContent();
      const ta = document.getElementById('scratchpad-textarea');
      if (ta) ta.focus();
    }
  };

  function syncScratchpadContent() {
    const ta = document.getElementById('scratchpad-textarea');
    const meta = document.getElementById('scratchpad-meta');
    if (!ta) return;
    const key = currentExamKey();
    ta.value = notesMap[key] || '';
    if (meta) {
      const prob = problems.find(p => p.id === currentId);
      meta.textContent = prob ? '(' + prob.code + ' · Đề ' + subExam + '/4 — tự lưu)' : '(Tự động lưu)';
    }
  }

  window.clearTextScratchpad = function () {
    const ta = document.getElementById('scratchpad-textarea');
    const key = currentExamKey();
    delete notesMap[key];
    if (ta) ta.value = '';
    try { localStorage.setItem(STORAGE_PREFIX + 'notes_v1', JSON.stringify(notesMap)); } catch (_) {}
  };

  function resizeSketchCanvas(preserveImage) {
    const wrap = document.getElementById('sketch-overlay-wrap');
    const canvas = document.getElementById('sketch-canvas');
    const svgBox = document.querySelector('#viz-mount .viz-svg-wrap') || document.getElementById('viz-mount');
    if (!wrap || !canvas || !svgBox) return;

    let snapshot = null;
    if (preserveImage && canvas.width > 0 && canvas.height > 0) {
      try {
        snapshot = document.createElement('canvas');
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        snapshot.getContext('2d').drawImage(canvas, 0, 0);
      } catch (_) { snapshot = null; }
    }

    const rect = svgBox.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width || 480));
    const h = Math.max(200, Math.round(rect.height || 280));
    wrap.style.height = h + 'px';
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    sketchCtx = canvas.getContext('2d');
    if (sketchCtx) {
      sketchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sketchCtx.lineCap = 'round';
      sketchCtx.lineJoin = 'round';
      if (snapshot) {
        sketchCtx.drawImage(snapshot, 0, 0, snapshot.width, snapshot.height, 0, 0, w, h);
      }
    }
  }

  window.toggleSketchOverlay = function (force) {
    const wrap = document.getElementById('sketch-overlay-wrap');
    const bar = document.getElementById('sketch-toolbar');
    const btn = document.getElementById('btn-sketch-overlay');
    if (!wrap) return;
    sketchOpen = typeof force === 'boolean' ? force : !sketchOpen;
    wrap.classList.toggle('hidden', !sketchOpen);
    if (bar) bar.classList.toggle('hidden', !sketchOpen);
    if (btn) btn.classList.toggle('active-tool', sketchOpen);
    if (sketchOpen) {
      sketchPassthrough = false;
      syncSketchToolbarUI();
      resizeSketchCanvas(false);
    }
  };

  window.setSketchTool = function (col) {
    sketchColor = col;
    sketchPassthrough = false;
    syncSketchToolbarUI();
  };

  window.toggleSketchPassthrough = function () {
    sketchPassthrough = !sketchPassthrough;
    syncSketchToolbarUI();
  };

  window.clearSketchCanvas = function () {
    const canvas = document.getElementById('sketch-canvas');
    if (!canvas || !sketchCtx) return;
    sketchCtx.save();
    sketchCtx.setTransform(1, 0, 0, 1, 0, 0);
    sketchCtx.clearRect(0, 0, canvas.width, canvas.height);
    sketchCtx.restore();
  };

  function syncSketchToolbarUI() {
    const canvas = document.getElementById('sketch-canvas');
    const passBtn = document.getElementById('btn-sketch-passthrough');
    if (canvas) canvas.classList.toggle('passthrough', sketchPassthrough);
    if (passBtn) passBtn.classList.toggle('active', sketchPassthrough);
    document.querySelectorAll('[data-skcol]').forEach(b => {
      b.classList.toggle('active', !sketchPassthrough && b.getAttribute('data-skcol') === sketchColor);
    });
  }

  function initSketchCanvasEvents() {
    const canvas = document.getElementById('sketch-canvas');
    if (!canvas) return;
    let lastX = 0, lastY = 0;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (!sketchOpen || sketchPassthrough) return;
      if (!sketchCtx) resizeSketchCanvas(true);
      if (!sketchCtx) return;
      sketchDrawing = true;
      [lastX, lastY] = getPos(e);
      canvas.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!sketchDrawing || !sketchCtx) return;
      const [nx, ny] = getPos(e);
      sketchCtx.save();
      if (sketchColor === 'ERASE') {
        sketchCtx.globalCompositeOperation = 'destination-out';
        sketchCtx.lineWidth = 18;
      } else {
        sketchCtx.globalCompositeOperation = 'source-over';
        sketchCtx.strokeStyle = sketchColor;
        sketchCtx.lineWidth = 2.6;
      }
      sketchCtx.beginPath();
      sketchCtx.moveTo(lastX, lastY);
      sketchCtx.lineTo(nx, ny);
      sketchCtx.stroke();
      sketchCtx.restore();
      lastX = nx;
      lastY = ny;
    });

    const endStroke = () => { sketchDrawing = false; };
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
  }

  window.jumpMobileStudioPane = function (which) {
    document.querySelectorAll('[data-mobpane]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-mobpane') === which);
    });
    if (which === 'viz') {
      const vCard = document.getElementById('viz-studio-card');
      if (vCard) vCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (which === 'pad') {
      window.toggleTextScratchpad(true);
      const pad = document.getElementById('text-scratchpad-drawer');
      if (pad) pad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const pCard = document.getElementById('problem-panel-card');
      if (pCard) pCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // ==========================================================================
  // BOOK-GRADE MATH CLASSIFICATION & BIDIRECTIONAL TEXT ↔ SVG HOVER COUPLING
  // ==========================================================================
  const CS_TOKEN_RE = /^(PUSH|POP|TOP|LIFO|FIFO|RPN|BST|DFA|FSM|XOR|AND|OR|NOT|NAND|NOR|Pre|In|Post|Preorder|Inorder|Postorder|mod|[01]{4,}[₂2]?)$/i;

  function autoFitSvgTextOverflow() {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg || !svg.viewBox || !svg.viewBox.baseVal) return;
    const vbW = svg.viewBox.baseVal.width || 520;
    const pad = 8;
    svg.querySelectorAll('text:not([data-autofit])').forEach(t => {
      t.setAttribute('data-autofit', '1');
      try {
        const bb = t.getBBox();
        if (!bb || bb.width <= 0) return;
        const anchor = (t.getAttribute('text-anchor') || 'start').trim();
        const curFs = parseFloat(t.getAttribute('font-size') || '12') || 12;
        if (anchor === 'middle') {
          const cx = parseFloat(t.getAttribute('x') || String(vbW / 2));
          const maxHalf = Math.min(cx - pad, vbW - pad - cx);
          const maxW = Math.max(80, 2 * maxHalf);
          if (bb.width > maxW) {
            const scaled = Math.max(9.2, +(curFs * (maxW / bb.width)).toFixed(2));
            t.setAttribute('font-size', String(scaled));
          }
        } else if (bb.x < pad - 2) {
          const dx = (pad - bb.x);
          const curX = parseFloat(t.getAttribute('x') || '0');
          t.setAttribute('x', (curX + dx).toFixed(1));
        } else if (bb.x + bb.width > vbW - pad + 2) {
          const avail = Math.max(50, vbW - pad - bb.x);
          if (anchor === 'end') {
            const curX = parseFloat(t.getAttribute('x') || String(vbW - pad));
            t.setAttribute('x', Math.min(curX, vbW - pad).toFixed(1));
          } else if (bb.width > avail) {
            const scaled = Math.max(9.2, +(curFs * (avail / bb.width)).toFixed(2));
            t.setAttribute('font-size', String(scaled));
          }
        }
      } catch (_) {}
    });
  }

  let v24VizMutGuard = false;
  let vizZoomPct = 100; // 100 | 130 | 160

  window.cycleVizSvgZoom = function (forcePct) {
    if (typeof forcePct === 'number') {
      vizZoomPct = forcePct;
    } else {
      vizZoomPct = vizZoomPct === 100 ? 130 : (vizZoomPct === 130 ? 160 : 100);
    }
    applyVizZoomClass();
  };

  function applyVizZoomClass() {
    const wrap = document.querySelector('#viz-mount .viz-svg-wrap');
    if (wrap) {
      wrap.classList.toggle('viz-zoom-130', vizZoomPct === 130);
      wrap.classList.toggle('viz-zoom-160', vizZoomPct === 160);
    }
    const zBtn = document.getElementById('btn-viz-zoom');
    if (zBtn) {
      zBtn.textContent = `🔍 ${vizZoomPct}%`;
      zBtn.classList.toggle('active', vizZoomPct > 100);
    }
  }

  function showVizHoverTooltip(msg) {
    const tip = document.getElementById('viz-hover-tooltip');
    if (!tip) return;
    if (!msg) {
      tip.classList.add('hidden');
      tip.textContent = '';
    } else {
      tip.textContent = msg;
      tip.classList.remove('hidden');
    }
  }

  function syncSvgStageProgressHud(svg, stOverride) {
    if (!svg) return;
    const st = typeof stOverride === 'number' ? stOverride : currentStage;
    const ns = 'http://www.w3.org/2000/svg';
    const vb = (svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width) ? svg.viewBox.baseVal.width : 520;
    let hud = svg.querySelector('g[data-v33-stage-hud]');
    if (hud && hud.getAttribute('data-stage') === String(st)) return;
    if (!hud) {
      hud = document.createElementNS(ns, 'g');
      hud.setAttribute('data-v33-stage-hud', '1');
      hud.setAttribute('pointer-events', 'none');
      svg.appendChild(hud);
    }
    hud.setAttribute('data-stage', String(st));
    const startX = vb - 34;
    let dotsHtml = '';
    for (let k = 0; k <= 4; k++) {
      const cx = (startX + k * 6.5).toFixed(1);
      const isCur = k === st;
      const isDone = k < st;
      const fill = isCur ? '#10b981' : (isDone ? '#0ea5e9' : 'rgba(148,163,184,0.35)');
      const r = isCur ? '2.5' : '1.9';
      dotsHtml += `<circle cx="${cx}" cy="6.5" r="${r}" fill="${fill}" data-st-dot="${k}-${st}"/>`;
    }
    hud.innerHTML = dotsHtml;
  }

  function releaseVizMutGuardMicrotask() {
    Promise.resolve().then(() => { v24VizMutGuard = false; });
  }

  function enhanceVisualizerStageFx() {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) return;
    applyVizZoomClass();
    const ns = 'http://www.w3.org/2000/svg';
    v24VizMutGuard = true;
    try {
      syncSvgStageProgressHud(svg);
      if (svg.querySelector('[data-v24-defs]')) return;
      const defs = document.createElementNS(ns, 'defs');
      defs.setAttribute('data-v24-defs', '1');
      defs.innerHTML = `
        <radialGradient id="v24-ambient-spot" cx="50%" cy="44%" r="62%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.09" />
          <stop offset="68%" stop-color="#10b981" stop-opacity="0.03" />
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
        </radialGradient>
        <filter id="v24-card-shadow" x="-6%" y="-8%" width="114%" height="122%">
          <feDropShadow dx="0" dy="2.2" stdDeviation="2.6" flood-color="#020617" flood-opacity="0.22" />
        </filter>
      `;
      svg.insertBefore(defs, svg.firstChild);

      // Soft non-interactive atmospheric spotlight behind diagram geometry
      const bg = document.createElementNS(ns, 'rect');
      bg.setAttribute('class', 'v24-ambient-bg');
      bg.setAttribute('x', '0');
      bg.setAttribute('y', '0');
      bg.setAttribute('width', '100%');
      bg.setAttribute('height', '100%');
      bg.setAttribute('fill', 'url(#v24-ambient-spot)');
      bg.setAttribute('pointer-events', 'none');
      defs.insertAdjacentElement('afterend', bg);

      // Subtle card elevation shadow on large informational summary boxes
      let cardCount = 0;
      svg.querySelectorAll('rect[rx]').forEach(r => {
        if (cardCount >= 5) return;
        const fill = (r.getAttribute('fill') || '').trim();
        const w = parseFloat(r.getAttribute('width') || '0');
        const h = parseFloat(r.getAttribute('height') || '0');
        if ((fill === 'var(--card)' || fill === 'var(--card-alt)') && w >= 140 && h >= 38 && !r.getAttribute('filter')) {
          r.setAttribute('filter', 'url(#v24-card-shadow)');
          cardCount++;
        }
      });

      // Gentle directional flow on dashed construction / auxiliary lines (capped for visual calm)
      let flowCount = 0;
      svg.querySelectorAll('line[stroke-dasharray], path[stroke-dasharray]').forEach(el => {
        if (flowCount >= 8) return;
        const cls = el.getAttribute('class') || '';
        if (/\bfx-/.test(cls)) return;
        const dash = (el.getAttribute('stroke-dasharray') || '').trim();
        if (!dash || dash === 'none') return;
        const sw = parseFloat(el.getAttribute('stroke-width') || '1.2');
        if (sw >= 1.1) {
          el.classList.add('fx-aux-flow');
          flowCount++;
        }
      });

      // Gentle emerald breathing halo on Stage-4 winning highlight boxes/shapes
      if (currentStage === 4) {
        let pulseCount = 0;
        svg.querySelectorAll('rect, polygon, circle').forEach(el => {
          if (pulseCount >= 3) return;
          const cls = el.getAttribute('class') || '';
          if (/\bfx-/.test(cls)) return;
          const stroke = (el.getAttribute('stroke') || '').toLowerCase();
          const sw = parseFloat(el.getAttribute('stroke-width') || '1');
          if ((stroke === '#10b981' || stroke === '#34d399') && sw >= 2) {
            el.classList.add('fx-target-pulse');
            pulseCount++;
          }
        });
      }
    } catch (_) {
    } finally {
      releaseVizMutGuardMicrotask();
    }
  }

  const NON_GEOM_UPPER_RE = /^(?:AND|OR|XOR|NOT|MOD|MIN|MAX|LIFO|FIFO|PUSH|POP|TOP|RPN|BST|DFA|FSM|TBC|UCLN|BCNN|AMC|AIME|IMO|SASMO|IKMC|IMAS|PMWC|ITMO|THCS)$/i;
  const PURE_UNIT_RE = /^(?:cm²|cm³|cm|m²|m³|m|dm²|dm|km²|km|mm²|mm|ft²|ft|giờ|phút|giây|độ|°)$/i;

  function addSvgLabelTarget(map, key, el) {
    if (!key || !el) return;
    if (!map.has(key)) map.set(key, []);
    const arr = map.get(key);
    if (arr.indexOf(el) === -1) arr.push(el);
  }

  function resolveSvgTargetsForToken(rawTxt, svgLabels) {
    const txt = String(rawTxt || '').trim();
    if (!txt || txt.length > 32 || PURE_UNIT_RE.test(txt)) return [];
    const found = [];
    const pushAll = (arr) => {
      if (!arr) return;
      arr.forEach(el => { if (found.indexOf(el) === -1) found.push(el); });
    };

    if (svgLabels.has(txt)) {
      pushAll(svgLabels.get(txt));
      return found;
    }

    const strippedGeom = txt.replace(/^(?:△|∆|∠|widehat)/, '').trim();
    if (svgLabels.has(strippedGeom)) {
      pushAll(svgLabels.get(strippedGeom));
      return found;
    }

    // 2-to-4 vertex geometric figure (e.g. AB, BC, EF, ABC, ABCD, BEFG, A'B'C)
    if (!NON_GEOM_UPPER_RE.test(strippedGeom)) {
      const pts = strippedGeom.match(/[A-Z][₀₁₂₃₄']*/g);
      if (pts && pts.join('') === strippedGeom && pts.length >= 2 && pts.length <= 4) {
        const hitPts = pts.filter(pt => svgLabels.has(pt));
        if (hitPts.length >= 2 || (pts.length === 2 && hitPts.length >= 1 && svgLabels.size <= 14)) {
          hitPts.forEach(pt => pushAll(svgLabels.get(pt)));
          if (found.length) return found;
        }
      }
    }

    // Compound mathematical code token (e.g. "AB = 16 cm", "BD : DC = 1 : 2", "x + y", "(x, y)", "k = 3..100")
    const coordM = txt.match(/\((-?\d+,\s*-?\d+)\)/);
    if (coordM && svgLabels.has('(' + coordM[1] + ')')) {
      pushAll(svgLabels.get('(' + coordM[1] + ')'));
    }

    const subTokens = txt.match(/[A-Z][₀₁₂₃₄']*|[A-Z]{2,4}|[xyznkmabcdpqrhtv]\b|\b\d{2,5}\b/g) || [];
    subTokens.forEach(st => {
      if (PURE_UNIT_RE.test(st) || NON_GEOM_UPPER_RE.test(st)) return;
      if (svgLabels.has(st)) {
        pushAll(svgLabels.get(st));
      } else if (/^[A-Z]{2,4}$/.test(st)) {
        const pts = st.split('');
        const hitPts = pts.filter(pt => svgLabels.has(pt));
        if (hitPts.length >= 2) hitPts.forEach(pt => pushAll(svgLabels.get(pt)));
      }
    });
    return found;
  }

  function updateAnswerFormatCoupleTip() {
    const tipEl = document.querySelector('#ans-format-hint .ans-fmt-couple-tip');
    if (!tipEl) return;
    const hlCnt = document.querySelectorAll('#p-statement .svg-hl-term').length;
    if (hlCnt > 0) {
      tipEl.innerHTML = `💡 Rê chuột vào <b>${hlCnt} ký hiệu gạch chân chấm</b> trong đề để soi vị trí trên mô hình`;
    } else {
      tipEl.innerHTML = '💡 Thao tác thanh trượt / nút điều khiển trên mô hình bên phải để kiểm nghiệm trực quan';
    }
  }

  function enhanceMathAndSvgLinks() {
    autoFitSvgTextOverflow();
    enhanceVisualizerStageFx();
    // 1. Distinguish Computer Science tokens from Mathematical inline expressions
    const containers = document.querySelectorAll('#p-statement, #sol-body, #thinking-box, #trap-box, #mindset-box, #hint-box, #viz-stage-caption, #formula-primer-drawer, #exam-formula-callout, #formula-encyclopedia-box, #formula-atlas-body, #proof-primer-bridge, #final-ans, #ans-feedback');
    containers.forEach(box => {
      box.querySelectorAll('code').forEach(c => {
        const txt = (c.textContent || '').trim();
        if (CS_TOKEN_RE.test(txt)) c.classList.add('cs-tok');
        else c.classList.remove('cs-tok');
      });
    });

    // 2. Collect geometric points, polygons, algebraic variables & milestone values visible in the SVG diagram
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) {
      updateAnswerFormatCoupleTip();
      return;
    }
    const svgLabels = new Map();
    svg.querySelectorAll('text').forEach(t => {
      const raw = (t.textContent || '').trim();
      if (!raw || raw.length > 44) return;
      const clean = raw.replace(/[★✓✗!•]/g, '').trim();
      if (!clean) return;

      // Exact short geometric / variable / function label
      if (/^([A-Z][₀₁₂₃₄']*\([^)]+\)|\(-?\d+,\s*-?\d+\)|(?:△|∠)?[A-Z]{1,4}|[A-Z][₀₁₂₃₄']+|[xyznkmabcdpqrhtv]|P\([^)]{1,6}\)|R[₁₂]?|S[₁₂₃₄]?)$/.test(clean) && !NON_GEOM_UPPER_RE.test(clean)) {
        addSvgLabelTarget(svgLabels, clean, t);
        const noPre = clean.replace(/^(?:△|∠)/, '');
        if (noPre !== clean) addSvgLabelTarget(svgLabels, noPre, t);
        const baseLetter = clean.split('(')[0].trim();
        if (baseLetter && baseLetter.length <= 4 && baseLetter !== clean) {
          addSvgLabelTarget(svgLabels, baseLetter, t);
        }
      }

      // Leading vertex with coordinate or annotation, e.g. "A (0, 6)", "M (trung điểm)", "H(72/25, 96/25)"
      const leadPt = clean.match(/^([A-Z][₀₁₂₃₄']*)\s*(?:\([^)]{1,22}\)|[:=])/);
      if (leadPt && !NON_GEOM_UPPER_RE.test(leadPt[1])) {
        addSvgLabelTarget(svgLabels, leadPt[1], t);
      }

      // Coordinate pair inside label
      const coordM = clean.match(/\((-?\d+,\s*-?\d+)\)/);
      if (coordM) addSvgLabelTarget(svgLabels, '(' + coordM[1] + ')', t);

      // Segment / triangle / quad mentions inside concise SVG labels (<= 26 chars)
      if (clean.length <= 26) {
        const segMatches = clean.match(/(?:△|∠)?[A-Z]{2,4}\b/g) || [];
        segMatches.forEach(sg => {
          const core = sg.replace(/^(?:△|∠)/, '');
          if (!NON_GEOM_UPPER_RE.test(core)) {
            addSvgLabelTarget(svgLabels, sg, t);
            addSvgLabelTarget(svgLabels, core, t);
          }
        });
      }

      // Algebraic variable & physical/chemical symbol assignments inside SVG labels, e.g. "x = 5", "ΔH = -65", "pH = 4.76", "Rf = 0.70"
      if (clean.length <= 38) {
        const varEqRe = /(?:^|[\s(])([xyznkmabcdpqrhtv]|[A-Z][₀₁₂₃₄']*|[Δδ][A-Za-z₀-₉]+|pH|pK[aₐb]|R[fF]|K[Dₐb]|E[aₐ]|U[H₀₁₂]?|F[A₀₁₂]?|[vVtTpP][₀₁₂₃₄tb]*)\s*[=:≈≤≥]/g;
        let vm;
        while ((vm = varEqRe.exec(clean)) !== null) {
          if (!NON_GEOM_UPPER_RE.test(vm[1])) addSvgLabelTarget(svgLabels, vm[1], t);
        }
        const chemFormulaRe = /\b(?:[A-Z][a-z]?[₀-₉]*(?:\([A-Za-z₀-₉]+\)[₀-₉]*)?){2,}[⁺⁻²³]*|(?:Cu|Fe|Zn|Ag|Mg|Al|Ca|Na|Cl|Br|Xe|Si)[₀-₉]*(?:[²³]?[⁺⁻])?\b/g;
        let cm;
        while ((cm = chemFormulaRe.exec(clean)) !== null) {
          if (cm[0].length >= 2 && cm[0].length <= 16 && !NON_GEOM_UPPER_RE.test(cm[0]) && !PURE_UNIT_RE.test(cm[0])) {
            addSvgLabelTarget(svgLabels, cm[0], t);
          }
        }
      }

      // Standalone >=2-digit numeric milestones / locker / coin / node labels (e.g. "27", "60", "100", "#12", "2025")
      const numM = clean.match(/^#?(\d{2,5})(?:₂)?$/);
      if (numM) {
        addSvgLabelTarget(svgLabels, numM[1], t);
        addSvgLabelTarget(svgLabels, clean, t);
      }
    });

    // Attach interactive hover tooltips on clickable/draggable SVG controls
    svg.querySelectorAll('[data-idx], [data-n], [data-v], [data-i], [data-bi], [data-nidx], [data-cell], .viz-drag-handle').forEach(node => {
      if (node.getAttribute('data-v33-tip')) return;
      node.setAttribute('data-v33-tip', '1');
      node.addEventListener('mouseenter', () => {
        const isDrag = node.classList && node.classList.contains('viz-drag-handle');
        const label = (node.textContent || '').trim().slice(0, 28);
        showVizHoverTooltip(isDrag
          ? '👆 Giữ chuột / ngón tay kéo trực tiếp điểm này trên hình'
          : `👆 Nhấp trực tiếp trên hình${label ? ': ' + label : ' để đổi trạng thái'}`);
      });
      node.addEventListener('mouseleave', () => showVizHoverTooltip(''));
    });

    const proofContainers = document.querySelectorAll('#p-statement, #sol-body, #thinking-box, #proof-primer-bridge, #final-ans');
    const reverseTokenToDom = new Map();
    proofContainers.forEach(box => {
      box.querySelectorAll('.svg-hl-term').forEach(el => {
        el.classList.remove('svg-hl-term', 'text-coupled-pulse');
        el.onmouseenter = null;
        el.onmouseleave = null;
      });
      if (svgLabels.size === 0) return;
      box.querySelectorAll('code:not(.cs-tok), .m-var').forEach(c => {
        const txt = (c.textContent || '').trim();
        const targets = resolveSvgTargetsForToken(txt, svgLabels);
        if (!targets.length) return;
        c.classList.add('svg-hl-term');
        targets.forEach(svgNode => {
          if (!reverseTokenToDom.has(svgNode)) reverseTokenToDom.set(svgNode, []);
          reverseTokenToDom.get(svgNode).push(c);
        });
        c.onmouseenter = () => {
          highlightSvgTargets(txt, true, svgLabels);
          showVizHoverTooltip(`🔍 Đang soi "${txt}" trên mô hình trực quan`);
        };
        c.onmouseleave = () => {
          highlightSvgTargets(txt, false, svgLabels);
          showVizHoverTooltip('');
        };
      });
    });

    // Reverse SVG -> Text Coupling: Hovering or clicking labeled SVG items pulses matching formulas/terms in text!
    reverseTokenToDom.forEach((domNodes, svgTextEl) => {
      if (svgTextEl.getAttribute('data-v45-revcouple')) return;
      svgTextEl.setAttribute('data-v45-revcouple', '1');
      svgTextEl.classList.add('v45-svg-hoverable');
      const labelClean = (svgTextEl.textContent || '').trim().slice(0, 30);
      svgTextEl.addEventListener('mouseenter', () => {
        svgTextEl.classList.add('svg-hl-glow');
        let visCnt = 0;
        domNodes.forEach(dn => {
          dn.classList.add('text-coupled-pulse');
          if (dn.offsetParent !== null) visCnt++;
        });
        if (visCnt > 0) {
          showVizHoverTooltip(`🔗 "${labelClean}" — khớp ${visCnt} ký hiệu trong đề & lời giải`);
        }
      });
      svgTextEl.addEventListener('mouseleave', () => {
        svgTextEl.classList.remove('svg-hl-glow');
        domNodes.forEach(dn => dn.classList.remove('text-coupled-pulse'));
        showVizHoverTooltip('');
      });
    });

    injectUniversalSliderSimControls();
    attachVizCrosshairListeners();
    syncVizLabGridOverlay();
    updateAnswerFormatCoupleTip();
  }

  function highlightSvgTargets(token, on, svgLabels) {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) return;
    if (!on) {
      svg.querySelectorAll('.svg-hl-glow').forEach(el => el.classList.remove('svg-hl-glow'));
      return;
    }
    const targets = resolveSvgTargetsForToken(token, svgLabels);
    targets.forEach(t => {
      t.classList.add('svg-hl-glow');
      const prev = t.previousElementSibling;
      if (prev && /^(circle|polygon|line|rect|path|ellipse)$/i.test(prev.tagName)) {
        prev.classList.add('svg-hl-glow');
      }
      const pGrp = t.parentElement;
      if (pGrp && pGrp.tagName && pGrp.tagName.toLowerCase() === 'g' && pGrp.children.length <= 4) {
        Array.from(pGrp.children).forEach(sib => {
          if (/^(circle|rect|polygon|path)$/i.test(sib.tagName)) {
            const w = parseFloat(sib.getAttribute('width') || '0');
            if (w <= 120) sib.classList.add('svg-hl-glow');
          }
        });
      }
    });
  }

  // ==========================================================================
  // PROBLEM COLLAPSE, CURRICULUM FILTERS & 6-DOMAIN MASTERY MAP
  // ==========================================================================
  function syncProblemCollapseUI() {
    const bodyEl = document.getElementById('problem-body-collapsible');
    const barEl = document.getElementById('prob-collapsed-bar');
    const btnCol = document.getElementById('btn-collapse-prob');
    const btnFoc = document.getElementById('btn-focus-sol');
    const prob = problems.find(p => p.id === currentId);
    if (bodyEl) bodyEl.classList.toggle('hidden', problemCollapsed);
    if (barEl) {
      barEl.classList.toggle('hidden', !problemCollapsed);
      const sumEl = document.getElementById('prob-collapsed-summary');
      if (sumEl && prob) {
        sumEl.textContent = prob.code + ' · Bài ' + subExam + '/4: ' + prob.shortTitle + ' (đang thu gọn đề bài)';
      }
    }
    if (btnCol) btnCol.textContent = problemCollapsed ? '▾ Hiện đề' : '▴ Gọn';
    if (btnFoc) btnFoc.textContent = problemCollapsed ? '⤡ Hiện lại đề bài' : '⤢ Tập trung lời giải';
  }

  window.toggleProblemCollapse = function (force) {
    problemCollapsed = typeof force === 'boolean' ? force : !problemCollapsed;
    syncProblemCollapseUI();
  };

  window.toggleFocusSolution = function () {
    if (currentStage === 0) {
      applyStage(4, 'proof');
      problemCollapsed = true;
    } else {
      problemCollapsed = !problemCollapsed;
    }
    syncProblemCollapseUI();
  };

  window.openProblemInStudio = function (id, examNum) {
    selectProblem(id, examNum || 1);
    window.switchAppView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.onQuickSearch = function (val) {
    searchQuery = String(val || '').trim().toLowerCase();
    renderStrip();
  };

  function gradeBaseProblems() {
    if (!searchQuery && gradeFilter !== 'all') {
      const gNum = parseInt(gradeFilter, 10);
      return problems.filter(p => p.grade === gNum);
    }
    return problems;
  }

  function matchesSearch(p) {
    if (!searchQuery) return true;
    const hay = [
      p.code, p.legacyCode, p.domainLabel, p.topic, p.shortTitle, p.title, p.exam,
      p.exam2 && p.exam2.title, p.exam2 && p.exam2.exam,
      p.exam3 && p.exam3.title, p.exam3 && p.exam3.exam,
      p.exam4 && p.exam4.title, p.exam4 && p.exam4.exam
    ].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(searchQuery);
  }

  function filteredProblems() {
    return gradeBaseProblems().filter(p => {
      if (domainFilter !== 'all' && p.domain !== domainFilter) return false;
      if (traditionFilter !== 'all' && !(Array.isArray(p.traditions) && p.traditions.includes(traditionFilter))) return false;
      return matchesSearch(p);
    });
  }

  window.setDomainFilter = function (d) {
    domainFilter = String(d || 'all');
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  window.setTraditionFilter = function (t) {
    traditionFilter = String(t || 'all');
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  window.resetTaxonomyFilters = function () {
    domainFilter = 'all';
    traditionFilter = 'all';
    renderStrip();
  };

  window.toggleGroupedStripMode = function () {
    groupedStripMode = !groupedStripMode;
    renderStrip();
  };

  function renderDomainMasteryGrid() {
    const gridEl = document.getElementById('domain-mastery-grid');
    if (!gridEl) return;
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const scopeProbs = gradeFilter === 'all'
      ? problems
      : problems.filter(p => p.grade === parseInt(gradeFilter, 10));

    const cards = domains.map(d => {
      const dProbs = scopeProbs.filter(p => p.domain === d.key);
      if (dProbs.length === 0) return '';
      const totalEx = countAllExams(dProbs);
      let solvedEx = 0, starEx = 0;
      dProbs.forEach(p => {
        [1, 2, 3, 4].forEach(k => {
          const key = p.id + '-' + k;
          if (solvedSet.has(key)) solvedEx++;
          if (masteryMap[key] === 'star') starEx++;
        });
      });
      const pct = totalEx > 0 ? Math.round((solvedEx / totalEx) * 100) : 0;
      const isAct = domainFilter === d.key;
      return `
        <div class="mastery-axis-card ${isAct ? 'active' : ''}" onclick="setDomainFilter('${isAct ? 'all' : d.key}')" title="Nhấp để lọc riêng trục ${d.label}">
          <div class="mastery-axis-top">
            <span>${d.icon} ${d.short}</span>
            <span style="color:${solvedEx > 0 ? 'var(--primary)' : 'var(--muted)'}">${solvedEx}/${totalEx}${starEx > 0 ? ' (★' + starEx + ')' : ''}</span>
          </div>
          <div class="mastery-bar-track">
            <div class="mastery-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).filter(Boolean).join('');
    gridEl.innerHTML = cards;
  }

  function renderTaxonomyBar() {
    const bar = document.getElementById('taxonomy-bar');
    if (!bar) return;
    const base = gradeBaseProblems().filter(matchesSearch);
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const trads = window.TRADITION_CATALOG_V15 || [];

    const baseAfterTrad = base.filter(p =>
      traditionFilter === 'all' || (Array.isArray(p.traditions) && p.traditions.includes(traditionFilter))
    );
    const baseAfterDom = base.filter(p =>
      domainFilter === 'all' || p.domain === domainFilter
    );

    const activeDomObj = domains.find(d => d.key === domainFilter);
    const activeDomInfo = activeDomObj
      ? `<button type="button" class="tax-pill active" onclick="setDomainFilter('all')" title="Nhấp để bỏ lọc riêng trục này">${activeDomObj.icon} Đang lọc: ${activeDomObj.short} ✕</button>`
      : `<span style="font-size:12px;color:var(--muted);font-weight:650;">💡 Nhấp vào thẻ trục ở trên để lọc nhanh (${baseAfterTrad.length} chuyên đề)</span>`;

    const tradOptions = [
      `<option value="all" ${traditionFilter === 'all' ? 'selected' : ''}>Trường phái: Tất cả (${baseAfterDom.length})</option>`
    ].concat(trads.map(t => {
      const cnt = baseAfterDom.filter(p => Array.isArray(p.traditions) && p.traditions.includes(t.key)).length;
      return `<option value="${t.key}" ${traditionFilter === t.key ? 'selected' : ''}>${t.short} (${cnt})</option>`;
    })).join('');

    const hasSubFilter = domainFilter !== 'all' || traditionFilter !== 'all';
    bar.innerHTML = `
      <div class="tax-row" style="justify-content:space-between;">
        <div class="tax-row">
          ${activeDomInfo}
        </div>
        <div class="tax-row">
          <select class="tax-trad-select" aria-label="Lọc theo trường phái nguồn" onchange="setTraditionFilter(this.value)">
            ${tradOptions}
          </select>
          <button type="button" class="tax-pill" onclick="toggleGroupedStripMode()" title="Đổi cách trình bày danh sách chuyên đề">
            ${groupedStripMode ? 'Nhóm theo Trục' : 'Lưới gọn'}
          </button>
          ${hasSubFilter ? `<button type="button" class="tax-pill" style="border-color:var(--rose);color:var(--rose);" onclick="resetTaxonomyFilters()">✕ Đặt lại</button>` : ''}
        </div>
      </div>
    `;
  }

  function countSolvedExamsInGrade(g) {
    let cnt = 0;
    problems.filter(p => p.grade === g).forEach(p => {
      [1, 2, 3, 4].forEach(k => { if (solvedSet.has(p.id + '-' + k)) cnt++; });
    });
    return cnt;
  }

  window.setGradeFilter = function (g) {
    gradeFilter = String(g);
    document.querySelectorAll('[data-gfilter]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
    });
    renderLevelBanner();
    renderDomainMasteryGrid();
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  function renderLevelBanner() {
    const banner = document.getElementById('level-banner');
    if (!banner) return;
    const grandTotal = countAllExams(problems);
    let starCnt = 0, revCnt = 0;
    Object.keys(masteryMap).forEach(k => {
      if (masteryMap[k] === 'star') starCnt++;
      else if (masteryMap[k] === 'review') revCnt++;
    });
    const badgeExtra = (starCnt > 0 ? ` · ★ ${starCnt} tự giải` : '') + (revCnt > 0 ? ` · ↺ ${revCnt} cần ôn` : '');

    if (gradeFilter === 'all') {
      banner.innerHTML = `
        <div style="font-size:17.5px;font-weight:900;">Toàn Bộ 4 Cấp Độ (${levelPill(LEVELS[0])} → ${levelPill(LEVELS[LEVELS.length - 1])}) — ${problems.length} Chuyên Đề • ${grandTotal} Bài</div>
        <span class="badge badge-topic">Đã hoàn thành: ${solvedSet.size} / ${grandTotal} bài${badgeExtra}</span>
      `;
    } else {
      const g = parseInt(gradeFilter, 10);
      const gProbs = problems.filter(p => p.grade === g);
      const totalExamsG = countAllExams(gProbs);
      const doneExamsG = countSolvedExamsInGrade(g);
      const lvMeta = (window.LEVEL_METADATA && window.LEVEL_METADATA[g]) || null;
      banner.innerHTML = `
        <div>
          <div style="font-size:17px;font-weight:900;">${lvMeta ? lvMeta.baseTitle : ('Lộ Trình ' + levelLabel(g))} (${gProbs.length} Chuyên Đề • ${totalExamsG} Bài)</div>
          ${lvMeta && lvMeta.sub ? `<div style="font-size:12.3px;color:var(--muted);margin-top:3px;">${lvMeta.sub}</div>` : ''}
        </div>
        <span class="badge badge-topic">Tiến độ ${levelPill(g)}: ${doneExamsG} / ${totalExamsG} bài${badgeExtra}</span>
      `;
    }

    LEVELS.forEach(g => {
      const btn = document.querySelector(`[data-gfilter="${g}"]`);
      if (btn) {
        const gProbs = problems.filter(p => p.grade === g);
        btn.textContent = `${levelLabel(g)} (${gProbs.length} CĐ)`;
      }
      const sBtn = document.querySelector(`[data-sgrade="${g}"]`);
      if (sBtn) {
        sBtn.textContent = levelPill(g);
      }
    });
    const allBtn = document.querySelector('[data-gfilter="all"]');
    if (allBtn) allBtn.textContent = `Tất cả (${problems.length} CĐ)`;
  }

  function renderStudioContextBar(prob) {
    if (!prob) return;
    document.querySelectorAll('[data-sgrade]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sgrade') === String(prob.grade));
    });
    const sel = document.getElementById('studio-prob-select');
    if (sel) {
      const gradeList = problems.filter(p => p.grade === prob.grade);
      const groups = [];
      const byDom = {};
      gradeList.forEach(p => {
        const dk = p.domain || 'other';
        if (!byDom[dk]) {
          byDom[dk] = { label: (p.domainIcon || '①') + ' ' + (p.domainShort || p.domainLabel || 'Chuyên đề'), list: [] };
          groups.push(byDom[dk]);
        }
        byDom[dk].list.push(p);
      });
      sel.innerHTML = groups.map(grp => `
        <optgroup label="${grp.label}">
          ${grp.list.map(p => {
            const doneCnt = solvedCountOfType(p.id);
            const suffix = doneCnt > 0 ? ` (✓${doneCnt}/4)` : '';
            const cShort = p.code.split('•')[1] ? p.code.split('•')[1].trim() : p.code;
            return `<option value="${p.id}" ${p.id === prob.id ? 'selected' : ''}>${cShort}: ${p.shortTitle}${suffix}</option>`;
          }).join('')}
        </optgroup>
      `).join('');
      sel.value = String(prob.id);
    }
    renderSprintBar();
  }

  function renderChipHtml(p) {
    const active = p.id === currentId;
    const shortTopic = p.topic.replace(/^(?:Dạng|Chuyên\s*đề)\s*\d+:\s*/i, '');
    const examPills = [1, 2, 3, 4].map(k => {
      const key = p.id + '-' + k;
      const st = masteryStatusOf(key);
      const cls = st === 'star' || st === 'solved' ? 'done' : (st === 'review' ? 'review' : '');
      const mark = st === 'star' ? '★ ' : (st === 'solved' ? '✓ ' : (st === 'review' ? '↺ ' : ''));
      return `<button type="button" class="chip-exam-pill ${cls}" onclick="event.stopPropagation(); openProblemInStudio(${p.id}, ${k})">${mark}Bài ${k}</button>`;
    }).join('');
    return `
      <div class="prob-chip ${active ? 'active' : ''}" onclick="openProblemInStudio(${p.id}, 1)">
        <div>
          <div class="prob-chip-top">
            <span>${p.code} <span class="trad-flags" title="Trường phái xuất xứ">${tradFlagsOf(p)}</span></span>
            <span class="prob-chip-stars">${starsHtml(p.stars)}</span>
          </div>
          <div class="prob-chip-title" title="${p.shortTitle}">${p.shortTitle}</div>
          <div style="font-size:12.2px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px;" title="${shortTopic}">
            ${shortTopic}
          </div>
        </div>
        <div class="chip-exam-row">${examPills}</div>
      </div>
    `;
  }

  function renderStrip() {
    renderTaxonomyBar();
    renderDomainMasteryGrid();
    const strip = document.getElementById('problem-strip');
    const list = filteredProblems();
    if (!strip) return;
    if (list.length === 0) {
      strip.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 14px 18px; border-radius: 12px; background: var(--card-alt); border: 1px dashed var(--border-bright); font-size: 14px; color: var(--muted);">
          Không có chuyên đề nào khớp tổ hợp bộ lọc hiện tại${searchQuery ? ` (từ khóa <b>"${searchQuery}"</b>)` : ''}.
          <button type="button" class="btn stepper-btn" style="margin-left:10px;" onclick="document.getElementById('quick-search').value=''; resetTaxonomyFilters(); onQuickSearch('');">↺ Hiển thị lại toàn bộ</button>
        </div>
      `;
    } else if (!groupedStripMode) {
      strip.innerHTML = list.map(renderChipHtml).join('');
    } else {
      const groups = [];
      const byKey = {};
      list.forEach(p => {
        const gKey = (gradeFilter === 'all' ? p.grade : '') + '_' + (p.domain || 'other');
        if (!byKey[gKey]) {
          byKey[gKey] = {
            title: (gradeFilter === 'all' ? levelLabel(p.grade) + ' — ' : '') + (p.domainIcon || '①') + ' ' + (p.domainLabel || 'Chuyên đề'),
            items: []
          };
          groups.push(byKey[gKey]);
        }
        byKey[gKey].items.push(p);
      });
      strip.innerHTML = groups.map(grp => {
        let doneInGrp = 0;
        const totInGrp = countAllExams(grp.items);
        grp.items.forEach(p => { [1,2,3,4].forEach(k => { if (solvedSet.has(p.id + '-' + k)) doneInGrp++; }); });
        return `
          <div class="domain-group-header">
            <span>${grp.title}</span>
            <span class="domain-group-sub">${grp.items.length} chuyên đề • Đã giải ${doneInGrp}/${totInGrp} đề</span>
          </div>
          ${grp.items.map(renderChipHtml).join('')}
        `;
      }).join('');
    }

    const totalExams = countAllExams(problems);
    const progEl = document.getElementById('progress-pill');
    if (progEl) progEl.textContent = `✓ ${solvedSet.size} / ${totalExams}`;
    renderLevelBanner();
  }

  // ==========================================================================
  // 4-QUESTION SMART PRACTICE SPRINT
  // ==========================================================================
  window.startPracticeSprint = function () {
    const gTarget = gradeFilter === 'all'
      ? ((problems.find(p => p.id === currentId) || { grade: 6 }).grade)
      : parseInt(gradeFilter, 10);
    const poolByTier = [[], [], [], []];
    problems.filter(p => p.grade === gTarget).forEach(p => {
      [1, 2, 3, 4].forEach(tier => {
        const key = p.id + '-' + tier;
        poolByTier[tier - 1].push({
          id: p.id,
          examNum: tier,
          code: p.code,
          shortTitle: p.shortTitle,
          unsolved: !solvedSet.has(key)
        });
      });
    });

    sprintItems = [0, 1, 2, 3].map(idx => {
      const tierPool = poolByTier[idx];
      const candidates = tierPool.filter(x => x.unsolved);
      const src = candidates.length > 0 ? candidates : tierPool;
      return src[Math.floor(Math.random() * src.length)];
    }).filter(Boolean);

    sprintIdx = 0;
    if (sprintItems.length > 0) {
      window.switchAppView('studio');
      selectProblem(sprintItems[0].id, sprintItems[0].examNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.startReviewSprint = function () {
    const scopeProbs = gradeFilter === 'all'
      ? problems
      : problems.filter(p => p.grade === parseInt(gradeFilter, 10));
    const srcProbs = scopeProbs.length > 0 ? scopeProbs : problems;
    const reviewList = [];
    const todoList = [];
    srcProbs.forEach(p => {
      [1, 2, 3, 4].forEach(tier => {
        const key = p.id + '-' + tier;
        const item = { id: p.id, examNum: tier, code: p.code, shortTitle: p.shortTitle, unsolved: !solvedSet.has(key) };
        const st = masteryStatusOf(key);
        if (st === 'review') reviewList.push(item);
        else if (st === 'todo') todoList.push(item);
      });
    });
    const combined = reviewList.concat(todoList);
    if (combined.length === 0) {
      window.startPracticeSprint();
      return;
    }
    const picked = [];
    const pool = combined.slice();
    while (picked.length < 4 && pool.length > 0) {
      const rIdx = picked.length < reviewList.length ? 0 : Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(rIdx, 1)[0]);
    }
    sprintItems = picked;
    sprintIdx = 0;
    if (sprintItems.length > 0) {
      window.switchAppView('studio');
      selectProblem(sprintItems[0].id, sprintItems[0].examNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  let mobileVizPinned = false;
  window.toggleMobilePinViz = function (force) {
    const vCard = document.getElementById('viz-studio-card');
    const btn = document.getElementById('btn-mob-pin-viz');
    if (!vCard) return;
    mobileVizPinned = typeof force === 'boolean' ? force : !mobileVizPinned;
    vCard.classList.toggle('mob-viz-pinned', mobileVizPinned);
    if (btn) {
      btn.classList.toggle('active', mobileVizPinned);
      btn.textContent = mobileVizPinned ? '📌 Bỏ ghim' : '📌 Ghim hình';
    }
  };

  window.exportProgressJson = function () {
    const payload = {
      version: 'v28',
      exportedAt: new Date().toISOString(),
      solved: Array.from(solvedSet),
      mastery: masteryMap,
      notes: notesMap,
      examHistory: JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'exam_history_v1') || '{}')
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${STORAGE_PREFIX}olympiad-progress.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  window.importProgressJson = function (e) {
    const file = e && e.target && e.target.files ? e.target.files[0] : null;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.solved)) solvedSet = new Set(data.solved.map(String));
        if (data.mastery && typeof data.mastery === 'object') masteryMap = Object.assign({}, masteryMap, data.mastery);
        if (data.notes && typeof data.notes === 'object') notesMap = Object.assign({}, notesMap, data.notes);
        saveSolved();
        try { localStorage.setItem(STORAGE_PREFIX + 'notes_v1', JSON.stringify(notesMap)); } catch (_) {}
        if (data.examHistory && typeof data.examHistory === 'object') {
          try { localStorage.setItem(STORAGE_PREFIX + 'exam_history_v1', JSON.stringify(data.examHistory)); } catch (_) {}
        }
        renderStrip();
        syncScratchpadContent();
        const prob = problems.find(p => p.id === currentId);
        if (prob) renderProblemContent(prob);
      } catch (_) {}
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  };

  window.jumpSprintSlot = function (idx) {
    if (!sprintItems[idx]) return;
    sprintIdx = idx;
    selectProblem(sprintItems[idx].id, sprintItems[idx].examNum);
  };

  window.exitPracticeSprint = function () {
    sprintItems = [];
    sprintIdx = 0;
    renderSprintBar();
  };

  function renderSprintBar() {
    const bar = document.getElementById('sprint-bar');
    if (!bar) return;
    if (!sprintItems.length) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    bar.classList.remove('hidden');
    let doneCnt = 0;
    const slotsHtml = sprintItems.map((it, i) => {
      const isCur = it.id === currentId && it.examNum === subExam;
      const isDone = solvedSet.has(it.id + '-' + it.examNum);
      if (isDone) doneCnt++;
      return `<button type="button" class="sprint-slot-btn ${isCur ? 'active' : (isDone ? 'done' : '')}" onclick="jumpSprintSlot(${i})">${isDone ? '✓ ' : ''}Câu ${i + 1} (Đề ${it.examNum})</button>`;
    }).join('');
    bar.innerHTML = `
      <div class="sprint-slots">
        <b>⚡ Đề luyện nhanh 4 câu (${doneCnt}/${sprintItems.length}):</b>
        ${slotsHtml}
      </div>
      <button type="button" class="btn-strip-action" onclick="exitPracticeSprint()">✕ Kết thúc phiên</button>
    `;
  }

  // ==========================================================================
  // STUDIO PROBLEM SELECTION, MOUNTING & SYNCHRONIZED STAGE WALKTHROUGH
  // ==========================================================================
  function isStage0ReadoutSpoilerText(txt, ans0, escAns) {
    if (!txt) return false;
    if (/Đáp số|Đáp án|Kết quả cuối|Nghiệm duy nhất/i.test(txt)) return true;
    if (ans0 && ans0.length >= 2 && escAns) {
      const re = new RegExp('(⇒|⟹|=|là|được|tổng|bằng|đúng)\\s*' + escAns + '(\\b|°|!|\\.)', 'i');
      if (re.test(txt)) return true;
    }
    return false;
  }

  function isStage0ButtonSpoilerText(bt, ans0, escAns) {
    if (!bt) return false;
    if (/Đáp án|Đáp số|Thắng!|nghiệm chuẩn/i.test(bt)) return true;
    if (ans0 && ans0.length >= 2 && escAns) {
      const re = new RegExp('(=|→|⇒|về|tới|đặt|gốc|chốt)[^a-zA-Z0-9]*' + escAns + '(\\b|°|!|\\))', 'i');
      if (re.test(bt)) return true;
    }
    return false;
  }

  function syncStage0ControlSpoilerGuard(prob) {
    const mount = document.getElementById('viz-mount');
    if (!mount || !prob) return;
    const subObj = getSubExamObj(prob);
    const activeObj = subObj || prob;
    const ans0 = String((activeObj.acceptedAnswers || [])[0] || '').trim();
    const escAns = ans0 ? ans0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';

    v24VizMutGuard = true;
    try {
      const allSliders = mount.querySelectorAll('input[type="range"]').length;
      const allSvgClicks = mount.querySelectorAll('[data-idx], [data-n], [data-v], [data-i], [data-bi], [data-nidx], [data-cell], .viz-drag-handle').length;
      const btns = Array.from(mount.querySelectorAll('button:not([data-v45-sim])'));

      btns.forEach(btn => {
        if (!btn.hasAttribute('data-v34-btn-checked')) {
          btn.setAttribute('data-v34-btn-checked', '1');
          const origTxt = (btn.textContent || '').trim();
          if (isStage0ButtonSpoilerText(origTxt, ans0, escAns)) {
            btn.setAttribute('data-v34-ans-btn', '1');
            btn.setAttribute('data-v34-orig-html', btn.innerHTML);
          }
        }
      });

      const spoilerBtns = btns.filter(b => b.getAttribute('data-v34-ans-btn') === '1');
      const nonSpoilerControlCount = allSliders + allSvgClicks + (btns.length - spoilerBtns.length);

      spoilerBtns.forEach((btn, idx) => {
        const origHtml = btn.getAttribute('data-v34-orig-html') || btn.innerHTML;
        if (currentStage < 3) {
          if (nonSpoilerControlCount === 0 && idx === 0) {
            btn.classList.remove('hidden');
            btn.disabled = false;
            btn.textContent = '⚡ Thử cấu hình đặc biệt';
          } else {
            btn.classList.add('hidden');
            btn.disabled = true;
            btn.textContent = '🔒 Mở ở Bước 3';
          }
        } else {
          btn.classList.remove('hidden');
          btn.disabled = false;
          if (btn.innerHTML !== origHtml) btn.innerHTML = origHtml;
        }
      });

      mount.querySelectorAll('.readout-box').forEach(rb => {
        const curTxt = (rb.textContent || '').trim();
        const isMaskedMsg = curTxt.indexOf('Chế độ tự khám phá') !== -1;
        if (!isMaskedMsg) {
          rb.setAttribute('data-v34-orig-readout', rb.innerHTML);
        }
        if (currentStage < 3) {
          if (!isMaskedMsg && isStage0ReadoutSpoilerText(curTxt, ans0, escAns)) {
            rb.setAttribute('data-v34-masked', '1');
            rb.innerHTML = '🧭 <b>Chế độ tự khám phá:</b> Kéo thanh trượt hoặc thao tác trên mô hình để quan sát sự biến thiên và tự dự đoán kết quả trước khi mở lời giải.';
          }
        } else if (isMaskedMsg && rb.hasAttribute('data-v34-orig-readout')) {
          rb.innerHTML = rb.getAttribute('data-v34-orig-readout');
        }
      });
    } finally {
      releaseVizMutGuardMicrotask();
    }
  }

  function mountCurrentExamVisualizer(prob) {
    const vizMountEl = document.getElementById('viz-mount');
    const nextKey = prob.id + '-' + subExam;
    if (activeVizKey !== nextKey || !vizMountEl || vizMountEl.children.length === 0) {
      activeVizKey = nextKey;
      window.mountVisualizer(prob.vizId, vizMountEl, subExam, prob);
      if (sketchOpen) {
        window.clearSketchCanvas();
        setTimeout(() => resizeSketchCanvas(false), 30);
      }
    } else if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(0);
    }
    syncStage0ControlSpoilerGuard(prob);
  }

  window.resetCurrentVisualizer = function () {
    stopWalkthroughTimer();
    stopAllSliderSweeps();
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    activeVizKey = '';
    vizZoomPct = 100;
    mountCurrentExamVisualizer(prob);
    if (currentStage > 0 && typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(currentStage);
    }
    syncStage0ControlSpoilerGuard(prob);
    syncStepperUI(prob);
    enhanceMathAndSvgLinks();
    triggerControlledVizStageAnim();
  };

  window.previewVizStageFromProofStep = function (stNum, btnEl) {
    stopWalkthroughTimer();
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const st = Math.max(0, Math.min(4, parseInt(stNum, 10) || 1));
    if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(st);
    }
    const curSvg = document.querySelector('#viz-mount svg');
    if (curSvg) {
      v24VizMutGuard = true;
      try { syncSvgStageProgressHud(curSvg, st); } finally { releaseVizMutGuardMicrotask(); }
    }
    const pillsEl = document.getElementById('viz-stage-pills');
    if (pillsEl) {
      pillsEl.innerHTML = STAGE_PILL_LABELS.map((lbl, idx) => {
        const cls = idx === st ? 'stage-pill active' : (idx < st ? 'stage-pill done' : 'stage-pill');
        const ttl = STAGE_PILL_TITLES[idx] || '';
        return `<button type="button" class="${cls}" title="${ttl}" onclick="setWalkthroughStage(${idx})">${lbl}</button>`;
      }).join('');
    }
    const progFill = document.getElementById('viz-progress-fill');
    if (progFill) {
      const pcts = [8, 28, 52, 76, 100];
      progFill.style.width = (pcts[st] || 8) + '%';
    }
    const capEl = document.getElementById('viz-stage-caption');
    if (capEl) {
      let arr = VIZ_STAGE_CAPTIONS[prob.vizId] || (window.VIZ_STAGE_CAPTIONS_EXT && window.VIZ_STAGE_CAPTIONS_EXT[prob.vizId]);
      if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
        const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
        if (vMeta && vMeta.caps) arr = vMeta.caps;
      }
      capEl.innerHTML = (arr && arr[st])
        ? arr[st]
        : `<b>Bước ${st}/4:</b> Quan sát sự thay đổi tương ứng trên mô hình trực quan.`;
    }
    document.querySelectorAll('#sol-body .sol-step-card.viz-synced-step').forEach(el => el.classList.remove('viz-synced-step'));
    document.querySelectorAll('#sol-body .sol-step-viz-sync-btn.active').forEach(el => el.classList.remove('active'));
    if (btnEl) {
      btnEl.classList.add('active');
      const card = btnEl.closest('.sol-step-card');
      if (card) card.classList.add('viz-synced-step');
    }
    enhanceMathAndSvgLinks();
    triggerControlledVizStageAnim();
    if (window.innerWidth < 1100 && !mobileVizPinned) {
      const vCard = document.getElementById('viz-studio-card');
      if (vCard) vCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  window.selectProblem = function (id, examNum) {
    const prob = problems.find(p => p.id === id);
    if (!prob) return;
    stopWalkthroughTimer();
    stopAllSliderSweeps();
    currentId = id;
    subExam = examNum || 1;
    hintOpen = false;
    hintUnlocked = 1;
    activeHintViewTier = 1;
    activeSolIdx = 0;
    activeSolPane = 'idea';
    problemCollapsed = false;
    formulaDrawerOpen = false;
    proofChunksShown = 2;
    currentStage = 0;

    if (gradeFilter !== 'all' && String(prob.grade) !== gradeFilter) {
      gradeFilter = String(prob.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
    }
    if (domainFilter !== 'all' && prob.domain !== domainFilter) domainFilter = 'all';
    if (traditionFilter !== 'all' && !(Array.isArray(prob.traditions) && prob.traditions.includes(traditionFilter))) {
      traditionFilter = 'all';
    }
    try {
      if (window.history && window.history.replaceState && location.protocol !== 'about:') {
        window.history.replaceState(null, '', '#bai-' + id);
      }
    } catch (_) {}

    saveSessionBookmark();
    renderStrip();
    renderStudioContextBar(prob);
    mountCurrentExamVisualizer(prob);
    renderProblemContent(prob);
    syncStepperUI(prob);
    syncScratchpadContent();
    enhanceMathAndSvgLinks();
  };

  window.switchSubExam = function (num) {
    stopWalkthroughTimer();
    stopAllSliderSweeps();
    subExam = num;
    hintOpen = false;
    hintUnlocked = 1;
    activeHintViewTier = 1;
    activeSolIdx = 0;
    activeSolPane = 'idea';
    problemCollapsed = false;
    formulaDrawerOpen = false;
    proofChunksShown = 2;
    currentStage = 0;
    const prob = problems.find(p => p.id === currentId);
    if (prob) {
      saveSessionBookmark();
      renderStudioContextBar(prob);
      mountCurrentExamVisualizer(prob);
      renderProblemContent(prob);
      syncStepperUI(prob);
      syncScratchpadContent();
      enhanceMathAndSvgLinks();
    }
  };

  window.openVariantAndScroll = function (num, targetStage) {
    window.switchSubExam(num);
    if (typeof targetStage === 'number' && targetStage > 0) {
      applyStage(targetStage);
    }
    const ws = document.getElementById('workspace-top');
    if (ws && typeof ws.scrollIntoView === 'function') {
      ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.startOrAdvanceGuidedStep = function () {
    stopWalkthroughTimer();
    if (currentStage < 4) {
      applyStage(currentStage + 1);
    } else {
      applyStage(0);
    }
  };

  window.toggleFullOrResetSolutions = function () {
    stopWalkthroughTimer();
    if (currentStage < 4) {
      viewedSolByExam[currentExamKey()] = true;
      activeSolIdx = 'all';
      applyStage(4, 'proof');
    } else {
      activeSolIdx = 0;
      applyStage(0);
    }
  };
  window.toggleShowSolutions = window.toggleFullOrResetSolutions;

  function syncSolutionSubPanes() {
    ['idea', 'proof', 'formula', 'trap', 'variants'].forEach(k => {
      const pane = document.getElementById('spane-' + k);
      if (pane) pane.classList.toggle('hidden', k !== activeSolPane);
    });
    document.querySelectorAll('[data-spane]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-spane') === activeSolPane);
    });
    const showFullExtras = (activeSolPane === 'proof' && currentStage >= 3);
    const trapBr = document.getElementById('proof-trap-bridge');
    const extBr = document.getElementById('proof-extension-bridge');
    if (trapBr) trapBr.classList.toggle('hidden', !showFullExtras);
    if (extBr) extBr.classList.toggle('hidden', !showFullExtras);
  }

  window.setSolutionPane = function (paneName) {
    const valid = ['idea', 'proof', 'formula', 'trap', 'variants'];
    const nextPane = valid.includes(paneName) ? paneName : 'proof';
    if (nextPane === 'proof' && currentStage < 2) {
      applyStage(2, 'proof');
      return;
    }
    if (nextPane === 'trap' && currentStage < 3) {
      applyStage(3, 'trap');
      return;
    }
    if (currentStage === 0) {
      applyStage(1, nextPane);
      return;
    }
    activeSolPane = nextPane;
    syncSolutionSubPanes();
  };

  function triggerControlledVizStageAnim() {
    const mountEl = document.getElementById('viz-mount');
    if (!mountEl) return;
    mountEl.classList.remove('viz-stage-anim');
    void mountEl.offsetWidth;
    mountEl.classList.add('viz-stage-anim');
    setTimeout(() => mountEl.classList.remove('viz-stage-anim'), 260);
  }

  function applyStage(st, forcedPane) {
    const clamped = Math.max(0, Math.min(4, st));
    const changed = clamped !== currentStage;
    currentStage = clamped;
    if (clamped >= 2 && !solvedSet.has(currentExamKey())) {
      viewedSolByExam[currentExamKey()] = true;
    }
    if (clamped <= 2) {
      proofChunksShown = 2;
    } else {
      proofChunksShown = 99;
    }

    if (forcedPane) {
      activeSolPane = forcedPane;
    } else if (clamped === 1) {
      activeSolPane = 'idea';
    } else if (clamped === 2) {
      activeSolPane = 'proof';
      activeSolIdx = 0;
    } else if (clamped >= 3) {
      if (activeSolPane === 'idea') activeSolPane = 'proof';
      if (clamped === 4) activeSolIdx = 'all';
    }

    const prob = problems.find(p => p.id === currentId);
    if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
      window.VIZ_ACTIVE_SET_STAGE(currentStage);
    }
    if (prob) syncStage0ControlSpoilerGuard(prob);
    const curSvg = document.querySelector('#viz-mount svg');
    if (curSvg) {
      v24VizMutGuard = true;
      try { syncSvgStageProgressHud(curSvg); } finally { releaseVizMutGuardMicrotask(); }
    }
    if (changed) triggerControlledVizStageAnim();
    if (prob) {
      updateStageVisibility(prob);
      syncStepperUI(prob);
      enhanceMathAndSvgLinks();
      highlightSyncedProofStepCard(currentStage);
    }
  }

  window.setWalkthroughStage = function (st) {
    stopWalkthroughTimer();
    applyStage(st);
  };

  window.stepWalkthrough = function (delta) {
    stopWalkthroughTimer();
    if (delta > 0 && currentStage >= 4) {
      applyStage(0);
    } else {
      applyStage(currentStage + delta);
    }
  };

  window.toggleSlowWalkthrough = function () {
    if (walkthroughTimer) {
      stopWalkthroughTimer();
      return;
    }
    if (currentStage >= 4) {
      applyStage(0);
    }
    const autoBtn = document.getElementById('btn-viz-auto');
    if (autoBtn) autoBtn.textContent = '⏸';
    walkthroughTimer = setInterval(() => {
      if (currentStage < 4) {
        applyStage(currentStage + 1);
        if (currentStage >= 4) stopWalkthroughTimer();
      } else {
        stopWalkthroughTimer();
      }
    }, 3400);
  };

  function syncStepperUI(prob) {
    const pillsEl = document.getElementById('viz-stage-pills');
    if (pillsEl) {
      pillsEl.innerHTML = STAGE_PILL_LABELS.map((lbl, idx) => {
        const cls = idx === currentStage ? 'stage-pill active' : (idx < currentStage ? 'stage-pill done' : 'stage-pill');
        const ttl = STAGE_PILL_TITLES[idx] || '';
        return `<button type="button" class="${cls}" title="${ttl}" onclick="setWalkthroughStage(${idx})">${lbl}</button>`;
      }).join('');
    }

    const progFill = document.getElementById('viz-progress-fill');
    if (progFill) {
      const pcts = [8, 28, 52, 76, 100];
      progFill.style.width = (pcts[currentStage] || 8) + '%';
    }

    const prevVizBtn = document.getElementById('btn-viz-prev');
    const nextVizBtn = document.getElementById('btn-viz-next');
    const guideBtn = document.getElementById('btn-step-guide');
    if (prevVizBtn) {
      prevVizBtn.disabled = (currentStage <= 0);
      prevVizBtn.style.opacity = currentStage <= 0 ? '0.42' : '1';
    }
    if (nextVizBtn) {
      if (currentStage < 3) {
        nextVizBtn.textContent = `▶ Bước tiếp (${currentStage + 1}/4)`;
      } else if (currentStage === 3) {
        nextVizBtn.textContent = '🎯 Hiện Đáp án (4/4)';
      } else {
        nextVizBtn.textContent = '↺ Về Hình gốc';
      }
    }
    if (guideBtn) {
      guideBtn.textContent = currentStage === 0
        ? '▶ Từng bước'
        : (currentStage < 4 ? `▶ Bước ${currentStage + 1}/4` : '↺ Làm lại');
    }

    const capEl = document.getElementById('viz-stage-caption');
    if (capEl && prob) {
      let arr = VIZ_STAGE_CAPTIONS[prob.vizId] || (window.VIZ_STAGE_CAPTIONS_EXT && window.VIZ_STAGE_CAPTIONS_EXT[prob.vizId]);
      if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
        const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
        if (vMeta && vMeta.caps) arr = vMeta.caps;
      }
      capEl.innerHTML = (arr && arr[currentStage])
        ? arr[currentStage]
        : `<b>Bước ${currentStage}/4:</b> Quan sát sự thay đổi tương ứng trên mô hình trực quan.`;
    }
    syncVizInteractiveGuide(prob);
  }

  function syncVizInteractiveGuide(prob) {
    const guideEl = document.getElementById('viz-guide');
    if (!guideEl || !prob) return;
    const mount = document.getElementById('viz-mount');
    const sliders = mount ? mount.querySelectorAll('input[type="range"]').length : 0;
    const btns = mount ? mount.querySelectorAll('button:not(.hidden):not([data-v45-sim])').length : 0;
    const drags = mount ? mount.querySelectorAll('.viz-drag-handle').length : 0;
    const clickNodes = mount ? mount.querySelectorAll('[data-idx], [data-n], [data-v], [data-i], [data-bi], [data-nidx], [data-cell]').length : 0;

    const actions = [];
    if (drags > 0) actions.push('<b>Kéo trực tiếp điểm sáng</b> trên hình SVG');
    if (clickNodes > 0) actions.push('<b>Nhấp trực tiếp phần tử trên hình</b> để đổi trạng thái');
    if (sliders > 0) actions.push(`<b>Kéo ${sliders > 1 ? sliders + ' thanh trượt' : 'thanh trượt'}</b> hoặc bấm <b>▶ Quét</b> để chạy mô phỏng mượt 60fps`);
    if (btns > 0) actions.push('<b>Bấm nút kịch bản</b> dưới hình để thử nghiệm');
    actions.push('Rê chuột vào <b>nhãn trên hình ↔ ký hiệu trong bài</b> để đối chiếu hai chiều &amp; bật <b>✥ Tia dóng</b> để đo tọa độ');

    let customHtml = '';
    if (subExam === 1 && prob.vizGuideHtml) {
      customHtml = prob.vizGuideHtml;
    } else if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
      const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
      if (vMeta && vMeta.guide) customHtml = vMeta.guide;
    }
    if (!customHtml && mount) {
      const lblEl = mount.querySelector('.ctrl-label');
      const lblTxt = lblEl ? (lblEl.textContent || '').trim().replace(/:\s*$/, '') : '';
      if (lblTxt) {
        customHtml = `Thử thay đổi <b>${lblTxt}</b> hoặc bấm <b>▶ Quét</b> để kiểm nghiệm quy luật biến thiên qua 5 bước.`;
      }
    }
    const customNote = customHtml ? `<div style="margin-bottom:4px;">🔬 <b>Thí nghiệm Bài ${subExam}/4:</b> ${customHtml}</div>` : '';
    const kbdRow = `<div class="kbd-hint-strip"><span>⌨ Phím tắt: <span class="kbd-chip">←</span> <span class="kbd-chip">→</span> Đổi bước · <span class="kbd-chip">Space</span> Quét tham số · <span class="kbd-chip">R</span> Đặt lại · <span class="kbd-chip">H</span> Gợi ý · <span class="kbd-chip">C</span> Tra cứu</span></div>`;
    guideEl.innerHTML = `${customNote}<div>💡 <b>Tương tác:</b> ${actions.join(' • ')}.</div>${kbdRow}`;
    guideEl.classList.remove('hidden');
  }

  function getSubExamObj(prob) {
    if (subExam === 4 && prob.exam4) return prob.exam4;
    if (subExam === 3 && prob.exam3) return prob.exam3;
    if (subExam === 2 && prob.exam2) return prob.exam2;
    return null;
  }

  function renderVariantLadder(prob) {
    const box = document.getElementById('variant-ladder');
    if (!box || !prob) return;
    const nWays = (prob.solutions || []).length || 2;
    const tiers = [
      { num: 1, title: prob.shortTitle + ' — ' + prob.exam, twist: `Bài mẫu cốt lõi với ${nWays} cách giải độc lập & kiểm chứng chéo.` }
    ];
    if (prob.exam2) tiers.push({ num: 2, title: prob.exam2.title, twist: prob.exam2.twistSummary || 'Biến đổi tương tự.' });
    if (prob.exam3) tiers.push({ num: 3, title: prob.exam3.title, twist: prob.exam3.twistSummary || prob.exam3.exam });
    if (prob.exam4) tiers.push({ num: 4, title: prob.exam4.title, twist: prob.exam4.twistSummary || 'Thử thách nâng cao.' });

    box.innerHTML = `
      <div class="variant-ladder-grid">
        ${tiers.map(t => `
          <div class="variant-card">
            <div>
              <div style="font-size:12px;font-weight:850;color:var(--blue);margin-bottom:4px;">Bài ${t.num}/4</div>
              <div style="font-weight:800;font-size:13.5px;">${String(t.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '')}</div>
              <div style="font-size:12.2px;color:var(--muted);margin-top:4px;">${t.twist}</div>
            </div>
            <div>
              <button type="button" class="btn stepper-btn" onclick="openVariantAndScroll(${t.num}, 0)">Mở Bài ${t.num} →</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderNextTierStrip(prob) {
    const strip = document.getElementById('next-tier-strip');
    if (!strip || !prob) return;
    const nextNum = subExam < 4 ? subExam + 1 : 1;
    const nextMap = { 1: prob, 2: prob.exam2, 3: prob.exam3, 4: prob.exam4 };
    const nextObj = nextMap[nextNum];
    if (!nextObj) {
      strip.innerHTML = '';
      return;
    }
    const cleanNext = nextNum === 1
      ? prob.shortTitle
      : String(nextObj.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    strip.innerHTML = `
      <span>${subExam < 4 ? '🔥 <b>Bài luyện tiếp theo trong chuyên đề:</b>' : '↺ <b>Đã ở mức cuối chuyên đề:</b>'} Bài ${nextNum}/4 — ${cleanNext}</span>
      <button type="button" class="btn btn-amber stepper-btn" onclick="openVariantAndScroll(${nextNum}, 0)">Làm Bài ${nextNum} →</button>
    `;
  }

  function examDoneSymbol(key) {
    const st = masteryStatusOf(key);
    if (st === 'star') return ' ★';
    if (st === 'solved') return ' ✓';
    if (st === 'review') return ' ↺';
    return '';
  }

  function buildSymbolQuickGlossaryHtml(rawSample, openByDefault) {
    const txt = String(rawSample || '');
    const items = [];
    if (/\bmod\b|≡/i.test(txt)) {
      items.push('<li><b><code>a mod m</code> &amp; <code>A ≡ B (mod m)</code> (Số dư phép chia):</b> <code>a mod m</code> là <b>số dư khi chia <code>a</code> cho <code>m</code></b> (ví dụ <code>14 mod 3 = 2</code> vì <code>14 = 3×4 + 2</code>). Dấu 3 gạch <code>A ≡ B (mod m)</code> nghĩa là <code>A</code> và <code>B</code> có <b>cùng số dư khi chia cho <code>m</code></b>.</li>');
    }
    if (/⋮|\s∣\s/.test(txt)) {
      items.push('<li><b><code>A ⋮ m</code> / <code>m ∣ A</code> (Chia hết):</b> <code>A ⋮ m</code> đọc là "<code>A</code> chia hết cho <code>m</code>"; <code>m ∣ A</code> đọc là "<code>m</code> là ước của <code>A</code>".</li>');
    }
    if (/ƯCLN|BCNN/.test(txt)) {
      items.push('<li><b><code>ƯCLN(a, b)</code> &amp; <code>BCNN(a, b)</code>:</b> <code>ƯCLN</code> là số lớn nhất mà cả <code>a, b</code> cùng chia hết (bằng <code>1</code> gọi là hai số <i>nguyên tố cùng nhau</i>); <code>BCNN</code> là số dương nhỏ nhất chia hết cho cả <code>a</code> và <code>b</code>.</li>');
    }
    if (/∈/.test(txt)) {
      items.push('<li><b><code>x ∈ {a, b, ...}</code> (Thuộc tập hợp):</b> Đọc là "<code>x</code> nhận một trong các giá trị bên trong ngoặc nhọn <code>{...}</code>".</li>');
    }
    if (/[⌊⌋⌈⌉]/.test(txt)) {
      items.push('<li><b><code>⌊x⌋</code> (Phần nguyên dưới) &amp; <code>⌈x⌉</code> (Làm tròn lên):</b> <code>⌊7/3⌋ = ⌊2.33⌋ = 2</code> (chia lấy thương nguyên, bỏ phần dư); <code>⌈7/3⌉ = 3</code>.</li>');
    }
    if (/\d+!|\bn!\b|\bk!\b/.test(txt)) {
      items.push('<li><b><code>n!</code> (Giai thừa):</b> Tích tất cả các số tự nhiên từ <code>1</code> đến <code>n</code> (ví dụ <code>4! = 1 × 2 × 3 × 4 = 24</code>; quy ước <code>0! = 1</code>).</li>');
    }
    if (/⊕|\bXOR\b/i.test(txt)) {
      items.push('<li><b><code>A ⊕ B</code> (Phép XOR bit):</b> So sánh từng cột nhị phân — hai bit <b>khác nhau</b> cho ra <code>1</code>, hai bit <b>giống nhau</b> cho ra <code>0</code>.</li>');
    }
    if (/m-binom|\bC\(\d+,\s*\d+\)/.test(txt)) {
      items.push('<li><b>Tổ hợp <code>C(n, k)</code>:</b> Số cách chọn ra <code>k</code> phần tử (không tính thứ tự) từ <code>n</code> phần tử: <code>n(n−1)···(n−k+1) ÷ (1·2···k)</code>.</li>');
    }
    if (/Ω|\bkΩ\b/.test(txt)) {
      items.push('<li><b><code>Ω</code> (Ôm — Điện trở):</b> Đơn vị chuẩn SI của điện trở (<code>R = U / I</code>; <code>1 kΩ = 1000 Ω</code>).</li>');
    }
    if (/⇌|\bpH\b|mol\/L|\bM\b/.test(txt) && /⇌|\bpH\b|mol/.test(txt)) {
      items.push('<li><b><code>⇌</code> &amp; <code>M (mol/L)</code>:</b> Mũi tên hai chiều <code>⇌</code> chỉ phản ứng thuận nghịch đạt cân bằng động; <code>C<sub>M</sub> = n / V</code> (mol/L) là nồng độ mol dung dịch; <code>pH = −log₁₀[H⁺]</code>.</li>');
    }
    if (/\bcM\b|Hardy|2n\s*=|5'\s*→\s*3'/.test(txt)) {
      items.push('<li><b>Ký hiệu Di truyền &amp; Phân tử:</b> <code>2n</code> là bộ NST lưỡng bội; <code>1 cM = 1%</code> tần số hoán vị gen; chiều tổng hợp mạch axit nucleic mới luôn là <code>5\' → 3\'</code>.</li>');
    }
    if (!items.length) return '';
    return `
      <details ${openByDefault ? 'open' : ''} style="margin-top:9px;padding:8px 12px;border-radius:9px;background:var(--card);border:1px dashed var(--border-bright);font-size:13.3px;line-height:1.58;">
        <summary style="cursor:pointer;font-weight:800;color:var(--blue);">💡 Giải nghĩa nhanh ký hiệu &amp; đơn vị xuất hiện trong bài này</summary>
        <ul style="margin:6px 0 2px;padding-left:19px;">${items.join('')}</ul>
      </details>
    `;
  }

  function buildFormulaEncyclopediaCardHtml(prob, activeTier, mode) {
    if (!prob) return '';
    const enc = window.FORMULA_ENCYCLOPEDIA_V22 || {};
    const f = enc[prob.id];
    if (!f) return '';

    const shortCode = prob.code.split('•')[1] ? prob.code.split('•')[1].trim() : prob.code;
    const totalF = Object.keys(enc).length || problems.length;
    let rightActionHtml = '';
    if (mode === 'drawer') {
      rightActionHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-strip-action" onclick="openFormulaAtlasForGrade(${prob.grade})" title="Mở Bách khoa toàn bộ ${totalF} Công thức & Ứng dụng">📚 Bách khoa ${totalF} Công thức</button>
          <button type="button" class="btn-strip-action" onclick="toggleFormulaDrawer(false)">✕ Thu gọn</button>
        </div>
      `;
    } else if (mode === 'pane') {
      rightActionHtml = `
        <button type="button" class="btn-strip-action" onclick="openFormulaAtlasForGrade(${prob.grade})">📚 Bách khoa ${totalF} Công thức →</button>
      `;
    } else {
      rightActionHtml = `
        <button type="button" class="btn btn-primary stepper-btn" onclick="openProblemInStudio(${prob.id}, 1)">Luyện ${shortCode} →</button>
      `;
    }

    const tierRowsHtml = [1, 2, 3, 4].map(t => {
      const desc = (f.examFormulas && f.examFormulas[t]) || '';
      if (!desc) return '';
      const isAct = mode !== 'atlas' && t === activeTier;
      const btnAction = mode === 'atlas'
        ? `<button type="button" class="btn-strip-action" onclick="openProblemInStudio(${prob.id}, ${t})">Bài ${t} →</button>`
        : (isAct
          ? `<span class="badge badge-topic" style="white-space:nowrap;">Đang xem Bài ${t}</span>`
          : `<button type="button" class="btn-strip-action" onclick="switchSubExamKeepFormula(${t})">Sang Bài ${t}</button>`);
      return `
        <div class="formula-tier-item ${isAct ? 'active-tier' : ''}">
          <div>${desc}</div>
          <div style="flex-shrink:0;">${btnAction}</div>
        </div>
      `;
    }).join('');

    const deepTopic = (window.DEEP_PEDAGOGY_V32 || {})[prob.id] || {};
    const condBlock = deepTopic.theoryConditionsHtml
      ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-bright);"><b>📋 Điều kiện &amp; Quy tắc áp dụng chuẩn:</b><div style="margin-top:3px;">${deepTopic.theoryConditionsHtml}</div></div>`
      : '';
    const appBoostBlock = deepTopic.applicationsBoostHtml
      ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-bright);">${deepTopic.applicationsBoostHtml}</div>`
      : '';

    const cardCls = mode === 'atlas' ? 'formula-atlas-card' : 'formula-enc-wrap';
    return `
      <div class="${cardCls}">
        <div>
          <div class="formula-enc-head">
            <div>
              <div class="formula-enc-kicker">📐 ${prob.code} • ${prob.domainIcon || '①'} ${prob.domainShort || prob.topic} (${tradFlagsOf(prob)})</div>
              <h4 class="formula-enc-title">${f.name}</h4>
            </div>
            ${rightActionHtml}
          </div>
          <div class="math-block">${f.formulaHtml}</div>
          <div class="formula-symbols-note"><b>🔤 Giải nghĩa ký hiệu:</b> ${f.symbolsHtml}</div>
          <div class="formula-enc-grid">
            <div class="formula-enc-sec formula-enc-sec-op">
              <div class="formula-enc-sec-title">⚙️ Bản chất Lý thuyết &amp; Điều kiện Áp dụng</div>
              <div>${f.operationHtml}${condBlock}</div>
            </div>
            <div class="formula-enc-sec formula-enc-sec-app">
              <div class="formula-enc-sec-title">🌍 Ứng dụng Thực tiễn (Toán – Tin, Khoa học &amp; Đời sống)</div>
              <div>${f.applicationsHtml}${appBoostBlock}</div>
            </div>
          </div>
        </div>
        <div class="formula-tier-box">
          <div class="formula-tier-box-title">🧭 Bản đồ Lý thuyết &amp; Phép biến đổi qua 4 Bài Toán Phân Bậc (Không lộ đáp số)</div>
          <div class="formula-tier-list">${tierRowsHtml}</div>
        </div>
      </div>
    `;
  }

  window.toggleFormulaDrawer = function (force) {
    const dr = document.getElementById('formula-primer-drawer');
    const btn = document.getElementById('btn-formula-drawer');
    const prob = problems.find(p => p.id === currentId);
    if (!dr || !prob) return;
    formulaDrawerOpen = typeof force === 'boolean' ? force : !formulaDrawerOpen;
    dr.classList.toggle('hidden', !formulaDrawerOpen);
    if (btn) btn.classList.toggle('active', formulaDrawerOpen);
    if (formulaDrawerOpen) {
      dr.innerHTML = buildFormulaEncyclopediaCardHtml(prob, subExam, 'drawer');
      enhanceMathAndSvgLinks();
    }
  };

  window.switchSubExamKeepFormula = function (num) {
    const wasDrawer = formulaDrawerOpen;
    const prevStage = currentStage;
    const prevPane = activeSolPane;
    window.switchSubExam(num);
    if (wasDrawer) {
      window.toggleFormulaDrawer(true);
    } else if (prevStage > 0 && prevPane === 'formula') {
      applyStage(prevStage, 'formula');
    }
  };

  function renderProblemContent(prob) {
    const eBtns = [1, 2, 3, 4].map(n => document.getElementById('btn-exam-' + n));
    const labels = ['1·Mẫu', '2·Tương tự', '3·Vận dụng', '4·Nâng cao'];
    const fullTitles = [
      `Bài 1: Bài toán mẫu cốt lõi (${(prob.solutions || []).length || 2} cách giải độc lập)`,
      'Bài 2: Bài toán tương tự & biến đổi cấu trúc',
      'Bài 3: Bài toán vận dụng thực chiến',
      'Bài 4: Bài toán thử thách nâng cao'
    ];
    const objs = [prob, prob.exam2, prob.exam3, prob.exam4];
    eBtns.forEach((btn, i) => {
      if (!btn) return;
      const n = i + 1;
      if (!objs[i]) {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
        btn.textContent = labels[i] + examDoneSymbol(prob.id + '-' + n);
        btn.title = fullTitles[i];
        btn.className = 'hexam-tab ' + (subExam === n ? 'active' : '');
      }
    });

    syncProblemCollapseUI();

    const subObj = getSubExamObj(prob);
    const activeExamLabel = subObj ? subObj.exam : prob.exam;
    const starBoost = subExam === 4 ? 2 : (subObj ? 1 : 0);
    const diffStars = Math.min(5, prob.stars + starBoost);

    const hasFormula = Boolean((window.FORMULA_ENCYCLOPEDIA_V22 || {})[prob.id]);
    document.getElementById('p-badges').innerHTML = `
      <span class="meta-code-tag">${prob.code} · Bài ${subExam}/4</span>
      <span class="meta-sep">•</span>
      <span>${prob.domainShort || prob.topic} (${tradFlagsOf(prob)})</span>
      <span class="meta-sep">•</span>
      <span>${activeExamLabel}</span>
      <span class="meta-sep">•</span>
      <span class="meta-stars">${starsHtml(diffStars)}</span>
      ${hasFormula ? `<button type="button" id="btn-formula-drawer" class="formula-pill-trigger ${formulaDrawerOpen ? 'active' : ''}" onclick="toggleFormulaDrawer()" title="Xem giới thiệu công thức, bản chất phép tính & ứng dụng thực tế (không lộ đáp số)">📐 Công thức &amp; Ứng dụng</button>` : ''}
    `;

    const cleanTitle = !subObj
      ? (prob.shortTitle || prob.title)
      : String(subObj.title || '').replace(/^(?:Đề|Bài)\s*[1-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    document.getElementById('p-title').textContent = cleanTitle;
    document.getElementById('p-statement').innerHTML = formatEditorialProblemStatement(subObj ? subObj.statementHtml : prob.statementHtml);

    const fmtEl = document.getElementById('ans-format-hint');
    if (fmtEl) {
      fmtEl.innerHTML = buildAnswerFormatHintHtml(subObj || prob);
    }

    const activeObj = subObj || prob;
    const inp = document.getElementById('ans-input');
    inp.value = '';
    inp.classList.remove('input-shake', 'input-correct');
    const unitStr = (activeObj && activeObj.answerUnit) ? String(activeObj.answerUnit).trim() : '';
    inp.classList.toggle('has-unit-pill', Boolean(unitStr));
    let unitEl = document.getElementById('ans-unit-pill');
    if (unitStr) {
      if (!unitEl && inp.parentElement) {
        unitEl = document.createElement('span');
        unitEl.id = 'ans-unit-pill';
        unitEl.className = 'ans-unit-pill';
        inp.parentElement.appendChild(unitEl);
      }
      if (unitEl) {
        unitEl.textContent = unitStr;
        unitEl.classList.remove('hidden');
      }
    } else if (unitEl) {
      unitEl.classList.add('hidden');
      unitEl.textContent = '';
    }
    const rawPh = (subObj ? subObj.answerPlaceholder : prob.answerPlaceholder) || (unitStr ? `Nhập kết quả (đơn vị ${unitStr})...` : 'Nhập đáp số của bạn...');
    inp.placeholder = rawPh.length > 36 ? 'Nhập đáp số rồi bấm Chấm bài...' : rawPh;

    const fb = document.getElementById('ans-feedback');
    fb.className = 'feedback-msg hidden';
    fb.innerHTML = '';

    const hb = document.getElementById('hint-box');
    hb.classList.toggle('hidden', !hintOpen);
    renderHintBox(prob);

    const fDrawer = document.getElementById('formula-primer-drawer');
    if (fDrawer) {
      fDrawer.classList.toggle('hidden', !formulaDrawerOpen);
      fDrawer.innerHTML = formulaDrawerOpen ? buildFormulaEncyclopediaCardHtml(prob, subExam, 'drawer') : '';
    }

    const glossarySample = subObj
      ? [subObj.thinkingHtml, subObj.solutionHtml, subObj.secondWayHtml].join(' ')
      : [prob.thinkingHtml, (prob.solutions || []).map(s => s.bodyHtml).join(' ')].join(' ');
    const glossaryBoxOpen = buildSymbolQuickGlossaryHtml(glossarySample, true);
    const glossaryBoxCompact = buildSymbolQuickGlossaryHtml(glossarySample, false);

    const fEnc = (window.FORMULA_ENCYCLOPEDIA_V22 || {})[prob.id];
    const deepTopic = (window.DEEP_PEDAGOGY_V32 || {})[prob.id] || {};
    const deepProb = (deepTopic.problems && deepTopic.problems[subExam]) || {};

    const calloutEl = document.getElementById('exam-formula-callout');
    if (calloutEl) {
      if (fEnc && fEnc.examFormulas && fEnc.examFormulas[subExam]) {
        calloutEl.classList.remove('hidden');
        calloutEl.innerHTML = `
          <div class="exam-formula-callout-top">
            <div class="sol-major-title-wrap">
              <span class="major-sec-badge badge-sec-2">MỤC 2</span>
              <span class="exam-formula-tag" title="${String(fEnc.name || '').replace(/"/g, '&quot;')}">Lý Thuyết Nền Tảng &amp; Quy Tắc Áp Dụng — Bài ${subExam}/4</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-strip-action" onclick="setSolutionPane('formula')">📐 Toàn bộ 4 bài trong chuyên đề →</button>
            </div>
          </div>
          <div class="theory-master-sheet">
            <div class="theory-theorem-name">📐 ${fEnc.name}</div>
            <div class="math-block">${fEnc.formulaHtml}</div>
            <div class="theory-row-box"><b>🔤 Giải nghĩa ký hiệu:</b> ${fEnc.symbolsHtml}</div>
            <div class="theory-row-box"><b>⚙️ Bản chất lý thuyết (Vì sao đúng?):</b> ${fEnc.operationHtml}</div>
            ${deepTopic.theoryConditionsHtml ? `<div class="theory-row-box"><b>📋 Điều kiện &amp; Quy tắc áp dụng chuẩn:</b> ${deepTopic.theoryConditionsHtml}</div>` : ''}
            <div class="theory-specific-apply">
              <div class="theory-specific-head">🎯 CỤ THỂ HÓA LÝ THUYẾT VÀO BÀI TOÁN NÀY (BÀI ${subExam}/4)</div>
              <div>${fEnc.examFormulas[subExam]}</div>
              ${deepProb.theoryApplyHtml ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--border-bright);">${deepProb.theoryApplyHtml}</div>` : ''}
            </div>
          </div>
          ${glossaryBoxCompact}
        `;
      } else {
        calloutEl.classList.add('hidden');
        calloutEl.innerHTML = '';
      }
    }

    const fBox = document.getElementById('formula-encyclopedia-box');
    if (fBox) {
      fBox.innerHTML = buildFormulaEncyclopediaCardHtml(prob, subExam, 'pane');
    }

    let vizHeadingText = prob.vizTitle;
    if (subExam >= 2 && window.VARIANT_STAGE_CAPTIONS) {
      const vMeta = window.VARIANT_STAGE_CAPTIONS[prob.id + '-' + subExam];
      if (vMeta && vMeta.title) vizHeadingText = vMeta.title;
    }
    document.getElementById('viz-heading').textContent = vizHeadingText;
    document.getElementById('viz-code-badge').textContent = `· ${prob.code.replace(/\s*•\s*/g, '·')}·B${subExam}/4`;

    const thinkEl = document.getElementById('thinking-box');
    const trapEl = document.getElementById('trap-box');
    const mindsetEl = document.getElementById('mindset-box');
    const primerBridgeEl = document.getElementById('proof-primer-bridge');
    const trapBridgeEl = document.getElementById('proof-trap-bridge');
    const extBridgeEl = document.getElementById('proof-extension-bridge');

    const howToThinkBlock = deepProb.howToThinkHtml
      ? `
        <div class="deep-pedagogy-subcard deep-think-card">
          <div class="deep-pedagogy-subhead">🧭 DẤU HIỆU NHẬN DIỆN &amp; CÁCH TƯ DUY THÁO GỠ ĐIỂM NGHẼN</div>
          <div class="deep-pedagogy-subbody">${deepProb.howToThinkHtml}</div>
        </div>
      `
      : '';

    const fullAppsHtml = (fEnc && fEnc.applicationsHtml ? fEnc.applicationsHtml : '') +
      (deepTopic.applicationsBoostHtml ? `<div style="margin-top:7px;padding-top:7px;border-top:1px dashed var(--border-bright);">${deepTopic.applicationsBoostHtml}</div>` : '');

    const extAnswerDrawer = deepProb.extensionAnswerHtml
      ? `
        <details class="ext-solution-drawer">
          <summary class="ext-solution-summary">
            <span>🔓 Xem hướng dẫn giải &amp; đáp số kiểm chứng bài toán mở rộng</span>
            <span>▾</span>
          </summary>
          <div class="ext-solution-body">${deepProb.extensionAnswerHtml}</div>
        </details>
      `
      : '';
    const fullExtHtml = (deepProb.extensionHtml ? `<div>${deepProb.extensionHtml}${extAnswerDrawer}</div>` : '') +
      (prob.mindsetHtml ? `<div style="${deepProb.extensionHtml ? 'margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-bright);' : ''}">${prob.mindsetHtml}</div>` : '');

    if (!subObj) {
      const formattedThink = prob.thinkingHtml ? formatThinkingBoxHtml(prob.thinkingHtml) : prob.hintHtml;
      thinkEl.innerHTML = (prob.thinkingHtml
        ? `<div class="thinking-title">Phân tích Cách Tư Duy &amp; Điểm Mở Khóa Bài Toán</div>${formattedThink}${howToThinkBlock}`
        : `<div class="thinking-title">Gợi mở Ý tưởng cốt lõi</div>${prob.hintHtml}${howToThinkBlock}`) + glossaryBoxOpen;
      if (primerBridgeEl) {
        primerBridgeEl.innerHTML = buildProofPrimerBridgeHtml(formattedThink + howToThinkBlock, '');
      }
      trapEl.innerHTML = prob.trapHtml;
      document.getElementById('final-ans').innerHTML = buildDetailedFinalAnswerHtml(prob, null, 1);
      mindsetEl.innerHTML = `
        <div class="mindset-title">Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa Bài Toán</div>
        ${fullAppsHtml ? `<div class="deep-pedagogy-subcard deep-app-card"><div class="deep-pedagogy-subhead">🌍 ỨNG DỤNG THỰC TIỄN &amp; LIÊN MÔN</div><div class="deep-pedagogy-subbody">${fullAppsHtml}</div></div>` : ''}
        <div class="deep-pedagogy-subcard deep-ext-card"><div class="deep-pedagogy-subhead">🚀 TỔNG QUÁT HÓA &amp; BÀI TOÁN MỞ RỘNG</div><div class="deep-pedagogy-subbody">${fullExtHtml || '<p style="margin:0;">Hãy chuyển sang Bài 2, 3, 4 trên thanh tiêu đề để rèn khả năng thích ứng khi bài toán biến đổi cấu trúc.</p>'}</div></div>
      `;
    } else {
      const labelIdx = subExam === 4
        ? 'Bài 4 (Thử thách nâng cao)'
        : (subExam === 3 ? 'Bài 3 (Vận dụng thực chiến)' : 'Bài 2 (Bài tương tự & biến đổi)');
      const twistNote = subObj.twistSummary
        ? `<p style="margin:0 0 8px;"><b>Điểm phát triển từ Bài mẫu:</b> ${subObj.twistSummary}</p>`
        : `<p style="margin:0 0 8px;">Bài toán <b>${subObj.exam}</b> phát triển từ cấu trúc nền của <b>${prob.topic}</b>.</p>`;
      let strategyBody = '';
      if (subObj.thinkingHtml) {
        strategyBody = formatThinkingBoxHtml(subObj.thinkingHtml);
      } else if (Array.isArray(subObj.hints) && subObj.hints.length >= 2) {
        strategyBody = `<ol class="thinking-roadmap"><li><b>Định hướng:</b> ${subObj.hints[0]}</li><li><b>Chìa khóa:</b> ${subObj.hints[1]}</li></ol>`;
      } else {
        strategyBody = `<div>${subObj.hintHtml || prob.hintHtml}</div>`;
      }
      thinkEl.innerHTML = `<div class="thinking-title">Phân Tích Cách Tư Duy — ${labelIdx}</div>${twistNote}${strategyBody}${howToThinkBlock}${glossaryBoxOpen}`;
      if (primerBridgeEl) {
        primerBridgeEl.innerHTML = buildProofPrimerBridgeHtml(strategyBody + howToThinkBlock, twistNote);
      }
      trapEl.innerHTML = subObj.altMethodAndTrapHtml || prob.trapHtml;
      document.getElementById('final-ans').innerHTML = buildDetailedFinalAnswerHtml(prob, subObj, subExam);
      mindsetEl.innerHTML = `
        <div class="mindset-title">Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa — ${labelIdx}</div>
        ${twistNote}
        ${fullAppsHtml ? `<div class="deep-pedagogy-subcard deep-app-card"><div class="deep-pedagogy-subhead">🌍 ỨNG DỤNG THỰC TIỄN &amp; LIÊN MÔN</div><div class="deep-pedagogy-subbody">${fullAppsHtml}</div></div>` : ''}
        <div class="deep-pedagogy-subcard deep-ext-card"><div class="deep-pedagogy-subhead">🚀 TỔNG QUÁT HÓA &amp; BÀI TOÁN MỞ RỘNG TỪ BÀI NÀY</div><div class="deep-pedagogy-subbody">${fullExtHtml}</div></div>
      `;
    }

    const activeTrapHtml = subObj ? (subObj.altMethodAndTrapHtml || prob.trapHtml) : prob.trapHtml;
    if (trapBridgeEl) {
      trapBridgeEl.innerHTML = `
        <div class="proof-extra-head">
          <span class="major-sec-badge badge-sec-5">MỤC 5</span>
          <span class="major-sec-heading-text">Sai Lầm Thường Gặp &amp; Bẫy Cần Tránh — Bài ${subExam}/4</span>
        </div>
        <div class="trap-box" style="margin:0;">${activeTrapHtml}</div>
      `;
    }
    if (extBridgeEl) {
      extBridgeEl.innerHTML = `
        <div class="proof-extra-head">
          <span class="major-sec-badge badge-sec-6">MỤC 6</span>
          <span class="major-sec-heading-text">Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa Bài Toán</span>
        </div>
        <div class="proof-ext-grid">
          ${fullAppsHtml ? `
            <div class="deep-pedagogy-subcard deep-app-card">
              <div class="deep-pedagogy-subhead">🌍 ỨNG DỤNG THỰC TIỄN (TOÁN – TIN • KHOA HỌC • ĐỜI SỐNG)</div>
              <div class="deep-pedagogy-subbody">${fullAppsHtml}</div>
            </div>
          ` : ''}
          <div class="deep-pedagogy-subcard deep-ext-card">
            <div class="deep-pedagogy-subhead">🚀 MỞ RỘNG, TỔNG QUÁT HÓA &amp; BÀI TOÁN TỰ LUYỆN NÂNG CAO (BÀI ${subExam}/4)</div>
            <div class="deep-pedagogy-subbody">${fullExtHtml}</div>
          </div>
        </div>
      `;
    }

    renderVariantLadder(prob);
    renderNextTierStrip(prob);
    updateStageVisibility(prob);

    const idx = problems.findIndex(p => p.id === prob.id);
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    prevBtn.disabled = (idx <= 0);
    prevBtn.style.opacity = idx <= 0 ? '0.4' : '1';
    nextBtn.disabled = (idx >= problems.length - 1);
    nextBtn.style.opacity = idx >= problems.length - 1 ? '0.4' : '1';
    if (idx < problems.length - 1) {
      const nxt = problems[idx + 1];
      nextBtn.textContent = (nxt.grade !== prob.grade) ? `Sang ${levelPill(nxt.grade)} →` : 'CĐ tiếp →';
    } else {
      nextBtn.textContent = 'CĐ cuối';
    }
    if (typeof window.syncParametricDrillForProblem === 'function') {
      window.syncParametricDrillForProblem(prob.id);
    }
  }

  function sanitizeStatementMarkup(rawHtml) {
    if (!rawHtml) return '';
    let s = String(rawHtml);
    // 1. Strip redundant standalone meta-bracket headers <p><b>[Đề chính thức...]:</b></p>
    s = s.replace(/<p>\s*<(?:b|strong)>\s*\[[^\]]+\]\s*:?\s*<\/(?:b|strong)>\s*:?\s*<\/p>/gi, '');
    // 2. Strip inline leading meta-bracket tags [Đề ...]: / [Thử thách ...]: / [Chuyên đề ...]:
    s = s.replace(/<(?:b|strong)>\s*\[(?:Đề|Thử thách|Biến đổi|Bài toán|Chuyên đề)[^\]]*\]\s*:?\s*<\/(?:b|strong)>\s*:?\s*(?:<br\s*\/?>\s*)?/gi, '');
    s = s.replace(/\[(?:Đề|Thử thách|Biến đổi|Bài toán|Chuyên đề)[^\]]*\]\s*:?\s*(?:<br\s*\/?>\s*)?/gi, '');
    // 3. Upgrade inline raw slash fractions inside <code>...</code> to vertical textbook .m-frac
    s = s.replace(/<code>\s*\{(\d+)\s*\/\s*(\d+)\}\s*<\/code>/g,
      '{<span class="m-frac"><span class="num">$1</span><span class="den">$2</span></span>}');
    s = s.replace(/<code>\s*(-?\d+)\s*\/\s*(\d+)\s*<\/code>/g,
      '<span class="m-frac"><span class="num">$1</span><span class="den">$2</span></span>');
    s = s.replace(/<code>\s*([A-Z]{1,3})\s*\/\s*([A-Z]{1,3})\s*=\s*(-?\d+)\s*\/\s*(\d+)\s*<\/code>/g,
      '<span class="m-frac"><span class="num"><code>$1</code></span><span class="den"><code>$2</code></span></span> = <span class="m-frac"><span class="num">$3</span><span class="den">$4</span></span>');
    return s.trim();
  }

  function cleanVizHeadingSpoiler(rawTitle, acceptedAnswers) {
    let t = String(rawTitle || '').trim();
    if (!t) return 'Mô Hình Trực Quan Tương Tác';
    const ans0 = String((acceptedAnswers || [])[0] || '').trim();
    const escAns = ans0 ? ans0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';

    // 1. Strip trailing parenthetical spoiler "(... = ans ...)" before arrow/colon splits so clock times like "4:00" remain intact
    if (escAns) {
      const parenAnsRe = new RegExp(`\\s*\\([^()]*\\b${escAns}(?:\\b|°|!|cm|m|dm|km|giờ|phút|\\))[^()]*\\)\\s*$`, 'i');
      const candP = t.replace(parenAnsRe, '').trim();
      if (candP.length >= 12) t = candP;
    }

    // 2. Strip trailing arrow consequence "⇒ ..." or "→ ..."
    if (/[⇒→]/.test(t)) {
      const idx = t.search(/\s*[⇒→]/);
      if (idx >= 12) {
        t = t.slice(0, idx).trim();
      } else {
        t = t.replace(/[⇒→]/g, '—').trim();
      }
    }

    // 3. Strip trailing ": <conclusion containing answer>" or "— <conclusion containing answer>" (requiring whitespace after colon so "4:00" is untouched)
    if (escAns) {
      const ansTailColonRe = new RegExp(`\\s*(?::\\s+|[—–-]\\s*)[^:—–-]*\\b${escAns}(\\b|°|!|cm|m|dm|km|giờ|phút|$).*$`, 'i');
      const candidate = t.replace(ansTailColonRe, '').trim();
      if (candidate.length >= 14) t = candidate;
    }

    // 4. Strip trailing "= <ans> [unit]!"
    if (escAns) {
      const eqAnsRe = new RegExp(`\\s*(=|là|được)\\s*${escAns}(?:\\s*(?:cm²|cm|m²|m|dm|km|ft²|ft|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°|que|ô|số|viên|cặp|bộ|hình|nghiệm))?\\s*[!)]*\\s*$`, 'i');
      const cand2 = t.replace(eqAnsRe, '').trim();
      if (cand2.length >= 12) t = cand2;
    }

    const genericTailEq = /\s*=\s*\d+\s*(?:cm²|cm|m|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°)\s*!?\s*$/i;
    if (genericTailEq.test(t)) {
      const cand3 = t.replace(genericTailEq, '').trim();
      if (cand3.length >= 12) t = cand3;
    }
    t = t.replace(/\s*=\s*-?\d+(?:\/\d+)?\s*!\s*$/, '').trim();
    if ((t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length) {
      t = t.replace(/\s*\([^()]*$/, '').trim();
    }
    t = t.replace(/[\s:—–\-,;]+$/, '').replace(/!+$/, '').trim();

    if (escAns && ans0.length >= 2) {
      const checkRe = new RegExp('(=|→|⇒|là|được)\\s*' + escAns + '(\\b|°|!|$)', 'i');
      if (checkRe.test(t)) {
        t = t.replace(new RegExp('\\s*(=|là|được)\\s*' + escAns + '[^,;:)]*', 'gi'), '').replace(/[\s:—–\-,;]+$/, '').trim();
      }
    }
    if (/(⇒|→|=\s*\d+\s*(cm|m|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°)?\s*(!|\))?$)/i.test(t)) {
      t = t.replace(/\s*=\s*\d+\s*(cm|m|giờ|phút|tủ|cách|vòng|lần|điểm|độ|°)?\s*(!|\))?$/i, '').replace(/[⇒→]/g, '·').trim();
    }
    return t;
  }

  function sanitizeAllStatementsAndVizTitlesAtBoot() {
    const vCap = window.VARIANT_STAGE_CAPTIONS || {};
    const eCap = window.VIZ_STAGE_CAPTIONS_EXT || {};
    const normCapArr = (arr) => Array.isArray(arr)
      ? arr.map(c => String(c || '').replace(/(^|[^\p{L}])Đề\s*([1-4])\b/gu, '$1Bài $2'))
      : arr;

    Object.keys(VIZ_STAGE_CAPTIONS).forEach(k => {
      VIZ_STAGE_CAPTIONS[k] = normCapArr(VIZ_STAGE_CAPTIONS[k]);
    });
    Object.keys(eCap).forEach(k => {
      eCap[k] = normCapArr(eCap[k]);
    });

    problems.forEach(p => {
      p.statementHtml = sanitizeStatementMarkup(p.statementHtml);
      p.vizTitle = cleanVizHeadingSpoiler(p.vizTitle, p.acceptedAnswers);
      [2, 3, 4].forEach(ex => {
        const sub = p['exam' + ex];
        if (!sub) return;
        sub.statementHtml = sanitizeStatementMarkup(sub.statementHtml);
        const vk = p.id + '-' + ex;
        if (vCap[vk]) {
          if (vCap[vk].title) {
            vCap[vk].title = cleanVizHeadingSpoiler(vCap[vk].title, sub.acceptedAnswers);
          }
          if (vCap[vk].caps) {
            vCap[vk].caps = normCapArr(vCap[vk].caps);
          }
        }
      });
    });
  }

  function formatEditorialProblemStatement(rawHtml) {
    const cleaned = sanitizeStatementMarkup(rawHtml);
    if (!cleaned) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = cleaned;
    const children = Array.from(tmp.children);
    if (!children.length) {
      return `
        <div class="stmt-editorial-wrap">
          <div class="stmt-question-callout">
            <span class="stmt-q-badge">🎯 YÊU CẦU</span>
            <div class="stmt-q-text">${cleaned}</div>
          </div>
        </div>
      `;
    }

    const stripCauHoiPrefix = (h) => String(h || '')
      .replace(/^\s*<(?:b|strong)>\s*(?:Câu\s*hỏi|Yêu\s*cầu)\s*:?\s*<\/(?:b|strong)>\s*:?\s*/i, '')
      .trim();

    const qStartRe = /^\s*(?:<(?:b|strong)>\s*(?:Câu\s*hỏi|Yêu\s*cầu)[^<]*<\/(?:b|strong)>\s*:?\s*|(?:Hỏi|Tìm|Tính|Hãy\s+(?:tính|tìm|xác định|cho biết|đếm|chứng minh|chọn|viết)|Xác\s+định|Đếm\s+xem|Chứng\s+minh|Có\s+(?:tất\s+cả\s+)?bao\s+nhiêu|Cần\s+(?:ít\s+nhất|tối\s+thiểu|lấy|thực\s+hiện|bao\s+nhiêu)|Để\s+chắc\s+chắn)\b)/i;
    const qTailSentenceRe = /^([\s\S]{16,}[.!?])\s*(?:<br\s*\/?>\s*)?((?:<(?:b|strong)>\s*(?:Câu\s*hỏi|Yêu\s*cầu)[^<]*<\/(?:b|strong)>\s*:?\s*|(?:Hỏi|Tìm|Tính|Hãy\s+(?:tính|tìm|xác định|cho biết|đếm|chứng minh)|Xác\s+định|Chứng\s+minh|Có\s+(?:tất\s+cả\s+)?bao\s+nhiêu|Để\s+chắc\s+chắn|Cần\s+(?:lấy|thực\s+hiện|ít\s+nhất))[\s\S]+))$/i;
    const qContainsCueRe = /(?:\?\s*$|bao\s+nhiêu|hãy\s+(?:tính|tìm|xác\s+định|cho\s+biết)|tìm\s+giá\s+trị|tính\s+(?:giá\s+trị|diện\s+tích|tổng|hiệu|tích|thể\s+tích|độ\s+dài|chu\s+vi|xác\s+suất|số\s+dư))/i;

    const outBlocks = [];
    let questionHtml = '';

    const lastEl = children[children.length - 1];
    // Case 1: Statement ends with a display .math-block preceded by a question <p> (e.g., "Cho x + y = 5. Tìm GTNN của:" + .math-block)
    if (children.length >= 2 && lastEl.classList && lastEl.classList.contains('math-block')) {
      const prevEl = children[children.length - 2];
      if (prevEl && prevEl.tagName === 'P') {
        const prevH = (prevEl.innerHTML || '').trim();
        const splitM = prevH.match(qTailSentenceRe);
        if (splitM) {
          prevEl.innerHTML = splitM[1].trim();
          const mathBlockEl = children.pop();
          questionHtml = stripCauHoiPrefix(splitM[2]) + mathBlockEl.outerHTML;
        } else if (qStartRe.test(prevH) || qContainsCueRe.test(prevEl.textContent || '') || /:\s*$/.test((prevEl.textContent || '').trim())) {
          const mathBlockEl = children.pop();
          const qP = children.pop();
          questionHtml = stripCauHoiPrefix(qP.innerHTML) + mathBlockEl.outerHTML;
        }
      }
    }
    // Case 2: Multiple blocks ending with a <p>
    else if (children.length >= 2 && lastEl.tagName === 'P') {
      const lastH = (lastEl.innerHTML || '').trim();
      const lastTxt = (lastEl.textContent || '').trim();
      const splitM = lastH.match(qTailSentenceRe);
      if (qStartRe.test(lastH)) {
        questionHtml = stripCauHoiPrefix(lastH);
        children.pop();
      } else if (splitM) {
        lastEl.innerHTML = splitM[1].trim();
        questionHtml = stripCauHoiPrefix(splitM[2]);
      } else if (!/^\s*\([IVX1-9a-d]+\)/i.test(lastTxt) && qContainsCueRe.test(lastTxt)) {
        questionHtml = stripCauHoiPrefix(lastH);
        children.pop();
      }
    }
    // Case 3: Single <p> statement (either multi-sentence setup + question, or concise single-sentence question)
    else if (children.length === 1 && lastEl.tagName === 'P') {
      const fullH = (lastEl.innerHTML || '').trim();
      const splitM = fullH.match(qTailSentenceRe);
      if (splitM) {
        lastEl.innerHTML = splitM[1].trim();
        questionHtml = stripCauHoiPrefix(splitM[2]);
      } else {
        questionHtml = stripCauHoiPrefix(fullH);
        children.pop();
      }
    }

    children.forEach(el => {
      if (el.tagName === 'UL' || el.tagName === 'OL') {
        const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
        if (lis.length) {
          outBlocks.push(`<div class="stmt-cond-list">${lis.map(li => `<div class="stmt-cond-item">${li.innerHTML}</div>`).join('')}</div>`);
          return;
        }
      }
      if (el.tagName === 'P') {
        const pHtml = (el.innerHTML || '').trim();
        const bulletParts = pHtml.split(/<br\s*\/?>\s*(?=(?:<b>\s*)?(?:[•–—\-]|\([IVX1-9a-d]+\))\s+)/i);
        if (bulletParts.length >= 2) {
          if (/^\s*(?:<b>\s*)?\([IVX1-9a-d]+\)\s+/i.test(bulletParts[0])) {
            const items = bulletParts.map(seg => `<div class="stmt-cond-item">${seg.trim()}</div>`).join('');
            outBlocks.push(`<div class="stmt-cond-list">${items}</div>`);
            return;
          }
          if (bulletParts[0].trim()) outBlocks.push(`<p>${bulletParts[0].trim()}</p>`);
          const items = bulletParts.slice(1).map(seg => `<div class="stmt-cond-item">${seg.replace(/^(<b>\s*)?[•–—\-]\s*/i, '$1').trim()}</div>`).join('');
          outBlocks.push(`<div class="stmt-cond-list">${items}</div>`);
          return;
        }
      }
      outBlocks.push(el.outerHTML);
    });

    // Fallback when question precedes trailing numbered conditions (e.g. 307-2: "Có bao nhiêu..." followed by (I), (II), (III))
    if (!questionHtml) {
      questionHtml = 'Xác định đáp số chính xác thỏa mãn đồng thời toàn bộ các điều kiện của bài toán trên.';
    }

    outBlocks.push(`
      <div class="stmt-question-callout">
        <span class="stmt-q-badge">🎯 YÊU CẦU</span>
        <div class="stmt-q-text">${questionHtml}</div>
      </div>
    `);
    return `<div class="stmt-editorial-wrap">${outBlocks.join('')}</div>`;
  }

  function buildAnswerFormatHintHtml(activeObj) {
    if (!activeObj) return '';
    const acc = Array.isArray(activeObj.acceptedAnswers) ? activeObj.acceptedAnswers : [];
    const primary = String(acc[0] || '').trim();
    const lowerAll = acc.map(a => String(a || '').toLowerCase().trim());
    const unitStr = activeObj.answerUnit ? String(activeObj.answerUnit).trim() : '';
    let fmtLabel = unitStr
      ? `Nhập giá trị số theo đơn vị ${unitStr} (chấp nhận cả dấu chấm/phẩy thập phân)`
      : 'Giá trị số chính xác (chấp nhận phân số tối giản hoặc số thập phân)';
    if (lowerAll.some(a => a === 'khong' || a === 'khong the' || a === 'co')) {
      fmtLabel = 'Kết luận Có / Không (hoặc mã ký hiệu theo quy ước đề)';
    } else if (/^[a-zA-Z]+$/.test(primary) && primary.length <= 8) {
      fmtLabel = 'Ký hiệu / Công thức / Phương án theo đúng quy ước đề bài';
    } else if (/^-?\d+\s*\/\s*\d+$/.test(primary) && !unitStr) {
      fmtLabel = 'Phân số tối giản a/b hoặc số thập phân tương đương';
    } else if (/[,;()]/.test(primary) && !/^-?\d+,\d+$/.test(primary)) {
      fmtLabel = 'Cặp / bộ giá trị đúng thứ tự đề yêu cầu';
    }
    return `
      <span class="ans-fmt-pill">⌨️ Định dạng đáp số: <b>${fmtLabel}</b></span>
      <span class="ans-fmt-couple-tip">💡 Rê chuột vào ký hiệu gạch chân để soi trực tiếp trên mô hình</span>
    `;
  }

  // Format Concept & Symbol Primer inside #thinking-box into a dedicated visual card + numbered roadmap across all 4 grades
  function formatThinkingBoxHtml(rawHtml) {
    if (!rawHtml) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = rawHtml;
    const primerRe = /^\s*<(?:b|strong)>\s*(?:(?:Mục\s*)?0\s*[.—–\-:]\s*)?((?:Giải nghĩa|Khái niệm)[\s\S]*?)\s*:?\s*<\/(?:b|strong)>\s*:?\s*([\s\S]*)$/i;
    const makePrimerCard = (titleRaw, bodyHtml) => {
      const card = document.createElement('div');
      card.className = 'concept-primer-card';
      const titleClean = titleRaw.replace(/:\s*$/, '').trim();
      card.innerHTML = `
        <div class="concept-primer-head">
          <span class="concept-primer-badge">📖 TỪ GỐC</span>
          <span class="concept-primer-title">${titleClean}</span>
        </div>
        <div class="concept-primer-body">${bodyHtml.trim()}</div>
      `;
      return card;
    };

    const strategyPs = [];
    Array.from(tmp.children).forEach(el => {
      if (el.tagName === 'P') {
        const html = el.innerHTML || '';
        const m = html.match(primerRe);
        if (m) {
          el.replaceWith(makePrimerCard(m[1], m[2]));
        } else if (/^\s*<b>\s*(Câu hỏi mở đường|Chìa khóa mở bài toán|Định hướng|Mở khóa)/i.test(html)) {
          strategyPs.push(el);
        }
      } else if (el.tagName === 'UL') {
        const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
        if (lis.length && primerRe.test(lis[0].innerHTML || '')) {
          const m = (lis[0].innerHTML || '').match(primerRe);
          const card = makePrimerCard(m[1], m[2]);
          el.parentNode.insertBefore(card, el);
          lis[0].remove();
          if (el.children.length) {
            const ol = document.createElement('ol');
            ol.className = 'thinking-roadmap';
            ol.innerHTML = el.innerHTML;
            el.replaceWith(ol);
          } else {
            el.remove();
          }
        }
      } else if (el.tagName === 'OL') {
        el.classList.add('thinking-roadmap');
      }
    });

    // Convert Grade 7/8 consecutive strategy <p> ("Câu hỏi mở đường" + "Chìa khóa mở bài toán") into matching numbered roadmap!
    if (strategyPs.length >= 2) {
      const ol = document.createElement('ol');
      ol.className = 'thinking-roadmap';
      strategyPs[0].parentNode.insertBefore(ol, strategyPs[0]);
      strategyPs.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = p.innerHTML;
        ol.appendChild(li);
        p.remove();
      });
    }
    return tmp.innerHTML;
  }

  window.jumpToProofAnchor = function (anchorId) {
    const el = document.getElementById(anchorId);
    if (!el) return;
    if (anchorId === 'proof-primer-bridge') {
      el.classList.remove('hidden');
      const det = el.querySelector('details');
      if (det) det.open = true;
    }
    if (anchorId === 'final-ans' && el.classList.contains('hidden')) {
      setWalkthroughStage(4);
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function buildProofPrimerBridgeHtml(formattedStrategyHtml, twistNoteHtml) {
    if (!formattedStrategyHtml) return '';
    return `
      <details class="proof-primer-details" open>
        <summary class="proof-primer-summary">
          <span class="sol-major-title-wrap">
            <span class="major-sec-badge badge-sec-1">MỤC 1</span>
            <span class="major-sec-heading-text">Cách Tư Duy, Giải Nghĩa Từ Gốc &amp; Phân Tích Hướng Giải</span>
          </span>
          <span class="proof-primer-toggle-hint">▾ Thu gọn / Mở rộng</span>
        </summary>
        <div class="proof-primer-inner">
          ${twistNoteHtml || ''}
          ${formattedStrategyHtml}
        </div>
      </details>
    `;
  }

  function formatDistinctAcceptedAnswers(acceptedList) {
    if (!Array.isArray(acceptedList) || !acceptedList.length) return [];
    const seen = new Set();
    const out = [];
    acceptedList.forEach(raw => {
      const s = String(raw || '').trim();
      if (!s) return;
      const key = s.toLowerCase().replace(/\s+/g, '');
      if (seen.has(key)) return;
      seen.add(key);
      if (out.length < 3) out.push(s);
    });
    return out;
  }

  function buildDetailedFinalAnswerHtml(prob, subObj, tierNum) {
    const activeObj = subObj || prob;
    if (!activeObj) return '';
    const distinctAccepted = formatDistinctAcceptedAnswers(activeObj.acceptedAnswers);
    const primaryVal = distinctAccepted[0] || '';
    const acceptedHtml = distinctAccepted.length
      ? distinctAccepted.map(a => `<code>${a}</code>`).join(' &nbsp;·&nbsp; ')
      : '';
    const calcHtml = activeObj.answerCalcHtml || '';
    const verifyHtml = activeObj.answerVerifyHtml || '';
    const hasGrid = Boolean(calcHtml || verifyHtml);

    return `
      <div class="final-ans-detailed">
        <div class="final-ans-top">
          <div class="final-ans-headline">
            <span class="major-sec-badge badge-sec-4">MỤC 4</span>
            <span class="final-ans-section-title">Đáp Án Chính Thức &amp; Kiểm Chứng — Bài ${tierNum}/4</span>
            ${primaryVal ? `<span class="final-ans-primary-val">${primaryVal}</span>` : ''}
          </div>
          ${acceptedHtml ? `<span class="final-ans-accepted-note">Cách nhập đúng: ${acceptedHtml}</span>` : ''}
        </div>
        <div class="final-ans-summary-line">${activeObj.finalAnswerHtml || ''}</div>
        ${hasGrid ? `
          <div class="final-ans-grid">
            ${calcHtml ? `
              <div class="final-ans-detail-item final-ans-calc">
                <div class="final-ans-detail-label">🧮 Chuỗi phép tính cốt lõi ra đáp số</div>
                <div class="final-ans-detail-body">${calcHtml}</div>
              </div>
            ` : ''}
            ${verifyHtml ? `
              <div class="final-ans-detail-item final-ans-verify">
                <div class="final-ans-detail-label">✅ Thử lại &amp; Đối chiếu trực tiếp đề gốc</div>
                <div class="final-ans-detail-body">${verifyHtml}</div>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Split dense inline <br>• / <br>– bullet clusters inside a <p> into airy spaced sub-items
  function expandInlineBulletParagraph(pEl) {
    const html = (pEl.innerHTML || '').trim();
    if (/^(?:<(?:b|strong)>\s*)?(?:✅\s*|Chốt\s+Bước|Kết\s+quả\s+Bước)/i.test(html)) {
      return [`<div class="sol-step-takeaway">${html}</div>`];
    }
    const parts = html.split(/<br\s*\/?>\s*(?=(?:<b>\s*)?[•–—\-✓✗★]\s+)/i);
    if (parts.length < 2 || (!parts[0].trim() && parts.length < 3)) return [pEl.outerHTML];
    const lead = parts[0].trim();
    const items = parts.slice(1).map(seg => {
      const clean = seg.replace(/^(<b>\s*)?[•–—\-]\s*/i, '$1').trim();
      return `<div class="sol-subitem">${clean}</div>`;
    }).join('');
    const out = [];
    if (lead) out.push(`<p class="sol-sublead">${lead}</p>`);
    out.push(`<div class="sol-sublist">${items}</div>`);
    return out;
  }

  // Format editorial proof HTML into crisp Step-Card Timeline (.sol-step-card) OR Alternative Method Card (.sol-alt-card)
  function formatEditorialSolutionHtml(rawHtml, wayTag, hideSyncBtn) {
    if (!rawHtml) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = rawHtml;
    const nodes = Array.from(tmp.children);
    if (!nodes.length) return rawHtml;

    const stepHeaderRe = /^\s*<(?:b|strong)>\s*Bước\s*(\d+)(?!\d)\s*([\s\S]*?)\s*:?\s*<\/(?:b|strong)>\s*:?\s*([\s\S]*)$/i;
    const hasSteps = nodes.some(el => el.tagName === 'P' && stepHeaderRe.test(el.innerHTML || ''));

    if (!hasSteps) {
      // Secondary / alternative methods without explicit Bước N headers: wrap in structured .sol-alt-card with method header & conclusion highlight!
      let altTitle = '';
      const altHeaderRe = /^\s*<(?:b|strong)>\s*((?:Cách\s*[23]|Phương pháp|Góc nhìn)[\s\S]*?)\s*:?\s*<\/(?:b|strong)>\s*:?\s*([\s\S]*)$/i;
      const bodyParts = [];
      const hasMathBlock = nodes.some(el => el.classList && el.classList.contains('math-block'));

      nodes.forEach((el, idx) => {
        if (idx === 0 && el.tagName === 'P' && altHeaderRe.test(el.innerHTML || '')) {
          const m = (el.innerHTML || '').match(altHeaderRe);
          altTitle = (m[1] || '').trim().replace(/:\s*$/, '');
          const rest = (m[2] || '').replace(/^(?:<br\s*\/?>|\s)+/i, '').trim();
          if (rest) {
            const pRest = document.createElement('p');
            pRest.innerHTML = rest;
            bodyParts.push(...expandInlineBulletParagraph(pRest));
          }
          return;
        }
        if (el.tagName === 'P') {
          bodyParts.push(...expandInlineBulletParagraph(el));
        } else if (el.tagName === 'UL' || el.tagName === 'OL') {
          const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
          if (lis.length) {
            bodyParts.push(`<div class="sol-sublist">${lis.map(li => `<div class="sol-subitem">${li.innerHTML}</div>`).join('')}</div>`);
          } else {
            bodyParts.push(el.outerHTML);
          }
        } else {
          bodyParts.push(el.outerHTML);
        }
      });

      // Highlight final conclusive derivation paragraph when no standalone .math-block exists
      if (!hasMathBlock && bodyParts.length >= 1) {
        const lastIdx = bodyParts.length - 1;
        if (/^<p\b/i.test(bodyParts[lastIdx]) && /(?:⇒|⟹|⇔|=|<b>)/.test(bodyParts[lastIdx])) {
          bodyParts[lastIdx] = bodyParts[lastIdx].replace(/^<p(\s|>)/i, '<p class="sol-alt-conclude"$1');
        }
      }

      return `
        <div class="sol-step-card sol-alt-card">
          <div class="sol-step-head">
            <span class="sol-step-badge sol-alt-badge">✦ ĐỐI CHIẾU</span>
            <span class="sol-step-heading">${altTitle || 'Phương pháp giải độc lập & kiểm chứng chéo'}</span>
          </div>
          <div class="sol-step-body">${bodyParts.join('')}</div>
        </div>
      `;
    }

    const groups = [];
    let current = null;
    nodes.forEach(el => {
      if (el.tagName === 'P' && stepHeaderRe.test(el.innerHTML || '')) {
        const m = (el.innerHTML || '').match(stepHeaderRe);
        const num = m[1];
        let subTitle = (m[2] || '').trim().replace(/^[:–—\-]\s*/, '').replace(/:\s*$/, '').trim();
        if (subTitle.startsWith('(') && subTitle.endsWith(')')) {
          subTitle = subTitle.slice(1, -1).trim();
        }
        const restHtml = (m[3] || '').trim();
        current = { type: 'step', num, subTitle, bodyNodes: [] };
        if (restHtml) {
          const pRest = document.createElement('p');
          pRest.innerHTML = restHtml;
          current.bodyNodes.push(pRest);
        }
        groups.push(current);
      } else if (current) {
        current.bodyNodes.push(el);
      } else {
        groups.push({ type: 'intro', el });
      }
    });

    const lastStepIdx = groups.map(g => g.type).lastIndexOf('step');
    const altCls = wayTag ? ' sol-step-altway' : '';
    const badgePrefix = wayTag ? `${wayTag} · ` : '';
    return groups.map((g, idx) => {
      if (g.type === 'intro') {
        return `<div class="sol-intro-lead">${g.el.outerHTML}</div>`;
      }
      const isVerify = idx === lastStepIdx && /thử lại|kiểm chứng|kiểm tra|kết luận|đối chiếu/i.test(g.subTitle + ' ' + (g.bodyNodes[0] ? g.bodyNodes[0].textContent : ''));
      const bodyHtml = g.bodyNodes.map(el => {
        if (el.tagName === 'P') return expandInlineBulletParagraph(el).join('');
        if (el.tagName === 'UL' || el.tagName === 'OL') {
          const lis = Array.from(el.children).filter(c => c.tagName === 'LI');
          if (lis.length) {
            const isOl = el.tagName === 'OL';
            return `<div class="sol-sublist">${lis.map((li, liIdx) => `<div class="sol-subitem">${isOl ? `<span class="sol-subitem-idx">${liIdx + 1}.</span>` : ''}${li.innerHTML}</div>`).join('')}</div>`;
          }
        }
        return el.outerHTML;
      }).join('');
      const sNum = parseInt(g.num, 10);
      const stepKey = `${currentExamKey()}:${wayTag || 'W1'}:S${g.num}`;
      const isMastered = Boolean(stepMasteryMap[stepKey]);
      const syncBtnHtml = (!wayTag && !hideSyncBtn && sNum >= 1 && sNum <= 4)
        ? `<button type="button" class="sol-step-viz-sync-btn" data-sync-st="${sNum}" onclick="previewVizStageFromProofStep(${sNum}, this)" title="Minh họa Bước ${sNum}/4 ngay trên mô hình bên phải (vẫn giữ mở trọn lời giải)">👁 Hình B${sNum}</button>`
        : '';
      const toolsHtml = !hideSyncBtn
        ? `<div class="sol-step-tools">
             ${syncBtnHtml}
             <button type="button" class="sol-step-check-btn${isMastered ? ' checked' : ''}" data-step-key="${stepKey}" onclick="toggleStepMastered('${stepKey}', this)" title="Đánh dấu đã tự kiểm tra & hiểu rõ bước biến đổi này">${isMastered ? '✓ Đã hiểu' : '○ Đã hiểu?'}</button>
             <button type="button" class="sol-step-copy-btn" onclick="copySolutionStepText(this)" title="Sao chép nhanh nội dung bước giải này">📋 Chép</button>
           </div>`
        : '';
      return `
        <div class="sol-step-card${altCls}${isVerify ? ' sol-step-verify' : ''}${isMastered ? ' step-mastered' : ''}" data-step-num="${!wayTag ? sNum : ''}">
          <div class="sol-step-head">
            <span class="sol-step-badge">${isVerify ? '✓ ' : ''}${badgePrefix}BƯỚC ${g.num}</span>
            ${g.subTitle ? `<span class="sol-step-heading">${g.subTitle}</span>` : ''}
            ${toolsHtml}
          </div>
          <div class="sol-step-body">${bodyHtml}</div>
        </div>
      `;
    }).join('');
  }

  // Format proof HTML into progressive chunks when at Stage 2 so long 200-470 word proofs reveal rhythmically
  function buildProgressiveProofHtml(rawHtml, allowChunking) {
    const formatted = formatEditorialSolutionHtml(rawHtml);
    if (!allowChunking || currentStage >= 3 || proofChunksShown >= 50) {
      return formatted;
    }
    const tmp = document.createElement('div');
    tmp.innerHTML = formatted || '';
    const children = Array.from(tmp.children);
    if (children.length <= 2) return formatted;

    const visCount = Math.min(children.length, Math.max(1, proofChunksShown));
    if (visCount >= children.length) return formatted;

    const out = children.map((el, idx) => {
      const clone = el.outerHTML;
      return idx < visCount
        ? `<div class="proof-step-chunk">${clone}</div>`
        : `<div class="proof-step-chunk chunk-locked">${clone}</div>`;
    }).join('');

    const rem = children.length - visCount;
    return out + `
      <div class="proof-reveal-bar">
        <span>Đang mở nhịp chứng minh ${visCount}/${children.length} để bạn đối chiếu từng bước với hình bên phải.</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-primary stepper-btn" onclick="revealNextProofChunk()">▾ Hiện bước kế tiếp (+${rem})</button>
          <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(3)">Mở trọn bài</button>
        </div>
      </div>
    `;
  }

  window.revealNextProofChunk = function () {
    proofChunksShown += 2;
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    if (!subObj) renderE1Solutions(prob, currentStage === 2);
    else renderVariantSolutions(prob, subObj, currentStage === 2);
    enhanceMathAndSvgLinks();
  };

  function updateStageVisibility(prob) {
    const subObj = getSubExamObj(prob);
    const togBtn = document.getElementById('btn-toggle-sol');
    if (togBtn) {
      togBtn.textContent = currentStage < 4 ? 'Lời giải' : 'Ẩn lời giải';
    }

    const stageLabels = [
      '· Đang ẩn',
      '· Bước 1/4: Ý tưởng',
      '· Bước 2/4: Lời giải từng nhịp',
      '· Bước 3/4: Đa cách & Bẫy',
      '· Bước 4/4: Hoàn chỉnh'
    ];
    const indEl = document.getElementById('sol-stage-indicator');
    if (indEl) indEl.textContent = stageLabels[currentStage] || '';

    const solPanelCard = document.getElementById('solution-panel-card');
    const fullWrap = document.getElementById('full-solution-wrap');
    const botAns = document.getElementById('final-ans');
    const primerBridgeEl = document.getElementById('proof-primer-bridge');
    const calloutDetails = document.querySelector('#exam-formula-callout details');

    // SUBTRACTIVE CLEANLINESS: Completely hide Solution Panel Card at Stage 0!
    if (currentStage === 0) {
      if (solPanelCard) solPanelCard.classList.add('hidden');
      fullWrap.classList.add('hidden');
      botAns.classList.add('hidden');
      if (primerBridgeEl) primerBridgeEl.classList.add('hidden');
    } else {
      if (solPanelCard) solPanelCard.classList.remove('hidden');
      fullWrap.classList.remove('hidden');
      botAns.classList.toggle('hidden', currentStage < 4);
      if (primerBridgeEl) {
        primerBridgeEl.classList.toggle('hidden', currentStage < 2);
      }
      if (calloutDetails) {
        calloutDetails.open = (currentStage >= 3);
      }

      if (currentStage >= 2) {
        if (!subObj) {
          renderE1Solutions(prob, currentStage === 2);
        } else {
          renderVariantSolutions(prob, subObj, currentStage === 2);
        }
      }
      syncSolutionSubPanes();
    }

    const footerEl = document.getElementById('sol-step-footer');
    if (footerEl) {
      footerEl.innerHTML = `
        <span>Nhịp dẫn dắt đồng bộ Chữ ↔ Hình: <b>Bước ${currentStage}/4</b></span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn stepper-btn" onclick="printCurrentExamSheet(true)" title="In hoặc Lưu PDF phiếu đề kèm hình minh họa, công thức & lời giải chi tiết">🖨️ Phiếu PDF</button>
          ${currentStage > 0 ? `<button type="button" class="btn stepper-btn" onclick="stepWalkthrough(-1)">◀ Lùi</button>` : ''}
          ${currentStage < 4
            ? `<button type="button" class="btn btn-primary stepper-btn" onclick="stepWalkthrough(1)">▶ Bước tiếp (${currentStage + 1}/4)</button>
               <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(4)">Mở đủ</button>`
            : `<button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(0)">↺ Thu gọn về tự giải</button>`}
        </div>
      `;
    }
  }

  window.printCurrentExamSheet = function (includeSolutions) {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    const activeExamLabel = subObj ? subObj.exam : prob.exam;
    const cleanTitle = !subObj
      ? (prob.shortTitle || prob.title)
      : String(subObj.title || '').replace(/^Đề\s*[2-4]\s*(\([^)]*\))?\s*:\s*/i, '');
    const stmtHtml = subObj ? subObj.statementHtml : prob.statementHtml;
    const fEnc = (window.FORMULA_ENCYCLOPEDIA_V22 || {})[prob.id];
    const svgEl = document.querySelector('#viz-mount svg');
    let svgMarkup = '';
    if (svgEl) {
      svgMarkup = svgEl.outerHTML
        .replace(/var\(--fg\)/g, '#0f172a')
        .replace(/var\(--muted\)/g, '#475569')
        .replace(/var\(--card\)/g, '#f8fafc')
        .replace(/var\(--card-alt\)/g, '#f1f5f9')
        .replace(/var\(--border-bright\)/g, '#cbd5e1')
        .replace(/var\(--border\)/g, '#e2e8f0')
        .replace(/var\(--primary\)/g, '#059669')
        .replace(/var\(--amber\)/g, '#b45309')
        .replace(/#fde047|#fef08a|#fbbf24/gi, '#b45309');
    }

    let solSection = '';
    if (includeSolutions) {
      const deepTopicP = (window.DEEP_PEDAGOGY_V32 || {})[prob.id] || {};
      const deepProbP = (deepTopicP.problems && deepTopicP.problems[subExam]) || {};
      const thinkHtml = formatThinkingBoxHtml(subObj ? subObj.thinkingHtml : prob.thinkingHtml) +
        (deepProbP.howToThinkHtml ? `<div style="margin-top:8px;">${deepProbP.howToThinkHtml}</div>` : '');
      const ways = !subObj
        ? (prob.solutions || []).map((s, idx) => `<div class="p-way"><h4>${s.tab} — ${s.title}</h4>${formatEditorialSolutionHtml(s.bodyHtml, idx >= 1 ? 'CÁCH ' + (idx + 1) : '', true)}</div>`).join('')
        : `<div class="p-way"><h4>Cách 1: Lời giải chuẩn từng bước</h4>${formatEditorialSolutionHtml(subObj.solutionHtml, '', true)}</div>` +
          (subObj.secondWayHtml ? `<div class="p-way"><h4>Cách 2: Góc nhìn độc lập &amp; kiểm chứng chéo</h4>${formatEditorialSolutionHtml(subObj.secondWayHtml, 'CÁCH 2', true)}</div>` : '') +
          (subObj.thirdWayHtml ? `<div class="p-way"><h4>${subObj.thirdWayTab || 'Cách 3: Phương pháp thứ 3'} — ${subObj.thirdWayTitle || 'Góc nhìn tối ưu &amp; đối chiếu bản chất'}</h4>${formatEditorialSolutionHtml(subObj.thirdWayHtml, 'CÁCH 3', true)}</div>` : '');
      const trapHtml = subObj ? (subObj.altMethodAndTrapHtml || prob.trapHtml) : prob.trapHtml;
      const activeObj = subObj || prob;
      const ansHtml = activeObj.finalAnswerHtml || '';
      const calcHtml = activeObj.answerCalcHtml || '';
      const verifyHtml = activeObj.answerVerifyHtml || '';
      const extPrintHtml = (fEnc && fEnc.applicationsHtml ? `<div><b>Ứng dụng thực tiễn:</b> ${fEnc.applicationsHtml}</div>` : '') +
        (deepTopicP.applicationsBoostHtml ? `<div style="margin-top:5px;">${deepTopicP.applicationsBoostHtml}</div>` : '') +
        (deepProbP.extensionHtml ? `<div style="margin-top:7px;">${deepProbP.extensionHtml}</div>` : '') +
        (deepProbP.extensionAnswerHtml ? `<div style="margin-top:6px;padding:7px 10px;border-left:3px solid #7c3aed;background:#f8fafc;">${deepProbP.extensionAnswerHtml}</div>` : '') +
        (prob.mindsetHtml ? `<div style="margin-top:5px;">${prob.mindsetHtml}</div>` : '');
      solSection = `
        <div class="p-sec"><h3>1. Cách Tư Duy &amp; Phân Tích Hướng Giải Từ Gốc</h3>${thinkHtml}</div>
        ${fEnc ? `<div class="p-sec"><h3>2. Lý Thuyết Nền Tảng &amp; Quy Tắc Áp Dụng</h3><div class="math-block">${fEnc.formulaHtml}</div><div><b>Giải nghĩa ký hiệu:</b> ${fEnc.symbolsHtml}</div><div style="margin-top:4px;">${fEnc.operationHtml}</div>${deepTopicP.theoryConditionsHtml ? `<div style="margin-top:4px;"><b>Điều kiện áp dụng:</b> ${deepTopicP.theoryConditionsHtml}</div>` : ''}<div style="margin-top:5px;">${(fEnc.examFormulas && fEnc.examFormulas[subExam]) || ''} ${deepProbP.theoryApplyHtml || ''}</div></div>` : ''}
        <div class="p-sec"><h3>3. Lời Giải Chi Tiết Từng Bước &amp; Đa Góc Nhìn</h3>${ways}</div>
        <div class="p-ans">
          <div>🎯 4. ĐÁP ÁN &amp; KIỂM CHỨNG: ${ansHtml}</div>
          ${calcHtml ? `<div style="margin-top:6px;font-weight:500;font-size:13.5px;"><b>🧮 Chuỗi phép tính cốt lõi:</b> ${calcHtml}</div>` : ''}
          ${verifyHtml ? `<div style="margin-top:4px;font-weight:500;font-size:13.5px;"><b>✅ Thử lại &amp; Kiểm chứng:</b> ${verifyHtml}</div>` : ''}
        </div>
        <div class="p-trap">${trapHtml}</div>
        ${extPrintHtml ? `<div class="p-sec"><h3>6. Ứng Dụng Thực Tiễn &amp; Mở Rộng / Tổng Quát Hóa Bài Toán</h3>${extPrintHtml}</div>` : ''}
      `;
    } else {
      solSection = `
        <div class="p-work-box">
          <div style="font-weight:800;color:#334155;margin-bottom:6px;">✎ Phần trình bày lời giải &amp; nháp của học sinh:</div>
          <div style="height:320px;border-top:1px dashed #cbd5e1;"></div>
        </div>
      `;
    }

    const docHtml = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/>
      <title>Phiếu Học Tập ${prob.code} - Đề ${subExam}/4</title>
      <style>
        body{font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#0f172a;max-width:840px;margin:20px auto;padding:0 18px;line-height:1.62;font-size:14px;}
        .p-head{border-bottom:2.5px solid #059669;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;}
        .p-kicker{font-size:11.5px;font-weight:800;color:#0369a1;text-transform:uppercase;letter-spacing:0.04em;}
        h1{font-size:19px;margin:3px 0 0;line-height:1.3;}
        .p-stmt{background:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid #0284c7;border-radius:10px;padding:12px 15px;margin-bottom:14px;}
        .p-svg{text-align:center;border:1px solid #e2e8f0;border-radius:10px;padding:8px;margin-bottom:14px;background:#ffffff;}
        .p-svg svg{max-width:520px;width:100%;height:auto;}
        .p-sec{margin-top:14px;}
        h3{font-size:14.5px;color:#0369a1;border-bottom:1px solid #e2e8f0;padding-bottom:4px;margin:12px 0 8px;text-transform:uppercase;}
        h4{font-size:14px;color:#0f172a;margin:10px 0 6px;}
        .sol-step-card,.concept-primer-card{border:1px solid #cbd5e1;border-left:3.5px solid #0284c7;border-radius:9px;padding:9px 12px;margin-bottom:8px;background:#f8fafc;page-break-inside:avoid;}
        .sol-step-verify{border-left-color:#059669;background:#ecfdf5;}
        .sol-alt-card{border-left-color:#7c3aed;}
        .sol-step-head,.concept-primer-head{display:flex;gap:8px;align-items:baseline;margin-bottom:5px;font-weight:800;}
        .sol-step-badge,.concept-primer-badge{font-size:10.5px;padding:1px 7px;border-radius:99px;background:#e0f2fe;color:#0369a1;}
        .sol-sublist{padding-left:10px;border-left:2px solid #cbd5e1;margin:5px 0;}
        .sol-subitem{padding:3px 7px;margin-bottom:4px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;}
        .math-block,.sol-alt-conclude{background:#fff;border:1px solid #cbd5e1;border-left:3.5px solid #059669;border-radius:8px;padding:8px 12px;margin:7px 0;font-weight:700;text-align:center;}
        .m-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:0.9em;padding:0 2px;}
        .m-frac .num{border-bottom:1px solid currentColor;padding:0 2px;}
        .p-trap{margin-top:12px;padding:10px 13px;border-radius:9px;background:#fff1f2;border-left:3.5px solid #e11d48;page-break-inside:avoid;}
        .trap-title{font-weight:800;color:#be123c;margin-bottom:3px;}
        .p-ans{margin-top:12px;padding:10px 14px;border-radius:9px;background:#ecfdf5;border:1.5px solid #059669;font-weight:800;font-size:15px;}
        .p-work-box{border:1.5px solid #cbd5e1;border-radius:10px;padding:12px 15px;margin-top:14px;}
        code{font-family:'JetBrains Mono',Consolas,monospace;background:#f1f5f9;padding:1px 4px;border-radius:4px;font-size:0.93em;}
      <` + `/style><` + `/head><body>
      <div class="p-head">
        <div>
          <div class="p-kicker">${CFG.brandTitle || 'STEM Olympiad'} Studio • ${prob.code} • Bài ${subExam}/4 • ${activeExamLabel}</div>
          <h1>${cleanTitle}</h1>
        </div>
        <div style="font-size:12px;color:#64748b;white-space:nowrap;">${includeSolutions ? 'Phiếu Học Tập &amp; Lời Giải' : 'Phiếu Đề Tự Luyện'}</div>
      </div>
      <div class="p-stmt">${stmtHtml}</div>
      ${svgMarkup ? `<div class="p-svg">${svgMarkup}</div>` : ''}
      ${solSection}
      <script>window.onload=function(){setTimeout(function(){window.print();},250);};<` + `/script>
      <` + `/body><` + `/html>`;

    const w = window.open('', '_blank');
    if (w && w.document) {
      w.document.open();
      w.document.write(docHtml);
      w.document.close();
    }
  };

  function renderE1Solutions(prob, firstWayOnly) {
    const heading = document.getElementById('sol-section-heading');
    const tabsEl = document.getElementById('sol-tabs');

    if (firstWayOnly) {
      if (heading) heading.textContent = 'Lời giải cốt lõi (Từng nhịp)';
      tabsEl.innerHTML = `<span class="badge badge-topic">Cách 1 / ${prob.solutions.length}</span>`;
      const s0 = prob.solutions[0];
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card">
          <h4 class="sol-card-title"><span>${s0.tab} — ${s0.title}</span></h4>
          <div class="sol-steps-timeline">${buildProgressiveProofHtml(s0.bodyHtml, true)}</div>
        </div>
      `;
      syncSolutionBlueprintStrip(prob, null);
      return;
    }

    if (heading) heading.textContent = 'Lời Giải Chi Tiết Từng Bước';
    const safeIdx = (typeof activeSolIdx === 'number' && prob.solutions[activeSolIdx])
      ? activeSolIdx
      : (activeSolIdx === 'all' ? 'all' : 0);

    let tHtml = prob.solutions.map((s, idx) => {
      const hasStar = /★/.test(s.tab) ? ' ★' : '';
      return `
        <button type="button" class="sol-tab ${safeIdx === idx ? 'active' : ''}" onclick="setSolTab(${idx})" title="${String(s.tab || '').replace(/"/g, '&quot;')}">
          Cách ${idx + 1}${hasStar}
        </button>
      `;
    }).join('');
    tHtml += `
      <button type="button" class="sol-tab ${safeIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">
        Xem gộp (${prob.solutions.length})
      </button>
    `;
    tabsEl.innerHTML = tHtml;

    const list = safeIdx === 'all'
      ? prob.solutions.map((s, idx) => ({ s, idx }))
      : [{ s: prob.solutions[safeIdx], idx: safeIdx }];

    document.getElementById('sol-body').innerHTML = list.map(({ s, idx }) => `
      <div class="sol-card">
        <h4 class="sol-card-title"><span>${s.tab} — ${s.title}</span></h4>
        <div class="sol-steps-timeline">${formatEditorialSolutionHtml(s.bodyHtml, idx >= 1 ? 'CÁCH ' + (idx + 1) : '')}</div>
      </div>
    `).join('');
    syncSolutionBlueprintStrip(prob, null);
  }

  function renderVariantSolutions(prob, subObj, firstWayOnly) {
    const heading = document.getElementById('sol-section-heading');
    const tabsEl = document.getElementById('sol-tabs');
    const dLabel = subExam === 4
      ? `Bài 4 (${subObj.exam})`
      : (subExam === 3 ? `Bài 3 (${subObj.exam})` : `Bài 2 (${subObj.exam})`);

    if (!subObj.secondWayHtml) {
      if (heading) heading.textContent = `Lời giải chi tiết — ${dLabel}`;
      tabsEl.innerHTML = '';
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card">
          <h4 class="sol-card-title">Trình bày từng bước — ${subObj.exam}</h4>
          <div class="sol-steps-timeline">${buildProgressiveProofHtml(subObj.solutionHtml, firstWayOnly)}</div>
        </div>
      `;
      syncSolutionBlueprintStrip(prob, subObj);
      return;
    }

    const vWays = [
      {
        shortTab: 'Cách 1 ★',
        tab: 'Cách 1: Lời giải chuẩn ★',
        title: `Trình bày chuẩn từng bước — ${subObj.exam}`,
        bodyHtml: subObj.solutionHtml
      },
      {
        shortTab: 'Cách 2',
        tab: 'Cách 2: Góc nhìn thứ 2',
        title: 'Phương pháp giải độc lập & kiểm chứng chéo',
        bodyHtml: subObj.secondWayHtml
      }
    ];
    if (subObj.thirdWayHtml) {
      vWays.push({
        shortTab: 'Cách 3',
        tab: subObj.thirdWayTab || 'Cách 3: Góc nhìn thứ 3',
        title: subObj.thirdWayTitle || 'Phương pháp độc lập thứ 3 & tối ưu tư duy',
        bodyHtml: subObj.thirdWayHtml
      });
    }

    if (firstWayOnly) {
      if (heading) heading.textContent = 'Lời giải cốt lõi (Từng nhịp):';
      tabsEl.innerHTML = `<span class="badge badge-topic">Cách 1 / ${vWays.length}</span>`;
      document.getElementById('sol-body').innerHTML = `
        <div class="sol-card">
          <h4 class="sol-card-title"><span>${vWays[0].tab} — ${vWays[0].title}</span></h4>
          <div class="sol-steps-timeline">${buildProgressiveProofHtml(vWays[0].bodyHtml, true)}</div>
        </div>
      `;
      syncSolutionBlueprintStrip(prob, subObj);
      return;
    }

    if (heading) heading.textContent = 'Lời Giải Chi Tiết Từng Bước';
    const safeIdx = (typeof activeSolIdx === 'number' && activeSolIdx >= 0 && activeSolIdx < vWays.length)
      ? activeSolIdx
      : (activeSolIdx === 'all' ? 'all' : 0);
    tabsEl.innerHTML = vWays.map((w, idx) =>
      `<button type="button" class="sol-tab ${safeIdx === idx ? 'active' : ''}" onclick="setSolTab(${idx})">${w.shortTab}</button>`
    ).join('') + `
      <button type="button" class="sol-tab ${safeIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">Xem gộp (${vWays.length})</button>
    `;
    const list = safeIdx === 'all'
      ? vWays.map((s, idx) => ({ s, idx }))
      : [{ s: vWays[safeIdx], idx: safeIdx }];
    document.getElementById('sol-body').innerHTML = list.map(({ s, idx }) => `
      <div class="sol-card">
        <h4 class="sol-card-title"><span>${s.tab} — ${s.title}</span></h4>
        <div class="sol-steps-timeline">${formatEditorialSolutionHtml(s.bodyHtml, idx >= 1 ? 'CÁCH ' + (idx + 1) : '')}</div>
      </div>
    `).join('');
    syncSolutionBlueprintStrip(prob, subObj);
  }

  window.setSolTab = function (idx) {
    activeSolIdx = idx;
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    if (!subObj) renderE1Solutions(prob, false);
    else renderVariantSolutions(prob, subObj, false);
    enhanceMathAndSvgLinks();
  };

  // ==========================================================================
  // COMPACT SINGLE-TIER SOCRATIC HINTS (NO TALL STACKED WALLS)
  // ==========================================================================
  function renderHintBox(prob) {
    const hb = document.getElementById('hint-box');
    const hBtn = document.getElementById('btn-hint');
    if (!hb || !prob) return;
    const subObj = getSubExamObj(prob);
    const activeObj = subObj || prob;
    const hints = Array.isArray(activeObj.hints) && activeObj.hints.length > 0 ? activeObj.hints : null;

    if (hBtn) {
      const total = hints ? hints.length : 1;
      hBtn.textContent = hintOpen
        ? `Ẩn gợi ý (${Math.min(hintUnlocked, total)}/${total})`
        : `Gợi ý (${total})`;
    }

    if (!hints) {
      hb.innerHTML = activeObj.hintHtml || prob.hintHtml || '';
      return;
    }

    const tierMeta = [
      { icon: '💡', short: 'Tầng 1: Định hướng', full: 'Tầng 1/3 — Định hướng góc nhìn' },
      { icon: '🔑', short: 'Tầng 2: Chìa khóa', full: 'Tầng 2/3 — Chìa khóa biến đổi / Bất biến' },
      { icon: '🧭', short: 'Tầng 3: Phép tính chốt', full: 'Tầng 3/3 — Thiết lập phép tính chốt' }
    ];
    const maxT = hints.length;
    const curU = Math.max(1, Math.min(maxT, hintUnlocked));
    const viewT = Math.max(1, Math.min(curU, activeHintViewTier));

    const tabsHtml = hints.map((_, i) => {
      const tNum = i + 1;
      const meta = tierMeta[i] || { icon: '💡', short: 'Tầng ' + tNum };
      const isActive = tNum === viewT;
      const isUnlocked = tNum <= curU;
      const lockIcon = isUnlocked ? meta.icon : '🔒';
      const cls = 'hint-tier-btn ' + (isActive ? 'active' : (isUnlocked ? 'unlocked' : ''));
      return `<button type="button" class="${cls}" onclick="unlockHintTier(${tNum})">${lockIcon} ${meta.short}</button>`;
    }).join('');

    // Keep all curU unlocked cards in DOM for integrity, display only viewT card for compactness!
    const cardsHtml = hints.slice(0, curU).map((hText, i) => {
      const tNum = i + 1;
      const meta = tierMeta[i] || { icon: '💡', full: 'Gợi ý tầng ' + tNum };
      return `
        <div class="hint-step-card ${tNum !== viewT ? 'inactive-tier' : ''}">
          <div class="hint-step-label">${meta.icon} ${meta.full}</div>
          <div>${hText}</div>
        </div>
      `;
    }).join('');

    const footerHtml = curU < maxT
      ? `
        <span style="font-size:12px;color:var(--muted);">Thử tự nháp với tầng này trước khi mở nấc tiếp theo.</span>
        <button type="button" class="btn btn-amber stepper-btn" onclick="unlockNextHint()">🔓 Mở Tầng ${curU + 1}/${maxT} →</button>
      `
      : `<span style="font-size:12px;font-weight:700;color:var(--muted);">Đã mở đủ ${maxT}/${maxT} tầng gợi ý — bấm các nút Tầng 1..3 ở trên để xem lại từng nấc.</span>`;

    hb.innerHTML = `
      <div class="hint-header">
        <span class="hint-header-title">GỢI Ý SOCRATIC TỪNG NẤC — BÀI ${subExam}/4</span>
        <button type="button" class="btn-strip-action" onclick="toggleHint()">✕ Thu gọn</button>
      </div>
      <div class="hint-tier-tabs">${tabsHtml}</div>
      <div class="hint-tier-list">${cardsHtml}</div>
      <div class="hint-footer">${footerHtml}</div>
    `;
    enhanceMathAndSvgLinks();
  }

  window.unlockHintTier = function (tierNum) {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    hintOpen = true;
    usedHintByExam[currentExamKey()] = true;
    hintUnlocked = Math.max(hintUnlocked, tierNum);
    activeHintViewTier = Math.max(1, tierNum);
    document.getElementById('hint-box').classList.remove('hidden');
    renderHintBox(prob);
  };

  window.unlockNextHint = function () {
    const next = hintUnlocked + 1;
    window.unlockHintTier(next);
  };

  window.toggleHint = function () {
    hintOpen = !hintOpen;
    if (hintOpen) usedHintByExam[currentExamKey()] = true;
    const prob = problems.find(p => p.id === currentId);
    document.getElementById('hint-box').classList.toggle('hidden', !hintOpen);
    if (prob) renderHintBox(prob);
  };

  // ==========================================================================
  // WINDOW 4: TRADITIONS ATLAS & 8 CLASSIC TEXTBOOK COLLECTIONS
  // ==========================================================================
  function classifyContestTradition(rawReg, contestName, fallbackProb) {
    const trads = window.TRADITION_CATALOG_V15 || [];
    if (rawReg && trads.some(t => t.key === rawReg)) return rawReg;
    const s = String(contestName || '').toLowerCase();
    if (/chuyên|hà nội|khtn|sư phạm|ptnk|lam sơn|phan bội châu|ams|hsg|olympic 30\/4|duyên hải|hùng vương|vpho|vcho|vbo/.test(s) && trads.some(t => t.key === 'vn')) return 'vn';
    if (/kvant|russian|vseros|savchenko|irodov|mendeleev|imcho|lomonosov|bekturov|nga/.test(s) && trads.some(t => t.key === 'ru_eu')) return 'ru_eu';
    if (/chemie\s*[–\-]\s*die\s*stimmt|gdch|chemická|všcht|praha|séc|olimpiada chemiczna|ba lan|bcho|baltic|nordic|ncho|onc|pháp|concours|eoes|irinyi|oktv|đức/.test(s) && trads.some(t => t.key === 'eu_cont')) return 'eu_cont';
    if (/oiaq|iberoamericana|obq|brazil|mỹ latinh/.test(s) && trads.some(t => t.key === 'latam')) return 'latam';
    if (/f=ma|usapho|usnco|usabo|physics bowl|pupc|waterloo|chem 13|avogadro|cco|cef|you be the chemist|acs|toronto/.test(s) && trads.some(t => t.key === 'us')) return 'us';
    if (/bpho|ukcho|bbo|eupho|eoes|cambridge|c3l6|chemistry race|rsc|top of the bench|schools' analyst|british/.test(s) && trads.some(t => t.key === 'uk_eu')) return 'uk_eu';
    if (/ijso|apho|sjpo|scho|sjcho|sjbo|ancq|asoe|raci|ccho|trung quốc|kagaku|grand prix|incho|nsec|hbcse|ấn độ|kcho|hàn quốc|vanda|singapore|úc|nhật/.test(s) && trads.some(t => t.key === 'asia')) return 'asia';
    if (/ipho|icho|ibo|iupac|ichto/.test(s) && trads.some(t => t.key === 'intl')) return 'intl';
    if (fallbackProb && Array.isArray(fallbackProb.traditions) && fallbackProb.traditions.length) {
      return fallbackProb.traditions[0];
    }
    return trads[0] ? trads[0].key : 'vn';
  }

  window.setOrgsFilter = function (tr, gr) {
    orgsTradFilter = tr || 'all';
    orgsGradeFilter = gr || 'all';
    renderOrgsArchivesPanel();
  };

  window.onOrgsSearch = function (val) {
    orgsSearchQuery = String(val || '').trim().toLowerCase();
    renderOrgsArchivesPanel();
  };

  window.openExamSetFromOrg = function (examSetId) {
    window.switchAppView('vault');
    if (typeof window.switchVaultMode === 'function') window.switchVaultMode('exams');
    if (examSetId && typeof window.startCuratedExamSet === 'function') {
      window.startCuratedExamSet(examSetId, false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function renderOrgsArchivesPanel() {
    const orgs = window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES || [];
    const trads = window.TRADITION_CATALOG_V15 || [];
    const fEl = document.getElementById('orgs-filters');
    if (fEl) {
      const tOpts = [{ k: 'all', lbl: `Tất cả (${orgs.length} tổ chức)` }]
        .concat(trads.map(t => ({ k: t.key, lbl: t.flag || t.short || t.key })));
      const gOpts = [{ k: 'all', lbl: 'Mọi cấp độ' }]
        .concat(LEVELS.map(lv => ({ k: String(lv), lbl: levelPill(lv) })));
      fEl.innerHTML =
        `<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;width:100%;">` +
        tOpts.map(o => `<button type="button" class="btn stepper-btn ${orgsTradFilter === o.k ? 'btn-primary' : ''}" onclick="setOrgsFilter('${o.k}', '${orgsGradeFilter}')">${o.lbl}</button>`).join('') +
        `<span style="margin:0 3px;color:var(--border);">|</span>` +
        gOpts.map(o => `<button type="button" class="btn stepper-btn ${orgsGradeFilter === o.k ? 'btn-amber' : ''}" onclick="setOrgsFilter('${orgsTradFilter}', '${o.k}')">${o.lbl}</button>`).join('') +
        `<input type="search" class="search-input" style="max-width:250px;padding:6px 11px;margin-left:auto;" placeholder="Tìm IUPAC, RSC, ACS, Đức, Séc, Nhật..." value="${orgsSearchQuery.replace(/"/g, '&quot;')}" oninput="onOrgsSearch(this.value)" />` +
        `</div>`;
    }

    const filtered = orgs.filter(o => {
      const okT = orgsTradFilter === 'all' || o.tradition === orgsTradFilter;
      const okG = orgsGradeFilter === 'all' || (Array.isArray(o.grades) && o.grades.includes(parseInt(orgsGradeFilter, 10)));
      if (!okT || !okG) return false;
      if (!orgsSearchQuery) return true;
      const hay = [o.code, o.region, o.name, o.host, o.openResources, o.howToUse].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(orgsSearchQuery);
    });

    const bodyEl = document.getElementById('orgs-body');
    if (!bodyEl) return;
    if (!filtered.length) {
      bodyEl.innerHTML = `<div style="padding:16px;border-radius:11px;background:var(--card-alt);border:1px dashed var(--border-bright);color:var(--muted);">Không có tổ chức nào khớp bộ lọc hiện tại. <button type="button" class="btn stepper-btn" onclick="setOrgsFilter('all','all');onOrgsSearch('');">↺ Hiện toàn bộ ${orgs.length} tổ chức</button></div>`;
      return;
    }

    const examSets = window.EXAM_SETS_DATA || [];
    bodyEl.innerHTML = `
      <div style="font-size:12.6px;font-weight:750;color:var(--muted);margin-bottom:10px;">Đang hiển thị <b>${filtered.length} / ${orgs.length}</b> hiệp hội khoa học, viện đại học &amp; kho đề mở chính thức trên thế giới</div>
      <div class="library-grid">
        ${filtered.map(o => {
          const lvlBadges = (o.grades || []).map(g => `<span class="cat-tier-tag">${levelPill(g)}</span>`).join(' ');
          const topicLinks = (o.sampleTopicIds || []).map(tid => {
            const pr = problems.find(x => x.id === tid);
            if (!pr) return '';
            return `<button type="button" class="btn-calm-link" onclick="jumpFromLibrary(${pr.id})"><span><b>${pr.code}:</b> ${pr.shortTitle}</span><span class="btn-calm-arrow">→</span></button>`;
          }).join('');
          const exObj = o.sampleExamSetId ? examSets.find(e => e.id === o.sampleExamSetId) : null;
          const exBtn = exObj
            ? `<button type="button" class="btn btn-amber stepper-btn" onclick="openExamSetFromOrg('${exObj.id}')" title="${exObj.title}">⏱ Luyện đề mô phỏng (${exObj.id.replace('chem_exam_', 'Đề #')}) →</button>`
            : '';
          const extLink = o.officialUrl
            ? `<a href="${o.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn stepper-btn" style="text-decoration:none;">↗ Kho tài liệu chính thức</a>`
            : '';
          return `
            <div class="library-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                  <span style="font-size:11.2px;font-weight:850;color:var(--primary);text-transform:uppercase;letter-spacing:0.03em;">🌐 ${o.region}</span>
                  <div>${lvlBadges}</div>
                </div>
                <div style="font-size:15.2px;font-weight:850;color:var(--fg);line-height:1.35;">${o.name}</div>
                <div style="font-size:12px;font-weight:700;color:var(--blue);margin-top:3px;">Đơn vị chủ trì: ${o.host}</div>
                <div style="font-size:12.4px;color:var(--fg);margin-top:8px;line-height:1.54;"><b>📂 Học liệu &amp; Kho đề mở:</b> ${o.openResources}</div>
                <div style="font-size:12.2px;color:var(--muted);margin-top:6px;line-height:1.54;"><b>🧭 Cách khai thác hiệu quả:</b> ${o.howToUse}</div>
                <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:10px;">
                  ${extLink}
                  ${exBtn}
                </div>
              </div>
              <div style="margin-top:8px;padding-top:10px;border-top:1px solid var(--border);">
                <div style="font-size:11.2px;font-weight:800;color:var(--muted);margin-bottom:6px;">🔬 Chuyên đề &amp; Thí nghiệm ảo SVG tương ứng trong Studio:</div>
                <div style="display:flex;flex-direction:column;gap:5px;">${topicLinks}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderLibraryPanel() {
    const libs = window.WORLD_OLYMPIAD_LIBRARY_V15 || [];
    const trads = window.TRADITION_CATALOG_V15 || [];
    const filtered = libs.filter(b => {
      const okT = libTradFilter === 'all' || b.tradition === libTradFilter;
      const okG = libGradeFilter === 'all' || (Array.isArray(b.grades) && b.grades.includes(parseInt(libGradeFilter, 10)));
      return okT && okG;
    });
    const fEl = document.getElementById('library-filters');
    if (fEl) {
      const tOpts = [{ k: 'all', lbl: `Tất cả (${libs.length} bộ sách)` }]
        .concat(trads.map(t => ({ k: t.key, lbl: t.short || t.flag || t.key })));
      const gOpts = [{ k: 'all', lbl: 'Mọi cấp độ' }]
        .concat(LEVELS.map(lv => ({ k: String(lv), lbl: levelPill(lv) })));
      fEl.innerHTML =
        tOpts.map(o => `<button type="button" class="btn stepper-btn ${libTradFilter === o.k ? 'btn-primary' : ''}" onclick="setLibraryFilter('${o.k}', '${libGradeFilter}')">${o.lbl}</button>`).join('') +
        `<span style="margin:0 4px;color:var(--border);">|</span>` +
        gOpts.map(o => `<button type="button" class="btn stepper-btn ${libGradeFilter === o.k ? 'btn-amber' : ''}" onclick="setLibraryFilter('${libTradFilter}', '${o.k}')">${o.lbl}</button>`).join('');
    }

    const bodyEl = document.getElementById('library-body');
    if (!bodyEl) return;
    bodyEl.innerHTML = `
      <div class="library-grid">
        ${filtered.map(b => {
          const sampleBtns = (b.sampleIds || []).map(sid => {
            const pr = problems.find(x => x.id === sid);
            if (!pr) return '';
            return `<button type="button" class="btn-calm-link" onclick="jumpFromLibrary(${pr.id})"><span><b>${pr.code}:</b> ${pr.shortTitle}</span><span class="btn-calm-arrow">→</span></button>`;
          }).join('');
          return `
            <div class="library-card">
              <div>
                <div style="font-size:11.3px;font-weight:850;color:var(--primary);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.03em;">${b.badge}</div>
                <div style="font-size:15.2px;font-weight:850;color:var(--fg);line-height:1.35;">${b.title}</div>
                <div style="font-size:12px;font-weight:700;color:var(--blue);margin-top:3px;">Tác giả / Nguồn: ${b.authors}</div>
                <div style="font-size:12.4px;color:var(--fg);margin-top:8px;line-height:1.52;"><b>Trọng tâm:</b> ${b.focus}</div>
                <div style="font-size:12.2px;color:var(--muted);margin-top:5px;line-height:1.52;"><b>Giá trị sư phạm:</b> ${b.whyGreat}</div>
              </div>
              <div style="margin-top:4px;padding-top:10px;border-top:1px solid var(--border);">
                <div style="font-size:11.2px;font-weight:800;color:var(--muted);margin-bottom:6px;">Chuyên đề thực hành tương ứng:</div>
                <div style="display:flex;flex-direction:column;gap:5px;">${sampleBtns}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.setLibraryFilter = function (tr, gr) {
    libTradFilter = tr;
    libGradeFilter = gr;
    renderLibraryPanel();
  };

  window.jumpFromLibrary = function (id) {
    selectProblem(id, 1);
    window.switchAppView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.setFormulaAtlasGrade = function (g) {
    formulaAtlasGrade = String(g || 'all');
    renderFormulaAtlasPanel();
  };

  window.setFormulaAtlasDomain = function (d) {
    formulaAtlasDomain = String(d || 'all');
    renderFormulaAtlasPanel();
  };

  window.onFormulaAtlasSearch = function (val) {
    formulaAtlasQuery = String(val || '').trim().toLowerCase();
    renderFormulaAtlasPanel();
  };

  function renderFormulaAtlasPanel() {
    const enc = window.FORMULA_ENCYCLOPEDIA_V22 || {};
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const totalFormulas = problems.filter(p => Boolean(enc[p.id])).length;
    const fEl = document.getElementById('formula-atlas-filters');
    if (fEl) {
      const cntG = g => problems.filter(p => p.grade === g && Boolean(enc[p.id])).length;
      const gOpts = [{ k: 'all', lbl: `Tất cả (${totalFormulas})` }]
        .concat(LEVELS.map(lv => ({ k: String(lv), lbl: `${levelPill(lv)} (${cntG(lv)})` })));
      const dOpts = [{ k: 'all', lbl: 'Mọi trục chuyên môn' }].concat(
        domains.map(d => ({ k: d.key, lbl: (d.icon || '') + ' ' + (d.short || d.label) }))
      );
      fEl.innerHTML =
        `<div class="mini-grade-pills">` +
        gOpts.map(o => `<button type="button" class="mini-gpill ${formulaAtlasGrade === o.k ? 'active' : ''}" onclick="setFormulaAtlasGrade('${o.k}')">${o.lbl}</button>`).join('') +
        `</div>` +
        `<select class="tax-trad-select" aria-label="Lọc công thức theo trục chuyên môn" onchange="setFormulaAtlasDomain(this.value)">` +
        dOpts.map(o => `<option value="${o.k}" ${formulaAtlasDomain === o.k ? 'selected' : ''}>${o.lbl}</option>`).join('') +
        `</select>` +
        `<input type="search" class="search-input" style="max-width:230px;padding:6px 11px;" placeholder="Tìm công thức, định lý, ứng dụng..." value="${formulaAtlasQuery.replace(/"/g, '&quot;')}" oninput="onFormulaAtlasSearch(this.value)" />`;
    }

    const list = problems.filter(p => {
      if (!enc[p.id]) return false;
      if (formulaAtlasGrade !== 'all' && String(p.grade) !== formulaAtlasGrade) return false;
      if (formulaAtlasDomain !== 'all' && p.domain !== formulaAtlasDomain) return false;
      if (!formulaAtlasQuery) return true;
      const f = enc[p.id];
      const hay = [
        p.code, p.shortTitle, p.topic, p.domainLabel,
        f.name, f.formulaHtml, f.symbolsHtml, f.operationHtml, f.applicationsHtml
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(formulaAtlasQuery);
    });

    const bodyEl = document.getElementById('formula-atlas-body');
    if (!bodyEl) return;
    if (list.length === 0) {
      bodyEl.innerHTML = `
        <div style="padding:14px 18px;border-radius:12px;background:var(--card-alt);border:1px dashed var(--border-bright);font-size:14px;color:var(--muted);">
          Không tìm thấy công thức nào khớp bộ lọc hiện tại.
          <button type="button" class="btn stepper-btn" style="margin-left:10px;" onclick="setFormulaAtlasGrade('all');setFormulaAtlasDomain('all');onFormulaAtlasSearch('');">↺ Hiện lại toàn bộ ${totalFormulas} công thức</button>
        </div>
      `;
      return;
    }

    bodyEl.innerHTML = `
      <div style="font-size:12.6px;font-weight:750;color:var(--muted);margin-bottom:10px;">Đang hiển thị <b>${list.length} / ${totalFormulas}</b> chuyên đề công thức &amp; ứng dụng thực tiễn</div>
      <div class="formula-atlas-grid">
        ${list.map(p => buildFormulaEncyclopediaCardHtml(p, 1, 'atlas')).join('')}
      </div>
    `;
    enhanceMathAndSvgLinks();
  }

  function collectRecentContestItems() {
    const items = [];
    problems.forEach(p => {
      [1, 2, 3, 4].forEach(exNum => {
        const obj = exNum === 1 ? p : p['exam' + exNum];
        if (!obj) return;
        items.push({
          id: p.id, examNum: exNum, grade: p.grade, code: p.code,
          contest: obj.exam || p.exam,
          region: classifyContestTradition(obj.contestRegion || (exNum === 1 ? p.contestRegion : ''), obj.exam || p.exam, p),
          year: obj.contestYear || p.contestYear || 2025,
          title: exNum === 1 ? p.title : obj.title,
          ansHtml: obj.finalAnswerHtml
        });
      });
    });
    return items;
  }

  function renderRecentVault() {
    const allRecent = collectRecentContestItems();
    const trads = window.TRADITION_CATALOG_V15 || [];
    const filtered = allRecent.filter(it => {
      const okR = recentRegionFilter === 'all' || it.region === recentRegionFilter;
      const okG = recentGradeFilter === 'all' || String(it.grade) === recentGradeFilter;
      return okR && okG;
    });

    const fEl = document.getElementById('recent-filters');
    if (fEl) {
      const regOpts = [{ k: 'all', lbl: `Tất cả nguồn (${allRecent.length} bài)` }]
        .concat(trads.map(t => ({ k: t.key, lbl: t.short || t.flag || t.key })));
      const grdOpts = [{ k: 'all', lbl: 'Mọi cấp độ' }]
        .concat(LEVELS.map(lv => ({ k: String(lv), lbl: levelPill(lv) })));
      fEl.innerHTML =
        regOpts.map(o => `<button type="button" class="btn stepper-btn ${recentRegionFilter === o.k ? 'btn-primary' : ''}" onclick="setRecentFilter('${o.k}', '${recentGradeFilter}')">${o.lbl}</button>`).join('') +
        `<span style="margin:0 4px;color:var(--border);">|</span>` +
        grdOpts.map(o => `<button type="button" class="btn stepper-btn ${recentGradeFilter === o.k ? 'btn-amber' : ''}" onclick="setRecentFilter('${recentRegionFilter}', '${o.k}')">${o.lbl}</button>`).join('');
    }

    const regionTagMap = buildTradFlagMap();
    const regionTag = (r) => regionTagMap[r] || 'Quốc tế';
    const rows = filtered.map(it => `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:8px 9px;font-weight:750;white-space:nowrap;">${levelPill(it.grade)} <span style="color:var(--muted);font-weight:600;">(${it.code.split('•')[1] ? it.code.split('•')[1].trim() : it.code})</span></td>
        <td style="padding:8px 9px;white-space:nowrap;"><span class="cat-tier-tag">${regionTag(it.region)}</span> <span style="font-size:12.2px;color:var(--muted);font-weight:650;">${it.contest}</span></td>
        <td style="padding:8px 9px;font-weight:700;color:var(--fg);">${String(it.title || '').replace(/^(?:Đề|Bài)\s*[1-4]\s*(\([^)]*\))?\s*:\s*/i, '')}</td>
        <td style="padding:8px 9px;white-space:nowrap;">
          <button type="button" class="btn btn-primary stepper-btn" onclick="jumpFromRecent(${it.id}, ${it.examNum}, 0)">Làm bài</button>
          <button type="button" class="btn stepper-btn" onclick="jumpFromRecent(${it.id}, ${it.examNum}, 4)">Lời giải</button>
        </td>
      </tr>
    `).join('');

    const atlas = (window.US_INTL_CONTEST_GUIDE || []).map(g => {
      const sp = problems.find(x => x.id === g.sampleId);
      const spCode = sp ? `${sp.code}: ${sp.shortTitle}` : `Chuyên đề #${g.sampleId}`;
      return `
      <div style="padding:13px 15px;border-radius:12px;background:var(--card-alt);border:1px solid var(--border);display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:11.2px;font-weight:850;color:var(--primary);text-transform:uppercase;letter-spacing:0.03em;">${g.region} • ${g.ages}</div>
          <div style="font-size:14px;font-weight:850;color:var(--fg);margin:4px 0 6px;line-height:1.35;">${g.name}</div>
          <div style="font-size:12px;color:var(--muted);line-height:1.48;"><b>Thể thức:</b> ${g.format}</div>
          <div style="font-size:12px;color:var(--fg);line-height:1.48;margin-top:4px;"><b>Đặc trưng:</b> ${g.signature}</div>
        </div>
        <button type="button" class="btn-calm-link" onclick="jumpFromRecent(${g.sampleId}, ${g.sampleExam}, 0)">
          <span><b>Tiêu biểu:</b> ${spCode}</span>
          <span class="btn-calm-arrow">→</span>
        </button>
      </div>
      `;
    }).join('');

    const bodyEl = document.getElementById('recent-body');
    if (bodyEl) {
      bodyEl.innerHTML = `
        ${atlas ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:11px;margin-bottom:16px;">${atlas}</div>` : ''}
        <div style="font-size:13px;color:var(--fg);font-weight:800;margin-bottom:8px;padding-top:10px;border-top:1px solid var(--border);">Danh mục ${filtered.length} đề thi tiêu biểu theo khu vực</div>
        <table style="width:100%;border-collapse:collapse;font-size:12.6px;text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);color:var(--muted);">
              <th style="padding:7px 9px;">Khối lớp</th>
              <th style="padding:7px 9px;">Khu vực &amp; Kỳ thi</th>
              <th style="padding:7px 9px;">Tên bài toán</th>
              <th style="padding:7px 9px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }
  }

  window.setRecentFilter = function (reg, grd) {
    recentRegionFilter = reg;
    recentGradeFilter = grd;
    renderRecentVault();
  };

  window.jumpFromRecent = function (id, examNum, targetStage) {
    selectProblem(id, examNum);
    window.switchAppView('studio');
    if (targetStage > 0) applyStage(targetStage, 'proof');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // WINDOW 3: SPOILER-FREE 256-PROBLEM PRACTICE VAULT
  // ==========================================================================
  window.toggleCatalogSpoilerMode = function () {
    catalogShowAnswers = !catalogShowAnswers;
    const btn = document.getElementById('btn-toggle-cat-answers');
    if (btn) {
      btn.textContent = catalogShowAnswers ? '🙈 Ẩn đáp án (Chế độ tự luyện)' : '👁 Hiện đáp án tra cứu';
      btn.classList.toggle('btn-amber', catalogShowAnswers);
    }
    renderCatalogTable();
  };

  window.setCatalogGradeFilter = function (g) {
    catalogGradeFilter = String(g || 'all');
    renderCatalogTable();
  };

  window.setCatalogStatusFilter = function (st) {
    catalogStatusFilter = String(st || 'all');
    renderCatalogTable();
  };

  window.setCatalogTradFilter = function (tr) {
    catalogTradFilter = String(tr || 'all');
    renderCatalogTable();
  };

  window.onCatalogSearch = function (val) {
    catalogSearchQuery = String(val || '').trim().toLowerCase();
    renderCatalogTable();
  };

  function shortCatTitle(t) {
    return String(t || '').replace(/^(?:Đề|Bài)\s*[1-4]\s*(\([^)]*\))?\s*:\s*/i, '');
  }

  function renderCatalogStatusOrAns(key, ansHtml) {
    if (catalogShowAnswers) {
      return `<div class="cat-ans-line">${ansHtml}</div>`;
    }
    const st = masteryStatusOf(key);
    if (st === 'star') return `<span class="cat-status-tag st-star">★ Đã tự giải độc lập</span>`;
    if (st === 'solved') return `<span class="cat-status-tag st-solved">✓ Đã hoàn thành</span>`;
    if (st === 'review') return `<span class="cat-status-tag st-review">↺ Cần tự làm lại</span>`;
    return '';
  }

  function matchesCatStatus(key) {
    if (catalogStatusFilter === 'all') return true;
    const st = masteryStatusOf(key);
    if (catalogStatusFilter === 'todo') return st === 'todo';
    if (catalogStatusFilter === 'review') return st === 'review';
    if (catalogStatusFilter === 'done') return st === 'star' || st === 'solved';
    return true;
  }

  function renderCatalogCell(p, tier, titleStr, ansHtml) {
    const key = p.id + '-' + tier;
    const matchSt = matchesCatStatus(key);
    const dimStyle = matchSt ? '' : 'opacity:0.28;';
    return `
      <td style="padding:9px 8px;${dimStyle}">
        <div class="cat-cell-head">
          <button type="button" class="cat-exam-btn" onclick="jumpFromCatalog(${p.id}, ${tier}, 0)">
            <span class="cat-tier-tag">Bài ${tier}</span>${titleStr}
          </button>
          <span role="button" tabindex="0" class="cat-peek-sol-btn" onclick="jumpFromCatalog(${p.id}, ${tier}, 4)" title="Mở thẳng hồ sơ lời giải 6 mục Bài ${tier}">📖</span>
        </div>
        ${renderCatalogStatusOrAns(key, ansHtml)}
      </td>
    `;
  }

  function renderCatalogTable() {
    const cfEl = document.getElementById('catalog-filters');
    const grandExams = countAllExams(problems);
    const trads = window.TRADITION_CATALOG_V15 || [];
    if (cfEl) {
      const gOpts = [{ k: 'all', lbl: `Tất cả (${grandExams})` }]
        .concat(LEVELS.map(lv => ({ k: String(lv), lbl: levelPill(lv) })));
      const stOpts = [
        { k: 'all', lbl: 'Mọi trạng thái' },
        { k: 'todo', lbl: 'Chưa làm' },
        { k: 'review', lbl: '↺ Cần ôn lại' },
        { k: 'done', lbl: '✓ Đã giải' }
      ];
      const trOpts = [{ k: 'all', lbl: 'Mọi nguồn đề' }]
        .concat(trads.map(t => ({ k: t.key, lbl: t.flag || t.short || t.key })));
      cfEl.innerHTML =
        `<div class="mini-grade-pills">` +
        gOpts.map(o => `<button type="button" class="mini-gpill ${catalogGradeFilter === o.k ? 'active' : ''}" onclick="setCatalogGradeFilter('${o.k}')">${o.lbl}</button>`).join('') +
        `</div>` +
        `<select class="tax-trad-select" aria-label="Lọc theo trạng thái làm bài" onchange="setCatalogStatusFilter(this.value)">` +
        stOpts.map(o => `<option value="${o.k}" ${catalogStatusFilter === o.k ? 'selected' : ''}>${o.lbl}</option>`).join('') +
        `</select>` +
        `<select class="tax-trad-select" aria-label="Lọc theo trường phái" onchange="setCatalogTradFilter(this.value)">` +
        trOpts.map(o => `<option value="${o.k}" ${catalogTradFilter === o.k ? 'selected' : ''}>${o.lbl}</option>`).join('') +
        `</select>` +
        `<input type="search" class="search-input" style="max-width:215px;padding:6px 11px;" placeholder="Tìm tên bài, kỳ thi..." value="${catalogSearchQuery.replace(/"/g, '&quot;')}" oninput="onCatalogSearch(this.value)" />`;
    }

    const catList = problems.filter(p => {
      if (catalogGradeFilter !== 'all' && String(p.grade) !== catalogGradeFilter) return false;
      if (catalogTradFilter !== 'all' && !(Array.isArray(p.traditions) && p.traditions.includes(catalogTradFilter))) return false;
      if (catalogStatusFilter !== 'all') {
        const anyTierMatch = [1, 2, 3, 4].some(k => matchesCatStatus(p.id + '-' + k));
        if (!anyTierMatch) return false;
      }
      if (!catalogSearchQuery) return true;
      const hay = [
        p.code, p.shortTitle, p.exam,
        p.exam2 && p.exam2.title, p.exam2 && p.exam2.exam,
        p.exam3 && p.exam3.title, p.exam3 && p.exam3.exam,
        p.exam4 && p.exam4.title, p.exam4 && p.exam4.exam,
        catalogShowAnswers ? p.finalAnswerHtml : ''
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(catalogSearchQuery);
    });

    let lastSection = '';
    const rows = catList.map(p => {
      const secKey = `${levelLabel(p.grade)} — ${p.domainIcon || '①'} ${p.domainLabel || 'Chuyên đề'}`;
      let headerRow = '';
      if (secKey !== lastSection) {
        lastSection = secKey;
        headerRow = `
          <tr style="background:var(--card-alt);border-top:2px solid var(--border-bright);border-bottom:1.5px solid var(--border);">
            <td colspan="5" style="padding:10px 12px;font-weight:900;font-size:15.5px;color:var(--fg);">${secKey}</td>
          </tr>
        `;
      }
      return headerRow + `
        <tr style="border-bottom:1px solid var(--border);vertical-align:top;">
          <td style="padding:9px 8px;font-weight:800;white-space:nowrap;color:var(--blue);">
            ${p.code}
            <div style="font-size:10.6px;font-weight:650;color:var(--muted);margin-top:2px;">${tradFlagsOf(p)}</div>
          </td>
          ${renderCatalogCell(p, 1, p.shortTitle, p.finalAnswerHtml)}
          ${p.exam2 ? renderCatalogCell(p, 2, shortCatTitle(p.exam2.title), p.exam2.finalAnswerHtml) : '<td>—</td>'}
          ${p.exam3 ? renderCatalogCell(p, 3, shortCatTitle(p.exam3.title), p.exam3.finalAnswerHtml) : '<td>—</td>'}
          ${p.exam4 ? renderCatalogCell(p, 4, shortCatTitle(p.exam4.title), p.exam4.finalAnswerHtml) : '<td>—</td>'}
        </tr>
      `;
    }).join('');

    const bodyEl = document.getElementById('catalog-body');
    if (bodyEl) {
      bodyEl.innerHTML = `
        <table style="width:100%;border-collapse:collapse;font-size:12.4px;text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);color:var(--muted);">
              <th style="padding:8px;">Mã CĐ</th>
              <th style="padding:8px;">Bài 1 • Bài Mẫu (Đa Cách)</th>
              <th style="padding:8px;">Bài 2 • Biến Đổi Tương Tự</th>
              <th style="padding:8px;">Bài 3 • Vận Dụng Thực Chiến</th>
              <th style="padding:8px;">Bài 4 • Thử Thách Nâng Cao</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      enhanceMathAndSvgLinks();
    }
  }

  // Default targetStage = 0 (Practice without spoiling the answer!)
  window.jumpFromCatalog = function (id, examNum, targetStage) {
    selectProblem(id, examNum);
    window.switchAppView('studio');
    if (typeof targetStage === 'number' && targetStage > 0) {
      viewedSolByExam[id + '-' + examNum] = true;
      applyStage(targetStage, 'proof');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // PROGRESSIVE ANSWER CHECKING & MULTI-STEP COACHING
  // ==========================================================================
  window.checkUserAnswer = function () {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const subObj = getSubExamObj(prob);
    const activeObj = subObj || prob;
    const accepted = activeObj.acceptedAnswers || [];
    const tolObj = activeObj.answerTolerance || null;
    const unitStr = activeObj.answerUnit || '';
    const inp = document.getElementById('ans-input');
    const rawInputStr = String((inp && inp.value) || '').trim();
    const fb = document.getElementById('ans-feedback');
    const examKey = currentExamKey();

    const gradeRes = gradeScientificAnswer(rawInputStr, accepted, tolObj, unitStr);
    if (gradeRes.status === 'empty') {
      fb.className = 'feedback-msg';
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = 'Hãy nhập đáp số của bạn vào ô trước khi bấm Chấm bài.';
      return;
    }

    if (gradeRes.status === 'correct') {
      stopWalkthroughTimer();
      const independent = !viewedSolByExam[examKey] && !usedHintByExam[examKey];
      solvedSet.add(examKey);
      masteryMap[examKey] = viewedSolByExam[examKey] ? 'review' : (independent ? 'star' : 'solved');
      saveSolved();
      playGentleSuccessChime();

      currentStage = 4;
      activeSolPane = 'proof';
      activeSolIdx = 'all';
      proofChunksShown = 99;
      if (typeof window.VIZ_ACTIVE_SET_STAGE === 'function') {
        window.VIZ_ACTIVE_SET_STAGE(4);
      }
      renderStrip();
      renderProblemContent(prob);
      syncStepperUI(prob);
      enhanceMathAndSvgLinks();

      const inpAfter = document.getElementById('ans-input');
      if (inpAfter) {
        inpAfter.value = rawInputStr;
        inpAfter.classList.add('input-correct');
      }
      const fbNew = document.getElementById('ans-feedback');
      fbNew.className = 'feedback-msg celebrate-pop';
      fbNew.style.background = 'var(--primary-soft)';
      fbNew.style.color = 'var(--primary)';
      const badgeTxt = independent ? '★ Tự giải độc lập xuất sắc!' : '✓ Chính xác!';
      const quickCalcNote = activeObj && activeObj.answerCalcHtml
        ? `<div style="width:100%;font-size:13.2px;font-weight:500;color:var(--fg);margin-top:4px;padding-top:6px;border-top:1px dashed rgba(16,185,129,0.35);"><b>🧮 Tóm tắt phép tính chốt:</b> ${activeObj.answerCalcHtml}</div>`
        : '';
      let nextSprintBtn = '';
      if (sprintItems.length > 0 && sprintIdx < sprintItems.length - 1) {
        nextSprintBtn = `<button type="button" class="btn btn-primary stepper-btn" onclick="jumpSprintSlot(${sprintIdx + 1})">Sang Câu ${sprintIdx + 2}/4 →</button>`;
      }
      fbNew.innerHTML = `<span>${badgeTxt} Lời giải chi tiết từng bước, đa góc nhìn và khung kiểm chứng đáp số đã mở bên dưới.</span>${nextSprintBtn}${quickCalcNote}`;
      spawnSolveConfettiBurst(fbNew, independent);
      enhanceMathAndSvgLinks();
      return;
    }

    fb.className = 'feedback-msg';
    if (gradeRes.status === 'unsimplified') {
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = `💡 Giá trị phân số "${gradeRes.raw}" ĐÃ ĐÚNG nhưng chưa tối giản! Hãy rút gọn tử và mẫu về phân số tối giản rồi bấm Chấm bài lại nhé.`;
      return;
    }

    // Gentle shake + progressive coaching + smart scientific error diagnosis
    attemptCountByExam[examKey] = (attemptCountByExam[examKey] || 0) + 1;
    const tries = attemptCountByExam[examKey];
    if (!solvedSet.has(examKey) && tries >= 2) {
      masteryMap[examKey] = 'review';
      saveSolved();
    }
    if (inp) {
      inp.classList.remove('input-shake');
      void inp.offsetWidth;
      inp.classList.add('input-shake');
    }

    const diagTipHtml = diagnoseScientificNumericMistake(rawInputStr, accepted, tolObj, unitStr);
    fb.style.background = 'var(--rose-soft)';
    fb.style.color = 'var(--rose)';
    if (tries === 1) {
      fb.innerHTML = `
        <span>Chưa khớp đáp số — đừng vội xem lời giải, thử kiểm tra lại điều kiện hoặc mở Gợi ý Tầng 1 nhé!</span>
        <button type="button" class="btn btn-amber stepper-btn" onclick="unlockHintTier(1)">💡 Mở Gợi ý Tầng 1</button>
        ${diagTipHtml}
      `;
    } else {
      fb.innerHTML = `
        <span>Lần thử #${tries} chưa khớp — bạn có thể xem tiếp Gợi ý Tầng 2 hoặc bật Bước 1 trên Mô hình.</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-amber stepper-btn" onclick="unlockHintTier(2)">🔑 Gợi ý Tầng 2</button>
          <button type="button" class="btn stepper-btn" onclick="setWalkthroughStage(1)">▶ Mở Bước 1</button>
        </div>
        ${diagTipHtml}
      `;
    }
  };

  window.navStep = function (delta) {
    const idx = problems.findIndex(p => p.id === currentId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < problems.length) {
      const target = problems[nextIdx];
      if (gradeFilter !== 'all') gradeFilter = String(target.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(target.id, 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  function syncDynamicCatalogCounters() {
    const nProbs = problems.length;
    const nExams = countAllExams(problems);
    const nFormulas = Object.keys(window.FORMULA_ENCYCLOPEDIA_V22 || {}).length || nProbs;
    const nBooks = (window.WORLD_OLYMPIAD_LIBRARY_V15 || []).length || 8;
    const nOrgs = (window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES || []).length || 0;
    const nContests = (window.US_INTL_CONTEST_GUIDE || []).length || 8;
    const nTrads = (window.TRADITION_CATALOG_V15 || []).length || 6;
    const nExamSets = (window.EXAM_SETS_DATA || []).length || 8;
    const brandName = CFG.brandTitle || 'STEM Olympiad';
    const encTitle = CFG.encyclopediaLabel || 'Định Luật & Công Thức';

    if (CFG.subjectKey) {
      document.documentElement.setAttribute('data-subject', CFG.subjectKey);
    }
    document.title = `${brandName} Studio | 4 Cấp Độ (L6–12) • ${nProbs} Chuyên Đề • ${nExams} Bài & ${nExamSets} Bộ Đề Thi Quốc Tế`;
    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setTxt('brand-main-title', brandName);
    setTxt('brand-main-symbol', CFG.brandSymbol || '⚡');
    setTxt('hero-total-pill', `L6–12 • ${nExams} Bài ▾`);
    setTxt('tab-cnt-curriculum', String(nProbs));
    setTxt('tab-cnt-vault', `${nExamSets} Đề·${nExams}`);
    setTxt('btn-ctx-curriculum', `Lộ trình ${nProbs} CĐ`);
    setTxt('btn-ctx-exams', `⏱ ${nExamSets} Bộ Đề Thi`);
    setTxt('cur-strip-title', `LỘ TRÌNH ${nProbs} CHUYÊN ĐỀ (4 CẤP ĐỘ) & BẢN ĐỒ LÀM CHỦ 6 TRỤC CHUYÊN MÔN`);
    setTxt('vault-strip-title', `${nExamSets} BỘ ĐỀ THI ĐA CẤP ĐỘ & DANH MỤC ${nExams} BÀI CHUYÊN KHẢO`);
    setTxt('vault-main-heading', `Mục Lục Học Sâu ${nProbs} Chuyên Đề × 4 Bài Phân Bậc (${nExams} Bài Chuyên Khảo)`);
    setTxt('lib-strip-title', nOrgs > 0
      ? `BÁCH KHOA ${nFormulas} ${encTitle.toUpperCase()} • ${nOrgs} TỔ CHỨC THẾ GIỚI • ${nContests} KỲ THI & ${nBooks} GIÁO TRÌNH`
      : `BÁCH KHOA ${nFormulas} ${encTitle.toUpperCase()} • ${nTrads} NGUỒN QUỐC TẾ & TỦ SÁCH KINH ĐIỂN`);
    if (nOrgs > 0) {
      setTxt('btn-lib-tab-orgs', `🌐 ${nOrgs} Tổ chức & Kho đề mở`);
      setTxt('orgs-main-heading', `${nOrgs} Tổ Chức Hóa Học, Hiệp Hội Khoa Học & Kho Đề Mở Chính Thức Trên Khắp Thế Giới`);
    }
    setTxt('btn-lib-tab-formulas', `📐 ${nFormulas} ${encTitle}`);
    setTxt('btn-lib-tab-books', `📚 ${nBooks} Giáo trình Kinh điển`);
    setTxt('btn-lib-tab-atlas', `🗺️ ${nTrads} Nguồn & ${nContests} Kỳ thi`);
    setTxt('formula-main-heading', `Bách Khoa ${nFormulas} ${encTitle}, Bản Chất & Ứng Dụng Thực Tiễn (Lớp 6 – Lớp 12)`);
    setTxt('books-main-heading', `${nBooks} Bộ Giáo Trình & Tuyển Tập ${brandName} Quốc Tế (THCS – THPT – Quốc Tế)`);
    setTxt('atlas-main-heading', `Bản Đồ ${nTrads} Trường Phái & ${nContests} Kỳ Thi Quốc Tế Từ THCS Đến Olympiad Đỉnh Cao`);
    setTxt('btn-vmode-catalog-lbl', `📋 Danh Mục ${nExams} Bài Theo ${nProbs} Chuyên Đề`);

    // Render subject-specific quick symbol keypad if configured
    const keypad = document.getElementById('math-keypad');
    if (keypad && Array.isArray(CFG.keypadTokens) && CFG.keypadTokens.length) {
      keypad.innerHTML = `<span class="mkey-label">Ký hiệu nhanh:</span>` +
        CFG.keypadTokens.map(t =>
          `<button type="button" class="mkey-btn" onmousedown="insertMathToken(event, '${String(t.insert).replace(/'/g, "\\'")}')" title="${t.title || t.label}">${t.label}</button>`
        ).join('') +
        `<button type="button" class="mkey-btn mkey-clear" onmousedown="insertMathToken(event, 'CLEAR')" title="Xóa ô nhập">⌫</button>`;
    }
  }

  // Expose shared runtime bridge for Exam Studio, Review Notebook & Parametric Infinite Drill
  window.OLYMPIAD_RUNTIME = {
    getCurrentProblemId: () => currentId,
    getCurrentSubExam: () => subExam,
    gradeAnswer: function (rawInputStr, accepted, toleranceObj, unitStr) {
      return gradeScientificAnswer(rawInputStr, accepted, toleranceObj, unitStr);
    },
    recordExamOutcome: function (examKey, isCorrect) {
      if (!examKey) return;
      if (isCorrect) {
        solvedSet.add(examKey);
        if (!masteryMap[examKey] || masteryMap[examKey] === 'review') {
          masteryMap[examKey] = 'solved';
        }
      } else {
        if (!solvedSet.has(examKey)) {
          masteryMap[examKey] = 'review';
        } else {
          masteryMap[examKey] = 'review';
        }
      }
      saveSolved();
      renderStrip();
    },
    getReviewKeys: function () {
      return Object.keys(masteryMap).filter(k => masteryMap[k] === 'review');
    },
    getMasteryStatus: function (examKey) {
      return masteryMap[examKey] || (solvedSet.has(examKey) ? 'solved' : 'unsolved');
    },
    clearReviewKey: function (examKey) {
      if (masteryMap[examKey] === 'review') {
        masteryMap[examKey] = solvedSet.has(examKey) ? 'solved' : '';
        if (!masteryMap[examKey]) delete masteryMap[examKey];
        saveSolved();
        renderStrip();
      }
    },
    openExamWithFullSolution: function (probId, examIdx) {
      window.switchAppView('studio');
      selectProblem(probId, examIdx || 1);
      window.setWalkthroughStage(4);
      window.setSolutionPane('proof');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    openExamCleanPractice: function (probId, examIdx) {
      window.switchAppView('studio');
      selectProblem(probId, examIdx || 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    formatSolutionSteps: function (rawHtml) {
      return formatEditorialSolutionHtml(rawHtml, '', true);
    },
    openScientificReference: function (examRestricted) {
      window.toggleScientificRefDrawer(true, Boolean(examRestricted));
    },
    playSuccessChime: playGentleSuccessChime,
    enhanceMath: enhanceMathAndSvgLinks
  };

  // ==========================================================================
  // V4.5 PART 1: 60FPS LAB SWEEP, CROSSHAIR, STEP MASTERY & DIAGNOSTIC TUTOR
  // ==========================================================================
  let activeSweepRaf = null;
  let activeSweepSlider = null;
  let activeSweepDir = 1;
  let activeSweepSpeed = 1;
  let activeSweepLastTs = 0;
  let vizCrosshairEnabled = false;

  function stopAllSliderSweeps() {
    if (activeSweepRaf) {
      cancelAnimationFrame(activeSweepRaf);
      activeSweepRaf = null;
    }
    activeSweepSlider = null;
    activeSweepLastTs = 0;
    document.querySelectorAll('.v45-play-btn.playing').forEach(b => {
      b.classList.remove('playing');
      b.textContent = '▶ Quét';
    });
  }

  function startSliderSweep(slider, playBtn) {
    if (activeSweepSlider === slider && activeSweepRaf) {
      stopAllSliderSweeps();
      return;
    }
    stopAllSliderSweeps();
    activeSweepSlider = slider;
    playBtn.classList.add('playing');
    playBtn.textContent = '⏸ Dừng';

    const min = parseFloat(slider.min || '0');
    const max = parseFloat(slider.max || '100');
    const span = Math.max(1e-9, max - min);
    const stepRaw = parseFloat(slider.step || '0');
    let cur = parseFloat(slider.value || String(min));
    if (cur >= max - span * 0.02) activeSweepDir = -1;
    else if (cur <= min + span * 0.02) activeSweepDir = 1;

    const tick = (ts) => {
      if (activeSweepSlider !== slider || !document.body.contains(slider)) {
        stopAllSliderSweeps();
        return;
      }
      if (!activeSweepLastTs) activeSweepLastTs = ts;
      const dt = Math.min(0.06, Math.max(0.001, (ts - activeSweepLastTs) / 1000));
      activeSweepLastTs = ts;

      cur += activeSweepDir * (span / 6.5) * activeSweepSpeed * dt;
      if (cur >= max) { cur = max; activeSweepDir = -1; }
      else if (cur <= min) { cur = min; activeSweepDir = 1; }

      let snapped = cur;
      if (stepRaw > 0) {
        const decimals = (String(slider.step).split('.')[1] || '').length;
        snapped = +(min + Math.round((cur - min) / stepRaw) * stepRaw).toFixed(Math.min(6, decimals));
        snapped = Math.max(min, Math.min(max, snapped));
      }
      if (String(snapped) !== slider.value) {
        slider.value = String(snapped);
        slider.dispatchEvent(new Event('input', { bubbles: true }));
      }
      activeSweepRaf = requestAnimationFrame(tick);
    };
    activeSweepRaf = requestAnimationFrame(tick);
  }

  function toggleFirstSliderSweep() {
    const btn = document.querySelector('#viz-mount .v45-play-btn');
    if (btn) btn.click();
  }

  function injectUniversalSliderSimControls() {
    const mount = document.getElementById('viz-mount');
    if (!mount) return;
    mount.querySelectorAll('input[type="range"]').forEach(slider => {
      if (slider.getAttribute('data-v45-enhanced')) return;
      slider.setAttribute('data-v45-enhanced', '1');

      const min = parseFloat(slider.min || '0');
      const max = parseFloat(slider.max || '100');
      const step = parseFloat(slider.step || ((max - min) / 100)) || 1;
      const decimals = (String(slider.step || '').split('.')[1] || '').length;

      const setSliderVal = (v) => {
        const cl = Math.max(min, Math.min(max, v));
        const sn = +(min + Math.round((cl - min) / step) * step).toFixed(Math.min(6, Math.max(decimals, 2)));
        slider.value = String(Math.max(min, Math.min(max, sn)));
        slider.dispatchEvent(new Event('input', { bubbles: true }));
      };

      slider.addEventListener('pointerdown', () => {
        if (activeSweepSlider === slider) stopAllSliderSweeps();
      });

      const bar = document.createElement('div');
      bar.className = 'v45-sim-bar';
      bar.innerHTML = `
        <div class="v45-sim-left">
          <button type="button" data-v45-sim="1" class="v45-sim-btn v45-play-btn" title="Chạy quét tham số liên tục mượt 60fps (Phím Space)">▶ Quét</button>
          <button type="button" data-v45-sim="1" class="v45-sim-btn v45-spd-btn" title="Đổi tốc độ quét mô phỏng">${activeSweepSpeed}×</button>
          <button type="button" data-v45-sim="1" class="v45-sim-btn v45-dec-btn" title="Giảm 1 nấc chia nhỏ nhất">−</button>
          <button type="button" data-v45-sim="1" class="v45-sim-btn v45-inc-btn" title="Tăng 1 nấc chia nhỏ nhất">+</button>
        </div>
        <div class="v45-sim-right">
          <button type="button" data-v45-sim="1" class="v45-sim-chip" data-pct="0" title="Nhảy về biên cực tiểu">0%</button>
          <button type="button" data-v45-sim="1" class="v45-sim-chip" data-pct="0.25">25%</button>
          <button type="button" data-v45-sim="1" class="v45-sim-chip" data-pct="0.5" title="Nhảy tới điểm giữa">50%</button>
          <button type="button" data-v45-sim="1" class="v45-sim-chip" data-pct="0.75">75%</button>
          <button type="button" data-v45-sim="1" class="v45-sim-chip" data-pct="1" title="Nhảy tới biên cực đại">100%</button>
        </div>
      `;
      slider.insertAdjacentElement('afterend', bar);

      const playBtn = bar.querySelector('.v45-play-btn');
      const spdBtn = bar.querySelector('.v45-spd-btn');
      playBtn.addEventListener('click', () => startSliderSweep(slider, playBtn));
      spdBtn.addEventListener('click', () => {
        activeSweepSpeed = activeSweepSpeed === 1 ? 2 : (activeSweepSpeed === 2 ? 0.5 : 1);
        document.querySelectorAll('#viz-mount .v45-spd-btn').forEach(b => { b.textContent = activeSweepSpeed + '×'; });
      });
      bar.querySelector('.v45-dec-btn').addEventListener('click', () => {
        stopAllSliderSweeps();
        setSliderVal(parseFloat(slider.value || String(min)) - step);
      });
      bar.querySelector('.v45-inc-btn').addEventListener('click', () => {
        stopAllSliderSweeps();
        setSliderVal(parseFloat(slider.value || String(min)) + step);
      });
      bar.querySelectorAll('.v45-sim-chip').forEach(ch => {
        ch.addEventListener('click', () => {
          stopAllSliderSweeps();
          const p = parseFloat(ch.getAttribute('data-pct') || '0');
          setSliderVal(min + p * (max - min));
        });
      });
    });
  }

  window.toggleVizCrosshair = function (force) {
    vizCrosshairEnabled = typeof force === 'boolean' ? force : !vizCrosshairEnabled;
    const btn = document.getElementById('btn-viz-crosshair');
    if (btn) btn.classList.toggle('active-tool', vizCrosshairEnabled);
    const svg = document.querySelector('#viz-mount svg');
    if (svg) {
      svg.classList.toggle('v45-crosshair-mode', vizCrosshairEnabled);
      const g = svg.querySelector('g[data-v45-crosshair]');
      if (g && !vizCrosshairEnabled) g.setAttribute('display', 'none');
    }
    if (!vizCrosshairEnabled) showVizHoverTooltip('');
    else showVizHoverTooltip('✥ Rê chuột lên đồ thị / hình vẽ để dóng tia ngang – dọc & đọc tỉ lệ tọa độ');
  };

  function attachVizCrosshairListeners() {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) return;
    svg.classList.toggle('v45-crosshair-mode', vizCrosshairEnabled);
    if (svg.getAttribute('data-v45-xhair-bound')) return;
    svg.setAttribute('data-v45-xhair-bound', '1');
    const ns = 'http://www.w3.org/2000/svg';

    svg.addEventListener('pointermove', (e) => {
      if (!vizCrosshairEnabled) return;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vb = (svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width)
        ? svg.viewBox.baseVal
        : { x: 0, y: 0, width: 520, height: 276 };
      const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const sx = vb.x + rx * vb.width;
      const sy = vb.y + ry * vb.height;

      v24VizMutGuard = true;
      try {
        let g = svg.querySelector('g[data-v45-crosshair]');
        if (!g) {
          g = document.createElementNS(ns, 'g');
          g.setAttribute('data-v45-crosshair', '1');
          g.setAttribute('pointer-events', 'none');
          g.innerHTML = `
            <line data-xh="v" x1="0" y1="0" x2="0" y2="${vb.height}" stroke="#10b981" stroke-width="1.15" stroke-dasharray="4,3" stroke-opacity="0.85"/>
            <line data-xh="h" x1="0" y1="0" x2="${vb.width}" y2="0" stroke="#10b981" stroke-width="1.15" stroke-dasharray="4,3" stroke-opacity="0.85"/>
            <circle data-xh="c" cx="0" cy="0" r="3.2" fill="none" stroke="#10b981" stroke-width="1.4"/>
          `;
          svg.appendChild(g);
        }
        g.removeAttribute('display');
        const lv = g.querySelector('[data-xh="v"]');
        const lh = g.querySelector('[data-xh="h"]');
        const cc = g.querySelector('[data-xh="c"]');
        if (lv) { lv.setAttribute('x1', sx.toFixed(1)); lv.setAttribute('x2', sx.toFixed(1)); }
        if (lh) { lh.setAttribute('y1', sy.toFixed(1)); lh.setAttribute('y2', sy.toFixed(1)); }
        if (cc) { cc.setAttribute('cx', sx.toFixed(1)); cc.setAttribute('cy', sy.toFixed(1)); }
      } finally {
        releaseVizMutGuardMicrotask();
      }
      showVizHoverTooltip(`✥ Tia dóng: X = ${sx.toFixed(0)} (${(rx * 100).toFixed(1)}%) · Y = ${sy.toFixed(0)} (${((1 - ry) * 100).toFixed(1)}% từ đáy)`);
    });

    svg.addEventListener('pointerleave', () => {
      if (!vizCrosshairEnabled) return;
      const g = svg.querySelector('g[data-v45-crosshair]');
      if (g) g.setAttribute('display', 'none');
      showVizHoverTooltip('');
    });
  }

  function highlightSyncedProofStepCard(st) {
    document.querySelectorAll('#sol-body .sol-step-card.viz-synced-step').forEach(el => el.classList.remove('viz-synced-step'));
    document.querySelectorAll('#sol-body .sol-step-viz-sync-btn.active').forEach(el => el.classList.remove('active'));
    if (st < 1 || st > 4) return;
    const card = document.querySelector(`#sol-body .sol-step-card[data-step-num="${st}"]`);
    if (card) {
      card.classList.add('viz-synced-step');
      const btn = card.querySelector('.sol-step-viz-sync-btn');
      if (btn) btn.classList.add('active');
    }
  }

  window.toggleStepMastered = function (stepKey, btnEl) {
    if (!stepKey) return;
    if (stepMasteryMap[stepKey]) delete stepMasteryMap[stepKey];
    else stepMasteryMap[stepKey] = true;
    try { localStorage.setItem(STORAGE_PREFIX + 'steps_v45', JSON.stringify(stepMasteryMap)); } catch (_) {}
    const on = Boolean(stepMasteryMap[stepKey]);
    if (btnEl) {
      btnEl.classList.toggle('checked', on);
      btnEl.textContent = on ? '✓ Đã hiểu' : '○ Đã hiểu?';
      const card = btnEl.closest('.sol-step-card');
      if (card) card.classList.toggle('step-mastered', on);
    }
    const prob = problems.find(p => p.id === currentId);
    if (prob) syncSolutionBlueprintStrip(prob, getSubExamObj(prob));
  };

  window.copySolutionStepText = function (btnEl) {
    if (!btnEl) return;
    const card = btnEl.closest('.sol-step-card');
    if (!card) return;
    const headTxt = (card.querySelector('.sol-step-badge') ? card.querySelector('.sol-step-badge').textContent : '') +
      (card.querySelector('.sol-step-heading') ? ': ' + card.querySelector('.sol-step-heading').textContent : '');
    const bodyEl = card.querySelector('.sol-step-body');
    const bodyTxt = bodyEl ? (bodyEl.innerText || bodyEl.textContent || '').replace(/\n{3,}/g, '\n\n').trim() : '';
    const full = (headTxt ? headTxt + '\n' : '') + bodyTxt;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(() => {
        const old = btnEl.textContent;
        btnEl.textContent = '✓ Đã chép!';
        setTimeout(() => { btnEl.textContent = old; }, 1300);
      }).catch(() => {});
    }
  };

  window.copyCoreCalcSummary = function (btnEl) {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const activeObj = getSubExamObj(prob) || prob;
    const tmp = document.createElement('div');
    tmp.innerHTML = (activeObj.answerCalcHtml || '') + '\n' + (activeObj.finalAnswerHtml || '');
    const txt = `${prob.code} · Bài ${subExam}/4: ${(tmp.textContent || '').trim()}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (btnEl) {
          const old = btnEl.textContent;
          btnEl.textContent = '✓ Đã chép tóm tắt!';
          setTimeout(() => { btnEl.textContent = old; }, 1400);
        }
      }).catch(() => {});
    }
  };

  function syncSolutionBlueprintStrip(prob, subObj) {
    const solSec = document.getElementById('sol-section');
    if (!solSec || !prob) return;
    let strip = document.getElementById('sol-blueprint-strip');
    if (!strip) {
      strip = document.createElement('div');
      strip.id = 'sol-blueprint-strip';
      strip.className = 'sol-blueprint-strip';
      solSec.insertBefore(strip, solSec.firstChild);
    }
    const waysCnt = !subObj ? ((prob.solutions || []).length || 2) : (subObj.secondWayHtml ? 2 : 1);
    const cards = Array.from(document.querySelectorAll('#sol-body .sol-step-card .sol-step-check-btn'));
    const totalSteps = cards.length;
    const doneSteps = cards.filter(b => b.classList.contains('checked')).length;
    const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;
    const activeObj = subObj || prob;
    strip.innerHTML = `
      <div class="sol-bp-tags">
        <span class="sol-bp-pill">🧭 ${waysCnt} cách giải độc lập</span>
        <span class="sol-bp-pill">📑 ${totalSteps || 4} nhịp biến đổi không nhảy bước</span>
        ${activeObj.answerUnit ? `<span class="sol-bp-pill">📏 Đơn vị đích: <code>${activeObj.answerUnit}</code></span>` : ''}
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
        ${totalSteps > 0 ? `
          <div class="sol-bp-mastery" title="Tích chọn ○ Đã hiểu? ở từng bước để tự kiểm soát mức độ nắm vững">
            <span>✓ Hiểu sâu: ${doneSteps}/${totalSteps} bước</span>
            <span class="sol-bp-bar"><span class="sol-bp-bar-fill" style="width:${pct}%"></span></span>
          </div>
        ` : ''}
        <button type="button" class="btn-strip-action" onclick="copyCoreCalcSummary(this)" title="Sao chép chuỗi phép tính cốt lõi & đáp số">📋 Chép tóm tắt</button>
      </div>
    `;
  }

  function diagnoseScientificNumericMistake(rawInputStr, acceptedList, tolObj, unitStr) {
    const uVal = parseScientificNumericValue(rawInputStr, unitStr);
    if (Number.isNaN(uVal) || !Number.isFinite(uVal)) return '';
    let target = (tolObj && typeof tolObj.value === 'number') ? tolObj.value : NaN;
    if (Number.isNaN(target) && Array.isArray(acceptedList) && acceptedList.length) {
      target = parseScientificNumericValue(acceptedList[0], unitStr);
    }
    if (Number.isNaN(target) || !Number.isFinite(target) || target === 0) return '';

    if (Math.abs(uVal + target) <= Math.max(1e-6, Math.abs(target) * 0.025)) {
      return `<div class="ans-diag-callout">🧭 <b>Chẩn đoán dấu (±):</b> Độ lớn số học của bạn đã rất sát nhưng bị <b>ngược dấu âm/dương</b> — hãy kiểm tra lại chiều dương trục tọa độ hoặc quy ước dấu thu nhiệt (+) / tỏa nhiệt (−)!</div>`;
    }
    const absRatio = Math.abs(uVal / target);
    if (absRatio > 0) {
      const log10 = Math.log10(absRatio);
      const nearPow = Math.round(log10);
      if (Math.abs(nearPow) >= 1 && Math.abs(nearPow) <= 6 && Math.abs(log10 - nearPow) < 0.012) {
        return `<div class="ans-diag-callout">📏 <b>Chẩn đoán bậc đơn vị (×10<sup>${nearPow}</sup>):</b> Kết quả của bạn lệch đúng cỡ <code>10<sup>${Math.abs(nearPow)}</sup></code> lần — hãy kiểm tra lại bước đổi đơn vị SI (ví dụ <code>cm ↔ m</code>, <code>mL ↔ L</code>, <code>g ↔ kg</code>, <code>kJ ↔ J</code>, <code>mV ↔ V</code>) hoặc đơn vị yêu cầu ở ô nhập!</div>`;
      }
      if (Math.abs(absRatio - 2) < 0.028 || Math.abs(absRatio - 0.5) < 0.015) {
        return `<div class="ans-diag-callout">⚖️ <b>Chẩn đoán hệ số 2:</b> Giá trị của bạn lệch xấp xỉ <b>2 lần</b> (hoặc <b>1/2</b>) — hãy rà lại xem bài toán có quãng đường khứ hồi <code>2L</code>, đường kính vs bán kính <code>d = 2r</code>, hệ số <code>1/2</code> động năng/tụ điện hay hệ số tỉ lượng phản ứng <code>1 : 2</code> không!</div>`;
      }
      if (Math.abs(absRatio - 1) < 0.048) {
        return `<div class="ans-diag-callout">🔬 <b>Rất sát đáp số chuẩn (lệch &lt; 4.8%):</b> Hướng giải của bạn có vẻ đã đúng nhưng bị trượt làm tròn trung gian — hãy giữ ít nhất 4 chữ số có nghĩa (hoặc biểu thức phân số) đến phép tính cuối cùng!</div>`;
      }
    }
    return '';
  }

  function spawnSolveConfettiBurst(hostEl, isStar) {
    if (!hostEl || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    hostEl.classList.add('v45-confetti-host');
    const colors = isStar
      ? ['#10b981', '#fbbf24', '#38bdf8', '#a78bfa', '#34d399']
      : ['#10b981', '#38bdf8', '#34d399'];
    const count = isStar ? 18 : 10;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'v45-confetti-dot';
      const ang = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.17);
      const dist = 28 + Math.random() * 48;
      dot.style.left = (18 + Math.random() * 64) + '%';
      dot.style.top = '45%';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      dot.style.setProperty('--dy', (Math.sin(ang) * dist - 18).toFixed(1) + 'px');
      dot.style.setProperty('--rot', Math.round(Math.random() * 260 - 130) + 'deg');
      hostEl.appendChild(dot);
      setTimeout(() => dot.remove(), 880);
    }
  }

  // ==========================================================================
  // V4.5 PART 2: INTERACTIVE SCIENTIFIC REFERENCE, PERIODIC TABLE & CONVERTERS
  // ==========================================================================
  let sciRefOpen = false;
  let sciRefRestricted = false;
  let sciRefTab = 'tab1';
  let ptableSelectedZ = 29;
  let ptableQuery = '';

  const PHYS_CONSTS = [
    { sym: 'c', val: '2.99792458 × 10⁸ m/s', copy: '3e8', name: 'Tốc độ ánh sáng chân không (SI chính xác)' },
    { sym: 'h', val: '6.62607015 × 10⁻³⁴ J·s', copy: '6.626e-34', name: 'Hằng số lượng tử Planck' },
    { sym: 'e', val: '1.602176634 × 10⁻¹⁹ C', copy: '1.602e-19', name: 'Điện tích nguyên tố' },
    { sym: 'Nₐ', val: '6.02214076 × 10²³ mol⁻¹', copy: '6.022e23', name: 'Hằng số Avogadro' },
    { sym: 'R', val: '8.3144626 J/(mol·K)', copy: '8.314', name: 'Hằng số khí lý tưởng phổ quát' },
    { sym: 'k_B', val: '1.380649 × 10⁻²³ J/K', copy: '1.381e-23', name: 'Hằng số Boltzmann' },
    { sym: 'mₑ', val: '9.10938 × 10⁻³¹ kg (0.511 MeV/c²)', copy: '9.109e-31', name: 'Khối lượng nghỉ electron' },
    { sym: 'mₚ', val: '1.67262 × 10⁻²⁷ kg (938.27 MeV/c²)', copy: '1.673e-27', name: 'Khối lượng nghỉ proton' },
    { sym: '1 u', val: '1.66054 × 10⁻²⁷ kg (931.494 MeV/c²)', copy: '931.5', name: 'Đơn vị khối lượng nguyên tử' },
    { sym: 'ε₀', val: '8.85419 × 10⁻¹² F/m (k = 8.988×10⁹)', copy: '8.854e-12', name: 'Hằng số điện môi chân không' },
    { sym: 'μ₀', val: '4π × 10⁻⁷ N/A² (1.2566 × 10⁻⁶)', copy: '1.2566e-6', name: 'Độ từ thẩm chân không' },
    { sym: 'G', val: '6.67430 × 10⁻¹¹ N·m²/kg²', copy: '6.674e-11', name: 'Hằng số hấp dẫn Newton' },
    { sym: 'σ', val: '5.67037 × 10⁻⁸ W/(m²·K⁴)', copy: '5.67e-8', name: 'Hằng số bức xạ Stefan–Boltzmann' },
    { sym: 'b_W', val: '2.89777 × 10⁻³ m·K', copy: '2.898e-3', name: 'Hằng số dịch chuyển bức xạ Wien' },
    { sym: 'hc', val: '1239.84 eV·nm (1.9864 × 10⁻²⁵ J·m)', copy: '1240', name: 'Tích lượng tử phôtôn tính nhanh' },
    { sym: 'ω_⊕', val: '7.2921 × 10⁻⁵ rad/s', copy: '7.29e-5', name: 'Tốc độ góc tự quay Trái Đất (Coriolis)' },
    { sym: '1 AU', val: '1.49598 × 10¹¹ m (≈ 1.50 × 10⁸ km)', copy: '1.5e11', name: 'Đơn vị thiên văn Mặt Trời – Trái Đất' },
    { sym: 'M_⊙', val: '1.9889 × 10³⁰ kg (R_⊙ = 6.96 × 10⁸ m)', copy: '1.989e30', name: 'Khối lượng & Bán kính Mặt Trời' },
    { sym: 'σ_H₂O', val: '0.0728 N/m (ở 20 °C)', copy: '0.0728', name: 'Hệ số căng bề mặt của nước sạch' },
    { sym: 'c_H₂O', val: '4184 – 4200 J/(kg·K)', copy: '4200', name: 'Nhiệt dung riêng của nước lỏng' }
  ];

  const CHEM_ELEMENTS = [
    [1,'H','Hiđro',1.008,'1','1s¹',2.20,'+1, −1','nm','Khí không màu, nhẹ nhất'],
    [2,'He','Heli',4.003,'4','1s²',0,'0','ng','Khí hiếm trơ'],
    [3,'Li','Liti',6.94,'7','[He] 2s¹',0.98,'+1','alk','Ngọn lửa đỏ tía'],
    [6,'C','Cacbon',12.011,'12','[He] 2s²2p²',2.55,'−4..+4','nm','Kim cương sp³ / Graphit sp²'],
    [7,'N','Nitơ',14.007,'14','[He] 2s²2p³',3.04,'−3..+5','nm','N≡N bền (945 kJ/mol)'],
    [8,'O','Oxi',15.999,'16','[He] 2s²2p⁴',3.44,'−2, −1','nm','Thuận từ (2e độc thân π*₂p)'],
    [9,'F','Flo',18.998,'19','[He] 2s²2p⁵',3.98,'−1','nm','Độ âm điện lớn nhất'],
    [11,'Na','Natri',22.990,'23','[Ne] 3s¹',0.93,'+1','alk','Ngọn lửa vàng tươi (589 nm)'],
    [12,'Mg','Magie',24.305,'24','[Ne] 3s²',1.31,'+2','alk','Cháy sáng trắng; Mg(OH)₂↓ trắng'],
    [13,'Al','Nhôm',26.982,'27','[Ne] 3s²3p¹',1.61,'+3','pm','Al(OH)₃↓ keo trắng lưỡng tính'],
    [14,'Si','Silic',28.085,'28','[Ne] 3s²3p²',1.90,'+4','nm','Bán dẫn mạng kim cương'],
    [15,'P','Photpho',30.974,'31','[Ne] 3s²3p³',2.19,'−3,+3,+5','nm','Ag₃PO₄↓ vàng'],
    [16,'S','Lưu huỳnh',32.06,'32','[Ne] 3s²3p⁴',2.58,'−2,+4,+6','nm','BaSO₄↓ trắng bền axit'],
    [17,'Cl','Clo',35.453,'35.5','[Ne] 3s²3p⁵',3.16,'−1..+7','nm','³⁵Cl(75%)/³⁷Cl(25%); AgCl↓ trắng'],
    [18,'Ar','Argon',39.948,'40','[Ne] 3s²3p⁶',0,'0','ng','Khí hiếm ~0.93% khí quyển'],
    [19,'K','Kali',39.098,'39','[Ar] 4s¹',0.82,'+1','alk','Ngọn lửa tím hoa cà'],
    [20,'Ca','Canxi',40.078,'40','[Ar] 4s²',1.00,'+2','alk','Ngọn lửa đỏ cam; CaCO₃↓ trắng'],
    [22,'Ti','Titan',47.867,'48','[Ar] 3d²4s²',1.54,'+3, +4','tm','[Ti(H₂O)₆]³⁺ tím đỏ (3d¹)'],
    [24,'Cr','Crom',51.996,'52','[Ar] 3d⁵4s¹ ★',1.66,'+2,+3,+6','tm','Bán bão hòa d⁵! Cr³⁺ lục, Cr₂O₇²⁻ cam'],
    [25,'Mn','Mangan',54.938,'55','[Ar] 3d⁵4s²',1.55,'+2,+4,+7','tm','MnO₄⁻ tím hồng → Mn²⁺ hồng nhạt'],
    [26,'Fe','Sắt',55.845,'56','[Ar] 3d⁶4s²',1.83,'+2, +3','tm','Fe(OH)₂ trắng xanh → Fe(OH)₃ nâu đỏ'],
    [27,'Co','Coban',58.933,'59','[Ar] 3d⁷4s²',1.88,'+2, +3','tm','[Co(H₂O)₆]²⁺ hồng / CoCl₄²⁻ xanh'],
    [28,'Ni','Niken',58.693,'58.7','[Ar] 3d⁸4s²',1.91,'+2','tm','[Ni(H₂O)₆]²⁺ xanh lục'],
    [29,'Cu','Đồng',63.546,'64','[Ar] 3d¹⁰4s¹ ★',1.90,'+1, +2','tm','Bão hòa d¹⁰! Cu²⁺(aq) xanh lam'],
    [30,'Zn','Kẽm',65.38,'65','[Ar] 3d¹⁰4s²',1.65,'+2','tm','Zn(OH)₂ lưỡng tính, tạo [Zn(NH₃)₄]²⁺'],
    [35,'Br','Brom',79.904,'80','[Ar] 3d¹⁰4s²4p⁵',2.96,'−1..+5','nm','⁷⁹Br:⁸¹Br = 1:1; AgBr↓ vàng nhạt'],
    [47,'Ag','Bạc',107.87,'108','[Kr] 4d¹⁰5s¹ ★',1.93,'+1','tm','Tan trong NH₃ tạo [Ag(NH₃)₂]⁺'],
    [50,'Sn','Thiếc',118.71,'119','[Kr] 4d¹⁰5s²5p²',1.96,'+2, +4','pm','Sn²⁺ khử mạnh'],
    [53,'I','Iot',126.90,'127','[Kr] 4d¹⁰5s²5p⁵',2.66,'−1..+7','nm','AgI↓ vàng đậm; xanh tím với hồ tinh bột'],
    [54,'Xe','Xenon',131.29,'131.3','[Kr] 4d¹⁰5s²5p⁶',2.60,'0,+2,+4,+6','ng','Tạo XeF₂ (thẳng), XeF₄ (vuông phẳng)'],
    [56,'Ba','Bari',137.33,'137','[Xe] 6s²',0.89,'+2','alk','Ngọn lửa lục vàng; BaSO₄↓ trắng'],
    [78,'Pt','Platin',195.08,'195','[Xe] 4f¹⁴5d⁹6s¹',2.28,'+2, +4','tm','Điện cực trơ & xúc tác bề mặt'],
    [79,'Au','Vàng',196.97,'197','[Xe] 4f¹⁴5d¹⁰6s¹',2.54,'+1, +3','tm','Chỉ tan trong nước cường toan / CN⁻'],
    [80,'Hg','Thủy ngân',200.59,'200.6','[Xe] 4f¹⁴5d¹⁰6s²',2.00,'+1, +2','tm','Kim loại lỏng ở nhiệt độ phòng (760 mmHg)'],
    [82,'Pb','Chì',207.2,'207','[Xe] 4f¹⁴5d¹⁰6s²6p²',2.33,'+2, +4','pm','PbS↓ đen, PbI₂↓ vàng óng'],
    [92,'U','Urani',238.03,'238','[Rn] 5f³6d¹7s²',1.38,'+4, +6','tm','²³⁸U → ²⁰⁶Pb (t₁/₂ = 4.47 tỉ năm)']
  ];

  window.copySciConstToken = function (tok, btnEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tok).then(() => {
        if (btnEl) {
          const old = btnEl.textContent;
          btnEl.textContent = '✓ ' + tok;
          setTimeout(() => { btnEl.textContent = old; }, 1200);
        }
      }).catch(() => {});
    }
  };

  window.selectPtableElement = function (z) {
    ptableSelectedZ = z;
    renderScientificRefPanel();
  };

  window.onPtableSearch = function (val) {
    ptableQuery = String(val || '').trim().toLowerCase();
    renderScientificRefPanel();
  };

  window.setSciRefTab = function (tab) {
    sciRefTab = tab;
    renderScientificRefPanel();
  };

  window.onPhysUnitConvert = function () {
    const valEl = document.getElementById('v45-uconv-val');
    const modeEl = document.getElementById('v45-uconv-mode');
    const outEl = document.getElementById('v45-uconv-out');
    if (!valEl || !modeEl || !outEl) return;
    const x = parseFloat(valEl.value);
    if (Number.isNaN(x)) { outEl.textContent = 'Nhập số hợp lệ để quy đổi tức thì...'; return; }
    const m = modeEl.value;
    let res = '';
    if (m === 'kmh_ms') res = `${x} km/h = ${(x / 3.6).toFixed(4)} m/s  |  ${x} m/s = ${(x * 3.6).toFixed(3)} km/h`;
    else if (m === 'c_k') res = `${x} °C = ${(x + 273.15).toFixed(2)} K  |  ${x} K = ${(x - 273.15).toFixed(2)} °C`;
    else if (m === 'atm_pa') res = `${x} atm = ${(x * 101325).toFixed(1)} Pa = ${(x * 101.325).toFixed(3)} kPa = ${(x * 760).toFixed(2)} mmHg`;
    else if (m === 'mmhg_pa') res = `${x} mmHg = ${(x / 760).toFixed(5)} atm = ${(x * 133.322).toFixed(1)} Pa`;
    else if (m === 'ev_j') res = `${x} eV = ${(x * 1.6021766e-19).toExponential(4)} J  |  ${x} kWh = ${(x * 3.6e6).toExponential(4)} J`;
    else if (m === 'gcm_kgm') res = `${x} g/cm³ = ${(x * 1000).toFixed(2)} kg/m³  |  ${x} kg/m³ = ${(x / 1000).toFixed(4)} g/cm³`;
    outEl.textContent = res;
  };

  window.onPhysQuickCalc = function () {
    const r1El = document.getElementById('v70-phys-r1');
    const r2El = document.getElementById('v70-phys-r2');
    const rOut = document.getElementById('v70-phys-r-out');
    if (r1El && r2El && rOut) {
      const r1 = parseFloat(r1El.value), r2 = parseFloat(r2El.value);
      if (r1 > 0 && r2 > 0) {
        const rPar = (r1 * r2) / (r1 + r2);
        rOut.textContent = `R(nt) = ${(r1 + r2).toFixed(3)} Ω · R(∥) = ${rPar.toFixed(4)} Ω · Δ đều cạnh R₁ → Y = ${(r1 / 3).toFixed(3)} Ω`;
      }
    }
    const fEl = document.getElementById('v70-phys-f');
    const dEl = document.getElementById('v70-phys-d');
    const optOut = document.getElementById('v70-phys-opt-out');
    if (fEl && dEl && optOut) {
      const f = parseFloat(fEl.value), d = parseFloat(dEl.value);
      if (!Number.isNaN(f) && !Number.isNaN(d) && f !== 0 && d !== 0) {
        if (Math.abs(d - f) < 1e-9) {
          optOut.textContent = `d = f ⇒ Chùm tia ló song song (ảnh ở vô cực d' → ∞)`;
        } else {
          const dp = (d * f) / (d - f);
          const k = -dp / d;
          optOut.textContent = `d' = ${dp.toFixed(3)} cm (${dp > 0 ? 'Ảnh thật' : 'Ảnh ảo'}) · k = ${k.toFixed(3)} · D = ${(100 / f).toFixed(2)} dp`;
        }
      }
    }
    const bEl = document.getElementById('v70-phys-beta');
    const lEl = document.getElementById('v70-phys-lam');
    const modOut = document.getElementById('v70-phys-mod-out');
    if (bEl && lEl && modOut) {
      const b = parseFloat(bEl.value), lam = parseFloat(lEl.value);
      const gTxt = (!Number.isNaN(b) && Math.abs(b) < 1) ? `γ = ${(1 / Math.sqrt(1 - b * b)).toFixed(5)}` : 'γ: cần |v/c| < 1';
      const eTxt = (lam > 0) ? `ε = ${(1239.84 / lam).toFixed(3)} eV` : '';
      modOut.textContent = `${gTxt}  ·  ${eTxt}`;
    }
  };

  let vizLabGridOpen = false;
  function syncVizLabGridOverlay() {
    const svg = document.querySelector('#viz-mount svg');
    if (!svg) return;
    const old = svg.querySelector('g[data-v70-lab-grid]');
    if (!vizLabGridOpen) {
      if (old) old.remove();
      return;
    }
    if (old) return;
    const ns = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('data-v70-lab-grid', '1');
    g.setAttribute('pointer-events', 'none');
    g.setAttribute('opacity', '0.26');
    let linesHtml = '';
    for (let x = 20; x <= 500; x += 20) {
      const maj = (x % 100 === 0);
      linesHtml += `<line x1="${x}" y1="8" x2="${x}" y2="268" stroke="${maj ? '#0284c7' : 'var(--border-bright)'}" stroke-width="${maj ? '0.95' : '0.55'}" stroke-dasharray="${maj ? 'none' : '2 2'}"/>`;
    }
    for (let y = 20; y <= 260; y += 20) {
      const maj = (y % 100 === 0);
      linesHtml += `<line x1="8" y1="${y}" x2="512" y2="${y}" stroke="${maj ? '#0284c7' : 'var(--border-bright)'}" stroke-width="${maj ? '0.95' : '0.55'}" stroke-dasharray="${maj ? 'none' : '2 2'}"/>`;
    }
    g.innerHTML = linesHtml;
    const firstNonDefs = Array.from(svg.children).find(ch => ch.tagName.toLowerCase() !== 'defs');
    if (firstNonDefs) svg.insertBefore(g, firstNonDefs);
    else svg.appendChild(g);
  }

  window.toggleVizLabGrid = function (force) {
    vizLabGridOpen = typeof force === 'boolean' ? force : !vizLabGridOpen;
    const btn = document.getElementById('btn-viz-grid');
    if (btn) btn.classList.toggle('active-tool', vizLabGridOpen);
    v24VizMutGuard = true;
    syncVizLabGridOverlay();
    setTimeout(() => { v24VizMutGuard = false; }, 0);
  };

  window.onChemQuickCalc = function () {
    const phIn = document.getElementById('v45-chem-ph');
    const phOut = document.getElementById('v45-chem-ph-out');
    if (phIn && phOut) {
      const ph = parseFloat(phIn.value);
      if (!Number.isNaN(ph) && ph >= -2 && ph <= 16) {
        const h = Math.pow(10, -ph);
        const poh = 14 - ph;
        const oh = Math.pow(10, -poh);
        phOut.textContent = `[H⁺] = ${h.toExponential(3)} M · pOH = ${poh.toFixed(2)} · [OH⁻] = ${oh.toExponential(3)} M`;
      }
    }
    const vIn = document.getElementById('v45-chem-vgas');
    const vOut = document.getElementById('v45-chem-vgas-out');
    if (vIn && vOut) {
      const vL = parseFloat(vIn.value);
      if (!Number.isNaN(vL) && vL >= 0) {
        vOut.textContent = `Đkc (25 °C, 1 bar): n = ${(vL / 24.79).toFixed(4)} mol · Đktc cũ (0 °C, 1 atm): n = ${(vL / 22.4).toFixed(4)} mol`;
      }
    }
  };

  window.onBioQuickCalc = function () {
    const pIn = document.getElementById('v45-bio-p');
    const pOut = document.getElementById('v45-bio-p-out');
    if (pIn && pOut) {
      const p = parseFloat(pIn.value);
      if (!Number.isNaN(p) && p >= 0 && p <= 1) {
        const q = 1 - p;
        pOut.textContent = `q = ${q.toFixed(4)} ⇒ p²(AA) = ${(p * p).toFixed(4)} (${(p * p * 100).toFixed(2)}%) · 2pq(Aa) = ${(2 * p * q).toFixed(4)} (${(2 * p * q * 100).toFixed(2)}%) · q²(aa) = ${(q * q).toFixed(4)} (${(q * q * 100).toFixed(2)}%)`;
      }
    }
    const cOutEl = document.getElementById('v60-bio-cout');
    const cInEl = document.getElementById('v60-bio-cin');
    const zEl = document.getElementById('v60-bio-z');
    const nernstOut = document.getElementById('v60-bio-nernst-out');
    if (cOutEl && cInEl && zEl && nernstOut) {
      const cOut = parseFloat(cOutEl.value);
      const cIn = parseFloat(cInEl.value);
      const z = parseFloat(zEl.value);
      if (!Number.isNaN(cOut) && !Number.isNaN(cIn) && !Number.isNaN(z) && cOut > 0 && cIn > 0 && z !== 0) {
        const e37 = (61.54 / z) * Math.log10(cOut / cIn);
        const e25 = (59.16 / z) * Math.log10(cOut / cIn);
        nernstOut.textContent = `Ở 37 °C: E = ${e37.toFixed(2)} mV  ·  Ở 25 °C: E = ${e25.toFixed(2)} mV`;
      }
    }
    const hcoEl = document.getElementById('v60-bio-hco3');
    const pcoEl = document.getElementById('v60-bio-pco2');
    const hhOut = document.getElementById('v60-bio-hh-out');
    if (hcoEl && pcoEl && hhOut) {
      const hco = parseFloat(hcoEl.value);
      const pco = parseFloat(pcoEl.value);
      if (!Number.isNaN(hco) && !Number.isNaN(pco) && hco > 0 && pco > 0) {
        const ph = 6.10 + Math.log10(hco / (0.03 * pco));
        const st = ph < 7.35 ? 'Nhiễm toan máu' : (ph > 7.45 ? 'Nhiễm kiềm máu' : 'Sinh lý bình thường');
        hhOut.textContent = `pH máu = ${ph.toFixed(3)} (${st})`;
      }
    }
    const ctEl = document.getElementById('v60-bio-ddct');
    const ctOut = document.getElementById('v60-bio-ddct-out');
    if (ctEl && ctOut) {
      const ddct = parseFloat(ctEl.value);
      if (!Number.isNaN(ddct) && ddct >= -30 && ddct <= 30) {
        const fold = Math.pow(2, -ddct);
        ctOut.textContent = `Mức biểu hiện tương đối 2^(−ΔΔCt) = ${fold >= 0.01 && fold <= 10000 ? fold.toFixed(4) : fold.toExponential(3)} lần`;
      }
    }
  };

  function renderScientificRefPanel() {
    const panel = document.getElementById('sci-reference-panel');
    if (!panel) return;
    if (!sciRefOpen) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    const subj = CFG.subjectKey || 'physics';

    let tabs = [];
    let bodyHtml = '';

    if (subj === 'chemistry') {
      tabs = [
        { k: 'tab1', lbl: '⚛️ Bảng Tuần Hoàn & Nguyên Tử Khối' },
        { k: 'tab2', lbl: '⚡ Dãy Điện Hóa E° • Kết Tủa • Phổ IR/NMR' }
      ];
      if (!sciRefRestricted) tabs.push({ k: 'tab3', lbl: '🧮 Hằng Số & Máy Tính pH / Khí' });
      else tabs.push({ k: 'tab3', lbl: '📐 Hằng Số Hóa Lý Chuẩn' });

      if (sciRefTab === 'tab1') {
        const list = CHEM_ELEMENTS.filter(e => {
          if (!ptableQuery) return true;
          return (e[1] + ' ' + e[2] + ' z=' + e[0] + ' ' + e[4]).toLowerCase().includes(ptableQuery);
        });
        const sel = CHEM_ELEMENTS.find(e => e[0] === ptableSelectedZ) || CHEM_ELEMENTS[0];
        bodyHtml = `
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
            <span style="font-size:12.4px;color:var(--muted);">Nhấp vào ô nguyên tố để xem cấu hình electron, độ âm điện Pauling <code>χ</code>, số oxi hóa &amp; màu đặc trưng:</span>
            <input type="search" class="search-input" style="max-width:230px;padding:5px 10px;" placeholder="Tìm ký hiệu, tên, Z, M..." value="${ptableQuery.replace(/"/g, '&quot;')}" oninput="onPtableSearch(this.value)" />
          </div>
          <div class="ptable-chip-grid">
            ${list.map(e => `
              <button type="button" class="ptable-el-btn cat-${e[8]} ${e[0] === sel[0] ? 'active' : ''}" onclick="selectPtableElement(${e[0]})">
                <span class="ptable-el-z">Z=${e[0]}</span>
                <span class="ptable-el-sym">${e[1]}</span>
                <span class="ptable-el-m">${e[4]}</span>
              </button>
            `).join('')}
          </div>
          <div class="ptable-inspector-card">
            <div>
              <div style="font-size:15px;font-weight:900;color:var(--fg);">[${sel[0]}] <b>${sel[1]} — ${sel[2]}</b> &nbsp;·&nbsp; <code>M = ${sel[3]} g/mol</code> <span style="font-size:12.2px;color:var(--primary);">(Thường lấy: <b>${sel[4]}</b>)</span></div>
              <div style="font-size:12.8px;margin-top:4px;"><b>Cấu hình e:</b> <code>${sel[5]}</code> &nbsp;•&nbsp; <b>Độ âm điện χ:</b> <code>${sel[6] || '—'}</code> &nbsp;•&nbsp; <b>Số OXH:</b> <code>${sel[7]}</code></div>
              <div style="font-size:12.4px;color:var(--muted);margin-top:3px;">🔬 <b>Nhận biết &amp; Đặc trưng Olympiad:</b> ${sel[9]}</div>
            </div>
            <button type="button" class="btn-strip-action" onclick="copySciConstToken('${sel[3]}', this)">📋 Chép M=${sel[3]}</button>
          </div>
        `;
      } else if (sciRefTab === 'tab2') {
        bodyHtml = `
          <div class="sci-conv-box">
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--blue);margin-bottom:5px;">⚡ Thế Điện Cực Chuẩn E° (25 °C, 1 M)</div>
              <div style="font-size:12.2px;line-height:1.6;"><code>K⁺/K (−2.93 V)</code> &lt; <code>Ca²⁺/Ca (−2.87)</code> &lt; <code>Na⁺/Na (−2.71)</code> &lt; <code>Mg²⁺/Mg (−2.37)</code> &lt; <code>Al³⁺/Al (−1.66)</code> &lt; <code>Zn²⁺/Zn (−0.76)</code> &lt; <code>Fe²⁺/Fe (−0.44)</code> &lt; <code>Ni²⁺/Ni (−0.26)</code> &lt; <code>Sn²⁺/Sn (−0.14)</code> &lt; <code>Pb²⁺/Pb (−0.13)</code> &lt; <b><code>2H⁺/H₂ (0.00 V)</code></b> &lt; <code>Cu²⁺/Cu (+0.34)</code> &lt; <code>I₂/2I⁻ (+0.54)</code> &lt; <code>Fe³⁺/Fe²⁺ (+0.77)</code> &lt; <code>Ag⁺/Ag (+0.80)</code> &lt; <code>Br₂/2Br⁻ (+1.07)</code> &lt; <code>Cr₂O₇²⁻/2Cr³⁺ (+1.33)</code> &lt; <code>Cl₂/2Cl⁻ (+1.36)</code> &lt; <code>MnO₄⁻/Mn²⁺ (+1.51 V)</code>.</div>
            </div>
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--primary);margin-bottom:5px;">🌈 Vùng Phổ Hồng Ngoại IR &amp; Cộng Hưởng Từ ¹H-NMR</div>
              <div style="font-size:12.2px;line-height:1.58;">
                <b>• Phổ IR (cm⁻¹):</b> <code>O–H</code> ancol <code>3200–3600</code> (tù) · <code>O–H</code> axit <code>2500–3300</code> (rất rộng) · <code>C≡N / C≡C</code> <code>2100–2260</code> · <code>C=O</code> este <code>1735–1750</code>, xeton/anđehit <code>1705–1725</code> · <code>C=C</code> <code>1600–1680</code>.<br/>
                <b>• Phổ ¹H-NMR (δ ppm):</b> <code>R–CH₃</code> <code>0.8–1.2</code> · <code>CH₂–C=O</code> <code>2.0–2.6</code> · <code>–OCH₃ / –OCH₂</code> <code>3.3–4.3</code> · <code>=CH–</code> anken <code>4.6–6.5</code> · <code>Ar–H</code> thơm <code>6.8–8.2</code> · <code>–CHO</code> <code>9.5–10.2</code> · <code>–COOH</code> <code>10.5–12.5</code>.
              </div>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="sci-const-grid" style="margin-bottom:10px;">
            <div class="sci-const-card"><div><div class="sci-const-sym">R (SI &amp; Khí)</div><div class="sci-const-val">8.314 J/(mol·K) · 0.08206 L·atm/(mol·K)</div></div><button type="button" class="btn-strip-action" onclick="copySciConstToken('8.314', this)">Chép</button></div>
            <div class="sci-const-card"><div><div class="sci-const-sym">F (Faraday)</div><div class="sci-const-val">96485 C/mol (thường lấy 96500)</div></div><button type="button" class="btn-strip-action" onclick="copySciConstToken('96500', this)">Chép</button></div>
            <div class="sci-const-card"><div><div class="sci-const-sym">Vₘ (đkc 25 °C, 1 bar)</div><div class="sci-const-val">24.79 L/mol (0 °C, 1 atm: 22.4 L/mol)</div></div><button type="button" class="btn-strip-action" onclick="copySciConstToken('24.79', this)">Chép</button></div>
            <div class="sci-const-card"><div><div class="sci-const-sym">ln(10)·RT/F (25 °C)</div><div class="sci-const-val">0.05916 V (Phương trình Nernst)</div></div><button type="button" class="btn-strip-action" onclick="copySciConstToken('0.0592', this)">Chép</button></div>
          </div>
          ${!sciRefRestricted ? `
            <div class="sci-conv-box">
              <div class="sci-conv-card">
                <div style="font-size:12.4px;font-weight:850;color:var(--blue);">🧪 Máy đổi nhanh pH ↔ [H⁺] / [OH⁻] (ở 25 °C)</div>
                <input id="v45-chem-ph" type="number" step="0.1" value="4.76" class="sci-conv-input" oninput="onChemQuickCalc()" />
                <div id="v45-chem-ph-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--primary);">[H⁺] = 1.738e-5 M · pOH = 9.24 · [OH⁻] = 5.754e-10 M</div>
              </div>
              <div class="sci-conv-card">
                <div style="font-size:12.4px;font-weight:850;color:var(--blue);">🎈 Quy đổi Thể tích khí V (Lít) → Số mol n</div>
                <input id="v45-chem-vgas" type="number" step="0.1" value="2.479" class="sci-conv-input" oninput="onChemQuickCalc()" />
                <div id="v45-chem-vgas-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--primary);">Đkc (25 °C, 1 bar): n = 0.1000 mol · Đktc cũ (0 °C, 1 atm): n = 0.1107 mol</div>
              </div>
            </div>
          ` : ''}
        `;
      }
    } else if (subj === 'biology') {
      tabs = [
        { k: 'tab1', lbl: '🧬 Mã Di Truyền & Hằng Số Phân Tử' },
        { k: 'tab2', lbl: '📊 Cân Bằng Hardy–Weinberg & Thống Kê χ²' }
      ];
      if (!sciRefRestricted) tabs.push({ k: 'tab3', lbl: '🧪 Máy Tính Nernst, Đệm Máu & qPCR' });
      else if (sciRefTab === 'tab3') sciRefTab = 'tab1';

      if (sciRefTab === 'tab1') {
        bodyHtml = `
          <div class="sci-conv-box">
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--primary);margin-bottom:5px;">🧬 Các Bộ Ba Trọng Tâm &amp; Hằng Số ADN / ARN</div>
              <div style="font-size:12.3px;line-height:1.6;">
                • <b>Bộ ba mở đầu (5'→3'):</b> <code>5'-AUG-3'</code> (mã hóa <i>Methionine</i> ở nhân thực / <i>fMet</i> ở nhân sơ).<br/>
                • <b>3 Bộ ba kết thúc (không mã hóa aa):</b> <code>5'-UAA-3'</code>, <code>5'-UAG-3'</code>, <code>5'-UGA-3'</code>.<br/>
                • <b>Hình học B-ADN:</b> <code>1</code> chu kỳ xoắn = <code>10</code> cặp nu = <code>34 Å = 3.4 nm</code>; <code>H = 2A + 3G</code>; <code>M_tb(nu) = 300 đvC</code>; <code>M_tb(aa) = 110 đvC</code>.
              </div>
            </div>
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--blue);margin-bottom:5px;">🔬 Thang Kích Thước Hiển Vi &amp; Sinh Lý</div>
              <div style="font-size:12.3px;line-height:1.6;">
                • <code>1 mm = 10³ μm = 10⁶ nm = 10⁷ Å</code> (<code>1 nm = 10 Å</code>).<br/>
                • <b>Tần số hoán vị gen:</b> <code>1 cM (centiMorgan) = 1%</code> giao tử hoán vị (tối đa <code>f ≤ 50%</code>).<br/>
                • <b>Thủy phân ATP chuẩn sinh lý:</b> <code>ΔG°' ≈ −30.5 kJ/mol</code> (~<code>30–32 ATP / 1 Glucose</code>).
              </div>
            </div>
          </div>
        `;
      } else if (sciRefTab === 'tab3' && !sciRefRestricted) {
        bodyHtml = `
          <div class="sci-conv-box">
            <div class="sci-conv-card">
              <div style="font-size:12.4px;font-weight:850;color:var(--primary);margin-bottom:4px;">⚡ Điện Thế Nernst Ion: nhập [C]ngoài (mM), [C]trong (mM), hóa trị z</div>
              <div style="display:flex;gap:6px;">
                <input id="v60-bio-cout" type="number" step="any" value="5" class="sci-conv-input" placeholder="[C]ngoài" oninput="onBioQuickCalc()" />
                <input id="v60-bio-cin" type="number" step="any" value="140" class="sci-conv-input" placeholder="[C]trong" oninput="onBioQuickCalc()" />
                <input id="v60-bio-z" type="number" step="1" value="1" class="sci-conv-input" style="max-width:74px;" placeholder="z" oninput="onBioQuickCalc()" />
              </div>
              <div id="v60-bio-nernst-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--blue);">Ở 37 °C: E = -89.06 mV  ·  Ở 25 °C: E = -85.62 mV</div>
            </div>
            <div class="sci-conv-card">
              <div style="font-size:12.4px;font-weight:850;color:var(--primary);margin-bottom:4px;">🩸 Đệm Máu Henderson–Hasselbalch: [HCO₃⁻] (mM) &amp; pCO₂ (mmHg)</div>
              <div style="display:flex;gap:6px;">
                <input id="v60-bio-hco3" type="number" step="any" value="24" class="sci-conv-input" placeholder="[HCO₃⁻] mM" oninput="onBioQuickCalc()" />
                <input id="v60-bio-pco2" type="number" step="any" value="40" class="sci-conv-input" placeholder="pCO₂ mmHg" oninput="onBioQuickCalc()" />
              </div>
              <div id="v60-bio-hh-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--blue);">pH máu = 7.401 (Sinh lý bình thường)</div>
            </div>
            <div class="sci-conv-card">
              <div style="font-size:12.4px;font-weight:850;color:var(--primary);margin-bottom:4px;">🧬 Biểu Hiện Gen Tương Đối RT-qPCR: nhập ΔΔCt</div>
              <input id="v60-bio-ddct" type="number" step="0.5" value="-3" class="sci-conv-input" oninput="onBioQuickCalc()" />
              <div id="v60-bio-ddct-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--blue);">Mức biểu hiện tương đối 2^(−ΔΔCt) = 8.0000 lần</div>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="sci-conv-box">
            ${!sciRefRestricted ? `
              <div class="sci-conv-card">
                <div style="font-size:12.4px;font-weight:850;color:var(--primary);">🧮 Máy tính nhanh Quần thể Hardy–Weinberg (nhập p ∈ [0, 1])</div>
                <input id="v45-bio-p" type="number" min="0" max="1" step="0.05" value="0.7" class="sci-conv-input" oninput="onBioQuickCalc()" />
                <div id="v45-bio-p-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--blue);">q = 0.3000 ⇒ p²(AA) = 0.4900 (49.00%) · 2pq(Aa) = 0.4200 (42.00%) · q²(aa) = 0.0900 (9.00%)</div>
              </div>
            ` : ''}
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--blue);margin-bottom:5px;">📈 Ngưỡng Tới Hạn Kiểm Định Khi-Bình Phương χ² (α = 0.05)</div>
              <div style="font-size:12.3px;line-height:1.6;"><code>df = 1</code> (2 lớp KH): <b><code>3.84</code></b> &nbsp;•&nbsp; <code>df = 2</code> (3 lớp KH): <b><code>5.99</code></b> &nbsp;•&nbsp; <code>df = 3</code> (4 lớp KH, ví dụ 9:3:3:1): <b><code>7.81</code></b> &nbsp;•&nbsp; <code>df = 5</code>: <b><code>11.07</code></b>.<br/><span style="color:var(--muted);">Nếu <code>χ² = ∑[(O−E)²/E] &lt; χ²(0.05)</code> ⇒ Khác biệt ngẫu nhiên, giả thuyết di truyền <b>được chấp nhận</b>!</span></div>
            </div>
          </div>
        `;
      }
    } else {
      // Default: Physics
      tabs = [
        { k: 'tab1', lbl: '⚛️ Hằng Số CODATA SI' },
        { k: 'tab3', lbl: '📏 Tiền Tố, Thứ Nguyên & Vật Liệu' }
      ];
      if (!sciRefRestricted) {
        tabs.splice(1, 0, { k: 'tab2', lbl: '🔄 Quy Đổi Đơn Vị' });
        tabs.push({ k: 'tab4', lbl: '🧮 Máy Tính Nhanh Vật Lí' });
      } else if (sciRefTab === 'tab2' || sciRefTab === 'tab4') {
        sciRefTab = 'tab1';
      }

      if (sciRefTab === 'tab1') {
        bodyHtml = `
          <div class="sci-const-grid">
            ${PHYS_CONSTS.map(c => `
              <div class="sci-const-card">
                <div>
                  <div class="sci-const-sym">${c.sym} = <span class="sci-const-val">${c.val}</span></div>
                  <div class="sci-const-name">${c.name}</div>
                </div>
                <button type="button" class="btn-strip-action" onclick="copySciConstToken('${c.copy}', this)" title="Chép số dạng khoa học ${c.copy}">📋 ${c.copy}</button>
              </div>
            `).join('')}
          </div>
        `;
      } else if (sciRefTab === 'tab2' && !sciRefRestricted) {
        bodyHtml = `
          <div class="sci-conv-box">
            <div class="sci-conv-card">
              <div style="font-size:12.6px;font-weight:850;color:var(--blue);margin-bottom:4px;">🔄 Chọn cặp đại lượng vật lí &amp; nhập giá trị cần quy đổi</div>
              <select id="v45-uconv-mode" class="sci-conv-input" onchange="onPhysUnitConvert()">
                <option value="kmh_ms">Tốc độ: km/h ↔ m/s (hệ số 3.6)</option>
                <option value="c_k">Nhiệt độ: Độ C (°C) ↔ Kelvin (K = t + 273.15)</option>
                <option value="atm_pa">Áp suất: atm → Pa / kPa / mmHg (Torr)</option>
                <option value="mmhg_pa">Áp suất: mmHg (Torr) → atm &amp; Pa</option>
                <option value="ev_j">Năng lượng: eV → Joule &amp; kWh → Joule</option>
                <option value="gcm_kgm">Khối lượng riêng: g/cm³ ↔ kg/m³</option>
              </select>
              <input id="v45-uconv-val" type="number" step="any" value="72" class="sci-conv-input" oninput="onPhysUnitConvert()" />
              <div id="v45-uconv-out" style="margin-top:8px;font-size:12.6px;font-weight:800;color:var(--primary);">72 km/h = 20.0000 m/s  |  72 m/s = 259.200 km/h</div>
            </div>
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:12.8px;color:var(--fg);margin-bottom:5px;">⚡ Mốc Quy Đổi Cực Nhanh Phòng Thi</div>
              <div style="font-size:12.2px;line-height:1.62;color:var(--muted);">
                • <code>36 km/h = 10 m/s</code> · <code>54 km/h = 15 m/s</code> · <code>72 km/h = 20 m/s</code><br/>
                • <code>1 cm² = 10⁻⁴ m²</code> · <code>1 mm² = 10⁻⁶ m²</code> · <code>1 L = 1 dm³ = 10⁻³ m³</code><br/>
                • <code>1 g/cm³ = 1000 kg/m³</code> · <code>1 bar = 10⁵ Pa</code> · <code>1 atm = 101 325 Pa = 760 mmHg</code><br/>
                • <code>1 kWh = 3.6 × 10⁶ J</code> · <code>1 eV = 1.602 × 10⁻¹⁹ J</code> · <code>1 cal = 4.184 J</code>
              </div>
            </div>
          </div>
        `;
      } else if (sciRefTab === 'tab4' && !sciRefRestricted) {
        bodyHtml = `
          <div class="sci-conv-box">
            <div class="sci-conv-card">
              <div style="font-size:12.4px;font-weight:850;color:var(--blue);margin-bottom:4px;">⚡ Ghép Điện Trở R₁, R₂ (Ω) &amp; Biến Đổi Δ → Y</div>
              <div style="display:flex;gap:6px;">
                <input id="v70-phys-r1" type="number" step="any" value="12" class="sci-conv-input" placeholder="R₁ (Ω)" oninput="onPhysQuickCalc()" />
                <input id="v70-phys-r2" type="number" step="any" value="6" class="sci-conv-input" placeholder="R₂ (Ω)" oninput="onPhysQuickCalc()" />
              </div>
              <div id="v70-phys-r-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--primary);">R(nt) = 18.000 Ω · R(∥) = 4.0000 Ω · Δ đều cạnh R₁ → Y = 4.000 Ω</div>
            </div>
            <div class="sci-conv-card">
              <div style="font-size:12.4px;font-weight:850;color:var(--blue);margin-bottom:4px;">🔭 Thấu Kính Mỏng: nhập f (cm) và d (cm)</div>
              <div style="display:flex;gap:6px;">
                <input id="v70-phys-f" type="number" step="any" value="20" class="sci-conv-input" placeholder="f (cm)" oninput="onPhysQuickCalc()" />
                <input id="v70-phys-d" type="number" step="any" value="30" class="sci-conv-input" placeholder="d (cm)" oninput="onPhysQuickCalc()" />
              </div>
              <div id="v70-phys-opt-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--primary);">d' = 60.000 cm (Ảnh thật) · k = -2.000 · D = 5.00 dp</div>
            </div>
            <div class="sci-conv-card">
              <div style="font-size:12.4px;font-weight:850;color:var(--blue);margin-bottom:4px;">🚀 Hệ Số Lorentz γ(v/c) &amp; Năng Lượng Phôtôn λ (nm)</div>
              <div style="display:flex;gap:6px;">
                <input id="v70-phys-beta" type="number" step="0.05" value="0.8" class="sci-conv-input" placeholder="β = v/c" oninput="onPhysQuickCalc()" />
                <input id="v70-phys-lam" type="number" step="10" value="496" class="sci-conv-input" placeholder="λ (nm)" oninput="onPhysQuickCalc()" />
              </div>
              <div id="v70-phys-mod-out" style="font-size:11.8px;margin-top:6px;font-weight:750;color:var(--primary);">γ = 1.66667  ·  ε = 2.500 eV</div>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="sci-conv-box">
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--blue);margin-bottom:5px;">🔢 Dải Tiền Tố Hệ Đo Lường Quốc Tế SI &amp; Hằng Số Thực Chiến</div>
              <div style="font-size:12.2px;line-height:1.6;">
                <code>f = 10⁻¹⁵</code> · <code>p = 10⁻¹²</code> · <code>n = 10⁻⁹</code> · <code>μ = 10⁻⁶</code> · <code>m = 10⁻³</code> · <code>c = 10⁻²</code> · <code>k = 10³</code> · <code>M = 10⁶</code> · <code>G = 10⁹</code> · <code>1 Å = 0.1 nm = 10⁻¹⁰ m</code>.<br/>
                • <b>Nước chuẩn:</b> <code>D = 1000 kg/m³</code> · <code>c = 4200 J/(kg·K)</code> · <code>c_đá = 2100</code> · <code>λ_nc = 3.34×10⁵ J/kg</code> · <code>L_hh = 2.26×10⁶ J/kg</code> · <code>n = 4/3</code>.
              </div>
            </div>
            <div class="sci-conv-card">
              <div style="font-weight:900;font-size:13px;color:var(--primary);margin-bottom:5px;">📐 Phân Tích Thứ Nguyên Qua 7 Đơn Vị Cơ Bản (kg, m, s, A, K, mol, cd)</div>
              <div style="font-size:12.2px;line-height:1.62;">
                • Lực <code>[F] = N = kg·m·s⁻²</code> &nbsp;•&nbsp; Năng lượng/Công <code>[E] = J = kg·m²·s⁻²</code><br/>
                • Công suất <code>[P] = W = kg·m²·s⁻³</code> &nbsp;•&nbsp; Áp suất <code>[p] = Pa = kg·m⁻¹·s⁻²</code><br/>
                • Điện áp <code>[U] = V = kg·m²·s⁻³·A⁻¹</code> &nbsp;•&nbsp; Điện trở <code>[R] = Ω = kg·m²·s⁻³·A⁻²</code><br/>
                • Điện dung <code>[C] = F = kg⁻¹·m⁻²·s⁴·A²</code> &nbsp;•&nbsp; Cảm ứng từ <code>[B] = T = kg·s⁻²·A⁻¹</code>
              </div>
            </div>
          </div>
        `;
      }
    }

    const titleMap = {
      physics: '⚛️ Sổ Tay Hằng Số Vật Lí CODATA, Thứ Nguyên & Quy Đổi Đơn Vị SI',
      chemistry: '🧪 Bảng Tuần Hoàn Tương Tác, Dãy Điện Hóa E°, Phổ Học & Hằng Số Hóa Lý',
      biology: '🧬 Bảng Tra Cứu Mã Di Truyền, Hardy–Weinberg, Kiểm Định χ² & Hiển Vi'
    };

    panel.innerHTML = `
      <div class="sci-ref-head">
        <div>
          <div style="font-size:14.8px;font-weight:900;color:var(--fg);">${titleMap[subj] || titleMap.physics}</div>
          <div style="font-size:11.8px;color:var(--muted);">Tra cứu tức thì không làm mất dữ liệu đang nhập ${sciRefRestricted ? '(Chế độ Thi bấm giờ: chỉ hiển thị bảng dữ liệu chuẩn Olympiad)' : '(Phím tắt đóng/mở nhanh: C hoặc Esc)'}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <div class="sci-ref-tabs">
            ${tabs.map(t => `<button type="button" class="sci-ref-tab ${sciRefTab === t.k ? 'active' : ''}" onclick="setSciRefTab('${t.k}')">${t.lbl}</button>`).join('')}
          </div>
          <button type="button" class="btn-strip-action" onclick="toggleScientificRefDrawer(false)">✕ Đóng</button>
        </div>
      </div>
      <div>${bodyHtml}</div>
    `;
  }

  window.toggleScientificRefDrawer = function (force, restrictedMode) {
    sciRefOpen = typeof force === 'boolean' ? force : !sciRefOpen;
    if (typeof restrictedMode === 'boolean') sciRefRestricted = restrictedMode;
    else if (activeAppView !== 'vault') sciRefRestricted = false;
    document.querySelectorAll('#btn-sci-ref, #btn-topbar-sciref').forEach(b => b.classList.toggle('active-tool', sciRefOpen));
    renderScientificRefPanel();
    if (sciRefOpen) {
      const p = document.getElementById('sci-reference-panel');
      if (p) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  function initV45ToolbarButtons() {
    const mainEl = document.querySelector('main.container');
    if (mainEl && !document.getElementById('sci-reference-panel')) {
      const refPanel = document.createElement('section');
      refPanel.id = 'sci-reference-panel';
      refPanel.className = 'sci-ref-floating-panel hidden';
      refPanel.setAttribute('aria-label', 'Sổ tay tra cứu khoa học tương tác');
      mainEl.insertBefore(refPanel, mainEl.firstChild);
    }

    const stripTools = document.querySelector('#problem-panel-card .strip-right-tools');
    if (stripTools && !document.getElementById('btn-sci-ref')) {
      const refBtn = document.createElement('button');
      refBtn.type = 'button';
      refBtn.id = 'btn-sci-ref';
      refBtn.className = 'btn-strip-action';
      refBtn.title = 'Mở Sổ tay Hằng số Quốc tế, Bảng tuần hoàn & Máy quy đổi đơn vị SI (Phím C)';
      refBtn.textContent = CFG.subjectKey === 'chemistry' ? '⚛️ Tuần hoàn & Hằng số' : (CFG.subjectKey === 'biology' ? '🧬 Tra cứu Sinh' : '⚛️ Tra cứu SI');
      refBtn.onclick = () => window.toggleScientificRefDrawer();
      const padBtn = document.getElementById('btn-scratchpad');
      if (padBtn) stripTools.insertBefore(refBtn, padBtn);
      else stripTools.appendChild(refBtn);
    }

    const vizTools = document.querySelector('#viz-studio-card .viz-zoom-tools');
    if (vizTools && !document.getElementById('btn-viz-crosshair')) {
      const xhBtn = document.createElement('button');
      xhBtn.type = 'button';
      xhBtn.id = 'btn-viz-crosshair';
      xhBtn.className = 'btn-strip-action';
      xhBtn.title = 'Bật/tắt thước tia dóng tọa độ (X, Y) trên đồ thị & mô hình SVG (Phím X)';
      xhBtn.textContent = '✥ Tia dóng';
      xhBtn.onclick = () => window.toggleVizCrosshair();
      const zoomBtn = document.getElementById('btn-viz-zoom');
      if (zoomBtn && zoomBtn.nextSibling) vizTools.insertBefore(xhBtn, zoomBtn.nextSibling);
      else vizTools.appendChild(xhBtn);
    }
    if (vizTools && !document.getElementById('btn-viz-grid')) {
      const grBtn = document.createElement('button');
      grBtn.type = 'button';
      grBtn.id = 'btn-viz-grid';
      grBtn.className = 'btn-strip-action';
      grBtn.title = 'Bật/tắt giấy kẻ ô li milimét chuẩn phòng thí nghiệm dưới nền SVG';
      grBtn.textContent = '▦ Lưới';
      grBtn.onclick = () => window.toggleVizLabGrid();
      const xhBtn = document.getElementById('btn-viz-crosshair');
      if (xhBtn && xhBtn.nextSibling) vizTools.insertBefore(grBtn, xhBtn.nextSibling);
      else vizTools.appendChild(grBtn);
    }
  }

  function bootApp() {
    initV45ToolbarButtons();
    sanitizeAllStatementsAndVizTitlesAtBoot();
    syncDynamicCatalogCounters();
    applyThemeClasses();
    applyFontScale();
    applyLayoutMode();
    syncSoundButtonUI();
    initSplitPaneResizer();
    initSketchCanvasEvents();
    syncStickyTopOffset();

    const vizMountEl = document.getElementById('viz-mount');
    if (vizMountEl && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        if (v24VizMutGuard) return;
        autoFitSvgTextOverflow();
        enhanceVisualizerStageFx();
      });
      obs.observe(vizMountEl, { childList: true, subtree: true });
    }

    const ansInp = document.getElementById('ans-input');
    const keypad = document.getElementById('math-keypad');
    if (ansInp) {
      ansInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') window.checkUserAnswer();
      });
      if (keypad) {
        ansInp.addEventListener('focus', () => keypad.classList.remove('hidden'));
        ansInp.addEventListener('blur', () => {
          setTimeout(() => {
            if (document.activeElement !== ansInp) keypad.classList.add('hidden');
          }, 150);
        });
      }
    }

    const padTa = document.getElementById('scratchpad-textarea');
    if (padTa) {
      padTa.addEventListener('input', () => {
        const key = currentExamKey();
        if (padTa.value.trim()) notesMap[key] = padTa.value;
        else delete notesMap[key];
        try { localStorage.setItem(STORAGE_PREFIX + 'notes_v1', JSON.stringify(notesMap)); } catch (_) {}
      });
    }

    window.addEventListener('resize', () => {
      syncStickyTopOffset();
      if (sketchOpen) resizeSketchCanvas(true);
    });

    document.addEventListener('click', () => {
      const pop = document.getElementById('display-popover');
      if (pop && !pop.classList.contains('hidden')) pop.classList.add('hidden');
      const hub = document.getElementById('stem-hub-popover');
      if (hub && !hub.classList.contains('hidden')) hub.classList.add('hidden');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (cinemaOpen) { window.toggleVizCinema(false); return; }
        if (sciRefOpen) { window.toggleScientificRefDrawer(false); return; }
      }
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' && currentStage < 4) {
        e.preventDefault();
        window.stepWalkthrough(1);
      } else if (e.key === 'ArrowLeft' && currentStage > 0) {
        e.preventDefault();
        window.stepWalkthrough(-1);
      } else if (e.key === ' ' && activeAppView === 'studio') {
        const playBtn = document.querySelector('#viz-mount .v45-play-btn');
        if (playBtn) {
          e.preventDefault();
          toggleFirstSliderSweep();
        }
      } else if ((e.key === 'r' || e.key === 'R') && activeAppView === 'studio') {
        e.preventDefault();
        window.resetCurrentVisualizer();
      } else if ((e.key === 'h' || e.key === 'H') && activeAppView === 'studio') {
        e.preventDefault();
        window.toggleHint();
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        window.toggleScientificRefDrawer();
      } else if ((e.key === 'x' || e.key === 'X') && activeAppView === 'studio') {
        e.preventDefault();
        window.toggleVizCrosshair();
      }
    });

    const m = (location.hash || '').match(/#bai-(\d+)/);
    const hashId = m ? parseInt(m[1], 10) : null;
    const foundHash = problems.find(p => p.id === hashId);
    const foundSaved = !foundHash && lastSavedProbId ? problems.find(p => p.id === lastSavedProbId) : null;
    const initialProb = foundHash || foundSaved;

    if (initialProb) {
      gradeFilter = String(initialProb.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(initialProb.id, foundHash ? 1 : lastSavedExam);
    } else {
      setGradeFilter(String(LEVELS[0]));
      const firstList = filteredProblems();
      if (firstList.length && currentId === null) {
        selectProblem(firstList[0].id, 1);
      }
    }
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
})();
