/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — PHÒNG THÍ NGHIỆM ẢO TƯƠNG TÁC MỞ RỘNG (PHẦN 1)
   5 Chuyên Đề Lớp 6–7 (109, 110, 111, 112, 113) × 4 Bài Toán = 20 Phòng Thí Nghiệm
   100 Trạng Thái SVG 5 Bước (viewBox="0 0 520 276", Anti-Spoiler Stage 0)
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
    return `
      <defs>
        <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
        </marker>
        <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
        </marker>
        <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/>
        </marker>
        <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
        <marker id="arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed"/>
        </marker>
      </defs>
    `;
  }

  function badgeStage4(x, y, w, text) {
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="26" rx="7" fill="var(--card)" stroke="#10b981" stroke-width="2.2"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + 17).toFixed(1)}" text-anchor="middle" font-size="11.0" font-weight="800" fill="#059669">${text}</text>
      </g>
    `;
  }

  function pillNote(x, y, w, text, color) {
    const col = color || '#0284c7';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="22" rx="6" fill="var(--card-alt)" stroke="${col}" stroke-width="1.3"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + 14.8).toFixed(1)}" text-anchor="middle" font-size="9.8" font-weight="700" fill="${col}">${text}</text>
      </g>
    `;
  }

  function springPath(x, y1, y2, coils, amp) {
    const n = coils || 7;
    const a = amp || 7;
    const dy = (y2 - y1) / (n * 2 + 2);
    let d = `M ${x} ${y1.toFixed(1)} L ${x} ${(y1 + dy).toFixed(1)}`;
    for (let i = 0; i < n * 2; i++) {
      const dir = (i % 2 === 0) ? 1 : -1;
      const ny = y1 + dy * (i + 1.5);
      d += ` L ${(x + dir * a).toFixed(1)} ${ny.toFixed(1)}`;
    }
    d += ` L ${x} ${(y2 - dy).toFixed(1)} L ${x} ${y2.toFixed(1)}`;
    return d;
  }

  function resistorBox(x, y, w, h, label, strokeCol) {
    const c = strokeCol || 'var(--fg)';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="var(--card)" stroke="${c}" stroke-width="1.8"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + 3.6).toFixed(1)}" text-anchor="middle" font-size="10.0" font-weight="800" fill="${c}">${label}</text>
      </g>
    `;
  }

  function dcSourceH(cx, y, label, labelDy) {
    const dy = typeof labelDy === 'number' ? labelDy : 22;
    return `
      <g>
        <line x1="${(cx - 5).toFixed(1)}" y1="${(y - 11).toFixed(1)}" x2="${(cx - 5).toFixed(1)}" y2="${(y + 11).toFixed(1)}" stroke="#dc2626" stroke-width="2.4"/>
        <line x1="${(cx + 5).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(cx + 5).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#0284c7" stroke-width="3.8"/>
        <text x="${(cx - 13).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#dc2626">+</text>
        <text x="${(cx + 14).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">−</text>
        ${label ? `<text x="${cx.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">${label}</text>` : ''}
      </g>
    `;
  }

  function mountInteractiveLab(mountEl, opts) {
    mountEl.innerHTML = `
      <div class="viz-svg-wrap">
        <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="${opts.aria || 'Thí nghiệm Vật lí ảo'}"></svg>
      </div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>${opts.sliderLabel}</span>
          <strong id="phys-ctrl-val" class="readout-mono"></strong>
        </div>
        <input type="range" id="phys-ctrl-slider" class="ctrl-slider" min="${opts.min}" max="${opts.max}" step="${opts.step}" value="${opts.initVal}" />
        <div class="readout-box" id="phys-readout"></div>
      </div>
    `;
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
     CHUYÊN ĐỀ 109 — VẬN TỐC TƯƠNG ĐỐI: CANO, THANG CUỐN, VÒNG TRÒN & MƯA
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_109_relmotion = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Tại cầu <code>A</code> (<code>t = 0</code>), cano đánh rơi phao gỗ trôi theo dòng nước và tiếp tục chạy xuôi dòng. Kéo thanh trượt <code>t</code> để quan sát!',
    '👣 <b>Bước 1/4 (Điểm quay đầu t₁ = 0.50 h):</b> Sau đúng <code>30 phút</code> (<code>0.50 h</code>), cano phát hiện mất phao và lập tức quay đầu ngược dòng với cùng tốc độ riêng đối với nước.',
    '🔎 <b>Bước 2/4 (Hệ quy chiếu gắn với nước):</b> Đối với mặt nước đang trôi, phao đứng yên còn cano đi xa <code>0.50 h</code> nên quay lại gặp phao cũng mất đúng <code>t₂ = 0.50 h</code>!',
    '📐 <b>Bước 3/4 (Tổng thời gian phao trôi):</b> Tổng thời gian từ lúc rơi tại <code>A</code> đến lúc gặp lại tại <code>B</code> là <code>t = t₁ + t₂ = 0.50 + 0.50 = 1.00 h</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Trong <code>1.00 h</code> phao trôi theo dòng nước quãng đường <code>AB = 6.0 km</code>, suy ra tốc độ dòng nước bằng <b>6 km/h</b>!'
  ];

  window.VIZ_REGISTRY.phys_109_relmotion = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời điểm hành trình <code>t</code>:',
      min: 0, max: 1.0, step: 0.05, initVal: 0.25,
      stageValues: [0.25, 0.50, 0.70, 0.90, 1.00],
      render(t, st) {
        const uBoat = t <= 0.5 ? (t / 0.5) : (1 - 0.5 * ((t - 0.5) / 0.5));
        const uBuoy = 0.5 * t;
        const rx = (u) => 60 + u * 360;
        const gx = (tm) => 64 + tm * 392;
        const gy = (u) => 236 - u * 112;

        const svgBody = `
          <rect x="18" y="14" width="484" height="64" rx="9" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="28" y="29" font-size="9.6" font-weight="800" fill="#0284c7">Cầu A (rơi phao)</text>
          <text x="492" y="29" text-anchor="end" font-size="9.6" font-weight="800" fill="#059669">Dòng sông chảy xuôi →</text>
          <line x1="50" y1="48" x2="466" y2="48" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="6 4" marker-end="url(#arr-blue)"/>
          <line x1="50" y1="64" x2="466" y2="64" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="5 5"/>
          <line x1="60" y1="36" x2="60" y2="76" stroke="var(--fg)" stroke-width="2.2"/>
          <line x1="240" y1="38" x2="240" y2="76" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3 3"/>
          <line x1="420" y1="38" x2="420" y2="76" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>

          <polygon points="${(rx(uBoat) - 14).toFixed(1)},47 ${(rx(uBoat) + 14).toFixed(1)},47 ${(rx(uBoat) + 9).toFixed(1)},55 ${(rx(uBoat) - 9).toFixed(1)},55" fill="#0284c7"/>
          <circle cx="${rx(uBuoy).toFixed(1)}" cy="64" r="5.5" fill="#d97706" stroke="#ffffff" stroke-width="1.6"/>

          <text x="60" y="95" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--fg)">Mốc A (0 km)</text>
          <text x="240" y="95" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Gặp tại B (6.0 km)</text>
          <text x="420" y="95" text-anchor="middle" font-size="9.4" font-weight="700" fill="#7c3aed">Quay đầu (0.5 h)</text>

          <line x1="64" y1="114" x2="64" y2="236" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="64" y1="236" x2="472" y2="236" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="44" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">x</text>
          <text x="496" y="239" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--fg)">t (h)</text>
          <text x="64" y="254" text-anchor="middle" font-size="9.3" fill="var(--muted)">0</text>
          <text x="260" y="254" text-anchor="middle" font-size="9.3" fill="var(--muted)">0.50</text>
          <text x="456" y="254" text-anchor="middle" font-size="9.3" fill="var(--muted)">1.00</text>

          <polyline points="${gx(0).toFixed(1)},${gy(0).toFixed(1)} ${gx(0.5).toFixed(1)},${gy(1).toFixed(1)} ${gx(1.0).toFixed(1)},${gy(0.5).toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="${gx(0).toFixed(1)}" y1="${gy(0).toFixed(1)}" x2="${gx(1.0).toFixed(1)}" y2="${gy(0.5).toFixed(1)}" stroke="#d97706" stroke-width="2.3" stroke-dasharray="5 3"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(uBoat).toFixed(1)}" r="4.3" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(uBuoy).toFixed(1)}" r="4.3" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/>

          ${st >= 1 ? `<line x1="260" y1="120" x2="260" y2="236" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>` : ''}
          ${st === 1 ? pillNote(80, 128, 224, 'Mốc t₁ = 0.50 h: cano đổi chiều', '#7c3aed') : ''}
          ${st === 2 ? pillNote(80, 128, 236, 'Theo nước: t₂ = t₁ = 0.50 h đối xứng', '#7c3aed') : ''}
          ${st === 3 ? pillNote(80, 128, 236, 'Tổng t trôi = 0.50 + 0.50 = 1.00 h', '#0284c7') : ''}
          ${st === 4 ? `
            <circle cx="${gx(1.0).toFixed(1)}" cy="${gy(0.5).toFixed(1)}" r="5.8" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
            ${badgeStage4(80, 126, 236, 'Tốc độ nước: 6 km/h')}
          ` : ''}
        `;
        const phaseTxt = t <= 0.5 ? 'Cano đang chạy xuôi dòng xa dần phao' : 'Cano đã quay đầu chạy ngược dòng tiến về phía phao';
        const readoutHtml = st === 4
          ? `Gặp lại tại <code>B</code> lúc <code>t = 1.00 h</code> với <code>AB = 6.0 km</code> ⇒ tốc độ dòng nước <code>vₙ = 6.0 ÷ 1.00 =</code> <b>6 km/h</b>.`
          : `Thời điểm <code>t = ${t.toFixed(2)} h</code>: ${phaseTxt} (độ tách tương đối bằng <code>${(Math.abs(uBoat - uBuoy) * 100).toFixed(0)}%</code> khoảng cách cực đại).`;
        return { valText: `${t.toFixed(2)} h`, svgBody, readoutHtml };
      }
    });
  };
  /* 109-2: Thang cuốn siêu thị đi lên đều */
  window.VARIANT_STAGE_CAPTIONS['109-2'] = {
    title: 'Mô Hình Thang Cuốn Siêu Thị Đi Lên Đều & Hai Lượt Đếm Bậc',
    guide: 'Kéo thanh trượt tiến trình đi lên để so sánh số bậc tự bước và số bậc thang cuốn nâng đỡ giữa hai lượt đi (<code>1 bậc/s</code> và <code>2 bậc/s</code>).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Người đi bộ cùng chiều thang cuốn đi lên: lượt 1 bước <code>1 bậc/s</code> đếm <code>20 bậc</code>; lượt 2 bước <code>2 bậc/s</code> đếm <code>32 bậc</code>.',
      '👣 <b>Bước 1/4:</b> Tính thời gian mỗi lượt ở trên thang: <code>t₁ = 20 ÷ 1 = 20 s</code> và <code>t₂ = 32 ÷ 2 = 16 s</code>.',
      '🔎 <b>Bước 2/4:</b> Gọi tốc độ thang cuốn là <code>u</code> (bậc/s): tổng số bậc nhìn thấy <code>N = 20 + 20u = 32 + 16u</code>, giải ra <code>u = 3 bậc/s</code>.',
      '📐 <b>Bước 3/4:</b> Thay <code>u = 3 bậc/s</code> vào biểu thức bảo toàn số bậc giữa hai tầng <code>N = 20 + 20 × 3</code> (hoặc <code>32 + 16 × 3</code>).',
      '🎯 <b>Bước 4/4:</b> Số bậc nhìn thấy của thang cuốn khi đứng yên bằng <b>80 bậc</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['109-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚶 Tiến trình đi lên thang cuốn:',
      min: 15, max: 100, step: 5, initVal: 35,
      stageValues: [35, 55, 75, 90, 100],
      render(pct, st) {
        const f = pct / 100;
        const c1x = 42 + f * 176, c1y = 214 - f * 156;
        const c2x = 50 + f * 176, c2y = 224 - f * 156;
        let stepsPts = '36,220 ';
        for (let i = 0; i < 8; i++) {
          const sx = 36 + i * 23, sy = 220 - i * 20;
          stepsPts += `${sx},${sy - 20} ${sx + 23},${sy - 20} `;
        }

        const svgBody = `
          <text x="132" y="28" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Thang cuốn đi lên đều (u bậc/s)</text>
          <line x1="36" y1="228" x2="226" y2="62" stroke="var(--muted)" stroke-width="3"/>
          <line x1="28" y1="200" x2="218" y2="34" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/>
          <polyline points="${stepsPts.trim()}" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <circle cx="${c1x.toFixed(1)}" cy="${c1y.toFixed(1)}" r="6" fill="#0284c7" stroke="#ffffff" stroke-width="1.6"/>
          <circle cx="${c2x.toFixed(1)}" cy="${c2y.toFixed(1)}" r="6" fill="#d97706" stroke="#ffffff" stroke-width="1.6"/>
          <text x="132" y="252" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Xanh: 1 bậc/s • Cam: 2 bậc/s</text>

          <text x="264" y="54" font-size="9.5" font-weight="800" fill="#0284c7">Lượt 1 (1 bậc/s): tự bước 20 bậc</text>
          <rect x="264" y="62" width="${(56 * f).toFixed(1)}" height="18" rx="3" fill="#0284c7"/>
          <rect x="${(264 + 56 * f).toFixed(1)}" y="62" width="${(168 * f).toFixed(1)}" height="18" rx="3" fill="rgba(2,132,199,0.25)" stroke="#0284c7" stroke-width="1.2"/>

          <text x="264" y="106" font-size="9.5" font-weight="800" fill="#d97706">Lượt 2 (2 bậc/s): tự bước 32 bậc</text>
          <rect x="264" y="114" width="${(89.6 * f).toFixed(1)}" height="18" rx="3" fill="#d97706"/>
          <rect x="${(264 + 89.6 * f).toFixed(1)}" y="114" width="${(134.4 * f).toFixed(1)}" height="18" rx="3" fill="rgba(217,119,6,0.25)" stroke="#d97706" stroke-width="1.2"/>

          ${st === 0 ? pillNote(264, 152, 232, 'Đậm: người bước • Nhạt: thang cuốn đỡ', '#0284c7') : ''}
          ${st >= 1 ? pillNote(264, 152, 232, 't₁ = 20 ÷ 1 = 20 s • t₂ = 32 ÷ 2 = 16 s', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(264, 184, 232, '20 + 20u = 32 + 16u ⇒ u = 3 bậc/s', '#7c3aed') : ''}
          ${st === 3 ? pillNote(264, 216, 232, 'N = 20 + 20 × 3 = 32 + 16 × 3', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(264, 184, 232, 'Số bậc thang: 80 bậc')}
            ${pillNote(264, 218, 232, 'u = 3 bậc/s ⇒ N = 80 bậc', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Từ <code>20 + 20u = 32 + 16u</code> tìm được <code>u = 3 bậc/s</code> ⇒ số bậc thang cuốn khi đứng yên là <b>80 bậc</b>.`
          : `Tại <code>${pct}%</code> chiều cao tầng: Lượt 1 đã bước <code>${(20 * f).toFixed(1)} bậc</code> (<code>${(20 * f).toFixed(1)} s</code>); Lượt 2 đã bước <code>${(32 * f).toFixed(1)} bậc</code> (<code>${(16 * f).toFixed(1)} s</code>).`;
        return { valText: `${pct}% hành trình`, svgBody, readoutHtml };
      }
    });
  };

  /* 109-3: Chạy đua trên đường tròn cùng chiều và ngược chiều */
  window.VARIANT_STAGE_CAPTIONS['109-3'] = {
    title: 'Mô Hình Hai Vận Động Viên Chạy Đều Trên Sân Tròn C = 600 m',
    guide: 'Kéo thanh trượt thời gian <code>t</code> để đối chiếu chu kỳ gặp nhau khi hai người chạy ngược chiều (<code>v₁ + v₂</code>) và khi chạy cùng chiều (<code>v₁ − v₂</code>).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai vận động viên xuất phát trên đường tròn <code>C = 600 m</code> với <code>v₁ = 7.0 m/s</code> và <code>v₂ = 5.0 m/s</code>.',
      '👣 <b>Bước 1/4:</b> Khi chạy ngược chiều, tổng tốc độ khép vòng là <code>v₁ + v₂ = 12.0 m/s</code> nên gặp nhau sau mỗi <code>Δt(ngược) = 600 ÷ 12 = 50 s</code>.',
      '🔎 <b>Bước 2/4:</b> Khi chạy cùng chiều, người nhanh phải hơn người chậm đúng 1 vòng <code>600 m</code> với hiệu tốc độ <code>v₁ − v₂ = 2.0 m/s</code>.',
      '📐 <b>Bước 3/4:</b> Lập tỉ số <code>k = Δt(cùng) ÷ Δt(ngược) = (v₁ + v₂) ÷ (v₁ − v₂) = 12.0 ÷ 2.0</code>.',
      '🎯 <b>Bước 4/4:</b> Khoảng thời gian gặp nhau cùng chiều là <code>300 s</code>, gấp đúng <b>6</b> lần khi chạy ngược chiều!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['109-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian chạy trên sân <code>t</code>:',
      min: 0, max: 300, step: 10, initVal: 20,
      stageValues: [20, 50, 120, 220, 300],
      render(t, st) {
        const cx = 128, cy = 144;
        const a1 = -Math.PI / 2 + 2 * Math.PI * ((7 * t) / 600);
        const a2s = -Math.PI / 2 + 2 * Math.PI * ((5 * t) / 600);
        const a2o = -Math.PI / 2 - 2 * Math.PI * ((5 * t) / 600);
        const px = (r, a) => (cx + r * Math.cos(a)).toFixed(1);
        const py = (r, a) => (cy + r * Math.sin(a)).toFixed(1);

        const svgBody = `
          <text x="128" y="30" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Sân vận động C = 600 m</text>
          <circle cx="${cx}" cy="${cy}" r="82" fill="none" stroke="var(--border)" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="74" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
          <circle cx="${cx}" cy="${cy}" r="66" fill="rgba(16,185,129,0.08)" stroke="var(--border)" stroke-width="1.6"/>
          <line x1="${cx}" y1="54" x2="${cx}" y2="82" stroke="#dc2626" stroke-width="2.2"/>
          <circle cx="${px(78, a1)}" cy="${py(78, a1)}" r="5.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="${px(70, a2s)}" cy="${py(70, a2s)}" r="5.2" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="${px(74, a2o)}" cy="${py(74, a2o)}" r="4.8" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/>
          <text x="128" y="252" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">v₁ = 7.0 m/s • v₂ = 5.0 m/s</text>

          <text x="256" y="54" font-size="9.5" font-weight="800" fill="#d97706">Ngược chiều: v₁ + v₂ = 12.0 m/s</text>
          <rect x="256" y="62" width="238" height="16" rx="4" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.2"/>
          <rect x="256" y="62" width="${(Math.min(1, t / 300) * 238).toFixed(1)}" height="16" rx="4" fill="rgba(217,119,6,0.38)"/>
          ${[1, 2, 3, 4, 5].map(k => `<line x1="${(256 + (k / 6) * 238).toFixed(1)}" y1="62" x2="${(256 + (k / 6) * 238).toFixed(1)}" y2="78" stroke="#d97706" stroke-width="1.3"/>`).join('')}

          <text x="256" y="106" font-size="9.5" font-weight="800" fill="#0284c7">Cùng chiều: v₁ − v₂ = 2.0 m/s</text>
          <rect x="256" y="114" width="238" height="16" rx="4" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.2"/>
          <rect x="256" y="114" width="${(Math.min(1, t / 300) * 238).toFixed(1)}" height="16" rx="4" fill="rgba(2,132,199,0.42)"/>

          ${st === 0 ? pillNote(256, 148, 238, 'Kéo t để đếm số lần gặp trên đường tròn', '#0284c7') : ''}
          ${st >= 1 ? pillNote(256, 148, 238, 'Δt(ngược) = 600 ÷ 12 = 50 s / lần', '#d97706') : ''}
          ${st >= 2 && st < 4 ? pillNote(256, 180, 238, 'Δt(cùng) = 600 ÷ (7 − 5) = 300 s', '#0284c7') : ''}
          ${st === 3 ? pillNote(256, 212, 238, 'k = (v₁ + v₂) ÷ (v₁ − v₂) = 12 ÷ 2', '#7c3aed') : ''}
          ${st === 4 ? `
            ${badgeStage4(256, 182, 238, 'Tỉ số thời gian: k = 6')}
            ${pillNote(256, 216, 238, '300 s ÷ 50 s = 6 lần gặp ngược chiều', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Sau <code>300 s</code>: cùng chiều gặp đúng 1 lần (<code>Δt_cùng = 300 s</code>), ngược chiều gặp 6 lần (<code>Δt_ngược = 50 s</code>) ⇒ tỉ số <code>k =</code> <b>6</b>.`
          : `Tại <code>t = ${t} s</code>: tổng quãng đường ngược chiều <code>(v₁ + v₂)t = ${(12 * t).toFixed(0)} m</code>; hiệu quãng đường cùng chiều <code>(v₁ − v₂)t = ${(2 * t).toFixed(0)} m</code>.`;
        return { valText: `${t} s`, svgBody, readoutHtml };
      }
    });
  };

  /* 109-4: Vệt mưa xiên trên cửa kính đoàn tàu */
  window.VARIANT_STAGE_CAPTIONS['109-4'] = {
    title: 'Mô Hình Cộng Véc-tơ Vận Tốc Hạt Mưa Đối Với Đoàn Tàu',
    guide: 'Điều chỉnh tốc độ đoàn tàu <code>v₂</code> để quan sát độ nghiêng vệt mưa trên cửa kính và cạnh huyền tam giác vuông vận tốc tương đối.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mưa rơi thẳng đứng đối với đất với <code>v₁ = 8.0 m/s</code>; khi tàu chạy ngang với tốc độ <code>v₂</code>, vệt mưa trên kính bị xiên về phía sau.',
      '👣 <b>Bước 1/4:</b> Trong hệ quy chiếu gắn với tàu, vận tốc tương đối là <code>v₁₂ = v₁ − v₂</code> gồm hai thành phần vuông góc.',
      '🔎 <b>Bước 2/4:</b> Vì <code>v₁ ⊥ v₂</code>, độ lớn tốc độ hạt mưa đối với hành khách tuân theo định lý Pythagore <code>v₁₂ = √(v₁² + v₂²)</code>.',
      '📐 <b>Bước 3/4:</b> Khi tốc độ tàu đạt đúng đề bài <code>v₂ = 6.0 m/s</code>, hai cạnh góc vuông tạo bộ ba Pythagore <code>6.0 – 8.0 – 10.0</code>.',
      '🎯 <b>Bước 4/4:</b> Tốc độ của hạt mưa đối với hành khách ngồi trên tàu bằng <b>10 m/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['109-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚆 Tốc độ đoàn tàu <code>v₂</code>:',
      min: 0, max: 9.0, step: 0.5, initVal: 2.5,
      stageValues: [2.5, 4.0, 5.0, 5.5, 6.0],
      render(v2, st) {
        const vRel = Math.hypot(8.0, v2);
        const ang = Math.atan2(v2, 8.0) * 180 / Math.PI;
        const ox = 416, oy = 54, by = 182, tx = 416 - v2 * 15.5;
        const dx = -v2 * 5.2, dy = 8.0 * 5.2;

        const svgBody = `
          <text x="126" y="30" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cửa kính tàu (v₂ = ${v2.toFixed(1)} m/s)</text>
          <rect x="28" y="42" width="196" height="174" rx="10" fill="rgba(2,132,199,0.07)" stroke="var(--fg)" stroke-width="2"/>
          ${[0, 1, 2, 3, 4].map(i => {
            const sx = 64 + i * 34 + v2 * 2.5, sy = 62 + (i % 2) * 28;
            return `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + dx).toFixed(1)}" y2="${(sy + dy).toFixed(1)}" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 3" marker-end="url(#arr-blue)"/>`;
          }).join('')}
          <line x1="22" y1="222" x2="230" y2="222" stroke="var(--muted)" stroke-width="2.4"/>
          <text x="126" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Góc xiên vệt mưa: θ = ${ang.toFixed(1)}°</text>

          <text x="374" y="30" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Tam giác véc-tơ vận tốc</text>
          <polyline points="${ox - 10},${by} ${ox - 10},${by - 10} ${ox},${by - 10}" fill="none" stroke="var(--muted)" stroke-width="1.3"/>
          <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${by}" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>
          <line x1="${ox}" y1="${by}" x2="${tx.toFixed(1)}" y2="${by}" stroke="#d97706" stroke-width="2.6" marker-end="url(#arr-amber)"/>
          <line x1="${ox}" y1="${oy}" x2="${tx.toFixed(1)}" y2="${by}" stroke="#059669" stroke-width="2.8" marker-end="url(#arr-green)"/>
          <text x="424" y="122" font-size="9.4" font-weight="800" fill="#0284c7">v₁ = 8.0 m/s</text>
          <text x="356" y="202" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">−v₂ = ${v2.toFixed(1)} m/s</text>

          ${st === 0 ? pillNote(254, 218, 242, 'Tăng v₂ tới 6.0 m/s để đo cạnh huyền', '#0284c7') : ''}
          ${st === 1 ? pillNote(254, 218, 242, 'Hệ quy chiếu tàu: v₁₂ = v₁ − v₂', '#0284c7') : ''}
          ${st === 2 ? pillNote(254, 218, 242, 'v₁ ⊥ v₂ ⇒ v₁₂ = √(v₁² + v₂²)', '#7c3aed') : ''}
          ${st === 3 ? pillNote(254, 218, 242, 'Sát mốc v₂ = 6.0 m/s: √(64 + 36)', '#d97706') : ''}
          ${st === 4 ? badgeStage4(254, 216, 242, 'Tốc độ mưa–tàu: 10 m/s') : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi <code>v₂ = 6.0 m/s</code> và <code>v₁ = 8.0 m/s</code>: <code>v₁₂ = √(8.0² + 6.0²) = √100 =</code> <b>10 m/s</b> (nghiêng <code>36.9°</code>).`
          : `Với <code>v₁ = 8.0 m/s</code> và tàu chạy <code>v₂ = ${v2.toFixed(1)} m/s</code>: tốc độ tương đối tức thời là <code>v₁₂ = ${vRel.toFixed(2)} m/s</code>.`;
        return { valText: `${v2.toFixed(1)} m/s`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 110 — ĐỊNH LUẬT HOOKE (CẮT/GHÉP LÒ XO), MẶT NGHIÊNG & TRỤC TỜI
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_110_hooke_machine = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Lò xo đồng chất dài <code>ℓ₀ = 30.0 cm</code> có độ cứng <code>k₀ = 100 N/m</code>. Kéo vị trí nhát cắt <code>ℓ₁</code> để thử độ cứng đoạn cắt!',
    '👣 <b>Bước 1/4 (Quy luật chia biến dạng):</b> Cùng một lực kéo <code>F</code>, lò xo càng ngắn có càng ít vòng xoắn chịu biến dạng nên dãn ít hơn và cứng hơn.',
    '🔎 <b>Bước 2/4 (Bất biến tích k · ℓ):</b> Với lò xo đồng chất, tích độ cứng nhân chiều dài tự nhiên không đổi: <code>k₁ · ℓ₁ = k₀ · ℓ₀ = 100 × 30.0 = 3000 N·cm</code>.',
    '📐 <b>Bước 3/4 (Đưa nhát cắt về 10.0 cm):</b> Khi cắt đoạn ngắn <code>ℓ₁ = 10.0 cm = ℓ₀ ÷ 3</code> (bằng 1/3 chiều dài gốc), độ cứng tăng gấp 3 lần.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đoạn lò xo ngắn <code>ℓ₁ = 10.0 cm</code> có độ cứng chính xác bằng <b>300 N/m</b>!'
  ];

  window.VIZ_REGISTRY.phys_110_hooke_machine = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '✂️ Chiều dài đoạn cắt ngắn <code>ℓ₁</code>:',
      min: 6.0, max: 20.0, step: 0.5, initVal: 15.0,
      stageValues: [15.0, 13.0, 12.0, 10.5, 10.0],
      render(l1, st) {
        const k1 = 3000 / l1;
        const cutX = 44 + l1 * 14;
        const yOrigEnd = 212;
        const yCutEnd = 114 + 34 + (l1 / 30) * 64;

        let hPath = 'M 44 52 L 54 52';
        for (let i = 0; i < 24; i++) {
          const x = 58 + i * 16.5;
          const dy = (i % 2 === 0) ? -9 : 9;
          hPath += ` L ${x.toFixed(1)} ${(52 + dy).toFixed(1)}`;
        }
        hPath += ' L 464 52';

        const svgBody = `
          <text x="254" y="26" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Lò xo gốc đồng chất: ℓ₀ = 30.0 cm • k₀ = 100 N/m</text>
          <line x1="44" y1="36" x2="44" y2="68" stroke="var(--fg)" stroke-width="3"/>
          <path d="${hPath}" fill="none" stroke="#0284c7" stroke-width="2.1"/>
          <line x1="${cutX.toFixed(1)}" y1="34" x2="${cutX.toFixed(1)}" y2="72" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>
          <text x="116" y="88" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">Đoạn ngắn ℓ₁ = ${l1.toFixed(1)} cm</text>
          <text x="366" y="88" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Đoạn còn lại ℓ₂ = ${(30 - l1).toFixed(1)} cm</text>

          <line x1="48" y1="112" x2="264" y2="112" stroke="var(--fg)" stroke-width="2.8"/>
          <path d="${springPath(98, 112, yOrigEnd, 8, 8)}" fill="none" stroke="#0284c7" stroke-width="2"/>
          <rect x="82" y="${yOrigEnd}" width="32" height="20" rx="4" fill="#0284c7"/>
          <text x="98" y="252" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0284c7">Gốc 100 N/m</text>

          <path d="${springPath(214, 112, yCutEnd, 5, 8)}" fill="none" stroke="#059669" stroke-width="2.2"/>
          <rect x="198" y="${yCutEnd.toFixed(1)}" width="32" height="20" rx="4" fill="#059669"/>
          <text x="214" y="252" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Đoạn cắt ℓ₁</text>

          <text x="394" y="126" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">Quy luật tỉ lệ nghịch k ∝ 1/ℓ</text>
          ${st === 0 ? pillNote(288, 144, 212, 'Kéo vị trí cắt ℓ₁ về mốc 10.0 cm', '#0284c7') : ''}
          ${st >= 1 ? pillNote(288, 144, 212, 'Tích bất biến: k₁ · ℓ₁ = k₀ · ℓ₀', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(288, 176, 212, 'k₀ · ℓ₀ = 100 × 30 = 3000 N·cm', '#7c3aed') : ''}
          ${st === 3 ? pillNote(288, 208, 212, 'Khi ℓ₁ → 10 cm: k₁ = 3000 ÷ 10', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(288, 176, 212, 'Độ cứng k₁: 300 N/m')}
            ${pillNote(288, 210, 212, 'ℓ₁ = 10.0 cm = ℓ₀/3 ⇒ k₁ = 3k₀', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Cắt tại <code>ℓ₁ = 10.0 cm</code>: <code>k₁ = k₀ · (ℓ₀ ÷ ℓ₁) = 100 × (30.0 ÷ 10.0) =</code> <b>300 N/m</b> (đoạn dài <code>20.0 cm</code> có <code>k₂ = 150 N/m</code>).`
          : `Thử cắt <code>ℓ₁ = ${l1.toFixed(1)} cm</code>: độ cứng đoạn ngắn ứng với vị trí cắt này là <code>k₁ = ${k1.toFixed(1)} N/m</code>.`;
        return { valText: `ℓ₁ = ${l1.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };
  /* 110-2: Hai lò xo ghép nối tiếp thẳng đứng */
  window.VARIANT_STAGE_CAPTIONS['110-2'] = {
    title: 'Mô Hình Hai Lò Xo Mắc Nối Tiếp Treo Vật Cân Bằng',
    guide: 'Điều chỉnh khối lượng vật treo <code>m</code> để quan sát lực căng truyền đều qua hai lò xo nối tiếp (<code>150 N/m</code> và <code>300 N/m</code>) cùng tổng độ dãn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai lò xo nhẹ <code>k₁ = 150 N/m</code> và <code>k₂ = 300 N/m</code> ghép nối tiếp thẳng đứng. Kéo thanh trượt <code>m</code> để khảo sát độ dãn!',
      '👣 <b>Bước 1/4:</b> Vì lò xo nhẹ mắc nối tiếp, lực đàn hồi trên cả hai lò xo luôn bằng nhau và bằng trọng lượng vật: <code>F₁ = F₂ = P = m · g</code>.',
      '🔎 <b>Bước 2/4:</b> Độ cứng tương đương của hệ nối tiếp: <code>1/k(nt) = 1/150 + 1/300 = 3/300 ⇒ k(nt) = 100 N/m</code>.',
      '📐 <b>Bước 3/4:</b> Khi treo vật đúng <code>m = 2.0 kg</code> (<code>P = 20 N</code>), tổng độ dãn là <code>Δℓ = P ÷ k(nt) = 20 ÷ 100 = 0.20 m</code>.',
      '🎯 <b>Bước 4/4:</b> Hệ hai lò xo nối tiếp dãn tổng cộng <b>20 cm</b> (<code>Δℓ₁ = 13.33 cm</code> và <code>Δℓ₂ = 6.67 cm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['110-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚖️ Khối lượng quả nặng <code>m</code>:',
      min: 0.5, max: 2.4, step: 0.1, initVal: 0.9,
      stageValues: [0.9, 1.2, 1.5, 1.8, 2.0],
      render(m, st) {
        const P = m * 10;
        const dl1 = (P / 150) * 100;
        const dl2 = (P / 300) * 100;
        const dlTot = dl1 + dl2;
        const yMid = 96 + dl1 * 1.9;
        const yBot = yMid + 54 + dl2 * 1.9;

        const svgBody = `
          <text x="128" y="26" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Hệ nối tiếp k₁ = 150 • k₂ = 300 N/m</text>
          <line x1="48" y1="40" x2="212" y2="40" stroke="var(--fg)" stroke-width="2.8"/>
          <path d="${springPath(82, 40, 96, 5, 6)}" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <path d="${springPath(82, 96, 150, 5, 6)}" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <line x1="68" y1="150" x2="196" y2="150" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>

          <path d="${springPath(162, 40, yMid, 6, 8)}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="162" cy="${yMid.toFixed(1)}" r="3.5" fill="#7c3aed"/>
          <path d="${springPath(162, yMid, yBot, 6, 8)}" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <rect x="144" y="${yBot.toFixed(1)}" width="36" height="22" rx="4" fill="#059669"/>
          <text x="128" y="256" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Trái: Tự nhiên • Phải: Khi treo m</text>

          <text x="252" y="54" font-size="9.5" font-weight="800" fill="var(--fg)">Lực đàn hồi chung: F₁ = F₂ = ${P.toFixed(1)} N</text>
          <rect x="252" y="64" width="${(dl1 * 8.5).toFixed(1)}" height="15" rx="3" fill="#0284c7"/>
          <rect x="${(252 + dl1 * 8.5).toFixed(1)}" y="64" width="${(dl2 * 8.5).toFixed(1)}" height="15" rx="3" fill="#d97706"/>
          <text x="252" y="96" font-size="9.3" font-weight="700" fill="#0284c7">Xanh: Δℓ₁ = ${dl1.toFixed(2)} cm</text>
          <text x="392" y="96" font-size="9.3" font-weight="700" fill="#d97706">Cam: Δℓ₂ = ${dl2.toFixed(2)} cm</text>

          ${st === 0 ? pillNote(252, 118, 244, 'Kéo m tới 2.0 kg để cân bằng hệ', '#0284c7') : ''}
          ${st >= 1 ? pillNote(252, 118, 244, 'F₁ = F₂ = P ⇒ Δℓ = P/k₁ + P/k₂', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(252, 150, 244, '1/k(nt) = 1/150 + 1/300 ⇒ k(nt) = 100 N/m', '#7c3aed') : ''}
          ${st === 3 ? pillNote(252, 182, 244, 'm → 2.0 kg (P = 20 N): Δℓ = 20 ÷ 100 m', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(252, 152, 244, 'Tổng độ dãn: 20 cm')}
            ${pillNote(252, 186, 244, 'Δℓ = 13.33 + 6.67 = 20.0 cm', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi <code>m = 2.0 kg</code> (<code>P = 20 N</code>): <code>k_nt = 100 N/m</code> ⇒ tổng độ dãn <code>Δℓ = 20 ÷ 100 = 0.20 m =</code> <b>20 cm</b>.`
          : `Với <code>m = ${m.toFixed(1)} kg</code> (<code>P = ${P.toFixed(1)} N</code>): <code>Δℓ₁ = ${dl1.toFixed(2)} cm</code>, <code>Δℓ₂ = ${dl2.toFixed(2)} cm</code>, tổng <code>Δℓ = ${dlTot.toFixed(1)} cm</code>.`;
        return { valText: `${m.toFixed(1)} kg`, svgBody, readoutHtml };
      }
    });
  };

  /* 110-3: Hiệu suất cơ học của mặt phẳng nghiêng có ma sát */
  window.VARIANT_STAGE_CAPTIONS['110-3'] = {
    title: 'Mô Hình Cân Bằng Công & Hiệu Suất Mặt Phẳng Nghiêng',
    guide: 'Kéo thanh trượt quãng đường kéo thùng hàng <code>s</code> dọc ván nghiêng <code>L = 6.0 m</code> để đối chiếu công nâng có ích và công kéo toàn phần.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo đều thùng hàng <code>m = 50 kg</code> (<code>P = 500 N</code>) lên mặt phẳng nghiêng dài <code>L = 6.0 m</code>, cao <code>h = 1.8 m</code> bằng lực <code>F = 200 N</code>.',
      '👣 <b>Bước 1/4:</b> Khi lên tới đỉnh dốc, công có ích dùng để nâng thùng lên độ cao <code>h = 1.8 m</code> là <code>A(ích) = P · h = 500 × 1.8 = 900 J</code>.',
      '🔎 <b>Bước 2/4:</b> Công toàn phần do lực kéo thực hiện trên chiều dài dốc <code>L = 6.0 m</code> là <code>A(tp) = F · L = 200 × 6.0 = 1200 J</code>.',
      '📐 <b>Bước 3/4:</b> Phần chênh lệch <code>300 J</code> là công thắng ma sát (<code>F_ms = 50 N</code>); hiệu suất <code>H = A(ích) ÷ A(tp) = 900 ÷ 1200</code>.',
      '🎯 <b>Bước 4/4 (Kết luận):</b> Tỉ số <code>900 J ÷ 1200 J = 0.75</code> cho hiệu suất cơ học của mặt phẳng nghiêng chính xác bằng <b>75 %</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['110-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📦 Quãng đường kéo dọc dốc <code>s</code>:',
      min: 0.6, max: 6.0, step: 0.3, initVal: 1.8,
      stageValues: [1.8, 3.0, 4.2, 5.4, 6.0],
      render(s, st) {
        const f = s / 6.0;
        const aIch = 900 * f;
        const aTp = 1200 * f;
        const bx = 42 + f * 172, by = 212 - f * 78;

        const svgBody = `
          <text x="134" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Dốc nghiêng L = 6.0 m • Cao h = 1.8 m</text>
          <polygon points="34,218 234,218 234,128" fill="rgba(2,132,199,0.10)" stroke="var(--fg)" stroke-width="2"/>
          <line x1="234" y1="128" x2="234" y2="218" stroke="#059669" stroke-width="2.4"/>
          <circle cx="${bx.toFixed(1)}" cy="${(by - 9).toFixed(1)}" r="10" fill="#d97706" stroke="#ffffff" stroke-width="1.6"/>
          <line x1="${bx.toFixed(1)}" y1="${(by - 9).toFixed(1)}" x2="${(bx + 32).toFixed(1)}" y2="${(by - 23.5).toFixed(1)}" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="${bx.toFixed(1)}" y1="${(by - 9).toFixed(1)}" x2="${bx.toFixed(1)}" y2="${(by + 24).toFixed(1)}" stroke="#dc2626" stroke-width="2.1" marker-end="url(#arr-red)"/>
          <text x="134" y="248" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">P = 500 N • Lực kéo F = 200 N</text>

          <text x="258" y="54" font-size="9.5" font-weight="800" fill="#059669">Công có ích A(ích) = ${aIch.toFixed(0)} J</text>
          <rect x="258" y="62" width="${(174 * f).toFixed(1)}" height="16" rx="3" fill="#059669"/>

          <text x="258" y="104" font-size="9.5" font-weight="800" fill="#0284c7">Công toàn phần A(tp) = ${aTp.toFixed(0)} J</text>
          <rect x="258" y="112" width="${(232 * f).toFixed(1)}" height="16" rx="3" fill="#0284c7"/>

          ${st === 0 ? pillNote(258, 146, 238, 'Kéo thùng lên đỉnh s = 6.0 m để tính H', '#0284c7') : ''}
          ${st >= 1 ? pillNote(258, 146, 238, 'Đỉnh dốc: A(ích) = P · h = 500 × 1.8 = 900 J', '#059669') : ''}
          ${st >= 2 && st < 4 ? pillNote(258, 178, 238, 'A(tp) = F · L = 200 × 6.0 = 1200 J', '#0284c7') : ''}
          ${st === 3 ? pillNote(258, 210, 238, 'H = (A(ích) ÷ A(tp)) × 100% = 900 ÷ 1200', '#7c3aed') : ''}
          ${st === 4 ? `
            ${badgeStage4(258, 178, 238, 'Hiệu suất mặt nghiêng: 75 %')}
            ${pillNote(258, 212, 238, '900 J ÷ 1200 J = 0.75 = 75%', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Hoàn tất <code>L = 6.0 m</code>: <code>A_ích = 900 J</code>, <code>A_tp = 1200 J</code> ⇒ hiệu suất <code>H = (900 ÷ 1200) × 100% =</code> <b>75 %</b>.`
          : `Đã kéo được <code>s = ${s.toFixed(1)} m</code> (lên cao <code>${(1.8 * f).toFixed(2)} m</code>): <code>A_ích = ${aIch.toFixed(0)} J</code>, <code>A_tp = ${aTp.toFixed(0)} J</code>, công hao phí ma sát <code>${(aTp - aIch).toFixed(0)} J</code>.`;
        return { valText: `s = ${s.toFixed(1)} m`, svgBody, readoutHtml };
      }
    });
  };

  /* 110-4: Trục tời kéo nước giếng có hiệu suất H = 80% */
  window.VARIANT_STAGE_CAPTIONS['110-4'] = {
    title: 'Mô Hình Trục Tời Giếng Nước (Bánh Xe – Trục Quay Có Ma Sát)',
    guide: 'Thay đổi chiều dài tay quay <code>R</code> (với bán kính trống <code>r = 8.0 cm</code>, gàu nước <code>P = 160 N</code>, <code>H = 80%</code>) để tìm lực quay <code>F</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Trục tời có trống cuốn dây bán kính <code>r = 8.0 cm</code> kéo đều gàu nước <code>P = 160 N</code> với hiệu suất ổ trục <code>H = 80%</code>.',
      '👣 <b>Bước 1/4:</b> Trong 1 vòng quay, gàu lên cao <code>2πr</code> còn tay quay đi cung <code>2πR</code>; nếu không ma sát thì <code>F₀ = P · (r ÷ R)</code>.',
      '🔎 <b>Bước 2/4:</b> Do hiệu suất <code>H = A(ích) ÷ A(tp) = (P · r) ÷ (F · R) = 0.80</code>, lực thực tế cần tác dụng là <code>F = (P · r) ÷ (H · R)</code>.',
      '📐 <b>Bước 3/4:</b> Đưa chiều dài tay quay về đúng giá trị thiết kế <code>R = 40.0 cm</code> (lợi 5 lần về cánh tay đòn: <code>F₀ = 160 ÷ 5 = 32 N</code>).',
      '🎯 <b>Bước 4/4:</b> Chia cho hiệu suất <code>0.80</code>, lực tác dụng vuông góc vào đầu tay quay bằng <b>40 N</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['110-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚙️ Chiều dài tay quay <code>R</code>:',
      min: 20.0, max: 50.0, step: 2.5, initVal: 25.0,
      stageValues: [25.0, 30.0, 35.0, 37.5, 40.0],
      render(R, st) {
        const cx = 128, cy = 124;
        const radR = 26 + R * 1.15;
        const F0 = 160 * (8.0 / R);
        const F = F0 / 0.80;

        const svgBody = `
          <text x="128" y="26" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Trục tời giếng nước (H = 80%)</text>
          <circle cx="${cx}" cy="${cy}" r="${radR.toFixed(1)}" fill="rgba(2,132,199,0.07)" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/>
          <circle cx="${cx}" cy="${cy}" r="22" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="2.2"/>
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--fg)"/>

          <line x1="${cx - 22}" y1="${cy}" x2="${cx - 22}" y2="204" stroke="var(--fg)" stroke-width="2"/>
          <rect x="${cx - 34}" y="204" width="24" height="22" rx="3" fill="#0284c7"/>
          <line x1="${cx - 22}" y1="226" x2="${cx - 22}" y2="242" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>

          <line x1="${cx}" y1="${cy}" x2="${(cx + radR).toFixed(1)}" y2="${cy}" stroke="#7c3aed" stroke-width="3"/>
          <circle cx="${(cx + radR).toFixed(1)}" cy="${cy}" r="4.5" fill="#7c3aed"/>
          <line x1="${(cx + radR).toFixed(1)}" y1="${cy}" x2="${(cx + radR).toFixed(1)}" y2="${cy + 44}" stroke="#059669" stroke-width="2.5" marker-end="url(#arr-green)"/>
          <text x="128" y="260" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Trống r = 8.0 cm • Gàu P = 160 N</text>

          <text x="252" y="56" font-size="9.5" font-weight="800" fill="#7c3aed">Tay quay đang xét: R = ${R.toFixed(1)} cm</text>
          <text x="252" y="80" font-size="9.4" font-weight="700" fill="var(--fg)">Tỉ số tay đòn R ÷ r = ${(R / 8.0).toFixed(2)} • F₀ = ${F0.toFixed(1)} N</text>

          ${st === 0 ? pillNote(252, 108, 244, 'Tăng R lên mốc thiết kế để giảm lực kéo', '#0284c7') : ''}
          ${st >= 1 ? pillNote(252, 108, 244, 'Công 1 vòng: A(ích) = P·2πr • A(tp) = F·2πR', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(252, 140, 244, 'H = (P · r) ÷ (F · R) = 0.80', '#7c3aed') : ''}
          ${st === 3 ? pillNote(252, 172, 244, 'Công thức: F = (160 × 8.0) ÷ (0.80 × R)', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(252, 142, 244, 'Lực tay quay: F = 40 N')}
            ${pillNote(252, 176, 244, 'R = 40.0 cm ⇒ F = 32 ÷ 0.80 = 40 N', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Tại <code>R = 40.0 cm</code> (<code>R/r = 5</code>): <code>F₀ = 32.0 N</code>, chia hiệu suất <code>H = 80%</code> được <code>F = 32.0 ÷ 0.80 =</code> <b>40 N</b>.`
          : `Thử với tay quay <code>R = ${R.toFixed(1)} cm</code> (<code>r = 8.0 cm, H = 80%</code>): lực quay cần thiết là <code>F = ${F.toFixed(2)} N</code>.`;
        return { valText: `R = ${R.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 111 — SỰ NỞ VÌ NHIỆT: NHIỆT KẾ LỆCH, RAY THÉP, BÌNH TRÀN & QUẢ LẮC
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_111_thermal_exp = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Nhiệt kế thủy ngân bị lệch vạch chia: ở <code>0 °C</code> chỉ <code>−2.0°</code>, ở <code>100 °C</code> chỉ <code>103.0°</code>. Kéo số chỉ <code>x</code> để hiệu chuẩn!',
    '👣 <b>Bước 1/4 (Tổng số vạch chuẩn):</b> Khoảng nhiệt độ thực <code>100 °C</code> từ nước đá đang tan tới hơi nước sôi ứng với <code>103.0 − (−2.0) = 105.0 vạch</code> trên nhiệt kế lệch.',
    '🔎 <b>Bước 2/4 (Quy đổi 1 vạch lệch):</b> Ống mao quản tiết diện đều nên mỗi vạch trên thang lệch ứng với độ tăng nhiệt thực <code>100 ÷ 105 = 20/21 °C</code>.',
    '📐 <b>Bước 3/4 (Đưa về vạch x = 24.25°):</b> Số vạch dâng lên tính từ mốc nước đá (<code>−2.0°</code>) là <code>Δx = 24.25 − (−2.0) = 26.25 vạch</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Nhiệt độ thực tương ứng là <code>t = (26.25 ÷ 105.0) × 100 =</code> <b>25 °C</b>!'
  ];

  window.VIZ_REGISTRY.phys_111_thermal_exp = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Số chỉ nhiệt kế lệch <code>x</code>:',
      min: -2.0, max: 103.0, step: 0.25, initVal: 40.0,
      stageValues: [40.0, 12.0, 19.0, 22.5, 24.25],
      render(x, st) {
        const dx = x + 2.0;
        const tTrue = (dx / 105.0) * 100.0;
        const yHg = 202 - (dx / 105.0) * 144;

        const svgBody = `
          <text x="114" y="26" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Đối chiếu 2 thang đo</text>
          <rect x="108" y="44" width="12" height="172" rx="6" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.8"/>
          ${[1, 2, 3, 4].map(k => {
            const ty = (202 - (k / 5) * 144).toFixed(1);
            return `<line x1="101" y1="${ty}" x2="108" y2="${ty}" stroke="var(--muted)" stroke-width="1.1"/><line x1="120" y1="${ty}" x2="127" y2="${ty}" stroke="var(--muted)" stroke-width="1.1"/>`;
          }).join('')}
          <rect x="111" y="${yHg.toFixed(1)}" width="6" height="${(218 - yHg).toFixed(1)}" fill="#dc2626"/>
          <circle cx="114" cy="224" r="12" fill="#dc2626" stroke="var(--fg)" stroke-width="1.6"/>

          <line x1="96" y1="58" x2="132" y2="58" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="92" y="61" text-anchor="end" font-size="9.3" font-weight="800" fill="#d97706">103.0°</text>
          <text x="136" y="61" font-size="9.3" font-weight="800" fill="#0284c7">100 °C</text>

          <line x1="96" y1="202" x2="132" y2="202" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="92" y="205" text-anchor="end" font-size="9.3" font-weight="800" fill="#d97706">−2.0°</text>
          <text x="136" y="205" font-size="9.3" font-weight="800" fill="#0284c7">0 °C</text>

          <line x1="98" y1="${yHg.toFixed(1)}" x2="130" y2="${yHg.toFixed(1)}" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="114" y="256" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Trái: Lệch • Phải: Thực</text>

          <text x="234" y="56" font-size="9.6" font-weight="800" fill="#d97706">Số chỉ nhiệt kế lệch: x = ${x.toFixed(2)}°</text>
          <text x="234" y="80" font-size="9.4" font-weight="700" fill="var(--fg)">Độ dâng từ mốc đá (−2.0°): Δx = ${dx.toFixed(2)} vạch</text>

          ${st === 0 ? pillNote(234, 108, 262, 'Kéo thanh trượt đưa x về 24.25°', '#0284c7') : ''}
          ${st >= 1 ? pillNote(234, 108, 262, '100 °C thực ứng với 103 − (−2) = 105 vạch', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(234, 140, 262, 'Hàm chuẩn hóa: t = 100 × (x + 2.0) ÷ 105', '#7c3aed') : ''}
          ${st === 3 ? pillNote(234, 172, 262, 'Tiến về x = 24.25° ⇒ Δx → 26.25 vạch', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(234, 142, 262, 'Nhiệt độ thực: 25 °C')}
            ${pillNote(234, 176, 262, '26.25 ÷ 105 = 1/4 thang ⇒ t = 25.0 °C', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi nhiệt kế chỉ <code>x = 24.25°</code>: <code>Δx = 24.25 − (−2.0) = 26.25 vạch</code> ⇒ nhiệt độ thực <code>t = (26.25 ÷ 105) × 100 =</code> <b>25 °C</b>.`
          : `Ứng với số chỉ <code>x = ${x.toFixed(2)}°</code> (cao hơn vạch nước đá <code>${dx.toFixed(2)} vạch</code> trên tổng <code>105 vạch</code>): nhiệt độ thực là <code>t = ${tTrue.toFixed(2)} °C</code>.`;
        return { valText: `x = ${x.toFixed(2)}°`, svgBody, readoutHtml };
      }
    });
  };
  /* 111-2: Khe hở nhiệt thanh ray đường sắt */
  window.VARIANT_STAGE_CAPTIONS['111-2'] = {
    title: 'Mô Hình Khe Hở Giãn Nở Nhiệt Giữa Hai Thanh Ray Thép',
    guide: 'Kéo thanh trượt nhiệt độ <code>t</code> từ <code>10 °C</code> lên <code>60 °C</code> để quan sát đầu thanh ray thép <code>L₀ = 12.5 m</code> giãn dài khép kín khe hở an toàn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thanh ray thép dài <code>L₀ = 12.5 m</code> lắp ở <code>t₀ = 10 °C</code> (hệ số nở dài của thép <code>α = 1.2 × 10⁻⁵ K⁻¹</code>).',
      '👣 <b>Bước 1/4:</b> Khi nhiệt độ tăng thêm <code>Δt = t − 10 °C</code>, mỗi thanh ray nở thêm <code>ΔL = α · L₀ · Δt</code>.',
      '🔎 <b>Bước 2/4:</b> Đổi <code>L₀ = 12.5 m = 12500 mm</code>: ứng với mỗi <code>1 °C</code> tăng thêm, thanh ray dài thêm <code>12500 × 1.2 × 10⁻⁵ = 0.15 mm</code>.',
      '📐 <b>Bước 3/4:</b> Vào mùa hè nắng gắt <code>t = 60 °C</code>, độ tăng nhiệt độ là <code>Δt = 60 − 10 = 50 °C</code>.',
      '🎯 <b>Bước 4/4:</b> Khe hở tối thiểu giữa hai thanh ray nối tiếp phải bằng <code>0.15 × 50 =</code> <b>7.5 mm</b> để ray không bị cong vênh!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['111-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '☀️ Nhiệt độ thanh ray <code>t</code>:',
      min: 10, max: 60, step: 2, initVal: 24,
      stageValues: [24, 34, 44, 54, 60],
      render(t, st) {
        const dt = t - 10;
        const dL = 0.15 * dt;
        const shift = (dt / 50) * 14;
        const gx = 56 + (dt / 50) * 160;
        const gy = 236 - (dt / 50) * 76;

        const svgBody = `
          <text x="260" y="28" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Khớp nối ray thép đường sắt (L₀ = 12.5 m tại 10 °C)</text>
          ${[60, 140, 220, 300, 380, 460].map(sx => `<rect x="${sx - 10}" y="84" width="20" height="14" rx="2" fill="#92400e" opacity="0.55"/>`).join('')}
          <rect x="34" y="56" width="${(212 + shift).toFixed(1)}" height="26" rx="2" fill="#0284c7"/>
          <rect x="${(274 - shift).toFixed(1)}" y="56" width="${(212 + shift).toFixed(1)}" height="26" rx="2" fill="#059669"/>
          <line x1="260" y1="44" x2="260" y2="96" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 3"/>
          <text x="260" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Tại t = ${t} °C (Δt = ${dt} °C): độ dãn ΔL = ${dL.toFixed(2)} mm</text>

          <line x1="56" y1="152" x2="56" y2="236" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="56" y1="236" x2="226" y2="236" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="56" y1="236" x2="216" y2="160" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>
          <text x="56" y="254" text-anchor="middle" font-size="9.2" fill="var(--muted)">10 °C</text>
          <text x="216" y="254" text-anchor="middle" font-size="9.2" fill="var(--muted)">60 °C</text>

          ${st === 0 ? pillNote(248, 152, 248, 'Kéo nhiệt độ t lên 60 °C để khép khít ray', '#0284c7') : ''}
          ${st >= 1 ? pillNote(248, 152, 248, 'Công thức: ΔL = α · L₀ · (t − t₀)', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(248, 184, 248, 'Hệ số nở mỗi độ: α · L₀ = 0.15 mm/°C', '#7c3aed') : ''}
          ${st === 3 ? pillNote(248, 216, 248, 'Ở t → 60 °C: Δt = 60 − 10 = 50 °C', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(248, 184, 248, 'Khe hở tối thiểu: 7.5 mm')}
            ${pillNote(248, 218, 248, '12500 × 1.2×10⁻⁵ × 50 = 7.5 mm', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Ở <code>t = 60 °C</code> (<code>Δt = 50 °C</code>): hai đầu ray vừa chạm khít nhau với độ nở dài <code>ΔL =</code> <b>7.5 mm</b>.`
          : `Tại <code>t = ${t} °C</code> (<code>Δt = ${dt} °C</code> so với lúc lắp <code>10 °C</code>): thanh ray đã giãn dài thêm <code>ΔL = ${dL.toFixed(2)} mm</code>.`;
        return { valText: `${t} °C`, svgBody, readoutHtml };
      }
    });
  };

  /* 111-3: Bình thủy tinh chứa đầy thủy ngân tràn ra khi đun nóng */
  window.VARIANT_STAGE_CAPTIONS['111-3'] = {
    title: 'Mô Hình Nở Khối Biểu Kiến: Thủy Ngân Tràn Khỏi Bình Thủy Tinh',
    guide: 'Đun nóng hệ bình thủy tinh <code>100.0 cm³</code> chứa đầy thủy ngân từ <code>0 °C</code> lên <code>100 °C</code> để so sánh độ nở khối của thủy ngân và vỏ bình.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ở <code>0 °C</code>, bình thủy tinh <code>V₀ = 100.0 cm³</code> chứa đầy tới miệng thủy ngân (<code>β_Hg = 1.80 × 10⁻⁴ K⁻¹</code>, <code>β_tt = 0.30 × 10⁻⁴ K⁻¹</code>).',
      '👣 <b>Bước 1/4:</b> Khi đun nóng, cả thủy ngân và dung tích bình đều tăng, nhưng thủy ngân nở mạnh gấp 6 lần thủy tinh nên phần chênh lệch tràn ra ngoài.',
      '🔎 <b>Bước 2/4:</b> Hệ số nở khối biểu kiến: <code>Δβ = β(Hg) − β(tt) = (1.80 − 0.30) × 10⁻⁴ = 1.50 × 10⁻⁴ K⁻¹</code>.',
      '📐 <b>Bước 3/4:</b> Tại <code>100 °C</code> (<code>Δt = 100 K</code>): thủy ngân tăng <code>1.80 cm³</code> trong khi bình chỉ rộng thêm <code>0.30 cm³</code>.',
      '🎯 <b>Bước 4/4:</b> Thể tích thủy ngân tràn ra khỏi bình bằng <code>1.80 − 0.30 =</code> <b>1.5 cm³</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['111-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔥 Nhiệt độ đun bình <code>t</code>:',
      min: 0, max: 100, step: 5, initVal: 30,
      stageValues: [30, 50, 70, 90, 100],
      render(t, st) {
        const dHg = 0.018 * t;
        const dGl = 0.003 * t;
        const dOver = dHg - dGl;
        const hCup = (t / 100) * 38;

        const svgBody = `
          <text x="116" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Bình tràn thủy ngân V₀ = 100 cm³</text>
          <circle cx="96" cy="164" r="42" fill="rgba(217,119,6,0.28)" stroke="#0284c7" stroke-width="2.2"/>
          <rect x="86" y="84" width="20" height="42" fill="rgba(217,119,6,0.28)" stroke="#0284c7" stroke-width="2"/>
          <line x1="106" y1="96" x2="158" y2="116" stroke="#0284c7" stroke-width="2.4"/>
          <circle cx="160" cy="126" r="${t > 0 ? 3.2 : 0}" fill="#d97706"/>
          <polyline points="144,152 144,212 192,212 192,152" fill="none" stroke="var(--fg)" stroke-width="2"/>
          <rect x="146" y="${(210 - hCup).toFixed(1)}" width="44" height="${hCup.toFixed(1)}" fill="#d97706" opacity="0.72"/>
          <polygon points="84,226 96,210 108,226" fill="#dc2626"/>
          <text x="116" y="252" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Nhiệt độ hiện tại: t = ${t} °C</text>

          <text x="246" y="54" font-size="9.5" font-weight="800" fill="#d97706">Thủy ngân nở: ΔV(Hg) = ${dHg.toFixed(2)} cm³</text>
          <rect x="246" y="62" width="${(220 * (t / 100)).toFixed(1)}" height="15" rx="3" fill="#d97706"/>

          <text x="246" y="102" font-size="9.5" font-weight="800" fill="#0284c7">Vỏ bình nở: ΔV(bình) = ${dGl.toFixed(2)} cm³</text>
          <rect x="246" y="110" width="${(37 * (t / 100)).toFixed(1)}" height="15" rx="3" fill="#0284c7"/>

          ${st === 0 ? pillNote(246, 142, 250, 'Đun hệ lên 100 °C để thu toàn bộ Hg tràn', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 142, 250, 'ΔV(tràn) = ΔV(Hg) − ΔV(bình) = V₀(β₁ − β₂)Δt', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 174, 250, 'β(Hg) − β(tt) = 1.80×10⁻⁴ − 0.30×10⁻⁴', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 206, 250, 'Ở t → 100 °C: ΔV(Hg) = 1.80 • ΔV(tt) = 0.30', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 174, 250, 'Thể tích Hg tràn: 1.5 cm³')}
            ${pillNote(246, 208, 250, '1.80 cm³ − 0.30 cm³ = 1.50 cm³', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi đun tới <code>100 °C</code>: <code>ΔV_Hg = 1.80 cm³</code>, <code>ΔV_bình = 0.30 cm³</code> ⇒ lượng thủy ngân tràn ra là <b>1.5 cm³</b>.`
          : `Tại <code>t = ${t} °C</code>: thủy ngân nở thêm <code>${dHg.toFixed(2)} cm³</code>, bình nở thêm <code>${dGl.toFixed(2)} cm³</code>, lượng đã tràn vào cốc là <code>${dOver.toFixed(2)} cm³</code>.`;
        return { valText: `${t} °C`, svgBody, readoutHtml };
      }
    });
  };

  /* 111-4: Đồng hồ quả lắc chạy chậm khi nhiệt độ tăng */
  window.VARIANT_STAGE_CAPTIONS['111-4'] = {
    title: 'Mô Hình Đồng Hồ Quả Lắc Thanh Đồng Thau Giãn Nhiệt Chạy Chậm',
    guide: 'Tăng nhiệt độ phòng <code>t</code> từ mốc chuẩn <code>20.0 °C</code> lên <code>40.0 °C</code> để theo dõi thanh treo quả lắc dài ra và độ trễ tích lũy sau <code>86400 s</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đồng hồ quả lắc thanh đồng thau (<code>α = 2.0 × 10⁻⁵ K⁻¹</code>) chạy chuẩn ở <code>t₀ = 20.0 °C</code>.',
      '👣 <b>Bước 1/4:</b> Khi nhiệt độ phòng tăng lên <code>t &gt; 20 °C</code>, thanh treo dài ra (<code>ℓ = ℓ₀(1 + αΔt)</code>) làm chu kỳ dao động <code>T ∝ √ℓ</code> tăng lên.',
      '🔎 <b>Bước 2/4:</b> Vì <code>αΔt</code> rất nhỏ, độ tăng tỉ đối của chu kỳ là <code>ΔT ÷ T₀ ≈ ½ · α · Δt</code>.',
      '📐 <b>Bước 3/4:</b> Ở <code>t = 40.0 °C</code> (<code>Δt = 20 K</code>): <code>ΔT ÷ T₀ = 0.5 × 2.0 × 10⁻⁵ × 20 = 2.0 × 10⁻⁴</code>.',
      '🎯 <b>Bước 4/4:</b> Sau một ngày đêm thực (<code>86400 s</code>), đồng hồ chạy chậm <code>86400 × 2.0 × 10⁻⁴ =</code> <b>17.28 s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['111-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Nhiệt độ phòng <code>t</code>:',
      min: 20.0, max: 45.0, step: 2.5, initVal: 25.0,
      stageValues: [25.0, 30.0, 35.0, 37.5, 40.0],
      render(t, st) {
        const dt = t - 20.0;
        const frac = 0.5 * 2.0e-5 * dt;
        const lostSec = 86400 * frac;
        const yBob = 188 + dt * 1.1;

        const svgBody = `
          <text x="118" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Quả lắc đồng thau (chuẩn 20 °C)</text>
          <circle cx="118" cy="74" r="30" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2"/>
          <line x1="118" y1="74" x2="118" y2="54" stroke="var(--fg)" stroke-width="2"/>
          <line x1="118" y1="74" x2="134" y2="74" stroke="#dc2626" stroke-width="1.8"/>
          <path d="M 74 202 Q 118 220 162 202" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <circle cx="118" cy="188" r="12" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <line x1="118" y1="104" x2="118" y2="${yBob.toFixed(1)}" stroke="#d97706" stroke-width="3"/>
          <circle cx="118" cy="${yBob.toFixed(1)}" r="13" fill="#d97706" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="118" y="254" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Δt = +${dt.toFixed(1)} °C so với mốc 20 °C</text>

          <text x="246" y="56" font-size="9.5" font-weight="800" fill="#d97706">Độ lệch chu kỳ tỉ đối: ΔT/T₀ = ${(frac * 1e4).toFixed(2)} × 10⁻⁴</text>
          <text x="246" y="80" font-size="9.4" font-weight="700" fill="var(--fg)">Thời gian xét: 1 ngày đêm = 86400 s</text>

          ${st === 0 ? pillNote(246, 108, 250, 'Đưa nhiệt độ phòng lên 40.0 °C theo đề', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 108, 250, 'T ∝ √ℓ ⇒ chu kỳ dài hơn ⇒ đồng hồ đếm chậm', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 140, 250, 'Công thức vi sai: ΔT ÷ T₀ ≈ ½ · α · Δt', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 172, 250, 'Độ trễ ngày: Δτ = 86400 × ½ × 2×10⁻⁵ × Δt', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 142, 250, 'Đồng hồ chạy chậm: 17.28 s')}
            ${pillNote(246, 176, 250, '86400 × 2.0 × 10⁻⁴ = 17.28 s / ngày', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Tại <code>t = 40.0 °C</code> (<code>Δt = 20.0 K</code>): <code>ΔT/T₀ = 2.0 × 10⁻⁴</code> ⇒ sau <code>86400 s</code> đồng hồ chạy chậm <b>17.28 s</b>.`
          : `Ở nhiệt độ phòng <code>t = ${t.toFixed(1)} °C</code> (<code>Δt = ${dt.toFixed(1)} K</code>): sau một ngày đêm đồng hồ trễ <code>${lostSec.toFixed(2)} s</code>.`;
        return { valText: `${t.toFixed(1)} °C`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 112 — TĨNH ĐIỆN HỌC, ĐẾM ELECTRON, LA BÀN & NAM CHÂM ĐIỆN
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_112_electrostat_mag = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Ba quả cầu kim loại giống hệt nhau cô lập mang điện tích <code>q₁ = +12.0 nC</code>, <code>q₂ = −4.0 nC</code> và <code>q₃ = 0</code>.',
    '👣 <b>Bước 1/4 (Chạm Cầu 1 vào Cầu 2):</b> Tổng điện tích hai cầu là <code>+12.0 + (−4.0) = +8.0 nC</code> chia đều thành <code>q₁* = +4.0 nC</code> và <code>q₂* = +4.0 nC</code>.',
    '🔎 <b>Bước 2/4 (Tách Cầu 1 & Cầu 2):</b> Quả cầu 1 giữ cố định <code>+4.0 nC</code>; đưa quả cầu 2 (đang mang <code>+4.0 nC</code>) tiến về phía quả cầu 3 trung hòa.',
    '📐 <b>Bước 3/4 (Chạm Cầu 2 vào Cầu 3):</b> Tổng điện tích trên hệ hai cầu <code>(2, 3)</code> là <code>+4.0 + 0 = +4.0 nC</code> tiếp tục san sẻ thành hai phần bằng nhau.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Sau khi tách ra, điện tích cuối cùng của quả cầu 3 bằng <b>2 nC</b> (tổng toàn hệ bảo toàn <code>4 + 2 + 2 = +8 nC</code>)!'
  ];

  window.VIZ_REGISTRY.phys_112_electrostat_mag = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Thao tác tiếp xúc tuần tự:',
      min: 0, max: 4, step: 1, initVal: 0,
      stageValues: [0, 1, 2, 3, 4],
      render(stepVal, st) {
        const v = Math.round(stepVal);
        const pos = [
          [100, 260, 420],
          [156, 204, 420],
          [96, 260, 420],
          [96, 316, 364],
          [100, 260, 420]
        ][v];
        const qList = [
          ['+12.0 nC', '−4.0 nC', '0.0 nC'],
          ['+4.0 nC', '+4.0 nC', '0.0 nC'],
          ['+4.0 nC', '+4.0 nC', '0.0 nC'],
          ['+4.0 nC', 'chia đôi +4', 'chia đôi +4'],
          ['+4.0 nC', '+2.0 nC', '+2.0 nC']
        ][v];
        const cols = ['#dc2626', v === 0 ? '#0284c7' : '#d97706', v >= 3 ? '#059669' : '#64748b'];

        const svgBody = `
          <text x="260" y="28" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Định luật bảo toàn điện tích qua hai lần tiếp xúc (Σq = +8.0 nC)</text>
          ${[0, 1, 2].map(i => `
            <line x1="${pos[i]}" y1="124" x2="${pos[i]}" y2="158" stroke="var(--muted)" stroke-width="4"/>
            <line x1="${pos[i] - 18}" y1="158" x2="${pos[i] + 18}" y2="158" stroke="var(--fg)" stroke-width="2.4"/>
            <circle cx="${pos[i]}" cy="100" r="24" fill="var(--card-alt)" stroke="${cols[i]}" stroke-width="2.6"/>
            <text x="${pos[i]}" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="${cols[i]}">Cầu ${i + 1}</text>
          `).join('')}
          ${v === 1 ? `<circle cx="180" cy="100" r="5" fill="#f59e0b"/>` : ''}
          ${v === 3 ? `<circle cx="340" cy="100" r="5" fill="#10b981"/>` : ''}

          <text x="100" y="186" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">q₁: ${qList[0]}</text>
          <text x="260" y="186" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">q₂: ${qList[1]}</text>
          <text x="420" y="186" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">q₃: ${qList[2]}</text>

          ${st === 0 && v === 0 ? pillNote(96, 212, 328, 'Ban đầu cô lập: q₁ = +12 nC, q₂ = −4 nC, q₃ = 0', '#0284c7') : ''}
          ${(st === 1 || (st === 0 && v === 1)) ? pillNote(96, 212, 328, 'Lần 1 (1 chạm 2): (+12 − 4) ÷ 2 = +4.0 nC mỗi cầu', '#7c3aed') : ''}
          ${(st === 2 || (st === 0 && v === 2)) ? pillNote(96, 212, 328, 'Tách Cầu 1 (+4.0 nC); đưa Cầu 2 (+4.0 nC) sang Cầu 3', '#0284c7') : ''}
          ${(st === 3 || (st === 0 && v >= 3)) ? pillNote(96, 212, 328, 'Lần 2 (2 chạm 3): tổng (+4.0 + 0) san đều cho hai cầu', '#d97706') : ''}
          ${st === 4 ? badgeStage4(120, 210, 280, 'Điện tích Cầu 3: 2 nC') : ''}
        `;
        const readoutHtml = st === 4
          ? `Sau hai lần tiếp xúc tuần tự: <code>q'₁ = +4.0 nC</code>, <code>q'₂ = +2.0 nC</code> và điện tích quả cầu 3 là <code>q'₃ =</code> <b>2 nC</b>.`
          : `Trạng thái thao tác <code>#${v}</code>: <code>q₁ = ${qList[0]}</code>, <code>q₂ = ${qList[1]}</code>, <code>q₃ = ${qList[2]}</code> (tổng điện tích hệ luôn bảo toàn <code>+8.0 nC</code>).`;
        return { valText: `Bước #${v}`, svgBody, readoutHtml };
      }
    });
  };
  /* 112-2: Đếm số hạt electron dư trên quả cầu nhiễm điện âm */
  window.VARIANT_STAGE_CAPTIONS['112-2'] = {
    title: 'Mô Hình Lượng Tử Điện Tích & Đếm Số Electron Dư Sau Cọ Xát',
    guide: 'Điều chỉnh độ lớn điện tích âm <code>|q|</code> trên quả cầu nhựa để quan sát số hạt electron nhận thêm từ mảnh lụa theo lượng tử <code>e = 1.60 × 10⁻¹⁹ C</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khi cọ xát, electron dịch chuyển từ mảnh lụa/lông thú sang quả cầu nhựa làm quả cầu tích điện âm <code>q &lt; 0</code>.',
      '👣 <b>Bước 1/4:</b> Mỗi electron mang điện tích nguyên tố <code>−e = −1.60 × 10⁻¹⁹ C</code>, nên tổng số electron nhận thêm là <code>N = |q| ÷ e</code>.',
      '🔎 <b>Bước 2/4:</b> Tách bậc lũy thừa mười: <code>10⁻⁸ ÷ 10⁻¹⁹ = 10¹¹ = 10 × 10¹⁰ hạt</code>.',
      '📐 <b>Bước 3/4:</b> Đưa điện tích về đúng giá trị thực nghiệm <code>q = −1.28 × 10⁻⁸ C</code>: <code>N = (1.28 ÷ 1.60) × 10¹¹ = 0.80 × 10¹¹ hạt</code>.',
      '🎯 <b>Bước 4/4:</b> Quả cầu nhựa đã nhận thêm chính xác <b>8 ×10¹⁰ hạt</b> electron!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['112-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Độ lớn điện tích âm <code>|q|</code> (×10⁻⁹ C):',
      min: 3.2, max: 16.0, step: 1.6, initVal: 4.8,
      stageValues: [4.8, 6.4, 9.6, 11.2, 12.8],
      render(qNc, st) {
        const qE8 = qNc / 10.0;
        const n10 = qNc / 1.6;
        const dotsCnt = Math.round(n10);
        let dotsSvg = '';
        for (let i = 0; i < dotsCnt; i++) {
          const a = (2 * Math.PI * i) / dotsCnt;
          const dx = 144 + 28 * Math.cos(a), dy = 138 + 28 * Math.sin(a);
          dotsSvg += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.2" fill="#0284c7"/>`;
        }

        const svgBody = `
          <text x="124" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Truyền electron khi cọ xát</text>
          <rect x="30" y="54" width="54" height="32" rx="7" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.8"/>
          <line x1="86" y1="74" x2="112" y2="104" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>
          <circle cx="144" cy="138" r="44" fill="rgba(2,132,199,0.09)" stroke="#0284c7" stroke-width="2.4"/>
          ${dotsSvg}
          <line x1="144" y1="182" x2="144" y2="220" stroke="var(--muted)" stroke-width="4"/>
          <line x1="120" y1="220" x2="168" y2="220" stroke="var(--fg)" stroke-width="2.4"/>
          <text x="124" y="252" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">e = 1.60 × 10⁻¹⁹ C / hạt</text>

          <text x="246" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Điện tích quả cầu: q = −${qE8.toFixed(2)} × 10⁻⁸ C</text>
          <text x="246" y="82" font-size="9.4" font-weight="700" fill="var(--fg)">Số electron dư hiện tại: ${n10.toFixed(1)} × 10¹⁰ hạt</text>

          ${st === 0 ? pillNote(246, 110, 250, 'Đưa |q| tới 12.8 nC (1.28 × 10⁻⁸ C)', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 110, 250, 'Công thức lượng tử: N = |q| ÷ e', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 142, 250, '10⁻⁸ ÷ 10⁻¹⁹ = 10¹¹ = 10 × 10¹⁰', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 174, 250, 'Tại |q| = 1.28 × 10⁻⁸ C: 1.28 ÷ 1.60 = 0.80', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 144, 250, 'Số electron dư: 8 ×10¹⁰ hạt')}
            ${pillNote(246, 178, 250, '0.80 × 10¹¹ = 8 ×10¹⁰ hạt electron', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Với <code>q = −1.28 × 10⁻⁸ C</code>: <code>N = (1.28 × 10⁻⁸) ÷ (1.60 × 10⁻¹⁹) =</code> <b>8 ×10¹⁰ hạt</b> electron nhận thêm.`
          : `Ứng với <code>q = −${qE8.toFixed(2)} × 10⁻⁸ C</code> (<code>−${qNc.toFixed(1)} nC</code>): quả cầu đang dư <code>${n10.toFixed(1)} × 10¹⁰ hạt</code> electron.`;
        return { valText: `${qNc.toFixed(1)} nC`, svgBody, readoutHtml };
      }
    });
  };

  /* 112-3: Góc lệch kim la bàn dưới tác dụng của từ trường Trái Đất và cuộn dây */
  window.VARIANT_STAGE_CAPTIONS['112-3'] = {
    title: 'Mô Hình Tổng Hợp Véc-tơ Từ Trường & Góc Lệch Kim La Bàn',
    guide: 'Tăng cảm ứng từ hướng Đông của cuộn dây <code>B_c</code> vuông góc với từ trường Trái Đất hướng Bắc <code>B_Đ = 20.0 μT</code> để quan sát góc quay <code>α</code> của kim la bàn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khi chưa có dòng mạnh, từ trường Trái Đất hướng Bắc <code>B_Đ = 20.0 μT</code> giữ kim la bàn gần phương Bắc – Nam.',
      '👣 <b>Bước 1/4:</b> Bật cuộn dây sinh từ trường hướng Đông <code>B_c</code>: kim la bàn xoay trùng với hướng véc-tơ từ trường tổng hợp <code>B = B_Đ + B_c</code>.',
      '🔎 <b>Bước 2/4:</b> Vì phương Đông vuông góc phương Bắc (<code>B_c ⊥ B_Đ</code>), góc lệch khỏi hướng Bắc thỏa <code>tan α = B_c ÷ B_Đ</code>.',
      '📐 <b>Bước 3/4:</b> Khi <code>B_c = 20.0√3 ≈ 34.64 μT</code>, ta có <code>tan α = (20.0√3) ÷ 20.0 = √3</code>.',
      '🎯 <b>Bước 4/4:</b> Kim la bàn cân bằng ở góc lệch khỏi hướng Bắc đúng bằng <b>60 °</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['112-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧲 Từ trường cuộn dây hướng Đông <code>B_c</code>:',
      min: 0.0, max: 40.0, step: 0.04, initVal: 12.0,
      stageValues: [12.0, 20.0, 26.0, 31.2, 34.64],
      render(Bc, st) {
        const cx = 124, cy = 148;
        const alphaRad = Math.atan2(Bc, 20.0);
        const alphaDeg = st === 4 ? 60.0 : (alphaRad * 180 / Math.PI);
        const vx = cx + Bc * 1.75, vy = cy - 20.0 * 1.75;
        const nx = cx + 52 * Math.sin(alphaRad), ny = cy - 52 * Math.cos(alphaRad);
        const sx = cx - 52 * Math.sin(alphaRad), sy = cy + 52 * Math.cos(alphaRad);

        const svgBody = `
          <text x="124" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">La bàn tổng hợp từ trường</text>
          <circle cx="${cx}" cy="${cy}" r="74" fill="var(--card-alt)" stroke="var(--border)" stroke-width="2"/>
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${(cy - 35).toFixed(1)}" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <line x1="${cx}" y1="${cy}" x2="${vx.toFixed(1)}" y2="${cy}" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>
          <line x1="${cx}" y1="${(cy - 35).toFixed(1)}" x2="${vx.toFixed(1)}" y2="${vy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="${vx.toFixed(1)}" y1="${cy}" x2="${vx.toFixed(1)}" y2="${vy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#dc2626" stroke-width="3.2" marker-end="url(#arr-red)"/>
          <circle cx="${cx}" cy="${cy}" r="4" fill="var(--fg)"/>
          <text x="${cx}" y="66" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">B</text>
          <text x="208" y="152" font-size="9.4" font-weight="800" fill="#d97706">Đ</text>
          <text x="124" y="252" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">B(Đ) = 20.0 μT • Góc lệch α = ${alphaDeg.toFixed(1)}°</text>

          <text x="246" y="56" font-size="9.5" font-weight="800" fill="#d97706">Cảm ứng từ hướng Đông: B(c) = ${Bc.toFixed(2)} μT</text>
          <text x="246" y="82" font-size="9.4" font-weight="700" fill="var(--fg)">Tỉ số lượng giác: tan α = ${(Bc / 20.0).toFixed(3)}</text>

          ${st === 0 ? pillNote(246, 110, 250, 'Đưa B(c) tới 20√3 ≈ 34.64 μT', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 110, 250, 'Quy tắc hình bình hành: B = B(Đ) + B(c)', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 142, 250, 'Vuông góc Bắc – Đông: tan α = B(c) ÷ B(Đ)', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 174, 250, 'Khi B(c) → 20√3 μT: tan α → √3 ≈ 1.732', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 144, 250, 'Góc lệch la bàn: 60 °')}
            ${pillNote(246, 178, 250, 'tan α = 20√3 ÷ 20 = √3 ⇒ α = 60°', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi <code>B_c = 20.0√3 ≈ 34.64 μT</code> và <code>B_Đ = 20.0 μT</code>: <code>tan α = √3</code> ⇒ kim la bàn lệch khỏi hướng Bắc đúng <b>60 °</b>.`
          : `Với <code>B_c = ${Bc.toFixed(2)} μT</code> và <code>B_Đ = 20.0 μT</code>: <code>tan α = ${(Bc / 20).toFixed(3)}</code> ⇒ kim lệch góc <code>α = ${alphaDeg.toFixed(1)}°</code>.`;
        return { valText: `${Bc.toFixed(2)} μT`, svgBody, readoutHtml };
      }
    });
  };

  /* 112-4: Sức từ động ampe-vòng của cuộn dây rơ-le điện từ */
  window.VARIANT_STAGE_CAPTIONS['112-4'] = {
    title: 'Mô Hình Rơ-le Nam Châm Điện & Sức Từ Động Ampe-Vòng',
    guide: 'Điều chỉnh hiệu điện thế nguồn <code>U</code> cấp cho cuộn dây rơ-le (<code>N = 400 vòng</code>, <code>R = 9.6 Ω</code>) để đo dòng điện <code>I</code> và sức từ động <code>F_m = N · I</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Cuộn dây nam châm điện rơ-le gồm <code>N = 400 vòng</code> dây đồng có điện trở tổng cộng <code>R = 9.6 Ω</code>.',
      '👣 <b>Bước 1/4:</b> Theo định luật Ohm cho đoạn mạch thuần trở, cường độ dòng điện chạy qua cuộn dây là <code>I = U ÷ R</code>.',
      '🔎 <b>Bước 2/4:</b> Độ mạnh từ hóa của cuộn dây được đặc trưng bởi sức từ động <code>F_m = N · I = N · (U ÷ R)</code> (đơn vị <code>A·vòng</code>).',
      '📐 <b>Bước 3/4:</b> Khi cấp đúng nguồn <code>U = 12.0 V</code>: dòng điện đạt <code>I = 12.0 ÷ 9.6 = 1.25 A</code>, hút chặt lá thép rơ-le.',
      '🎯 <b>Bước 4/4:</b> Sức từ động của cuộn dây rơ-le bằng <code>400 × 1.25 =</code> <b>500 A·vòng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['112-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔋 Hiệu điện thế nguồn <code>U</code>:',
      min: 2.4, max: 14.4, step: 0.6, initVal: 4.8,
      stageValues: [4.8, 7.2, 9.6, 10.8, 12.0],
      render(U, st) {
        const I = U / 9.6;
        const Fm = 400 * I;
        const armX = 204 - Math.min(14, (U / 12.0) * 12);
        let turnsSvg = '';
        for (let i = 0; i < 7; i++) {
          const tx = 64 + i * 16;
          turnsSvg += `<line x1="${tx}" y1="74" x2="${tx + 6}" y2="112" stroke="#d97706" stroke-width="2.6"/>`;
        }

        const svgBody = `
          <text x="124" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cuộn rơ-le N = 400 vòng • R = 9.6 Ω</text>
          <rect x="52" y="80" width="132" height="26" rx="4" fill="#64748b" opacity="0.45" stroke="var(--fg)" stroke-width="1.6"/>
          ${turnsSvg}
          <rect x="${armX.toFixed(1)}" y="68" width="12" height="50" rx="3" fill="#059669"/>
          <polyline points="64,112 64,196 104,196" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <polyline points="166,112 166,196 136,196" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          ${dcSourceH(120, 196, 'U = ' + U.toFixed(1) + ' V', 26)}

          <text x="246" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Dòng điện cuộn dây: I = ${I.toFixed(3)} A</text>
          <text x="246" y="82" font-size="9.4" font-weight="700" fill="#d97706">Sức từ động tức thời: F(m) = ${Fm.toFixed(0)} A·vòng</text>

          ${st === 0 ? pillNote(246, 110, 250, 'Tăng hiệu điện thế U lên đúng 12.0 V', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 110, 250, 'Định luật Ohm: I = U ÷ R (R = 9.6 Ω)', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 142, 250, 'Sức từ động: F(m) = N · I = 400 × I', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 174, 250, 'Tại U → 12.0 V: I = 12.0 ÷ 9.6 = 1.25 A', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 144, 250, 'Sức từ động: 500 A·vòng')}
            ${pillNote(246, 178, 250, '400 vòng × 1.25 A = 500 A·vòng', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi <code>U = 12.0 V</code>: <code>I = 12.0 ÷ 9.6 = 1.25 A</code> ⇒ sức từ động <code>F_m = 400 × 1.25 =</code> <b>500 A·vòng</b>.`
          : `Với nguồn <code>U = ${U.toFixed(1)} V</code> trên <code>R = 9.6 Ω</code>: <code>I = ${I.toFixed(3)} A</code>, sức từ động <code>F_m = ${Fm.toFixed(0)} A·vòng</code>.`;
        return { valText: `${U.toFixed(1)} V`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 113 — THIÊN VĂN THIẾU NIÊN: ERATOSTHENES, TUẦN TRĂNG, SAO HỎA
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_113_astro_time = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Ngày Hạ chí, nắng chiếu thẳng đáy giếng tại Syene (<code>0°</code>) nhưng nghiêng góc <code>α</code> với cọc thẳng đứng tại Alexandria cách đó <code>s = 800 km</code>.',
    '👣 <b>Bước 1/4 (Góc so le trong):</b> Chùm tia sáng Mặt Trời chiếu tới Trái Đất là chùm song song nên góc ở tâm Trái Đất chắn cung <code>s</code> đúng bằng góc bóng cọc: <code>Δφ = α</code>.',
    '🔎 <b>Bước 2/4 (Tỉ lệ cung tròn):</b> Toàn bộ đường kinh tuyến <code>360°</code> chứa <code>360° ÷ α</code> đoạn cung bằng nhau có độ dài <code>s = 800 km</code>.',
    '📐 <b>Bước 3/4 (Số đo lịch sử α = 7.2°):</b> Khi góc bóng bằng <code>7.2°</code>, tỉ số <code>360° ÷ 7.2° = 50</code> (cung Syene–Alexandria bằng đúng <code>1/50</code> chu vi Trái Đất).',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Chu vi Trái Đất theo phép đo Eratosthenes bằng <code>50 × 800 =</code> <b>40000 km</b>!'
  ];

  window.VIZ_REGISTRY.phys_113_astro_time = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Góc nghiêng tia nắng tại Alexandria <code>α</code>:',
      min: 5.0, max: 12.0, step: 0.2, initVal: 10.0,
      stageValues: [10.0, 9.0, 8.0, 7.4, 7.2],
      render(alpha, st) {
        const cx = 112, cy = 148, r = 64;
        const visRad = (alpha * 3.2) * Math.PI / 180;
        const ax = cx + r * Math.cos(visRad), ay = cy - r * Math.sin(visRad);
        const gx = cx + (r + 24) * Math.cos(visRad), gy = cy - (r + 24) * Math.sin(visRad);
        const ratio = 360.0 / alpha;
        const circ = 800.0 * ratio;

        const svgBody = `
          <text x="120" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Kinh tuyến Syene – Alexandria</text>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="2.2"/>
          <line x1="${cx}" y1="${cy}" x2="${cx + r + 24}" y2="${cy}" stroke="#059669" stroke-width="1.8"/>
          <line x1="${cx}" y1="${cy}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#7c3aed" stroke-width="2.2"/>
          <line x1="226" y1="${cy}" x2="${cx + r + 4}" y2="${cy}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr-amber)"/>
          <line x1="226" y1="${gy.toFixed(1)}" x2="${(ax - 8).toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr-amber)"/>
          <circle cx="${cx + r}" cy="${cy}" r="3.8" fill="#059669"/>
          <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.8" fill="#dc2626"/>
          <text x="120" y="252" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Cung s = 800 km • Góc ở tâm Δφ = α</text>

          <text x="246" y="56" font-size="9.5" font-weight="800" fill="#7c3aed">Góc bóng cọc Alexandria: α = ${alpha.toFixed(1)}°</text>
          <text x="246" y="82" font-size="9.4" font-weight="700" fill="var(--fg)">Số phần chia kinh tuyến: 360° ÷ α = ${ratio.toFixed(2)}</text>

          ${st === 0 ? pillNote(246, 110, 250, 'Đưa góc bóng α về đúng 7.2° của Eratosthenes', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 110, 250, 'Tia nắng song song ⇒ góc ở tâm Δφ = α', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 142, 250, 'Chu vi: C = s × (360° ÷ α) với s = 800 km', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 174, 250, 'Khi α → 7.2°: 360 ÷ 7.2 = 50 đoạn cung', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 144, 250, 'Chu vi Trái Đất: 40000 km')}
            ${pillNote(246, 178, 250, '50 × 800 km = 40000 km (R ≈ 6366 km)', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Với <code>α = 7.2°</code> và <code>s = 800 km</code>: <code>360° ÷ 7.2° = 50</code> ⇒ chu vi Trái Đất <code>C = 50 × 800 =</code> <b>40000 km</b>.`
          : `Ứng với góc giả định <code>α = ${alpha.toFixed(1)}°</code> trên cung <code>800 km</code>: chu vi tính theo tỉ lệ cung là <code>${circ.toFixed(0)} km</code>.`;
        return { valText: `α = ${alpha.toFixed(1)}°`, svgBody, readoutHtml };
      }
    });
  };
  /* 113-2: Chu kỳ giao hội tuần trăng giữa hai lần Trăng tròn */
  window.VARIANT_STAGE_CAPTIONS['113-2'] = {
    title: 'Mô Hình Chu Kỳ Sao & Chu Kỳ Giao Hội (Tuần Trăng 29.53 Ngày)',
    guide: 'Kéo thanh trượt thời gian <code>t</code> (ngày) để quan sát Mặt Trăng đuổi theo góc dịch chuyển của Trái Đất quanh Mặt Trời từ mốc <code>27.32 ngày</code> tới lúc thẳng hàng lại.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mặt Trăng quay quanh Trái Đất cùng chiều Trái Đất quay quanh Mặt Trời với chu kỳ sao <code>T₁ = 27.32 ngày</code> (<code>T₂ = 365.25 ngày</code>).',
      '👣 <b>Bước 1/4:</b> Hiệu vận tốc góc giữa Mặt Trăng và đường nối Mặt Trời – Trái Đất là <code>ω(gh) = ω₁ − ω₂</code>.',
      '🔎 <b>Bước 2/4:</b> Đúng lúc <code>t = 27.32 ngày</code>, Mặt Trăng quay trọn <code>360°</code> đối với các sao xa, nhưng Trái Đất đã tiến thêm <code>26.9°</code> nên chưa Trăng tròn!',
      '📐 <b>Bước 3/4:</b> Công thức chu kỳ giao hội: <code>1/T(gh) = 1/T₁ − 1/T₂ ⇒ T(gh) = (T₁ · T₂) ÷ (T₂ − T₁)</code>.',
      '🎯 <b>Bước 4/4:</b> Thay số <code>(27.32 × 365.25) ÷ (365.25 − 27.32)</code> thu được chu kỳ tuần trăng bằng <b>29.53 ngày</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['113-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌙 Thời gian kể từ lần Trăng tròn trước <code>t</code>:',
      min: 0.0, max: 31.0, step: 0.01, initVal: 14.0,
      stageValues: [14.0, 21.0, 27.32, 28.5, 29.53],
      render(t, st) {
        const tSyn = (27.32 * 365.25) / (365.25 - 27.32);
        const sx = 46, sy = 144;
        const eAng = -(t / 365.25) * 2 * Math.PI * 2.2;
        const ex = sx + 88 * Math.cos(eAng), ey = sy + 88 * Math.sin(eAng);
        const mAng = eAng - (t / tSyn) * 2 * Math.PI;
        const mx = ex + 32 * Math.cos(mAng), my = ey + 32 * Math.sin(mAng);
        const sidDeg = (t / 27.32) * 360;
        const synDeg = st === 4 ? 360.0 : (t / tSyn) * 360;

        const svgBody = `
          <text x="124" y="28" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Hệ Mặt Trời – Trái Đất – Mặt Trăng</text>
          <path d="M 118 76 A 92 92 0 0 1 118 212" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <circle cx="${sx}" cy="${sy}" r="15" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
          <line x1="${sx}" y1="${sy}" x2="${(sx + 132 * Math.cos(eAng)).toFixed(1)}" y2="${(sy + 132 * Math.sin(eAng)).toFixed(1)}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
          <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="32" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="5" fill="#64748b" stroke="#ffffff" stroke-width="1.4"/>
          <text x="124" y="252" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">T₁ = 27.32 ngày • T₂ = 365.25 ngày</text>

          <text x="246" y="56" font-size="9.5" font-weight="800" fill="#0284c7">Góc quay đối với sao: θ₁ = ${sidDeg.toFixed(1)}°</text>
          <text x="246" y="82" font-size="9.4" font-weight="700" fill="#d97706">Hiệu góc giao hội: Δθ = ${synDeg.toFixed(1)}°</text>

          ${st === 0 ? pillNote(246, 110, 250, 'Tăng t để Mặt Trăng khép đủ Δθ = 360°', '#0284c7') : ''}
          ${st >= 1 ? pillNote(246, 110, 250, 'Quay cùng chiều: 1/T(gh) = 1/T₁ − 1/T₂', '#0284c7') : ''}
          ${st >= 2 && st < 4 ? pillNote(246, 142, 250, 'Mốc 27.32 ngày: còn thiếu ~29.1° giao hội', '#7c3aed') : ''}
          ${st === 3 ? pillNote(246, 174, 250, 'T(gh) = (27.32 × 365.25) ÷ (365.25 − 27.32)', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(246, 144, 250, 'Chu kỳ tuần trăng: 29.53 ngày')}
            ${pillNote(246, 178, 250, '9978.63 ÷ 337.93 ≈ 29.53 ngày', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khi <code>Δθ = 360°</code>: Mặt Trời – Trái Đất – Mặt Trăng thẳng hàng trở lại sau chu kỳ giao hội <code>T_gh =</code> <b>29.53 ngày</b>.`
          : `Sau <code>t = ${t.toFixed(2)} ngày</code>: Mặt Trăng đã quay <code>${sidDeg.toFixed(1)}°</code> so với sao xa và đạt hiệu góc giao hội <code>Δθ = ${synDeg.toFixed(1)}°</code>.`;
        return { valText: `${t.toFixed(2)} ngày`, svgBody, readoutHtml };
      }
    });
  };

  /* 113-3: Độ trễ tín hiệu vô tuyến khứ hồi Trái Đất – Sao Hỏa khi xung đối */
  window.VARIANT_STAGE_CAPTIONS['113-3'] = {
    title: 'Mô Hình Xung Sóng Vô Tuyến Khứ Hồi Trái Đất – Sao Hỏa Xung Đối',
    guide: 'Kéo thanh trượt thời gian truyền sóng <code>t</code> để theo dõi xung lệnh vô tuyến đi từ Trái Đất (<code>1.00 AU</code>) tới xe tự hành trên Sao Hỏa (<code>1.52 AU</code>) rồi phản hồi về.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khi Sao Hỏa xung đối gần nhất, Mặt Trời – Trái Đất (<code>1.00 AU</code>) – Sao Hỏa (<code>1.52 AU</code>) nằm thẳng hàng cùng một phía.',
      '👣 <b>Bước 1/4:</b> Khoảng cách Trái Đất – Sao Hỏa là <code>d = 1.52 − 1.00 = 0.52 AU = 0.52 × 1.50 × 10⁸ = 7.80 × 10⁷ km</code> (sóng đi 1 chiều mất <code>260 s</code>).',
      '🔎 <b>Bước 2/4:</b> Ngay khi nhận lệnh ở <code>t₁ = 260 s</code>, xe tự hành phát sóng vô tuyến phản hồi quay ngược về Trái Đất với tốc độ <code>c = 3.00 × 10⁵ km/s</code>.',
      '📐 <b>Bước 3/4:</b> Tổng quãng đường khứ hồi 2 chiều là <code>S = 2d = 1.04 AU = 1.56 × 10⁸ km</code>.',
      '🎯 <b>Bước 4/4:</b> Thời gian trễ khứ hồi của tín hiệu vô tuyến bằng <code>1.56 × 10⁸ ÷ (3.00 × 10⁵) =</code> <b>520 s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['113-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📡 Thời gian truyền tín hiệu vô tuyến <code>t</code>:',
      min: 0, max: 560, step: 20, initVal: 120,
      stageValues: [120, 260, 360, 460, 520],
      render(t, st) {
        const effT = Math.min(520, t);
        const u = effT <= 260 ? (effT / 260) : (2 - effT / 260);
        const px = 212 + u * 206;
        const distE7 = 0.03 * effT;

        const svgBody = `
          <text x="260" y="26" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Xung đối: Mặt Trời — Trái Đất (1.00 AU) — Sao Hỏa (1.52 AU)</text>
          <line x1="56" y1="84" x2="436" y2="84" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <circle cx="56" cy="84" r="18" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
          <circle cx="212" cy="84" r="11" fill="#0284c7" stroke="#ffffff" stroke-width="1.8"/>
          <circle cx="418" cy="84" r="9" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>

          <line x1="224" y1="76" x2="406" y2="76" stroke="#0284c7" stroke-width="1.6" marker-end="url(#arr-blue)"/>
          <line x1="406" y1="92" x2="224" y2="92" stroke="#059669" stroke-width="1.6" marker-end="url(#arr-green)"/>
          <circle cx="${px.toFixed(1)}" cy="${effT <= 260 ? 76 : 92}" r="5.5" fill="${effT <= 260 ? '#0284c7' : '#059669'}" stroke="#ffffff" stroke-width="1.5"/>

          <text x="56" y="122" text-anchor="middle" font-size="9.3" font-weight="700" fill="#d97706">Mặt Trời</text>
          <text x="212" y="122" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Trái Đất</text>
          <text x="418" y="122" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">Sao Hỏa</text>

          <text x="260" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Quãng đường sóng đã đi: s = ${distE7.toFixed(2)} × 10⁷ km</text>
          ${st === 0 ? pillNote(100, 174, 320, 'c = 3.00 × 10⁵ km/s • Kéo t để sóng đi và về', '#0284c7') : ''}
          ${st === 1 ? pillNote(96, 174, 328, 'Chiều đi: d = 0.52 AU = 7.80 × 10⁷ km ⇒ t₁ = 260 s', '#0284c7') : ''}
          ${st === 2 ? pillNote(96, 174, 328, 'Xe tự hành phát xung phản hồi ngược về Trái Đất', '#7c3aed') : ''}
          ${st === 3 ? pillNote(96, 174, 328, 'Tổng đường đi 2 chiều: 2d = 1.04 AU = 1.56 × 10⁸ km', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(118, 170, 284, 'Độ trễ khứ hồi: 520 s')}
            ${pillNote(100, 204, 320, 'Δt = 2 × 260 s = 520 s (8 phút 40 giây)', '#059669')}
          ` : ''}
        `;
        const dirTxt = effT <= 260 ? 'đang truyền từ Trái Đất tới Sao Hỏa' : 'đang phản hồi từ Sao Hỏa về Trái Đất';
        const readoutHtml = st === 4
          ? `Tín hiệu hoàn tất hành trình khứ hồi <code>2d = 1.04 AU = 1.56 × 10⁸ km</code> sau đúng <code>Δt =</code> <b>520 s</b>.`
          : `Tại <code>t = ${t} s</code>: xung vô tuyến ${dirTxt}, tổng quãng đường truyền sóng <code>${distE7.toFixed(2)} × 10⁷ km</code>.`;
        return { valText: `${t} s`, svgBody, readoutHtml };
      }
    });
  };

  /* 113-4: Đo đường kính Mặt Trời bằng buồng tối lỗ kim (camera obscura) */
  window.VARIANT_STAGE_CAPTIONS['113-4'] = {
    title: 'Mô Hình Buồng Tối Lỗ Kim (Camera Obscura) Đo Đường Kính Mặt Trời',
    guide: 'Điều chỉnh hàm kẹp thước đo <code>d</code> trên màn mờ của buồng tối dài <code>L = 2.00 m</code> khớp đúng vệt ảnh tròn <code>18.6 mm</code> để tính đường kính Mặt Trời.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tia sáng từ hai mép đĩa Mặt Trời truyền thẳng qua lỗ kim <code>O</code> tạo ảnh thật tròn rõ nét trên màn mờ đặt cách lỗ kim <code>L = 2.00 m</code>.',
      '👣 <b>Bước 1/4:</b> Hai tam giác đối đỉnh qua lỗ kim <code>O</code> đồng dạng cho tỉ lệ vàng thiên văn: <code>D ÷ R = d ÷ L</code>.',
      '🔎 <b>Bước 2/4:</b> Quy đổi thống nhất đơn vị chiều dài trong buồng tối: <code>L = 2.00 m = 2000 mm</code> và khoảng cách Trái Đất – Mặt Trời <code>R = 1.50 × 10⁸ km</code>.',
      '📐 <b>Bước 3/4:</b> Khi thước đo khớp đúng đường kính ảnh <code>d = 18.6 mm</code>, góc mở chùm tia là <code>d ÷ L = 18.6 ÷ 2000 = 9.30 × 10⁻³ rad</code>.',
      '🎯 <b>Bước 4/4:</b> Đường kính thực của Mặt Trời bằng <code>1.50 × 10⁸ × 9.30 × 10⁻³ =</code> <b>1.395 ×10⁶ km</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['113-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Độ mở thước kẹp trên màn mờ <code>d</code>:',
      min: 12.0, max: 21.0, step: 0.2, initVal: 14.0,
      stageValues: [14.0, 16.0, 17.2, 18.0, 18.6],
      render(d, st) {
        const dCalc = 150.0 * (d / 2000.0);
        const jawHalf = (d / 18.6) * 22;

        const svgBody = `
          <text x="260" y="26" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Buồng tối lỗ kim dài L = 2.00 m • R = 1.50 × 10⁸ km</text>
          <circle cx="56" cy="88" r="26" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
          <rect x="236" y="46" width="218" height="84" rx="4" fill="rgba(15,23,42,0.09)" stroke="var(--fg)" stroke-width="1.8"/>
          <line x1="236" y1="44" x2="236" y2="85" stroke="var(--fg)" stroke-width="3.2"/>
          <line x1="236" y1="91" x2="236" y2="132" stroke="var(--fg)" stroke-width="3.2"/>

          <line x1="56" y1="62" x2="454" y2="110" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 3"/>
          <line x1="56" y1="114" x2="454" y2="66" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 3"/>
          <line x1="454" y1="66" x2="454" y2="110" stroke="#f59e0b" stroke-width="4.5"/>

          <line x1="462" y1="${(88 - jawHalf).toFixed(1)}" x2="478" y2="${(88 - jawHalf).toFixed(1)}" stroke="#059669" stroke-width="2.4"/>
          <line x1="462" y1="${(88 + jawHalf).toFixed(1)}" x2="478" y2="${(88 + jawHalf).toFixed(1)}" stroke="#059669" stroke-width="2.4"/>
          <line x1="470" y1="${(88 - jawHalf).toFixed(1)}" x2="470" y2="${(88 + jawHalf).toFixed(1)}" stroke="#059669" stroke-width="1.8"/>

          <text x="64" y="150" text-anchor="middle" font-size="9.3" font-weight="700" fill="#d97706">Mặt Trời (D)</text>
          <text x="236" y="150" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Lỗ kim O</text>
          <text x="418" y="150" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Thước d = ${d.toFixed(1)} mm</text>

          ${st === 0 ? pillNote(96, 176, 328, 'Mở thước kẹp khớp đúng đường kính ảnh d = 18.6 mm', '#0284c7') : ''}
          ${st === 1 ? pillNote(96, 176, 328, 'Tam giác đồng dạng qua lỗ kim: D ÷ R = d ÷ L', '#0284c7') : ''}
          ${st === 2 ? pillNote(96, 176, 328, 'Đổi cùng đơn vị: L = 2000 mm • R = 150 × 10⁶ km', '#7c3aed') : ''}
          ${st === 3 ? pillNote(96, 176, 328, 'Khi d → 18.6 mm: tỉ số d ÷ L → 9.30 × 10⁻³', '#d97706') : ''}
          ${st === 4 ? `
            ${badgeStage4(104, 172, 312, 'Đường kính Mặt Trời: 1.395 ×10⁶ km')}
            ${pillNote(96, 206, 328, 'D = 150 × 10⁶ × (18.6 ÷ 2000) = 1.395 × 10⁶ km', '#059669')}
          ` : ''}
        `;
        const readoutHtml = st === 4
          ? `Khớp chính xác ảnh <code>d = 18.6 mm</code> với <code>L = 2.00 m</code>: <code>D = 1.50 × 10⁸ × (18.6 ÷ 2000) =</code> <b>1.395 ×10⁶ km</b>.`
          : `Ứng với độ mở thước kẹp <code>d = ${d.toFixed(1)} mm</code> trên màn cách lỗ kim <code>2000 mm</code>: giá trị quy đổi tương ứng là <code>${dCalc.toFixed(3)} × 10⁶ km</code>.`;
        return { valText: `d = ${d.toFixed(1)} mm`, svgBody, readoutHtml };
      }
    });
  };

})();
