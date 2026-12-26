/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — PHÒNG THÍ NGHIỆM ẢO TƯƠNG TÁC TEENAGER (LỚP 6–7)
   4 Chuyên Đề Mới (114, 115, 116, 117) × 4 Bài Toán = 16 Phòng Thí Nghiệm Ảo
   80 Trạng Thái SVG Chi Tiết Thiết Bị (viewBox="0 0 520 276", Anti-Spoiler Stage 0)
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function svgDefs() {
    return [
      '<defs>',
      '  <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">',
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>',
      '  </marker>',
      '  <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">',
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>',
      '  </marker>',
      '  <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">',
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/>',
      '  </marker>',
      '  <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">',
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>',
      '  </marker>',
      '  <marker id="arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">',
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed"/>',
      '  </marker>',
      '  <linearGradient id="grad-sun" x1="0" y1="0" x2="1" y2="1">',
      '    <stop offset="0%" stop-color="#fde047"/>',
      '    <stop offset="100%" stop-color="#f59e0b"/>',
      '  </linearGradient>',
      '  <linearGradient id="grad-steel" x1="0" y1="0" x2="0" y2="1">',
      '    <stop offset="0%" stop-color="#e2e8f0"/>',
      '    <stop offset="50%" stop-color="#cbd5e1"/>',
      '    <stop offset="100%" stop-color="#94a3b8"/>',
      '  </linearGradient>',
      '  <linearGradient id="grad-water" x1="0" y1="0" x2="0" y2="1">',
      '    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.72"/>',
      '    <stop offset="100%" stop-color="#0284c7" stop-opacity="0.88"/>',
      '  </linearGradient>',
      '  <linearGradient id="grad-wood" x1="0" y1="0" x2="1" y2="1">',
      '    <stop offset="0%" stop-color="#fcd34d"/>',
      '    <stop offset="100%" stop-color="#b45309"/>',
      '  </linearGradient>',
      '  <linearGradient id="grad-yfilter" x1="0" y1="0" x2="1" y2="0">',
      '    <stop offset="0%" stop-color="#fef08a" stop-opacity="0.85"/>',
      '    <stop offset="100%" stop-color="#eab308" stop-opacity="0.92"/>',
      '  </linearGradient>',
      '</defs>'
    ].join('\n');
  }

  function badgeStage4(x, y, w, text) {
    return [
      '<g>',
      '  <rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="7" fill="var(--card)" stroke="#10b981" stroke-width="2.2"/>',
      '  <text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 17).toFixed(1) + '" text-anchor="middle" font-size="10.8" font-weight="800" fill="#059669">' + text + '</text>',
      '</g>'
    ].join('\n');
  }

  function pillNote(x, y, w, text, color) {
    var col = color || '#0284c7';
    return [
      '<g>',
      '  <rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="6" fill="var(--card-alt)" stroke="' + col + '" stroke-width="1.3"/>',
      '  <text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 14.8).toFixed(1) + '" text-anchor="middle" font-size="9.6" font-weight="700" fill="' + col + '">' + text + '</text>',
      '</g>'
    ].join('\n');
  }

  function telFrame(title, accent) {
    var col = accent || '#0284c7';
    return [
      '<rect x="256" y="14" width="246" height="248" rx="9" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.2"/>',
      '<text x="379" y="31" text-anchor="middle" font-size="9.8" font-weight="800" fill="' + col + '">' + title + '</text>',
      '<line x1="268" y1="38" x2="490" y2="38" stroke="var(--border)" stroke-width="1"/>'
    ].join('\n');
  }

  function mountInteractiveLab(mountEl, opts) {
    mountEl.innerHTML = [
      '<div class="viz-svg-wrap">',
      '  <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="' + (opts.aria || 'Thí nghiệm Vật lí ảo') + '"></svg>',
      '</div>',
      '<div class="viz-controls">',
      '  <div class="ctrl-row">',
      '    <span>' + opts.sliderLabel + '</span>',
      '    <strong id="phys-ctrl-val" class="readout-mono"></strong>',
      '  </div>',
      '  <input type="range" id="phys-ctrl-slider" class="ctrl-slider" min="' + opts.min + '" max="' + opts.max + '" step="' + opts.step + '" value="' + opts.initVal + '" />',
      '  <div class="readout-box" id="phys-readout"></div>',
      '</div>'
    ].join('\n');
    var svg = mountEl.querySelector('svg');
    var slider = mountEl.querySelector('#phys-ctrl-slider');
    var valEl = mountEl.querySelector('#phys-ctrl-val');
    var readout = mountEl.querySelector('#phys-readout');
    var stage = 0;

    function update() {
      var val = parseFloat(slider.value);
      var res = opts.render(val, stage, mountEl);
      valEl.innerHTML = res.valText;
      svg.innerHTML = svgDefs() + res.svgBody;
      readout.innerHTML = res.readoutHtml;
    }

    slider.addEventListener('input', update);
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(Number(st) || 0, 0, 4);
      if (opts.stageValues && typeof opts.stageValues[stage] === 'number') {
        slider.value = String(opts.stageValues[stage]);
      }
      update();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     CHUYÊN ĐỀ 114 — VẬT LÍ NĂNG LƯỢNG ĐỜI SỐNG: THÁI DƯƠNG NĂNG, PIN, GAS, GIÓ
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_114_green_energy = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Dàn ống chân không diện tích <code>S = 2.10 m²</code> hứng bức xạ Mặt Trời <code>I = 800 W/m²</code> làm nóng bồn bảo ôn <code>90.0 L</code> nước từ <code>t₁ = 25.0 °C</code>.',
    '👣 <b>Bước 1/4 (Công suất nhiệt có ích):</b> Với hiệu suất hấp thụ <code>H = 50.0%</code>, công suất nhiệt thực tế truyền vào nước là <code>P_ích = H · I · S = 0.50 × 800 × 2.10 = 840 W</code>.',
    '🔎 <b>Bước 2/4 (Tổng nhiệt lượng thu):</b> Sau <code>t = 2.50 giờ = 9000 s</code> phơi nắng, lượng nhiệt nước nhận được đạt <code>Q_ích = 840 × 9000 = 7.56 × 10⁶ J</code>.',
    '📐 <b>Bước 3/4 (Độ tăng nhiệt độ bồn nước):</b> Khối lượng nước <code>m = 90.0 kg</code> có nhiệt dung <code>m · c = 90.0 × 4200 = 3.78 × 10⁵ J/K</code>, nên nước nóng thêm <code>Δt = 20.0 °C</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Cộng với nhiệt độ ban đầu <code>t₁ = 25.0 °C</code>, nhiệt độ cuối của bồn nước thái dương năng bằng <code>25.0 + 20.0 =</code> <b>45 °C</b>!'
  ];

  window.VIZ_REGISTRY.phys_114_green_energy = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '☀️ Thời gian phơi nắng bình thái dương năng <code>t</code>:',
      min: 0.5, max: 2.5, step: 0.1, initVal: 1.0,
      stageValues: [1.0, 1.5, 2.0, 2.3, 2.5],
      render: function (hr, st) {
        var qMJ = 0.84 * 3.6 * hr;
        var dt = 8.0 * hr;
        var tNow = 25.0 + dt;
        var u = (hr - 0.5) / 2.0;
        var tankCol = hr > 2.1 ? '#ea580c' : (hr > 1.4 ? '#d97706' : '#0284c7');
        var tubes = '';
        for (var i = 0; i < 5; i++) {
          var ox = i * 16;
          tubes += '<line x1="' + (52 + ox) + '" y1="204" x2="' + (134 + ox) + '" y2="112" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>';
          tubes += '<line x1="' + (52 + ox) + '" y1="204" x2="' + (134 + ox) + '" y2="112" stroke="' + tankCol + '" stroke-width="2.4" stroke-linecap="round"/>';
        }
        var gx = function (h) { return 280 + (h / 2.5) * 196; };
        var gy = function (tp) { return 166 - ((tp - 25.0) / 22.0) * 66; };
        var svgBody = [
          '<text x="132" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bình thái dương năng 90.0 L (H = 50%)</text>',
          '<circle cx="48" cy="58" r="16" fill="url(#grad-sun)" stroke="#d97706" stroke-width="1.6"/>',
          '<line x1="64" y1="68" x2="96" y2="112" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="72" y1="58" x2="114" y2="104" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="54" y1="78" x2="82" y2="124" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="36" y1="210" x2="234" y2="210" stroke="var(--muted)" stroke-width="2.6"/>',
          '<polyline points="48,210 184,210 184,114" fill="none" stroke="#64748b" stroke-width="2.6"/>',
          tubes,
          '<ellipse cx="176" cy="96" rx="44" ry="20" fill="url(#grad-steel)" stroke="#475569" stroke-width="1.8"/>',
          '<ellipse cx="176" cy="96" rx="34" ry="13" fill="' + tankCol + '" fill-opacity="0.32" stroke="' + tankCol + '" stroke-width="1.4"/>',
          '<line x1="226" y1="66" x2="226" y2="122" stroke="#334155" stroke-width="5" stroke-linecap="round"/>',
          '<line x1="226" y1="120" x2="226" y2="' + (114 - u * 42).toFixed(1) + '" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>',
          '<circle cx="226" cy="122" r="4.5" fill="#dc2626"/>',
          '<text x="132" y="232" text-anchor="middle" font-size="9.4" font-weight="700" fill="#d97706">I = 800 W/m² • S = 2.10 m²</text>',
          '<text x="132" y="252" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">c = 4200 J/(kg·K) • t₁ = 25.0 °C</text>',
          telFrame('Đồ Thị Gia Nhiệt Nước T(t)', '#0284c7'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Nhiệt thu Q_ích = ' + qMJ.toFixed(2) + ' MJ</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="' + tankCol + '">Nhiệt độ bồn t = ' + tNow.toFixed(1) + ' °C</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="' + gx(0).toFixed(1) + '" y1="' + gy(25).toFixed(1) + '" x2="' + gx(2.5).toFixed(1) + '" y2="' + gy(45).toFixed(1) + '" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>',
          '<line x1="' + gx(0).toFixed(1) + '" y1="' + gy(25).toFixed(1) + '" x2="' + gx(hr).toFixed(1) + '" y2="' + gy(tNow).toFixed(1) + '" stroke="#0284c7" stroke-width="2.6"/>',
          '<circle cx="' + gx(hr).toFixed(1) + '" cy="' + gy(tNow).toFixed(1) + '" r="4.6" fill="' + tankCol + '" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="280" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">0 h</text>',
          '<text x="378" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">1.25 h</text>',
          '<text x="476" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">2.50 h</text>',
          st === 0 ? pillNote(266, 200, 226, 'Kéo thời gian t tới 2.50 h để đun bồn', '#0284c7') : '',
          st === 1 ? pillNote(266, 200, 226, 'P_ích = 0.50 × 800 × 2.10 = 840 W', '#0284c7') : '',
          st === 2 ? pillNote(266, 200, 226, 'Q_ích(2.5 h) = 840 × 9000 = 7.56 MJ', '#7c3aed') : '',
          st === 3 ? pillNote(266, 200, 226, 'm·c = 378 kJ/K ⇒ Δt = 8.0 · t (°C)', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 194, 226, 'Nhiệt độ nước: 45 °C') + pillNote(266, 226, 226, 't₂ = 25.0 + 20.0 = 45.0 °C', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Sau <code>2.50 giờ</code>: <code>Q_ích = 7.56 × 10⁶ J</code> làm <code>90.0 kg</code> nước tăng thêm <code>20.0 °C</code> ⇒ <code>t₂ =</code> <b>45 °C</b>.'
          : 'Phơi nắng <code>t = ' + hr.toFixed(2) + ' giờ</code>: nước thu <code>Q_ích = ' + qMJ.toFixed(2) + ' MJ</code>, tăng <code>+' + dt.toFixed(1) + ' °C</code> lên <code>' + tNow.toFixed(1) + ' °C</code>.';
        return { valText: hr.toFixed(2) + ' giờ', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 114-2: Pin sạc dự phòng 20000 mAh / 3.70 V nâng áp H = 80% sạc điện thoại 14.8 Wh */
  window.VARIANT_STAGE_CAPTIONS['114-2'] = {
    title: 'Mô Hình Pin Sạc Dự Phòng 20000 mAh Mạch Nâng Áp Sạc Điện Thoại',
    guide: 'Kéo thanh trượt điện lượng xả từ lõi pin <code>q</code> (mAh) ở điện áp lõi <code>3.70 V</code> qua mạch nâng áp <code>H = 80.0%</code> để đếm số lần sạc đầy pin <code>14.8 Wh</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Lõi pin dự phòng ghi <code>20000 mAh = 20.0 Ah</code> tại điện áp định mức của cell Li-Po là <code>U₀ = 3.70 V</code> (không phải <code>5.0 V</code> đầu ra USB!).',
      '👣 <b>Bước 1/4:</b> Tổng năng lượng hóa học tích trữ trong lõi pin đầy bằng <code>E_pin = Q · U₀ = 20.0 Ah × 3.70 V = 74.0 Wh</code>.',
      '🔎 <b>Bước 2/4:</b> Do mạch nâng áp DC–DC và dây cáp có hiệu suất <code>H = 80.0%</code>, phần năng lượng thực nạp vào điện thoại là <code>E_ích = 0.80 × 74.0 = 59.2 Wh</code>.',
      '📐 <b>Bước 3/4:</b> Mỗi lần sạc đầy điện thoại từ <code>0%</code> lên <code>100%</code> tiêu tốn <code>E_đt = 14.8 Wh</code>, nên số chu kỳ sạc là <code>N = E_ích ÷ E_đt</code>.',
      '🎯 <b>Bước 4/4:</b> Thay số <code>N = 59.2 Wh ÷ 14.8 Wh</code> thu được số lần sạc đầy tối đa bằng đúng <b>4 lần</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['114-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔋 Điện lượng xả từ lõi pin dự phòng <code>q</code>:',
      min: 5000, max: 20000, step: 1000, initVal: 8000,
      stageValues: [8000, 11000, 15000, 18000, 20000],
      render: function (qMah, st) {
        var eRaw = (qMah / 1000) * 3.7;
        var eUse = 0.8 * eRaw;
        var cycles = eUse / 14.8;
        var remFrac = 1.0 - qMah / 20000;
        var phones = '';
        for (var k = 0; k < 4; k++) {
          var fillF = clamp(cycles - k, 0, 1);
          var py = 50 + k * 38;
          phones += '<path d="M 184 ' + py + ' L 240 ' + py + ' L 240 ' + (py + 26) + ' L 184 ' + (py + 26) + ' Z" fill="var(--card)" stroke="#334155" stroke-width="1.6"/>';
          phones += '<rect x="240" y="' + (py + 8) + '" width="4" height="10" rx="1" fill="#334155"/>';
          phones += '<rect x="187" y="' + (py + 3) + '" width="' + (49 * fillF).toFixed(1) + '" height="20" rx="2" fill="#10b981"/>';
        }
        var svgBody = [
          '<text x="132" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Lõi Li-Po 3.70 V → Boost 5V (H = 80%)</text>',
          '<path d="M 26 56 L 94 56 L 94 192 L 26 192 Z" fill="url(#grad-steel)" stroke="#334155" stroke-width="1.8"/>',
          '<rect x="46" y="48" width="28" height="8" rx="2" fill="#475569"/>',
          '<rect x="34" y="' + (66 + (1 - remFrac) * 114).toFixed(1) + '" width="52" height="' + Math.max(4, remFrac * 114).toFixed(1) + '" rx="3" fill="#0284c7"/>',
          '<path d="M 114 102 L 162 102 L 162 146 L 114 146 Z" fill="var(--card)" stroke="#d97706" stroke-width="1.8"/>',
          '<text x="138" y="121" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">DC-DC</text>',
          '<text x="138" y="138" text-anchor="middle" font-size="9.3" font-weight="700" fill="#dc2626">−20% nhiệt</text>',
          '<line x1="94" y1="124" x2="112" y2="124" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-blue)"/>',
          '<line x1="162" y1="124" x2="181" y2="124" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>',
          phones,
          '<text x="60" y="216" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">20000 mAh</text>',
          '<text x="212" y="216" text-anchor="middle" font-size="9.4" font-weight="700" fill="#059669">4 × 14.8 Wh</text>',
          '<text x="132" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">U₀ = 3.70 V • H = 80.0%</text>',
          telFrame('Cân Bằng Năng Lượng Wh', '#059669'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="#0284c7">Năng lượng lõi xả: ' + eRaw.toFixed(1) + ' Wh</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#059669">Truyền vào máy (80%): ' + eUse.toFixed(2) + ' Wh</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="#d97706">Hao phí nhiệt (20%): ' + (eRaw - eUse).toFixed(2) + ' Wh</text>',
          '<rect x="270" y="120" width="216" height="18" rx="4" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>',
          '<rect x="270" y="120" width="' + (216 * (eUse / 59.2)).toFixed(1) + '" height="18" rx="4" fill="#10b981"/>',
          '<text x="378" y="160" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Chu kỳ nạp 14.8 Wh: ' + cycles.toFixed(2) + ' máy</text>',
          st === 0 ? pillNote(266, 198, 226, 'Đổi mAh sang Wh tại điện áp lõi 3.70 V', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'E_pin = 20.0 Ah × 3.70 V = 74.0 Wh', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'E_ích = 0.80 × 74.0 Wh = 59.2 Wh', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'N = E_ích ÷ 14.8 Wh (mỗi lần sạc đầy)', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Sạc đầy tối đa: 4 lần') + pillNote(266, 224, 226, 'N = 59.2 ÷ 14.8 = 4.0 lần', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Xả hết <code>20000 mAh</code> ở <code>3.70 V</code> cho <code>E_pin = 74.0 Wh</code> ⇒ <code>E_ích = 59.2 Wh = 4 × 14.8 Wh</code>: sạc đầy <b>4 lần</b>.'
          : 'Khi xả <code>q = ' + qMah + ' mAh</code>: lõi giải phóng <code>' + eRaw.toFixed(1) + ' Wh</code>, nạp thực <code>' + eUse.toFixed(2) + ' Wh</code> (tương đương <code>' + cycles.toFixed(2) + '</code> chu kỳ pin điện thoại).';
        return { valText: qMah + ' mAh', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 114-3: Bếp gas gia đình H = 40.0% đun sôi 2.00 kg nước từ 20.0 °C lên 100.0 °C */
  window.VARIANT_STAGE_CAPTIONS['114-3'] = {
    title: 'Sơ Đồ Dòng Nhiệt Sankey Bếp Gas Gia Đình Đun Sôi 2.00 kg Nước',
    guide: 'Kéo thanh trượt khối lượng khí gas đốt cháy <code>m_gas</code> (gam) để quan sát dòng nhiệt có ích <code>40%</code> đun nóng nồi nước từ <code>20.0 °C</code> tới khi sôi <code>100.0 °C</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đun <code>m = 2.00 kg</code> nước từ <code>20.0 °C</code> lên <code>100.0 °C</code> trên bếp gas có hiệu suất truyền nhiệt vào nồi đạt <code>H = 40.0%</code>.',
      '👣 <b>Bước 1/4:</b> Nhiệt lượng có ích nước cần thu vào để sôi là <code>Q_ích = m · c · Δt = 2.00 × 4200 × (100.0 − 20.0) = 6.72 × 10⁵ J</code>.',
      '🔎 <b>Bước 2/4:</b> Vì hiệu suất bếp đạt <code>40.0%</code> (<code>60.0%</code> thất thoát ra vỏ bếp và không khí), tổng nhiệt lượng gas phải tỏa ra là <code>Q_tp = Q_ích ÷ 0.40 = 1.68 × 10⁶ J</code>.',
      '📐 <b>Bước 3/4:</b> Với năng suất tỏa nhiệt của khí gas <code>q = 4.20 × 10⁷ J/kg</code>, khối lượng gas cần đốt là <code>m_gas = Q_tp ÷ q</code>.',
      '🎯 <b>Bước 4/4:</b> Thay số <code>m_gas = 1.68 × 10⁶ ÷ (4.20 × 10⁷) = 0.040 kg =</code> <b>40 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['114-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔥 Khối lượng khí gas đã đốt cháy <code>m_gas</code>:',
      min: 12, max: 44, step: 2, initVal: 16,
      stageValues: [16, 24, 30, 36, 40],
      render: function (mg, st) {
        var qTotKJ = 42.0 * mg;
        var qUseKJ = 0.4 * qTotKJ;
        var qLossKJ = 0.6 * qTotKJ;
        var tWat = Math.min(100.0, 20.0 + 2.0 * mg);
        var boil = !(mg < 40);
        var bubbles = boil
          ? '<circle cx="104" cy="128" r="3.5" fill="#ffffff" fill-opacity="0.8"/><circle cx="126" cy="116" r="4" fill="#ffffff" fill-opacity="0.8"/><circle cx="148" cy="124" r="3.2" fill="#ffffff" fill-opacity="0.8"/>'
          : '';
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bếp gas đun 2.00 kg nước (20 → 100 °C)</text>',
          '<path d="M 68 68 L 182 68 L 176 146 L 74 146 Z" fill="url(#grad-steel)" stroke="#334155" stroke-width="1.8"/>',
          '<line x1="54" y1="82" x2="69" y2="82" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>',
          '<line x1="181" y1="82" x2="196" y2="82" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>',
          '<path d="M 73 92 L 177 92 L 174 143 L 76 143 Z" fill="url(#grad-water)"/>',
          bubbles,
          '<text x="125" y="122" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">' + tWat.toFixed(1) + ' °C</text>',
          '<polygon points="94,174 102,150 110,174" fill="#f59e0b"/>',
          '<polygon points="117,174 125,148 133,174" fill="#38bdf8"/>',
          '<polygon points="140,174 148,150 156,174" fill="#f59e0b"/>',
          '<rect x="76" y="174" width="98" height="10" rx="3" fill="#475569"/>',
          '<line x1="125" y1="196" x2="125" y2="152" stroke="#059669" stroke-width="3" marker-end="url(#arr-green)"/>',
          '<path d="M 110 184 Q 72 186 44 164" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>',
          '<path d="M 140 184 Q 178 186 206 164" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>',
          '<text x="72" y="216" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Ích: 40%</text>',
          '<text x="182" y="216" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">Hao: 60%</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">q = 4.20 × 10⁷ J/kg</text>',
          telFrame('Dòng Nhiệt Sankey Bếp Gas', '#d97706'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="#d97706">Nhiệt gas tỏa Q_tp = ' + qTotKJ.toFixed(0) + ' kJ</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#059669">Vào nước Q_ích = ' + qUseKJ.toFixed(1) + ' kJ</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="#dc2626">Thất thoát Q_hao = ' + qLossKJ.toFixed(1) + ' kJ</text>',
          '<rect x="270" y="118" width="86" height="18" rx="3" fill="#10b981"/>',
          '<rect x="358" y="118" width="128" height="18" rx="3" fill="#ef4444" fill-opacity="0.78"/>',
          '<text x="378" y="158" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Mức sôi 100 °C cần Q_ích = 672 kJ</text>',
          st === 0 ? pillNote(266, 198, 226, 'Tăng m_gas để Q_ích chạm mốc 672 kJ', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Q_ích = 2.00 × 4200 × 80 = 672 kJ', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Q_tp = 672 ÷ 0.40 = 1680 kJ', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'm_gas = Q_tp ÷ (4.20 × 10⁷ J/kg)', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Khối lượng gas: 40 g') + pillNote(266, 224, 226, '1.68 × 10⁶ ÷ 4.20 × 10⁷ = 0.040 kg', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Đốt đúng <code>m_gas =</code> <b>40 g</b> khí gas tỏa <code>1680 kJ</code>, phần có ích <code>672 kJ</code> đun sôi vừa đủ <code>2.00 kg</code> nước ở <code>100.0 °C</code>.'
          : 'Đốt <code>' + mg + ' g</code> gas: tỏa <code>' + qTotKJ.toFixed(0) + ' kJ</code>, truyền cho nước <code>' + qUseKJ.toFixed(1) + ' kJ</code> đưa nhiệt độ nước lên <code>' + tWat.toFixed(1) + ' °C</code>.';
        return { valText: mg + ' g', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 114-4: Tua-bin điện gió mini hải đảo P tỉ lệ lập phương tốc độ gió v³ */
  window.VARIANT_STAGE_CAPTIONS['114-4'] = {
    title: 'Mô Hình Tua-Bin Điện Gió Hải Đảo & Quy Luật Lập Phương P ∝ v³',
    guide: 'Kéo thanh trượt tốc độ gió <code>v</code> từ <code>6.0 m/s</code> lên <code>12.0 m/s</code> để quan sát lưu lượng động năng luồng gió làm công suất phát tăng bậc ba.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tại mốc gió chuẩn <code>v₁ = 6.0 m/s</code>, tua-bin điện gió mini của trạm hải đảo phát ra công suất điện ổn định <code>P₁ = 150 W = 0.150 kW</code>.',
      '👣 <b>Bước 1/4:</b> Vật lí dòng khí qua mặt quét cánh quạt: khối lượng khí qua mỗi giây tỉ lệ với <code>v</code>, động năng mỗi đơn vị khối lượng tỉ lệ với <code>v²</code>, nên <code>P ∝ v³</code>.',
      '🔎 <b>Bước 2/4:</b> Khi tốc độ gió tăng từ <code>v₁ = 6.0 m/s</code> lên <code>v₂ = 12.0 m/s</code>, tỉ số tốc độ gió là <code>v₂ ÷ v₁ = 12.0 ÷ 6.0 = 2.0</code>.',
      '📐 <b>Bước 3/4:</b> Theo định luật tỉ lệ lập phương: <code>P₂ ÷ P₁ = (v₂ ÷ v₁)³ = 2.0³ = 8.0</code> lần công suất ban đầu!',
      '🎯 <b>Bước 4/4:</b> Công suất điện phát ra ở gió <code>12.0 m/s</code> bằng <code>8 × 150 W = 1200 W =</code> <b>1.2 kW</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['114-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌬️ Tốc độ gió thổi qua tua-bin <code>v</code>:',
      min: 4.0, max: 12.0, step: 0.5, initVal: 6.0,
      stageValues: [6.0, 7.5, 9.5, 11.0, 12.0],
      render: function (v, st) {
        var ratio = v / 6.0;
        var pW = 150.0 * ratio * ratio * ratio;
        var pKW = pW / 1000.0;
        var blades = '';
        for (var b = 0; b < 3; b++) {
          var rad = ((v * 24 + b * 120) * Math.PI) / 180.0;
          var bx = 148 + 52 * Math.cos(rad);
          var by = 104 + 52 * Math.sin(rad);
          var mx = 148 + 24 * Math.cos(rad + 0.22);
          var my = 104 + 24 * Math.sin(rad + 0.22);
          blades += '<polygon points="148,104 ' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="#0284c7" stroke="#0369a1" stroke-width="1.2"/>';
        }
        var wEnd = 28 + v * 5.2;
        var gx = function (vv) { return 280 + (vv / 12.0) * 196; };
        var gy = function (pk) { return 166 - (pk / 1.25) * 68; };
        var pts = '';
        for (var s = 0; s < 13; s++) {
          var sv = s * 1.0;
          var sp = 0.15 * Math.pow(sv / 6.0, 3);
          pts += gx(sv).toFixed(1) + ',' + gy(sp).toFixed(1) + ' ';
        }
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Tua-bin gió trạm hải đảo (P ∝ v³)</text>',
          '<line x1="26" y1="76" x2="' + wEnd.toFixed(1) + '" y2="76" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-blue)"/>',
          '<line x1="22" y1="104" x2="' + (wEnd + 6).toFixed(1) + '" y2="104" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-blue)"/>',
          '<line x1="26" y1="132" x2="' + wEnd.toFixed(1) + '" y2="132" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-blue)"/>',
          '<polygon points="142,108 154,108 160,202 136,202" fill="url(#grad-steel)" stroke="#475569" stroke-width="1.6"/>',
          blades,
          '<circle cx="148" cy="104" r="6.5" fill="#1e293b" stroke="#ffffff" stroke-width="1.5"/>',
          '<path d="M 30 202 Q 80 194 130 202 L 232 202" fill="none" stroke="#059669" stroke-width="2.6"/>',
          '<path d="M 182 178 L 222 178 L 222 202 L 182 202 Z" fill="var(--card)" stroke="#059669" stroke-width="1.5"/>',
          '<text x="130" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Mốc chuẩn: 6.0 m/s → 150 W</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Gấp đôi tốc độ gió ⇒ P nhân 8</text>',
          telFrame('Đặc Tuyến Công Suất Bậc Ba', '#0284c7'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Tỉ số gió v ÷ v₁ = ' + ratio.toFixed(2) + ' lần</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#059669">Công suất phát P = ' + pW.toFixed(0) + ' W (' + pKW.toFixed(2) + ' kW)</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<polyline points="' + pts.trim() + '" fill="none" stroke="#0284c7" stroke-width="2.4"/>',
          '<circle cx="' + gx(6.0).toFixed(1) + '" cy="' + gy(0.15).toFixed(1) + '" r="3.8" fill="#d97706"/>',
          '<circle cx="' + gx(v).toFixed(1) + '" cy="' + gy(pKW).toFixed(1) + '" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="280" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">0</text>',
          '<text x="378" y="182" text-anchor="middle" font-size="9.3" fill="#d97706">6 m/s</text>',
          '<text x="476" y="182" text-anchor="middle" font-size="9.3" fill="#059669">12 m/s</text>',
          st === 0 ? pillNote(266, 198, 226, 'Tăng tốc độ gió v lên 12.0 m/s để đo P₂', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Quy luật khí động tua-bin: P = k · v³', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'v₂ ÷ v₁ = 12.0 ÷ 6.0 = 2.0', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'P₂ = P₁ × (v₂ ÷ v₁)³ = 150 × 2³ W', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Công suất phát: 1.2 kW') + pillNote(266, 224, 226, 'P₂ = 8 × 150 W = 1200 W = 1.2 kW', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Khi <code>v₂ = 12.0 m/s = 2 v₁</code>: công suất tăng <code>2³ = 8</code> lần ⇒ <code>P₂ = 8 × 150 W = 1200 W =</code> <b>1.2 kW</b>.'
          : 'Gió <code>v = ' + v.toFixed(1) + ' m/s</code> (gấp <code>' + ratio.toFixed(2) + '</code> lần <code>v₁</code>): hệ số bậc ba đạt <code>' + Math.pow(ratio, 3).toFixed(2) + '</code> ⇒ <code>P = ' + pW.toFixed(0) + ' W</code>.';
        return { valText: v.toFixed(1) + ' m/s', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 115 — MA SÁT NGHỈ – MA SÁT TRƯỢT, NHẢY DÙ & RÒNG RỌC CÂN BẰNG
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_115_friction_drag = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Khi đẩy riêng tủ sách <code>m = 45.0 kg</code> trượt thẳng đều trên sàn ngang, lực đẩy cân bằng lực ma sát trượt <code>F = F_mst = 108 N</code>.',
    '👣 <b>Bước 1/4 (Hệ số ma sát trượt):</b> Áp lực lên sàn bằng trọng lượng <code>N = m · g = 450 N</code>, suy ra hệ số ma sát trượt của sàn là <code>μ = 108 ÷ 450 = 0.24</code>.',
    '🔎 <b>Bước 2/4 (Chất thêm kiện sách 15.0 kg):</b> Đặt thêm kiện sách <code>m\' = 15.0 kg</code> lên nóc tủ làm tổng khối lượng hệ tăng lên <code>M = 45.0 + 15.0 = 60.0 kg</code>.',
    '📐 <b>Bước 3/4 (Tỉ lệ thuận với áp lực):</b> Áp lực vuông góc mới là <code>N\' = M · g = 600 N</code> (gấp <code>60 ÷ 45 = 4/3</code> lần áp lực cũ), trong khi <code>μ = 0.24</code> không đổi.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Lực đẩy ngang để tủ trượt thẳng đều lúc này bằng <code>F\' = 0.24 × 600 = 108 × (4/3) =</code> <b>144 N</b>!'
  ];

  window.VIZ_REGISTRY.phys_115_friction_drag = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📦 Khối lượng kiện sách đặt thêm <code>m\'</code>:',
      min: 0.0, max: 20.0, step: 2.5, initVal: 5.0,
      stageValues: [5.0, 7.5, 10.0, 12.5, 15.0],
      render: function (dm, st) {
        var mTot = 45.0 + dm;
        var nForce = mTot * 10.0;
        var fPush = 0.24 * nForce;
        var boxH = dm > 0.1 ? (10 + dm * 1.1) : 0;
        var vLen = 30 + dm * 1.3;
        var ticks = '';
        for (var i = 0; i < 11; i++) {
          var tx = 34 + i * 19;
          ticks += '<line x1="' + tx + '" y1="196" x2="' + (tx - 7) + '" y2="205" stroke="var(--muted)" stroke-width="1.3"/>';
        }
        var topCrate = boxH > 0
          ? '<path d="M 106 ' + (106 - boxH).toFixed(1) + ' L 154 ' + (106 - boxH).toFixed(1) + ' L 154 106 L 106 106 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>'
          : '';
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Tủ sách 45.0 kg + kiện sách m\' trượt đều</text>',
          '<line x1="24" y1="196" x2="236" y2="196" stroke="var(--fg)" stroke-width="2.2"/>',
          ticks,
          '<path d="M 96 106 L 164 106 L 164 196 L 96 196 Z" fill="url(#grad-wood)" stroke="#78350f" stroke-width="1.8"/>',
          '<line x1="96" y1="136" x2="164" y2="136" stroke="#78350f" stroke-width="1.6"/>',
          '<line x1="96" y1="166" x2="164" y2="166" stroke="#78350f" stroke-width="1.6"/>',
          topCrate,
          '<line x1="130" y1="98" x2="130" y2="48" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>',
          '<line x1="164" y1="150" x2="' + (164 + vLen).toFixed(1) + '" y2="150" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>',
          '<line x1="96" y1="191" x2="' + (96 - vLen).toFixed(1) + '" y2="191" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr-red)"/>',
          '<text x="114" y="56" text-anchor="end" font-size="9.5" font-weight="800" fill="#059669">N</text>',
          '<text x="224" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">F\'</text>',
          '<text x="44" y="182" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">F_mst</text>',
          '<text x="130" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Trượt thẳng đều: F\' = F_mst = μ · N</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Mốc 45.0 kg → F = 108 N (μ = 0.24)</text>',
          telFrame('Phân Tích Lực Ma Sát Trượt', '#0284c7'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="var(--fg)">Tổng khối lượng M = ' + mTot.toFixed(1) + ' kg</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#059669">Áp lực lên sàn N = ' + nForce.toFixed(0) + ' N</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="#0284c7">Lực đẩy đều F\' = ' + fPush.toFixed(1) + ' N</text>',
          '<rect x="270" y="118" width="135" height="15" rx="3" fill="#94a3b8"/>',
          '<rect x="270" y="140" width="' + (135 * (fPush / 108.0)).toFixed(1) + '" height="15" rx="3" fill="#0284c7"/>',
          '<text x="378" y="176" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Xám: 108 N (45 kg) • Xanh: F\' (45 + m\' kg)</text>',
          st === 0 ? pillNote(266, 198, 226, 'Tăng m\' tới 15.0 kg để xác định lực F\'', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'μ = F ÷ (m · g) = 108 ÷ 450 = 0.24', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Khi m\' = 15.0 kg ⇒ M = 45 + 15 = 60 kg', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'N\' = 600 N ⇒ F\' = 0.24 × 600 N', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Lực đẩy đều: 144 N') + pillNote(266, 224, 226, 'F\' = 108 × (60 ÷ 45) = 144 N', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Với <code>m\' = 15.0 kg</code>: tổng áp lực <code>N\' = 600 N</code> và <code>μ = 0.24</code> ⇒ lực đẩy trượt đều <code>F\' =</code> <b>144 N</b>.'
          : 'Chất thêm <code>m\' = ' + dm.toFixed(1) + ' kg</code> (tổng <code>' + mTot.toFixed(1) + ' kg</code>): áp lực <code>N = ' + nForce.toFixed(0) + ' N</code>, cần lực đẩy đều <code>F\' = ' + fPush.toFixed(1) + ' N</code>.';
        return { valText: dm.toFixed(1) + ' kg', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 115-2: Đồ thị ma sát nghỉ – ma sát trượt kiện gỗ 8.0 kg kéo bằng lực 26.0 N */
  window.VARIANT_STAGE_CAPTIONS['115-2'] = {
    title: 'Đồ Thị Chuyển Tiếp Ma Sát Nghỉ – Ma Sát Trượt Của Kiện Gỗ 8.0 kg',
    guide: 'Kéo thanh trượt lực kéo ngang <code>F</code> qua ngưỡng nghỉ cực đại <code>32.0 N</code> để phân biệt vùng tự điều chỉnh <code>F_msn = F</code> với vùng trượt <code>F_mst = 24.0 N</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kiện gỗ <code>m = 8.0 kg</code> nằm yên trên bàn ngang chịu áp lực vuông góc <code>N = m · g = 8.0 × 10 = 80.0 N</code>.',
      '👣 <b>Bước 1/4:</b> Ngưỡng ma sát nghỉ cực đại của mặt bàn là <code>F_msn,max = μ_n · N = 0.40 × 80.0 = 32.0 N</code> (còn khi đã trượt thì <code>F_mst = 0.30 × 80.0 = 24.0 N</code>).',
      '🔎 <b>Bước 2/4:</b> Đối chiếu lực kéo đề bài <code>F = 26.0 N</code> với ngưỡng <code>32.0 N</code>: vì <code>26.0 N</code> nhỏ hơn <code>32.0 N</code>, kiện gỗ hoàn toàn chưa trượt!',
      '📐 <b>Bước 3/4:</b> Khi vật đứng yên (<code>a = 0</code>), lực ma sát nghỉ tự điều chỉnh cân bằng đúng bằng ngoại lực kéo dọc mặt tiếp xúc (<code>F_ms = F</code>, không phải <code>32 N</code> hay <code>24 N</code>!).',
      '🎯 <b>Bước 4/4:</b> Độ lớn lực ma sát do mặt bàn tác dụng lên kiện gỗ khi kéo bằng <code>26.0 N</code> bằng đúng <b>26 N</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['115-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧲 Lực kéo ngang của lực kế <code>F</code>:',
      min: 10.0, max: 42.0, step: 2.0, initVal: 16.0,
      stageValues: [16.0, 22.0, 32.0, 38.0, 26.0],
      render: function (fPull, st) {
        var slip = fPull > 32.0;
        var fMs = slip ? 24.0 : fPull;
        var gx = function (f) { return 280 + (f / 44.0) * 196; };
        var gy = function (fm) { return 166 - (fm / 36.0) * 68; };
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Kiện gỗ 8.0 kg & lực kế kéo ngang</text>',
          '<line x1="24" y1="166" x2="238" y2="166" stroke="var(--fg)" stroke-width="2.2"/>',
          '<path d="M 58 116 L 128 116 L 128 166 L 58 166 Z" fill="url(#grad-wood)" stroke="#78350f" stroke-width="1.8"/>',
          '<text x="93" y="145" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">8.0 kg</text>',
          '<line x1="128" y1="141" x2="146" y2="141" stroke="#334155" stroke-width="2.2"/>',
          '<path d="M 146 132 L 194 132 L 194 150 L 146 150 Z" fill="var(--card)" stroke="#0284c7" stroke-width="1.6"/>',
          '<line x1="194" y1="141" x2="' + Math.min(238, 194 + fPull * 1.0).toFixed(1) + '" y2="141" stroke="#0284c7" stroke-width="2.5" marker-end="url(#arr-blue)"/>',
          '<line x1="58" y1="161" x2="' + Math.max(22, 58 - fMs * 1.0).toFixed(1) + '" y2="161" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-red)"/>',
          pillNote(34, 182, 188, slip ? 'ĐANG TRƯỢT: F_mst = 24.0 N' : 'ĐỨNG YÊN: F_msn = F', slip ? '#d97706' : '#059669'),
          '<text x="128" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#7c3aed">Ngưỡng nghỉ cực đại: 0.40 × 80 = 32.0 N</text>',
          '<text x="128" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Khi trượt: 0.30 × 80 = 24.0 N</text>',
          telFrame('Đường Đặc Trưng F_ms(F)', '#d97706'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Lực kéo ngang F = ' + fPull.toFixed(1) + ' N</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#dc2626">Ma sát phản kháng F_ms = ' + fMs.toFixed(1) + ' N</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<polyline points="' + gx(0).toFixed(1) + ',' + gy(0).toFixed(1) + ' ' + gx(32).toFixed(1) + ',' + gy(32).toFixed(1) + ' ' + gx(32).toFixed(1) + ',' + gy(24).toFixed(1) + ' ' + gx(44).toFixed(1) + ',' + gy(24).toFixed(1) + '" fill="none" stroke="#d97706" stroke-width="2.3"/>',
          '<circle cx="' + gx(fPull).toFixed(1) + '" cy="' + gy(fMs).toFixed(1) + '" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="280" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">0</text>',
          '<text x="422" y="182" text-anchor="middle" font-size="9.3" fill="#7c3aed">32 N (đỉnh)</text>',
          st === 0 ? pillNote(266, 198, 226, 'Quét F qua mốc 32 N rồi chốt F = 26 N', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Vùng F ≤ 32 N: nhánh xiên 45° (F_ms = F)', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Đỉnh F_msn,max = 0.40 × 80 = 32.0 N', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'Vượt 32 N vật trượt: sụt xuống 24.0 N', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Lực ma sát nghỉ: 26 N') + pillNote(266, 224, 226, '26.0 N < 32.0 N ⇒ đứng yên ⇒ F_ms = 26 N', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Vì <code>F = 26.0 N</code> nhỏ hơn <code>F_msn,max = 32.0 N</code> nên kiện gỗ đứng yên ⇒ lực ma sát nghỉ cân bằng đúng bằng <b>26 N</b>.'
          : 'Với <code>F = ' + fPull.toFixed(1) + ' N</code>: kiện gỗ ' + (slip ? 'đang trượt có gia tốc, chịu ma sát trượt <code>24.0 N</code>' : 'đứng yên, lực ma sát nghỉ tự cân bằng <code>' + fMs.toFixed(1) + ' N</code>') + '.';
        return { valText: fPull.toFixed(1) + ' N', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 115-3: Vận động viên nhảy dù 80.0 kg với lực cản không khí F_c = k·v² */
  window.VARIANT_STAGE_CAPTIONS['115-3'] = {
    title: 'Mô Hình Tốc Độ Giới Hạn Vòm Dù Khí Động F_c = k · v²',
    guide: 'Kéo thanh trượt tốc độ rơi <code>v</code> của người nhảy dù (<code>m = 80.0 kg</code>) tới giao điểm cân bằng giữa lực cản <code>F_c = 32.0 · v²</code> và trọng lượng <code>P = 800 N</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Sau khi bung vòm dù, hệ vận động viên và dù (<code>m = 80.0 kg</code>) chịu trọng lực hướng xuống <code>P = m · g = 800 N</code> và lực cản khí động hướng lên.',
      '👣 <b>Bước 1/4:</b> Lực cản không khí tăng theo bình phương tốc độ rơi: <code>F_c = k · v²</code> với hệ số cản của vòm dù <code>k = 32.0 N·s²/m²</code>.',
      '🔎 <b>Bước 2/4:</b> Khi còn rơi chậm (<code>F_c</code> nhỏ hơn <code>P</code>), hợp lực hướng xuống tiếp tục tăng tốc cho tới khi <code>F_c</code> đuổi kịp <code>P</code>.',
      '📐 <b>Bước 3/4:</b> Trạng thái rơi thẳng đứng đều ổn định (<code>a = 0</code>) thiết lập khi <code>k · v² = m · g ⇔ 32.0 · v² = 800 ⇔ v² = 25.0</code>.',
      '🎯 <b>Bước 4/4:</b> Khai căn bậc hai <code>v = √25.0</code> thu được tốc độ rơi ổn định của người nhảy dù bằng <b>5 m/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['115-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🪂 Tốc độ rơi thẳng đứng <code>v</code>:',
      min: 2.0, max: 6.5, step: 0.5, initVal: 2.5,
      stageValues: [2.5, 3.5, 4.0, 4.5, 5.0],
      render: function (v, st) {
        var fDrag = 32.0 * v * v;
        var gx = function (vv) { return 280 + (vv / 6.5) * 196; };
        var gy = function (ff) { return 166 - (Math.min(1360, ff) / 1360.0) * 68; };
        var pts = '';
        for (var i = 0; i < 14; i++) {
          var sv = i * 0.5;
          pts += gx(sv).toFixed(1) + ',' + gy(32.0 * sv * sv).toFixed(1) + ' ';
        }
        var dragTip = clamp(72 - (fDrag / 800.0) * 30, 34, 68);
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Vòm dù m = 80.0 kg • k = 32.0 N·s²/m²</text>',
          '<path d="M 56 108 A 64 40 0 0 1 184 108 Q 152 100 120 108 Q 88 100 56 108 Z" fill="#f97316" fill-opacity="0.85" stroke="#c2410c" stroke-width="1.8"/>',
          '<line x1="58" y1="108" x2="120" y2="154" stroke="#475569" stroke-width="1.3"/>',
          '<line x1="92" y1="105" x2="120" y2="154" stroke="#475569" stroke-width="1.3"/>',
          '<line x1="148" y1="105" x2="120" y2="154" stroke="#475569" stroke-width="1.3"/>',
          '<line x1="182" y1="108" x2="120" y2="154" stroke="#475569" stroke-width="1.3"/>',
          '<circle cx="120" cy="148" r="5.5" fill="#1e293b"/>',
          '<line x1="120" y1="154" x2="120" y2="176" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>',
          '<line x1="120" y1="74" x2="120" y2="' + dragTip.toFixed(1) + '" stroke="#059669" stroke-width="2.6" marker-end="url(#arr-green)"/>',
          '<line x1="120" y1="176" x2="120" y2="206" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#arr-violet)"/>',
          '<line x1="38" y1="176" x2="38" y2="126" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>',
          '<line x1="204" y1="176" x2="204" y2="126" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>',
          '<text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">F_c = k·v²</text>',
          '<text x="170" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">P = 800 N</text>',
          '<text x="128" y="228" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Cân bằng rơi đều: F_c = P = 800 N</text>',
          '<text x="128" y="248" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">32.0 · v² = 800 ⇒ v² = 25.0</text>',
          telFrame('Đồ Thị Parabol Lực Cản F_c(v)', '#059669'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#059669">Lực cản khí động F_c = ' + fDrag.toFixed(0) + ' N</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#7c3aed">Trọng lượng P = 800 N</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="' + gy(800).toFixed(1) + '" x2="476" y2="' + gy(800).toFixed(1) + '" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3"/>',
          '<polyline points="' + pts.trim() + '" fill="none" stroke="#059669" stroke-width="2.4"/>',
          '<circle cx="' + gx(v).toFixed(1) + '" cy="' + gy(fDrag).toFixed(1) + '" r="4.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="280" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">0</text>',
          '<text x="431" y="182" text-anchor="middle" font-size="9.3" fill="#059669">5.0 m/s</text>',
          st === 0 ? pillNote(266, 198, 226, 'Tăng v tới giao điểm parabol với đường 800 N', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'F_c = 32.0 · v² tăng bậc hai theo tốc độ', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Tại v = 4.0 m/s: F_c = 512 N (chưa đủ 800 N)', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'Rơi ổn định: 32.0 · v² = 800 ⇒ v² = 25', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Tốc độ rơi đều: 5 m/s') + pillNote(266, 224, 226, 'v = √(800 ÷ 32.0) = 5.0 m/s', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Khi <code>F_c = P = 800 N</code>: <code>32.0 · v² = 800 ⇒ v² = 25</code>, tốc độ rơi thẳng đứng ổn định bằng <b>5 m/s</b>.'
          : 'Ở tốc độ <code>v = ' + v.toFixed(1) + ' m/s</code>: lực cản vòm dù đạt <code>F_c = ' + fDrag.toFixed(0) + ' N</code> so với trọng lực <code>P = 800 N</code>.';
        return { valText: v.toFixed(1) + ' m/s', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 115-4: Ròng rọc cố định ở mép bàn giữ m₁ = 8.0 kg cân bằng với m₂ = 3.6 kg */
  window.VARIANT_STAGE_CAPTIONS['115-4'] = {
    title: 'Hệ Ròng Rọc Cố Định Mép Bàn & Ngưỡng Ma Sát Nghỉ Tối Thiểu μ_min',
    guide: 'Thay đổi hệ số ma sát nghỉ <code>μ</code> giữa khối <code>m₁ = 8.0 kg</code> và mặt bàn để tìm giá trị <code>μ_min</code> vừa đủ chống lại sức căng dây <code>T = 36.0 N</code> của vật treo <code>m₂ = 3.6 kg</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khi hệ đứng yên cân bằng, quả nặng treo lơ lửng <code>m₂ = 3.6 kg</code> truyền qua dây và ròng rọc nhẵn lực căng không đổi <code>T = m₂ · g = 36.0 N</code>.',
      '👣 <b>Bước 1/4:</b> Khối gỗ trên mặt bàn ngang <code>m₁ = 8.0 kg</code> ép vuông góc xuống bàn áp lực <code>N₁ = m₁ · g = 80.0 N</code>.',
      '🔎 <b>Bước 2/4:</b> Nếu hệ số ma sát nghỉ quá nhỏ (<code>μ · N₁</code> nhỏ hơn <code>36.0 N</code>), ma sát nghỉ cực đại không giữ nổi dây và cả hệ lập tức trượt!',
      '📐 <b>Bước 3/4:</b> Điều kiện cân bằng tĩnh của khối <code>m₁</code> là <code>T ≤ F_msn,max = μ · N₁ ⇔ m₂ · g ≤ μ · m₁ · g ⇔ μ ≥ m₂ ÷ m₁</code>.',
      '🎯 <b>Bước 4/4:</b> Giá trị nhỏ nhất của hệ số ma sát nghỉ để hệ đứng yên bằng <code>μ_min = 3.6 ÷ 8.0 =</code> <b>0.45</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['115-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🪵 Hệ số ma sát nghỉ mặt bàn <code>μ</code>:',
      min: 0.25, max: 0.65, step: 0.05, initVal: 0.60,
      stageValues: [0.60, 0.55, 0.35, 0.50, 0.45],
      render: function (mu, st) {
        var fMax = 80.0 * mu;
        var hold = !(fMax < 35.99);
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bàn ngang m₁ = 8.0 kg & vật treo m₂ = 3.6 kg</text>',
          '<polyline points="26,124 182,124 182,206" fill="none" stroke="var(--fg)" stroke-width="2.4"/>',
          '<path d="M 68 86 L 134 86 L 134 124 L 68 124 Z" fill="url(#grad-wood)" stroke="#78350f" stroke-width="1.8"/>',
          '<text x="101" y="109" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">m₁</text>',
          '<line x1="182" y1="124" x2="196" y2="110" stroke="#475569" stroke-width="2.6"/>',
          '<circle cx="196" cy="110" r="12" fill="url(#grad-steel)" stroke="#334155" stroke-width="1.8"/>',
          '<circle cx="196" cy="110" r="3" fill="#334155"/>',
          '<line x1="134" y1="98" x2="196" y2="98" stroke="#0284c7" stroke-width="2"/>',
          '<line x1="208" y1="110" x2="208" y2="160" stroke="#0284c7" stroke-width="2"/>',
          '<path d="M 190 160 L 226 160 L 226 196 L 190 196 Z" fill="#64748b" stroke="#334155" stroke-width="1.8"/>',
          '<text x="208" y="182" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">m₂</text>',
          '<line x1="68" y1="118" x2="32" y2="118" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>',
          '<line x1="134" y1="98" x2="168" y2="98" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>',
          '<text x="128" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Lực căng T = 36.0 N • Áp lực N₁ = 80.0 N</text>',
          '<text x="128" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Giữ yên khi F_msn,max = 80·μ ≥ 36 N</text>',
          telFrame('So Sánh Ngưỡng Giữ Tĩnh Học', hold ? '#059669' : '#dc2626'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="#0284c7">Lực kéo dây T = m₂ · g = 36.0 N</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#7c3aed">Ma sát tối đa 80 · μ = ' + fMax.toFixed(1) + ' N</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="' + (hold ? '#059669' : '#dc2626') + '">Trạng thái: ' + (hold ? 'ĐỨNG YÊN CÂN BẰNG' : 'TRƯỢT CÓ GIA TỐC!') + '</text>',
          '<rect x="270" y="120" width="126" height="15" rx="3" fill="#0284c7"/>',
          '<rect x="270" y="142" width="' + (126 * (fMax / 36.0)).toFixed(1) + '" height="15" rx="3" fill="' + (hold ? '#10b981' : '#ef4444') + '"/>',
          '<text x="378" y="176" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Trên: T = 36.0 N • Dưới: F_msn,max = 80·μ</text>',
          st === 0 ? pillNote(266, 198, 226, 'Hạ dần μ tới ranh giới F_msn,max = 36.0 N', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Cân bằng vật treo: T = 3.6 × 10 = 36.0 N', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'μ = 0.35 ⇒ F_max = 28 N < 36 N (bị trượt!)', '#dc2626') : '',
          st === 3 ? pillNote(266, 198, 226, 'Ngưỡng tới hạn: μ_min = m₂ ÷ m₁ = 3.6 ÷ 8.0', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Hệ số tối thiểu: 0.45') + pillNote(266, 224, 226, 'μ_min = 36.0 ÷ 80.0 = 0.45', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Tại ngưỡng giới hạn <code>80.0 · μ_min = 36.0 N</code>: hệ số ma sát nghỉ nhỏ nhất giữ hệ đứng yên bằng <b>0.45</b>.'
          : 'Với <code>μ = ' + mu.toFixed(2) + '</code>: ma sát nghỉ cực đại đạt <code>' + fMax.toFixed(1) + ' N</code> (' + (hold ? 'đủ giữ lực căng <code>36.0 N</code>' : 'nhỏ hơn <code>36.0 N</code> nên hệ trượt') + ').';
        return { valText: 'μ = ' + mu.toFixed(2), svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 116 — TRẮC QUANG HỌC, BĂNG VẾT DẦU, KÍNH TIỀM VỌNG & LỌC MÀU RGB
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_116_photometry_color = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Bóng đèn LED điểm chiếu thẳng đứng xuống tâm bàn học; cùng một thông lượng sáng trải rộng trên diện tích tăng theo bình phương độ cao <code>h²</code>.',
    '👣 <b>Bước 1/4 (Mốc đo chuẩn h₁ = 60.0 cm):</b> Khi treo đèn ở độ cao <code>h₁ = 60.0 cm</code> phía trên tâm mặt bàn, lux kế chỉ độ rọi vuông góc <code>E₁ = 500 lux</code>.',
    '🔎 <b>Bước 2/4 (Định luật nghịch đảo bình phương):</b> Với nguồn sáng điểm đẳng hướng không đổi cường độ sáng <code>I</code>, tích số <code>E · h² = I</code> là đại lượng bất biến!',
    '📐 <b>Bước 3/4 (Lập tỉ số độ cao):</b> Nâng đèn lên <code>h₂ = 100.0 cm</code> cho tỉ số <code>h₁ ÷ h₂ = 60.0 ÷ 100.0 = 0.60</code>, nên <code>E₂ ÷ E₁ = (0.60)² = 0.36</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Độ rọi tại tâm mặt bàn khi đèn ở độ cao <code>100.0 cm</code> bằng <code>500 × 0.36 =</code> <b>180 lux</b>!'
  ];

  window.VIZ_REGISTRY.phys_116_photometry_color = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '💡 Độ cao treo đèn LED trên mặt bàn <code>h</code>:',
      min: 50, max: 120, step: 5, initVal: 75,
      stageValues: [75, 60, 80, 90, 100],
      render: function (h, st) {
        var lux = 500.0 * Math.pow(60.0 / h, 2);
        var lampY = 142 - ((h - 50) / 70.0) * 76;
        var halfW = 24 + (h - 50) * 0.55;
        var gx = function (hh) { return 280 + ((hh - 50) / 70.0) * 196; };
        var gy = function (ee) { return 166 - (Math.min(750, ee) / 750.0) * 68; };
        var pts = '';
        for (var hh = 50; hh < 125; hh += 5) {
          pts += gx(hh).toFixed(1) + ',' + gy(500.0 * Math.pow(60.0 / hh, 2)).toFixed(1) + ' ';
        }
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Đèn bàn LED & lux kế (E ∝ 1/h²)</text>',
          '<line x1="46" y1="48" x2="46" y2="204" stroke="#475569" stroke-width="3"/>',
          '<line x1="34" y1="204" x2="234" y2="204" stroke="var(--fg)" stroke-width="2.4"/>',
          '<polygon points="138,' + lampY.toFixed(1) + ' ' + (138 - halfW).toFixed(1) + ',202 ' + (138 + halfW).toFixed(1) + ',202" fill="#fde047" fill-opacity="0.28"/>',
          '<line x1="46" y1="' + lampY.toFixed(1) + '" x2="138" y2="' + lampY.toFixed(1) + '" stroke="#475569" stroke-width="2.4"/>',
          '<path d="M 122 ' + lampY.toFixed(1) + ' Q 138 ' + (lampY - 14).toFixed(1) + ' 154 ' + lampY.toFixed(1) + ' Z" fill="#334155"/>',
          '<circle cx="138" cy="' + (lampY + 3).toFixed(1) + '" r="5" fill="#facc15" stroke="#d97706" stroke-width="1.3"/>',
          '<rect x="116" y="196" width="44" height="8" rx="2" fill="#0284c7"/>',
          '<text x="128" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#d97706">Mốc chuẩn: h₁ = 60 cm → E₁ = 500 lux</text>',
          '<text x="128" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Quy luật: E(h) = E₁ · (h₁ ÷ h)²</text>',
          telFrame('Đường Cong Độ Rọi E(h)', '#d97706'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Độ cao treo đèn h = ' + h + ' cm</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#d97706">Số chỉ lux kế E = ' + lux.toFixed(1) + ' lux</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<polyline points="' + pts.trim() + '" fill="none" stroke="#d97706" stroke-width="2.4"/>',
          '<circle cx="' + gx(h).toFixed(1) + '" cy="' + gy(lux).toFixed(1) + '" r="4.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="308" y="182" text-anchor="middle" font-size="9.3" fill="#d97706">60 cm</text>',
          '<text x="420" y="182" text-anchor="middle" font-size="9.3" fill="#059669">100 cm</text>',
          st === 0 ? pillNote(266, 198, 226, 'Nâng độ cao h lên 100 cm để đọc độ rọi E₂', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Tại h₁ = 60 cm: lux kế chuẩn chỉ 500 lux', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Độ rọi giảm nghịch đảo với bình phương h²', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'E₂ = 500 × (60 ÷ 100)² = 500 × 0.36', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Độ rọi tại bàn: 180 lux') + pillNote(266, 224, 226, 'E₂ = 500 × 0.36 = 180 lux', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Nâng đèn từ <code>60.0 cm</code> lên <code>100.0 cm</code>: <code>E₂ = 500 × (60 ÷ 100)² =</code> <b>180 lux</b>.'
          : 'Ở độ cao <code>h = ' + h + ' cm</code>: chùm sáng tỏa rộng làm độ rọi tại tâm bàn đạt <code>E = ' + lux.toFixed(1) + ' lux</code>.';
        return { valText: h + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 116-2: Băng trắc quang vết dầu Bunsen L = 140 cm cân bằng I₁ = 9 cd và I₂ = 16 cd */
  window.VARIANT_STAGE_CAPTIONS['116-2'] = {
    title: 'Băng Trắc Quang Vết Dầu Bunsen (L = 140 cm, I₁ = 9 cd & I₂ = 16 cd)',
    guide: 'Dịch chuyển màn vết dầu <code>M</code> dọc băng trắc quang dài <code>140 cm</code> để độ rọi hai mặt màn cân bằng <code>E₁ = E₂</code> làm vết dầu mờ biến mất.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai nguồn sáng điểm <code>I₁ = 9.0 cd</code> và <code>I₂ = 16.0 cd</code> đặt cố định ở hai đầu băng trắc quang dài <code>L = 140 cm</code>.',
      '👣 <b>Bước 1/4:</b> Gọi khoảng cách từ đèn <code>I₁</code> tới màn là <code>x</code> thì khoảng cách từ đèn <code>I₂</code> tới màn là <code>L − x = 140 − x</code> (cm).',
      '🔎 <b>Bước 2/4:</b> Vết dầu trên màn mờ biến mất khi độ rọi hai mặt bằng nhau: <code>E₁ = E₂ ⇔ I₁ ÷ x² = I₂ ÷ (140 − x)²</code>.',
      '📐 <b>Bước 3/4:</b> Lấy căn bậc hai hai vế dương: <code>(140 − x) ÷ x = √16 ÷ √9 = 4 ÷ 3 ⇔ 3 · (140 − x) = 4 · x ⇔ 7x = 420</code>.',
      '🎯 <b>Bước 4/4:</b> Giải ra vị trí cân bằng của màn trắc quang cách đèn <code>I₁</code> một đoạn <code>x = 420 ÷ 7 =</code> <b>60 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['116-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🕯️ Khoảng cách từ đèn I₁ tới màn <code>x</code>:',
      min: 35, max: 105, step: 5, initVal: 75,
      stageValues: [75, 70, 50, 55, 60],
      render: function (x, st) {
        var d2 = 140 - x;
        var e1 = 9.0 / Math.pow(x / 100.0, 2);
        var e2 = 16.0 / Math.pow(d2 / 100.0, 2);
        var mx = 36 + (x / 140.0) * 192;
        var contrast = clamp(Math.abs(e1 - e2) / 35.0, 0, 0.9);
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Băng trắc quang Bunsen L = 140 cm</text>',
          '<text x="48" y="68" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">I₁ = 9 cd</text>',
          '<text x="216" y="68" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ea580c">I₂ = 16 cd</text>',
          '<polygon points="36,104 ' + mx.toFixed(1) + ',84 ' + mx.toFixed(1) + ',124" fill="#fde047" fill-opacity="0.24"/>',
          '<polygon points="228,104 ' + mx.toFixed(1) + ',84 ' + mx.toFixed(1) + ',124" fill="#fb923c" fill-opacity="0.24"/>',
          '<line x1="30" y1="130" x2="234" y2="130" stroke="#475569" stroke-width="3"/>',
          '<line x1="36" y1="104" x2="36" y2="130" stroke="#334155" stroke-width="2.4"/>',
          '<line x1="228" y1="104" x2="228" y2="130" stroke="#334155" stroke-width="2.4"/>',
          '<circle cx="36" cy="100" r="6.5" fill="url(#grad-sun)" stroke="#d97706" stroke-width="1.5"/>',
          '<circle cx="228" cy="100" r="8.5" fill="url(#grad-sun)" stroke="#ea580c" stroke-width="1.6"/>',
          '<line x1="' + mx.toFixed(1) + '" y1="80" x2="' + mx.toFixed(1) + '" y2="134" stroke="#059669" stroke-width="3.2"/>',
          '<circle cx="132" cy="176" r="22" fill="#fef9c3" stroke="#475569" stroke-width="1.6"/>',
          '<circle cx="132" cy="176" r="9" fill="#92400e" fill-opacity="' + contrast.toFixed(2) + '"/>',
          '<text x="130" y="224" text-anchor="middle" font-size="9.4" font-weight="700" fill="#059669">Vết dầu biến mất khi E₁ = E₂ = 25 lux</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">9 ÷ x² = 16 ÷ (140 − x)²</text>',
          telFrame('Cân Bằng Độ Rọi Hai Mặt Màn', '#d97706'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="var(--fg)">Vị trí: x = ' + x + ' cm • L − x = ' + d2 + ' cm</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#d97706">Độ rọi trái E₁ = ' + e1.toFixed(1) + ' lux</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="#ea580c">Độ rọi phải E₂ = ' + e2.toFixed(1) + ' lux</text>',
          '<rect x="270" y="118" width="' + clamp(e1 * 2.8, 8, 210).toFixed(1) + '" height="14" rx="3" fill="#f59e0b"/>',
          '<rect x="270" y="138" width="' + clamp(e2 * 2.8, 8, 210).toFixed(1) + '" height="14" rx="3" fill="#ea580c"/>',
          '<text x="378" y="174" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Chia đoạn 140 cm theo tỉ lệ √9 : √16 = 3 : 4</text>',
          st === 0 ? pillNote(266, 198, 226, 'Dời màn M sang trái để E₁ tăng kịp E₂', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'E₁ = 9 ÷ x² • E₂ = 16 ÷ (140 − x)²', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'x = 50 cm: E₁ = 36 lux > E₂ = 19.8 lux', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, '(140 − x) ÷ x = 4 ÷ 3 ⇒ 7x = 420', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Vị trí cân bằng: 60 cm') + pillNote(266, 224, 226, 'x = 60 cm (E₁ = E₂ = 25.0 lux)', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Tại <code>x =</code> <b>60 cm</b> (cách <code>I₂</code> đoạn <code>80 cm</code>): hai mặt màn có cùng độ rọi <code>25.0 lux</code> nên vết dầu biến mất.'
          : 'Màn cách <code>I₁</code> đoạn <code>x = ' + x + ' cm</code> (cách <code>I₂</code> đoạn <code>' + d2 + ' cm</code>): <code>E₁ = ' + e1.toFixed(1) + ' lux</code>, <code>E₂ = ' + e2.toFixed(1) + ' lux</code>.';
        return { valText: x + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 116-3: Kính tiềm vọng tàu ngầm hai gương phẳng 45° song song */
  window.VARIANT_STAGE_CAPTIONS['116-3'] = {
    title: 'Quang Trình Trải Thẳng Của Kính Tiềm Vọng Hai Gương Phẳng 45°',
    guide: 'Kéo thanh trượt khoảng cách từ tiêu bản tới tâm gương trên <code>d₁</code> tới <code>80.0 cm</code> (với ống đứng <code>H = 45.0 cm</code>, mắt <code>d₂ = 15.0 cm</code>) để xác định vị trí ảnh ảo cuối.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kính tiềm vọng gồm hai gương phẳng <code>M₁, M₂</code> đặt song song nghiêng <code>45°</code>, hai tâm gương cách nhau theo phương đứng <code>H = 45.0 cm</code>.',
      '👣 <b>Bước 1/4:</b> Vật sáng cách tâm gương trên <code>d₁ = 80.0 cm</code> tạo ảnh ảo thứ nhất <code>S₁</code> đối xứng qua <code>M₁</code>, nằm thẳng phía trên <code>M₁</code> đúng một đoạn <code>80.0 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Ảnh ảo <code>S₁</code> đóng vai trò vật sáng đối với gương dưới <code>M₂</code>, cách tâm gương dưới tổng khoảng cách <code>d\' = d₁ + H = 80.0 + 45.0 = 125.0 cm</code>.',
      '📐 <b>Bước 3/4:</b> Gương dưới <code>M₂</code> tạo ảnh ảo cuối <code>S₂</code> nằm ngang phía trước <code>M₂</code> đoạn <code>125.0 cm</code>; mắt đặt sau <code>M₂</code> thêm <code>d₂ = 15.0 cm</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng khoảng cách từ mắt người quan sát tới ảnh ảo cuối cùng bằng <code>80.0 + 45.0 + 15.0 =</code> <b>140 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['116-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔭 Khoảng cách vật tới gương trên <code>d₁</code>:',
      min: 45, max: 90, step: 5, initVal: 55,
      stageValues: [55, 65, 70, 75, 80],
      render: function (d1, st) {
        var s1ToM2 = d1 + 45;
        var totL = s1ToM2 + 15;
        var objX = 154 - (d1 / 90.0) * 112;
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Kính tiềm vọng (H = 45 cm, d₂ = 15 cm)</text>',
          '<line x1="24" y1="104" x2="236" y2="104" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5 3"/>',
          '<polyline points="126,56 168,56 168,160 194,160" fill="none" stroke="#334155" stroke-width="2.2"/>',
          '<polyline points="126,84 140,84 140,188 194,188" fill="none" stroke="#334155" stroke-width="2.2"/>',
          '<line x1="142" y1="82" x2="166" y2="58" stroke="#0284c7" stroke-width="3.2"/>',
          '<line x1="142" y1="186" x2="166" y2="162" stroke="#0284c7" stroke-width="3.2"/>',
          '<line x1="' + objX.toFixed(1) + '" y1="80" x2="' + objX.toFixed(1) + '" y2="60" stroke="#059669" stroke-width="2.6" marker-end="url(#arr-green)"/>',
          '<polyline points="' + objX.toFixed(1) + ',70 154,70 154,174 206,174" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          '<line x1="154" y1="174" x2="32" y2="174" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>',
          '<ellipse cx="216" cy="174" rx="8" ry="5" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>',
          '<circle cx="214" cy="174" r="2.3" fill="var(--fg)"/>',
          '<text x="130" y="224" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Hai lần phản xạ 90° bẻ thẳng quang trình</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">L = d₁ + H + d₂ = d₁ + 45 + 15 (cm)</text>',
          telFrame('Cộng Quang Trình Qua 2 Gương', '#0284c7'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="#059669">Vật cách gương trên d₁ = ' + d1 + ' cm</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#7c3aed">Ảnh S₁ cách gương dưới: ' + s1ToM2 + ' cm</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="#0284c7">Ảnh cuối S₂ cách mắt: ' + totL + ' cm</text>',
          '<rect x="270" y="120" width="' + (d1 * 1.35).toFixed(1) + '" height="16" rx="3" fill="#10b981"/>',
          '<rect x="' + (270 + d1 * 1.35 + 2).toFixed(1) + '" y="120" width="60" height="16" rx="3" fill="#7c3aed"/>',
          '<rect x="' + (270 + d1 * 1.35 + 64).toFixed(1) + '" y="120" width="22" height="16" rx="3" fill="#0284c7"/>',
          '<text x="378" y="162" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Lục: d₁ • Tím: H = 45 cm • Xanh: d₂ = 15 cm</text>',
          st === 0 ? pillNote(266, 198, 226, 'Đưa vật ra đúng mốc d₁ = 80 cm để đo L', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Qua M₁: ảnh S₁ nằm trên M₁ đoạn d₁', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Khoảng cách S₁ → M₂ bằng d₁ + 45 cm', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'Qua M₂ tới mắt: L = d₁ + 45 + 15 cm', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Ảnh cuối cách mắt: 140 cm') + pillNote(266, 224, 226, 'L = 80.0 + 45.0 + 15.0 = 140 cm', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Khi <code>d₁ = 80.0 cm</code>: tổng quang trình trải thẳng từ ảnh ảo cuối tới mắt là <code>80 + 45 + 15 =</code> <b>140 cm</b>.'
          : 'Với <code>d₁ = ' + d1 + ' cm</code>: ảnh <code>S₁</code> cách gương dưới <code>' + s1ToM2 + ' cm</code> ⇒ ảnh ảo cuối cách mắt <code>' + totL + ' cm</code>.';
        return { valText: d1 + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 116-4: Chùm sáng đa sắc RGB (30W Đỏ + 40W Lục + 30W Lam) qua kính lọc Vàng */
  window.VARIANT_STAGE_CAPTIONS['116-4'] = {
    title: 'Phân Tích Truyền Qua Chọn Lọc Của Chùm Sáng RGB Qua Kính Lọc Vàng',
    guide: 'Điều chỉnh tổng công suất chùm sáng RGB chiếu tới <code>P₀</code> (tỉ lệ Đỏ : Lục : Lam = <code>30 : 40 : 30</code>) tới <code>100 W</code> để đo công suất chùm sáng ló sau kính lọc Vàng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chùm sáng chiếu vuông góc tới kính lọc màu Vàng gồm ba thành phần độc lập: Đỏ (<code>30.0 W</code>), Lục (<code>40.0 W</code>) và Lam (<code>30.0 W</code>).',
      '👣 <b>Bước 1/4:</b> Thành phần đơn sắc Đỏ đi qua kính lọc Vàng với hệ số truyền qua <code>80.0%</code>, cho công suất ló <code>P\'_Đ = 0.80 × 30.0 = 24.0 W</code>.',
      '🔎 <b>Bước 2/4:</b> Thành phần đơn sắc Lục đi qua kính lọc Vàng với hệ số truyền qua <code>60.0%</code>, cho công suất ló <code>P\'_L = 0.60 × 40.0 = 24.0 W</code>.',
      '📐 <b>Bước 3/4:</b> Ánh sáng Lam bị kính lọc màu Vàng hấp thụ hoàn toàn (<code>100%</code> bị giữ lại, hệ số truyền qua bằng <code>0%</code>) nên <code>P\'_B = 0 W</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng công suất chùm sáng màu vàng ấm ló ra sau kính lọc bằng <code>24.0 + 24.0 + 0 =</code> <b>48 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['116-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌈 Tổng công suất chùm RGB chiếu tới <code>P₀</code>:',
      min: 50, max: 100, step: 5, initVal: 60,
      stageValues: [60, 70, 80, 90, 100],
      render: function (p0, st) {
        var f = p0 / 100.0;
        var pR = 30.0 * f, pG = 40.0 * f, pB = 30.0 * f;
        var outR = 0.8 * pR, outG = 0.6 * pG;
        var pOut = outR + outG;
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Nguồn RGB → Kính lọc Vàng → Cảm biến</text>',
          '<path d="M 26 68 L 58 68 L 58 176 L 26 176 Z" fill="url(#grad-steel)" stroke="#334155" stroke-width="1.8"/>',
          '<line x1="58" y1="88" x2="126" y2="88" stroke="#dc2626" stroke-width="4.4"/>',
          '<line x1="58" y1="122" x2="126" y2="122" stroke="#16a34a" stroke-width="5.4"/>',
          '<line x1="58" y1="156" x2="136" y2="156" stroke="#2563eb" stroke-width="4.4"/>',
          '<path d="M 126 56 L 150 56 L 150 188 L 126 188 Z" fill="url(#grad-yfilter)" stroke="#ca8a04" stroke-width="1.8"/>',
          '<line x1="150" y1="88" x2="210" y2="108" stroke="#dc2626" stroke-width="3.4" marker-end="url(#arr-red)"/>',
          '<line x1="150" y1="122" x2="210" y2="122" stroke="#16a34a" stroke-width="3.2" marker-end="url(#arr-green)"/>',
          '<circle cx="138" cy="156" r="4" fill="#1e3a8a"/>',
          '<path d="M 212 80 L 234 80 L 234 164 L 212 164 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>',
          '<text x="130" y="224" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ca8a04">Đỏ qua 80% • Lục qua 60% • Lam bị chặn 100%</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">P_ló = 0.80·P_Đ + 0.60·P_L + 0·P_B</text>',
          telFrame('Cân Bằng Công Suất Quang Phổ', '#d97706'),
          '<text x="270" y="58" font-size="9.5" font-weight="800" fill="#dc2626">Kênh Đỏ: ' + pR.toFixed(1) + ' W × 80% = ' + outR.toFixed(1) + ' W</text>',
          '<text x="270" y="80" font-size="9.5" font-weight="800" fill="#059669">Kênh Lục: ' + pG.toFixed(1) + ' W × 60% = ' + outG.toFixed(1) + ' W</text>',
          '<text x="270" y="102" font-size="9.5" font-weight="800" fill="#0284c7">Kênh Lam: ' + pB.toFixed(1) + ' W × 0% = 0.0 W</text>',
          '<rect x="270" y="118" width="' + (outR * 4.2).toFixed(1) + '" height="12" rx="2" fill="#dc2626"/>',
          '<rect x="270" y="136" width="' + (outG * 4.2).toFixed(1) + '" height="12" rx="2" fill="#16a34a"/>',
          '<text x="378" y="172" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Tổng công suất ló: ' + pOut.toFixed(1) + ' W</text>',
          st === 0 ? pillNote(266, 198, 226, 'Đưa công suất chùm tới P₀ lên mốc 100 W', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Đỏ truyền 80%: 0.80 × 30.0 = 24.0 W', '#dc2626') : '',
          st === 2 ? pillNote(266, 198, 226, 'Lục truyền 60%: 0.60 × 40.0 = 24.0 W', '#059669') : '',
          st === 3 ? pillNote(266, 198, 226, 'Lam bị hấp thụ 100% trong kính lọc Vàng', '#7c3aed') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Công suất ló ra: 48 W') + pillNote(266, 224, 226, 'P_ló = 24.0 + 24.0 + 0 = 48.0 W', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Với chùm tới <code>30 W Đỏ + 40 W Lục + 30 W Lam</code>: công suất ló sau kính lọc Vàng là <code>24 + 24 + 0 =</code> <b>48 W</b>.'
          : 'Chùm tới <code>P₀ = ' + p0 + ' W</code>: thành phần Đỏ ló <code>' + outR.toFixed(1) + ' W</code>, Lục ló <code>' + outG.toFixed(1) + ' W</code>, Lam <code>0 W</code> ⇒ tổng <code>' + pOut.toFixed(1) + ' W</code>.';
        return { valText: p0 + ' W', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 117 — NÓNG CHẢY BĂNG PHIẾN, ĐỘ DỐC NHIỆT DUNG, BAY HƠI & GIÓ BIỂN
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_117_melting_breeze = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Đun cách thủy đều <code>m = 200 g</code> băng phiến rắn từ <code>60.0 °C</code> bằng nguồn nhiệt có công suất cấp nhiệt có ích <code>P</code> không đổi.',
    '👣 <b>Bước 1/4 (Giai đoạn rắn nóng lên τ₁ = 4.0 phút):</b> Băng phiến rắn (<code>c_r = 1300 J/(kg·K)</code>) tăng <code>ΔT = 20.0 °C</code> lên <code>80.0 °C</code>, thu nhiệt <code>Q₁ = m · c_r · 20.0</code>.',
    '🔎 <b>Bước 2/4 (Đoạn nằm ngang 80.0 °C):</b> Trong suốt giai đoạn chuyển pha rắn → lỏng ở <code>80.0 °C</code>, nhiệt kế đứng yên không tăng suốt <code>τ₂ = 12.0 phút</code>.',
    '📐 <b>Bước 3/4 (Tỉ lệ nhiệt lượng theo thời gian):</b> Do công suất <code>P</code> không đổi, <code>Q₂ ÷ Q₁ = τ₂ ÷ τ₁ = 12.0 ÷ 4.0 = 3.0</code>, mà <code>Q₂ = m · λ</code> nên <code>λ = 3 · c_r · 20.0</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Nhiệt nóng chảy riêng của băng phiến bằng <code>3 × 1300 × 20.0 = 78000 J/kg =</code> <b>78 kJ/kg</b>!'
  ];

  window.VIZ_REGISTRY.phys_117_melting_breeze = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian đun cách thủy băng phiến <code>t</code>:',
      min: 0.0, max: 18.0, step: 0.5, initVal: 2.0,
      stageValues: [2.0, 4.0, 10.0, 14.0, 16.0],
      render: function (t, st) {
        var temp = t < 4.0 ? (60.0 + 5.0 * t) : (t > 16.0 ? (80.0 + 4.0 * (t - 16.0)) : 80.0);
        var meltPct = t < 4.0 ? 0.0 : (t > 16.0 ? 100.0 : ((t - 4.0) / 12.0) * 100.0);
        var qKJ = 1.3 * t;
        var gx = function (tm) { return 280 + (tm / 18.0) * 196; };
        var gy = function (tp) { return 166 - ((tp - 58.0) / 34.0) * 68; };
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bể đun cách thủy 200 g băng phiến</text>',
          '<line x1="72" y1="164" x2="184" y2="164" stroke="#334155" stroke-width="2.4"/>',
          '<line x1="84" y1="164" x2="72" y2="202" stroke="#475569" stroke-width="2.2"/>',
          '<line x1="172" y1="164" x2="184" y2="202" stroke="#475569" stroke-width="2.2"/>',
          '<polygon points="120,188 128,166 136,188" fill="#f59e0b"/>',
          '<rect x="114" y="188" width="28" height="14" rx="3" fill="#64748b"/>',
          '<path d="M 86 90 L 170 90 L 166 164 L 90 164 Z" fill="url(#grad-water)" stroke="#0284c7" stroke-width="1.6"/>',
          '<path d="M 114 64 L 142 64 L 140 146 L 116 146 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>',
          '<rect x="117" y="' + (145 - 0.52 * meltPct).toFixed(1) + '" width="22" height="' + Math.max(2, 0.52 * meltPct).toFixed(1) + '" fill="#fde047" fill-opacity="0.8"/>',
          '<line x1="128" y1="44" x2="128" y2="136" stroke="#dc2626" stroke-width="2.6"/>',
          '<circle cx="128" cy="138" r="4" fill="#dc2626"/>',
          '<text x="128" y="224" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">τ₁ = 4.0 ph (60→80 °C) • τ₂ = 12.0 ph (80 °C)</text>',
          '<text x="128" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">c_r = 1300 J/(kg·K) • Tỉ số τ₂ ÷ τ₁ = 3</text>',
          telFrame('Đường Biểu Diễn Nóng Chảy T(t)', '#0284c7'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#dc2626">Nhiệt độ T = ' + temp.toFixed(1) + ' °C (Q = ' + qKJ.toFixed(1) + ' kJ)</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#d97706">Phần trăm đã nóng chảy: ' + meltPct.toFixed(0) + '%</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<polyline points="' + gx(0).toFixed(1) + ',' + gy(60).toFixed(1) + ' ' + gx(4).toFixed(1) + ',' + gy(80).toFixed(1) + ' ' + gx(16).toFixed(1) + ',' + gy(80).toFixed(1) + ' ' + gx(18).toFixed(1) + ',' + gy(88).toFixed(1) + '" fill="none" stroke="#0284c7" stroke-width="2.4"/>',
          '<circle cx="' + gx(t).toFixed(1) + '" cy="' + gy(temp).toFixed(1) + '" r="4.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="280" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">0</text>',
          '<text x="324" y="182" text-anchor="middle" font-size="9.3" fill="#0284c7">4 ph</text>',
          '<text x="454" y="182" text-anchor="middle" font-size="9.3" fill="#059669">16 ph</text>',
          st === 0 ? pillNote(266, 198, 226, 'Kéo t qua đoạn nằm ngang 80 °C (4 → 16 ph)', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Mốc 4.0 ph: Q₁ = 0.2 × 1300 × 20 = 5.2 kJ', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Đoạn nằm ngang 80 °C kéo dài τ₂ = 12.0 ph', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'τ₂ = 3 τ₁ ⇒ Q₂ = 3 Q₁ ⇒ λ = 3 · c_r · 20', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Nhiệt nóng chảy: 78 kJ/kg') + pillNote(266, 224, 226, 'λ = 1300 × 20 × (12 ÷ 4) = 78 kJ/kg', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Đoạn nóng chảy <code>12.0 phút</code> dài gấp <code>3</code> lần đoạn đun rắn <code>4.0 phút</code> ⇒ <code>λ = 3 × 1300 × 20 =</code> <b>78 kJ/kg</b>.'
          : 'Tại <code>t = ' + t.toFixed(1) + ' phút</code>: băng phiến ở <code>' + temp.toFixed(1) + ' °C</code>, tỉ lệ chuyển sang pha lỏng đạt <code>' + meltPct.toFixed(0) + '%</code>.';
        return { valText: t.toFixed(1) + ' phút', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 117-2: Đồ thị đun nóng hai độ dốc pha rắn (6.0 °C/ph) và pha lỏng (4.5 °C/ph) */
  window.VARIANT_STAGE_CAPTIONS['117-2'] = {
    title: 'So Sánh Hai Độ Dốc Đồ Thị Đun Nóng Pha Rắn – Pha Lỏng Cùng Công Suất',
    guide: 'Kéo thanh trượt thời gian đun <code>t</code> đi từ nhánh rắn (độ dốc <code>6.0 °C/phút</code>) qua đoạn chuyển pha sang nhánh lỏng (độ dốc <code>4.5 °C/phút</code>) để suy ra <code>c_l</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mẫu chất tinh khiết khối lượng <code>m</code> không đổi được đun trên bếp cấp công suất nhiệt có ích <code>P</code> giữ cố định trong suốt thí nghiệm.',
      '👣 <b>Bước 1/4:</b> Ở pha rắn (<code>c_r = 1800 J/(kg·K)</code>), đồ thị tăng nhiệt có độ dốc lớn <code>k_r = ΔT ÷ Δt = 6.0 °C/phút</code>, ứng với <code>P = m · c_r · k_r</code>.',
      '🔎 <b>Bước 2/4:</b> Sau khi mẫu nóng chảy hoàn toàn sang pha lỏng (chưa bay hơi), tốc độ tăng nhiệt độ giảm xuống còn <code>k_l = 4.5 °C/phút</code>.',
      '📐 <b>Bước 3/4:</b> Vì cùng khối lượng <code>m</code> và cùng công suất <code>P</code>: <code>c_l · k_l = c_r · k_r ⇒ c_l = c_r × (k_r ÷ k_l)</code> (nhiệt dung riêng tỉ lệ nghịch với độ dốc!).',
      '🎯 <b>Bước 4/4:</b> Thay số <code>c_l = 1800 × (6.0 ÷ 4.5) = 1800 × (4 ÷ 3) =</code> <b>2400 J/(kg·K)</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['117-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời điểm khảo sát trên đồ thị <code>t</code>:',
      min: 1.0, max: 16.0, step: 0.5, initVal: 2.0,
      stageValues: [2.0, 4.0, 7.0, 12.0, 16.0],
      render: function (t, st) {
        var temp = t < 4.0 ? (26.0 + 6.0 * t) : (t < 10.0 ? 50.0 : (50.0 + 4.5 * (t - 10.0)));
        var slopeTxt = t < 4.0 ? '6.0 °C/phút (pha rắn)' : (t < 10.0 ? '0.0 °C/phút (chuyển pha)' : '4.5 °C/phút (pha lỏng)');
        var phaseCol = t < 4.0 ? '#7c3aed' : (t < 10.0 ? '#d97706' : '#0284c7');
        var gx = function (tm) { return 280 + (tm / 16.0) * 196; };
        var gy = function (tp) { return 166 - ((tp - 24.0) / 56.0) * 68; };
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bình mẫu đun công suất P không đổi</text>',
          '<path d="M 76 72 L 180 72 L 176 156 L 80 156 Z" fill="var(--card)" stroke="#475569" stroke-width="1.8"/>',
          '<path d="M 80 102 L 176 102 L 174 154 L 82 154 Z" fill="' + phaseCol + '" fill-opacity="0.28"/>',
          '<rect x="64" y="156" width="128" height="16" rx="3" fill="#334155"/>',
          '<polyline points="74,164 90,160 106,168 122,160 138,168 154,160 170,164" fill="none" stroke="#ef4444" stroke-width="2"/>',
          '<line x1="128" y1="48" x2="128" y2="136" stroke="#dc2626" stroke-width="2.6"/>',
          '<circle cx="128" cy="138" r="4.2" fill="#dc2626"/>',
          pillNote(34, 182, 188, slopeTxt, phaseCol),
          '<text x="128" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#7c3aed">Rắn: c_r = 1800 J/(kg·K) • k_r = 6.0 °C/ph</text>',
          '<text x="128" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Lỏng: k_l = 4.5 °C/ph • c_l · k_l = c_r · k_r</text>',
          telFrame('Đồ Thị Hai Độ Dốc Rắn – Lỏng', '#7c3aed'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="var(--fg)">Nhiệt độ mẫu T = ' + temp.toFixed(1) + ' °C</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="' + phaseCol + '">Độ dốc: ' + slopeTxt + '</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<polyline points="' + gx(0).toFixed(1) + ',' + gy(26).toFixed(1) + ' ' + gx(4).toFixed(1) + ',' + gy(50).toFixed(1) + '" fill="none" stroke="#7c3aed" stroke-width="2.6"/>',
          '<line x1="' + gx(4).toFixed(1) + '" y1="' + gy(50).toFixed(1) + '" x2="' + gx(10).toFixed(1) + '" y2="' + gy(50).toFixed(1) + '" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>',
          '<polyline points="' + gx(10).toFixed(1) + ',' + gy(50).toFixed(1) + ' ' + gx(16).toFixed(1) + ',' + gy(77).toFixed(1) + '" fill="none" stroke="#0284c7" stroke-width="2.6"/>',
          '<circle cx="' + gx(t).toFixed(1) + '" cy="' + gy(temp).toFixed(1) + '" r="4.8" fill="' + phaseCol + '" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="304" y="182" text-anchor="middle" font-size="9.3" fill="#7c3aed">k_r = 6.0</text>',
          '<text x="440" y="182" text-anchor="middle" font-size="9.3" fill="#0284c7">k_l = 4.5</text>',
          st === 0 ? pillNote(266, 198, 226, 'So sánh độ dốc nhánh rắn và nhánh lỏng', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'P ÷ m = c_r · k_r = 1800 × 6.0 (không đổi)', '#7c3aed') : '',
          st === 2 ? pillNote(266, 198, 226, 'Chuyển pha xong: toàn bộ khối m ở pha lỏng', '#d97706') : '',
          st === 3 ? pillNote(266, 198, 226, 'Nhánh lỏng thoải hơn ⇒ c_l lớn hơn c_r', '#0284c7') : '',
          st === 4 ? (badgeStage4(258, 192, 240, 'Nhiệt dung lỏng: 2400 J/(kg·K)') + pillNote(266, 224, 226, 'c_l = 1800 × (6.0 ÷ 4.5) = 2400 J/(kg·K)', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Tỉ số nghịch đảo độ dốc cho <code>c_l = 1800 × (6.0 ÷ 4.5) =</code> <b>2400 J/(kg·K)</b>.'
          : 'Tại <code>t = ' + t.toFixed(1) + ' phút</code>: mẫu ở <code>' + temp.toFixed(1) + ' °C</code> với tốc độ tăng nhiệt <code>' + slopeTxt + '</code>.';
        return { valText: t.toFixed(1) + ' phút', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 117-3: Bông tẩm 1.40 g cồn y tế bay hơi làm lạnh bầu nhiệt kế C = 42.0 J/K */
  window.VARIANT_STAGE_CAPTIONS['117-3'] = {
    title: 'Thí Nghiệm Bông Tẩm Cồn Bay Hơi Thu Nhiệt Làm Lạnh Bầu Nhiệt Kế',
    guide: 'Kéo thanh trượt phần trăm lượng cồn bay hơi <code>p</code> từ <code>25%</code> tới <code>100%</code> để theo dõi cột nhiệt kế tụt từ <code>27.0 °C</code> xuống cực tiểu khi <code>1.40 g</code> cồn bay hơi hết.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Bông tẩm <code>m_c = 1.40 g = 1.40 × 10⁻³ kg</code> cồn y tế bọc quanh bầu nhiệt kế (nhiệt dung <code>C = 42.0 J/K</code>) ban đầu cùng ở <code>t₀ = 27.0 °C</code>.',
      '👣 <b>Bước 1/4:</b> Khi toàn bộ <code>1.40 g</code> cồn bay hơi nhanh, tổng nhiệt lượng hóa hơi cần thu vào là <code>Q_hh = m_c · L = 1.40 × 10⁻³ × 8.40 × 10⁵ = 1176 J</code>.',
      '🔎 <b>Bước 2/4:</b> Theo bài toán, <code>60.0%</code> nhiệt lượng bay hơi lấy trực tiếp từ bầu nhiệt kế: <code>Q_bầu = 0.60 × 1176 = 705.6 J</code> (<code>40.0%</code> lấy từ không khí).',
      '📐 <b>Bước 3/4:</b> Độ hạ nhiệt độ của bầu nhiệt kế là <code>Δt = Q_bầu ÷ C = 705.6 ÷ 42.0 = 16.8 °C</code>.',
      '🎯 <b>Bước 4/4:</b> Số chỉ thấp nhất của nhiệt kế khi cồn vừa bay hơi hết bằng <code>27.0 − 16.8 =</code> <b>10.2 °C</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['117-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '💨 Phần trăm cồn y tế đã bay hơi <code>p</code>:',
      min: 15, max: 100, step: 5, initVal: 25,
      stageValues: [25, 50, 75, 90, 100],
      render: function (pct, st) {
        var f = pct / 100.0;
        var qTot = 1176.0 * f;
        var qBulb = 0.6 * qTot;
        var dt = qBulb / 42.0;
        var tNow = 27.0 - dt;
        var colY = 72 + f * 72;
        var gx = function (pp) { return 280 + (pp / 100.0) * 196; };
        var gy = function (tp) { return 166 - ((tp - 8.0) / 22.0) * 68; };
        var svgBody = [
          '<text x="128" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bầu nhiệt kế C = 42.0 J/K bọc bông cồn</text>',
          '<line x1="34" y1="172" x2="86" y2="172" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-blue)"/>',
          '<line x1="34" y1="190" x2="86" y2="190" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-blue)"/>',
          '<ellipse cx="128" cy="182" rx="24" ry="16" fill="#e2e8f0" fill-opacity="' + (0.95 - 0.55 * f).toFixed(2) + '" stroke="#94a3b8" stroke-width="1.4"/>',
          '<path d="M 121 50 L 135 50 L 135 172 L 121 172 Z" fill="var(--card)" stroke="#334155" stroke-width="1.8"/>',
          '<line x1="128" y1="178" x2="128" y2="' + colY.toFixed(1) + '" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>',
          '<circle cx="128" cy="182" r="10" fill="#0284c7" stroke="#334155" stroke-width="1.6"/>',
          '<path d="M 156 176 Q 178 164 198 150" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-violet)"/>',
          '<path d="M 156 190 Q 180 182 202 170" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-violet)"/>',
          '<text x="108" y="64" text-anchor="end" font-size="9.3" font-weight="700" fill="var(--muted)">30 °C</text>',
          '<text x="108" y="156" text-anchor="end" font-size="9.3" font-weight="700" fill="var(--muted)">0 °C</text>',
          '<text x="128" y="224" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">m_c = 1.40 g • L = 8.40 × 10⁵ J/kg</text>',
          '<text x="128" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">60% nhiệt bay hơi rút từ bầu nhiệt kế</text>',
          telFrame('Đường Hạ Nhiệt Khi Cồn Bay Hơi', '#0284c7'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#7c3aed">Nhiệt rút khỏi bầu: ' + qBulb.toFixed(1) + ' J (hạ ' + dt.toFixed(1) + ' °C)</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#0284c7">Số chỉ nhiệt kế t = ' + tNow.toFixed(1) + ' °C</text>',
          '<line x1="280" y1="96" x2="280" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="280" y1="166" x2="482" y2="166" stroke="var(--fg)" stroke-width="1.4"/>',
          '<line x1="' + gx(0).toFixed(1) + '" y1="' + gy(27.0).toFixed(1) + '" x2="' + gx(100).toFixed(1) + '" y2="' + gy(10.2).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>',
          '<line x1="' + gx(0).toFixed(1) + '" y1="' + gy(27.0).toFixed(1) + '" x2="' + gx(pct).toFixed(1) + '" y2="' + gy(tNow).toFixed(1) + '" stroke="#0284c7" stroke-width="2.6"/>',
          '<circle cx="' + gx(pct).toFixed(1) + '" cy="' + gy(tNow).toFixed(1) + '" r="4.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>',
          '<text x="280" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">0%</text>',
          '<text x="378" y="182" text-anchor="middle" font-size="9.3" fill="var(--muted)">50%</text>',
          '<text x="476" y="182" text-anchor="middle" font-size="9.3" fill="#0284c7">100%</text>',
          st === 0 ? pillNote(266, 198, 226, 'Tăng p tới 100% khi cồn vừa bay hơi hết', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Q_hh(100%) = 0.0014 × 8.40 × 10⁵ = 1176 J', '#0284c7') : '',
          st === 2 ? pillNote(266, 198, 226, 'Q_bầu = 60% × 1176 J = 705.6 J', '#7c3aed') : '',
          st === 3 ? pillNote(266, 198, 226, 'Δt = 705.6 ÷ 42.0 = 16.8 °C', '#d97706') : '',
          st === 4 ? (badgeStage4(266, 192, 226, 'Số chỉ thấp nhất: 10.2 °C') + pillNote(266, 224, 226, 't_min = 27.0 − 16.8 = 10.2 °C', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Khi <code>1.40 g</code> cồn bay hơi hết: bầu mất <code>705.6 J</code>, hạ <code>16.8 °C</code> từ <code>27.0 °C</code> xuống <b>10.2 °C</b>.'
          : 'Bay hơi <code>' + pct + '%</code> lượng cồn: bầu nhiệt kế mất <code>' + qBulb.toFixed(1) + ' J</code>, hạ xuống còn <code>' + tNow.toFixed(1) + ' °C</code>.';
        return { valText: pct + '%', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 117-4: Gió biển trưa hè do độ lệch tăng nhiệt giữa cát khô và nước biển */
  window.VARIANT_STAGE_CAPTIONS['117-4'] = {
    title: 'Vòng Tuần Hoàn Đối Lưu Gió Biển & Chênh Lệch Tăng Nhiệt Cát – Nước Biển',
    guide: 'Kéo thanh trượt bức xạ Mặt Trời hấp thụ trên mỗi <code>m²</code> (<code>ΔQ</code>) tới <code>2.10 × 10⁵ J</code> để so sánh độ tăng nhiệt của lớp cát (<code>Δt₁</code>) và lớp nước biển (<code>Δt₂</code>).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Cùng diện tích <code>1.0 m²</code> bờ cát khô và mặt biển nhận lượng bức xạ Mặt Trời bằng nhau <code>ΔQ = 2.10 × 10⁵ J</code> vào buổi trưa nắng.',
      '👣 <b>Bước 1/4:</b> Lớp cát khô hiệu dụng (<code>m₁ = 25.0 kg</code>, <code>c_cát = 800 J/(kg·K)</code>) có nhiệt dung <code>C₁ = 20000 J/K</code> nên nóng thêm <code>Δt₁ = 2.10 × 10⁵ ÷ 20000 = 10.50 °C</code>.',
      '🔎 <b>Bước 2/4:</b> Lớp nước biển bề mặt (<code>m₂ = 40.0 kg</code>, <code>c_nước = 4200 J/(kg·K)</code>) có nhiệt dung lớn gấp <code>8.4</code> lần (<code>C₂ = 168000 J/K</code>) nên chỉ tăng <code>Δt₂ = 1.25 °C</code>.',
      '📐 <b>Bước 3/4:</b> Khí nóng trên bãi cát bốc lên tạo vùng áp thấp hút gió mát từ mặt biển thổi vào bờ; độ lệch mức tăng nhiệt là <code>Δt₁ − Δt₂</code>.',
      '🎯 <b>Bước 4/4:</b> Độ chênh lệch mức tăng nhiệt độ giữa cát ven biển và nước biển bằng <code>10.50 − 1.25 =</code> <b>9.25 °C</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['117-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '☀️ Nhiệt lượng bức xạ hấp thụ <code>ΔQ</code>:',
      min: 0.50, max: 2.10, step: 0.10, initVal: 0.80,
      stageValues: [0.80, 1.20, 1.60, 1.90, 2.10],
      render: function (qE5, st) {
        var dt1 = 5.0 * qE5;
        var dt2 = (qE5 * 100000.0) / 168000.0;
        var diff = dt1 - dt2;
        var svgBody = [
          '<text x="130" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Đối lưu gió biển ban trưa (1.0 m² bề mặt)</text>',
          '<circle cx="130" cy="54" r="12" fill="url(#grad-sun)" stroke="#d97706" stroke-width="1.5"/>',
          '<line x1="118" y1="62" x2="78" y2="90" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#arr-amber)"/>',
          '<line x1="142" y1="62" x2="182" y2="90" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#arr-amber)"/>',
          '<line x1="56" y1="166" x2="56" y2="106" stroke="#dc2626" stroke-width="2.3" marker-end="url(#arr-red)"/>',
          '<line x1="76" y1="98" x2="188" y2="98" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-amber)"/>',
          '<line x1="206" y1="106" x2="206" y2="164" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-blue)"/>',
          '<line x1="190" y1="158" x2="80" y2="158" stroke="#0284c7" stroke-width="2.8" marker-end="url(#arr-blue)"/>',
          '<text x="135" y="146" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">Gió biển mát</text>',
          '<polygon points="24,174 134,174 134,204 24,204" fill="#fcd34d" stroke="#d97706" stroke-width="1.4"/>',
          '<polygon points="134,174 240,174 240,204 134,204" fill="url(#grad-water)" stroke="#0284c7" stroke-width="1.4"/>',
          '<text x="79" y="193" text-anchor="middle" font-size="9.4" font-weight="800" fill="#78350f">Cát 25 kg</text>',
          '<text x="187" y="193" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ffffff">Biển 40 kg</text>',
          '<text x="130" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#d97706">C_cát = 20 kJ/K • C_biển = 168 kJ/K</text>',
          '<text x="130" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">c_cát = 800 • c_nước = 4200 J/(kg·K)</text>',
          telFrame('So Sánh Độ Tăng Nhiệt Δt₁ & Δt₂', '#0284c7'),
          '<text x="270" y="56" font-size="9.5" font-weight="800" fill="#ea580c">Cát khô tăng Δt₁ = +' + dt1.toFixed(2) + ' °C</text>',
          '<text x="270" y="76" font-size="9.5" font-weight="800" fill="#0284c7">Nước biển tăng Δt₂ = +' + dt2.toFixed(2) + ' °C</text>',
          '<text x="270" y="96" font-size="9.5" font-weight="800" fill="#059669">Chênh lệch (Δt₁ − Δt₂) = ' + diff.toFixed(2) + ' °C</text>',
          '<rect x="270" y="114" width="' + (dt1 * 18.5).toFixed(1) + '" height="16" rx="3" fill="#f97316"/>',
          '<rect x="270" y="138" width="' + Math.max(6, dt2 * 18.5).toFixed(1) + '" height="16" rx="3" fill="#0284c7"/>',
          '<text x="378" y="174" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Cam: Δt₁ (cát) • Xanh: Δt₂ (nước biển)</text>',
          st === 0 ? pillNote(266, 198, 226, 'Tăng ΔQ lên 2.10 × 10⁵ J để tính Δt₁ − Δt₂', '#0284c7') : '',
          st === 1 ? pillNote(266, 198, 226, 'Δt₁ = 2.10 × 10⁵ ÷ (25 × 800) = 10.50 °C', '#ea580c') : '',
          st === 2 ? pillNote(266, 198, 226, 'Δt₂ = 2.10 × 10⁵ ÷ (40 × 4200) = 1.25 °C', '#0284c7') : '',
          st === 3 ? pillNote(266, 198, 226, 'Hiệu tăng nhiệt: Δt₁ − Δt₂ = 10.50 − 1.25', '#d97706') : '',
          st === 4 ? (badgeStage4(262, 192, 234, 'Chênh lệch tăng nhiệt: 9.25 °C') + pillNote(266, 224, 226, '10.50 °C − 1.25 °C = 9.25 °C', '#059669')) : ''
        ].join('\n');
        var readoutHtml = st === 4
          ? 'Khi <code>ΔQ = 2.10 × 10⁵ J</code>: cát tăng <code>10.50 °C</code> còn biển chỉ tăng <code>1.25 °C</code> ⇒ độ chênh bằng <b>9.25 °C</b>.'
          : 'Ứng với <code>ΔQ = ' + qE5.toFixed(2) + ' × 10⁵ J</code>: cát tăng <code>+' + dt1.toFixed(2) + ' °C</code>, biển tăng <code>+' + dt2.toFixed(2) + ' °C</code> (lệch <code>' + diff.toFixed(2) + ' °C</code>).';
        return { valText: qE5.toFixed(2) + ' ×10⁵ J', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

})();
