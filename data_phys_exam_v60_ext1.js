/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — JUNIOR EXTENSION MODULE (EXT 1)
   12 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM JUNIOR (109..113, 209..215)
   & 4 BỘ ĐỀ THI JUNIOR OLYMPIAD MỚI (2 CẤP 1 + 2 CẤP 2 = 32 CÂU HỎI)
   ========================================================================== */

(function () {
  'use strict';

  function F(n, d) {
    return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  var DEFAULT_RNG = {
    int: function (min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    pick: function (arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }
  };

  function ensureRng(rng) {
    if (rng && typeof rng.pick === 'function' && typeof rng.int === 'function') {
      return rng;
    }
    return DEFAULT_RNG;
  }

  function makeAnsList(val) {
    var s = String(val);
    var out = [s];
    if (s.indexOf('.') > -1) {
      var c = s.replace('.', ',');
      out.push(c);
      var parts = s.split('.');
      if (parts[1].length === 1) {
        out.push(s + '0');
        out.push(c + '0');
      }
    } else {
      out.push(s + '.0');
      out.push(s + ',0');
    }
    return out;
  }

  function fmtSignedDeg(val) {
    if (val < 0) {
      return '−' + String(Math.abs(val)) + '°';
    }
    return '+' + String(val) + '°';
  }

  /* ========================================================================
     PHẦN 1: 12 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM JUNIOR (109..113, 209..215)
     ======================================================================== */
  var JUNIOR_DRILLS = {
    109: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { tMin: 15, tHr: '0.25', twoTHr: 0.5, vn: 4, L: 2, vcEx: 16 },
        { tMin: 15, tHr: '0.25', twoTHr: 0.5, vn: 6, L: 3, vcEx: 18 },
        { tMin: 15, tHr: '0.25', twoTHr: 0.5, vn: 8, L: 4, vcEx: 20 },
        { tMin: 20, tHr: '1/3', twoTHr: '2/3', vn: 4.5, L: 3, vcEx: 16.5 },
        { tMin: 20, tHr: '1/3', twoTHr: '2/3', vn: 6, L: 4, vcEx: 18 },
        { tMin: 30, tHr: '0.50', twoTHr: 1.0, vn: 5, L: 5, vcEx: 20 },
        { tMin: 30, tHr: '0.50', twoTHr: 1.0, vn: 6, L: 6, vcEx: 22 },
        { tMin: 30, tHr: '0.50', twoTHr: 1.0, vn: 7.5, L: 7.5, vcEx: 22.5 },
        { tMin: 45, tHr: '0.75', twoTHr: 1.5, vn: 4, L: 6, vcEx: 20 },
        { tMin: 45, tHr: '0.75', twoTHr: 1.5, vn: 6, L: 9, vcEx: 24 }
      ]);
      var ansStr = String(cfg.vn);
      var totalMin = 2 * cfg.tMin;
      var naiveDouble = +(2 * cfg.vn).toFixed(2);
      return {
        title: 'Cano Đánh Rơi Phao & Hệ Quy Chiếu Gắn Với Dòng Nước (CĐ 109)',
        statementHtml: '<p>Một cano chạy xuôi dòng sông với vận tốc riêng so với nước có độ lớn không đổi. Đúng lúc đi ngang qua chân cầu <code>A</code>, cano đánh rơi một chiếc phao cứu sinh trôi tự do theo dòng nước. Cano tiếp tục chạy xuôi dòng thêm đúng <code>t₁ = ' + cfg.tMin + ' phút</code> mới phát hiện mất phao nên lập tức quay đầu chạy ngược dòng (giữ nguyên độ lớn vận tốc riêng so với nước) và vớt lại được phao tại vị trí <code>B</code> ở hạ lưu cách cầu <code>A</code> đoạn <code>AB = ' + cfg.L + ' km</code>. Bỏ qua thời gian quay đầu, tính tốc độ dòng nước <code>v<sub>n</sub></code> (theo đơn vị <code>km/h</code>).</p>',
        unit: 'km/h',
        acceptedAnswers: makeAnsList(cfg.vn),
        tolerance: { value: cfg.vn, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: 'Xét trong hệ quy chiếu gắn với dòng nước (chiếc phao đứng yên): cano đi xa phao trong thời gian <code>t₁</code> với vận tốc riêng không đổi nên thời gian quay lại gặp phao cũng bằng đúng <code>t₂ = t₁</code>; tổng thời gian phao trôi là <code>2t₁</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Chọn hệ quy chiếu tối ưu):</b> Thời gian cano chạy xuôi sau khi rơi phao là <code>t₁ = ' + cfg.tMin + ' phút</code>; quãng đường phao trôi theo dòng nước so với bờ từ cầu <code>A</code> đến điểm gặp lại <code>B</code> là <code>AB = ' + cfg.L + ' km</code>. Xét bài toán trong <b>hệ quy chiếu gắn với dòng nước</b> (trong đó chiếc phao nằm yên tại chỗ).</p>' +
          '<p><b>Bước 2 (Thiết lập tính đối xứng thời gian Galileo):</b> Đối với nước, cano rời xa phao trong thời gian <code>t₁</code> với tốc độ riêng <code>v<sub>c</sub></code> rồi quay ngược lại tiến về phía phao với cùng tốc độ riêng <code>v<sub>c</sub></code>, nên thời gian quay lại gặp phao bắt buộc bằng <code>t₂ = t₁ = ' + cfg.tMin + ' phút</code>. Tổng thời gian phao trôi tự do từ <code>A</code> tới <code>B</code> là <code>t<sub>trôi</sub> = t₁ + t₂ = 2t₁ = ' + totalMin + ' phút = ' + F(String(totalMin), '60') + ' h</code>.</p>' +
          '<p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Đối với bờ sông, chiếc phao trôi đều với đúng tốc độ dòng nước <code>v<sub>n</sub></code> suốt thời gian <code>t<sub>trôi</sub></code>:</p>' +
          '<div class="math-block">v<sub>n</sub> = ' + F('AB', '2 · t₁') + ' = ' + F(String(cfg.L), F(String(totalMin), '60')) + ' = ' + F(String(cfg.L) + ' × 60', String(totalMin)) + ' = <b>' + ansStr + ' km/h</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng độc lập đối với bờ &amp; Cảnh báo bẫy):</b> Thử kiểm chứng cụ thể với vận tốc riêng <code>v<sub>c</sub> = ' + cfg.vcEx + ' km/h</code>: trong <code>' + cfg.tMin + ' phút</code> đi xuôi (<code>v<sub>xuôi</sub> = ' + (cfg.vcEx + cfg.vn) + ' km/h</code>) và <code>' + cfg.tMin + ' phút</code> đi ngược (<code>v<sub>ngược</sub> = ' + (cfg.vcEx - cfg.vn) + ' km/h</code>), hiệu quãng đường hạ lưu là <code>[(' + (cfg.vcEx + cfg.vn) + ') − (' + (cfg.vcEx - cfg.vn) + ')] × ' + F(String(cfg.tMin), '60') + ' = ' + cfg.L + ' km</code> (bất biến không phụ thuộc <code>v<sub>c</sub></code>! Tránh bẫy quên cộng thời gian lượt quay về khiến lấy nhầm <code>AB / t₁ = ' + naiveDouble + ' km/h</code>).</p>'
      };
    },

    110: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { L0: 30, L1: 10, k0: 100, m: 0.9, dlCm: 3 },
        { L0: 30, L1: 10, k0: 100, m: 1.2, dlCm: 4 },
        { L0: 40, L1: 10, k0: 50, m: 1.0, dlCm: 5 },
        { L0: 30, L1: 15, k0: 100, m: 1.2, dlCm: 6 },
        { L0: 48, L1: 12, k0: 50, m: 1.5, dlCm: 7.5 },
        { L0: 45, L1: 15, k0: 50, m: 1.2, dlCm: 8 },
        { L0: 36, L1: 12, k0: 100, m: 2.7, dlCm: 9 },
        { L0: 50, L1: 25, k0: 80, m: 1.6, dlCm: 10 }
      ]);
      var ratio = cfg.L0 / cfg.L1;
      var k1 = cfg.k0 * ratio;
      var P = +(cfg.m * 10).toFixed(1);
      var dlM = +(cfg.dlCm / 100).toFixed(4);
      var trapWrongK = +(cfg.dlCm * ratio * ratio).toFixed(1);
      var ansStr = String(cfg.dlCm);
      return {
        title: 'Cắt Lò Xo Đồng Chất & Tính Độ Dãn Cân Bằng Định Luật Hooke (CĐ 110)',
        statementHtml: '<p>Một lò xo thép đồng chất tiết diện đều có chiều dài tự nhiên <code>ℓ₀ = ' + cfg.L0 + ' cm</code> và độ cứng <code>k₀ = ' + cfg.k0 + ' N/m</code> được cắt thành hai đoạn, trong đó đoạn thứ nhất có chiều dài tự nhiên <code>ℓ₁ = ' + cfg.L1 + ' cm</code>. Treo thẳng đứng đoạn lò xo <code>ℓ₁</code> và móc vào đầu dưới của nó một vật nhỏ khối lượng <code>m = ' + cfg.m + ' kg</code> đứng yên cân bằng (lấy <code>g = 10 m/s²</code>, lò xo nhẹ và làm việc trong giới hạn đàn hồi). Tính độ dãn <code>Δℓ₁</code> của đoạn lò xo này (theo đơn vị <code>cm</code>).</p>',
        unit: 'cm',
        acceptedAnswers: makeAnsList(cfg.dlCm),
        tolerance: { value: cfg.dlCm, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: 'Độ cứng tỉ lệ nghịch với chiều dài tự nhiên khi cắt lò xo đồng chất: <code>k₁ = k₀ · (ℓ₀ / ℓ₁)</code>; sau đó áp dụng cân bằng lực đàn hồi Hooke <code>k₁ · Δℓ₁ = m · g</code> và đổi từ <code>m</code> sang <code>cm</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy luật cắt lò xo):</b> Lò xo gốc có <code>ℓ₀ = ' + cfg.L0 + ' cm</code>, <code>k₀ = ' + cfg.k0 + ' N/m</code>; đoạn cắt ra có <code>ℓ₁ = ' + cfg.L1 + ' cm</code> (ngắn hơn <code>' + ratio + '</code> lần); trọng lượng vật treo là <code>P = m · g = ' + cfg.m + ' × 10 = ' + P + ' N</code>.</p>' +
          '<p><b>Bước 2 (Xác định độ cứng của đoạn lò xo cắt ra):</b> Với lò xo đồng chất có cùng bán kính và bước xoắn, tích <code>k · ℓ</code> là hằng số đặc trưng của dây lò xo: <code>k₁ · ℓ₁ = k₀ · ℓ₀</code>, suy ra <code>k₁ = k₀ · ' + F('ℓ₀', 'ℓ₁') + ' = ' + cfg.k0 + ' × ' + F(String(cfg.L0), String(cfg.L1)) + ' = ' + k1 + ' N/m</code>.</p>' +
          '<p><b>Bước 3 (Áp dụng định luật Hooke tại vị trí cân bằng):</b> Khi vật đứng yên cân bằng, lực đàn hồi cân bằng với trọng lực <code>F<sub>đh</sub> = k₁ · Δℓ₁ = P</code>:</p>' +
          '<div class="math-block">Δℓ₁ = ' + F('m · g', 'k₁') + ' = ' + F(String(P) + ' N', String(k1) + ' N/m') + ' = ' + dlM + ' m = <b>' + ansStr + ' cm</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng biến dạng phân bố đều &amp; Cảnh báo bẫy):</b> Nếu treo vật <code>' + cfg.m + ' kg</code> vào cả lò xo gốc <code>k₀ = ' + cfg.k0 + ' N/m</code> thì lò xo gốc dãn <code>' + +(cfg.dlCm * ratio).toFixed(1) + ' cm</code>; đoạn <code>ℓ₁</code> chiếm <code>1/' + ratio + '</code> số vòng xoắn nên chỉ chịu đúng <code>1/' + ratio + '</code> tổng độ dãn là <code>' + ansStr + ' cm</code> (khớp 100%; tránh bẫy ngộ nhận <code>k₁</code> giảm theo chiều dài dẫn tới kết quả sai <code>' + trapWrongK + ' cm</code>!).</p>'
      };
    },

    111: function (rng) {
      rng = ensureRng(rng);
      var x0 = rng.pick([-4, -3, -2, 2, 3]);
      var span = rng.pick([96, 104, 105, 108, 110, 120]);
      var tTrue = rng.pick([20, 25, 30, 40, 50, 60, 75]);
      var x100 = x0 + span;
      var xRead = +(x0 + (span * tTrue) / 100).toFixed(2);
      var deltaRead = +(xRead - x0).toFixed(2);
      var ansStr = String(tTrue);
      return {
        title: 'Hiệu Chỉnh Nhiệt Kế Thủy Ngân Có Thang Chia Bị Lệch (CĐ 111)',
        statementHtml: '<p>Một nhiệt kế thủy ngân có ống mao quản hình trụ tiết diện hoàn toàn đều nhưng bảng vạch chia bị gắn lệch: khi đặt bầu nhiệt kế trong nước đá tinh khiết đang tan ở <code>0 °C</code> thì nhiệt kế chỉ <code>' + fmtSignedDeg(x0) + '</code>, còn khi đặt trong hơi nước sôi ở <code>100 °C</code> (áp suất chuẩn <code>1 atm</code>) thì nhiệt kế chỉ <code>' + x100 + '°</code>. Khi dùng nhiệt kế này đo nhiệt độ một cốc nước ấm thấy chỉ vạch <code>' + xRead + '°</code>, nhiệt độ thực <code>t</code> của cốc nước là bao nhiêu <code>°C</code>?</p>',
        unit: '°C',
        acceptedAnswers: makeAnsList(tTrue),
        tolerance: { value: tTrue, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: 'Vì ống mao quản tiết diện đều nên độ dâng cột thủy ngân tỉ lệ bậc nhất với nhiệt độ thực: <code>t / 100 = (x − x₀) / (x₁₀₀ − x₀)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt hai mốc chuẩn cố định):</b> Trên thang bị lệch, mốc <code>0 °C</code> ứng với vạch <code>x₀ = ' + fmtSignedDeg(x0) + '</code> và mốc <code>100 °C</code> ứng với vạch <code>x₁₀₀ = ' + x100 + '°</code>, tức khoảng nhiệt độ chuẩn <code>100 °C</code> trải đều trên tổng số độ chia là <code>N = x₁₀₀ − x₀ = ' + x100 + ' − (' + x0 + ') = ' + span + ' vạch</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập tỉ lệ giãn nở tuyến tính):</b> Vì thủy ngân nở khối tuyến tính trong ống tiết diện đều, tỉ số độ cao cột thủy ngân tính từ vạch mốc băng tan bằng đúng tỉ số nhiệt độ Celsius thực:</p>' +
          '<div class="math-block">' + F('t − 0', '100 − 0') + ' = ' + F('x − x₀', 'x₁₀₀ − x₀') + ' &nbsp;⇒&nbsp; t = 100 × ' + F('x − x₀', 'x₁₀₀ − x₀') + '</div>' +
          '<p><b>Bước 3 (Thay số tường minh):</b> Độ chênh số vạch từ mốc băng tan đến vạch <code>x = ' + xRead + '°</code> là <code>x − x₀ = ' + xRead + ' − (' + x0 + ') = ' + deltaRead + ' vạch</code>:</p>' +
          '<div class="math-block">t = 100 × ' + F(String(deltaRead), String(span)) + ' = <b>' + ansStr + ' °C</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng hàm nội suy &amp; Cảnh báo bẫy):</b> Mỗi <code>1 vạch</code> trên nhiệt kế lệch tương ứng với <code>' + F('100', String(span)) + ' °C</code>; nhân với <code>' + deltaRead + ' vạch</code> cho đúng <code>' + ansStr + ' °C</code> (tránh bẫy chỉ dịch gốc đơn thuần <code>x − x₀ = ' + deltaRead + ' °C</code> mà quên hiệu chỉnh độ giãn thang chia <code>' + span + ' vạch / 100 °C</code>!).</p>'
      };
    },

    112: function (rng) {
      rng = ensureRng(rng);
      var q3Final = rng.pick([2, 3, 4, 5, 6, 7, 8]);
      var q3Init = rng.pick([0, 2, 4]);
      var q2Abs = rng.pick([4, 6, 8]);
      var q2Init = -q2Abs;
      var q12Mid = 2 * q3Final - q3Init;
      var q1Init = 2 * q12Mid + q2Abs;
      var qTotal = q1Init + q2Init + q3Init;
      var ansStr = String(q3Final);
      var trapAvg3 = +((qTotal / 3)).toFixed(2);
      return {
        title: 'Định Luật Bảo Toàn Điện Tích Qua Tiếp Xúc Tuần Tự Ba Quả Cầu (CĐ 112)',
        statementHtml: '<p>Ba quả cầu kim loại nhỏ giống hệt nhau đặt cô lập trong không khí mang điện tích ban đầu lần lượt là <code>q₁ = +' + q1Init + ' nC</code>, <code>q₂ = −' + q2Abs + ' nC</code> và <code>q₃ = +' + q3Init + ' nC</code>. Đầu tiên người ta dùng kẹp cách điện đưa quả cầu <code>1</code> chạm vào quả cầu <code>2</code> rồi tách ra; sau đó tiếp tục đưa quả cầu <code>2</code> chạm vào quả cầu <code>3</code> rồi tách ra. Tính điện tích cuối cùng <code>q′₃</code> của quả cầu <code>3</code> (theo đơn vị <code>nC</code>).</p>',
        unit: 'nC',
        acceptedAnswers: makeAnsList(q3Final),
        tolerance: { value: q3Final, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: 'Hai quả cầu kim loại giống hệt nhau khi tiếp xúc sẽ san đều tổng đại số điện tích của chúng: lần 1 tìm <code>q′₂ = (q₁ + q₂)/2</code>, lần 2 lấy <code>q′₃ = (q′₂ + q₃)/2</code> (chú ý giữ đúng dấu âm của <code>q₂</code>!).',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện kèm dấu đại số điện tích):</b> Ba quả cầu đồng nhất có <code>q₁ = +' + q1Init + ' nC</code>, <code>q₂ = −' + q2Abs + ' nC</code> và <code>q₃ = +' + q3Init + ' nC</code>. Tổng đại số điện tích của toàn hệ cô lập là <code>Q<sub>tổng</sub> = ' + q1Init + ' − ' + q2Abs + ' + ' + q3Init + ' = +' + qTotal + ' nC</code>.</p>' +
          '<p><b>Bước 2 (Xét lần tiếp xúc thứ nhất giữa quả cầu 1 và quả cầu 2):</b> Vì hai quả cầu có cùng kích thước và bản chất kim loại nên điện tích tổng cộng chia đôi đều cho mỗi quả:</p>' +
          '<div class="math-block">q′₁ = q′₂ = ' + F('q₁ + q₂', '2') + ' = ' + F(String(q1Init) + ' + (−' + String(q2Abs) + ')', '2') + ' = ' + F(String(q1Init - q2Abs), '2') + ' = +' + q12Mid + ' nC</div>' +
          '<p><b>Bước 3 (Xét lần tiếp xúc thứ hai giữa quả cầu 2 và quả cầu 3):</b> Quả cầu <code>2</code> (đang mang điện tích mới <code>q′₂ = +' + q12Mid + ' nC</code>) chạm vào quả cầu <code>3</code> (<code>q₃ = +' + q3Init + ' nC</code>):</p>' +
          '<div class="math-block">q″₂ = q′₃ = ' + F('q′₂ + q₃', '2') + ' = ' + F(String(q12Mid) + ' + ' + String(q3Init), '2') + ' = <b>' + ansStr + ' nC</b></div>' +
          '<p><b>Bước 4 (Kiểm toán bảo toàn điện tích toàn hệ &amp; Cảnh báo bẫy):</b> Sau hai lần chạm, ba quả cầu mang điện tích <code>(+' + q12Mid + ' nC, +' + ansStr + ' nC, +' + ansStr + ' nC)</code> có tổng bằng <code>' + (q12Mid + 2 * q3Final) + ' nC = Q<sub>tổng</sub></code> (khớp 100%; tuyệt đối tránh bẫy chia ba đồng thời <code>(q₁ + q₂ + q₃)/3 = ' + trapAvg3 + ' nC</code> hoặc bỏ quên dấu trừ của <code>q₂</code>!).</p>'
      };
    },

    113: function (rng) {
      rng = ensureRng(rng);
      var planet = rng.pick([
        { name: 'Trái Đất (hai đài quan sát cùng kinh tuyến)', alpha: 7.2, s: 800 },
        { name: 'Trái Đất (tuyến trắc địa Bắc – Nam)', alpha: 4.5, s: 500 },
        { name: 'Sao Hỏa (hai trạm xe tự hành cùng kinh tuyến)', alpha: 6.0, s: 355 },
        { name: 'Mặt Trăng (hai trạm đo đạc cùng kinh tuyến)', alpha: 9.0, s: 273 },
        { name: 'ngoại hành tinh đá Kepler-X', alpha: 7.5, s: 750 },
        { name: 'vệ tinh băng Europa của Sao Mộc', alpha: 12.0, s: 327 },
        { name: 'Sao Thủy (hai trạm khảo sát kinh tuyến)', alpha: 10.0, s: 433 },
        { name: 'tiểu hành tinh cầu Ceres', alpha: 15.0, s: 125 }
      ]);
      var ratio = Math.round(360 / planet.alpha);
      var circ = planet.s * ratio;
      var ansStr = String(circ);
      var trapHalf = Math.round(circ / 2);
      return {
        title: 'Đo Chu Vi Thiên Thể Hình Cầu Theo Phương Pháp Eratosthenes (CĐ 113)',
        statementHtml: '<p>Trong phép đo trắc địa thiên văn theo nguyên lý Eratosthenes trên <b>' + planet.name + '</b> (coi là hình cầu hoàn hảo và chùm sáng Mặt Trời chiếu tới gồm các tia song song): tại cùng một thời điểm, ở trạm <code>A</code> tia sáng Mặt Trời chiếu thẳng đứng theo phương thiên đỉnh (góc bóng bằng <code>0°</code>), còn ở trạm <code>B</code> nằm trên cùng kinh tuyến cách <code>A</code> quãng đường cung tròn <code>s = ' + planet.s + ' km</code> về phía Bắc, tia nắng hợp với cột tiêu thẳng đứng một góc <code>α = ' + planet.alpha + '°</code>. Tính chu vi <code>C</code> của thiên thể đó (theo đơn vị <code>km</code>).</p>',
        unit: 'km',
        acceptedAnswers: makeAnsList(circ),
        tolerance: { value: circ, relTol: 0.005, absTol: 15 },
        answerDisplay: ansStr,
        hintHtml: 'Hai cột thẳng đứng tại <code>A</code> và <code>B</code> đều kéo dài đi qua tâm <code>O</code> của thiên thể; theo tính chất góc đồng vị của chùm tia nắng song song, góc ở tâm chắn cung <code>AB</code> bằng đúng <code>∠AOB = α</code>, nên <code>C = s × (360° / α)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện hình học cầu – phẳng):</b> Chiều dài cung kinh tuyến giữa hai trạm là <code>s = ' + planet.s + ' km</code>; góc nghiêng giữa tia nắng và phương thẳng đứng (phương bán kính <code>OB</code>) tại trạm <code>B</code> là <code>α = ' + planet.alpha + '°</code>.</p>' +
          '<p><b>Bước 2 (Chứng minh đẳng thức góc ở tâm Eratosthenes):</b> Vì ngôi sao ở rất xa nên tia nắng đi qua <code>A</code> (trùng với đường nối tâm <code>OA</code>) song song với tia nắng đi tới đỉnh cột tại <code>B</code>. Theo tính chất hai góc đồng vị (hoặc so le trong), góc ở tâm thiên thể chắn cung kinh tuyến <code>AB</code> bằng chính xác góc nghiêng bóng nắng: <code>∠AOB = α = ' + planet.alpha + '°</code>.</p>' +
          '<p><b>Bước 3 (Thiết lập tỉ lệ cung tròn toàn phần &amp; Thay số):</b> Toàn bộ đường kinh tuyến khép kín ứng với góc ở tâm <code>360°</code> gấp <code>' + F('360°', String(planet.alpha) + '°') + ' = ' + ratio + '</code> lần cung <code>AB</code>:</p>' +
          '<div class="math-block">C = s × ' + F('360°', 'α') + ' = ' + planet.s + ' × ' + F('360°', String(planet.alpha) + '°') + ' = ' + planet.s + ' × ' + ratio + ' = <b>' + ansStr + ' km</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng qua bán kính radian &amp; Cảnh báo bẫy):</b> Đổi <code>α = ' + planet.alpha + '° = ' + F('2π', String(ratio)) + ' rad</code> cho bán kính <code>R = ' + F('s', 'α<sub>rad</sub>') + ' = ' + F(String(circ), '2π') + ' km</code>, nhân ngược <code>2πR</code> thu lại đúng <code>C = ' + ansStr + ' km</code> (tránh bẫy dùng nhầm nửa vòng tròn <code>180° / α</code> ra <code>' + trapHalf + ' km</code>!).</p>'
      };
    },

    209: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { m1: 20, m2: 60, kStr: '3/4', kNum: 0.75, tanA: 2.5, nWall: 220 },
        { m1: 20, m2: 60, kStr: '3/4', kNum: 0.75, tanA: 1.25, nWall: 440 },
        { m1: 16, m2: 64, kStr: '3/4', kNum: 0.75, tanA: 2.0, nWall: 280 },
        { m1: 16, m2: 64, kStr: '3/4', kNum: 0.75, tanA: 1.4, nWall: 400 },
        { m1: 24, m2: 48, kStr: '3/4', kNum: 0.75, tanA: 1.5, nWall: 320 },
        { m1: 24, m2: 48, kStr: '3/4', kNum: 0.75, tanA: 1.2, nWall: 400 },
        { m1: 12, m2: 60, kStr: '1/2', kNum: 0.5, tanA: 1.5, nWall: 240 },
        { m1: 12, m2: 60, kStr: '1/2', kNum: 0.5, tanA: 1.2, nWall: 300 }
      ]);
      var effW = Math.round((0.5 * cfg.m1 + cfg.kNum * cfg.m2) * 10);
      var ansStr = String(cfg.nWall);
      var trapNoHalf = Math.round(((cfg.m1 + cfg.m2) * 10) / cfg.tanA);
      return {
        title: 'Cân Bằng Mômen Thang Tựa Tường Nhẵn Có Người Đứng Trên Thang (CĐ 209)',
        statementHtml: '<p>Một chiếc thang cứng đồng chất khối lượng <code>m₁ = ' + cfg.m1 + ' kg</code>, chiều dài <code>L</code> tựa đầu trên <code>B</code> vào bức tường thẳng đứng hoàn toàn nhẵn (<code>μ<sub>tường</sub> = 0</code>), chân thang <code>A</code> đặt trên sàn ngang nhám sao cho thang hợp với mặt sàn góc <code>α</code> có <code>tan α = ' + cfg.tanA + '</code>. Một kỹ thuật viên khối lượng <code>m₂ = ' + cfg.m2 + ' kg</code> leo lên đứng yên tại vị trí cách chân thang <code>A</code> một đoạn bằng <code>' + cfg.kStr + '</code> chiều dài thang (<code>' + cfg.kStr + ' L</code>). Lấy <code>g = 10 m/s²</code>, thang đứng yên cân bằng. Tính độ lớn phản lực pháp tuyến <code>N<sub>B</sub></code> của bức tường tác dụng lên đầu trên của thang (theo đơn vị <code>N</code>).</p>',
        unit: 'N',
        acceptedAnswers: makeAnsList(cfg.nWall),
        tolerance: { value: cfg.nWall, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: 'Chọn trục quay tại chân thang <code>A</code> để khử đồng thời phản lực sàn <code>N<sub>A</sub></code> và ma sát nghỉ <code>f<sub>msn</sub></code>: <code>N<sub>B</sub> · (L sin α) = m₁g · (½ L cos α) + m₂g · (' + cfg.kStr + ' L cos α)</code>.',
        solutionHtml: '<p><b>Bước 1 (Phân tích hệ lực tác dụng lên hệ thang – người):</b> Tại tường nhẵn chỉ có phản lực vuông góc nằm ngang <code>N<sub>B</sub></code> (cánh tay đòn tới <code>A</code> là <code>L sin α</code>); trọng lực thang <code>P₁ = m₁g = ' + (cfg.m1 * 10) + ' N</code> đặt tại trung điểm thang (cánh tay đòn <code>½ L cos α</code>); trọng lực người <code>P₂ = m₂g = ' + (cfg.m2 * 10) + ' N</code> có cánh tay đòn <code>' + cfg.kStr + ' L cos α</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập phương trình cân bằng mômen quanh chân thang A):</b> Chọn trục quay tại <code>A</code> giúp triệt tiêu mômen của <code>N<sub>A</sub></code> và <code>f<sub>msn</sub></code>:</p>' +
          '<div class="math-block">N<sub>B</sub> · L sin α = m₁g · (' + F('1', '2') + ' L cos α) + m₂g · (' + cfg.kStr + ' L cos α)</div>' +
          '<p><b>Bước 3 (Giản ước chiều dài L &amp; Thay số tường minh):</b> Chia cả hai vế cho <code>L sin α &gt; 0</code> (sử dụng <code>' + F('cos α', 'sin α') + ' = ' + F('1', 'tan α') + '</code>, với tổng tử số mômen chuẩn hóa <code>(½m₁ + ' + cfg.kStr + 'm₂)g = ' + effW + ' N</code>):</p>' +
          '<div class="math-block">N<sub>B</sub> = ' + F('(0.5 × ' + cfg.m1 + ' + ' + cfg.kNum + ' × ' + cfg.m2 + ') × 10', String(cfg.tanA)) + ' = ' + F(String(effW), String(cfg.tanA)) + ' = <b>' + ansStr + ' N</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng lực ma sát chân thang &amp; Cảnh báo bẫy):</b> Cân bằng lực theo phương ngang cho biết lực ma sát nghỉ ở sàn đúng bằng <code>f<sub>msn</sub> = N<sub>B</sub> = ' + ansStr + ' N</code> hướng vào chân tường (tránh bẫy quên hệ số cánh tay đòn <code>1/2</code> và <code>' + cfg.kStr + '</code> dẫn tới kết quả sai <code>' + trapNoHalf + ' N</code>, hoặc nhân nhầm với <code>tan α</code> thay vì chia cho <code>tan α</code>!).</p>'
      };
    },
    210: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { v1: 1.5, v2: 0.5, toward: true, ans: 2.5 },
        { v1: 2.0, v2: 0.6, toward: true, ans: 3.2 },
        { v1: 1.8, v2: 0.4, toward: true, ans: 2.6 },
        { v1: 2.4, v2: 0.8, toward: true, ans: 4.0 },
        { v1: 1.2, v2: 0.5, toward: true, ans: 2.2 },
        { v1: 2.4, v2: 0.5, toward: false, ans: 1.4 },
        { v1: 2.5, v2: 0.5, toward: false, ans: 1.5 },
        { v1: 1.0, v2: 1.4, toward: false, ans: 1.8 }
      ]);
      var ansStr = String(cfg.ans);
      var dirPhrase = cfg.toward ? 'tiến lại gần người đó (ngược chiều đi của người)' : 'lùi ra xa người đó (cùng chiều đi của người)';
      var vgSignStr = cfg.toward ? ('−' + String(cfg.v2)) : ('+' + String(cfg.v2));
      var vImgSigned = cfg.toward ? -(cfg.v1 + 2 * cfg.v2) : +(2 * cfg.v2 - cfg.v1).toFixed(2);
      var vImgSignedDisp = vImgSigned < 0 ? ('−' + String(Math.abs(+vImgSigned.toFixed(2)))) : ('+' + String(+vImgSigned.toFixed(2)));
      var trapRelObserver = cfg.toward ? +(2 * (cfg.v1 + cfg.v2)).toFixed(2) : +(2 * Math.abs(cfg.v1 - cfg.v2)).toFixed(2);
      return {
        title: 'Động Học Ảnh Ảo Qua Gương Phẳng Chuyển Động Tịnh Tiến (CĐ 210)',
        statementHtml: '<p>Một người đi bộ thẳng đều theo phương vuông góc tiến lại gần mặt một tấm gương phẳng lớn thẳng đứng với tốc độ <code>v₁ = ' + cfg.v1 + ' m/s</code> đối với mặt đất. Đồng thời, tấm gương được xe trượt đẩy chuyển động thẳng đều dọc theo phương pháp tuyến đó theo chiều <b>' + dirPhrase + '</b> với tốc độ <code>v₂ = ' + cfg.v2 + ' m/s</code> đối với mặt đất. Tính tốc độ của ảnh người đó qua gương đối với mặt đất (theo đơn vị <code>m/s</code>).</p>',
        unit: 'm/s',
        acceptedAnswers: makeAnsList(cfg.ans),
        tolerance: { value: cfg.ans, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: 'Chọn trục <code>Ox</code> vuông góc mặt gương theo chiều người bước tới gương: từ tính đối xứng <code>x<sub>gương</sub> = (x<sub>người</sub> + x<sub>ảnh</sub>)/2</code>, lấy đạo hàm theo thời gian thu được <code>v<sub>ảnh</sub> = 2v<sub>gương</sub> − v<sub>người</sub></code>.',
        solutionHtml: '<p><b>Bước 1 (Chọn trục tọa độ gắn với mặt đất &amp; Xác định dấu vận tốc):</b> Chọn trục <code>Ox</code> nằm ngang gắn với mặt đất, chiều dương hướng từ người tới gương. Khi đó vận tốc của người là <code>v<sub>người</sub> = +' + cfg.v1 + ' m/s</code> và vận tốc của gương là <code>v<sub>gương</sub> = ' + vgSignStr + ' m/s</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập hệ thức đối xứng tọa độ qua gương phẳng):</b> Tại mọi thời điểm <code>t</code>, mặt gương luôn là mặt phẳng trung trực của đoạn nối vật thật và ảnh ảo nên <code>x<sub>gương</sub>(t) − x<sub>người</sub>(t) = x<sub>ảnh</sub>(t) − x<sub>gương</sub>(t)</code>, suy ra <code>x<sub>ảnh</sub>(t) = 2x<sub>gương</sub>(t) − x<sub>người</sub>(t)</code>. Lấy tốc độ biến thiên tọa độ theo thời gian:</p>' +
          '<div class="math-block">v<sub>ảnh</sub> = 2 · v<sub>gương</sub> − v<sub>người</sub></div>' +
          '<p><b>Bước 3 (Thay số đại số kèm dấu &amp; Lấy độ lớn tốc độ):</b> Thay <code>v<sub>gương</sub> = ' + vgSignStr + ' m/s</code> và <code>v<sub>người</sub> = +' + cfg.v1 + ' m/s</code>:</p>' +
          '<div class="math-block">v<sub>ảnh</sub> = 2 × (' + vgSignStr + ') − (' + cfg.v1 + ') = ' + vImgSignedDisp + ' m/s &nbsp;⇒&nbsp; |v<sub>ảnh</sub>| = <b>' + ansStr + ' m/s</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng trong hệ quy chiếu gắn với gương &amp; Cảnh báo bẫy):</b> Đối với gương, vận tốc của người là <code>v<sub>1G</sub> = v<sub>người</sub> − v<sub>gương</sub></code> nên ảnh chuyển động đối xứng với gương là <code>−v<sub>1G</sub></code>; chuyển về đất <code>v<sub>ảnh</sub> = −v<sub>1G</sub> + v<sub>gương</sub> = 2v<sub>gương</sub> − v<sub>người</sub></code> khớp tuyệt đối (tránh bẫy tính nhầm tốc độ của ảnh <i>so với chính người quan sát</i> là <code>' + trapRelObserver + ' m/s</code>!).</p>'
      };
    },

    211: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { Php: 200, Qwm: 8000, t1: 10, t2: 20, t3: 8 },
        { Php: 200, Qwm: 7200, t1: 9, t2: 18, t3: 6 },
        { Php: 150, Qwm: 6000, t1: 10, t2: 20, t3: 6 },
        { Php: 150, Qwm: 6000, t1: 12, t2: 20, t3: 8 },
        { Php: 100, Qwm: 4800, t1: 8, t2: 16, t3: 6 },
        { Php: 250, Qwm: 9000, t1: 10, t2: 18, t3: 6 },
        { Php: 300, Qwm: 9600, t1: 12, t2: 24, t3: 8 },
        { Php: 100, Qwm: 7200, t1: 9, t2: 18, t3: 12 }
      ]);
      var P1 = cfg.Php + cfg.Qwm / cfg.t1;
      var P2 = cfg.Php + cfg.Qwm / cfg.t2;
      var P3 = cfg.Php + cfg.Qwm / cfg.t3;
      var QkJ = Math.round((cfg.Qwm * 60) / 1000);
      var ansStr = String(cfg.t3);
      var trapNoLoss = +((P1 * cfg.t1) / P3).toFixed(2);
      return {
        title: 'Đun Nước Bằng Bếp Điện Có Công Suất Tỏa Nhiệt Hao Phí Không Đổi (CĐ 211)',
        statementHtml: '<p>Đun sôi cùng một ấm nước (từ cùng nhiệt độ ban đầu tới khi sôi) trong phòng có công suất thất thoát nhiệt ra không khí bên ngoài không đổi là <code>P<sub>hp</sub></code>: nếu dùng bếp điện công suất <code>P₁ = ' + P1 + ' W</code> thì mất thời gian <code>t₁ = ' + cfg.t1 + ' phút</code>; nếu dùng bếp điện công suất <code>P₂ = ' + P2 + ' W</code> thì mất <code>t₂ = ' + cfg.t2 + ' phút</code>. Hỏi nếu dùng bếp điện có công suất <code>P₃ = ' + P3 + ' W</code> thì đun sôi ấm nước đó mất bao nhiêu <code>phút</code>?</p>',
        unit: 'phút',
        acceptedAnswers: makeAnsList(cfg.t3),
        tolerance: { value: cfg.t3, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: 'Nhiệt lượng có ích nước thu vào không đổi: <code>Q<sub>ích</sub> = (P₁ − P<sub>hp</sub>)t₁ = (P₂ − P<sub>hp</sub>)t₂ = (P₃ − P<sub>hp</sub>)t₃</code>; giải hai vế đầu tìm <code>P<sub>hp</sub></code> rồi suy ra <code>t₃</code>.',
        solutionHtml: '<p><b>Bước 1 (Thiết lập phương trình cân bằng công suất nhiệt hiệu dụng):</b> Trong suốt quá trình đun, công suất thực tế mà nước hấp thụ được bằng hiệu giữa công suất bếp cấp và công suất hao phí ra môi trường <code>P<sub>ích</sub> = P − P<sub>hp</sub></code>. Vì đun cùng một lượng nước trên cùng khoảng tăng nhiệt độ nên nhiệt lượng có ích <code>Q<sub>ích</sub></code> là bất biến.</p>' +
          '<p><b>Bước 2 (Giải tìm công suất hao phí P<sub>hp</sub>):</b> Từ hai lần đun đầu tiên ta có <code>(P₁ − P<sub>hp</sub>) · t₁ = (P₂ − P<sub>hp</sub>) · t₂</code>:</p>' +
          '<div class="math-block">P<sub>hp</sub> = ' + F('P₁ · t₁ − P₂ · t₂', 't₂ − t₁') + ' = ' + F(String(P1) + ' × ' + String(cfg.t1) + ' − ' + String(P2) + ' × ' + String(cfg.t2), String(cfg.t2) + ' − ' + String(cfg.t1)) + ' = ' + F(String(P1 * cfg.t1 - P2 * cfg.t2), String(cfg.t2 - cfg.t1)) + ' = ' + cfg.Php + ' W</div>' +
          '<p><b>Bước 3 (Tính nhiệt lượng có ích &amp; Thời gian đun t₃):</b> Tích năng lượng có ích theo đơn vị <code>W·phút</code> là <code>(P₁ − P<sub>hp</sub>) · t₁ = (' + P1 + ' − ' + cfg.Php + ') × ' + cfg.t1 + ' = ' + cfg.Qwm + ' W·phút</code> (tương đương <code>' + QkJ + ' kJ</code>), suy ra:</p>' +
          '<div class="math-block">t₃ = ' + F('(P₁ − P<sub>hp</sub>) · t₁', 'P₃ − P<sub>hp</sub>') + ' = ' + F(String(cfg.Qwm), String(P3) + ' − ' + String(cfg.Php)) + ' = ' + F(String(cfg.Qwm), String(P3 - cfg.Php)) + ' = <b>' + ansStr + ' phút</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng chéo &amp; Cảnh báo bẫy):</b> Kiểm tra ở lần 2: <code>(' + P2 + ' − ' + cfg.Php + ') × ' + cfg.t2 + ' = ' + cfg.Qwm + ' W·phút</code> và lần 3: <code>(' + P3 + ' − ' + cfg.Php + ') × ' + ansStr + ' = ' + cfg.Qwm + ' W·phút</code> (khớp 100%; tránh bẫy bỏ qua hao phí lấy tỉ lệ nghịch thô <code>P₁t₁ / P₃ = ' + trapNoLoss + ' phút</code>!).</p>'
      };
    },

    212: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { k: 4, a: 4, b: 3 },
        { k: 4, a: 3, b: 4 },
        { k: 5, a: 3, b: 2 },
        { k: 5, a: 4, b: 1 },
        { k: 3, a: 5, b: 2 },
        { k: 6, a: 3, b: 1 },
        { k: 10, a: 3, b: 1 },
        { k: 5, a: 4, b: 3 },
        { k: 3, a: 4, b: 3 },
        { k: 8, a: 3, b: 2 }
      ]);
      var h = cfg.k * cfg.a * cfg.a;
      var y = cfg.k * cfg.b * cfg.b;
      var H = h + y;
      var xRange = 2 * cfg.k * cfg.a * cfg.b;
      var rootHY = cfg.k * cfg.a * cfg.b;
      var ansStr = String(xRange);
      return {
        title: 'Định Luật Phun Thủy Lực Torricelli & Tầm Xa Tia Nước Chạm Sàn (CĐ 212)',
        statementHtml: '<p>Một bình hình trụ tiết diện rất rộng đặt trên sàn nằm ngang chứa nước đứng yên tới độ cao không đổi <code>H = ' + H + ' cm</code>. Trên thành thẳng đứng của bình, tại vị trí cách mặt sàn độ cao <code>y = ' + y + ' cm</code>, người ta mở một lỗ tròn nhỏ nhẵn cho tia nước phun theo phương nằm ngang ra ngoài không khí. Bỏ qua ma sát nhớt và sức cản không khí, tính tầm xa ngang <code>x</code> kể từ chân thành bình đến điểm tia nước chạm sàn (theo đơn vị <code>cm</code>).</p>',
        unit: 'cm',
        acceptedAnswers: makeAnsList(xRange),
        tolerance: { value: xRange, relTol: 0.005, absTol: 0.2 },
        answerDisplay: ansStr,
        hintHtml: 'Độ sâu của lỗ phun dưới mặt thoáng là <code>h = H − y</code>; tốc độ phun ngang Torricelli là <code>v₀ = √(2gh)</code> và thời gian rơi tự do chạm sàn là <code>t = √(2y/g)</code>, kết hợp khử <code>g</code> cho công thức đối xứng <code>x = 2√(h · y)</code>.',
        solutionHtml: '<p><b>Bước 1 (Xác định độ sâu cột nước áp lực h dưới mặt thoáng):</b> Tổng chiều cao cột nước là <code>H = ' + H + ' cm</code>, lỗ mở cách đáy sàn <code>y = ' + y + ' cm</code> nên lỗ nằm sâu dưới mặt thoáng tự do một đoạn <code>h = H − y = ' + H + ' − ' + y + ' = ' + h + ' cm</code>.</p>' +
          '<p><b>Bước 2 (Kết hợp định luật Bernoulli – Torricelli và động học ném ngang):</b> Do tiết diện bình rất rộng so với lỗ nhỏ, áp dụng phương trình Bernoulli từ mặt thoáng tới lỗ phun cho tốc độ phun ngang <code>v₀ = √(2gh)</code>. Tia nước rời lỗ chuyển động như vật ném ngang từ độ cao <code>y</code> mất thời gian rơi <code>t = √(' + F('2y', 'g') + ')</code>:</p>' +
          '<div class="math-block">x = v₀ · t = √(2gh) · √(' + F('2y', 'g') + ') = 2 · √(h · y)</div>' +
          '<p><b>Bước 3 (Thay số tường minh không phụ thuộc gia tốc g):</b> Thay <code>h = ' + h + ' cm</code> và <code>y = ' + y + ' cm</code> (với <code>h · y = ' + (h * y) + ' = ' + rootHY + '²</code>):</p>' +
          '<div class="math-block">x = 2 × √(' + h + ' × ' + y + ') = 2 × ' + rootHY + ' = <b>' + ansStr + ' cm</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bất đẳng thức đường tròn Torricelli &amp; Cảnh báo bẫy):</b> Theo bất đẳng thức Cauchy <code>x = 2√(hy) ≤ h + y = H = ' + H + ' cm</code> (ở đây <code>' + ansStr + ' cm ≤ ' + H + ' cm</code> hoàn toàn hợp lí, và lỗ đối xứng ở độ cao <code>y′ = ' + h + ' cm</code> cũng cho cùng tầm xa <code>' + ansStr + ' cm</code>! Tránh bẫy quên hệ số <code>2</code> ra <code>' + rootHY + ' cm</code> hoặc thay nhầm <code>H</code> vào chỗ của <code>h</code>).</p>'
      };
    },

    213: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { L: 27, ell: 2, occ: 52, D: 2 },
        { L: 27, ell: 2, occ: 102, D: 3 },
        { L: 27, ell: 2, occ: 127, D: 3.2 },
        { L: 22, ell: 2, occ: 52, D: 3 },
        { L: 22, ell: 2, occ: 42, D: 2.5 },
        { L: 22, ell: 2, occ: 102, D: 4 },
        { L: 26, ell: 1, occ: 41, D: 1.5 },
        { L: 26, ell: 1, occ: 81, D: 2.75 }
      ]);
      var dCm = cfg.L - cfg.ell;
      var dImgAbsCm = cfg.occ - cfg.ell;
      var dM = +(dCm / 100).toFixed(2);
      var dImgAbsM = +(dImgAbsCm / 100).toFixed(2);
      var term1 = +(1 / dM).toFixed(2);
      var term2 = +(1 / dImgAbsM).toFixed(2);
      var trapPlus = +(term1 + term2).toFixed(2);
      var ansStr = String(cfg.D);
      return {
        title: 'Độ Tụ Thấu Kính Hội Tụ Sửa Tật Mắt Viễn Thị Đeo Cách Mắt (CĐ 213)',
        statementHtml: '<p>Một người bị tật viễn thị có điểm cực cận cách mắt khoảng <code>OC<sub>C</sub> = ' + cfg.occ + ' cm</code>. Để đọc rõ trang sách đặt gần mắt nhất tại vị trí cách mắt <code>L = ' + cfg.L + ' cm</code>, người này đeo một thấu kính hội tụ mỏng đặt cách mắt một đoạn <code>ℓ = ' + cfg.ell + ' cm</code>. Tính độ tụ <code>D</code> của thấu kính cần đeo (theo đơn vị điốp, <code>dp</code>).</p>',
        unit: 'dp',
        acceptedAnswers: makeAnsList(cfg.D),
        tolerance: { value: cfg.D, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: 'Tính mọi khoảng cách từ quang tâm <code>O<sub>k</sub></code> của kính (không phải từ mắt!): vật cách kính <code>d = L − ℓ</code>, ảnh ảo tạo tại điểm cực cận <code>C<sub>C</sub></code> nên <code>d′ = −(OC<sub>C</sub> − ℓ) &lt; 0</code>; đổi sang mét rồi dùng <code>D = 1/d + 1/d′</code>.',
        solutionHtml: '<p><b>Bước 1 (Quy đổi khoảng cách từ mắt sang khoảng cách tới quang tâm kính O<sub>k</sub>):</b> Kính đặt cách mắt <code>ℓ = ' + cfg.ell + ' cm</code> nên trang sách cách kính một khoảng <code>d = L − ℓ = ' + cfg.L + ' − ' + cfg.ell + ' = ' + dCm + ' cm = ' + dM + ' m</code>.</p>' +
          '<p><b>Bước 2 (Xác định vị trí &amp; Dấu của ảnh ảo tại điểm cực cận C<sub>C</sub>):</b> Để đọc được ở vị trí gần nhất này (mắt điều tiết tối đa), kính phải tạo ra <b>ảnh ảo</b> cùng chiều nằm đúng tại điểm cực cận <code>C<sub>C</sub></code> ở trước kính, nên <code>d′ = −(OC<sub>C</sub> − ℓ) = −(' + cfg.occ + ' − ' + cfg.ell + ') = −' + dImgAbsCm + ' cm = −' + dImgAbsM + ' m</code>.</p>' +
          '<p><b>Bước 3 (Áp dụng công thức độ tụ thấu kính mỏng chuẩn SI):</b> Thay <code>d = ' + dM + ' m</code> và <code>d′ = −' + dImgAbsM + ' m</code> vào <code>D = ' + F('1', 'f') + ' = ' + F('1', 'd') + ' + ' + F('1', 'd′') + '</code>:</p>' +
          '<div class="math-block">D = ' + F('1', String(dM)) + ' + ' + F('1', '−' + String(dImgAbsM)) + ' = ' + term1 + ' − ' + term2 + ' = <b>' + ansStr + ' dp</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng tiêu cự hội tụ &amp; Cảnh báo bẫy):</b> Kính có <code>D = +' + ansStr + ' dp &gt; 0</code> ứng với thấu kính hội tụ tiêu cự <code>f = ' + +(100 / cfg.D).toFixed(2) + ' cm &gt; d = ' + dCm + ' cm</code> nên chắc chắn tạo ảnh ảo xa hơn vật (tránh hai bẫy chết người: quên dấu trừ của ảnh ảo <code>d′ &lt; 0</code> ra <code>+' + trapPlus + ' dp</code>, hoặc quên trừ khoảng cách đeo kính <code>ℓ = ' + cfg.ell + ' cm</code>!).</p>'
      };
    },

    214: function (rng) {
      rng = ensureRng(rng);
      var cfg = rng.pick([
        { d1: 16, k1: 0.80, d2: 4, k2: 0.05, t1: 120, t2: 20, r: 4, tg: 100 },
        { d1: 12, k1: 0.90, d2: 6, k2: 0.15, t1: 100, t2: 20, r: 3, tg: 80 },
        { d1: 10, k1: 0.80, d2: 5, k2: 0.08, t1: 140, t2: 20, r: 5, tg: 120 },
        { d1: 20, k1: 1.40, d2: 5, k2: 0.05, t1: 180, t2: 20, r: 7, tg: 160 },
        { d1: 8, k1: 0.72, d2: 8, k2: 0.09, t1: 115, t2: 25, r: 8, tg: 105 },
        { d1: 15, k1: 1.35, d2: 5, k2: 0.05, t1: 220, t2: 20, r: 9, tg: 200 },
        { d1: 12, k1: 0.60, d2: 4, k2: 0.05, t1: 170, t2: 20, r: 4, tg: 140 },
        { d1: 18, k1: 0.90, d2: 6, k2: 0.10, t1: 160, t2: 20, r: 3, tg: 125 }
      ]);
      var jFlux = +((cfg.k1 * (cfg.t1 - cfg.tg)) / (cfg.d1 / 100)).toFixed(1);
      var ansStr = String(cfg.tg);
      var trapMid = +((cfg.t1 + cfg.t2) / 2).toFixed(1);
      return {
        title: 'Dẫn Nhiệt Dừng Fourier Qua Vách Tường Ghép Hai Lớp Vật Liệu (CĐ 214)',
        statementHtml: '<p>Một vách buồng nhiệt phẳng rộng gồm hai lớp vật liệu ghép áp sát lý tưởng vào nhau: lớp gạch chịu nhiệt bên trong dày <code>d₁ = ' + cfg.d1 + ' cm</code> có hệ số dẫn nhiệt <code>k₁ = ' + cfg.k1.toFixed(2) + ' W/(m·K)</code>, lớp xốp cách nhiệt bên ngoài dày <code>d₂ = ' + cfg.d2 + ' cm</code> có hệ số dẫn nhiệt <code>k₂ = ' + cfg.k2.toFixed(2) + ' W/(m·K)</code>. Mặt trong của lớp gạch được duy trì ở nhiệt độ không đổi <code>t₁ = ' + cfg.t1 + ' °C</code> và mặt ngoài của lớp xốp ở <code>t₂ = ' + cfg.t2 + ' °C</code>. Khi quá trình truyền nhiệt đã đạt trạng thái dừng ổn định, tính nhiệt độ <code>t<sub>g</sub></code> tại mặt phẳng tiếp giáp giữa hai lớp (theo đơn vị <code>°C</code>).</p>',
        unit: '°C',
        acceptedAnswers: makeAnsList(cfg.tg),
        tolerance: { value: cfg.tg, relTol: 0.005, absTol: 0.2 },
        answerDisplay: ansStr,
        hintHtml: 'Ở chế độ dẫn nhiệt dừng 1 chiều không có nguồn nhiệt nội tại, mật độ dòng nhiệt Fourier truyền qua hai lớp bằng nhau: <code>k₁(t₁ − t<sub>g</sub>)/d₁ = k₂(t<sub>g</sub> − t₂)/d₂</code>.',
        solutionHtml: '<p><b>Bước 1 (Thiết lập định luật Fourier &amp; Tương tự điện trở nhiệt nối tiếp):</b> Ở trạng thái dừng ổn định, mật độ dòng nhiệt <code>J (W/m²)</code> đi qua một đơn vị diện tích của lớp gạch bên trong phải bằng hệt mật độ dòng nhiệt đi qua lớp xốp bên ngoài:</p>' +
          '<div class="math-block">J = ' + F('k₁ · (t₁ − t<sub>g</sub>)', 'd₁') + ' = ' + F('k₂ · (t<sub>g</sub> − t₂)', 'd₂') + '</div>' +
          '<p><b>Bước 2 (Đặt tỉ số độ dẫn nhiệt diện tích r):</b> Chia hai hệ số <code>G₁ = ' + F('k₁', 'd₁') + '</code> và <code>G₂ = ' + F('k₂', 'd₂') + '</code> (cùng đổi <code>d₁, d₂</code> theo <code>cm</code> nên hệ số <code>10<sup>−2</sup></code> tự giản ước): <code>r = ' + F('k₁ · d₂', 'k₂ · d₁') + ' = ' + F(cfg.k1.toFixed(2) + ' × ' + String(cfg.d2), cfg.k2.toFixed(2) + ' × ' + String(cfg.d1)) + ' = ' + cfg.r + '</code>.</p>' +
          '<p><b>Bước 3 (Giải phương trình bậc nhất tìm nhiệt độ mặt tiếp giáp t<sub>g</sub>):</b> Từ <code>r · (t₁ − t<sub>g</sub>) = t<sub>g</sub> − t₂</code> rút ra trung bình gia quyền:</p>' +
          '<div class="math-block">t<sub>g</sub> = ' + F('r · t₁ + t₂', 'r + 1') + ' = ' + F(String(cfg.r) + ' × ' + String(cfg.t1) + ' + ' + String(cfg.t2), String(cfg.r) + ' + 1') + ' = ' + F(String(cfg.r * cfg.t1 + cfg.t2), String(cfg.r + 1)) + ' = <b>' + ansStr + ' °C</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng mật độ dòng nhiệt SI &amp; Cảnh báo bẫy):</b> Kiểm tra dòng nhiệt chuẩn SI qua lớp 1: <code>J₁ = ' + cfg.k1.toFixed(2) + ' × (' + cfg.t1 + ' − ' + ansStr + ') / ' + (cfg.d1 / 100).toFixed(2) + ' = ' + jFlux + ' W/m²</code>; qua lớp 2: <code>J₂ = ' + cfg.k2.toFixed(2) + ' × (' + ansStr + ' − ' + cfg.t2 + ') / ' + (cfg.d2 / 100).toFixed(2) + ' = ' + jFlux + ' W/m²</code> (khớp tuyệt đối! Tránh bẫy lấy trung bình cộng <code>' + trapMid + ' °C</code> hoặc bỏ quên tỉ số bề dày <code>d₁ / d₂</code>).</p>'
      };
    },

    215: function (rng) {
      rng = ensureRng(rng);
      var R = rng.pick([12, 24, 36, 48, 60]);
      var mode = rng.pick([
        {
          pairLabel: 'hai đỉnh đối diện trên <b>đường chéo chính không gian</b> <code>A</code> và <code>C′</code>',
          symName: 'R<sub>AC′</sub>',
          num: 5,
          den: 6,
          symExplain: 'Do đối xứng quay bậc 3 quanh trục chéo chính <code>AC′</code>, ba đỉnh kề <code>A</code> là <code>{B, D, A′}</code> có cùng điện thế (chập thành nút <code>M</code>) và ba đỉnh kề <code>C′</code> là <code>{C, B′, D′}</code> có cùng điện thế (chập thành nút <code>N</code>). Mạch thu gọn thành 3 tầng nối tiếp: <code>3</code> cạnh song song từ <code>A</code> tới <code>M</code> (<code>R/3</code>) nối tiếp <code>6</code> cạnh song song giữa <code>M–N</code> (<code>R/6</code>) nối tiếp <code>3</code> cạnh song song từ <code>N</code> tới <code>C′</code> (<code>R/3</code>), tổng <code>R/3 + R/6 + R/3 = 5R/6</code>.'
        },
        {
          pairLabel: '<b>hai đỉnh kề nhau trên cùng một cạnh</b> <code>A</code> và <code>B</code>',
          symName: 'R<sub>AB</sub>',
          num: 7,
          den: 12,
          symExplain: 'Nhờ mặt phẳng đối xứng chéo <code>ABC′D′</code> chứa cạnh <code>AB</code>, cặp đỉnh <code>{D, A′}</code> đẳng thế (chập lại) và cặp đỉnh <code>{C, B′}</code> đẳng thế (chập lại). Nhánh vòng ngoài (gồm 11 cạnh còn lại ngoài cạnh trực tiếp <code>AB</code>) thu gọn thành điện trở nối tiếp–song song có giá trị <code>7R/5</code>, mắc song song trực tiếp với cạnh <code>AB = R</code> cho <code>(R × 7R/5)/(R + 7R/5) = 7R/12</code>.'
        },
        {
          pairLabel: 'hai đỉnh đối diện trên <b>đường chéo một mặt đáy</b> <code>A</code> và <code>C</code>',
          symName: 'R<sub>AC</sub>',
          num: 3,
          den: 4,
          symExplain: 'Nhờ mặt phẳng đối xứng <code>ACC′A′</code> nên <code>B ≡ D</code> và <code>B′ ≡ D′</code>; đồng thời mặt phẳng trung trực đảo <code>A ↔ C</code> cho bốn đỉnh <code>{B, D, B′, D′}</code> có cùng thế trung bình nên hai cạnh đứng <code>BB′</code> và <code>DD′</code> không có dòng điện chạy qua. Mạch quy về nhánh đáy <code>R/2 + R/2 = R</code> mắc song song với nhánh tầng trên <code>R + R/2 + R/2 + R = 3R</code>, cho <code>(R × 3R)/(R + 3R) = 3R/4</code>.'
        }
      ]);
      var rEq = (R * mode.num) / mode.den;
      var ansStr = String(rEq);
      return {
        title: 'Đối Xứng Đẳng Thế Khối Lập Phương 12 Điện Trở Đồng Nhất (CĐ 215)',
        statementHtml: '<p>Một khung dây dẫn không gian gồm <code>12</code> điện trở giống hệt nhau, mỗi cạnh có điện trở <code>R = ' + R + ' Ω</code>, được hàn thành <code>12</code> cạnh của hình lập phương <code>ABCD.A′B′C′D′</code> (trong đó <code>AA′, BB′, CC′, DD′</code> là bốn cạnh bên song song). Tính điện trở tương đương của toàn khung khi nối hai cực nguồn điện vào ' + mode.pairLabel + ' (theo đơn vị <code>Ω</code>).</p>',
        unit: 'Ω',
        acceptedAnswers: makeAnsList(rEq),
        tolerance: { value: rEq, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: 'Xác định các mặt phẳng đối xứng hình học đi qua hai cực cấp nguồn để chập các đỉnh đẳng thế (hoặc loại bỏ cạnh vuông góc đẳng thế không mang dòng), đưa khối lập phương 3D về sơ đồ phẳng nối tiếp – song song.',
        solutionHtml: '<p><b>Bước 1 (Nhận diện nhóm đối xứng hình học của hai chốt nguồn):</b> Mỗi cạnh lập phương có điện trở <code>R = ' + R + ' Ω</code>; hai chốt nối nguồn là ' + mode.pairLabel + '.</p>' +
          '<p><b>Bước 2 (Chập nút đẳng thế &amp; Rút gọn cấu trúc 3D về sơ đồ phẳng):</b> ' + mode.symExplain + '</p>' +
          '<p><b>Bước 3 (Thay số định lượng tường minh):</b> Áp dụng tỉ số bất biến <code>' + mode.symName + ' = ' + F(String(mode.num), String(mode.den)) + ' · R</code> với <code>R = ' + R + ' Ω</code>:</p>' +
          '<div class="math-block">' + mode.symName + ' = ' + F(String(mode.num), String(mode.den)) + ' × ' + R + ' = <b>' + ansStr + ' Ω</b></div>' +
          '<p><b>Bước 4 (Đối chiếu bộ ba hằng số vàng của khối lập phương 12 cạnh):</b> Với <code>R = ' + R + ' Ω</code>, luôn nhớ thứ tự tăng dần theo khoảng cách bậc cạnh giữa hai chốt: kề cạnh <code>R<sub>AB</sub> = ' + F('7', '12') + 'R = ' + ((7 * R) / 12) + ' Ω</code> &lt; chéo mặt <code>R<sub>AC</sub> = ' + F('3', '4') + 'R = ' + ((3 * R) / 4) + ' Ω</code> &lt; chéo chính <code>R<sub>AC′</sub> = ' + F('5', '6') + 'R = ' + ((5 * R) / 6) + ' Ω</code> (tránh nhầm lẫn hệ số giữa 3 cặp đỉnh!).</p>'
      };
    }
  };

  window.PARAMETRIC_DRILL_GENERATORS = Object.assign(window.PARAMETRIC_DRILL_GENERATORS || {}, JUNIOR_DRILLS);

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI JUNIOR OLYMPIAD MỚI (32 CÂU HỎI MỚI HOÀN TOÀN)
     ======================================================================== */

  var setL1A = {
    id: 'phys_exam_v60_l1a',
    _extTag: 'phys_v60_junior_ext',
    level: 1,
    sourceBadge: 'BPhO Jr • Vanda • KHTN',
    title: 'Khám Phá Động Học Tương Đối, Lò Xo Hooke – Máy Cơ & Sự Nở Vì Nhiệt (BPhO Junior • Vanda • KHTN 6–7)',
    subtitle: 'Vận tốc tương đối mưa – xe buýt, cắt ghép lò xo Hooke, ca nô xuôi ngược dòng, hiệu suất mặt phẳng nghiêng, thang cuốn siêu thị và hiệu chỉnh nhiệt kế lệch thang.',
    description: 'Đề thi Junior Olympiad Cấp độ 1 (Lớp 6–7) tích hợp sâu 3 chuyên đề nền tảng mới (109, 110, 111): phép cộng vận tốc Galileo, biến dạng đàn hồi – máy cơ đơn giản và giãn nở nhiệt thực nghiệm.',
    durationMinutes: 45,
    questions: [
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 109,
        subExam: 4,
        sourceTag: 'BPhO Junior',
        promptHtml: 'Trong một ngày lặng gió, các giọt mưa rơi thẳng đứng đều xuống mặt đất với tốc độ <code>v₁ = 12.0 m/s</code>. Một chiếc xe buýt chạy thẳng đều trên đường nằm ngang với tốc độ <code>v₂ = 5.0 m/s</code>. Hành khách ngồi yên trên xe buýt quan sát thấy các giọt mưa bay xiên qua cửa kính với tốc độ đối với xe bằng:',
        options: [
          { key: 'A', html: '<code>7.0 m/s</code>' },
          { key: 'B', html: '<code>12.0 m/s</code>' },
          { key: 'C', html: '<code>13.0 m/s</code>' },
          { key: 'D', html: '<code>17.0 m/s</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức véc-tơ vận tốc tương đối):</b> Đối với hành khách ngồi trên xe buýt, vận tốc tương đối của giọt mưa được xác định bởi hiệu hai véc-tơ vuông góc: thành phần thẳng đứng hướng xuống <code>v₁ = 12.0 m/s</code> và thành phần nằm ngang hướng ngược chiều xe chạy có độ lớn <code>v₂ = 5.0 m/s</code>. Áp dụng định lý Pythagore cho tam giác vận tốc vuông:</p><div class="math-block">v<sub>12</sub> = √(v₁² + v₂²) = √(12.0² + 5.0²) = √(144 + 25) = √169 = <b>13.0 m/s</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>7.0 m/s = 12.0 − 5.0</code> mắc lỗi lấy hiệu đại số như hai chuyển động cùng phương cùng chiều, quên mất hai phương thẳng đứng và nằm ngang vuông góc nhau.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>12.0 m/s</code> là tốc độ rơi của mưa đối với mặt đất đứng yên, bỏ sót hoàn toàn chuyển động tịnh tiến ngang của xe buýt.</li><li><b>Phương án C [ĐÚNG]:</b> Tổng hợp đúng bộ ba Pythagore vuông góc <code>(5, 12, 13)</code> cho tốc độ tương đối của giọt mưa so với xe buýt là <code>13.0 m/s</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>17.0 m/s = 12.0 + 5.0</code> mắc lỗi cộng đại số như hai chuyển động cùng phương ngược chiều.</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 110,
        subExam: 1,
        sourceTag: 'Vanda Science',
        promptHtml: 'Một lò xo thép đồng chất tiết diện đều có chiều dài tự nhiên <code>ℓ₀ = 48.0 cm</code> và độ cứng <code>k₀ = 75 N/m</code>. Người ta cắt lò xo này thành hai phần có chiều dài tự nhiên lần lượt là <code>ℓ₁ = 16.0 cm</code> và <code>ℓ₂ = 32.0 cm</code>. Độ cứng <code>k₁</code> của đoạn lò xo ngắn <code>ℓ₁</code> có giá trị bằng:',
        options: [
          { key: 'A', html: '<code>25 N/m</code>' },
          { key: 'B', html: '<code>112.5 N/m</code>' },
          { key: 'C', html: '<code>150 N/m</code>' },
          { key: 'D', html: '<code>225 N/m</code>' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Bất biến độ cứng – chiều dài khi cắt lò xo):</b> Dưới cùng một lực kéo <code>F</code>, biến dạng chia đều cho từng vòng xoắn nên đoạn lò xo càng ngắn thì càng ít dãn hơn, nghĩa là độ cứng tỉ lệ nghịch với chiều dài tự nhiên (<code>k₁ · ℓ₁ = k₀ · ℓ₀</code>):</p><div class="math-block">k₁ = k₀ · ' + F('ℓ₀', 'ℓ₁') + ' = 75 × ' + F('48.0', '16.0') + ' = 75 × 3 = <b>225 N/m</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>25 N/m = 75 ÷ 3</code> mắc bẫy trực giác sai lầm nghiêm trọng nhất khi ngộ nhận lò xo cắt ngắn 3 lần thì độ cứng cũng giảm 3 lần.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>112.5 N/m = 75 × ' + F('48.0', '32.0') + '</code> là độ cứng <code>k₂</code> của đoạn lò xo dài <code>ℓ₂ = 32.0 cm</code> chứ không phải đoạn ngắn <code>ℓ₁</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>150 N/m = 75 × 2</code> mắc lỗi lấy tỉ số hai đoạn cắt <code>' + F('ℓ₂', 'ℓ₁') + ' = 2</code> nhân với <code>k₀</code> thay vì tỉ số <code>' + F('ℓ₀', 'ℓ₁') + ' = 3</code>.</li><li><b>Phương án D [ĐÚNG]:</b> Áp dụng chuẩn xác định luật tỉ lệ nghịch <code>k₁ = 3k₀ = 225 N/m</code> (kiểm tra ghép nối tiếp lại: <code>' + F('1', '225') + ' + ' + F('1', '112.5') + ' = ' + F('3', '225') + ' = ' + F('1', '75') + '</code> khớp hoàn toàn <code>k₀</code>).</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'thermo',
        topicId: 111,
        subExam: 2,
        sourceTag: 'KHTN Chuyên 6–7',
        promptHtml: 'Một đoạn dây cáp đồng thẳng ở nhiệt độ ban đêm <code>t₀ = 15 °C</code> có chiều dài <code>L₀ = 50.0 m</code>. Biết hệ số nở dài của đồng là <code>α = 1.7 × 10<sup>−5</sup> K<sup>−1</sup></code>. Vào buổi trưa nắng khi nhiệt độ dây cáp tăng lên tới <code>t = 55 °C</code>, chiều dài đoạn dây cáp đó đã tăng thêm một lượng <code>ΔL</code> bằng:',
        options: [
          { key: 'A', html: '<code>34 mm</code>' },
          { key: 'B', html: '<code>46.75 mm</code>' },
          { key: 'C', html: '<code>3.4 mm</code>' },
          { key: 'D', html: '<code>12.75 mm</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Công thức nở dài tuyến tính của vật rắn):</b> Độ tăng nhiệt độ của dây cáp đồng là <code>Δt = t − t₀ = 55 − 15 = 40 °C</code> (tương ứng <code>ΔT = 40 K</code>). Độ nở dài tuyến tính được tính theo chuẩn SI rồi đổi sang milimét (<code>1 m = 1000 mm</code>):</p><div class="math-block">ΔL = L₀ · α · (t − t₀) = 50.0 × (1.7 × 10<sup>−5</sup>) × 40 = 0.034 m = <b>34 mm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Nhân chuẩn xác độ tăng nhiệt độ <code>40 K</code> với <code>50.0 m</code> và đổi đúng <code>0.034 m = 34 mm</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>46.75 mm</code> mắc lỗi thay trực tiếp nhiệt độ cuối <code>t = 55 °C</code> vào công thức mà quên trừ nhiệt độ ban đầu <code>15 °C</code> (<code>50 × 1.7 × 10<sup>−5</sup> × 55 = 0.04675 m</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>3.4 mm</code> mắc lỗi đổi đơn vị từ mét sang milimét (nhân nhầm <code>100</code> của xentimét thay vì <code>1000</code>).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>12.75 mm</code> mắc lỗi nhân nhầm với nhiệt độ ban đầu <code>t₀ = 15 °C</code> thay vì độ tăng nhiệt độ <code>Δt = 40 °C</code>.</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 109,
        subExam: 1,
        sourceTag: 'Olimpiada Junior',
        promptHtml: 'Trên một đoạn sông thẳng nước chảy đều từ bến thượng lưu <code>A</code> về bến hạ lưu <code>B</code> cách nhau <code>AB = 18.0 km</code> với tốc độ dòng nước <code>v<sub>n</sub> = 3.0 km/h</code>. Một ca nô có tốc độ riêng không đổi so với nước là <code>v<sub>c</sub> = 15.0 km/h</code> xuất phát từ <code>A</code> chạy xuôi dòng tới <code>B</code>, dừng nghỉ tại bến <code>B</code> đúng <code>15 phút</code> rồi lập tức quay đầu chạy ngược dòng trở về <code>A</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi chạy xuôi dòng từ <code>A</code> đến <code>B</code>, tốc độ của ca nô đối với bờ sông là <code>18.0 km/h</code> và thời gian đi xuôi dòng là <code>1.0 giờ</code>.', isTrue: true },
          { html: 'Khi chạy ngược dòng từ <code>B</code> về <code>A</code>, tốc độ của ca nô đối với bờ sông vẫn bằng <code>15.0 km/h</code>.', isTrue: false },
          { html: 'Tổng thời gian kể từ lúc ca nô rời bến <code>A</code> cho đến khi quay về tới đúng bến <code>A</code> (kể cả thời gian nghỉ tại <code>B</code>) là <code>2 giờ 45 phút</code>.', isTrue: true },
          { html: 'Nếu thả một chiếc bè gỗ không động cơ trôi tự do theo dòng nước từ <code>A</code> đến <code>B</code> thì bè gỗ cần đúng <code>5.0 giờ</code> để trôi tới <code>B</code>.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở cộng vận tốc Galileo trên dòng sông):</b> Gọi <code>v<sub>c</sub> = 15.0 km/h</code> là tốc độ ca nô so với nước và <code>v<sub>n</sub> = 3.0 km/h</code> là tốc độ nước so với bờ; tốc độ ca nô đối với bờ khi xuôi dòng và ngược dòng lần lượt là:</p><div class="math-block">v<sub>xuôi</sub> = v<sub>c</sub> + v<sub>n</sub> = 15.0 + 3.0 = 18.0 km/h, &nbsp;&nbsp; v<sub>ngược</sub> = v<sub>c</sub> − v<sub>n</sub> = 15.0 − 3.0 = 12.0 km/h</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tốc độ xuôi dòng đối với bờ là <code>18.0 km/h</code>, nên thời gian ca nô đi hết quãng sông <code>AB = 18.0 km</code> là <code>t<sub>xuôi</sub> = ' + F('18.0', '18.0') + ' = 1.0 giờ</code>.</li><li><b>b) [SAI]:</b> Khi đi ngược dòng, dòng nước cản chuyển động của ca nô nên tốc độ đối với bờ chỉ còn <code>v<sub>ngược</sub> = 15.0 − 3.0 = <b>12.0 km/h</b></code> (con số <code>15.0 km/h</code> là tốc độ so với nước chứ không phải so với bờ!).</li><li><b>c) [ĐÚNG]:</b> Thời gian đi ngược dòng từ <code>B</code> về <code>A</code> là <code>t<sub>ngược</sub> = ' + F('18.0', '12.0') + ' = 1.5 giờ = 1 giờ 30 phút</code>. Cộng thêm <code>t<sub>xuôi</sub> = 1 giờ</code> và <code>t<sub>nghỉ</sub> = 15 phút</code> được tổng thời gian <code>1 giờ + 15 phút + 1 giờ 30 phút = <b>2 giờ 45 phút</b></code>.</li><li><b>d) [SAI]:</b> Bè gỗ không động cơ trôi tự do với đúng tốc độ dòng nước <code>v<sub>n</sub> = 3.0 km/h</code>, nên thời gian trôi từ <code>A</code> đến <code>B</code> phải là <code>t<sub>bè</sub> = ' + F('18.0', '3.0') + ' = <b>6.0 giờ</b></code> (chứ không phải <code>5.0 giờ</code>).</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 110,
        subExam: 3,
        sourceTag: 'Thực Nghiệm Máy Cơ KHTN',
        promptHtml: 'Để đưa một thùng thiết bị khối lượng <code>m = 40 kg</code> lên sàn xe tải cao <code>h = 1.5 m</code> (lấy <code>g = 10 m/s²</code>), người công nhân bắc một tấm ván phẳng dài <code>L = 5.0 m</code> làm mặt phẳng nghiêng rồi tác dụng lực kéo <code>F = 150 N</code> hướng song song với mặt ván để kéo thùng trượt thẳng đều đi lên. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Công cơ học có ích để nâng thùng thiết bị lên độ cao <code>h = 1.5 m</code> là <code>A<sub>ích</sub> = 600 J</code>.', isTrue: true },
          { html: 'Nếu mặt ván hoàn toàn nhẵn (bỏ qua ma sát), lực kéo tối thiểu song song mặt ván để kéo đều thùng hàng lên chỉ bằng <code>100 N</code>.', isTrue: false },
          { html: 'Hiệu suất cơ học của mặt phẳng nghiêng trong lần kéo thực tế này bằng <code>75%</code>.', isTrue: false },
          { html: 'Độ lớn của lực ma sát trượt xuất hiện giữa đáy thùng và mặt tấm ván là <code>30 N</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở định luật về công &amp; Hiệu suất mặt phẳng nghiêng có ma sát):</b> Trọng lượng của thùng thiết bị là <code>P = m · g = 40 × 10 = 400 N</code>. Công có ích và công toàn phần của lực kéo trên chiều dài dốc <code>L = 5.0 m</code> là:</p><div class="math-block">A<sub>ích</sub> = P · h = 400 × 1.5 = 600 J, &nbsp;&nbsp; A<sub>tp</sub> = F · L = 150 × 5.0 = 750 J</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Công có ích đúng bằng công thắng trọng lực khi nâng thẳng đứng vật lên độ cao <code>h</code>: <code>A<sub>ích</sub> = 400 × 1.5 = 600 J</code>.</li><li><b>b) [SAI]:</b> Khi không có ma sát (<code>A<sub>hp</sub> = 0</code>), theo định luật về công <code>F₀ · L = P · h ⇒ F₀ = ' + F('600', '5.0') + ' = <b>120 N</b></code> (chứ không phải <code>100 N</code>).</li><li><b>c) [SAI]:</b> Hiệu suất thực tế của mặt phẳng nghiêng là <code>H = ' + F('A<sub>ích</sub>', 'A<sub>tp</sub>') + ' × 100% = ' + F('600', '750') + ' × 100% = <b>80%</b></code> (không phải <code>75%</code>).</li><li><b>d) [ĐÚNG]:</b> Phần công hao phí dùng để thắng ma sát trượt trên suốt chiều dài ván là <code>A<sub>hp</sub> = A<sub>tp</sub> − A<sub>ích</sub> = 750 − 600 = 150 J = F<sub>ms</sub> · L</code>, suy ra lực ma sát trượt <code>F<sub>ms</sub> = ' + F('150', '5.0') + ' = <b>30 N</b></code> (khớp với <code>F − F₀ = 150 − 120 = 30 N</code>).</li></ul>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 109,
        subExam: 2,
        sourceTag: 'Kvant Junior',
        unit: 'bậc',
        acceptedAnswers: ['72', '72.0', '72,0'],
        tolerance: { value: 72, relTol: 0, absTol: 0 },
        placeholder: 'Nhập số bậc thang cuốn...',
        promptHtml: 'Một thang cuốn siêu thị đang chạy đều đi lên. Lần thứ nhất, một học sinh bước đều đi lên cùng chiều thang với tốc độ <code>1 bậc/giây</code> (so với mặt thang) thì đếm được đúng <code>18 bậc</code> là lên hết thang. Lần thứ hai, học sinh đó bước nhanh hơn với tốc độ <code>3 bậc/giây</code> (so với mặt thang, vẫn đi lên cùng chiều thang) thì đếm được đúng <code>36 bậc</code> là lên hết thang. Tính tổng số bậc <code>N</code> nhìn thấy của thang cuốn khi thang đứng yên.',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đặt ẩn tốc độ chạy của thang cuốn):</b> Gọi <code>N (bậc)</code> là số bậc lộ ra giữa hai sàn của thang cuốn khi đứng yên và <code>u (bậc/giây)</code> là tốc độ đùn bậc đi lên không đổi của thang cuốn. Ở lần 1 học sinh bước <code>v₁ = 1 bậc/s</code> đếm được <code>n₁ = 18 bậc</code>; ở lần 2 bước <code>v₂ = 3 bậc/s</code> đếm được <code>n₂ = 36 bậc</code>.</p><p><b>Bước 2 (Thiết lập hệ phương trình cộng bậc thang):</b> Thời gian học sinh đứng trên thang ở mỗi lần lần lượt là <code>t₁ = ' + F('n₁', 'v₁') + ' = ' + F('18', '1') + ' = 18 s</code> và <code>t₂ = ' + F('n₂', 'v₂') + ' = ' + F('36', '3') + ' = 12 s</code>. Tổng số bậc <code>N</code> bằng số bậc học sinh tự bước cộng với số bậc do thang cuốn tự đưa lên trong thời gian đó:</p><div class="math-block">N = n₁ + u · t₁ = 18 + 18u &nbsp;&nbsp;và&nbsp;&nbsp; N = n₂ + u · t₂ = 36 + 12u</div><p><b>Bước 3 (Giải hệ phương trình &amp; Thay số tường minh):</b> Cho hai vế bằng nhau <code>18 + 18u = 36 + 12u ⇔ 6u = 18 ⇒ u = 3 bậc/s</code>. Thay ngược <code>u = 3 bậc/s</code> vào phương trình của <code>N</code>:</p><div class="math-block">N = 18 + 18 × 3 = 18 + 54 = <b>72 bậc</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy):</b> Kiểm tra ở lần 2 với <code>u = 3 bậc/s</code>: tổng tốc độ đi lên đối với sàn nhà là <code>3 + 3 = 6 bậc/s</code> trong <code>12 s</code> đi hết đúng <code>6 × 12 = 72 bậc</code> (khớp tuyệt đối! Tránh bẫy lấy trung bình cộng số bậc hoặc lập nhầm <code>N = n₁ − u · t₁</code> của trường hợp đi ngược chiều thang cuốn).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 110,
        subExam: 2,
        sourceTag: 'Vanda Science',
        unit: 'cm',
        acceptedAnswers: ['15', '15.0', '15,0'],
        tolerance: { value: 15, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập tổng độ dãn (cm)...',
        promptHtml: 'Hai lò xo nhẹ có độ cứng lần lượt là <code>k₁ = 100 N/m</code> và <code>k₂ = 400 N/m</code> được ghép <b>nối tiếp</b> với nhau rồi treo thẳng đứng vào giá cố định. Treo vào đầu dưới của hệ hai lò xo một quả cân khối lượng <code>m = 1.2 kg</code> đứng yên ở vị trí cân bằng (lấy <code>g = 10 m/s²</code>, các lò xo biến dạng trong giới hạn đàn hồi). Tính tổng độ dãn <code>Δℓ</code> của hệ hai lò xo (theo đơn vị <code>cm</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Độ cứng hai lò xo nhẹ là <code>k₁ = 100 N/m</code>, <code>k₂ = 400 N/m</code>; quả cân treo ở đầu dưới có khối lượng <code>m = 1.2 kg</code> sinh ra trọng lực kéo <code>P = m · g = 1.2 × 10 = 12.0 N</code>.</p><p><b>Bước 2 (Phân tích lực căng trong ghép nối tiếp &amp; Độ cứng tương đương):</b> Vì hai lò xo rất nhẹ ghép nối tiếp nên mọi tiết diện dọc theo cả hai lò xo đều chịu cùng một lực kéo căng bằng đúng trọng lực <code>F₁ = F₂ = P = 12.0 N</code>. Tổng độ dãn của hệ bằng tổng độ dãn của từng lò xo (hoặc tính qua <code>' + F('1', 'k<sub>nt</sub>') + ' = ' + F('1', 'k₁') + ' + ' + F('1', 'k₂') + '</code>):</p><div class="math-block">Δℓ = Δℓ₁ + Δℓ₂ = ' + F('P', 'k₁') + ' + ' + F('P', 'k₂') + '</div><p><b>Bước 3 (Thay số tường minh &amp; Quy đổi sang cm):</b> Thay <code>P = 12.0 N</code>, <code>k₁ = 100 N/m</code>, <code>k₂ = 400 N/m</code>:</p><div class="math-block">Δℓ = ' + F('12.0', '100') + ' + ' + F('12.0', '400') + ' = 0.12 m + 0.03 m = 0.15 m = <b>15 cm</b></div><p><b>Bước 4 (Kiểm chứng qua độ cứng tương đương &amp; Cảnh báo bẫy):</b> Kiểm tra bằng công thức ghép nối tiếp: <code>k<sub>nt</sub> = ' + F('k₁ · k₂', 'k₁ + k₂') + ' = ' + F('100 × 400', '100 + 400') + ' = 80 N/m ⇒ Δℓ = ' + F('12.0', '80') + ' = 0.15 m = 15 cm</code> (khớp 100%; tuyệt đối tránh bẫy dùng nhầm công thức ghép song song <code>k₁ + k₂ = 500 N/m</code> ra <code>2.4 cm</code>!).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 111,
        subExam: 1,
        sourceTag: 'BPhO Junior',
        unit: '°C',
        acceptedAnswers: ['40', '40.0', '40,0'],
        tolerance: { value: 40, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập nhiệt độ thực (°C)...',
        promptHtml: 'Một nhiệt kế thủy ngân có ống mao quản hình trụ tiết diện đều nhưng thang chia bị in lệch: khi nhúng ngập bầu vào nước đá đang tan ở <code>0 °C</code> thì cột thủy ngân chỉ vạch <code>−3.0°</code>, còn khi đặt trong hơi nước đang sôi ở <code>100 °C</code> (áp suất chuẩn) thì cột thủy ngân chỉ vạch <code>107.0°</code>. Khi đặt nhiệt kế này vào một chậu nước ấm thấy nó chỉ vạch <code>41.0°</code>, nhiệt độ thực <code>t</code> của chậu nước là bao nhiêu <code>°C</code>?',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt hai điểm chuẩn cố định trên thang lệch):</b> Mốc nước đá đang tan <code>t₀ = 0 °C</code> ứng với số chỉ <code>x₀ = −3.0°</code>; mốc hơi nước sôi <code>t₁₀₀ = 100 °C</code> ứng với số chỉ <code>x₁₀₀ = 107.0°</code>. Như vậy khoảng nhiệt độ thực <code>100 °C</code> ứng với tổng số độ chia trên nhiệt kế lệch là <code>Δx<sub>chuẩn</sub> = 107.0 − (−3.0) = 110.0 vạch</code>.</p><p><b>Bước 2 (Thiết lập tỉ lệ nội suy tuyến tính của cột chất lỏng):</b> Vì ống mao quản có tiết diện đều nên độ dâng dài của cột thủy ngân tỉ lệ thuận bậc nhất với độ tăng nhiệt độ thực:</p><div class="math-block">' + F('t − 0', '100 − 0') + ' = ' + F('x − x₀', 'x₁₀₀ − x₀') + ' &nbsp;⇒&nbsp; t = 100 × ' + F('x − x₀', 'x₁₀₀ − x₀') + '</div><p><b>Bước 3 (Thay số tường minh):</b> Khi nhiệt kế chỉ <code>x = 41.0°</code>, số vạch dâng lên tính từ mốc nước đá tan là <code>x − x₀ = 41.0 − (−3.0) = 44.0 vạch</code>:</p><div class="math-block">t = 100 × ' + F('44.0', '110.0') + ' = 100 × 0.40 = <b>40 °C</b></div><p><b>Bước 4 (Kiểm chứng độ lớn mỗi vạch &amp; Cảnh báo bẫy):</b> Mỗi <code>1 vạch</code> trên nhiệt kế lệch tương ứng <code>' + F('100', '110') + ' = ' + F('10', '11') + ' °C</code>; nhân với <code>44 vạch</code> từ mốc băng tan cho đúng <code>44 × ' + F('10', '11') + ' = 40 °C</code> (tránh bẫy quên dấu trừ khi tính <code>41.0 − (−3.0)</code> thành <code>38.0</code> hoặc chỉ cộng <code>41.0 + 3.0 = 44.0 °C</code> mà quên chia cho <code>1.10</code>!).</p>'
      }
    ]
  };

  var setL1B = {
    id: 'phys_exam_v60_l1b',
    _extTag: 'phys_v60_junior_ext',
    level: 1,
    sourceBadge: 'IJSO Jr • Kangaroo Science',
    title: 'Tĩnh Điện Học, Từ Trường La Bàn – Rơ-le & Thiên Văn Thiếu Niên Eratosthenes (IJSO Junior • Kangaroo Science)',
    subtitle: 'Lượng tử điện tích electron, chia sẻ điện tích tiếp xúc, tổng hợp từ trường la bàn – cuộn dây rơ-le, Eratosthenes, tín hiệu Sao Mộc, buồng tối Mặt Trời và bình tràn nở khối.',
    description: 'Đề thi tổng hợp Junior Olympiad Cấp độ 1 (Lớp 6–7) xoáy sâu vào Tĩnh điện – Từ trường la bàn (112) và Thiên văn học đo đạc (113), kết hợp đua vòng tròn (109) và giãn nở khối chất lỏng (111).',
    durationMinutes: 45,
    questions: [
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 112,
        subExam: 2,
        sourceTag: 'IJSO Junior',
        promptHtml: 'Sau khi cọ xát một thanh êbônit khô vào mảnh dạ, thanh êbônit tích điện âm với điện tích <code>q = −9.6 × 10<sup>−9</sup> C</code>. Biết mỗi hạt electron mang điện tích nguyên tố có độ lớn <code>e = 1.6 × 10<sup>−19</sup> C</code>. Nhận định nào sau đây mô tả đúng bản chất quá trình nhiễm điện này?',
        options: [
          { key: 'A', html: 'Thanh êbônit đã mất bớt <code>6.0 × 10<sup>10</sup></code> hạt electron truyền sang mảnh dạ.' },
          { key: 'B', html: 'Thanh êbônit đã nhận thêm <code>6.0 × 10<sup>10</sup></code> hạt electron chuyển từ mảnh dạ sang.' },
          { key: 'C', html: 'Thanh êbônit đã nhận thêm <code>6.0 × 10<sup>9</sup></code> hạt electron chuyển từ mảnh dạ sang.' },
          { key: 'D', html: 'Thanh êbônit đã mất bớt <code>6.0 × 10<sup>10</sup></code> hạt proton truyền từ hạt nhân sang mảnh dạ.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Định luật lượng tử điện tích):</b> Trong hiện tượng nhiễm điện do cọ xát giữa hai vật rắn, chỉ có các <b>electron</b> ở lớp vỏ nguyên tử mới dịch chuyển từ vật này sang vật kia. Vì thanh êbônit tích điện <b>âm</b> (<code>q &lt; 0</code>) nên nó đã <b>nhận thêm electron</b> từ mảnh dạ với số lượng hạt là:</p><div class="math-block">N = ' + F('|q|', 'e') + ' = ' + F('9.6 × 10<sup>−9</sup>', '1.6 × 10<sup>−19</sup>') + ' = <b>6.0 × 10<sup>10</sup> hạt electron</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Sai chiều dịch chuyển electron — vật mất bớt electron sẽ thiếu hụt điện âm nên phải tích điện <i>dương</i> (đó là mảnh dạ chứ không phải thanh êbônit).</li><li><b>Phương án B [ĐÚNG]:</b> Xác định chuẩn xác vật nhiễm điện âm là vật nhận thêm electron và tính đúng tỉ số lũy thừa <code>10<sup>−9 − (−19)</sup> = 10<sup>10</sup></code> cho <code>6.0 × 10<sup>10</sup></code> hạt.</li><li><b>Phương án C [SAI]:</b> Tính sai số mũ lũy thừa cơ số <code>10</code> khi chia <code>10<sup>−9</sup></code> cho <code>10<sup>−19</sup></code> làm hụt mất một bậc <code>10</code>.</li><li><b>Phương án D [SAI]:</b> Sai bản chất cấu tạo nguyên tử — các proton liên kết rất chặt trong hạt nhân nguyên tử nên hoàn toàn không thể bứt ra để di chuyển khi cọ xát cơ học.</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 113,
        subExam: 1,
        sourceTag: 'Kangaroo Science',
        promptHtml: 'Trong một phép đo trắc địa kiểu Eratosthenes trên một hành tinh hình cầu, vào đúng giữa trưa tại trạm <code>A</code> tia nắng chiếu thẳng đứng xuống đáy giếng sâu (góc bóng <code>0°</code>). Cùng thời điểm đó, tại trạm <code>B</code> nằm thẳng hướng Bắc trên cùng kinh tuyến cách <code>A</code> cung tròn dài <code>s = 600 km</code>, tia nắng hợp với cọc tiêu thẳng đứng góc <code>α = 9.0°</code> (coi chùm sáng từ ngôi sao mẹ là song song). Chu vi <code>C</code> của hành tinh này bằng:',
        options: [
          { key: 'A', html: '<code>5400 km</code>' },
          { key: 'B', html: '<code>12000 km</code>' },
          { key: 'C', html: '<code>24000 km</code>' },
          { key: 'D', html: '<code>48000 km</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích hình học Eratosthenes trên đường tròn kinh tuyến):</b> Hai phương thẳng đứng tại <code>A</code> và <code>B</code> đồng quy tại tâm <code>O</code> của hành tinh. Do chùm tia sáng chiếu tới <code>A</code> và <code>B</code> song song với nhau nên góc ở tâm chắn cung <code>AB</code> bằng đúng góc nghiêng của tia sáng tại <code>B</code>: <code>∠AOB = α = 9.0°</code>. Lập tỉ lệ với toàn bộ đường tròn kinh tuyến <code>360°</code>:</p><div class="math-block">C = s × ' + F('360°', 'α') + ' = 600 × ' + F('360°', '9.0°') + ' = 600 × 40 = <b>24000 km</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>5400 km = 600 × 9</code> mắc lỗi lấy quãng đường nhân trực tiếp với số đo độ của góc <code>α</code> (sai cả công thức hình học lẫn thứ nguyên).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>12000 km = 600 × ' + F('180°', '9.0°') + '</code> mắc lỗi chỉ tính nửa vòng kinh tuyến (từ cực Bắc tới cực Nam ứng với <code>180°</code>) thay vì cả chu vi khép kín <code>360°</code>.</li><li><b>Phương án C [ĐÚNG]:</b> Cung <code>9.0°</code> bằng đúng <code>' + F('1', '40') + '</code> đường tròn <code>360°</code>, nhân với <code>600 km</code> thu được chính xác chu vi <code>24000 km</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>48000 km</code> mắc lỗi nhân đôi thừa hệ số <code>2</code> sau khi đã dùng <code>360°</code> (nhầm lẫn giữa công thức chu vi <code>2πR</code> và tỉ lệ góc <code>360°</code>).</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 109,
        subExam: 3,
        sourceTag: 'Vanda Science',
        promptHtml: 'Hai robot tự hành xuất phát đồng thời từ cùng một vạch đích trên đường chạy thử hình tròn khép kín có chu vi <code>C = 480 m</code>, chuyển động đều <b>cùng chiều</b> với tốc độ không đổi lần lượt là <code>v₁ = 9.0 m/s</code> và <code>v₂ = 3.0 m/s</code>. Khoảng thời gian ngắn nhất kể từ lúc xuất phát đến khi robot nhanh đuổi kịp (vượt hơn đúng 1 vòng sân) robot chậm là:',
        options: [
          { key: 'A', html: '<code>80 s</code>' },
          { key: 'B', html: '<code>40 s</code>' },
          { key: 'C', html: '<code>53.3 s</code>' },
          { key: 'D', html: '<code>160 s</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Phân tích động học tương đối trên quỹ đạo tròn khép kín):</b> Khi hai robot xuất phát cùng vị trí và chạy cùng chiều, lần gặp lại đầu tiên xảy ra khi quãng đường đi được của robot nhanh lớn hơn quãng đường của robot chậm đúng bằng một chu vi đường tròn (<code>S₁ − S₂ = C</code>):</p><div class="math-block">(v₁ − v₂) · Δt = C &nbsp;⇒&nbsp; Δt = ' + F('C', 'v₁ − v₂') + ' = ' + F('480', '9.0 − 3.0') + ' = ' + F('480', '6.0') + ' = <b>80 s</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Tốc độ vượt tương đối là <code>6.0 m/s</code>, sau <code>80 s</code> robot 1 đi được <code>720 m</code> (<code>1.5</code> vòng) và robot 2 đi được <code>240 m</code> (<code>0.5</code> vòng), gặp lại nhau đúng tại điểm đối xứng vạch xuất phát.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>40 s = ' + F('480', '9.0 + 3.0') + '</code> mắc lỗi cộng hai tốc độ (chỉ đúng khi hai robot chạy <i>ngược chiều</i> nhau trên vòng tròn).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>53.3 s ≈ ' + F('480', '9.0') + '</code> chỉ là thời gian để riêng robot 1 hoàn thành 1 vòng sân khi giả sử robot 2 đứng yên.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>160 s = ' + F('480', '3.0') + '</code> chỉ là chu kỳ chạy hết 1 vòng sân của robot chậm <code>v₂</code>.</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'elec',
        topicId: 112,
        subExam: 3,
        sourceTag: 'IJSO Junior — Điện Từ',
        promptHtml: 'Tại tâm một bàn gỗ nằm ngang, thành phần nằm ngang của từ trường Trái Đất hướng thẳng về phương Bắc với độ lớn <code>B<sub>Đ</sub> = 24.0 μT</code>. Người ta đặt tại tâm bàn một kim la bàn nhỏ quay tự do trong mặt phẳng ngang và bố trí một cuộn dây dẫn gồm <code>N = 250 vòng</code> có tổng điện trở <code>R = 8.0 Ω</code>. Khi nối hai đầu cuộn dây vào nguồn điện không đổi <code>U = 12.0 V</code> (điện trở trong không đáng kể), cuộn dây sinh ra tại vị trí la bàn một từ trường đều nằm ngang hướng thẳng về phương Đông có độ lớn <code>B<sub>c</sub> = 24.0 μT</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Cường độ dòng điện chạy qua cuộn dây là <code>I = 1.5 A</code> và sức từ động của cuộn dây đạt <code>375 A·vòng</code>.', isTrue: true },
          { html: 'Độ lớn cảm ứng từ tổng hợp theo phương nằm ngang tại vị trí đặt kim la bàn bằng <code>48.0 μT</code>.', isTrue: false },
          { html: 'Khi đạt cân bằng mới, cực Bắc của kim la bàn quay lệch khỏi hướng Bắc một góc <code>45°</code> về phía Đông.', isTrue: true },
          { html: 'Nếu đảo ngược hai cực của nguồn điện <code>12.0 V</code> nối vào cuộn dây thì kim la bàn sẽ quay trở về chỉ đúng hướng Bắc ban đầu.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở định luật Ohm, sức từ động &amp; Quy tắc hình bình hành từ trường):</b> Dòng điện qua cuộn dây là <code>I = ' + F('U', 'R') + ' = ' + F('12.0', '8.0') + ' = 1.5 A</code>. Tại tâm bàn, kim la bàn định hướng dọc theo véc-tơ cảm ứng từ tổng hợp nằm ngang của hai thành phần vuông góc <code>B<sub>Đ</sub></code> (hướng Bắc) và <code>B<sub>c</sub></code> (hướng Đông):</p><div class="math-block">B<sub>th</sub> = √(B<sub>Đ</sub>² + B<sub>c</sub>²), &nbsp;&nbsp;&nbsp; tan α = ' + F('B<sub>c</sub>', 'B<sub>Đ</sub>') + '</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Dòng điện không đổi qua cuộn dây là <code>I = 1.5 A</code>, do đó sức từ động của cuộn dây bằng <code>F<sub>m</sub> = N · I = 250 × 1.5 = <b>375 A·vòng</b></code>.</li><li><b>b) [SAI]:</b> Vì phương Bắc và phương Đông vuông góc nhau (<code>90°</code>) nên không được cộng đại số mà phải tổng hợp Pythagore: <code>B<sub>th</sub> = √(24.0² + 24.0²) = 24.0√2 ≈ <b>33.94 μT</b></code> (nhỏ hơn <code>48.0 μT</code>).</li><li><b>c) [ĐÚNG]:</b> Góc lệch <code>α</code> của kim la bàn khỏi hướng Bắc về phía Đông thỏa mãn <code>tan α = ' + F('24.0', '24.0') + ' = 1 ⇒ α = <b>45°</b></code> (chỉ hướng Đông – Bắc).</li><li><b>d) [SAI]:</b> Khi đảo cực nguồn điện, dòng điện qua cuộn dây đổi chiều làm từ trường cuộn dây <code>B<sub>c</sub></code> đảo sang hướng <b>Tây</b> (vẫn giữ độ lớn <code>24.0 μT</code>), khiến kim la bàn quay lệch <code>45°</code> về phía <b>Tây</b> (hướng Tây – Bắc) chứ không chỉ hướng Bắc (chỉ khi ngắt khóa điện để <code>I = 0</code> kim mới về hướng Bắc!).</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 113,
        subExam: 3,
        sourceTag: 'Thiên Văn Thiếu Niên Quốc Tế',
        promptHtml: 'Xét Trái Đất và Sao Mộc chuyển động tròn gần đều cùng chiều quanh Mặt Trời trong cùng mặt phẳng quỹ đạo với bán kính lần lượt là <code>R<sub>Đ</sub> = 1.00 AU</code> (chu kỳ <code>T<sub>Đ</sub> = 1.00 năm</code>) và <code>R<sub>M</sub> = 5.20 AU</code> (chu kỳ <code>T<sub>M</sub> = 12.00 năm</code>). Biết đơn vị thiên văn <code>1 AU = 1.50 × 10<sup>8</sup> km</code> và tốc độ ánh sáng cũng như sóng vô tuyến trong chân không là <code>c = 3.00 × 10<sup>5</sup> km/s</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Ánh sáng phát ra từ Mặt Trời cần khoảng thời gian <code>5000 s</code> để truyền tới Trái Đất.', isTrue: false },
          { html: 'Khi Sao Mộc ở vị trí xung đối gần Trái Đất nhất (Mặt Trời – Trái Đất – Sao Mộc thẳng hàng cùng phía), khoảng cách giữa hai hành tinh là <code>4.20 AU</code>.', isTrue: true },
          { html: 'Tại vị trí xung đối đó, một bức ảnh số do tàu thăm dò quanh Sao Mộc phát bằng sóng vô tuyến về Trái Đất mất thời gian truyền một chiều là <code>35 phút</code>.', isTrue: true },
          { html: 'Khoảng thời gian giữa hai lần Sao Mộc xung đối liên tiếp (chu kỳ giao hội nhìn từ Trái Đất) bằng <code>11.00 năm</code>.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở trễ truyền sóng điện từ liên hành tinh &amp; Chu kỳ giao hội):</b> Thời gian truyền sóng một chiều trên khoảng cách <code>d</code> là <code>Δt = ' + F('d', 'c') + '</code>; chu kỳ giao hội của hai hành tinh chuyển động cùng chiều quanh Mặt Trời tuân theo công thức hiệu vận tốc góc:</p><div class="math-block">' + F('1', 'T<sub>gh</sub>') + ' = ' + F('1', 'T<sub>Đ</sub>') + ' − ' + F('1', 'T<sub>M</sub>') + '</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [SAI]:</b> Khoảng cách Mặt Trời – Trái Đất là <code>1.00 AU = 1.50 × 10<sup>8</sup> km</code>, nên thời gian ánh sáng truyền tới Trái Đất chỉ bằng <code>t = ' + F('1.50 × 10<sup>8</sup>', '3.00 × 10<sup>5</sup>') + ' = <b>500 s</b></code> (<code>8 phút 20 giây</code>, chứ không phải <code>5000 s</code>).</li><li><b>b) [ĐÚNG]:</b> Tại vị trí xung đối, Trái Đất nằm xen giữa Mặt Trời và Sao Mộc trên cùng một bán trục nên khoảng cách giữa hai hành tinh là <code>d<sub>min</sub> = R<sub>M</sub> − R<sub>Đ</sub> = 5.20 − 1.00 = <b>4.20 AU</b></code>.</li><li><b>c) [ĐÚNG]:</b> Với <code>1 AU</code> ứng với <code>500 s</code> truyền sáng, quãng đường một chiều <code>4.20 AU</code> có thời gian truyền tín hiệu là <code>Δt = 4.20 × 500 s = 2100 s = ' + F('2100', '60') + ' = <b>35 phút</b></code>.</li><li><b>d) [SAI]:</b> Áp dụng công thức giao hội: <code>' + F('1', 'T<sub>gh</sub>') + ' = ' + F('1', '1.00') + ' − ' + F('1', '12.00') + ' = ' + F('11', '12') + ' năm<sup>−1</sup> ⇒ T<sub>gh</sub> = ' + F('12', '11') + ' ≈ <b>1.09 năm</b></code> (cứ khoảng <code>399 ngày</code> Trái Đất lại bắt kịp Sao Mộc một lần, không phải lấy hiệu <code>12 − 1 = 11 năm</code>!).</li></ul>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 112,
        subExam: 1,
        sourceTag: 'IJSO Junior',
        unit: 'nC',
        acceptedAnswers: ['5', '5.0', '5,0'],
        tolerance: { value: 5, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập điện tích q′₃ (nC)...',
        promptHtml: 'Ba quả cầu kim loại nhỏ giống hệt nhau được gắn trên các giá cách điện cô lập mang điện tích ban đầu lần lượt là <code>q₁ = +18.0 nC</code>, <code>q₂ = −6.0 nC</code> và <code>q₃ = +4.0 nC</code>. Trước hết cho quả cầu <code>1</code> chạm vào quả cầu <code>2</code> rồi tách ra; sau đó cho quả cầu <code>2</code> chạm vào quả cầu <code>3</code> rồi tách ra. Tính điện tích cuối cùng <code>q′₃</code> của quả cầu <code>3</code> (theo đơn vị <code>nC</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Kiểm tra tổng điện tích hệ cô lập):</b> Điện tích ban đầu của ba quả cầu kim loại đồng nhất là <code>q₁ = +18.0 nC</code>, <code>q₂ = −6.0 nC</code>, <code>q₃ = +4.0 nC</code> (tổng đại số toàn hệ là <code>Q<sub>tổng</sub> = 18.0 − 6.0 + 4.0 = +16.0 nC</code>).</p><p><b>Bước 2 (Xét lần tiếp xúc thứ nhất giữa quả cầu 1 và quả cầu 2):</b> Khi hai quả cầu kim loại giống hệt nhau tiếp xúc, điện tích tổng cộng chia đều cho mỗi quả:</p><div class="math-block">q′₁ = q′₂ = ' + F('q₁ + q₂', '2') + ' = ' + F('18.0 + (−6.0)', '2') + ' = ' + F('12.0', '2') + ' = +6.0 nC</div><p><b>Bước 3 (Xét lần tiếp xúc thứ hai giữa quả cầu 2 và quả cầu 3):</b> Đưa quả cầu <code>2</code> (đang mang điện tích <code>q′₂ = +6.0 nC</code>) chạm vào quả cầu <code>3</code> (<code>q₃ = +4.0 nC</code>):</p><div class="math-block">q″₂ = q′₃ = ' + F('q′₂ + q₃', '2') + ' = ' + F('6.0 + 4.0', '2') + ' = ' + F('10.0', '2') + ' = <b>5 nC</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn điện tích &amp; Cảnh báo bẫy):</b> Sau hai lần chạm, ba quả cầu mang điện tích lần lượt là <code>+6.0 nC</code>, <code>+5.0 nC</code> và <code>+5.0 nC</code>; tổng cộng <code>6.0 + 5.0 + 5.0 = +16.0 nC = Q<sub>tổng</sub></code> (khớp 100%; tránh bẫy lấy trung bình cộng của cả 3 quả <code>' + F('16.0', '3') + ' ≈ 5.33 nC</code> hoặc cộng trị tuyệt đối quên dấu âm của <code>q₂</code>!).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 113,
        subExam: 4,
        sourceTag: 'BPhO Junior',
        unit: '×10⁶ km',
        acceptedAnswers: ['1.4', '1,4', '1.40', '1,40'],
        tolerance: { value: 1.4, relTol: 0.005, absTol: 0.02 },
        placeholder: 'Nhập đường kính Mặt Trời (×10⁶ km)...',
        promptHtml: 'Nhóm học sinh thiên văn dùng một ống buồng tối lỗ kim (camera obscura) dài <code>L = 3.00 m</code> hướng thẳng trục ống về phía tâm đĩa Mặt Trời, thu được trên màn mờ ở đáy ống một ảnh tròn sáng rõ nét của Mặt Trời có đường kính <code>d = 28.0 mm</code>. Biết khoảng cách từ Trái Đất tới Mặt Trời là <code>R = 1.50 × 10<sup>8</sup> km</code>. Tính đường kính thực <code>D</code> của Mặt Trời từ phép đo trên (theo đơn vị <code>×10⁶ km</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đồng nhất hệ đơn vị tỉ số):</b> Chiều dài buồng tối là <code>L = 3.00 m = 3000 mm</code>; đường kính ảnh trên màn là <code>d = 28.0 mm</code>; khoảng cách từ lỗ kim đến Mặt Trời là <code>R = 1.50 × 10<sup>8</sup> km = 150 × 10<sup>6</sup> km</code>.</p><p><b>Bước 2 (Thiết lập định lý truyền thẳng ánh sáng &amp; Tam giác đồng dạng):</b> Các tia sáng từ hai mép đối diện của đĩa Mặt Trời đi thẳng qua lỗ kim nhỏ tạo thành hai tam giác cân đối đỉnh đồng dạng có tỉ số đường kính đáy bằng tỉ số chiều cao:</p><div class="math-block">' + F('D', 'R') + ' = ' + F('d', 'L') + ' &nbsp;⇒&nbsp; D = R · ' + F('d', 'L') + '</div><p><b>Bước 3 (Thay số tường minh):</b> Thay <code>R = 150 × 10<sup>6</sup> km</code>, <code>d = 28.0 mm</code> và <code>L = 3000 mm</code>:</p><div class="math-block">D = (150 × 10<sup>6</sup> km) × ' + F('28.0 mm', '3000 mm') + ' = ' + F('150 × 28.0', '3000') + ' × 10<sup>6</sup> km = <b>1.4 ×10⁶ km</b></div><p><b>Bước 4 (Kiểm chứng góc trông Mặt Trời &amp; Cảnh báo bẫy):</b> Đường kính góc của Mặt Trời tính từ thí nghiệm là <code>α = ' + F('28.0', '3000') + ' ≈ 0.00933 rad ≈ 0.535°</code> (<code>32 phút cung</code>, hoàn toàn khớp thực tế thiên văn học! Tránh bẫy quên đổi <code>d = 28.0 mm</code> và <code>L = 3.00 m</code> về cùng đơn vị khiến sai lệch <code>1000</code> lần).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 111,
        subExam: 3,
        sourceTag: 'Vseros Junior',
        unit: 'cm³',
        acceptedAnswers: ['4.8', '4,8', '4.80', '4,80'],
        tolerance: { value: 4.8, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập thể tích chất lỏng tràn ra (cm³)...',
        promptHtml: 'Một lọ thủy tinh đo tỉ trọng có dung tích ở <code>t₁ = 20 °C</code> là <code>V₀ = 200.0 cm³</code>, chứa đầy tới miệng chất lỏng glixêrin ở <code>20 °C</code>. Người ta đun nóng từ từ cả lọ và chất lỏng bên trong lên tới nhiệt độ <code>t₂ = 70 °C</code>. Biết hệ số nở khối của glixêrin là <code>β₁ = 5.00 × 10<sup>−4</sup> K<sup>−1</sup></code> và hệ số nở khối của thủy tinh làm lọ là <code>β₂ = 0.20 × 10<sup>−4</sup> K<sup>−1</sup></code>. Tính thể tích glixêrin tràn ra khỏi miệng lọ (theo đơn vị <code>cm³</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Độ tăng nhiệt độ):</b> Dung tích ban đầu của cả lọ và glixêrin ở <code>20 °C</code> là <code>V₀ = 200.0 cm³</code>; độ tăng nhiệt độ là <code>Δt = t₂ − t₁ = 70 − 20 = 50 °C</code> (<code>ΔT = 50 K</code>); hệ số nở khối chất lỏng <code>β₁ = 5.00 × 10<sup>−4</sup> K<sup>−1</sup></code> lớn hơn của lọ thủy tinh <code>β₂ = 0.20 × 10<sup>−4</sup> K<sup>−1</sup></code>.</p><p><b>Bước 2 (Thiết lập công thức nở khối biểu kiến của bình tràn):</b> Khi tăng nhiệt độ thêm <code>Δt</code>, thể tích chất lỏng tăng thêm <code>ΔV₁ = V₀ · β₁ · Δt</code>, đồng thời dung tích chứa của lọ thủy tinh cũng nở rộng thêm <code>ΔV₂ = V₀ · β₂ · Δt</code>. Lượng chất lỏng thực sự tràn qua miệng lọ bằng hiệu hai độ tăng thể tích đó:</p><div class="math-block">ΔV<sub>tràn</sub> = ΔV₁ − ΔV₂ = V₀ · (β₁ − β₂) · Δt</div><p><b>Bước 3 (Thay số tường minh):</b> Hiệu hệ số nở khối biểu kiến là <code>β₁ − β₂ = (5.00 − 0.20) × 10<sup>−4</sup> = 4.80 × 10<sup>−4</sup> K<sup>−1</sup></code>:</p><div class="math-block">ΔV<sub>tràn</sub> = 200.0 × (4.80 × 10<sup>−4</sup>) × 50 = 10000 × 4.80 × 10<sup>−4</sup> = <b>4.8 cm³</b></div><p><b>Bước 4 (Kiểm chứng từng phần &amp; Cảnh báo bẫy):</b> Glixêrin nở thêm <code>200 × 5.00 × 10<sup>−4</sup> × 50 = 5.0 cm³</code> trong khi lọ thủy tinh nở rộng thêm <code>200 × 0.20 × 10<sup>−4</sup> × 50 = 0.2 cm³</code>, nên chỉ tràn ra <code>5.0 − 0.2 = 4.8 cm³</code> (tránh bẫy coi lọ không nở vì nhiệt dẫn đến kết quả sai <code>5.0 cm³</code>!).</p>'
      }
    ]
  };

  var setL2A = {
    id: 'phys_exam_v60_l2a',
    _extTag: 'phys_v60_junior_ext',
    level: 2,
    sourceBadge: 'Chuyên Lý • BPhO IPC • Vseros',
    title: 'Cân Bằng Mômen Vật Rắn, Hệ Gương Phẳng Quay & Mạch Điện Đốt Nhiệt – Chiết Áp (Chuyên Lý KHTN/ĐHSP • BPhO IPC • Vseros 8–9)',
    subtitle: 'Đĩa khoét lỗ khối lượng âm, thang tựa tường nhẵn, trọng tâm dầm không đồng chất, hệ hai gương phẳng hợp góc – chu trình Fermat, ấm điện hai dây đốt, chiết áp có tải và ghép đèn cực đại.',
    description: 'Đề thi tuyển sinh Vào 10 Chuyên Vật lí & Junior Olympiad Cấp độ 2 (Lớp 8–9) bao quát sâu Tĩnh học vật rắn (209), Hệ gương phẳng hợp góc – gương động (210) và Mạch điện đốt nhiệt – chiết áp (211).',
    durationMinutes: 60,
    questions: [
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mech',
        topicId: 209,
        subExam: 2,
        sourceTag: 'Chuyên KHTN Hà Nội',
        promptHtml: 'Một bản kim loại mỏng phẳng đồng chất hình tròn bán kính <code>R = 30.0 cm</code> tâm <code>O</code> bị khoét bỏ một lỗ hình tròn bán kính <code>r = 15.0 cm</code> tiếp xúc trong với mép đĩa lớn và đi qua tâm <code>O</code>. Khoảng cách <code>OG</code> từ tâm <code>O</code> đến trọng tâm <code>G</code> của phần bản kim loại còn lại là:',
        options: [
          { key: 'A', html: '<code>3.75 cm</code>' },
          { key: 'B', html: '<code>5.0 cm</code>' },
          { key: 'C', html: '<code>7.5 cm</code>' },
          { key: 'D', html: '<code>10.0 cm</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Phương pháp bù khối lượng / khối lượng âm):</b> Bản tròn nguyên vẹn diện tích <code>S₀ = πR²</code> có trọng tâm tại <code>O</code>. Phần lỗ bị khoét có bán kính <code>r = ' + F('R', '2') + '</code> nên diện tích bằng <code>S₁ = πr² = ' + F('1', '4') + 'S₀</code> và tâm lỗ <code>O₁</code> cách <code>O</code> đoạn <code>OO₁ = R − r = 15.0 cm</code>. Phần còn lại có diện tích <code>S₂ = S₀ − S₁ = ' + F('3', '4') + 'S₀</code> và trọng tâm <code>G</code> nằm đối diện với <code>O₁</code> qua tâm <code>O</code> thỏa mãn cân bằng mômen diện tích quanh <code>O</code>:</p><div class="math-block">S₂ · OG = S₁ · OO₁ &nbsp;⇔&nbsp; (' + F('3', '4') + 'S₀) · OG = (' + F('1', '4') + 'S₀) × 15.0 &nbsp;⇒&nbsp; OG = ' + F('15.0', '3') + ' = <b>5.0 cm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>3.75 cm = ' + F('15.0', '4') + '</code> mắc bẫy chia cho tổng diện tích đĩa nguyên <code>S₀</code> thay vì diện tích phần còn lại <code>S₂ = ' + F('3', '4') + 'S₀</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Tỉ số diện tích lỗ khoét trên phần còn lại là <code>' + F('1/4', '3/4') + ' = ' + F('1', '3') + '</code>, nhân với <code>OO₁ = 15.0 cm</code> cho kết quả chính xác <code>OG = 5.0 cm</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>7.5 cm = ' + F('15.0', '2') + '</code> mắc lỗi lập tỉ số theo bán kính bậc nhất <code>' + F('r', 'R') + ' = ' + F('1', '2') + '</code> thay vì tỉ số diện tích bậc hai <code>' + F('r²', 'R²') + ' = ' + F('1', '4') + '</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>10.0 cm</code> là khoảng cách từ trọng tâm <code>G</code> đến tâm lỗ khoét <code>O₁</code> (<code>20.0 cm</code> chia đôi sai) hoặc lấy nhầm <code>' + F('2', '3') + ' × 15.0 cm</code>.</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 210,
        subExam: 3,
        sourceTag: 'Vseros Lớp 8–9',
        promptHtml: 'Hai tấm gương phẳng lớn quay mặt phản xạ vào nhau và hợp với nhau góc nhị diện <code>α = 45°</code>. Đặt một điểm sáng nhỏ <code>S</code> nằm trên mặt phẳng phân giác của góc giữa hai gương. Tổng số ảnh ảo phân biệt của <code>S</code> tạo bởi hệ hai gương phẳng là:',
        options: [
          { key: 'A', html: '<code>7 ảnh</code>' },
          { key: 'B', html: '<code>8 ảnh</code>' },
          { key: 'C', html: '<code>6 ảnh</code>' },
          { key: 'D', html: '<code>9 ảnh</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Phân tích quỹ tích ảnh trên đường tròn tâm giao tuyến O):</b> Tất cả các ảnh qua phép phản xạ liên tiếp trên hai gương đều nằm trên đường tròn tâm <code>O</code> bán kính <code>OS</code>. Xét thương số chia góc toàn phần <code>n = ' + F('360°', 'α') + ' = ' + F('360°', '45°') + ' = 8</code>. Vì <code>n = 8</code> là một số nguyên chẵn nên hai ảnh bậc thứ tư của hai chuỗi phản xạ gặp nhau và trùng khít tại điểm đối xứng với <code>S</code> qua giao tuyến <code>O</code> (ngoài vùng phản xạ tiếp theo của cả hai gương):</p><div class="math-block">N = ' + F('360°', 'α') + ' − 1 = 8 − 1 = <b>7 ảnh ảo phân biệt</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Trừ đi <code>1</code> do sự trùng khít của cặp ảnh cuối cùng ở góc <code>180°</code> (và chính điểm vật <code>S</code> chiếm vị trí thứ 8 trên đa giác đều 8 đỉnh), thu được đúng <code>7 ảnh</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>8 ảnh</code> mắc lỗi quên trừ <code>1</code> (đếm trùng hai ảnh bậc 4 vốn nhập làm một tại điểm đối tâm qua <code>O</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>6 ảnh</code> mắc lỗi trừ hai lần (tưởng nhầm cả ảnh bậc 3 cũng trùng nhau).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>9 ảnh</code> mắc lỗi thay dấu trừ bằng dấu cộng (<code>n + 1</code>).</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 211,
        subExam: 1,
        sourceTag: 'BPhO Intermediate',
        promptHtml: 'Một ấm điện có hai dây đốt nóng <code>R₁</code> và <code>R₂</code> dùng trên cùng hiệu điện thế nguồn <code>U</code> không đổi (bỏ qua sự tỏa nhiệt hao phí ra môi trường). Nếu chỉ dùng dây <code>R₁</code> thì đun sôi ấm nước mất <code>t₁ = 15 phút</code>; nếu chỉ dùng dây <code>R₂</code> thì đun sôi cùng lượng nước đó mất <code>t₂ = 30 phút</code>. Nếu mắc <b>nối tiếp</b> hai dây <code>R₁</code> và <code>R₂</code> vào nguồn <code>U</code> đó thì thời gian đun sôi lượng nước trên là:',
        options: [
          { key: 'A', html: '<code>10 phút</code>' },
          { key: 'B', html: '<code>22.5 phút</code>' },
          { key: 'C', html: '<code>45 phút</code>' },
          { key: 'D', html: '<code>20 phút</code>' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1 (Phân tích định luật Joule – Lenz với hiệu điện thế nguồn U không đổi):</b> Để đun sôi cùng lượng nước cần cung cấp cùng nhiệt lượng <code>Q = ' + F('U²', 'R') + ' · t</code>, suy ra ở cùng nguồn <code>U</code> thì thời gian đun tỉ lệ thuận với điện trở mạch đốt: <code>R₁ = ' + F('U² · t₁', 'Q') + '</code> và <code>R₂ = ' + F('U² · t₂', 'Q') + '</code>. Khi mắc <b>nối tiếp</b> hai dây đốt (<code>R<sub>nt</sub> = R₁ + R₂</code>), điện trở tăng lên nên công suất giảm và thời gian đun bằng tổng hai thời gian:</p><div class="math-block">t<sub>nt</sub> = ' + F('Q · (R₁ + R₂)', 'U²') + ' = t₁ + t₂ = 15 + 30 = <b>45 phút</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>10 phút = ' + F('15 × 30', '15 + 30') + '</code> là <i>bẫy đọc lướt kinh điển nhất</i> — đây là thời gian khi mắc <b>song song</b> hai dây đốt (<code>' + F('1', 't<sub>∥</sub>') + ' = ' + F('1', 't₁') + ' + ' + F('1', 't₂') + '</code>) chứ không phải mắc nối tiếp!</li><li><b>Phương án B [SAI]:</b> Giá trị <code>22.5 phút</code> lấy trung bình cộng <code>' + F('15 + 30', '2') + '</code> hoàn toàn không có cơ sở vật lí.</li><li><b>Phương án C [ĐÚNG]:</b> Mắc nối tiếp trên nguồn áp <code>U</code> không đổi làm điện trở cộng dồn nên thời gian đun cộng tuyến tính <code>t<sub>nt</sub> = 15 + 30 = 45 phút</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>20 phút</code> xuất phát từ việc lập sai công thức công suất theo dòng điện không đổi <code>I²R</code> thay vì hiệu điện thế không đổi <code>' + F('U²', 'R') + '</code>.</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 209,
        subExam: 1,
        sourceTag: 'Chuyên ĐHSP — Tĩnh Học Vật Rắn',
        promptHtml: 'Một chiếc thang gỗ thẳng đồng chất dài <code>L = 5.0 m</code>, khối lượng <code>m = 20 kg</code> tựa đầu trên <code>B</code> vào bức tường thẳng đứng hoàn toàn nhẵn (<code>μ<sub>tường</sub> = 0</code>), chân thang <code>A</code> đặt trên mặt sàn nằm ngang nhám sao cho chân thang cách chân tường <code>O</code> một khoảng <code>OA = 3.0 m</code> (lấy <code>g = 10 m/s²</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Đầu trên <code>B</code> của thang chạm tường ở độ cao <code>OB = 4.0 m</code> và góc nghiêng <code>α</code> của thang so với sàn ngang có <code>tan α = 4/3</code>.', isTrue: true },
          { html: 'Khi chưa có người leo lên thang, phản lực pháp tuyến <code>N<sub>B</sub></code> của bức tường tác dụng lên đầu trên <code>B</code> có độ lớn bằng <code>100 N</code>.', isTrue: false },
          { html: 'Để chiếc thang đứng yên không trượt khi chưa có người leo, hệ số ma sát nghỉ giữa chân thang và sàn ngang phải thỏa mãn <code>μ ≥ 0.375</code>.', isTrue: true },
          { html: 'Nếu một người nặng <code>M = 60 kg</code> leo lên đứng yên ở đúng chính giữa thang, hệ số ma sát nghỉ cực tiểu <code>μ<sub>min</sub></code> để thang không trượt sẽ tăng gấp <code>4</code> lần so với khi thang không người.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở cân bằng lực và cân bằng mômen cho vật rắn phẳng):</b> Trong tam giác vuông <code>OAB</code> có cạnh huyền <code>AB = 5.0 m</code> và cạnh đáy <code>OA = 3.0 m</code>. Hệ phương trình cân bằng tĩnh học của thang gồm <code>N<sub>A</sub> = P<sub>tổng</sub></code>, <code>f<sub>msn</sub> = N<sub>B</sub></code> và phương trình mômen quanh chân thang <code>A</code>:</p><div class="math-block">N<sub>B</sub> · OB = Σ(P<sub>i</sub> · d<sub>iA</sub>)</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Theo định lý Pythagore, độ cao điểm tựa tường là <code>OB = √(5.0² − 3.0²) = 4.0 m</code>, suy ra <code>tan α = ' + F('OB', 'OA') + ' = ' + F('4', '3') + '</code>.</li><li><b>b) [SAI]:</b> Khi chưa có người, trọng lực thang <code>P = mg = 200 N</code> đặt tại trung điểm thang có cánh tay đòn tới <code>A</code> là <code>' + F('OA', '2') + ' = 1.5 m</code>. Cân bằng mômen quanh <code>A</code> cho <code>N<sub>B</sub> × 4.0 = 200 × 1.5 = 300 ⇒ N<sub>B</sub> = <b>75 N</b></code> (chứ không phải <code>100 N</code>).</li><li><b>c) [ĐÚNG]:</b> Khi đó <code>f<sub>msn</sub> = N<sub>B</sub> = 75 N</code> và áp lực lên sàn là <code>N<sub>A</sub> = 200 N</code>. Điều kiện không trượt <code>f<sub>msn</sub> ≤ μ · N<sub>A</sub> ⇔ μ ≥ ' + F('75', '200') + ' = <b>0.375</b></code> (khớp công thức tổng quát <code>μ<sub>min</sub> = ' + F('1', '2 tan α') + ' = ' + F('3', '8') + '</code>).</li><li><b>d) [SAI]:</b> Khi người nặng <code>60 kg</code> đứng đúng <b>chính giữa thang</b> (trùng khít vị trí trọng tâm của thang), cả mômen gây trượt lẫn áp lực pháp tuyến <code>N<sub>A</sub> = (20 + 60) × 10 = 800 N</code> đều tăng lên đúng <code>4</code> lần (<code>N′<sub>B</sub> = 300 N</code>), nên tỉ số <code>μ<sub>min</sub> = ' + F('300', '800') + ' = <b>0.375</b></code> giữ nguyên không đổi! (Chỉ khi người leo vượt quá trung điểm lên nửa trên của thang thì <code>μ<sub>min</sub></code> mới tăng).</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'elec',
        topicId: 211,
        subExam: 2,
        sourceTag: 'HSG Tỉnh Lớp 9 — Mạch Chiết Áp',
        promptHtml: 'Một biến trở con chạy có điện trở toàn phần <code>R<sub>AB</sub> = 27.0 Ω</code> được mắc theo sơ đồ <b>chiết áp (phân áp)</b> vào nguồn điện không đổi <code>U = 18.0 V</code> (hai chốt cố định <code>A, B</code> nối trực tiếp với hai cực của nguồn). Giữa chốt <code>A</code> và con chạy <code>C</code> người ta mắc song song một bóng đèn dây tóc có ghi định mức <code>(9 V – 4.5 W)</code> (coi điện trở dây tóc đèn không đổi). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Điện trở của bóng đèn là <code>R<sub>đ</sub> = 18.0 Ω</code> và cường độ dòng điện định mức qua đèn là <code>I<sub>đm</sub> = 0.50 A</code>.', isTrue: true },
          { html: 'Nếu đặt con chạy <code>C</code> ở chính giữa biến trở (<code>R<sub>AC</sub> = R<sub>CB</sub> = 13.5 Ω</code>) thì hiệu điện thế hai đầu đèn đúng bằng <code>9.0 V</code> và đèn sáng bình thường.', isTrue: false },
          { html: 'Để bóng đèn sáng bình thường đúng định mức, cần dịch chuyển con chạy <code>C</code> tới vị trí có <code>R<sub>AC</sub> = 18.0 Ω</code>.', isTrue: true },
          { html: 'Khi bóng đèn đang sáng bình thường như ở ý c, hiệu suất cung cấp điện năng cho bóng đèn so với tổng công suất tiêu thụ từ nguồn <code>U</code> bằng <code>25%</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở cấu trúc mạch chiết áp có tải):</b> Gọi <code>x = R<sub>AC</sub> (0 ≤ x ≤ 27.0 Ω)</code> thì phần biến trở nối tiếp còn lại là <code>R<sub>CB</sub> = 27.0 − x</code>. Sơ đồ mạch tương đương từ nguồn <code>U = 18.0 V</code> có dạng <code>(R<sub>AC</sub> ∥ R<sub>đ</sub>) nối tiếp R<sub>CB</sub></code>:</p><div class="math-block">R<sub>ACđ</sub> = ' + F('x · R<sub>đ</sub>', 'x + R<sub>đ</sub>') + ', &nbsp;&nbsp;&nbsp; U<sub>AC</sub> = U · ' + F('R<sub>ACđ</sub>', 'R<sub>ACđ</sub> + (27.0 − x)') + '</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Từ thông số định mức <code>(9 V – 4.5 W)</code> suy ra <code>R<sub>đ</sub> = ' + F('U<sub>đm</sub>²', 'P<sub>đm</sub>') + ' = ' + F('9²', '4.5') + ' = 18.0 Ω</code> và <code>I<sub>đm</sub> = ' + F('4.5', '9') + ' = 0.50 A</code>.</li><li><b>b) [SAI]:</b> Khi <code>x = 13.5 Ω</code>, do bóng đèn <code>18.0 Ω</code> mắc song song làm sụt trở nhánh <code>AC</code> xuống còn <code>R<sub>ACđ</sub> = ' + F('13.5 × 18.0', '13.5 + 18.0') + ' = ' + F('54', '7') + ' ≈ 7.71 Ω &lt; R<sub>CB</sub> = 13.5 Ω</code>, nên <code>U<sub>AC</sub> ≈ <b>6.55 V</b> &lt; 9.0 V</code> (đèn sáng yếu hơn định mức!).</li><li><b>c) [ĐÚNG]:</b> Muốn đèn sáng bình thường thì <code>U<sub>AC</sub> = 9.0 V = ' + F('U', '2') + '</code>, suy ra <code>U<sub>CB</sub> = 9.0 V = U<sub>AC</sub> ⇔ R<sub>ACđ</sub> = R<sub>CB</sub></code>. Thay <code>x = 18.0 Ω</code> ta có <code>R<sub>ACđ</sub> = ' + F('18.0 × 18.0', '18.0 + 18.0') + ' = 9.0 Ω</code> và <code>R<sub>CB</sub> = 27.0 − 18.0 = 9.0 Ω</code> (bằng nhau tuyệt đối, cho <code>U<sub>AC</sub> = 9.0 V</code>!).</li><li><b>d) [ĐÚNG]:</b> Ở trạng thái đèn sáng bình thường (<code>x = 18.0 Ω, R<sub>CB</sub> = 9.0 Ω</code>), dòng mạch chính từ nguồn là <code>I = ' + F('U<sub>CB</sub>', 'R<sub>CB</sub>') + ' = ' + F('9.0', '9.0') + ' = 1.0 A</code> (chia đều <code>0.50 A</code> qua đèn và <code>0.50 A</code> qua <code>R<sub>AC</sub></code>). Tổng công suất nguồn cấp là <code>P<sub>nguồn</sub> = U · I = 18.0 × 1.0 = 18.0 W</code>, nên hiệu suất cấp cho đèn là <code>H = ' + F('4.5', '18.0') + ' × 100% = <b>25%</b></code>.</li></ul>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 209,
        subExam: 4,
        sourceTag: 'Chuyên Lý PTNK',
        unit: 'm',
        acceptedAnswers: ['1.75', '1,75'],
        tolerance: { value: 1.75, relTol: 0.005, absTol: 0.01 },
        placeholder: 'Nhập khoảng cách AG (m)...',
        promptHtml: 'Một dầm thép thẳng dài <code>L = 4.00 m</code> có tiết diện thay đổi dọc theo chiều dài (vị trí trọng tâm <code>G</code> chưa biết) nằm ngang trên mặt sân. Dùng lực kế móc vào đầu <code>A</code> kéo thẳng đứng hướng lên để nhấc nhẹ đầu <code>A</code> vừa rời khỏi mặt sân (đầu <code>B</code> vẫn tựa trên sân) thì cần lực <code>F<sub>A</sub> = 450 N</code>. Ngược lại, làm tương tự để nhấc nhẹ đầu <code>B</code> vừa rời khỏi mặt sân (đầu <code>A</code> tựa trên sân) thì cần lực <code>F<sub>B</sub> = 350 N</code>. Tính khoảng cách <code>AG</code> từ đầu <code>A</code> đến trọng tâm <code>G</code> của dầm thép (theo đơn vị <code>m</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Gọi ẩn vị trí trọng tâm):</b> Chiều dài toàn dầm là <code>AB = L = 4.00 m</code>. Gọi <code>P (N)</code> là trọng lượng của dầm đặt tại trọng tâm <code>G</code>, cách đầu <code>A</code> một đoạn <code>AG = x (m)</code> và cách đầu <code>B</code> đoạn <code>BG = L − x</code>.</p><p><b>Bước 2 (Thiết lập hai phương trình cân bằng mômen ở hai lần nhấc):</b> Khi nhấc nhẹ đầu <code>A</code> (trục quay tại <code>B</code>) ta có <code>F<sub>A</sub> · L = P · (L − x)</code>; khi nhấc nhẹ đầu <code>B</code> (trục quay tại <code>A</code>) ta có <code>F<sub>B</sub> · L = P · x</code>:</p><div class="math-block">(F<sub>A</sub> + F<sub>B</sub>) · L = P · (L − x + x) = P · L &nbsp;⇒&nbsp; P = F<sub>A</sub> + F<sub>B</sub></div><p><b>Bước 3 (Thay số tường minh tìm trọng lượng P và đoạn AG):</b> Tổng trọng lượng dầm là <code>P = 450 + 350 = 800 N</code>; thế vào phương trình mômen quanh <code>A</code> (<code>F<sub>B</sub> · L = P · AG</code>):</p><div class="math-block">AG = ' + F('F<sub>B</sub>', 'F<sub>A</sub> + F<sub>B</sub>') + ' · L = ' + F('350', '800') + ' × 4.00 = ' + F('350', '200') + ' = <b>1.75 m</b></div><p><b>Bước 4 (Kiểm chứng tính hợp lí vật lí &amp; Cảnh báo bẫy):</b> Vì nhấc đầu <code>A</code> nặng hơn nhấc đầu <code>B</code> (<code>450 N &gt; 350 N</code>) nên trọng tâm <code>G</code> bắt buộc phải nằm gần đầu <code>A</code> hơn đầu <code>B</code>: thực tế <code>AG = 1.75 m &lt; BG = 2.25 m</code> hoàn toàn hợp lí (tránh bẫy thay nhầm <code>F<sub>A</sub> = 450 N</code> lên tử số ra <code>2.25 m</code> vốn là đoạn <code>BG</code>!).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'opt',
        topicId: 210,
        subExam: 4,
        sourceTag: 'Vseros 8–9 — Quang Hình Fermat',
        unit: 'cm',
        acceptedAnswers: ['25', '25.0', '25,0'],
        tolerance: { value: 25, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập tổng đường truyền tia sáng (cm)...',
        promptHtml: 'Hai gương phẳng <code>G₁</code> và <code>G₂</code> quay mặt phản xạ vào nhau, hợp với nhau một góc nhọn <code>α = 30°</code> theo giao tuyến <code>O</code>. Điểm sáng <code>S</code> đặt trong khoảng giữa hai gương cách giao tuyến <code>O</code> một đoạn <code>OS = 25.0 cm</code>. Một tia sáng hẹp xuất phát từ <code>S</code>, tới phản xạ trên gương <code>G₁</code> tại <code>M</code>, tiếp tục phản xạ trên gương <code>G₂</code> tại <code>N</code> rồi truyền thẳng quay về đúng vị trí điểm sáng <code>S</code>. Tính tổng độ dài chu trình đường truyền tia sáng <code>L = SM + MN + NS</code> (theo đơn vị <code>cm</code>).',
        explanationHtml: '<p><b>Bước 1 (Trải phẳng đường truyền tia sáng bằng phép lấy đối xứng ảnh ảo):</b> Gọi <code>S₁</code> là ảnh đối xứng của <code>S</code> qua mặt gương <code>G₁</code>, và <code>S₂</code> là ảnh đối xứng của <code>S</code> qua mặt gương <code>G₂</code>. Vì <code>G₁</code> là trung trực của <code>SS₁</code> và <code>G₂</code> là trung trực của <code>SS₂</code> nên <code>SM = S₁M</code>, <code>NS = NS₂</code>, đồng thời theo định luật phản xạ ánh sáng bốn điểm <code>S₁, M, N, S₂</code> thẳng hàng trên một đường thẳng duy nhất!</p><p><b>Bước 2 (Biểu diễn tổng chu trình L qua đoạn thẳng S₁S₂):</b> Nhờ bốn điểm <code>S₁, M, N, S₂</code> thẳng hàng theo đúng thứ tự nên tổng chiều dài đường gấp khúc khép kín bằng đúng đoạn thẳng nối hai ảnh:</p><div class="math-block">L = SM + MN + NS = S₁M + MN + NS₂ = S₁S₂</div><p><b>Bước 3 (Giải tam giác cân OS₁S₂ &amp; Thay số tường minh):</b> Do tính đối xứng qua hai gương đi qua <code>O</code> nên <code>OS₁ = OS = 25.0 cm</code>, <code>OS₂ = OS = 25.0 cm</code>, và góc ở đỉnh <code>O</code> là <code>∠S₁OS₂ = 2 · ∠SOG₁ + 2 · ∠SOG₂ = 2(∠SOG₁ + ∠SOG₂) = 2α = 2 × 30° = 60°</code>. Tam giác <code>OS₁S₂</code> cân tại <code>O</code> có góc ở đỉnh bằng <code>60°</code> nên là <b>tam giác đều</b>:</p><div class="math-block">L = S₁S₂ = OS = <b>25 cm</b></div><p><b>Bước 4 (Kiểm chứng tổng quát 2·OS·sin α &amp; Cảnh báo bẫy):</b> Công thức tổng quát cho chu trình tam giác ánh sáng Fermat trong nêm hai gương góc nhọn <code>α</code> là <code>L = 2 · OS · sin α = 2 × 25.0 × sin 30° = 2 × 25.0 × 0.5 = 25 cm</code>, hoàn toàn không phụ thuộc góc đặt riêng lẻ của <code>S</code> giữa hai gương!</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 211,
        subExam: 4,
        sourceTag: 'Chuyên Lý Lam Sơn',
        unit: 'bóng',
        acceptedAnswers: ['36', '36.0', '36,0'],
        tolerance: { value: 36, relTol: 0, absTol: 0 },
        placeholder: 'Nhập số bóng đèn tối đa...',
        promptHtml: 'Một bộ nguồn điện không đổi có suất điện động <code>E = 36.0 V</code> và điện trở trong <code>r = 3.0 Ω</code> được dùng để thắp sáng bình thường một mạng đối xứng gồm các bóng đèn giống hệt nhau có ghi định mức <code>(6 V – 3 W)</code> (ghép thành <code>m</code> dãy song song, mỗi dãy gồm <code>n</code> bóng đèn nối tiếp, coi điện trở đèn không đổi). Hỏi bộ nguồn này có thể thắp sáng bình thường <b>tối đa</b> bao nhiêu bóng đèn?',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt thông số định mức mỗi bóng đèn):</b> Mỗi đèn <code>(6 V – 3 W)</code> khi sáng bình thường tiêu thụ công suất đúng <code>P<sub>đm</sub> = 3.0 W</code>, có điện trở <code>R<sub>đ</sub> = ' + F('6²', '3') + ' = 12.0 Ω</code> và dòng điện định mức <code>I<sub>đm</sub> = ' + F('3', '6') + ' = 0.50 A</code>.</p><p><b>Bước 2 (Áp dụng định lý công suất cực đại mạch ngoài):</b> Gọi <code>N = m · n</code> là tổng số đèn sáng bình thường, công suất tiêu thụ của toàn mạng đèn mạch ngoài là <code>P<sub>ngoài</sub> = N · P<sub>đm</sub> = 3.0 · N (W)</code>. Mặt khác, công suất cực đại mà nguồn <code>(E = 36.0 V, r = 3.0 Ω)</code> có thể cung cấp ra mạch ngoài đạt được khi <code>R<sub>ngoài</sub> = r</code>:</p><div class="math-block">P<sub>ngoài</sub> ≤ P<sub>max</sub> = ' + F('E²', '4r') + ' = ' + F('36.0²', '4 × 3.0') + ' = ' + F('1296', '12.0') + ' = 108 W</div><p><b>Bước 3 (Tìm giới hạn trên N<sub>max</sub> &amp; Kiểm chứng nghiệm nguyên m, n):</b> Từ <code>3.0 · N ≤ 108</code> suy ra:</p><div class="math-block">N ≤ ' + F('108', '3.0') + ' = <b>36 bóng</b></div><p><b>Bước 4 (Kiểm chứng cấu hình ghép nguyên khả thi &amp; Cảnh báo bẫy):</b> Tại cực đại (<code>R<sub>ngoài</sub> = r = 3.0 Ω</code>), hiệu điện thế mạch ngoài là <code>U<sub>ngoài</sub> = ' + F('E', '2') + ' = 18.0 V</code> và dòng chính là <code>I = ' + F('E', '2r') + ' = 6.0 A</code>. Khi đó số đèn nối tiếp trên mỗi dãy là <code>n = ' + F('18.0', '6.0') + ' = 3 bóng</code> (nguyên!) và số dãy song song là <code>m = ' + F('6.0', '0.50') + ' = 12 dãy</code> (nguyên!), cho <code>R<sub>ngoài</sub> = ' + F('3', '12') + ' × 12.0 = 3.0 Ω = r</code> và <code>N<sub>max</sub> = 3 × 12 = 36 bóng</code> tồn tại hoàn hảo! (Luôn phải kiểm tra tính nguyên dương của <code>m, n</code> vì nếu không chia hết thì <code>N</code> thực tế sẽ nhỏ hơn thương số lý thuyết).</p>'
      }
    ]
  };

  var setL2B = {
    id: 'phys_exam_v60_l2b',
    _extTag: 'phys_v60_junior_ext',
    level: 2,
    sourceBadge: 'IJSO Quốc Tế • SJPO • Kvant',
    title: 'Thủy Động Lực Học Bernoulli – Xi-Phông, Quang Học Mắt – Kính Thiên Văn, Dẫn Nhiệt Fourier & Khối Lập Phương 12 Điện Trở (IJSO Quốc Tế • SJPO • Kvant)',
    subtitle: 'Ống lưu lượng kế Venturi, giới hạn đỉnh ống xi-phông, kính sửa tật mắt cận – kính thiên văn Kepler, làm nguội Newton – đóng băng mặt hồ và đối xứng lập phương – Sao Tam giác.',
    description: 'Đề thi đỉnh cao Cấp độ 2 (IJSO Quốc tế, SJPO Singapore & Tạp chí Kvant) tích hợp trọn vẹn 4 chuyên đề nâng cao mới (212, 213, 214, 215): cơ học chất lưu động lực, quang cụ bổ trợ mắt, truyền nhiệt Fourier và mạng điện trở 3D.',
    durationMinutes: 60,
    questions: [
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'opt',
        topicId: 213,
        subExam: 1,
        sourceTag: 'IJSO Quốc Tế',
        promptHtml: 'Một học sinh bị tật cận thị có điểm cực viễn cách mắt <code>OC<sub>V</sub> = 42.0 cm</code>. Để nhìn rõ các vật ở rất xa (vô cực) mà mắt không phải điều tiết, học sinh này đeo một thấu kính phân kỳ mỏng đặt cách mắt một khoảng <code>ℓ = 2.0 cm</code>. Độ tụ <code>D</code> của thấu kính cần đeo là:',
        options: [
          { key: 'A', html: '<code>+2.5 dp</code>' },
          { key: 'B', html: '<code>−2.5 dp</code>' },
          { key: 'C', html: '<code>−2.38 dp</code>' },
          { key: 'D', html: '<code>−2.27 dp</code>' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1 (Phân tích điều kiện sửa tật cận thị đeo kính cách mắt):</b> Vật ở vô cực (<code>d = ∞</code>) qua kính phân kỳ phải cho <b>ảnh ảo</b> nằm tại tiêu điểm ảnh <code>F′</code> trùng khít với điểm cực viễn <code>C<sub>V</sub></code> của mắt. Vì kính đặt cách mắt <code>ℓ = 2.0 cm</code> nên khoảng cách từ quang tâm kính đến điểm <code>C<sub>V</sub></code> là <code>O<sub>k</sub>C<sub>V</sub> = OC<sub>V</sub> − ℓ = 42.0 − 2.0 = 40.0 cm = 0.40 m</code>. Do kính phân kỳ có tiêu cự âm <code>f = −O<sub>k</sub>C<sub>V</sub> = −0.40 m</code> nên độ tụ của kính là:</p><div class="math-block">D = ' + F('1', 'f') + ' = ' + F('1', '−0.40') + ' = <b>−2.5 dp</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>+2.5 dp</code> mang dấu dương của thấu kính hội tụ (kính lão/viễn), nếu đeo vào mắt cận sẽ kéo ảnh hội tụ càng lệch về phía trước võng mạc làm mờ nặng hơn.</li><li><b>Phương án B [ĐÚNG]:</b> Trừ chuẩn xác khoảng cách gọng kính <code>42.0 − 2.0 = 40.0 cm = 0.40 m</code> và giữ đúng dấu âm của kính phân kỳ cho <code>D = −2.5 dp</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>−2.38 dp ≈ ' + F('−1', '0.42') + '</code> mắc bẫy quên trừ khoảng cách đeo kính <code>ℓ = 2.0 cm</code> (coi nhầm như kính áp tròng sát giác mạc).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>−2.27 dp ≈ ' + F('−1', '0.44') + '</code> mắc lỗi cộng nhầm <code>OC<sub>V</sub> + ℓ = 44.0 cm</code> thay vì trừ đi <code>ℓ</code>.</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'thermo',
        topicId: 214,
        subExam: 3,
        sourceTag: 'SJPO Singapore',
        promptHtml: 'Trong phòng thí nghiệm giữ nhiệt độ không khí ổn định ở <code>t<sub>p</sub> = 25.0 °C</code>, một bình chất lỏng nóng nguội dần tuân theo định luật làm nguội Newton (tốc độ giảm nhiệt độ tức thời tỉ lệ thuận với độ chênh nhiệt độ giữa vật và môi trường). Khi chất lỏng ở <code>85.0 °C</code> thì tốc độ nguội tức thời là <code>3.0 °C/phút</code>. Khi nhiệt độ chất lỏng hạ xuống tới <code>45.0 °C</code> thì tốc độ nguội tức thời bằng:',
        options: [
          { key: 'A', html: '<code>1.0 °C/phút</code>' },
          { key: 'B', html: '<code>1.59 °C/phút</code>' },
          { key: 'C', html: '<code>1.5 °C/phút</code>' },
          { key: 'D', html: '<code>2.0 °C/phút</code>' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1 (Phân tích vật lí &amp; Định luật làm nguội Newton):</b> Gọi <code>v(t) = −' + F('dt', 'dτ') + ' = α · (t − t<sub>p</sub>)</code> là tốc độ nguội tức thời tại nhiệt độ <code>t</code>. Lập tỉ số tại hai trạng thái <code>t₁ = 85.0 °C</code> (hiệu nhiệt độ <code>Δt₁ = 85.0 − 25.0 = 60.0 °C</code>) và <code>t₂ = 45.0 °C</code> (hiệu nhiệt độ <code>Δt₂ = 45.0 − 25.0 = 20.0 °C</code>):</p><div class="math-block">' + F('v₂', 'v₁') + ' = ' + F('t₂ − t<sub>p</sub>', 't₁ − t<sub>p</sub>') + ' = ' + F('45.0 − 25.0', '85.0 − 25.0') + ' = ' + F('20.0', '60.0') + ' = ' + F('1', '3') + ' &nbsp;⇒&nbsp; v₂ = ' + F('3.0', '3') + ' = <b>1.0 °C/phút</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Độ chênh nhiệt độ so với phòng giảm đi <code>3</code> lần (từ <code>60.0 °C</code> xuống <code>20.0 °C</code>) nên tốc độ truyền nhiệt và tốc độ nguội giảm đúng <code>3</code> lần còn <code>1.0 °C/phút</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>1.59 °C/phút ≈ 3.0 × ' + F('45.0', '85.0') + '</code> mắc lỗi lập tỉ lệ trực tiếp theo nhiệt độ <code>t</code> mà quên trừ đi nhiệt độ môi trường phòng <code>t<sub>p</sub> = 25.0 °C</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>1.5 °C/phút</code> mắc lỗi ước lượng chia đôi cảm tính khi thấy <code>45 °C</code> gần bằng một nửa của <code>85 °C</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>2.0 °C/phút</code> mắc lỗi tính nhầm tỉ số thành độ giảm của tốc độ nguội (<code>3.0 − 1.0 = 2.0</code>) thay vì chính giá trị tốc độ nguội <code>v₂</code>.</li></ul>'
      },
      /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'elec',
        topicId: 215,
        subExam: 2,
        sourceTag: 'Tạp Chí Kvant Nga',
        promptHtml: 'Một khung dây dẫn không gian gồm <code>12</code> điện trở giống hệt nhau, mỗi cạnh có giá trị <code>R = 24.0 Ω</code>, hàn thành các cạnh của khối lập phương <code>ABCD.A′B′C′D′</code>. Điện trở tương đương của toàn khung khi nối hai cực nguồn điện vào <b>hai đỉnh kề nhau trên cùng một cạnh</b> <code>A</code> và <code>B</code> là:',
        options: [
          { key: 'A', html: '<code>12.0 Ω</code>' },
          { key: 'B', html: '<code>18.0 Ω</code>' },
          { key: 'C', html: '<code>20.0 Ω</code>' },
          { key: 'D', html: '<code>14.0 Ω</code>' }
        ],
        correctOption: 'D',
        explanationHtml: '<p><b>Bước 1 (Phân tích đối xứng mặt phẳng đẳng thế qua cạnh AB):</b> Mặt phẳng chéo <code>ABC′D′</code> là mặt phẳng đối xứng hình học đi qua cả hai chốt nguồn <code>A, B</code> nên cặp nút <code>{D, A′}</code> đẳng thế (chập làm một) và cặp nút <code>{C, B′}</code> đẳng thế (chập làm một). Rút gọn phần khung vòng 11 cạnh ngoài <code>AB</code> thu được điện trở nhánh ngoài bằng <code>' + F('7', '5') + 'R</code> mắc song song trực tiếp với cạnh <code>AB = R</code>:</p><div class="math-block">R<sub>AB</sub> = ' + F('R · (' + F('7', '5') + 'R)', 'R + ' + F('7', '5') + 'R') + ' = ' + F('7', '12') + 'R = ' + F('7', '12') + ' × 24.0 = <b>14.0 Ω</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>12.0 Ω = ' + F('R', '2') + '</code> mắc lỗi ngộ nhận 11 cạnh vòng ngoài tương đương một điện trở <code>R</code> đơn giản mắc song song với cạnh <code>AB</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>18.0 Ω = ' + F('3', '4') + 'R</code> là điện trở tương đương khi nối nguồn vào hai đỉnh trên <i>đường chéo mặt bên</i> (<code>A</code> và <code>C</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>20.0 Ω = ' + F('5', '6') + 'R</code> là điện trở tương đương khi nối nguồn vào hai đỉnh trên <i>đường chéo chính không gian</i> (<code>A</code> và <code>C′</code>).</li><li><b>Phương án D [ĐÚNG]:</b> Áp dụng chính xác hệ số đối xứng hai đỉnh kề cạnh <code>' + F('7', '12') + 'R = ' + F('7', '12') + ' × 24.0 = 14.0 Ω</code>.</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mech',
        topicId: 212,
        subExam: 3,
        sourceTag: 'IJSO Quốc Tế — Thủy Động Lực Học',
        promptHtml: 'Một ống lưu lượng kế Venturi đặt nằm ngang dẫn nước sạch chảy dừng lý tưởng (<code>ρ = 1000 kg/m³</code>, bỏ qua ma sát nhớt, lấy <code>g = 10 m/s²</code>). Đoạn ống rộng có diện tích tiết diện <code>S₁ = 30.0 cm²</code> và đoạn cổ thắt hẹp có tiết diện <code>S₂ = 10.0 cm²</code>. Tại đoạn ống rộng, nước chảy với tốc độ <code>v₁ = 1.0 m/s</code> và có áp suất tĩnh <code>p₁ = 140 kPa</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Tốc độ dòng nước tại đoạn cổ thắt hẹp là <code>v₂ = 3.0 m/s</code> và lưu lượng thể tích nước chảy qua ống là <code>3.0 L/s</code>.', isTrue: true },
          { html: 'Tại đoạn cổ thắt hẹp <code>S₂</code>, do dòng nước bị ép hẹp lại nên áp suất tĩnh <code>p₂</code> lớn hơn áp suất tĩnh <code>p₁</code> ở đoạn ống rộng.', isTrue: false },
          { html: 'Áp suất tĩnh của nước tại đoạn cổ thắt hẹp có giá trị bằng <code>p₂ = 136 kPa</code>.', isTrue: true },
          { html: 'Nếu gắn hai ống đo áp thẳng đứng hở đầu tại hai đoạn <code>S₁</code> và <code>S₂</code>, độ chênh mực nước giữa hai ống đo áp là <code>Δh = 80 cm</code>.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở phương trình liên tục &amp; Phương trình Bernoulli trên đường dòng nằm ngang):</b> Với chất lỏng không nén được chảy dừng trên ống nằm ngang (<code>z₁ = z₂</code>):</p><div class="math-block">S₁ · v₁ = S₂ · v₂ = Q, &nbsp;&nbsp;&nbsp; p₁ + ' + F('1', '2') + 'ρv₁² = p₂ + ' + F('1', '2') + 'ρv₂²</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Từ phương trình liên tục <code>v₂ = v₁ · ' + F('S₁', 'S₂') + ' = 1.0 × ' + F('30.0', '10.0') + ' = 3.0 m/s</code>; lưu lượng thể tích là <code>Q = S₁ · v₁ = (30.0 × 10<sup>−4</sup> m²) × 1.0 m/s = 3.0 × 10<sup>−3</sup> m³/s = <b>3.0 L/s</b></code>.</li><li><b>b) [SAI]:</b> Theo định luật Bernoulli, tổng áp suất tĩnh và áp suất động không đổi; tại cổ hẹp tốc độ dòng chảy tăng (<code>v₂ &gt; v₁</code>) nên áp suất tĩnh bắt buộc phải <b>giảm xuống</b> (<code>p₂ &lt; p₁</code> — hiệu ứng hút Venturi!).</li><li><b>c) [ĐÚNG]:</b> Độ giảm áp suất tĩnh là <code>Δp = p₁ − p₂ = ' + F('1', '2') + 'ρ(v₂² − v₁²) = 0.5 × 1000 × (3.0² − 1.0²) = 500 × 8.0 = 4000 Pa = 4.0 kPa</code>, suy ra <code>p₂ = 140 − 4.0 = <b>136 kPa</b></code>.</li><li><b>d) [SAI]:</b> Độ chênh lệch cột nước giữa hai ống đo áp tĩnh bằng <code>Δh = ' + F('Δp', 'ρ · g') + ' = ' + F('4000', '1000 × 10') + ' = 0.40 m = <b>40 cm</b></code> (con số <code>80 cm</code> mắc lỗi quên thừa số <code>' + F('1', '2') + '</code> trong biểu thức áp suất động <code>' + F('1', '2') + 'ρv²</code>!).</li></ul>'
      },
      /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'opt',
        topicId: 213,
        subExam: 4,
        sourceTag: 'SJPO — Kính Thiên Văn Khúc Xạ',
        promptHtml: 'Một kính thiên văn khúc xạ Kepler gồm vật kính là thấu kính hội tụ tiêu cự <code>f₁ = 120.0 cm</code> và thị kính là thấu kính hội tụ tiêu cự <code>f₂ = 4.0 cm</code> đặt đồng trục quang học. Người quan sát mắt bình thường điều chỉnh ống kính để ngắm chừng ở vô cực (hệ vô tiêu) khi quan sát Mặt Trăng có đường kính góc tự nhiên đối với mắt trần là <code>α₀ = 0.50°</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi ngắm chừng ở vô cực, khoảng cách giữa quang tâm vật kính và quang tâm thị kính là <code>O₁O₂ = 124.0 cm</code>.', isTrue: true },
          { html: 'Ảnh cuối cùng của Mặt Trăng nhìn qua thị kính là ảnh thật và cùng chiều với vật thực trên bầu trời.', isTrue: false },
          { html: 'Số bội giác của kính thiên văn khi ngắm chừng ở vô cực là <code>G<sub>∞</sub> = 30</code> và góc trông ảnh Mặt Trăng qua kính (xấp xỉ góc nhỏ) đạt <code>15.0°</code>.', isTrue: true },
          { html: 'Nếu chùm tia sáng song song từ một ngôi sao ở xa chiếu dọc trục chính lấp đầy vành vật kính có đường kính <code>D₁ = 60.0 mm</code> thì chùm sáng song song ló ra sau thị kính có đường kính bằng <code>6.0 mm</code>.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1 (Cơ sở hệ quang học vô tiêu Kepler):</b> Khi kính thiên văn ngắm chừng ở vô cực, vật ở vô cực cho ảnh trung gian thật nằm tại tiêu diện ảnh vật kính <code>F′₁</code>, và để chùm tia ló khỏi thị kính lại là chùm song song thì <code>F′₁</code> phải trùng khít với tiêu điểm vật <code>F₂</code> của thị kính:</p><div class="math-block">O₁O₂ = f₁ + f₂, &nbsp;&nbsp;&nbsp; G<sub>∞</sub> = ' + F('tan α', 'tan α₀') + ' = ' + F('f₁', 'f₂') + '</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Vì <code>F′₁ ≡ F₂</code> nằm giữa hai thấu kính hội tụ nên chiều dài quang học giữa hai kính là <code>O₁O₂ = f₁ + f₂ = 120.0 + 4.0 = <b>124.0 cm</b></code>.</li><li><b>b) [SAI]:</b> Vật kính tạo ảnh thật ngược chiều <code>A₁B₁</code> tại <code>F′₁ ≡ F₂</code>, sau đó thị kính đóng vai trò như kính lúp tạo ra <b>ảnh ảo</b> ở vô cực cùng chiều với <code>A₁B₁</code> tức là <b>ngược chiều</b> với vật gốc!</li><li><b>c) [ĐÚNG]:</b> Số bội giác vô cực là <code>G<sub>∞</sub> = ' + F('120.0', '4.0') + ' = 30</code>; với góc nhỏ, góc trông ảnh Mặt Trăng là <code>α ≈ G<sub>∞</sub> · α₀ = 30 × 0.50° = <b>15.0°</b></code>.</li><li><b>d) [SAI]:</b> Xét hai hình nón tia sáng đối đỉnh tại tiêu điểm chung <code>F′₁ ≡ F₂</code>, tỉ số đường kính vòng quang thông bằng đúng tỉ số tiêu cự: <code>' + F('D₂', 'D₁') + ' = ' + F('f₂', 'f₁') + ' = ' + F('1', 'G<sub>∞</sub>') + ' ⇒ D₂ = ' + F('60.0', '30') + ' = <b>2.0 mm</b></code> (vừa lọt gọn vào con ngươi mắt người, chứ không phải <code>6.0 mm</code>!).</li></ul>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'mech',
        topicId: 212,
        subExam: 4,
        sourceTag: 'Tạp Chí Kvant — Xi-Phông Động Lực',
        unit: 'm',
        acceptedAnswers: ['8.2', '8,2', '8.20', '8,20'],
        tolerance: { value: 8.2, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập độ cao tối đa h_max (m)...',
        promptHtml: 'Một ống xi-phông tiết diện tròn hoàn toàn đều dẫn nước chảy ổn định liên tục (bỏ qua ma sát nhớt và áp suất hơi bão hòa, lấy ngưỡng áp suất tuyệt đối đứt dòng chân không tại đỉnh là <code>p<sub>min</sub> = 0</code>) từ một bể chứa rất rộng (áp suất khí quyển <code>p₀ = 100 kPa</code>, khối lượng riêng nước <code>ρ = 1000 kg/m³</code>, <code>g = 10 m/s²</code>) vắt qua bờ tường xuống vòi xả tự do ngoài không khí đặt thấp hơn mặt thoáng bể một khoảng <code>H = 1.80 m</code>. Theo định luật Bernoulli động lực học, đỉnh cao nhất của ống xi-phông chỉ được phép cao hơn mặt thoáng bể tối đa <code>h<sub>max</sub></code> bao nhiêu mét để dòng chảy không bị đứt đoạn?',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI &amp; Chọn gốc thế năng tại mặt thoáng bể):</b> Chọn mốc cao độ <code>z = 0</code> tại mặt thoáng bể rộng (<code>p = p₀ = 10<sup>5</sup> Pa, v ≈ 0</code>); vòi xả tự do ngoài khí quyển ở cao độ <code>z<sub>ra</sub> = −H = −1.80 m</code> (<code>p<sub>ra</sub> = p₀</code>); đỉnh cao nhất của ống ở cao độ <code>z<sub>đỉnh</sub> = +h</code>. Vì ống tiết diện đều nên theo phương trình liên tục tốc độ nước tại đỉnh bằng hệt tốc độ phun ở vòi ra: <code>v<sub>đỉnh</sub> = v<sub>ra</sub></code>.</p><p><b>Bước 2 (Thiết lập phương trình Bernoulli tìm động năng dòng chảy &amp; Áp suất tại đỉnh):</b> Áp dụng Bernoulli từ mặt thoáng tới vòi xả cho <code>p₀ + 0 = p₀ + ' + F('1', '2') + 'ρv<sub>ra</sub>² − ρgH ⇒ ' + F('1', '2') + 'ρv<sub>đỉnh</sub>² = ' + F('1', '2') + 'ρv<sub>ra</sub>² = ρgH</code>. Tiếp tục viết Bernoulli từ mặt thoáng tới đỉnh ống:</p><div class="math-block">p₀ = p<sub>đỉnh</sub> + ' + F('1', '2') + 'ρv<sub>đỉnh</sub>² + ρgh = p<sub>đỉnh</sub> + ρg(H + h) &nbsp;⇒&nbsp; p<sub>đỉnh</sub> = p₀ − ρg(H + h)</div><p><b>Bước 3 (Áp dụng điều kiện không đứt dòng chân không p<sub>đỉnh</sub> ≥ 0 &amp; Thay số):</b> Chiều cao cột nước khí áp chuẩn là <code>H₀ = ' + F('p₀', 'ρg') + ' = ' + F('100000', '1000 × 10') + ' = 10.0 m</code>. Điều kiện <code>p<sub>đỉnh</sub> ≥ 0</code> đòi hỏi <code>H + h ≤ H₀</code>:</p><div class="math-block">h<sub>max</sub> = ' + F('p₀', 'ρg') + ' − H = 10.0 − 1.80 = <b>8.2 m</b></div><p><b>Bước 4 (Kiểm chứng tổng cột nước từ vòi xả tới đỉnh &amp; Cảnh báo bẫy):</b> Lưu ý đẹp mắt: tổng độ chênh cao độ từ <i>đầu vòi xả dưới thấp</i> lên tới <i>đỉnh ống</i> luôn bị chặn trên bởi đúng cột áp khí quyển <code>H + h<sub>max</sub> = 1.80 + 8.20 = 10.0 m</code>! (Tránh bẫy thủy tĩnh học ngộ nhận <code>h<sub>max</sub> = 10.0 m</code> do bỏ quên hạng tử áp suất động <code>' + F('1', '2') + 'ρv² = ρgH</code> khi nước đang chảy!).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'thermo',
        topicId: 214,
        subExam: 4,
        sourceTag: 'IJSO Quốc Tế — Bài Toán Stefan',
        unit: 'mm/giờ',
        acceptedAnswers: ['8', '8.0', '8,0'],
        tolerance: { value: 8, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập tốc độ dày thêm của băng (mm/giờ)...',
        promptHtml: 'Vào mùa đông, trên mặt một hồ nước ngọt rộng ở <code>0 °C</code> đã hình thành một lớp băng phẳng dày <code>x = 5.0 cm</code>, không khí phía trên mặt băng duy trì nhiệt độ ổn định <code>t<sub>kk</sub> = −15.0 °C</code>. Biết hệ số dẫn nhiệt của băng là <code>k = 2.20 W/(m·K)</code>, khối lượng riêng của băng <code>ρ = 900 kg/m³</code> và nhiệt nóng chảy riêng của băng <code>λ = 3.30 × 10<sup>5</sup> J/kg</code>. Tính tốc độ dày thêm tức thời của lớp băng tại thời điểm đó (theo đơn vị <code>mm/giờ</code>).',
        explanationHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Bề dày lớp băng hiện tại là <code>x = 5.0 cm = 0.050 m</code>; mặt dưới tiếp xúc nước lỏng ở <code>0 °C</code> còn mặt trên ở <code>−15.0 °C</code> nên độ chênh nhiệt độ qua lớp băng là <code>ΔT = 15.0 K</code>; hệ số chuyển đổi vận tốc <code>1 m/s = 1000 mm × 3600 / giờ = 3.6 × 10<sup>6</sup> mm/giờ</code>.</p><p><b>Bước 2 (Cân bằng nhiệt đông đặc Stefan và dòng dẫn nhiệt Fourier):</b> Trong thời gian vô cùng nhỏ <code>dt</code>, dưới diện tích <code>S</code> có thêm lớp nước đóng băng dày <code>dx</code> giải phóng nhiệt lượng đông đặc <code>dQ = λ · dm = ρ · λ · S · dx</code>. Nhiệt lượng này dẫn truyền qua lớp băng dày <code>x</code> theo định luật Fourier <code>dQ = k · S · ' + F('ΔT', 'x') + ' · dt</code>:</p><div class="math-block">ρ · λ · S · dx = k · S · ' + F('ΔT', 'x') + ' · dt &nbsp;⇒&nbsp; v = ' + F('dx', 'dt') + ' = ' + F('k · ΔT', 'ρ · λ · x') + '</div><p><b>Bước 3 (Thay số tường minh &amp; Quy đổi sang mm/giờ):</b> Mật độ dòng nhiệt qua băng là <code>J = ' + F('2.20 × 15.0', '0.050') + ' = 660 W/m²</code> và ẩn nhiệt thể tích của băng là <code>ρ · λ = 900 × 3.30 × 10<sup>5</sup> = 2.97 × 10<sup>8</sup> J/m³</code>:</p><div class="math-block">v = ' + F('660', '2.97 × 10<sup>8</sup>') + ' m/s × (3.6 × 10<sup>6</sup> ' + F('mm/giờ', 'm/s') + ') = ' + F('660 × 3.6', '297') + ' = ' + F('2376', '297') + ' = <b>8 mm/giờ</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Quy luật căn bậc hai thời gian):</b> Thứ nguyên SI: <code>' + F('(W/m²) ', 'J/m³') + ' = ' + F('J/(s·m²)', 'J/m³') + ' = m/s</code> (chuẩn xác!). Lưu ý vì <code>' + F('dx', 'dt') + ' ∝ ' + F('1', 'x') + '</code> nên càng dày băng càng đóng chậm lại (<code>x² ∝ t</code>; tránh bẫy quên đổi <code>x = 5.0 cm</code> ra <code>0.050 m</code> hoặc quên nhân <code>3600 s/giờ</code>!).</p>'
      },
      /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'elec',
        topicId: 215,
        subExam: 4,
        sourceTag: 'Kvant & IJSO — Sao Tam Giác',
        unit: 'A',
        acceptedAnswers: ['3', '3.0', '3,0', '3.00', '3,00'],
        tolerance: { value: 3, relTol: 0.005, absTol: 0.02 },
        placeholder: 'Nhập cường độ dòng điện chính I (A)...',
        promptHtml: 'Cho mạch cầu điện trở không cân bằng đặt dưới hiệu điện thế không đổi <code>U<sub>AB</sub> = 24.0 V</code>: từ chốt <code>A</code> có <code>R₁ = 6.0 Ω</code> nối tới nút <code>C</code> và <code>R₂ = 12.0 Ω</code> nối tới nút <code>D</code>; nhánh cầu ngang nối giữa <code>C</code> và <code>D</code> có điện trở <code>R₅ = 18.0 Ω</code>; từ nút <code>C</code> nối về chốt <code>B</code> có <code>R₃ = 12.0 Ω</code> và từ nút <code>D</code> nối về chốt <code>B</code> có <code>R₄ = 4.0 Ω</code>. Sử dụng phép biến đổi Tam giác – Sao (<code>Δ → Y</code>) hoặc phương pháp điện thế nút, tính cường độ dòng điện mạch chính <code>I</code> chạy qua nguồn (theo đơn vị <code>A</code>).',
        explanationHtml: '<p><b>Bước 1 (Kiểm tra cầu lệch &amp; Chọn phép biến đổi Tam giác – Sao ΔACD → Y):</b> Kiểm tra tích chéo <code>R₁ · R₄ = 6.0 × 4.0 = 24 ≠ R₂ · R₃ = 12.0 × 12.0 = 144</code> nên cầu hoàn toàn không cân bằng (không được bỏ <code>R₅</code>!). Biến đổi tam giác điện trở <code>Δ(ACD)</code> gồm ba cạnh <code>(R₁ = 6.0 Ω, R₂ = 12.0 Ω, R₅ = 18.0 Ω)</code> có tổng chu vi trở <code>ΣR = 6.0 + 12.0 + 18.0 = 36.0 Ω</code> thành hình sao <code>Y</code> tâm <code>O</code>:</p><div class="math-block">r<sub>A</sub> = ' + F('R₁ · R₂', 'ΣR') + ' = ' + F('6 × 12', '36') + ' = 2.0 Ω, &nbsp;&nbsp; r<sub>C</sub> = ' + F('R₁ · R₅', 'ΣR') + ' = ' + F('6 × 18', '36') + ' = 3.0 Ω, &nbsp;&nbsp; r<sub>D</sub> = ' + F('R₂ · R₅', 'ΣR') + ' = ' + F('12 × 18', '36') + ' = 6.0 Ω</div><p><b>Bước 2 (Thu gọn sơ đồ nối tiếp – song song sau biến đổi):</b> Từ tâm sao <code>O</code> về chốt <code>B</code> gồm hai nhánh song song: nhánh trên <code>R<sub>OCB</sub> = r<sub>C</sub> + R₃ = 3.0 + 12.0 = 15.0 Ω</code> và nhánh dưới <code>R<sub>ODB</sub> = r<sub>D</sub> + R₄ = 6.0 + 4.0 = 10.0 Ω</code>. Tổng trở toàn mạch cầu là:</p><div class="math-block">R<sub>AB</sub> = r<sub>A</sub> + ' + F('R<sub>OCB</sub> · R<sub>ODB</sub>', 'R<sub>OCB</sub> + R<sub>ODB</sub>') + ' = 2.0 + ' + F('15.0 × 10.0', '15.0 + 10.0') + ' = 2.0 + 6.0 = 8.0 Ω</div><p><b>Bước 3 (Tính cường độ dòng điện mạch chính I):</b> Áp dụng định luật Ohm cho đoạn mạch <code>AB</code> dưới hiệu điện thế <code>U<sub>AB</sub> = 24.0 V</code>:</p><div class="math-block">I = ' + F('U<sub>AB</sub>', 'R<sub>AB</sub>') + ' = ' + F('24.0', '8.0') + ' = <b>3 A</b></div><p><b>Bước 4 (Kiểm chứng độc lập bằng phương pháp điện thế nút Kirchhoff):</b> Chọn <code>V<sub>B</sub> = 0, V<sub>A</sub> = 24.0 V</code>: thế nút thực tế là <code>V<sub>C</sub> = 14.4 V</code> và <code>V<sub>D</sub> = 7.2 V</code>, cho <code>I<sub>AC</sub> = ' + F('24.0 − 14.4', '6.0') + ' = 1.6 A</code>, <code>I<sub>AD</sub> = ' + F('24.0 − 7.2', '12.0') + ' = 1.4 A</code>, dòng qua cầu <code>I<sub>CD</sub> = ' + F('14.4 − 7.2', '18.0') + ' = 0.4 A</code>, kiểm tra nút <code>I = I<sub>AC</sub> + I<sub>AD</sub> = 1.6 + 1.4 = 3.0 A</code> khớp tuyệt đối 100%!</p>'
      }
    ]
  };

  var baseSets = Array.isArray(window.EXAM_SETS_DATA) ? window.EXAM_SETS_DATA : [];
  var cleanedSets = [];
  for (var i = 0; i < baseSets.length; i++) {
    var item = baseSets[i];
    if (item && !(item._extTag === 'phys_v60_junior_ext')) {
      cleanedSets.push(item);
    }
  }
  cleanedSets.push(setL1A, setL1B, setL2A, setL2B);
  cleanedSets.sort(function (a, b) {
    var la = (a && a.level) ? a.level : 1;
    var lb = (b && b.level) ? b.level : 1;
    return la - lb;
  });
  window.EXAM_SETS_DATA = cleanedSets;
})();
