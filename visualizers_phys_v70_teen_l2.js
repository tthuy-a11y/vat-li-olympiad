/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — PHÒNG THÍ NGHIỆM ẢO CHUYÊN LÝ THCS (LỚP 8–9)
   Chuyên đề 216, 217, 218, 219 (16 Mô Hình SVG 5 Bước = 80 Trạng Thái Chuẩn)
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
      '</defs>'
    ].join('\n');
  }

  function badgeStage4(x, y, w, text) {
    return [
      '<g>',
      '  <rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="7" fill="var(--card)" stroke="#10b981" stroke-width="2.2"/>',
      '  <text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 17).toFixed(1) + '" text-anchor="middle" font-size="10.2" font-weight="800" fill="#059669">' + text + '</text>',
      '</g>'
    ].join('\n');
  }

  function resistorBox(x, y, w, h, label, strokeCol) {
    var c = strokeCol || 'var(--fg)';
    return [
      '<g>',
      '  <rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="var(--card)" stroke="' + c + '" stroke-width="1.8"/>',
      '  <text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + h / 2 + 3.4).toFixed(1) + '" text-anchor="middle" font-size="9.3" font-weight="800" fill="' + c + '">' + label + '</text>',
      '</g>'
    ].join('\n');
  }

  function iecLamp(cx, cy, r, strokeCol, glowCol) {
    var rad = r || 12;
    var d = Number((rad * 0.7071).toFixed(1));
    var sc = strokeCol || '#d97706';
    return [
      '<g>',
      glowCol ? '  <circle cx="' + cx + '" cy="' + cy + '" r="' + (rad + 4) + '" fill="' + glowCol + '" opacity="0.24"/>' : '',
      '  <circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="var(--card)" stroke="' + sc + '" stroke-width="2"/>',
      '  <line x1="' + (cx - d).toFixed(1) + '" y1="' + (cy - d).toFixed(1) + '" x2="' + (cx + d).toFixed(1) + '" y2="' + (cy + d).toFixed(1) + '" stroke="' + sc + '" stroke-width="1.8"/>',
      '  <line x1="' + (cx - d).toFixed(1) + '" y1="' + (cy + d).toFixed(1) + '" x2="' + (cx + d).toFixed(1) + '" y2="' + (cy - d).toFixed(1) + '" stroke="' + sc + '" stroke-width="1.8"/>',
      '</g>'
    ].join('\n');
  }

  function mountInteractiveLab(mountEl, opts) {
    mountEl.innerHTML = [
      '<div class="viz-svg-wrap">',
      '  <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="' + (opts.aria || 'Thí nghiệm Vật lí ảo Chuyên Lý') + '"></svg>',
      '</div>',
      '<div class="viz-controls">',
      '  <div class="ctrl-row">',
      '    <span>' + opts.sliderLabel + '</span>',
      '    <strong id="phys-ctrl-val" class="readout-mono"></strong>',
      '  </div>',
      '  <input type="range" id="phys-ctrl-slider" class="ctrl-slider" min="' + opts.min + '" max="' + opts.max + '" step="' + opts.step + '" value="' + opts.initVal + '" />',
      opts.extraControlsHtml || '',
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
    if (typeof opts.bindExtra === 'function') {
      opts.bindExtra(mountEl, function () { return stage; }, update, slider);
    }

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
     CHUYÊN ĐỀ 216 — CỰC TRỊ CƠ HỌC CHUYÊN LÝ: GÓC KÉO, TÀU BIỂN & BẬP BÊNH
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_216_mech_extrema = [
    '🖼️ <b>Bước 0/4 (Khởi tạo hệ cơ):</b> Hòm máy khối lượng <code>m = 25.0 kg</code> trượt đều trên sàn ngang nhám <code>μ = 0.75</code> dưới lực kéo nghiêng góc <code>φ</code>. Hãy kéo thanh trượt <code>tan φ</code> để khảo sát sự biến thiên của lực kéo <code>F(φ)</code>!',
    '👣 <b>Bước 1/4 (Giảm áp lực pháp tuyến):</b> Thành phần nâng thẳng đứng <code>F sin φ</code> giúp giảm phản lực sàn còn <code>N = mg − F sin φ</code>, kéo theo lực ma sát trượt giảm xuống <code>f<sub>ms</sub> = μ(mg − F sin φ)</code>.',
    '🔎 <b>Bước 2/4 (Phương trình cân bằng trượt đều):</b> Chiếu lên phương ngang <code>F cos φ = f<sub>ms</sub></code>, rút ra hàm lực kéo theo góc nâng: <code>F(φ) = μmg ÷ (cos φ + μ sin φ)</code>.',
    '📐 <b>Bước 3/4 (Cực đại mẫu số Cauchy–Bunyakovsky):</b> Áp dụng bất đẳng thức <code>cos φ + μ sin φ ≤ √(1 + μ²)</code>, mẫu số đạt cực đại đúng tại góc ma sát <code>tan φ = μ = 0.75</code>.',
    '🎯 <b>Bước 4/4 (Đáy thung lũng cực tiểu):</b> Tại <code>tan φ = 0.75</code> (<code>φ ≈ 36.9°</code>), mẫu số đạt <code>1.25</code> nên lực kéo nhỏ nhất trên đồ thị khóa chính xác ở <b>150 N</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[216] = window.VIZ_STAGE_CAPTIONS_EXT.phys_216_mech_extrema;

  window.VIZ_REGISTRY.phys_216_mech_extrema = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Hệ số góc nâng dây kéo <code>tan φ</code>:',
      min: 0.10, max: 1.25, step: 0.05, initVal: 0.20,
      stageValues: [0.20, 0.35, 0.50, 0.65, 0.75],
      render: function (tanP, st) {
        var mu = 0.75, mg = 250.0;
        var phi = Math.atan(tanP);
        var deg = (phi * 180) / Math.PI;
        var denom = Math.cos(phi) + mu * Math.sin(phi);
        var F = (mu * mg) / denom;
        var N = mg - F * Math.sin(phi);
        var fms = mu * N;
        var fLen = clamp(F * 0.28, 36, 62);
        var fx = 96 + fLen * Math.cos(phi);
        var fy = 166 - fLen * Math.sin(phi);
        var nTop = clamp(156 - N * 0.14, 124, 146);
        var pts = [];
        for (var k = 0; k < 25; k++) {
          var tk = 0.05 + k * 0.05;
          var pk = Math.atan(tk);
          var fk = (mu * mg) / (Math.cos(pk) + mu * Math.sin(pk));
          var gx = 168 + (tk / 1.25) * 104;
          var gy = 136 - clamp((200 - fk) * 0.95, 4, 62);
          pts.push(gx.toFixed(1) + ',' + gy.toFixed(1));
        }
        var curX = 168 + (tanP / 1.25) * 104;
        var curY = 136 - clamp((200 - F) * 0.95, 4, 62);
        var minX = 168 + (0.75 / 1.25) * 104;
        var minY = 136 - clamp((200 - 150) * 0.95, 4, 62);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Kéo Hòm 25 kg &amp; Đường Cong Cực Tiểu F(φ)</text>',
          '<text x="220" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Đồ thị F(tan φ)</text>',
          '<line x1="28" y1="194" x2="162" y2="194" stroke="var(--fg)" stroke-width="2.2"/>',
          '<line x1="40" y1="194" x2="33" y2="202" stroke="var(--muted)" stroke-width="1.3"/>',
          '<line x1="62" y1="194" x2="55" y2="202" stroke="var(--muted)" stroke-width="1.3"/>',
          '<line x1="84" y1="194" x2="77" y2="202" stroke="var(--muted)" stroke-width="1.3"/>',
          '<line x1="106" y1="194" x2="99" y2="202" stroke="var(--muted)" stroke-width="1.3"/>',
          '<line x1="128" y1="194" x2="121" y2="202" stroke="var(--muted)" stroke-width="1.3"/>',
          '<line x1="150" y1="194" x2="143" y2="202" stroke="var(--muted)" stroke-width="1.3"/>',
          '<rect x="48" y="156" width="48" height="38" rx="5" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="2"/>',
          '<circle cx="72" cy="175" r="3.4" fill="#dc2626"/>',
          '<text x="72" y="180" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">25 kg</text>',
          '<line x1="72" y1="194" x2="72" y2="226" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          '<line x1="72" y1="156" x2="72" y2="' + nTop.toFixed(1) + '" stroke="#059669" stroke-width="2.1" marker-end="url(#arr-green)"/>',
          '<text x="58" y="118" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">N↑</text>',
          '<line x1="48" y1="190" x2="' + clamp(48 - fms * 0.16, 24, 38).toFixed(1) + '" y2="190" stroke="#7c3aed" stroke-width="2.1" marker-end="url(#arr-violet)"/>',
          '<line x1="96" y1="166" x2="144" y2="166" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>',
          '<line x1="96" y1="166" x2="' + fx.toFixed(1) + '" y2="' + fy.toFixed(1) + '" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>',
          '<path d="M 118 166 A 22 22 0 0 0 ' + (96 + 22 * Math.cos(phi)).toFixed(1) + ' ' + (166 - 22 * Math.sin(phi)).toFixed(1) + '" fill="none" stroke="#0284c7" stroke-width="1.4"/>',
          st > 0 ? '<line x1="' + fx.toFixed(1) + '" y1="166" x2="' + fx.toFixed(1) + '" y2="' + fy.toFixed(1) + '" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2"/>' : '',
          '<line x1="168" y1="140" x2="276" y2="140" stroke="var(--muted)" stroke-width="1.4"/>',
          '<line x1="168" y1="140" x2="168" y2="68" stroke="var(--muted)" stroke-width="1.4"/>',
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2"/>',
          st > 2 ? '<line x1="' + minX.toFixed(1) + '" y1="' + minY.toFixed(1) + '" x2="' + minX.toFixed(1) + '" y2="140" stroke="#059669" stroke-width="1.4" stroke-dasharray="3 2"/>' : '',
          st > 2 ? '<circle cx="' + minX.toFixed(1) + '" cy="' + minY.toFixed(1) + '" r="5.5" fill="none" stroke="#059669" stroke-width="1.8"/>' : '',
          '<circle cx="' + curX.toFixed(1) + '" cy="' + curY.toFixed(1) + '" r="4.0" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>',
          '<text x="58" y="216" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">f(ms) = μN</text>',
          '<text x="214" y="216" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Góc φ = ' + deg.toFixed(1) + '°</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">F(φ) = μmg ÷ (cos φ + μ sin φ)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Giải Tích Cực Trị Lực Kéo</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Trọng lượng: mg = 250.0 N</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#7c3aed">• Hệ số ma sát: μ = 0.75</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#0284c7">• Góc nâng: φ = ' + deg.toFixed(1) + '°</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#059669">• Phản lực sàn: N = ' + N.toFixed(1) + ' N</text>',
          st > 0 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#7c3aed">• Ma sát trượt: f = ' + fms.toFixed(1) + ' N</text>' : '',
          st > 1 ? '<text x="304" y="165" font-size="9.3" font-weight="700" fill="#d97706">• Mẫu số: ' + denom.toFixed(3) + ' ≤ 1.250</text>' : '',
          '<text x="304" y="186" font-size="9.4" font-weight="800" fill="#0284c7">• Lực kéo F: ' + F.toFixed(1) + ' N</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Cực tiểu: F(min) = 150 N') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Kéo tan φ tới μ để cực tiểu</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại góc tối ưu <code>tan φ = μ = 0.75</code> (<code>φ ≈ 36.9°</code>): mẫu số đạt cực đại <code>√(1 + 0.75²) = 1.25</code> ⇒ Lực kéo nhỏ nhất <code>F<sub>min</sub> = 187.5 ÷ 1.25</code> = <b>150 N</b>!'
          : 'Với <code>tan φ = ' + tanP.toFixed(2) + '</code> (<code>φ = ' + deg.toFixed(1) + '°</code>): phản lực sàn <code>N = ' + N.toFixed(1) + ' N</code>, lực ma sát <code>f<sub>ms</sub> = ' + fms.toFixed(1) + ' N</code>, cần lực kéo <code>F = ' + F.toFixed(1) + ' N</code>.';
        return { valText: 'tan φ = ' + tanP.toFixed(2), svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 216-2: Hai tàu A (Đông 16 km/h từ -14 km) và B (Bắc 12 km/h từ O) */
  window.VARIANT_STAGE_CAPTIONS['216-2'] = {
    title: 'Khoảng Cách Ngắn Nhất Hai Tàu Biển & Hệ Quy Chiếu Vận Tốc Tương Đối',
    guide: 'Kéo thanh trượt thời gian hành trình <code>t</code> để theo dõi vị trí hai tàu <code>A, B</code> trên luồng hàng hải vuông góc và chân đường vuông góc trên quỹ đạo tương đối.',
    caps: [
      '🖼️ <b>Bước 0/4 (Khởi hành tại t = 0):</b> Tàu <code>A</code> xuất phát từ điểm cách ngã tư biển <code>O</code> đoạn <code>14.0 km</code> về phía Tây chạy sang Đông với <code>v₁ = 16.0 km/h</code>; tàu <code>B</code> rời <code>O</code> chạy thẳng lên hướng Bắc với <code>v₂ = 12.0 km/h</code>.',
      '👣 <b>Bước 1/4 (Tọa độ tức thời theo thời gian):</b> Tại thời điểm <code>t</code>, tọa độ hai tàu trên hệ trục <code>Oxy</code> vuông góc là <code>x<sub>A</sub>(t) = −14.0 + 16.0t</code> và <code>y<sub>B</sub>(t) = 12.0t</code>.',
      '🔎 <b>Bước 2/4 (Chuyển sang hệ quy chiếu gắn với tàu A):</b> Giữ tàu <code>A</code> đứng yên tại <code>A₀</code>, tàu <code>B</code> chuyển động thẳng đều từ <code>O</code> với vận tốc tương đối độ lớn <code>v<sub>BA</sub> = √(16² + 12²) = 20.0 km/h</code>.',
      '📐 <b>Bước 3/4 (Hạ đường vuông góc hình học):</b> Khoảng cách ngắn nhất <code>d<sub>min</sub></code> chính là đường cao <code>A₀H</code> hạ từ <code>A₀</code> vuông góc xuống tia quỹ đạo tương đối của tàu <code>B</code> xuất phát từ <code>O</code>.',
      '🎯 <b>Bước 4/4 (Tam giác đồng dạng đạt cực tiểu):</b> Tại <code>t = 0.56 h</code> (<code>33.6 phút</code>), tam giác vuông cho <code>d<sub>min</sub> = OA · v₂ ÷ v<sub>BA</sub> = 14.0 × 12.0 ÷ 20.0</code> = <b>8.4 km</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['216-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian hành trình hai tàu <code>t</code>:',
      min: 0.00, max: 1.00, step: 0.02, initVal: 0.10,
      stageValues: [0.10, 0.24, 0.38, 0.48, 0.56],
      render: function (t, st) {
        var xA = -14.0 + 16.0 * t;
        var yB = 12.0 * t;
        var d = Math.hypot(xA, yB);
        var sc = 8.4;
        var Ox = 186, Oy = 196;
        var A0x = Ox - 14.0 * sc;
        var Ax = Ox + xA * sc;
        var By = Oy - yB * sc;
        var Hx = A0x + 5.04 * sc;
        var Hy = Oy - 6.72 * sc;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Luồng Hàng Hải Vuông Góc &amp; Vận Tốc Tương Đối</text>',
          '<text x="86" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Tia tương đối v(BA)</text>',
          '<text x="232" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Hướng Bắc (+y)</text>',
          '<circle cx="' + Ox + '" cy="' + Oy + '" r="64" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>',
          '<line x1="34" y1="' + Oy + '" x2="270" y2="' + Oy + '" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#arr-blue)"/>',
          '<line x1="' + Ox + '" y1="214" x2="' + Ox + '" y2="66" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#arr-green)"/>',
          '<circle cx="' + Ox + '" cy="' + Oy + '" r="3.5" fill="var(--fg)"/>',
          '<circle cx="' + A0x.toFixed(1) + '" cy="' + Oy + '" r="3.5" fill="#7c3aed"/>',
          st > 1 ? '<line x1="' + Ox + '" y1="' + Oy + '" x2="' + (Ox - 16.0 * 0.82 * sc).toFixed(1) + '" y2="' + (Oy - 12.0 * 0.82 * sc).toFixed(1) + '" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3"/>' : '',
          st > 2 ? '<line x1="' + A0x.toFixed(1) + '" y1="' + Oy + '" x2="' + Hx.toFixed(1) + '" y2="' + Hy.toFixed(1) + '" stroke="#059669" stroke-width="2.1"/>' : '',
          st > 2 ? '<circle cx="' + Hx.toFixed(1) + '" cy="' + Hy.toFixed(1) + '" r="4.0" fill="#059669"/>' : '',
          st > 2 ? '<text x="86" y="82" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">Chân vuông góc H</text>' : '',
          '<line x1="' + Ax.toFixed(1) + '" y1="' + Oy + '" x2="' + Ox + '" y2="' + By.toFixed(1) + '" stroke="#d97706" stroke-width="2.2"/>',
          '<polygon points="' + (Ax - 7).toFixed(1) + ',' + (Oy - 4) + ' ' + (Ax + 8).toFixed(1) + ',' + Oy + ' ' + (Ax - 7).toFixed(1) + ',' + (Oy + 4) + '" fill="#0284c7"/>',
          '<polygon points="' + (Ox - 4) + ',' + (By + 7).toFixed(1) + ' ' + Ox + ',' + (By - 8).toFixed(1) + ' ' + (Ox + 4) + ',' + (By + 7).toFixed(1) + '" fill="#dc2626"/>',
          '<line x1="' + (Ax + 8).toFixed(1) + '" y1="' + Oy + '" x2="' + clamp(Ax + 28, 44, 266).toFixed(1) + '" y2="' + Oy + '" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arr-blue)"/>',
          '<line x1="' + Ox + '" y1="' + (By - 8).toFixed(1) + '" x2="' + Ox + '" y2="' + clamp(By - 26, 68, 190).toFixed(1) + '" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-red)"/>',
          '<text x="72" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">A₀ (−14 km)</text>',
          '<text x="216" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Ngã tư O (Đông)</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">d(min) = OA · v₂ ÷ √(v₁² + v₂²)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Động Học Hai Tàu Vuông Góc</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Thời điểm: t = ' + t.toFixed(2) + ' giờ</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#0284c7">• Tọa độ tàu A: ' + xA.toFixed(2) + ' km</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#dc2626">• Tọa độ tàu B: ' + yB.toFixed(2) + ' km</text>',
          st > 1 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#7c3aed">• Vận tốc t.đối: 20.0 km/h</text>' : '',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#059669">• Lúc cực tiểu: t = 0.56 h</text>' : '',
          '<text x="304" y="165" font-size="9.3" font-weight="700" fill="#d97706">• Khoảng cách AB: ' + d.toFixed(2) + ' km</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• v₁ = 16 km/h, v₂ = 12 km/h</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Cực tiểu: d(min) = 8.4 km') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Tiến tới chân đường cao H</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại thời điểm <code>t = 0.56 h</code> (<code>x<sub>A</sub> = −5.04 km</code>, <code>y<sub>B</sub> = 6.72 km</code>): đường nối hai tàu vuông góc quỹ đạo tương đối ⇒ <code>d<sub>min</sub> = 14.0 × 12.0 ÷ 20.0</code> = <b>8.4 km</b>!'
          : 'Ở <code>t = ' + t.toFixed(2) + ' h</code>: tàu <code>A</code> ở <code>x<sub>A</sub> = ' + xA.toFixed(2) + ' km</code>, tàu <code>B</code> ở <code>y<sub>B</sub> = ' + yB.toFixed(2) + ' km</code>, khoảng cách tức thời giữa hai tàu là <code>d = ' + d.toFixed(2) + ' km</code>.';
        return { valText: 't = ' + t.toFixed(2) + ' h', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 216-3: Kéo vật m = 10 kg lên mặt phẳng nghiêng 37° (μ = 0.75) với góc β tối ưu */
  window.VARIANT_STAGE_CAPTIONS['216-3'] = {
    title: 'Góc Kéo Tối Ưu Trên Mặt Phẳng Nghiêng & Giản Đồ Vectơ Nón Ma Sát',
    guide: 'Kéo thanh trượt <code>tan β</code> (góc hợp bởi dây kéo với mặt phẳng nghiêng <code>α = 37°</code>) để quan sát điều kiện trực giao với phản lực toàn phần của mặt dốc.',
    caps: [
      '🖼️ <b>Bước 0/4 (Thiết lập hệ mặt dốc):</b> Vật nặng <code>m = 10.0 kg</code> trượt thẳng đều đi lên mặt phẳng nghiêng <code>α = 37°</code> (<code>sin 37° = 0.60, cos 37° = 0.80</code>) có hệ số ma sát trượt <code>μ = 0.75</code>.',
      '👣 <b>Bước 1/4 (Phân tích phản lực pháp tuyến):</b> Chiếu vuông góc mặt dốc: thành phần nâng <code>F sin β</code> làm giảm áp lực vuông góc xuống còn <code>N = mg cos α − F sin β</code>.',
      '🔎 <b>Bước 2/4 (Gộp phản lực toàn phần mặt dốc):</b> Hợp lực của <code>N</code> và <code>f<sub>ms</sub> = μN</code> tạo thành phản lực toàn phần <code>R<sub>dốc</sub></code> luôn lệch khỏi pháp tuyến một góc ma sát cố định <code>tan φ = μ = 0.75</code>.',
      '📐 <b>Bước 3/4 (Biểu thức lực kéo theo góc β):</b> Cân bằng dọc mặt dốc cho <code>F(β) = mg(sin α + μ cos α) ÷ (cos β + μ sin β) = 120.0 ÷ (cos β + 0.75 sin β)</code>.',
      '🎯 <b>Bước 4/4 (Vuông góc phản lực toàn phần):</b> Khi <code>tan β = μ = 0.75</code> (<code>F ⊥ R<sub>dốc</sub></code>), mẫu số đạt cực đại <code>1.25</code> nên <code>F<sub>min</sub> = 120.0 ÷ 1.25</code> = <b>96 N</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['216-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Độ nghiêng dây kéo so với mặt dốc <code>tan β</code>:',
      min: 0.00, max: 1.20, step: 0.05, initVal: 0.15,
      stageValues: [0.15, 0.30, 0.45, 0.60, 0.75],
      render: function (tanB, st) {
        var mu = 0.75, mg = 100.0, sinA = 0.60, cosA = 0.80;
        var beta = Math.atan(tanB);
        var degB = (beta * 180) / Math.PI;
        var num = mg * (sinA + mu * cosA);
        var den = Math.cos(beta) + mu * Math.sin(beta);
        var F = num / den;
        var N = mg * cosA - F * Math.sin(beta);
        var fms = mu * N;
        var angSlope = Math.atan2(114, 210);
        var gx = 128, gy = 136;
        var fAng = angSlope + beta;
        var fx = gx + 54 * Math.cos(fAng);
        var fy = gy - 54 * Math.sin(fAng);
        var nx = gx - 42 * Math.sin(angSlope);
        var ny = gy - 42 * Math.cos(angSlope);
        var rx = gx - 46 * Math.sin(angSlope + 0.64);
        var ry = gy - 46 * Math.cos(angSlope + 0.64);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Mặt Nghiêng 37° &amp; Giản Đồ Nón Ma Sát</text>',
          '<text x="90" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Pháp tuyến N</text>',
          '<text x="218" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Lực kéo F(β)</text>',
          '<polygon points="36,198 246,198 246,84" fill="rgba(148,163,184,0.18)" stroke="var(--fg)" stroke-width="2"/>',
          '<path d="M 74 198 A 38 38 0 0 0 69 180" fill="none" stroke="#d97706" stroke-width="1.5"/>',
          '<line x1="56" y1="198" x2="49" y2="205" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="96" y1="198" x2="89" y2="205" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="136" y1="198" x2="129" y2="205" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="176" y1="198" x2="169" y2="205" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="216" y1="198" x2="209" y2="205" stroke="var(--muted)" stroke-width="1.2"/>',
          '<polygon points="116,158 150,140 139,120 105,138" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="2"/>',
          '<circle cx="' + gx + '" cy="' + gy + '" r="3.5" fill="#dc2626"/>',
          '<line x1="' + gx + '" y1="' + gy + '" x2="' + gx + '" y2="182" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          '<line x1="' + gx + '" y1="' + gy + '" x2="' + nx.toFixed(1) + '" y2="' + ny.toFixed(1) + '" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>',
          '<line x1="' + gx + '" y1="' + gy + '" x2="' + (gx - 38 * Math.cos(angSlope)).toFixed(1) + '" y2="' + (gy + 38 * Math.sin(angSlope)).toFixed(1) + '" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-violet)"/>',
          '<line x1="' + gx + '" y1="' + gy + '" x2="' + (gx + 50 * Math.cos(angSlope)).toFixed(1) + '" y2="' + (gy - 50 * Math.sin(angSlope)).toFixed(1) + '" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3"/>',
          '<line x1="' + gx + '" y1="' + gy + '" x2="' + fx.toFixed(1) + '" y2="' + fy.toFixed(1) + '" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>',
          st > 1 ? '<line x1="' + gx + '" y1="' + gy + '" x2="' + rx.toFixed(1) + '" y2="' + ry.toFixed(1) + '" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#arr-amber)"/>' : '',
          st > 2 ? '<circle cx="' + gx + '" cy="' + gy + '" r="18" fill="none" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2"/>' : '',
          '<text x="196" y="190" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">α = 37°</text>',
          '<text x="152" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">m = 10.0 kg, μ = 0.75, β = ' + degB.toFixed(1) + '°</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">F = mg(sin α + μ cos α) ÷ (cos β + μ sin β)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cực Trị Trên Mặt Nghiêng</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Góc dốc: α = 37° (3-4-5)</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#0284c7">• Góc kéo: β = ' + degB.toFixed(1) + '°</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#059669">• Phản lực N: ' + N.toFixed(1) + ' N</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#7c3aed">• Ma sát trượt: ' + fms.toFixed(1) + ' N</text>',
          st > 0 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#d97706">• Tử số cản: 120.0 N</text>' : '',
          st > 2 ? '<text x="304" y="165" font-size="9.3" font-weight="700" fill="#059669">• Mẫu số: ' + den.toFixed(3) + ' ≤ 1.250</text>' : '',
          '<text x="304" y="186" font-size="9.4" font-weight="800" fill="#0284c7">• Lực kéo F: ' + F.toFixed(1) + ' N</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Cực tiểu: F(min) = 96 N') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Tối ưu khi tan β = μ</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại góc kéo tối ưu <code>tan β = μ = 0.75</code> (<code>β ≈ 36.9°</code>): tử số <code>100 × (0.60 + 0.75 × 0.80) = 120 N</code> chia mẫu số cực đại <code>1.25</code> ⇒ <code>F<sub>min</sub></code> = <b>96 N</b>!'
          : 'Ở <code>tan β = ' + tanB.toFixed(2) + '</code> (<code>β = ' + degB.toFixed(1) + '°</code>): áp lực pháp tuyến <code>N = ' + N.toFixed(1) + ' N</code>, ma sát <code>f<sub>ms</sub> = ' + fms.toFixed(1) + ' N</code>, lực kéo cần thiết <code>F = ' + F.toFixed(1) + ' N</code>.';
        return { valText: 'tan β = ' + tanB.toFixed(2), svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 216-4: Bập bênh đồng chất 4.0 m, M = 20 kg, điểm tựa lệch tâm OA = 1.5 m */
  window.VARIANT_STAGE_CAPTIONS['216-4'] = {
    title: 'Cân Bằng Mômen Tấm Ván Bập Bênh Đồng Chất Đặt Lệch Tâm',
    guide: 'Kéo thanh trượt vị trí đối trọng <code>x</code> trên nhánh phải <code>OB = 2.50 m</code> để cân bằng mômen quay quanh điểm tựa lệch tâm <code>O</code>.',
    caps: [
      '🖼️ <b>Bước 0/4 (Bố trí ván lệch tâm):</b> Tấm ván đồng chất dài <code>L = 4.00 m</code>, khối lượng <code>M = 20.0 kg</code> tựa trên chốt <code>O</code> cách đầu trái <code>A</code> đoạn <code>OA = 1.50 m</code>; học sinh <code>m₁ = 35.0 kg</code> ngồi tại <code>A</code>.',
      '👣 <b>Bước 1/4 (Xác định trọng tâm bản thân ván):</b> Do tấm ván đồng chất tiết diện đều, trọng tâm <code>G</code> nằm tại trung điểm cách <code>A</code> đúng <code>2.00 m</code>, tức nằm bên phải điểm tựa <code>O</code> đoạn <code>OG = 0.50 m</code>!',
      '🔎 <b>Bước 2/4 (Tính mômen quay ngược chiều kim đồng hồ):</b> Trọng lực học sinh tại đầu <code>A</code> sinh mômen quay bên trái quanh <code>O</code> bằng <code>M<sub>trái</sub> = m₁g · OA = 350 × 1.50 = 525.0 N·m</code>.',
      '📐 <b>Bước 3/4 (Tổng hợp mômen quay cùng chiều kim đồng hồ):</b> Bên phải chốt <code>O</code> có cả trọng lượng tấm ván đặt tại <code>G</code> và đối trọng <code>m₂ = 25.0 kg</code> đặt cách <code>O</code> đoạn <code>x</code>: <code>M<sub>phải</sub> = Mg · OG + m₂g · x</code>.',
      '🎯 <b>Bước 4/4 (Thiết lập cân bằng nằm ngang):</b> Giải <code>525.0 = 200 × 0.50 + 250 · x ⇒ 250x = 425.0</code>, tấm ván thăng bằng nằm ngang khi đối trọng đặt tại <b>1.7 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['216-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Cánh tay đòn đối trọng bên phải <code>x</code>:',
      min: 0.50, max: 2.40, step: 0.05, initVal: 0.80,
      stageValues: [0.80, 1.05, 1.30, 1.50, 1.70],
      render: function (x, st) {
        var mLeft = 350.0 * 1.50;
        var mPlank = 200.0 * 0.50;
        var mRight = mPlank + 250.0 * x;
        var diff = mRight - mLeft;
        var tilt = clamp(diff * 0.00055, -0.15, 0.15);
        var Ox = 118, Oy = 150, sc = 52;
        var cT = Math.cos(tilt), sT = Math.sin(tilt);
        var Ax = Ox - 1.50 * sc * cT, Ay = Oy - 1.50 * sc * sT;
        var Bx = Ox + 2.50 * sc * cT, By = Oy + 2.50 * sc * sT;
        var Gx = Ox + 0.50 * sc * cT, Gy = Oy + 0.50 * sc * sT;
        var X2 = Ox + x * sc * cT, Y2 = Oy + x * sc * sT;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Ván Bập Bênh Lệch Tâm (OA = 1.5 m, OB = 2.5 m)</text>',
          '<text x="74" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">m₁ = 35 kg (A)</text>',
          '<text x="218" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">m₂ = 25 kg (x)</text>',
          st > 0 ? '<text x="152" y="80" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Trọng tâm ván G lệch phải: OG = 0.50 m</text>' : '',
          '<line x1="30" y1="196" x2="274" y2="196" stroke="var(--fg)" stroke-width="2"/>',
          '<line x1="54" y1="196" x2="48" y2="203" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="104" y1="196" x2="98" y2="203" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="154" y1="196" x2="148" y2="203" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="204" y1="196" x2="198" y2="203" stroke="var(--muted)" stroke-width="1.2"/>',
          '<polygon points="' + (Ox - 13) + ',196 ' + (Ox + 13) + ',196 ' + Ox + ',' + Oy + '" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="2"/>',
          st > 1 ? '<line x1="34" y1="' + Oy + '" x2="262" y2="' + Oy + '" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>' : '',
          '<line x1="' + Ax.toFixed(1) + '" y1="' + Ay.toFixed(1) + '" x2="' + Bx.toFixed(1) + '" y2="' + By.toFixed(1) + '" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>',
          '<circle cx="' + Ox + '" cy="' + Oy + '" r="3.8" fill="#059669"/>',
          '<circle cx="' + Ax.toFixed(1) + '" cy="' + (Ay - 8).toFixed(1) + '" r="7" fill="rgba(220,38,38,0.25)" stroke="#dc2626" stroke-width="1.8"/>',
          '<line x1="' + Ax.toFixed(1) + '" y1="' + Ay.toFixed(1) + '" x2="' + Ax.toFixed(1) + '" y2="' + (Ay + 34).toFixed(1) + '" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          '<circle cx="' + Gx.toFixed(1) + '" cy="' + Gy.toFixed(1) + '" r="3.8" fill="#d97706" stroke="#ffffff" stroke-width="1.2"/>',
          '<line x1="' + Gx.toFixed(1) + '" y1="' + Gy.toFixed(1) + '" x2="' + Gx.toFixed(1) + '" y2="' + (Gy + 26).toFixed(1) + '" stroke="#d97706" stroke-width="1.9" marker-end="url(#arr-amber)"/>',
          '<circle cx="' + X2.toFixed(1) + '" cy="' + (Y2 - 7).toFixed(1) + '" r="6.5" fill="rgba(2,132,199,0.25)" stroke="#0284c7" stroke-width="1.8"/>',
          '<line x1="' + X2.toFixed(1) + '" y1="' + Y2.toFixed(1) + '" x2="' + X2.toFixed(1) + '" y2="' + (Y2 + 30).toFixed(1) + '" stroke="#0284c7" stroke-width="2" marker-end="url(#arr-blue)"/>',
          '<text x="74" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Nhánh OA = 1.50 m</text>',
          '<text x="206" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Chốt O → x = ' + x.toFixed(2) + ' m</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">m₁ · OA = M · OG + m₂ · x</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cân Bằng Mômen Quanh O</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#dc2626">• M(trái): 525.0 N·m</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#d97706">• M(ván G): 100.0 N·m</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#0284c7">• Tay đòn x: ' + x.toFixed(2) + ' m</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#0284c7">• M(đối trọng): ' + (250 * x).toFixed(1) + ' N·m</text>',
          st > 1 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="var(--fg)">• Tổng M(phải): ' + mRight.toFixed(1) + ' N·m</text>' : '',
          '<text x="304" y="165" font-size="9.3" font-weight="800" fill="#7c3aed">• Độ lệch ΔM: ' + diff.toFixed(1) + ' N·m</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="#059669">• Phản lực chốt: 800.0 N</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Vị trí cân bằng: x = 1.7 m') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Chỉnh x để ΔM = 0 N·m</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi đặt đối trọng cách chốt <code>O</code> đoạn <code>x = 1.70 m</code>: <code>M<sub>phải</sub> = 100.0 + 250 × 1.70 = 525.0 N·m = M<sub>trái</sub></code> ⇒ Tấm ván thăng bằng nằm ngang tại <b>1.7 m</b>!'
          : 'Với <code>x = ' + x.toFixed(2) + ' m</code>: mômen bên trái <code>525.0 N·m</code>, tổng mômen bên phải (gồm cả trọng tâm ván <code>G</code>) là <code>' + mRight.toFixed(1) + ' N·m</code> (lệch <code>' + diff.toFixed(1) + ' N·m</code>).';
        return { valText: 'x = ' + x.toFixed(2) + ' m', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 217 — THỰC NGHIỆM NHIỆT HỌC: RÓT CA NƯỚC, NHIỆT DUNG ẨN & COP
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_217_calorim_pour = [
    '🖼️ <b>Bước 0/4 (Hai bình cách nhiệt ban đầu):</b> Bình <code>1</code> chứa <code>M = 1.60 kg</code> nước lạnh ở <code>20.0 °C</code>, Bình <code>2</code> chứa <code>M = 1.60 kg</code> nước nóng ở <code>80.0 °C</code>. Kéo thanh trượt khối lượng ca múc <code>m</code> để thử nghiệm!',
    '👣 <b>Bước 1/4 (Rót lượt 1 từ Bình 2 sang Bình 1):</b> Đổ ca nước <code>m</code> ở <code>80.0 °C</code> vào Bình <code>1</code> làm tổng khối lượng trong Bình <code>1</code> tăng lên <code>M + m</code> và đạt cân bằng nhiệt <code>t\'₁ = (1.60×20 + 80m) ÷ (1.60 + m)</code>.',
    '🔎 <b>Bước 2/4 (Rót lượt 2 trả lại từ Bình 1 về Bình 2):</b> Múc đúng <code>m</code> nước ở nhiệt độ mới <code>t\'₁</code> từ Bình <code>1</code> đổ trả về phần nước <code>(1.60 − m)</code> còn đang ở <code>80.0 °C</code> trong Bình <code>2</code>.',
    '📐 <b>Bước 3/4 (Bất biến bảo toàn tổng nhiệt năng):</b> Vì khối lượng mỗi bình trở lại đúng <code>1.60 kg</code> và hệ cô lập nhiệt, tổng nhiệt độ hai bình luôn bất biến: <code>t\'₁ + t\'₂ = 20.0 + 80.0 = 100.0 °C</code>.',
    '🎯 <b>Bước 4/4 (Hiệu nhiệt độ sau hai lượt rót):</b> Với ca múc <code>m = 0.40 kg</code>, Bình <code>1</code> đạt <code>t\'₁ = 32.0 °C</code>, Bình <code>2</code> đạt <code>t\'₂ = 68.0 °C</code> ⇒ Hiệu nhiệt độ <code>(t\'₂ − t\'₁)</code> = <b>36 °C</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[217] = window.VIZ_STAGE_CAPTIONS_EXT.phys_217_calorim_pour;

  window.VIZ_REGISTRY.phys_217_calorim_pour = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🥣 Khối lượng mỗi ca nước múc trao đổi <code>m</code>:',
      min: 0.10, max: 0.80, step: 0.05, initVal: 0.15,
      stageValues: [0.15, 0.20, 0.25, 0.35, 0.40],
      render: function (m, st) {
        var M = 1.60;
        var t1p = (M * 20.0 + m * 80.0) / (M + m);
        var t2p = ((M - m) * 80.0 + m * t1p) / M;
        var dt = t2p - t1p;
        var h1 = clamp(182 - (t1p / 100) * 74, 112, 174);
        var h2 = clamp(182 - (t2p / 100) * 74, 112, 174);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Trao Đổi Hai Lượt Ca Nước Giữa Hai Bình</text>',
          '<text x="74" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Bình 1 (20.0 °C)</text>',
          '<text x="230" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Bình 2 (80.0 °C)</text>',
          '<rect x="36" y="108" width="76" height="86" rx="7" fill="var(--card)" stroke="#0284c7" stroke-width="2"/>',
          '<rect x="42" y="132" width="64" height="56" rx="4" fill="rgba(2,132,199,0.22)"/>',
          '<line x1="56" y1="86" x2="56" y2="180" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/>',
          '<line x1="56" y1="' + h1.toFixed(1) + '" x2="56" y2="180" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>',
          '<circle cx="56" cy="182" r="4.5" fill="#0284c7"/>',
          '<line x1="90" y1="90" x2="90" y2="176" stroke="#059669" stroke-width="1.6"/>',
          '<circle cx="90" cy="178" r="3.6" fill="none" stroke="#059669" stroke-width="1.6"/>',
          '<rect x="192" y="108" width="76" height="86" rx="7" fill="var(--card)" stroke="#dc2626" stroke-width="2"/>',
          '<rect x="198" y="132" width="64" height="56" rx="4" fill="rgba(220,38,38,0.22)"/>',
          '<line x1="248" y1="86" x2="248" y2="180" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/>',
          '<line x1="248" y1="' + h2.toFixed(1) + '" x2="248" y2="180" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>',
          '<circle cx="248" cy="182" r="4.5" fill="#dc2626"/>',
          '<line x1="214" y1="90" x2="214" y2="176" stroke="#059669" stroke-width="1.6"/>',
          '<circle cx="214" cy="178" r="3.6" fill="none" stroke="#059669" stroke-width="1.6"/>',
          '<rect x="138" y="134" width="28" height="24" rx="4" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.8"/>',
          '<line x1="166" y1="138" x2="176" y2="130" stroke="#d97706" stroke-width="2"/>',
          '<path d="M 196 100 Q 152 72 108 100" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          st > 1 ? '<path d="M 110 184 Q 152 210 194 184" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#arr-blue)"/>' : '<line x1="118" y1="184" x2="186" y2="184" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>',
          '<text x="74" y="218" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">t\'₁ = ' + t1p.toFixed(1) + ' °C</text>',
          '<text x="230" y="218" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">t\'₂ = ' + t2p.toFixed(1) + ' °C</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Bảo toàn nhiệt: t\'₁ + t\'₂ = 100.0 °C</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cân Bằng Nhiệt Hai Lượt</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Nước mỗi bình: M = 1.60 kg</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#d97706">• Ca múc: m = ' + m.toFixed(2) + ' kg</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#0284c7">• Sau lượt 1: t\'₁ = ' + t1p.toFixed(2) + ' °C</text>',
          st > 1 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#dc2626">• Sau lượt 2: t\'₂ = ' + t2p.toFixed(2) + ' °C</text>' : '',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#059669">• Tổng t\'₁ + t\'₂ = 100.0 °C</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#7c3aed">• Hiệu Δt\' = ' + dt.toFixed(2) + ' °C</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Hệ số suy giảm: M÷(M+m)</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Hiệu cuối: Δt\' = 36 °C') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Kéo m tới 0.40 kg</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Với ca múc <code>m = 0.40 kg</code>: lượt 1 cho <code>t\'₁ = (32 + 32) ÷ 2.0 = 32.0 °C</code>; lượt 2 cho <code>t\'₂ = (1.2×80 + 0.4×32) ÷ 1.6 = 68.0 °C</code> ⇒ Hiệu nhiệt độ <code>68.0 − 32.0</code> = <b>36 °C</b>!'
          : 'Khi múc <code>m = ' + m.toFixed(2) + ' kg</code>: Bình 1 lên <code>t\'₁ = ' + t1p.toFixed(2) + ' °C</code>, sau khi đổ trả về thì Bình 2 xuống <code>t\'₂ = ' + t2p.toFixed(2) + ' °C</code>, hiệu nhiệt độ còn <code>' + dt.toFixed(2) + ' °C</code>.';
        return { valText: 'm = ' + m.toFixed(2) + ' kg', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 217-2: Hiệu chuẩn nhiệt dung ẩn C_b của vỏ nhiệt lượng kế (200g 20°C + 200g 80°C → 44°C) */
  window.VARIANT_STAGE_CAPTIONS['217-2'] = {
    title: 'Hiệu Chuẩn Nhiệt Dung Ẩn Của Vỏ Nhiệt Lượng Kế Bằng Phép Trộn Đối Xứng',
    guide: 'Kéo thanh trượt nhiệt độ cân bằng đo được <code>t₁</code> (thấp hơn mức trung bình cộng <code>50.0 °C</code>) để xác định nhiệt dung ẩn <code>C<sub>b</sub></code> của vỏ bình.',
    caps: [
      '🖼️ <b>Bước 0/4 (Hiện tượng hụt nhiệt độ cân bằng):</b> Bình nhiệt lượng kế chứa sẵn <code>m₀ = 200 g</code> nước ở <code>20.0 °C</code>. Nếu vỏ bình không thu nhiệt, rót thêm <code>200 g</code> nước ở <code>80.0 °C</code> phải cho đúng <code>50.0 °C</code>.',
      '👣 <b>Bước 1/4 (Nhiệt lượng nước nóng tỏa ra):</b> Khối nước nóng <code>m₁ = 0.200 kg</code> (<code>m₁c = 840 J/K</code>) hạ từ <code>80.0 °C</code> xuống <code>t₁</code> tỏa ra nhiệt lượng <code>Q<sub>tỏa</sub> = 840 · (80.0 − t₁)</code>.',
      '🔎 <b>Bước 2/4 (Tách hai thành phần thu nhiệt):</b> Nước lạnh ban đầu chỉ thu <code>Q<sub>nước</sub> = 840 · (t₁ − 20.0)</code>; phần nhiệt lượng chênh lệch còn lại chính là nhiệt lượng làm nóng vỏ bình bên trong!',
      '📐 <b>Bước 3/4 (Phương trình hiệu chuẩn nhiệt dung vỏ):</b> Cân bằng nhiệt <code>840(80.0 − t₁) = (840 + C<sub>b</sub>)(t₁ − 20.0)</code> cho phép suy ra trực tiếp <code>C<sub>b</sub></code> từ độ hụt nhiệt độ.',
      '🎯 <b>Bước 4/4 (Chốt thông số nhiệt lượng kế):</b> Tại số chỉ thực nghiệm <code>t₁ = 44.0 °C</code>: <code>840 × 36 = (840 + C<sub>b</sub>) × 24</code> ⇒ Nhiệt dung vỏ bình <code>C<sub>b</sub></code> = <b>420 J/K</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['217-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Nhiệt độ cân bằng thực đo <code>t₁</code>:',
      min: 42.0, max: 49.0, step: 0.5, initVal: 48.0,
      stageValues: [48.0, 47.0, 46.0, 45.0, 44.0],
      render: function (t1, st) {
        var mc = 840.0;
        var qHot = mc * (80.0 - t1);
        var qCold = mc * (t1 - 20.0);
        var qWall = qHot - qCold;
        var Cb = qWall / (t1 - 20.0);
        var mercY = clamp(184 - (t1 / 85) * 80, 102, 172);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Nhiệt Lượng Kế Hai Lớp &amp; Nhiệt Dung Vỏ C(b)</text>',
          '<text x="86" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">200 g ở 20.0 °C</text>',
          '<text x="220" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">+200 g ở 80.0 °C</text>',
          '<rect x="78" y="100" width="116" height="98" rx="8" fill="var(--card)" stroke="var(--muted)" stroke-width="2"/>',
          '<rect x="90" y="108" width="92" height="82" rx="5" fill="var(--card-alt)" stroke="#d97706" stroke-width="2.4"/>',
          '<rect x="93" y="132" width="86" height="55" rx="3" fill="rgba(2,132,199,0.22)"/>',
          '<line x1="72" y1="100" x2="200" y2="100" stroke="var(--fg)" stroke-width="3.2" stroke-linecap="round"/>',
          '<line x1="120" y1="76" x2="120" y2="178" stroke="var(--muted)" stroke-width="3.2" stroke-linecap="round"/>',
          '<line x1="120" y1="' + mercY.toFixed(1) + '" x2="120" y2="178" stroke="#dc2626" stroke-width="2.4"/>',
          '<circle cx="120" cy="180" r="4.8" fill="#dc2626"/>',
          '<line x1="154" y1="78" x2="154" y2="172" stroke="#059669" stroke-width="1.8"/>',
          '<circle cx="154" cy="175" r="5" fill="none" stroke="#059669" stroke-width="1.8"/>',
          '<line x1="115" y1="116" x2="125" y2="116" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="115" y1="136" x2="125" y2="136" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="115" y1="156" x2="125" y2="156" stroke="var(--muted)" stroke-width="1.2"/>',
          '<polygon points="212,74 244,84 234,110 204,98" fill="rgba(220,38,38,0.20)" stroke="#dc2626" stroke-width="1.8"/>',
          '<path d="M 204 98 Q 180 108 170 132" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#arr-red)"/>',
          st > 1 ? '<line x1="140" y1="156" x2="92" y2="156" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>' : '',
          st > 1 ? '<line x1="140" y1="168" x2="180" y2="168" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>' : '',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Vỏ đồng trong thu Q(vỏ) = ' + qWall.toFixed(0) + ' J</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">840(80 − t₁) = (840 + C(b))(t₁ − 20)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Kiểm Toán Nhiệt Dung Bình</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Chuẩn lý tưởng: 50.0 °C</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#dc2626">• Số chỉ cân bằng: ' + t1.toFixed(1) + ' °C</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#dc2626">• Q(nước nóng): ' + qHot.toFixed(0) + ' J</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#0284c7">• Q(nước lạnh): ' + qCold.toFixed(0) + ' J</text>',
          st > 1 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#d97706">• Q(vỏ bình thu): ' + qWall.toFixed(0) + ' J</text>' : '',
          st > 2 ? '<text x="304" y="165" font-size="9.3" font-weight="700" fill="#059669">• Độ tăng Δt: ' + (t1 - 20).toFixed(1) + ' K</text>' : '',
          '<text x="304" y="186" font-size="9.4" font-weight="800" fill="#7c3aed">• Nhiệt dung C(b): ' + Cb.toFixed(0) + ' J/K</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Nhiệt dung vỏ: 420 J/K') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Hạ t₁ về 44.0 °C thực đo</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại <code>t₁ = 44.0 °C</code>: nước nóng tỏa <code>30240 J</code>, nước lạnh chỉ thu <code>20160 J</code>, vỏ bình thu <code>10080 J</code> để tăng <code>24.0 K</code> ⇒ <code>C<sub>b</sub> = 10080 ÷ 24</code> = <b>420 J/K</b>!'
          : 'Nếu cân bằng ở <code>t₁ = ' + t1.toFixed(1) + ' °C</code>: phần nhiệt lượng vỏ bình hấp thụ là <code>' + qWall.toFixed(0) + ' J</code>, ứng với nhiệt dung vỏ <code>C<sub>b</sub> = ' + Cb.toFixed(0) + ' J/K</code>.';
        return { valText: 't₁ = ' + t1.toFixed(1) + ' °C', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 217-3: Rót tiếp lần hai +300 g nước 80°C vào nhiệt lượng kế đã hiệu chuẩn (44°C) */
  window.VARIANT_STAGE_CAPTIONS['217-3'] = {
    title: 'Rót Nước Nóng Lần Hai & Phương Pháp Quy Đổi Đương Lượng Nước',
    guide: 'Kéo thanh trượt lượng nước nóng rót thêm lần hai <code>m₂</code> (ở <code>80.0 °C</code>) vào hệ nhiệt lượng kế đã ổn định tại <code>t₁ = 44.0 °C</code>.',
    caps: [
      '🖼️ <b>Bước 0/4 (Trạng thái khởi đầu lượt hai):</b> Hệ đang ở trạng thái cân bằng <code>t₁ = 44.0 °C</code> gồm <code>400 g</code> nước bên trong cùng vỏ nhiệt lượng kế có nhiệt dung <code>C<sub>b</sub> = 420 J/K</code>.',
      '👣 <b>Bước 1/4 (Quy đổi vỏ bình ra đương lượng nước):</b> Vì <code>c = 4200 J/(kg·K)</code> nên vỏ bình <code>C<sub>b</sub> = 420 J/K</code> tương đương nhiệt học chính xác với <code>m<sub>đl</sub> = 100 g</code> nước!',
      '🔎 <b>Bước 2/4 (Tổng nhiệt dung hệ thu nhiệt):</b> Cả bình và <code>400 g</code> nước ở <code>44.0 °C</code> đóng vai trò như <code>500 g</code> nước tương đương có tổng nhiệt dung <code>C<sub>hệ</sub> = 2100 J/K</code>.',
      '📐 <b>Bước 3/4 (Trộn theo tỉ số khối lượng nước tương đương):</b> Khi rót thêm <code>m₂</code> gam nước ở <code>80.0 °C</code>, nhiệt độ cân bằng mới là trung bình có trọng số: <code>t₂ = (500×44.0 + m₂×80.0) ÷ (500 + m₂)</code>.',
      '🎯 <b>Bước 4/4 (Chốt nhiệt độ cân bằng lần hai):</b> Với <code>m₂ = 300 g</code> (tỉ lệ nhiệt dung <code>5 : 3</code>), ta có <code>t₂ = (5 × 44.0 + 3 × 80.0) ÷ 8 = 460 ÷ 8</code> = <b>57.5 °C</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['217-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🫗 Khối lượng nước nóng 80 °C rót lần hai <code>m₂</code>:',
      min: 100, max: 450, step: 25, initVal: 100,
      stageValues: [100, 150, 200, 250, 300],
      render: function (m2, st) {
        var cSys = 2100.0;
        var cAdd = (m2 / 1000.0) * 4200.0;
        var t2 = (cSys * 44.0 + cAdd * 80.0) / (cSys + cAdd);
        var lvlY = clamp(152 - (m2 / 450) * 30, 118, 148);
        var mercY = clamp(184 - (t2 / 85) * 80, 100, 168);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Rót Nóng Lần Hai &amp; Đương Lượng Nước 500 g</text>',
          '<text x="86" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Hệ = 500 g (44 °C)</text>',
          '<text x="220" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">+m₂ = ' + m2 + ' g (80 °C)</text>',
          '<rect x="66" y="102" width="126" height="96" rx="8" fill="var(--card)" stroke="#059669" stroke-width="2"/>',
          '<rect x="76" y="' + lvlY.toFixed(1) + '" width="106" height="' + (190 - lvlY).toFixed(1) + '" rx="4" fill="rgba(217,119,6,0.22)"/>',
          '<line x1="76" y1="154" x2="182" y2="154" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 3"/>',
          '<line x1="106" y1="78" x2="106" y2="180" stroke="var(--muted)" stroke-width="3.2" stroke-linecap="round"/>',
          '<line x1="106" y1="' + mercY.toFixed(1) + '" x2="106" y2="180" stroke="#dc2626" stroke-width="2.4"/>',
          '<circle cx="106" cy="182" r="4.8" fill="#dc2626"/>',
          '<polygon points="214,74 248,84 238,112 206,98" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.8"/>',
          '<path d="M 206 98 Q 178 108 164 134" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>',
          '<circle cx="152" cy="172" r="4.5" fill="none" stroke="#059669" stroke-width="1.8"/>',
          '<line x1="152" y1="82" x2="152" y2="167" stroke="#059669" stroke-width="1.8"/>',
          '<line x1="60" y1="102" x2="198" y2="102" stroke="var(--fg)" stroke-width="2.8" stroke-linecap="round"/>',
          '<line x1="101" y1="118" x2="111" y2="118" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="101" y1="138" x2="111" y2="138" stroke="var(--muted)" stroke-width="1.2"/>',
          st > 1 ? '<line x1="212" y1="126" x2="212" y2="192" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>' : '',
          st > 1 ? '<circle cx="212" cy="' + (192 - (t2 - 40) * 1.5).toFixed(1) + '" r="4.2" fill="#dc2626"/>' : '',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">C(hệ) = 1680 + 420 = 2100 J/K</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">t₂ = (500 × 44 + m₂ × 80) ÷ (500 + m₂)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cân Bằng Nhiệt Lượt Hai</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#0284c7">• Nước sẵn: 400 g (1680 J/K)</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#059669">• Vỏ bình: 420 J/K (≡100 g)</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="var(--fg)">• Tổng hệ: 2100 J/K ở 44 °C</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#dc2626">• Rót thêm: m₂ = ' + m2 + ' g</text>',
          st > 1 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#d97706">• C(rót): ' + cAdd.toFixed(0) + ' J/K ở 80 °C</text>' : '',
          st > 2 ? '<text x="304" y="165" font-size="9.3" font-weight="700" fill="#7c3aed">• Tỉ lệ C: 2100 : ' + cAdd.toFixed(0) + '</text>' : '',
          '<text x="304" y="186" font-size="9.4" font-weight="800" fill="#059669">• Cân bằng mới: ' + t2.toFixed(2) + ' °C</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Nhiệt độ cuối: 57.5 °C') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Tăng m₂ tới 300 g</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi rót lần hai <code>m₂ = 300 g</code> (<code>1260 J/K</code>) vào hệ <code>2100 J/K</code> ở <code>44.0 °C</code>: tỉ số nhiệt dung <code>5 : 3</code> cho <code>t₂ = (5×44 + 3×80) ÷ 8</code> = <b>57.5 °C</b>!'
          : 'Với <code>m₂ = ' + m2 + ' g</code> nước nóng <code>80.0 °C</code> (<code>' + cAdd.toFixed(0) + ' J/K</code>): trộn với hệ tương đương <code>500 g</code> nước ở <code>44.0 °C</code> đạt <code>t₂ = ' + t2.toFixed(2) + ' °C</code>.';
        return { valText: 'm₂ = ' + m2 + ' g', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 217-4: Giản đồ dòng năng lượng Sankey của bơm nhiệt sưởi ấm mùa đông (COP = 3.50) */
  window.VARIANT_STAGE_CAPTIONS['217-4'] = {
    title: 'Giản Đồ Dòng Năng Lượng Sankey Của Bơm Nhiệt Sưởi Ấm Mùa Đông (COP)',
    guide: 'Kéo thanh trượt hệ số hiệu quả sưởi ấm <code>COP</code> để quan sát cách máy bơm nhiệt gom nhiệt từ khí lạnh ngoài trời cộng với điện năng để bù thất thoát nhiệt <code>4.20 kW</code>.',
    caps: [
      '🖼️ <b>Bước 0/4 (Cân bằng nhiệt căn phòng mùa đông):</b> Căn phòng ấm thất thoát nhiệt qua tường ra ngoài trời với công suất không đổi <code>P<sub>mất</sub> = 4.20 kW</code> nên máy cần cấp đúng <code>P<sub>nóng</sub> = 4.20 kW</code>.',
      '👣 <b>Bước 1/4 (Nguyên lý bơm nhiệt ngược chiều máy lạnh):</b> Thay vì chỉ biến điện thành nhiệt (<code>H ≤ 1</code>), bơm nhiệt dùng công máy nén <code>P<sub>điện</sub></code> để hút thêm công suất nhiệt <code>P<sub>lạnh</sub></code> từ không khí ngoài trời!',
      '🔎 <b>Bước 2/4 (Định luật I Nhiệt động lực học):</b> Dòng năng lượng Sankey hợp lưu tại dàn nóng trong phòng luôn thỏa mãn bảo toàn công suất: <code>P<sub>nóng</sub> = P<sub>lạnh</sub> + P<sub>điện</sub> = 4.20 kW</code>.',
      '📐 <b>Bước 3/4 (Định nghĩa hệ số hiệu quả sưởi ấm COP):</b> Hệ số làm nóng được định nghĩa bởi tỉ số <code>COP = Q<sub>nóng</sub> ÷ A<sub>điện</sub> = P<sub>nóng</sub> ÷ P<sub>điện</sub> ⇒ P<sub>điện</sub> = 4.20 ÷ COP</code>.',
      '🎯 <b>Bước 4/4 (Chốt công suất điện tiêu thụ):</b> Tại <code>COP = 3.50</code>, máy hút <code>3.00 kW</code> nhiệt từ khí trời và chỉ tiêu thụ công suất điện <code>4.20 ÷ 3.50</code> = <b>1.2 kW</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['217-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '♻️ Hệ số hiệu quả sưởi ấm bơm nhiệt <code>COP</code>:',
      min: 2.00, max: 4.20, step: 0.10, initVal: 2.10,
      stageValues: [2.10, 2.50, 2.80, 3.20, 3.50],
      render: function (cop, st) {
        var pHot = 4.20;
        var pElec = pHot / cop;
        var pCold = pHot - pElec;
        var wCold = clamp(pCold * 5.2, 8, 20);
        var wElec = clamp(pElec * 5.2, 5, 14);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Giản Đồ Sankey Bơm Nhiệt Sưởi Ấm Mùa Đông</text>',
          '<text x="64" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Trời lạnh</text>',
          '<text x="148" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Điện P(đ)</text>',
          '<text x="234" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Phòng ấm</text>',
          '<rect x="30" y="114" width="52" height="62" rx="6" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.8"/>',
          '<polyline points="42,126 68,132 42,140 68,148 42,156 68,164" fill="none" stroke="#0284c7" stroke-width="1.6"/>',
          '<polygon points="200,114 236,88 272,114" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.8"/>',
          '<rect x="204" y="114" width="64" height="62" rx="4" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.8"/>',
          '<polyline points="222,126 250,132 222,140 250,148 222,156 250,164" fill="none" stroke="#dc2626" stroke-width="1.6"/>',
          '<circle cx="56" cy="100" r="3" fill="#0284c7"/>',
          '<line x1="82" y1="145" x2="128" y2="145" stroke="#0284c7" stroke-width="' + wCold.toFixed(1) + '"/>',
          '<line x1="148" y1="74" x2="148" y2="125" stroke="#d97706" stroke-width="' + wElec.toFixed(1) + '"/>',
          '<line x1="168" y1="145" x2="204" y2="145" stroke="#dc2626" stroke-width="21"/>',
          '<circle cx="148" cy="145" r="20" fill="var(--card)" stroke="#059669" stroke-width="2.4"/>',
          '<text x="148" y="149" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">COP</text>',
          '<line x1="86" y1="145" x2="122" y2="145" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arr-blue)"/>',
          '<line x1="148" y1="78" x2="148" y2="118" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="170" y1="145" x2="200" y2="145" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          st > 0 ? '<path d="M 236 176 Q 236 198 184 198" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#arr-violet)"/>' : '',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Thất thoát qua tường: P(mất) = 4.20 kW</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">P(nóng) = P(lạnh) + P(điện) = COP · P(điện)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Kiểm Toán Công Suất Bơm</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#dc2626">• Cấp vào phòng: 4.20 kW</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#059669">• Hệ số sưởi COP: ' + cop.toFixed(2) + '</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#0284c7">• Hút khí lạnh: ' + pCold.toFixed(2) + ' kW</text>',
          st > 1 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="var(--fg)">• Bảo toàn: ' + pCold.toFixed(2) + ' + ' + pElec.toFixed(2) + '</text>' : '',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#7c3aed">• Tiết kiệm hơn sưởi trở</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#d97706">• Điện tiêu thụ: ' + pElec.toFixed(2) + ' kW</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• P(điện) = 4.20 ÷ COP</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Công suất điện: 1.2 kW') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Đưa COP tới 3.50</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại <code>COP = 3.50</code> để bù <code>P<sub>nóng</sub> = 4.20 kW</code>: máy bơm nhiệt hút <code>3.00 kW</code> nhiệt từ khí trời và chỉ tốn công suất điện <code>4.20 ÷ 3.50</code> = <b>1.2 kW</b>!'
          : 'Với <code>COP = ' + cop.toFixed(2) + '</code>: máy hút <code>' + pCold.toFixed(2) + ' kW</code> từ ngoài trời và tiêu thụ công suất điện <code>P<sub>điện</sub> = ' + pElec.toFixed(2) + ' kW</code> để cấp đủ <code>4.20 kW</code> nhiệt.';
        return { valText: 'COP = ' + cop.toFixed(2), svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 218 — MẠCH ĐIỆN CHUYÊN LÝ: MẠNG THANG, VÒNG DÂY & ĐÈN PHI TUYẾN
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_218_ladder_ring_iv = [
    '🖼️ <b>Bước 0/4 (Sơ đồ mạng thang 5 điện trở):</b> Mạng hình thang hữu hạn gồm <code>5</code> điện trở giống hệt nhau giá trị <code>R</code> nối từ hai cực <code>A, B</code> qua hai nút <code>M</code> và <code>N</code>. Kéo thanh trượt <code>R</code> để quan sát!',
    '👣 <b>Bước 1/4 (Thu gọn đuôi song song bên phải nút N):</b> Ở mắt cuối cùng bên phải, nhánh đứng <code>R₄</code> mắc song song trực tiếp với nhánh khóa đuôi <code>R₅</code> nên cho <code>R<sub>45</sub> = R ÷ 2 = 0.50 R</code>.',
    '🔎 <b>Bước 2/4 (Cộng nối tiếp với mắt ngang R₃):</b> Toàn bộ nhánh phía phải nút <code>M</code> gồm <code>R₃</code> nối tiếp với cụm <code>R<sub>45</sub></code> tạo thành <code>R<sub>345</sub> = R + 0.50 R = 1.50 R</code>.',
    '📐 <b>Bước 3/4 (Nhập song song với nhánh đứng R₂ tại M):</b> Ghép <code>R₂</code> song song với <code>1.50 R</code> giữa nút <code>M</code> và dây đáy <code>B</code>: <code>R<sub>MB</sub> = (R × 1.5R) ÷ (2.5R) = 0.60 R</code>, rồi cộng <code>R₁</code> được <code>R<sub>AB</sub> = (8÷5)R</code>.',
    '🎯 <b>Bước 4/4 (Chuỗi số nguyên Fibonacci tại R = 10.0 Ω):</b> Thay <code>R = 10.0 Ω</code>, phép cuộn từ phải sang trái đi qua chuỗi nguyên <code>5 Ω → 15 Ω → 6 Ω</code> và chốt <code>R<sub>AB</sub></code> = <b>16 Ω</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[218] = window.VIZ_STAGE_CAPTIONS_EXT.phys_218_ladder_ring_iv;

  window.VIZ_REGISTRY.phys_218_ladder_ring_iv = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Giá trị mỗi điện trở mắt thang <code>R</code>:',
      min: 5.0, max: 15.0, step: 0.5, initVal: 5.0,
      stageValues: [5.0, 6.5, 7.5, 9.0, 10.0],
      render: function (R, st) {
        var r45 = 0.5 * R;
        var r345 = 1.5 * R;
        var rMB = 0.6 * R;
        var rAB = 1.6 * R;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Cuộn Ngược Phải → Trái Mạng Thang 5 Điện Trở</text>',
          '<text x="132" y="62" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Nút M</text>',
          '<text x="206" y="62" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Nút N</text>',
          '<line x1="42" y1="86" x2="262" y2="86" stroke="var(--fg)" stroke-width="2"/>',
          '<line x1="42" y1="186" x2="262" y2="186" stroke="var(--fg)" stroke-width="2"/>',
          '<line x1="132" y1="86" x2="132" y2="186" stroke="var(--fg)" stroke-width="2"/>',
          '<line x1="206" y1="86" x2="206" y2="186" stroke="var(--fg)" stroke-width="2"/>',
          '<line x1="262" y1="86" x2="262" y2="186" stroke="var(--fg)" stroke-width="2"/>',
          resistorBox(62, 76, 48, 20, 'R₁', '#0284c7'),
          resistorBox(146, 76, 46, 20, 'R₃', '#d97706'),
          resistorBox(114, 126, 36, 20, 'R₂', '#059669'),
          resistorBox(188, 126, 36, 20, 'R₄', '#7c3aed'),
          resistorBox(244, 126, 34, 20, 'R₅', '#dc2626'),
          '<circle cx="42" cy="86" r="4" fill="#dc2626"/>',
          '<circle cx="42" cy="186" r="4" fill="#0284c7"/>',
          '<circle cx="132" cy="86" r="3.6" fill="#0284c7"/>',
          '<circle cx="206" cy="86" r="3.6" fill="#7c3aed"/>',
          '<circle cx="132" cy="186" r="3.4" fill="#059669"/>',
          '<circle cx="206" cy="186" r="3.4" fill="#7c3aed"/>',
          '<line x1="48" y1="86" x2="60" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          st > 0 ? '<rect x="184" y="102" width="96" height="76" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 2"/>' : '',
          st > 2 ? '<rect x="110" y="70" width="172" height="122" rx="7" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 2"/>' : '',
          '<text x="42" y="114" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">A</text>',
          '<text x="42" y="170" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">B</text>',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Chuỗi cuộn: ' + r45.toFixed(1) + ' → ' + r345.toFixed(1) + ' → ' + rMB.toFixed(1) + ' → ' + rAB.toFixed(1) + ' Ω</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">R(AB) = R₁ + [R₂ ∥ (R₃ + R₄ ∥ R₅)] = 1.6 R</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Giải Tích Cuộn Mạng Thang</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Mỗi mắt: R = ' + R.toFixed(1) + ' Ω</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#7c3aed">• Bước 1 (R₄∥R₅): ' + r45.toFixed(2) + ' Ω</text>',
          st > 0 ? '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#d97706">• Bước 2 (+R₃): ' + r345.toFixed(2) + ' Ω</text>' : '',
          st > 1 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#059669">• Bước 3 (∥R₂): ' + rMB.toFixed(2) + ' Ω</text>' : '',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#0284c7">• Tỉ số Fibonacci: 8 ÷ 5</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#0284c7">• Bước 4 (+R₁): ' + rAB.toFixed(2) + ' Ω</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• 5 điện trở đồng nhất</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Tương đương: R(AB) = 16 Ω') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Đưa R tới 10.0 Ω</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại <code>R = 10.0 Ω</code>: cuộn từ phải sang trái <code>10∥10 = 5 Ω</code> ⇒ <code>5 + 10 = 15 Ω</code> ⇒ <code>15∥10 = 6 Ω</code> ⇒ <code>6 + 10</code> = <b>16 Ω</b>!'
          : 'Với mỗi mắt <code>R = ' + R.toFixed(1) + ' Ω</code>: các cụm cuộn từ phải qua trái lần lượt đạt <code>' + r45.toFixed(2) + ' Ω → ' + r345.toFixed(2) + ' Ω → ' + rMB.toFixed(2) + ' Ω</code>, cho <code>R<sub>AB</sub> = ' + rAB.toFixed(2) + ' Ω</code>.';
        return { valText: 'R = ' + R.toFixed(1) + ' Ω', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 218-2: Vòng tròn dây dẫn (hai nửa cung 18 Ω) hàn thanh đường kính 9 Ω */
  window.VARIANT_STAGE_CAPTIONS['218-2'] = {
    title: 'Khung Dây Điện Trở Hình Tròn Hàn Thanh Đường Kính Đối Xứng AB',
    guide: 'Kéo thanh trượt điện trở thanh đường kính <code>R<sub>d</sub></code> nối trực tiếp hai cực đối xứng <code>A, B</code> để quan sát ba nhánh rẽ dòng song song.',
    caps: [
      '🖼️ <b>Bước 0/4 (Nhận diện nút mạch trên vòng tròn):</b> Khung dây tròn được cấp nguồn tại hai đầu đường kính <code>A</code> và <code>B</code>, chia dòng điện thành <code>3</code> con đường độc lập cùng nối trực tiếp giữa hai nút <code>A</code> và <code>B</code>.',
      '👣 <b>Bước 1/4 (Tách ba nhánh mắc song song):</b> Ba nhánh song song giữa <code>A</code> và <code>B</code> gồm: nửa cung tròn trên <code>R₁ = 18.0 Ω</code>, nửa cung tròn dưới <code>R₂ = 18.0 Ω</code> và thanh đường kính thẳng <code>R<sub>d</sub></code>.',
      '🔎 <b>Bước 2/4 (Thu gọn hai nửa vòng tròn đối xứng):</b> Hai nửa cung tròn giống hệt nhau <code>18.0 Ω ∥ 18.0 Ω</code> tương đương với một điện trở gộp <code>R<sub>cung∥</sub> = 18.0 ÷ 2 = 9.0 Ω</code>.',
      '📐 <b>Bước 3/4 (Ghép song song với thanh đường kính):</b> Điện trở toàn mạch giảm xuống còn bài toán hai nhánh song song: <code>R<sub>AB</sub> = (9.0 × R<sub>d</sub>) ÷ (9.0 + R<sub>d</sub>)</code>.',
      '🎯 <b>Bước 4/4 (Đối xứng đôi tại R_d = 9.0 Ω):</b> Khi thanh đường kính có <code>R<sub>d</sub> = 9.0 Ω</code> trùng khít với <code>R<sub>cung∥</sub> = 9.0 Ω</code>, ta thu được <code>R<sub>AB</sub> = 9.0 ÷ 2</code> = <b>4.5 Ω</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['218-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔩 Điện trở thanh đường kính <code>R<sub>d</sub></code>:',
      min: 3.0, max: 18.0, step: 1.5, initVal: 18.0,
      stageValues: [18.0, 15.0, 13.5, 10.5, 9.0],
      render: function (Rd, st) {
        var rArcs = 9.0;
        var rAB = (rArcs * Rd) / (rArcs + Rd);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Vòng Tròn Dây Dẫn Hàn Thanh Đường Kính AB</text>',
          '<text x="152" y="64" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Cung trên R₁ = 18.0 Ω</text>',
          '<line x1="38" y1="136" x2="96" y2="136" stroke="var(--fg)" stroke-width="2.2" marker-end="url(#arr-red)"/>',
          '<line x1="208" y1="136" x2="266" y2="136" stroke="var(--fg)" stroke-width="2.2" marker-end="url(#arr-red)"/>',
          '<path d="M 96 136 A 56 56 0 0 1 208 136" fill="none" stroke="#0284c7" stroke-width="3"/>',
          '<path d="M 96 136 A 56 56 0 0 0 208 136" fill="none" stroke="#059669" stroke-width="3"/>',
          '<line x1="96" y1="136" x2="208" y2="136" stroke="#dc2626" stroke-width="2.2"/>',
          resistorBox(126, 126, 52, 20, 'R(d)', '#dc2626'),
          '<circle cx="96" cy="136" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>',
          '<circle cx="208" cy="136" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>',
          '<line x1="142" y1="80" x2="162" y2="80" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arr-blue)"/>',
          '<line x1="142" y1="192" x2="162" y2="192" stroke="#059669" stroke-width="1.8" marker-end="url(#arr-green)"/>',
          '<line x1="104" y1="136" x2="122" y2="136" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-red)"/>',
          '<line x1="152" y1="74" x2="152" y2="198" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3 3"/>',
          st > 1 ? '<circle cx="152" cy="136" r="64" fill="none" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="4 3"/>' : '',
          '<text x="64" y="122" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">Nút A</text>',
          '<text x="240" y="122" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Nút B</text>',
          '<text x="152" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">Cung dưới R₂ = 18.0 Ω</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">1 ÷ R(AB) = 1÷18 + 1÷18 + 1÷R(d)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Ba Nhánh Song Song A–B</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#0284c7">• Nửa cung trên: 18.0 Ω</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#059669">• Nửa cung dưới: 18.0 Ω</text>',
          st > 0 ? '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#7c3aed">• Gộp hai cung: 9.0 Ω</text>' : '',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#dc2626">• Đường kính: ' + Rd.toFixed(1) + ' Ω</text>',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="var(--fg)">• Ghép: 9.0 Ω ∥ ' + Rd.toFixed(1) + ' Ω</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#059669">• Điện trở R(AB): ' + rAB.toFixed(2) + ' Ω</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Ba nhánh chung nút A, B</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Tương đương: R(AB) = 4.5 Ω') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Đưa R(d) về 9.0 Ω</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi <code>R<sub>d</sub> = 9.0 Ω</code>: hai cung tròn <code>18 Ω ∥ 18 Ω = 9.0 Ω</code> mắc song song thanh đường kính <code>9.0 Ω</code> ⇒ <code>R<sub>AB</sub> = 9.0 ÷ 2</code> = <b>4.5 Ω</b>!'
          : 'Với thanh đường kính <code>R<sub>d</sub> = ' + Rd.toFixed(1) + ' Ω</code> mắc song song cụm hai cung tròn (<code>9.0 Ω</code>), điện trở tương đương là <code>R<sub>AB</sub> = ' + rAB.toFixed(2) + ' Ω</code>.';
        return { valText: 'R(d) = ' + Rd.toFixed(1) + ' Ω', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 218-3: Đèn phi tuyến I = 0.25√U mắc nối tiếp R = 16 Ω vào U0 = 12 V */
  window.VARIANT_STAGE_CAPTIONS['218-3'] = {
    title: 'Giao Điểm Đặc Tuyến Phi Tuyến Của Đèn Dây Tóc Và Đường Tải Nguồn',
    guide: 'Kéo thanh trượt điện trở nối tiếp <code>R</code> để xoay đường tải <code>U = 12.0 − R·I</code> cắt đường cong phi tuyến <code>I = 0.25√U</code> tại điểm làm việc <code>Q</code>.',
    caps: [
      '🖼️ <b>Bước 0/4 (Đặc tuyến Vôn–Ampe phi tuyến):</b> Do nhiệt độ dây tóc tăng theo công suất làm điện trở suất tăng, dòng qua bóng đèn tuân theo đường cong phi tuyến <code>I = 0.25√U</code> thay vì định luật Ohm tuyến tính.',
      '👣 <b>Bước 1/4 (Phương trình đường tải mạch nối tiếp):</b> Khi mắc đèn nối tiếp điện trở <code>R</code> vào nguồn <code>U₀ = 12.0 V</code>, hiệu điện thế hai đầu đèn bị ràng buộc bởi đường thẳng tải <code>U + R · I = 12.0</code>.',
      '🔎 <b>Bước 2/4 (Đổi biến giải phương trình bậc hai):</b> Đặt ẩn phụ <code>x = √U &gt; 0</code>, thế <code>I = 0.25 x</code> vào phương trình đường tải ta thu được phương trình bậc hai <code>x² + (0.25 R) x − 12.0 = 0</code>.',
      '📐 <b>Bước 3/4 (Xác định tọa độ giao điểm làm việc Q):</b> Với <code>R = 16.0 Ω</code>, phương trình <code>x² + 4x − 12 = 0 ⇔ (x − 2)(x + 6) = 0</code> cho nghiệm dương duy nhất <code>x = 2.0 ⇒ U<sub>đ</sub> = 4.0 V, I = 0.50 A</code>.',
      '🎯 <b>Bước 4/4 (Diện tích hình chữ nhật công suất đèn):</b> Tại giao điểm <code>Q(4.0 V; 0.50 A)</code>, công suất tiêu thụ trên bóng đèn là <code>P<sub>đ</sub> = U<sub>đ</sub> · I = 4.0 × 0.50</code> = <b>2 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['218-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎛️ Điện trở hạn dòng mắc nối tiếp <code>R</code>:',
      min: 4.0, max: 24.0, step: 1.0, initVal: 6.0,
      stageValues: [6.0, 9.0, 12.0, 14.0, 16.0],
      render: function (R, st) {
        var b = 0.25 * R;
        var x = (-b + Math.pow(b * b + 48.0, 0.5)) / 2.0;
        var Ud = x * x;
        var Id = 0.25 * x;
        var Pd = Ud * Id;
        var ox = 56, oy = 200, wU = 200, hI = 84;
        var curvePts = [];
        for (var k = 0; k < 25; k++) {
          var uk = (k / 24.0) * 12.0;
          var ik = 0.25 * Math.pow(uk, 0.5);
          curvePts.push((ox + (uk / 12.0) * wU).toFixed(1) + ',' + (oy - ik * hI).toFixed(1));
        }
        var qx = ox + (Ud / 12.0) * wU;
        var qy = oy - Id * hI;
        var iMaxLine = 12.0 / R;
        var lx0 = iMaxLine > 1.0 ? ox + ((12.0 - R * 1.0) / 12.0) * wU : ox;
        var ly0 = iMaxLine > 1.0 ? oy - hI : oy - iMaxLine * hI;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Đồ Thị Đặc Tuyến I = 0.25√U &amp; Đường Tải</text>',
          '<text x="74" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">U₀ = 12.0 V</text>',
          '<text x="230" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Đèn dây tóc</text>',
          '<line x1="56" y1="80" x2="248" y2="80" stroke="var(--fg)" stroke-width="1.8"/>',
          resistorBox(106, 70, 48, 20, 'R', '#0284c7'),
          iecLamp(198, 80, 11, '#d97706', '#f59e0b'),
          '<circle cx="56" cy="80" r="3.4" fill="#dc2626"/>',
          '<circle cx="248" cy="80" r="3.4" fill="#0284c7"/>',
          st > 2 ? '<rect x="' + ox + '" y="' + qy.toFixed(1) + '" width="' + (qx - ox).toFixed(1) + '" height="' + (oy - qy).toFixed(1) + '" fill="rgba(5,150,105,0.18)"/>' : '',
          '<line x1="' + ox + '" y1="' + oy + '" x2="264" y2="' + oy + '" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arr-blue)"/>',
          '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="110" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arr-amber)"/>',
          '<polyline points="' + curvePts.join(' ') + '" fill="none" stroke="#d97706" stroke-width="2.2"/>',
          '<line x1="' + lx0.toFixed(1) + '" y1="' + ly0.toFixed(1) + '" x2="' + (ox + wU) + '" y2="' + oy + '" stroke="#0284c7" stroke-width="2"/>',
          st > 1 ? '<line x1="' + qx.toFixed(1) + '" y1="' + qy.toFixed(1) + '" x2="' + qx.toFixed(1) + '" y2="' + oy + '" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2"/>' : '',
          st > 1 ? '<line x1="' + ox + '" y1="' + qy.toFixed(1) + '" x2="' + qx.toFixed(1) + '" y2="' + qy.toFixed(1) + '" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2"/>' : '',
          '<circle cx="' + qx.toFixed(1) + '" cy="' + qy.toFixed(1) + '" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.3"/>',
          '<text x="86" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Dòng I (0..1 A)</text>',
          '<text x="216" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Áp đèn U (0..12 V)</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Giao điểm Q: U(đ) + R · I = 12.0 V</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Điểm Làm Việc Phi Tuyến</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Nguồn tổng: U₀ = 12.0 V</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#0284c7">• Trở nối tiếp: R = ' + R.toFixed(1) + ' Ω</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#d97706">• Áp trên đèn: ' + Ud.toFixed(2) + ' V</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#059669">• Dòng trong mạch: ' + Id.toFixed(2) + ' A</text>',
          st > 1 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#7c3aed">• Sụt áp trên R: ' + (12 - Ud).toFixed(2) + ' V</text>' : '',
          st > 2 ? '<text x="304" y="165" font-size="9.3" font-weight="700" fill="var(--fg)">• Tích P(đ) = U(đ) × I</text>' : '',
          '<text x="304" y="186" font-size="9.4" font-weight="800" fill="#059669">• Công suất đèn: ' + Pd.toFixed(2) + ' W</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Công suất đèn: P = 2 W') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Kéo R tới 16.0 Ω</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi <code>R = 16.0 Ω</code>: đường tải <code>U = 12 − 16I</code> cắt đường cong <code>I = 0.25√U</code> tại <code>Q(4.0 V; 0.50 A)</code> ⇒ Công suất bóng đèn <code>P<sub>đ</sub> = 4.0 × 0.50</code> = <b>2 W</b>!'
          : 'Với <code>R = ' + R.toFixed(1) + ' Ω</code>: điểm làm việc ổn định là <code>U<sub>đ</sub> = ' + Ud.toFixed(2) + ' V</code>, <code>I = ' + Id.toFixed(2) + ' A</code>, công suất tiêu thụ trên đèn đạt <code>P<sub>đ</sub> = ' + Pd.toFixed(2) + ' W</code>.';
        return { valText: 'R = ' + R.toFixed(1) + ' Ω', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 218-4: Vòng dây điện trở đồng chất 32 Ω kẹp tại góc ở tâm 90° và 270° */
  window.VARIANT_STAGE_CAPTIONS['218-4'] = {
    title: 'Vòng Dây Điện Trở Đồng Chất Kẹp Lệch Góc Ở Tâm 90° Và 270°',
    guide: 'Kéo thanh trượt góc ở tâm cung nhỏ <code>θ</code> giữa hai chốt kẹp <code>A, B</code> trên vòng dây <code>R₀ = 32.0 Ω</code> để theo dõi quy luật parabol của điện trở tương đương.',
    caps: [
      '🖼️ <b>Bước 0/4 (Vòng dây đồng chất khép kín):</b> Sợi dây điện trở đồng chất tiết diện đều tổng điện trở <code>R₀ = 32.0 Ω</code> được uốn thành vòng tròn; hai kẹp nguồn <code>A, B</code> chia vòng tròn thành hai cung mắc song song.',
      '👣 <b>Bước 1/4 (Điện trở tỉ lệ thuận với góc ở tâm):</b> Vì dây đồng chất tiết diện đều nên điện trở mỗi cung tỉ lệ với số đo góc ở tâm: <code>R₁ = R₀ · (θ ÷ 360°)</code> và <code>R₂ = R₀ · (1 − θ ÷ 360°)</code>.',
      '🔎 <b>Bước 2/4 (Hàm parabol của điện trở tương đương):</b> Ghép song song hai cung có tổng không đổi <code>R₁ + R₂ = 32.0 Ω</code> cho <code>R<sub>AB</sub> = (R₁ · R₂) ÷ 32.0</code> (đạt cực đại <code>8.0 Ω</code> khi <code>θ = 180°</code>).',
      '📐 <b>Bước 3/4 (Tính điện trở hai cung tại θ = 90°):</b> Khi góc kẹp bằng góc vuông <code>90°</code> và <code>270°</code> (tỉ lệ độ dài <code>1 : 3</code>), hai nhánh có điện trở <code>R₁ = 8.0 Ω</code> và <code>R₂ = 24.0 Ω</code>.',
      '🎯 <b>Bước 4/4 (Chốt điện trở tương đương R_AB):</b> Ghép song song cung vuông góc <code>8.0 Ω</code> với cung lớn <code>24.0 Ω</code> cho <code>R<sub>AB</sub> = (8.0 × 24.0) ÷ (8.0 + 24.0) = 192 ÷ 32</code> = <b>6 Ω</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['218-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧭 Góc ở tâm cung nhỏ giữa hai kẹp <code>θ</code>:',
      min: 30, max: 180, step: 15, initVal: 180,
      stageValues: [180, 150, 135, 105, 90],
      render: function (theta, st) {
        var R0 = 32.0;
        var frac = theta / 360.0;
        var R1 = R0 * frac;
        var R2 = R0 - R1;
        var rAB = (R1 * R2) / R0;
        var rad = (theta * Math.PI) / 180.0;
        var cx = 152, cy = 136, r = 52;
        var ax = cx + r, ay = cy;
        var bx = cx + r * Math.cos(rad), by = cy - r * Math.sin(rad);
        var sx = cx + 18 * Math.cos(rad), sy = cy - 18 * Math.sin(rad);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Vòng Dây 32 Ω Kẹp Hai Cung Song Song</text>',
          '<text x="82" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Cung nhỏ R₁</text>',
          '<text x="222" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Cung lớn R₂</text>',
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#0284c7" stroke-width="3.2"/>',
          '<path d="M ' + ax + ' ' + ay + ' A ' + r + ' ' + r + ' 0 0 0 ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="4.2"/>',
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax + '" y2="' + ay + '" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 2"/>',
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 2"/>',
          '<path d="M ' + (cx + 18) + ' ' + cy + ' A 18 18 0 0 0 ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + '" fill="none" stroke="#d97706" stroke-width="1.8"/>',
          '<line x1="' + ax + '" y1="' + ay + '" x2="254" y2="' + ay + '" stroke="var(--fg)" stroke-width="2"/>',
          '<line x1="' + bx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="54" y2="' + clamp(by, 74, 150).toFixed(1) + '" stroke="var(--fg)" stroke-width="2"/>',
          '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="var(--fg)"/>',
          '<circle cx="' + ax + '" cy="' + ay + '" r="4.6" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>',
          '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="4.6" fill="#059669" stroke="#ffffff" stroke-width="1.3"/>',
          st > 2 ? '<rect x="' + cx + '" y="' + (cy - 10) + '" width="10" height="10" fill="none" stroke="#059669" stroke-width="1.4"/>' : '',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Góc kẹp: ' + theta + '° và ' + (360 - theta) + '° (' + R1.toFixed(1) + ' Ω ∥ ' + R2.toFixed(1) + ' Ω)</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">R(AB) = (R₁ × R₂) ÷ 32.0</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Phân Cực Vòng Điện Trở</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="var(--fg)">• Tổng vòng: R₀ = 32.0 Ω</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#d97706">• Góc cung nhỏ: θ = ' + theta + '°</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#dc2626">• Nhánh R₁: ' + R1.toFixed(2) + ' Ω</text>',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#0284c7">• Nhánh R₂: ' + R2.toFixed(2) + ' Ω</text>',
          st > 1 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#7c3aed">• Tổng R₁ + R₂ = 32.0 Ω</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#059669">• Tương đương: ' + rAB.toFixed(2) + ' Ω</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Tỉ lệ chiều dài cung tròn</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Điện trở R(AB) = 6 Ω') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Xoay kẹp B về θ = 90°</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Tại <code>θ = 90°</code> (tỉ lệ cung <code>1 : 3</code>): <code>R₁ = 8.0 Ω</code> mắc song song <code>R₂ = 24.0 Ω</code> ⇒ <code>R<sub>AB</sub> = (8.0 × 24.0) ÷ 32.0</code> = <b>6 Ω</b>!'
          : 'Ở góc kẹp <code>θ = ' + theta + '°</code>: vòng dây tách thành <code>R₁ = ' + R1.toFixed(2) + ' Ω</code> song song với <code>R₂ = ' + R2.toFixed(2) + ' Ω</code>, cho <code>R<sub>AB</sub> = ' + rAB.toFixed(2) + ' Ω</code>.';
        return { valText: 'θ = ' + theta + '°', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 219 — QUANG HỌC CHUYÊN LÝ: LƯỠNG CHẤT PHẲNG, BẢN MẶT & THẤU KÍNH
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_219_diopter_doublet = [
    '🖼️ <b>Bước 0/4 (Hệ quang học hồ nước phẳng):</b> Cá đang ở độ sâu thực <code>h₁ = 1.20 m</code> trong nước (<code>n = 4÷3</code>) ngước nhìn chim bói cá bay ở độ cao thực <code>h₂</code> trong không khí (<code>n₀ = 1</code>). Kéo thanh trượt <code>h₂</code> để khảo sát!',
    '👣 <b>Bước 1/4 (Chiều truyền tia sáng từ chim tới mắt cá):</b> Tia sáng phát ra từ con chim đi từ môi trường chiết quang kém (không khí <code>n₀ = 1</code>) sang môi trường chiết quang hơn (nước <code>n = 4÷3</code>) nên bị khúc xạ ép sát pháp tuyến (<code>r &lt; i</code>).',
    '🔎 <b>Bước 2/4 (Giao điểm kéo dài tạo ảnh ảo nâng cao):</b> Khi mắt cá phóng chiếu ngược chùm tia khúc xạ trong nước lên không khí, giao điểm ảnh ảo <code>S\'</code> của chim bị đẩy lên cao hơn vị trí thực <code>S</code>!',
    '📐 <b>Bước 3/4 (Công thức lưỡng chất phẳng góc nhỏ):</b> Trong gần đúng góc nhỏ (<code>tan i ≈ sin i</code>), khoảng cách từ ảnh ảo của chim tới mặt nước là <code>h\'₂ = (n ÷ n₀) · h₂ = (4÷3) · h₂</code> (tránh bẫy chia cho <code>n</code>!).',
    '🎯 <b>Bước 4/4 (Chốt khoảng cách biểu kiến từ mắt cá):</b> Tại <code>h₂ = 1.80 m</code>, ảnh chim ở độ cao <code>h\'₂ = 2.40 m</code> trên mặt nước ⇒ Khoảng cách từ mắt cá tới ảnh chim là <code>1.20 + 2.40</code> = <b>3.6 m</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[219] = window.VIZ_STAGE_CAPTIONS_EXT.phys_219_diopter_doublet;

  window.VIZ_REGISTRY.phys_219_diopter_doublet = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🐦 Độ cao thực chim bói cá trên mặt hồ <code>h₂</code>:',
      min: 0.90, max: 2.25, step: 0.15, initVal: 0.90,
      stageValues: [0.90, 1.20, 1.35, 1.65, 1.80],
      render: function (h2, st) {
        var h1 = 1.20;
        var hp2 = (4.0 / 3.0) * h2;
        var Lp = h1 + hp2;
        var ySurf = 158;
        var yFish = 194;
        var yBird = clamp(ySurf - h2 * 27, 94, 134);
        var yImg = clamp(ySurf - hp2 * 27, 68, 126);

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Lưỡng Chất Phẳng: Cá Dưới Nước Nhìn Chim</text>',
          '<text x="80" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Không khí n₀ = 1</text>',
          '<text x="224" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Ảnh ảo S\' cao hơn S</text>',
          '<rect x="32" y="' + ySurf + '" width="240" height="46" rx="4" fill="rgba(2,132,199,0.18)"/>',
          '<line x1="32" y1="' + ySurf + '" x2="272" y2="' + ySurf + '" stroke="#0284c7" stroke-width="2.2"/>',
          '<line x1="152" y1="64" x2="152" y2="202" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>',
          '<line x1="152" y1="' + yBird.toFixed(1) + '" x2="132" y2="' + ySurf + '" stroke="#d97706" stroke-width="1.9"/>',
          '<line x1="152" y1="' + yBird.toFixed(1) + '" x2="172" y2="' + ySurf + '" stroke="#d97706" stroke-width="1.9"/>',
          '<line x1="132" y1="' + ySurf + '" x2="152" y2="' + yFish + '" stroke="#0284c7" stroke-width="2.1"/>',
          '<line x1="172" y1="' + ySurf + '" x2="152" y2="' + yFish + '" stroke="#0284c7" stroke-width="2.1"/>',
          st > 0 ? '<line x1="132" y1="' + ySurf + '" x2="152" y2="' + yImg.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 2"/>' : '',
          st > 0 ? '<line x1="172" y1="' + ySurf + '" x2="152" y2="' + yImg.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 2"/>' : '',
          st > 0 ? '<circle cx="152" cy="' + yImg.toFixed(1) + '" r="4.2" fill="var(--card)" stroke="#7c3aed" stroke-width="2"/>' : '',
          '<circle cx="152" cy="' + yBird.toFixed(1) + '" r="4.0" fill="#dc2626"/>',
          '<path d="M 142 ' + (yBird - 3).toFixed(1) + ' Q 147 ' + (yBird - 8).toFixed(1) + ' 152 ' + yBird.toFixed(1) + ' Q 157 ' + (yBird - 8).toFixed(1) + ' 162 ' + (yBird - 3).toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="1.8"/>',
          '<ellipse cx="152" cy="' + yFish + '" rx="10" ry="4.6" fill="rgba(5,150,105,0.28)" stroke="#059669" stroke-width="1.8"/>',
          '<polygon points="162,194 170,189 170,199" fill="#059669"/>',
          '<text x="64" y="150" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Mặt hồ</text>',
          '<text x="76" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Nước n = 4÷3</text>',
          '<text x="228" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Cá h₁ = 1.20 m</text>',
          '<text x="152" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Độ cao ảnh chim: h\'₂ = ' + hp2.toFixed(2) + ' m</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">L\' = h₁ + (4 ÷ 3) · h₂</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Khúc Xạ Qua Mặt Nước</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#059669">• Độ sâu cá: h₁ = 1.20 m</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#0284c7">• Chiết suất nước: n = 4÷3</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#dc2626">• Độ cao chim: h₂ = ' + h2.toFixed(2) + ' m</text>',
          st > 0 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#7c3aed">• Ảnh chim h\'₂: ' + hp2.toFixed(2) + ' m</text>' : '',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="#d97706">• Nâng thêm: +' + (hp2 - h2).toFixed(2) + ' m</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#059669">• Khoảng cách L\': ' + Lp.toFixed(2) + ' m</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Truyền từ khí vào nước</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Khoảng cách L\' = 3.6 m') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Tăng h₂ tới 1.80 m</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi chim ở độ cao <code>h₂ = 1.80 m</code>: ảnh ảo nâng lên <code>h\'₂ = (4÷3) × 1.80 = 2.40 m</code> trên mặt nước ⇒ Khoảng cách tới mắt cá <code>L\' = 1.20 + 2.40</code> = <b>3.6 m</b>!'
          : 'Với chim ở độ cao thực <code>h₂ = ' + h2.toFixed(2) + ' m</code>: ảnh ảo cách mặt nước <code>h\'₂ = ' + hp2.toFixed(2) + ' m</code>, cá nhìn thấy ảnh chim ở khoảng cách <code>L\' = ' + Lp.toFixed(2) + ' m</code>.';
        return { valText: 'h₂ = ' + h2.toFixed(2) + ' m', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 219-2: Bản thủy tinh phẳng hai mặt song song dày e = 9.0 cm, n = 1.50 */
  window.VARIANT_STAGE_CAPTIONS['219-2'] = {
    title: 'Độ Nâng Ảnh Ảo Qua Bản Thủy Tinh Phẳng Hai Mặt Song Song',
    guide: 'Kéo thanh trượt bề dày khối thủy tinh <code>e</code> (chiết suất <code>n = 1.50</code>) đặt đè sát trang sách để quan sát độ dịch ảnh ảo <code>Δd</code> về gần mắt.',
    caps: [
      '🖼️ <b>Bước 0/4 (Đặt khối thủy tinh đè lên trang sách):</b> Chữ in <code>S</code> nằm sát mặt đáy khối thủy tinh hai mặt song song có chiết suất <code>n = 1.50</code>; mắt người quan sát từ không khí nhìn gần vuông góc xuống.',
      '👣 <b>Bước 1/4 (Tia sáng khúc xạ loe ra khi ló vào không khí):</b> Chùm tia sáng từ chữ in đi từ thủy tinh (<code>n = 1.50</code>) ra mặt trên vào không khí (<code>n₀ = 1</code>) bị khúc xạ lệch xa pháp tuyến (<code>r &gt; i</code>).',
      '🔎 <b>Bước 2/4 (Chiều sâu biểu kiến từ mặt trên bản):</b> Đối với lưỡng chất phẳng tại mặt trên của bản, chữ in ở cách mặt trên đoạn <code>e</code> cho ảnh ảo <code>S\'</code> chỉ cách mặt trên đoạn <code>e\' = e ÷ n</code>.',
      '📐 <b>Bước 3/4 (Thiết lập công thức độ dịch ảnh Δd):</b> Ảnh ảo <code>S\'</code> được nâng cao lên gần mắt hơn so với chữ thật một đoạn <code>Δd = e − e\' = e · (1 − 1 ÷ n)</code>.',
      '🎯 <b>Bước 4/4 (Chốt kết quả tại bề dày e = 9.0 cm):</b> Với <code>e = 9.0 cm</code> và <code>n = 1.50</code>, ảnh chữ in được nâng lên đoạn <code>Δd = 9.0 × (1 − 2÷3) = 9.0 ÷ 3</code> = <b>3 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['219-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧊 Bề dày bản thủy tinh song song <code>e</code>:',
      min: 4.5, max: 10.8, step: 0.9, initVal: 4.5,
      stageValues: [4.5, 5.4, 6.3, 8.1, 9.0],
      render: function (e, st) {
        var n = 1.50;
        var ep = e / n;
        var shift = e - ep;
        var yBot = 192;
        var yTop = yBot - e * 6.5;
        var yImg = yBot - shift * 6.5;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Độ Nâng Ảnh Chữ In Qua Bản Thủy Tinh (n = 1.50)</text>',
          '<text x="82" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Mắt nhìn vuông góc</text>',
          '<text x="224" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Thủy tinh n = 1.50</text>',
          '<ellipse cx="152" cy="76" rx="12" ry="6" fill="var(--card)" stroke="#059669" stroke-width="1.8"/>',
          '<circle cx="152" cy="76" r="3" fill="#059669"/>',
          '<rect x="52" y="' + yTop.toFixed(1) + '" width="200" height="' + (yBot - yTop).toFixed(1) + '" rx="4" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="2"/>',
          '<line x1="40" y1="' + yBot + '" x2="264" y2="' + yBot + '" stroke="var(--fg)" stroke-width="2.2"/>',
          '<line x1="152" y1="84" x2="152" y2="196" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>',
          '<line x1="152" y1="' + yBot + '" x2="136" y2="' + yTop.toFixed(1) + '" stroke="#d97706" stroke-width="2"/>',
          '<line x1="152" y1="' + yBot + '" x2="168" y2="' + yTop.toFixed(1) + '" stroke="#d97706" stroke-width="2"/>',
          '<line x1="136" y1="' + yTop.toFixed(1) + '" x2="116" y2="86" stroke="#d97706" stroke-width="2" marker-end="url(#arr-amber)"/>',
          '<line x1="168" y1="' + yTop.toFixed(1) + '" x2="188" y2="86" stroke="#d97706" stroke-width="2" marker-end="url(#arr-amber)"/>',
          '<line x1="136" y1="' + (yTop - 16).toFixed(1) + '" x2="136" y2="' + (yTop + 16).toFixed(1) + '" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2 2"/>',
          '<line x1="168" y1="' + (yTop - 16).toFixed(1) + '" x2="168" y2="' + (yTop + 16).toFixed(1) + '" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2 2"/>',
          st > 0 ? '<line x1="136" y1="' + yTop.toFixed(1) + '" x2="152" y2="' + yImg.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 2"/>' : '',
          st > 0 ? '<line x1="168" y1="' + yTop.toFixed(1) + '" x2="152" y2="' + yImg.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 2"/>' : '',
          st > 0 ? '<circle cx="152" cy="' + yImg.toFixed(1) + '" r="4.2" fill="#7c3aed"/>' : '',
          '<circle cx="152" cy="' + yBot + '" r="4.0" fill="#dc2626"/>',
          st > 1 ? '<line x1="232" y1="' + yBot + '" x2="232" y2="' + yImg.toFixed(1) + '" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>' : '',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Ảnh S\' nâng cao hơn đáy S đoạn Δd = ' + shift.toFixed(2) + ' cm</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Δd = e · (1 − 1 ÷ n)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Độ Dịch Ảnh Bản Song Song</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#0284c7">• Chiết suất bản: n = 1.50</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="var(--fg)">• Bề dày thực: e = ' + e.toFixed(1) + ' cm</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#d97706">• Sâu biểu kiến: ' + ep.toFixed(2) + ' cm</text>',
          st > 0 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#7c3aed">• Hệ số nâng: 1 − 1÷n = 1÷3</text>' : '',
          st > 2 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="var(--fg)">• Không phụ thuộc vị trí mắt</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#059669">• Độ nâng ảnh Δd: ' + shift.toFixed(2) + ' cm</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Góc nhìn nhỏ vuông góc</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Độ nâng ảnh: Δd = 3 cm') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Đưa bề dày e tới 9.0 cm</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi bản thủy tinh dày <code>e = 9.0 cm</code> (<code>n = 1.50</code>): ảnh ảo cách mặt trên <code>e\' = 9.0 ÷ 1.50 = 6.0 cm</code> ⇒ Chữ in được nâng lên <code>Δd = 9.0 − 6.0</code> = <b>3 cm</b>!'
          : 'Với bề dày <code>e = ' + e.toFixed(1) + ' cm</code>: chiều sâu biểu kiến còn <code>e\' = ' + ep.toFixed(2) + ' cm</code>, ảnh chữ in dường như nâng cao lên <code>Δd = ' + shift.toFixed(2) + ' cm</code>.';
        return { valText: 'e = ' + e.toFixed(1) + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 219-3: Hệ hai thấu kính mỏng ghép sát đồng trục (f1 = +20 cm, f2 = -60 cm) */
  window.VARIANT_STAGE_CAPTIONS['219-3'] = {
    title: 'Hệ Hai Thấu Kính Mỏng Hội Tụ Và Phân Kỳ Ghép Sát Đồng Trục',
    guide: 'Kéo thanh trượt khoảng cách vật <code>d</code> trước hệ thấu kính ghép sát (<code>D₁ = +5.00 dp</code> và <code>D₂ = −1.67 dp</code>) để xác định vị trí màn hứng ảnh thật rõ nét.',
    caps: [
      '🖼️ <b>Bước 0/4 (Ghép sát đồng trục hai thấu kính):</b> Một thấu kính hội tụ mỏng độ tụ <code>D₁ = +5.00 dp</code> (<code>+0.20 m</code>) được ghép sát đồng trục với thấu kính phân kỳ mỏng <code>D₂ = −5÷3 dp</code> (<code>−0.60 m</code>).',
      '👣 <b>Bước 1/4 (Định lý cộng độ tụ hệ ghép sát):</b> Khi hai thấu kính mỏng ghép sát chung quang tâm, độ tụ tương đương bằng tổng đại số: <code>1 ÷ f = 1 ÷ f₁ + 1 ÷ f₂ = 1÷20.0 − 1÷60.0 = 2÷60.0</code>.',
      '🔎 <b>Bước 2/4 (Tiêu cự tương đương của hệ hội tụ):</b> Nghịch đảo độ tụ cho tiêu cự tương đương dương <code>f = +30.0 cm</code> — cả hệ hoạt động như một thấu kính hội tụ duy nhất tiêu cự <code>30.0 cm</code>!',
      '📐 <b>Bước 3/4 (Áp dụng công thức thấu kính tương đương):</b> Với vật thật đặt cách hệ khoảng <code>d</code>, vị trí màn hứng ảnh thật được xác định bởi <code>d\' = (d · f) ÷ (d − f) = 30d ÷ (d − 30)</code>.',
      '🎯 <b>Bước 4/4 (Điểm đối xứng 2f – 2f):</b> Khi đặt vật tại <code>d = 2f = 60.0 cm</code>, ảnh thật cao bằng vật hiện rõ nét trên màn đặt cách hệ đúng <code>d\'</code> = <b>60 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['219-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔦 Khoảng cách từ vật sáng tới hệ ghép <code>d</code>:',
      min: 40.0, max: 75.0, step: 2.5, initVal: 45.0,
      stageValues: [45.0, 47.5, 50.0, 55.0, 60.0],
      render: function (d, st) {
        var f = 30.0;
        var dp = (d * f) / (d - f);
        var kMag = dp / d;
        var xL = 150, yAx = 138, sc = 1.15;
        var xObj = xL - d * sc;
        var xImg = clamp(xL + dp * sc, 192, 266);
        var hObj = 20;
        var hImg = clamp(hObj * kMag, 12, 42);
        var xF1 = xL - f * sc, xF2 = xL + f * sc;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Hệ Thấu Kính Ghép Sát Đồng Trục (L₁ + L₂)</text>',
          '<text x="74" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Vật sáng AB</text>',
          '<text x="150" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Ghép L₁∥L₂</text>',
          '<text x="232" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Màn ảnh A\'B\'</text>',
          '<line x1="30" y1="' + yAx + '" x2="274" y2="' + yAx + '" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>',
          '<line x1="147" y1="86" x2="147" y2="190" stroke="#0284c7" stroke-width="2.4" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)"/>',
          '<line x1="153" y1="88" x2="153" y2="188" stroke="#7c3aed" stroke-width="2.2"/>',
          '<polyline points="149,84 153,90 157,84" fill="none" stroke="#7c3aed" stroke-width="1.8"/>',
          '<polyline points="149,192 153,186 157,192" fill="none" stroke="#7c3aed" stroke-width="1.8"/>',
          '<circle cx="' + xF1.toFixed(1) + '" cy="' + yAx + '" r="3.2" fill="#d97706"/>',
          '<circle cx="' + xF2.toFixed(1) + '" cy="' + yAx + '" r="3.2" fill="#d97706"/>',
          '<line x1="' + xObj.toFixed(1) + '" y1="' + yAx + '" x2="' + xObj.toFixed(1) + '" y2="' + (yAx - hObj) + '" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>',
          '<line x1="' + xImg.toFixed(1) + '" y1="92" x2="' + xImg.toFixed(1) + '" y2="188" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="2 2"/>',
          '<line x1="' + xImg.toFixed(1) + '" y1="' + yAx + '" x2="' + xImg.toFixed(1) + '" y2="' + (yAx + hImg).toFixed(1) + '" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>',
          '<polyline points="' + xObj.toFixed(1) + ',' + (yAx - hObj) + ' ' + xL + ',' + (yAx - hObj) + ' ' + xImg.toFixed(1) + ',' + (yAx + hImg).toFixed(1) + '" fill="none" stroke="#d97706" stroke-width="1.7"/>',
          '<line x1="' + xObj.toFixed(1) + '" y1="' + (yAx - hObj) + '" x2="' + xImg.toFixed(1) + '" y2="' + (yAx + hImg).toFixed(1) + '" stroke="#0284c7" stroke-width="1.7"/>',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Độ tụ ghép: D = +5.00 − 1.67 = +3.33 dp</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">1 ÷ f = 1÷f₁ + 1÷f₂ ⇒ d\' = d · f ÷ (d − f)</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Quang Hệ Thấu Kính Ghép</text>',
          st === 0 ? '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#0284c7">• L₁ hội tụ: +0.20 m (+5 dp)</text>' : '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#0284c7">• Kính hội tụ: f₁ = +20.0 cm</text>',
          st === 0 ? '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#7c3aed">• L₂ phân kỳ: −0.60 m</text>' : '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#7c3aed">• Kính phân kỳ: f₂ = −60 cm</text>',
          st > 0 ? '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#d97706">• Tiêu cự ghép: f = +30.0 cm</text>' : '',
          '<text x="304" y="123" font-size="9.3" font-weight="700" fill="#dc2626">• Vị trí vật: d = ' + d.toFixed(1) + ' cm</text>',
          '<text x="304" y="144" font-size="9.3" font-weight="700" fill="var(--fg)">• Độ phóng đại: k = ' + kMag.toFixed(2) + '×</text>',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#059669">• Vị trí màn d\': ' + dp.toFixed(1) + ' cm</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Ảnh thật ngược chiều vật</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Vị trí màn: d\' = 60 cm') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Đưa vật ra mốc đối xứng 2f</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Hệ ghép có <code>f = +30.0 cm</code>; khi đặt vật tại <code>d = 60.0 cm = 2f</code> thì cấu hình đối xứng <code>2f – 2f</code> cho ảnh thật hiện rõ trên màn cách hệ <code>d\'</code> = <b>60 cm</b>!'
          : 'Ở vị trí vật <code>d = ' + d.toFixed(1) + ' cm</code> trước hệ ghép (<code>D = +3.33 dp</code>): ảnh thật cao gấp <code>' + kMag.toFixed(2) + '</code> lần vật, hứng trên màn tại <code>d\' = ' + dp.toFixed(1) + ' cm</code>.';
        return { valText: 'd = ' + d.toFixed(1) + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 219-4: Dịch chuyển vật thêm Δd = 8.0 cm làm ảnh thật giảm từ k1 = 3 về k2 = 1 */
  window.VARIANT_STAGE_CAPTIONS['219-4'] = {
    title: 'Phép Dời Vật Hai Trạng Thái Độ Phóng Đại (k₁ = 3 → k₂ = 1) Tìm Tiêu Cự',
    guide: 'Kéo thanh trượt độ dịch chuyển vật ra xa thấu kính <code>Δd</code> (giữ tỉ số ảnh thật giảm từ <code>k₁ = 3.0</code> về <code>k₂ = 1.0</code>) để suy ra tiêu cự <code>f</code>.',
    caps: [
      '🖼️ <b>Bước 0/4 (Hai lần hứng ảnh thật trên màn):</b> Ban đầu vật ở vị trí <code>d₁</code> cho ảnh thật ngược chiều cao gấp <code>k₁ = 3.0</code> lần vật; khi lùi vật ra xa thêm <code>Δd</code> tới <code>d₂</code> thì ảnh thật mới cao bằng vật (<code>k₂ = 1.0</code>).',
      '👣 <b>Bước 1/4 (Biểu diễn khoảng cách vật theo độ phóng đại):</b> Với ảnh thật qua thấu kính hội tụ, độ lớn số phóng đại là <code>k = f ÷ (d − f) ⇒ d = f · (1 + 1 ÷ k)</code>.',
      '🔎 <b>Bước 2/4 (Tính tọa độ hai vị trí theo tiêu cự f):</b> Thay <code>k₁ = 3.0</code> được <code>d₁ = f · (1 + 1÷3) = (4÷3) f</code>; thay <code>k₂ = 1.0</code> được điểm đối xứng quen thuộc <code>d₂ = 2 f</code>.',
      '📐 <b>Bước 3/4 (Khử ẩn tọa độ bằng hiệu độ dời Δd):</b> Lấy hiệu hai vị trí vật: <code>Δd = d₂ − d₁ = 2f − (4÷3)f = (2÷3)f</code>, suy ra công thức trực tiếp <code>f = 1.5 · Δd</code>!',
      '🎯 <b>Bước 4/4 (Chốt tiêu cự thấu kính hội tụ):</b> Với độ dịch chuyển thực nghiệm <code>Δd = 8.0 cm</code>, tiêu cự thấu kính là <code>f = 1.5 × 8.0</code> = <b>12 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['219-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '↔️ Độ lùi vật ra xa thấu kính <code>Δd</code>:',
      min: 4.0, max: 10.0, step: 0.5, initVal: 5.0,
      stageValues: [5.0, 6.0, 6.5, 7.5, 8.0],
      render: function (dd, st) {
        var f = 1.5 * dd;
        var d1 = 2.0 * dd;
        var d2 = 3.0 * dd;
        var dp1 = 6.0 * dd;
        var dp2 = 3.0 * dd;
        var xL = 132, yAx = 136;
        var x1 = 98;
        var x2 = clamp(98 - dd * 4.2, 52, 84);
        var xp2 = 192;
        var xp1 = 256;

        var svgBody = [
          '<rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Dịch Vật Δd: Ảnh Thật Từ k₁ = 3 Về k₂ = 1</text>',
          '<text x="76" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Vật d₂ ← d₁</text>',
          '<text x="214" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Ảnh k₂=1 và k₁=3</text>',
          '<line x1="30" y1="' + yAx + '" x2="274" y2="' + yAx + '" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>',
          '<line x1="' + xL + '" y1="84" x2="' + xL + '" y2="188" stroke="#0284c7" stroke-width="2.5" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)"/>',
          '<circle cx="106" cy="' + yAx + '" r="3.0" fill="#d97706"/>',
          '<circle cx="158" cy="' + yAx + '" r="3.0" fill="#d97706"/>',
          '<line x1="' + x1 + '" y1="' + yAx + '" x2="' + x1 + '" y2="' + (yAx - 14) + '" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>',
          '<line x1="' + xp1 + '" y1="' + yAx + '" x2="' + xp1 + '" y2="' + (yAx + 42) + '" stroke="#d97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>',
          '<line x1="' + x2.toFixed(1) + '" y1="' + yAx + '" x2="' + x2.toFixed(1) + '" y2="' + (yAx - 14) + '" stroke="#dc2626" stroke-width="2.3" marker-end="url(#arr-red)"/>',
          '<line x1="' + xp2 + '" y1="' + yAx + '" x2="' + xp2 + '" y2="' + (yAx + 14) + '" stroke="#059669" stroke-width="2.3" marker-end="url(#arr-green)"/>',
          '<line x1="' + x1 + '" y1="154" x2="' + x2.toFixed(1) + '" y2="154" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-violet)"/>',
          '<polyline points="' + x2.toFixed(1) + ',' + (yAx - 14) + ' ' + xL + ',' + (yAx - 14) + ' ' + xp2 + ',' + (yAx + 14) + '" fill="none" stroke="#059669" stroke-width="1.6"/>',
          st > 1 ? '<line x1="' + x1 + '" y1="' + (yAx - 14) + '" x2="' + xp1 + '" y2="' + (yAx + 42) + '" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3 2"/>' : '',
          '<text x="152" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Hiệu tọa độ vật: d₂ − d₁ = 2f − (4÷3)f = (2÷3)f</text>',
          '<text x="152" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Tiêu cự: f = 1.5 × Δd</text>',

          '<rect x="294" y="18" width="208" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<text x="398" y="38" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Giải Tích Độ Phóng Đại</text>',
          '<text x="304" y="60" font-size="9.3" font-weight="700" fill="#d97706">• Lần 1 (k₁=3): d₁ = ' + d1.toFixed(1) + ' cm</text>',
          '<text x="304" y="81" font-size="9.3" font-weight="700" fill="#059669">• Lần 2 (k₂=1): d₂ = ' + d2.toFixed(1) + ' cm</text>',
          '<text x="304" y="102" font-size="9.3" font-weight="700" fill="#7c3aed">• Độ dời vật: Δd = ' + dd.toFixed(1) + ' cm</text>',
          st > 0 ? '<text x="304" y="123" font-size="9.3" font-weight="700" fill="var(--fg)">• Màn 1: d\'₁ = ' + dp1.toFixed(1) + ' cm</text>' : '',
          st > 1 ? '<text x="304" y="144" font-size="9.3" font-weight="700" fill="var(--fg)">• Màn 2: d\'₂ = ' + dp2.toFixed(1) + ' cm</text>' : '',
          '<text x="304" y="165" font-size="9.4" font-weight="800" fill="#0284c7">• Tiêu cự suy ra: ' + f.toFixed(1) + ' cm</text>',
          '<text x="304" y="186" font-size="9.3" font-weight="700" fill="var(--muted)">• Δd = (2 ÷ 3) · f</text>',
          st === 4 ? badgeStage4(302, 214, 192, 'Tiêu cự kính: f = 12 cm') : '<text x="304" y="207" font-size="9.2" font-weight="700" fill="var(--muted)">• Kéo Δd tới 8.0 cm</text>'
        ].join('\n');

        var readoutHtml = st === 4
          ? 'Khi dịch vật thêm <code>Δd = 8.0 cm</code> làm ảnh thật giảm từ <code>k₁ = 3</code> (<code>d₁ = 16 cm</code>) về <code>k₂ = 1</code> (<code>d₂ = 24 cm</code>): <code>(2÷3)f = 8.0 cm</code> ⇒ Tiêu cự <code>f</code> = <b>12 cm</b>!'
          : 'Ứng với độ lùi vật <code>Δd = ' + dd.toFixed(1) + ' cm</code> (<code>d₁ = ' + d1.toFixed(1) + ' cm → d₂ = ' + d2.toFixed(1) + ' cm</code>): tiêu cự thấu kính thỏa điều kiện là <code>f = ' + f.toFixed(1) + ' cm</code>.';
        return { valText: 'Δd = ' + dd.toFixed(1) + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };
})();
