/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — PHÒNG THÍ NGHIỆM ẢO TƯƠNG TÁC MỞ RỘNG (EXT 3)
   Chuyên đề: 214, 215, 309, 310, 311 (20 Phòng Thí Nghiệm SVG 5 Bước = 100 Trạng Thái)
   Anti-Spoiler Stage 0 • Stage-4 Answer Lock • Chuẩn Hình Học viewBox 520x276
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
      '<marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/></marker>',
      '<marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/></marker>',
      '<marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/></marker>',
      '<marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/></marker>',
      '<marker id="arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed"/></marker>',
      '</defs>'
    ].join('');
  }

  function txt(x, y, content, fill, size, anchor, weight) {
    const sz = size || 9.6;
    const anc = anchor || 'start';
    const wt = weight || '700';
    const col = fill || 'var(--fg)';
    return '<text x="' + Number(x).toFixed(1) + '" y="' + Number(y).toFixed(1) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + wt + '" fill="' + col + '">' + content + '</text>';
  }

  function pillNote(x, y, w, text, color) {
    const col = color || '#0284c7';
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="21" rx="6" fill="var(--card-alt)" stroke="' + col + '" stroke-width="1.3"/>' +
      txt(x + w / 2, y + 14.4, text, col, 9.5, 'middle', '700') + '</g>';
  }

  function badgeStage4(x, y, w, text) {
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="24" rx="7" fill="var(--card)" stroke="#10b981" stroke-width="2.2"/>' +
      txt(x + w / 2, y + 16.2, text, '#059669', 10.6, 'middle', '800') + '</g>';
  }

  function springH(x1, x2, y, coils, amp) {
    const n = coils || 7;
    const a = amp || 6;
    const dx = (x2 - x1) / (n * 2 + 2);
    let d = 'M ' + x1.toFixed(1) + ' ' + y.toFixed(1) + ' L ' + (x1 + dx).toFixed(1) + ' ' + y.toFixed(1);
    for (let i = 0; i < n * 2; i++) {
      const dir = (i % 2 === 0) ? -1 : 1;
      const nx = x1 + dx * (i + 1.5);
      d += ' L ' + nx.toFixed(1) + ' ' + (y + dir * a).toFixed(1);
    }
    d += ' L ' + (x2 - dx).toFixed(1) + ' ' + y.toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y.toFixed(1);
    return d;
  }

  function mountInteractiveLab(mountEl, opts) {
    mountEl.innerHTML = [
      '<div class="viz-svg-wrap"><svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="' + (opts.aria || 'Thí nghiệm Vật lí ảo') + '"></svg></div>',
      '<div class="viz-controls">',
      '<div class="ctrl-row"><span>' + opts.sliderLabel + '</span><strong id="phys-ctrl-val" class="readout-mono"></strong></div>',
      '<input type="range" id="phys-ctrl-slider" class="ctrl-slider" min="' + opts.min + '" max="' + opts.max + '" step="' + opts.step + '" value="' + opts.initVal + '" />',
      (opts.extraControlsHtml || ''),
      '<div class="readout-box" id="phys-readout"></div></div>'
    ].join('');
    const svg = mountEl.querySelector('svg');
    const slider = mountEl.querySelector('#phys-ctrl-slider');
    const valEl = mountEl.querySelector('#phys-ctrl-val');
    const readout = mountEl.querySelector('#phys-readout');
    let stage = 0;

    function update() {
      const val = parseFloat(slider.value);
      const res = opts.render(val, stage, mountEl);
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
     CHUYÊN ĐỀ 214 — DẪN NHIỆT FOURIER, ĐỘNG CƠ NHIỆT, NEWTON & ĐÓNG BĂNG
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_214_heat_engine_cond = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Vách lò 2 lớp cùng bề dày <code>d</code> (gạch <code>k₁ = 0.80</code> ở <code>110 °C</code>; xốp <code>k₂ = 0.10</code> ở <code>20 °C</code>). Kéo thử nhiệt độ mặt tiếp giáp <code>t_g</code>!',
    '👣 <b>Bước 1/4 (Liên tục thông lượng):</b> Ở chế độ truyền nhiệt dừng, không có nhiệt tích tụ tại mặt phân cách nên dòng nhiệt qua hai lớp phải bằng nhau: <code>J₁ = J₂</code>.',
    '🔎 <b>Bước 2/4 (Tương tự điện trở nhiệt):</b> Lớp xốp dẫn nhiệt kém gấp <code>8 lần</code> lớp gạch (<code>R_th2 = 8 R_th1</code>) nên phải gánh độ sụt nhiệt gấp <code>8 lần</code> lớp gạch!',
    '📐 <b>Bước 3/4 (Phương trình Fourier):</b> Thiết lập cân bằng <code>0.80 × (110 − t_g) = 0.10 × (t_g − 20) ⇔ 8(110 − t_g) = t_g − 20</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Cân bằng dòng nhiệt xác định chính xác nhiệt độ mặt tiếp giáp là <b>100 °C</b> (chứ không phải trung bình cộng 65 °C!).'
  ];

  window.VIZ_REGISTRY.phys_214_heat_engine_cond = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Nhiệt độ thử tại mặt tiếp giáp <code>t_g</code>:',
      min: 35, max: 105, step: 1, initVal: 65,
      stageValues: [65, 78, 88, 96, 100],
      render: function (tg, st) {
        const j1 = 0.80 * (110 - tg);
        const j2 = 0.10 * (tg - 20);
        const diff = Math.abs(j1 - j2);
        const ty = function (t) { return 220 - ((t - 10) / 110) * 148; };
        const w1 = clamp(j1 * 3.8, 4, 195);
        const w2 = clamp(j2 * 3.8, 4, 195);
        const svgBody = [
          txt(154, 25, 'Vách tường ghép 2 lớp (cùng bề dày d)', 'var(--fg)', 9.9, 'middle', '800'),
          txt(104, 43, 'Gạch k₁ = 0.80', '#dc2626', 9.3, 'middle', '800'),
          txt(204, 43, 'Xốp k₂ = 0.10', '#0284c7', 9.3, 'middle', '800'),
          '<rect x="54" y="54" width="100" height="170" fill="rgba(220,38,38,0.13)" stroke="#dc2626" stroke-width="1.8"/>',
          '<rect x="154" y="54" width="100" height="170" fill="rgba(2,132,199,0.13)" stroke="#0284c7" stroke-width="1.8"/>',
          '<line x1="154" y1="50" x2="154" y2="228" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>',
          '<polyline points="54,' + ty(110).toFixed(1) + ' 154,' + ty(tg).toFixed(1) + ' 254,' + ty(20).toFixed(1) + '" fill="none" stroke="#d97706" stroke-width="2.8"/>',
          '<circle cx="54" cy="' + ty(110).toFixed(1) + '" r="4.2" fill="#dc2626"/>',
          '<circle cx="154" cy="' + ty(tg).toFixed(1) + '" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/>',
          '<circle cx="254" cy="' + ty(20).toFixed(1) + '" r="4.2" fill="#0284c7"/>',
          txt(48, 86, '110°C', '#dc2626', 9.3, 'end', '800'),
          txt(259, 208, '20°C', '#0284c7', 9.3, 'start', '800'),
          '<line x1="74" y1="152" x2="134" y2="152" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>',
          '<line x1="174" y1="152" x2="234" y2="152" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-blue)"/>',
          txt(154, 243, 'Mặt tiếp giáp thử: t_g = ' + tg + ' °C', '#7c3aed', 9.6, 'middle', '800'),
          txt(154, 261, st === 4 ? 'Độ dốc nhiệt lớp xốp gấp 8 lần lớp gạch' : 'Kéo t_g để cân bằng thông lượng J₁ và J₂', 'var(--muted)', 9.2, 'middle', '700'),

          txt(394, 25, 'Thông lượng nhiệt J·d (W/m)', 'var(--fg)', 9.9, 'middle', '800'),
          txt(290, 50, 'J₁·d = k₁(110 − t_g) = ' + j1.toFixed(1), '#dc2626', 9.3, 'start', '800'),
          '<rect x="290" y="56" width="' + w1.toFixed(1) + '" height="11" rx="4" fill="#dc2626" opacity="0.82"/>',
          txt(290, 84, 'J₂·d = k₂(t_g − 20) = ' + j2.toFixed(1), '#0284c7', 9.3, 'start', '800'),
          '<rect x="290" y="90" width="' + w2.toFixed(1) + '" height="11" rx="4" fill="#0284c7" opacity="0.82"/>',
          (st > 0 ? pillNote(290, 114, 208, 'Chế độ dừng ổn định: J₁ = J₂', '#0284c7') : ''),
          (st > 1 ? pillNote(290, 142, 208, 'Tỉ số trở nhiệt: R_th2 = 8 × R_th1', '#d97706') : ''),
          (st > 2 ? pillNote(290, 170, 208, '0.80(110 − t_g) = 0.10(t_g − 20)', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(290, 204, 208, 'Chốt đáp án: t_g = 100 °C') : pillNote(290, 204, 208, 'Độ lệch |J₁ − J₂|·d = ' + diff.toFixed(1), '#dc2626'))
        ].join('');
        const readoutHtml = st === 4
          ? 'Chế độ dừng xác lập tại <code>t_g = 100 °C</code>: <code>J₁·d = J₂·d = 8.0 W/m</code> ⇒ Nhiệt độ tiếp giáp bằng <b>100 °C</b>.'
          : 'Với <code>t_g = ' + tg + ' °C</code>: <code>J₁·d = ' + j1.toFixed(1) + ' W/m</code>, <code>J₂·d = ' + j2.toFixed(1) + ' W/m</code> (chênh lệch <code>' + diff.toFixed(1) + ' W/m</code>).';
        return { valText: tg + ' °C', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['214-2'] = {
    title: 'Giản Đồ Dòng Năng Lượng Sankey & Tiêu Thụ Nhiên Liệu Ô Tô Cao Tốc',
    guide: 'Kéo thanh trượt quãng đường xe chạy <code>s</code> để theo dõi công cơ học thắng lực cản và tổng nhiệt lượng đốt cháy xăng tương ứng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ô tô chạy thẳng đều chịu lực cản <code>F_c = 690 N</code>, hiệu suất động cơ <code>H = 30%</code>, năng suất tỏa nhiệt xăng <code>q = 4.60 × 10⁷ J/kg</code>.',
      '👣 <b>Bước 1/4:</b> Trên toàn chặng <code>S = 100 km = 10⁵ m</code>, lực kéo cân bằng lực cản thực hiện công có ích <code>A = F_c · S = 69.0 MJ</code>.',
      '🔎 <b>Bước 2/4:</b> Vì hiệu suất nhiệt là <code>H = 30%</code>, tổng nhiệt lượng xăng cần tỏa ra là <code>Q_tp = A ÷ 0.30 = 230.0 MJ</code> (hao phí <code>161.0 MJ</code>).',
      '📐 <b>Bước 3/4:</b> Liên hệ khối lượng nhiên liệu với năng suất tỏa nhiệt: <code>m = Q_tp ÷ q = (2.30 × 10⁸) ÷ (4.60 × 10⁷)</code>.',
      '🎯 <b>Bước 4/4:</b> Hoàn tất hành trình <code>100 km</code>, khối lượng xăng tiêu thụ chính xác là <b>5 kg</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['214-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚗 Quãng đường cao tốc đã đi <code>s</code>:',
      min: 10, max: 100, step: 5, initVal: 40,
      stageValues: [40, 60, 80, 90, 100],
      render: function (s, st) {
        const aUseful = 0.69 * s;
        const qTot = aUseful / 0.30;
        const qLoss = qTot - aUseful;
        const mCur = qTot / 46.0;
        const carX = 56 + (s / 100) * 388;
        const svgBody = [
          '<rect x="20" y="12" width="480" height="64" rx="8" fill="var(--card-alt)" stroke="var(--border)"/>',
          txt(30, 27, 'Tuyến cao tốc S = 100 km (F_k = F_c = 690 N)', 'var(--fg)', 9.6, 'start', '800'),
          txt(488, 27, 'Hành trình: ' + s + ' km', '#0284c7', 9.6, 'end', '800'),
          '<line x1="56" y1="52" x2="444" y2="52" stroke="var(--muted)" stroke-width="2.2" stroke-dasharray="6 4"/>',
          '<line x1="56" y1="52" x2="' + carX.toFixed(1) + '" y2="52" stroke="#059669" stroke-width="3.4"/>',
          '<rect x="' + (carX - 16).toFixed(1) + '" y="41" width="32" height="14" rx="4" fill="#0284c7"/>',
          '<line x1="' + (carX - 18).toFixed(1) + '" y1="48" x2="' + (carX - 38).toFixed(1) + '" y2="48" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          '<line x1="' + (carX + 18).toFixed(1) + '" y1="48" x2="' + (carX + 38).toFixed(1) + '" y2="48" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>',
          txt(56, 70, '0 km', 'var(--muted)', 9.2, 'middle', '700'),
          txt(250, 70, '50 km', 'var(--muted)', 9.2, 'middle', '700'),
          txt(444, 70, '100 km', 'var(--muted)', 9.2, 'middle', '700'),

          '<rect x="20" y="88" width="252" height="174" rx="9" fill="var(--card)" stroke="var(--border)"/>',
          txt(146, 106, 'Dòng năng lượng Sankey (H = 30%)', 'var(--fg)', 9.7, 'middle', '800'),
          txt(32, 128, 'Nhiệt đốt xăng Q = ' + qTot.toFixed(1) + ' MJ', '#d97706', 9.3, 'start', '800'),
          '<path d="M 34 146 L 116 146 L 236 140 L 236 156 L 116 160 L 34 160 Z" fill="rgba(5,150,105,0.25)" stroke="#059669" stroke-width="1.5"/>',
          '<path d="M 34 160 L 116 160 L 236 176 L 236 204 L 116 186 L 34 186 Z" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.5"/>',
          txt(32, 224, 'Công thắng cản (30%): ' + aUseful.toFixed(1) + ' MJ', '#059669', 9.3, 'start', '800'),
          txt(32, 246, 'Hao phí nhiệt (70%): ' + qLoss.toFixed(1) + ' MJ', '#dc2626', 9.3, 'start', '700'),

          txt(390, 104, 'Kiểm toán nhiên liệu (q = 46 MJ/kg)', 'var(--fg)', 9.7, 'middle', '800'),
          (st === 0 ? pillNote(284, 118, 212, 'Đang khảo sát tại mốc s = ' + s + ' km', '#0284c7') : pillNote(284, 118, 212, 'A(100 km) = 690 × 10⁵ = 69.0 MJ', '#059669')),
          (st > 1 ? pillNote(284, 146, 212, 'Q_tp = 69.0 ÷ 0.30 = 230.0 MJ', '#d97706') : ''),
          (st > 2 ? pillNote(284, 174, 212, 'm = Q_tp ÷ q = 230.0 ÷ 46.0', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 208, 212, 'Xăng tiêu thụ: m = 5 kg') : pillNote(284, 208, 212, 'Lượng xăng tại ' + s + ' km: ' + mCur.toFixed(2) + ' kg', '#0284c7'))
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>S = 100 km</code>: <code>A = 69.0 MJ</code>, <code>Q_tp = 230.0 MJ</code> ⇒ Khối lượng xăng tiêu thụ bằng <b>5 kg</b>.'
          : 'Sau quãng đường <code>s = ' + s + ' km</code>: công cơ học <code>A = ' + aUseful.toFixed(1) + ' MJ</code>, nhiệt xăng đã đốt <code>Q = ' + qTot.toFixed(1) + ' MJ</code> (<code>' + mCur.toFixed(2) + ' kg</code>).';
        return { valText: s + ' km', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['214-3'] = {
    title: 'Đường Cong Làm Nguội Newton & Độ Dốc Tiếp Tuyến Tức Thời',
    guide: 'Kéo thanh trượt nhiệt độ tách chất lỏng <code>t</code> để quan sát tiếp tuyến tốc độ nguội giảm tỉ lệ thuận với độ chênh nhiệt độ <code>t − t_p</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Phòng giữ cố định ở <code>t_p = 20.0 °C</code>. Theo luật Newton, tốc độ nguội tức thời tỉ lệ thuận với <code>Δt = t − t_p</code>.',
      '👣 <b>Bước 1/4:</b> Tại mốc chuẩn <code>t₁ = 80.0 °C</code>, độ chênh nhiệt độ là <code>Δt₁ = 80 − 20 = 60.0 °C</code> ứng với tốc độ nguội <code>2.4 °C/phút</code>.',
      '🔎 <b>Bước 2/4:</b> Hệ số làm nguội đặc trưng của tách là <code>α = 2.4 ÷ 60.0 = 0.040 phút⁻¹</code> (tiệm cận ngang về <code>20 °C</code>).',
      '📐 <b>Bước 3/4:</b> Khi tách hạ xuống <code>t₂ = 50.0 °C</code>, độ chênh nhiệt độ còn <code>Δt₂ = 50 − 20 = 30.0 °C = ½ Δt₁</code>.',
      '🎯 <b>Bước 4/4:</b> Độ chênh nhiệt giảm một nửa nên tốc độ nguội tức thời giảm đúng một nửa, bằng <b>1.2 °C/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['214-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '☕ Nhiệt độ tức thời của tách <code>t</code>:',
      min: 30, max: 84, step: 2, initVal: 74,
      stageValues: [74, 80, 66, 56, 50],
      render: function (t, st) {
        const dt = t - 20;
        const rate = 0.04 * dt;
        const tau = 25 * Math.log(60 / dt);
        const gx = function (tm) { return 62 + (tm / 48) * 204; };
        const gy = function (tp) { return 226 - ((tp - 15) / 72) * 176; };
        const pts = [];
        for (let m = 0; m < 49; m += 3) {
          pts.push(gx(m).toFixed(1) + ',' + gy(20 + 60 * Math.exp(-0.04 * m)).toFixed(1));
        }
        const px = gx(clamp(tau, 0, 46));
        const py = gy(t);
        const slp = (176 / 72) * rate * (48 / 204);
        const svgBody = [
          txt(164, 25, 'Đồ thị t(τ) & Tiếp tuyến làm nguội', 'var(--fg)', 9.8, 'middle', '800'),
          '<line x1="62" y1="46" x2="62" y2="226" stroke="var(--fg)" stroke-width="1.6"/>',
          '<line x1="62" y1="226" x2="272" y2="226" stroke="var(--fg)" stroke-width="1.6"/>',
          '<line x1="62" y1="' + gy(20).toFixed(1) + '" x2="268" y2="' + gy(20).toFixed(1) + '" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="5 3"/>',
          txt(56, gy(80) + 3, '80°', '#dc2626', 9.2, 'end', '800'),
          txt(56, gy(50) + 3, '50°', '#059669', 9.2, 'end', '800'),
          txt(56, gy(20) + 3, '20°', '#0284c7', 9.2, 'end', '800'),
          txt(62, 246, '0', 'var(--muted)', 9.2, 'middle', '700'),
          txt(136, 246, '17.3', 'var(--muted)', 9.2, 'middle', '700'),
          txt(252, 246, 'τ (phút)', 'var(--fg)', 9.2, 'middle', '800'),
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#d97706" stroke-width="2.5"/>',
          '<line x1="' + (px - 26).toFixed(1) + '" y1="' + (py - 26 * slp).toFixed(1) + '" x2="' + (px + 26).toFixed(1) + '" y2="' + (py + 26 * slp).toFixed(1) + '" stroke="#7c3aed" stroke-width="2.2"/>',
          '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>',
          (st > 0 ? '<circle cx="' + gx(0).toFixed(1) + '" cy="' + gy(80).toFixed(1) + '" r="4.4" fill="#dc2626"/>' : ''),

          txt(392, 25, 'Luật tỉ lệ Newton |dt/dτ| = α(t − 20)', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(286, 44, 212, 'Độ chênh Δt = ' + t + ' − 20 = ' + dt.toFixed(1) + ' °C', '#0284c7'),
          (st > 0 ? pillNote(286, 74, 212, 'Mốc 80 °C (Δt₁=60): 2.4 °C/phút', '#dc2626') : ''),
          (st > 1 ? pillNote(286, 104, 212, 'Hệ số α = 2.4 ÷ 60 = 0.04 phút⁻¹', '#d97706') : ''),
          (st > 2 ? pillNote(286, 134, 212, 'Tại 50 °C: Δt₂ = 30 °C = ½ Δt₁', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(286, 168, 212, 'Tốc độ nguội: 1.2 °C/phút') : pillNote(286, 168, 212, 'Độ dốc hiện tại: ' + rate.toFixed(2) + ' °C/phút', '#059669')),
          txt(392, 224, 'Tiệm cận phòng: t_p = 20.0 °C', 'var(--muted)', 9.3, 'middle', '700'),
          txt(392, 246, 'Thời điểm tương ứng: τ ≈ ' + tau.toFixed(1) + ' phút', 'var(--fg)', 9.3, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi <code>t = 50.0 °C</code> (<code>Δt₂ = 30.0 °C = ½ Δt₁</code>): tốc độ nguội tức thời bằng đúng <b>1.2 °C/phút</b>.'
          : 'Ở <code>t = ' + t + ' °C</code> (chênh nhiệt độ phòng <code>Δt = ' + dt.toFixed(1) + ' °C</code>): tốc độ giảm nhiệt tức thời là <code>' + rate.toFixed(2) + ' °C/phút</code>.';
        return { valText: t + ' °C', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['214-4'] = {
    title: 'Bài Toán Stefan: Dẫn Nhiệt Qua Lớp Băng & Tốc Độ Đông Đặc Mặt Hồ',
    guide: 'Kéo thanh trượt bề dày lớp băng <code>x</code> để thấy dòng nhiệt thoát lên trời giảm theo <code>1/x</code> và tốc độ băng dày thêm chậm dần.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mặt trên lớp băng tiếp xúc không khí lạnh <code>−12.0 °C</code>, mặt dưới tiếp xúc nước hồ đang kết tinh ở <code>0 °C</code> (<code>ΔT = 12.0 K</code>).',
      '👣 <b>Bước 1/4:</b> Nhiệt lượng dẫn từ đáy băng lên không khí trong thời gian <code>dt</code> là <code>dQ_dẫn = (k · ΔT / x) · S · dt</code> với <code>k = 2.20 W/(m·K)</code>.',
      '🔎 <b>Bước 2/4:</b> Nguồn nhiệt đó do lớp nước mỏng <code>dx</code> đông đặc thành băng ở đáy giải phóng: <code>dQ_đông = λ · dm = ρ · λ · S · dx</code>.',
      '📐 <b>Bước 3/4:</b> Cân bằng <code>ρλ(dx/dt) = kΔT/x ⇒ dx/dt = 26.4 ÷ (2.97 × 10⁸ · x)</code> (quy đổi nhân <code>3.6 × 10⁶</code> sang <code>mm/giờ</code>).',
      '🎯 <b>Bước 4/4:</b> Tại thời điểm lớp băng dày <code>x = 8.0 cm</code>, tốc độ dày thêm tức thời bằng đúng <b>4 mm/giờ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['214-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧊 Bề dày lớp băng hiện tại <code>x</code>:',
      min: 3.0, max: 16.0, step: 0.5, initVal: 5.0,
      stageValues: [5.0, 6.5, 10.0, 12.0, 8.0],
      render: function (x, st) {
        const flux = (2.20 * 12.0) / (x * 0.01);
        const vIce = 32.0 / x;
        const iceH = 32 + x * 4.5;
        const yBot = 82 + iceH;
        const svgBody = [
          txt(144, 25, 'Mặt cắt đóng băng hồ (ΔT = 12 K)', 'var(--fg)', 9.8, 'middle', '800'),
          '<rect x="26" y="38" width="236" height="44" rx="6" fill="rgba(2,132,199,0.10)" stroke="var(--border)"/>',
          txt(144, 64, 'Không khí mùa đông: −12.0 °C', '#0284c7', 9.5, 'middle', '800'),
          '<rect x="26" y="82" width="236" height="' + iceH.toFixed(1) + '" fill="rgba(125,211,252,0.38)" stroke="#0284c7" stroke-width="2"/>',
          txt(144, 104, 'Lớp băng x = ' + x.toFixed(1) + ' cm (k = 2.20)', '#0f172a', 9.3, 'middle', '800'),
          '<rect x="26" y="' + yBot.toFixed(1) + '" width="236" height="' + (256 - yBot).toFixed(1) + '" fill="rgba(3,105,161,0.22)" stroke="#0369a1" stroke-width="1.5"/>',
          '<line x1="82" y1="' + (yBot - 6).toFixed(1) + '" x2="82" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          '<line x1="206" y1="' + (yBot - 6).toFixed(1) + '" x2="206" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>',
          (st > 1 ? txt(144, 222, 'Mặt kết tinh tỏa nhiệt dQ = ρλS·dx', '#7c3aed', 9.2, 'middle', '800') : ''),
          txt(144, 245, 'Nước hồ dưới đáy băng: 0 °C', '#0369a1', 9.4, 'middle', '800'),

          txt(390, 25, 'Cân bằng nhiệt chuyển pha Stefan', 'var(--fg)', 9.8, 'middle', '800'),
          pillNote(284, 44, 212, 'Mật độ dòng nhiệt J = ' + flux.toFixed(0) + ' W/m²', '#0284c7'),
          (st > 0 ? pillNote(284, 74, 212, 'dQ_dẫn = (2.20 × 12 / x)·S·dt', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 104, 212, 'dQ_đông = 900 × 3.3×10⁵ · S·dx', '#d97706') : ''),
          (st > 2 ? pillNote(284, 134, 212, 'dx/dt = 32.0 ÷ x(cm) (mm/giờ)', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 168, 212, 'Tốc độ dày thêm: 4 mm/giờ') : pillNote(284, 168, 212, 'Tốc độ hiện tại: ' + vIce.toFixed(2) + ' mm/giờ', '#059669')),
          txt(390, 224, 'Quy luật Stefan: dx/dt tỉ lệ nghịch với x', 'var(--fg)', 9.3, 'middle', '700'),
          txt(390, 245, 'Băng dày gấp đôi ⇒ tốc độ đông giảm một nửa', 'var(--muted)', 9.1, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi <code>x = 8.0 cm = 0.080 m</code>: <code>J = 330 W/m²</code> ⇒ Tốc độ băng dày thêm bằng đúng <b>4 mm/giờ</b>.'
          : 'Với lớp băng dày <code>x = ' + x.toFixed(1) + ' cm</code>: dòng nhiệt dẫn lên <code>J = ' + flux.toFixed(0) + ' W/m²</code>, tốc độ kết tinh <code>dx/dt = ' + vIce.toFixed(2) + ' mm/giờ</code>.';
        return { valText: x.toFixed(1) + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 215 — ĐỐI XỨNG ĐẲNG THẾ LẬP PHƯƠNG 12 ĐIỆN TRỞ & SAO–TAM GIÁC
     ======================================================================== */
  function cube3DFrame(t1, t2, extraSvg, titleStr, foot1, foot2) {
    const V = {
      Ap: [52, 92], Bp: [168, 92], Cp: [212, 46], Dp: [96, 46],
      A: [52, 206], B: [168, 206], C: [212, 160], D: [96, 160]
    };
    const edges = [
      ['Dp', 'Cp', true], ['Dp', 'D', true], ['D', 'C', true], ['A', 'D', true],
      ['Ap', 'Dp', false], ['Bp', 'Cp', false], ['B', 'C', false], ['Cp', 'C', false],
      ['Ap', 'Bp', false], ['Bp', 'B', false], ['A', 'B', false], ['Ap', 'A', false]
    ];
    const lines = edges.map(function (e) {
      const p1 = V[e[0]], p2 = V[e[1]];
      return '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--fg)" stroke-width="' + (e[2] ? '1.5' : '2.1') + '"' + (e[2] ? ' stroke-dasharray="4 3" opacity="0.65"' : '') + '/>';
    }).join('');
    const nodes = Object.keys(V).map(function (k) {
      const p = V[k];
      const isT = (k === t1 || k === t2);
      const col = (k === t1) ? '#dc2626' : ((k === t2) ? '#0284c7' : 'var(--fg)');
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (isT ? '5.2' : '3.5') + '" fill="' + col + '" stroke="#ffffff" stroke-width="1.2"/>';
    }).join('');
    return [
      txt(136, 24, titleStr, 'var(--fg)', 9.8, 'middle', '800'),
      lines,
      (extraSvg || ''),
      nodes,
      txt(86, 42, 'D′', 'var(--fg)', 9.3, 'end', '800'),
      txt(222, 42, 'C′', t2 === 'Cp' ? '#0284c7' : 'var(--fg)', 9.5, 'start', '800'),
      txt(42, 92, 'A′', 'var(--fg)', 9.3, 'end', '800'),
      txt(178, 92, 'B′', 'var(--fg)', 9.3, 'start', '800'),
      txt(86, 158, 'D', 'var(--fg)', 9.3, 'end', '800'),
      txt(222, 158, 'C', t2 === 'C' ? '#0284c7' : 'var(--fg)', 9.5, 'start', '800'),
      txt(42, 210, 'A', '#dc2626', 9.6, 'end', '800'),
      txt(178, 210, 'B', t2 === 'B' ? '#0284c7' : 'var(--fg)', 9.5, 'start', '800'),
      txt(145, 238, foot1, '#7c3aed', 9.3, 'middle', '800'),
      txt(145, 258, foot2, 'var(--muted)', 9.2, 'middle', '700')
    ].join('');
  }

  window.VIZ_STAGE_CAPTIONS_EXT.phys_215_star_delta_sym = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Lập phương <code>12 cạnh</code> điện trở <code>R = 12.0 Ω</code> nối nguồn <code>U = 30 V</code> vào đường chéo chính <code>A – C′</code>. Kéo thử điện thế nút <code>V₁</code>!',
    '👣 <b>Bước 1/4 (Hai mặt phẳng đẳng thế):</b> Đối xứng quay bậc 3 quanh trục <code>AC′</code> làm 3 đỉnh <code>{B, D, A′}</code> đẳng thế <code>V₁</code> và 3 đỉnh <code>{B′, C, D′}</code> đẳng thế <code>V₂</code>.',
    '🔎 <b>Bước 2/4 (Chập nút tương đương):</b> Mạch 3D thu gọn thành 3 cụm nối tiếp: <code>3 điện trở song song</code> đầu vào, <code>6 điện trở song song</code> ở giữa và <code>3 điện trở song song</code> đầu ra.',
    '📐 <b>Bước 3/4 (Tổng trở theo R):</b> Cộng ba phân đoạn nối tiếp: <code>R(AC′) = R/3 + R/6 + R/3 = (5/6) R</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Thay <code>R = 12.0 Ω</code> (cân bằng Kirchhoff tại <code>V₁ = 18 V, V₂ = 12 V</code>), điện trở đường chéo chính bằng <b>10 Ω</b>!'
  ];

  window.VIZ_REGISTRY.phys_215_star_delta_sym = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Điện thế thử mặt phẳng <code>{B, D, A′}</code> (khi <code>U = 30 V</code>):',
      min: 15.5, max: 22.0, step: 0.5, initVal: 21.0,
      stageValues: [21.0, 20.0, 19.0, 18.5, 18.0],
      render: function (v1, st) {
        const v2 = 30.0 - v1;
        const iIn = (30.0 - v1) / 12.0;
        const iMid = 2.0 * (v1 - v2) / 12.0;
        const kclErr = Math.abs(iIn - iMid);
        const eqPlanes = (st > 0) ? [
          '<polygon points="168,206 96,160 52,92" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.8"/>',
          '<polygon points="168,92 212,160 96,46" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.8"/>'
        ].join('') : '';
        const svgBody = [
          cube3DFrame('A', 'Cp', eqPlanes, 'Đường chéo chính A – C′ (12 cạnh × 12 Ω)',
            'V₁(B,D,A′) = ' + v1.toFixed(1) + ' V • V₂ = ' + v2.toFixed(1) + ' V',
            st === 4 ? 'Cân bằng nút: I = 3.00 A (30 V)' : 'Sai số dòng nút ΔI = ' + kclErr.toFixed(2) + ' A'),
          txt(390, 24, 'Chập đẳng thế trục bậc 3 (A – C′)', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Tại nút B: I_vào=' + iIn.toFixed(2) + 'A, I_ra=' + iMid.toFixed(2) + 'A', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Chập {B,D,A′} và chập {B′,C,D′}', '#0284c7') : ''),
          (st > 1 ? pillNote(284, 98, 212, '[3 cạnh ∥] nt [6 cạnh ∥] nt [3 cạnh ∥]', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'R/3 + R/6 + R/3 = 4 + 2 + 4 (5R/6)', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Điện trở R(AC′) = 10 Ω') : pillNote(284, 158, 212, 'Kéo V₁ về 18.0 V để triệt tiêu ΔI', '#dc2626')),
          txt(390, 214, 'Cấu trúc dòng nhánh: I/3 → I/6 → I/3', 'var(--fg)', 9.3, 'middle', '700'),
          txt(390, 244, 'Công thức chuẩn Olympiad: R_chéo = 5R / 6', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Cân bằng nút đạt tại <code>V₁ = 18.0 V, V₂ = 12.0 V</code>: <code>R(AC′) = (5/6) × 12.0</code> = <b>10 Ω</b>.'
          : 'Thử <code>V₁ = ' + v1.toFixed(1) + ' V</code>: dòng vào nút B là <code>' + iIn.toFixed(2) + ' A</code>, tổng dòng rời nút B là <code>' + iMid.toFixed(2) + ' A</code> (lệch <code>' + kclErr.toFixed(2) + ' A</code>).';
        return { valText: v1.toFixed(1) + ' V', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['215-2'] = {
    title: 'Khối Lập Phương 12 Điện Trở: Hai Đỉnh Kề Nhau Trên Cùng Một Cạnh (7R/12)',
    guide: 'Kéo điện thế thử <code>V(D) = V(A′)</code> khi đặt <code>U_AB = 14.0 V</code> để kiểm chứng mặt phẳng phản xạ gương và công thức <code>7R/12</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nguồn <code>U_AB = 14.0 V</code> nối vào hai đầu cạnh <code>AB</code> (<code>R = 12.0 Ω</code>). Khảo sát sự phân bố thế trên 6 đỉnh còn lại.',
      '👣 <b>Bước 1/4:</b> Mặt phẳng đối xứng gương qua <code>ABC′D′</code> cho <code>V(D) = V(A′)</code> và <code>V(C) = V(B′)</code> (nhưng <code>D′</code> không đẳng thế với <code>C′</code>!).',
      '🔎 <b>Bước 2/4:</b> Chập các cặp đối xứng thu được thang điện trở phẳng gồm nhánh trực tiếp <code>R</code> mắc song song với khối mạch vòng ngoài <code>7R/5</code>.',
      '📐 <b>Bước 3/4:</b> Ghép song song <code>R ∥ (7R/5)</code> cho tổng trở cạnh kề: <code>R(AB) = (1 × 7/5) ÷ (1 + 7/5) · R = (7/12) R</code>.',
      '🎯 <b>Bước 4/4:</b> Với <code>R = 12.0 Ω</code>, các thế nút đạt số nguyên tuyệt đẹp <code>(14, 9, 8, 6, 5, 0 V)</code> và <code>R(AB)</code> bằng đúng <b>7 Ω</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['215-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Điện thế thử cặp đối xứng <code>V(D) = V(A′)</code>:',
      min: 7.5, max: 11.5, step: 0.25, initVal: 10.5,
      stageValues: [10.5, 10.0, 9.5, 9.25, 9.0],
      render: function (vd, st) {
        const vc = 14.0 - vd;
        const iFromA = (14.0 - vd) / 12.0;
        const vdp = (2.0 * vd + 7.0) / 3.0;
        const iOutD = (vd - vc) / 12.0 + (vd - vdp) / 12.0;
        const err = Math.abs(iFromA - iOutD);
        const symOverlay = (st > 0) ? [
          '<line x1="96" y1="160" x2="52" y2="92" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4 2"/>',
          '<line x1="212" y1="160" x2="168" y2="92" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="4 2"/>'
        ].join('') : '';
        const svgBody = [
          cube3DFrame('A', 'B', symOverlay, 'Hai đỉnh kề cạnh A – B (U_AB = 14.0 V)',
            'V(D,A′)=' + vd.toFixed(2) + ' V • V(C,B′)=' + vc.toFixed(2) + ' V',
            st === 4 ? 'Thế 8 đỉnh: 14, 9, 8, 6, 5, 0 V' : 'Lệch dòng nút D: ΔI = ' + err.toFixed(3) + ' A'),
          txt(390, 24, 'Đối xứng gương cạnh kề A – B', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Nhánh trực tiếp AB: I₀ = 14/12 = 7/6 A', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Đối xứng gương: D ≡ A′ và C ≡ B′', '#0284c7') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Nhánh ngoài tương đương: R_ng = 7R/5', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'R(AB) = R ∥ (7R/5) = (7/12) R', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Điện trở R(AB) = 7 Ω') : pillNote(284, 158, 212, 'Sai số Kirchhoff nút D: ' + err.toFixed(3) + ' A', '#dc2626')),
          txt(390, 214, 'Tổng dòng từ A: 7/6 + 5/12 + 5/12 = 2.0 A', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Công thức chuẩn Olympiad: R_cạnh = 7R / 12', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>V(D) = V(A′) = 9.0 V</code>: tổng dòng qua khối bằng <code>2.00 A</code> dưới <code>14.0 V</code> ⇒ <code>R(AB) = (7/12) × 12</code> = <b>7 Ω</b>.'
          : 'Với <code>V(D) = ' + vd.toFixed(2) + ' V</code>: dòng từ A tới D là <code>' + iFromA.toFixed(3) + ' A</code>, dòng rời D là <code>' + iOutD.toFixed(3) + ' A</code>.';
        return { valText: vd.toFixed(2) + ' V', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['215-3'] = {
    title: 'Khối Lập Phương 12 Điện Trở: Đường Chéo Mặt Bên A – C (3R/4)',
    guide: 'Kéo điện thế thử của đỉnh trên <code>V(A′)</code> khi đặt <code>U_AC = 18.0 V</code> để phát hiện mặt phẳng trung trực đẳng thế <code>U/2</code> và hai cạnh không có dòng điện!',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nguồn <code>U_AC = 18.0 V</code> nối vào hai đỉnh đối diện <code>A</code> và <code>C</code> trên đường chéo mặt đáy (<code>R = 12.0 Ω</code>).',
      '👣 <b>Bước 1/4:</b> Mặt phẳng trung trực đi qua <code>{B, D, B′, D′}</code> cách đều <code>A</code> và <code>C</code> nên cả 4 đỉnh này có cùng điện thế <code>U/2 = 9.0 V</code>!',
      '🔎 <b>Bước 2/4:</b> Vì <code>V(B) = V(B′) = 9 V</code> và <code>V(D) = V(D′) = 9 V</code>, hai cạnh đứng <code>BB′</code> và <code>DD′</code> không có dòng điện chạy qua và có thể gỡ bỏ!',
      '📐 <b>Bước 3/4:</b> Mạch còn 3 nhánh song song nối <code>A – C</code>: nhánh <code>ABC (2R)</code>, nhánh <code>ADC (2R)</code> và nhánh tầng trên <code>3R</code> ⇒ <code>R(AC) = 3R/4</code>.',
      '🎯 <b>Bước 4/4:</b> Thay <code>R = 12.0 Ω</code> (<code>V(A′) = 12 V, V(C′) = 6 V</code>), điện trở đường chéo mặt bên bằng <b>9 Ω</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['215-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Điện thế thử đỉnh trên <code>V(A′)</code> (khi <code>U_AC = 18 V</code>):',
      min: 10.0, max: 15.0, step: 0.5, initVal: 14.5,
      stageValues: [14.5, 13.5, 13.0, 12.5, 12.0],
      render: function (vap, st) {
        const iUp = (18.0 - vap) / 12.0;
        const iToMid = 2.0 * (vap - 9.0) / 12.0;
        const err = Math.abs(iUp - iToMid);
        const midPlane = (st > 0) ? '<polygon points="168,206 96,160 96,46 168,92" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="1.8"/>' : '';
        const svgBody = [
          cube3DFrame('A', 'C', midPlane, 'Đường chéo mặt đáy A – C (U_AC = 18.0 V)',
            'V(A′) = ' + vap.toFixed(1) + ' V • Trung trực = 9.0 V',
            st === 4 ? 'Cạnh BB′, DD′ tắt dòng (I = 0)' : 'Lệch dòng nút A′: ΔI = ' + err.toFixed(2) + ' A'),
          txt(390, 24, 'Mặt trung trực đẳng thế & Cạnh chết', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Nút A′: I_lên=' + iUp.toFixed(2) + 'A, I_ra=' + iToMid.toFixed(2) + 'A', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, '4 đỉnh {B,D,B′,D′} cùng thế U/2 = 9 V', '#059669') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Gỡ bỏ 2 cạnh đẳng thế BB′ và DD′', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, '(2R) ∥ (2R) ∥ (3R) = R ∥ 3R = 3R/4', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Điện trở R(AC) = 9 Ω') : pillNote(284, 158, 212, 'Kéo V(A′) về 12.0 V để cân bằng nút', '#dc2626')),
          txt(390, 214, 'Ba nhánh song song: 24 Ω ∥ 24 Ω ∥ 36 Ω', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Công thức chuẩn Olympiad: R_mặt = 3R / 4', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi <code>V(A′) = 12.0 V</code> và <code>V(B,D,B′,D′) = 9.0 V</code>: <code>R(AC) = (3/4) × 12.0</code> = <b>9 Ω</b>.'
          : 'Ở <code>V(A′) = ' + vap.toFixed(1) + ' V</code>: dòng từ A lên A′ là <code>' + iUp.toFixed(2) + ' A</code>, tổng dòng từ A′ sang B′, D′ là <code>' + iToMid.toFixed(2) + ' A</code>.';
        return { valText: vap.toFixed(1) + ' V', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['215-4'] = {
    title: 'Mạch Cầu Điện Trở Lệch & Phép Biến Đổi Tam Giác – Sao (Δ → Y)',
    guide: 'Kéo điện thế nút cầu <code>V_C</code> để kiểm tra dòng qua nhánh cầu <code>R₅</code> và quan sát phép biến đổi tam giác <code>Δ(A,C,D)</code> thành sao <code>Y(O)</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mạch cầu đặt dưới <code>U_AB = 14.0 V</code> với <code>R₁ = 6 Ω, R₂ = 12 Ω, R₅ = 6 Ω, R₃ = 10.5 Ω, R₄ = 3 Ω</code>.',
      '👣 <b>Bước 1/4:</b> Tích chéo <code>R₁·R₄ = 18 ≠ R₂·R₃ = 126</code> nên cầu không cân bằng; ta khoanh tam giác trái <code>Δ(A, C, D)</code> có tổng trở vòng <code>24 Ω</code>.',
      '🔎 <b>Bước 2/4:</b> Biến đổi <code>Δ → Y</code> tâm <code>O</code>: <code>r_A = 6×12/24 = 3.0 Ω</code>, <code>r_C = 6×6/24 = 1.5 Ω</code>, <code>r_D = 12×6/24 = 3.0 Ω</code>.',
      '📐 <b>Bước 3/4:</b> Hai nhánh phải từ <code>O</code> tới <code>B</code> gồm <code>(1.5 + 10.5) = 12 Ω</code> song song <code>(3.0 + 3.0) = 6 Ω</code> cho <code>R_OB = 4.0 Ω ⇒ R_AB = 7.0 Ω</code>.',
      '🎯 <b>Bước 4/4:</b> Dòng điện chính toàn mạch bằng <code>I = U_AB ÷ R_AB = 14.0 ÷ 7.0</code> = <b>2 A</b> (<code>V_C = 7 V, V_D = 4 V</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['215-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Điện thế thử nút cầu trên <code>V_C</code>:',
      min: 5.0, max: 10.0, step: 0.2, initVal: 9.2,
      stageValues: [9.2, 8.4, 7.8, 7.4, 7.0],
      render: function (vc, st) {
        const vd = (14.0 + 2.0 * vc) / 7.0;
        const i1 = (14.0 - vc) / 6.0;
        const i3 = vc / 10.5;
        const i5 = (vc - vd) / 6.0;
        const errC = Math.abs(i1 - (i3 + i5));
        const starSvg = (st > 1) ? [
          '<line x1="46" y1="136" x2="112" y2="136" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 2"/>',
          '<line x1="112" y1="136" x2="146" y2="64" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 2"/>',
          '<line x1="112" y1="136" x2="146" y2="208" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 2"/>',
          '<circle cx="112" cy="136" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.3"/>',
          txt(166, 139, 'Sao Y(3; 1.5; 3Ω)', '#059669', 9.2, 'start', '800')
        ].join('') : '';
        const svgBody = [
          txt(146, 24, 'Cầu lệch R₁..R₅ & Biến đổi Δ → Y', 'var(--fg)', 9.8, 'middle', '800'),
          '<line x1="46" y1="136" x2="146" y2="64" stroke="#0284c7" stroke-width="2.1"/>',
          '<line x1="46" y1="136" x2="146" y2="208" stroke="#0284c7" stroke-width="2.1"/>',
          '<line x1="146" y1="64" x2="146" y2="208" stroke="#7c3aed" stroke-width="2.2"/>',
          '<line x1="146" y1="64" x2="246" y2="136" stroke="#d97706" stroke-width="2.1"/>',
          '<line x1="146" y1="208" x2="246" y2="136" stroke="#d97706" stroke-width="2.1"/>',
          starSvg,
          '<circle cx="46" cy="136" r="5" fill="#dc2626"/>',
          '<circle cx="246" cy="136" r="5" fill="#0284c7"/>',
          '<circle cx="146" cy="64" r="4.5" fill="#7c3aed"/>',
          '<circle cx="146" cy="208" r="4.5" fill="#7c3aed"/>',
          txt(146, 48, 'C (' + vc.toFixed(1) + 'V)', '#7c3aed', 9.3, 'middle', '800'),
          txt(76, 86, 'R₁=6Ω', '#0284c7', 9.3, 'middle', '800'),
          txt(216, 86, 'R₃=10.5Ω', '#d97706', 9.3, 'middle', '800'),
          txt(138, 139, 'R₅=6Ω', '#7c3aed', 9.2, 'end', '800'),
          txt(46, 162, 'A(14V)', '#dc2626', 9.3, 'middle', '800'),
          txt(246, 162, 'B(0V)', '#0284c7', 9.3, 'middle', '800'),
          txt(76, 194, 'R₂=12Ω', '#0284c7', 9.3, 'middle', '800'),
          txt(216, 194, 'R₄=3Ω', '#d97706', 9.3, 'middle', '800'),
          txt(146, 229, 'D (' + vd.toFixed(1) + 'V)', '#7c3aed', 9.3, 'middle', '800'),
          txt(146, 256, st === 4 ? 'Dòng cầu I_CD = 0.50 A • Tổng I = 2.00 A' : 'Sai số dòng nút C: ΔI_C = ' + errC.toFixed(2) + ' A', 'var(--muted)', 9.2, 'middle', '700'),

          txt(390, 24, 'Thu gọn mạch Tam giác – Sao', 'var(--fg)', 9.8, 'middle', '800'),
          pillNote(284, 42, 212, 'Dòng cầu I₅ = (V_C − V_D)/6 = ' + i5.toFixed(2) + ' A', '#7c3aed'),
          (st > 0 ? pillNote(284, 70, 212, 'Cầu lệch: 6×3 = 18 ≠ 12×10.5 = 126', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Sao Y: r_A=3 Ω, r_C=1.5 Ω, r_D=3 Ω', '#059669') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'R_AB = 3 + (12 ∥ 6) = 3 + 4 = 7.0 Ω', '#d97706') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Dòng điện chính: I = 2 A') : pillNote(284, 158, 212, 'Kéo V_C về 7.0 V để ΔI_C = 0', '#0284c7')),
          txt(390, 214, 'Tổng trở tương đương toàn cầu: R_AB = 7.0 Ω', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Kiểm tra nhánh: I₁ = 7/6 A, I₂ = 5/6 A', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>V_C = 7.0 V, V_D = 4.0 V</code>: <code>R_AB = 7.0 Ω</code> ⇒ Cường độ dòng điện chính <code>I = 14.0 ÷ 7.0</code> = <b>2 A</b>.'
          : 'Với <code>V_C = ' + vc.toFixed(1) + ' V</code> (<code>V_D = ' + vd.toFixed(2) + ' V</code>): dòng qua cầu <code>I_CD = ' + i5.toFixed(2) + ' A</code>, độ lệch Kirchhoff tại C là <code>' + errC.toFixed(2) + ' A</code>.';
        return { valText: vc.toFixed(1) + ' V', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 309 — SỨC CĂNG BỀ MẶT, MAO DẪN JURIN, LAPLACE & ĐỌNG SƯƠNG
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_309_surface_capillary = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Ống thủy tinh mao dẫn nhúng thẳng đứng trong nước sạch (<code>σ = 0.072 N/m, ρ = 1000 kg/m³, θ = 0°</code>). Kéo đường kính ống <code>d</code>!',
    '👣 <b>Bước 1/4 (Lực căng vòng khum):</b> Nước dính ướt hoàn toàn tạo mặt khum lõm bán cầu <code>r = d/2</code>, kéo cột nước lên dọc chu vi trong với lực <code>F_σ = π · d · σ</code>.',
    '🔎 <b>Bước 2/4 (Cân bằng trọng lượng & Laplace):</b> Cột nước dừng lại khi <code>π d σ = ρ g (π d² / 4) h</code> (tương đương độ sụt áp Laplace <code>Δp = 2σ/r = ρgh</code>).',
    '📐 <b>Bước 3/4 (Công thức Jurin):</b> Rút ra <code>h = 4σ ÷ (ρ g d) = (4 × 0.072) ÷ (10000 · d) = 28.8 ÷ d(mm)</code> (tính theo <code>mm</code>).',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tại đường kính trong <code>d = 0.80 mm</code>, cột nước mao dẫn dâng cao chính xác <b>36 mm</b>!'
  ];

  window.VIZ_REGISTRY.phys_309_surface_capillary = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧪 Đường kính trong ống mao dẫn <code>d</code>:',
      min: 0.50, max: 1.60, step: 0.05, initVal: 1.20,
      stageValues: [1.20, 1.00, 0.90, 0.60, 0.80],
      render: function (d, st) {
        const h = 28.8 / d;
        const rPx = 7 + d * 8;
        const yMen = 196 - h * 2.4;
        const xl = 145 - rPx, xr = 145 + rPx;
        const svgBody = [
          txt(145, 24, 'Mao dẫn Jurin trong nước sạch (θ = 0°)', 'var(--fg)', 9.7, 'middle', '800'),
          '<rect x="42" y="196" width="206" height="36" rx="5" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.5"/>',
          '<path d="M ' + xl.toFixed(1) + ' 196 L ' + xl.toFixed(1) + ' ' + yMen.toFixed(1) + ' Q 145 ' + (yMen + rPx * 0.75).toFixed(1) + ' ' + xr.toFixed(1) + ' ' + yMen.toFixed(1) + ' L ' + xr.toFixed(1) + ' 196 Z" fill="rgba(14,165,233,0.45)"/>',
          '<line x1="' + xl.toFixed(1) + '" y1="42" x2="' + xl.toFixed(1) + '" y2="218" stroke="var(--fg)" stroke-width="2.2"/>',
          '<line x1="' + xr.toFixed(1) + '" y1="42" x2="' + xr.toFixed(1) + '" y2="218" stroke="var(--fg)" stroke-width="2.2"/>',
          '<line x1="102" y1="52" x2="112" y2="52" stroke="var(--muted)" stroke-width="1.2"/>',
          '<line x1="102" y1="124" x2="112" y2="124" stroke="var(--muted)" stroke-width="1.2"/>',
          (st === 4 ? '<line x1="102" y1="109.6" x2="122" y2="109.6" stroke="#059669" stroke-width="1.6" stroke-dasharray="3 2"/>' : ''),
          '<line x1="102" y1="196" x2="112" y2="196" stroke="var(--fg)" stroke-width="1.2"/>',
          txt(98, 55, '60 mm', 'var(--muted)', 9.1, 'end', '700'),
          txt(98, 127, '30 mm', 'var(--muted)', 9.1, 'end', '700'),
          txt(98, 199, '0 mm', 'var(--fg)', 9.1, 'end', '700'),
          (st > 0 ? [
            '<line x1="' + xl.toFixed(1) + '" y1="' + yMen.toFixed(1) + '" x2="' + xl.toFixed(1) + '" y2="' + (yMen - 22).toFixed(1) + '" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>',
            '<line x1="' + xr.toFixed(1) + '" y1="' + yMen.toFixed(1) + '" x2="' + xr.toFixed(1) + '" y2="' + (yMen - 22).toFixed(1) + '" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>',
            txt(218, 72, 'Mặt khum r = d/2', '#059669', 9.2, 'middle', '800'),
            txt(218, 92, 'F_σ = π·d·σ ↑', '#059669', 9.2, 'middle', '700')
          ].join('') : ''),
          txt(145, 220, 'Chậu nước: σ = 0.072 N/m, g = 10 m/s²', '#0369a1', 9.2, 'middle', '800'),
          txt(145, 252, 'd = ' + d.toFixed(2) + ' mm ⇒ Cột nước h = ' + h.toFixed(1) + ' mm', '#7c3aed', 9.4, 'middle', '800'),

          txt(390, 24, 'Cân bằng lực căng & Áp suất phụ', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Độ dâng hiện tại: h = ' + h.toFixed(1) + ' mm', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Lực kéo lên dọc chu vi: F_σ = π·d·σ', '#059669') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Áp suất Laplace: Δp = 4σ/d = ρ·g·h', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'h = 4σ ÷ (ρgd) = 28.8 ÷ d (mm)', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Độ cao cột nước: h = 36 mm') : pillNote(284, 158, 212, 'Ống càng hẹp cột nước dâng càng cao', '#0284c7')),
          txt(390, 214, 'Bán kính mặt khum tại d=0.8 mm: r = 0.40 mm', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Áp suất phụ dưới mặt khum: Δp = 360 Pa', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>d = 0.80 mm</code>: <code>h = 4 × 0.072 ÷ (1000 × 10 × 8×10⁻⁴) = 0.036 m</code> = <b>36 mm</b>.'
          : 'Với đường kính ống <code>d = ' + d.toFixed(2) + ' mm</code>: cột nước mao dẫn cân bằng ở độ cao <code>h = ' + h.toFixed(1) + ' mm</code>.';
        return { valText: d.toFixed(2) + ' mm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['309-2'] = {
    title: 'Bong Bóng Xà Phòng Kép & Bán Kính Cong Vách Ngăn Chung Laplace',
    guide: 'Kéo thử bán kính cong vách ngăn <code>R_v</code> để cân bằng hiệu áp suất phụ Laplace giữa bong bóng nhỏ (<code>R₁ = 3 cm</code>) và bong bóng lớn (<code>R₂ = 6 cm</code>).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai bong bóng xà phòng <code>R₁ = 3.0 cm</code> và <code>R₂ = 6.0 cm</code> dính nhau tạo vách ngăn cầu chung ở giữa.',
      '👣 <b>Bước 1/4:</b> Mỗi màng xà phòng có <b>2 mặt thoáng</b> nên áp suất dư trong bóng 1 là <code>Δp₁ = 4σ/R₁</code> lớn hơn bóng 2 (<code>Δp₂ = 4σ/R₂</code>) ⇒ vách lồi sang bóng 2!',
      '🔎 <b>Bước 2/4:</b> Bản thân vách ngăn chung cũng là màng xà phòng 2 mặt thoáng nên chịu chênh lệch áp suất <code>Δp_v = 4σ / R_v = Δp₁ − Δp₂</code>.',
      '📐 <b>Bước 3/4:</b> Giản ước thừa số <code>4σ</code>: <code>1 / R_v = 1 / R₁ − 1 / R₂ = 1/3.0 − 1/6.0 = 1/6.0 cm⁻¹</code>.',
      '🎯 <b>Bước 4/4:</b> Vách ngăn chung có bán kính cong chính xác bằng <b>6 cm</b> (thỏa mãn đồng thời định lý góc <code>120°</code> Plateau)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['309-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🫧 Bán kính cong thử của vách chung <code>R_v</code>:',
      min: 3.5, max: 12.0, step: 0.5, initVal: 9.0,
      stageValues: [9.0, 8.0, 7.5, 6.5, 6.0],
      render: function (rv, st) {
        const dpTarget = 1 / 3.0 - 1 / 6.0;
        const dpCur = 1 / rv;
        const err = Math.abs(dpTarget - dpCur);
        const bulge = 112 + (135.0 / rv);
        const svgBody = [
          txt(145, 24, 'Bong bóng kép (mỗi màng có 2 mặt thoáng)', 'var(--fg)', 9.6, 'middle', '800'),
          txt(74, 50, 'Bóng 1: R₁=3.0cm', '#dc2626', 9.2, 'middle', '800'),
          txt(196, 50, 'Bóng 2: R₂=6.0cm', '#0284c7', 9.2, 'middle', '800'),
          '<path d="M 112 96 A 44 44 0 1 0 112 172" fill="rgba(220,38,38,0.12)" stroke="#dc2626" stroke-width="2.3"/>',
          '<path d="M 112 96 A 74 74 0 1 1 112 172" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="2.3"/>',
          '<path d="M 112 96 Q ' + bulge.toFixed(1) + ' 134 112 172" fill="none" stroke="#7c3aed" stroke-width="2.8"/>',
          '<circle cx="112" cy="96" r="3.6" fill="#059669"/>',
          '<circle cx="112" cy="172" r="3.6" fill="#059669"/>',
          txt(70, 138, 'Δp₁ = 4σ/3', '#dc2626', 9.2, 'middle', '800'),
          txt(192, 138, 'Δp₂ = 4σ/6', '#0284c7', 9.2, 'middle', '800'),
          (st > 0 ? '<line x1="96" y1="134" x2="132" y2="134" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-violet)"/>' : ''),
          txt(145, 228, 'Vách chung lồi sang bóng 2: R_v = ' + rv.toFixed(1) + ' cm', '#7c3aed', 9.3, 'middle', '800'),
          txt(145, 252, st === 4 ? '3 màng gặp nhau hợp góc đôi một đúng 120°' : 'Lệch độ cong vách: Δκ = ' + err.toFixed(2) + ' (1/cm)', 'var(--muted)', 9.2, 'middle', '700'),

          txt(390, 24, 'Hiệu áp suất Laplace qua màng kép', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Độ cong thử: 1/R_v = ' + dpCur.toFixed(2) + ' (1/cm)', '#7c3aed'),
          (st > 0 ? pillNote(284, 70, 212, 'Δp₁ = 4σ/R₁ > Δp₂ = 4σ/R₂', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Cân bằng vách: 4σ/R_v = 4σ/R₁ − 4σ/R₂', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, '1/R_v = 1/3.0 − 1/6.0 = 1/6.0 cm⁻¹', '#0284c7') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Bán kính vách: R_v = 6 cm') : pillNote(284, 158, 212, 'Kéo R_v để triệt tiêu độ lệch áp suất', '#059669')),
          txt(390, 214, 'Tổng quát: R_v = (R₁ · R₂) ÷ (R₂ − R₁)', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Bẫy kinh điển: quên hệ số 2 mặt thoáng (4σ)', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Cân bằng Laplace <code>1/R_v = 1/3.0 − 1/6.0 = 1/6.0 cm⁻¹</code> cho bán kính vách ngăn chung bằng <b>6 cm</b>.'
          : 'Thử <code>R_v = ' + rv.toFixed(1) + ' cm</code>: độ cong vách <code>1/R_v = ' + dpCur.toFixed(2) + ' (1/cm)</code>, độ lệch cân bằng Laplace còn <code>' + err.toFixed(2) + ' (1/cm)</code>.';
        return { valText: rv.toFixed(1) + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['309-3'] = {
    title: 'Lực Bứt Vòng Dây Khỏi Mặt Nước: Hiệu Ứng Màng Đôi Chu Vi Trong & Ngoài',
    guide: 'Tăng dần lực kéo thẳng đứng <code>F</code> của lực kế để quan sát cổ màng nước bám cả hai mép trong và ngoài của vòng dây căng thẳng đứng trước khi đứt.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vòng dây tròn chu vi <code>C = 25.0 cm</code>, khối lượng <code>m = 4.0 g</code> chạm mặt nước (<code>σ = 0.072 N/m, g = 10 m/s²</code>).',
      '👣 <b>Bước 1/4:</b> Trọng lượng riêng của vòng là <code>P = mg = 40.0 mN</code>. Nếu chỉ tính 1 chu vi (<code>+18 mN = 58 mN</code>), vòng vẫn chưa thể rời mặt nước!',
      '🔎 <b>Bước 2/4:</b> Phóng đại tiết diện sợi dây: màng nước cuốn lên bám dọc <b>cả chu vi mép trong lẫn chu vi mép ngoài</b> nên tổng đường tiếp xúc là <code>L = 2C = 50.0 cm</code>!',
      '📐 <b>Bước 3/4:</b> Ngưỡng sắp đứt đạt khi hai mặt màng thẳng đứng kéo xuống cực đại: <code>F_min = mg + 2 · σ · C = 40.0 + 2 × 72 × 0.25</code>.',
      '🎯 <b>Bước 4/4:</b> Lực kéo thẳng đứng tối thiểu để bứt vòng dây rời mặt nước là <code>40 + 36</code> = <b>76 mN</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['309-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚖️ Lực kéo lực kế hướng lên <code>F</code>:',
      min: 42, max: 76, step: 2, initVal: 52,
      stageValues: [52, 58, 66, 72, 76],
      render: function (f, st) {
        const fSurf = f - 40;
        const yRing = 176 - (fSurf / 36.0) * 22;
        const svgBody = [
          txt(145, 24, 'Bứt vòng dây C = 25 cm, m = 4 g khỏi nước', 'var(--fg)', 9.6, 'middle', '800'),
          '<line x1="115" y1="34" x2="175" y2="34" stroke="var(--fg)" stroke-width="2.4"/>',
          '<line x1="145" y1="34" x2="145" y2="86" stroke="#059669" stroke-width="2.2"/>',
          '<line x1="145" y1="86" x2="92" y2="' + yRing.toFixed(1) + '" stroke="var(--muted)" stroke-width="1.4"/>',
          '<line x1="145" y1="86" x2="198" y2="' + yRing.toFixed(1) + '" stroke="var(--muted)" stroke-width="1.4"/>',
          txt(214, 62, 'F = ' + f + ' mN ↑', '#059669', 9.4, 'middle', '800'),
          txt(145, 118, 'P = mg = 40 mN ↓', '#d97706', 9.3, 'middle', '800'),
          '<rect x="38" y="182" width="214" height="18" rx="3" fill="rgba(2,132,199,0.24)"/>',
          '<path d="M 76 182 Q 87 176 88 ' + yRing.toFixed(1) + ' L 96 ' + yRing.toFixed(1) + ' Q 97 176 108 182 Z" fill="rgba(14,165,233,0.42)" stroke="#0284c7" stroke-width="1.3"/>',
          '<path d="M 182 182 Q 193 176 194 ' + yRing.toFixed(1) + ' L 202 ' + yRing.toFixed(1) + ' Q 203 176 214 182 Z" fill="rgba(14,165,233,0.42)" stroke="#0284c7" stroke-width="1.3"/>',
          '<ellipse cx="145" cy="' + yRing.toFixed(1) + '" rx="53" ry="5" fill="none" stroke="#334155" stroke-width="2.6"/>',
          '<circle cx="92" cy="' + yRing.toFixed(1) + '" r="4" fill="#dc2626"/>',
          '<circle cx="198" cy="' + yRing.toFixed(1) + '" r="4" fill="#dc2626"/>',
          txt(145, 214, 'Màng nước kéo xuống dọc 2 mặt TRONG & NGOÀI', '#0369a1', 9.2, 'middle', '800'),
          txt(145, 236, 'Tổng chiều dài đường tiếp xúc: L = 2C = 50 cm', '#7c3aed', 9.3, 'middle', '800'),
          txt(145, 258, st === 4 ? 'Ngưỡng đứt màng đạt cực đại: F_σ = 36 mN' : 'Lực căng bề mặt đang giữ: F_σ,y = ' + fSurf + ' mN', 'var(--muted)', 9.2, 'middle', '700'),

          txt(390, 24, 'Phân tích lực bứt vòng Du Noüy', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Trọng lượng vòng: P = 0.004×10 = 40 mN', '#d97706'),
          (st > 0 ? pillNote(284, 70, 212, 'Bẫy 1 mặt: 40 + 18 = 58 mN (chưa đứt!)', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Hai mặt màng: F_căng = 2 · σ · C', '#0284c7') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'F_căng = 2 × 0.072 × 0.25 = 36.0 mN', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Lực bứt vòng: F_min = 76 mN') : pillNote(284, 158, 212, 'Còn thiếu ' + (76 - f) + ' mN để bứt đứt màng', '#059669')),
          txt(390, 214, 'Nguyên lý lực kế vòng đo sức căng bề mặt σ', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Đĩa đặc có 1 chu vi; vòng rỗng có 2!', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại ngưỡng bứt <code>F_min = P + 2σC = 40.0 + 36.0</code>: lực kéo tối thiểu bằng <b>76 mN</b>.'
          : 'Đang kéo với <code>F = ' + f + ' mN</code>: cân bằng trọng lượng <code>40 mN</code> và thành phần đứng lực căng <code>' + fSurf + ' mN</code> (chưa đạt cực đại <code>36 mN</code>).';
        return { valText: f + ' mN', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['309-4'] = {
    title: 'Nén Đẳng Nhiệt Không Khí Ẩm & Điểm Gãy Ngưng Tụ Hơi Nước Bão Hòa',
    guide: 'Kéo pít-tông giảm dần thể tích xi-lanh <code>V</code> từ <code>10.0 L</code> để theo dõi độ ẩm tỉ đối <code>φ</code> tăng ngược tỉ lệ tới ngưỡng bão hòa <code>100%</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Xi-lanh chứa <code>V₀ = 10.0 L</code> không khí ẩm ở <code>T = 300 K</code> không đổi, độ ẩm tỉ đối ban đầu <code>φ₀ = 40.0%</code>.',
      '👣 <b>Bước 1/4:</b> Khi hơi chưa bão hòa, áp suất riêng phần tuân theo luật Boyle đẳng nhiệt: <code>p_h(V) = p_h0 · (V₀ / V)</code>.',
      '🔎 <b>Bước 2/4:</b> Vì nhiệt độ <code>T = 300 K</code> không đổi nên áp suất hơi bão hòa <code>p_bh(T)</code> là hằng số ⇒ <code>φ(V) = φ₀ · (V₀ / V)</code>.',
      '📐 <b>Bước 3/4:</b> Sương bắt đầu đọng khi chạm trần bão hòa <code>φ(V_s) = 100% ⇔ 40.0% × 10.0 = 100% × V_s</code>.',
      '🎯 <b>Bước 4/4:</b> Những giọt sương đầu tiên xuất hiện đúng khi thể tích giảm xuống bằng <b>4 L</b> (nén tiếp <code>p_h</code> giữ ngang ở <code>p_bh</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['309-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔧 Thể tích khí ẩm trong xi-lanh <code>V</code>:',
      min: 2.5, max: 10.0, step: 0.5, initVal: 8.0,
      stageValues: [8.0, 6.5, 5.0, 4.5, 4.0],
      render: function (v, st) {
        const rawPhi = 400.0 / v;
        const phi = Math.min(100.0, rawPhi);
        const isDew = !(v > 4.0);
        const xPis = 42 + (v / 10.0) * 188;
        const gx = function (vv) { return 54 + (vv / 10.5) * 196; };
        const gy = function (ph) { return 232 - (ph / 115) * 82; };
        const pts = [];
        for (let k = 2.5; k < 10.1; k += 0.5) {
          pts.push(gx(k).toFixed(1) + ',' + gy(Math.min(100, 400 / k)).toFixed(1));
        }
        const dewSvg = isDew ? '<circle cx="62" cy="96" r="2.6" fill="#0284c7"/><circle cx="88" cy="96" r="2.8" fill="#0284c7"/><circle cx="112" cy="96" r="2.5" fill="#0284c7"/>' : '';
        const svgBody = [
          txt(145, 24, 'Xi-lanh nén đẳng nhiệt khí ẩm (T = 300 K)', 'var(--fg)', 9.6, 'middle', '800'),
          '<rect x="42" y="42" width="196" height="60" rx="4" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.8"/>',
          '<rect x="42" y="42" width="' + (xPis - 42).toFixed(1) + '" height="60" fill="rgba(14,165,233,' + (0.10 + phi * 0.0025).toFixed(2) + ')"/>',
          '<rect x="' + xPis.toFixed(1) + '" y="40" width="10" height="64" rx="2" fill="#475569"/>',
          '<line x1="' + (xPis + 10).toFixed(1) + '" y1="72" x2="256" y2="72" stroke="#475569" stroke-width="4"/>',
          dewSvg,
          txt(145, 124, 'V = ' + v.toFixed(1) + ' L • Độ ẩm φ = ' + phi.toFixed(1) + '%' + (isDew ? ' (Đọng sương!)' : ''), '#0284c7', 9.3, 'middle', '800'),
          '<line x1="54" y1="146" x2="54" y2="232" stroke="var(--fg)" stroke-width="1.5"/>',
          '<line x1="54" y1="232" x2="256" y2="232" stroke="var(--fg)" stroke-width="1.5"/>',
          '<line x1="54" y1="' + gy(100).toFixed(1) + '" x2="252" y2="' + gy(100).toFixed(1) + '" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>',
          txt(250, 154, 'Trần p_bh (100%)', '#dc2626', 9.1, 'end', '800'),
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.4"/>',
          '<circle cx="' + gx(v).toFixed(1) + '" cy="' + gy(phi).toFixed(1) + '" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>',
          txt(54, 252, '0', 'var(--muted)', 9.1, 'middle', '700'),
          txt(gx(st === 4 ? 4.0 : 5.0), 252, st === 4 ? '4 L' : '5 L', st === 4 ? '#059669' : 'var(--muted)', 9.2, 'middle', '800'),
          txt(gx(10.0), 252, '10 L', 'var(--muted)', 9.1, 'middle', '700'),

          txt(390, 24, 'Đường đẳng nhiệt hơi thực (Boyle – Bão hòa)', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Trạng thái: ' + (isDew ? 'Hơi bão hòa + Sương lỏng' : 'Hơi khô chưa bão hòa'), '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Khi φ < 100%: p_h = p_h0 · (V₀ / V)', '#0284c7') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'T = const ⇒ p_bh = const ⇒ φ = 400%/V', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'Ngưỡng φ = 100%: V_s = 0.40 × 10.0 L', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Ngưỡng đọng sương: V_s = 4 L') : pillNote(284, 158, 212, 'Độ ẩm hiện tại: φ = ' + phi.toFixed(1) + '%', '#059669')),
          txt(390, 214, 'Điểm gãy p–V xảy ra đúng tại V_s = 4.0 L', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Dưới 4.0 L: hơi ngưng tụ giữ p_h = p_bh', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi nén đẳng nhiệt tới <code>V_s = 0.40 × 10.0</code> = <b>4 L</b>: độ ẩm chạm <code>100%</code> và bắt đầu đọng sương!'
          : 'Ở <code>V = ' + v.toFixed(1) + ' L</code>: độ ẩm tỉ đối là <code>φ = ' + phi.toFixed(1) + '%</code> (' + (isDew ? 'đã bão hòa, có nước ngưng tụ' : 'chưa chạm ngưỡng bão hòa 100%') + ').';
        return { valText: v.toFixed(1) + ' L', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 310 — ĐỊNH LÝ GAUSS HỐC CẦU, TỤ LỒNG KIM LOẠI & RÚT ĐIỆN MÔI
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_310_gauss_dielectric = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Quả cầu tích điện đều <code>ρ = 2.655 × 10⁻⁶ C/m³</code> bị khoét hốc cầu rỗng tâm <code>O₂</code> lệch khỏi <code>O₁</code> đoạn <code>a</code>. Kéo thử <code>a</code>!',
    '👣 <b>Bước 1/4 (Nguyên lý xếp chồng Gauss):</b> Hốc rỗng tương đương quả cầu đặc nguyên vẹn mật độ <code>+ρ</code> tâm <code>O₁</code> chồng chập với quả cầu ảo mật độ <code>−ρ</code> tâm <code>O₂</code>.',
    '🔎 <b>Bước 2/4 (Khử tọa độ điểm M):</b> Tại mọi điểm <code>M</code> trong hốc, hiệu hai véc-tơ bán kính <code>O₁M − O₂M = O₁O₂</code> không phụ thuộc vị trí <code>M</code> ⇒ điện trường <b>đều tuyệt đối</b>!',
    '📐 <b>Bước 3/4 (Biểu thức định lượng):</b> Độ lớn điện trường đều trong hốc là <code>E = (ρ · a) ÷ (3ε₀)</code> với <code>ρ ÷ (3ε₀) = 1.00 × 10⁵ V/m²</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Với độ lệch tâm <code>a = 6.0 cm = 0.060 m</code>, cường độ điện trường đều khắp hốc rỗng bằng <b>6 kV/m</b>!'
  ];

  window.VIZ_REGISTRY.phys_310_gauss_dielectric = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Khoảng cách lệch tâm hai hình cầu <code>a = O₁O₂</code>:',
      min: 1.5, max: 7.5, step: 0.5, initVal: 3.5,
      stageValues: [3.5, 4.5, 5.0, 7.0, 6.0],
      render: function (a, st) {
        const eVal = a * 1.0;
        const ox2 = 124 + a * 4.8;
        const svgBody = [
          txt(145, 24, 'Quả cầu điện môi +ρ khoét hốc cầu lệch tâm', 'var(--fg)', 9.6, 'middle', '800'),
          txt(145, 46, 'Xếp chồng: Cầu đặc (+ρ, O₁) + Cầu bù (−ρ, O₂)', '#dc2626', 9.2, 'middle', '700'),
          '<circle cx="124" cy="134" r="72" fill="rgba(220,38,38,0.13)" stroke="#dc2626" stroke-width="2"/>',
          txt(94, 78, 'Mật độ +ρ', '#dc2626', 9.2, 'middle', '800'),
          '<circle cx="' + ox2.toFixed(1) + '" cy="134" r="34" fill="var(--card)" stroke="#0284c7" stroke-width="2" stroke-dasharray="' + (st > 0 ? '4 2' : 'none') + '"/>',
          '<line x1="' + (ox2 - 26).toFixed(1) + '" y1="116" x2="' + (ox2 + 24).toFixed(1) + '" y2="116" stroke="#059669" stroke-width="1.9" marker-end="url(#arr-green)"/>',
          '<line x1="' + (ox2 - 30).toFixed(1) + '" y1="134" x2="' + (ox2 + 28).toFixed(1) + '" y2="134" stroke="#059669" stroke-width="1.9" marker-end="url(#arr-green)"/>',
          '<line x1="' + (ox2 - 26).toFixed(1) + '" y1="152" x2="' + (ox2 + 24).toFixed(1) + '" y2="152" stroke="#059669" stroke-width="1.9" marker-end="url(#arr-green)"/>',
          '<circle cx="124" cy="134" r="3.8" fill="#dc2626"/>',
          '<circle cx="' + ox2.toFixed(1) + '" cy="134" r="3.8" fill="#0284c7"/>',
          (st > 1 ? '<line x1="124" y1="134" x2="' + ox2.toFixed(1) + '" y2="108" stroke="#dc2626" stroke-width="1.4"/><line x1="' + ox2.toFixed(1) + '" y1="134" x2="' + ox2.toFixed(1) + '" y2="108" stroke="#0284c7" stroke-width="1.4"/>' : ''),
          txt(145, 226, 'Độ lệch tâm a = O₁O₂ = ' + a.toFixed(1) + ' cm ⇒ E = ' + eVal.toFixed(1) + ' kV/m', '#7c3aed', 9.3, 'middle', '800'),
          txt(145, 250, 'Đường sức trong hốc song song và cách đều nhau!', '#059669', 9.2, 'middle', '700'),

          txt(390, 24, 'Định lý Gauss & Hiệu véc-tơ tâm', 'var(--fg)', 9.7, 'middle', '800'),
          pillNote(284, 42, 212, 'Cường độ trường hốc: E = ' + eVal.toFixed(1) + ' kV/m', '#059669'),
          (st > 0 ? pillNote(284, 70, 212, 'E₁(M) = (ρ / 3ε₀)·O₁M ; E₂ = −(ρ / 3ε₀)·O₂M', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'O₁M − O₂M = O₁O₂ (khử sạch điểm M!)', '#0284c7') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'ρ/(3ε₀) = 2.655×10⁻⁶ / 26.55×10⁻¹² = 10⁵', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Điện trường hốc: E = 6 kV/m') : pillNote(284, 158, 212, 'Kéo a tới 6.0 cm để chốt kết quả', '#d97706')),
          txt(390, 214, 'Chiều điện trường: song song véc-tơ O₁O₂', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Nếu hốc đồng tâm (a = 0) ⇒ E_hốc = 0!', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi <code>a = 6.0 cm = 0.060 m</code>: <code>E = ρa ÷ (3ε₀) = 1.00 × 10⁵ × 0.060 = 6000 V/m</code> = <b>6 kV/m</b>.'
          : 'Với khoảng lệch tâm <code>a = ' + a.toFixed(1) + ' cm</code>: mọi điểm trong hốc rỗng đều có điện trường đều <code>E = ' + eVal.toFixed(1) + ' kV/m</code>.';
        return { valText: a.toFixed(1) + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['310-2'] = {
    title: 'Tụ Điện Phẳng Chèn Tấm Kim Loại Dẫn Điện Đẳng Thế',
    guide: 'Kéo thanh trượt bề dày tấm kim loại <code>b</code> chèn song song giữa hai bản tụ (<code>d = 6.0 mm, C₀ = 12.0 pF</code>) để thấy khoảng khe khí hiệu dụng co lại.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tụ phẳng không khí ban đầu có <code>d = 6.0 mm</code> và <code>C₀ = 12.0 pF</code>, được đưa thêm tấm kim loại phẳng bề dày <code>b</code> vào giữa.',
      '👣 <b>Bước 1/4:</b> Do hưởng ứng tĩnh điện, bên trong khối kim loại điện trường triệt tiêu <code>E_kl = 0</code> (toàn bộ tấm kim loại là một vật đẳng thế).',
      '🔎 <b>Bước 2/4:</b> Hệ tương đương hai tụ không khí bề dày <code>d₁</code> và <code>d₂</code> ghép nối tiếp có tổng khe khí <code>d₁ + d₂ = d − b</code> (không phụ thuộc vị trí đặt tấm!).',
      '📐 <b>Bước 3/4:</b> Điện dung tỉ lệ nghịch với tổng bề dày khe không khí: <code>C = C₀ · d ÷ (d − b) = 12.0 × 6.0 ÷ (6.0 − b)</code>.',
      '🎯 <b>Bước 4/4:</b> Với tấm kim loại dày <code>b = 2.0 mm</code> (khe hiệu dụng còn <code>4.0 mm</code>), điện dung mới tăng lên bằng <b>18 pF</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['310-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔩 Bề dày tấm kim loại đưa vào <code>b</code>:',
      min: 0.5, max: 4.0, step: 0.5, initVal: 3.0,
      stageValues: [3.0, 1.5, 2.5, 3.5, 2.0],
      render: function (b, st) {
        const dEff = 6.0 - b;
        const cNew = (12.0 * 6.0) / dEff;
        const wSlab = b * 28;
        const xL = 145 - wSlab / 2, xR = 145 + wSlab / 2;
        const svgBody = [
          txt(145, 24, 'Tụ phẳng d = 6.0 mm chèn kim loại dày b', 'var(--fg)', 9.6, 'middle', '800'),
          txt(58, 46, 'Bản +Q', '#dc2626', 9.2, 'middle', '800'),
          txt(145, 46, 'Kim loại (E=0)', '#475569', 9.2, 'middle', '800'),
          txt(232, 46, 'Bản −Q', '#0284c7', 9.2, 'middle', '800'),
          '<rect x="54" y="58" width="7" height="136" rx="2" fill="#dc2626"/>',
          '<rect x="229" y="58" width="7" height="136" rx="2" fill="#0284c7"/>',
          '<rect x="' + xL.toFixed(1) + '" y="62" width="' + wSlab.toFixed(1) + '" height="128" rx="3" fill="rgba(100,116,139,0.32)" stroke="#475569" stroke-width="2"/>',
          '<line x1="65" y1="96" x2="' + (xL - 4).toFixed(1) + '" y2="96" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="65" y1="156" x2="' + (xL - 4).toFixed(1) + '" y2="156" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="' + (xR + 4).toFixed(1) + '" y1="96" x2="225" y2="96" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          '<line x1="' + (xR + 4).toFixed(1) + '" y1="156" x2="225" y2="156" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>',
          txt(145, 220, 'b = ' + b.toFixed(1) + ' mm ⇒ Khe khí d_eff = ' + dEff.toFixed(1) + ' mm', '#7c3aed', 9.3, 'middle', '800'),
          txt(145, 246, 'Dịch tấm kim loại sang trái/phải không đổi C!', 'var(--muted)', 9.2, 'middle', '700'),

          txt(390, 24, 'Rút ngắn khoảng cách khe khí hiệu dụng', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Điện dung ứng với b: C = ' + cNew.toFixed(1) + ' pF', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Trong kim loại: E = 0 ⇒ ΔU_kl = 0', '#475569') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'U = E·d₁ + 0 + E·d₂ = E·(d − b)', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'C = C₀ · d / (d − b) = 72 / (6 − b)', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Điện dung mới: C = 18 pF') : pillNote(284, 158, 212, 'Kéo b về đúng 2.0 mm theo đề bài', '#059669')),
          txt(390, 214, 'Kim loại coi như điện môi có ε → ∞', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Chú ý: b < d (không chạm làm nối tắt 2 bản)', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi <code>b = 2.0 mm</code>: khe khí hiệu dụng còn <code>d − b = 4.0 mm</code> ⇒ <code>C = 12.0 × (6.0 ÷ 4.0)</code> = <b>18 pF</b>.'
          : 'Với tấm kim loại dày <code>b = ' + b.toFixed(1) + ' mm</code>: tổng khe không khí còn <code>' + dEff.toFixed(1) + ' mm</code>, điện dung đạt <code>C = ' + cNew.toFixed(1) + ' pF</code>.';
        return { valText: b.toFixed(1) + ' mm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['310-3'] = {
    title: 'Tụ Điện Lấp Một Phần Diện Tích Bản Bởi Điện Môi (Ghép Song Song!)',
    guide: 'Kéo phần trăm diện tích bản tụ được lấp bởi điện môi <code>ε = 3.0</code> (dày suốt khoảng cách <code>d</code>) để phân biệt rõ ghép song song theo diện tích với ghép nối tiếp theo bề dày.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tụ không khí ban đầu có <code>C₀ = 10.0 μF</code>. Đưa tấm điện môi <code>ε = 3.0</code> dày đúng bằng <code>d</code> lấp dần diện tích giữa hai bản.',
      '👣 <b>Bước 1/4:</b> Cả vùng không khí và vùng điện môi đều nối chung vào hai bản kim loại nên chịu <b>cùng hiệu điện thế U</b>!',
      '🔎 <b>Bước 2/4:</b> Cùng hiệu điện thế <code>U</code> nghĩa là hai miền hoạt động như <b>hai tụ điện mắc song song</b>: <code>C = C_kk + C_đm</code> (tránh bẫy ghép nối tiếp!).',
      '📐 <b>Bước 3/4:</b> Khi lấp một nửa diện tích <code>S/2</code>: <code>C₁ = ½ C₀ = 5.0 μF</code> và <code>C₂ = ε · (½ C₀) = 3.0 × 5.0 = 15.0 μF</code>.',
      '🎯 <b>Bước 4/4:</b> Điện dung tương đương của tụ khi lấp nửa diện tích là <code>5.0 + 15.0</code> = <b>20 μF</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['310-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🟦 Phần trăm diện tích bản lấp điện môi <code>ε = 3</code>:',
      min: 10, max: 90, step: 5, initVal: 30,
      stageValues: [30, 40, 65, 80, 50],
      render: function (pct, st) {
        const f = pct / 100.0;
        const c1 = 10.0 * (1.0 - f);
        const c2 = 3.0 * 10.0 * f;
        const cTot = c1 + c2;
        const wDie = 2.0 * pct;
        const svgBody = [
          txt(145, 24, 'Tụ phẳng C₀ = 10 μF lấp diện tích bởi ε = 3', 'var(--fg)', 9.5, 'middle', '800'),
          txt(145, 48, 'Hai miền chung hai bản dẫn ⇒ CÙNG hiệu điện thế U', '#dc2626', 9.2, 'middle', '800'),
          '<rect x="45" y="64" width="200" height="7" rx="2" fill="#dc2626"/>',
          '<rect x="45" y="168" width="200" height="7" rx="2" fill="#0284c7"/>',
          '<rect x="45" y="71" width="' + wDie.toFixed(1) + '" height="97" fill="rgba(124,58,237,0.24)" stroke="#7c3aed" stroke-width="1.6"/>',
          '<rect x="' + (45 + wDie).toFixed(1) + '" y="71" width="' + (200 - wDie).toFixed(1) + '" height="97" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>',
          txt(145, 202, 'Miền điện môi (' + pct + '% S, ε=3): C₂ = ' + c2.toFixed(1) + ' μF', '#7c3aed', 9.2, 'middle', '800'),
          txt(145, 226, 'Miền không khí (' + (100 - pct) + '% S, ε=1): C₁ = ' + c1.toFixed(1) + ' μF', '#0284c7', 9.2, 'middle', '800'),
          txt(145, 250, 'Ghép SONG SONG: C = C₁ + C₂ = ' + cTot.toFixed(1) + ' μF', '#059669', 9.3, 'middle', '800'),

          txt(390, 24, 'Phân biệt ghép diện tích & ghép bề dày', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Tổng điện dung hiện tại: ' + cTot.toFixed(1) + ' μF', '#059669'),
          (st > 0 ? pillNote(284, 70, 212, 'Mật độ điện mặt miền ε gấp 3 miền khí', '#7c3aed') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Chia theo diện tích S ⇒ C = C₁ + C₂', '#0284c7') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'Tại S/2: C = 0.5×10 + 3×0.5×10', '#d97706') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Điện dung ghép: C = 20 μF') : pillNote(284, 158, 212, 'Đưa về mốc 50% diện tích (S/2)', '#0284c7')),
          txt(390, 214, 'Tổng quát: C = C₀ · (1 + ε) / 2 tại S/2', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Chia theo bề dày d mới là nối tiếp!', 'var(--muted)', 9.1, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi lấp đúng <code>50%</code> diện tích (<code>S/2</code>): <code>C = C₁ + C₂ = 5.0 + 15.0</code> = <b>20 μF</b>.'
          : 'Lấp <code>' + pct + '%</code> diện tích bản tụ bằng <code>ε = 3.0</code>: <code>C₁ = ' + c1.toFixed(1) + ' μF</code> song song <code>C₂ = ' + c2.toFixed(1) + ' μF</code> ⇒ <code>C = ' + cTot.toFixed(1) + ' μF</code>.';
        return { valText: pct + '% diện tích', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['310-4'] = {
    title: 'Công Cơ Học Rút Tấm Điện Môi Khỏi Tụ Điện Cô Lập (Bảo Toàn Q)',
    guide: 'Kéo tấm điện môi <code>ε = 4.0</code> ra khỏi tụ đã ngắt nguồn (<code>C = 8.0 μF, U₀ = 100 V</code>) để thấy điện dung giảm, hiệu điện thế tăng vọt và năng lượng tụ tăng lên.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tụ có <code>ε = 4.0, C = 8.0 μF</code> nạp tới <code>U₀ = 100 V</code> rồi <b>ngắt hoàn toàn khỏi nguồn</b> (năng lượng đầu <code>W₀ = ½CU₀² = 40.0 mJ</code>).',
      '👣 <b>Bước 1/4:</b> Vì tụ cô lập nên điện tích tự do trên bản <b>bảo toàn</b>: <code>Q = C · U₀ = 800 μC = const</code>; trường điện rìa hút tấm điện môi ngược vào trong.',
      '🔎 <b>Bước 2/4:</b> Khi rút hết tấm <code>ε = 4.0</code> ra ngoài, điện dung giảm <code>4 lần</code> xuống <code>C₀ = C / ε = 2.0 μF</code> và hiệu điện thế tăng gấp 4 lên <code>400 V</code>!',
      '📐 <b>Bước 3/4:</b> Năng lượng sau khi rút hết là <code>W₁ = Q² ÷ (2C₀) = ε · W₀ = 4 × 40.0 = 160.0 mJ</code>; độ tăng này chính bằng công ngoại lực kéo chậm!',
      '🎯 <b>Bước 4/4:</b> Công cơ học tối thiểu để rút hết tấm điện môi ra khỏi tụ là <code>160.0 − 40.0</code> = <b>120 mJ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['310-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🤚 Tiến trình rút tấm điện môi ra ngoài:',
      min: 0, max: 100, step: 5, initVal: 40,
      stageValues: [40, 60, 75, 90, 100],
      render: function (pct, st) {
        const xFrac = pct / 100.0;
        const cCur = 8.0 - 6.0 * xFrac;
        const uCur = 800.0 / cCur;
        const wCur = 40.0 * (8.0 / cCur);
        const work = wCur - 40.0;
        const xSlab = 36 + xFrac * 92;
        const svgBody = [
          txt(145, 24, 'Rút tấm ε = 4 khỏi tụ cô lập (C = 8 μF, 100 V)', 'var(--fg)', 9.5, 'middle', '800'),
          txt(145, 48, 'Khóa K NGẮT ⇒ Bảo toàn Q = C·U₀ = 800 μC', '#dc2626', 9.2, 'middle', '800'),
          '<rect x="34" y="76" width="90" height="7" rx="2" fill="#dc2626"/>',
          '<rect x="34" y="156" width="90" height="7" rx="2" fill="#0284c7"/>',
          '<rect x="' + xSlab.toFixed(1) + '" y="86" width="86" height="66" rx="4" fill="rgba(124,58,237,0.26)" stroke="#7c3aed" stroke-width="2"/>',
          '<line x1="' + (xSlab + 88).toFixed(1) + '" y1="119" x2="' + (xSlab + 122).toFixed(1) + '" y2="119" stroke="#059669" stroke-width="2.3" marker-end="url(#arr-green)"/>',
          (pct < 100 ? '<line x1="' + xSlab.toFixed(1) + '" y1="119" x2="' + (xSlab - 24).toFixed(1) + '" y2="119" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>' : ''),
          txt(145, 194, 'Đã rút ' + pct + '%: C = ' + cCur.toFixed(2) + ' μF • U = ' + uCur.toFixed(0) + ' V', '#0284c7', 9.2, 'middle', '800'),
          txt(145, 222, 'W(x) = ' + wCur.toFixed(1) + ' mJ • Công kéo A = ' + work.toFixed(1) + ' mJ', '#7c3aed', 9.2, 'middle', '800'),
          txt(145, 248, 'Trường rìa hút tấm ⇒ F_kéo sinh công +', 'var(--muted)', 9.1, 'middle', '700'),

          txt(390, 24, 'Bảo toàn điện tích & Biến thiên năng lượng', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Năng lượng ban đầu: W₀ = ½CU₀² = 40 mJ', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Ngắt nguồn: Q = const ⇒ W = Q² / (2C)', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Rút hết ε = 4 ⇒ C₀ = C/4 = 2.0 μF', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'W₁ = 4 × W₀ = 160 mJ ⇒ A = W₁ − W₀', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Công rút tấm: A = 120 mJ') : pillNote(284, 158, 212, 'Công tích lũy hiện tại: ' + work.toFixed(1) + ' mJ', '#059669')),
          txt(390, 214, 'Tổng quát (Q = const): A = (ε − 1) · ½CU₀²', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Nếu giữ nối nguồn (U=const) công khác!', 'var(--muted)', 9.1, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Khi rút hết <code>100%</code> tấm điện môi (<code>C₀ = 2.0 μF, U₁ = 400 V, W₁ = 160.0 mJ</code>): công cơ học <code>A = 160 − 40</code> = <b>120 mJ</b>.'
          : 'Đã rút <code>' + pct + '%</code> tấm điện môi: <code>C = ' + cCur.toFixed(2) + ' μF</code>, áp tăng lên <code>U = ' + uCur.toFixed(0) + ' V</code>, công ngoại lực đã tiêu tốn <code>' + work.toFixed(1) + ' mJ</code>.';
        return { valText: pct + '% rút ra', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 311 — DAO ĐỘNG GHÉP KHỐI LƯỢNG RÚT GỌN, MODE CHUẨN & PHÁCH ÂM
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_311_coupled_beats = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Hai vật <code>m₁ = 0.30 kg</code> và <code>m₂ = 0.60 kg</code> nối bằng lò xo <code>k = 180 N/m</code> (chiều dài <code>L₀ = 30 cm</code>) trên bàn nhẵn. Kéo thử vị trí nút chia <code>L₁</code>!',
    '👣 <b>Bước 1/4 (Bất biến khối tâm G):</b> Hệ không có ngoại lực ngang nên khối tâm <code>G</code> đứng yên, đóng vai trò như một vách ngàm cố định chia lò xo thành hai phần!',
    '🔎 <b>Bước 2/4 (Tỉ lệ chia đoạn 2 : 1):</b> Điều kiện khối tâm <code>m₁ L₁ = m₂ L₂</code> chia lò xo <code>30 cm</code> thành <code>L₁ = 20 cm</code> (<code>k₁ = 270 N/m</code>) và <code>L₂ = 10 cm</code> (<code>k₂ = 540 N/m</code>).',
    '📐 <b>Bước 3/4 (Khối lượng rút gọn μ):</b> Tương đương một vật có khối lượng rút gọn <code>μ = m₁m₂ ÷ (m₁ + m₂) = 0.20 kg</code> gắn vào lò xo <code>k = 180 N/m ⇒ ω = √(k / μ)</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Cả hai phần lò xo đồng bộ cùng tần số góc riêng <code>ω = √(180 ÷ 0.20) = √900</code> = <b>30 rad/s</b>!'
  ];

  window.VIZ_REGISTRY.phys_311_coupled_beats = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📍 Vị trí nút thử cách vật 1 đoạn <code>L₁</code> (trên <code>30 cm</code>):',
      min: 10, max: 25, step: 1, initVal: 15,
      stageValues: [15, 17, 18, 22, 20],
      render: function (l1, st) {
        const l2 = 30 - l1;
        const k1 = 180.0 * (30.0 / l1);
        const k2 = 180.0 * (30.0 / l2);
        const w1 = Math.pow(k1 / 0.30, 0.5);
        const w2 = Math.pow(k2 / 0.60, 0.5);
        const xNode = 72 + (l1 / 30.0) * 134;
        const xG = 72 + (20.0 / 30.0) * 134;
        const svgBody = [
          txt(145, 24, 'Hệ 2 vật m₁=0.30 kg, m₂=0.60 kg & k=180 N/m', 'var(--fg)', 9.4, 'middle', '800'),
          txt(145, 48, 'Bàn ngang nhẵn: Khối tâm G là nút đứng yên!', '#dc2626', 9.2, 'middle', '800'),
          txt(56, 94, 'm₁=0.3kg', '#0284c7', 9.2, 'middle', '800'),
          txt(227, 94, 'm₂=0.6kg', '#d97706', 9.2, 'middle', '800'),
          '<line x1="28" y1="148" x2="262" y2="148" stroke="var(--fg)" stroke-width="1.8"/>',
          '<rect x="40" y="116" width="32" height="32" rx="4" fill="rgba(2,132,199,0.25)" stroke="#0284c7" stroke-width="2"/>',
          '<rect x="206" y="108" width="42" height="40" rx="5" fill="rgba(217,119,6,0.25)" stroke="#d97706" stroke-width="2"/>',
          '<path d="' + springH(72, 206, 130, 8, 7) + '" fill="none" stroke="#475569" stroke-width="2"/>',
          '<line x1="' + xNode.toFixed(1) + '" y1="102" x2="' + xNode.toFixed(1) + '" y2="156" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="4 2"/>',
          '<circle cx="' + xNode.toFixed(1) + '" cy="130" r="4.2" fill="#7c3aed"/>',
          (st > 0 ? '<circle cx="' + xG.toFixed(1) + '" cy="148" r="4.2" fill="#059669"/>' : ''),
          txt(145, 182, 'Chia lò xo L₁ : L₂ = ' + l1 + ' cm : ' + l2 + ' cm', '#7c3aed', 9.3, 'middle', '800'),
          txt(145, 210, 'ω₁ = ' + w1.toFixed(1) + ' rad/s • ω₂ = ' + w2.toFixed(1) + ' rad/s', '#0284c7', 9.3, 'middle', '800'),
          txt(145, 242, st === 4 ? 'Đồng bộ tại khối tâm G (20:10 cm): ω = 30 rad/s!' : 'Độ lệch tần số hai nhánh |ω₁ − ω₂| = ' + Math.abs(w1 - w2).toFixed(1) + ' rad/s', 'var(--muted)', 9.1, 'middle', '700'),

          txt(390, 24, 'Phương pháp Khối lượng rút gọn μ', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Độ cứng nhánh: k₁=' + k1.toFixed(0) + ', k₂=' + k2.toFixed(0) + ' N/m', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Bảo toàn động lượng: m₁x₁ + m₂x₂ = 0', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Nút G tại L₁ = 20 cm ⇒ k₁ = (3/2)k = 270', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'μ = (0.3×0.6)/(0.3+0.6) = 0.20 kg', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Tần số góc riêng: ω = 30 rad/s') : pillNote(284, 158, 212, 'Kéo nút L₁ về đúng khối tâm 20 cm', '#059669')),
          txt(390, 214, 'Công thức vàng: ω = √(k / μ) = √(180 / 0.20)', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Vật nhẹ m₁ luôn có biên độ gấp đôi m₂!', 'var(--muted)', 9.2, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>L₁ = 20 cm</code> (khối tâm <code>G</code>, <code>μ = 0.20 kg</code>): <code>ω₁ = ω₂ = √(180 ÷ 0.20)</code> = <b>30 rad/s</b>.'
          : 'Đặt nút thử tại <code>L₁ = ' + l1 + ' cm</code>: nhánh trái cho <code>ω₁ = ' + w1.toFixed(1) + ' rad/s</code>, nhánh phải cho <code>ω₂ = ' + w2.toFixed(1) + ' rad/s</code> (chưa đồng bộ).';
        return { valText: 'L₁ = ' + l1 + ' cm', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['311-2'] = {
    title: 'Mode Dao Động Chuẩn Phản Xứng Của Hệ Đối Xứng 3 Lò Xo (√(3k/m))',
    guide: 'Kéo hệ số đối pha <code>η = −x₂ / x₁</code> từ <code>−1.0</code> (mode cùng pha) sang <code>+1.0</code> (mode ngược pha phản xứng) để thấy lò xo giữa bị nén gấp đôi!',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hệ đối xứng <code>Tường – k – m – k – m – k – Tường</code> với <code>m = 0.75 kg, k = 100 N/m</code>. Ở mode cùng pha (<code>x₁ = x₂</code>), lò xo giữa không biến dạng.',
      '👣 <b>Bước 1/4:</b> Khi hai vật chuyển động ngược chiều nhau, lò xo giữa bắt đầu bị nén/dãn một lượng bằng tổng độ dịch chuyển <code>|x₁ − x₂|</code>.',
      '🔎 <b>Bước 2/4:</b> Trong <b>mode chuẩn phản xứng</b> (<code>x₂ = −x₁</code>), trung điểm của lò xo giữa đứng yên tuyệt đối!',
      '📐 <b>Bước 3/4:</b> Khi vật 1 lệch <code>+x</code> thì vật 2 lệch <code>−x</code> làm lò xo giữa nén <code>2x</code> ⇒ hợp lực kéo về là <code>F = −kx − k(2x) = −3kx</code> (<code>k_eff = 300 N/m</code>)!',
      '🎯 <b>Bước 4/4:</b> Tần số góc của mode phản xứng là <code>ω₂ = √(3k ÷ m) = √(300 ÷ 0.75) = √400</code> = <b>20 rad/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['311-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔄 Hệ số ngược pha <code>η = −x₂ / x₁</code>:',
      min: -1.0, max: 1.0, step: 0.2, initVal: -1.0,
      stageValues: [-1.0, -0.2, 0.2, 0.6, 1.0],
      render: function (eta, st) {
        const stretchMid = 1.0 + eta;
        const kEff = 100.0 * (1.0 + stretchMid);
        const wCur = Math.pow(kEff / 0.75, 0.5);
        const c1 = 114;
        const c2 = 190 - 16 * eta;
        const svgBody = [
          txt(145, 24, 'Hệ đối xứng Tường – k – m – k – m – k – Tường', 'var(--fg)', 9.4, 'middle', '800'),
          txt(145, 48, 'm = 0.75 kg, k = 100 N/m • Phân tách Mode chuẩn', '#7c3aed', 9.2, 'middle', '700'),
          txt(84, 84, 'Vật 1 (+x)', '#0284c7', 9.2, 'middle', '800'),
          txt(208, 84, eta > 0 ? 'Vật 2 (−' + eta.toFixed(1) + 'x)' : 'Vật 2 (+' + Math.abs(eta).toFixed(1) + 'x)', '#dc2626', 9.2, 'middle', '800'),
          '<line x1="34" y1="98" x2="34" y2="148" stroke="var(--fg)" stroke-width="3.2"/>',
          '<line x1="256" y1="98" x2="256" y2="148" stroke="var(--fg)" stroke-width="3.2"/>',
          '<line x1="30" y1="148" x2="260" y2="148" stroke="var(--fg)" stroke-width="1.6"/>',
          '<path d="' + springH(34, c1 - 13, 126, 5, 5) + '" fill="none" stroke="#0284c7" stroke-width="1.9"/>',
          '<path d="' + springH(c1 + 13, c2 - 13, 126, 5, 6) + '" fill="none" stroke="#dc2626" stroke-width="2.1"/>',
          '<path d="' + springH(c2 + 13, 256, 126, 5, 5) + '" fill="none" stroke="#0284c7" stroke-width="1.9"/>',
          '<rect x="' + (c1 - 13).toFixed(1) + '" y="110" width="26" height="36" rx="4" fill="rgba(2,132,199,0.25)" stroke="#0284c7" stroke-width="2"/>',
          '<rect x="' + (c2 - 13).toFixed(1) + '" y="110" width="26" height="36" rx="4" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2"/>',
          (st > 1 ? '<line x1="145" y1="96" x2="145" y2="154" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 2"/>' : ''),
          txt(145, 182, 'Độ nén lò xo giữa: Δℓ_giữa = ' + stretchMid.toFixed(1) + ' · |x₁|', '#dc2626', 9.3, 'middle', '800'),
          txt(145, 210, 'Độ cứng hiệu dụng: k_eff = ' + kEff.toFixed(0) + ' N/m (ω = ' + wCur.toFixed(2) + ')', '#0284c7', 9.3, 'middle', '800'),
          txt(145, 242, st === 4 ? 'Mode phản xứng x₂ = −x₁: k_eff = 3k = 300 N/m!' : 'Mode cùng pha (η = −1) chỉ cho ω₁ ≈ 11.55 rad/s', 'var(--muted)', 9.1, 'middle', '700'),

          txt(390, 24, 'Hai tần số chuẩn ω₁ và ω₂ của hệ', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Mode 1 (cùng pha): ω₁ = √(k/m) ≈ 11.55', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Mode 2 (ngược pha): x₁(t) = −x₂(t)', '#dc2626') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Lò xo giữa nén 2x ⇒ lực đàn hồi 2kx', '#d97706') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'F₁ = −kx − 2kx = −3kx ⇒ ω₂ = √(3k/m)', '#7c3aed') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Mode phản xứng: ω₂ = 20 rad/s') : pillNote(284, 158, 212, 'Đưa η tới +1.0 để kích hoạt Mode 2', '#059669')),
          txt(390, 214, 'Tỉ số hai tần số chuẩn luôn là ω₂ / ω₁ = √3', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Mọi dao động tự do là tổ hợp của Mode 1 & 2', 'var(--muted)', 9.1, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Ở mode chuẩn phản xứng (<code>x₂ = −x₁, η = 1.0</code>): <code>k_eff = 3k = 300 N/m</code> ⇒ <code>ω₂ = √(300 ÷ 0.75)</code> = <b>20 rad/s</b>.'
          : 'Với tỉ số cấu hình <code>η = ' + eta.toFixed(1) + '</code>: lò xo giữa biến dạng <code>' + stretchMid.toFixed(1) + '|x₁|</code>, độ cứng tức thời <code>k_eff = ' + kEff.toFixed(0) + ' N/m</code>.';
        return { valText: 'η = ' + eta.toFixed(1), svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['311-3'] = {
    title: 'Hiện Tượng Phách Âm Lên Dây Đàn Piano & Phép Thử Tăng Lực Căng',
    guide: 'Kéo tần số dây đàn <code>f₁</code> quanh âm thoa chuẩn <code>f₀ = 440 Hz</code> để đếm số bó phách trong <code>5.0 s</code> và kiểm tra chiều biến thiên khi siết chốt đàn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Giao thoa âm thanh giữa dây đàn tần số <code>f₁</code> và âm thoa chuẩn <code>f₀ = 440 Hz</code> tạo ra đường bao biên độ phách tuần hoàn.',
      '👣 <b>Bước 1/4:</b> Đếm được <code>15 tiếng phách</code> trong <code>Δt = 5.0 s ⇒ f_phách = 15 ÷ 5.0 = 3.0 Hz ⇒ |f₁ − 440| = 3 Hz</code> (có 2 nghiệm <code>437 Hz</code> hoặc <code>443 Hz</code>!).',
      '🔎 <b>Bước 2/4:</b> Nếu <code>f₁ = 443 Hz</code>, khi siết chốt làm tăng lực căng <code>T ↑</code> thì tần số dây tăng (<code>443 → 444 Hz</code>) làm phách <b>tăng</b> — trái giả thiết!',
      '📐 <b>Bước 3/4:</b> Vì khi siết nhẹ chốt (<code>f₁</code> tăng) tần số phách <b>giảm đi</b>, ban đầu dây đàn phải đang trầm hơn âm thoa: <code>f₁ < 440 Hz</code>.',
      '🎯 <b>Bước 4/4:</b> Nghiệm duy nhất thỏa mãn cả <code>15 phách/5 s</code> lẫn phép thử siết chốt là <code>f₁ = 440 − 3</code> = <b>437 Hz</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['311-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎹 Tần số ban đầu của dây đàn piano <code>f₁</code>:',
      min: 434, max: 446, step: 1, initVal: 444,
      stageValues: [444, 443, 439, 438, 437],
      render: function (f, st) {
        const df = Math.abs(f - 440);
        const nBeats = df * 5;
        const dfTight = Math.abs((f + 1) - 440);
        const envTop = [], envBot = [], wave = [];
        for (let i = 0; i < 111; i++) {
          const t = (i / 110.0) * 5.0;
          const x = 36 + (i / 110.0) * 218;
          const env = 42 * Math.abs(Math.cos(Math.PI * df * t));
          const yw = 116 - env * Math.cos(2 * Math.PI * 6.5 * t);
          envTop.push(x.toFixed(1) + ',' + (116 - env).toFixed(1));
          envBot.push(x.toFixed(1) + ',' + (116 + env).toFixed(1));
          wave.push(x.toFixed(1) + ',' + yw.toFixed(1));
        }
        const isLower = f < 440;
        const svgBody = [
          txt(145, 24, 'Đường bao phách âm với âm thoa f₀ = 440 Hz', 'var(--fg)', 9.5, 'middle', '800'),
          txt(145, 48, 'Trong Δt = 5.0 s xuất hiện: ' + nBeats + ' tiếng phách', '#7c3aed', 9.3, 'middle', '800'),
          '<rect x="34" y="64" width="222" height="104" rx="5" fill="var(--card-alt)" stroke="var(--border)"/>',
          '<polyline points="' + wave.join(' ') + '" fill="none" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>',
          '<polyline points="' + envTop.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="1.9"/>',
          '<polyline points="' + envBot.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="1.9"/>',
          txt(36, 190, '0 s', 'var(--muted)', 9.1, 'start', '700'),
          txt(145, 190, 'f_phách = ' + df + ' Hz', '#0284c7', 9.3, 'middle', '800'),
          txt(254, 190, '5.0 s', 'var(--muted)', 9.1, 'end', '700'),
          txt(145, 218, 'Thử siết chốt (T ↑ ⇒ f tăng thành ' + (f + 1) + ' Hz):', '#d97706', 9.2, 'middle', '800'),
          txt(145, 244, isLower ? 'f_phách GIẢM (' + df + ' → ' + dfTight + ' Hz): Phù hợp!' : 'f_phách TĂNG (' + df + ' → ' + dfTight + ' Hz): Trái đề bài!', isLower ? '#059669' : '#dc2626', 9.2, 'middle', '800'),

          txt(390, 24, 'Khử nghiệm ngoại lai bằng lực căng dây', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Tần số phách: f_p = |f₁ − f₀| = ' + df + ' Hz', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, '15 phách / 5.0 s ⇒ f_p = 3.0 Hz', '#7c3aed') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Loại 443 Hz vì siết chốt làm f_p tăng!', '#dc2626') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'Siết chốt T ↑ ⇒ f₁ ↑ tiến gần 440 Hz', '#d97706') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Tần số dây đầu: f₁ = 437 Hz') : pillNote(284, 158, 212, 'Tìm f₁ < 440 Hz cho đúng 15 phách', '#059669')),
          txt(390, 214, 'Định luật Mersenne: f = (1 / 2L) · √(T / μ)', 'var(--fg)', 9.2, 'middle', '700'),
          txt(390, 244, 'Lên chuẩn 440 Hz: phách tắt (0 Hz)', 'var(--muted)', 9.1, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>f₁ = 437 Hz</code>: có đúng <code>15 phách</code> trong <code>5.0 s</code> (<code>3.0 Hz</code>) và khi siết chốt phách giảm dần ⇒ Đáp án là <b>437 Hz</b>.'
          : 'Thử <code>f₁ = ' + f + ' Hz</code>: tạo ra <code>' + nBeats + ' phách</code> trong <code>5.0 s</code> (<code>' + df + ' Hz</code>); nếu tăng căng lên <code>' + (f + 1) + ' Hz</code> thì phách đổi thành <code>' + dfTight + ' Hz</code>.';
        return { valText: f + ' Hz', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };

  window.VARIANT_STAGE_CAPTIONS['311-4'] = {
    title: 'Đường Tròn Pha Fresnel: Khoảng Cách Cực Đại Hai Dao Động Vuông Pha (6–8–10)',
    guide: 'Quay góc pha <code>ωt</code> từ <code>0°</code> đến <code>360°</code> để quan sát tam giác vuông <code>6 – 8 – 10</code> quay đều và hình chiếu cạnh huyền lên trục <code>Ox</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chất điểm 1 dao động theo <code>x₁ = 6.0 cos(ωt)</code> và chất điểm 2 theo <code>x₂ = 8.0 sin(ωt)</code> (đơn vị <code>cm</code>) quanh cùng gốc <code>O</code>.',
      '👣 <b>Bước 1/4:</b> Đổi cùng hàm cosin: <code>x₂ = 8.0 cos(ωt − π/2)</code> ⇒ hai véc-tơ quay <code>A₁ = 6 cm</code> và <code>A₂ = 8 cm</code> luôn <b>vuông góc nhau</b> (lệch pha <code>90°</code>)!',
      '🔎 <b>Bước 2/4:</b> Tọa độ tương đối <code>Δx(t) = x₂ − x₁</code> là hình chiếu của véc-tơ hiệu <code>ΔA = A₂ − A₁</code> (cạnh huyền tam giác vuông hai cạnh <code>6 cm, 8 cm</code>).',
      '📐 <b>Bước 3/4:</b> Theo định lý Pythagore cho hai dao động vuông pha: <code>d_max = √(A₁² + A₂²) = √(6.0² + 8.0²) = √100</code>.',
      '🎯 <b>Bước 4/4:</b> Khi cạnh huyền quay nằm ngang song song trục <code>Ox</code> (<code>x₁ = −3.6 cm, x₂ = +6.4 cm</code>), khoảng cách đạt cực đại bằng <b>10 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['311-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧭 Góc pha dao động <code>θ = ωt</code>:',
      min: 0, max: 360, step: 0.1, initVal: 25.0,
      stageValues: [25.0, 0.0, 90.0, 60.0, 126.9],
      render: function (deg, st) {
        const rad = deg * Math.PI / 180.0;
        const x1 = 6.0 * Math.cos(rad);
        const y1 = -6.0 * Math.sin(rad);
        const x2 = 8.0 * Math.sin(rad);
        const y2 = 8.0 * Math.cos(rad);
        const dist = Math.abs(x2 - x1);
        const sc = 5.4;
        const ox = 145, oy = 110;
        const p1x = ox + sc * x1, p1y = oy + sc * y1;
        const p2x = ox + sc * x2, p2y = oy + sc * y2;
        const svgBody = [
          txt(145, 24, 'Giản đồ Fresnel hai dao động vuông pha 6 & 8 cm', 'var(--fg)', 9.3, 'middle', '800'),
          '<circle cx="' + ox + '" cy="' + oy + '" r="' + (10 * sc).toFixed(1) + '" fill="none" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>',
          '<circle cx="' + ox + '" cy="' + oy + '" r="' + (8 * sc).toFixed(1) + '" fill="none" stroke="var(--border)" stroke-width="1.1"/>',
          '<circle cx="' + ox + '" cy="' + oy + '" r="' + (6 * sc).toFixed(1) + '" fill="none" stroke="var(--border)" stroke-width="1.1"/>',
          '<line x1="' + ox + '" y1="' + oy + '" x2="' + p1x.toFixed(1) + '" y2="' + p1y.toFixed(1) + '" stroke="#0284c7" stroke-width="2.3"/>',
          '<line x1="' + ox + '" y1="' + oy + '" x2="' + p2x.toFixed(1) + '" y2="' + p2y.toFixed(1) + '" stroke="#d97706" stroke-width="2.3"/>',
          '<line x1="' + p1x.toFixed(1) + '" y1="' + p1y.toFixed(1) + '" x2="' + p2x.toFixed(1) + '" y2="' + p2y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"/>',
          '<line x1="' + p1x.toFixed(1) + '" y1="' + p1y.toFixed(1) + '" x2="' + p1x.toFixed(1) + '" y2="186" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="3 2"/>',
          '<line x1="' + p2x.toFixed(1) + '" y1="' + p2y.toFixed(1) + '" x2="' + p2x.toFixed(1) + '" y2="186" stroke="#d97706" stroke-width="1.1" stroke-dasharray="3 2"/>',
          '<line x1="82" y1="186" x2="208" y2="186" stroke="var(--fg)" stroke-width="1.6"/>',
          '<line x1="' + p1x.toFixed(1) + '" y1="186" x2="' + p2x.toFixed(1) + '" y2="186" stroke="#059669" stroke-width="3.6"/>',
          '<circle cx="' + p1x.toFixed(1) + '" cy="186" r="4.2" fill="#0284c7"/>',
          '<circle cx="' + p2x.toFixed(1) + '" cy="186" r="4.2" fill="#d97706"/>',
          txt(145, 212, 'x₁ = ' + x1.toFixed(2) + ' cm • x₂ = ' + x2.toFixed(2) + ' cm', '#0284c7', 9.2, 'middle', '800'),
          txt(145, 234, 'Khoảng cách |x₂ − x₁| = ' + dist.toFixed(2) + ' cm', '#7c3aed', 9.4, 'middle', '800'),
          txt(145, 256, st === 4 ? 'Cạnh huyền nằm ngang: |x₂ − x₁|_max = 10 cm!' : 'Cạnh huyền tam giác vuông quay giữ độ dài cố định', 'var(--muted)', 9.1, 'middle', '700'),

          txt(390, 24, 'Tổng hợp dao động hiệu Δx = x₂ − x₁', 'var(--fg)', 9.6, 'middle', '800'),
          pillNote(284, 42, 212, 'Lệch pha vuông góc: Δφ = π / 2 (90°)', '#0284c7'),
          (st > 0 ? pillNote(284, 70, 212, 'Lúc t=0: d = 6 cm • Lúc T/4: d = 8 cm', '#d97706') : ''),
          (st > 1 ? pillNote(284, 98, 212, 'Δx(t) = 8 sin(ωt) − 6 cos(ωt)', '#7c3aed') : ''),
          (st > 2 ? pillNote(284, 126, 212, 'd_max = √(A₁² + A₂²) = √(6² + 8²)', '#059669') : ''),
          (st === 4 ? badgeStage4(284, 158, 212, 'Khoảng cách cực đại: 10 cm') : pillNote(284, 158, 212, 'Quay tới θ ≈ 126.9° để đạt cực đại', '#0284c7')),
          txt(390, 214, 'Bẫy: lấy 8 − 6 = 2 hoặc 8 + 6 = 14 cm!', 'var(--fg)', 9.1, 'middle', '700'),
          txt(390, 244, 'Chỉ ngược pha (180°) mới có d_max = A₁ + A₂', 'var(--muted)', 9.1, 'middle', '700')
        ].join('');
        const readoutHtml = st === 4
          ? 'Tại <code>ωt ≈ 126.9°</code> (<code>x₁ = −3.60 cm, x₂ = +6.40 cm</code>): khoảng cách lớn nhất bằng <code>√(6² + 8²)</code> = <b>10 cm</b>.'
          : 'Ở góc pha <code>ωt = ' + deg.toFixed(1) + '°</code>: <code>x₁ = ' + x1.toFixed(2) + ' cm</code>, <code>x₂ = ' + x2.toFixed(2) + ' cm</code>, hai chất điểm cách nhau <code>' + dist.toFixed(2) + ' cm</code>.';
        return { valText: deg.toFixed(1) + '°', svgBody: svgBody, readoutHtml: readoutHtml };
      }
    });
  };
})();
