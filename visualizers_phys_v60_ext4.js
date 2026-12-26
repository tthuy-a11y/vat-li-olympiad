/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — PHÒNG THÍ NGHIỆM ẢO TƯƠNG TÁC MỞ RỘNG (PHẦN 4)
   5 Chuyên Đề Nâng Cao: 312 (Quang sóng) & 409, 410, 411, 412 (Cấp độ 4)
   20 Phòng Thí Nghiệm Vật Lí SVG 5 Bước = 100 Trạng Thái (Anti-Spoiler Stage 0)
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function n1(v) {
    return Number(v).toFixed(1);
  }

  function svgDefs() {
    return '<defs>' +
      '<marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/></marker>' +
      '<marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/></marker>' +
      '<marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/></marker>' +
      '<marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/></marker>' +
      '<marker id="arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed"/></marker>' +
      '</defs>';
  }

  function txt(x, y, sz, fw, fill, anchor, body) {
    var cx = n1(clamp(x, 20, 500));
    var cy = n1(clamp(y, 20, 264));
    var fs = n1(Math.max(9.2, sz));
    var anc = anchor ? ' text-anchor="' + anchor + '"' : '';
    return '<text x="' + cx + '" y="' + cy + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '"' + anc + '>' + body + '</text>';
  }

  function bx(x, y, w, h, rx, fill, stroke, sw) {
    return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="' + n1(rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  function ln(x1, y1, x2, y2, stroke, sw, dash, mEnd) {
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + (mEnd ? ' marker-end="url(#' + mEnd + ')"' : '') + '/>';
  }

  function ci(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + n1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }

  function badgeStage4(x, y, w, label) {
    return '<g>' + bx(x, y, w, 26, 7, 'var(--card)', '#10b981', 2.2) +
      txt(x + w / 2, y + 17, 10.8, 800, '#059669', 'middle', label) + '</g>';
  }

  function pillNote(x, y, w, label, color) {
    var col = color || '#0284c7';
    return '<g>' + bx(x, y, w, 22, 6, 'var(--card-alt)', col, 1.3) +
      txt(x + w / 2, y + 14.8, 9.5, 700, col, 'middle', label) + '</g>';
  }

  function bFieldCross(cx, cy, r) {
    var rad = r || 7;
    var d = rad * 0.56;
    return '<g>' + ci(cx, cy, rad, 'none', 'rgba(2,132,199,0.42)', 1.1) +
      ln(cx - d, cy - d, cx + d, cy + d, '#0284c7', 1.2) +
      ln(cx + d, cy - d, cx - d, cy + d, '#0284c7', 1.2) + '</g>';
  }

  function mountInteractiveLab(mountEl, opts) {
    mountEl.innerHTML =
      '<div class="viz-svg-wrap"><svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="' + (opts.aria || 'Thí nghiệm Vật lí ảo') + '"></svg></div>' +
      '<div class="viz-controls">' +
        '<div class="ctrl-row"><span>' + opts.sliderLabel + '</span><strong id="phys-ctrl-val" class="readout-mono"></strong></div>' +
        '<input type="range" id="phys-ctrl-slider" class="ctrl-slider" min="' + opts.min + '" max="' + opts.max + '" step="' + opts.step + '" value="' + opts.initVal + '" />' +
        '<div class="readout-box" id="phys-readout"></div>' +
      '</div>';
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
     CHUYÊN ĐỀ 312 — BẢN MỎNG CHỐNG PHẢN XẠ, VÂN NEWTON, CÁCH TỬ & MALUS
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_312_thinfilm_grating = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Ánh sáng <code>λ = 552 nm</code> chiếu vuông góc vào màng mỏng <code>MgF₂ (n = 1.38)</code> phủ trên kính <code>(n_k = 1.52)</code>. Kéo bề dày <code>d</code> để xem giao thoa hai tia phản xạ!',
    '👣 <b>Bước 1/4 (Đảo pha phản xạ):</b> Cả hai mặt phân cách <code>1 → 1.38</code> và <code>1.38 → 1.52</code> đều phản xạ từ môi trường chiết quang kém sang hơn nên cùng nhảy pha <code>+π</code> (tự triệt tiêu).',
    '🔎 <b>Bước 2/4 (Bước sóng trong màng):</b> Trong màng <code>MgF₂</code>, bước sóng nén còn <code>λ_m = λ ÷ n = 552 ÷ 1.38 = 400 nm</code>.',
    '📐 <b>Bước 3/4 (Điều kiện triệt tiêu):</b> Để hai tia phản xạ ngược pha <code>Δφ = π</code> với bề dày nhỏ nhất (<code>k = 0</code>), hiệu đường đi <code>2d = λ_m ÷ 2</code> hay <code>d_min = λ_m ÷ 4</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Hai sóng phản xạ khử nhau hoàn toàn khi bề dày tối thiểu của lớp phủ <code>MgF₂</code> bằng <b>100 nm</b>!'
  ];

  window.VIZ_REGISTRY.phys_312_thinfilm_grating = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔬 Bề dày màng phủ <code>d</code>:',
      min: 20, max: 200, step: 5, initVal: 40,
      stageValues: [40, 60, 80, 140, 100],
      render: function (d, st) {
        var hF = 28 + d * 0.24;
        var yTop = 88;
        var yBot = yTop + hF;
        var reflPct = Math.pow(Math.cos(Math.PI * d / 200), 2) * 100;
        var pts = [];
        for (var dv = 20; !(dv > 200); dv += 5) {
          var px = 286 + ((dv - 20) / 180) * 200;
          var py = 210 - Math.pow(Math.cos(Math.PI * dv / 200), 2) * 98;
          pts.push(n1(px) + ',' + n1(py));
        }
        var curX = 286 + ((d - 20) / 180) * 200;
        var curY = 210 - (reflPct / 100) * 98;

        var topCard = '';
        if (st === 1) topCard = pillNote(268, 42, 226, 'Hai mặt cùng nhảy pha +π ⇒ Δφ_px = 0', '#0284c7');
        if (st === 2) topCard = pillNote(268, 42, 226, 'λ_m = 552 ÷ 1.38 = 400 nm', '#d97706');
        if (st === 3) topCard = pillNote(268, 42, 226, 'Cực tiểu k = 0: d_min = λ_m ÷ 4', '#7c3aed');
        if (st === 4) topCard = badgeStage4(268, 40, 226, 'Bề dày tối thiểu: 100 nm');

        var svgBody =
          bx(18, 16, 236, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(28, 34, 9.6, 800, '#0284c7', '', 'Không khí (n₀ = 1) • λ = 552 nm') +
          txt(28, 56, 9.3, 700, 'var(--muted)', '', 'Tia tới vuông góc & 2 tia phản xạ r₁, r₂') +
          bx(24, yTop, 224, hF, 0, 'rgba(2,132,199,0.20)', '#0284c7', 1.6) +
          bx(24, yBot, 224, 254 - yBot, 0, 'rgba(124,58,237,0.14)', '#7c3aed', 1.5) +
          ln(82, 62, 82, yTop, '#d97706', 2.4, '', 'arr-amber') +
          ln(82, yTop, 118, 64, '#0284c7', 2.0, '', 'arr-blue') +
          ln(82, yTop, 118, yBot, '#d97706', 2.0) +
          ln(118, yBot, 164, 64, '#059669', 2.0, st === 4 ? '4 3' : '', 'arr-green') +
          txt(136, yTop + hF * 0.62, 9.5, 800, '#0284c7', 'middle', 'MgF₂ (n = 1.38, d = ' + d + ' nm)') +
          txt(136, 214, 9.5, 800, '#7c3aed', 'middle', 'Thấu kính thủy tinh (n_k = 1.52)') +
          (!(st < 1) ? txt(136, 244, 9.3, 700, '#059669', 'middle', 'Đảo pha +π ở cả 2 mặt tự khử nhau') : '') +

          bx(262, 16, 240, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(382, 34, 9.7, 800, 'var(--fg)', 'middle', 'Cường độ giao thoa phản xạ theo d') +
          topCard +
          txt(382, 84, 9.4, 700, 'var(--muted)', 'middle', 'Quang lộ 2nd = ' + n1(2 * 1.38 * d) + ' nm') +
          ln(286, 104, 286, 210, 'var(--fg)', 1.4) +
          ln(286, 210, 488, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          ci(curX, curY, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.6) +
          [20, 80, 140, 200].map(function (tv) {
            var tx = 286 + ((tv - 20) / 180) * 200;
            return txt(tx, 228, 9.2, 700, 'var(--muted)', 'middle', String(tv));
          }).join('') +
          (st === 4 ? ln(curX, 106, curX, 210, '#10b981', 1.6, '4 3') + txt(382, 252, 9.5, 800, '#059669', 'middle', 'Khử phản xạ cực tiểu tại d = 100 nm') : txt(382, 252, 9.3, 700, 'var(--muted)', 'middle', 'Trục ngang: bề dày màng d (nm)'));

        var readoutHtml = st === 4
          ? 'Tại <code>d = 100 nm</code> (<code>d = λ_m ÷ 4</code>): quang lộ <code>2nd = 276 nm = λ ÷ 2</code>, hai sóng phản xạ ngược pha triệt tiêu hoàn toàn ⇒ đáp số <b>100 nm</b>.'
          : 'Với <code>d = ' + d + ' nm</code>: hiệu quang lộ <code>2nd = ' + n1(2 * 1.38 * d) + ' nm</code>, hệ số giao thoa phản xạ <code>cos²(2πnd ÷ λ) = ' + n1(reflPct) + '%</code>.';
        return { valText: d + ' nm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 312-2: Vân tròn Newton */
  window.VARIANT_STAGE_CAPTIONS['312-2'] = {
    title: 'Hệ Vân Tròn Newton Phản Xạ (R = 2.25 m, λ = 640 nm)',
    guide: 'Kéo bán kính đầu dò <code>r</code> từ tâm tiếp xúc để quan sát các vòng vân tối – sáng đồng tâm và bề dày lớp nêm không khí <code>e(r)</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thấu kính phẳng–lồi <code>R = 2.25 m</code> đặt trên bản thủy tinh phẳng chiếu sáng <code>λ = 640 nm</code> tạo hệ vân tròn đồng tâm.',
      '👣 <b>Bước 1/4:</b> Xấp xỉ mặt cầu gần tâm cho bề dày nêm không khí <code>e ≈ r² ÷ (2R)</code>; tia phản xạ ở đáy kính nhảy pha thêm <code>λ ÷ 2</code>.',
      '🔎 <b>Bước 2/4:</b> Tính tích số đặc trưng <code>R × λ = 2.25 m × (6.40 × 10⁻⁷ m) = 1.44 × 10⁻⁶ m² = 1.44 mm²</code>.',
      '📐 <b>Bước 3/4:</b> Điều kiện vân tối phản xạ thứ <code>k</code> (ngoài điểm tối tâm <code>k = 0</code>): <code>2e = kλ ⇒ r_k = √(k R λ)</code>.',
      '🎯 <b>Bước 4/4:</b> Tại vân tối thứ <code>k = 4</code>: <code>r₄ = √(4 × 1.44) = √5.76</code> cho bán kính chính xác <b>2.4 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['312-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Bán kính đầu dò <code>r</code>:',
      min: 0.8, max: 2.8, step: 0.1, initVal: 1.2,
      stageValues: [1.2, 1.7, 2.0, 2.2, 2.4],
      render: function (r, st) {
        var ord = (r * r) / 1.44;
        var eNm = ord * 320;
        var pr = r * 28;
        var rings = [1, 2, 3, 4, 5].map(function (k) {
          var rk = 1.2 * Math.pow(k, 0.5) * 28;
          var hi = (st === 4 && k === 4);
          return ci(128, 144, rk, 'none', hi ? '#10b981' : 'rgba(2,132,199,0.55)', hi ? 2.6 : 1.7);
        }).join('');

        var card = '';
        if (st === 1) card = pillNote(256, 42, 236, 'Nêm khí: e = r² ÷ (2R) • Đảo pha λ ÷ 2', '#0284c7');
        if (st === 2) card = pillNote(256, 42, 236, 'Tích chuẩn: R × λ = 1.44 mm²', '#d97706');
        if (st === 3) card = pillNote(256, 42, 236, 'Vân tối bậc k: r_k = √(k × 1.44) mm', '#7c3aed');
        if (st === 4) card = badgeStage4(256, 40, 236, 'Vân tối k = 4: r₄ = 2.4 mm');

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.6, 800, 'var(--fg)', 'middle', 'Ảnh giao thoa vân tròn Newton') +
          ci(128, 144, 84, 'rgba(15,23,42,0.08)', 'var(--border)', 1.2) +
          rings + ci(128, 144, 4.5, '#0f172a', '#0284c7', 1.4) +
          ln(128, 144, 128 + pr, 144, st === 4 ? '#10b981' : '#dc2626', 2.2, '', st === 4 ? 'arr-green' : 'arr-red') +
          txt(128, 250, 9.4, 800, st === 4 ? '#059669' : '#dc2626', 'middle', 'Đầu dò r = ' + r.toFixed(2) + ' mm') +

          bx(248, 16, 254, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(375, 34, 9.6, 800, 'var(--fg)', 'middle', 'Mặt cắt thấu kính R = 2.25 m') +
          card +
          txt(375, 84, 9.4, 700, '#0284c7', 'middle', 'Độ dày nêm khí e = ' + eNm.toFixed(0) + ' nm') +
          bx(268, 178, 214, 20, 3, 'rgba(124,58,237,0.16)', '#7c3aed', 1.5) +
          '<path d="M 272 132 Q 375 224 478 132 L 478 116 L 272 116 Z" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.7"/>' +
          ln(375, 178, 375 + r * 34, 178, '#dc2626', 1.8) +
          txt(375, 222, 9.4, 700, 'var(--fg)', 'middle', 'Tỉ số bậc r² ÷ (Rλ) = ' + ord.toFixed(2)) +
          txt(375, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Chốt k = 4 ⇒ r₄ = 2.4 mm' : 'Vân tối xuất hiện khi r² ÷ (Rλ) nguyên');

        var readoutHtml = st === 4
          ? 'Tại <code>k = 4</code>: <code>r₄ = √(4 × 2.25 × 640 × 10⁻⁹) m = 2.40 × 10⁻³ m</code> ⇒ bán kính vân tối thứ 4 bằng <b>2.4 mm</b>.'
          : 'Tại <code>r = ' + r.toFixed(2) + ' mm</code>: bề dày lớp không khí <code>e = ' + eNm.toFixed(0) + ' nm</code>, tỉ số bậc giao thoa <code>r² ÷ (Rλ) = ' + ord.toFixed(2) + '</code>.';
        return { valText: r.toFixed(2) + ' mm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 312-3: Cách tử nhiễu xạ 500 khe/mm */
  window.VARIANT_STAGE_CAPTIONS['312-3'] = {
    title: 'Cách Tử Nhiễu Xạ Truyền Qua (500 khe/mm, λ = 540 nm)',
    guide: 'Kéo góc mở cảm biến <code>±θ_quét</code> từ <code>10°</code> tới toàn bán cầu <code>90°</code> để đếm tất cả các bậc cực đại nhiễu xạ chính.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chùm đơn sắc <code>λ = 540 nm</code> chiếu vuông góc qua cách tử <code>500 khe/mm</code>. Mở rộng góc quét <code>±θ_quét</code> để dò các tia nhiễu xạ!',
      '👣 <b>Bước 1/4:</b> Chu kỳ cách tử là khoảng cách giữa hai khe kế tiếp: <code>d = 1 mm ÷ 500 = 2.00 μm = 2000 nm</code>.',
      '🔎 <b>Bước 2/4:</b> Phương trình cực đại chính: <code>d sin θ_k = kλ ⇒ sin θ_k = k × (540 ÷ 2000) = 0.27 k</code>.',
      '📐 <b>Bước 3/4:</b> Điều kiện hình học <code>|sin θ_k| ≤ 1 ⇒ |k| ≤ 2000 ÷ 540 = 3.70</code> (bậc <code>|k| = 4</code> đòi hỏi <code>sin θ = 1.08</code> bị cấm!).',
      '🎯 <b>Bước 4/4:</b> Quét trọn bán cầu <code>±90°</code> thu được các bậc nguyên <code>k ∈ {−3, −2, −1, 0, +1, +2, +3}</code> gồm đúng <b>7</b> vạch sáng!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['312-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Góc mở màn dò <code>±θ_quét</code>:',
      min: 10, max: 90, step: 2, initVal: 24,
      stageValues: [24, 36, 46, 52, 90],
      render: function (thMax, st) {
        var orders = [-3, -2, -1, 0, 1, 2, 3];
        var cnt = 0;
        var rays = orders.map(function (k) {
          var ang = Math.asin(0.27 * k) * 180 / Math.PI;
          var vis = !(Math.abs(ang) > thMax);
          if (vis) cnt += 1;
          var rad = ang * Math.PI / 180;
          var ex = 94 + 136 * Math.cos(rad);
          var ey = 148 - 112 * Math.sin(rad);
          return ln(94, 148, ex, ey, vis ? (st === 4 ? '#059669' : '#0284c7') : 'rgba(148,163,184,0.28)', vis ? 2.3 : 1.1, vis ? '' : '3 3') +
            (vis ? ci(ex, ey, 4.2, st === 4 ? '#10b981' : '#d97706', '#ffffff', 1.3) : '');
        }).join('');

        var card = '';
        if (st === 1) card = pillNote(260, 42, 232, 'Chu kỳ: d = 1 mm ÷ 500 = 2000 nm', '#0284c7');
        if (st === 2) card = pillNote(260, 42, 232, 'sin θ_k = kλ ÷ d = 0.27 × k', '#d97706');
        if (st === 3) card = pillNote(260, 42, 232, '|sin θ| ≤ 1 ⇒ |k| ≤ 3.70 ⇒ k_max = 3', '#7c3aed');
        if (st === 4) card = badgeStage4(260, 40, 232, 'Tổng số cực đại chính: 7');

        var svgBody =
          bx(18, 16, 228, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(132, 34, 9.6, 800, 'var(--fg)', 'middle', 'Phổ nhiễu xạ sau cách tử') +
          ln(26, 148, 90, 148, '#059669', 2.8, '', 'arr-green') +
          ln(94, 72, 94, 224, 'var(--fg)', 3.2, '4 3') +
          '<path d="M 94 36 A 136 112 0 0 1 94 260" fill="none" stroke="var(--border)" stroke-width="1.6"/>' +
          rays +
          txt(132, 250, 9.4, 800, st === 4 ? '#059669' : '#0284c7', 'middle', 'Trong ±' + thMax + '°: thu được ' + cnt + ' vạch') +

          bx(254, 16, 248, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(378, 34, 9.6, 800, 'var(--fg)', 'middle', 'Bảng góc lệch các bậc nhiễu xạ') +
          card +
          txt(378, 90, 9.4, 700, 'var(--fg)', 'middle', 'k = 0: θ₀ = 0.00° (cực đại trung tâm)') +
          txt(378, 118, 9.4, 700, 'var(--fg)', 'middle', !(st < 2) ? 'k = ±1: sin θ₁ = ±0.27 ⇒ ±15.66°' : 'k = ±1: cặp vạch bậc nhất tại ±15.66°') +
          txt(378, 146, 9.4, 700, !(thMax < 33) ? '#0284c7' : 'var(--muted)', 'middle', 'k = ±2: sin θ₂ = ±0.54 ⇒ ±32.68°') +
          txt(378, 174, 9.4, 700, !(thMax < 55) ? '#059669' : 'var(--muted)', 'middle', !(st < 3) ? 'k = ±3: sin θ₃ = ±0.81 ⇒ ±54.10°' : 'Quét góc lớn hơn để tìm bậc ngoài') +
          (!(st < 3) ? txt(378, 204, 9.3, 700, '#dc2626', 'middle', 'k = ±4: |sin θ| = 1.08 > 1 (không tồn tại)') : '') +
          txt(378, 248, 9.5, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tổng 2 × 3 + 1 = 7 vạch cực đại!' : 'Góc quét hiện tại: ±' + thMax + '°');

        var readoutHtml = st === 4
          ? 'Toàn bộ bán cầu sau cách tử (<code>±90°</code>) có <code>k = −3, −2, −1, 0, +1, +2, +3</code> ⇒ quan sát được tối đa <b>7</b> vạch cực đại nhiễu xạ chính.'
          : 'Trong cửa sổ quét <code>±' + thMax + '°</code>: cảm biến ghi nhận <code>' + cnt + ' vạch</code> cực đại nhiễu xạ (<code>λ = 540 nm</code>, <code>N₀ = 500 khe/mm</code>).';
        return { valText: '±' + thMax + '°', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 312-4: Hệ 3 kính phân cực Malus */
  window.VARIANT_STAGE_CAPTIONS['312-4'] = {
    title: 'Hệ Ba Bản Kính Phân Cực Phẳng Malus (P₁ ⊥ P₃, I₀ = 64 W/m²)',
    guide: 'Xoay góc quang trục <code>θ</code> của bản phân cực giữa <code>P₂</code> để thấy cách tấm kính chèn giữa "mở khóa" ánh sáng qua cặp kính bắt chéo vuông góc.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chùm sáng tự nhiên <code>I₀ = 64.0 W/m²</code> chiếu qua 3 kính phân cực <code>P₁ (0°)</code>, <code>P₂ (θ)</code> và <code>P₃ (90°)</code>.',
      '👣 <b>Bước 1/4:</b> Ánh sáng tự nhiên đi qua kính phân cực đầu <code>P₁</code> giảm đúng một nửa cường độ: <code>I₁ = I₀ ÷ 2 = 32.0 W/m²</code>.',
      '🔎 <b>Bước 2/4:</b> Qua bản giữa <code>P₂</code> lệch góc <code>θ</code> so với <code>P₁</code>, định luật Malus cho <code>I₂ = I₁ cos²θ</code>.',
      '📐 <b>Bước 3/4:</b> Vì <code>P₃</code> tại <code>90°</code> hợp với <code>P₂</code> góc <code>(90° − θ)</code>, cường độ ló là <code>I₃ = I₂ cos²(90° − θ) = I₁ cos²θ sin²θ</code>.',
      '🎯 <b>Bước 4/4:</b> Tại <code>θ = 45°</code>: <code>I₂ = 16.0 W/m²</code> và <code>I₃ = 16.0 × cos²45°</code> đạt cực đại bằng <b>8 W/m²</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['312-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔄 Góc xoay kính giữa <code>P₂ (θ)</code>:',
      min: 0, max: 90, step: 5, initVal: 15,
      stageValues: [15, 20, 30, 35, 45],
      render: function (th, st) {
        var rad = th * Math.PI / 180;
        var i1 = 32.0;
        var i2 = i1 * Math.pow(Math.cos(rad), 2);
        var i3 = i2 * Math.pow(Math.sin(rad), 2);
        var dx2 = 24 * Math.sin(rad);
        var dy2 = 24 * Math.cos(rad);

        var card = '';
        if (st === 1) card = pillNote(250, 42, 244, 'Sau P₁: I₁ = I₀ ÷ 2 = 32.0 W/m²', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 244, 'Malus tại P₂: I₂ = 32 cos²θ = ' + n1(i2) + ' W/m²', '#d97706');
        if (st === 3) card = pillNote(250, 42, 244, 'Malus tại P₃: I₃ = I₂ cos²(90° − θ)', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 244, 'Cường độ ló: I₃ = 8 W/m²');

        var svgBody =
          bx(18, 16, 484, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(30, 34, 9.6, 800, 'var(--fg)', '', 'Băng quang học 3 bản phân cực Malus') +
          card +
          ln(54, 142, 148, 142, '#d97706', 7.0) +
          ln(148, 142, 268, 142, '#0284c7', 4.6) +
          ln(268, 142, 388, 142, '#7c3aed', Math.max(1.2, 4.6 * (i2 / 32))) +
          ln(388, 142, 466, 142, '#059669', Math.max(1.0, 6.0 * (i3 / 9))) +
          ci(54, 142, 17, 'rgba(217,119,6,0.20)', '#d97706', 1.8) +
          ci(148, 142, 30, 'rgba(2,132,199,0.14)', '#0284c7', 2.0) +
          ln(148, 116, 148, 168, '#0284c7', 2.2) +
          ci(268, 142, 30, 'rgba(124,58,237,0.14)', '#7c3aed', 2.0) +
          ln(268 - dx2, 142 + dy2, 268 + dx2, 142 - dy2, '#7c3aed', 2.2) +
          ci(388, 142, 30, 'rgba(5,150,105,0.14)', '#059669', 2.0) +
          ln(362, 142, 414, 142, '#059669', 2.2) +
          bx(466, 114, 22, 56, 4, 'var(--card)', st === 4 ? '#10b981' : 'var(--fg)', 1.8) +
          txt(54, 198, 9.3, 800, '#d97706', 'middle', 'I₀ = 64') +
          txt(148, 198, 9.3, 800, '#0284c7', 'middle', 'P₁ (0°)') +
          txt(268, 198, 9.3, 800, '#7c3aed', 'middle', 'P₂ (' + th + '°)') +
          txt(388, 198, 9.3, 800, '#059669', 'middle', 'P₃ (90°)') +
          txt(148, 224, 9.3, 700, 'var(--muted)', 'middle', 'I₁ = 32.0') +
          txt(268, 224, 9.3, 700, 'var(--muted)', 'middle', 'I₂ = ' + n1(i2)) +
          txt(418, 224, 9.5, 800, st === 4 ? '#059669' : 'var(--fg)', 'middle', 'I₃ = ' + n1(i3) + ' W/m²') +
          txt(260, 250, 9.4, 700, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Cực đại truyền qua tại θ = 45°: I₃ = 8 W/m²' : 'Nếu thiếu P₂ (hoặc θ = 0°, 90°) thì I₃ = 0');

        var readoutHtml = st === 4
          ? 'Tại <code>θ = 45°</code>: <code>I₁ = 32.0 W/m²</code>, <code>I₂ = 16.0 W/m²</code> và cường độ ló sau bản <code>P₃</code> đạt đúng <b>8 W/m²</b>.'
          : 'Góc <code>θ = ' + th + '°</code>: <code>I₁ = 32.0 W/m²</code> → <code>I₂ = ' + n1(i2) + ' W/m²</code> → cường độ ló sau <code>P₃</code> là <code>I₃ = ' + n1(i3) + ' W/m²</code>.';
        return { valText: th + '°', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 409 — KHỐI LƯỢNG BIẾN THIÊN (XÍCH RƠI, TÊN LỬA), VÒNG QUAY & CORIOLIS
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_409_varmass_coriolis = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Dây xích mảnh đồng chất (<code>L = 1.20 m, M = 0.80 kg</code>) rơi tự do thẳng đứng xuống mặt đĩa cân. Kéo chiều dài đã rơi <code>x</code> để theo dõi số chỉ của cân!',
    '👣 <b>Bước 1/4 (Tách hai thành phần lực):</b> Đĩa cân chịu đồng thời trọng lượng tĩnh <code>P_đĩa = λgx</code> của đống xích đã nằm yên và xung lực dập tắt động lượng <code>F_va</code> của dòng mắt xích đang đập xuống.',
    '🔎 <b>Bước 2/4 (Thông lượng động lượng):</b> Mắt xích chạm đĩa với tốc độ <code>v = √(2gx)</code>, tốc độ dồn khối lượng <code>dm/dt = λv</code> sinh lực va chạm <code>F_va = v(dm/dt) = λv² = 2λgx</code>.',
    '📐 <b>Bước 3/4 (Quy luật gấp 3 trọng lượng):</b> Tổng áp lực lên cân là <code>N(x) = λgx + 2λgx = 3λgx</code> với mật độ dài <code>λ = 0.80 ÷ 1.20 = 2/3 kg/m</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Ngay khi <code>x = 0.90 m</code> xích đã chạm đĩa, số chỉ của cân vọt lên tới <b>18 N</b> (lớn gấp 2.25 lần tổng trọng lượng cả sợi xích 8 N!).'
  ];

  window.VIZ_REGISTRY.phys_409_varmass_coriolis = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⛓️ Chiều dài xích đã rơi <code>x</code>:',
      min: 0.15, max: 1.15, step: 0.05, initVal: 0.30,
      stageValues: [0.30, 0.45, 0.60, 0.75, 0.90],
      render: function (x, st) {
        var lam = 0.80 / 1.20;
        var v = Math.pow(2 * 10 * x, 0.5);
        var wSt = lam * 10 * x;
        var fImp = 2 * wSt;
        var nTot = 3 * wSt;
        var rem = Math.max(0, 1.20 - x);
        var chainTop = 182 - rem * 105;

        var card = '';
        if (st === 1) card = pillNote(250, 42, 242, 'N = P_tĩnh (λgx) + F_xung kích', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 242, 'F_xung = (dm/dt)v = λv² = 2λgx', '#d97706');
        if (st === 3) card = pillNote(250, 42, 242, 'N(x) = 3λgx = 3 × (2/3) × 10x = 20x', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 242, 'Số chỉ của cân: N = 18 N');

        var gx = function (xv) { return 278 + (xv / 1.20) * 204; };
        var gy = function (fv) { return 210 - (fv / 24) * 104; };

        var svgBody =
          bx(18, 16, 214, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(125, 34, 9.6, 800, 'var(--fg)', 'middle', 'Xích rơi lên đĩa cân (M = 0.80 kg)') +
          txt(125, 58, 9.3, 700, '#0284c7', 'middle', 'Phần đang rơi: ' + rem.toFixed(2) + ' m') +
          ln(106, chainTop, 106, 182, '#0284c7', 4.5, '6 3') +
          ln(134, 106, 134, 152, '#dc2626', 2.0, '', 'arr-red') +
          txt(174, 134, 9.3, 800, '#dc2626', 'middle', 'v = ' + v.toFixed(2) + ' m/s') +
          bx(68, 176 - x * 8, 76, 6 + x * 8, 4, 'rgba(217,119,6,0.35)', '#d97706', 1.4) +
          bx(54, 182, 104, 8, 3, 'var(--fg)', '', 0) +
          bx(72, 190, 68, 30, 5, 'var(--card)', st === 4 ? '#10b981' : '#0284c7', 1.8) +
          txt(106, 209, 9.6, 800, st === 4 ? '#059669' : 'var(--fg)', 'middle', 'N = ' + n1(nTot) + ' N') +
          txt(125, 246, 9.3, 700, 'var(--muted)', 'middle', !(st < 1) ? 'Tĩnh ' + n1(wSt) + ' N + Xung ' + n1(fImp) + ' N' : 'Trọng lượng toàn xích: Mg = 8.0 N') +

          bx(240, 16, 262, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(371, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đồ thị số chỉ lực của cân theo x') +
          card +
          txt(371, 84, 9.4, 700, 'var(--muted)', 'middle', 'Đoạn xích đã nằm đĩa: x = ' + x.toFixed(2) + ' m') +
          ln(278, 104, 278, 210, 'var(--fg)', 1.4) +
          ln(278, 210, 484, 210, 'var(--fg)', 1.4) +
          ln(278, gy(8), 482, gy(8), 'var(--muted)', 1.2, '4 3') +
          ln(gx(0), gy(0), gx(1.2), gy(8), '#d97706', 1.7, '3 3') +
          ln(gx(0), gy(0), gx(1.2), gy(24), '#0284c7', 2.4) +
          ci(gx(x), gy(nTot), 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.6) +
          [0, 12, 24].map(function (fv) {
            return txt(266, gy(fv), 9.2, 700, 'var(--muted)', 'end', String(fv));
          }).join('') +
          [0.0, 0.4, 0.8, 1.2].map(function (xv) {
            return txt(gx(xv), 230, 9.2, 700, 'var(--muted)', 'middle', xv.toFixed(1));
          }).join('') +
          txt(371, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tại x = 0.90 m ⇒ N = 3λgx = 18 N' : 'Đường xanh: N(x) • Đường cam: P_tĩnh(x)');

        var readoutHtml = st === 4
          ? 'Tại <code>x = 0.90 m</code>: trọng lượng tĩnh trên đĩa <code>6.0 N</code> cộng lực va chạm dòng xích <code>12.0 N</code> cho số chỉ cân đúng bằng <b>18 N</b>.'
          : 'Khi <code>x = ' + x.toFixed(2) + ' m</code>: tốc độ chạm đĩa <code>v = ' + v.toFixed(2) + ' m/s</code>, áp lực tức thời lên cân là <code>N = ' + n1(nTot) + ' N</code>.';
        return { valText: x.toFixed(2) + ' m', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 409-2: Tên lửa Tsiolkovsky */
  window.VARIANT_STAGE_CAPTIONS['409-2'] = {
    title: 'Phương Trình Tên Lửa Vũ Trụ Tsiolkovsky (3200 kg → 400 kg)',
    guide: 'Kéo khối lượng nhiên liệu đã đốt <code>ΔM</code> từ <code>400 kg</code> tới khi cháy hết <code>2800 kg</code> để quan sát sự bứt tốc logarit vượt cả tốc độ phụt khí.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tên lửa sâu trong vũ trụ ban đầu đứng yên với <code>M₀ = 3200 kg</code>, phụt khí đều với vận tốc tương đối <code>u = 2.00 km/s</code>.',
      '👣 <b>Bước 1/4:</b> Trong hệ quy chiếu quán tính tức thời đi cùng tên lửa: bảo toàn động lượng vi phân cho <code>M dv = −u dM</code>.',
      '🔎 <b>Bước 2/4:</b> Tích phân từ <code>M₀</code> tới <code>M</code> thu được định luật Tsiolkovsky: <code>v = u ln(M₀ ÷ M)</code>.',
      '📐 <b>Bước 3/4:</b> Khi cháy hết nhiên liệu còn vỏ + tải <code>M_k = 400 kg</code>: tỉ số khối lượng <code>M₀ ÷ M_k = 3200 ÷ 400 = 8 = 2³</code>.',
      '🎯 <b>Bước 4/4:</b> Thay <code>ln 8 = 3 ln 2 = 3 × 0.69315 = 2.07945</code>: tốc độ cuối đạt <code>2.00 × 2.07945 ≈</code> <b>4.16 km/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['409-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚀 Nhiên liệu đã đốt <code>ΔM</code>:',
      min: 400, max: 2800, step: 100, initVal: 1600,
      stageValues: [1600, 2000, 2400, 2600, 2800],
      render: function (dM, st) {
        var mRem = 3200 - dM;
        var ratio = 3200 / mRem;
        var vNow = 2.00 * (Math.log(ratio) / Math.LN2) * 0.69315;
        var fuelFrac = (mRem - 400) / 2800;
        var rX = 110 + (dM / 2800) * 190;

        var card = '';
        if (st === 1) card = pillNote(252, 40, 240, 'Vi phân động lượng: M dv = −u dM', '#0284c7');
        if (st === 2) card = pillNote(252, 40, 240, 'Tsiolkovsky: v = u ln(M₀ ÷ M)', '#d97706');
        if (st === 3) card = pillNote(252, 40, 240, 'M₀ ÷ M_k = 3200 ÷ 400 = 8 ⇒ ln 8 = 3 ln 2', '#7c3aed');
        if (st === 4) card = badgeStage4(252, 38, 240, 'Tốc độ cuối: v = 4.16 km/s');

        var pts = [];
        for (var b = 0; !(b > 2800); b += 100) {
          var mr = 3200 - b;
          var vv = 2.00 * (Math.log(3200 / mr) / Math.LN2) * 0.69315;
          pts.push(n1(74 + (b / 2800) * 400) + ',' + n1(216 - (vv / 4.6) * 74));
        }

        var svgBody =
          bx(18, 16, 484, 92, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(28, 34, 9.5, 800, 'var(--fg)', '', 'Không gian sâu (u = 2.00 km/s)') +
          card +
          ln(rX - 18, 76, rX - 58, 76, '#d97706', 3.0, '', 'arr-amber') +
          bx(rX - 16, 65, 72, 22, 6, 'var(--card)', '#0284c7', 1.8) +
          bx(rX - 13, 68, Math.max(2, 50 * fuelFrac), 16, 3, 'rgba(2,132,199,0.38)', '', 0) +
          '<polygon points="' + n1(rX + 56) + ',65 ' + n1(rX + 74) + ',76 ' + n1(rX + 56) + ',87" fill="#0284c7"/>' +
          ln(rX + 76, 76, rX + 94 + vNow * 14, 76, '#059669', 2.4, '', 'arr-green') +
          txt(132, 100, 9.3, 700, '#0284c7', 'middle', 'Khối lượng còn M = ' + mRem + ' kg (tỉ số ' + ratio.toFixed(2) + ')') +

          bx(18, 114, 484, 148, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(260, 132, 9.5, 800, 'var(--fg)', 'middle', 'Đường cong vận tốc v (km/s) theo khối lượng nhiên liệu đốt ΔM (kg)') +
          ln(74, 142, 74, 216, 'var(--fg)', 1.4) +
          ln(74, 216, 478, 216, 'var(--fg)', 1.4) +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          ci(74 + (dM / 2800) * 400, 216 - (vNow / 4.6) * 74, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0, 2.3, 4.6].map(function (yv) {
            return txt(66, 219 - (yv / 4.6) * 74, 9.2, 700, 'var(--muted)', 'end', yv.toFixed(1));
          }).join('') +
          [0, 1000, 2000, 2800].map(function (xv) {
            return txt(74 + (xv / 2800) * 400, 232, 9.2, 700, 'var(--muted)', 'middle', String(xv));
          }).join('') +
          txt(274, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Hết nhiên liệu (M_k = 400 kg): v = 2 × 3 ln 2 = 4.16 km/s' : 'Vận tốc hiện tại: v = ' + vNow.toFixed(2) + ' km/s');

        var readoutHtml = st === 4
          ? 'Khi đốt hết <code>2800 kg</code> nhiên liệu (<code>M_k = 400 kg</code>): <code>v = 2.00 × ln(8) = 6.00 × 0.69315 = 4.1589 km/s</code> ⇒ tốc độ cuối bằng <b>4.16 km/s</b>.'
          : 'Đã đốt <code>ΔM = ' + dM + ' kg</code> (còn <code>M = ' + mRem + ' kg</code>): tỉ số <code>M₀ ÷ M = ' + ratio.toFixed(2) + '</code>, tốc độ đạt <code>v = ' + vNow.toFixed(2) + ' km/s</code>.';
        return { valText: dM + ' kg', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 409-3: Vòng mảnh quay căng */
  window.VARIANT_STAGE_CAPTIONS['409-3'] = {
    title: 'Lực Căng Vòng Mảnh Quay Đều (λ = 1.00 kg/m, R = 0.50 m)',
    guide: 'Kéo tốc độ góc <code>ω</code> từ <code>10</code> đến <code>45 rad/s</code> để khảo sát cân bằng hướng tâm của phần tử cung nhỏ <code>ds = R dθ</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vòng mảnh bán kính <code>R = 0.50 m</code>, mật độ dài <code>λ = 1.00 kg/m</code> quay đều quanh tâm trong mặt phẳng ngang.',
      '👣 <b>Bước 1/4:</b> Tách vi phân cung đỉnh góc mở nhỏ <code>dθ</code> có khối lượng <code>dm = λ R dθ</code> chịu hai lực căng tiếp tuyến <code>T</code> ở hai đầu.',
      '🔎 <b>Bước 2/4:</b> Hình chiếu hướng tâm của hai lực căng <code>T</code> hợp thành <code>F_ht = 2T sin(dθ ÷ 2) ≈ T dθ</code>.',
      '📐 <b>Bước 3/4:</b> Định luật II Newton hướng tâm: <code>T dθ = dm · ω²R = (λ R dθ) ω²R ⇒ T = λ ω² R² = λ v²</code>.',
      '🎯 <b>Bước 4/4:</b> Tại <code>ω = 40.0 rad/s</code> (<code>v = 20.0 m/s</code>): lực căng trong tiết diện vòng bằng <b>400 N</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['409-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌀 Tốc độ góc quay <code>ω</code>:',
      min: 10, max: 45, step: 5, initVal: 20,
      stageValues: [20, 25, 30, 35, 40],
      render: function (om, st) {
        var tVal = 1.0 * om * om * 0.25;
        var vRim = om * 0.50;
        var card = '';
        if (st === 1) card = pillNote(252, 42, 240, 'Cung nhỏ đỉnh: dm = λ R dθ', '#0284c7');
        if (st === 2) card = pillNote(252, 42, 240, 'Hợp lực hướng tâm: 2T sin(dθ÷2) ≈ T dθ', '#d97706');
        if (st === 3) card = pillNote(252, 42, 240, 'T dθ = (λR dθ)ω²R ⇒ T = λ ω² R²', '#7c3aed');
        if (st === 4) card = badgeStage4(252, 40, 240, 'Lực căng vòng: T = 400 N');

        var pts = [];
        for (var w = 10; !(w > 45); w += 2.5) {
          var tv = 0.25 * w * w;
          pts.push(n1(282 + ((w - 10) / 35) * 200) + ',' + n1(210 - (tv / 520) * 104));
        }
        var cx = 282 + ((om - 10) / 35) * 200;
        var cy = 210 - (tVal / 520) * 104;

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.6, 800, 'var(--fg)', 'middle', 'Phân tích vi phân cung vòng quay') +
          txt(128, 56, 9.3, 700, '#7c3aed', 'middle', 'Cung đỉnh dm = λR dθ') +
          ci(128, 148, 62, 'none', '#0284c7', 3.0) +
          '<path d="M 107 89.8 A 62 62 0 0 1 149 89.8" fill="none" stroke="#dc2626" stroke-width="4.6"/>' +
          ln(107, 89.8, 72, 103, '#d97706', 2.2, '', 'arr-amber') +
          ln(149, 89.8, 184, 103, '#d97706', 2.2, '', 'arr-amber') +
          ln(128, 86, 128, 128, '#059669', 2.2, '', 'arr-green') +
          ci(128, 148, 3.5, 'var(--fg)', '', 0) +
          txt(128, 164, 9.5, 800, '#0284c7', 'middle', 'ω = ' + om + ' rad/s') +
          txt(128, 248, 9.4, 700, 'var(--muted)', 'middle', 'Tốc độ dài vành: v = ' + n1(vRim) + ' m/s') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đồ thị lực căng T (N) theo ω') +
          card +
          txt(374, 84, 9.4, 700, '#d97706', 'middle', 'Lực căng hiện tại: T = ' + n1(tVal) + ' N') +
          ln(282, 104, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          ci(cx, cy, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0, 260, 520].map(function (fv) {
            return txt(274, 213 - (fv / 520) * 104, 9.2, 700, 'var(--muted)', 'end', String(fv));
          }).join('') +
          [10, 25, 45].map(function (wv) {
            return txt(282 + ((wv - 10) / 35) * 200, 228, 9.2, 700, 'var(--muted)', 'middle', String(wv));
          }).join('') +
          txt(374, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Chốt ω = 40 rad/s ⇒ T = 400 N' : 'Trục ngang: tốc độ góc ω (rad/s)');

        var readoutHtml = st === 4
          ? 'Tại <code>ω = 40.0 rad/s</code>: <code>T = λ ω² R² = 1.00 × 40.0² × 0.50²</code> ⇒ lực căng xuất hiện trong vòng bằng <b>400 N</b>.'
          : 'Với <code>ω = ' + om + ' rad/s</code> (<code>v = ' + n1(vRim) + ' m/s</code>): lực căng trong tiết diện vòng là <code>T = ' + n1(tVal) + ' N</code>.';
        return { valText: om + ' rad/s', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 409-4: Lệch Đông Coriolis ở Xích đạo */
  window.VARIANT_STAGE_CAPTIONS['409-4'] = {
    title: 'Độ Lệch Đông Coriolis Khi Rơi Tự Do Tại Xích Đạo (h = 180 m)',
    guide: 'Kéo thời gian rơi <code>t</code> từ <code>1.0 s</code> tới lúc chạm chân tháp <code>6.0 s</code> để quan sát quỹ đạo bậc ba <code>Δx ∝ t³</code> lệch về phía Đông.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Viên bi chì thả rơi tự do từ tháp cao <code>h = 180 m</code> tại Xích đạo (<code>ω = 7.29 × 10⁻⁵ rad/s, g = 10.0 m/s²</code>).',
      '👣 <b>Bước 1/4:</b> Tại Xích đạo, trục quay <code>ω</code> hướng Bắc, vận tốc rơi <code>v = gt</code> hướng xuống tâm Đất ⇒ gia tốc Coriolis <code>a_Đ = 2ωv = 2ωgt</code> hướng sang Đông.',
      '🔎 <b>Bước 2/4:</b> Thời gian rơi hết độ cao <code>h = 180 m</code> là <code>t_rơi = √(2h ÷ g) = √(360 ÷ 10) = 6.00 s</code>.',
      '📐 <b>Bước 3/4:</b> Tích phân hai lần theo thời gian: <code>v_x(t) = ωgt²</code> và độ lệch Đông <code>Δx(t) = ⅓ ω g t³</code>.',
      '🎯 <b>Bước 4/4:</b> Khi chạm đất tại <code>t = 6.00 s</code>: <code>Δx = ⅓ × 7.29×10⁻⁵ × 10 × 216 m = 52.488 mm ≈</code> <b>52.5 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['409-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian rơi <code>t</code>:',
      min: 1.0, max: 6.0, step: 0.5, initVal: 3.0,
      stageValues: [3.0, 4.0, 4.5, 5.5, 6.0],
      render: function (t, st) {
        var yDrop = 0.5 * 10 * t * t;
        var dxMm = (1 / 3) * 0.0729 * 10 * t * t * t;
        var ballY = 58 + (yDrop / 180) * 164;
        var ballX = 82 + (dxMm / 55) * 96;

        var card = '';
        if (st === 1) card = pillNote(248, 42, 246, '−2(ω × v) hướng Đông: a_x = 2ωgt', '#0284c7');
        if (st === 2) card = pillNote(248, 42, 246, 'Chạm đất h = 180 m tại t = √36 = 6.00 s', '#d97706');
        if (st === 3) card = pillNote(248, 42, 246, 'Tích phân kép: Δx(t) = ⅓ ω g t³', '#7c3aed');
        if (st === 4) card = badgeStage4(248, 40, 246, 'Lệch về Đông: 52.5 mm');

        var traj = [];
        var plotPts = [];
        for (var ts = 0; !(ts > 6.0); ts += 0.3) {
          var yd = 5 * ts * ts;
          var xm = (1 / 3) * 0.729 * ts * ts * ts;
          traj.push(n1(82 + (xm / 55) * 96) + ',' + n1(58 + (yd / 180) * 164));
          plotPts.push(n1(282 + (ts / 6.0) * 200) + ',' + n1(210 - (xm / 56) * 104));
        }

        var svgBody =
          bx(18, 16, 218, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(127, 34, 9.5, 800, 'var(--fg)', 'middle', 'Tháp Xích đạo h = 180 m (phóng đại ngang)') +
          bx(54, 58, 20, 164, 2, 'rgba(148,163,184,0.28)', 'var(--fg)', 1.4) +
          ln(42, 222, 214, 222, 'var(--fg)', 1.8) +
          ln(82, 58, 82, 222, 'var(--muted)', 1.3, '4 3') +
          '<polyline points="' + traj.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.1"/>' +
          ci(ballX, ballY, 5.2, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          ln(ballX + 6, ballY, ballX + 34, ballY, '#d97706', 1.9, '', 'arr-amber') +
          txt(127, 248, 9.4, 800, '#0284c7', 'middle', 'Rơi ' + yDrop.toFixed(0) + ' m → Đông +' + dxMm.toFixed(2) + ' mm') +

          bx(244, 16, 258, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(373, 34, 9.6, 800, 'var(--fg)', 'middle', 'Độ lệch Đông Δx (mm) theo t³') +
          card +
          txt(373, 84, 9.4, 700, 'var(--muted)', 'middle', 'Tại t = ' + t.toFixed(1) + ' s: Δx = ' + dxMm.toFixed(2) + ' mm') +
          ln(282, 104, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + plotPts.join(' ') + '" fill="none" stroke="#7c3aed" stroke-width="2.3"/>' +
          ci(282 + (t / 6.0) * 200, 210 - (dxMm / 56) * 104, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0, 28, 56].map(function (mv) {
            return txt(274, 213 - (mv / 56) * 104, 9.2, 700, 'var(--muted)', 'end', String(mv));
          }).join('') +
          [0, 2, 4, 6].map(function (tv) {
            return txt(282 + (tv / 6.0) * 200, 228, 9.2, 700, 'var(--muted)', 'middle', tv + 's');
          }).join('') +
          txt(373, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Chạm đất (6.0 s): Δx = 52.5 mm (52.49 mm)' : 'Độ lệch tăng nhanh theo lập phương thời gian');

        var readoutHtml = st === 4
          ? 'Khi chạm chân tháp tại <code>t = 6.00 s</code> (<code>h = 180 m</code>): viên bi lệch về phía Đông một đoạn <b>52.5 mm</b> (chính xác <code>52.49 mm</code>).'
          : 'Sau <code>t = ' + t.toFixed(1) + ' s</code> (đã rơi <code>' + yDrop.toFixed(1) + ' m</code>): lực Coriolis đẩy viên bi lệch sang hướng Đông đoạn <code>Δx = ' + dxMm.toFixed(2) + ' mm</code>.';
        return { valText: t.toFixed(1) + ' s', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 410 — BỨC XẠ VẬT ĐEN STEFAN–BOLTZMANN, MÀN CHẮN, WIEN & BOLTZMANN
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_410_stat_radiation = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Tiểu hành tinh cầu đen tuyệt đối đẳng nhiệt quay quanh Mặt Trời (<code>T_⊙ = 5800 K</code>). Kéo tỉ số khoảng cách <code>D ÷ R_⊙</code> để khảo sát nhiệt độ cân bằng bức xạ!',
    '👣 <b>Bước 1/4 (Hình học hấp thụ – phát xạ):</b> Tiểu hành tinh chặn chùm nắng qua hình chiếu tròn phẳng <code>πr²</code> nhưng phát bức xạ nhiệt đẳng hướng qua toàn mặt cầu <code>4πr²</code> (tỉ lệ <code>1 : 4</code>).',
    '🔎 <b>Bước 2/4 (Độ rọi năng lượng Mặt Trời):</b> Bảo toàn thông lượng qua mặt cầu bán kính <code>D</code> cho cường độ chùm nắng tại quỹ đạo <code>I(D) = σ T_⊙⁴ (R_⊙ ÷ D)²</code>.',
    '📐 <b>Bước 3/4 (Cân bằng dừng):</b> Phương trình <code>πr² I(D) = 4πr² σ T_p⁴</code> rút gọn bán kính <code>r</code> và hằng số <code>σ</code>, cho <code>T_p = T_⊙ ÷ √(2 D ÷ R_⊙)</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tại khoảng cách <code>D = 200 R_⊙</code>: hệ số giảm là <code>√(2 × 200) = 20</code> ⇒ nhiệt độ tiểu hành tinh bằng <code>5800 ÷ 20 =</code> <b>290 K</b>!'
  ];

  window.VIZ_REGISTRY.phys_410_stat_radiation = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '☀️ Khoảng cách quỹ đạo <code>D ÷ R_⊙</code>:',
      min: 50, max: 300, step: 25, initVal: 100,
      stageValues: [100, 125, 150, 250, 200],
      render: function (kDist, st) {
        var tp = 5800 / Math.pow(2 * kDist, 0.5);
        var astX = 114 + ((kDist - 50) / 250) * 94;

        var card = '';
        if (st === 1) card = pillNote(250, 42, 242, 'Diện tích thu πr² • Diện tích phát 4πr²', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 242, 'Thông lượng nắng: I = σT_⊙⁴ (R_⊙ ÷ D)²', '#d97706');
        if (st === 3) card = pillNote(250, 42, 242, 'Cân bằng: T_p = T_⊙ ÷ √(2 D ÷ R_⊙)', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 242, 'Nhiệt độ cân bằng: 290 K');

        var pts = [];
        for (var kv = 50; !(kv > 300); kv += 12.5) {
          var tv = 5800 / Math.pow(2 * kv, 0.5);
          pts.push(n1(282 + ((kv - 50) / 250) * 200) + ',' + n1(210 - ((tv - 200) / 420) * 104));
        }
        var cx = 282 + ((kDist - 50) / 250) * 200;
        var cy = 210 - ((tp - 200) / 420) * 104;

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Hệ bức xạ Mặt Trời – Tiểu hành tinh') +
          txt(128, 58, 9.3, 700, '#d97706', 'middle', 'T_⊙ = 5800 K • D = ' + kDist + ' R_⊙') +
          '<polygon points="54,124 ' + n1(astX) + ',136 ' + n1(astX) + ',156 54,168" fill="rgba(245,158,11,0.16)"/>' +
          ci(54, 146, 23, 'rgba(245,158,11,0.32)', '#d97706', 2.2) +
          ci(astX, 146, 11, 'var(--fg)', st === 4 ? '#10b981' : '#0284c7', 2.2) +
          ln(astX, 131, astX, 112, '#0284c7', 1.6, '', 'arr-blue') +
          ln(astX, 161, astX, 180, '#0284c7', 1.6, '', 'arr-blue') +
          txt(54, 198, 9.3, 800, '#d97706', 'middle', 'Mặt Trời') +
          txt(172, 198, 9.3, 800, '#0284c7', 'middle', 'Hành tinh đen') +
          txt(128, 248, 9.3, 700, 'var(--muted)', 'middle', 'Thu mặt cắt πr² • Bức xạ cầu 4πr²') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đường cong nhiệt độ T_p (K) theo D ÷ R_⊙') +
          card +
          txt(374, 84, 9.4, 700, '#0284c7', 'middle', 'Nhiệt độ cân bằng: T_p = ' + tp.toFixed(1) + ' K') +
          ln(282, 104, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          ci(cx, cy, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [200, 410, 620].map(function (yv) {
            return txt(274, 213 - ((yv - 200) / 420) * 104, 9.2, 700, 'var(--muted)', 'end', String(yv));
          }).join('') +
          [50, 175, 300].map(function (xv) {
            return txt(282 + ((xv - 50) / 250) * 200, 228, 9.2, 700, 'var(--muted)', 'middle', String(xv));
          }).join('') +
          txt(374, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tại D = 200 R_⊙ ⇒ T_p = 290 K (~17 °C)' : 'Trục ngang: tỉ số khoảng cách D ÷ R_⊙');

        var readoutHtml = st === 4
          ? 'Tại <code>D = 200 R_⊙</code>: <code>T_p = 5800 ÷ √(2 × 200) = 5800 ÷ 20</code> ⇒ nhiệt độ cân bằng dừng bằng <b>290 K</b>.'
          : 'Ở khoảng cách <code>D = ' + kDist + ' R_⊙</code>: cân bằng thu–phát bức xạ Stefan–Boltzmann cho <code>T_p = ' + tp.toFixed(1) + ' K</code>.';
        return { valText: kDist + ' R_⊙', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 410-2: Màn chắn bức xạ mỏng đen tuyệt đối */
  window.VARIANT_STAGE_CAPTIONS['410-2'] = {
    title: 'Hệ Màn Chắn Bức Xạ Nhiệt Phẳng Trong Chân Không (J₀ = 360 W/m²)',
    guide: 'Thay đổi số tấm màn chắn bức xạ mỏng đen tuyệt đối <code>N</code> từ <code>0</code> đến <code>5</code> để thấy cơ chế chia bậc hiệu số <code>σT⁴</code> nối tiếp.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khi chưa có màn chắn (<code>N = 0</code>), hai tấm phẳng đen tuyệt đối <code>T₁, T₂</code> trao đổi dòng nhiệt ròng <code>J₀ = σ(T₁⁴ − T₂⁴) = 360 W/m²</code>.',
      '👣 <b>Bước 1/4:</b> Chèn <code>1</code> màn chắn tạo thành <code>2</code> khe chân không nối tiếp; ở chế độ dừng hai khe phải tải cùng một dòng nhiệt <code>J = J₀ ÷ 2 = 180 W/m²</code>.',
      '🔎 <b>Bước 2/4:</b> Tổng quát với <code>N</code> màn chắn mỏng: không gian chia thành <code>(N + 1)</code> khe nối tiếp có cùng độ sụt thế bức xạ <code>Δ(σT⁴) = J</code>.',
      '📐 <b>Bước 3/4:</b> Cộng toàn bộ <code>(N + 1)</code> phương trình khe khử hết nhiệt độ các màn trung gian: <code>(N + 1)J = σ(T₁⁴ − T₂⁴) = J₀ ⇒ J = J₀ ÷ (N + 1)</code>.',
      '🎯 <b>Bước 4/4:</b> Với <code>N = 2</code> màn chắn (tạo <code>3</code> khoảng chân không nối tiếp): mật độ dòng nhiệt ròng giảm xuống còn <code>360 ÷ 3 =</code> <b>120 W/m²</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['410-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🛡️ Số màn chắn bức xạ <code>N</code>:',
      min: 0, max: 5, step: 1, initVal: 0,
      stageValues: [0, 1, 3, 4, 2],
      render: function (nSh, st) {
        var jFlux = 360 / (nSh + 1);
        var shields = '';
        for (var i = 1; !(i > nSh); i += 1) {
          var sx = 54 + (i / (nSh + 1)) * 148;
          shields += ln(sx, 74, sx, 206, st === 4 ? '#10b981' : '#7c3aed', 2.6, '6 3');
        }
        var gaps = '';
        for (var g = 0; g < nSh + 1; g += 1) {
          var gx1 = 54 + (g / (nSh + 1)) * 148 + 5;
          var gx2 = 54 + ((g + 1) / (nSh + 1)) * 148 - 5;
          gaps += ln(gx1, 140, gx2, 140, '#d97706', Math.max(1.4, 3.6 / (nSh + 1)), '', 'arr-amber');
        }

        var card = '';
        if (st === 1) card = pillNote(250, 42, 242, '1 màn tạo 2 khe nối tiếp ⇒ J = J₀ ÷ 2', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 242, 'N màn tạo (N + 1) bậc sụt thế σT⁴ bằng nhau', '#d97706');
        if (st === 3) card = pillNote(250, 42, 242, 'Quy luật tổng quát: J(N) = J₀ ÷ (N + 1)', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 242, 'Dòng nhiệt ròng: 120 W/m²');

        var bars = [0, 1, 2, 3, 4, 5].map(function (nb) {
          var jb = 360 / (nb + 1);
          var bh = (jb / 360) * 98;
          var bxPos = 286 + nb * 33;
          var active = (nb === nSh);
          return bx(bxPos, 210 - bh, 22, bh, 3, active ? (st === 4 ? '#10b981' : '#0284c7') : 'rgba(148,163,184,0.30)', '', 0) +
            txt(bxPos + 11, 228, 9.2, 700, active ? 'var(--fg)' : 'var(--muted)', 'middle', String(nb));
        }).join('');

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Buồng chân không 2 vách T₁ > T₂') +
          txt(128, 56, 9.3, 700, '#7c3aed', 'middle', nSh + ' màn chắn → ' + (nSh + 1) + ' khoảng bức xạ') +
          bx(44, 70, 10, 140, 2, '#dc2626', '', 0) +
          bx(202, 70, 10, 140, 2, '#0284c7', '', 0) +
          shields + gaps +
          txt(49, 228, 9.3, 800, '#dc2626', 'middle', 'T₁') +
          txt(207, 228, 9.3, 800, '#0284c7', 'middle', 'T₂') +
          txt(128, 250, 9.4, 800, '#d97706', 'middle', 'J = ' + jFlux.toFixed(0) + ' W/m²') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'Mật độ dòng nhiệt J theo số màn N') +
          card +
          txt(374, 84, 9.4, 700, 'var(--muted)', 'middle', 'Hệ số giảm bức xạ: 1 ÷ (' + nSh + ' + 1)') +
          ln(278, 106, 278, 210, 'var(--fg)', 1.4) +
          ln(278, 210, 488, 210, 'var(--fg)', 1.4) +
          bars +
          [0, 180, 360].map(function (jv) {
            return txt(272, 213 - (jv / 360) * 98, 9.2, 700, 'var(--muted)', 'end', String(jv));
          }).join('') +
          txt(374, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Chốt N = 2 màn ⇒ J = 360 ÷ 3 = 120 W/m²' : 'Trục ngang: số màn chắn bức xạ N');

        var readoutHtml = st === 4
          ? 'Khi chèn <code>N = 2</code> màn chắn đen tuyệt đối (<code>3</code> khe nối tiếp): mật độ dòng nhiệt ròng còn <code>360 ÷ (2 + 1) =</code> <b>120 W/m²</b>.'
          : 'Với <code>N = ' + nSh + '</code> màn chắn (<code>' + (nSh + 1) + '</code> khe bức xạ nối tiếp): dòng nhiệt ròng là <code>J = ' + jFlux.toFixed(1) + ' W/m²</code>.';
        return { valText: 'N = ' + nSh, svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 410-3: Phổ Planck & Dịch chuyển Wien sao kềnh đỏ */
  window.VARIANT_STAGE_CAPTIONS['410-3'] = {
    title: 'Phổ Bức Xạ Planck & Định Luật Dịch Chuyển Wien (λ_max = 966 nm)',
    guide: 'Điều chỉnh nhiệt độ bề mặt sao <code>T</code> để dịch đỉnh phổ bức xạ Planck trùng khớp với vạch cực đại hồng ngoại gần <code>λ_max = 966 nm</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kính thiên văn đo được đỉnh phổ bức xạ của một ngôi sao kềnh đỏ nằm tại vùng hồng ngoại gần <code>λ_max = 966 nm</code>.',
      '👣 <b>Bước 1/4:</b> Khi hạ nhiệt độ bề mặt <code>T</code>, toàn bộ đường cong Planck hạ thấp và đỉnh phổ <code>λ_max</code> dịch chuyển dần về phía bước sóng dài.',
      '🔎 <b>Bước 2/4:</b> Định luật dịch chuyển Wien khẳng định tích bất biến: <code>λ_max · T = b = 2.898 × 10⁻³ m·K</code>.',
      '📐 <b>Bước 3/4:</b> Đổi đơn vị chuẩn SI: <code>λ_max = 966 nm = 9.66 × 10⁻⁷ m ⇒ T = (2.898 × 10⁻³) ÷ (9.66 × 10⁻⁷)</code>.',
      '🎯 <b>Bước 4/4:</b> Đỉnh đường cong Planck khớp chính xác lên vạch <code>966 nm</code> tại nhiệt độ hiệu dụng <b>3000 K</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['410-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌟 Nhiệt độ hiệu dụng sao <code>T</code>:',
      min: 2200, max: 4600, step: 200, initVal: 4200,
      stageValues: [4200, 3800, 3400, 2600, 3000],
      render: function (tempK, st) {
        var lamMax = 2898000 / tempK;
        var gx = function (lm) { return 72 + ((lm - 250) / 1950) * 408; };
        var pts = [];
        for (var lm = 250; !(lm > 2200); lm += 30) {
          var uRatio = lamMax / lm;
          var val = Math.pow(uRatio, 5) * (Math.exp(4.9651) - 1) / (Math.exp(4.9651 * uRatio) - 1);
          var ampScale = Math.pow(tempK / 4600, 1.4);
          var py = 212 - val * ampScale * 102;
          pts.push(n1(gx(lm)) + ',' + n1(py));
        }
        var peakX = gx(lamMax);
        var peakY = 212 - Math.pow(tempK / 4600, 1.4) * 102;
        var targetX = gx(966);

        var card = '';
        if (st === 1) card = pillNote(246, 38, 248, 'T giảm ⇒ đỉnh phổ λ_max trượt sang hồng ngoại', '#0284c7');
        if (st === 2) card = pillNote(246, 38, 248, 'Định luật Wien: λ_max × T = 2.898 × 10⁻³ m·K', '#d97706');
        if (st === 3) card = pillNote(246, 38, 248, 'T = 2.898×10⁻³ ÷ (9.66×10⁻⁷) = 28.98 ÷ 9.66 × 10³', '#7c3aed');
        if (st === 4) card = badgeStage4(246, 36, 248, 'Nhiệt độ sao: T = 3000 K');

        var svgBody =
          bx(18, 16, 484, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(28, 34, 9.6, 800, 'var(--fg)', '', 'Quang phổ bức xạ vật đen Planck') +
          card +
          txt(28, 60, 9.4, 700, '#0284c7', '', 'Đỉnh hiện tại: λ_max = ' + lamMax.toFixed(0) + ' nm') +
          bx(gx(380), 98, gx(750) - gx(380), 114, 0, 'rgba(245,158,11,0.10)', '', 0) +
          txt((gx(380) + gx(750)) / 2, 86, 9.2, 700, '#d97706', 'middle', 'Khả kiến') +
          ln(targetX, 94, targetX, 212, '#dc2626', 1.7, '5 3') +
          txt(targetX + 6, 86, 9.3, 800, '#dc2626', 'start', 'Vạch đo: 966 nm') +
          ln(72, 96, 72, 212, 'var(--fg)', 1.4) +
          ln(72, 212, 484, 212, 'var(--fg)', 1.4) +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.4"/>' +
          ci(peakX, peakY, 5.0, st === 4 ? '#10b981' : '#0284c7', '#ffffff', 1.6) +
          [400, 1000, 1600, 2200].map(function (lv) {
            return txt(gx(lv), 230, 9.2, 700, 'var(--muted)', 'middle', lv + ' nm');
          }).join('') +
          txt(276, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Khớp hoàn toàn λ_max = 966 nm tại T = 3000 K!' : 'Kéo T để đưa đỉnh đường cong trùng vạch 966 nm');

        var readoutHtml = st === 4
          ? 'Khi <code>λ_max = 966 nm</code>: định luật Wien cho <code>T = (2.898 × 10⁻³) ÷ (9.66 × 10⁻⁷) =</code> <b>3000 K</b> (sao kềnh đỏ).'
          : 'Ứng với nhiệt độ thử <code>T = ' + tempK + ' K</code>: đỉnh phổ Planck nằm tại <code>λ_max = ' + lamMax.toFixed(0) + ' nm</code> (lệch <code>' + Math.abs(lamMax - 966).toFixed(0) + ' nm</code> so với 966 nm).';
        return { valText: tempK + ' K', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 410-4: Khí quyển đẳng nhiệt Boltzmann */
  window.VARIANT_STAGE_CAPTIONS['410-4'] = {
    title: 'Phân Bố Khí Áp Boltzmann & Chiều Cao Thang Khí Quyển (T = 290 K)',
    guide: 'Kéo độ cao khí cầu thám không <code>z</code> từ <code>1000 m</code> lên <code>12000 m</code> để tìm độ cao đặc trưng <code>H</code> nơi áp suất giảm đi đúng <code>e ≈ 2.718</code> lần.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khí quyển đẳng nhiệt <code>T = 290 K</code> (<code>M = 0.0290 kg/mol, g = 10.0 m/s², R = 8.314 J/(mol·K)</code>) có áp suất giảm dần theo độ cao <code>z</code>.',
      '👣 <b>Bước 1/4:</b> Cân bằng thủy tĩnh lớp khí mỏng <code>dp = −ρg dz</code> kết hợp phương trình khí lý tưởng <code>ρ = pM ÷ (RT)</code>.',
      '🔎 <b>Bước 2/4:</b> Tích phân vi phân <code>dp ÷ p = −[Mg ÷ (RT)] dz</code> cho phân bố mũ Boltzmann <code>p(z) = p₀ e^(−z/H)</code> với <code>H = RT ÷ (Mg)</code>.',
      '📐 <b>Bước 3/4:</b> Thay số nhận thấy tỉ số tròn đẹp: <code>T ÷ (Mg) = 290 ÷ (0.0290 × 10.0) = 290 ÷ 0.290 = 1000 mol/N</code>.',
      '🎯 <b>Bước 4/4:</b> Nhân với <code>R = 8.314 J/(mol·K)</code> tìm được chiều cao thang đặc trưng <code>H = 8.314 × 1000 =</code> <b>8314 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['410-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎈 Độ cao thám không <code>z</code>:',
      min: 1000, max: 12000, step: 2, initVal: 4000,
      stageValues: [4000, 5500, 6800, 9600, 8314],
      render: function (z, st) {
        var hScale = 8314;
        var pRatio = Math.exp(-z / hScale);
        var invE = Math.exp(-1);
        var balY = 212 - (z / 12000) * 142;

        var card = '';
        if (st === 1) card = pillNote(246, 42, 248, 'Thủy tĩnh khí: dp = −[pM ÷ (RT)] g dz', '#0284c7');
        if (st === 2) card = pillNote(246, 42, 248, 'p(z) = p₀ exp(−z ÷ H) với H = RT ÷ (Mg)', '#d97706');
        if (st === 3) card = pillNote(246, 42, 248, 'T ÷ (Mg) = 290 ÷ 0.290 = 1000', '#7c3aed');
        if (st === 4) card = badgeStage4(246, 40, 248, 'Chiều cao thang: H = 8314 m');

        var layers = [0, 1, 2, 3, 4, 5, 6].map(function (idx) {
          var ly = 200 - idx * 21;
          var op = (0.36 * Math.exp(-idx * 0.35)).toFixed(2);
          return bx(42, ly, 162, 17, 3, 'rgba(2,132,199,' + op + ')', '', 0);
        }).join('');

        var pts = [];
        for (var zv = 0; !(zv > 12000); zv += 400) {
          var pr = Math.exp(-zv / hScale);
          pts.push(n1(282 + (zv / 12000) * 200) + ',' + n1(210 - pr * 102));
        }

        var svgBody =
          bx(18, 16, 218, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(127, 34, 9.5, 800, 'var(--fg)', 'middle', 'Cột khí quyển đẳng nhiệt 290 K') +
          layers +
          ln(36, 218, 212, 218, 'var(--fg)', 1.8) +
          ci(127, balY, 8.5, st === 4 ? '#10b981' : '#d97706', '#ffffff', 1.6) +
          txt(127, 56, 9.3, 700, '#0284c7', 'middle', 'z = ' + z + ' m') +
          txt(127, 248, 9.4, 800, st === 4 ? '#059669' : 'var(--fg)', 'middle', 'p(z) ÷ p₀ = ' + (pRatio * 100).toFixed(1) + '%') +

          bx(244, 16, 258, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(373, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đồ thị tỉ số áp suất p(z) ÷ p₀') +
          card +
          txt(373, 84, 9.4, 700, 'var(--muted)', 'middle', 'Mốc 1 ÷ e ≈ 36.8% xác định chiều cao thang H') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          ln(282, 210 - invE * 102, 484, 210 - invE * 102, '#10b981', 1.4, '4 3') +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          ci(282 + (z / 12000) * 200, 210 - pRatio * 102, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          txt(268, 210, 9.2, 700, 'var(--muted)', 'end', '0%') +
          txt(268, 210 - invE * 102, 9.2, 700, '#059669', 'end', '1/e') +
          txt(268, 111, 9.2, 700, 'var(--muted)', 'end', '100%') +
          [0, 4, 8, 12].map(function (km) {
            return txt(282 + (km / 12) * 200, 230, 9.2, 700, 'var(--muted)', 'middle', km + ' km');
          }).join('') +
          txt(373, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'p giảm e lần tại H = RT ÷ (Mg) = 8314 m' : 'Trục ngang: độ cao z (km)');

        var readoutHtml = st === 4
          ? 'Tại độ cao <code>z = H = RT ÷ (Mg) = (8.314 × 290) ÷ (0.0290 × 10.0)</code>: áp suất giảm đúng <code>e</code> lần tại <b>8314 m</b>.'
          : 'Ở độ cao <code>z = ' + z + ' m</code>: áp suất khí quyển bằng <code>' + (pRatio * 100).toFixed(1) + '%</code> áp suất mặt biển <code>p₀</code> (ngưỡng <code>1/e</code> là <code>36.8%</code>).';
        return { valText: z + ' m', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 411 — QUÁ ĐỘ CUỘN CẢM RL, DAO ĐỘNG C₁–L–C₂, ÁP SUẤT LASER & HÃM TỪ
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_411_rl_lc_poynting = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Cuộn dây thực <code>(L = 0.50 H, r = 2.0 Ω)</code> mắc song song điện trở bảo vệ <code>R = 18.0 Ω</code> vừa được ngắt khóa <code>K</code> khỏi nguồn <code>U = 12.0 V</code>. Kéo thời gian <code>t</code> sau khi mở khóa!',
    '👣 <b>Bước 1/4 (Liên tục dòng cuộn cảm):</b> Trước khi mở <code>K</code>, dòng ổn định qua cuộn dây là <code>I₀ = U ÷ r = 12.0 ÷ 2.0 = 6.0 A</code>; ngay sau khi mở <code>K</code>, dòng <code>6.0 A</code> phóng khép vòng qua <code>R</code>.',
    '🔎 <b>Bước 2/4 (Năng lượng từ trường dự trữ):</b> Tổng năng lượng từ trường tích trong cuộn cảm lúc mở khóa là <code>W₀ = ½ L I₀² = 0.5 × 0.50 × 6.0² = 9.0 J</code>.',
    '📐 <b>Bước 3/4 (Phân chia nhiệt Joule nối tiếp):</b> Trong vòng kín tắt dần <code>{L, r, R}</code>, mọi thời điểm <code>r</code> và <code>R</code> có cùng dòng <code>i(t)</code> nên nhiệt lượng chia theo tỉ lệ <code>Q_R ÷ W₀ = R ÷ (R + r) = 18 ÷ 20</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Khi dòng điện tắt hẳn, tổng nhiệt lượng tỏa ra riêng trên điện trở bảo vệ <code>R</code> bằng <code>9.0 × 0.90 =</code> <b>8.1 J</b>!'
  ];

  window.VIZ_REGISTRY.phys_411_rl_lc_poynting = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian sau khi ngắt khóa <code>t</code>:',
      min: 2, max: 150, step: 2, initVal: 10,
      stageValues: [10, 20, 35, 55, 150],
      render: function (tMs, st) {
        var tau = 25.0;
        var iNow = 6.0 * Math.exp(-tMs / tau);
        var qR = 8.1 * (1 - Math.exp(-2 * tMs / tau));
        var wMag = 9.0 * Math.exp(-2 * tMs / tau);

        var card = '';
        if (st === 1) card = pillNote(250, 42, 242, 'Liên tục dòng L: i(0⁺) = I₀ = U ÷ r = 6.0 A', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 242, 'Từ năng đầu: W₀ = ½ L I₀² = 9.0 J', '#d97706');
        if (st === 3) card = pillNote(250, 42, 242, 'Chia nhiệt vòng kín: Q_R = W₀ × 18 ÷ (18 + 2)', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 242, 'Nhiệt lượng trên R: 8.1 J');

        var ptsQ = [];
        var ptsW = [];
        for (var tm = 0; !(tm > 150); tm += 6) {
          var qv = 8.1 * (1 - Math.exp(-2 * tm / tau));
          var wv = 9.0 * Math.exp(-2 * tm / tau);
          var px = 282 + (tm / 150) * 200;
          ptsQ.push(n1(px) + ',' + n1(210 - (qv / 10) * 102));
          ptsW.push(n1(px) + ',' + n1(210 - (wv / 10) * 102));
        }

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Mạch phóng điện RL sau khi mở K') +
          txt(128, 58, 9.3, 700, 'var(--muted)', 'middle', 'U = 12 V đã ngắt (khóa K mở)') +
          bx(46, 102, 164, 104, 6, 'none', '#0284c7', 2.0) +
          bx(78, 92, 100, 20, 4, 'var(--card)', '#7c3aed', 1.8) +
          txt(128, 106, 9.3, 800, '#7c3aed', 'middle', 'L = 0.50 H, r = 2 Ω') +
          bx(78, 196, 100, 20, 4, 'var(--card)', '#d97706', 1.8) +
          txt(128, 210, 9.3, 800, '#d97706', 'middle', 'R = 18 Ω (bảo vệ)') +
          ln(194, 134, 194, 176, '#059669', 2.2, '', 'arr-green') +
          txt(128, 156, 9.4, 800, '#059669', 'middle', 'i(t) = ' + iNow.toFixed(2) + ' A') +
          txt(128, 248, 9.4, 700, '#0284c7', 'middle', 'Từ năng còn: ' + wMag.toFixed(2) + ' J') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'Tích lũy nhiệt Q_R(t) & Từ năng W_L(t)') +
          card +
          txt(374, 84, 9.4, 700, '#d97706', 'middle', 'Nhiệt tích lũy trên R: ' + qR.toFixed(2) + ' J') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + ptsW.join(' ') + '" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4 3"/>' +
          '<polyline points="' + ptsQ.join(' ') + '" fill="none" stroke="#d97706" stroke-width="2.4"/>' +
          ci(282 + (tMs / 150) * 200, 210 - (qR / 10) * 102, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0, 5, 10].map(function (jv) {
            return txt(268, 210 - (jv / 10) * 102, 9.2, 700, 'var(--muted)', 'end', jv + 'J');
          }).join('') +
          [0, 50, 100, 150].map(function (mv) {
            return txt(282 + (mv / 150) * 200, 230, 9.2, 700, 'var(--muted)', 'middle', mv + 'ms');
          }).join('') +
          txt(374, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tiệm cận t → ∞: Q_R = 9.0 × (18÷20) = 8.1 J' : 'Cam: Q_R(t) • Tím đứt: từ năng còn lại');

        var readoutHtml = st === 4
          ? 'Khi dòng điện tắt hẳn: toàn bộ <code>9.0 J</code> từ năng chia cho <code>R = 18 Ω</code> và <code>r = 2 Ω</code> theo tỉ lệ <code>9 : 1</code> ⇒ <code>Q_R =</code> <b>8.1 J</b>.'
          : 'Ở <code>t = ' + tMs + ' ms</code>: dòng trong vòng còn <code>i = ' + iNow.toFixed(2) + ' A</code>, nhiệt lượng đã tỏa trên <code>R</code> là <code>Q_R = ' + qR.toFixed(2) + ' J</code>.';
        return { valText: tMs + ' ms', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 411-2: Dao động điện từ ghép C1 - L - C2 */
  window.VARIANT_STAGE_CAPTIONS['411-2'] = {
    title: 'Dao Động Điện Từ Ghép Hai Tụ C₁ (30 μF, 100 V) – L (0.20 H) – C₂ (60 μF, 0 V)',
    guide: 'Kéo pha dao động <code>φ = ωt</code> từ <code>0°</code> đến <code>180°</code> để quan sát điện tích san sẻ từ <code>C₁</code> sang <code>C₂</code> và thời điểm dòng qua cuộn cảm đạt cực đại.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đóng khóa nối tụ <code>C₁ = 30.0 μF</code> (<code>U₀ = 100 V</code>), cuộn thuần cảm <code>L = 0.20 H</code> và tụ <code>C₂ = 60.0 μF</code> (<code>0 V</code>) thành mạch vòng kín.',
      '👣 <b>Bước 1/4:</b> Dòng điện đạt cực đại <code>I_max</code> tại thời điểm đạo hàm <code>di/dt = 0 ⇔ u_L = 0</code>, tức hai tụ có cùng hiệu điện thế <code>u₁ = u₂ = U_cb</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn điện tích tổng <code>Q₀ = C₁ U₀ = 3.00 mC</code> cho điện áp cân bằng tạm thời <code>U_cb = Q₀ ÷ (C₁ + C₂) = 3.00 mC ÷ 90.0 μF = 100/3 V</code>.',
      '📐 <b>Bước 3/4:</b> Bảo toàn năng lượng điện từ: <code>½ L I_max² = ½ C₁ U₀² − ½ (C₁ + C₂) U_cb² = 0.150 − 0.050 = 0.100 J</code> (hoặc <code>C_b = 20 μF, ω = 500 rad/s</code>).',
      '🎯 <b>Bước 4/4:</b> Từ <code>0.5 × 0.20 × I_max² = 0.100 J</code> rút ra <code>I_max² = 1.00</code> ⇒ cường độ dòng điện cực đại bằng <b>1 A</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['411-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Pha dao động <code>φ = ωt</code>:',
      min: 0, max: 180, step: 5, initVal: 30,
      stageValues: [30, 45, 60, 120, 90],
      render: function (deg, st) {
        var rad = deg * Math.PI / 180;
        var iCur = Math.sin(rad);
        var u1 = (100 / 3) + (200 / 3) * Math.cos(rad);
        var u2 = (100 / 3) - (100 / 3) * Math.cos(rad);

        var card = '';
        if (st === 1) card = pillNote(248, 42, 246, 'Cực đại dòng khi di/dt = 0 ⇔ u₁ = u₂ = U_cb', '#0284c7');
        if (st === 2) card = pillNote(248, 42, 246, 'Bảo toàn Q: U_cb = 100 × 30 ÷ 90 = 33.3 V', '#d97706');
        if (st === 3) card = pillNote(248, 42, 246, 'Từ năng max: ½ L I_max² = 0.15 − 0.05 = 0.10 J', '#7c3aed');
        if (st === 4) card = badgeStage4(248, 40, 246, 'Dòng cực đại: I_max = 1 A');

        var ptsI = [];
        for (var d = 0; !(d > 180); d += 6) {
          var iv = Math.sin(d * Math.PI / 180);
          ptsI.push(n1(282 + (d / 180) * 200) + ',' + n1(210 - (iv / 1.2) * 100));
        }

        var svgBody =
          bx(18, 16, 218, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(127, 34, 9.5, 800, 'var(--fg)', 'middle', 'Mạch vòng C₁ – L – C₂ không tắt dần') +
          txt(127, 58, 9.3, 700, '#7c3aed', 'middle', 'L = 0.20 H • C_b = 20 μF') +
          bx(48, 94, 158, 108, 6, 'none', '#0284c7', 2.0) +
          bx(86, 85, 82, 18, 4, 'var(--card)', '#7c3aed', 1.7) +
          txt(127, 98, 9.2, 800, '#7c3aed', 'middle', 'L = 0.20 H') +
          bx(36, 132, 24, 34, 3, 'var(--card)', '#0284c7', 1.7) +
          bx(194, 132, 24, 34, 3, 'var(--card)', '#d97706', 1.7) +
          txt(127, 144, 9.3, 800, '#0284c7', 'middle', 'u₁ = ' + u1.toFixed(1) + ' V') +
          txt(127, 168, 9.3, 800, '#d97706', 'middle', 'u₂ = ' + u2.toFixed(1) + ' V') +
          txt(127, 224, 9.4, 800, st === 4 ? '#059669' : 'var(--fg)', 'middle', 'Dòng i = ' + iCur.toFixed(2) + ' A') +
          txt(127, 248, 9.3, 700, 'var(--muted)', 'middle', 'C₁ = 30 μF (trái) • C₂ = 60 μF (phải)') +

          bx(244, 16, 258, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(373, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đồ thị dòng điện i(φ) qua cuộn cảm') +
          card +
          txt(373, 84, 9.4, 700, 'var(--muted)', 'middle', 'Pha ωt = ' + deg + '° • u₁ − u₂ = ' + (u1 - u2).toFixed(1) + ' V') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + ptsI.join(' ') + '" fill="none" stroke="#059669" stroke-width="2.4"/>' +
          ci(282 + (deg / 180) * 200, 210 - (iCur / 1.2) * 100, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0.0, 0.6, 1.2].map(function (av) {
            return txt(274, 213 - (av / 1.2) * 100, 9.2, 700, 'var(--muted)', 'end', av.toFixed(1));
          }).join('') +
          [0, 90, 180].map(function (dv) {
            return txt(282 + (dv / 180) * 200, 228, 9.2, 700, 'var(--muted)', 'middle', dv + '°');
          }).join('') +
          txt(373, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Đỉnh tại φ = 90° (u₁ = u₂ = 33.3 V): I_max = 1 A' : 'Trục ngang: pha dao động φ = ωt');

        var readoutHtml = st === 4
          ? 'Tại <code>φ = 90°</code> (<code>u₁ = u₂ = 33.33 V</code>): năng lượng từ trường cực đại <code>0.100 J</code> cho cường độ dòng cực đại <code>I_max =</code> <b>1 A</b>.'
          : 'Ở pha <code>φ = ' + deg + '°</code>: <code>u₁ = ' + u1.toFixed(1) + ' V</code>, <code>u₂ = ' + u2.toFixed(1) + ' V</code>, dòng điện qua cuộn cảm là <code>i = ' + iCur.toFixed(2) + ' A</code>.';
        return { valText: deg + '°', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 411-3: Áp suất bức xạ chùm laser 30 kW */
  window.VARIANT_STAGE_CAPTIONS['411-3'] = {
    title: 'Lực Đẩy Áp Suất Bức Xạ Chùm Laser Công Nghiệp (P = 30.0 kW)',
    guide: 'Kéo hệ số phản xạ của bề mặt gương <code>R_px</code> từ <code>0%</code> (vật đen hấp thụ) lên <code>100%</code> (gương phản xạ toàn phần) để đo độ biến thiên xung lượng photon.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chùm laser liên tục công suất <code>P = 30.0 kW</code> chiếu vuông góc vào bề mặt quang học trong chân không (<code>c = 3.00 × 10⁸ m/s</code>).',
      '👣 <b>Bước 1/4:</b> Mỗi giây chùm tia mang năng lượng <code>E = P·1s</code> tương ứng thông lượng xung lượng photon tới <code>dp_tới/dt = P ÷ c = 30000 ÷ (3×10⁸) = 100 μN</code>.',
      '🔎 <b>Bước 2/4:</b> Phần phản xạ ngược chiều <code>R_px</code> mang xung lượng bật ngược <code>−R_px (P ÷ c)</code>, nên lực đẩy tổng cộng là <code>F = (1 + R_px) P ÷ c</code>.',
      '📐 <b>Bước 3/4:</b> Với gương phản xạ toàn phần lý tưởng (<code>R_px = 100% = 1</code>), mỗi photon đổi chiều hoàn toàn truyền xung lượng gấp đôi <code>Δp = 2 p_photon ⇒ F = 2P ÷ c</code>.',
      '🎯 <b>Bước 4/4:</b> Thay <code>P = 3.00 × 10⁴ W</code>: lực đẩy bức xạ điện từ lên gương bằng <code>2 × 100 μN =</code> <b>200 μN</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['411-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🪞 Hệ số phản xạ mặt gương <code>R_px</code>:',
      min: 0, max: 100, step: 10, initVal: 20,
      stageValues: [20, 0, 50, 80, 100],
      render: function (rPct, st) {
        var fMicro = (1 + rPct / 100) * 100;
        var card = '';
        if (st === 1) card = pillNote(250, 42, 242, 'Hấp thụ (R=0): F₀ = P ÷ c = 100 μN', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 242, 'Phản xạ một phần: F = (1 + R_px) P ÷ c', '#d97706');
        if (st === 3) card = pillNote(250, 42, 242, 'Đổi chiều 180° (R=1): Δp = 2p ⇒ F = 2P ÷ c', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 242, 'Lực đẩy bức xạ: F = 200 μN');

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Xung lượng chùm photon laser 30 kW') +
          txt(128, 58, 9.3, 700, '#dc2626', 'middle', 'Phản xạ R_px = ' + rPct + '%') +
          bx(28, 118, 34, 24, 4, 'var(--card)', '#dc2626', 1.8) +
          ln(62, 130, 156, 130, '#dc2626', 4.2, '', 'arr-red') +
          (!(rPct === 0) ? ln(156, 152, 72, 152, '#0284c7', Math.max(1.4, 4.0 * rPct / 100), '', 'arr-blue') : '') +
          bx(160, 86, 14, 110, 3, 'rgba(2,132,199,0.26)', st === 4 ? '#10b981' : '#0284c7', 2.0) +
          ln(176, 141, 176 + fMicro * 0.22, 141, '#059669', 2.8, '', 'arr-green') +
          txt(128, 220, 9.3, 700, 'var(--fg)', 'middle', 'Tới: +P/c • Bật ngược: −R_px(P/c)') +
          txt(128, 248, 9.4, 800, st === 4 ? '#059669' : '#0284c7', 'middle', 'Lực đẩy F = ' + fMicro.toFixed(0) + ' μN') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đồ thị lực bức xạ F (μN) theo R_px') +
          card +
          txt(374, 84, 9.4, 700, 'var(--muted)', 'middle', 'Thông lượng xung lượng tới P ÷ c = 100 μN') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          ln(282, 210 - (100 / 220) * 100, 482, 210 - (200 / 220) * 100, '#0284c7', 2.4) +
          ci(282 + (rPct / 100) * 200, 210 - (fMicro / 220) * 100, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0, 110, 220].map(function (fv) {
            return txt(274, 213 - (fv / 220) * 100, 9.2, 700, 'var(--muted)', 'end', String(fv));
          }).join('') +
          [0, 50, 100].map(function (rv) {
            return txt(282 + (rv / 100) * 200, 228, 9.2, 700, 'var(--muted)', 'middle', rv + '%');
          }).join('') +
          txt(374, 250, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Gương 100%: F = 2 × 30000 ÷ (3×10⁸) = 200 μN' : 'Trục ngang: độ phản xạ gương R_px (%)');

        var readoutHtml = st === 4
          ? 'Với gương phản xạ toàn phần <code>R_px = 100%</code>: <code>F = 2P ÷ c = (2 × 3.00 × 10⁴) ÷ (3.00 × 10⁸) = 2.00 × 10⁻⁴ N =</code> <b>200 μN</b>.'
          : 'Ở hệ số phản xạ <code>R_px = ' + rPct + '%</code>: lực đẩy bức xạ điện từ tác dụng lên gương là <code>F = ' + fMicro.toFixed(0) + ' μN</code>.';
        return { valText: rPct + '%', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 411-4: Khung dây vuông rơi ra khỏi từ trường */
  window.VARIANT_STAGE_CAPTIONS['411-4'] = {
    title: 'Hãm Điện Từ Khung Dây Vuông Rơi Ra Khỏi Từ Trường (B = 0.50 T)',
    guide: 'Kéo tốc độ rơi <code>v</code> của khung dây vuông (<code>a = 10 cm, m = 20 g, R = 0.050 Ω</code>) để tìm điểm cân bằng giữa lực từ cản hướng lên và trọng lực.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khung vuông cạnh <code>a = 0.10 m</code>, khối lượng <code>m = 0.020 kg</code> rơi ra khỏi vùng từ trường <code>B = 0.50 T</code> (cạnh dưới đã ra ngoài, cạnh trên còn trong từ trường).',
      '👣 <b>Bước 1/4:</b> Cạnh trên cắt từ thông sinh suất điện động cảm ứng <code>e_c = B a v</code> và dòng cảm ứng <code>I = B a v ÷ R</code>.',
      '🔎 <b>Bước 2/4:</b> Theo định luật Lenz, lực từ tác dụng lên cạnh trên hướng thẳng đứng lên trên với độ lớn <code>F_từ = B I a = (B² a² ÷ R) v</code>.',
      '📐 <b>Bước 3/4:</b> Khung rơi đều ổn định khi <code>F_từ = mg ⇒ v_gh = mgR ÷ (B² a²)</code> với <code>mg = 0.200 N</code> và <code>B²a² ÷ R = 0.050 N·s/m</code>.',
      '🎯 <b>Bước 4/4:</b> Cân bằng lực đạt được chính xác tại tốc độ giới hạn <code>v_gh = 0.200 ÷ 0.050 =</code> <b>4 m/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['411-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⬇️ Tốc độ rơi thử <code>v</code>:',
      min: 1.0, max: 5.5, step: 0.5, initVal: 1.5,
      stageValues: [1.5, 2.0, 2.5, 3.5, 4.0],
      render: function (v, st) {
        var fMag = 0.050 * v;
        var wG = 0.200;
        var iInd = 1.0 * v;

        var card = '';
        if (st === 1) card = pillNote(250, 42, 242, 'Cảm ứng cạnh trên: I = B a v ÷ R', '#0284c7');
        if (st === 2) card = pillNote(250, 42, 242, 'Lực hãm Lenz: F_từ = (B²a² ÷ R)v = 0.05v', '#d97706');
        if (st === 3) card = pillNote(250, 42, 242, 'Rơi đều F_từ = mg ⇒ v_gh = mgR ÷ (B²a²)', '#7c3aed');
        if (st === 4) card = badgeStage4(250, 40, 242, 'Tốc độ ổn định: 4 m/s');

        var crosses = '';
        [54, 96, 138, 180].forEach(function (cx) {
          [82, 114].forEach(function (cy) {
            crosses += bFieldCross(cx, cy, 6.5);
          });
        });

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Khung vuông đi ra khỏi vùng B = 0.50 T') +
          txt(128, 56, 9.3, 700, '#0284c7', 'middle', 'Dòng cảm ứng I = ' + iInd.toFixed(2) + ' A') +
          bx(36, 66, 184, 68, 4, 'rgba(2,132,199,0.10)', '#0284c7', 1.3) +
          crosses +
          bx(88, 106, 80, 76, 2, 'none', '#d97706', 2.6) +
          ln(128, 106, 128, 106 - fMag * 150, '#059669', 2.4, '', 'arr-green') +
          ln(128, 182, 128, 212, '#dc2626', 2.4, '', 'arr-red') +
          txt(128, 230, 9.3, 700, '#059669', 'middle', 'F_từ = ' + fMag.toFixed(3) + ' N (hướng lên)') +
          txt(128, 250, 9.3, 700, '#dc2626', 'middle', 'Trọng lực mg = 0.200 N (hướng xuống)') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'So sánh lực hãm từ F_từ(v) & trọng lực mg') +
          card +
          txt(374, 84, 9.4, 700, 'var(--muted)', 'middle', 'Hợp lực ròng: mg − F_từ = ' + (wG - fMag).toFixed(3) + ' N') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          ln(282, 210 - (0.200 / 0.300) * 100, 484, 210 - (0.200 / 0.300) * 100, '#dc2626', 1.7, '5 3') +
          ln(282, 210 - (0.050 / 0.300) * 100, 482, 210 - (0.275 / 0.300) * 100, '#059669', 2.4) +
          ci(282 + ((v - 1.0) / 4.5) * 200, 210 - (fMag / 0.300) * 100, 4.8, st === 4 ? '#10b981' : '#0284c7', '#ffffff', 1.5) +
          [0.0, 0.15, 0.30].map(function (fv) {
            return txt(268, 210 - (fv / 0.30) * 100, 9.2, 700, 'var(--muted)', 'end', fv.toFixed(2));
          }).join('') +
          [1.0, 2.5, 5.5].map(function (vv) {
            return txt(282 + ((vv - 1.0) / 4.5) * 200, 230, 9.2, 700, 'var(--muted)', 'middle', vv.toFixed(1));
          }).join('') +
          txt(374, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Giao điểm F_từ = mg = 0.20 N ⇒ v_gh = 4 m/s' : 'Trục ngang: tốc độ rơi v (m/s)');

        var readoutHtml = st === 4
          ? 'Tại <code>v = 4.0 m/s</code>: lực từ cản <code>F_từ = 0.200 N</code> cân bằng hoàn toàn với <code>mg = 0.200 N</code> ⇒ tốc độ rơi đều ổn định bằng <b>4 m/s</b>.'
          : 'Khi <code>v = ' + v.toFixed(1) + ' m/s</code>: <code>F_từ = ' + fMag.toFixed(3) + ' N</code> so với <code>mg = 0.200 N</code> (gia tốc tức thời <code>a = ' + ((wG - fMag) / 0.020).toFixed(2) + ' m/s²</code>).';
        return { valText: v.toFixed(1) + ' m/s', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 412 — SÓNG DE BROGLIE, HỐ THẾ LƯỢNG TỬ 1D, DOPPLER TƯƠNG ĐỐI & LỖ ĐEN
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_412_debroglie_well = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Electron đứng yên được tăng tốc qua hiệu điện thế <code>U</code> trong súng phóng điện tử. Kéo <code>U</code> từ <code>25 V</code> tới <code>250 V</code> để xem bước sóng vật chất co ngắn!',
    '👣 <b>Bước 1/4 (Động năng – xung lượng):</b> Trong giới hạn phi tương đối tính, công điện trường chuyển thành động năng <code>eU = p² ÷ (2m_e) ⇒ p = √(2 m_e e U)</code>.',
    '🔎 <b>Bước 2/4 (Hệ thức lượng tử de Broglie):</b> Bước sóng vật chất gắn với xung lượng hạt là <code>λ = h ÷ p = h ÷ √(2 m_e e U)</code>.',
    '📐 <b>Bước 3/4 (Thay hằng số chuẩn SI):</b> Với <code>h = 6.626×10⁻³⁴ J·s</code>, <code>m_e = 9.109×10⁻³¹ kg</code>, <code>e = 1.602×10⁻¹⁹ C</code> ta có <code>λ ≈ 1226.4 ÷ √U (pm)</code> (<code>v/c ≈ 0.024 ≪ 1</code>).',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tại <code>U = 150.0 V</code>: bước sóng de Broglie của chùm electron bằng <code>100.14 pm ≈</code> <b>100.1 pm</b> (cỡ khoảng cách mạng tinh thể)!'
  ];

  window.VIZ_REGISTRY.phys_412_debroglie_well = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Hiệu điện thế tăng tốc <code>U</code>:',
      min: 25, max: 250, step: 25, initVal: 50,
      stageValues: [50, 75, 125, 200, 150],
      render: function (uVolt, st) {
        var pMom = Math.pow(2 * 9.109e-31 * 1.602e-19 * uVolt, 0.5);
        var lamPm = (6.626e-34 / pMom) * 1e12;
        var wavePts = [];
        var wPeriod = Math.max(14, (lamPm / 250) * 48);
        for (var wx = 86; !(wx > 224); wx += 3) {
          var wy = 146 - 24 * Math.sin(((wx - 86) / wPeriod) * 2 * Math.PI);
          wavePts.push(n1(wx) + ',' + n1(wy));
        }

        var card = '';
        if (st === 1) card = pillNote(248, 42, 246, 'Xung lượng: p = √(2 m_e e U)', '#0284c7');
        if (st === 2) card = pillNote(248, 42, 246, 'Sóng vật chất: λ = h ÷ √(2 m_e e U)', '#d97706');
        if (st === 3) card = pillNote(248, 42, 246, 'Hệ số chuẩn: λ(pm) ≈ 1226.4 ÷ √U', '#7c3aed');
        if (st === 4) card = badgeStage4(248, 40, 246, 'Bước sóng: λ = 100.1 pm');

        var pts = [];
        for (var uv = 25; !(uv > 250); uv += 12.5) {
          var lp = (6.626e-34 / Math.pow(2 * 9.109e-31 * 1.602e-19 * uv, 0.5)) * 1e12;
          pts.push(n1(282 + ((uv - 25) / 225) * 200) + ',' + n1(210 - ((lp - 50) / 210) * 102));
        }

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Súng tăng tốc & Sóng vật chất electron') +
          txt(128, 58, 9.3, 700, '#0284c7', 'middle', 'Điện áp tăng tốc U = ' + uVolt + ' V') +
          ln(42, 108, 42, 184, '#dc2626', 3.0) +
          ln(78, 108, 78, 134, '#0284c7', 3.0) +
          ln(78, 158, 78, 184, '#0284c7', 3.0) +
          ci(48, 146, 4.5, '#d97706', '', 0) +
          ln(54, 146, 76, 146, '#d97706', 2.0, '', 'arr-amber') +
          '<polyline points="' + wavePts.join(' ') + '" fill="none" stroke="' + (st === 4 ? '#059669' : '#7c3aed') + '" stroke-width="2.3"/>' +
          txt(128, 218, 9.3, 700, 'var(--muted)', 'middle', 'Bó sóng phẳng PSI ~ exp(i p x / ħ)') +
          txt(128, 248, 9.5, 800, st === 4 ? '#059669' : '#7c3aed', 'middle', 'λ = ' + lamPm.toFixed(1) + ' pm') +

          bx(246, 16, 256, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(374, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đường cong de Broglie λ (pm) theo U (V)') +
          card +
          txt(374, 84, 9.4, 700, 'var(--muted)', 'middle', 'U tăng gấp 4 ⇒ bước sóng giảm một nửa') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          ci(282 + ((uVolt - 25) / 225) * 200, 210 - ((lamPm - 50) / 210) * 102, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [50, 155, 260].map(function (yv) {
            return txt(268, 210 - ((yv - 50) / 210) * 102, 9.2, 700, 'var(--muted)', 'end', String(yv));
          }).join('') +
          [25, 135, 250].map(function (xv) {
            return txt(282 + ((xv - 25) / 225) * 200, 230, 9.2, 700, 'var(--muted)', 'middle', xv + 'V');
          }).join('') +
          txt(374, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tại U = 150 V ⇒ λ = 100.14 pm ≈ 100.1 pm' : 'Trục ngang: điện áp tăng tốc U (V)');

        var readoutHtml = st === 4
          ? 'Tại <code>U = 150.0 V</code>: <code>λ = h ÷ √(2 m_e e U) = 1.0014 × 10⁻¹⁰ m = 100.14 pm</code> ⇒ làm tròn 1 chữ số thập phân bằng <b>100.1 pm</b>.'
          : 'Với điện áp <code>U = ' + uVolt + ' V</code>: electron đạt bước sóng vật chất de Broglie <code>λ = ' + lamPm.toFixed(1) + ' pm</code>.';
        return { valText: uVolt + ' V', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 412-2: Hố thế lượng tử sâu vô hạn 1D */
  window.VARIANT_STAGE_CAPTIONS['412-2'] = {
    title: 'Hố Thế Vuông Sâu Vô Hạn 1D (E₁ = 1.50 eV): Nhảy Mức n = 1 → n = 3',
    guide: 'Điều chỉnh năng lượng photon kích thích <code>E_γ</code> để dò cộng hưởng hấp thụ đưa hạt từ trạng thái cơ bản <code>n = 1</code> lên trạng thái kích thích thứ hai <code>n = 3</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hạt lượng tử ở trạng thái cơ bản <code>n = 1</code> (<code>E₁ = 1.50 eV</code>, hàm sóng <code>ψ₁</code> có 1 bụng sóng) trong hố thế sâu vô hạn rộng <code>L</code>.',
      '👣 <b>Bước 1/4:</b> Cảnh giác bẫy thuật ngữ: mức <code>n = 2</code> (<code>E₂ = 4 E₁ = 6.00 eV</code>, <code>ΔE = 4.50 eV</code>) chỉ là <i>trạng thái kích thích thứ nhất</i>!',
      '🔎 <b>Bước 2/4:</b> <i>Trạng thái kích thích thứ hai</i> ứng với số lượng tử <code>n = 3</code> (hàm sóng dừng <code>ψ₃</code> có 3 nửa bước sóng, năng lượng <code>E₃ = 3² E₁ = 13.50 eV</code>).',
      '📐 <b>Bước 3/4:</b> Tiên đề hấp thụ cộng hưởng Bohr: photon phải mang đúng hiệu năng lượng <code>ΔE = E₃ − E₁ = (9 − 1) E₁ = 8 E₁</code>.',
      '🎯 <b>Bước 4/4:</b> Tại <code>E_γ = 8 × 1.50 =</code> <b>12 eV</b>, hạt hấp thụ cộng hưởng nhảy trực tiếp từ <code>ψ₁</code> lên trạng thái kích thích thứ hai <code>ψ₃</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['412-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔮 Năng lượng photon tới <code>E_γ</code>:',
      min: 2.0, max: 14.5, step: 0.5, initVal: 3.0,
      stageValues: [3.0, 4.5, 8.0, 10.5, 12.0],
      render: function (ePh, st) {
        var eReach = 1.5 + ePh;
        var yE = function (ev) { return 216 - (ev / 15.5) * 140; };
        var nWave = st === 4 ? 3 : (Math.abs(ePh - 4.5) < 0.05 ? 2 : 1);
        var yBase = yE(nWave * nWave * 1.5);
        var wPts = [];
        for (var s = 0; !(s > 40); s += 1) {
          var frac = s / 40;
          var wx = 58 + frac * 140;
          var wy = yBase - 15 * Math.sin(nWave * Math.PI * frac);
          wPts.push(n1(wx) + ',' + n1(wy));
        }

        var card = '';
        if (st === 1) card = pillNote(246, 42, 248, 'Bẫy! n = 2 (E₂ = 6.0 eV) là kích thích thứ NHẤT', '#d97706');
        if (st === 2) card = pillNote(246, 42, 248, 'Kích thích thứ HAI là n = 3 ⇒ E₃ = 9 E₁ = 13.5 eV', '#0284c7');
        if (st === 3) card = pillNote(246, 42, 248, 'Hấp thụ cộng hưởng: ΔE = E₃ − E₁ = 8 E₁', '#7c3aed');
        if (st === 4) card = badgeStage4(246, 40, 248, 'Năng lượng photon: 12 eV');

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Giản đồ mức năng lượng & sóng dừng ψ_n') +
          txt(128, 56, 9.3, 700, '#7c3aed', 'middle', 'V = ∞ ở hai vách x = 0 và x = L') +
          ln(58, 72, 58, 220, 'var(--fg)', 2.4) +
          ln(198, 72, 198, 220, 'var(--fg)', 2.4) +
          ln(58, 220, 198, 220, 'var(--fg)', 2.4) +
          [1, 2, 3].map(function (n) {
            var ev = n * n * 1.5;
            return ln(58, yE(ev), 198, yE(ev), n === 3 && st === 4 ? '#10b981' : 'var(--muted)', 1.4, '4 3');
          }).join('') +
          '<polyline points="' + wPts.join(' ') + '" fill="none" stroke="' + (st === 4 ? '#059669' : '#0284c7') + '" stroke-width="2.4"/>' +
          ln(128, yE(1.5), 128, yE(eReach), st === 4 ? '#10b981' : '#dc2626', 2.2, '', st === 4 ? 'arr-green' : 'arr-red') +
          txt(128, 248, 9.4, 800, st === 4 ? '#059669' : 'var(--fg)', 'middle', 'Mức vươn tới: E₁ + E_γ = ' + eReach.toFixed(1) + ' eV') +

          bx(244, 16, 258, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(373, 34, 9.6, 800, 'var(--fg)', 'middle', 'Phổ mức lượng tử hóa E_n = n² E₁') +
          card +
          txt(373, 92, 9.4, 700, 'var(--fg)', 'middle', 'n = 1 (Cơ bản): E₁ = 1² × 1.50 = 1.50 eV') +
          txt(373, 126, 9.4, 700, '#d97706', 'middle', 'n = 2 (Kích thích 1): E₂ = 4 × 1.50 = 6.00 eV') +
          txt(373, 160, 9.4, 800, st === 4 ? '#059669' : '#0284c7', 'middle', 'n = 3 (Kích thích 2): E₃ = 9 × 1.50 = 13.50 eV') +
          txt(373, 198, 9.4, 700, 'var(--muted)', 'middle', 'Độ lệch so với mức n = 3: ' + (eReach - 13.5).toFixed(1) + ' eV') +
          txt(373, 248, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Cộng hưởng hoàn hảo: ΔE = 13.5 − 1.5 = 12 eV' : 'Chỉ hấp thụ khi E₁ + E_γ trùng khít mức E_n');

        var readoutHtml = st === 4
          ? 'Trạng thái kích thích thứ hai là <code>n = 3</code> (<code>E₃ = 9 × 1.50 = 13.50 eV</code>) ⇒ photon cần hấp thụ <code>ΔE = 13.50 − 1.50 =</code> <b>12 eV</b>.'
          : 'Photon <code>E_γ = ' + ePh.toFixed(1) + ' eV</code> nâng tổng năng lượng lên <code>' + eReach.toFixed(1) + ' eV</code> (' + (Math.abs(ePh - 4.5) < 0.05 ? 'mới chạm mức kích thích thứ nhất n = 2' : 'chưa trùng mức kích thích thứ hai E₃ = 13.5 eV') + ').';
        return { valText: ePh.toFixed(1) + ' eV', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 412-3: Dịch chuyển đỏ Doppler tương đối tính Quasar */
  window.VARIANT_STAGE_CAPTIONS['412-3'] = {
    title: 'Dịch Chuyển Đỏ Doppler Tương Đối Tính Của Chuẩn Tinh (v = 0.60 c, λ₀ = 400 nm)',
    guide: 'Kéo tốc độ lùi xa tương đối <code>β = v ÷ c</code> từ <code>0.10</code> tới <code>0.75</code> để so sánh hiệu ứng giãn bước sóng tương đối tính với công thức cổ điển.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vạch phát xạ nguyên tử của chuẩn tinh có bước sóng riêng màu tím <code>λ₀ = 400 nm</code> bị kéo dãn về phía đỏ khi nguồn lùi xa Trái Đất.',
      '👣 <b>Bước 1/4:</b> Hai hiệu ứng kết hợp: nguồn chạy lùi kéo giãn khoảng cách đỉnh sóng theo thừa số <code>(1 + β)</code> đồng thời giãn thời gian Lorentz làm chu kỳ tăng <code>γ = 1 ÷ √(1 − β²)</code>.',
      '🔎 <b>Bước 2/4:</b> Nhân hai hiệu ứng cho công thức Doppler dọc tương đối tính: <code>λ = λ₀ (1 + β) ÷ √(1 − β²) = λ₀ √[(1 + β) ÷ (1 − β)]</code>.',
      '📐 <b>Bước 3/4:</b> Tại tốc độ lùi <code>β = 0.60</code>: tỉ số dưới căn là <code>(1 + 0.60) ÷ (1 − 0.60) = 1.60 ÷ 0.40 = 4 ⇒ √4 = 2.00</code>.',
      '🎯 <b>Bước 4/4:</b> Bước sóng thu được trên Trái Đất tăng gấp đôi lên <code>2 × 400 nm =</code> <b>800 nm</b> (cận hồng ngoại, độ dịch đỏ <code>z = 1.00</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['412-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌌 Tốc độ lùi xa <code>β = v ÷ c</code>:',
      min: 0.10, max: 0.75, step: 0.05, initVal: 0.20,
      stageValues: [0.20, 0.35, 0.50, 0.45, 0.60],
      render: function (beta, st) {
        var factor = Math.pow((1 + beta) / (1 - beta), 0.5);
        var lamObs = 400 * factor;
        var lamClass = 400 * (1 + beta);

        var card = '';
        if (st === 1) card = pillNote(246, 42, 248, 'Giãn không gian (1 + β) × Giãn thời gian γ', '#0284c7');
        if (st === 2) card = pillNote(246, 42, 248, 'λ = λ₀ √[(1 + β) ÷ (1 − β)]', '#d97706');
        if (st === 3) card = pillNote(246, 42, 248, 'Với β = 0.60: √(1.60 ÷ 0.40) = √4 = 2', '#7c3aed');
        if (st === 4) card = badgeStage4(246, 40, 248, 'Bước sóng thu được: 800 nm');

        var ptsRel = [];
        var ptsCl = [];
        for (var b = 0.10; !(b > 0.751); b += 0.05) {
          var lr = 400 * Math.pow((1 + b) / (1 - b), 0.5);
          var lc = 400 * (1 + b);
          var px = 282 + ((b - 0.10) / 0.65) * 200;
          ptsRel.push(n1(px) + ',' + n1(210 - ((lr - 400) / 700) * 102));
          ptsCl.push(n1(px) + ',' + n1(210 - ((lc - 400) / 700) * 102));
        }

        var wPts = [];
        var per = 14 * factor;
        for (var wx = 54; !(wx > 196); wx += 3) {
          wPts.push(n1(wx) + ',' + n1(142 - 18 * Math.sin(((wx - 54) / per) * 2 * Math.PI)));
        }

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Phổ vạch từ Chuẩn tinh tới Trái Đất') +
          txt(128, 58, 9.3, 700, '#7c3aed', 'middle', 'Phát riêng λ₀ = 400 nm • v = ' + beta.toFixed(2) + ' c') +
          ci(44, 142, 10, '#0284c7', '#ffffff', 1.4) +
          ci(206, 142, 10, '#d97706', '#ffffff', 1.4) +
          '<polyline points="' + wPts.join(' ') + '" fill="none" stroke="' + (st === 4 ? '#dc2626' : '#7c3aed') + '" stroke-width="2.2"/>' +
          txt(44, 184, 9.2, 700, '#0284c7', 'middle', 'Trái Đất') +
          txt(196, 184, 9.2, 700, '#d97706', 'middle', 'Quasar →') +
          txt(128, 218, 9.3, 700, 'var(--muted)', 'middle', 'Cổ điển (sai): ' + lamClass.toFixed(0) + ' nm') +
          txt(128, 248, 9.5, 800, st === 4 ? '#059669' : '#dc2626', 'middle', 'Thu được: λ = ' + lamObs.toFixed(1) + ' nm') +

          bx(244, 16, 258, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(373, 34, 9.6, 800, 'var(--fg)', 'middle', 'Bước sóng quan sát λ (nm) theo β = v/c') +
          card +
          txt(373, 84, 9.4, 700, 'var(--muted)', 'middle', 'Hệ số dịch đỏ z = (λ − λ₀) ÷ λ₀ = ' + (factor - 1).toFixed(2)) +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          '<polyline points="' + ptsCl.join(' ') + '" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<polyline points="' + ptsRel.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
          ci(282 + ((beta - 0.10) / 0.65) * 200, 210 - ((lamObs - 400) / 700) * 102, 4.8, st === 4 ? '#10b981' : '#0284c7', '#ffffff', 1.5) +
          [400, 750, 1100].map(function (lv) {
            return txt(268, 210 - ((lv - 400) / 700) * 102, 9.2, 700, 'var(--muted)', 'end', String(lv));
          }).join('') +
          [0.10, 0.40, 0.75].map(function (bv) {
            return txt(282 + ((bv - 0.10) / 0.65) * 200, 230, 9.2, 700, 'var(--muted)', 'middle', bv.toFixed(2));
          }).join('') +
          txt(373, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tại v = 0.60 c: λ = 400 × √(1.6 ÷ 0.4) = 800 nm' : 'Đỏ liền: Tương đối tính • Xám đứt: Cổ điển');

        var readoutHtml = st === 4
          ? 'Khi chuẩn tinh lùi xa với <code>v = 0.60 c</code>: <code>λ = 400 × √[(1 + 0.60) ÷ (1 − 0.60)] = 400 × 2 =</code> <b>800 nm</b>.'
          : 'Ở tốc độ <code>v = ' + beta.toFixed(2) + ' c</code>: bước sóng dịch chuyển đỏ tương đối tính thu được là <code>λ = ' + lamObs.toFixed(1) + ' nm</code>.';
        return { valText: beta.toFixed(2) + ' c', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* 412-4: Chân trời sự kiện lỗ đen Schwarzschild */
  window.VARIANT_STAGE_CAPTIONS['412-4'] = {
    title: 'Bán Kính Chân Trời Sự Kiện Lỗ Đen Schwarzschild (M = 2.70 × 10³¹ kg)',
    guide: 'Kéo khối lượng lỗ đen <code>M</code> (theo đơn vị <code>×10³¹ kg</code>) để quan sát sự mở rộng tuyến tính của chân trời sự kiện <code>r_s = 2GM ÷ c²</code> và mặt cầu photon.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Lỗ đen sao không quay uốn cong không–thời gian xung quanh, tạo nên ranh giới một chiều gọi là chân trời sự kiện Schwarzschild.',
      '👣 <b>Bước 1/4:</b> Tại bán kính chân trời <code>r_s</code>, nón ánh sáng nghiêng hẳn vào trong (trùng hình thức ngưỡng vận tốc thoát <code>v_th = √(2GM ÷ r_s) = c</code>).',
      '🔎 <b>Bước 2/4:</b> Nghiệm chính xác Schwarzschild của phương trình trường Einstein cho <code>r_s = 2GM ÷ c²</code> (tỉ lệ bậc nhất với khối lượng <code>M</code>).',
      '📐 <b>Bước 3/4:</b> Thay <code>G = 6.67 × 10⁻¹¹ N·m²/kg²</code>, <code>M = 2.70 × 10³¹ kg</code> và <code>c² = 9.00 × 10¹⁶ m²/s²</code>: <code>2GM = 3.6018 × 10²¹ m³/s²</code>.',
      '🎯 <b>Bước 4/4:</b> Chia cho <code>c²</code> thu được <code>r_s = 4.002 × 10⁴ m =</code> <b>40.02 km</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['412-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🕳️ Khối lượng lỗ đen <code>M</code>:',
      min: 0.90, max: 3.60, step: 0.30, initVal: 1.50,
      stageValues: [1.50, 1.80, 2.10, 3.30, 2.70],
      render: function (mUnit, st) {
        var rsKm = (2 * 6.67 * mUnit) / 0.90;
        var rPix = 12 + (rsKm / 60) * 34;

        var card = '';
        if (st === 1) card = pillNote(246, 42, 248, 'Ngưỡng không lối thoát: √(2GM ÷ r_s) = c', '#0284c7');
        if (st === 2) card = pillNote(246, 42, 248, 'Nghiệm Schwarzschild: r_s = 2 G M ÷ c²', '#d97706');
        if (st === 3) card = pillNote(246, 42, 248, '2GM = 2 × 6.67×10⁻¹¹ × 2.70×10³¹ = 3.6018×10²¹', '#7c3aed');
        if (st === 4) card = badgeStage4(246, 40, 248, 'Bán kính chân trời: 40.02 km');

        var svgBody =
          bx(18, 16, 220, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(128, 34, 9.5, 800, 'var(--fg)', 'middle', 'Không–thời gian cong & Chân trời lỗ đen') +
          txt(128, 58, 9.3, 700, '#7c3aed', 'middle', 'M = ' + mUnit.toFixed(2) + ' × 10³¹ kg') +
          ci(128, 146, rPix * 1.5, 'none', '#d97706', 1.5) +
          ci(128, 146, rPix, '#0f172a', st === 4 ? '#10b981' : '#7c3aed', 2.4) +
          ln(128, 146, 128 + rPix, 146, '#10b981', 1.8) +
          txt(128, 222, 9.3, 700, '#d97706', 'middle', 'Vòng ngoài: mặt cầu photon 1.5 r_s') +
          txt(128, 248, 9.5, 800, st === 4 ? '#059669' : '#0284c7', 'middle', 'r_s = ' + rsKm.toFixed(2) + ' km') +

          bx(244, 16, 258, 246, 9, 'var(--card-alt)', 'var(--border)', 1.2) +
          txt(373, 34, 9.6, 800, 'var(--fg)', 'middle', 'Đồ thị tuyến tính r_s (km) theo khối lượng M') +
          card +
          txt(373, 84, 9.4, 700, 'var(--muted)', 'middle', 'Hệ số tỷ lệ 2G ÷ c² ≈ 1.482 × 10⁻²⁷ m/kg') +
          ln(282, 106, 282, 210, 'var(--fg)', 1.4) +
          ln(282, 210, 486, 210, 'var(--fg)', 1.4) +
          ln(282, 210 - (13.34 / 60) * 102, 482, 210 - (53.36 / 60) * 102, '#0284c7', 2.4) +
          ci(282 + ((mUnit - 0.90) / 2.70) * 200, 210 - (rsKm / 60) * 102, 4.8, st === 4 ? '#10b981' : '#dc2626', '#ffffff', 1.5) +
          [0, 30, 60].map(function (kv) {
            return txt(268, 210 - (kv / 60) * 102, 9.2, 700, 'var(--muted)', 'end', String(kv));
          }).join('') +
          [0.9, 2.25, 3.6].map(function (mv) {
            return txt(282 + ((mv - 0.90) / 2.70) * 200, 230, 9.2, 700, 'var(--muted)', 'middle', mv.toFixed(2));
          }).join('') +
          txt(373, 252, 9.4, 800, st === 4 ? '#059669' : 'var(--muted)', 'middle', st === 4 ? 'Tại M = 2.70 × 10³¹ kg ⇒ r_s = 40.02 km' : 'Trục ngang: khối lượng M (×10³¹ kg)');

        var readoutHtml = st === 4
          ? 'Với <code>M = 2.70 × 10³¹ kg</code>: <code>r_s = 2GM ÷ c² = (2 × 6.67×10⁻¹¹ × 2.70×10³¹) ÷ (9.00×10¹⁶) = 40020 m =</code> <b>40.02 km</b>.'
          : 'Với lỗ đen khối lượng <code>M = ' + mUnit.toFixed(2) + ' × 10³¹ kg</code>: bán kính chân trời sự kiện Schwarzschild là <code>r_s = ' + rsKm.toFixed(2) + ' km</code>.';
        return { valText: mUnit.toFixed(2) + ' ×10³¹ kg', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };
})();
