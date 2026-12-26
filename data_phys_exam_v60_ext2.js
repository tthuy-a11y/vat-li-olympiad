/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — SENIOR DRILLS (309–312, 409–412),
   4 BỘ ĐỀ THI OLYMPIAD CẤP 3 & CẤP 4 MỚI (32 CÂU HỎI CHUYÊN SÂU)
   & CÂN BẰNG ĐÁNH SỐ TUẦN TỰ 20 BỘ ĐỀ (5 + 5 + 5 + 5 = 20 ĐỀ • 160 CÂU)
   ========================================================================== */

(function () {
  const EXT_MARKER = 'phys_v60_senior_ext';

  const F = function (n, d) {
    return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  };

  const VEC = function (sym) {
    return '<span class="m-vec">' + sym + '</span>';
  };

  const DEFAULT_RNG = {
    int: function (min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    pick: function (arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }
  };

  const ensureRng = function (rng) {
    return (rng && typeof rng.pick === 'function' && typeof rng.int === 'function') ? rng : DEFAULT_RNG;
  };

  const makeAns = function (val, decimals) {
    const s0 = Number.isInteger(val) ? String(val) : val.toFixed(decimals || 1);
    const s1 = val.toFixed(1);
    const s2 = val.toFixed(2);
    const raw = [s0, s1, s0.replace('.', ','), s1.replace('.', ',')];
    if (decimals === 2) {
      raw.push(s2, s2.replace('.', ','));
    }
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      if (out.indexOf(raw[i]) === -1) out.push(raw[i]);
    }
    return out;
  };

  /* ========================================================================
     PHẦN 1: 8 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM CẤP 3 & CẤP 4 (309–312, 409–412)
     ======================================================================== */
  const V60_SENIOR_DRILLS = {
    309: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { liq: 'nước tinh khiết', rho: 1000, sigma: 0.072, theta: 0, cosT: 1.0, dMm: 0.60, hMm: 48 },
        { liq: 'nước tinh khiết', rho: 1000, sigma: 0.072, theta: 0, cosT: 1.0, dMm: 0.80, hMm: 36 },
        { liq: 'nước tinh khiết', rho: 1000, sigma: 0.072, theta: 0, cosT: 1.0, dMm: 1.20, hMm: 24 },
        { liq: 'rượu êtylic nguyên chất', rho: 800, sigma: 0.024, theta: 0, cosT: 1.0, dMm: 0.40, hMm: 30 },
        { liq: 'rượu êtylic nguyên chất', rho: 800, sigma: 0.024, theta: 0, cosT: 1.0, dMm: 0.60, hMm: 20 },
        { liq: 'rượu êtylic nguyên chất', rho: 800, sigma: 0.024, theta: 0, cosT: 1.0, dMm: 0.80, hMm: 15 },
        { liq: 'glixêrin lỏng', rho: 1250, sigma: 0.0625, theta: 60, cosT: 0.50, dMm: 0.40, hMm: 25 },
        { liq: 'glixêrin lỏng', rho: 1250, sigma: 0.0625, theta: 60, cosT: 0.50, dMm: 0.50, hMm: 20 }
      ]);
      const rMm = +(cfg.dMm / 2).toFixed(2);
      const dpPa = +(cfg.rho * 0.01 * cfg.hMm).toFixed(1);
      const ansStr = String(cfg.hMm);
      const wetNote = cfg.theta === 0
        ? 'chất lỏng dính ướt hoàn toàn thành ống (góc tiếp xúc <code>θ = 0°</code>, <code>cos θ = 1</code>)'
        : 'góc tiếp xúc giữa chất lỏng và thành ống là <code>θ = 60°</code> (<code>cos 60° = 0.50</code>)';
      return {
        title: 'Độ Cao Mao Dẫn Jurin & Áp Suất Phụ Laplace Trong Ống Thủy Tinh (CĐ 309)',
        statementHtml: '<p>Một ống thủy tinh mao dẫn thẳng đứng hở hai đầu có đường kính trong <code>d = ' + cfg.dMm.toFixed(2) + ' mm</code> được cắm vào chậu rộng chứa <b>' + cfg.liq + '</b> có khối lượng riêng <code>ρ = ' + cfg.rho + ' kg/m³</code> và hệ số căng bề mặt <code>σ = ' + cfg.sigma + ' N/m</code>. Biết ' + wetNote + ', lấy <code>g = 10 m/s²</code>. Tính độ cao <code>h</code> của cột chất lỏng dâng lên trong ống mao dẫn so với mặt thoáng ngoài chậu (theo đơn vị <code>mm</code>).</p>',
        unit: 'mm',
        acceptedAnswers: makeAns(cfg.hMm, 1),
        tolerance: { value: cfg.hMm, relTol: 0.005, absTol: 0.2 },
        answerDisplay: ansStr,
        hintHtml: 'Đổi đường kính <code>d</code> sang bán kính ống <code>r = d/2</code> và áp dụng công thức Jurin <code>h = (4 · σ · cos θ) / (ρ · g · d)</code> trong hệ SI rồi đổi ra milimét.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Đường kính trong của ống <code>d = ' + cfg.dMm.toFixed(2) + ' mm = ' + cfg.dMm.toFixed(2) + ' × 10<sup>−3</sup> m</code> (bán kính trong <code>r = ' + rMm + ' mm</code>); khối lượng riêng ' + cfg.liq + ' <code>ρ = ' + cfg.rho + ' kg/m³</code>; hệ số căng bề mặt <code>σ = ' + cfg.sigma + ' N/m</code>; <code>cos θ = ' + cfg.cosT.toFixed(2) + '</code>; <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập cân bằng áp suất phụ Laplace – Jurin):</b> Mặt khum lõm trong ống có bán kính cong <code>R<sub>c</sub> = ' + F('r', 'cos θ') + ' = ' + F('d', '2 · cos θ') + '</code> gây độ giảm áp suất phụ Laplace ngay dưới mặt khum <code>Δp = ' + F('2σ', 'R<sub>c</sub>') + ' = ' + F('4 · σ · cos θ', 'd') + '</code>. Ở trạng thái cân bằng thủy tĩnh, độ giảm áp suất này nâng cột chất lỏng cao <code>h</code> thỏa mãn <code>ρ · g · h = Δp</code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Rút biểu thức độ cao mao dẫn Jurin trong hệ SI rồi đổi sang <code>mm</code>:</p><div class="math-block">h = ' + F('4 · σ · cos θ', 'ρ · g · d') + ' = ' + F('4 × ' + cfg.sigma + ' × ' + cfg.cosT.toFixed(2), cfg.rho + ' × 10 × ' + cfg.dMm.toFixed(2) + ' × 10<sup>−3</sup>') + ' = ' + (cfg.hMm / 1000).toFixed(3) + ' m = <b>' + ansStr + ' mm</b></div><p><b>Bước 4 (Kiểm chứng áp suất &amp; Cảnh báo bẫy):</b> Áp suất thủy tĩnh cột chất lỏng <code>ρgh = ' + dpPa + ' Pa</code> khớp tuyệt đối với áp suất Laplace <code>' + F('2σ cos θ', 'r') + ' = ' + dpPa + ' Pa</code>. <i>Bẫy cần tránh:</i> nhầm đường kính <code>d</code> thành bán kính <code>r</code> (dùng <code>' + F('2σ cos θ', 'ρgd') + '</code> làm kết quả bị hụt mất một nửa còn <code>' + (cfg.hMm / 2) + ' mm</code>)!</p>'
      };
    },

    310: function (rng) {
      rng = ensureRng(rng);
      const cUf = rng.pick([4, 6, 8, 10, 12]);
      const eps = rng.pick([2, 3, 4, 5]);
      const u0 = rng.pick([100, 200]);
      const c0Uf = +(cUf / eps).toFixed(2);
      const qMc = +((cUf * u0) / 1000).toFixed(2);
      const w1Mj = Math.round((cUf * u0 * u0) / 2000);
      const w2Mj = eps * w1Mj;
      const workMj = (eps - 1) * w1Mj;
      const ansStr = String(workMj);
      return {
        title: 'Công Cơ Học Rút Tấm Điện Môi Khỏi Tụ Điện Cô Lập Điện Tích (CĐ 310)',
        statementHtml: '<p>Một tụ điện phẳng được lấp đầy hoàn toàn bằng tấm điện môi đồng chất có hằng số điện môi <code>ε = ' + eps + '.0</code> nên có điện dung <code>C = ' + cUf + '.0 μF</code>. Tích điện cho tụ tới hiệu điện thế <code>U₀ = ' + u0 + ' V</code> rồi <b>ngắt hoàn toàn tụ ra khỏi nguồn điện</b>. Bỏ qua ma sát và bức xạ điện từ, tính công cơ học tối thiểu <code>A</code> mà ngoại lực cần thực hiện để rút thật chậm toàn bộ tấm điện môi ra khỏi khoảng giữa hai bản tụ (theo đơn vị <code>mJ</code>).</p>',
        unit: 'mJ',
        acceptedAnswers: makeAns(workMj, 1),
        tolerance: { value: workMj, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: 'Sau khi ngắt nguồn, điện tích <code>Q = C·U₀</code> trên hai bản tụ bảo toàn; khi rút hết điện môi thì điện dung giảm xuống <code>C₀ = C/ε</code> nên năng lượng tĩnh điện tăng lên <code>ε</code> lần: <code>A = W₂ − W₁ = (ε − 1) · ½ C U₀²</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Điện dung ban đầu khi có điện môi <code>C = ' + cUf + '.0 × 10<sup>−6</sup> F</code>, hằng số điện môi <code>ε = ' + eps + '.0</code>, hiệu điện thế nạp ban đầu <code>U₀ = ' + u0 + ' V</code>. Điện tích được khóa cô lập trên tụ là <code>Q = C · U₀ = ' + qMc + ' mC</code>.</p><p><b>Bước 2 (Bảo toàn điện tích &amp; Định lý biến thiên năng lượng tĩnh điện):</b> Khi rút hết tấm điện môi ra ngoài không khí, điện dung của tụ giảm đi <code>ε</code> lần còn <code>C₀ = ' + F('C', 'ε') + ' = ' + c0Uf + ' μF</code>. Do tụ đã ngắt khỏi nguồn nên <code>Q = const</code>, năng lượng điện trường ban đầu là <code>W₁ = ' + F('Q²', '2C') + ' = ' + F('1', '2') + 'CU₀²</code> và năng lượng cuối là <code>W₂ = ' + F('Q²', '2C₀') + ' = ε · W₁</code>. Tấm điện môi bị lực trường rìa kéo giữ vào trong tụ nên công ngoại lực rút chậm bằng độ tăng thế năng điện trường <code>A = W₂ − W₁ = (ε − 1) · W₁</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Tính năng lượng ban đầu <code>W₁ = ' + F('1', '2') + ' × ' + cUf + '.0 × 10<sup>−6</sup> × ' + u0 + '² = ' + w1Mj + ' mJ</code> (<code>W₂ = ' + w2Mj + ' mJ</code>):</p><div class="math-block">A = W₂ − W₁ = (' + eps + '.0 − 1) × ' + w1Mj + ' mJ = <b>' + ansStr + ' mJ</b></div><p><b>Bước 4 (Kiểm chứng hiệu điện thế cuối &amp; Cảnh báo bẫy):</b> Sau khi rút điện môi, hiệu điện thế trên tụ tăng lên <code>U₂ = ε · U₀ = ' + (eps * u0) + ' V</code>, cho <code>W₂ = ' + F('1', '2') + ' Q U₂ = ' + w2Mj + ' mJ</code> (khớp 100%). <i>Bẫy cần tránh:</i> áp dụng nhầm công thức giữ <code>U = const</code> (tưởng tụ vẫn nối nguồn) dẫn tới kết quả sai <code>W₁(1 − ' + F('1', 'ε') + ')</code>!</p>'
      };
    },

    311: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { m1: 0.30, m2: 0.60, mu: 0.20, k: 180, omega: 30 },
        { m1: 0.30, m2: 0.60, mu: 0.20, k: 80, omega: 20 },
        { m1: 0.40, m2: 1.20, mu: 0.30, k: 120, omega: 20 },
        { m1: 0.40, m2: 1.20, mu: 0.30, k: 270, omega: 30 },
        { m1: 0.50, m2: 2.00, mu: 0.40, k: 250, omega: 25 },
        { m1: 0.60, m2: 1.20, mu: 0.40, k: 360, omega: 30 },
        { m1: 1.00, m2: 1.50, mu: 0.60, k: 240, omega: 20 },
        { m1: 0.80, m2: 0.80, mu: 0.40, k: 90, omega: 15 }
      ]);
      const k1 = Math.round((cfg.k * (cfg.m1 + cfg.m2)) / cfg.m2);
      const ansStr = String(cfg.omega);
      return {
        title: 'Tần Số Góc Dao Động Ghép Hai Vật Tự Do — Khối Lượng Rút Gọn (CĐ 311)',
        statementHtml: '<p>Trên mặt bàn nằm ngang hoàn toàn nhẵn, hai vật nhỏ có khối lượng <code>m₁ = ' + cfg.m1.toFixed(2) + ' kg</code> và <code>m₂ = ' + cfg.m2.toFixed(2) + ' kg</code> được nối với nhau bằng một lò xo nhẹ có độ cứng <code>k = ' + cfg.k + ' N/m</code>. Kéo hai vật lệch nhẹ dọc theo trục lò xo rồi buông tự do không vận tốc đầu. Tính tần số góc dao động điều hòa riêng <code>ω</code> của hệ hai vật (theo đơn vị <code>rad/s</code>).</p>',
        unit: 'rad/s',
        acceptedAnswers: makeAns(cfg.omega, 1),
        tolerance: { value: cfg.omega, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: 'Hệ hai vật tự do không ngoại lực ngang tương đương một chất điểm có khối lượng rút gọn <code>μ = (m₁ · m₂) / (m₁ + m₂)</code> gắn với lò xo <code>k</code>, nên <code>ω = √(k / μ)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Hai khối lượng <code>m₁ = ' + cfg.m1.toFixed(2) + ' kg</code>, <code>m₂ = ' + cfg.m2.toFixed(2) + ' kg</code> (tổng khối lượng <code>M = ' + (cfg.m1 + cfg.m2).toFixed(2) + ' kg</code>); độ cứng lò xo liên kết <code>k = ' + cfg.k + ' N/m</code>.</p><p><b>Bước 2 (Phương trình vi phân biến dạng tương đối &amp; Khối lượng rút gọn):</b> Gọi tọa độ hai vật dọc trục lò xo là <code>x₁, x₂</code> và độ dãn lò xo là <code>ξ = x₂ − x₁ − ℓ₀</code>. Theo định luật II Newton: <code>m₁ x₁\'\' = +kξ</code> và <code>m₂ x₂\'\' = −kξ</code>. Chia từng phương trình cho khối lượng tương ứng rồi trừ vế theo vế được <code>ξ\'\' + k(' + F('1', 'm₁') + ' + ' + F('1', 'm₂') + ')ξ = 0 ⇔ ξ\'\' + ' + F('k', 'μ') + 'ξ = 0</code> với khối lượng rút gọn <code>μ = ' + F('m₁ · m₂', 'm₁ + m₂') + '</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Khối lượng rút gọn là <code>μ = ' + F(cfg.m1.toFixed(2) + ' × ' + cfg.m2.toFixed(2), (cfg.m1 + cfg.m2).toFixed(2)) + ' = ' + cfg.mu.toFixed(2) + ' kg</code>, suy ra tần số góc riêng:</p><div class="math-block">ω = √(' + F('k', 'μ') + ') = √(' + F(String(cfg.k), cfg.mu.toFixed(2)) + ') = √' + (cfg.omega * cfg.omega) + ' = <b>' + ansStr + ' rad/s</b></div><p><b>Bước 4 (Kiểm chứng qua điểm nút khối tâm &amp; Cảnh báo bẫy):</b> Khối tâm đứng yên chia lò xo thành phần gắn với <code>m₁</code> dài <code>ℓ₁ = ' + F('m₂', 'm₁ + m₂') + 'ℓ₀</code> có độ cứng <code>k₁ = ' + k1 + ' N/m</code>, cho <code>ω = √(' + F('k₁', 'm₁') + ') = ' + ansStr + ' rad/s</code> (khớp tuyệt đối). <i>Bẫy cần tránh:</i> lấy tổng khối lượng <code>m₁ + m₂</code> thay vì khối lượng rút gọn <code>μ</code> ở mẫu số!</p>'
      };
    },

    312: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { kOrd: 3, lamNm: 480, rCurvM: 2.25, radMm: 1.8 },
        { kOrd: 4, lamNm: 490, rCurvM: 2.25, radMm: 2.1 },
        { kOrd: 4, lamNm: 500, rCurvM: 2.00, radMm: 2.0 },
        { kOrd: 4, lamNm: 640, rCurvM: 2.25, radMm: 2.4 },
        { kOrd: 5, lamNm: 500, rCurvM: 2.50, radMm: 2.5 },
        { kOrd: 6, lamNm: 600, rCurvM: 1.60, radMm: 2.4 },
        { kOrd: 6, lamNm: 600, rCurvM: 2.50, radMm: 3.0 },
        { kOrd: 9, lamNm: 640, rCurvM: 2.25, radMm: 3.6 }
      ]);
      const rSqMm2 = +(cfg.radMm * cfg.radMm).toFixed(2);
      const ansStr = Number.isInteger(cfg.radMm) ? cfg.radMm.toFixed(1) : String(cfg.radMm);
      return {
        title: 'Bán Kính Vân Tròn Tối Newton Trong Ánh Sáng Phản Xạ (CĐ 312)',
        statementHtml: '<p>Đặt mặt cầu lồi của một thấu kính thủy tinh phẳng–lồi có bán kính cong <code>R = ' + cfg.rCurvM.toFixed(2) + ' m</code> tiếp xúc lên mặt một tấm thủy tinh phẳng nằm ngang (lớp nêm giữa hai mặt kính là không khí <code>n₀ = 1.00</code>). Chiếu vuông góc từ trên xuống chùm sáng đơn sắc có bước sóng <code>λ = ' + cfg.lamNm + ' nm</code> và quan sát hệ vân tròn Newton trong chùm sáng phản xạ. Tính bán kính <code>r<sub>' + cfg.kOrd + '</sub></code> của vân tối thứ <code>k = ' + cfg.kOrd + '</code> (không kể điểm tối trung tâm ứng với <code>k = 0</code>, theo đơn vị <code>mm</code>).</p>',
        unit: 'mm',
        acceptedAnswers: makeAns(cfg.radMm, 2),
        tolerance: { value: cfg.radMm, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: 'Ở bán kính <code>r ≪ R</code>, bề dày lớp không khí xấp xỉ Sagitta <code>d ≈ r² / (2R)</code>; kết hợp đảo pha <code>π</code> tại mặt phẳng thủy tinh dưới cho điều kiện vân tối phản xạ <code>2d = kλ ⇒ r_k = √(k · λ · R)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Bán kính cong thấu kính <code>R = ' + cfg.rCurvM.toFixed(2) + ' m</code>; bước sóng đơn sắc <code>λ = ' + cfg.lamNm + ' nm = ' + (cfg.lamNm / 1000).toFixed(3) + ' × 10<sup>−6</sup> m</code>; bậc vân tối cần tìm <code>k = ' + cfg.kOrd + '</code> trong lớp nêm không khí <code>n₀ = 1.00</code>.</p><p><b>Bước 2 (Công thức xấp xỉ mặt cầu Sagitta &amp; Điều kiện vân tối phản xạ):</b> Tại khoảng cách <code>r</code> tính từ điểm tiếp xúc (<code>r ≪ R</code>), bề dày lớp không khí là <code>d = R − √(R² − r²) ≈ ' + F('r²', '2R') + '</code>. Tia phản xạ ở mặt dưới nêm (từ không khí vào bản thủy tinh) bị đảo pha <code>π</code> (tương đương cộng thêm quang lộ <code>' + F('λ', '2') + '</code>), nên hiệu quang lộ hiệu dụng <code>ΔL = 2d + ' + F('λ', '2') + '</code> cho cực tiểu giao thoa khi <code>2d = k · λ</code> (<code>k = 0, 1, 2, ...</code>) ⇒ <code>r<sub>k</sub> = √(k · λ · R)</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Thay các đại lượng vào biểu thức chuẩn SI rồi đổi ra <code>mm</code>:</p><div class="math-block">r<sub>' + cfg.kOrd + '</sub> = √(' + cfg.kOrd + ' × ' + (cfg.lamNm / 1000).toFixed(3) + ' × 10<sup>−6</sup> × ' + cfg.rCurvM.toFixed(2) + ') = √(' + rSqMm2 + ' × 10<sup>−6</sup>) m = <b>' + ansStr + ' mm</b></div><p><b>Bước 4 (Kiểm chứng hình học &amp; Cảnh báo bẫy):</b> Tỉ số <code>' + F('r', 'R') + ' ≈ 10<sup>−3</sup> ≪ 1</code> đảm bảo xấp xỉ Sagitta chính xác tới <code>10<sup>−6</sup></code>. <i>Bẫy cần tránh:</i> dùng nhầm công thức vân sáng phản xạ <code>√((k − 0.5)λR)</code> hoặc đếm nhầm điểm tối trung tâm <code>k = 0</code> là vân tối thứ nhất!</p>'
      };
    },

    409: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { lenM: 1.20, massKg: 0.80, xM: 0.90, forceN: 18 },
        { lenM: 1.20, massKg: 0.80, xM: 0.60, forceN: 12 },
        { lenM: 1.50, massKg: 1.00, xM: 0.90, forceN: 18 },
        { lenM: 1.50, massKg: 1.00, xM: 1.20, forceN: 24 },
        { lenM: 1.60, massKg: 1.20, xM: 0.80, forceN: 18 },
        { lenM: 1.60, massKg: 1.20, xM: 1.20, forceN: 27 },
        { lenM: 2.00, massKg: 1.50, xM: 1.20, forceN: 27 },
        { lenM: 2.00, massKg: 1.60, xM: 1.50, forceN: 36 }
      ]);
      const wStatic = Math.round(cfg.forceN / 3);
      const fImpact = 2 * wStatic;
      const ansStr = String(cfg.forceN);
      return {
        title: 'Áp Lực Dây Xích Rơi Tự Do Đập Vào Đĩa Cân — Hệ Khối Lượng Biến Thiên (CĐ 409)',
        statementHtml: '<p>Một sợi dây xích kim loại mảnh, mềm, đồng chất có chiều dài <code>L = ' + cfg.lenM.toFixed(2) + ' m</code> và khối lượng <code>M = ' + cfg.massKg.toFixed(2) + ' kg</code> được giữ thẳng đứng sao cho đầu dưới vừa chạm nhẹ vào mặt đĩa cân cứng nằm ngang (lấy <code>g = 10 m/s²</code>). Buông nhẹ cho dây xích rơi tự do thẳng đứng và các mắt xích chạm đĩa cân dừng lại ngay lập tức thành đống gọn trên đĩa. Tính số chỉ áp lực <code>N</code> của đĩa cân ngay tại thời điểm đã có đoạn chiều dài <code>x = ' + cfg.xM.toFixed(2) + ' m</code> của dây xích rơi xuống nằm trên đĩa (theo đơn vị <code>N</code>).</p>',
        unit: 'N',
        acceptedAnswers: makeAns(cfg.forceN, 1),
        tolerance: { value: cfg.forceN, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: 'Áp lực lên cân gồm hai thành phần cộng gộp: trọng lượng phần xích đã nằm yên <code>P₁ = λgx</code> và xung lực dập tắt động lượng dòng mắt xích đang đập xuống ở tốc độ <code>v = √(2gx)</code> là <code>F_đ = λv² = 2λgx</code>, tổng cộng <code>N = 3λgx</code>!',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Chiều dài toàn sợi xích <code>L = ' + cfg.lenM.toFixed(2) + ' m</code>, tổng khối lượng <code>M = ' + cfg.massKg.toFixed(2) + ' kg</code> ⇒ mật độ khối lượng dài <code>λ = ' + F('M', 'L') + '</code>; chiều dài xích đã chạm đĩa <code>x = ' + cfg.xM.toFixed(2) + ' m &lt; L</code>; <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Phân tích động lượng hệ khối lượng biến thiên):</b> Khi đã có đoạn <code>x</code> nằm trên đĩa, phần xích còn đang rơi tự do phía trên đều có tốc độ tức thời <code>v = √(2gx)</code>. Trong vi phân thời gian <code>dt</code>, phần tử mắt xích <code>dm = λ dx = λ v dt</code> đập vào đĩa và dừng đột ngột về vận tốc <code>0</code>, truyền xung lực động học <code>F<sub>đ</sub> = ' + F('v · dm', 'dt') + ' = λ v² = 2 λ g x</code>. Cộng thêm trọng lượng tĩnh của đoạn xích đã nằm trên đĩa <code>P₁ = λ g x</code>, tổng áp lực lên đĩa cân là <code>N = P₁ + F<sub>đ</sub> = 3 λ g x = 3 M g · ' + F('x', 'L') + '</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Với trọng lượng phần đã nằm <code>P₁ = ' + wStatic + ' N</code> và lực xung kích dòng xích <code>F<sub>đ</sub> = ' + fImpact + ' N</code>:</p><div class="math-block">N = 3 × ' + cfg.massKg.toFixed(2) + ' × 10 × ' + F(cfg.xM.toFixed(2), cfg.lenM.toFixed(2)) + ' = ' + wStatic + ' + ' + fImpact + ' = <b>' + ansStr + ' N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy):</b> Thứ nguyên <code>kg · (m/s²) = N</code> (chuẩn xác). Ngay trước khi mắt xích cuối cùng chạm đĩa (<code>x → L</code>), số chỉ cân vọt lên tới <code>3Mg</code> rồi sụt tức khắc về <code>Mg</code>! <i>Bẫy cần tránh:</i> chỉ tính trọng lượng tĩnh <code>λgx = ' + wStatic + ' N</code> bỏ quên xung lực va chạm mềm <code>2λgx</code>!</p>'
      };
    },

    410: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { tStar: 6400, kDist: 128, denom: 16, tPlanet: 400 },
        { tStar: 5400, kDist: 162, denom: 18, tPlanet: 300 },
        { tStar: 5800, kDist: 200, denom: 20, tPlanet: 290 },
        { tStar: 6000, kDist: 200, denom: 20, tPlanet: 300 },
        { tStar: 5500, kDist: 242, denom: 22, tPlanet: 250 },
        { tStar: 6000, kDist: 288, denom: 24, tPlanet: 250 },
        { tStar: 6500, kDist: 338, denom: 26, tPlanet: 250 },
        { tStar: 5700, kDist: 450, denom: 30, tPlanet: 190 }
      ]);
      const ansStr = String(cfg.tPlanet);
      return {
        title: 'Nhiệt Độ Cân Bằng Bức Xạ Vật Đen Stefan–Boltzmann Của Hành Tinh (CĐ 410)',
        statementHtml: '<p>Một ngôi sao chủ hình cầu bán kính <code>R<sub>s</sub></code> bức xạ như vật đen tuyệt đối ở nhiệt độ bề mặt <code>T<sub>s</sub> = ' + cfg.tStar + ' K</code>. Một tiểu hành tinh nhỏ hình cầu đen tuyệt đối (hấp thụ <code>100%</code> bức xạ tới và dẫn nhiệt đủ nhanh để bề mặt đẳng nhiệt) chuyển động trên quỹ đạo tròn bán kính <code>D = ' + cfg.kDist + ' R<sub>s</sub></code> quanh ngôi sao đó. Ở trạng thái cân bằng bức xạ dừng, nhiệt độ tuyệt đối <code>T<sub>p</sub></code> của tiểu hành tinh bằng bao nhiêu Kelvin?</p>',
        unit: 'K',
        acceptedAnswers: makeAns(cfg.tPlanet, 1),
        tolerance: { value: cfg.tPlanet, relTol: 0.005, absTol: 1 },
        answerDisplay: ansStr,
        hintHtml: 'Tiểu hành tinh bán kính <code>r</code> hứng chùm tia sao song song qua diện tích hình chiếu phẳng <code>πr²</code> nhưng phát xạ nhiệt ra không gian qua toàn bộ diện tích mặt cầu <code>4πr²</code>, dẫn tới hệ số <code>1/4</code> trong phương trình <code>T_p⁴ = (R_s / D)² · T_s⁴ / 4</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện):</b> Nhiệt độ bề mặt sao chủ <code>T<sub>s</sub> = ' + cfg.tStar + ' K</code>; tỉ số khoảng cách quỹ đạo trên bán kính sao <code>' + F('D', 'R<sub>s</sub>') + ' = ' + cfg.kDist + '</code>; gọi bán kính tiểu hành tinh là <code>r ≪ D</code>.</p><p><b>Bước 2 (Bảo toàn thông lượng bức xạ &amp; Định luật Stefan–Boltzmann):</b> Tổng công suất sao phát ra là <code>L<sub>s</sub> = 4π R<sub>s</sub>² σ T<sub>s</sub>⁴</code>, nên cường độ chùm bức xạ tới quỹ đạo <code>D</code> là <code>I = ' + F('L<sub>s</sub>', '4π D²') + ' = σ T<sub>s</sub>⁴ (' + F('R<sub>s</sub>', 'D') + ')²</code>. Tiểu hành tinh hấp thụ công suất qua tiết diện tròn chắn sáng <code>P<sub>thu</sub> = π r² · I</code> và phát xạ đẳng hướng qua toàn mặt cầu <code>P<sub>phát</sub> = 4π r² σ T<sub>p</sub>⁴</code>. Cân bằng dừng <code>P<sub>thu</sub> = P<sub>phát</sub></code> khử cả <code>σ</code> lẫn <code>r</code>, cho <code>T<sub>p</sub>⁴ = ' + F('1', '4') + '(' + F('R<sub>s</sub>', 'D') + ')² T<sub>s</sub>⁴ ⇒ T<sub>p</sub> = ' + F('T<sub>s</sub>', '√(2 · D / R<sub>s</sub>)') + '</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Với <code>2 · ' + F('D', 'R<sub>s</sub>') + ' = 2 × ' + cfg.kDist + ' = ' + (2 * cfg.kDist) + ' = ' + cfg.denom + '²</code>:</p><div class="math-block">T<sub>p</sub> = ' + F(cfg.tStar + ' K', '√' + (2 * cfg.kDist)) + ' = ' + F(cfg.tStar + ' K', String(cfg.denom)) + ' = <b>' + ansStr + ' K</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy):</b> Tỉ số <code>' + F('D', 'R<sub>s</sub>') + '</code> không thứ nguyên nên <code>T<sub>p</sub></code> mang nguyên thứ nguyên nhiệt độ tuyệt đối <code>K</code>. <i>Bẫy kinh điển nhất:</i> quên tỉ số hình học <code>' + F('πr²', '4πr²') + ' = ' + F('1', '4') + '</code> khiến kết quả bị cao gấp <code>√2</code> lần!</p>'
      };
    },

    411: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { lH: 0.50, rInt: 2.0, rExt: 18.0, uV: 12.0, i0: 6.0, wB: 9.0, qR: 8.1 },
        { lH: 0.40, rInt: 2.0, rExt: 8.0, uV: 10.0, i0: 5.0, wB: 5.0, qR: 4.0 },
        { lH: 0.60, rInt: 3.0, rExt: 12.0, uV: 15.0, i0: 5.0, wB: 7.5, qR: 6.0 },
        { lH: 0.80, rInt: 2.0, rExt: 6.0, uV: 12.0, i0: 6.0, wB: 14.4, qR: 10.8 },
        { lH: 0.50, rInt: 4.0, rExt: 16.0, uV: 20.0, i0: 5.0, wB: 6.25, qR: 5.0 },
        { lH: 1.00, rInt: 2.5, rExt: 7.5, uV: 15.0, i0: 6.0, wB: 18.0, qR: 13.5 },
        { lH: 0.80, rInt: 4.0, rExt: 12.0, uV: 16.0, i0: 4.0, wB: 6.4, qR: 4.8 }
      ]);
      const ansStr = Number.isInteger(cfg.qR) ? String(cfg.qR) : cfg.qR.toFixed(1);
      return {
        title: 'Quá Độ Ngắt Khóa Cuộn Cảm Thực RL & Nhiệt Lượng Trên Điện Trở Bảo Vệ (CĐ 411)',
        statementHtml: '<p>Một cuộn dây thực có độ tự cảm <code>L = ' + cfg.lH.toFixed(2) + ' H</code> và điện trở thuần nội tại <code>r = ' + cfg.rInt.toFixed(1) + ' Ω</code> được mắc song song với điện trở bảo vệ <code>R = ' + cfg.rExt.toFixed(1) + ' Ω</code>; cả cụm mắc qua khóa <code>K</code> vào nguồn điện một chiều lý tưởng <code>U = ' + cfg.uV.toFixed(1) + ' V</code>. Sau khi đóng khóa <code>K</code> đủ lâu để dòng điện đạt chế độ dừng ổn định, người ta ngắt mở khóa <code>K</code>. Tính tổng nhiệt lượng <code>Q<sub>R</sub></code> tỏa ra riêng trên điện trở bảo vệ <code>R</code> kể từ lúc ngắt khóa đến khi dòng điện tắt hẳn (theo đơn vị <code>J</code>).</p>',
        unit: 'J',
        acceptedAnswers: makeAns(cfg.qR, 2),
        tolerance: { value: cfg.qR, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: 'Trước khi ngắt khóa, dòng ổn định qua cuộn dây là <code>I₀ = U / r</code>; sau khi ngắt khóa, toàn bộ năng lượng từ trường <code>W_B = ½ L I₀²</code> tỏa nhiệt trên vòng nối tiếp <code>(r + R)</code> chia theo tỉ lệ <code>R / (R + r)</code>.',
        solutionHtml: '<p><b>Bước 1 (Chế độ dừng một chiều trước khi ngắt khóa):</b> Khi khóa <code>K</code> đóng lâu dài, cuộn cảm không còn suất điện động tự cảm nên dòng một chiều ổn định chạy qua cuộn dây chỉ bị giới hạn bởi điện trở nội <code>r</code>: <code>I₀ = ' + F('U', 'r') + ' = ' + F(cfg.uV.toFixed(1), cfg.rInt.toFixed(1)) + ' = ' + cfg.i0.toFixed(1) + ' A</code>, tích trữ năng lượng từ trường <code>W<sub>B</sub> = ' + F('1', '2') + 'LI₀² = ' + cfg.wB + ' J</code>.</p><p><b>Bước 2 (Tính liên tục từ thông &amp; Phân chia nhiệt Joule trong mạch vòng kín):</b> Ngay khi ngắt <code>K</code>, dòng qua <code>L</code> không thể nhảy bậc (<code>i(0⁺) = I₀</code>) và khép mạch nối tiếp qua <code>r</code> và <code>R</code>. Vì cùng dòng tức thời <code>i(t)</code> chạy qua <code>r</code> và <code>R</code> ở mọi thời điểm tắt dần, công suất tỏa nhiệt tức thời cũng như tổng nhiệt lượng chia tỉ lệ thuận với điện trở: <code>Q<sub>R</sub> = W<sub>B</sub> · ' + F('R', 'R + r') + '</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Thay <code>W<sub>B</sub> = ' + cfg.wB + ' J</code>, <code>R = ' + cfg.rExt.toFixed(1) + ' Ω</code> và <code>r = ' + cfg.rInt.toFixed(1) + ' Ω</code>:</p><div class="math-block">Q<sub>R</sub> = ' + cfg.wB + ' × ' + F(cfg.rExt.toFixed(1), cfg.rExt.toFixed(1) + ' + ' + cfg.rInt.toFixed(1)) + ' = <b>' + ansStr + ' J</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn năng lượng &amp; Cảnh báo bẫy):</b> Phần nhiệt tỏa ra trong lòng cuộn dây là <code>Q<sub>r</sub> = ' + +(cfg.wB - cfg.qR).toFixed(2) + ' J</code>, tổng <code>Q<sub>R</sub> + Q<sub>r</sub> = ' + cfg.wB + ' J = W<sub>B</sub></code>. <i>Hai bẫy cần tránh:</i> (1) quên chia phần nhiệt hao phí trên <code>r</code> (trả lời nhầm cả <code>W<sub>B</sub> = ' + cfg.wB + ' J</code>); (2) tính sai dòng ban đầu qua cuộn dây thành <code>' + F('U', 'R + r') + '</code>!</p>'
      };
    },

    412: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { beta: 0.28, kzTxt: '4/3', lam0: 480, lamObs: 640 },
        { beta: 0.28, kzTxt: '4/3', lam0: 540, lamObs: 720 },
        { beta: 0.60, kzTxt: '2', lam0: 400, lamObs: 800 },
        { beta: 0.60, kzTxt: '2', lam0: 450, lamObs: 900 },
        { beta: 0.80, kzTxt: '3', lam0: 250, lamObs: 750 },
        { beta: 0.80, kzTxt: '3', lam0: 320, lamObs: 960 },
        { beta: 0.96, kzTxt: '7', lam0: 120, lamObs: 840 },
        { beta: 0.96, kzTxt: '7', lam0: 140, lamObs: 980 }
      ]);
      const classicTrap = Math.round(cfg.lam0 * (1 + cfg.beta));
      const ansStr = String(cfg.lamObs);
      return {
        title: 'Dịch Chuyển Đỏ Doppler Tương Đối Tính Của Chuẩn Tinh Vũ Trụ (CĐ 412)',
        statementHtml: '<p>Một chuẩn tinh (quasar) ở rất xa đang chuyển động lùi xa Trái Đất dọc theo đường nhìn với tốc độ tương đối tính <code>v = ' + cfg.beta.toFixed(2) + ' c</code> (với <code>c</code> là tốc độ ánh sáng trong chân không). Một vạch quang phổ phát xạ nguyên tử tại chuẩn tinh có bước sóng riêng <code>λ₀ = ' + cfg.lam0 + ' nm</code> khi thu được bởi kính thiên văn trên Trái Đất sẽ có bước sóng quan sát <code>λ</code> bằng bao nhiêu nanômét?</p>',
        unit: 'nm',
        acceptedAnswers: makeAns(cfg.lamObs, 1),
        tolerance: { value: cfg.lamObs, relTol: 0.005, absTol: 1 },
        answerDisplay: ansStr,
        hintHtml: 'Hiệu ứng Doppler dọc tương đối tính kết hợp độ lùi xa cổ điển <code>(1 + β)</code> với giãn nở thời gian Lorentz <code>γ = 1/√(1 − β²)</code> cho hệ thức <code>λ = λ₀ · √((1 + β) / (1 − β))</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện tương đối tính):</b> Tốc độ lùi xa không thứ nguyên <code>β = ' + F('v', 'c') + ' = ' + cfg.beta.toFixed(2) + '</code>; bước sóng riêng trong hệ quy chiếu gắn với chuẩn tinh <code>λ₀ = ' + cfg.lam0 + ' nm</code>.</p><p><b>Bước 2 (Thiết lập công thức Doppler dọc tương đối tính):</b> Trong hệ quy chiếu Trái Đất, đồng hồ nguyên tử trên chuẩn tinh chạy chậm hơn theo thừa số giãn thời gian Lorentz <code>Δt = γ τ₀ = ' + F('τ₀', '√(1 − β²)') + '</code>, đồng thời trong một chu kỳ phát sóng nguồn lùi xa thêm đoạn <code>v Δt</code> làm bước sóng kéo dài thành <code>λ = c Δt + v Δt = c(1 + β)γ τ₀ = λ₀ · √(' + F('1 + β', '1 − β') + ')</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Thừa số kéo giãn bước sóng là <code>√(' + F('1 + ' + cfg.beta.toFixed(2), '1 − ' + cfg.beta.toFixed(2)) + ') = ' + cfg.kzTxt + '</code>:</p><div class="math-block">λ = ' + cfg.lam0 + ' nm × ' + cfg.kzTxt + ' = <b>' + ansStr + ' nm</b></div><p><b>Bước 4 (Kiểm chứng độ dịch chuyển đỏ &amp; Cảnh báo bẫy):</b> Hệ số dịch chuyển đỏ <code>z = ' + F('λ − λ₀', 'λ₀') + ' = ' + ((cfg.lamObs - cfg.lam0) / cfg.lam0).toFixed(2) + ' &gt; 0</code> phù hợp nguồn lùi xa. <i>Bẫy cần tránh:</i> áp dụng công thức Doppler âm học cổ điển <code>λ₀(1 + β) = ' + classicTrap + ' nm</code> bỏ quên hiệu ứng giãn nở thời gian tương đối tính!</p>'
      };
    }
  };

  window.PARAMETRIC_DRILL_GENERATORS = Object.assign(
    window.PARAMETRIC_DRILL_GENERATORS || {},
    V60_SENIOR_DRILLS
  );

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI OLYMPIAD CẤP 3 & CẤP 4 MỚI (32 CÂU HỎI CHUYÊN SÂU)
     ======================================================================== */
  const setL3A = {
    id: 'phys_exam_l3_ext1',
    _extTag: EXT_MARKER,
    level: 3,
    sourceBadge: 'Olympic 30/4 • Duyên Hải • Savchenko • USAPhO',
    title: 'Đề Thi Số 0 (Cấp 3): Mao Dẫn – Áp Suất Laplace – Hơi Bão Hòa & Tĩnh Điện Định Lý Gauss – Điện Môi',
    subtitle: 'Áp suất phụ Laplace bong bóng xà phòng kép, khe mao dẫn hai bản kính song song, hốc cầu điện trường đều Gauss, nén đẳng nhiệt hơi nước bão hòa và công rút điện môi khỏi bộ tụ.',
    description: 'Đề thi tuyển chọn HSG Khối 10–11 theo chuẩn Olympic 30/4, Duyên Hải Bắc Bộ, tuyển tập Savchenko và USAPhO, tập trung chuyên sâu vào sức căng bề mặt, hơi bão hòa, định lý Gauss và năng lượng tĩnh điện môi.',
    durationMinutes: 75,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'thermo',
        topicId: 309,
        subExam: 2,
        sourceTag: 'Olympic 30/4 & Savchenko',
        promptHtml: 'Hai bong bóng xà phòng hình cầu làm từ cùng một dung dịch xà phòng (hệ số căng bề mặt <code>σ = 0.040 N/m</code>, lưu ý mỗi màng xà phòng có hai mặt thoáng trong và ngoài) có bán kính lần lượt là <code>R₁ = 2.0 cm</code> và <code>R₂ = 4.0 cm</code> được thổi ở hai đầu một ống thông nhỏ có khóa <code>K</code> đóng ở giữa (bên ngoài là khí quyển áp suất <code>p₀</code>). Hiệu áp suất không khí trong hai bóng <code>Δp = p₁ − p₂</code> ngay trước khi mở khóa và chiều chuyển động của không khí ngay khi mở khóa <code>K</code> là:',
        options: [
          { key: 'A', html: '<code>Δp = 2.0 Pa</code>; khi mở khóa <code>K</code> khí chảy từ bóng nhỏ sang bóng lớn.' },
          { key: 'B', html: '<code>Δp = 4.0 Pa</code>; khi mở khóa <code>K</code> khí chảy từ bóng lớn sang bóng nhỏ để hai bóng bằng nhau.' },
          { key: 'C', html: '<code>Δp = 4.0 Pa</code>; khi mở khóa <code>K</code> khí chảy từ bóng nhỏ sang bóng lớn làm bóng nhỏ xẹp đi.' },
          { key: 'D', html: '<code>Δp = 12.0 Pa</code>; khi mở khóa <code>K</code> khí chảy từ bóng nhỏ sang bóng lớn.' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Mỗi màng bong bóng xà phòng trong không khí có <b>2 mặt thoáng</b> cầu đồng tâm (mặt ngoài và mặt trong bán kính xấp xỉ <code>R</code>), nên áp suất phụ Laplace của bong bóng xà phòng là <code>Δp<sub>L</sub> = ' + F('4σ', 'R') + '</code>. Với <code>R₁ = 0.020 m</code> và <code>R₂ = 0.040 m</code>, áp suất khí trong từng bóng là:</p><div class="math-block">p₁ = p₀ + ' + F('4 × 0.040', '0.020') + ' = p₀ + 8.0 Pa, &nbsp;&nbsp; p₂ = p₀ + ' + F('4 × 0.040', '0.040') + ' = p₀ + 4.0 Pa &nbsp;⇒&nbsp; Δp = p₁ − p₂ = <b>4.0 Pa</b></div><p>Vì <code>p₁ &gt; p₂</code>, ngay khi mở khóa <code>K</code> không khí chảy từ vùng áp suất cao (bóng nhỏ <code>R₁</code>) sang vùng áp suất thấp (bóng lớn <code>R₂</code>) khiến bóng nhỏ càng nhỏ đi (áp suất càng tăng) và dồn hết khí sang bóng lớn!</p><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>2.0 Pa</code> mắc lỗi dùng công thức <code>' + F('2σ', 'R') + '</code> của giọt lỏng đặc/bọt khí trong nước, bỏ quên mặt thoáng thứ hai của màng xà phòng.</li><li><b>Phương án B [SAI]:</b> Mắc ngộ nhận trực giác đời thường rằng bóng to chứa nhiều khí hơn thì áp suất lớn hơn nên dồn khí sang bóng nhỏ.</li><li><b>Phương án C [ĐÚNG]:</b> Tính chuẩn áp suất phụ hai mặt màng <code>p₁ − p₂ = 8.0 − 4.0 = 4.0 Pa &gt; 0</code> và kết luận chuẩn chiều khí chảy từ bóng nhỏ sang bóng lớn.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>12.0 Pa</code> mắc lỗi cộng gộp <code>8.0 + 4.0 = 12.0 Pa</code> thay vì lấy hiệu áp suất giữa hai bong bóng.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 310,
        subExam: 1,
        sourceTag: 'Savchenko & USAPhO',
        promptHtml: 'Một quả cầu điện môi bán kính <code>R = 10.0 cm</code> tích điện dương đều theo thể tích với mật độ điện khối <code>ρ = +1.77 × 10<sup>−6</sup> C/m³</code>, bên trong có khoét một hốc rỗng hình cầu bán kính <code>r = 3.0 cm</code> mà tâm <code>O₂</code> của hốc cách tâm <code>O₁</code> của quả cầu lớn một đoạn <code>O₁O₂ = a = 4.5 cm</code>. Lấy <code>ε₀ = 8.85 × 10<sup>−12</sup> C²/(N·m²)</code>. Điện trường tại mọi điểm bên trong hốc rỗng có tính chất nào?',
        options: [
          { key: 'A', html: 'Bằng <code>0</code> tại mọi điểm trong hốc tương tự hiệu ứng màn chắn tĩnh điện Faraday.' },
          { key: 'B', html: 'Là điện trường đều có độ lớn <code>3.0 kV/m</code> và hướng song song cùng chiều véc-tơ nối tâm từ <code>O₁</code> sang <code>O₂</code>.' },
          { key: 'C', html: 'Là điện trường đều có độ lớn <code>9.0 kV/m</code> và hướng từ <code>O₁</code> sang <code>O₂</code>.' },
          { key: 'D', html: 'Biến thiên theo khoảng cách tới <code>O₂</code> và đạt giá trị <code>2.0 kV/m</code> tại tâm <code>O₂</code>.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Áp dụng định lý Ostrogradsky–Gauss và nguyên lý xếp chồng: quả cầu khoét hốc tương đương quả cầu đặc tâm <code>O₁</code> tích điện đều <code>+ρ</code> chồng lên quả cầu nhỏ tâm <code>O₂</code> tích điện đều <code>−ρ</code>. Tại điểm bất kỳ <code>M</code> trong hốc (<code>' + VEC('r') + '₁ = ' + VEC('O₁M') + '</code>, <code>' + VEC('r') + '₂ = ' + VEC('O₂M') + '</code> với <code>' + VEC('r') + '₁ − ' + VEC('r') + '₂ = ' + VEC('O₁O₂') + ' = ' + VEC('a') + '</code>):</p><div class="math-block">' + VEC('E') + '(M) = ' + F('ρ', '3ε₀') + VEC('r') + '₁ + ' + F('−ρ', '3ε₀') + VEC('r') + '₂ = ' + F('ρ', '3ε₀') + VEC('O₁O₂') + ' &nbsp;⇒&nbsp; E = ' + F('1.77 × 10<sup>−6</sup> × 0.045', '3 × 8.85 × 10<sup>−12</sup>') + ' = 3000 V/m = <b>3.0 kV/m</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Nhầm quả cầu điện môi tích điện khối lệch tâm với vật dẫn cân bằng tĩnh điện hoặc vỏ cầu tích điện mặt đối xứng tâm.</li><li><b>Phương án B [ĐÚNG]:</b> Biến vị trí <code>M</code> triệt tiêu hoàn toàn, tạo điện trường đều <code>E = 3.0 kV/m</code> cùng hướng <code>' + VEC('O₁O₂') + '</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>9.0 kV/m</code> mắc lỗi thiếu thừa số hình học cầu 3 chiều <code>' + F('1', '3') + '</code> ở mẫu số định lý Gauss (tính nhầm <code>' + F('ρa', 'ε₀') + '</code>).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>2.0 kV/m</code> mắc lỗi thay bán kính hốc <code>r = 3.0 cm</code> vào chỗ của độ lệch tâm <code>a = 4.5 cm</code> và không nhận ra trường trong hốc là đều.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 310,
        subExam: 3,
        sourceTag: 'Duyên Hải Bắc Bộ',
        promptHtml: 'Một tụ điện phẳng không khí ban đầu có diện tích đối diện <code>S</code>, khoảng cách giữa hai bản là <code>d</code> và điện dung <code>C₀ = 15.0 pF</code>. Đưa vào sát bản trên một tấm điện môi phẳng có cùng diện tích <code>S</code>, bề dày đúng bằng <code>d/2</code> và hằng số điện môi <code>ε = 3.0</code> (nửa bề dày <code>d/2</code> còn lại vẫn là không khí). Điện dung mới <code>C</code> của tụ điện là:',
        options: [
          { key: 'A', html: '<code>30.0 pF</code>' },
          { key: 'B', html: '<code>45.0 pF</code>' },
          { key: 'C', html: '<code>10.0 pF</code>' },
          { key: 'D', html: '<code>22.5 pF</code>' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Mặt phân cách giữa lớp điện môi (dày <code>' + F('d', '2') + '</code>) và lớp không khí (dày <code>' + F('d', '2') + '</code>) là mặt phẳng song song với hai bản tụ (mặt đẳng thế), nên hệ tương đương <b>hai tụ điện mắc nối tiếp</b> có điện dung thành phần <code>C₁ = ' + F('εε₀S', 'd/2') + ' = 2εC₀ = 6C₀</code> và <code>C₂ = ' + F('ε₀S', 'd/2') + ' = 2C₀</code>:</p><div class="math-block">C = ' + F('C₁ · C₂', 'C₁ + C₂') + ' = ' + F('6C₀ · 2C₀', '6C₀ + 2C₀') + ' = ' + F('3', '2') + 'C₀ = 1.5 × 15.0 = <b>22.5 pF</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>30.0 pF = ' + F('ε + 1', '2') + 'C₀</code> mắc bẫy kinh điển: nhầm cấu hình chia theo <i>bề dày</i> (mắc nối tiếp) sang cấu hình chia đôi theo <i>diện tích bản</i> <code>' + F('S', '2') + '</code> (mắc song song)!</li><li><b>Phương án B [SAI]:</b> Giá trị <code>45.0 pF = εC₀</code> tương ứng trường hợp tấm điện môi dày <code>d</code> lấp đầy toàn bộ tụ điện.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>10.0 pF = ' + F('2', '3') + 'C₀</code> mắc lỗi nghịch đảo sai phân số nối tiếp khiến điện dung giảm phi vật lí khi đưa điện môi <code>ε &gt; 1</code> vào.</li><li><b>Phương án D [ĐÚNG]:</b> Ghép nối tiếp chuẩn xác hai lớp dọc theo đường sức điện cho <code>C = ' + F('2ε', 'ε + 1') + 'C₀ = 22.5 pF</code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'thermo',
        topicId: 309,
        subExam: 4,
        sourceTag: 'Savchenko Hơi Nước Bão Hòa',
        promptHtml: 'Trong một xi-lanh kín có pít-tông dịch chuyển không ma sát, ban đầu ở thể tích <code>V₀ = 12.0 L</code> và nhiệt độ được duy trì không đổi <code>T = 373 K</code> (<code>100 °C</code>, tại nhiệt độ này áp suất hơi nước bão hòa là <code>p<sub>bh</sub> = 100 kPa</code>) chứa hỗn hợp gồm không khí khô và hơi nước. Ở trạng thái đầu <code>V₀ = 12.0 L</code>, áp suất toàn phần trong xi-lanh là <code>p<sub>đ</sub> = 110 kPa</code> và độ ẩm tỉ đối của hơi nước là <code>φ₀ = 50.0%</code>. Người ta ấn pít-tông nén đẳng nhiệt thật chậm hỗn hợp khí xuống thể tích cuối <code>V₂ = 3.0 L</code> (bỏ qua thể tích rất nhỏ của nước lỏng ngưng tụ). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Ở trạng thái ban đầu <code>V₀ = 12.0 L</code>, áp suất riêng phần của hơi nước là <code>50 kPa</code> và áp suất riêng phần của không khí khô là <code>60 kPa</code>.', isTrue: true },
          { html: 'Những giọt nước lỏng ngưng tụ đầu tiên bắt đầu xuất hiện trong xi-lanh khi thể tích giảm tới ngưỡng <code>V<sub>s</sub> = 6.0 L</code>.', isTrue: true },
          { html: 'Ở trạng thái cuối <code>V₂ = 3.0 L</code>, áp suất toàn phần của hỗn hợp trong xi-lanh tăng gấp <code>4</code> lần ban đầu và đạt <code>440 kPa</code>.', isTrue: false },
          { html: 'Khi thể tích ở <code>V₂ = 3.0 L</code>, đã có đúng <code>50%</code> khối lượng hơi nước ban đầu ngưng tụ thành nước lỏng.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở định luật Dalton &amp; Ngưỡng chuyển pha hơi bão hòa):</b> Theo định luật Dalton, áp suất toàn phần <code>p = p<sub>kk</sub> + p<sub>h</sub></code>. Không khí khô luôn tuân theo định luật Boyle–Mariotte <code>p<sub>kk</sub>(V) = p<sub>kk0</sub> · ' + F('V₀', 'V') + '</code> trên toàn hành trình, còn hơi nước chỉ tuân theo Boyle–Mariotte khi chưa bão hòa (<code>p<sub>h</sub> &lt; p<sub>bh</sub> = 100 kPa</code>); một khi chạm ngưỡng <code>p<sub>bh</sub></code> thì hơi nước ngưng tụ bớt để giữ cố định <code>p<sub>h</sub> = p<sub>bh</sub> = 100 kPa</code>!</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tại <code>V₀ = 12.0 L</code>, độ ẩm tỉ đối <code>φ₀ = ' + F('p<sub>h0</sub>', 'p<sub>bh</sub>') + ' = 0.50 ⇒ p<sub>h0</sub> = 0.50 × 100 = 50 kPa</code>; suy ra áp suất riêng phần của không khí khô là <code>p<sub>kk0</sub> = 110 − 50 = 60 kPa</code>.</li><li><b>b) [ĐÚNG]:</b> Khi nén đẳng nhiệt chưa ngưng tụ, <code>p<sub>h</sub>(V) = 50 × ' + F('12.0', 'V') + '</code> đạt tới áp suất bão hòa <code>100 kPa</code> ngay tại thể tích điểm sương <code>V<sub>s</sub> = ' + F('50 × 12.0', '100') + ' = 6.0 L</code>.</li><li><b>c) [SAI]:</b> Tại <code>V₂ = 3.0 L = ' + F('V₀', '4') + '</code>, chỉ riêng không khí khô tăng áp gấp <code>4</code> lần lên <code>p<sub>kk2</sub> = 4 × 60 = 240 kPa</code>, còn hơi nước bão hòa bị ghim ở <code>p<sub>h2</sub> = p<sub>bh</sub> = 100 kPa</code>, nên áp suất toàn phần thực tế là <code>p₂ = 240 + 100 = <b>340 kPa</b></code> (nhỏ hơn nhiều so với bẫy khí lý tưởng thuần nhất <code>4 × 110 = 440 kPa</code>!).</li><li><b>d) [ĐÚNG]:</b> Tại <code>V<sub>s</sub> = 6.0 L</code>, toàn bộ khối lượng hơi ban đầu <code>m₀</code> vừa khít ở trạng thái hơi bão hòa (khối lượng riêng hơi bão hòa ở <code>373 K</code> không đổi là <code>ρ<sub>bh</sub> = ' + F('m₀', '6.0 L') + '</code>). Khi thể tích giảm còn <code>V₂ = 3.0 L = ' + F('1', '2') + 'V<sub>s</sub></code>, khối lượng pha hơi tối đa còn lại là <code>m<sub>h2</sub> = ρ<sub>bh</sub> · V₂ = ' + F('1', '2') + 'm₀</code>, tức đúng <code>50%</code> lượng hơi nước ban đầu đã hóa lỏng.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'elec',
        topicId: 310,
        subExam: 2,
        sourceTag: 'USAPhO & Cân Bằng Năng Lượng Nguồn–Tụ',
        promptHtml: 'Một tụ điện phẳng không khí gồm hai bản kim loại song song diện tích đối diện <code>S</code>, cách nhau <code>d = 9.0 mm</code>, có điện dung ban đầu <code>C₀ = 20.0 pF</code> và <b>luôn được nối cố định</b> với hai cực nguồn điện một chiều lý tưởng <code>U = 150 V</code>. Xét hai thí nghiệm độc lập: (TN1) Đưa một tấm kim loại phẳng không mang điện có diện tích <code>S</code>, bề dày <code>b = 3.0 mm</code> vào song song nằm lọt giữa hai bản (không chạm bản nào); (TN2) Thay tấm kim loại đó bằng tấm điện môi đồng chất có <code>ε = 2.5</code> lấp đầy khít toàn bộ khoảng giữa hai bản. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Trong TN1, tấm kim loại đẳng thế làm giảm khoảng không khí hiệu dụng xuống còn <code>d − b = 6.0 mm</code> nên điện dung của hệ tăng lên thành <code>C₁ = 30.0 pF</code>.', isTrue: true },
          { html: 'Trong TN1, cường độ điện trường trong phần không khí giữa tấm kim loại và các bản tụ vẫn giữ nguyên giá trị xấp xỉ <code>16.7 kV/m</code> như ban đầu.', isTrue: false },
          { html: 'Trong TN2 (tụ vẫn nối nguồn <code>U = 150 V</code>), khi đưa tấm điện môi <code>ε = 2.5</code> vào lấp đầy tụ, nguồn điện phải truyền thêm một điện lượng <code>ΔQ = 4.5 nC</code> tới bản dương.', isTrue: true },
          { html: 'Trong TN2, năng lượng điện trường của tụ tăng thêm <code>337.5 nJ</code> trong khi nguồn điện đã thực hiện tổng công <code>675.0 nJ</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở tĩnh điện vật dẫn – điện môi ở chế độ đẳng thế <code>U = const</code>):</b> Khi tụ luôn gắn vào nguồn lý tưởng <code>U = 150 V</code>, hiệu điện thế giữa hai bản không đổi. Với tấm kim loại dày <code>b</code> ở giữa, điện trường trong kim loại bằng <code>0</code> nên <code>C₁ = ' + F('ε₀S', 'd − b') + ' = C₀ · ' + F('d', 'd − b') + '</code>; với tấm điện môi lấp đầy thì <code>C₂ = εC₀</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Bề dày không khí tổng cộng còn lại là <code>d − b = 9.0 − 3.0 = 6.0 mm</code>, nên <code>C₁ = 20.0 × ' + F('9.0', '6.0') + ' = 30.0 pF</code>.</li><li><b>b) [SAI]:</b> Trước khi đưa tấm kim loại vào, <code>E₀ = ' + F('U', 'd') + ' = ' + F('150', '0.009') + ' ≈ 16.7 kV/m</code>. Sau khi đưa tấm kim loại vào mà vẫn giữ <code>U = 150 V</code>, toàn bộ hiệu điện thế <code>150 V</code> rơi trên bề dày không khí <code>6.0 mm</code> làm điện trường trong không khí <b>tăng lên</b> thành <code>E₁ = ' + F('150', '0.006') + ' = <b>25.0 kV/m</b></code> (chỉ khi ngắt nguồn cô lập <code>Q = const</code> thì <code>E</code> trong không khí mới không đổi!).</li><li><b>c) [ĐÚNG]:</b> Ở TN2, <code>C₂ = 2.5 × 20.0 = 50.0 pF</code>; điện tích tăng thêm nguồn bơm tới bản dương là <code>ΔQ = (C₂ − C₀)U = (50.0 − 20.0) × 10<sup>−12</sup> × 150 = 4500 pC = 4.5 nC</code>.</li><li><b>d) [ĐÚNG]:</b> Độ tăng năng lượng tĩnh điện trong tụ là <code>ΔW = ' + F('1', '2') + '(C₂ − C₀)U² = 0.5 × 30.0 × 10<sup>−12</sup> × 150² = 337.5 nJ</code>, còn công của nguồn điện là <code>A<sub>ng</sub> = ΔQ · U = 4.5 nC × 150 V = 675.0 nJ = 2ΔW</code> (phần <code>337.5 nJ</code> còn lại sinh công cơ học kéo tấm điện môi vào tụ!).</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 309,
        subExam: 1,
        sourceTag: 'Savchenko Khe Mao Dẫn Phẳng',
        unit: 'mm',
        acceptedAnswers: ['30', '30.0', '30,0'],
        tolerance: { value: 30, relTol: 0.005, absTol: 0.15 },
        placeholder: 'Nhập độ cao cột nước dâng trong khe (mm)...',
        promptHtml: 'Hai tấm thủy tinh phẳng sạch rộng đặt thẳng đứng song song cách nhau một khe hẹp có bề rộng <code>b = 0.50 mm</code>, phần dưới của hai tấm nhúng vào chậu nước sạch (<code>ρ = 1000 kg/m³</code>, hệ số căng bề mặt <code>σ = 0.075 N/m</code>, nước dính ướt hoàn toàn thủy tinh với góc tiếp xúc <code>θ = 0°</code>, lấy <code>g = 10 m/s²</code>). Bỏ qua hiệu ứng rìa ở hai mép bên, tính độ cao <code>h</code> của mực nước dâng lên trong khe hẹp giữa hai tấm kính so với mặt nước ngoài chậu (theo đơn vị <code>mm</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Bề rộng khe phẳng <code>b = 0.50 mm = 5.0 × 10<sup>−4</sup> m</code>; khối lượng riêng nước <code>ρ = 1000 kg/m³</code>; hệ số căng bề mặt <code>σ = 0.075 N/m</code>; dính ướt hoàn toàn <code>cos θ = cos 0° = 1</code>; <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập định luật cân bằng lực căng bề mặt trên đoạn khe dài <code>L</code>):</b> Xét phần nước dâng cao <code>h</code> trên một đoạn chiều dài nằm ngang <code>L</code> của khe: nước tiếp xúc với <b>hai mặt kính phẳng đối diện</b> tạo hai đường tiếp xúc thẳng dài <code>L</code> kéo thẳng đứng lên với tổng lực căng <code>F<sub>σ</sub> = 2 · σ · L · cos θ</code>, cân bằng với trọng lượng khối nước hình hộp chữ nhật <code>P = ρ · g · (L · b · h)</code> (hoặc dùng công thức Laplace cho mặt khum trụ lõm một chiều <code>R₁ = ' + F('b', '2') + ', R₂ = ∞ ⇒ Δp = σ(' + F('1', 'R₁') + ' + ' + F('1', 'R₂') + ') = ' + F('2σ', 'b') + '</code>):</p><div class="math-block">2 · σ · L = ρ · g · L · b · h &nbsp;⇒&nbsp; h = ' + F('2 · σ', 'ρ · g · b') + '</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay các thông số chuẩn SI vào biểu thức và đổi ra <code>mm</code>:</p><div class="math-block">h = ' + F('2 × 0.075', '1000 × 10 × 5.0 × 10<sup>−4</sup>') + ' = ' + F('0.150', '5.0') + ' = 0.030 m = <b>30 mm</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên <code>' + F('N/m', '(kg/m³) · (m/s²) · m') + ' = ' + F('N/m', 'N/m²') + ' = m</code> (chuẩn xác). <i>Bẫy sai lầm phổ biến nhất:</i> áp dụng máy móc công thức ống mao dẫn tròn <code>' + F('4σ', 'ρgd') + '</code> ra kết quả sai gấp đôi <code>60 mm</code> (quên rằng mặt khum giữa hai bản phẳng chỉ cong theo 1 phương vuông góc với bản, còn dọc theo bản bán kính cong bằng vô cùng!).</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 309,
        subExam: 3,
        sourceTag: 'Olympic 30/4 Thực Nghiệm Sức Căng',
        unit: 'mN',
        acceptedAnswers: ['52.8', '52,8', '52.80', '52,80'],
        tolerance: { value: 52.8, relTol: 0.005, absTol: 0.2 },
        placeholder: 'Nhập lực kéo tối thiểu F_min (mN)...',
        promptHtml: 'Một khung dây kim loại mảnh cứng hình chữ nhật có chiều dài <code>a = 8.0 cm</code>, chiều rộng <code>b = 5.0 cm</code> và khối lượng <code>m = 3.2 g</code> được treo nằm ngang chạm nhẹ vào mặt thoáng của dung dịch xà phòng có hệ số căng bề mặt <code>σ = 0.040 N/m</code> (dung dịch dính ướt hoàn toàn dây kim loại, lấy <code>g = 10 m/s²</code>). Biết khi kéo khung nhấc nhẹ lên ngay trước lúc màng đứt, màng dung dịch bám dọc cả chu vi mép ngoài lẫn chu vi mép trong của bốn cạnh khung mảnh. Tính lực kéo thẳng đứng hướng lên tối thiểu <code>F<sub>min</sub></code> để bứt khung rời khỏi mặt dung dịch (theo đơn vị <code>mN</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Kích thước khung chữ nhật <code>a = 0.080 m</code>, <code>b = 0.050 m</code> ⇒ chu vi khung dây mảnh <code>C = 2(a + b) = 2 × (0.080 + 0.050) = 0.260 m</code>; khối lượng khung <code>m = 3.2 × 10<sup>−3</sup> kg</code>; <code>σ = 0.040 N/m</code>; <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập cân bằng lực giới hạn khi sắp đứt màng):</b> Ngay trước khi bứt khỏi mặt chất lỏng, màng nước xà phòng cổ thắt thẳng đứng xuống dưới dọc theo cả mép trong lẫn mép ngoài của sợi dây mảnh, tạo tổng chiều dài đường giới hạn bề mặt <code>L<sub>tổng</sub> = 2 · C = 4(a + b)</code>. Lực kéo hướng lên tối thiểu phải thắng đồng thời trọng lượng khung và lực căng bề mặt:</p><div class="math-block">F<sub>min</sub> = m · g + σ · L<sub>tổng</sub> = m · g + 4 · σ · (a + b)</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Tính từng thành phần theo Newton rồi đổi sang mili-Newton (<code>1 N = 1000 mN</code>):</p><div class="math-block">P = 3.2 × 10<sup>−3</sup> × 10 = 0.0320 N = 32.0 mN, &nbsp;&nbsp; F<sub>σ</sub> = 0.040 × (2 × 0.260) = 0.0208 N = 20.8 mN<br/>⇒ &nbsp; F<sub>min</sub> = 32.0 + 20.8 = <b>52.8 mN</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Cả <code>m·g</code> và <code>σ·L<sub>tổng</sub> = (N/m)·m</code> đều có đơn vị <code>N</code> (đổi chuẩn sang <code>mN</code>). <i>Hai bẫy cần tránh:</i> (1) quên nhân <code>2</code> cho hai mặt màng trong–ngoài của sợi dây (tính thiếu <code>F<sub>σ</sub> = 10.4 mN</code> ra <code>42.4 mN</code>); (2) quên cộng trọng lượng bản thân của khung dây <code>32.0 mN</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 310,
        subExam: 4,
        sourceTag: 'Olympic Duyên Hải & HSG Tỉnh',
        unit: 'mJ',
        acceptedAnswers: ['120', '120.0', '120,0'],
        tolerance: { value: 120, relTol: 0.005, absTol: 0.5 },
        placeholder: 'Nhập công cơ học tối thiểu A (mJ)...',
        promptHtml: 'Hai tụ điện phẳng không khí giống hệt nhau, mỗi tụ có điện dung không khí <code>C₀ = 6.0 μF</code>. Ban đầu tụ điện thứ nhất được lấp đầy hoàn toàn bằng tấm điện môi có hằng số điện môi <code>ε = 3.0</code> (điện dung <code>C₁ = εC₀</code>) và được mắc <b>song song</b> với tụ không khí thứ hai (<code>C₂ = C₀</code>). Nạp điện cho bộ hai tụ tới hiệu điện thế <code>U₀ = 100 V</code> rồi <b>ngắt hoàn toàn bộ tụ ra khỏi nguồn điện</b> (hai tụ vẫn nối song song kín với nhau). Bỏ qua ma sát và điện trở dây nối, tính công cơ học tối thiểu <code>A</code> mà ngoại lực cần thực hiện để rút thật chậm toàn bộ tấm điện môi ra khỏi tụ điện thứ nhất (theo đơn vị <code>mJ</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Điện dung không khí mỗi tụ <code>C₀ = 6.0 μF = 6.0 × 10<sup>−6</sup> F</code>; ban đầu <code>C₁ = 3.0 × 6.0 = 18.0 μF</code> và <code>C₂ = 6.0 μF</code> mắc song song nên tổng điện dung đầu là <code>C<sub>đ</sub> = C₁ + C₂ = 24.0 μF</code>; hiệu điện thế nạp ban đầu <code>U₀ = 100 V</code>.</p><p><b>Bước 2 (Bảo toàn tổng điện tích hệ cô lập &amp; Cân bằng năng lượng chuẩn tĩnh):</b> Sau khi ngắt nguồn, tổng điện tích trên hai bản dương nối chung được bảo toàn: <code>Q = C<sub>đ</sub> · U₀ = 2.40 × 10<sup>−3</sup> C</code>. Vì rút tấm điện môi rất chậm và hai tụ luôn nối song song cùng hiệu điện thế tức thời nên quá trình là thuận nghịch không phát xung nhiệt; khi rút hết điện môi, tổng điện dung giảm xuống <code>C<sub>c</sub> = C₀ + C₀ = 12.0 μF</code>. Công cơ học tối thiểu bằng độ tăng năng lượng tĩnh điện toàn hệ:</p><div class="math-block">W<sub>đ</sub> = ' + F('1', '2') + 'C<sub>đ</sub>U₀², &nbsp;&nbsp; W<sub>c</sub> = ' + F('Q²', '2C<sub>c</sub>') + ' = ' + F('C<sub>đ</sub>', 'C<sub>c</sub>') + ' · W<sub>đ</sub> &nbsp;⇒&nbsp; A = W<sub>c</sub> − W<sub>đ</sub></div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>C<sub>đ</sub> = 24.0 μF</code>, <code>C<sub>c</sub> = 12.0 μF</code> (<code>' + F('C<sub>đ</sub>', 'C<sub>c</sub>') + ' = 2</code>) và <code>U₀ = 100 V</code>:</p><div class="math-block">W<sub>đ</sub> = ' + F('1', '2') + ' × 24.0 × 10<sup>−6</sup> × 100² = 0.120 J = 120 mJ &nbsp;⇒&nbsp; W<sub>c</sub> = 2 × 120 = 240 mJ &nbsp;⇒&nbsp; A = 240 − 120 = <b>120 mJ</b></div><p><b>Bước 4 (Kiểm chứng sự phân bố lại điện tích &amp; Bẫy cần tránh):</b> Lúc cuối hiệu điện thế chung trên cả hai tụ tăng lên <code>U<sub>c</sub> = ' + F('2.40 mC', '12.0 μF') + ' = 200 V</code> (mỗi tụ giữ <code>1.20 mC</code> thay vì <code>1.80 mC</code> và <code>0.60 mC</code> như ban đầu). <i>Bẫy chết người cần tránh:</i> quên rằng một phần điện tích của tụ 1 đã chảy sang tụ 2 nên áp dụng sai công thức tụ 1 đứng cô lập một mình <code>(ε − 1) · ' + F('1', '2') + 'C₁U₀² = 2 × 90 = 180 mJ</code>!</p>'
      }
    ]
  };

  const setL3B = {
    id: 'phys_exam_l3_ext2',
    _extTag: EXT_MARKER,
    level: 3,
    sourceBadge: 'AAPT F=ma • BPhO R1 • CPhO',
    title: 'Đề Thi Số 0 (Cấp 3): Dao Động Ghép Hai Vật – Phách Âm & Quang Sóng Bản Mỏng – Vân Newton – Cách Tử – Phân Cực Malus',
    subtitle: 'Mode dao động chuẩn hệ hai vật – ba lò xo, phách âm Doppler vách phản xạ, màng mỏng xà phòng và chống phản xạ, vân tròn Newton lấp chất lỏng, cách tử nhiễu xạ hai bước sóng và hệ 4 kính phân cực Malus.',
    description: 'Đề thi chuẩn Olympic Vật lí Quốc tế Khối 10–11 (F=ma Mỹ, BPhO Round 1 Anh, CPhO Trung Quốc) kết hợp cơ học hệ dao động ghép nhiều bậc tự do, phách sóng âm với giao thoa – nhiễu xạ – phân cực ánh sáng.',
    durationMinutes: 75,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'wave',
        topicId: 311,
        subExam: 2,
        sourceTag: 'AAPT F=ma Normal Modes',
        promptHtml: 'Trên rãnh ngang hoàn toàn nhẵn, hai quả cầu nhỏ giống hệt nhau (mỗi quả có khối lượng <code>m</code>) được nối vào hai bức tường cố định hai bên qua hai lò xo biên giống nhau có độ cứng <code>k</code>, đồng thời hai quả cầu nối với nhau bằng một lò xo giữa có độ cứng <code>k<sub>g</sub> = 4k</code>. Gọi <code>f₁</code> là tần số mode dao động chuẩn đối xứng (hai vật dao động cùng pha cùng biên độ <code>x₁ = x₂</code>) và <code>f₂</code> là tần số mode dao động chuẩn phản xứng (hai vật dao động ngược pha cùng biên độ <code>x₁ = −x₂</code>). Tỉ số <code>f₂ / f₁</code> bằng:',
        options: [
          { key: 'A', html: '<code>√5</code>' },
          { key: 'B', html: '<code>2</code>' },
          { key: 'C', html: '<code>3</code>' },
          { key: 'D', html: '<code>9</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Ở mode chuẩn thứ nhất (cùng pha <code>x₁ = x₂ = x</code>), khoảng cách giữa hai vật không đổi nên lò xo giữa <code>k<sub>g</sub> = 4k</code> không biến dạng; mỗi vật chỉ chịu lực đàn hồi <code>−kx</code> của lò xo biên nên <code>ω₁ = √(' + F('k', 'm') + ')</code>. Ở mode chuẩn thứ hai (ngược pha <code>x₂ = −x₁</code>), khi vật 1 dịch sang phải đoạn <code>x₁</code> thì vật 2 dịch sang trái đoạn <code>x₁</code> làm lò xo giữa bị nén đoạn <code>2x₁</code>, tác dụng lực hồi phục <code>−k<sub>g</sub>(2x₁) = −8kx₁</code> cộng cùng chiều với lực lò xo biên <code>−kx₁</code> (tổng độ cứng hiệu dụng <code>k<sub>eff</sub> = k + 2k<sub>g</sub> = 9k</code>):</p><div class="math-block">ω₂ = √(' + F('k + 2k<sub>g</sub>', 'm') + ') = √(' + F('9k', 'm') + ') = 3ω₁ &nbsp;⇒&nbsp; ' + F('f₂', 'f₁') + ' = ' + F('ω₂', 'ω₁') + ' = <b>3</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>√5</code> mắc bẫy kinh điển nhất của bài toán mode chuẩn: gán độ cứng hiệu dụng là <code>k + k<sub>g</sub> = 5k</code> mà quên rằng trung điểm lò xo giữa đứng yên làm mỗi nửa lò xo giữa có độ cứng gấp đôi <code>2k<sub>g</sub> = 8k</code>!</li><li><b>Phương án B [SAI]:</b> Giá trị <code>2 = √(' + F('k<sub>g</sub>', 'k') + ')</code> bỏ sót cả lò xo biên lẫn hệ số biến dạng kép của lò xo giữa.</li><li><b>Phương án C [ĐÚNG]:</b> Phân tích chuẩn biến dạng tương đối <code>Δℓ<sub>g</sub> = |x₂ − x₁| = 2|x₁|</code> cho <code>k<sub>eff</sub> = 9k</code> và <code>' + F('f₂', 'f₁') + ' = 3</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>9</code> là tỉ số bình phương tần số <code>(' + F('f₂', 'f₁') + ')²</code> do quên lấy căn bậc hai.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 312,
        subExam: 2,
        sourceTag: 'BPhO Round 1 & CPhO',
        promptHtml: 'Trong thí nghiệm giao thoa vân tròn Newton chiếu chùm sáng đơn sắc vuông góc từ trên xuống hệ thấu kính thủy tinh phẳng–lồi (chiết suất <code>n<sub>k</sub> = 1.75</code>) đặt tiếp xúc lên tấm thủy tinh phẳng (chiết suất <code>n<sub>đ</sub> = 1.75</code>). Khi khe hẹp giữa hai mặt kính là không khí (<code>n₀ = 1.00</code>), bán kính vân tối thứ <code>k</code> trong ánh sáng phản xạ là <code>r<sub>k</sub> = 3.00 mm</code>. Nếu lấp đầy khe hẹp đó bằng một chất lỏng trong suốt có chiết suất <code>n = 1.44</code>, bán kính mới <code>r\'<sub>k</sub></code> của vân tối thứ <code>k</code> bằng:',
        options: [
          { key: 'A', html: '<code>2.50 mm</code>' },
          { key: 'B', html: '<code>2.08 mm</code>' },
          { key: 'C', html: '<code>3.60 mm</code>' },
          { key: 'D', html: '<code>4.32 mm</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Vì chiết suất chất lỏng <code>n = 1.44 &lt; 1.75</code> vẫn nhỏ hơn chiết suất cả hai khối thủy tinh nên chỉ có tia phản xạ ở mặt dưới lớp nêm (<code>1.44 → 1.75</code>) bị đảo pha <code>π</code> (điểm tiếp xúc trung tâm vẫn là điểm tối). Quang lộ hai lượt qua bề dày <code>d ≈ ' + F('r²', '2R') + '</code> của lớp chất lỏng là <code>2nd</code>, nên điều kiện vân tối thứ <code>k</code> là <code>2nd = kλ ⇒ r\'<sub>k</sub> = √(' + F('kλR', 'n') + ') = ' + F('r<sub>k</sub>', '√n') + '</code>:</p><div class="math-block">r\'<sub>k</sub> = ' + F('3.00 mm', '√1.44') + ' = ' + F('3.00 mm', '1.20') + ' = <b>2.50 mm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Bước sóng trong chất lỏng ngắn đi <code>n</code> lần làm hệ vân tròn co lại theo tỉ lệ <code>' + F('1', '√n') + '</code>, cho kết quả chính xác <code>2.50 mm</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>2.08 mm ≈ ' + F('3.00', '1.44') + '</code> mắc lỗi chia trực tiếp cho <code>n</code> thay vì chia cho <code>√n</code> (quên rằng bề dày nêm cầu phụ thuộc bậc hai vào bán kính <code>d ∝ r²</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>3.60 mm = 3.00 × √1.44</code> mắc lỗi nhân ngược <code>√n</code> lên tử số.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>4.32 mm = 3.00 × 1.44</code> vừa thiếu căn bậc hai vừa đảo ngược chiều co vân.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 312,
        subExam: 1,
        sourceTag: 'Bẫy Đảo Pha Màng Xà Phòng',
        promptHtml: 'Chiếu một chùm sáng trắng hẹp theo phương vuông góc tới một màng xà phòng phẳng mỏng có chiết suất <code>n = 4/3</code> căng trong không khí (<code>n₀ = 1.00</code>). Bề dày nhỏ nhất khác không <code>d<sub>min</sub></code> của màng xà phòng để ánh sáng đơn sắc màu lục có bước sóng chân không <code>λ = 560 nm</code> được <b>tăng cường phản xạ cực đại</b> là:',
        options: [
          { key: 'A', html: '<code>210 nm</code>' },
          { key: 'B', html: '<code>105 nm</code>' },
          { key: 'C', html: '<code>140 nm</code>' },
          { key: 'D', html: '<code>187 nm</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Màng xà phòng lơ lửng trong không khí có trật tự chiết suất <code>1.00 → ' + F('4', '3') + ' → 1.00</code>: tia phản xạ ở mặt trước (<code>1.00 → ' + F('4', '3') + '</code>) bị <b>đảo pha <code>π</code></b> (cộng thêm quang lộ <code>' + F('λ', '2') + '</code>), còn tia phản xạ ở mặt sau (<code>' + F('4', '3') + ' → 1.00</code>) <b>không đảo pha</b>! Do đó hiệu quang lộ hiệu dụng <code>ΔL = 2nd − ' + F('λ', '2') + '</code> đạt cực đại giao thoa khi <code>2nd = (k + ' + F('1', '2') + ')λ</code> (<code>k = 0, 1, 2, ...</code>). Ứng với <code>k = 0</code>:</p><div class="math-block">d<sub>min</sub> = ' + F('λ', '4 · n') + ' = ' + F('560 nm', '4 × (4/3)') + ' = ' + F('3 × 560', '16') + ' = <b>105 nm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>210 nm = ' + F('λ', '2n') + '</code> bỏ sót sự lệch pha <code>π</code> giữa mặt trước và mặt sau (tại <code>d = 210 nm</code> ánh sáng lục <code>560 nm</code> thực chất bị <i>triệt tiêu phản xạ</i> thành vân tối!).</li><li><b>Phương án B [ĐÚNG]:</b> Bề dày một phần tư bước sóng trong môi trường màng <code>' + F('λ/n', '4') + ' = 105 nm</code> bù đúng nửa bước sóng lệch pha phản xạ để hai tia phản xạ cùng pha cực đại.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>140 nm = ' + F('560', '4') + '</code> quên chia cho chiết suất <code>n = ' + F('4', '3') + '</code> của màng xà phòng.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>187 nm ≈ ' + F('4', '3') + ' × 140</code> mắc lỗi nhân chiết suất <code>n</code> lên tử số thay vì đặt ở mẫu số.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'wave',
        topicId: 311,
        subExam: 3,
        sourceTag: 'Phách Âm Doppler Phản Xạ Kép',
        promptHtml: 'Một âm thoa chuẩn phát sóng âm tần số <code>f₀ = 680 Hz</code> đặt đứng yên trong không khí lặng gió (tốc độ truyền âm trong không khí là <code>v = 340 m/s</code>). Phía trước âm thoa có một tấm vách phẳng cứng rất rộng chuyển động thẳng đều tiến lại gần âm thoa theo phương vuông góc với mặt vách với tốc độ nhỏ <code>u = 1.00 m/s</code>. Một người quan sát đứng yên ngay cạnh âm thoa nghe đồng thời âm trực tiếp từ âm thoa và âm phản xạ dội ngược lại từ tấm vách. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Bước sóng của sóng âm trực tiếp do âm thoa phát ra lan truyền trong không khí tới tấm vách là <code>λ₀ = 0.50 m</code>.', isTrue: true },
          { html: 'Sóng âm phản xạ từ tấm vách truyền ngược về tới tai người quan sát đứng yên cạnh âm thoa có tần số xấp xỉ <code>682 Hz</code>.', isTrue: false },
          { html: 'Người quan sát đứng cạnh âm thoa nghe thấy hiện tượng phách âm với tần số phách xấp xỉ <code>4.0 Hz</code> (khoảng <code>4</code> tiếng phách mỗi giây).', isTrue: true },
          { html: 'Nếu đảo chiều cho tấm vách lùi ra xa âm thoa với cùng tốc độ <code>u = 1.00 m/s</code> thì tần số sóng phản xạ giảm xuống dưới <code>680 Hz</code> nhưng tần số phách nghe được vẫn xấp xỉ <code>4.0 Hz</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Hiệu ứng Doppler hai chặng trên gương phản xạ chuyển động &amp; Tần số phách):</b> Bước sóng phát đi từ nguồn đứng yên là <code>λ₀ = ' + F('v', 'f₀') + '</code>. Tấm vách chuyển động đóng hai vai trò nối tiếp: (1) là <i>máy thu</i> tiến lại gần nguồn đứng yên nên nhận tần số <code>f\' = f₀ · ' + F('v + u', 'v') + '</code>; (2) lập tức bức xạ lại như một <i>nguồn phát</i> tiến lại gần người quan sát đứng yên nên sóng phản xạ bị nén thêm lần thứ hai: <code>f<sub>px</sub> = f\' · ' + F('v', 'v − u') + ' = f₀ · ' + F('v + u', 'v − u') + '</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Bước sóng âm trực tiếp trong không khí tĩnh là <code>λ₀ = ' + F('340 m/s', '680 Hz') + ' = 0.50 m</code>.</li><li><b>b) [SAI]:</b> Giá trị <code>682 Hz = 680 × ' + F('341', '340') + '</code> mới chỉ tính 1 lần hiệu ứng Doppler lúc vách thu sóng mà bỏ quên lần nén bước sóng thứ hai lúc vách phát xạ ngược lại! Tần số thực của sóng phản xạ tới tai người quan sát là <code>f<sub>px</sub> = 680 × ' + F('340 + 1.00', '340 − 1.00') + ' = 680 × ' + F('341', '339') + ' ≈ <b>684.01 Hz</b></code>.</li><li><b>c) [ĐÚNG]:</b> Chồng chập hai sóng âm có tần số <code>f₀ = 680 Hz</code> và <code>f<sub>px</sub> ≈ 684.01 Hz</code> tạo phách âm với tần số <code>f<sub>phách</sub> = |f<sub>px</sub> − f₀| = 680 × ' + F('2 × 1.00', '339') + ' ≈ 4.01 Hz ≈ 4.0 Hz</code>.</li><li><b>d) [ĐÚNG]:</b> Khi vách lùi ra xa với <code>u = 1.00 m/s</code>, <code>f<sub>px</sub> = 680 × ' + F('339', '341') + ' ≈ 676.01 Hz &lt; 680 Hz</code>; tần số phách <code>|676.01 − 680| = 680 × ' + F('2', '341') + ' ≈ 3.99 Hz ≈ 4.0 Hz</code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'opt',
        topicId: 312,
        subExam: 3,
        sourceTag: 'CPhO Cách Tử Nhiễu Xạ Hai Bước Sóng',
        promptHtml: 'Chiếu vuông góc một chùm sáng song song gồm hai bức xạ đơn sắc: bức xạ lam <code>λ₁ = 450 nm</code> và bức xạ cam <code>λ₂ = 600 nm</code> vào một cách tử nhiễu xạ phẳng truyền qua có chu kỳ cách tử <code>d = 1.80 μm</code> (<code>1800 nm</code>). Phía sau cách tử đặt một thấu kính hội tụ để thu các vạch cực đại nhiễu xạ trên màn phẳng hữu hạn đặt tại mặt phẳng tiêu diện của thấu kính (ứng với miền góc lệch <code>|θ| &lt; 90°</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Mật độ số khe trên mỗi milimét chiều dài của cách tử này bằng đúng <code>500 khe/mm</code>.', isTrue: false },
          { html: 'Đối với bức xạ cam <code>λ₂ = 600 nm</code>, cực đại bậc <code>1</code> có <code>sin θ = 1/3</code> và trên màn quan sát được tổng cộng <code>5</code> vạch cực đại nhiễu xạ chính của bức xạ cam.', isTrue: true },
          { html: 'Trên màn quan sát (với <code>|θ| &lt; 90°</code>), ngoài vạch sáng trung tâm <code>k = 0</code> không tồn tại vị trí nào khác mà cực đại của bức xạ lam trùng khít với cực đại của bức xạ cam.', isTrue: true },
          { html: 'Nếu nhúng toàn bộ cách tử và vùng truyền sáng vào nước trong suốt có chiết suất <code>n<sub>n</sub> = 4/3</code> thì góc lệch cực đại bậc <code>1</code> của bức xạ lam sẽ tăng lên gấp <code>4/3</code> lần.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Phương trình cực đại chính của cách tử nhiễu xạ):</b> Khi chùm sáng tới vuông góc mặt cách tử, các cực đại nhiễu xạ chính thỏa mãn <code>d · sin θ = k · λ</code> (<code>k ∈ ℤ</code>). Để tia nhiễu xạ truyền qua thấu kính hội tụ lên màn phẳng hữu hạn thì góc nhiễu xạ phải thỏa mãn nghiêm ngặt <code>|sin θ| &lt; 1</code> (tại <code>|sin θ| = 1 ⇔ θ = ±90°</code> tia sáng trượt là là dọc mặt cách tử, không thể hội tụ lên màn).</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [SAI]:</b> Mật độ khe trên một milimét của cách tử có chu kỳ <code>d = 1.80 μm = 1.80 × 10<sup>−3</sup> mm</code> là <code>N₀ = ' + F('1 mm', '1.80 × 10<sup>−3</sup> mm') + ' ≈ <b>555.6 khe/mm</b></code> (giá trị <code>500 khe/mm</code> ứng với <code>d = 2.00 μm</code>).</li><li><b>b) [ĐÚNG]:</b> Với <code>λ₂ = 600 nm</code>, <code>sin θ = k₂ · ' + F('600', '1800') + ' = ' + F('k₂', '3') + '</code>; tại <code>k₂ = 1</code> có <code>sin θ = ' + F('1', '3') + '</code>, và điều kiện <code>|sin θ| &lt; 1 ⇔ |k₂| &lt; 3</code> cho <code>k₂ ∈ {−2, −1, 0, +1, +2}</code> gồm đúng <code>5</code> vạch cực đại trên màn.</li><li><b>c) [ĐÚNG]:</b> Điều kiện trùng vạch <code>k₁λ₁ = k₂λ₂ ⇔ 450k₁ = 600k₂ ⇔ 3k₁ = 4k₂</code>. Cặp số nguyên khác không nhỏ nhất là <code>(|k₁| = 4, |k₂| = 3)</code>, nhưng cặp này ứng với <code>|sin θ| = ' + F('4 × 450', '1800') + ' = 1.00</code> (<code>θ = ±90°</code>), nằm ngoài màn quan sát! Vậy trên màn chỉ có duy nhất cực đại trung tâm <code>k₁ = k₂ = 0</code> trùng nhau.</li><li><b>d) [SAI]:</b> Trong nước chiết suất <code>n<sub>n</sub> = ' + F('4', '3') + '</code>, bước sóng ánh sáng giảm còn <code>λ\'₁ = ' + F('λ₁', 'n<sub>n</sub>') + ' = 337.5 nm</code>, nên <code>sin θ\'₁ = ' + F('λ\'₁', 'd') + ' = ' + F('sin θ₁', '4/3') + ' = ' + F('3', '16') + ' &lt; ' + F('1', '4') + '</code> — góc lệch cực đại <b>thu hẹp lại</b> chứ không tăng lên!</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'wave',
        topicId: 311,
        subExam: 1,
        sourceTag: 'USAPhO & F=ma Va Chạm – Lò Xo',
        unit: 'cm',
        acceptedAnswers: ['10', '10.0', '10,0'],
        tolerance: { value: 10, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập độ nén cực đại của lò xo (cm)...',
        promptHtml: 'Trên mặt sàn nằm ngang hoàn toàn nhẵn, hai vật nhỏ có khối lượng <code>m₁ = 0.40 kg</code> và <code>m₂ = 0.60 kg</code> được nối với nhau bằng một lò xo nhẹ có độ cứng <code>k = 96 N/m</code>; ban đầu cả hai vật đứng yên và lò xo có chiều dài tự nhiên. Truyền tức thời cho vật <code>m₁</code> vận tốc <code>v₀ = 2.0 m/s</code> hướng thẳng dọc theo trục lò xo về phía vật <code>m₂</code>. Tính độ nén cực đại <code>Δℓ<sub>max</sub></code> của lò xo trong quá trình chuyển động sau đó (theo đơn vị <code>cm</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Khối lượng hai vật <code>m₁ = 0.40 kg</code>, <code>m₂ = 0.60 kg</code> (tổng khối lượng <code>M = 1.00 kg</code>); độ cứng lò xo <code>k = 96 N/m</code>; vận tốc đầu của vật 1 <code>v₀ = 2.0 m/s</code>, của vật 2 là <code>0</code>.</p><p><b>Bước 2 (Bảo toàn động lượng &amp; Bảo toàn cơ năng qua khối lượng rút gọn):</b> Hệ hai vật trượt không ma sát không chịu ngoại lực theo phương ngang nên động lượng bảo toàn. Tại thời điểm lò xo bị nén cực đại <code>Δℓ<sub>max</sub></code>, vận tốc tương đối giữa hai vật bằng <code>0</code> (hai vật chuyển động cùng vận tốc khối tâm <code>V<sub>G</sub> = ' + F('m₁v₀', 'm₁ + m₂') + '</code>). Toàn bộ động năng chuyển động tương đối trong hệ quy chiếu khối tâm <code>K<sub>rel</sub> = ' + F('1', '2') + 'μ v₀²</code> (với <code>μ = ' + F('m₁m₂', 'm₁ + m₂') + '</code>) chuyển thành thế năng đàn hồi cực đại:</p><div class="math-block">' + F('1', '2') + 'k · (Δℓ<sub>max</sub>)² = ' + F('1', '2') + 'μ · v₀² &nbsp;⇒&nbsp; Δℓ<sub>max</sub> = v₀ · √(' + F('μ', 'k') + ')</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Khối lượng rút gọn <code>μ = ' + F('0.40 × 0.60', '0.40 + 0.60') + ' = 0.24 kg</code>, thay vào biểu thức độ nén cực đại:</p><div class="math-block">Δℓ<sub>max</sub> = 2.0 × √(' + F('0.24', '96') + ') = 2.0 × √0.0025 = 2.0 × 0.050 = 0.10 m = <b>10 cm</b></div><p><b>Bước 4 (Kiểm chứng năng lượng trong hệ sàn &amp; Bẫy cần tránh):</b> Động năng đầu <code>K₀ = ' + F('1', '2') + '(0.40)(2.0)² = 0.80 J</code>; tại lúc nén cực đại <code>V<sub>G</sub> = 0.80 m/s</code> nên động năng khối tâm còn lại <code>K<sub>G</sub> = ' + F('1', '2') + '(1.00)(0.80)² = 0.32 J</code> ⇒ thế năng lò xo <code>0.80 − 0.32 = 0.48 J = ' + F('1', '2') + ' × 96 × 0.10²</code> (khớp tuyệt đối). <i>Bẫy cần tránh:</i> gán sai toàn bộ động năng đầu <code>0.80 J</code> cho thế năng lò xo (quên rằng hai vật không thể dừng hẳn lại cùng lúc vì động lượng hệ khác không!).</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 312,
        subExam: 4,
        sourceTag: 'BPhO Định Luật Phân Cực Malus',
        unit: 'W/m²',
        acceptedAnswers: ['27', '27.0', '27,0'],
        tolerance: { value: 27, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập cường độ chùm sáng ló I_4 (W/m²)...',
        promptHtml: 'Chiếu vuông góc một chùm ánh sáng tự nhiên (chưa phân cực) có cường độ <code>I₀ = 128 W/m²</code> đi lần lượt qua hệ <b>bốn</b> bản kính phân cực phẳng lý tưởng xếp song song liên tiếp <code>P₁, P₂, P₃, P₄</code>. Biết quang trục của mỗi bản kính sau quay lệch thêm một góc <code>30°</code> theo cùng một chiều so với quang trục của bản kính ngay trước nó (sao cho góc giữa quang trục của <code>P₁</code> và <code>P₄</code> là <code>90°</code>). Tính cường độ chùm sáng <code>I₄</code> ló ra sau bản phân cực thứ tư <code>P₄</code> (theo đơn vị <code>W/m²</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện):</b> Cường độ ánh sáng tự nhiên tới <code>I₀ = 128 W/m²</code>; số bản phân cực lý tưởng <code>4</code> bản; góc lệch giữa quang trục hai bản liên tiếp <code>α₁₂ = α₂₃ = α₃₄ = 30°</code> (<code>cos 30° = ' + F('√3', '2') + ' ⇒ cos² 30° = ' + F('3', '4') + '</code>).</p><p><b>Bước 2 (Thiết lập quy tắc lọc phân cực đầu tiên &amp; Chuỗi định luật Malus):</b> Chùm sáng tự nhiên có véc-tơ điện trường phân bố đều mọi phương nên sau khi đi qua bản phân cực đầu tiên <code>P₁</code> nó trở thành ánh sáng phân cực thẳng với cường độ giảm đúng một nửa: <code>I₁ = ' + F('1', '2') + 'I₀</code>. Qua mỗi bản phân cực tiếp theo <code>P₂, P₃, P₄</code>, chùm sáng đã phân cực thẳng tuân theo định luật Malus <code>I<sub>k</sub> = I<sub>k−1</sub> · cos² α</code>:</p><div class="math-block">I₄ = (' + F('1', '2') + 'I₀) · (cos² 30°)³</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>I₀ = 128 W/m²</code> và <code>cos² 30° = ' + F('3', '4') + '</code>:</p><div class="math-block">I₁ = ' + F('128', '2') + ' = 64 W/m² &nbsp;⇒&nbsp; I₄ = 64 × (' + F('3', '4') + ')³ = 64 × ' + F('27', '64') + ' = <b>27 W/m²</b></div><p><b>Bước 4 (Kiểm chứng vật lí &amp; Bẫy cần tránh):</b> Mặc dù bản đầu <code>P₁</code> và bản cuối <code>P₄</code> vuông góc nhau (nếu chỉ có <code>P₁</code> và <code>P₄</code> thì cường độ ló bằng <code>0</code>!), việc chèn hai bản trung gian ở <code>30°</code> và <code>60°</code> xoay dần mặt phẳng phân cực giúp truyền qua tới <code>' + F('27', '128') + '</code> cường độ ban đầu. <i>Hai bẫy cần tránh:</i> (1) thấy <code>P₁ ⊥ P₄</code> vội kết luận <code>I₄ = 0</code>; (2) áp dụng nhầm <code>cos² 30°</code> ngay ở bản đầu tiên <code>P₁</code> đối với ánh sáng tự nhiên!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 312,
        subExam: 1,
        sourceTag: 'CPhO Phổ Giao Thoa Màng Mỏng',
        unit: 'nm',
        acceptedAnswers: ['375', '375.0', '375,0'],
        tolerance: { value: 375, relTol: 0.005, absTol: 1 },
        placeholder: 'Nhập bề dày màng mỏng d (nm)...',
        promptHtml: 'Một màng mỏng điện môi trong suốt có chiết suất <code>n = 1.40</code> được phủ đều lên mặt một tấm đế thủy tinh phẳng có chiết suất cao hơn <code>n<sub>đ</sub> = 1.65</code> đặt trong không khí (<code>n₀ = 1.00</code>). Khi chiếu vuông góc chùm sáng trắng có phổ liên tục vào màng mỏng và phân tích quang phổ chùm tia phản xạ, người ta phát hiện hai bước sóng bị <b>triệt tiêu phản xạ hoàn toàn (cực tiểu giao thoa)</b> nằm kế tiếp nhau là <code>λ₁ = 700 nm</code> và <code>λ₂ = 420 nm</code>. Tính bề dày <code>d</code> của màng mỏng điện môi đó (theo đơn vị <code>nm</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện):</b> Trật tự chiết suất ba môi trường tăng dần đều <code>n₀ = 1.00 &lt; n = 1.40 &lt; n<sub>đ</sub> = 1.65</code>; hai bước sóng cực tiểu phản xạ liên tiếp (không có cực tiểu nào khác ở giữa) là <code>λ₁ = 700 nm</code> và <code>λ₂ = 420 nm</code>.</p><p><b>Bước 2 (Phân tích nhảy pha tại hai biên &amp; Lập hệ bậc giao thoa liên tiếp):</b> Vì cả hai phản xạ ở mặt trên (<code>1.00 → 1.40</code>) và mặt dưới (<code>1.40 → 1.65</code>) đều phản xạ từ môi trường chiết suất thấp lên môi trường chiết suất cao nên cả hai tia đều đảo pha <code>π</code> (độ lệch pha phụ triệt tiêu nhau). Do đó điều kiện <b>cực tiểu phản xạ</b> là hiệu quang lộ hình học bằng số bán nguyên lần bước sóng: <code>2nd = (m + ' + F('1', '2') + ')λ</code> (<code>m = 0, 1, 2, ...</code>). Vì <code>λ₂ &lt; λ₁</code> là hai cực tiểu kế tiếp nên <code>m₂ = m₁ + 1</code>:</p><div class="math-block">2nd = (m₁ + 0.5) · λ₁ = (m₁ + 1.5) · λ₂</div><p><b>Bước 3 (Giải bậc giao thoa &amp; Thay số tường minh):</b> Thay <code>λ₁ = 700 nm</code>, <code>λ₂ = 420 nm</code>:</p><div class="math-block">700(m₁ + 0.5) = 420(m₁ + 1.5) &nbsp;⇔&nbsp; 5(m₁ + 0.5) = 3(m₁ + 1.5) &nbsp;⇒&nbsp; 2m₁ = 2 &nbsp;⇒&nbsp; m₁ = 1<br/>⇒ &nbsp; 2nd = 1.5 × 700 = 1050 nm &nbsp;⇒&nbsp; d = ' + F('1050', '2 × 1.40') + ' = ' + F('1050', '2.80') + ' = <b>375 nm</b></div><p><b>Bước 4 (Kiểm chứng phổ cực tiểu &amp; Bẫy cần tránh):</b> Với <code>2nd = 1050 nm</code>, chuỗi bước sóng bị khử phản xạ là <code>' + F('1050', '0.5') + ' = 2100 nm</code> (<code>m = 0</code>), <code>' + F('1050', '1.5') + ' = 700 nm</code> (<code>m = 1</code>), <code>' + F('1050', '2.5') + ' = 420 nm</code> (<code>m = 2</code>), <code>' + F('1050', '3.5') + ' = 300 nm</code> (<code>m = 3</code>) — hoàn toàn không có cực tiểu nào nằm giữa <code>420 nm</code> và <code>700 nm</code>! <i>Bẫy cần tránh:</i> dùng sai công thức <code>2nd = kλ</code> sẽ giải ra bậc không nguyên <code>k = 1.5</code> vô lí.</p>'
      }
    ]
  };

  const setL4A = {
    id: 'phys_exam_l4_ext1',
    _extTag: EXT_MARKER,
    level: 4,
    sourceBadge: 'VPhO • EuPhO • Jaan Kalda • Kvant',
    title: 'Đề Thi Số 0 (Cấp 4): Cơ Học Khối Lượng Biến Thiên – Xích Rơi – Coriolis & Bức Xạ Vật Đen Stefan–Boltzmann – Wien – Khí Quyển',
    subtitle: 'Kéo đều dây xích khỏi sàn, nghịch lý tiêu tán nhiệt băng tải cát, tên lửa hai tầng Tsiolkovsky, lực Coriolis bàn quay, bức xạ Wien – Stefan–Boltzmann và vỏ cầu chắn bức xạ.',
    description: 'Đề thi HSG Quốc gia & Olympic Vật lí Châu Âu (VPhO, EuPhO, Jaan Kalda, Kvant) đào sâu động lực học hệ mở biến thiên khối lượng có va chạm vi mô không đàn hồi, hệ quy chiếu quay phi quán tính và vật lí thống kê bức xạ.',
    durationMinutes: 90,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 409,
        subExam: 1,
        sourceTag: 'Jaan Kalda & Kvant Mechanics',
        promptHtml: 'Một sợi dây xích kim loại mảnh, mềm, đồng chất có mật độ khối lượng theo chiều dài <code>λ = 0.50 kg/m</code> đang nằm cuộn gọn thành một đống nhỏ trên mặt sàn ngang. Tác dụng lực kéo thẳng đứng hướng lên <code>F</code> vào đầu trên của dây xích để nâng đầu xích đi lên thẳng đứng với <b>tốc độ không đổi</b> <code>v = 2.0 m/s</code> (lấy <code>g = 10 m/s²</code>). Ngay tại thời điểm đầu trên ở độ cao <code>y = 1.60 m</code> so với sàn (dây xích vẫn chưa rời hết khỏi sàn), độ lớn lực kéo <code>F</code> bằng:',
        options: [
          { key: 'A', html: '<code>8.0 N</code>' },
          { key: 'B', html: '<code>10.0 N</code>' },
          { key: 'C', html: '<code>9.0 N</code>' },
          { key: 'D', html: '<code>24.0 N</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Chọn toàn bộ sợi xích làm hệ khảo sát theo trục thẳng đứng hướng lên: tại độ cao <code>y</code>, đoạn xích đang chuyển động có khối lượng <code>m(y) = λy</code> và vận tốc <code>v = const</code> nên động lượng hướng lên của sợi xích là <code>P<sub>xích</sub> = λyv</code>. Tốc độ biến thiên động lượng <code>' + F('dP<sub>xích</sub>', 'dt') + ' = λv · ' + F('dy', 'dt') + ' = λv²</code> bằng tổng ngoại lực tác dụng lên đoạn xích đang bay (gồm lực kéo <code>F</code> hướng lên và trọng lực <code>−λgy</code> hướng xuống):</p><div class="math-block">F − λgy = ' + F('dP<sub>xích</sub>', 'dt') + ' = λv² &nbsp;⇒&nbsp; F = λgy + λv² = 0.50 × 10 × 1.60 + 0.50 × 2.0² = 8.0 + 2.0 = <b>10.0 N</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>8.0 N = λgy</code> chỉ mới cân bằng trọng lượng tĩnh của đoạn xích đang lơ lửng mà bỏ quên xung lực <code>λv² = 2.0 N</code> cần để giật các mắt xích mới rời sàn từ vận tốc <code>0</code> lên <code>v</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Định luật biến thiên động lượng cho chuẩn xác <code>F = λgy + λv² = 10.0 N</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>9.0 N = λgy + ' + F('1', '2') + 'λv²</code> mắc <i>bẫy sai lầm nghiêm trọng nhất của cơ học hệ khối lượng biến thiên</i>: dùng bảo toàn cơ năng <code>F · dy = d(K + U)</code> mà quên rằng mỗi mắt xích khi bị giật đột ngột khỏi sàn là một va chạm mềm vi mô làm tiêu tán thêm đúng <code>' + F('1', '2') + 'dm · v²</code> thành nhiệt nội năng!</li><li><b>Phương án D [SAI]:</b> Giá trị <code>24.0 N = 3λgy</code> mắc lỗi áp nhầm công thức của bài toán <i>dây xích rơi tự do đập xuống đĩa cân</i> (<code>v² = 2gy</code>) vào bài toán <i>kéo đều</i> (<code>v = const</code>).</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 409,
        subExam: 4,
        sourceTag: 'EuPhO & VPhO Hệ Quy Chiếu Quay',
        promptHtml: 'Một bàn tròn phẳng nằm ngang quay đều ngược chiều kim đồng hồ (nhìn từ trên cao xuống) quanh trục thẳng đứng đi qua tâm <code>O</code> với tốc độ góc <code>ω = 2.50 rad/s</code>. Một con bọ nhỏ khối lượng <code>m = 12.0 g</code> bò thẳng đều dọc theo một vạch kẻ bán kính cố định trên mặt bàn từ tâm <code>O</code> ra mép bàn với tốc độ đối với bàn là <code>v\' = 0.40 m/s</code>. Tại thời điểm con bọ cách tâm <code>O</code> khoảng <code>r = 0.32 m</code>, trong hệ quy chiếu gắn với bàn quay (nhìn từ tâm <code>O</code> hướng theo chiều con bọ bò ra mép), lực quán tính Coriolis tác dụng lên con bọ có độ lớn và hướng là:',
        options: [
          { key: 'A', html: '<code>12.0 mN</code>, hướng vuông góc với bán kính sang bên phải chiều bò.' },
          { key: 'B', html: '<code>24.0 mN</code>, hướng vuông góc với bán kính sang bên trái chiều bò.' },
          { key: 'C', html: '<code>24.0 mN</code>, hướng dọc theo bán kính ra xa tâm <code>O</code>.' },
          { key: 'D', html: '<code>24.0 mN</code>, hướng vuông góc với bán kính sang bên phải chiều bò.' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Trong hệ quy chiếu quay đều với vận tốc góc <code>' + VEC('ω') + '</code> hướng thẳng đứng lên trên (quay ngược chiều kim đồng hồ), lực quán tính Coriolis tác dụng lên vật có vận tốc tương đối <code>' + VEC('v') + '\'</code> là <code>' + VEC('F') + '<sub>Cor</sub> = −2m(' + VEC('ω') + ' × ' + VEC('v') + '\')</code>. Vì <code>' + VEC('ω') + ' ⊥ ' + VEC('v') + '\'</code> nên tích có hướng <code>' + VEC('ω') + ' × ' + VEC('v') + '\'</code> hướng sang bên trái chiều bò; dấu trừ đảo ngược véc-tơ làm <code>' + VEC('F') + '<sub>Cor</sub></code> hướng vuông góc với bán kính sang <b>bên phải</b> chiều bò với độ lớn (không phụ thuộc <code>r</code>):</p><div class="math-block">F<sub>Cor</sub> = 2 · m · ω · v\' = 2 × 0.012 × 2.50 × 0.40 = 0.024 N = <b>24.0 mN</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>12.0 mN = mωv\'</code> mắc lỗi bỏ sót hệ số <code>2</code> trong gia tốc Coriolis <code>2ωv\'</code>.</li><li><b>Phương án B [SAI]:</b> Xác định ngược chiều sang bên trái do bỏ quên dấu trừ trong định nghĩa <code>−2m(' + VEC('ω') + ' × ' + VEC('v') + '\')</code> (ở Bắc bán cầu/bàn quay ngược chiều kim đồng hồ, lực Coriolis luôn làm vật lệch sang phải hướng chuyển động!).</li><li><b>Phương án C [SAI]:</b> Nhầm phương tiếp tuyến của lực quán tính Coriolis với phương hướng tâm ra ngoài của lực quán tính ly tâm <code>F<sub>lt</sub> = mω²r = 24.0 mN</code>.</li><li><b>Phương án D [ĐÚNG]:</b> Xác định chuẩn cả độ lớn <code>24.0 mN</code> lẫn chiều lệch vuông góc sang bên phải hướng bò.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'thermo',
        topicId: 410,
        subExam: 3,
        sourceTag: 'IPhO & EuPhO Vật Lí Sao',
        promptHtml: 'Xét hai ngôi sao hình cầu bức xạ như vật đen tuyệt đối: Sao Xanh <code>A</code> có bán kính <code>R<sub>A</sub></code> và đỉnh phổ bức xạ theo bước sóng nằm tại <code>λ<sub>max,A</sub> = 290 nm</code>; Sao Đỏ <code>B</code> (sao kềnh đỏ) có bán kính <code>R<sub>B</sub> = 12 R<sub>A</sub></code> và đỉnh phổ bức xạ nằm tại <code>λ<sub>max,B</sub> = 580 nm</code>. Tỉ số công suất bức xạ toàn phần (độ trưng) của Sao Đỏ <code>B</code> so với Sao Xanh <code>A</code> (<code>L<sub>B</sub> / L<sub>A</sub></code>) bằng:',
        options: [
          { key: 'A', html: '<code>36</code>' },
          { key: 'B', html: '<code>3/4</code>' },
          { key: 'C', html: '<code>9</code>' },
          { key: 'D', html: '<code>2304</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Theo định luật dịch chuyển Wien <code>λ<sub>max</sub> · T = b = const</code>, tỉ số nhiệt độ hiệu dụng bề mặt là <code>' + F('T<sub>B</sub>', 'T<sub>A</sub>') + ' = ' + F('λ<sub>max,A</sub>', 'λ<sub>max,B</sub>') + ' = ' + F('290', '580') + ' = ' + F('1', '2') + '</code>. Kết hợp định luật Stefan–Boltzmann cho tổng công suất phát xạ qua diện tích mặt cầu <code>L = 4πR² · σT⁴</code>:</p><div class="math-block">' + F('L<sub>B</sub>', 'L<sub>A</sub>') + ' = (' + F('R<sub>B</sub>', 'R<sub>A</sub>') + ')² · (' + F('T<sub>B</sub>', 'T<sub>A</sub>') + ')⁴ = 12² × (' + F('1', '2') + ')⁴ = ' + F('144', '16') + ' = <b>9</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>36 = ' + F('144', '4') + '</code> mắc lỗi dùng lũy thừa bậc hai của nhiệt độ thay vì lũy thừa bậc bốn <code>T⁴</code> của Stefan–Boltzmann.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>' + F('3', '4') + ' = ' + F('12', '16') + '</code> quên bình phương tỉ số bán kính <code>(' + F('R<sub>B</sub>', 'R<sub>A</sub>') + ')²</code> trong công thức diện tích mặt cầu.</li><li><b>Phương án C [ĐÚNG]:</b> Diện tích lớn gấp <code>144</code> lần bù vượt mức giảm <code>16</code> lần của <code>T⁴</code>, khiến sao kềnh đỏ sáng gấp <code>9</code> lần sao xanh.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>2304 = 144 × 16</code> mắc lỗi tưởng bước sóng đỉnh dài hơn thì nhiệt độ cao hơn (nghịch đảo sai định luật Wien).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 409,
        subExam: 1,
        sourceTag: 'Kvant & VPhO Nghịch Lý Băng Tải Cát',
        promptHtml: 'Một băng tải phẳng nằm ngang đủ dài được động cơ kéo chuyển động thẳng đều với tốc độ không đổi <code>v = 3.0 m/s</code>. Từ một phễu cố định đặt sát ngay phía trên băng tải, cát khô rơi nhẹ liên tục xuống mặt băng tải (vận tốc nằm ngang ban đầu của cát bằng <code>0</code>) với lưu lượng khối lượng không đổi <code>μ = dm/dt = 4.0 kg/s</code>; cát rơi xuống trượt một đoạn ngắn trên băng tải rồi đạt cùng tốc độ <code>v = 3.0 m/s</code> với băng tải. Bỏ qua ma sát ở các ổ trục con lăn. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Để giữ cho băng tải chạy thẳng đều với tốc độ <code>v = 3.0 m/s</code>, động cơ phải duy trì lực kéo nằm ngang không đổi <code>F = 12.0 N</code>.', isTrue: true },
          { html: 'Trong mỗi giây đồng hồ, động năng chuyển động ngang mà lượng cát mới rơi xuống nhận thêm được bằng <code>18.0 J</code>.', isTrue: true },
          { html: 'Vì bỏ qua ma sát ở các ổ trục con lăn nên công suất cơ học của động cơ kéo băng tải đúng bằng tốc độ tăng động năng của cát và bằng <code>18.0 W</code>.', isTrue: false },
          { html: 'Công suất tỏa nhiệt do ma sát trượt giữa cát và mặt băng tải luôn bằng <code>18.0 W</code>, không phụ thuộc vào giá trị cụ thể của hệ số ma sát trượt giữa cát và băng tải (miễn băng tải đủ dài để cát kịp bắt tốc độ <code>v</code>).', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Định luật biến thiên động lượng &amp; Cân bằng năng lượng hệ mở):</b> Trong khoảng thời gian <code>dt</code>, lượng cát <code>dm = μ · dt</code> tăng vận tốc ngang từ <code>0</code> lên <code>v</code> nên độ biến thiên động lượng ngang của hệ là <code>dp<sub>x</sub> = v · dm = μ v dt</code> ⇒ lực kéo ngang <code>F = ' + F('dp<sub>x</sub>', 'dt') + ' = μ v</code> và công suất động cơ cấp vào là <code>P<sub>đc</sub> = F · v = μ v²</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Lực kéo ngang động cơ cần duy trì là <code>F = μ · v = 4.0 × 3.0 = 12.0 N</code>.</li><li><b>b) [ĐÚNG]:</b> Tốc độ tăng động năng ngang của dòng cát là <code>' + F('dK', 'dt') + ' = ' + F('1', '2') + 'μ v² = 0.5 × 4.0 × 3.0² = 18.0 J/s</code> (tức <code>18.0 J</code> mỗi giây).</li><li><b>c) [SAI]:</b> Công suất thực của động cơ kéo băng tải là <code>P<sub>đc</sub> = F · v = 12.0 × 3.0 = <b>36.0 W</b></code> (gấp đôi tốc độ tăng động năng của cát <code>18.0 W</code>! Đồng nhất <code>P<sub>đc</sub> = ' + F('dK', 'dt') + '</code> là bẫy sai lầm kinh điển nhất khi bỏ quên công tiêu tán của ma sát trượt kéo cát!).</li><li><b>d) [ĐÚNG]:</b> Trong hệ quy chiếu gắn với băng tải, mỗi phần tử cát <code>dm</code> tiếp đất với vận tốc tương đối <code>−v</code> rồi bị ma sát trượt dừng lại ở <code>0</code>, nên nhiệt lượng ma sát sinh ra luôn đúng bằng <code>dQ = ' + F('1', '2') + 'dm · v² ⇒ P<sub>nhiệt</sub> = ' + F('1', '2') + 'μ v² = 18.0 W</code> (hệ số ma sát chỉ làm thay đổi chiều dài vết trượt chứ không làm đổi công suất nhiệt!).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'thermo',
        topicId: 410,
        subExam: 2,
        sourceTag: 'EuPhO Màn Chắn Bức Xạ & Khí Quyển Boltzmann',
        promptHtml: 'Xét hai hệ vật lí nhiệt – thống kê độc lập ở chế độ dừng: <b>Hệ (I)</b> gồm hai tấm phẳng song song rất rộng trong chân không coi như vật đen tuyệt đối giữ ở nhiệt độ cố định <code>T₁ = 400 K</code> và <code>T₂ = 300 K</code> (hằng số Stefan–Boltzmann <code>σ = 5.67 × 10<sup>−8</sup> W/(m²·K⁴)</code>); <b>Hệ (II)</b> là cột khí quyển lý tưởng đẳng nhiệt ở <code>T₀ = 290 K</code> đứng yên cân bằng nhiệt động trong trọng trường đều <code>g = 10.0 m/s²</code> gồm hỗn hợp khí Nitơ (<code>M₁ = 28.0 g/mol</code>) và khí Ôxy (<code>M₂ = 32.0 g/mol</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Ở Hệ (I) khi chưa đặt màn chắn, mật độ dòng nhiệt bức xạ ròng truyền từ tấm <code>1</code> sang tấm <code>2</code> xấp xỉ bằng <code>992 W/m²</code>.', isTrue: true },
          { html: 'Khi đặt thêm <code>1</code> màn chắn phẳng mỏng đen tuyệt đối song song ở giữa hai tấm của Hệ (I), nhiệt độ dừng của màn chắn bằng trung bình cộng <code>T<sub>m</sub> = 350 K</code>.', isTrue: false },
          { html: 'Nhờ đặt <code>1</code> màn chắn đen tuyệt đối đó ở Hệ (I), mật độ dòng nhiệt ròng truyền qua hệ giảm đi đúng <code>2</code> lần (còn xấp xỉ <code>496 W/m²</code>).', isTrue: true },
          { html: 'Ở Hệ (II), tỉ số áp suất riêng phần của khí Ôxy so với khí Nitơ <code>p(O₂) / p(N₂)</code> giữ không đổi ở mọi độ cao <code>z</code>.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở bức xạ nhiệt nhiều vách song song &amp; Phân bố khí áp Boltzmann):</b> Dòng bức xạ ròng giữa hai mặt đen phẳng song song là <code>J = σ(T<sub>A</sub>⁴ − T<sub>B</sub>⁴)</code>. Trong khí quyển đẳng nhiệt không đối lưu ở cân bằng nhiệt động, mỗi thành phần khí lý tưởng tuân theo phân bố Boltzmann độc lập <code>p<sub>i</sub>(z) = p<sub>i</sub>(0) · e<sup>−M<sub>i</sub>gz / (RT₀)</sup></code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi chưa có màn chắn, <code>J₀ = 5.67 × 10<sup>−8</sup> × (400⁴ − 300⁴) = 5.67 × (256 − 81) = 5.67 × 175 = 992.25 W/m² ≈ 992 W/m²</code>.</li><li><b>b) [SAI]:</b> Ở chế độ dừng, thông lượng ròng đi vào màn từ tấm 1 bằng thông lượng ròng đi ra khỏi màn tới tấm 2: <code>σ(T₁⁴ − T<sub>m</sub>⁴) = σ(T<sub>m</sub>⁴ − T₂⁴) ⇒ T<sub>m</sub>⁴ = ' + F('T₁⁴ + T₂⁴', '2') + ' = ' + F('256 + 81', '2') + ' × 10⁸ = 168.5 × 10⁸ K⁴ ⇒ T<sub>m</sub> ≈ <b>360.3 K</b></code> (cao hơn hẳn trung bình cộng <code>350 K</code> do sự phụ thuộc phi tuyến bậc bốn!).</li><li><b>c) [ĐÚNG]:</b> Thay <code>T<sub>m</sub>⁴ = ' + F('1', '2') + '(T₁⁴ + T₂⁴)</code> vào <code>J₁ = σ(T₁⁴ − T<sub>m</sub>⁴) = ' + F('1', '2') + 'σ(T₁⁴ − T₂⁴) = ' + F('1', '2') + 'J₀ ≈ 496.1 W/m²</code> (tổng quát với <code>N</code> màn chắn đen song song: <code>J<sub>N</sub> = ' + F('J₀', 'N + 1') + '</code>).</li><li><b>d) [SAI]:</b> Lập tỉ số hai phân bố Boltzmann cho <code>' + F('p(O₂)', 'p(N₂)') + ' = ' + F('p₀(O₂)', 'p₀(N₂)') + ' · e<sup>−(M₂ − M₁)gz / (RT₀)</sup></code>. Vì Ôxy nặng hơn Nitơ (<code>M₂ = 32 &gt; M₁ = 28 g/mol</code>) nên ở cân bằng đẳng nhiệt tĩnh, tỉ lệ phần trăm Ôxy <b>giảm dần theo hàm mũ</b> khi lên cao!</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 409,
        subExam: 2,
        sourceTag: 'VPhO Tên Lửa Hai Tầng Tsiolkovsky',
        unit: 'km/s',
        acceptedAnswers: ['6.93', '6,93', '6.9', '6,9'],
        tolerance: { value: 6.93, relTol: 0.005, absTol: 0.03 },
        placeholder: 'Nhập tốc độ cuối của đầu dò (km/s)...',
        promptHtml: 'Một tên lửa đẩy <b>hai tầng</b> ban đầu đứng yên trong không gian vũ trụ sâu xa (không có trọng trường và lực cản) có tổng khối lượng khởi hành <code>M₀ = 1600 kg</code>: tầng 1 chứa <code>1200 kg</code> nhiên liệu và có vỏ tầng 1 nặng <code>100 kg</code>; tầng 2 (mang đầu dò) có tổng khối lượng ban đầu <code>300 kg</code> gồm <code>225 kg</code> nhiên liệu và phần vỏ cộng đầu dò cuối cùng nặng <code>M<sub>f</sub> = 75 kg</code>. Cả hai tầng đều phụt khí cháy ra phía sau với tốc độ tương đối so với tên lửa không đổi <code>u = 2.50 km/s</code>. Ngay khi tầng 1 đốt hết <code>1200 kg</code> nhiên liệu của nó, vỏ tầng 1 (<code>100 kg</code>) được tách bỏ nhẹ nhàng với vận tốc tương đối bằng <code>0</code> rồi tầng 2 lập tức đốt hết <code>225 kg</code> nhiên liệu còn lại. Lấy <code>ln 2 = 0.693</code>. Tính tốc độ cuối cùng <code>v<sub>f</sub></code> của đầu dò (theo đơn vị <code>km/s</code>, làm tròn 2 chữ số thập phân).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt cấu trúc khối lượng từng giai đoạn):</b> Tốc độ phụt khí tương đối <code>u = 2.50 km/s</code>. Ở giai đoạn đốt tầng 1, tổng khối lượng tên lửa giảm từ <code>M₀ = 1600 kg</code> xuống <code>M₁ = 1600 − 1200 = 400 kg</code>. Sau khi tách nhẹ vỏ tầng 1 (<code>100 kg</code>), giai đoạn đốt tầng 2 bắt đầu với khối lượng <code>M₂₀ = 400 − 100 = 300 kg</code> và kết thúc ở khối lượng cuối <code>M<sub>f</sub> = 300 − 225 = 75 kg</code>.</p><p><b>Bước 2 (Áp dụng công thức Tsiolkovsky nối tiếp cho tên lửa nhiều tầng):</b> Mỗi giai đoạn đốt nhiên liệu tuân theo phương trình vi phân <code>M dv = −u dM ⇒ Δv = u · ln(' + F('M<sub>đầu</sub>', 'M<sub>cuối</sub>') + ')</code>. Quá trình tách nhẹ vỏ tầng 1 với vận tốc tương đối bằng <code>0</code> không làm thay đổi vận tốc tức thời của tầng 2, nên tốc độ cuối bằng tổng hai độ tăng tốc độ:</p><div class="math-block">v<sub>f</sub> = Δv₁ + Δv₂ = u · ln(' + F('M₀', 'M₁') + ') + u · ln(' + F('M₂₀', 'M<sub>f</sub>') + ')</div><p><b>Bước 3 (Biến đổi lôgarit &amp; Thay số tường minh):</b> Nhận xét cả hai tỉ số khối lượng đều bằng <code>4 = 2²</code> (<code>' + F('1600', '400') + ' = 4</code> và <code>' + F('300', '75') + ' = 4</code>):</p><div class="math-block">v<sub>f</sub> = u · (ln 4 + ln 4) = 4 · u · ln 2 = 4 × 2.50 × 0.693 = <b>6.93 km/s</b></div><p><b>Bước 4 (Kiểm chứng ưu thế tên lửa nhiều tầng &amp; Bẫy cần tránh):</b> Nếu không tách bỏ vỏ tầng 1 mà gom chung thành tên lửa 1 tầng đốt <code>1425 kg</code> nhiên liệu còn lại <code>175 kg</code> vỏ+tải thì tốc độ chỉ đạt <code>2.50 × ln(' + F('1600', '175') + ') ≈ 5.53 km/s &lt; 6.93 km/s</code>! <i>Bẫy cần tránh:</i> lấy nhầm tỉ số đầu–cuối gộp <code>u · ln(' + F('1600', '75') + ') ≈ 7.65 km/s</code> (quên rằng <code>100 kg</code> vỏ tầng 1 không hề được đốt phụt với vận tốc <code>u</code>!).</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 409,
        subExam: 3,
        sourceTag: 'Savchenko Lực Căng Vòng Đai Quay',
        unit: 'N',
        acceptedAnswers: ['96', '96.0', '96,0'],
        tolerance: { value: 96, relTol: 0.005, absTol: 0.5 },
        placeholder: 'Nhập lực căng vòng dây đai T (N)...',
        promptHtml: 'Một vòng dây đai tròn mảnh đồng chất (coi như hầu như không dãn) có bán kính <code>R = 0.40 m</code> và mật độ khối lượng phân bố đều theo chiều dài <code>λ = 1.50 kg/m</code> được đặt trên mặt bàn nằm ngang hoàn toàn nhẵn và cho quay đều quanh tâm cố định của vòng với tốc độ góc <code>ω = 20.0 rad/s</code>. Tính độ lớn lực căng <code>T</code> xuất hiện tại mỗi tiết diện ngang của vòng dây đai (theo đơn vị <code>N</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Bán kính vòng <code>R = 0.40 m</code>; mật độ khối lượng dài <code>λ = 1.50 kg/m</code>; tốc độ góc quay đều <code>ω = 20.0 rad/s</code>.</p><p><b>Bước 2 (Phân tích vi phân cung tròn vô cùng nhỏ <code>dφ</code>):</b> Xét phần tử dây cung nhỏ chắn góc ở tâm <code>dφ ≪ 1 rad</code> có chiều dài <code>ds = R · dφ</code> và khối lượng <code>dm = λ R dφ</code>. Hai lực căng tiếp tuyến độ lớn <code>T</code> ở hai đầu phần tử nghiêng vào phía tâm một góc <code>' + F('dφ', '2') + '</code> mỗi bên, tạo hợp lực hướng tâm <code>dF<sub>ht</sub> = 2T sin(' + F('dφ', '2') + ') ≈ T · dφ</code>. Theo định luật II Newton cho chuyển động tròn đều <code>dF<sub>ht</sub> = dm · ω² R</code>:</p><div class="math-block">T · dφ = (λ R dφ) · ω² R &nbsp;⇒&nbsp; T = λ · ω² · R²</div><p><b>Bước 3 (Thay số tường minh):</b> Thay các giá trị chuẩn SI vào công thức vừa chứng minh:</p><div class="math-block">T = 1.50 × 20.0² × 0.40² = 1.50 × 400 × 0.16 = <b>96 N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên <code>(kg/m) · s<sup>−2</sup> · m² = kg·m/s² = N</code> (có thể viết gọn <code>T = λ v²</code> với tốc độ dài vành đai <code>v = ωR = 8.0 m/s ⇒ 1.50 × 64 = 96 N</code>). <i>Bẫy cần tránh:</i> nhầm tổng lực hướng tâm toàn vòng <code>Mω²R = 2πλω²R²</code> là lực căng <code>T</code> (thừa nhân tử <code>2π</code> hoặc <code>π</code>)!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 410,
        subExam: 2,
        sourceTag: 'EuPhO Vỏ Cầu Chắn Bức Xạ Đồng Tâm',
        unit: 'K',
        acceptedAnswers: ['500', '500.0', '500,0'],
        tolerance: { value: 500, relTol: 0.005, absTol: 1 },
        placeholder: 'Nhập nhiệt độ dừng quả cầu trong T_1 (K)...',
        promptHtml: 'Trong không gian chân không vũ trụ lạnh sâu (<code>0 K</code>), một quả cầu đặc đen tuyệt đối có diện tích bề mặt <code>S₁ = 0.100 m²</code> mang nguồn nhiệt nội tại phát công suất không đổi <code>P = 283.5 W</code>. Người ta bọc đồng tâm bên ngoài quả cầu một vỏ cầu mỏng đen tuyệt đối dẫn nhiệt tốt có bán kính gấp đôi bán kính quả cầu trong (diện tích mỗi mặt của vỏ cầu là <code>S₂ = 4S₁ = 0.400 m²</code>). Lấy hằng số Stefan–Boltzmann <code>σ = 5.67 × 10<sup>−8</sup> W/(m²·K⁴)</code>. Tính nhiệt độ tuyệt đối ổn định <code>T₁</code> của quả cầu bên trong ở chế độ cân bằng bức xạ dừng (theo đơn vị <code>K</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Diện tích mặt cầu trong <code>S₁ = 0.100 m²</code>; diện tích vỏ cầu chắn đồng tâm <code>S₂ = 0.400 m²</code>; công suất nguồn nhiệt dừng <code>P = 283.5 W</code>; <code>σ = 5.67 × 10<sup>−8</sup> W/(m²·K⁴)</code>.</p><p><b>Bước 2 (Hệ số góc nhìn hình cầu <i>View Factor</i> &amp; Cân bằng thông lượng hai tầng):</b> (i) Đối với biên ngoài cùng giáp không gian <code>0 K</code>, mặt ngoài vỏ cầu <code>S₂</code> phải phát xạ toàn bộ công suất <code>P</code>: <code>S₂ σ T₂⁴ = P</code>. (ii) Trong khoang giữa hai mặt cầu: <code>100%</code> bức xạ từ <code>S₁</code> đập vào mặt trong <code>S₂</code>, nhưng do mặt trong <code>S₂</code> lõm nên chỉ phân số góc nhìn <code>F<sub>2→1</sub> = ' + F('S₁', 'S₂') + ' = ' + F('1', '4') + '</code> bức xạ từ mặt trong <code>S₂</code> đập trúng quả cầu trong <code>S₁</code> (phần <code>' + F('3', '4') + '</code> tự đập lại vào <code>S₂</code>!). Do đó dòng nhiệt ròng từ cầu 1 sang vỏ 2 là:</p><div class="math-block">P = S₁ σ T₁⁴ − (' + F('S₁', 'S₂') + ') S₂ σ T₂⁴ = S₁ σ (T₁⁴ − T₂⁴) &nbsp;⇒&nbsp; T₁⁴ = ' + F('P', 'S₁ σ') + ' + ' + F('P', 'S₂ σ') + '</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>P = 283.5 W</code>, <code>S₁ = 0.100 m²</code>, <code>S₂ = 0.400 m²</code> (lưu ý <code>' + F('283.5', '5.67') + ' = 50.0</code>):</p><div class="math-block">T₂⁴ = ' + F('283.5', '0.400 × 5.67 × 10<sup>−8</sup>') + ' = 125 × 10⁸ K⁴, &nbsp;&nbsp; T₁⁴ − T₂⁴ = ' + F('283.5', '0.100 × 5.67 × 10<sup>−8</sup>') + ' = 500 × 10⁸ K⁴<br/>⇒ &nbsp; T₁⁴ = (500 + 125) × 10⁸ = 625 × 10⁸ K⁴ = (500 K)⁴ &nbsp;⇒&nbsp; T₁ = <b>500 K</b></div><p><b>Bước 4 (Kiểm chứng nguyên lý cân bằng nhiệt động &amp; Bẫy cần tránh):</b> Nếu <code>P = 0</code> phương trình <code>S₁σ(T₁⁴ − T₂⁴) = 0</code> tự động cho <code>T₁ = T₂</code> phù hợp nguyên lý II Nhiệt động lực học! <i>Hai bẫy cần tránh:</i> (1) dùng nhầm công thức màn chắn phẳng <code>T₁⁴ = ' + F('2P', 'S₁σ') + '</code> bỏ qua sự giãn diện tích <code>S₂ = 4S₁</code>; (2) quên hệ số góc nhìn <code>' + F('S₁', 'S₂') + '</code> viết sai <code>S₁σT₁⁴ − S₂σT₂⁴ = P</code>!</p>'
      }
    ]
  };

  const setL4B = {
    id: 'phys_exam_l4_ext2',
    _extTag: EXT_MARKER,
    level: 4,
    sourceBadge: 'APhO • IPhO • PUPC',
    title: 'Đề Thi Số 0 (Cấp 4): Quá Độ Điện Từ RL / C₁–L–C₂ – Áp Suất Bức Xạ Laser & Lượng Tử De Broglie – Hố Thế – Lỗ Đen Schwarzschild',
    subtitle: 'Bay lơ lửng quang học và cánh buồm ánh sáng laser, dao động mạch vòng hai tụ C₁–L–C₂, khung dây rơi qua hai từ trường ngược chiều, bước sóng de Broglie, hố thế lượng tử 1D và lỗ đen Schwarzschild.',
    description: 'Đề thi đỉnh cao chuẩn Olympic Vật lí Châu Á & Quốc tế (APhO, IPhO, Princeton PUPC) hội tụ điện từ học quá độ, xung lượng trường điện từ Poynting, sóng vật chất lượng tử và thiên văn tương đối rộng.',
    durationMinutes: 90,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 411,
        subExam: 3,
        sourceTag: 'IPhO & Nobel Optical Levitation',
        promptHtml: 'Trong buồng chân không, một đĩa mỏng nhỏ nằm ngang có khối lượng <code>m = 1.20 mg</code> (<code>1.20 × 10<sup>−6</sup> kg</code>) có mặt dưới phản xạ một phần ánh sáng với hệ số phản xạ năng lượng <code>R<sub>px</sub> = 80.0%</code> và hệ số hấp thụ <code>A<sub>ht</sub> = 20.0%</code> (không cho ánh sáng truyền qua). Chiếu thẳng đứng từ dưới lên vuông góc vào mặt dưới của đĩa một chùm tia laser hẹp nằm gọn trong tiết diện đĩa (<code>c = 3.00 × 10⁸ m/s</code>, <code>g = 10.0 m/s²</code>). Công suất tối thiểu <code>P</code> của chùm laser để nâng giữ đĩa nằm lơ lửng cân bằng trong trọng trường là:',
        options: [
          { key: 'A', html: '<code>1.80 kW</code>' },
          { key: 'B', html: '<code>3.60 kW</code>' },
          { key: 'C', html: '<code>2.00 kW</code>' },
          { key: 'D', html: '<code>2.25 kW</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Trong thời gian <code>dt</code>, chùm laser mang động lượng hướng lên <code>dp<sub>tới</sub> = ' + F('P · dt', 'c') + '</code> đập vào đĩa: phân số hấp thụ <code>A<sub>ht</sub> = 0.20</code> truyền nguyên động lượng <code>0.20 · ' + F('P dt', 'c') + '</code>, còn phân số phản xạ ngược xuống dưới <code>R<sub>px</sub> = 0.80</code> truyền xung lượng gấp đôi <code>2 × 0.80 · ' + F('P dt', 'c') + '</code>. Tổng lực bức xạ hướng lên cân bằng trọng lực <code>mg</code> (với <code>A<sub>ht</sub> + R<sub>px</sub> = 1</code>):</p><div class="math-block">F<sub>rad</sub> = (A<sub>ht</sub> + 2R<sub>px</sub>)' + F('P', 'c') + ' = (1 + R<sub>px</sub>)' + F('P', 'c') + ' = mg &nbsp;⇒&nbsp; P = ' + F('m · g · c', '1 + R<sub>px</sub>') + ' = ' + F('1.20 × 10<sup>−6</sup> × 10.0 × 3.00 × 10⁸', '1 + 0.80') + ' = 2000 W = <b>2.00 kW</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>1.80 kW = ' + F('mgc', '2') + '</code> mắc lỗi coi mặt đĩa là gương phản xạ toàn phần lý tưởng <code>R<sub>px</sub> = 100%</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>3.60 kW = mgc</code> mắc lỗi coi đĩa là vật đen hấp thụ hoàn toàn <code>R<sub>px</sub> = 0</code>, bỏ sót lực đẩy giật lùi của chùm tia phản xạ.</li><li><b>Phương án C [ĐÚNG]:</b> Tổng hợp chuẩn cả hai kênh hấp thụ và phản xạ cho hệ số truyền xung lượng <code>1 + R<sub>px</sub> = 1.80</code> và <code>P = 2.00 kW</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>2.25 kW = ' + F('3600', '1.60') + '</code> mắc lỗi chỉ tính xung lượng của <code>80%</code> phôtôn phản xạ (<code>2R<sub>px</sub> = 1.60</code>) mà quên cộng động lượng của <code>20%</code> phôtôn bị đĩa hấp thụ!</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'wave',
        topicId: 412,
        subExam: 1,
        sourceTag: 'APhO & PUPC Sóng Vật Chất',
        promptHtml: 'Một hạt prôtôn (khối lượng <code>m<sub>p</sub> ≈ 1 u</code>, điện tích <code>q<sub>p</sub> = +e</code>) và một hạt alpha (khối lượng <code>m<sub>α</sub> ≈ 4 u</code>, điện tích <code>q<sub>α</sub> = +2e</code>) đều xuất phát từ trạng thái nghỉ và được tăng tốc trong miền phi tương đối tính qua <b>cùng một hiệu điện thế</b> <code>U</code>. Tỉ số bước sóng vật chất de Broglie của hạt alpha so với hạt prôtôn (<code>λ<sub>α</sub> / λ<sub>p</sub></code>) bằng:',
        options: [
          { key: 'A', html: '<code>1 / (2√2)</code>' },
          { key: 'B', html: '<code>1 / 2</code>' },
          { key: 'C', html: '<code>1 / 4</code>' },
          { key: 'D', html: '<code>1 / 8</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Hạt khối lượng <code>m</code>, điện tích dương <code>q</code> tăng tốc từ nghỉ qua hiệu điện thế <code>U</code> thu động năng <code>K = qU</code> và độ lớn động lượng phi tương đối tính <code>p = √(2mK) = √(2mqU)</code>. Bước sóng de Broglie <code>λ = ' + F('h', 'p') + ' = ' + F('h', '√(2mqU)') + '</code> tỉ lệ nghịch với <code>√(m · q)</code>:</p><div class="math-block">' + F('λ<sub>α</sub>', 'λ<sub>p</sub>') + ' = √(' + F('m<sub>p</sub> · q<sub>p</sub>', 'm<sub>α</sub> · q<sub>α</sub>') + ') = √(' + F('1 × 1', '4 × 2') + ') = ' + F('1', '√8') + ' = <b>' + F('1', '2√2') + '</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Xét đồng thời cả tỉ số khối lượng gấp <code>4</code> lần lẫn tỉ số điện tích gấp <code>2</code> lần cho <code>' + F('p<sub>α</sub>', 'p<sub>p</sub>') + ' = √8 = 2√2 ⇒ ' + F('λ<sub>α</sub>', 'λ<sub>p</sub>') + ' = ' + F('1', '2√2') + '</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>' + F('1', '2') + ' = √(' + F('m<sub>p</sub>', 'm<sub>α</sub>') + ')</code> mắc bẫy rất phổ biến: tưởng hai hạt có cùng động năng <code>K</code> mà quên rằng hạt alpha mang điện tích <code>+2e</code> nên nhận động năng gấp đôi prôtôn!</li><li><b>Phương án C [SAI]:</b> Giá trị <code>' + F('1', '4') + ' = ' + F('m<sub>p</sub>', 'm<sub>α</sub>') + '</code> ngộ nhận hai hạt đạt cùng vận tốc <code>v</code> sau khi qua hiệu điện thế <code>U</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>' + F('1', '8') + '</code> quên lấy căn bậc hai của tích <code>m · q</code> trong biểu thức động lượng.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'wave',
        topicId: 412,
        subExam: 2,
        sourceTag: 'IPhO & PUPC Hố Thế Lượng Tử 1D',
        promptHtml: 'Một hạt êlectron bị giam trong một hố thế vuông sâu vô hạn một chiều có bề rộng <code>L</code>; khi êlectron ở mức lượng tử <code>n = 4</code> thì năng lượng của nó là <code>E₄ = 24.0 eV</code>. Nếu bề rộng của hố thế sâu vô hạn đó được mở rộng lên gấp đôi thành <code>L\' = 2L</code>, năng lượng trạng thái cơ bản mới <code>E\'₁</code> (ứng với <code>n = 1</code>) của êlectron trong hố rộng <code>2L</code> bằng:',
        options: [
          { key: 'A', html: '<code>1.50 eV</code>' },
          { key: 'B', html: '<code>0.75 eV</code>' },
          { key: 'C', html: '<code>3.00 eV</code>' },
          { key: 'D', html: '<code>0.375 eV</code>' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Điều kiện sóng dừng de Broglie hai đầu nút <code>L = n · ' + F('λ<sub>n</sub>', '2') + '</code> cho phổ năng lượng hố thế vuông sâu vô hạn một chiều <code>E<sub>n</sub>(L) = ' + F('n² · h²', '8 · m · L²') + ' ∝ ' + F('n²', 'L²') + '</code>. Do đó năng lượng tỉ lệ thuận với <code>n²</code> và tỉ lệ nghịch với <b>bình phương bề rộng hố</b> <code>L²</code>:</p><div class="math-block">' + F('E\'₁', 'E₄') + ' = (' + F('1', '4') + ')² · (' + F('L', '2L') + ')² = ' + F('1', '16') + ' × ' + F('1', '4') + ' = ' + F('1', '64') + ' &nbsp;⇒&nbsp; E\'₁ = ' + F('24.0 eV', '64') + ' = <b>0.375 eV</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>1.50 eV = ' + F('24.0', '16') + '</code> mới chỉ hạ bậc từ <code>n = 4</code> về trạng thái cơ bản <code>n = 1</code> trong hố cũ <code>L</code> mà quên xét sự mở rộng hố lên <code>2L</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>0.75 eV = ' + F('1.50', '2') + '</code> mắc lỗi tưởng năng lượng tỉ lệ nghịch bậc nhất với <code>L</code> thay vì <code>L²</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>3.00 eV</code> mắc lỗi kép: lấy <code>E<sub>n</sub> ∝ ' + F('n', 'L') + '</code> (chia <code>4</code> rồi chia <code>2</code> thay vì chia <code>16</code> rồi chia <code>4</code>).</li><li><b>Phương án D [ĐÚNG]:</b> Hố rộng gấp đôi làm bước sóng cơ bản dài gấp đôi và động năng giảm <code>4</code> lần từ <code>1.50 eV</code> xuống <code>0.375 eV</code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'elec',
        topicId: 411,
        subExam: 2,
        sourceTag: 'APhO & VPhO Dao Động Mạch C₁–L–C₂',
        promptHtml: 'Cho mạch vòng điện từ gồm tụ điện <code>C₁ = 25.0 μF</code>, cuộn cảm thuần có độ tự cảm <code>L = 0.050 H</code> và tụ điện <code>C₂ = 100.0 μF</code> mắc nối tiếp thành vòng kín qua khóa <code>K</code> (bỏ qua mọi điện trở và bức xạ điện từ). Ban đầu khóa <code>K</code> mở, tụ <code>C₁</code> được tích điện tới hiệu điện thế <code>U₀ = 100 V</code> (mang điện tích <code>Q₀ = 2.50 mC</code>, năng lượng <code>W₀ = 125 mJ</code>), còn tụ <code>C₂</code> chưa tích điện. Chọn gốc thời gian <code>t = 0</code> ngay lúc đóng khóa <code>K</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Điện dung rút gọn của hai tụ ghép nối tiếp trong mạch vòng là <code>C<sub>b</sub> = 20.0 μF</code> và tần số góc dao động riêng của mạch là <code>ω = 1000 rad/s</code>.', isTrue: true },
          { html: 'Tại thời điểm cường độ dòng điện qua cuộn cảm đạt cực đại <code>I<sub>max</sub></code>, toàn bộ năng lượng ban đầu <code>125 mJ</code> đã chuyển hóa hết thành năng lượng từ trường trong cuộn cảm <code>L</code>.', isTrue: false },
          { html: 'Cường độ dòng điện cực đại chạy qua cuộn cảm trong quá trình dao động có giá trị <code>I<sub>max</sub> = 2.00 A</code>.', isTrue: true },
          { html: 'Tại thời điểm <code>t = π ms</code> (sau đúng nửa chu kỳ dao động đầu tiên), dòng điện tức thời bằng <code>0</code>, hiệu điện thế trên tụ <code>C₂</code> đạt cực đại <code>40.0 V</code> còn tụ <code>C₁</code> bị đảo dấu điện tích với hiệu điện thế <code>−60.0 V</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Phương trình bảo toàn điện tích nút cô lập &amp; Dao động điều hòa mạch hai tụ):</b> Tổng điện tích trên hai bản nối với nhau của <code>C₁</code> và <code>C₂</code> luôn bảo toàn: <code>q₁(t) + q₂(t) = Q₀ = 2.50 mC</code>. Đạo hàm phương trình áp vòng <code>' + F('q₁', 'C₁') + ' − ' + F('q₂', 'C₂') + ' = L' + F('di', 'dt') + '</code> (với <code>i = −' + F('dq₁', 'dt') + ' = +' + F('dq₂', 'dt') + '</code>) cho <code>' + F('d²i', 'dt²') + ' + ' + F('1', 'LC<sub>b</sub>') + 'i = 0</code> với <code>C<sub>b</sub> = ' + F('C₁C₂', 'C₁ + C₂') + '</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Điện dung nối tiếp <code>C<sub>b</sub> = ' + F('25.0 × 100.0', '25.0 + 100.0') + ' = 20.0 μF</code> ⇒ <code>ω = ' + F('1', '√(0.050 × 20.0 × 10<sup>−6</sup>)') + ' = ' + F('1', '10<sup>−3</sup>') + ' = 1000 rad/s</code>.</li><li><b>b) [SAI]:</b> Khi <code>i = I<sub>max</sub></code> thì <code>' + F('di', 'dt') + ' = 0 ⇒ u<sub>L</sub> = 0 ⇒ u₁ = u₂ = U<sub>cb</sub></code>. Kết hợp bảo toàn điện tích <code>(C₁ + C₂)U<sub>cb</sub> = Q₀</code> cho <code>U<sub>cb</sub> = ' + F('2.50 mC', '125 μF') + ' = 20.0 V ≠ 0</code>! Khi đó hai tụ vẫn khóa một phần thế năng điện tối thiểu không thể giải phóng là <code>W<sub>E,min</sub> = ' + F('1', '2') + '(C₁ + C₂)U<sub>cb</sub>² = 25.0 mJ</code>, nên năng lượng từ trường cực đại chỉ bằng <code>W<sub>B,max</sub> = 125 − 25.0 = <b>100 mJ</b></code>!</li><li><b>c) [ĐÚNG]:</b> Từ <code>' + F('1', '2') + 'LI<sub>max</sub>² = W<sub>B,max</sub> = 0.100 J ⇒ I<sub>max</sub> = √(' + F('0.200', '0.050') + ') = 2.00 A</code> (khớp với <code>I<sub>max</sub> = ω C<sub>b</sub> U₀ = 1000 × 20.0 × 10<sup>−6</sup> × 100 = 2.00 A</code>).</li><li><b>d) [ĐÚNG]:</b> Chu kỳ dao động là <code>T = ' + F('2π', 'ω') + ' = 2π ms</code> nên <code>t = π ms = ' + F('T', '2') + '</code>: dòng điện về <code>0</code>, điện tích trên <code>C₂</code> là <code>q₂(t) = C<sub>b</sub>U₀(1 − cos ωt) = 2C<sub>b</sub>U₀ = 4.00 mC ⇒ u₂ = ' + F('4.00 mC', '100 μF') + ' = 40.0 V</code>; còn <code>q₁ = 2.50 − 4.00 = −1.50 mC ⇒ u₁ = ' + F('−1.50 mC', '25.0 μF') + ' = −60.0 V</code> (kiểm tra năng lượng: <code>45.0 + 80.0 = 125 mJ</code>!).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'wave',
        topicId: 412,
        subExam: 4,
        sourceTag: 'IPhO & PUPC Thiên Văn Lỗ Đen Schwarzschild',
        promptHtml: 'Xét một lỗ đen không quay, không mang điện (lỗ đen Schwarzschild) có khối lượng <code>M = 5.00 M<sub>⊙</sub></code> (với khối lượng Mặt Trời <code>M<sub>⊙</sub> ≈ 1.989 × 10³⁰ kg</code>). Cho biết bán kính chân trời sự kiện Schwarzschild của khối lượng <code>1.00 M<sub>⊙</sub></code> là <code>r<sub>s,⊙</sub> = 2GM<sub>⊙</sub> / c² ≈ 2.95 km</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Bán kính chân trời sự kiện Schwarzschild tỉ lệ bậc nhất với khối lượng lỗ đen, nên lỗ đen <code>5.00 M<sub>⊙</sub></code> có bán kính chân trời sự kiện xấp xỉ <code>14.75 km</code>.', isTrue: true },
          { html: 'Khối lượng riêng trung bình hiệu dụng của lỗ đen tính trong thể tích cầu chân trời sự kiện <code>ρ<sub>eff</sub> = 3M / (4πr<sub>s</sub>³)</code> tỉ lệ thuận với <code>M²</code>, nên lỗ đen siêu khối lượng có <code>ρ<sub>eff</sub></code> lớn hơn lỗ đen sao.', isTrue: false },
          { html: 'Theo thuyết tương đối rộng, nếu Mặt Trời tự co đặc đối xứng cầu thành lỗ đen giữ nguyên khối lượng <code>1.00 M<sub>⊙</sub></code>, Trái Đất ở quỹ đạo <code>1 AU</code> sẽ lập tức bị hút xoắn ốc rơi vào lỗ đen.', isTrue: false },
          { html: 'Một nguồn sáng đặt cố định tại tọa độ bán kính <code>r = (4/3) r<sub>s</sub></code> phát bức xạ có bước sóng riêng <code>λ₀</code> ra xa vô cùng; theo công thức dịch chuyển đỏ hấp dẫn <code>λ<sub>∞</sub> = λ₀ / √(1 − r<sub>s</sub>/r)</code>, người quan sát ở xa vô cùng thu được bước sóng <code>λ<sub>∞</sub> = 2λ₀</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở hình học không–thời gian Schwarzschild):</b> Bán kính chân trời sự kiện <code>r<sub>s</sub> = ' + F('2GM', 'c²') + ' ∝ M</code>; bên ngoài phân bố khối lượng cầu đối xứng không quay (định lý Birkhoff), mêtric ở vùng trường yếu <code>r ≫ r<sub>s</sub></code> tiệm cận chính xác về thế hấp dẫn Newton <code>Φ = −' + F('GM', 'r') + '</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Vì <code>r<sub>s</sub> = ' + F('2GM', 'c²') + '</code> tuyến tính theo <code>M</code> nên <code>r<sub>s</sub> = 5.00 × 2.95 km = 14.75 km</code>.</li><li><b>b) [SAI]:</b> Thay <code>r<sub>s</sub> ∝ M</code> vào biểu thức khối lượng riêng hiệu dụng cho <code>ρ<sub>eff</sub> = ' + F('3M', '4π r<sub>s</sub>³') + ' ∝ ' + F('M', 'M³') + ' = <b>' + F('1', 'M²') + '</b></code> — tức <b>tỉ lệ nghịch</b> với bình phương khối lượng! Lỗ đen siêu khối lượng hàng tỉ <code>M<sub>⊙</sub></code> ở tâm thiên hà có <code>ρ<sub>eff</sub></code> còn nhỏ hơn khối lượng riêng của nước!</li><li><b>c) [SAI]:</b> Ở khoảng cách quỹ đạo Trái Đất <code>R ≈ 1.50 × 10⁸ km ≫ 2.95 km</code>, trường hấp dẫn bên ngoài chỉ phụ thuộc khối lượng tổng cộng <code>1.00 M<sub>⊙</sub></code> nên Trái Đất vẫn chuyển động ổn định trên quỹ đạo cũ chứ không hề bị hút xoắn ốc vào lỗ đen!</li><li><b>d) [ĐÚNG]:</b> Thay <code>' + F('r<sub>s</sub>', 'r') + ' = ' + F('3', '4') + '</code> vào hệ số giãn thời gian hấp dẫn Schwarzschild: <code>√(1 − ' + F('r<sub>s</sub>', 'r') + ') = √(1 − ' + F('3', '4') + ') = ' + F('1', '2') + ' ⇒ λ<sub>∞</sub> = ' + F('λ₀', '1/2') + ' = 2λ₀</code>.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 411,
        subExam: 4,
        sourceTag: 'IPhO & Savchenko Hãm Từ Trường Kép',
        unit: 'cm/s',
        acceptedAnswers: ['64', '64.0', '64,0'],
        tolerance: { value: 64, relTol: 0.005, absTol: 0.3 },
        placeholder: 'Nhập tốc độ rơi ổn định v_gh (cm/s)...',
        promptHtml: 'Một khung dây dẫn cứng hình vuông cạnh <code>a = 20.0 cm</code>, khối lượng <code>m = 64.0 g</code> và tổng điện trở <code>R = 0.040 Ω</code> rơi thẳng đứng trong mặt phẳng vuông góc với các đường sức từ đi qua mặt phân cách nằm ngang giữa <b>hai vùng từ trường đều ngược chiều nhau</b> có cùng độ lớn cảm ứng từ <code>B = 0.50 T</code> (vùng trên đường sức hướng vuông góc đi vào mặt khung, vùng dưới đường sức hướng vuông góc đi ra khỏi mặt khung; lấy <code>g = 10.0 m/s²</code>). Trong giai đoạn cạnh trên của khung còn nằm trong vùng từ trường trên và cạnh dưới đã đi vào vùng từ trường dưới, tính tốc độ rơi đều ổn định <code>v<sub>gh</sub></code> của khung (theo đơn vị <code>cm/s</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Cạnh khung vuông <code>a = 0.20 m</code>; khối lượng <code>m = 0.064 kg</code>; điện trở khung <code>R = 0.040 Ω</code>; cảm ứng từ hai miền ngược chiều <code>B₁ = B₂ = B = 0.50 T</code>; <code>g = 10.0 m/s²</code>.</p><p><b>Bước 2 (Suất điện động cảm ứng cộng hưởng hai cạnh &amp; Lực hãm Ampere gấp 4):</b> Khi khung rơi xuống với tốc độ <code>v</code>, cả cạnh ngang trên (cắt <code>' + VEC('B') + '₁</code> hướng vào) lẫn cạnh ngang dưới (cắt <code>' + VEC('B') + '₂</code> hướng ra) đều sinh suất điện động cảm ứng <b>cùng chiều chạy quanh vòng khung</b> nên tổng suất điện động là <code>ℰ = Bav + Bav = 2Bav</code>, sinh dòng cảm ứng <code>I = ' + F('2Bav', 'R') + '</code>. Đồng thời cả hai cạnh ngang này đều chịu lực từ Ampere hướng thẳng đứng lên trên cản chuyển động, tạo tổng lực từ <code>F<sub>từ</sub> = BIa + BIa = 2BIa = ' + F('4B²a²v', 'R') + '</code>! Ở chế độ rơi đều <code>F<sub>từ</sub> = mg</code>:</p><div class="math-block">' + F('4 · B² · a² · v<sub>gh</sub>', 'R') + ' = m · g &nbsp;⇒&nbsp; v<sub>gh</sub> = ' + F('m · g · R', '4 · B² · a²') + '</div><p><b>Bước 3 (Thay số tường minh):</b> Thay các đại lượng chuẩn SI rồi đổi sang <code>cm/s</code>:</p><div class="math-block">v<sub>gh</sub> = ' + F('0.064 × 10.0 × 0.040', '4 × 0.50² × 0.20²') + ' = ' + F('0.0256', '4 × 0.25 × 0.040') + ' = ' + F('0.0256', '0.040') + ' = 0.64 m/s = <b>64 cm/s</b></div><p><b>Bước 4 (Kiểm chứng công suất cơ – nhiệt &amp; Bẫy cần tránh):</b> Công suất trọng lực <code>mgv<sub>gh</sub> = 0.64 × 0.64 = 0.4096 W</code> khớp khít với công suất tỏa nhiệt Joule <code>I²R = (' + F('2 × 0.50 × 0.20 × 0.64', '0.040') + ')² × 0.040 = 3.2² × 0.040 = 0.4096 W</code>! <i>Bẫy chết người cần tránh:</i> quên nhân đôi suất điện động hoặc quên nhân đôi lực từ làm thiếu thừa số <code>4</code> ở mẫu số (ra đáp số sai <code>256 cm/s</code> hoặc <code>128 cm/s</code>)!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'wave',
        topicId: 412,
        subExam: 2,
        sourceTag: 'APhO & IPhO Phổ Phát Xạ Hố Thế 1D',
        unit: 'nm',
        acceptedAnswers: ['310', '310.0', '310,0'],
        tolerance: { value: 310, relTol: 0.005, absTol: 1 },
        placeholder: 'Nhập bước sóng phôtôn phát ra (nm)...',
        promptHtml: 'Một êlectron bị giam trong hố thế vuông sâu vô hạn một chiều có các mức năng lượng lượng tử hóa <code>E<sub>n</sub> = n² · E₁</code> (<code>n = 1, 2, 3, ...</code>), biết năng lượng ở trạng thái cơ bản là <code>E₁ = 0.25 eV</code>. Khi êlectron thực hiện chuyển dời lượng tử trực tiếp từ <b>trạng thái kích thích thứ tư</b> về <b>trạng thái kích thích thứ hai</b>, nó phát ra một phôtôn bức xạ điện từ. Lấy <code>h · c = 1240 eV·nm</code>. Tính bước sóng <code>λ</code> của phôtôn phát ra (theo đơn vị <code>nm</code>).',
        explanationHtml: '<p><b>Bước 1 (Định danh chính xác số lượng tử của các trạng thái kích thích):</b> Trong hố thế vuông 1D, mức thấp nhất <code>n = 1</code> là <i>trạng thái cơ bản</i>; do đó trạng thái kích thích thứ nhất ứng với <code>n = 2</code>, <b>trạng thái kích thích thứ hai</b> ứng với <code>n<sub>đ</sub> = 3</code>, trạng thái kích thích thứ ba ứng với <code>n = 4</code> và <b>trạng thái kích thích thứ tư</b> ứng với <code>n<sub>t</sub> = 5</code>!</p><p><b>Bước 2 (Tiên đề bức xạ lượng tử Bohr – Planck):</b> Năng lượng của phôtôn phát ra đúng bằng hiệu hai mức năng lượng dừng:</p><div class="math-block">ΔE = E₅ − E₃ = (5² − 3²) · E₁ = 16 · E₁, &nbsp;&nbsp;&nbsp; λ = ' + F('h · c', 'ΔE') + '</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>E₁ = 0.25 eV</code> và <code>h · c = 1240 eV·nm</code>:</p><div class="math-block">ΔE = (25 − 9) × 0.25 = 16 × 0.25 = 4.00 eV &nbsp;⇒&nbsp; λ = ' + F('1240 eV·nm', '4.00 eV') + ' = <b>310 nm</b></div><p><b>Bước 4 (Kiểm chứng vùng phổ &amp; Bẫy đếm bậc):</b> Bước sóng <code>310 nm</code> thuộc miền tử ngoại gần (UV-B), ứng với hiệu hai mức <code>E₅ = 6.25 eV</code> và <code>E₃ = 2.25 eV</code>. <i>Bẫy sai lầm phổ biến nhất:</i> gán nhầm trạng thái kích thích thứ tư là <code>n = 4</code> và kích thích thứ hai là <code>n = 2</code>, tính ra <code>(16 − 4) × 0.25 = 3.00 eV ⇒ 413.3 nm</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 411,
        subExam: 3,
        sourceTag: 'PUPC Cánh Buồm Quang Học Laser',
        unit: 'm/s',
        acceptedAnswers: ['3000', '3000.0', '3000,0'],
        tolerance: { value: 3000, relTol: 0.005, absTol: 5 },
        placeholder: 'Nhập tốc độ đầu dò đạt được (m/s)...',
        promptHtml: 'Trong mô hình phóng tàu thăm dò siêu nhẹ bằng cánh buồm ánh sáng, một đầu dò gắn cánh buồm gương phẳng phản xạ toàn phần lý tưởng (<code>R<sub>px</sub> = 100%</code>) có tổng khối lượng <code>m = 2.00 g</code> ban đầu đứng yên trong không gian sâu xa (không trọng trường, không lực cản). Trạm phát chiếu vuông góc liên tục trúng trọn cánh buồm một chùm tia laser chuẩn trực có công suất không đổi <code>P = 60.0 MW</code> (<code>6.00 × 10⁷ W</code>, tốc độ ánh sáng <code>c = 3.00 × 10⁸ m/s</code>) trong thời gian xung <code>Δt = 15.0 s</code> (trong giai đoạn này <code>v ≪ c</code> nên bỏ qua độ giảm tần số Doppler). Tính tốc độ <code>v</code> mà đầu dò đạt được ngay khi kết thúc xung laser <code>15.0 s</code> (theo đơn vị <code>m/s</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Tổng khối lượng đầu dò và cánh buồm <code>m = 2.00 g = 2.00 × 10<sup>−3</sup> kg</code>; công suất chùm laser <code>P = 6.00 × 10⁷ W</code>; thời gian chiếu xung <code>Δt = 15.0 s</code>; tốc độ ánh sáng <code>c = 3.00 × 10⁸ m/s</code>; phản xạ toàn phần vuông góc <code>R<sub>px</sub> = 1</code>.</p><p><b>Bước 2 (Định lý xung lượng của áp suất bức xạ điện từ):</b> Trong khoảng thời gian <code>Δt</code> (với <code>v ≪ c</code>), tổng năng lượng ánh sáng đập vuông góc vào gương là <code>E = P · Δt</code> mang động lượng tới <code>p<sub>tới</sub> = ' + F('P · Δt', 'c') + '</code>. Vì gương phản xạ toàn phần ngược chiều <code>180°</code> nên độ biến thiên động lượng trao cho đầu dò gấp đôi động lượng chùm phôtôn tới:</p><div class="math-block">F = ' + F('2 · P', 'c') + ' &nbsp;⇒&nbsp; m · v = F · Δt = ' + F('2 · P · Δt', 'c') + ' &nbsp;⇒&nbsp; v = ' + F('2 · P · Δt', 'm · c') + '</div><p><b>Bước 3 (Thay số tường minh):</b> Lực đẩy bức xạ không đổi là <code>F = ' + F('2 × 6.00 × 10⁷', '3.00 × 10⁸') + ' = 0.400 N</code> (gia tốc <code>a = ' + F('0.400', '2.00 × 10<sup>−3</sup>') + ' = 200 m/s²</code>):</p><div class="math-block">v = 200 m/s² × 15.0 s = <b>3000 m/s</b></div><p><b>Bước 4 (Kiểm chứng điều kiện phi tương đối tính &amp; Bẫy cần tránh):</b> Tỉ số <code>' + F('v', 'c') + ' = ' + F('3000', '3.00 × 10⁸') + ' = 1.0 × 10<sup>−5</sup> ≪ 1</code> chứng tỏ phép bỏ qua hiệu chỉnh Doppler hoàn toàn chính xác. <i>Bẫy cần tránh:</i> quên thừa số <code>2</code> của phản xạ toàn phần gương (dùng nhầm <code>F = ' + F('P', 'c') + '</code> ra kết quả thiếu một nửa <code>1500 m/s</code>) hoặc quên đổi <code>2.00 g → 2.00 × 10<sup>−3</sup> kg</code>!</p>'
      }
    ]
  };

  /* ========================================================================
     PHẦN 3: CHÈN CÂN BẰNG 4 CẤP ĐỘ (5 + 5 + 5 + 5 = 20 ĐỀ) & ĐÁNH SỐ 01 .. 20
     ======================================================================== */
  if (Array.isArray(window.EXAM_SETS_DATA)) {
    const sets = window.EXAM_SETS_DATA;
    const alreadyAdded = sets.some(function (s) {
      return Boolean(s && s._extTag === EXT_MARKER);
    });
    if (!alreadyAdded) {
      let lastLv3 = -1;
      for (let i = 0; i < sets.length; i++) {
        if (sets[i] && sets[i].level === 3) lastLv3 = i;
      }
      if (lastLv3 === -1) {
        sets.push(setL3A, setL3B);
      } else {
        sets.splice(lastLv3 + 1, 0, setL3A, setL3B);
      }

      let lastLv4 = -1;
      for (let j = 0; j < sets.length; j++) {
        if (sets[j] && sets[j].level === 4) lastLv4 = j;
      }
      if (lastLv4 === -1) {
        sets.push(setL4A, setL4B);
      } else {
        sets.splice(lastLv4 + 1, 0, setL4A, setL4B);
      }
    }

    const indexed = sets.map(function (item, idx) {
      return { item: item, idx: idx };
    });
    indexed.sort(function (a, b) {
      const la = (a.item && a.item.level) || 0;
      const lb = (b.item && b.item.level) || 0;
      if (la === lb) return a.idx - b.idx;
      return la - lb;
    });
    for (let m = 0; m < indexed.length; m++) {
      sets[m] = indexed[m].item;
    }

    for (let k = 0; k < sets.length; k++) {
      const seq = k + 1;
      sets[k].id = 'phys_exam_' + (seq < 10 ? '0' + String(seq) : String(seq));
      if (typeof sets[k].title === 'string') {
        if (/^Đề Thi Số \d+/.test(sets[k].title)) {
          sets[k].title = sets[k].title.replace(/^Đề Thi Số \d+/, 'Đề Thi Số ' + String(seq));
        } else {
          sets[k].title = 'Đề Thi Số ' + String(seq) + ' (Cấp ' + String(sets[k].level || 1) + '): ' + sets[k].title;
        }
      }
      if (Array.isArray(sets[k].questions)) {
        for (let qIdx = 0; qIdx < sets[k].questions.length; qIdx++) {
          const qItem = sets[k].questions[qIdx];
          if (qItem && qItem.type === 'short') {
            if (!qItem.tolerance || typeof qItem.tolerance.value === 'undefined') {
              const firstAns = (Array.isArray(qItem.acceptedAnswers) && qItem.acceptedAnswers.length > 0)
                ? String(qItem.acceptedAnswers[0])
                : '0';
              const numVal = Number(firstAns.replace('−', '-').replace(',', '.'));
              qItem.tolerance = {
                value: isNaN(numVal) ? 0 : numVal,
                relTol: 0.005,
                absTol: 0.05
              };
            }
          }
        }
      }
    }
  }
})();
