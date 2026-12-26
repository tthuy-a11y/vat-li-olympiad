/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — TEENAGER PARAMETRIC DRILLS (114–117, 216–219),
   4 BỘ ĐỀ THI OLYMPIAD THIẾU NIÊN CẤP 1 & CẤP 2 MỚI (32 CÂU HỎI CHUYÊN SÂU)
   & CÂN BẰNG ĐÁNH SỐ TUẦN TỰ 24 BỘ ĐỀ (7 + 7 + 5 + 5 = 24 ĐỀ • 192 CÂU)
   ========================================================================== */

(function () {
  const EXT_MARKER = 'phys_v70_teen_ext';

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
     PHẦN 1: 8 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM THIẾU NIÊN (114–117, 216–219)
     ======================================================================== */
  const V70_TEEN_DRILLS = {
    114: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { area: 2.10, irr: 800, hrs: 2.50, eff: 50, volL: 90, t1: 25, dt: 20, t2: 45 },
        { area: 2.10, irr: 700, hrs: 2.00, eff: 60, volL: 84, t1: 24, dt: 18, t2: 42 },
        { area: 2.80, irr: 750, hrs: 2.00, eff: 50, volL: 90, t1: 22, dt: 20, t2: 42 },
        { area: 2.40, irr: 700, hrs: 2.50, eff: 50, volL: 100, t1: 26, dt: 18, t2: 44 },
        { area: 3.50, irr: 800, hrs: 3.00, eff: 50, volL: 150, t1: 23, dt: 24, t2: 47 },
        { area: 1.80, irr: 700, hrs: 2.50, eff: 60, volL: 90, t1: 25, dt: 18, t2: 43 },
        { area: 2.80, irr: 900, hrs: 2.50, eff: 50, volL: 90, t1: 21, dt: 30, t2: 51 },
        { area: 2.10, irr: 900, hrs: 2.00, eff: 60, volL: 108, t1: 20, dt: 18, t2: 38 }
      ]);
      const tSec = Math.round(cfg.hrs * 3600);
      const eSolMj = +((cfg.irr * cfg.area * tSec) / 1000000).toFixed(3);
      const qUseMj = +((eSolMj * cfg.eff) / 100).toFixed(3);
      const mcKj = +((cfg.volL * 4.2)).toFixed(1);
      const trapNoEff = cfg.t1 + Math.round((cfg.dt * 100) / cfg.eff);
      const ansStr = String(cfg.t2);
      return {
        title: 'Bình Nước Nóng Thái Dương Năng & Hiệu Suất Thu Bức Xạ Mặt Trời (CĐ 114)',
        statementHtml: '<p>Một bình nước nóng thái dương năng trên mái nhà có diện tích mặt thu nắng <code>S = ' + cfg.area.toFixed(2) + ' m²</code> nhận cường độ bức xạ Mặt Trời trung bình <code>I = ' + cfg.irr + ' W/m²</code> liên tục trong thời gian <code>t = ' + cfg.hrs.toFixed(2) + ' giờ</code>, hiệu suất chuyển hóa quang năng thành nhiệt năng làm nóng nước đạt <code>H = ' + cfg.eff + '.0%</code>. Ban đầu bồn bảo ôn chứa <code>V = ' + cfg.volL + '.0 L</code> nước (<code>D = 1.00 kg/L</code>, nhiệt dung riêng <code>c = 4200 J/(kg·K)</code>) ở nhiệt độ <code>t₁ = ' + cfg.t1 + '.0 °C</code>. Tính nhiệt độ cuối <code>t₂</code> của nước trong bồn (theo đơn vị <code>°C</code>).</p>',
        unit: '°C',
        acceptedAnswers: makeAns(cfg.t2, 1),
        tolerance: { value: cfg.t2, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: 'Đổi thời gian sang giây <code>t (s) = 3600 × t (giờ)</code>, tính nhiệt lượng có ích nước hấp thụ <code>Q<sub>ích</sub> = H · I · S · t</code> rồi áp dụng <code>t₂ = t₁ + Q<sub>ích</sub> / (m · c)</code> với <code>m = V · D</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Diện tích thu nắng <code>S = ' + cfg.area.toFixed(2) + ' m²</code>; cường độ bức xạ <code>I = ' + cfg.irr + ' W/m²</code>; thời gian phơi nắng <code>t = ' + cfg.hrs.toFixed(2) + ' giờ = ' + tSec + ' s</code>; hiệu suất <code>H = ' + (cfg.eff / 100).toFixed(2) + '</code>; khối lượng nước <code>m = ' + cfg.volL + '.0 kg</code> có nhiệt dung tổng cộng <code>m · c = ' + mcKj + ' kJ/K</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập cân bằng năng lượng bức xạ Mặt Trời – nhiệt lượng nước thu):</b> Tổng quang năng chiếu tới dàn ống chân không là <code>E<sub>bx</sub> = I · S · t = ' + eSolMj + ' MJ</code>. Phần nhiệt lượng có ích truyền cho nước là <code>Q<sub>ích</sub> = H · E<sub>bx</sub> = ' + qUseMj + ' MJ</code>, làm nước tăng nhiệt độ thêm <code>Δt = ' + F('Q<sub>ích</sub>', 'm · c') + '</code>.</p>' +
          '<p><b>Bước 3 (Thay số tường minh):</b> Độ tăng nhiệt độ của nước trong bồn là <code>Δt = ' + F(qUseMj + ' × 10⁶ J', cfg.volL + '.0 × 4200 J/K') + ' = ' + cfg.dt + '.0 °C</code>, suy ra nhiệt độ cuối:</p>' +
          '<div class="math-block">t₂ = t₁ + Δt = ' + cfg.t1 + '.0 + ' + cfg.dt + '.0 = <b>' + ansStr + ' °C</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng năng lượng &amp; Cảnh báo bẫy):</b> Nhiệt lượng nước thu vào <code>' + cfg.volL + ' × 4.2 × ' + cfg.dt + ' = ' + (qUseMj * 1000).toFixed(0) + ' kJ</code> khớp tuyệt đối với <code>H · I · S · t</code>. <i>Bẫy cần tránh:</i> quên đổi giờ sang giây (thiếu thừa số <code>3600</code>) hoặc quên nhân hiệu suất <code>H = ' + cfg.eff + '%</code> dẫn tới đáp số sai <code>' + trapNoEff + ' °C</code>!</p>'
      };
    },

    115: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { mass: 80.0, kDrag: 32.0, vTerm: 5 },
        { mass: 90.0, kDrag: 25.0, vTerm: 6 },
        { mass: 72.0, kDrag: 20.0, vTerm: 6 },
        { mass: 98.0, kDrag: 20.0, vTerm: 7 },
        { mass: 64.0, kDrag: 40.0, vTerm: 4 },
        { mass: 100.0, kDrag: 40.0, vTerm: 5 },
        { mass: 96.0, kDrag: 15.0, vTerm: 8 },
        { mass: 81.0, kDrag: 40.0, vTerm: 4.5 }
      ]);
      const weightN = Math.round(cfg.mass * 10);
      const vSq = +(weightN / cfg.kDrag).toFixed(2);
      const ansStr = String(cfg.vTerm);
      return {
        title: 'Tốc Độ Giới Hạn Rơi Ổn Định Của Vòm Nhảy Dù Trong Không Khí (CĐ 115)',
        statementHtml: '<p>Một vận động viên nhảy dù cùng toàn bộ trang bị có tổng khối lượng <code>m = ' + cfg.mass.toFixed(1) + ' kg</code> sau khi bung vòm dù đã đạt trạng thái rơi thẳng đứng đều ổn định. Biết độ lớn lực cản khí động của không khí tác dụng lên vòm dù tuân theo quy luật bậc hai <code>F<sub>c</sub> = k · v²</code> với hệ số cản <code>k = ' + cfg.kDrag.toFixed(1) + ' N·s²/m²</code> (lấy <code>g = 10 m/s²</code>). Tính tốc độ rơi ổn định (tốc độ giới hạn) <code>v</code> của vận động viên (theo đơn vị <code>m/s</code>).</p>',
        unit: 'm/s',
        acceptedAnswers: makeAns(cfg.vTerm, 1),
        tolerance: { value: cfg.vTerm, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: 'Khi đạt trạng thái rơi thẳng đứng đều ổn định, gia tốc bằng <code>0</code> nên lực cản không khí cân bằng hoàn toàn với trọng lực: <code>k · v² = m · g ⇒ v = √(m · g / k)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Tổng khối lượng hệ người và dù <code>m = ' + cfg.mass.toFixed(1) + ' kg</code> ⇒ trọng lượng hướng xuống <code>P = m · g = ' + weightN + ' N</code>; hệ số lực cản khí động <code>k = ' + cfg.kDrag.toFixed(1) + ' N·s²/m²</code>.</p>' +
          '<p><b>Bước 2 (Điều kiện cân bằng lực ở chế độ tốc độ giới hạn):</b> Giai đoạn đầu khi mới bung dù hoặc khi mới rơi, tốc độ biến thiên làm lực cản <code>F<sub>c</sub> = k · v²</code> tự điều chỉnh theo <code>v</code>. Khi đạt chế độ rơi thẳng đứng đều ổn định (hợp lực bằng <code>0</code>), lực cản hướng lên cân bằng khít với trọng lượng hướng xuống: <code>k · v² = m · g</code>.</p>' +
          '<p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Giải tìm bình phương tốc độ rồi khai căn bậc hai dương:</p>' +
          '<div class="math-block">v² = ' + F('m · g', 'k') + ' = ' + F(String(weightN), cfg.kDrag.toFixed(1)) + ' = ' + vSq + ' (m/s)² &nbsp;⇒&nbsp; v = √(' + vSq + ') = <b>' + ansStr + ' m/s</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy):</b> Kiểm tra lực cản tại <code>v = ' + ansStr + ' m/s</code>: <code>F<sub>c</sub> = ' + cfg.kDrag.toFixed(1) + ' × ' + vSq + ' = ' + weightN + ' N = P</code> (khớp tuyệt đối). <i>Bẫy cần tránh:</i> quên khai căn bậc hai nên ghi nhầm <code>v² = ' + vSq + '</code> làm tốc độ, hoặc quên nhân gia tốc trọng trường <code>g = 10 m/s²</code>!</p>'
      };
    },

    116: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { lenCm: 140, i1: 9.0, i2: 16.0, s1: 3, s2: 4, xCm: 60 },
        { lenCm: 120, i1: 4.0, i2: 9.0, s1: 2, s2: 3, xCm: 48 },
        { lenCm: 150, i1: 4.0, i2: 9.0, s1: 2, s2: 3, xCm: 60 },
        { lenCm: 120, i1: 9.0, i2: 25.0, s1: 3, s2: 5, xCm: 45 },
        { lenCm: 160, i1: 9.0, i2: 25.0, s1: 3, s2: 5, xCm: 60 },
        { lenCm: 180, i1: 16.0, i2: 25.0, s1: 4, s2: 5, xCm: 80 },
        { lenCm: 110, i1: 25.0, i2: 36.0, s1: 5, s2: 6, xCm: 50 },
        { lenCm: 120, i1: 4.0, i2: 16.0, s1: 2, s2: 4, xCm: 40 }
      ]);
      const d2Cm = cfg.lenCm - cfg.xCm;
      const eLux = +((cfg.i1 / ((cfg.xCm / 100) * (cfg.xCm / 100)))).toFixed(1);
      const trapLin = +((cfg.lenCm * cfg.i1) / (cfg.i1 + cfg.i2)).toFixed(1);
      const ansStr = String(cfg.xCm);
      return {
        title: 'Cân Bằng Quang Kế Vết Dầu Bunsen Trên Băng Trắc Quang (CĐ 116)',
        statementHtml: '<p>Trên băng trắc quang nằm ngang dài <code>L = ' + cfg.lenCm + '.0 cm</code>, người ta gắn cố định hai nguồn sáng điểm đẳng hướng tại hai đầu có cường độ sáng lần lượt là <code>I₁ = ' + cfg.i1.toFixed(1) + ' cd</code> và <code>I₂ = ' + cfg.i2.toFixed(1) + ' cd</code>. Dịch chuyển một màn trắc quang vết dầu phẳng nhỏ đặt vuông góc với trục nối hai đèn trong khoảng giữa hai đèn tới vị trí <code>M</code> sao cho vết dầu biến mất (độ rọi trên hai mặt màn bằng nhau: <code>E₁ = E₂</code>). Tính khoảng cách <code>x</code> từ đèn <code>I₁</code> đến màn <code>M</code> (theo đơn vị <code>cm</code>).</p>',
        unit: 'cm',
        acceptedAnswers: makeAns(cfg.xCm, 1),
        tolerance: { value: cfg.xCm, relTol: 0.005, absTol: 0.2 },
        answerDisplay: ansStr,
        hintHtml: 'Theo định luật nghịch đảo bình phương độ rọi vuông góc <code>E = I / r²</code>, điều kiện <code>I₁ / x² = I₂ / (L − x)²</code> sau khi khai căn cho tỉ số khoảng cách <code>x / (L − x) = √I₁ / √I₂</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đặt ẩn khoảng cách):</b> Tổng chiều dài băng trắc quang <code>L = ' + cfg.lenCm + '.0 cm</code>; cường độ hai đèn <code>I₁ = ' + cfg.i1.toFixed(1) + ' cd</code>, <code>I₂ = ' + cfg.i2.toFixed(1) + ' cd</code>. Gọi khoảng cách từ đèn <code>I₁</code> đến màn là <code>x</code> (<code>0 &lt; x &lt; L</code>) thì khoảng cách từ đèn <code>I₂</code> đến màn là <code>L − x</code>.</p>' +
          '<p><b>Bước 2 (Áp dụng định luật nghịch đảo bình phương độ rọi):</b> Vì chùm sáng từ hai đèn đều chiếu vuông góc vào hai mặt màn nên <code>E₁ = ' + F('I₁', 'x²') + '</code> và <code>E₂ = ' + F('I₂', '(L − x)²') + '</code>. Điều kiện cân bằng trắc quang <code>E₁ = E₂</code> khai căn hai vế dương cho <code>' + F('x', 'L − x') + ' = ' + F('√I₁', '√I₂') + ' = ' + F(String(cfg.s1), String(cfg.s2)) + '</code>.</p>' +
          '<p><b>Bước 3 (Giải phương trình bậc nhất &amp; Thay số tường minh):</b> Rút <code>x</code> theo tổng tỉ lệ căn cường độ sáng:</p>' +
          '<div class="math-block">x = L · ' + F('√I₁', '√I₁ + √I₂') + ' = ' + cfg.lenCm + '.0 × ' + F(String(cfg.s1), cfg.s1 + ' + ' + cfg.s2) + ' = ' + cfg.lenCm + '.0 × ' + F(String(cfg.s1), String(cfg.s1 + cfg.s2)) + ' = <b>' + ansStr + ' cm</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng độ rọi SI &amp; Cảnh báo bẫy):</b> Với <code>x = ' + ansStr + ' cm</code> và <code>L − x = ' + d2Cm + ' cm</code>, độ rọi hai mặt màn cùng bằng <code>' + eLux + ' lux</code> (khớp 100%). <i>Bẫy cần tránh:</i> quên khai căn cường độ sáng (chia tỉ lệ bậc nhất theo <code>I₁ : I₂</code> ra kết quả sai <code>' + trapLin + ' cm</code>) hoặc chọn nghiệm ngoại tiếp nằm ngoài khoảng giữa hai đèn!</p>'
      };
    },

    117: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { mG: 200, t0: 60, cr: 1300, tau1: 4.0, tau2: 12.0, lamKj: 78 },
        { mG: 150, t0: 50, cr: 1400, tau1: 5.0, tau2: 10.0, lamKj: 84 },
        { mG: 250, t0: 60, cr: 1500, tau1: 4.0, tau2: 12.0, lamKj: 90 },
        { mG: 200, t0: 55, cr: 1600, tau1: 5.0, tau2: 12.0, lamKj: 96 },
        { mG: 300, t0: 64, cr: 1500, tau1: 4.0, tau2: 10.0, lamKj: 60 },
        { mG: 180, t0: 50, cr: 1200, tau1: 6.0, tau2: 12.0, lamKj: 72 },
        { mG: 240, t0: 60, cr: 1600, tau1: 4.0, tau2: 13.0, lamKj: 104 },
        { mG: 200, t0: 56, cr: 1500, tau1: 6.0, tau2: 11.0, lamKj: 66 }
      ]);
      const dtSolid = 80 - cfg.t0;
      const q1J = Math.round((cfg.mG / 1000) * cfg.cr * dtSolid);
      const q2Kj = +((cfg.mG / 1000) * cfg.lamKj).toFixed(2);
      const ansStr = String(cfg.lamKj);
      return {
        title: 'Đồ Thị Nóng Chảy Chất Kết Tinh Tinh Khiết T(t) Với Nguồn Nhiệt Đều (CĐ 117)',
        statementHtml: '<p>Trong bài thực hành vẽ đường biểu diễn sự nóng chảy của một mẫu chất rắn kết tinh tinh khiết khối lượng <code>m = ' + cfg.mG + ' g</code> (có điểm nóng chảy <code>t<sub>nc</sub> = 80.0 °C</code> và nhiệt dung riêng ở pha rắn <code>c<sub>r</sub> = ' + cfg.cr + ' J/(kg·K)</code>) bằng nguồn nhiệt có công suất cấp nhiệt có ích không đổi: trên đồ thị <code>T(t)</code>, giai đoạn pha rắn tăng nhiệt từ <code>' + cfg.t0 + '.0 °C</code> lên <code>80.0 °C</code> kéo dài <code>τ₁ = ' + cfg.tau1.toFixed(1) + ' phút</code>, còn đoạn nằm ngang nóng chảy hoàn toàn ở <code>80.0 °C</code> kéo dài <code>τ₂ = ' + cfg.tau2.toFixed(1) + ' phút</code>. Tính nhiệt nóng chảy riêng <code>λ</code> của mẫu chất đó (theo đơn vị <code>kJ/kg</code>).</p>',
        unit: 'kJ/kg',
        acceptedAnswers: makeAns(cfg.lamKj, 1),
        tolerance: { value: cfg.lamKj, relTol: 0.005, absTol: 0.2 },
        answerDisplay: ansStr,
        hintHtml: 'Vì công suất cấp nhiệt có ích <code>P</code> không đổi nên tỉ số nhiệt lượng bằng đúng tỉ số thời gian đun <code>Q₂ / Q₁ = τ₂ / τ₁</code>; khối lượng <code>m</code> tự giản ước cho <code>λ = c<sub>r</sub> · Δt₁ · (τ₂ / τ₁)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện từ hai đoạn đồ thị T(t)):</b> Độ tăng nhiệt độ ở giai đoạn đun pha rắn là <code>Δt₁ = 80.0 − ' + cfg.t0 + '.0 = ' + dtSolid + '.0 K</code> trong thời gian <code>τ₁ = ' + cfg.tau1.toFixed(1) + ' phút</code>; thời gian đoạn nằm ngang chuyển thể hoàn toàn là <code>τ₂ = ' + cfg.tau2.toFixed(1) + ' phút</code>; nhiệt dung riêng pha rắn <code>c<sub>r</sub> = ' + cfg.cr + ' J/(kg·K) = ' + (cfg.cr / 1000).toFixed(2) + ' kJ/(kg·K)</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập tỉ số nhiệt lượng khử công suất &amp; khối lượng):</b> Với công suất cấp nhiệt có ích <code>P = const</code>, ta có <code>Q₁ = P · τ₁ = m · c<sub>r</sub> · Δt₁</code> và <code>Q₂ = P · τ₂ = m · λ</code>. Lập tỉ số hai phương trình làm triệt tiêu đồng thời <code>P</code>, <code>m</code> và hệ số đổi phút sang giây: <code>' + F('λ', 'c<sub>r</sub> · Δt₁') + ' = ' + F('τ₂', 'τ₁') + '</code>.</p>' +
          '<p><b>Bước 3 (Thay số tường minh):</b> Tính trực tiếp <code>λ</code> theo đơn vị <code>kJ/kg</code>:</p>' +
          '<div class="math-block">λ = c<sub>r</sub> · Δt₁ · ' + F('τ₂', 'τ₁') + ' = ' + (cfg.cr / 1000).toFixed(2) + ' × ' + dtSolid + '.0 × ' + F(cfg.tau2.toFixed(1), cfg.tau1.toFixed(1)) + ' = <b>' + ansStr + ' kJ/kg</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng nhiệt lượng tuyệt đối &amp; Cảnh báo bẫy):</b> Với <code>m = ' + (cfg.mG / 1000).toFixed(2) + ' kg</code>, <code>Q₁ = ' + q1J + ' J</code> và <code>Q₂ = ' + q2Kj + ' kJ</code> đúng bằng <code>' + F(cfg.tau2.toFixed(1), cfg.tau1.toFixed(1)) + ' × Q₁</code>. <i>Bẫy cần tránh:</i> quên chia cho <code>1000</code> khi đổi từ <code>J/kg</code> sang <code>kJ/kg</code> hoặc lấy mốc thời gian cộng dồn <code>τ₁ + τ₂</code> thay vì độ dài đoạn nằm ngang <code>τ₂</code>!</p>'
      };
    },

    216: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { mass: 25.0, mu: 0.75, hyp: 1.25, fMin: 150 },
        { mass: 35.0, mu: 0.75, hyp: 1.25, fMin: 210 },
        { mass: 40.0, mu: 0.75, hyp: 1.25, fMin: 240 },
        { mass: 45.0, mu: 0.75, hyp: 1.25, fMin: 270 },
        { mass: 60.0, mu: 0.75, hyp: 1.25, fMin: 360 },
        { mass: 41.0, mu: 0.225, hyp: 1.025, fMin: 90 },
        { mass: 82.0, mu: 0.225, hyp: 1.025, fMin: 180 },
        { mass: 58.0, mu: 1.05, hyp: 1.45, fMin: 420 }
      ]);
      const weightN = Math.round(cfg.mass * 10);
      const trapHoriz = +(cfg.mu * weightN).toFixed(2);
      const muDisp = String(cfg.mu).length < 4 ? cfg.mu.toFixed(2) : String(cfg.mu);
      const hypDisp = String(cfg.hyp).length < 4 ? cfg.hyp.toFixed(2) : String(cfg.hyp);
      const ansStr = String(cfg.fMin);
      return {
        title: 'Cực Trị Lực Kéo Nhỏ Nhất Trên Mặt Sàn Ngang Có Ma Sát — Góc Ma Sát (CĐ 216)',
        statementHtml: '<p>Kéo một hòm máy khối lượng <code>m = ' + cfg.mass.toFixed(1) + ' kg</code> trượt thẳng đều trên mặt sàn nằm ngang có hệ số ma sát trượt <code>μ = ' + muDisp + '</code> (lấy <code>g = 10 m/s²</code>) bằng sợi dây kéo hợp với phương ngang một góc nâng <code>φ</code> tối ưu sao cho độ lớn lực kéo <code>F</code> đạt giá trị nhỏ nhất <code>F<sub>min</sub></code>. Tính độ lớn <code>F<sub>min</sub></code> (theo đơn vị <code>N</code>).</p>',
        unit: 'N',
        acceptedAnswers: makeAns(cfg.fMin, 1),
        tolerance: { value: cfg.fMin, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: 'Chiếu điều kiện cân bằng lực theo phương ngang và đứng cho <code>F(cos φ + μ sin φ) = μmg</code>; theo bất đẳng thức Cauchy–Bunyakovsky–Schwarz <code>cos φ + μ sin φ ≤ √(1 + μ²)</code> nên <code>F<sub>min</sub> = μmg / √(1 + μ²)</code> đạt tại <code>tan φ = μ</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Phân tích hai hiệu ứng của góc nâng φ):</b> Trọng lượng hòm máy <code>P = m · g = ' + weightN + ' N</code>; hệ số ma sát trượt <code>μ = ' + muDisp + '</code>. Khi kéo chếch lên góc <code>φ</code>, thành phần đứng <code>F sin φ</code> giúp giảm áp lực lên sàn còn <code>N = mg − F sin φ</code> (giảm ma sát), trong khi thành phần kéo dọc sàn là <code>F cos φ</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập hàm lực kéo F(φ) &amp; Đánh giá bất đẳng thức Bunyakovsky):</b> Điều kiện trượt thẳng đều <code>F cos φ = μ(mg − F sin φ)</code> suy ra <code>F = ' + F('μ · m · g', 'cos φ + μ · sin φ') + '</code>. Áp dụng bất đẳng thức Bunyakovsky <code>(1 · cos φ + μ · sin φ)² ≤ (1² + μ²)(cos²φ + sin²φ) = 1 + μ²</code>, mẫu số đạt cực đại <code>√(1 + μ²) = ' + hypDisp + '</code> khi <code>tan φ = μ</code>.</p>' +
          '<p><b>Bước 3 (Thay số tường minh):</b> Thay các đại lượng vào biểu thức cực tiểu <code>F<sub>min</sub></code>:</p>' +
          '<div class="math-block">F<sub>min</sub> = ' + F('μ · m · g', '√(1 + μ²)') + ' = ' + F(muDisp + ' × ' + weightN, hypDisp) + ' = <b>' + ansStr + ' N</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng phản lực sàn N &gt; 0 &amp; Cảnh báo bẫy):</b> Tại góc tối ưu <code>cos φ = ' + F('1', hypDisp) + '</code>, phản lực <code>N = mg cos²φ &gt; 0</code> đảm bảo vật luôn tiếp xúc mặt sàn. <i>Bẫy cần tránh:</i> ngộ nhận kéo nằm ngang (<code>φ = 0°</code>) là nhỏ nhất dẫn tới kết quả sai <code>F<sub>ngang</sub> = μmg = ' + trapHoriz + ' N &gt; ' + ansStr + ' N</code>!</p>'
      };
    },

    217: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { bigM: 1.60, smM: 0.40, t1: 20, t2: 80, t1p: 32, t2p: 68, diff: 36 },
        { bigM: 1.50, smM: 0.50, t1: 20, t2: 84, t1p: 36, t2p: 68, diff: 32 },
        { bigM: 2.00, smM: 0.50, t1: 15, t2: 90, t1p: 30, t2p: 75, diff: 45 },
        { bigM: 1.20, smM: 0.40, t1: 14, t2: 94, t1p: 34, t2p: 74, diff: 40 },
        { bigM: 1.80, smM: 0.60, t1: 24, t2: 80, t1p: 38, t2p: 66, diff: 28 },
        { bigM: 1.60, smM: 0.40, t1: 15, t2: 95, t1p: 31, t2p: 79, diff: 48 },
        { bigM: 2.40, smM: 0.60, t1: 20, t2: 70, t1p: 30, t2p: 60, diff: 30 },
        { bigM: 1.40, smM: 0.60, t1: 20, t2: 80, t1p: 38, t2p: 62, diff: 24 }
      ]);
      const sumM = +(cfg.bigM + cfg.smM).toFixed(2);
      const remM = +(cfg.bigM - cfg.smM).toFixed(2);
      const ansStr = String(cfg.diff);
      return {
        title: 'Thực Nghiệm Rót Ca Nước Qua Lại Giữa Hai Bình Cách Nhiệt (CĐ 217)',
        statementHtml: '<p>Hai bình cách nhiệt lý tưởng ban đầu chứa cùng một khối lượng nước <code>M = ' + cfg.bigM.toFixed(2) + ' kg</code>: Bình <code>1</code> ở nhiệt độ <code>t₁ = ' + cfg.t1 + '.0 °C</code> và Bình <code>2</code> ở nhiệt độ <code>t₂ = ' + cfg.t2 + '.0 °C</code>. Người ta múc một ca nước khối lượng <code>m = ' + cfg.smM.toFixed(2) + ' kg</code> từ Bình <code>2</code> đổ sang Bình <code>1</code> rồi khuấy đều tới cân bằng nhiệt; ngay sau đó lại múc đúng <code>m = ' + cfg.smM.toFixed(2) + ' kg</code> nước từ Bình <code>1</code> đổ trả về Bình <code>2</code> và đợi cân bằng nhiệt. Tính hiệu nhiệt độ cuối cùng <code>(t′₂ − t′₁)</code> giữa hai bình (theo đơn vị <code>°C</code>).</p>',
        unit: '°C',
        acceptedAnswers: makeAns(cfg.diff, 1),
        tolerance: { value: cfg.diff, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: 'Giải tuần tự 2 phương trình cân bằng nhiệt: lần 1 trong Bình 1 có tổng khối lượng <code>M + m</code> cho <code>t′₁ = (Mt₁ + mt₂)/(M + m)</code>; lần 2 trong Bình 2 chỉ còn <code>M − m</code> nước ở <code>t₂</code> trộn với <code>m</code> nước ở <code>t′₁</code> cho <code>t′₂ − t′₁ = ((M − m)/(M + m))·(t₂ − t₁)</code>.',
        solutionHtml: '<p><b>Bước 1 (Cân bằng nhiệt lượt rót thứ nhất sang Bình 1):</b> Khi đổ <code>m = ' + cfg.smM.toFixed(2) + ' kg</code> nước ở <code>' + cfg.t2 + '.0 °C</code> vào <code>M = ' + cfg.bigM.toFixed(2) + ' kg</code> nước ở <code>' + cfg.t1 + '.0 °C</code>, khối lượng nước trong Bình 1 là <code>M + m = ' + sumM.toFixed(2) + ' kg</code> và nhiệt độ cân bằng của Bình 1 là <code>t′₁ = ' + F('M · t₁ + m · t₂', 'M + m') + ' = ' + F(cfg.bigM.toFixed(2) + ' × ' + cfg.t1 + ' + ' + cfg.smM.toFixed(2) + ' × ' + cfg.t2, sumM.toFixed(2)) + ' = ' + cfg.t1p + '.0 °C</code>.</p>' +
          '<p><b>Bước 2 (Cân bằng nhiệt lượt rót trả về Bình 2):</b> Lưu ý lúc này trong Bình 2 chỉ còn lại <code>M − m = ' + remM.toFixed(2) + ' kg</code> nước ở <code>t₂ = ' + cfg.t2 + '.0 °C</code>! Khi nhận lại <code>m = ' + cfg.smM.toFixed(2) + ' kg</code> nước ở <code>t′₁ = ' + cfg.t1p + '.0 °C</code>, khối lượng nước Bình 2 trở về <code>M = ' + cfg.bigM.toFixed(2) + ' kg</code> với nhiệt độ <code>t′₂ = ' + F('(M − m) · t₂ + m · t′₁', 'M') + ' = ' + cfg.t2p + '.0 °C</code>.</p>' +
          '<p><b>Bước 3 (Tính hiệu nhiệt độ cuối cùng &amp; Quy luật thu gọn):</b> Lấy hiệu trực tiếp hoặc dùng hằng đẳng thức <code>t′₂ − t′₁ = ' + F('M − m', 'M + m') + ' · (t₂ − t₁)</code>:</p>' +
          '<div class="math-block">t′₂ − t′₁ = ' + cfg.t2p + '.0 − ' + cfg.t1p + '.0 = ' + F(remM.toFixed(2), sumM.toFixed(2)) + ' × (' + cfg.t2 + '.0 − ' + cfg.t1 + '.0) = <b>' + ansStr + ' °C</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bảo toàn nội năng toàn hệ &amp; Cảnh báo bẫy):</b> Vì sau hai lần rót mỗi bình đều trở lại khối lượng <code>M</code> nên tổng nhiệt độ phải bảo toàn: <code>t′₁ + t′₂ = ' + cfg.t1p + ' + ' + cfg.t2p + ' = ' + (cfg.t1 + cfg.t2) + ' °C = t₁ + t₂</code> (khớp 100%). <i>Bẫy chết người:</i> ở lượt 2 quên trừ <code>m</code> khỏi Bình 2 (tưởng Bình 2 vẫn còn nguyên <code>M</code> kg trước khi nhận ca trả về)!</p>'
      };
    },

    218: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { kCoef: 0.25, rOhm: 16.0, u0: 12.0, xRoot: 2, uBulb: 4.0, iAmp: 0.50, pWatt: 2 },
        { kCoef: 0.20, rOhm: 15.0, u0: 18.0, xRoot: 3, uBulb: 9.0, iAmp: 0.60, pWatt: 5.4 },
        { kCoef: 0.50, rOhm: 8.0, u0: 12.0, xRoot: 2, uBulb: 4.0, iAmp: 1.00, pWatt: 4 },
        { kCoef: 0.50, rOhm: 6.0, u0: 18.0, xRoot: 3, uBulb: 9.0, iAmp: 1.50, pWatt: 13.5 },
        { kCoef: 0.25, rOhm: 8.0, u0: 24.0, xRoot: 4, uBulb: 16.0, iAmp: 1.00, pWatt: 16 },
        { kCoef: 0.40, rOhm: 5.0, u0: 15.0, xRoot: 3, uBulb: 9.0, iAmp: 1.20, pWatt: 10.8 },
        { kCoef: 0.50, rOhm: 4.0, u0: 24.0, xRoot: 4, uBulb: 16.0, iAmp: 2.00, pWatt: 32 },
        { kCoef: 0.30, rOhm: 10.0, u0: 10.0, xRoot: 2, uBulb: 4.0, iAmp: 0.60, pWatt: 2.4 }
      ]);
      const krProd = Math.round(cfg.kCoef * cfg.rOhm);
      const uRes = +(cfg.u0 - cfg.uBulb).toFixed(1);
      const ansStr = String(cfg.pWatt);
      return {
        title: 'Điểm Làm Việc Của Bóng Đèn Đặc Tuyến Phi Tuyến I = k·√U (CĐ 218)',
        statementHtml: '<p>Một bóng đèn dây tóc có đặc tuyến Vôn–Ampe phi tuyến <code>I = ' + cfg.kCoef.toFixed(2) + ' · √U</code> (trong đó cường độ dòng điện <code>I</code> tính bằng <code>A</code> và hiệu điện thế trên đèn <code>U</code> tính bằng <code>V</code>) được mắc nối tiếp với một điện trở thuần <code>R = ' + cfg.rOhm.toFixed(1) + ' Ω</code> vào nguồn điện một chiều không đổi <code>U₀ = ' + cfg.u0.toFixed(1) + ' V</code>. Tính công suất điện <code>P<sub>đ</sub></code> tiêu thụ trên bóng đèn (theo đơn vị <code>W</code>).</p>',
        unit: 'W',
        acceptedAnswers: makeAns(cfg.pWatt, 2),
        tolerance: { value: cfg.pWatt, relTol: 0.005, absTol: 0.03 },
        answerDisplay: ansStr,
        hintHtml: 'Đặt ẩn phụ <code>x = √U<sub>đ</sub> &gt; 0</code> (suy ra <code>U<sub>đ</sub> = x²</code> và <code>I = k · x</code>); thay vào phương trình đường tải nguồn <code>U<sub>đ</sub> + I · R = U₀</code> được phương trình bậc hai <code>x² + (kR)x − U₀ = 0</code>, từ đó tính <code>P<sub>đ</sub> = U<sub>đ</sub> · I</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Phương trình đường tải nối tiếp):</b> Gọi hiệu điện thế thực tế trên bóng đèn là <code>U<sub>đ</sub></code> và dòng điện chung trong mạch nối tiếp là <code>I = ' + cfg.kCoef.toFixed(2) + ' · √U<sub>đ</sub></code>. Theo định luật cộng thế mạch nối tiếp: <code>U<sub>đ</sub> + I · R = U₀</code>.</p>' +
          '<p><b>Bước 2 (Đặt ẩn phụ x = √U<sub>đ</sub> &amp; Giải giao điểm đặc tuyến):</b> Với <code>x = √U<sub>đ</sub> &gt; 0</code> và tích <code>k · R = ' + cfg.kCoef.toFixed(2) + ' × ' + cfg.rOhm.toFixed(1) + ' = ' + krProd + '</code>, phương trình mạch trở thành <code>x² + ' + krProd + 'x − ' + cfg.u0.toFixed(0) + ' = 0</code>. Nghiệm dương duy nhất là <code>x = ' + cfg.xRoot + '</code>, suy ra <code>U<sub>đ</sub> = x² = ' + cfg.uBulb.toFixed(1) + ' V</code> và <code>I = ' + cfg.kCoef.toFixed(2) + ' × ' + cfg.xRoot + ' = ' + cfg.iAmp.toFixed(2) + ' A</code>.</p>' +
          '<p><b>Bước 3 (Tính công suất tiêu thụ trên bóng đèn):</b> Nhân hiệu điện thế và cường độ dòng điện tại điểm làm việc của đèn:</p>' +
          '<div class="math-block">P<sub>đ</sub> = U<sub>đ</sub> · I = ' + cfg.uBulb.toFixed(1) + ' V × ' + cfg.iAmp.toFixed(2) + ' A = <b>' + ansStr + ' W</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng cân bằng thế Kirchhoff &amp; Cảnh báo bẫy):</b> Độ sụt áp trên điện trở hạn dòng là <code>I · R = ' + cfg.iAmp.toFixed(2) + ' × ' + cfg.rOhm.toFixed(1) + ' = ' + uRes + ' V</code>, cộng với <code>U<sub>đ</sub> = ' + cfg.uBulb.toFixed(1) + ' V</code> bằng khít <code>U₀ = ' + cfg.u0.toFixed(1) + ' V</code>! <i>Bẫy cần tránh:</i> thay trực tiếp <code>U₀ = ' + cfg.u0.toFixed(1) + ' V</code> vào công thức <code>I(U)</code> của đèn mà bỏ quên độ sụt thế trên <code>R</code>!</p>'
      };
    },

    219: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { h1: 1.20, h2: 1.80, h2App: 2.40, distApp: 3.6 },
        { h1: 0.80, h2: 1.50, h2App: 2.00, distApp: 2.8 },
        { h1: 1.50, h2: 2.40, h2App: 3.20, distApp: 4.7 },
        { h1: 1.00, h2: 2.10, h2App: 2.80, distApp: 3.8 },
        { h1: 1.40, h2: 1.20, h2App: 1.60, distApp: 3.0 },
        { h1: 0.90, h2: 2.70, h2App: 3.60, distApp: 4.5 },
        { h1: 1.60, h2: 3.00, h2App: 4.00, distApp: 5.6 },
        { h1: 0.60, h2: 0.90, h2App: 1.20, distApp: 1.8 }
      ]);
      const trapReal = +(cfg.h1 + cfg.h2).toFixed(2);
      const trapDiv = +(cfg.h1 + cfg.h2 * 0.75).toFixed(3);
      const ansStr = String(cfg.distApp);
      return {
        title: 'Lưỡng Chất Phẳng Khúc Xạ Góc Nhỏ — Khoảng Cách Biểu Kiến Cá Nhìn Chim (CĐ 219)',
        statementHtml: '<p>Dưới mặt hồ nước phẳng lặng trong suốt (chiết suất nước <code>n = 4/3</code>), một con cá đang ở độ sâu thực <code>h₁ = ' + cfg.h1.toFixed(2) + ' m</code> nhìn thẳng đứng lên phía trên thấy một con chim bói cá đang bay lơ lửng ở độ cao thực <code>h₂ = ' + cfg.h2.toFixed(2) + ' m</code> phía trên mặt nước (không khí có chiết suất <code>n₀ = 1</code>). Theo định luật khúc xạ góc nhỏ qua lưỡng chất phẳng, tính khoảng cách biểu kiến <code>L′</code> từ mắt con cá tới ảnh ảo của con chim mà cá nhìn thấy (theo đơn vị <code>m</code>).</p>',
        unit: 'm',
        acceptedAnswers: makeAns(cfg.distApp, 2),
        tolerance: { value: cfg.distApp, relTol: 0.005, absTol: 0.03 },
        answerDisplay: ansStr,
        hintHtml: 'Tia sáng truyền từ con chim (môi trường tới không khí <code>n₁ = 1</code>) khúc xạ vào nước (môi trường khúc xạ tới mắt cá <code>n₂ = 4/3</code>), nên ảnh ảo của chim cách mặt nước đoạn <code>h′₂ = (n₂ / n₁) · h₂ = (4/3) · h₂</code>; cộng thêm độ sâu <code>h₁</code> của mắt cá dưới mặt nước!',
        solutionHtml: '<p><b>Bước 1 (Xác định đúng chiều truyền tia sáng qua lưỡng chất phẳng):</b> Vật phát sáng là con chim nằm trong không khí (<code>n₁ = 1</code>), còn mắt thu nhận chùm tia khúc xạ là mắt con cá nằm trong nước (<code>n₂ = n = ' + F('4', '3') + '</code>).</p>' +
          '<p><b>Bước 2 (Thiết lập công thức ảnh qua lưỡng chất phẳng góc nhỏ):</b> Với chùm tia cận trục <code>sin i ≈ tan i</code>, định luật Snell <code>n₁ sin i = n₂ sin r</code> cho tỉ số độ cao ảnh ảo của chim so với mặt nước: <code>' + F('h′₂', 'h₂') + ' = ' + F('n₂', 'n₁') + ' = ' + F('4', '3') + '</code> ⇒ ảnh ảo của con chim dường như ở cao hơn thực tế, cách mặt nước <code>h′₂ = ' + F('4', '3') + ' × ' + cfg.h2.toFixed(2) + ' = ' + cfg.h2App.toFixed(2) + ' m</code>.</p>' +
          '<p><b>Bước 3 (Cộng khoảng cách từ mặt nước xuống mắt cá):</b> Vì mắt cá đang ở dưới mặt nước đoạn <code>h₁ = ' + cfg.h1.toFixed(2) + ' m</code> (cùng môi trường nước với chùm tia khúc xạ kéo dài) nên khoảng cách từ mắt cá tới ảnh chim là:</p>' +
          '<div class="math-block">L′ = h₁ + n · h₂ = ' + cfg.h1.toFixed(2) + ' + ' + cfg.h2App.toFixed(2) + ' = <b>' + ansStr + ' m</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng tính thuận nghịch bất đối xứng &amp; Cảnh báo bẫy):</b> Từ dưới nước nhìn vật trên không thì vật bị đẩy ra xa hơn (<code>' + ansStr + ' m &gt; ' + trapReal + ' m</code>). <i>Hai bẫy phổ biến nhất:</i> chia nhầm cho <code>n</code> như trường hợp chim nhìn cá ra <code>' + trapDiv + ' m</code>, hoặc chỉ trả lời <code>h′₂ = ' + cfg.h2App.toFixed(2) + ' m</code> mà quên cộng độ sâu <code>h₁</code> của cá!</p>'
      };
    }
  };

  window.PARAMETRIC_DRILL_GENERATORS = Object.assign(
    window.PARAMETRIC_DRILL_GENERATORS || {},
    V70_TEEN_DRILLS
  );

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI OLYMPIAD THIẾU NIÊN CẤP 1 & CẤP 2 MỚI (32 CÂU HỎI)
     ======================================================================== */
  const setTeenL1A = {
    id: 'phys_exam_teen_l1a',
    _extTag: EXT_MARKER,
    level: 1,
    sourceBadge: 'BPhO Junior • Vanda • KHTN 6–7',
    title: 'Đề Thi Số 0 (Cấp 1): Vật Lí Năng Lượng Xanh Đời Sống & Lực Ma Sát – Tốc Độ Giới Hạn (BPhO Junior • Vanda • KHTN 6–7)',
    subtitle: 'Bình thái dương năng, dung lượng Wh của pin mAh, định luật lập phương tốc độ gió, sự tự điều chỉnh của ma sát nghỉ, tốc độ giới hạn giọt mưa và hệ ròng rọc có ma sát.',
    description: 'Đề thi Olympiad Vật Lí Thiếu Niên Cấp 1 (Lớp 6–7) theo chuẩn BPhO Junior Physics Challenge, Vanda Quốc Tế và KHTN thực nghiệm, rèn tư duy bảo toàn năng lượng đời sống và phân tích ranh giới ma sát nghỉ – ma sát trượt.',
    durationMinutes: 45,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'exp',
        topicId: 114,
        subExam: 2,
        sourceTag: 'Vanda Science & Hàng Không Quốc Tế',
        promptHtml: 'Một viên pin sạc dự phòng có thông số in trên vỏ là <code>10000 mAh</code> tại điện áp định mức của lõi pin lithium-ion <code>U₀ = 3.70 V</code>. Khi cắm sạc cho điện thoại qua cổng USB, mạch nâng áp bên trong nâng điện áp đầu ra lên <code>U<sub>ra</sub> = 5.00 V</code> với hiệu suất chuyển đổi năng lượng <code>H = 90.0%</code>. Năng lượng điện lưu trữ trong lõi pin khi đầy và điện lượng thực tế tối đa cấp ra ở cổng <code>5.00 V</code> (tính theo <code>mAh</code>) lần lượt là:',
        options: [
          { key: 'A', html: '<code>50.0 Wh</code> và <code>9000 mAh</code>' },
          { key: 'B', html: '<code>37.0 Wh</code> và <code>6660 mAh</code>' },
          { key: 'C', html: '<code>37.0 Wh</code> và <code>9000 mAh</code>' },
          { key: 'D', html: '<code>37.0 Wh</code> và <code>7400 mAh</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức năng lượng Wh):</b> Đơn vị <code>mAh</code> chỉ đo điện lượng <code>Q</code> (<code>10000 mAh = 10.0 Ah</code>), còn năng lượng lưu trữ phải nhân với điện áp định mức lõi pin <code>U₀ = 3.70 V</code>:</p><div class="math-block">E₀ = Q₀ · U₀ = 10.0 Ah × 3.70 V = <b>37.0 Wh</b> &nbsp;(nhỏ hơn ngưỡng cấm bay 100 Wh)</div><p>Qua mạch nâng áp lên <code>U<sub>ra</sub> = 5.00 V</code> với hiệu suất <code>H = 0.90</code>, năng lượng đầu ra là <code>E<sub>ra</sub> = 0.90 × 37.0 = 33.3 Wh</code>, tương ứng điện lượng thực tế ở mức áp <code>5.00 V</code> là <code>Q<sub>ra</sub> = ' + F('33.3 Wh', '5.00 V') + ' = 6.66 Ah = <b>6660 mAh</b></code>.</p><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>50.0 Wh</code> mắc lỗi nhân <code>10.0 Ah</code> với áp đầu ra <code>5.00 V</code> thay vì áp lõi <code>3.70 V</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Bảo toàn năng lượng có kể hiệu suất nâng áp cho đúng <code>E₀ = 37.0 Wh</code> và <code>Q<sub>ra</sub> = 10000 × ' + F('3.70', '5.00') + ' × 0.90 = 6660 mAh</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>9000 mAh</code> mắc bẫy ngộ nhận điện lượng <code>mAh</code> được bảo toàn khi nâng điện áp từ <code>3.70 V</code> lên <code>5.00 V</code>!</li><li><b>Phương án D [SAI]:</b> Giá trị <code>7400 mAh</code> đã đổi đúng tỉ số áp <code>' + F('3.70', '5.00') + '</code> nhưng quên nhân hiệu suất mạch nâng áp <code>H = 90.0%</code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'exp',
        topicId: 114,
        subExam: 4,
        sourceTag: 'BPhO Junior Physics Challenge',
        promptHtml: 'Công suất điện của một tua-bin gió tỉ lệ thuận với diện tích đĩa quét cánh quạt <code>S = πR²</code> (với <code>R</code> là chiều dài sải cánh) và lập phương tốc độ gió <code>v³</code>. Ban đầu tua-bin có sải cánh <code>R₁</code> đặt trong gió <code>v₁ = 5.0 m/s</code> thì phát công suất điện <code>P₁ = 120 W</code>. Nếu nâng cấp lên bộ cánh dài gấp rưỡi (<code>R₂ = 1.5 R₁</code>) và đón luồng gió mạnh gấp đôi (<code>v₂ = 10.0 m/s</code>, vẫn trong vùng hiệu suất không đổi), công suất điện phát ra <code>P₂</code> bằng:',
        options: [
          { key: 'A', html: '<code>360 W</code>' },
          { key: 'B', html: '<code>960 W</code>' },
          { key: 'C', html: '<code>1440 W</code>' },
          { key: 'D', html: '<code>2160 W</code>' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phân tích động năng dòng khí qua tiết diện quét):</b> Trong mỗi đơn vị thời gian, khối lượng không khí đi qua vòng quét là <code>ρSv</code> mang động năng tỉ lệ với <code>(ρSv) · v² = ρπR²v³</code>. Lập tỉ số hai trạng thái:</p><div class="math-block">' + F('P₂', 'P₁') + ' = (' + F('R₂', 'R₁') + ')² · (' + F('v₂', 'v₁') + ')³ = (1.5)² × 2³ = 2.25 × 8 = 18 &nbsp;⇒&nbsp; P₂ = 18 × 120 W = <b>2160 W</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>360 W</code> mắc lỗi lấy tỉ lệ bậc nhất cho cả sải cánh lẫn tốc độ gió (<code>1.5 × 2 × 120 = 360 W</code>).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>960 W = 8 × 120 W</code> chỉ tính thừa số tốc độ gió <code>2³ = 8</code> mà bỏ quên diện tích đĩa quét tăng <code>1.5² = 2.25</code> lần.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>1440 W</code> mắc lỗi lấy diện tích tỉ lệ bậc nhất với bán kính <code>1.5 × 8 × 120 = 1440 W</code> thay vì <code>R²</code>.</li><li><b>Phương án D [ĐÚNG]:</b> Kết hợp chuẩn xác quy luật bình phương sải cánh và lập phương tốc độ gió cho <code>P₂ = 2160 W</code> (<code>2.16 kW</code>).</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 115,
        subExam: 2,
        sourceTag: 'KHTN 6–7 & Vseros Khối 7',
        promptHtml: 'Một thùng hàng khối lượng <code>m = 12.0 kg</code> đặt nằm yên trên sàn kho nằm ngang có hệ số ma sát nghỉ cực đại <code>μ<sub>n</sub> = 0.45</code> và hệ số ma sát trượt <code>μ<sub>t</sub> = 0.35</code> (lấy <code>g = 10 N/kg</code>). Lần thứ nhất người công nhân đẩy ngang thùng (từ trạng thái đứng yên) với lực <code>F₁ = 42.0 N</code>; lần thứ hai đẩy ngang thùng (cũng từ trạng thái đứng yên) với lực <code>F₂ = 60.0 N</code>. Độ lớn lực ma sát do sàn tác dụng lên thùng hàng trong hai lần lần lượt là:',
        options: [
          { key: 'A', html: '<code>54.0 N</code> và <code>42.0 N</code>' },
          { key: 'B', html: '<code>42.0 N</code> và <code>54.0 N</code>' },
          { key: 'C', html: '<code>42.0 N</code> và <code>42.0 N</code>' },
          { key: 'D', html: '<code>42.0 N</code> và <code>60.0 N</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Kiểm tra ngưỡng khởi trượt trước khi tính ma sát):</b> Áp lực lên sàn <code>N = mg = 120 N</code>. Ngưỡng ma sát nghỉ cực đại là <code>F<sub>msn,max</sub> = μ<sub>n</sub>N = 0.45 × 120 = 54.0 N</code>, còn lực ma sát trượt khi đã chuyển động là <code>F<sub>mst</sub> = μ<sub>t</sub>N = 0.35 × 120 = 42.0 N</code>:</p><div class="math-block">F₁ = 42.0 N &lt; 54.0 N &nbsp;(đứng yên) ⇒ F<sub>ms1</sub> = F₁ = <b>42.0 N</b>; &nbsp;&nbsp; F₂ = 60.0 N &gt; 54.0 N &nbsp;(đã trượt) ⇒ F<sub>ms2</sub> = F<sub>mst</sub> = <b>42.0 N</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Ngộ nhận kinh điển rằng hễ vật đứng yên thì lực ma sát nghỉ luôn bằng giá trị cực đại <code>54.0 N</code> (nếu vậy thùng sẽ tự giật lùi ngược chiều đẩy!).</li><li><b>Phương án B [SAI]:</b> Nhầm rằng khi đã trượt ở lần 2 thì lực ma sát bằng ngưỡng nghỉ cực đại <code>54.0 N</code>.</li><li><b>Phương án C [ĐÚNG]:</b> Hai kết quả tình cờ cùng bằng <code>42.0 N</code> nhưng do hai bản chất hoàn toàn khác nhau: lần 1 là ma sát nghỉ tự điều chỉnh bằng ngoại lực <code>42.0 N</code>, lần 2 là ma sát trượt không đổi <code>μ<sub>t</sub>mg = 42.0 N</code>.</li><li><b>Phương án D [SAI]:</b> Quên kiểm tra điều kiện vượt ngưỡng trượt ở lần 2 (<code>60.0 N &gt; 54.0 N</code>).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'exp',
        topicId: 114,
        subExam: 1,
        sourceTag: 'KHTN Thực Nghiệm & Vanda',
        promptHtml: 'Để đun sôi <code>1.50 L</code> nước (<code>m = 1.50 kg</code>, nhiệt dung riêng <code>c = 4200 J/(kg·K)</code>) từ nhiệt độ phòng <code>20.0 °C</code> lên <code>100.0 °C</code>, học sinh so sánh hai phương án: (PA1) Dùng ấm điện siêu tốc có công suất tiêu thụ điện <code>P₁ = 1500 W</code> và hiệu suất truyền nhiệt cho nước <code>H₁ = 84.0%</code>; (PA2) Dùng bếp gas mini đốt cháy hoàn toàn <code>m<sub>g</sub> = 30.0 g</code> khí gas có năng suất tỏa nhiệt <code>q = 4.20 × 10⁷ J/kg</code> thì nước vừa sôi. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Nhiệt lượng có ích mà <code>1.50 kg</code> nước cần thu vào để tăng từ <code>20.0 °C</code> đến khi sôi ở <code>100.0 °C</code> là <code>504 kJ</code>.', isTrue: true },
          { html: 'Trong PA1, công suất cấp nhiệt có ích cho nước của ấm điện là <code>1260 W</code> nên thời gian đun sôi nước đúng bằng <code>400 s</code>.', isTrue: true },
          { html: 'Tổng điện năng mà ấm điện siêu tốc tiêu thụ cho một lần đun sôi nước trên bằng <code>0.60 kWh</code>.', isTrue: false },
          { html: 'Trong PA2, hiệu suất sử dụng nhiệt của bếp gas mini đạt <code>40.0%</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở bảo toàn năng lượng điện – hóa – nhiệt):</b> Nhiệt lượng có ích cố định là <code>Q<sub>ích</sub> = m · c · Δt</code>; công suất có ích của ấm điện là <code>P<sub>ích</sub> = H₁ · P₁</code> (<code>1 kWh = 3.60 × 10⁶ J = 3600 kJ</code>); nhiệt lượng toàn phần do gas tỏa ra là <code>Q<sub>tp</sub> = m<sub>g</sub> · q</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> <code>Q<sub>ích</sub> = 1.50 × 4200 × (100.0 − 20.0) = 504000 J = <b>504 kJ</b></code>.</li><li><b>b) [ĐÚNG]:</b> Công suất nhiệt có ích truyền vào nước là <code>P<sub>ích</sub> = 0.84 × 1500 = 1260 W</code>, suy ra thời gian đun <code>τ = ' + F('504000 J', '1260 W') + ' = <b>400 s</b></code> (<code>6 phút 40 giây</code>).</li><li><b>c) [SAI]:</b> Điện năng tiêu thụ của ấm là <code>E<sub>đ</sub> = P₁ · τ = 1500 W × 400 s = 600000 J = 600 kJ</code>. Khi đổi sang <code>kWh</code> phải chia cho <code>3600 kJ/kWh</code>: <code>E<sub>đ</sub> = ' + F('600', '3600') + ' = ' + F('1', '6') + ' kWh ≈ <b>0.167 kWh</b></code> (nhầm <code>600 kJ</code> thành <code>0.60 kWh</code> là bẫy sai hệ số <code>3.6</code>!).</li><li><b>d) [ĐÚNG]:</b> Nhiệt lượng toàn phần do <code>30.0 g = 0.030 kg</code> gas tỏa ra là <code>Q<sub>tp</sub> = 0.030 × 4.20 × 10⁷ = 1260 kJ</code>, nên hiệu suất bếp gas là <code>H₂ = ' + F('504 kJ', '1260 kJ') + ' = 0.40 = <b>40.0%</b></code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 115,
        subExam: 3,
        sourceTag: 'BPhO Junior — Khí Động Học Giọt Mưa',
        promptHtml: 'Khi một giọt mưa hình cầu bán kính <code>R</code> rơi thẳng đứng trong không khí yên tĩnh, độ lớn lực cản không khí tác dụng lên giọt mưa tỉ lệ thuận với diện tích mặt cắt ngang <code>S = πR²</code> và bình phương tốc độ rơi: <code>F<sub>c</sub> = γ · S · v²</code> (với <code>γ</code> là hằng số không đổi, bỏ qua lực đẩy Archimedes rất nhỏ của không khí; thể tích hình cầu là <code>V = (4/3)πR³</code>). Biết một giọt mưa nhỏ bán kính <code>R₁</code> có tốc độ rơi ổn định là <code>v₁ = 3.0 m/s</code>, xét thêm một giọt mưa lớn có bán kính <code>R₂ = 4R₁</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi giọt mưa rơi thẳng đứng đều ở tốc độ ổn định, độ lớn lực cản không khí cân bằng đúng bằng trọng lượng của giọt mưa.', isTrue: true },
          { html: 'Giọt mưa lớn (<code>R₂ = 4R₁</code>) có diện tích mặt cắt ngang gấp <code>16</code> lần và trọng lượng gấp <code>64</code> lần giọt mưa nhỏ.', isTrue: true },
          { html: 'Tốc độ rơi ổn định của giọt mưa lớn (<code>R₂ = 4R₁</code>) gấp <code>4</code> lần giọt mưa nhỏ và bằng <code>12.0 m/s</code>.', isTrue: false },
          { html: 'Ở giai đoạn đầu khi giọt mưa nhỏ mới tăng tốc tới tốc độ tức thời <code>v = 1.5 m/s</code>, lực cản không khí tác dụng lên nó có độ lớn bằng <code>25%</code> trọng lượng giọt mưa.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Quy luật tỉ lệ kích thước Scaling Law của tốc độ giới hạn):</b> Tại tốc độ ổn định <code>F<sub>c</sub> = P ⇔ γ(πR²)v² = ρg(' + F('4', '3') + 'πR³) ⇒ v² ∝ ' + F('R³', 'R²') + ' = R ⇒ v ∝ √R</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Chuyển động thẳng đều đòi hỏi hợp lực bằng <code>0</code>, do đó lực cản hướng lên bằng trọng lượng hướng xuống.</li><li><b>b) [ĐÚNG]:</b> Tỉ số diện tích mặt cắt <code>' + F('S₂', 'S₁') + ' = (' + F('R₂', 'R₁') + ')² = 4² = 16</code>; tỉ số khối lượng và trọng lượng <code>' + F('P₂', 'P₁') + ' = (' + F('R₂', 'R₁') + ')³ = 4³ = 64</code>.</li><li><b>c) [SAI]:</b> Từ <code>' + F('v₂²', 'v₁²') + ' = ' + F('P₂ / P₁', 'S₂ / S₁') + ' = ' + F('64', '16') + ' = 4</code>, khai căn bậc hai cho <code>' + F('v₂', 'v₁') + ' = 2 ⇒ v₂ = 2 × 3.0 = <b>6.0 m/s</b></code> (chứ không phải <code>12.0 m/s</code>!).</li><li><b>d) [ĐÚNG]:</b> Vì <code>F<sub>c</sub> ∝ v²</code> và tại <code>v₁ = 3.0 m/s</code> thì <code>F<sub>c</sub>(v₁) = P₁</code>, nên tại <code>v = 1.5 m/s = ' + F('1', '2') + 'v₁</code> ta có <code>' + F('F<sub>c</sub>', 'P₁') + ' = (' + F('1', '2') + ')² = ' + F('1', '4') + ' = <b>25%</b></code>.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'exp',
        topicId: 114,
        subExam: 3,
        sourceTag: 'Vanda & IJSO Junior — Bơm Điện Mặt Trời',
        unit: 'L',
        acceptedAnswers: ['2250', '2250.0', '2250,0'],
        tolerance: { value: 2250, relTol: 0.005, absTol: 5 },
        placeholder: 'Nhập thể tích nước bơm được (L)...',
        promptHtml: 'Một trạm bơm tưới tiêu nông nghiệp xanh dùng tấm pin quang điện Mặt Trời diện tích <code>S = 2.50 m²</code> đặt vuông góc chùm tia nắng có cường độ bức xạ <code>I = 800 W/m²</code>; tấm pin chuyển hóa quang năng thành điện năng với hiệu suất <code>H₁ = 20.0%</code>. Toàn bộ điện năng này cấp trực tiếp cho máy bơm nước có hiệu suất cơ học <code>H₂ = 75.0%</code> để đưa nước từ giếng sâu <code>h = 12.0 m</code> lên bể mặt đất với động năng đầu ra không đáng kể (lấy <code>g = 10 N/kg</code>, khối lượng riêng nước <code>D = 1.00 kg/L</code>). Trong <code>t = 15.0 phút</code> nắng ổn định, trạm bơm đưa được bao nhiêu <code>lít</code> nước lên bể?',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Công suất nắng chiếu lên tấm pin <code>P₀ = I · S = 800 × 2.50 = 2000 W</code>; hiệu suất chuỗi hai tầng <code>H = H₁ · H₂ = 0.20 × 0.75 = 0.15</code> (<code>15.0%</code>); thời gian hoạt động <code>t = 15.0 × 60 = 900 s</code>; độ cao nâng nước <code>h = 12.0 m</code>.</p><p><b>Bước 2 (Tính công cơ học có ích nâng cột nước):</b> Công suất cơ học có ích của máy bơm là <code>P<sub>cơ</sub> = H₁ · H₂ · P₀ = 0.20 × 0.75 × 2000 = 300 W</code>. Trong <code>900 s</code>, tổng công có ích thực hiện để thắng trọng lực nước là:</p><div class="math-block">A<sub>ích</sub> = P<sub>cơ</sub> · t = 300 W × 900 s = 270000 J = m · g · h</div><p><b>Bước 3 (Tính khối lượng &amp; Thể tích nước bơm lên bể):</b> Mỗi kilôgam (tức <code>1.00 L</code>) nước nâng lên <code>12.0 m</code> cần công <code>g · h = 10 × 12.0 = 120 J/kg</code>:</p><div class="math-block">m = ' + F('A<sub>ích</sub>', 'g · h') + ' = ' + F('270000', '10 × 12.0') + ' = 2250 kg &nbsp;⇒&nbsp; V = <b>2250 L</b></div><p><b>Bước 4 (Kiểm chứng chuỗi năng lượng &amp; Cảnh báo bẫy):</b> Quang năng tổng <code>2000 × 900 = 1.80 MJ</code> → điện năng <code>360 kJ</code> → thế năng nước <code>270 kJ</code> (khớp 100%). <i>Bẫy cần tránh:</i> quên đổi <code>15.0 phút</code> ra <code>900 s</code> hoặc cộng hai hiệu suất thay vì nhân nối tiếp <code>H₁ · H₂</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 115,
        subExam: 1,
        sourceTag: 'KHTN 6–7 — Hệ Vật Nối Dây Trượt Đều',
        unit: 'N',
        acceptedAnswers: ['8', '8.0', '8,0'],
        tolerance: { value: 8, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập lực căng móc nối T_12 (N)...',
        promptHtml: 'Trên mặt bàn nằm ngang, một đầu máy mô hình khối lượng <code>M = 2.0 kg</code> kéo thẳng hàng <code>3</code> toa hàng giống hệt nhau (mỗi toa có khối lượng <code>m = 1.6 kg</code>, đánh số <code>1, 2, 3</code> từ đầu máy ra sau) chuyển động thẳng đều. Biết hệ số ma sát trượt giữa mỗi toa hàng và mặt bàn là <code>μ = 0.25</code> (lấy <code>g = 10 N/kg</code>). Tính độ lớn lực căng <code>T₁₂</code> tại móc nối giữa <b>toa thứ nhất</b> và <b>toa thứ hai</b> (theo đơn vị <code>N</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Chọn hệ vật cô lập khôn ngoan):</b> Khối lượng mỗi toa <code>m = 1.6 kg</code>, hệ số ma sát trượt <code>μ = 0.25</code>, <code>g = 10 N/kg</code>. Thay vì giải toàn đoàn tàu, ta cô lập hệ con chỉ gồm <b>hai toa phía sau</b> <code>{toa 2 + toa 3}</code> có tổng khối lượng <code>m<sub>23</sub> = 2m = 3.2 kg</code>.</p><p><b>Bước 2 (Điều kiện cân bằng lực theo phương ngang cho hệ {toa 2 + toa 3}):</b> Vì đoàn tàu chuyển động thẳng đều, lực kéo duy nhất theo chiều tiến lên hệ <code>{toa 2 + toa 3}</code> là lực căng <code>T₁₂</code> phải cân bằng đúng với tổng lực ma sát trượt của mặt bàn tác dụng lên toa 2 và toa 3:</p><div class="math-block">T₁₂ = F<sub>ms2</sub> + F<sub>ms3</sub> = μ · (2 · m) · g</div><p><b>Bước 3 (Thay số tường minh):</b> Mỗi toa chịu lực ma sát trượt <code>μmg = 0.25 × 1.6 × 10 = 4.0 N</code>:</p><div class="math-block">T₁₂ = 0.25 × (2 × 1.6) × 10 = 2 × 4.0 = <b>8 N</b></div><p><b>Bước 4 (Kiểm chứng từng móc nối &amp; Cảnh báo bẫy):</b> Tương tự, móc nối giữa toa 2 và toa 3 chịu <code>T₂₃ = 4.0 N</code>, còn móc nối ngay sau đầu máy kéo cả 3 toa chịu <code>T<sub>01</sub> = 12.0 N</code> (hiệu <code>T<sub>01</sub> − T₁₂ = 4.0 N</code> vừa khít cân bằng ma sát toa 1!). <i>Bẫy cần tránh:</i> cộng nhầm cả khối lượng toa 1 (ra <code>12 N</code>) hoặc cộng cả đầu máy <code>M</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 115,
        subExam: 4,
        sourceTag: 'Vseros 7 & Chuyên THCS — Miền Cân Bằng Tĩnh',
        unit: 'kg',
        acceptedAnswers: ['3.2', '3,2', '3.20', '3,20'],
        tolerance: { value: 3.2, relTol: 0.005, absTol: 0.02 },
        placeholder: 'Nhập khối lượng lớn nhất m_2,max (kg)...',
        promptHtml: 'Một khối gỗ <code>M = 5.0 kg</code> đặt trên mặt bàn nằm ngang có hệ số ma sát nghỉ cực đại <code>μ<sub>n</sub> = 0.36</code> (lấy <code>g = 10 N/kg</code>). Hai mặt bên đối diện của khối gỗ buộc hai sợi dây nhẹ không dãn kéo căng ngang ngược chiều nhau vắt qua hai ròng rọc cố định nhẵn ở hai mép bàn: đầu dây bên trái treo quả nặng <code>m₁ = 1.4 kg</code> lơ lửng, đầu dây bên phải treo quả nặng <code>m₂</code> lơ lửng. Tìm giá trị <b>lớn nhất</b> của <code>m₂</code> để hệ ba vật vẫn đứng yên cân bằng (theo đơn vị <code>kg</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tính giới hạn ma sát nghỉ trên khối gỗ M):</b> Áp lực của khối gỗ lên mặt bàn ngang là <code>N = Mg = 5.0 × 10 = 50.0 N</code> ⇒ độ lớn cực đại của lực ma sát nghỉ là <code>F<sub>msn,max</sub> = μ<sub>n</sub> · N = 0.36 × 50.0 = 18.0 N</code>. Sợi dây bên trái luôn kéo khối gỗ sang trái với lực căng <code>T₁ = m₁g = 14.0 N</code>.</p><p><b>Bước 2 (Xác định chiều ma sát nghỉ ở ngưỡng m₂ đạt cực đại):</b> Khi tăng dần <code>m₂</code> đến giá trị lớn nhất <code>m<sub>2,max</sub></code>, khối gỗ <code>M</code> mấp mé trượt sang <b>bên phải</b>, do đó lực ma sát nghỉ của bàn hướng sang <b>bên trái</b> (cùng chiều với <code>T₁</code>) và đạt giá trị cực đại <code>F<sub>msn,max</sub></code>:</p><div class="math-block">T<sub>2,max</sub> = T₁ + F<sub>msn,max</sub> &nbsp;⇔&nbsp; m<sub>2,max</sub> · g = m₁ · g + μ<sub>n</sub> · M · g</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Giản ước <code>g = 10 N/kg</code> ở hai vế:</p><div class="math-block">m<sub>2,max</sub> = m₁ + μ<sub>n</sub> · M = 1.4 + 0.36 × 5.0 = 1.4 + 1.8 = <b>3.2 kg</b></div><p><b>Bước 4 (Kiểm chứng miền cân bằng đầy đủ &amp; Cảnh báo bẫy):</b> Với mọi <code>m₂</code> từ <code>0 kg</code> đến <code>3.2 kg</code>, độ chênh lực kéo <code>|m₂ − m₁|g ≤ 18.0 N</code> nên hệ luôn đứng yên. <i>Bẫy cần tránh:</i> quên cộng lực giữ của quả nặng trái <code>m₁ = 1.4 kg</code> (chỉ ghi <code>μ<sub>n</sub>M = 1.8 kg</code>)!</p>'
      }
    ]
  };

  const setTeenL1B = {
    id: 'phys_exam_teen_l1b',
    _extTag: EXT_MARKER,
    level: 1,
    sourceBadge: 'IJSO Junior • Physik-Wettbewerb Đức',
    title: 'Đề Thi Số 0 (Cấp 1): Trắc Quang Học – Kính Tiềm Vọng – Lọc Màu RGB & Đồ Thị Chuyển Thể Băng Phiến – Gió Biển (IJSO Junior • Physik-Wettbewerb Đức)',
    subtitle: 'Định luật nghịch đảo bình phương độ rọi, đường truyền tia sáng trong kính tiềm vọng gương 45°, hấp thụ màu chọn lọc RGB, đồ thị nóng chảy và tuần hoàn gió biển – gió đất.',
    description: 'Đề thi Olympiad Vật Lí Thiếu Niên Cấp 1 (Lớp 6–7) kết hợp phong cách thực nghiệm IJSO Junior và cuộc thi Vật lí thiếu niên Physik-Wettbewerb (Đức), khai thác sâu trắc quang học, màu sắc ánh sáng và nhiệt học chuyển thể.',
    durationMinutes: 45,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 116,
        subExam: 1,
        sourceTag: 'IJSO Junior — Trắc Quang Học',
        promptHtml: 'Một bóng đèn phẫu thuật coi như nguồn sáng điểm đẳng hướng có cường độ sáng <code>I₁</code> treo thẳng đứng ở độ cao <code>h₁ = 0.80 m</code> phía trên tâm mặt bàn tạo ra độ rọi vuông góc <code>E₁ = 900 lux</code>. Nếu nâng đèn thẳng đứng lên độ cao <code>h₂ = 1.20 m</code> phía trên tâm bàn đồng thời chỉnh chiết áp tăng cường độ sáng của đèn lên gấp đôi (<code>I₂ = 2I₁</code>), độ rọi vuông góc <code>E₂</code> tại tâm bàn khi đó bằng:',
        options: [
          { key: 'A', html: '<code>800 lux</code>' },
          { key: 'B', html: '<code>1200 lux</code>' },
          { key: 'C', html: '<code>400 lux</code>' },
          { key: 'D', html: '<code>2025 lux</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Thiết lập tỉ số định luật nghịch đảo bình phương độ rọi):</b> Độ rọi vuông góc tại tâm bàn tuân theo hệ thức <code>E = ' + F('I', 'h²') + '</code>. Lập tỉ số giữa trạng thái sau và trạng thái đầu:</p><div class="math-block">' + F('E₂', 'E₁') + ' = (' + F('I₂', 'I₁') + ') · (' + F('h₁', 'h₂') + ')² = 2 × (' + F('0.80', '1.20') + ')² = 2 × (' + F('2', '3') + ')² = ' + F('8', '9') + ' &nbsp;⇒&nbsp; E₂ = ' + F('8', '9') + ' × 900 = <b>800 lux</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Cường độ sáng tăng gấp <code>2</code> lần nhưng khoảng cách tăng <code>1.5</code> lần làm độ rọi giảm <code>1.5² = 2.25</code> lần, kết hợp còn <code>' + F('2', '2.25') + ' × 900 = 800 lux</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>1200 lux</code> mắc lỗi lấy độ rọi tỉ lệ nghịch bậc nhất với độ cao <code>2 × ' + F('2', '3') + ' × 900 = 1200 lux</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>400 lux</code> quên nhân hệ số tăng gấp đôi cường độ sáng <code>I₂ = 2I₁</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>2025 lux</code> mắc lỗi nghịch đảo sai phân số khoảng cách <code>(1.5)² × 900</code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 116,
        subExam: 4,
        sourceTag: 'Physik-Wettbewerb Đức — Lọc Màu RGB',
        promptHtml: 'Trong phòng tối, chiếu một chùm ánh sáng trắng (gồm ba dải màu cơ bản Đỏ <code>R</code>, Lục <code>G</code>, Lam <code>B</code>) đi qua một tấm kính lọc màu <b>Cánh Sen lý tưởng (Magenta: cho <code>100%</code> ánh sáng Đỏ <code>R</code> và Lam <code>B</code> truyền qua, hấp thụ hoàn toàn Lục <code>G</code>)</b> rồi chiếu trùm lên một bông hoa có cánh màu <b>Vàng lý tưởng (chỉ tán xạ mạnh Đỏ <code>R</code> và Lục <code>G</code>, hấp thụ hoàn toàn Lam <code>B</code>)</b>. Mắt người quan sát nhìn thấy cánh hoa có màu gì?',
        options: [
          { key: 'A', html: 'Màu Đen, vì kính lọc Cánh Sen đã chặn mất ánh sáng Vàng.' },
          { key: 'B', html: 'Màu Vàng, vì màu sắc riêng của cánh hoa không đổi theo ánh sáng chiếu vào.' },
          { key: 'C', html: 'Màu Đỏ, vì giao của tập màu truyền qua kính <code>{R, B}</code> và tập màu cánh hoa tán xạ <code>{R, G}</code> chỉ còn thành phần Đỏ <code>R</code>.' },
          { key: 'D', html: 'Màu Tím Lam, vì ánh sáng Lam năng lượng cao lấn át trên bề mặt cánh hoa.' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phép giao tập hợp phổ truyền qua và tán xạ RGB):</b> Chùm sáng trắng <code>{R, G, B}</code> đi qua kính lọc Cánh Sen bị giữ mất <code>G</code>, chỉ còn chùm <code>{R, B}</code> đập tới cánh hoa. Cánh hoa màu Vàng có đặc tính hấp thụ hoàn toàn <code>B</code> và tán xạ <code>{R, G}</code>:</p><div class="math-block">{R, G, B} &nbsp;⇒(Kính Magenta)&nbsp; {R, B} &nbsp;⇒(Hoa Vàng tán xạ {R, G})&nbsp; {R, B} ∩ {R, G} = <b>{R} (Màu Đỏ)</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Ngộ nhận sắc Vàng của vật thể tự nhiên chỉ ứng với một tia đơn sắc duy nhất mà quên rằng sắc tố Vàng tán xạ mạnh cả vùng Đỏ <code>R</code> lẫn Lục <code>G</code>.</li><li><b>Phương án B [SAI]:</b> Vật không tự phát sáng chỉ có thể hắt lại những thành phần màu vốn có mặt trong chùm sáng chiếu tới nó (thiếu <code>G</code> thì không thể tạo cảm giác màu Vàng <code>R + G</code>).</li><li><b>Phương án C [ĐÚNG]:</b> Xác định chuẩn xác thành phần ánh sáng duy nhất tới được mắt người quan sát là ánh sáng Đỏ <code>R</code>.</li><li><b>Phương án D [SAI]:</b> Sắc tố Vàng hấp thụ mạnh ánh sáng Lam <code>B</code> nên không có tia Lam nào tán xạ từ cánh hoa vào mắt.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'thermo',
        topicId: 117,
        subExam: 4,
        sourceTag: 'IJSO Junior — Nhiệt Khí Tượng Ven Biển',
        promptHtml: 'Do nước biển có nhiệt dung riêng (<code>c<sub>n</sub> ≈ 4200 J/(kg·K)</code>) lớn gấp hơn <code>5</code> lần nhiệt dung riêng của đất cát khô ven bờ (<code>c<sub>đ</sub> ≈ 800 J/(kg·K)</code>), vào một đêm quang mây vùng bờ biển khi cả đất liền và mặt biển cùng bức xạ tỏa nhiệt vào không trung, trạng thái nhiệt độ và hướng gió tầng thấp sát mặt đất diễn ra như thế nào?',
        options: [
          { key: 'A', html: 'Mặt biển nguội đi nhanh hơn đất liền nên gió sát mặt đất vẫn thổi từ biển vào bờ.' },
          { key: 'B', html: 'Đất cát nguội nhanh hơn nên lạnh hơn mặt biển; không khí ấm trên mặt biển bốc lên cao kéo luồng gió sát mặt đất thổi từ đất liền ra biển (gió đất).' },
          { key: 'C', html: 'Đất cát nguội nhanh hơn mặt biển nên không khí trên đất liền giãn nở bốc lên cao, hút gió ngoài khơi thổi vào đất liền.' },
          { key: 'D', html: 'Ban đêm tắt nắng nên nhiệt độ đất liền và mặt biển cân bằng ngay tức khắc, không còn gió đối lưu.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích quán tính nhiệt &amp; Vòng đối lưu khí áp ban đêm):</b> Khi cùng tỏa nhiệt lượng <code>ΔQ</code> vào ban đêm, độ giảm nhiệt độ <code>|Δt| = ' + F('ΔQ', 'm · c') + '</code> tỉ lệ nghịch với nhiệt dung riêng <code>c</code>. Đất cát có <code>c<sub>đ</sub> ≪ c<sub>n</sub></code> nên hạ nhiệt độ rất nhanh (<code>T<sub>đất</sub> &lt; T<sub>biển</sub></code>). Mặt biển ấm hơn làm lớp không khí sát mặt biển nóng nhẹ bốc lên cao (tạo vùng áp thấp trên mặt biển), kéo khối không khí mát nặng hơn từ đất liền (áp cao) tràn sát mặt đất ra ngoài khơi tạo thành <b>gió đất</b>.</p><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Đảo ngược vai trò quán tính nhiệt: nước biển có nhiệt dung riêng rất lớn nên giữ ấm lâu hơn đất cát rất nhiều.</li><li><b>Phương án B [ĐÚNG]:</b> Giải thích trọn vẹn chuỗi nhân quả từ <code>c<sub>đ</sub> &lt; c<sub>n</sub></code> ⇒ <code>T<sub>đất</sub> &lt; T<sub>biển</sub></code> ban đêm ⇒ đối lưu tạo gió đất thổi từ bờ ra biển.</li><li><b>Phương án C [SAI]:</b> Mắc lỗi cơ chế đối lưu: không khí lạnh trên đất liền co lại chìm xuống chứ không thể giãn nở bốc lên cao!</li><li><b>Phương án D [SAI]:</b> Bỏ qua nhiệt lượng tích trữ khổng lồ trong lớp nước biển bề mặt sau cả ngày phơi nắng.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'opt',
        topicId: 116,
        subExam: 3,
        sourceTag: 'Physik-Wettbewerb — Kính Tiềm Vọng Gương Phẳng',
        promptHtml: 'Một kính tiềm vọng quan sát gồm hai gương phẳng <code>G₁</code> (ở đầu trên) và <code>G₂</code> (ở đầu dưới) đặt song song với nhau, mặt phản xạ quay vào nhau và cùng nghiêng góc <code>45°</code> so với trục ống thẳng đứng; tâm hai gương cách nhau theo phương thẳng đứng <code>H = 50.0 cm</code>. Một biển hiệu chữ <code>F</code> cao <code>12.0 cm</code> đặt thẳng đứng cách tâm gương trên <code>G₁</code> một khoảng ngang <code>d₁ = 120.0 cm</code>; mắt người quan sát đặt nhìn ngang cách tâm gương dưới <code>G₂</code> một khoảng <code>d₂ = 20.0 cm</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Tia sáng truyền ngang từ biển hiệu tới tâm gương trên <code>G₁</code> có góc tới bằng <code>45°</code>, phản xạ thẳng đứng xuống tâm <code>G₂</code> rồi ló ra theo phương ngang song song cùng chiều tia tới ban đầu.', isTrue: true },
          { html: 'Qua hai lần phản xạ liên tiếp trên hai gương phẳng nghiêng <code>45°</code>, ảnh ảo cuối cùng của chữ <code>F</code> mà mắt nhìn thấy bị lộn ngược đầu xuống dưới so với vật thật.', isTrue: false },
          { html: 'Ảnh ảo cuối cùng của biển hiệu nhìn qua gương dưới <code>G₂</code> nằm cách mắt người quan sát một khoảng bằng <code>190.0 cm</code>.', isTrue: true },
          { html: 'Chiều cao của ảnh ảo cuối cùng của chữ <code>F</code> tạo bởi gương dưới <code>G₂</code> nhỏ hơn <code>12.0 cm</code> vì ảnh nằm xa hơn vật.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Nguyên lý ghép hai gương phẳng song song trong kính tiềm vọng):</b> Với mỗi gương phẳng, ảnh ảo đối xứng với vật qua mặt gương (cùng kích thước, khoảng cách ảnh tới gương bằng khoảng cách vật tới gương).</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tại <code>G₁</code>, góc tới <code>i₁ = 45°</code> cho góc phản xạ <code>i′₁ = 45°</code> làm tia sáng bẻ góc <code>90°</code> hướng thẳng đứng xuống <code>G₂</code>; tại <code>G₂</code> song song với <code>G₁</code>, tia sáng lại bẻ góc <code>90°</code> trở về phương ngang cùng chiều tia tới.</li><li><b>b) [SAI]:</b> Tia xuất phát từ đỉnh trên của chữ <code>F</code> chạm <code>G₁</code> ở vị trí cao hơn tâm nên sau hai lần phản xạ trên cặp gương song song vẫn nằm ở phía trên tia xuất phát từ chân chữ <code>F</code> — ảnh ảo cuối cùng hoàn toàn <b>cùng chiều trên–dưới</b> với vật thật!</li><li><b>c) [ĐÚNG]:</b> Ảnh trung gian <code>F₁</code> qua <code>G₁</code> nằm thẳng đứng phía trên tâm <code>G₁</code> đoạn <code>d₁ = 120.0 cm</code>, tức cách tâm <code>G₂</code> đoạn <code>d₁ + H = 170.0 cm</code>; qua <code>G₂</code> ảnh cuối <code>F₂</code> nằm ngang phía trước <code>G₂</code> đoạn <code>170.0 cm</code>, cách mắt tổng cộng <code>d₁ + H + d₂ = 120.0 + 50.0 + 20.0 = <b>190.0 cm</b></code>.</li><li><b>d) [SAI]:</b> Gương phẳng luôn có độ phóng đại dài bằng <code>1</code> nên chiều cao thực của ảnh ảo <code>F₂</code> vẫn đúng bằng <code>12.0 cm</code> (chỉ có góc trông ảnh từ mắt nhỏ đi khi ảnh ở xa hơn!).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'thermo',
        topicId: 117,
        subExam: 1,
        sourceTag: 'IJSO Junior — Đồ Thị Nóng Chảy Thực Nghiệm',
        promptHtml: 'Một nhóm học sinh đun <code>m = 250 g</code> một chất rắn kết tinh tinh khiết trong bình thí nghiệm bằng bộ cấp nhiệt có công suất truyền nhiệt có ích không đổi <code>P = 150 W</code>. Đồ thị nhiệt độ theo thời gian <code>T(t)</code> gồm ba đoạn thẳng nối tiếp: từ <code>t = 0</code> đến <code>t = 2.0 phút</code> chất ở thể rắn tăng đều từ <code>35.0 °C</code> lên <code>65.0 °C</code>; từ <code>t = 2.0 phút</code> đến <code>t = 7.0 phút</code> đồ thị nằm ngang ở <code>65.0 °C</code>; từ <code>t = 7.0 phút</code> đến <code>t = 10.0 phút</code> toàn bộ chất ở thể lỏng tăng đều từ <code>65.0 °C</code> lên <code>95.0 °C</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Nhiệt độ nóng chảy của chất kết tinh này là <code>65.0 °C</code>, và tại thời điểm <code>t = 4.5 phút</code> trong bình tồn tại hỗn hợp gồm <code>125 g</code> chất rắn và <code>125 g</code> chất lỏng cùng ở <code>65.0 °C</code>.', isTrue: true },
          { html: 'Nhiệt dung riêng của chất đó ở pha rắn là <code>c<sub>r</sub> = 2400 J/(kg·K)</code>.', isTrue: true },
          { html: 'Nhiệt nóng chảy riêng của chất đó tính từ đồ thị là <code>λ = 252 kJ/kg</code>.', isTrue: false },
          { html: 'Nhiệt dung riêng của chất đó ở pha lỏng là <code>c<sub>l</sub> = 3600 J/(kg·K)</code>, lớn gấp <code>1.5</code> lần ở pha rắn nên đoạn đồ thị pha lỏng có độ dốc thoải hơn đoạn pha rắn.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Liên hệ độ dài các đoạn thời gian với nhiệt dung &amp; ẩn nhiệt chuyển pha):</b> Khối lượng mẫu chuẩn SI là <code>m = 0.250 kg</code>; mỗi phút bộ đun cấp nhiệt lượng có ích <code>150 W × 60 s = 9000 J = 9.0 kJ/phút</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Đoạn nằm ngang ở <code>65.0 °C</code> kéo dài từ <code>2.0 phút</code> đến <code>7.0 phút</code> (tổng <code>Δτ₂ = 5.0 phút</code>). Thời điểm <code>t = 4.5 phút</code> nằm đúng chính giữa đoạn nằm ngang (đã nóng chảy <code>2.5 / 5.0 = 50%</code>), nên có <code>125 g</code> rắn và <code>125 g</code> lỏng cùng ở <code>65.0 °C</code>.</li><li><b>b) [ĐÚNG]:</b> Trong <code>Δτ₁ = 2.0 phút</code> đầu, chất rắn thu <code>Q₁ = 2.0 × 9000 = 18000 J</code> để tăng <code>ΔT₁ = 30.0 K</code> ⇒ <code>c<sub>r</sub> = ' + F('18000', '0.250 × 30.0') + ' = <b>2400 J/(kg·K)</b></code>.</li><li><b>c) [SAI]:</b> Quá trình nóng chảy chỉ diễn ra trong khoảng <code>Δτ₂ = 7.0 − 2.0 = 5.0 phút</code> (chứ không phải <code>7.0 phút</code>!), thu <code>Q₂ = 5.0 × 9.0 = 45.0 kJ</code> ⇒ <code>λ = ' + F('45.0 kJ', '0.250 kg') + ' = <b>180 kJ/kg</b></code> (giá trị <code>252 kJ/kg</code> là bẫy thay nhầm mốc thời gian tích lũy <code>7.0 phút</code>!).</li><li><b>d) [ĐÚNG]:</b> Để cùng tăng <code>30.0 K</code>, pha lỏng cần <code>Δτ₃ = 10.0 − 7.0 = 3.0 phút = 1.5 Δτ₁</code>, suy ra <code>c<sub>l</sub> = 1.5 × 2400 = <b>3600 J/(kg·K)</b></code>.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 116,
        subExam: 2,
        sourceTag: 'IJSO Junior — Quang Kế Băng Dài',
        unit: 'cm',
        acceptedAnswers: ['45', '45.0', '45,0'],
        tolerance: { value: 45, relTol: 0.005, absTol: 0.2 },
        placeholder: 'Nhập khoảng cách từ đầu A đến màn (cm)...',
        promptHtml: 'Trên băng trắc quang thẳng dài <code>L = 120.0 cm</code>, tại đầu trái <code>A</code> gắn một cụm gồm <code>3</code> bóng đèn LED nhỏ sát nhau giống hệt nhau (mỗi bóng có cường độ sáng <code>I₀ = 3.0 cd</code>), còn tại đầu phải <code>B</code> gắn một đèn halogen điểm có cường độ sáng <code>I<sub>B</sub> = 25.0 cd</code>. Dịch chuyển màn trắc quang vết dầu vuông góc với trục <code>AB</code> trong khoảng giữa hai đầu tới vị trí cân bằng độ rọi hai mặt màn (<code>E<sub>A</sub> = E<sub>B</sub></code>). Tính khoảng cách từ đầu <code>A</code> đến màn khi đó (theo đơn vị <code>cm</code>).',
        explanationHtml: '<p><b>Bước 1 (Tính tổng cường độ sáng cụm nguồn tại A):</b> Ba bóng đèn LED nhỏ đặt sát nhau tại <code>A</code> tương đương một nguồn điểm có cường độ sáng tổng cộng <code>I<sub>A</sub> = 3 · I₀ = 3 × 3.0 = 9.0 cd</code>; nguồn tại <code>B</code> có <code>I<sub>B</sub> = 25.0 cd</code>.</p><p><b>Bước 2 (Thiết lập phương trình cân bằng độ rọi vuông góc):</b> Gọi <code>x</code> là khoảng cách từ <code>A</code> tới màn (<code>B</code> cách màn <code>L − x</code>). Từ <code>E<sub>A</sub> = E<sub>B</sub></code> ta có:</p><div class="math-block">' + F('I<sub>A</sub>', 'x²') + ' = ' + F('I<sub>B</sub>', '(L − x)²') + ' &nbsp;⇒&nbsp; ' + F('x', 'L − x') + ' = ' + F('√I<sub>A</sub>', '√I<sub>B</sub>') + ' = ' + F('√9.0', '√25.0') + ' = ' + F('3', '5') + '</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Từ <code>5x = 3(L − x) ⇔ 8x = 3L</code>:</p><div class="math-block">x = ' + F('3', '8') + ' × 120.0 cm = <b>45 cm</b></div><p><b>Bước 4 (Kiểm chứng độ rọi hai mặt &amp; Cảnh báo bẫy):</b> Khoảng cách tới <code>B</code> là <code>120.0 − 45.0 = 75.0 cm</code>; kiểm tra <code>E<sub>A</sub> = ' + F('9.0', '0.45²') + ' = 44.4 lux</code> và <code>E<sub>B</sub> = ' + F('25.0', '0.75²') + ' = 44.4 lux</code> (khớp 100%). <i>Bẫy cần tránh:</i> quên nhân <code>3</code> bóng ở <code>A</code> hoặc quên khai căn cường độ sáng!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 116,
        subExam: 4,
        sourceTag: 'Physik-Wettbewerb — Hệ Hai Kính Lọc Nối Tiếp',
        unit: 'W',
        acceptedAnswers: ['34', '34.0', '34,0'],
        tolerance: { value: 34, relTol: 0.005, absTol: 0.2 },
        placeholder: 'Nhập tổng công suất chùm sáng ló ra (W)...',
        promptHtml: 'Một chùm sáng tổng hợp chiếu vuông góc có tổng công suất <code>120.0 W</code> gồm ba thành phần đơn sắc có công suất bằng nhau: Đỏ <code>P<sub>Đ</sub> = 40.0 W</code>, Lục <code>P<sub>L</sub> = 40.0 W</code> và Lam <code>P<sub>B</sub> = 40.0 W</code>. Cho chùm sáng truyền lần lượt qua hai tấm kính lọc phẳng đặt song song nối tiếp (bỏ qua phản xạ qua lại giữa hai tấm): Tấm <code>1</code> cho <code>90.0%</code> Đỏ, <code>50.0%</code> Lục và <code>0%</code> Lam truyền qua; Tấm <code>2</code> cho <code>50.0%</code> Đỏ, <code>80.0%</code> Lục và <code>70.0%</code> Lam truyền qua. Tính tổng công suất chùm sáng ló ra sau Tấm <code>2</code> (theo đơn vị <code>W</code>).',
        explanationHtml: '<p><b>Bước 1 (Nguyên tắc nhân hệ số truyền qua độc lập trên từng bước sóng đơn sắc):</b> Kính lọc thụ động không đổi tần số ánh sáng, nên mỗi thành phần đơn sắc truyền qua hệ hai tấm nối tiếp có hệ số truyền tổng cộng bằng <b>tích</b> hai hệ số truyền <code>T = T₁ · T₂</code> của đúng màu đó!</p><p><b>Bước 2 (Tính công suất từng thành phần đơn sắc sau Tấm 1 và Tấm 2):</b></p><div class="math-block">P′<sub>Đ</sub> = 40.0 × 0.90 × 0.50 = 18.0 W; &nbsp;&nbsp; P′<sub>L</sub> = 40.0 × 0.50 × 0.80 = 16.0 W; &nbsp;&nbsp; P′<sub>B</sub> = 40.0 × 0 × 0.70 = 0 W</div><p><b>Bước 3 (Cộng công suất quang học của các thành phần ló ra):</b></p><div class="math-block">P<sub>ra</sub> = P′<sub>Đ</sub> + P′<sub>L</sub> + P′<sub>B</sub> = 18.0 + 16.0 + 0 = <b>34 W</b></div><p><b>Bước 4 (Kiểm chứng vật lí &amp; Cảnh báo bẫy):</b> Dù Tấm 2 cho tới <code>70.0%</code> ánh sáng Lam đi qua, nhưng vì Tấm 1 đã chặn sạch <code>100%</code> ánh sáng Lam nên không còn tia Lam nào tới được Tấm 2! <i>Bẫy sai lầm phổ biến:</i> lấy trung bình hiệu suất truyền của mỗi tấm riêng rẽ rồi nhân vào tổng <code>120 W</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 117,
        subExam: 3,
        sourceTag: 'Vanda & IJSO Junior — Sinh Nhiệt & Bay Hơi Mồ Hôi',
        unit: 'g',
        acceptedAnswers: ['140', '140.0', '140,0'],
        tolerance: { value: 140, relTol: 0.005, absTol: 0.5 },
        placeholder: 'Nhập tổng khối lượng mồ hôi tiết ra (g)...',
        promptHtml: 'Trong một bài chạy bộ đường dài, cơ thể một vận động viên thiếu niên khối lượng <code>M = 45.0 kg</code> (nhiệt dung riêng trung bình của cơ thể <code>c = 3500 J/(kg·K)</code>) sinh ra lượng nhiệt dư <code>Q<sub>dư</sub></code> đủ làm nhiệt độ toàn cơ thể tăng thêm <code>1.60 °C</code> nếu không được làm mát. Để giữ thân nhiệt ổn định không đổi nhờ bay hơi mồ hôi trên da (nhiệt hóa hơi riêng của mồ hôi ở nhiệt độ da là <code>L = 2.40 × 10⁶ J/kg</code>, biết chỉ có <code>75.0%</code> lượng mồ hôi tiết ra thực sự bay hơi trực tiếp lấy nhiệt từ cơ thể còn <code>25.0%</code> nhỏ giọt hoặc thấm vào áo), cơ thể cần tiết ra tổng cộng bao nhiêu <code>gam</code> mồ hôi?',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tính tổng nhiệt lượng dư cần giải phóng):</b> Khối lượng cơ thể <code>M = 45.0 kg</code>, <code>c = 3500 J/(kg·K)</code>, độ tăng nhiệt tương đương cần triệt tiêu <code>Δt = 1.60 K</code>:</p><div class="math-block">Q<sub>dư</sub> = M · c · Δt = 45.0 × 3500 × 1.60 = 252000 J</div><p><b>Bước 2 (Thiết lập cân bằng nhiệt bay hơi có hiệu suất làm mát 75.0%):</b> Gọi tổng khối lượng mồ hôi cơ thể tiết ra là <code>m</code>; khối lượng mồ hôi thực sự hóa hơi trên mặt da là <code>m<sub>bh</sub> = 0.75 · m</code> thu nhiệt lượng <code>Q<sub>thu</sub> = m<sub>bh</sub> · L = 0.75 · m · L</code>.</p><p><b>Bước 3 (Giải tìm tổng khối lượng mồ hôi m &amp; Đổi sang gam):</b> Từ <code>0.75 · m · L = Q<sub>dư</sub></code>:</p><div class="math-block">m = ' + F('Q<sub>dư</sub>', '0.75 · L') + ' = ' + F('252000', '0.75 × 2.40 × 10⁶') + ' = ' + F('252000', '1.80 × 10⁶') + ' = 0.140 kg = <b>140 g</b></div><p><b>Bước 4 (Kiểm chứng khối lượng bay hơi thực &amp; Cảnh báo bẫy):</b> Trong <code>140 g</code> mồ hôi tiết ra có <code>0.75 × 140 = 105 g</code> bay hơi trực tiếp trên da, lấy đi <code>0.105 × 2.40 × 10⁶ = 252 kJ</code> (khớp tuyệt đối). <i>Bẫy cần tránh:</i> quên chia cho hiệu suất bay hơi <code>0.75</code> (trả lời nhầm <code>105 g</code>) hoặc nhân nhầm với <code>0.75</code>!</p>'
      }
    ]
  };

  const setTeenL2A = {
    id: 'phys_exam_teen_l2a',
    _extTag: EXT_MARKER,
    level: 2,
    sourceBadge: 'Chuyên KHTN/ĐHSP • Maxwell Nga',
    title: 'Đề Thi Số 0 (Cấp 2): Cực Trị Cơ Học Chuyên Lý & Thực Nghiệm Nhiệt Lượng Kế – Rót Ca Lặp – Bơm Nhiệt (Chuyên KHTN/ĐHSP • Maxwell Nga)',
    subtitle: 'Góc ma sát tối ưu trên mặt ngang và dốc nghiêng, véc-tơ vận tốc tương đối đón đầu ngắn nhất, đòn bẩy nghiêng cực tiểu lực, dãy truy hồi rót nước lặp và chu trình bơm nhiệt COP.',
    description: 'Đề thi Tuyển sinh vào Lớp 10 Chuyên Vật Lí (KHTN, ĐHSP, PTNK) và Olympiad Maxwell (Nga – Khối 8–9), tập trung vào kỹ thuật cực trị cơ học không dùng đạo hàm và bài toán thực nghiệm nhiệt lượng kế nhiều bước.',
    durationMinutes: 60,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 216,
        subExam: 1,
        sourceTag: 'Chuyên KHTN & Olympiad Maxwell Nga',
        promptHtml: 'Kéo một kiện máy khối lượng <code>m = 20.0 kg</code> trượt thẳng đều trên sàn ngang có hệ số ma sát trượt <code>μ = 0.75</code> (lấy <code>g = 10 m/s²</code>) bằng sợi dây hợp với phương ngang góc nâng <code>φ</code> tối ưu sao cho độ lớn lực kéo đạt giá trị nhỏ nhất <code>F<sub>min</sub></code>. Ngay ở chế độ kéo tối ưu <code>F = F<sub>min</sub></code> đó, cặp giá trị <code>(F<sub>min</sub>, N)</code> với <code>N</code> là áp lực vuông góc giữa kiện máy và mặt sàn bằng:',
        options: [
          { key: 'A', html: '<code>F<sub>min</sub> = 150 N</code> và <code>N = 200 N</code>' },
          { key: 'B', html: '<code>F<sub>min</sub> = 120 N</code> và <code>N = 128 N</code>' },
          { key: 'C', html: '<code>F<sub>min</sub> = 120 N</code> và <code>N = 200 N</code>' },
          { key: 'D', html: '<code>F<sub>min</sub> = 96 N</code> và <code>N = 128 N</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Thiết lập góc ma sát tối ưu &amp; Phản lực pháp tuyến tương ứng):</b> Từ <code>F(cos φ + μ sin φ) = μmg</code> với <code>mg = 200 N</code> và <code>μ = 0.75 = ' + F('3', '4') + '</code>, theo bất đẳng thức Bunyakovsky mẫu số đạt cực đại <code>√(1 + μ²) = 1.25 = ' + F('5', '4') + '</code> khi <code>tan φ = ' + F('3', '4') + '</code> (tức <code>sin φ = 0.60, cos φ = 0.80</code>):</p><div class="math-block">F<sub>min</sub> = ' + F('0.75 × 200', '1.25') + ' = <b>120 N</b>; &nbsp;&nbsp; N = mg − F<sub>min</sub> sin φ = 200 − 120 × 0.60 = 200 − 72 = <b>128 N</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Ứng với kéo nằm ngang <code>φ = 0°</code> (<code>F = μmg = 150 N</code>), chưa khai thác thành phần nâng giảm ma sát.</li><li><b>Phương án B [ĐÚNG]:</b> Kiểm tra lại phương ngang: <code>F<sub>min</sub> cos φ = 120 × 0.80 = 96 N</code> bằng khít <code>μN = 0.75 × 128 = 96 N</code>!</li><li><b>Phương án C [SAI]:</b> Tính đúng <code>F<sub>min</sub> = 120 N</code> nhưng quên trừ thành phần nâng thẳng đứng <code>F<sub>min</sub> sin φ = 72 N</code> khỏi trọng lượng khi tìm <code>N</code>.</li><li><b>Phương án D [SAI]:</b> Lấy nhầm hình chiếu ngang <code>F<sub>min</sub> cos φ = 96 N</code> làm độ lớn lực kéo toàn phần <code>F<sub>min</sub></code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 216,
        subExam: 2,
        sourceTag: 'Chuyên ĐHSP & Tuyển Tập Kvant',
        promptHtml: 'Tại thời điểm <code>t = 0</code>, một tàu hàng đi qua mốc <code>A</code> và chạy thẳng đều dọc theo tia <code>Ax</code> với tốc độ <code>v₁ = 15.0 m/s</code>. Cùng lúc <code>t = 0</code>, một ca-nô cứu hộ xuất phát từ đảo <code>B</code> cách <code>A</code> một khoảng <code>AB = 480 m</code> sao cho góc <code>∠xAB = 37°</code> (lấy <code>sin 37° = 0.60, cos 37° = 0.80</code>) và chạy thẳng đều để đón gặp tàu hàng trên tia <code>Ax</code>. Tốc độ nhỏ nhất <code>v<sub>2,min</sub></code> mà ca-nô cần có và thời gian <code>t</code> đi tới điểm gặp ứng với tốc độ nhỏ nhất đó lần lượt là:',
        options: [
          { key: 'A', html: '<code>v<sub>2,min</sub> = 12.0 m/s</code> và <code>t = 30 s</code>' },
          { key: 'B', html: '<code>v<sub>2,min</sub> = 9.0 m/s</code> và <code>t = 32 s</code>' },
          { key: 'C', html: '<code>v<sub>2,min</sub> = 15.0 m/s</code> và <code>t = 40 s</code>' },
          { key: 'D', html: '<code>v<sub>2,min</sub> = 9.0 m/s</code> và <code>t = 40 s</code>' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phương pháp tam giác véc-tơ vận tốc trong hệ quy chiếu gắn với tàu hàng):</b> Để hai tàu gặp nhau khi xuất phát đồng thời từ <code>A</code> và <code>B</code>, véc-tơ vận tốc tương đối <code>' + VEC('v') + '₂₁ = ' + VEC('v') + '₂ − ' + VEC('v') + '₁</code> bắt buộc phải hướng thẳng từ <code>B</code> về <code>A</code> (hợp với <code>−' + VEC('v') + '₁</code> góc <code>37°</code>). Trong tam giác véc-tơ <code>' + VEC('v') + '₂ = ' + VEC('v') + '₁ + ' + VEC('v') + '₂₁</code>, độ dài <code>v₂</code> ngắn nhất chính là đường vuông góc hạ từ mút <code>' + VEC('v') + '₁</code> xuống đường thẳng chứa phương <code>BA</code>:</p><div class="math-block">v<sub>2,min</sub> = v₁ · sin 37° = 15.0 × 0.60 = <b>9.0 m/s</b>; &nbsp;&nbsp; v₂₁ = v₁ · cos 37° = 15.0 × 0.80 = 12.0 m/s &nbsp;⇒&nbsp; t = ' + F('AB', 'v₂₁') + ' = ' + F('480', '12.0') + ' = <b>40 s</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Hoán vị nhầm <code>sin 37°</code> và <code>cos 37°</code> (lấy <code>v₁ cos 37° = 12.0 m/s</code> làm tốc độ nhỏ nhất).</li><li><b>Phương án B [SAI]:</b> Tính đúng <code>v<sub>2,min</sub> = 9.0 m/s</code> nhưng lấy nhầm <code>t = ' + F('480', '15.0') + ' = 32 s</code> thay vì chia cho vận tốc tương đối <code>v₂₁ = 12.0 m/s</code>.</li><li><b>Phương án C [SAI]:</b> Ngộ nhận vận tốc đón đầu phải bằng ít nhất tốc độ của mục tiêu <code>v₁ = 15.0 m/s</code>.</li><li><b>Phương án D [ĐÚNG]:</b> Ca-nô chỉ cần chạy vuông góc với <code>AB</code> ở tốc độ <code>9.0 m/s</code> (đi quãng đường <code>360 m</code>) trong <code>40 s</code> để đón đúng tàu hàng tại điểm cách <code>A</code> đoạn <code>600 m</code>!</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'thermo',
        topicId: 217,
        subExam: 4,
        sourceTag: 'Maxwell Nga & EOES Châu Âu — Bơm Nhiệt COP',
        promptHtml: 'Giữa mùa đông lạnh, căn phòng ấm bị thất thoát nhiệt qua tường và cửa sổ ra môi trường ngoài với công suất không đổi <code>P<sub>mất</sub> = 5.40 kW</code>. Gia đình thay lò sưởi dây điện trở thuần (biến đổi <code>100%</code> điện năng thành nhiệt năng) bằng máy điều hòa hai chiều chế độ sưởi ấm (bơm nhiệt — heat pump) có hệ số hiệu quả sưởi <code>COP = Q<sub>nóng</sub> / A<sub>điện</sub> = 4.50</code> để giữ nhiệt độ phòng không đổi suốt <code>10.0 giờ</code>. Lượng điện năng tiết kiệm được trong <code>10.0 giờ</code> và công suất nhiệt mà dàn ngoài của bơm nhiệt đã hút từ không khí lạnh ngoài trời lần lượt là:',
        options: [
          { key: 'A', html: 'Tiết kiệm <code>42.0 kWh</code> điện năng; dàn ngoài hút nhiệt từ ngoài trời với công suất <code>4.20 kW</code>.' },
          { key: 'B', html: 'Tiết kiệm <code>42.0 kWh</code> điện năng; dàn ngoài hút nhiệt từ ngoài trời với công suất <code>5.40 kW</code>.' },
          { key: 'C', html: 'Tiết kiệm <code>12.0 kWh</code> điện năng; dàn ngoài hút nhiệt từ ngoài trời với công suất <code>4.20 kW</code>.' },
          { key: 'D', html: 'Không tiết kiệm được điện năng (<code>0 kWh</code>) vì hệ số <code>COP &gt; 1</code> trái với định luật bảo toàn năng lượng.' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Nguyên lý I Nhiệt động lực học cho chu trình bơm nhiệt ngược):</b> Để giữ nhiệt độ phòng ổn định, công suất cấp nhiệt vào phòng phải bù khít thất thoát: <code>P<sub>nóng</sub> = P<sub>mất</sub> = 5.40 kW</code>. Lò sưởi điện trở thuần cần <code>P<sub>đ1</sub> = 5.40 kW</code> (<code>54.0 kWh</code> trong <code>10.0 giờ</code>), còn máy bơm nhiệt chỉ tiêu thụ điện <code>P<sub>đ2</sub> = ' + F('P<sub>nóng</sub>', 'COP') + ' = ' + F('5.40', '4.50') + ' = 1.20 kW</code> (<code>12.0 kWh</code> trong <code>10.0 giờ</code>):</p><div class="math-block">ΔE<sub>tiết kiệm</sub> = 54.0 − 12.0 = <b>42.0 kWh</b>; &nbsp;&nbsp; P<sub>hút ngoài trời</sub> = P<sub>nóng</sub> − P<sub>đ2</sub> = 5.40 − 1.20 = <b>4.20 kW</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Bơm nhiệt dùng <code>1.20 kW</code> công máy nén để "vận chuyển" thêm <code>4.20 kW</code> nhiệt từ khí lạnh ngoài trời vào phòng, tổng nhả vào phòng <code>5.40 kW</code>.</li><li><b>Phương án B [SAI]:</b> Quên trừ phần công suất điện máy nén <code>1.20 kW</code> đã chuyển thành nội năng dòng môi chất đi vào phòng.</li><li><b>Phương án C [SAI]:</b> Nhầm lượng điện máy bơm nhiệt <i>tiêu thụ</i> (<code>12.0 kWh</code>) với lượng điện <i>tiết kiệm được</i> (<code>42.0 kWh</code>).</li><li><b>Phương án D [SAI]:</b> Nhầm lẫn hệ số hiệu quả bơm nhiệt <code>COP</code> (luôn lớn hơn <code>1</code>) với hiệu suất động cơ nhiệt <code>η &lt; 1</code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 216,
        subExam: 3,
        sourceTag: 'Chuyên KHTN & PTNK — Cực Trị Trên Mặt Nghiêng',
        promptHtml: 'Đặt một khối kim loại nặng <code>m = 15.0 kg</code> trên mặt phẳng nghiêng cố định hợp với phương ngang góc <code>α = 37°</code> (lấy <code>sin 37° = 0.60, cos 37° = 0.80, g = 10 m/s²</code>). Biết hệ số ma sát nghỉ cực đại bằng hệ số ma sát trượt giữa khối kim loại và mặt nghiêng là <code>μ = 0.75</code>. Tác dụng lực kéo <code>F</code> nằm trong mặt phẳng thẳng đứng chứa đường dốc chính, hướng chếch lên trên và hợp với mặt phẳng nghiêng góc nâng <code>β</code> (<code>0° ≤ β ≤ 53°</code>) để đưa vật chuyển động thẳng đều đi lên. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi chưa tác dụng lực kéo (<code>F = 0</code>), thành phần trọng lực kéo xuống dọc dốc bằng đúng giới hạn ma sát nghỉ cực đại <code>90.0 N</code> nên khối kim loại tự đứng yên ở ngưỡng giới hạn trượt.', isTrue: true },
          { html: 'Nếu kéo dọc song song với mặt phẳng nghiêng (<code>β = 0°</code>), lực kéo cần thiết để khối kim loại trượt thẳng đều đi lên là <code>F₀ = 180.0 N</code>.', isTrue: true },
          { html: 'Độ lớn lực nhỏ nhất để đưa khối kim loại đi lên đều là <code>150.0 N</code> (tương ứng nhấc thẳng đứng vật rời khỏi mặt nghiêng).', isTrue: false },
          { html: 'Khi chọn góc kéo tối ưu <code>β = 37°</code> chếch lên so với mặt phẳng nghiêng (<code>tan β = μ</code>), lực kéo trượt đều đi lên đạt cực tiểu <code>F<sub>min</sub> = 144.0 N</code> và áp lực của vật lên mặt dốc khi đó là <code>N = 33.6 N</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Biểu thức tổng quát lực kéo đi lên dốc nghiêng theo góc β):</b> Với <code>mg = 150.0 N</code>, chiếu lên phương dọc dốc và vuông góc mặt dốc: <code>F cos β = mg sin α + μN</code> và <code>N = mg cos α − F sin β ≥ 0</code>, suy ra <code>F(cos β + μ sin β) = mg(sin α + μ cos α)</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi <code>F = 0</code>, <code>P<sub>∥</sub> = 150 × 0.60 = 90.0 N</code> và <code>F<sub>msn,max</sub> = 0.75 × (150 × 0.80) = 90.0 N</code> (do <code>tan 37° = 0.75 = μ</code>), vật tự khóa đứng yên.</li><li><b>b) [ĐÚNG]:</b> Khi kéo đi lên với <code>β = 0°</code>, ma sát đổi chiều hướng xuống cản chuyển động nên <code>F₀ = mg sin 37° + μmg cos 37° = 90.0 + 90.0 = <b>180.0 N</b></code>.</li><li><b>c) [SAI]:</b> Tuy nhấc thẳng đứng (<code>β = 53°</code>, <code>N = 0</code>) chỉ tốn <code>mg = 150.0 N &lt; 180.0 N</code>, nhưng đó vẫn <b>chưa phải</b> giá trị nhỏ nhất vì tại góc ma sát <code>β = 37°</code> lực kéo còn giảm xuống <code>144.0 N &lt; 150.0 N</code>!</li><li><b>d) [ĐÚNG]:</b> Cực đại của <code>cos β + 0.75 sin β</code> bằng <code>√(1 + 0.75²) = 1.25</code> đạt tại <code>tan β = 0.75 ⇒ β = 37°</code>, cho <code>F<sub>min</sub> = ' + F('180.0', '1.25') + ' = <b>144.0 N</b></code>; kiểm tra áp lực <code>N = 150 × 0.80 − 144.0 × 0.60 = 120.0 − 86.4 = <b>33.6 N &gt; 0</b></code> (hoàn toàn hợp lệ!).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'thermo',
        topicId: 217,
        subExam: 2,
        sourceTag: 'Chuyên ĐHSP & Vseros 8 — Rót Muôi Lặp Nhiệt Lượng Kế',
        promptHtml: 'Một bình nhiệt lượng kế cách nhiệt với môi trường ngoài (vỏ trong của bình có nhiệt dung <code>C<sub>b</sub></code> không đổi) ban đầu chứa ổn định <code>m₀ = 300 g</code> nước lạnh ở <code>t₀ = 20.0 °C</code> (nhiệt dung riêng của nước <code>c = 4200 J/(kg·K)</code>). Học sinh dùng muôi rót liên tiếp từng phần nước nóng giống nhau (mỗi muôi chứa <code>Δm = 100 g</code> nước ở <code>t<sub>n</sub> = 80.0 °C</code>) vào nhiệt lượng kế. Ngay sau khi rót muôi thứ nhất và khuấy tới cân bằng nhiệt, nhiệt kế chỉ <code>t₁ = 32.0 °C</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Nhiệt dung của vỏ nhiệt lượng kế là <code>C<sub>b</sub> = 420 J/K</code> (tương đương nhiệt dung của <code>100 g</code> nước).', isTrue: true },
          { html: 'Nếu bỏ qua nhiệt dung của vỏ nhiệt lượng kế (<code>C<sub>b</sub> = 0</code>) thì nhiệt độ cân bằng sau muôi thứ nhất vẫn bằng <code>32.0 °C</code>.', isTrue: false },
          { html: 'Sau khi rót tiếp muôi thứ hai (<code>100 g</code> nước ở <code>80.0 °C</code>) vào bình, nhiệt độ cân bằng mới của hệ đạt đúng <code>t₂ = 40.0 °C</code>.', isTrue: true },
          { html: 'Giả sử dung tích bình đủ lớn, để nhiệt độ cân bằng trong bình đạt tới <code>65.0 °C</code> thì cần rót tổng cộng <code>12</code> muôi nước nóng <code>80.0 °C</code> kể từ đầu.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Phương pháp quy đổi đương lượng nước m<sub>q</sub> = C<sub>b</sub> / c):</b> Quy đổi vỏ bình thành khối lượng nước tương đương <code>m<sub>q</sub></code> ban đầu cùng ở <code>20.0 °C</code>. Sau khi rót <code>k</code> muôi nước nóng (tổng khối lượng nóng <code>k · Δm</code> ở <code>80.0 °C</code>), phương trình cân bằng nhiệt tổng quát tính từ trạng thái đầu là <code>(m₀ + m<sub>q</sub>)(t<sub>k</sub> − 20.0) = (k · Δm)(80.0 − t<sub>k</sub>)</code>.</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thay <code>k = 1, t₁ = 32.0 °C</code>: <code>(300 + m<sub>q</sub>) × 12.0 = 100 × 48.0 = 4800 ⇒ m<sub>q</sub> = 100 g = 0.100 kg</code> ⇒ <code>C<sub>b</sub> = 0.100 × 4200 = <b>420 J/K</b></code>.</li><li><b>b) [SAI]:</b> Nếu <code>C<sub>b</sub> = 0</code> (<code>m<sub>q</sub> = 0</code>), nhiệt độ cân bằng sau muôi thứ nhất phải cao hơn và bằng <code>' + F('300 × 20.0 + 100 × 80.0', '400') + ' = <b>35.0 °C</b> ≠ 32.0 °C</code>!</li><li><b>c) [ĐÚNG]:</b> Với <code>m₀ + m<sub>q</sub> = 400 g</code>, công thức nhiệt độ sau <code>k</code> muôi là <code>t<sub>k</sub> = ' + F('400 × 20.0 + 100k × 80.0', '400 + 100k') + ' = ' + F('80 + 80k', '4 + k') + '</code>. Thay <code>k = 2</code> được <code>t₂ = ' + F('240', '6') + ' = <b>40.0 °C</b></code>.</li><li><b>d) [ĐÚNG]:</b> Giải <code>' + F('80 + 80k', '4 + k') + ' = 65.0 ⇔ 80 + 80k = 260 + 65k ⇔ 15k = 180 ⇒ k = <b>12</b></code> muôi.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 216,
        subExam: 4,
        sourceTag: 'Chuyên KHTN & Maxwell — Đòn Bẩy Nghiêng Cực Tiểu Lực',
        unit: 'N',
        acceptedAnswers: ['160', '160.0', '160,0'],
        tolerance: { value: 160, relTol: 0.005, absTol: 0.5 },
        placeholder: 'Nhập lực kéo nhỏ nhất F_min tại B (N)...',
        promptHtml: 'Một thanh cứng đồng chất tiết diện đều <code>AB</code> dài <code>L = 3.00 m</code>, khối lượng <code>M = 16.0 kg</code> có đầu dưới <code>A</code> gắn với khớp bản lề cố định quay tự do không ma sát. Tại điểm <code>C</code> trên thanh cách <code>A</code> một đoạn <code>AC = 1.20 m</code> có treo thẳng đứng một vật nặng <code>m = 30.0 kg</code> (lấy <code>g = 10 m/s²</code>). Người ta tác dụng một lực kéo <code>F</code> vào đầu mút <code>B</code> để giữ thanh <code>AB</code> đứng yên nằm nghiêng hợp với phương ngang một góc <code>α = 37°</code> (lấy <code>cos 37° = 0.80, sin 37° = 0.60</code>). Tính độ lớn <b>nhỏ nhất</b> <code>F<sub>min</sub></code> của lực kéo đặt tại <code>B</code> để giữ thanh cân bằng (theo đơn vị <code>N</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Xác định cánh tay đòn của các trọng lực quanh trục A):</b> Trọng lượng bản thân thanh <code>Mg = 160 N</code> đặt tại trung điểm cách <code>A</code> đoạn <code>1.50 m</code> có cánh tay đòn ngang <code>d₁ = 1.50 · cos 37° = 1.20 m</code>; trọng lượng vật treo <code>mg = 300 N</code> tại <code>C</code> có cánh tay đòn ngang <code>d₂ = 1.20 · cos 37° = 0.96 m</code>.</p><p><b>Bước 2 (Quy tắc mômen lực &amp; Tối ưu hóa hướng kéo tại B):</b> Gọi <code>θ</code> là góc hợp bởi lực <code>F</code> và thanh <code>AB</code> thì cánh tay đòn của <code>F</code> đối với <code>A</code> là <code>d<sub>F</sub> = L · sin θ ≤ L</code>. Phương trình cân bằng mômen quanh <code>A</code>:</p><div class="math-block">F · L · sin θ = Mg · (' + F('L', '2') + ' cos 37°) + mg · (AC · cos 37°)</div><p>Để <code>F</code> nhỏ nhất thì cánh tay đòn <code>L sin θ</code> phải lớn nhất bằng cả chiều dài thanh <code>L = 3.00 m</code> (tức kéo <b>vuông góc với thanh AB</b>, <code>θ = 90°</code>!).</p><p><b>Bước 3 (Thay số tường minh):</b> Tổng mômen cản của hai trọng lực là <code>160 × 1.20 + 300 × 0.96 = 192 + 288 = 480 N·m</code>:</p><div class="math-block">F<sub>min</sub> = ' + F('480 N·m', '3.00 m') + ' = <b>160 N</b></div><p><b>Bước 4 (Đối chiếu với trường hợp kéo thẳng đứng &amp; Cảnh báo bẫy):</b> Nếu kéo thẳng đứng lên trên (<code>θ = 53°</code>, cánh tay đòn chỉ là <code>L cos 37° = 2.40 m</code>) thì phải tốn lực <code>' + F('480', '2.40') + ' = 200 N &gt; 160 N</code>! <i>Bẫy kinh điển:</i> mặc định kéo thẳng đứng làm giản ước mất thừa số <code>cos 37° = 0.80</code> ra đáp số sai <code>200 N</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 217,
        subExam: 1,
        sourceTag: 'Olympiad Maxwell Nga — Truy Hồi Rót Nước 2 Chu Kỳ',
        unit: '°C',
        acceptedAnswers: ['16', '16.0', '16,0'],
        tolerance: { value: 16, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập hiệu nhiệt độ sau 2 chu kỳ (°C)...',
        promptHtml: 'Hai bình cách nhiệt lý tưởng ban đầu chứa cùng khối lượng nước <code>M = 1.50 kg</code>: Bình <code>1</code> ở <code>t₁ = 18.0 °C</code> và Bình <code>2</code> ở <code>t₂ = 82.0 °C</code>. Định nghĩa <b>một chu kỳ trao đổi</b> gồm hai lượt liên tiếp: múc một ca nước <code>m = 0.50 kg</code> từ Bình <code>2</code> đổ sang Bình <code>1</code> đợi cân bằng nhiệt, rồi múc trả lại đúng <code>m = 0.50 kg</code> nước từ Bình <code>1</code> về Bình <code>2</code> đợi cân bằng nhiệt. Sau khi thực hiện liên tiếp <b>2 chu kỳ trao đổi</b> hoàn chỉnh (tổng cộng <code>4</code> lượt múc), hiệu nhiệt độ <code>(t″₂ − t″₁)</code> giữa hai bình bằng bao nhiêu <code>°C</code>?',
        explanationHtml: '<p><b>Bước 1 (Thiết lập hệ số thu hẹp hiệu nhiệt độ sau mỗi chu kỳ):</b> Hiệu nhiệt độ ban đầu giữa hai bình là <code>Δt₀ = t₂ − t₁ = 82.0 − 18.0 = 64.0 °C</code>. Sau một chu kỳ gồm rót <code>m</code> từ Bình 2 sang Bình 1 (<code>t′₁ = ' + F('Mt₁ + mt₂', 'M + m') + '</code>) rồi rót trả <code>m</code> về Bình 2 đang còn <code>M − m</code> (<code>t′₂ = ' + F('(M − m)t₂ + mt′₁', 'M') + '</code>), hiệu nhiệt độ giảm theo cấp số nhân với công bội:</p><div class="math-block">q = ' + F('t′₂ − t′₁', 't₂ − t₁') + ' = ' + F('M − m', 'M + m') + ' = ' + F('1.50 − 0.50', '1.50 + 0.50') + ' = ' + F('1.00', '2.00') + ' = 0.50</div><p><b>Bước 2 (Áp dụng truy hồi cho n = 2 chu kỳ trao đổi liên tiếp):</b> Vì sau chu kỳ 1 khối lượng nước mỗi bình lại trở về đúng bằng <code>M = 1.50 kg</code>, nên chu kỳ 2 lặp lại y hệt tỉ số <code>q = 0.50</code>:</p><div class="math-block">Δt₂ = t″₂ − t″₁ = q² · Δt₀</div><p><b>Bước 3 (Thay số tường minh):</b></p><div class="math-block">t″₂ − t″₁ = (0.50)² × 64.0 °C = 0.25 × 64.0 = <b>16 °C</b></div><p><b>Bước 4 (Kiểm chứng trực tiếp từng lượt rót &amp; Cảnh báo bẫy):</b> Chu kỳ 1: <code>t′₁ = 34.0 °C, t′₂ = 66.0 °C</code> (<code>Δt₁ = 32.0 °C</code>); Chu kỳ 2: <code>t″₁ = ' + F('1.5 × 34 + 0.5 × 66', '2.0') + ' = 42.0 °C</code>, <code>t″₂ = ' + F('1.0 × 66 + 0.5 × 42', '1.5') + ' = 58.0 °C</code> ⇒ <code>58.0 − 42.0 = 16.0 °C</code> (khớp 100%!). <i>Bẫy cần tránh:</i> dừng lại sau 1 chu kỳ (ra <code>32 °C</code>)!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 216,
        subExam: 2,
        sourceTag: 'Chuyên ĐHSP — Khoảng Cách Ngắn Nhất Hai Tàu',
        unit: 'km',
        acceptedAnswers: ['7', '7.0', '7,0'],
        tolerance: { value: 7, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập khoảng cách ngắn nhất d_min (km)...',
        promptHtml: 'Tại thời điểm <code>t = 0</code>, tàu <code>A</code> đang ở phía Tây ngã tư luồng hàng hải <code>O</code> một khoảng <code>OA = 25.0 km</code> và chạy thẳng đều về hướng Đông (đi qua <code>O</code>) với tốc độ <code>v₁ = 20.0 km/h</code>; cùng lúc đó tàu <code>B</code> đang ở phía Nam <code>O</code> một khoảng <code>OB = 10.0 km</code> và chạy thẳng đều về hướng Bắc (đi qua <code>O</code>, vuông góc với luồng tàu <code>A</code>) với tốc độ <code>v₂ = 15.0 km/h</code>. Tính khoảng cách ngắn nhất <code>d<sub>min</sub></code> giữa hai tàu trong suốt hành trình (theo đơn vị <code>km</code>).',
        explanationHtml: '<p><b>Bước 1 (Thiết lập tọa độ Đề-các hoặc chuyển sang hệ quy chiếu gắn với tàu A):</b> Chọn gốc <code>O(0, 0)</code>, trục <code>Ox</code> hướng Đông, <code>Oy</code> hướng Bắc. Lúc <code>t = 0</code>, <code>A₀(−25, 0)</code> và <code>B₀(0, −10)</code> nên véc-tơ vị trí tương đối đầu là <code>' + VEC('r') + '₀ = (25, −10) km</code>. Vận tốc của <code>B</code> đối với <code>A</code> là <code>' + VEC('v') + '<sub>BA</sub> = (−20, +15) km/h</code> có độ lớn <code>v<sub>BA</sub> = √(20² + 15²) = 25.0 km/h</code>.</p><p><b>Bước 2 (Biểu thức bình phương khoảng cách hoặc khoảng cách hạ vuông góc):</b> Theo thời gian <code>t</code> (giờ), <code>d²(t) = (20t − 25)² + (15t − 10)² = 625t² − 1300t + 725 = (25t − 26)² + 49</code>.</p><p><b>Bước 3 (Xác định giá trị cực tiểu d<sub>min</sub> tại t &gt; 0):</b> Biểu thức bình phương <code>(25t − 26)² ≥ 0</code> đạt bằng <code>0</code> tại thời điểm <code>t* = ' + F('26', '25') + ' = 1.04 giờ &gt; 0</code>:</p><div class="math-block">d<sub>min</sub> = √49 = <b>7 km</b></div><p><b>Bước 4 (Kiểm chứng bằng tích có hướng hình học &amp; Cảnh báo bẫy):</b> Độ dài đường cao hạ từ <code>A₀</code> xuống đường thẳng quỹ đạo tương đối đi qua <code>B₀</code> là <code>d<sub>min</sub> = ' + F('|25 × 15 − (−10) × (−20)|', '25') + ' = ' + F('|375 − 200|', '25') + ' = ' + F('175', '25') + ' = 7.0 km</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> cộng nhầm <code>375 + 200 = 575</code> do sai dấu tọa độ ban đầu của hai tàu!</p>'
      }
    ]
  };

  const setTeenL2B = {
    id: 'phys_exam_teen_l2b',
    _extTag: EXT_MARKER,
    level: 2,
    sourceBadge: 'IJSO Quốc Tế • SJPO • Vào 10 Chuyên Lý',
    title: 'Đề Thi Số 0 (Cấp 2): Mạng Thang Điện Trở – Đèn Phi Tuyến I(U) & Lưỡng Chất Phẳng – Hệ Thấu Kính Ghép Sát (IJSO Quốc Tế • SJPO • Vào 10 Chuyên Lý)',
    subtitle: 'Vòng dây tròn trượt tiếp điểm, mạng thang nhị phân R–2R, hai đèn dây tóc phi tuyến, vận tốc ảnh biểu kiến hai chiều cá–chim, bản mặt song song và phương pháp Bessel.',
    description: 'Đề thi Olympiad Khoa học Trẻ Quốc tế (IJSO), Singapore Junior Physics Olympiad (SJPO) và Tuyển sinh Lớp 10 Chuyên Vật Lí, xoáy sâu vào mạch điện trở cấu trúc phức – phi tuyến và quang hình học khúc xạ – hệ thấu kính mỏng.',
    durationMinutes: 60,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 218,
        subExam: 4,
        sourceTag: 'SJPO & Vào 10 Chuyên Lý — Vòng Tròn Điện Trở',
        promptHtml: 'Một sợi dây điện trở đồng chất tiết diện đều có tổng điện trở <code>R₀ = 36.0 Ω</code> được hàn khép kín thành một vòng tròn tâm <code>O</code>. Giữ cố định đầu dây nguồn tại chốt <code>A</code> và cho đầu dây nguồn kia trượt tới chốt <code>B</code> trên vòng tròn sao cho góc nhỏ hơn ở tâm <code>∠AOB = α</code> (<code>0° &lt; α ≤ 180°</code>), nguồn duy trì hiệu điện thế không đổi <code>U = 18.0 V</code> giữa <code>A</code> và <code>B</code>. Nhận định nào dưới đây là <b>đúng</b>?',
        options: [
          { key: 'A', html: 'Điện trở tương đương <code>R<sub>AB</sub></code> đạt cực đại bằng <code>18.0 Ω</code> khi <code>A</code> và <code>B</code> đối xứng qua tâm (<code>α = 180°</code>).' },
          { key: 'B', html: 'Công suất tỏa nhiệt của toàn vòng dây đạt giá trị lớn nhất khi <code>α = 180°</code> và bằng <code>36.0 W</code>.' },
          { key: 'C', html: 'Khi <code>α = 60°</code> thì <code>R<sub>AB</sub> = 5.0 Ω</code>; còn giá trị lớn nhất của <code>R<sub>AB</sub></code> trên toàn vòng tròn bằng <code>9.0 Ω</code> (đạt tại <code>α = 180°</code>).' },
          { key: 'D', html: 'Khi <code>α = 120°</code> thì điện trở tương đương của vòng tròn bằng <code>R<sub>AB</sub> = 6.0 Ω</code>.' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Thiết lập hàm điện trở hai cung tròn mắc song song):</b> Đặt tỉ phần cung ngắn <code>x = ' + F('α', '360°') + '</code> (<code>0 &lt; x ≤ ' + F('1', '2') + '</code>); hai cung giữa <code>A, B</code> có điện trở <code>R₁ = xR₀</code> và <code>R₂ = (1 − x)R₀</code> mắc song song:</p><div class="math-block">R<sub>AB</sub>(x) = ' + F('R₁ · R₂', 'R₁ + R₂') + ' = x(1 − x) · R₀ ≤ ' + F('1', '4') + 'R₀ = ' + F('36.0', '4') + ' = <b>9.0 Ω</b> &nbsp;(đạt tại x = ' + F('1', '2') + ', α = 180°)</div><p>Tại <code>α = 60°</code> (<code>x = ' + F('1', '6') + '</code>): <code>R<sub>AB</sub> = ' + F('1', '6') + ' × ' + F('5', '6') + ' × 36.0 = <b>5.0 Ω</b></code>.</p><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Nhầm điện trở một nửa vòng <code>18.0 Ω</code> với tổng trở của hai nửa vòng mắc song song (<code>18.0 // 18.0 = 9.0 Ω</code>).</li><li><b>Phương án B [SAI]:</b> Với <code>U = 18.0 V = const</code>, <code>P = ' + F('U²', 'R<sub>AB</sub>') + '</code> tỉ lệ nghịch với <code>R<sub>AB</sub></code> nên tại <code>α = 180°</code> công suất đạt <b>cực tiểu</b> <code>36.0 W</code> chứ không phải cực đại!</li><li><b>Phương án C [ĐÚNG]:</b> Khớp chính xác cả giá trị tại <code>60°</code> (<code>5.0 Ω</code>) lẫn đỉnh parabol cực đại <code>9.0 Ω</code> tại <code>180°</code>.</li><li><b>Phương án D [SAI]:</b> Tại <code>α = 120°</code> (<code>x = ' + F('1', '3') + '</code>), <code>R₁ = 12.0 Ω, R₂ = 24.0 Ω ⇒ R<sub>AB</sub> = 8.0 Ω ≠ 6.0 Ω</code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 219,
        subExam: 1,
        sourceTag: 'IJSO Quốc Tế & Chuyên KHTN — Động Học Lưỡng Chất Phẳng',
        promptHtml: 'Mặt hồ nước phẳng lặng có chiết suất <code>n = 4/3</code> (không khí <code>n₀ = 1</code>). Tại cùng một thời điểm trên cùng đường thẳng đứng, một con chim bói cá đang lao thẳng đứng từ không khí xuống mặt nước với tốc độ thực <code>v<sub>chim</sub> = 3.0 m/s</code>, đồng thời một con cá dưới hồ đang bơi thẳng đứng lên trên với tốc độ thực <code>v<sub>cá</sub> = 1.2 m/s</code>. Theo xấp xỉ góc nhỏ, tốc độ <code>u₁</code> mà ảnh của con chim tiến lại gần con cá (trong hệ quy chiếu gắn với cá) và tốc độ <code>u₂</code> mà ảnh của con cá tiến lại gần con chim (trong hệ quy chiếu gắn với chim) lần lượt là:',
        options: [
          { key: 'A', html: '<code>u₁ = 4.2 m/s</code> và <code>u₂ = 4.2 m/s</code>' },
          { key: 'B', html: '<code>u₁ = 5.2 m/s</code> và <code>u₂ = 3.9 m/s</code>' },
          { key: 'C', html: '<code>u₁ = 3.45 m/s</code> và <code>u₂ = 4.6 m/s</code>' },
          { key: 'D', html: '<code>u₁ = 4.0 m/s</code> và <code>u₂ = 0.9 m/s</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Đạo hàm khoảng cách biểu kiến bất đối xứng qua mặt phân cách):</b> Ở thời điểm <code>t</code>, gọi độ sâu thực của cá là <code>h₁(t)</code> và độ cao thực của chim là <code>h₂(t)</code>. Khoảng cách biểu kiến từ cá tới ảnh chim là <code>L₁ = h₁ + n · h₂</code>, còn khoảng cách biểu kiến từ chim tới ảnh cá là <code>L₂ = h₂ + ' + F('h₁', 'n') + '</code>. Lấy tốc độ thu hẹp khoảng cách:</p><div class="math-block">u₁ = v<sub>cá</sub> + n · v<sub>chim</sub> = 1.2 + ' + F('4', '3') + ' × 3.0 = 1.2 + 4.0 = <b>5.2 m/s</b>; &nbsp;&nbsp; u₂ = v<sub>chim</sub> + ' + F('v<sub>cá</sub>', 'n') + ' = 3.0 + ' + F('1.2', '4/3') + ' = 3.0 + 0.9 = <b>3.9 m/s</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Cộng vận tốc cơ học cổ điển <code>3.0 + 1.2 = 4.2 m/s</code> mà bỏ quên hiện tượng khúc xạ ánh sáng tại mặt thoáng.</li><li><b>Phương án B [ĐÚNG]:</b> Phản ánh đúng tính bất đối xứng quang học: tia sáng vào nước làm tốc độ ảnh chim khuếch đại <code>n</code> lần, còn tia sáng ra không khí làm tốc độ ảnh cá giảm <code>n</code> lần.</li><li><b>Phương án C [SAI]:</b> Nhân chia ngược chiết suất <code>n = 4/3</code> giữa hai chiều truyền tia sáng.</li><li><b>Phương án D [SAI]:</b> Chỉ tính tốc độ của ảnh đối với mặt nước (<code>4.0 m/s</code> và <code>0.9 m/s</code>) mà quên cộng tốc độ của chính người quan sát đang bơi/bay tới mặt nước!</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 219,
        subExam: 3,
        sourceTag: 'SJPO & Chuyên ĐHSP — Hệ Thấu Kính Ghép Sát',
        promptHtml: 'Ghép sát đồng trục một thấu kính hội tụ mỏng có tiêu cự <code>f₁ = +15.0 cm</code> với một thấu kính phân kỳ mỏng có tiêu cự <code>f₂ = −30.0 cm</code>. Đặt một vật sáng phẳng nhỏ <code>AB</code> vuông góc với trục chính và cách hệ thấu kính ghép một khoảng <code>d = 20.0 cm</code>. Ảnh <code>A′B′</code> tạo bởi hệ thấu kính có đặc điểm nào sau đây?',
        options: [
          { key: 'A', html: 'Ảnh ảo, cùng chiều với vật, cách hệ <code>60.0 cm</code> và cao gấp <code>3.0</code> lần vật.' },
          { key: 'B', html: 'Ảnh thật, ngược chiều với vật, cách hệ <code>60.0 cm</code> và cao gấp <code>3.0</code> lần vật.' },
          { key: 'C', html: 'Ảnh thật, ngược chiều với vật, cách hệ <code>20.0 cm</code> và cao bằng vật.' },
          { key: 'D', html: 'Ảnh ảo, cùng chiều với vật, cách hệ <code>12.0 cm</code> và cao bằng <code>0.60</code> lần vật.' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Cộng độ tụ đại số &amp; Áp dụng công thức thấu kính mỏng tương đương):</b> Hệ hai thấu kính mỏng ghép sát đồng trục tương đương một thấu kính mỏng duy nhất có nghịch đảo tiêu cự:</p><div class="math-block">' + F('1', 'f') + ' = ' + F('1', 'f₁') + ' + ' + F('1', 'f₂') + ' = ' + F('1', '15.0') + ' − ' + F('1', '30.0') + ' = ' + F('1', '30.0') + ' &nbsp;⇒&nbsp; f = +30.0 cm &nbsp;(hệ hội tụ)</div><p>Với <code>d = 20.0 cm &lt; f = 30.0 cm</code>: <code>d′ = ' + F('d · f', 'd − f') + ' = ' + F('20.0 × 30.0', '20.0 − 30.0') + ' = <b>−60.0 cm</b></code>, hệ số phóng đại <code>k = −' + F('d′', 'd') + ' = −' + F('−60.0', '20.0') + ' = <b>+3.0</b></code>.</p><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Vì <code>d′ = −60.0 cm &lt; 0</code> và <code>k = +3.0 &gt; 0</code> nên ảnh là ảnh ảo, cùng chiều, cách hệ <code>60.0 cm</code> và cao gấp <code>3.0</code> lần vật.</li><li><b>Phương án B [SAI]:</b> Đọc sai dấu âm của <code>d′ = −60.0 cm</code> thành ảnh thật ngược chiều.</li><li><b>Phương án C [SAI]:</b> Quên dấu trừ của tiêu cự kính phân kỳ (tính nhầm <code>' + F('1', '15') + ' + ' + F('1', '30') + ' = ' + F('1', '10') + ' ⇒ f = 10 cm</code>, cho <code>d′ = +20 cm</code>).</li><li><b>Phương án D [SAI]:</b> Nhầm dấu tiêu cự tương đương thành <code>f = −30.0 cm</code> nên tính ra <code>d′ = −12.0 cm</code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'elec',
        topicId: 218,
        subExam: 1,
        sourceTag: 'IJSO & Kvant — Mạng Thang Nhị Phân R–2R',
        promptHtml: 'Cho mạng điện trở hình thang <code>R–2R</code> gồm <code>3</code> mắt chữ <code>Γ</code> giống hệt nhau nối tiếp từ nguồn một chiều <code>U<sub>AB</sub> = 48.0 V</code> (chốt âm <code>B</code> nối vào dây đáy chung): mắt thứ nhất từ <code>A</code> qua điện trở dọc <code>R<sub>d1</sub> = 6.0 Ω</code> tới nút <code>N₁</code> (có nhánh đứng <code>R<sub>n1</sub> = 12.0 Ω</code> nối xuống dây đáy); mắt thứ hai từ <code>N₁</code> qua <code>R<sub>d2</sub> = 6.0 Ω</code> tới nút <code>N₂</code> (có nhánh đứng <code>R<sub>n2</sub> = 12.0 Ω</code> xuống dây đáy); mắt thứ ba từ <code>N₂</code> qua <code>R<sub>d3</sub> = 6.0 Ω</code> tới nút <code>N₃</code> (tại <code>N₃</code> có nhánh đứng <code>R<sub>n3</sub> = 12.0 Ω</code> mắc song song với điện trở khóa đầu cuối <code>R<sub>t</sub> = 12.0 Ω</code> cùng nối xuống dây đáy). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Điện trở tương đương của cụm cuối tại nút <code>N₃</code> xuống dây đáy bằng <code>6.0 Ω</code>, và tổng trở tương đương toàn mạng thang nhìn từ hai cực <code>A, B</code> bằng <code>R<sub>AB</sub> = 12.0 Ω</code>.', isTrue: true },
          { html: 'Cường độ dòng điện mạch chính qua nguồn là <code>I₀ = 4.0 A</code>, và hiệu điện thế giữa nút đầu tiên <code>N₁</code> với dây đáy <code>B</code> là <code>U<sub>N1</sub> = 24.0 V</code>.', isTrue: true },
          { html: 'Qua mỗi mắt thang điện áp giảm đều một lượng như nhau nên hiệu điện thế giữa nút cuối <code>N₃</code> và dây đáy <code>B</code> bằng <code>16.0 V</code>.', isTrue: false },
          { html: 'Nếu chèn thêm <code>2</code> mắt chữ <code>Γ</code> giống hệt (<code>R<sub>d</sub> = 6.0 Ω, R<sub>n</sub> = 12.0 Ω</code>) vào đầu mạng thang (thành mạng <code>5</code> mắt có cùng khóa đầu cuối <code>R<sub>t</sub> = 12.0 Ω</code>), tổng trở <code>R<sub>AB</sub></code> của toàn mạng vẫn bằng đúng <code>12.0 Ω</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Tính bất biến thu gọn lùi từ đuôi thang R–2R về nguồn):</b> Tại <code>N₃</code>: <code>12.0 // 12.0 = 6.0 Ω</code>; lùi về sau <code>R<sub>d3</sub></code> được <code>6.0 + 6.0 = 12.0 Ω</code>; ghép song song <code>R<sub>n2</sub> = 12.0 Ω</code> tại <code>N₂</code> lại ra <code>6.0 Ω</code>! Quy nạp lặp lại nguyên giá trị <code>12.0 Ω</code> sau mỗi mắt chữ <code>Γ</code>!</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Cụm tại <code>N₃</code> là <code>' + F('12.0 × 12.0', '12.0 + 12.0') + ' = 6.0 Ω</code>; thu gọn lùi qua 3 mắt cho <code>R<sub>AB</sub> = R<sub>d1</sub> + (12.0 // 12.0) = 6.0 + 6.0 = <b>12.0 Ω</b></code>.</li><li><b>b) [ĐÚNG]:</b> Dòng chính <code>I₀ = ' + F('48.0 V', '12.0 Ω') + ' = <b>4.0 A</b></code>; điện thế nút <code>N₁</code> là <code>U<sub>N1</sub> = 48.0 − 4.0 × 6.0 = <b>24.0 V</b></code> (chia đôi điện áp đầu vào!).</li><li><b>c) [SAI]:</b> Tại mỗi nút <code>N<sub>i</sub></code>, hai nhánh rẽ đều có điện trở đúng bằng <code>12.0 Ω</code> nên điện áp chia đôi theo <b>cấp số nhân</b> công bội <code>' + F('1', '2') + '</code>: <code>U<sub>N1</sub> = 24.0 V ⇒ U<sub>N2</sub> = 12.0 V ⇒ U<sub>N3</sub> = <b>6.0 V</b></code> (chứ không giảm cộng tính tuyến tính ra <code>16.0 V</code>!).</li><li><b>d) [ĐÚNG]:</b> Vì tổng trở đặc trưng <code>12.0 Ω</code> là điểm bất động của phép ghép thêm mắt <code>Γ</code> (<code>6.0 + (12.0 // 12.0) = 12.0 Ω</code>), nên dù ghép bao nhiêu mắt <code>R–2R</code> thì <code>R<sub>AB</sub></code> vẫn bất biến bằng <code>12.0 Ω</code>!</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'elec',
        topicId: 218,
        subExam: 3,
        sourceTag: 'Vào 10 Chuyên KHTN & Vseros 9 — Ghép Hai Đèn Phi Tuyến',
        promptHtml: 'Hai bóng đèn dây tóc có đặc tuyến Vôn–Ampe phi tuyến lần lượt là Đèn <code>1</code>: <code>U₁ = 9.0 · I₁²</code> và Đèn <code>2</code>: <code>U₂ = 16.0 · I₂²</code> (trong đó <code>U</code> tính bằng <code>V</code>, <code>I</code> tính bằng <code>A</code>). Sử dụng cùng một nguồn điện không đổi lý tưởng <code>U₀ = 36.0 V</code> để thực hiện hai thí nghiệm: (TN1) Mắc hai đèn song song nhau vào nguồn <code>U₀ = 36.0 V</code>; (TN2) Mắc hai đèn nối tiếp nhau vào cùng nguồn <code>U₀ = 36.0 V</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Trong TN1 (mắc song song vào <code>36.0 V</code>), cường độ dòng điện qua Đèn 1 là <code>2.0 A</code> và qua Đèn 2 là <code>1.50 A</code>, tổng công suất tiêu thụ của hai đèn là <code>126.0 W</code>.', isTrue: true },
          { html: 'Trong TN1, điện trở tĩnh <code>R = U / I</code> tại điểm làm việc của Đèn 1 là <code>18.0 Ω</code> và của Đèn 2 là <code>24.0 Ω</code>.', isTrue: true },
          { html: 'Trong TN2 (mắc nối tiếp vào <code>36.0 V</code>), tổng điện trở của mạch bằng <code>18.0 + 24.0 = 42.0 Ω</code> nên dòng điện trong mạch xấp xỉ <code>0.86 A</code>.', isTrue: false },
          { html: 'Trong TN2 (mắc nối tiếp), cường độ dòng điện thực tế trong mạch là <code>1.20 A</code> và tỉ số công suất <code>P′₂ / P′₁</code> của hai đèn bằng <code>16 / 9</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Bản chất phụ thuộc nhiệt độ của điện trở dây tóc phi tuyến):</b> Với <code>U = α · I²</code>, điện trở tĩnh tại dòng <code>I</code> là <code>R(I) = ' + F('U', 'I') + ' = α · I</code> biến thiên theo điểm làm việc — tuyệt đối không được lấy trị số <code>Ω</code> đo ở chế độ song song đem cộng sang chế độ nối tiếp!</p><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Ở TN1 (<code>U₁ = U₂ = 36.0 V</code>): <code>I₁ = √(' + F('36.0', '9.0') + ') = 2.0 A</code>, <code>I₂ = √(' + F('36.0', '16.0') + ') = 1.50 A</code>; tổng công suất <code>P = 36.0 × (2.0 + 1.50) = <b>126.0 W</b></code>.</li><li><b>b) [ĐÚNG]:</b> Tại <code>36.0 V</code>, điện trở tĩnh từng đèn là <code>R₁ = ' + F('36.0', '2.0') + ' = 18.0 Ω</code> và <code>R₂ = ' + F('36.0', '1.50') + ' = 24.0 Ω</code>.</li><li><b>c) [SAI]:</b> Khi mắc nối tiếp (dòng điện chung <code>I</code> nhỏ đi làm dây tóc nguội bớt, điện trở giảm xuống), phương trình đúng là <code>U₁ + U₂ = (9.0 + 16.0)I² = 25.0 I² = 36.0 ⇒ I = ' + F('6.0', '5.0') + ' = <b>1.20 A</b></code> (tổng trở thực chỉ là <code>' + F('36.0', '1.20') + ' = 30.0 Ω ≠ 42.0 Ω</code>!).</li><li><b>d) [ĐÚNG]:</b> Với <code>I = 1.20 A</code> chung cho hai đèn nối tiếp, <code>P′₁ = U₁I = 9.0 I³</code> và <code>P′₂ = U₂I = 16.0 I³</code> cho tỉ số <code>' + F('P′₂', 'P′₁') + ' = <b>' + F('16', '9') + '</b></code>.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 218,
        subExam: 2,
        sourceTag: 'Vào 10 Chuyên Lý & IJSO — Vòng Tròn Cầu Đẳng Thế',
        unit: 'Ω',
        acceptedAnswers: ['6', '6.0', '6,0'],
        tolerance: { value: 6, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập điện trở tương đương R_AB (Ω)...',
        promptHtml: 'Một vòng dây điện trở tròn đồng chất tiết diện đều có tổng điện trở cả vòng là <code>R₀ = 48.0 Ω</code>. Gọi <code>A, B</code> là hai điểm đối xứng nhau qua tâm vòng tròn và <code>C, D</code> lần lượt là điểm chính giữa của nửa cung tròn trên và nửa cung tròn dưới (sao cho đường kính <code>CD</code> vuông góc với đường kính <code>AB</code>). Người ta hàn nối thêm một thanh dây điện trở thẳng dọc theo đường kính <code>AB</code> có điện trở <code>R₁ = 12.0 Ω</code> và một thanh dây điện trở thẳng dọc theo đường kính <code>CD</code> có điện trở <code>R₂ = 17.0 Ω</code> (hai thanh đường kính bọc cách điện tại chỗ giao nhau ở tâm). Tính điện trở tương đương <code>R<sub>AB</sub></code> khi nối nguồn điện vào <code>A</code> và <code>B</code> (theo đơn vị <code>Ω</code>).',
        explanationHtml: '<p><b>Bước 1 (Phân tích đối xứng trục &amp; Xác định hai nút đẳng thế C, D):</b> Toàn vòng tròn đối xứng hoàn toàn qua trục đường kính <code>AB</code>: mỗi cung một phần tư vòng <code>AC, CB, AD, DB</code> đều có điện trở bằng <code>' + F('48.0', '4') + ' = 12.0 Ω</code>. Khi cấp điện vào <code>A</code> và <code>B</code>, hai điểm chính giữa <code>C</code> và <code>D</code> có cùng điện thế trung bình <code>V<sub>C</sub> = V<sub>D</sub> = ' + F('V<sub>A</sub> + V<sub>B</sub>', '2') + '</code>.</p><p><b>Bước 2 (Loại bỏ nhánh cầu đẳng thế CD &amp; Thu gọn ba nhánh song song):</b> Vì <code>V<sub>C</sub> = V<sub>D</sub></code> nên không có dòng điện chạy qua thanh <code>CD</code> (<code>R₂ = 17.0 Ω</code> hoàn toàn vô tác dụng, có thể tháo bỏ!). Mạch giữa <code>A</code> và <code>B</code> chỉ còn 3 nhánh mắc song song trực tiếp: nửa cung tròn trên (<code>12.0 + 12.0 = 24.0 Ω</code>), nửa cung tròn dưới (<code>24.0 Ω</code>) và thanh đường kính <code>AB</code> (<code>R₁ = 12.0 Ω</code>):</p><div class="math-block">' + F('1', 'R<sub>AB</sub>') + ' = ' + F('1', '24.0') + ' + ' + F('1', '24.0') + ' + ' + F('1', '12.0') + '</div><p><b>Bước 3 (Thay số tường minh):</b></p><div class="math-block">' + F('1', 'R<sub>AB</sub>') + ' = ' + F('1', '12.0') + ' + ' + F('1', '12.0') + ' = ' + F('1', '6.0') + ' &nbsp;⇒&nbsp; R<sub>AB</sub> = <b>6 Ω</b></div><p><b>Bước 4 (Kiểm chứng trường hợp chập C ≡ D &amp; Cảnh báo bẫy):</b> Dù tháo bỏ <code>CD</code> hay nối tắt <code>C ≡ D</code> thì tổng trở <code>(12 // 12) + (12 // 12) = 6 + 6 = 12.0 Ω</code> song song với <code>R₁ = 12.0 Ω</code> đều cho đúng <code>6.0 Ω</code>! <i>Bẫy cần tránh:</i> bị nhiễu bởi con số lẻ <code>R₂ = 17.0 Ω</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 219,
        subExam: 2,
        sourceTag: 'SJPO & Chuyên KHTN — Bản Mặt Song Song Dịch Ảnh',
        unit: 'cm',
        acceptedAnswers: ['4.5', '4,5', '4.50', '4,50'],
        tolerance: { value: 4.5, relTol: 0.005, absTol: 0.03 },
        placeholder: 'Nhập độ dịch chuyển màn Δx (cm)...',
        promptHtml: 'Một thấu kính hội tụ mỏng tạo ảnh thật rõ nét của vật sáng nhỏ trên màn chắn <code>M</code> đặt vuông góc với trục chính phía sau thấu kính. Giữ cố định vật và thấu kính, người ta đặt chèn vào khoảng không khí giữa thấu kính và màn <code>M</code> một bản thủy tinh hai mặt phẳng song song trong suốt dày <code>e = 12.0 cm</code> (hai mặt bản vuông góc với trục chính, chiết suất thủy tinh <code>n = 1.60</code>). Theo xấp xỉ tia sáng góc nhỏ, cần dịch chuyển màn <code>M</code> lùi ra xa thấu kính thêm một đoạn <code>Δx</code> bằng bao nhiêu <code>cm</code> để lại hứng được ảnh thật rõ nét?',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Phân tích đường đi chùm tia hội tụ qua bản mặt song song):</b> Chùm tia ló khỏi thấu kính là chùm hội tụ hướng tới điểm ảnh cũ <code>S′₀</code> (đóng vai trò vật ảo đối với bản mặt song song dày <code>e = 12.0 cm</code>, chiết suất <code>n = 1.60</code>).</p><p><b>Bước 2 (Thiết lập độ dịch dọc trục của điểm hội tụ):</b> Khi đi vào mặt trước bản thủy tinh, các tia sáng bị khúc xạ lệch gần pháp tuyến hơn làm chậm độ hội tụ; khi ló ra ở mặt sau, mỗi tia bị dịch ngang song song với phương ban đầu khiến giao điểm hội tụ mới <code>S′</code> bị đẩy lùi ra xa thấu kính dọc theo chiều truyền sáng một đoạn không phụ thuộc vị trí đặt bản (miễn là bản nằm trọn trước màn):</p><div class="math-block">Δx = e · (1 − ' + F('1', 'n') + ')</div><p><b>Bước 3 (Thay số tường minh):</b></p><div class="math-block">Δx = 12.0 × (1 − ' + F('1', '1.60') + ') = 12.0 × ' + F('0.60', '1.60') + ' = 12.0 × ' + F('3', '8') + ' = <b>4.5 cm</b></div><p><b>Bước 4 (Kiểm chứng qua hai lần lưỡng chất phẳng &amp; Cảnh báo bẫy):</b> Qua mặt 1 khoảng cách từ mặt sau tới điểm hội tụ tăng thành <code>n(d₁ − 0) − e</code>, qua mặt 2 chia lại cho <code>n</code> luôn cho độ dời ròng <code>e(1 − ' + F('1', 'n') + ') = 4.5 cm</code>. <i>Bẫy cần tránh:</i> dùng nhầm <code>' + F('e', 'n') + ' = 7.5 cm</code> là phần còn lại chứ không phải độ dịch <code>Δx = e − ' + F('e', 'n') + '</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 219,
        subExam: 4,
        sourceTag: 'IJSO Quốc Tế & Chuyên ĐHSP — Phương Pháp Bessel',
        unit: 'cm',
        acceptedAnswers: ['20', '20.0', '20,0'],
        tolerance: { value: 20, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập tiêu cự thấu kính f (cm)...',
        promptHtml: 'Trong bài thực hành đo tiêu cự bằng phương pháp Bessel, vật sáng phẳng nhỏ và màn hứng ảnh được giữ cố định song song với nhau, cách nhau một khoảng <code>L = 90.0 cm</code>. Khi dịch chuyển một thấu kính hội tụ mỏng dọc theo trục chính nối giữa vật và màn, người ta xác định được đúng hai vị trí của thấu kính đều cho ảnh thật rõ nét trên màn, biết hai vị trí này cách nhau một đoạn <code>ℓ = 30.0 cm</code>. Tính tiêu cự <code>f</code> của thấu kính hội tụ đó (theo đơn vị <code>cm</code>).',
        explanationHtml: '<p><b>Bước 1 (Tính thuận nghịch chiều truyền ánh sáng &amp; Hai vị trí liên hợp d₁, d₂):</b> Với khoảng cách vật – màn cố định <code>d + d′ = L = 90.0 cm</code>, phương trình thấu kính <code>' + F('1', 'd') + ' + ' + F('1', 'L − d') + ' = ' + F('1', 'f') + ' ⇔ d² − Ld + Lf = 0</code> có hai nghiệm đối xứng thỏa mãn <code>d₁ + d₂ = L = 90.0 cm</code> và <code>d₂ − d₁ = ℓ = 30.0 cm</code>.</p><p><b>Bước 2 (Thiết lập công thức Bessel hoặc giải trực tiếp cặp d₁, d₂):</b> Giải hệ tổng – hiệu cho ngay <code>d₁ = ' + F('L − ℓ', '2') + ' = ' + F('90.0 − 30.0', '2') + ' = 30.0 cm</code> và <code>d′₁ = d₂ = ' + F('L + ℓ', '2') + ' = 60.0 cm</code>, tương ứng công thức Bessel:</p><div class="math-block">f = ' + F('L² − ℓ²', '4 · L') + '</div><p><b>Bước 3 (Thay số tường minh):</b></p><div class="math-block">f = ' + F('90.0² − 30.0²', '4 × 90.0') + ' = ' + F('8100 − 900', '360') + ' = ' + F('7200', '360') + ' = <b>20 cm</b></div><p><b>Bước 4 (Kiểm chứng điều kiện L &gt; 4f &amp; Cảnh báo bẫy):</b> Kiểm tra <code>4f = 80.0 cm &lt; L = 90.0 cm</code> và <code>' + F('1', '30.0') + ' + ' + F('1', '60.0') + ' = ' + F('3', '60.0') + ' = ' + F('1', '20.0') + '</code> (khớp tuyệt đối 100%). <i>Bẫy cần tránh:</i> quên thừa số <code>4</code> ở mẫu số công thức Bessel <code>(L² − ℓ²) / (4L)</code>!</p>'
      }
    ]
  };

  /* ========================================================================
     PHẦN 3: CHÈN CÂN BẰNG 24 BỘ ĐỀ (7 + 7 + 5 + 5) & ĐÁNH SỐ phys_exam_01..24
     ======================================================================== */
  if (Array.isArray(window.EXAM_SETS_DATA)) {
    const sets = window.EXAM_SETS_DATA;
    const alreadyAdded = sets.some(function (s) {
      return Boolean(s && s._extTag === EXT_MARKER);
    });
    if (!alreadyAdded) {
      sets.push(setTeenL1A, setTeenL1B, setTeenL2A, setTeenL2B);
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
      const pad2 = seq < 10 ? ('0' + String(seq)) : String(seq);
      sets[k].id = 'phys_exam_' + pad2;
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
