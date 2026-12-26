/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v3.5 — PHÒNG THÍ NGHIỆM ẢO TƯƠNG TÁC CẤP ĐỘ 1 & 2
   16 Mô Hình Gốc (VIZ_REGISTRY: 101..108, 201..208)
   + 48 Mô Hình Biến Thể (VARIANT_VIZ_REGISTRY: 101-2..208-4)
   = 64 Phòng Thí Nghiệm Vật Lí SVG 5 Bước (320 Trạng Thái, Anti-Spoiler Stage 0)
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  /* ------------------------------------------------------------------------
     BỘ CÔNG CỤ DỰNG HÌNH VẬT LÍ SVG CHUẨN (viewBox="0 0 520 276")
     ------------------------------------------------------------------------ */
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
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + 17).toFixed(1)}" text-anchor="middle" font-size="11.2" font-weight="800" fill="#059669">${text}</text>
      </g>
    `;
  }

  function pillNote(x, y, w, text, color) {
    const col = color || '#0284c7';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="22" rx="6" fill="var(--card-alt)" stroke="${col}" stroke-width="1.3"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + 14.8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${col}">${text}</text>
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
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + 3.6).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="${c}">${label}</text>
      </g>
    `;
  }

  function dcSourceH(cx, y, label, labelDy) {
    const dy = typeof labelDy === 'number' ? labelDy : 21;
    return `
      <g>
        <line x1="${(cx - 5).toFixed(1)}" y1="${(y - 11).toFixed(1)}" x2="${(cx - 5).toFixed(1)}" y2="${(y + 11).toFixed(1)}" stroke="#dc2626" stroke-width="2.4"/>
        <line x1="${(cx + 5).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(cx + 5).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#0284c7" stroke-width="3.8"/>
        <text x="${(cx - 12).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#dc2626">+</text>
        <text x="${(cx + 13).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">−</text>
        ${label ? `<text x="${cx.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${label}</text>` : ''}
      </g>
    `;
  }

  function iecLamp(cx, cy, r, strokeCol, glowCol) {
    const rad = r || 12;
    const d = (rad * 0.7071).toFixed(1);
    const sc = strokeCol || '#d97706';
    return `
      <g>
        ${glowCol ? `<circle cx="${cx}" cy="${cy}" r="${rad + 4}" fill="${glowCol}" opacity="0.22"/>` : ''}
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="var(--card)" stroke="${sc}" stroke-width="2"/>
        <line x1="${(cx - Number(d)).toFixed(1)}" y1="${(cy - Number(d)).toFixed(1)}" x2="${(cx + Number(d)).toFixed(1)}" y2="${(cy + Number(d)).toFixed(1)}" stroke="${sc}" stroke-width="1.8"/>
        <line x1="${(cx - Number(d)).toFixed(1)}" y1="${(cy + Number(d)).toFixed(1)}" x2="${(cx + Number(d)).toFixed(1)}" y2="${(cy - Number(d)).toFixed(1)}" stroke="${sc}" stroke-width="1.8"/>
      </g>
    `;
  }

  function bFieldCross(cx, cy, r) {
    const rad = r || 7;
    const d = (rad * 0.56).toFixed(1);
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="rgba(2,132,199,0.45)" stroke-width="1.2"/>
        <line x1="${(cx - Number(d)).toFixed(1)}" y1="${(cy - Number(d)).toFixed(1)}" x2="${(cx + Number(d)).toFixed(1)}" y2="${(cy + Number(d)).toFixed(1)}" stroke="#0284c7" stroke-width="1.3"/>
        <line x1="${(cx + Number(d)).toFixed(1)}" y1="${(cy - Number(d)).toFixed(1)}" x2="${(cx - Number(d)).toFixed(1)}" y2="${(cy + Number(d)).toFixed(1)}" stroke="#0284c7" stroke-width="1.3"/>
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
        ${opts.extraControlsHtml || ''}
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
    if (typeof opts.bindExtra === 'function') {
      opts.bindExtra(mountEl, () => stage, update, slider);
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
     CHUYÊN ĐỀ 101 — ĐỒ THỊ CHUYỂN ĐỘNG & HAI XE GẶP NHAU (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_101_motion = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Hai xe xuất phát lúc <code>t = 0</code> trên tuyến <code>AB = 134 km</code> (Xe 1 từ A: <code>40 km/h</code> có nghỉ giữa đường; Xe 2 từ B: <code>30 km/h</code>). Kéo thanh trượt <code>t</code> để khảo sát!',
    '👣 <b>Bước 1/4 (Giai đoạn dừng nghỉ):</b> Từ <code>t = 1.0 h</code> đến <code>t = 1.5 h</code>, đồ thị Xe 1 nằm ngang tại <code>x₁ = 40 km</code> trong khi Xe 2 tiến về tọa độ <code>x₂ = 89 km</code>.',
    '🔎 <b>Bước 2/4 (Khoảng cách tại mốc 1.5 h):</b> Lúc <code>t = 1.5 h</code> hai xe còn cách nhau <code>Δx = 89 − 40 = 49 km</code> và bắt đầu khép kín với tổng tốc độ <code>70 km/h</code>.',
    '📐 <b>Bước 3/4 (Giao điểm trên đồ thị x–t):</b> Hai đường thẳng cắt nhau sau <code>Δt = 49 ÷ 70 = 0.7 h</code> tính từ lúc hết nghỉ (tức tại thời điểm <code>t = 2.2 h</code>).',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Giao điểm hai đồ thị xác định chính xác vị trí hai xe gặp nhau cách trạm <code>A</code> một khoảng <b>68 km</b>!'
  ];

  window.VIZ_REGISTRY.phys_101_motion = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời điểm khảo sát <code>t</code>:',
      min: 0, max: 2.8, step: 0.05, initVal: 0.6,
      stageValues: [0.6, 1.5, 1.5, 2.0, 2.2],
      render(t, st) {
        const x1 = t <= 1.0 ? 40 * t : (t <= 1.5 ? 40 : Math.min(134, 40 + 40 * (t - 1.5)));
        const x2 = Math.max(0, 134 - 30 * t);
        const rx = (x) => 56 + (x / 134) * 424;
        const gx = (tm) => 66 + (tm / 3.0) * 392;
        const gy = (xm) => 242 - (xm / 140) * 136;
        const c1x = rx(x1), c2x = rx(x2);

        let stageOverlay = '';
        if (st >= 1) {
          stageOverlay += `
            <rect x="${gx(1.0).toFixed(1)}" y="${gy(140).toFixed(1)}" width="${(gx(1.5) - gx(1.0)).toFixed(1)}" height="136" fill="rgba(245,158,11,0.13)"/>
            <text x="${((gx(1.0) + gx(1.5)) / 2).toFixed(1)}" y="118" text-anchor="middle" font-size="9.3" font-weight="700" fill="#d97706">Nghỉ 0.5h</text>
          `;
        }
        if (st >= 2) {
          stageOverlay += `
            <line x1="${gx(1.5).toFixed(1)}" y1="${gy(40).toFixed(1)}" x2="${gx(1.5).toFixed(1)}" y2="${gy(89).toFixed(1)}" stroke="#7c3aed" stroke-width="2.2" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
            <text x="${(gx(1.5) + 8).toFixed(1)}" y="${((gy(40) + gy(89)) / 2 + 3).toFixed(1)}" font-size="9.8" font-weight="800" fill="#7c3aed">Δx = 49 km</text>
          `;
        }
        if (st >= 3) {
          stageOverlay += `
            <line x1="${gx(2.2).toFixed(1)}" y1="${gy(68).toFixed(1)}" x2="${gx(2.2).toFixed(1)}" y2="242" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="${gx(2.2).toFixed(1)}" y="265" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">t = 2.2h</text>
          `;
        }
        if (st === 4) {
          stageOverlay += `
            <line x1="66" y1="${gy(68).toFixed(1)}" x2="${gx(2.2).toFixed(1)}" y2="${gy(68).toFixed(1)}" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
            <circle cx="${gx(2.2).toFixed(1)}" cy="${gy(68).toFixed(1)}" r="5.5" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
            ${badgeStage4(288, 94, 208, 'Gặp tại x = 68 km (t = 2.2 h)')}
          `;
        }

        const svgBody = `
          <rect x="18" y="10" width="484" height="62" rx="9" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="28" y="24" font-size="9.5" font-weight="800" fill="#0284c7">Trạm A (0 km)</text>
          <text x="492" y="24" text-anchor="end" font-size="9.5" font-weight="800" fill="#d97706">Trạm B (134 km)</text>
          <line x1="56" y1="50" x2="480" y2="50" stroke="var(--muted)" stroke-width="2.2" stroke-dasharray="6 4"/>
          <circle cx="56" cy="50" r="4.2" fill="#0284c7"/>
          <circle cx="480" cy="50" r="4.2" fill="#d97706"/>

          <rect x="${(c1x - 16).toFixed(1)}" y="30" width="32" height="14" rx="4" fill="#0284c7"/>
          <circle cx="${(c1x - 9).toFixed(1)}" cy="45" r="2.6" fill="#0f172a"/>
          <circle cx="${(c1x + 9).toFixed(1)}" cy="45" r="2.6" fill="#0f172a"/>
          <text x="${c1x.toFixed(1)}" y="40.2" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Xe 1</text>

          <rect x="${(c2x - 16).toFixed(1)}" y="51" width="32" height="14" rx="4" fill="#d97706"/>
          <circle cx="${(c2x - 9).toFixed(1)}" cy="66" r="2.6" fill="#0f172a"/>
          <circle cx="${(c2x + 9).toFixed(1)}" cy="66" r="2.6" fill="#0f172a"/>
          <text x="${c2x.toFixed(1)}" y="61.2" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Xe 2</text>

          <line x1="66" y1="98" x2="66" y2="242" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="66" y1="242" x2="472" y2="242" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="66" y="88" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">x (km)</text>
          <text x="504" y="245" text-anchor="end" font-size="9.6" font-weight="800" fill="var(--fg)">t (h)</text>

          ${[0, 40, 80, 134].map(yv => `
            <line x1="62" y1="${gy(yv).toFixed(1)}" x2="466" y2="${gy(yv).toFixed(1)}" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3 3"/>
            <text x="58" y="${(gy(yv) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${yv}</text>
          `).join('')}
          ${[0, 1.0, 1.5, 2.5, 3.0].map(tv => `
            <line x1="${gx(tv).toFixed(1)}" y1="242" x2="${gx(tv).toFixed(1)}" y2="246" stroke="var(--fg)" stroke-width="1.2"/>
            <text x="${gx(tv).toFixed(1)}" y="256" text-anchor="middle" font-size="9.2" fill="var(--muted)">${tv}</text>
          `).join('')}

          <polyline points="${gx(0).toFixed(1)},${gy(0).toFixed(1)} ${gx(1.0).toFixed(1)},${gy(40).toFixed(1)} ${gx(1.5).toFixed(1)},${gy(40).toFixed(1)} ${gx(2.8).toFixed(1)},${gy(92).toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="${gx(0).toFixed(1)}" y1="${gy(134).toFixed(1)}" x2="${gx(2.8).toFixed(1)}" y2="${gy(50).toFixed(1)}" stroke="#d97706" stroke-width="2.4"/>
          <text x="86" y="136" font-size="9.2" font-weight="800" fill="#d97706">Xe 2 (30 km/h)</text>
          <text x="114" y="233" font-size="9.2" font-weight="800" fill="#0284c7">Xe 1 (40 km/h)</text>

          ${stageOverlay}

          <line x1="${gx(t).toFixed(1)}" y1="102" x2="${gx(t).toFixed(1)}" y2="242" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(x1).toFixed(1)}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(x2).toFixed(1)}" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/>
        `;

        const distNow = Math.abs(x2 - x1).toFixed(1);
        const readoutHtml = st === 4
          ? `Tại <code>t = 2.20 h</code>: <code>x₁ = x₂ = 68.0 km</code> (cách trạm <code>A</code> đúng <b>68 km</b>).`
          : `Lúc <code>t = ${t.toFixed(2)} h</code>: tọa độ Xe 1 là <code>x₁ = ${x1.toFixed(1)} km</code>, tọa độ Xe 2 là <code>x₂ = ${x2.toFixed(1)} km</code> (cách nhau <code>|x₂ − x₁| = ${distNow} km</code>).`;

        return { valText: `${t.toFixed(2)} h`, svgBody, readoutHtml };
      }
    });
  };

  /* 101-2: Tốc độ trung bình kết hợp không gian & thời gian */
  window.VARIANT_STAGE_CAPTIONS['101-2'] = {
    title: 'Mô Hình Phân Đoạn Quãng Đường – Thời Gian & Tốc Độ Trung Bình',
    guide: 'Kéo thanh trượt tiến trình trên tuyến <code>MN</code> để so sánh thời gian xe đi nửa quãng đường đầu với hai nửa thời gian bằng nhau ở chặng sau trên đồ thị.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hành trình <code>MN</code> gồm nửa quãng đường đầu đi với <code>v₁ = 30 km/h</code> và nửa quãng đường sau chia thành hai nửa thời gian (<code>50 km/h</code> và <code>70 km/h</code>).',
      '👣 <b>Bước 1/4:</b> Xét riêng nửa quãng đường sau (chia đôi theo <i>thời gian</i>): diện tích hình chữ nhật tương đương trên đồ thị <code>v–t</code> cho <code>v₂₃ = (50 + 70) ÷ 2 = 60 km/h</code>.',
      '🔎 <b>Bước 2/4:</b> So sánh thời gian đi hai nửa quãng đường bằng nhau: đi ở <code>30 km/h</code> tốn thời gian gấp đôi đi ở <code>60 km/h</code> (<code>t₁ = 2 t₂</code>)!',
      '📐 <b>Bước 3/4:</b> Áp dụng công thức trung bình điều hòa cho hai nửa quãng đường bằng nhau có tốc độ <code>30 km/h</code> và <code>60 km/h</code>.',
      '🎯 <b>Bước 4/4:</b> Tốc độ trung bình trên toàn bộ quãng đường <code>MN</code> bằng <b>40 km/h</b> (nhỏ hơn trung bình cộng 50 km/h!).'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚗 Tiến trình xe chạy trên tuyến <code>MN</code>:',
      min: 0, max: 90, step: 5, initVal: 30,
      stageValues: [30, 65, 80, 90, 100],
      render(pct, st) {
        const p = st === 4 ? 100 : pct;
        const tFrac = (p / 100) * 3.0;
        let sCur = 0, vCur = 30;
        if (tFrac <= 2.0) { sCur = 30 * tFrac; vCur = 30; }
        else if (tFrac <= 2.5) { sCur = 60 + 50 * (tFrac - 2.0); vCur = 50; }
        else { sCur = 85 + 70 * (tFrac - 2.5); vCur = 70; }
        const carX = 48 + (sCur / 120) * 424;

        const svgBody = `
          <rect x="20" y="16" width="480" height="58" rx="9" fill="var(--card-alt)" stroke="var(--border)"/>
          <line x1="48" y1="50" x2="260" y2="50" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
          <line x1="260" y1="50" x2="348" y2="50" stroke="#d97706" stroke-width="5"/>
          <line x1="348" y1="50" x2="472" y2="50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
          <text x="154" y="33" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">Nửa đầu S/2 (v₁ = 30 km/h)</text>
          <text x="366" y="33" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">Nửa sau S/2: τ đầu 50 • τ cuối 70</text>
          <circle cx="${carX.toFixed(1)}" cy="50" r="7" fill="#059669" stroke="#ffffff" stroke-width="2"/>
          <text x="48" y="68" font-size="9.3" font-weight="700" fill="var(--fg)">M</text>
          <text x="260" y="68" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--muted)">Giữa S/2</text>
          <text x="472" y="68" text-anchor="end" font-size="9.3" font-weight="700" fill="var(--fg)">N</text>

          <line x1="64" y1="98" x2="64" y2="238" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="64" y1="238" x2="484" y2="238" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="60" y="90" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">v (km/h)</text>
          <text x="486" y="254" text-anchor="end" font-size="9.6" font-weight="800" fill="var(--fg)">Trục thời gian t</text>

          ${[30, 50, 70].map(vv => `
            <line x1="60" y1="${(238 - vv * 1.7).toFixed(1)}" x2="64" y2="${(238 - vv * 1.7).toFixed(1)}" stroke="var(--fg)" stroke-width="1.1"/>
            <text x="56" y="${(238 - vv * 1.7 + 3.4).toFixed(1)}" text-anchor="end" font-size="9.1" fill="var(--muted)">${vv}</text>
          `).join('')}

          <rect x="64" y="${(238 - 30 * 1.7).toFixed(1)}" width="248" height="${(30 * 1.7).toFixed(1)}" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="188" y="212" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">v₁ = 30 km/h (chiếm 2/3 tổng t)</text>

          <rect x="312" y="${(238 - 50 * 1.7).toFixed(1)}" width="62" height="${(50 * 1.7).toFixed(1)}" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="1.8"/>
          <text x="343" y="182" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">50</text>
          <rect x="374" y="${(238 - 70 * 1.7).toFixed(1)}" width="62" height="${(70 * 1.7).toFixed(1)}" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.8"/>
          <text x="405" y="156" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">70</text>

          ${st >= 1 ? `
            <line x1="312" y1="${(238 - 60 * 1.7).toFixed(1)}" x2="436" y2="${(238 - 60 * 1.7).toFixed(1)}" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>
            <text x="374" y="${(238 - 60 * 1.7 - 7).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">v₂₃ = 60 km/h</text>
          ` : ''}
          ${st >= 2 && st < 4 ? pillNote(76, 100, 224, 'Cùng diện tích S/2 ⇒ t₁ = 2 × t₂', '#0284c7') : ''}
          ${st === 3 ? pillNote(76, 128, 224, 'v(TB) = (2 × 30 × 60) ÷ (30 + 60)', '#7c3aed') : ''}
          ${st === 4 ? `
            <line x1="64" y1="${(238 - 40 * 1.7).toFixed(1)}" x2="436" y2="${(238 - 40 * 1.7).toFixed(1)}" stroke="#10b981" stroke-width="2.4" stroke-dasharray="6 3"/>
            <text x="442" y="${(238 - 40 * 1.7 + 3.5).toFixed(1)}" font-size="9.3" font-weight="800" fill="#059669">40</text>
            ${badgeStage4(76, 102, 224, 'Tốc độ TB: 40 km/h')}
            ${pillNote(76, 134, 224, 'TB điều hòa của 30 & 60 km/h', '#0284c7')}
          ` : ''}
        `;

        const readoutHtml = st === 4
          ? `Hoàn tất 100% tuyến <code>MN</code>: diện tích tổng chia tổng thời gian cho chính xác <b>40 km/h</b>.`
          : `Đang ở <code>${p}%</code> thời gian hành trình: tốc độ tức thời hiện tại là <code>v = ${vCur} km/h</code> (đã đi được <code>${(sCur / 1.2).toFixed(1)}%</code> quãng đường).`;
        return { valText: `${p}% thời gian`, svgBody, readoutHtml };
      }
    });
  };

  /* 101-3: Đoàn tàu vượt người đi bộ và qua cầu */
  window.VARIANT_STAGE_CAPTIONS['101-3'] = {
    title: 'Mô Hình Đoàn Tàu Vượt Người Đi Bộ Ngược Chiều & Qua Cầu Thép',
    guide: 'Kéo thanh trượt tốc độ giả định <code>v</code> của đoàn tàu để tìm điểm giao khớp khít giữa chiều dài tàu tính từ phép vượt người đi bộ và phép qua cầu thép.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thử điều chỉnh tốc độ giả định <code>v</code> của đoàn tàu để đối chiếu chiều dài tàu tính từ phép đo vượt người đi bộ (<code>8 s</code>) và phép đo qua cầu (<code>328 m</code> trong <code>25 s</code>).',
      '👣 <b>Bước 1/4:</b> Đổi tốc độ người đi bộ ngược chiều <code>v₀ = 5.4 km/h = 1.5 m/s</code> ⇒ Chiều dài tàu theo dữ kiện 1 là <code>L₁ = 8(v + 1.5)</code>.',
      '🔎 <b>Bước 2/4:</b> Khi qua cầu dài <code>328 m</code> trong <code>25 s</code>, đầu tàu đi quãng đường <code>L + 328 = 25v</code> ⇒ <code>L₂ = 25v − 328</code>.',
      '📐 <b>Bước 3/4:</b> Cân bằng hai biểu thức chiều dài <code>8v + 12 = 25v − 328 ⇒ 17v = 340 ⇒ v = 20 m/s</code>.',
      '🎯 <b>Bước 4/4:</b> Tại <code>v = 20 m/s</code>, hai phép đo khớp khít tuyệt đối cho chiều dài đoàn tàu <b>L = 172 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚆 Thử tốc độ đoàn tàu <code>v</code>:',
      min: 14, max: 24, step: 0.5, initVal: 16,
      stageValues: [16, 17, 18.5, 19.5, 20],
      render(v, st) {
        const L1 = 8 * (v + 1.5);
        const L2 = 25 * v - 328;
        const w1 = clamp(L1 * 0.9, 30, 210);
        const w2 = clamp(L2 * 0.45, 26, 120);

        const svgBody = `
          <rect x="18" y="16" width="484" height="106" rx="9" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="30" y="35" font-size="10.1" font-weight="800" fill="#0284c7">Thí nghiệm 1: Vượt người đi ngược chiều (t₁ = 8 s, v₀ = 1.5 m/s)</text>
          <line x1="30" y1="92" x2="488" y2="92" stroke="var(--muted)" stroke-width="2"/>
          <rect x="74" y="58" width="${w1.toFixed(1)}" height="26" rx="5" fill="#0284c7"/>
          <circle cx="90" cy="88" r="3.6" fill="#0f172a"/>
          <circle cx="${(58 + w1).toFixed(1)}" cy="88" r="3.6" fill="#0f172a"/>
          <text x="${(74 + w1 / 2).toFixed(1)}" y="75" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">Tàu L₁ = ${L1.toFixed(0)} m (v →)</text>
          <circle cx="${(96 + w1).toFixed(1)}" cy="68" r="5" fill="#d97706"/>
          <line x1="${(96 + w1).toFixed(1)}" y1="73" x2="${(96 + w1).toFixed(1)}" y2="91" stroke="#d97706" stroke-width="2.2"/>
          <text x="${(112 + w1).toFixed(1)}" y="75" font-size="9.5" font-weight="700" fill="#d97706">← Người (1.5 m/s)</text>
          ${st >= 1 ? `<text x="30" y="113" font-size="9.5" font-weight="700" fill="#0284c7">Công thức 1: L₁ = (v + 1.5) × 8 = ${L1.toFixed(1)} m</text>` : ''}

          <rect x="18" y="132" width="484" height="128" rx="9" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="30" y="152" font-size="10.1" font-weight="800" fill="#059669">TN 2: Qua cầu 328 m (t₂ = 25 s)</text>
          <line x1="30" y1="216" x2="488" y2="216" stroke="var(--muted)" stroke-width="2"/>
          <rect x="150" y="206" width="180" height="10" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="1.6"/>
          <path d="M 150 206 L 172 188 L 195 206 L 218 188 L 240 206 L 262 188 L 285 206 L 308 188 L 330 206" fill="none" stroke="#d97706" stroke-width="1.4"/>
          <text x="240" y="232" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Cầu thép 328 m</text>
          <rect x="330" y="182" width="${w2.toFixed(1)}" height="24" rx="4" fill="#059669"/>
          <circle cx="340" cy="210" r="3.4" fill="#0f172a"/>
          <circle cx="${(320 + w2).toFixed(1)}" cy="210" r="3.4" fill="#0f172a"/>
          <text x="${(330 + w2 / 2).toFixed(1)}" y="198" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">L₂=${L2.toFixed(0)}m</text>

          ${st >= 2 ? `<text x="30" y="251" font-size="9.5" font-weight="700" fill="#059669">Công thức 2: L₂ = 25v − 328 = ${L2.toFixed(1)} m (Độ lệch |L₁ − L₂| = ${Math.abs(L1 - L2).toFixed(1)} m)</text>` : ''}
          ${st === 3 ? pillNote(280, 140, 212, '17v = 340 ⇒ v tiến tới 20 m/s', '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(274, 138, 218, 'Khớp v = 20 m/s ⇒ L = 172 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>v = 20.0 m/s</code>: hai biểu thức hội tụ <code>L₁ = L₂ = 172 m</code> (độ lệch bằng <code>0</code>)!`
          : `Với tốc độ thử <code>v = ${v.toFixed(1)} m/s</code>: phép đo 1 cho <code>L₁ = ${L1.toFixed(1)} m</code>, phép đo 2 cho <code>L₂ = ${L2.toFixed(1)} m</code> (lệch nhau <code>${Math.abs(L1 - L2).toFixed(1)} m</code>).`;
        return { valText: `${v.toFixed(1)} m/s`, svgBody, readoutHtml };
      }
    });
  };

  /* 101-4: Drone bay con thoi và đáp sớm 15 phút */
  window.VARIANT_STAGE_CAPTIONS['101-4'] = {
    title: 'Đồ Thị Không – Thời Gian Drone Bay Con Thoi & Mốc Hạ Cánh Sớm',
    guide: 'Kéo thanh trượt thời gian <code>t</code> để theo dõi đường bay dích dắc con thoi của drone giữa hai xe đang khép kín khoảng cách cho tới mốc hạ cánh sớm.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Xe tải (<code>28 km/h</code> từ P) và xe khách (<code>36 km/h</code> từ Q, cách <code>96 km</code>) tiến lại gần nhau; drone bay con thoi ở tốc độ không đổi <code>u = 60 km/h</code>.',
      '👣 <b>Bước 1/4:</b> Drone chạm xe khách lần đầu tại <code>t = 1.00 h</code> (<code>x = 60 km</code>) rồi lập tức quay đầu bay ngược về phía xe tải.',
      '🔎 <b>Bước 2/4:</b> Hai xe gặp nhau tại thời điểm <code>T = 96 ÷ (28 + 36) = 1.50 giờ</code> (quỹ đạo con thoi lý thuyết gấp khúc liên tiếp hội tụ về <code>x = 42 km</code>).',
      '📐 <b>Bước 3/4:</b> Vạch ngắt sạc pin sớm <code>15 phút = 0.25 giờ</code> khóa thời gian bay thực tế của drone ở <code>t<sub>bay</sub> = 1.50 − 0.25 = 1.25 giờ</code>!',
      '🎯 <b>Bước 4/4:</b> Quãng đường drone tự bay bằng tích tốc độ không đổi với thời gian thực bay: <code>60 × 1.25</code> = <b>75 km</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🛸 Thời gian trôi qua <code>t</code>:',
      min: 0, max: 1.5, step: 0.05, initVal: 0.5,
      stageValues: [0.5, 1.0, 1.5, 1.25, 1.25],
      render(t, st) {
        const rx = (xm) => 56 + (xm / 96) * 416;
        const gx = (tm) => 68 + (tm / 1.6) * 412;
        const gy = (xm) => 242 - (xm / 100) * 156;
        const xTruck = 28 * t;
        const xBus = 96 - 36 * t;
        const tFly = Math.min(t, 1.25);
        let xDrone = 0;
        if (t <= 1.0) xDrone = 60 * t;
        else if (t <= 1.25) xDrone = 60 - 60 * (t - 1.0);
        else xDrone = 45;
        const droneRoadX = t <= 1.25 ? rx(xDrone) : rx(xTruck);
        const droneDirRight = t <= 1.0;

        // Multi-bounce shuttle points if continuing past 1.25h to T=1.50h:
        // Leg 1: (0,0) -> (1.00, 60) [hits Bus]
        // Leg 2: (1.00, 60) -> (15/11 = 1.3636, 420/11 = 38.18) [hits Truck], cut at (1.25, 45)
        // Leg 3: (1.3636, 38.18) -> (1.4658, 44.31) [hits Bus]
        // Leg 4: (1.4658, 44.31) -> (1.50, 42.0) [converges]
        const tB2 = 15 / 11, xB2 = 28 * tB2;
        const tB3 = (96 - xB2 + 60 * tB2) / 96, xB3 = 96 - 36 * tB3;

        const svgBody = `
          <rect x="18" y="10" width="484" height="54" rx="9" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="26" y="23" font-size="9.3" font-weight="800" fill="#0284c7">P (0 km)</text>
          <text x="494" y="23" text-anchor="end" font-size="9.3" font-weight="800" fill="#d97706">Q (96 km)</text>
          <line x1="56" y1="50" x2="472" y2="50" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 3"/>

          <rect x="${(rx(xTruck) - 30).toFixed(1)}" y="39" width="30" height="12" rx="3" fill="#0284c7"/>
          <circle cx="${(rx(xTruck) - 23).toFixed(1)}" cy="53" r="2.4" fill="#0f172a"/>
          <circle cx="${(rx(xTruck) - 7).toFixed(1)}" cy="53" r="2.4" fill="#0f172a"/>
          <text x="${(rx(xTruck) - 15).toFixed(1)}" y="48" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Tải</text>

          <rect x="${rx(xBus).toFixed(1)}" y="39" width="32" height="12" rx="3" fill="#d97706"/>
          <circle cx="${(rx(xBus) + 7).toFixed(1)}" cy="53" r="2.4" fill="#0f172a"/>
          <circle cx="${(rx(xBus) + 25).toFixed(1)}" cy="53" r="2.4" fill="#0f172a"/>
          <text x="${(rx(xBus) + 16).toFixed(1)}" y="48" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Khách</text>

          <g>
            <line x1="${(droneRoadX - 11).toFixed(1)}" y1="26" x2="${(droneRoadX + 11).toFixed(1)}" y2="26" stroke="#7c3aed" stroke-width="2"/>
            <line x1="${(droneRoadX - 14).toFixed(1)}" y1="22" x2="${(droneRoadX - 6).toFixed(1)}" y2="22" stroke="#7c3aed" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="${(droneRoadX + 6).toFixed(1)}" y1="22" x2="${(droneRoadX + 14).toFixed(1)}" y2="22" stroke="#7c3aed" stroke-width="2.2" stroke-linecap="round"/>
            <ellipse cx="${droneRoadX.toFixed(1)}" cy="27" rx="6" ry="3.4" fill="#7c3aed"/>
            ${t <= 1.25 ? `<line x1="${(droneRoadX + (droneDirRight ? 8 : -8)).toFixed(1)}" y1="27" x2="${(droneRoadX + (droneDirRight ? 21 : -21)).toFixed(1)}" y2="27" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-violet)"/>` : ''}
          </g>

          <line x1="68" y1="76" x2="68" y2="242" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="68" y1="242" x2="492" y2="242" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="20" y="84" font-size="9.5" font-weight="800" fill="var(--fg)">x (km)</text>
          <text x="498" y="258" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--fg)">t (h)</text>

          ${[0, 42, 60, 96].map(yv => `
            <line x1="64" y1="${gy(yv).toFixed(1)}" x2="484" y2="${gy(yv).toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>
            <text x="60" y="${(gy(yv) + 3.4).toFixed(1)}" text-anchor="end" font-size="9.1" fill="var(--muted)">${yv}</text>
          `).join('')}
          ${[0, 0.5, 1.0, 1.25, 1.5].map(tv => `
            <text x="${gx(tv).toFixed(1)}" y="257" text-anchor="middle" font-size="9.1" fill="var(--muted)">${tv}</text>
          `).join('')}

          <line x1="${gx(0).toFixed(1)}" y1="${gy(0).toFixed(1)}" x2="${gx(1.5).toFixed(1)}" y2="${gy(42).toFixed(1)}" stroke="#0284c7" stroke-width="2.3"/>
          <text x="150" y="224" font-size="9.4" font-weight="800" fill="#0284c7">Xe tải (28 km/h)</text>
          <line x1="${gx(0).toFixed(1)}" y1="${gy(96).toFixed(1)}" x2="${gx(1.5).toFixed(1)}" y2="${gy(42).toFixed(1)}" stroke="#d97706" stroke-width="2.3"/>
          <text x="152" y="114" font-size="9.4" font-weight="800" fill="#d97706">Xe khách (36 km/h)</text>

          <polyline points="${gx(1.25).toFixed(1)},${gy(45).toFixed(1)} ${gx(tB2).toFixed(1)},${gy(xB2).toFixed(1)} ${gx(tB3).toFixed(1)},${gy(xB3).toFixed(1)} ${gx(1.5).toFixed(1)},${gy(42).toFixed(1)}" fill="none" stroke="rgba(124,58,237,0.45)" stroke-width="1.7" stroke-dasharray="3 3"/>
          <polyline points="${gx(0).toFixed(1)},${gy(0).toFixed(1)} ${gx(1.0).toFixed(1)},${gy(60).toFixed(1)} ${gx(1.25).toFixed(1)},${gy(45).toFixed(1)}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
          <line x1="${gx(0.45).toFixed(1)}" y1="${gy(27).toFixed(1)}" x2="${gx(0.58).toFixed(1)}" y2="${gy(34.8).toFixed(1)}" stroke="#7c3aed" stroke-width="2.1" marker-end="url(#arr-violet)"/>
          <line x1="${gx(1.08).toFixed(1)}" y1="${gy(55.2).toFixed(1)}" x2="${gx(1.19).toFixed(1)}" y2="${gy(48.6).toFixed(1)}" stroke="#7c3aed" stroke-width="2.1" marker-end="url(#arr-violet)"/>
          <circle cx="${gx(1.0).toFixed(1)}" cy="${gy(60).toFixed(1)}" r="3.8" fill="#7c3aed"/>

          ${st >= 1 && st < 4 ? `<text x="${(gx(1.0) - 8).toFixed(1)}" y="${(gy(60) - 8).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="800" fill="#7c3aed">Quay đầu (1.0h; 60km)</text>` : ''}
          ${st >= 2 ? `
            <line x1="${gx(1.5).toFixed(1)}" y1="78" x2="${gx(1.5).toFixed(1)}" y2="242" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="${(gx(1.5) - 6).toFixed(1)}" y="92" text-anchor="end" font-size="9.2" font-weight="800" fill="#d97706">2 xe gặp: T = 1.50 h</text>
          ` : ''}
          ${st >= 3 ? `
            <rect x="${gx(1.25).toFixed(1)}" y="78" width="${(gx(1.5) - gx(1.25)).toFixed(1)}" height="164" fill="rgba(220,38,38,0.12)"/>
            <line x1="${gx(1.25).toFixed(1)}" y1="78" x2="${gx(1.25).toFixed(1)}" y2="242" stroke="#dc2626" stroke-width="1.8"/>
            <text x="${(gx(1.25) - 6).toFixed(1)}" y="110" text-anchor="end" font-size="9.2" font-weight="800" fill="#dc2626">Ngắt bay: 1.25 h (−15p)</text>
          ` : ''}
          ${st === 4 ? badgeStage4(82, 74, 218, 'S = 60 × 1.25 = 75 km') : ''}

          <line x1="${gx(t).toFixed(1)}" y1="78" x2="${gx(t).toFixed(1)}" y2="242" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2 2"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(xTruck).toFixed(1)}" r="4" fill="#0284c7"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(xBus).toFixed(1)}" r="4" fill="#d97706"/>
          <circle cx="${gx(tFly).toFixed(1)}" cy="${gy(xDrone).toFixed(1)}" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/>
        `;

        const sFly = (60 * tFly).toFixed(1);
        const readoutHtml = st === 4
          ? `Drone tự bay suốt <code>t<sub>bay</sub> = 1.50 − 0.25 = 1.25 h</code> với tốc độ <code>60 km/h</code> ⇒ Tổng quãng đường <b>75 km</b>.`
          : `Tại <code>t = ${t.toFixed(2)} h</code>: hai xe còn cách nhau <code>${Math.max(0, xBus - xTruck).toFixed(1)} km</code>; thời gian drone đang tự bay tính tới mốc này là <code>${tFly.toFixed(2)} h</code> (${t > 1.25 ? 'đã ngắt sạc pin' : `quãng đường tạm tính <code>${sFly} km</code>`}).`;
        return { valText: `${t.toFixed(2)} h`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 102 — ĐÒN BẨY, KHỐI LƯỢNG RIÊNG & ARCHIMEDES (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_102_archimedes = [
    '🖼️ <b>Bước 0/4 (Cân thủy tĩnh):</b> Khối hợp kim nặng <code>P = 13.5 N</code> treo dưới lực kế đang được hạ dần vào bình nước (<code>D₀ = 1000 kg/m³</code>). Kéo thanh trượt độ ngập!',
    '👣 <b>Bước 1/4 (Nhúng chìm 100%):</b> Khi ngập hoàn toàn, lực kế giảm xuống còn <code>F = 8.5 N</code> ⇒ Lực đẩy Archimedes <code>F<sub>A</sub> = 13.5 − 8.5 = 5.0 N</code>.',
    '🔎 <b>Bước 2/4 (Thể tích nước dâng):</b> Từ <code>F<sub>A</sub> = d₀ V</code> với <code>d₀ = 10000 N/m³</code>, suy ra thể tích khối hợp kim <code>V = 500 cm³ = 5 × 10⁻⁴ m³</code>.',
    '📐 <b>Bước 3/4 (Lập tỉ số bất biến):</b> Khối lượng vật <code>m = 1.35 kg</code>, hoặc dùng tỉ số trực tiếp <code>D ÷ D₀ = P ÷ F<sub>A</sub> = 13.5 ÷ 5.0 = 2.7</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Huy hiệu kết quả trên bảng đo xác nhận khối lượng riêng hợp kim từ <code>D = D₀·(P ÷ F<sub>A</sub>)</code> là <b>D = 2700 kg/m³</b> (nhôm)!'
  ];

  window.VIZ_REGISTRY.phys_102_archimedes = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '💧 Phần trăm thể tích vật ngập trong nước:',
      min: 0, max: 100, step: 5, initVal: 40,
      stageValues: [40, 100, 100, 100, 100],
      render(pct, st) {
        const frac = pct / 100;
        const FA = 5.0 * frac;
        const Fread = 13.5 - FA;
        const blockY = 128 + frac * 44;
        const waterTop = 166 - frac * 14;
        const springEnd = 74 + (Fread / 13.5) * 26;

        const svgBody = `
          <line x1="120" y1="18" x2="220" y2="18" stroke="var(--fg)" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="150" y="22" width="40" height="86" rx="6" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.6"/>
          ${[34, 48, 62, 76, 90].map(ty => `<line x1="152" y1="${ty}" x2="158" y2="${ty}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}
          <path d="${springPath(170, 26, springEnd, 6, 8)}" fill="none" stroke="#0284c7" stroke-width="2"/>
          <line x1="170" y1="${springEnd.toFixed(1)}" x2="170" y2="${blockY.toFixed(1)}" stroke="var(--fg)" stroke-width="1.8"/>
          <text x="198" y="64" font-size="10.2" font-weight="800" fill="#0284c7">F = ${Fread.toFixed(2)} N</text>

          <rect x="108" y="${waterTop.toFixed(1)}" width="124" height="${(252 - waterTop).toFixed(1)}" rx="3" fill="rgba(14,165,233,0.24)"/>
          <line x1="108" y1="${waterTop.toFixed(1)}" x2="232" y2="${waterTop.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>
          <path d="M 106 130 L 106 248 Q 106 254 112 254 L 228 254 Q 234 254 234 248 L 234 156 L 250 165" fill="none" stroke="var(--fg)" stroke-width="2.1" stroke-linecap="round"/>
          ${[150, 174, 198, 222].map(gy => `<line x1="226" y1="${gy}" x2="234" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}

          <rect x="144" y="${blockY.toFixed(1)}" width="52" height="40" rx="5" fill="#64748b" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="170" y="${(blockY + 24).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">Hợp kim</text>

          <line x1="170" y1="${(blockY + 40).toFixed(1)}" x2="170" y2="${(blockY + 72).toFixed(1)}" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
          <text x="178" y="${(blockY + 68).toFixed(1)}" font-size="9.6" font-weight="800" fill="#dc2626">P = 13.5 N</text>
          ${FA > 0.1 ? `
            <line x1="126" y1="${(blockY + 34).toFixed(1)}" x2="126" y2="${(blockY + 34 - FA * 6).toFixed(1)}" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>
            <text x="98" y="${(blockY + 24 - FA * 3).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="800" fill="#059669">Fₐ=${FA.toFixed(1)}N</text>
          ` : ''}

          <rect x="272" y="28" width="228" height="224" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="288" y="52" font-size="10.8" font-weight="800" fill="var(--fg)">Bảng Đo Thủy Tĩnh Trực Tuyến</text>
          <text x="288" y="78" font-size="10" fill="var(--fg)">• Trọng lượng không khí: P = 13.50 N</text>
          <text x="288" y="100" font-size="10" fill="#0284c7" font-weight="700">• Số chỉ lực kế hiện tại: F = ${Fread.toFixed(2)} N</text>
          <text x="288" y="122" font-size="10" fill="#059669" font-weight="700">• Lực đẩy nước nâng: Fₐ = ${FA.toFixed(2)} N</text>
          ${st >= 2 ? `<text x="288" y="150" font-size="10" font-weight="700" fill="#7c3aed">• Thể tích vật: V = 5.0 ÷ 10000 = 500 cm³</text>` : ''}
          ${st >= 3 ? `<text x="288" y="174" font-size="10" font-weight="700" fill="#d97706">• Khối lượng: m = 1.35 kg (P/Fₐ = 2.7)</text>` : ''}
          ${st === 4 ? badgeStage4(286, 206, 200, 'D = 2700 kg/m³') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi ngập <code>100%</code>: <code>F<sub>A</sub> = 5.0 N</code>, <code>V = 500 cm³</code> ⇒ Khối lượng riêng hợp kim <b>D = 2700 kg/m³</b>.`
          : `Đang nhúng ngập <code>${pct}%</code> thể tích vật: lực kế chỉ <code>F = ${Fread.toFixed(2)} N</code>, lực đẩy Archimedes hiện tại <code>F<sub>A</sub> = ${FA.toFixed(2)} N</code>.`;
        return { valText: `${pct}%`, svgBody, readoutHtml };
      }
    });
  };

  /* 102-2: Khối gỗ nổi giữa hai lớp Nước – Dầu */
  window.VARIANT_STAGE_CAPTIONS['102-2'] = {
    title: 'Khối Gỗ Lập Phương Cân Bằng Giữa Hai Lớp Chất Lỏng Nước – Dầu',
    guide: 'Kéo thanh trượt độ sâu ngập trong nước <code>h</code> của khối lập phương gỗ tại mặt phân cách dầu – nước để quan sát hai lực đẩy thành phần cân bằng với trọng lực.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thử độ sâu ngập trong nước <code>h</code> của khối gỗ cạnh <code>a = 10 cm</code> (<code>D = 850 kg/m³</code>) nằm giữa lớp dầu (<code>750</code>) và lớp nước (<code>1000 kg/m³</code>).',
      '👣 <b>Bước 1/4:</b> Vì lớp dầu dày <code>12 cm &gt; 10 cm</code>, phần khối gỗ cao <code>(10 − h)</code> nằm hoàn toàn trong dầu, chịu thêm lực đẩy <code>F<sub>A,dầu</sub></code>!',
      '🔎 <b>Bước 2/4:</b> Quan sát hai mũi tên lực đẩy trên mặt phân cách dầu – nước để lập cân bằng <code>F<sub>A,nước</sub> + F<sub>A,dầu</sub> = P ⇔ 1000h + 750(10 − h) = 850 × 10</code>.',
      '📐 <b>Bước 3/4:</b> Đối chiếu bảng cân bằng lực bên phải khi rút gọn đại số <code>(1000 − 750)h = 8500 − 7500 ⇒ 250h = 1000</code> (tỉ lệ ngập Nước : Dầu là <code>2 : 3</code>).',
      '🎯 <b>Bước 4/4:</b> Khi mũi tên hợp lực trên khối gỗ triệt tiêu về <code>0 N</code>, vạch mặt phân cách chốt chiều cao phần gỗ ngập trong nước là <b>h = 4 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Thử chiều cao ngập trong nước <code>h</code>:',
      min: 0, max: 10, step: 0.5, initVal: 6.5,
      stageValues: [6.5, 6.0, 5.0, 4.5, 4.0],
      render(h, st) {
        const intY = 166;
        const scale = 7.4; // px per cm
        const oilTop = intY - 12 * scale; // 77.2
        const cubeBottom = intY + h * scale;
        const cubeTop = cubeBottom - 10 * scale;
        const FA1 = (h / 10) * 10.0;
        const FA2 = ((10 - h) / 10) * 7.5;
        const Ftot = FA1 + FA2;
        const diff = Ftot - 8.5;

        const svgBody = `
          <rect x="66" y="${oilTop.toFixed(1)}" width="180" height="${(intY - oilTop).toFixed(1)}" fill="rgba(245,158,11,0.23)"/>
          <rect x="66" y="${intY}" width="180" height="${(254 - intY)}" fill="rgba(2,132,199,0.26)"/>
          <path d="M 60 36 L 64 36 L 64 250 Q 64 256 70 256 L 240 256 Q 246 256 246 250 L 246 36 L 250 36" fill="none" stroke="var(--fg)" stroke-width="2.1" stroke-linecap="round"/>
          ${[66, 96, 126, 156, 186, 216].map(gy => `<line x1="64" y1="${gy}" x2="72" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}
          <line x1="66" y1="${oilTop.toFixed(1)}" x2="246" y2="${oilTop.toFixed(1)}" stroke="#d97706" stroke-width="1.8"/>
          <line x1="66" y1="${intY}" x2="246" y2="${intY}" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="156" y="${(oilTop - 8).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">Lớp dầu 12 cm (750 kg/m³)</text>
          <text x="76" y="246" font-size="9.5" font-weight="800" fill="#0284c7">Nước (1000 kg/m³)</text>

          <rect x="122" y="${cubeTop.toFixed(1)}" width="75" height="74" rx="4" fill="rgba(180,83,9,0.68)" stroke="var(--fg)" stroke-width="2"/>
          <line x1="126" y1="${(cubeTop + 36).toFixed(1)}" x2="193" y2="${(cubeTop + 36).toFixed(1)}" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
          <line x1="126" y1="${(cubeTop + 50).toFixed(1)}" x2="193" y2="${(cubeTop + 50).toFixed(1)}" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
          <line x1="210" y1="${(cubeBottom - 4).toFixed(1)}" x2="210" y2="${(cubeTop + 10).toFixed(1)}" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
          <line x1="108" y1="${(cubeTop + 18).toFixed(1)}" x2="108" y2="${(cubeBottom - 2).toFixed(1)}" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
          <text x="159.5" y="${(cubeTop + 25).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Gỗ 10 cm</text>
          <text x="159.5" y="${(cubeBottom - 8).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#ffffff">h = ${h.toFixed(1)} cm</text>

          <rect x="272" y="34" width="228" height="222" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="288" y="58" font-size="10.6" font-weight="800" fill="var(--fg)">Cân Bằng Lực Trên Khối Gỗ (1 dm³)</text>
          <text x="288" y="84" font-size="9.8" fill="#dc2626" font-weight="700">• Trọng lượng gỗ: P = 8.50 N (↓)</text>
          <text x="288" y="106" font-size="9.8" fill="#0284c7" font-weight="700">• Nước đẩy (${h.toFixed(1)} cm): Fₐ₁ = ${FA1.toFixed(3)} N (↑)</text>
          <text x="288" y="128" font-size="9.8" fill="#d97706" font-weight="700">• Dầu đẩy (${(10 - h).toFixed(1)} cm): Fₐ₂ = ${FA2.toFixed(3)} N (↑)</text>
          <text x="288" y="152" font-size="10" fill="var(--fg)" font-weight="800">• Hợp lực nâng − P: ${(diff >= 0 ? '+' : '') + diff.toFixed(3)} N</text>
          ${st >= 2 ? `<text x="288" y="178" font-size="9.6" font-weight="700" fill="#7c3aed">PT: 1000h + 750(10 − h) = 8500</text>` : ''}
          ${st >= 3 ? `<text x="288" y="198" font-size="9.6" font-weight="700" fill="#059669">⇒ 250h = 1000 (Tỉ lệ Nước:Dầu = 2:3)</text>` : ''}
          ${st === 4 ? badgeStage4(288, 214, 196, 'Cân bằng tại h = 4 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>h = 4.0 cm</code>: <code>F<sub>A1</sub> (4.00 N) + F<sub>A2</sub> (4.50 N) = 8.50 N = P</code> ⇒ Khối gỗ cân bằng tại <b>h = 4 cm</b>!`
          : `Thử <code>h = ${h.toFixed(1)} cm</code>: tổng lực đẩy <code>F<sub>A1</sub> + F<sub>A2</sub> = ${Ftot.toFixed(3)} N</code> so với <code>P = 8.50 N</code> (${Math.abs(diff) < 0.01 ? 'đã cân bằng' : (diff > 0 ? 'lực đẩy lớn hơn, gỗ bị đẩy trồi lên' : 'trọng lực lớn hơn, gỗ còn chìm xuống')}).`;
        return { valText: `${h.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 102-3: Đòn bẩy hai quả cầu nhúng trong nước */
  window.VARIANT_STAGE_CAPTIONS['102-3'] = {
    title: 'Đòn Bẩy Cân Bằng Hai Quả Cầu Sắt Và Nhôm Nhúng Chìm Trong Nước',
    guide: 'Kéo thanh trượt dịch chuyển vị trí điểm tựa <code>OA</code> dọc đòn bẩy để tìm trạng thái cân bằng mô-men giữa quả cầu sắt và quả cầu nhôm cùng ngập trong nước.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thanh đòn bẩy <code>AB = 55 cm</code> treo cầu sắt (<code>1.56 kg</code>) ở A và cầu nhôm (<code>0.81 kg</code>) ở B cùng ngập trong nước. Kéo thử vị trí điểm tựa <code>OA</code>!',
      '👣 <b>Bước 1/4:</b> Cầu sắt thể tích <code>200 cm³</code> chịu lực đẩy <code>2.0 N</code> ⇒ Lực căng dây tại A là <code>T₁ = 15.6 − 2.0 = 13.6 N</code>.',
      '🔎 <b>Bước 2/4:</b> Cầu nhôm thể tích <code>300 cm³</code> chịu lực đẩy <code>3.0 N</code> ⇒ Lực căng dây tại B là <code>T₂ = 8.1 − 3.0 = 5.1 N</code>.',
      '📐 <b>Bước 3/4:</b> Tỉ số lực căng <code>T₁ : T₂ = 13.6 : 5.1 = 8 : 3</code> ⇒ Hai cánh tay đòn chia theo tỉ lệ nghịch <code>OA : OB = 3 : 8</code>.',
      '🎯 <b>Bước 4/4:</b> Với <code>OA + OB = 55 cm</code>, thanh nằm ngang cân bằng chính xác tại <b>OA = 15 cm</b> (<code>OB = 40 cm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚖️ Dịch chuyển vị trí điểm tựa <code>OA</code>:',
      min: 8, max: 42, step: 1, initVal: 27,
      stageValues: [27, 24, 20, 17, 15],
      render(oa, st) {
        const ob = 55 - oa;
        const T1 = 13.6, T2 = 5.1;
        const M1 = T1 * oa, M2 = T2 * ob;
        const tiltDeg = clamp((M2 - M1) * 0.035, -9, 9);
        const ax0 = 92, bx0 = 428, pivotY = 94;
        const ox = ax0 + (oa / 55) * (bx0 - ax0);
        const rad = (tiltDeg * Math.PI) / 180;
        const axRot = ox + (ax0 - ox) * Math.cos(rad);
        const ayRot = pivotY + (ax0 - ox) * Math.sin(rad);
        const bxRot = ox + (bx0 - ox) * Math.cos(rad);
        const byRot = pivotY + (bx0 - ox) * Math.sin(rad);
        const feCy = clamp(210 + (ayRot - pivotY) * 0.35, 196, 224);
        const alCy = clamp(210 + (byRot - pivotY) * 0.35, 196, 222);

        const svgBody = `
          <rect x="54" y="172" width="76" height="78" rx="3" fill="rgba(14,165,233,0.24)"/>
          <line x1="54" y1="172" x2="130" y2="172" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M 52 156 L 54 156 L 54 246 Q 54 251 59 251 L 125 251 Q 130 251 130 246 L 130 156 L 132 156" fill="none" stroke="var(--fg)" stroke-width="1.9" stroke-linecap="round"/>

          <rect x="390" y="172" width="76" height="78" rx="3" fill="rgba(14,165,233,0.24)"/>
          <line x1="390" y1="172" x2="466" y2="172" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M 388 156 L 390 156 L 390 246 Q 390 251 395 251 L 461 251 Q 466 251 466 246 L 466 156 L 468 156" fill="none" stroke="var(--fg)" stroke-width="1.9" stroke-linecap="round"/>

          <polygon points="${ox.toFixed(1)},${pivotY} ${(ox - 13).toFixed(1)},${pivotY + 23} ${(ox + 13).toFixed(1)},${pivotY + 23}" fill="rgba(124,58,237,0.24)" stroke="#7c3aed" stroke-width="2" stroke-linejoin="round"/>
          <line x1="${(ox - 20).toFixed(1)}" y1="${pivotY + 23}" x2="${(ox + 20).toFixed(1)}" y2="${pivotY + 23}" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round"/>
          ${[-14, -6, 2, 10, 18].map(dx => `<line x1="${(ox + dx).toFixed(1)}" y1="${pivotY + 23}" x2="${(ox + dx - 5).toFixed(1)}" y2="${pivotY + 29}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}
          <text x="${ox.toFixed(1)}" y="${pivotY + 42}" text-anchor="middle" font-size="9.8" font-weight="800" fill="#7c3aed">O (OA = ${oa} cm)</text>

          <line x1="${axRot.toFixed(1)}" y1="${ayRot.toFixed(1)}" x2="${axRot.toFixed(1)}" y2="${(feCy - 14).toFixed(1)}" stroke="var(--fg)" stroke-width="1.7"/>
          <line x1="${bxRot.toFixed(1)}" y1="${byRot.toFixed(1)}" x2="${bxRot.toFixed(1)}" y2="${(alCy - 17).toFixed(1)}" stroke="var(--fg)" stroke-width="1.7"/>

          <line x1="${axRot.toFixed(1)}" y1="${ayRot.toFixed(1)}" x2="${bxRot.toFixed(1)}" y2="${byRot.toFixed(1)}" stroke="var(--fg)" stroke-width="4.6" stroke-linecap="round"/>
          <circle cx="${ox.toFixed(1)}" cy="${pivotY}" r="3.6" fill="var(--card)" stroke="#7c3aed" stroke-width="2"/>
          <circle cx="${axRot.toFixed(1)}" cy="${ayRot.toFixed(1)}" r="3.8" fill="#dc2626"/>
          <circle cx="${bxRot.toFixed(1)}" cy="${byRot.toFixed(1)}" r="3.8" fill="#059669"/>
          <text x="${axRot.toFixed(1)}" y="${(ayRot - 11).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">A</text>
          <text x="${bxRot.toFixed(1)}" y="${(byRot - 11).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">B</text>

          <circle cx="${axRot.toFixed(1)}" cy="${feCy.toFixed(1)}" r="14" fill="#475569" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="${axRot.toFixed(1)}" y="${(feCy + 3.4).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Fe</text>

          <circle cx="${bxRot.toFixed(1)}" cy="${alCy.toFixed(1)}" r="17" fill="#0284c7" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="${bxRot.toFixed(1)}" y="${(alCy + 3.4).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Al</text>

          ${st >= 1 ? pillNote(26, 20, 202, 'Đầu A (Sắt): T₁ = 15.6 − 2.0 = 13.6 N', '#dc2626') : ''}
          ${st >= 2 ? pillNote(292, 20, 202, 'Đầu B (Nhôm): T₂ = 8.1 − 3.0 = 5.1 N', '#0284c7') : ''}
          ${st >= 3 ? pillNote(160, 148, 200, `M₁ = ${M1.toFixed(0)} • M₂ = ${M2.toFixed(0)} (N·cm)`, '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(153, 184, 214, 'Cân bằng: OA = 15 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>OA = 15 cm</code> (<code>OB = 40 cm</code>): <code>M<sub>trái</sub> = 13.6 × 15 = 204 N·cm = M<sub>phải</sub> = 5.1 × 40</code>!`
          : `Đang đặt <code>OA = ${oa} cm</code>, <code>OB = ${ob} cm</code>: mô-men bên trái <code>${M1.toFixed(1)} N·cm</code> ${Math.abs(M1 - M2) < 0.2 ? '=' : (M1 > M2 ? '&gt;' : '&lt;')} mô-men bên phải <code>${M2.toFixed(1)} N·cm</code>.`;
        return { valText: `OA = ${oa} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 102-4: Bài toán Gamow–Feynman thả bi thép từ hộp nổi xuống đáy */
  window.VARIANT_STAGE_CAPTIONS['102-4'] = {
    title: 'Thí Nghiệm Gamow–Feynman: Nhấc Bi Thép Từ Hộp Nổi Thả Chìm Xuống Đáy Bể',
    guide: 'Kéo thanh trượt tiến trình nhấc hòn bi thép từ hộp nhựa nổi thả chìm xuống đáy bể để quan sát sự sụt giảm thể tích nước chiếm chỗ và độ hạ mực nước.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ban đầu hòn bi thép (<code>m = 1.56 kg, D = 7800 kg/m³</code>) nằm gọn trong lòng chiếc hộp nhựa nổi trên mặt bể rộng <code>S = 400 cm²</code>.',
      '👣 <b>Bước 1/4:</b> Khi nằm trong hộp nổi, riêng trọng lượng hòn bi ép hộp chìm sâu chiếm thêm thể tích nước <code>V₁ = m ÷ D₀ = 1560 cm³</code>!',
      '🔎 <b>Bước 2/4:</b> Nhấc bi thép ra khỏi hộp thả xuống bể: hộp nhựa rỗng nhẹ hẳn nên nổi cao lên trên mặt nước, còn bi thép chìm hẳn xuống đáy bể.',
      '📐 <b>Bước 3/4:</b> Nằm sát đáy bể, bi thép chỉ chiếm đúng thể tích hình học thật của nó là <code>V₂ = m ÷ D = 200 cm³</code> ⇒ Giảm <code>ΔV = 1360 cm³</code>!',
      '🎯 <b>Bước 4/4:</b> Trên tiết diện bể <code>S = 400 cm²</code>, mực nước trong bể hạ xuống <code>1360 ÷ 400 = 3.4 cm</code> = <b>34 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚓ Tiến trình chuyển hòn bi từ hộp xuống đáy:',
      min: 0, max: 100, step: 5, initVal: 15,
      stageValues: [15, 35, 65, 85, 100],
      render(p, st) {
        const inBox = p < 55 && st <= 1;
        const y0 = 86;
        const waterY = inBox ? y0 : 112;
        const tankBot = 250;
        // Box geometry: open-top container x = 104..184
        const boxTop = inBox ? 66 : 80;
        const boxBot = inBox ? 114 : 118;
        const ballR = 13;
        const ballX = inBox ? 144 : 216;
        const ballY = inBox ? (boxBot - ballR - 1) : (tankBot - ballR - 1);

        const svgBody = `
          <rect x="66" y="${waterY.toFixed(1)}" width="208" height="${(tankBot - waterY).toFixed(1)}" fill="rgba(14,165,233,0.25)"/>
          <path d="M 60 44 L 64 44 L 64 246 Q 64 252 70 252 L 270 252 Q 276 252 276 246 L 276 44 L 280 44" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round"/>
          ${[86, 120, 154, 188, 222].map(gy => `<line x1="64" y1="${gy}" x2="73" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}
          <line x1="66" y1="${y0}" x2="274" y2="${y0}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="66" y1="${waterY.toFixed(1)}" x2="274" y2="${waterY.toFixed(1)}" stroke="#0284c7" stroke-width="2.2"/>
          <text x="66" y="34" font-size="9.3" font-weight="800" fill="#dc2626">Mực nước ban đầu (vạch đỏ)</text>

          <path d="M 104 ${boxTop} L 110 ${boxBot} L 178 ${boxBot} L 184 ${boxTop}" fill="rgba(245,158,11,0.22)" stroke="#d97706" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="144" y="${(boxTop - 7).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">${inBox ? 'Hộp chìm sâu' : 'Hộp rỗng nổi cao'}</text>

          ${!inBox ? `
            <path d="M 144 96 C 164 46, 212 52, 216 218" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>
            <line x1="252" y1="${y0}" x2="252" y2="${waterY}" stroke="#dc2626" stroke-width="1.8" marker-start="url(#arr-red)" marker-end="url(#arr-red)"/>
            <rect x="192" y="91" width="${st === 4 ? 56 : 32}" height="16" rx="4" fill="var(--card)"/>
            <text x="${st === 4 ? 220 : 208}" y="102.5" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">${st === 4 ? 'Δh=34mm' : 'Δh'}</text>
          ` : ''}

          ${st === 1 ? `
            <line x1="144" y1="148" x2="144" y2="118" stroke="#059669" stroke-width="2.3" marker-end="url(#arr-green)"/>
            <text x="144" y="162" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">Fₐ bù V₁ = 1560 cm³</text>
          ` : ''}
          ${st >= 3 ? `
            <line x1="${ballX}" y1="220" x2="${ballX}" y2="194" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-violet)"/>
            <text x="${ballX}" y="187" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">N đáy đỡ</text>
          ` : ''}

          <circle cx="${ballX}" cy="${ballY}" r="${ballR}" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>
          <text x="${ballX}" y="${(ballY + 3.4).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Fe</text>

          <rect x="294" y="42" width="208" height="210" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="308" y="66" font-size="10.3" font-weight="800" fill="var(--fg)">So Sánh Thể Tích Chiếm Chỗ</text>
          <text x="308" y="92" font-size="9.5" fill="var(--fg)">• Bể trụ: S = 400 cm²</text>
          <text x="308" y="114" font-size="9.5" fill="var(--fg)">• Bi thép: m = 1560 g (7.8 g/cm³)</text>
          ${st >= 1 ? `<text x="308" y="138" font-size="9.5" font-weight="700" fill="#d97706">• Trong hộp nổi: V₁ = 1560 cm³</text>` : ''}
          ${st >= 2 ? `<text x="308" y="160" font-size="9.4" font-weight="700" fill="#059669">• Hộp rỗng nổi cao, bi nằm sát đáy</text>` : ''}
          ${st >= 3 ? `<text x="308" y="182" font-size="9.5" font-weight="800" fill="#7c3aed">• V₂ = 200 cm³ ⇒ ΔV = 1360 cm³</text>` : ''}
          ${st === 4 ? badgeStage4(308, 206, 180, 'Hạ Δh = 34 mm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi bi thép nằm sát đáy bể: <code>ΔV = 1560 − 200 = 1360 cm³</code> ⇒ Mực nước hạ xuống <b>Δh = 34 mm</b>.`
          : `Tiến trình chuyển trạng thái: <code>${p}%</code> (${inBox ? 'bi thép đang nằm gọn trong lòng hộp nhựa làm hộp chìm sâu' : 'bi thép đã thả nằm sát đáy bể, hộp nhựa rỗng nổi cao và mực nước hạ xuống'}).`;
        return { valText: `${p}%`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 103 — TRUYỀN NHIỆT & CÂN BẰNG NHIỆT CƠ BẢN (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_103_calorim = [
    '🖼️ <b>Bước 0/4 (Thử nhiệt độ cân bằng):</b> Bình nhôm (<code>250 g</code>) chứa nước (<code>400 g</code>) ở <code>20 °C</code> nhận quả cầu đồng (<code>500 g</code>) ở <code>130 °C</code>. Kéo thử nhiệt độ <code>t</code> để so sánh <code>Q<sub>thu</sub></code> và <code>Q<sub>tỏa</sub></code>!',
    '👣 <b>Bước 1/4 (Nhiệt dung hệ thu):</b> Gộp vỏ nhôm và nước: <code>C<sub>thu</sub> = 0.25 × 880 + 0.40 × 4200 = 220 + 1680 = 1900 J/K</code>.',
    '🔎 <b>Bước 2/4 (Nhiệt dung vật tỏa):</b> Quả cầu đồng có <code>C<sub>tỏa</sub> = 0.50 × 380 = 190 J/K</code> (bằng đúng <code>1/10</code> nhiệt dung hệ thu!).',
    '📐 <b>Bước 3/4 (Giao điểm đường năng lượng):</b> Giải <code>1900(t − 20) = 190(130 − t) ⇔ 10(t − 20) = 130 − t</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Hai thanh năng lượng bằng nhau tại <code>19 000 J</code> ứng với nhiệt độ cân bằng <b>t = 30 °C</b>!'
  ];

  window.VIZ_REGISTRY.phys_103_calorim = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Thử nhiệt độ cân bằng giả định <code>t</code>:',
      min: 22, max: 70, step: 1, initVal: 48,
      stageValues: [48, 42, 36, 32, 30],
      render(t, st) {
        const Qthu = 1900 * (t - 20);
        const Qtoa = 190 * (130 - t);
        const wThu = clamp((Qthu / 100000) * 190, 4, 195);
        const wToa = clamp((Qtoa / 100000) * 190, 4, 195);
        const mercH = clamp(((t - 10) / 120) * 116, 10, 116);

        const svgBody = `
          <path d="M 40 88 L 40 238 Q 40 246 48 246 L 180 246 Q 188 246 188 238 L 188 88" fill="var(--card-alt)" stroke="#64748b" stroke-width="2.6"/>
          <path d="M 50 94 L 50 232 Q 50 238 56 238 L 172 238 Q 178 238 178 232 L 178 94" fill="var(--card)" stroke="#94a3b8" stroke-width="1.6"/>
          <rect x="36" y="82" width="156" height="8" rx="3" fill="#b45309"/>
          <rect x="52" y="122" width="124" height="114" rx="4" fill="rgba(14,165,233,0.25)"/>
          <line x1="52" y1="122" x2="176" y2="122" stroke="#0284c7" stroke-width="1.6"/>
          <path d="M 72 58 L 72 214 Q 72 222 80 222 Q 88 222 88 214" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
          <circle cx="110" cy="196" r="22" fill="#d97706" stroke="#92400e" stroke-width="1.8"/>
          <line x1="110" y1="170" x2="110" y2="148" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arr-red)"/>
          <line x1="134" y1="184" x2="152" y2="170" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arr-red)"/>
          <line x1="88" y1="184" x2="70" y2="170" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arr-red)"/>
          <text x="110" y="200" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Cu 500g</text>
          <text x="108" y="22" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">NLK Nhôm 250g + Nước 400g</text>

          <rect x="150" y="34" width="10" height="134" rx="5" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5"/>
          ${[52, 72, 92, 112, 132, 152].map(ty => `<line x1="150" y1="${ty}" x2="155" y2="${ty}" stroke="var(--muted)" stroke-width="1"/>`).join('')}
          <circle cx="155" cy="172" r="9" fill="#dc2626"/>
          <rect x="152.5" y="${(168 - mercH).toFixed(1)}" width="5" height="${mercH.toFixed(1)}" fill="#dc2626"/>
          <text x="168" y="54" font-size="10" font-weight="800" fill="#dc2626">${t} °C</text>

          <rect x="224" y="32" width="276" height="214" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="240" y="56" font-size="10.6" font-weight="800" fill="var(--fg)">So Sánh Q(thu) Và Q(tỏa) Tại t = ${t} °C</text>

          <text x="240" y="86" font-size="9.6" font-weight="700" fill="#0284c7">Q thu (Nhôm + Nước từ 20 °C):</text>
          <rect x="240" y="94" width="${wThu.toFixed(1)}" height="18" rx="4" fill="#0284c7"/>
          <text x="${(246 + wThu).toFixed(1)}" y="107" font-size="9.5" font-weight="800" fill="#0284c7">${(Qthu / 1000).toFixed(2)} kJ</text>

          <text x="240" y="134" font-size="9.6" font-weight="700" fill="#d97706">Q tỏa (Quả cầu đồng từ 130 °C):</text>
          <rect x="240" y="142" width="${wToa.toFixed(1)}" height="18" rx="4" fill="#d97706"/>
          <text x="${(246 + wToa).toFixed(1)}" y="155" font-size="9.5" font-weight="800" fill="#d97706">${(Qtoa / 1000).toFixed(2)} kJ</text>

          ${st >= 1 ? `<text x="240" y="182" font-size="9.5" font-weight="700" fill="var(--fg)">• C(thu) = 220 + 1680 = 1900 J/K</text>` : ''}
          ${st >= 2 ? `<text x="240" y="200" font-size="9.5" font-weight="700" fill="#7c3aed">• C(tỏa) = 190 J/K (Tỉ số 10 : 1)</text>` : ''}
          ${st === 4 ? badgeStage4(258, 210, 210, 'Cân bằng: t = 30 °C (19 kJ)') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>t = 30 °C</code>: <code>Q<sub>thu</sub> = 19 000 J = Q<sub>tỏa</sub></code> ⇒ Nhiệt độ cân bằng là <b>30 °C</b>!`
          : `Thử <code>t = ${t} °C</code>: hệ lạnh cần thu <code>${Qthu.toFixed(0)} J</code> trong khi đồng tỏa ra <code>${Qtoa.toFixed(0)} J</code> (chênh lệch <code>${Math.abs(Qthu - Qtoa).toFixed(0)} J</code>).`;
        return { valText: `${t} °C`, svgBody, readoutHtml };
      }
    });
  };

  /* 103-2: Rót liên tiếp các ca nước nóng */
  window.VARIANT_STAGE_CAPTIONS['103-2'] = {
    title: 'Đồ Thị Hội Tụ Nhiệt Độ Khi Rót Liên Tiếp Các Ca Nước Nóng 80 °C',
    guide: 'Kéo thanh trượt thử tỉ số khối lượng <code>k = M ÷ m</code> để khớp nấc tăng nhiệt độ sau ca nước nóng đầu tiên và theo dõi chuỗi hội tụ nhiệt độ qua từng lần rót.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Rót từng ca nước nóng <code>80 °C</code> (khối lượng <code>m</code>) vào bình nước lạnh <code>20 °C</code> (khối lượng <code>M</code>). Kéo thử tỉ số giả định <code>M ÷ m</code>!',
      '👣 <b>Bước 1/4:</b> Quan sát nấc nhảy đầu tiên trên đồ thị nhiệt độ từ <code>20 °C</code> lên <code>35 °C</code>: cân bằng nhiệt <code>M(35 − 20) = m(80 − 35)</code> khóa tỉ số <code>M = 3m</code>!',
      '🔎 <b>Bước 2/4:</b> Rót thêm ca thứ hai (vào <code>4m</code> ở <code>35 °C</code>): nhiệt độ lên <code>44 °C</code> (chỉ tăng thêm <code>+9 °C</code>, không phải <code>+15 °C</code>!).',
      '📐 <b>Bước 3/4:</b> Rót thêm ca thứ ba (tổng cộng <code>3m</code> nước nóng <code>80 °C</code> trộn với <code>M = 3m</code> nước lạnh <code>20 °C</code>).',
      '🎯 <b>Bước 4/4:</b> Hai khối lượng nóng – lạnh bằng nhau (<code>3m = 3m</code>) nên nhiệt độ cân bằng cuối cùng là <b>50 °C</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['103-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🫗 Thử tỉ số khối lượng <code>k = M ÷ m</code>:',
      min: 1.5, max: 5.0, step: 0.5, initVal: 2.0,
      stageValues: [2.0, 3.0, 3.0, 3.0, 3.0],
      render(k, st) {
        const temps = [0, 1, 2, 3].map(n => (k * 20 + n * 80) / (k + n));
        const gx = (n) => 92 + n * 116;
        const gy = (tp) => 228 - ((tp - 15) / 70) * 172;
        const maxShow = st === 0 ? 1 : (st === 1 ? 1 : (st === 2 ? 2 : 3));

        let pts = '';
        for (let n = 0; n <= maxShow; n++) {
          pts += `${gx(n).toFixed(1)},${gy(temps[n]).toFixed(1)} `;
        }

        const svgBody = `
          <line x1="72" y1="36" x2="72" y2="228" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="72" y1="228" x2="476" y2="228" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="20" y="44" font-size="9.6" font-weight="800" fill="var(--fg)">t (°C)</text>
          <text x="266" y="261" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Số ca nước nóng rót thêm</text>

          <line x1="72" y1="${gy(80).toFixed(1)}" x2="466" y2="${gy(80).toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="462" y="${(gy(80) - 5).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="700" fill="#dc2626">Tiệm cận nước nóng 80 °C</text>

          <line x1="72" y1="${gy(35).toFixed(1)}" x2="466" y2="${gy(35).toFixed(1)}" stroke="#d97706" stroke-width="1.1" stroke-dasharray="3 3"/>
          <text x="66" y="${(gy(35) + 3).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="700" fill="#d97706">35°</text>
          <text x="66" y="${(gy(20) + 3).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">20°</text>

          <polyline points="${pts.trim()}" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          ${Array.from({ length: maxShow + 1 }, (_, n) => `
            <circle cx="${gx(n)}" cy="${gy(temps[n]).toFixed(1)}" r="5" fill="${n === 3 && st === 4 ? '#10b981' : '#0284c7'}" stroke="#ffffff" stroke-width="1.6"/>
            <text x="${gx(n)}" y="${(gy(temps[n]) - 10).toFixed(1)}" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">${temps[n].toFixed(1)}°C</text>
            <text x="${gx(n)}" y="245" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--muted)">Ca ${n}</text>
          `).join('')}

          ${st >= 1 ? pillNote(92, 34, 186, 'Khớp Ca 1 = 35 °C ⇔ M = 3m', '#059669') : ''}
          ${st === 4 ? badgeStage4(288, 32, 192, 'Sau 3 ca: t = 50 °C') : ''}
        `;

        const readoutHtml = st === 4
          ? `Với <code>M = 3m</code>: chuỗi nhiệt độ qua 3 ca là <code>20 °C → 35 °C → 44 °C → 50 °C</code> (đáp số <b>50 °C</b>).`
          : `Với tỉ số thử <code>M ÷ m = ${k.toFixed(1)}</code>: sau Ca 1 nhiệt độ đạt <code>${temps[1].toFixed(1)} °C</code> (${Math.abs(temps[1] - 35) < 0.05 ? 'khớp giả thiết 35 °C!' : 'chưa khớp mốc 35 °C của đề'}).`;
        return { valText: `M/m = ${k.toFixed(1)}`, svgBody, readoutHtml };
      }
    });
  };

  /* 103-3: Bộ đun nước năng lượng mặt trời */
  window.VARIANT_STAGE_CAPTIONS['103-3'] = {
    title: 'Dòng Chảy Thu Nhiệt Mặt Trời & Giản Đồ Năng Lượng Sankey',
    guide: 'Kéo thanh trượt lưu lượng dòng nước <code>q</code> chảy qua ống thu để quan sát độ tăng nhiệt độ đầu ra đồng bộ với tỉ lệ phân nhánh năng lượng trên giản đồ Sankey.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Bức xạ mặt trời <code>P₀ = 2100 W</code> chiếu lên ống thu có dòng nước chảy từ <code>t₁ = 24 °C</code>. Kéo thử lưu lượng dòng nước <code>q</code>!',
      '👣 <b>Bước 1/4:</b> Tại lưu lượng đề bài <code>q = 1.5 lít/phút</code>, trong mỗi phút (<code>60 s</code>) có đúng <code>m = 1.5 kg</code> nước đi qua ống và tăng lên <code>t₂ = 36 °C</code>.',
      '🔎 <b>Bước 2/4:</b> Nhiệt lượng có ích nước nhận trong <code>60 s</code> là <code>Q<sub>ích</sub> = 1.5 × 4200 × 12 = 75 600 J</code> (tức công suất có ích <code>1260 W</code>).',
      '📐 <b>Bước 3/4:</b> Trên giản đồ dòng năng lượng Sankey, tổng quang năng mặt trời chiếu lên ống thu trong <code>60 s</code> là <code>E<sub>tp</sub> = P₀·t = 2100 × 60 = 126 000 J</code>.',
      '🎯 <b>Bước 4/4:</b> Đối chiếu nhánh nhiệt có ích với nhánh quang năng đầu vào trên giản đồ Sankey chốt hiệu suất <code>H = (75 600 ÷ 126 000) × 100%</code> = <b>60%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['103-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚿 Khảo sát lưu lượng nước <code>q</code> (lít/phút):',
      min: 1.0, max: 3.0, step: 0.25, initVal: 2.25,
      stageValues: [2.25, 1.5, 1.5, 1.5, 1.5],
      render(q, st) {
        // At fixed useful power 1260 W, or at trial flow with deltaT=12 when st>=1
        const mMin = q; // kg per minute
        const Qich = mMin * 4200 * 12; // if deltaT = 12 C were maintained, required Qich
        const reqH = (Qich / 126000) * 100;

        const svgBody = `
          <g>
            ${[60, 105, 150, 195].map(x => `
              <line x1="${x}" y1="24" x2="${x + 18}" y2="72" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#arr-amber)"/>
            `).join('')}
            <text x="135" y="20" text-anchor="middle" font-size="9.8" font-weight="800" fill="#d97706">Bức xạ Mặt Trời P₀ = 2100 W</text>

            <polygon points="44,82 232,82 252,188 64,188" fill="rgba(15,23,42,0.82)" stroke="#0284c7" stroke-width="2.2"/>
            <path d="M 72 172 L 222 172 L 214 142 L 66 142 L 60 110 L 212 110" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

            <rect x="26" y="162" width="46" height="22" rx="5" fill="#0284c7"/>
            <text x="49" y="177" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">24 °C</text>
            <rect x="214" y="98" width="48" height="22" rx="5" fill="#dc2626"/>
            <text x="238" y="113" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">36 °C</text>
            <text x="148" y="214" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--fg)">Lưu lượng q = ${q.toFixed(2)} lít/phút</text>
          </g>

          <rect x="278" y="28" width="222" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="292" y="52" font-size="10.4" font-weight="800" fill="var(--fg)">Kiểm Toán Năng Lượng (1 phút)</text>
          <text x="292" y="78" font-size="9.6" fill="#d97706" font-weight="700">• Năng lượng tới: E(tp) = 126.0 kJ</text>
          <text x="292" y="102" font-size="9.6" fill="#0284c7" font-weight="700">• Khối lượng/phút: m = ${mMin.toFixed(2)} kg</text>
          ${st >= 2 ? `
            <text x="292" y="128" font-size="9.6" fill="#059669" font-weight="800">• Nhiệt thu (Δt=12°): 75.6 kJ</text>
            <rect x="292" y="142" width="186" height="14" rx="4" fill="rgba(245,158,11,0.25)"/>
            <rect x="292" y="142" width="${(186 * 0.6).toFixed(1)}" height="14" rx="4" fill="#10b981"/>
          ` : ''}
          ${st >= 3 ? `<text x="292" y="178" font-size="9.6" font-weight="700" fill="#7c3aed">• P(ích) = 1260 W ÷ 2100 W</text>` : ''}
          ${st === 4 ? badgeStage4(294, 198, 190, 'Hiệu suất H = 60%') : ''}
        `;

        const readoutHtml = st === 4
          ? `Với <code>q = 1.50 lít/phút</code> tăng <code>12 °C</code>: <code>Q<sub>ích</sub> = 75.6 kJ</code> trên <code>E<sub>tp</sub> = 126.0 kJ</code> ⇒ Hiệu suất <b>H = 60%</b>.`
          : `Nếu muốn làm nóng <code>${q.toFixed(2)} lít/phút</code> tăng thêm <code>12 °C</code> thì mỗi phút nước cần nhận <code>${(Qich / 1000).toFixed(1)} kJ</code> trên tổng bức xạ <code>126.0 kJ</code>${q > 2.0 ? ' (cần kiểm tra tại đúng mốc đề bài 1.50 lít/phút)' : ''}.`;
        return { valText: `${q.toFixed(2)} L/phút`, svgBody, readoutHtml };
      }
    });
  };

  /* 103-4: Trao đổi nhiệt phân tầng 2 bước không trộn lẫn */
  window.VARIANT_STAGE_CAPTIONS['103-4'] = {
    title: 'Trao Đổi Nhiệt Phân Tầng Hai Túi Nước Nóng Không Trộn Lẫn',
    guide: 'Kéo thanh trượt tiến trình trao đổi nhiệt 2 bước tuần tự để thấy việc nhúng từng túi nước nóng riêng biệt nâng nhiệt độ bình cao hơn hẳn trộn gộp một lần.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Bình A chứa <code>2 kg</code> nước ở <code>18 °C</code>; hai túi kín (mỗi túi <code>1 kg</code> nước ở <code>90 °C</code>) chuẩn bị nhúng tuần tự không trộn lẫn.',
      '👣 <b>Bước 1/4:</b> Nhúng Túi 1 vào bình A: cân bằng <code>2(t₁ − 18) = 1(90 − t₁) ⇒ t₁ = 42 °C</code>, sau đó <b>nhấc bỏ Túi 1 ra ngoài</b>!',
      '🔎 <b>Bước 2/4:</b> Đối chiếu: nếu nhúng cả <code>2 kg</code> cùng lúc một lần duy nhất thì bình A bị khóa cứng ở trần trung bình cộng <code>54 °C</code>.',
      '📐 <b>Bước 3/4:</b> Nhúng Túi 2 mới tinh (<code>1 kg</code> ở <code>90 °C</code>) vào bình A (vẫn chỉ có <code>2 kg</code> đang ở <code>42 °C</code>): <code>2(t₂ − 42) = 1(90 − t₂)</code>!',
      '🎯 <b>Bước 4/4:</b> Nhiệt độ bình A vượt qua mốc 54 °C lên tới <b>t₂ = 58 °C</b> (nguyên lý trao đổi nhiệt ngược chiều)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['103-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔄 Tiến trình 2 bước trao đổi nhiệt:',
      min: 0, max: 100, step: 5, initVal: 20,
      stageValues: [20, 50, 55, 85, 100],
      render(p, st) {
        let tA = 18, tBag1 = 90, tBag2 = 90;
        if (p <= 50) {
          const f = p / 50;
          tA = 18 + f * (42 - 18);
          tBag1 = 90 - f * (90 - 42);
        } else {
          tBag1 = 42;
          const f = (p - 50) / 50;
          tA = 42 + f * (58 - 42);
          tBag2 = 90 - f * (90 - 58);
        }
        const gy = (tp) => 222 - ((tp - 10) / 90) * 158;
        const x0 = 254, xMid = 371, xEnd = 488;
        const xCur1 = x0 + (Math.min(p, 50) / 50) * (xMid - x0);
        const xCur2 = xMid + (Math.max(0, p - 50) / 50) * (xEnd - xMid);

        const svgBody = `
          <rect x="18" y="28" width="200" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>

          <path d="M 26 74 L 26 82 L 96 82 L 96 74" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
          ${p <= 50 ? `<text x="61" y="66" text-anchor="middle" font-size="9.1" font-weight="700" fill="var(--muted)">Khay ngoài</text>` : ''}

          <rect x="44" y="118" width="150" height="114" rx="7" fill="rgba(14,165,233,0.22)" stroke="#0284c7" stroke-width="2"/>
          <line x1="44" y1="128" x2="194" y2="128" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 2"/>
          <text x="119" y="218" text-anchor="middle" font-size="9.9" font-weight="800" fill="#0284c7">Bình A (2 kg): ${tA.toFixed(1)} °C</text>

          <rect x="${p <= 50 ? 62 : 33}" y="${p <= 50 ? 146 : 44}" width="56" height="34" rx="8" fill="rgba(245,158,11,0.28)" stroke="#d97706" stroke-width="1.8"/>
          <text x="${p <= 50 ? 90 : 61}" y="${p <= 50 ? 167 : 65}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">Túi 1: ${tBag1.toFixed(0)}°</text>

          ${p > 50 ? `
            <path d="M 78 140 Q 48 114 56 86" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-amber)"/>
            <text x="61" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#d97706">Đã nhấc ra</text>
          ` : ''}

          <rect x="${p > 50 ? 118 : 138}" y="${p > 50 ? 146 : 44}" width="56" height="34" rx="8" fill="rgba(220,38,38,0.24)" stroke="#dc2626" stroke-width="1.8"/>
          <text x="${p > 50 ? 146 : 166}" y="${p > 50 ? 167 : 65}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">Túi 2: ${tBag2.toFixed(0)}°</text>

          <line x1="${x0}" y1="56" x2="${x0}" y2="222" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="${x0}" y1="222" x2="496" y2="222" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="${xMid}" y1="64" x2="${xMid}" y2="222" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="234" y="60" font-size="9.3" font-weight="800" fill="var(--fg)">°C</text>
          <text x="${((x0 + xMid) / 2).toFixed(1)}" y="240" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">Bước 1</text>
          <text x="${((xMid + xEnd) / 2).toFixed(1)}" y="240" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">Bước 2</text>

          ${[18, 42, 54, 90].map(tv => `
            <line x1="250" y1="${gy(tv).toFixed(1)}" x2="${xEnd}" y2="${gy(tv).toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>
            <text x="246" y="${(gy(tv) + 3.4).toFixed(1)}" text-anchor="end" font-size="9.1" fill="var(--muted)">${tv}</text>
          `).join('')}

          ${st >= 2 ? `
            <line x1="${x0}" y1="${gy(54).toFixed(1)}" x2="${xEnd}" y2="${gy(54).toFixed(1)}" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 3"/>
            <text x="260" y="${(gy(54) - 5).toFixed(1)}" font-size="9.1" font-weight="700" fill="#d97706">Trần 1 lần (54 °C)</text>
          ` : ''}

          <line x1="${x0}" y1="${gy(90).toFixed(1)}" x2="${xCur1.toFixed(1)}" y2="${gy(p <= 50 ? tBag1 : 42).toFixed(1)}" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="304" y="88" font-size="9.1" font-weight="800" fill="#d97706">Túi 1↓</text>

          ${p > 50 ? `
            <line x1="${xMid}" y1="${gy(90).toFixed(1)}" x2="${xCur2.toFixed(1)}" y2="${gy(tBag2).toFixed(1)}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="418" y="88" font-size="9.1" font-weight="800" fill="#dc2626">Túi 2↓</text>
          ` : ''}

          <polyline points="${x0},${gy(18).toFixed(1)} ${p <= 50 ? `${xCur1.toFixed(1)},${gy(tA).toFixed(1)}` : `${xMid},${gy(42).toFixed(1)} ${xCur2.toFixed(1)},${gy(tA).toFixed(1)}`}" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <text x="306" y="206" font-size="9.1" font-weight="800" fill="#0284c7">Bình A↑</text>
          <circle cx="${(p <= 50 ? xCur1 : xCur2).toFixed(1)}" cy="${gy(tA).toFixed(1)}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>

          ${st === 4 ? badgeStage4(278, 28, 210, 'Vượt trần: t₂ = 58 °C') : ''}
        `;

        const readoutHtml = st === 4
          ? `Hoàn tất 2 bước nhúng tuần tự: <code>18 °C → 42 °C (Bước 1) → 58 °C (Bước 2)</code> ⇒ Nhiệt độ cân bằng cuối cùng là <b>58 °C</b>!`
          : `Tiến trình <code>${p}%</code> (${p <= 50 ? 'Bước 1: Túi 1 đang trao đổi nhiệt trong bình A' : 'Bước 2: Túi 1 đã nhấc ra khay ngoài ở 42 °C, Túi 2 đang nhúng trong bình A'}): <code>t<sub>A</sub> = ${tA.toFixed(1)} °C</code>.`;
        return { valText: `${p}%`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 104 — BÓNG TỐI, BÓNG NỬA TỐI & GƯƠNG PHẲNG (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_104_mirror = [
    '🖼️ <b>Bước 0/4 (Bàn quang học):</b> Nguồn sáng đĩa <code>d₁ = 6 cm</code> chiếu qua vật cản tròn <code>d₂ = 12 cm</code> (cách nguồn <code>L₁ = 40 cm</code>). Kéo thử vị trí màn <code>L₂</code>!',
    '👣 <b>Bước 1/4 (Tia giới hạn bóng tối):</b> Cặp tia tiếp tuyến ngoài đi qua mép cùng phía mở rộng bán kính thêm <code>6 − 3 = 3 cm</code> trên đoạn <code>L₁ = 40 cm</code>.',
    '🔎 <b>Bước 2/4 (Vành bóng nửa tối):</b> Cặp tia tiếp tuyến trong bắt chéo qua trục tạo thành vành khăn bóng nửa tối bao quanh vùng bóng tối.',
    '📐 <b>Bước 3/4 (Đồng dạng tới L₂ = 80 cm):</b> Vì <code>L₂ = 80 cm = 2 L₁</code>, bán kính bóng tối tăng thêm <code>2 × 3 = 6 cm</code> đạt <code>R<sub>t</sub> = 6 + 6 = 12 cm</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đường kính vùng bóng tối hoàn toàn trên màn tại <code>L₂ = 80 cm</code> là <b>D<sub>t</sub> = 24 cm</b>!'
  ];

  window.VIZ_REGISTRY.phys_104_mirror = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Khoảng cách từ vật cản tới màn <code>L₂</code>:',
      min: 20, max: 90, step: 5, initVal: 50,
      stageValues: [50, 60, 70, 75, 80],
      render(L2, st) {
        const xSc = 2.45, ySc = 2.6;
        const sx = 34;
        const bx = sx + 40 * xSc; // 132.0
        const mx = bx + L2 * xSc;
        const cy = 134;
        const r1 = 3 * ySc; // 7.8 px
        const r2 = 6 * ySc; // 15.6 px
        const RtCm = 6 + 3 * (L2 / 40);
        const RntCm = 6 + 9 * (L2 / 40);
        const rtPx = RtCm * ySc;
        const rntPx = RntCm * ySc;

        const svgBody = `
          <line x1="20" y1="${cy}" x2="390" y2="${cy}" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/>

          ${st >= 2 ? `<polygon points="${bx.toFixed(1)},${(cy - r2).toFixed(2)} ${mx.toFixed(1)},${(cy - rntPx).toFixed(2)} ${mx.toFixed(1)},${(cy + rntPx).toFixed(2)} ${bx.toFixed(1)},${(cy + r2).toFixed(2)}" fill="rgba(148,163,184,0.26)"/>` : ''}
          <polygon points="${bx.toFixed(1)},${(cy - r2).toFixed(2)} ${mx.toFixed(1)},${(cy - rtPx).toFixed(2)} ${mx.toFixed(1)},${(cy + rtPx).toFixed(2)} ${bx.toFixed(1)},${(cy + r2).toFixed(2)}" fill="rgba(15,23,42,0.68)"/>

          <line x1="${sx}" y1="${(cy - r1).toFixed(2)}" x2="${mx.toFixed(1)}" y2="${(cy - rtPx).toFixed(2)}" stroke="#0284c7" stroke-width="1.6"/>
          <line x1="${sx}" y1="${(cy + r1).toFixed(2)}" x2="${mx.toFixed(1)}" y2="${(cy + rtPx).toFixed(2)}" stroke="#0284c7" stroke-width="1.6"/>

          ${st >= 2 ? `
            <line x1="${sx}" y1="${(cy - r1).toFixed(2)}" x2="${mx.toFixed(1)}" y2="${(cy + rntPx).toFixed(2)}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="${sx}" y1="${(cy + r1).toFixed(2)}" x2="${mx.toFixed(1)}" y2="${(cy - rntPx).toFixed(2)}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
          ` : ''}

          <line x1="${sx}" y1="${(cy - r1).toFixed(2)}" x2="${sx}" y2="${(cy + r1).toFixed(2)}" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
          <text x="${sx + 4}" y="${(cy - r1 - 12).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">Nguồn 6cm</text>

          <line x1="${bx.toFixed(1)}" y1="${(cy - r2).toFixed(2)}" x2="${bx.toFixed(1)}" y2="${(cy + r2).toFixed(2)}" stroke="var(--fg)" stroke-width="5" stroke-linecap="round"/>
          <text x="${bx.toFixed(1)}" y="${(cy - r2 - 10).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Bìa 12cm</text>

          ${st >= 1 ? `
            <line x1="${sx}" y1="214" x2="${bx.toFixed(1)}" y2="214" stroke="#0284c7" stroke-width="1.4" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)"/>
            <text x="${((sx + bx) / 2).toFixed(1)}" y="226" text-anchor="middle" font-size="9.1" font-weight="700" fill="#0284c7">L₁ = 40 cm</text>
          ` : ''}
          ${st >= 3 ? `
            <line x1="${bx.toFixed(1)}" y1="214" x2="${mx.toFixed(1)}" y2="214" stroke="#7c3aed" stroke-width="1.4" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
            <text x="${((bx + mx) / 2).toFixed(1)}" y="226" text-anchor="middle" font-size="9.1" font-weight="700" fill="#7c3aed">L₂ = ${L2} cm</text>
          ` : ''}

          <line x1="${mx.toFixed(1)}" y1="42" x2="${mx.toFixed(1)}" y2="226" stroke="#059669" stroke-width="2.6"/>
          ${st >= 2 ? `<line x1="${mx.toFixed(1)}" y1="${(cy - rntPx).toFixed(2)}" x2="${mx.toFixed(1)}" y2="${(cy + rntPx).toFixed(2)}" stroke="#94a3b8" stroke-width="5"/>` : ''}
          <line x1="${mx.toFixed(1)}" y1="${(cy - rtPx).toFixed(2)}" x2="${mx.toFixed(1)}" y2="${(cy + rtPx).toFixed(2)}" stroke="#0f172a" stroke-width="5.5"/>
          <text x="${mx.toFixed(1)}" y="33" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Màn (${L2} cm)</text>

          <rect x="402" y="36" width="102" height="208" rx="9" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="453" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Hình Trên Màn</text>
          <circle cx="453" cy="134" r="${clamp(RntCm * 0.92, 16, 44).toFixed(1)}" fill="rgba(148,163,184,0.34)" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="453" cy="134" r="${clamp(RtCm * 0.92, 8, 26).toFixed(1)}" fill="#0f172a"/>
          <text x="453" y="206" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">R(tối) = ${RtCm.toFixed(2)} cm</text>
          <text x="453" y="224" text-anchor="middle" font-size="9.2" fill="var(--muted)">D(tối) = ${(2 * RtCm).toFixed(1)} cm</text>

          ${st === 4 ? badgeStage4(62, 236, 248, 'Tại L₂ = 80 cm: D(tối) = 24 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại đúng vị trí màn <code>L₂ = 80 cm</code>: bán kính bóng tối <code>R<sub>t</sub> = 12 cm</code> ⇒ Đường kính bóng tối <b>D<sub>t</sub> = 24 cm</b>!`
          : `Đang đặt màn cách vật cản <code>L₂ = ${L2} cm</code> (với <code>L₁ = 40 cm</code>): bán kính bóng tối thu được là <code>R<sub>t</sub> = ${RtCm.toFixed(2)} cm</code> (vành nửa tối ngoài bán kính <code>${RntCm.toFixed(2)} cm</code>).`;
        return { valText: `L₂ = ${L2} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 104-2: Gương phẳng tối thiểu soi toàn thân */
  window.VARIANT_STAGE_CAPTIONS['104-2'] = {
    title: 'Dựng Ảnh Đối Xứng & Chiều Cao Gương Phẳng Tối Thiểu Soi Toàn Thân',
    guide: 'Kéo thanh trượt thay đổi chiều cao tấm gương phẳng <code>L</code> treo trên tường để kiểm tra điều kiện chùm tia phản xạ từ đỉnh đầu và mũi chân đều lọt vào mắt.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Học sinh cao <code>H = 164 cm</code> (mắt cách đỉnh đầu <code>12 cm</code>) đứng trước gương phẳng. Kéo thử chiều dài tấm gương <code>L</code>!',
      '👣 <b>Bước 1/4:</b> Dựng ảnh ảo <code>A\'B\' = 164 cm</code> đối xứng với học sinh <code>AB</code> qua mặt phẳng tường treo gương.',
      '🔎 <b>Bước 2/4:</b> Nối mắt <code>M</code> tới ảnh đỉnh đầu <code>A\'</code> và ảnh gót chân <code>B\'</code> cắt tường tại vùng gương cần thiết <code>IJ</code>.',
      '📐 <b>Bước 3/4:</b> Trong tam giác <code>△MA\'B\'</code>, đoạn gương <code>IJ</code> là <b>đường trung bình</b> (bất biến dù học sinh đứng gần hay lùi xa gương!).',
      '🎯 <b>Bước 4/4:</b> Chiều cao tối thiểu của gương phẳng là <code>IJ = 164 ÷ 2</code> = <b>82 cm</b> (mép dưới cách sàn <code>76 cm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🪞 Thử chiều cao tấm gương <code>L</code> (treo từ mép trên 158 cm xuống):',
      min: 50, max: 110, step: 2, initVal: 60,
      stageValues: [60, 68, 76, 80, 82],
      render(L, st) {
        const floorY = 240;
        const yOf = (cm) => floorY - cm * 1.08;
        const xObj = 122, wx = 250, xImg = 378;
        const mirTopCm = 158;
        const mirBotCm = 158 - L;
        const fullSeen = L >= 82;
        const visibleDownTo = Math.max(0, 2 * mirBotCm - 152);
        const lowTouchCm = fullSeen ? 76 : mirBotCm;
        const lowSrcCm = fullSeen ? 0 : visibleDownTo;

        const svgBody = `
          <line x1="24" y1="${floorY}" x2="492" y2="${floorY}" stroke="var(--fg)" stroke-width="2"/>
          <line x1="${wx}" y1="34" x2="${wx}" y2="${floorY}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="${wx}" y="25" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--muted)">Mặt tường gương</text>

          <line x1="${xObj - 4}" y1="${yOf(0)}" x2="${xObj - 4}" y2="${yOf(148).toFixed(1)}" stroke="#0284c7" stroke-width="3.6"/>
          <circle cx="${xObj - 4}" cy="${yOf(156.2).toFixed(1)}" r="8.4" fill="#0284c7"/>
          <circle cx="${xObj}" cy="${yOf(164).toFixed(1)}" r="3.2" fill="#059669"/>
          <circle cx="${xObj}" cy="${yOf(152).toFixed(1)}" r="3.4" fill="#dc2626" stroke="#ffffff" stroke-width="1.1"/>
          <circle cx="${xObj}" cy="${yOf(0)}" r="3.2" fill="#0284c7"/>

          <text x="${xObj - 14}" y="${(yOf(164) - 2).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="800" fill="#059669">Đỉnh đầu A (164)</text>
          <text x="${xObj - 14}" y="${(yOf(152) + 6).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="800" fill="#dc2626">Mắt M (152)</text>
          <text x="${xObj - 14}" y="${yOf(0) - 6}" text-anchor="end" font-size="9.1" font-weight="800" fill="#0284c7">Gót chân B (0)</text>

          <line x1="${wx}" y1="${yOf(mirTopCm).toFixed(1)}" x2="${wx}" y2="${yOf(mirBotCm).toFixed(1)}" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/>
          ${[0.1, 0.3, 0.5, 0.7, 0.9].map(fr => {
            const hy = yOf(mirTopCm - L * fr);
            return `<line x1="${wx + 3}" y1="${hy.toFixed(1)}" x2="${wx + 10}" y2="${(hy + 7).toFixed(1)}" stroke="#64748b" stroke-width="1.2"/>`;
          }).join('')}
          <text x="${wx + 14}" y="${yOf(mirTopCm - L * 0.45).toFixed(1)}" font-size="9.2" font-weight="800" fill="#0284c7">Gương ${L}cm</text>

          <line x1="${xObj}" y1="${yOf(164).toFixed(1)}" x2="${wx}" y2="${yOf(158).toFixed(1)}" stroke="#059669" stroke-width="1.8" marker-end="url(#arr-green)"/>
          <line x1="${wx}" y1="${yOf(158).toFixed(1)}" x2="${xObj}" y2="${yOf(152).toFixed(1)}" stroke="#059669" stroke-width="1.8" marker-end="url(#arr-green)"/>

          <line x1="${xObj}" y1="${yOf(lowSrcCm).toFixed(1)}" x2="${wx}" y2="${yOf(lowTouchCm).toFixed(1)}" stroke="${fullSeen ? '#059669' : '#d97706'}" stroke-width="1.9" marker-end="${fullSeen ? 'url(#arr-green)' : 'url(#arr-amber)'}"/>
          <line x1="${wx}" y1="${yOf(lowTouchCm).toFixed(1)}" x2="${xObj}" y2="${yOf(152).toFixed(1)}" stroke="${fullSeen ? '#059669' : '#d97706'}" stroke-width="1.9" marker-end="${fullSeen ? 'url(#arr-green)' : 'url(#arr-amber)'}"/>

          ${st >= 1 ? `
            <line x1="${xImg}" y1="${yOf(0)}" x2="${xImg}" y2="${yOf(148).toFixed(1)}" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 3"/>
            <circle cx="${xImg}" cy="${yOf(156.2).toFixed(1)}" r="8.4" fill="none" stroke="#94a3b8" stroke-width="2.1" stroke-dasharray="4 2"/>
            <line x1="${wx}" y1="${yOf(158).toFixed(1)}" x2="${xImg}" y2="${yOf(164).toFixed(1)}" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="${xImg + 12}" y="${(yOf(164) + 3).toFixed(1)}" font-size="9.1" font-weight="800" fill="#059669">A' (164 cm)</text>
            <text x="${xImg + 12}" y="${yOf(96).toFixed(1)}" font-size="9.2" font-weight="700" fill="var(--muted)">Ảnh ảo A'B'</text>
            <text x="${xImg + 12}" y="${yOf(0) - 6}" font-size="9.1" font-weight="800" fill="var(--muted)">B' (0 cm)</text>
          ` : ''}

          ${st >= 2 ? `
            ${!fullSeen ? `<line x1="${xObj}" y1="${yOf(152).toFixed(1)}" x2="${wx}" y2="${yOf(76).toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 3"/>` : ''}
            <line x1="${wx}" y1="${yOf(76).toFixed(1)}" x2="${xImg}" y2="${yOf(0).toFixed(1)}" stroke="${fullSeen ? '#059669' : '#dc2626'}" stroke-width="1.5" stroke-dasharray="4 3"/>
            <circle cx="${wx}" cy="${yOf(158).toFixed(1)}" r="3.6" fill="#059669"/>
            <circle cx="${wx}" cy="${yOf(76).toFixed(1)}" r="3.6" fill="${fullSeen ? '#059669' : '#dc2626'}"/>
            <text x="${wx - 8}" y="${(yOf(158) - 5).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="800" fill="#059669">I (158)</text>
            <text x="${wx - 8}" y="${(yOf(76) + 13).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="800" fill="${fullSeen ? '#059669' : '#dc2626'}">J (76)</text>
          ` : ''}

          ${st >= 3 ? pillNote(280, 30, 218, 'Đường trung bình △MA\'B\': IJ = H ÷ 2', '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(280, 198, 218, 'Gương tối thiểu: L(min) = 82 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi gương dài <b>82 cm</b> (treo từ <code>J = 76 cm</code> đến <code>I = 158 cm</code>): cả hai tia sáng thật <code>A → I → M</code> và <code>B → J → M</code> đều phản xạ trọn vào mắt!`
          : `Thử gương dài <code>L = ${L} cm</code> (mép dưới cách sàn <code>${mirBotCm} cm</code>): ${fullSeen ? 'tia sáng từ gót chân B(0) phản xạ tại J(76) đi trọn vào mắt M(152)!' : `tia phản xạ qua mép dưới gương chỉ mới thấy tới độ cao <code>${visibleDownTo} cm</code> cách sàn (chưa thấy gót chân B!)`}.`;
        return { valText: `L = ${L} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 104-3: Nguyên lý Fermat tia phản xạ ngắn nhất */
  window.VARIANT_STAGE_CAPTIONS['104-3'] = {
    title: 'Nguyên Lý Fermat: Đường Truyền Tia Phản Xạ Ngắn Nhất Qua Ảnh Đối Xứng S\'',
    guide: 'Kéo thanh trượt dịch chuyển điểm chạm gương <code>x = AI</code> dọc mặt gương phẳng để quan sát tổng đường đi <code>SI + IM</code> đạt cực tiểu khi thẳng hàng với ảnh đối xứng <code>S\'</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Điểm sáng <code>S</code> (cao <code>5 cm</code>) và máy thu <code>M</code> (cao <code>13 cm</code>) đặt trên gương ngang <code>AB = 24 cm</code>. Kéo thử điểm chạm gương <code>AI = x</code>!',
      '👣 <b>Bước 1/4:</b> Dựng ảnh ảo <code>S\'</code> đối xứng với <code>S</code> qua gương phẳng (<code>AS\' = AS = 5 cm</code>) ⇒ Với mọi điểm <code>I</code>, ta luôn có <code>SI = S\'I</code>!',
      '🔎 <b>Bước 2/4:</b> Tổng đường đi <code>SI + IM = S\'I + IM ≥ S\'M</code> đạt nhỏ nhất (và góc tới bằng góc phản xạ) khi <code>S\', I, M</code> thẳng hàng!',
      '📐 <b>Bước 3/4:</b> Dựng tam giác vuông <code>△S\'HM</code> có cạnh ngang <code>24 cm</code> và cạnh đứng <code>h₁ + h₂ = 5 + 13 = 18 cm</code>.',
      '🎯 <b>Bước 4/4:</b> Theo định lý Pythagore: <code>S\'M = √(24² + 18²) = √900</code> = <b>30 cm</b> (tại <code>AI = 20/3 ≈ 6.67 cm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📍 Thử vị trí điểm tới <code>x = AI</code> trên gương:',
      min: 1, max: 22, step: 0.5, initVal: 17,
      stageValues: [17, 13, 9.5, 7.5, 6.6667],
      render(xRaw, st) {
        const x = st === 4 ? (20 / 3) : xRaw;
        const mirY = 166;
        const sc = 7.2; // px per cm
        const ax = 86, bx = 86 + 24 * sc; // 258.8
        const ix = ax + x * sc;
        const sy = mirY - 5 * sc, sPy = mirY + 5 * sc, my = mirY - 13 * sc;
        const d1 = Math.hypot(x, 5), d2 = Math.hypot(24 - x, 13);
        const tot = d1 + d2;

        const svgBody = `
          <line x1="56" y1="${mirY}" x2="294" y2="${mirY}" stroke="#0284c7" stroke-width="3.2"/>
          ${[68, 96, 124, 152, 180, 208, 236, 264, 286].map(hx => `<line x1="${hx}" y1="${mirY}" x2="${hx - 7}" y2="${mirY + 8}" stroke="#64748b" stroke-width="1.2"/>`).join('')}
          <line x1="${ix.toFixed(1)}" y1="${mirY - 46}" x2="${ix.toFixed(1)}" y2="${mirY}" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <text x="${ax}" y="${mirY + 18}" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--fg)">A(0)</text>
          <text x="${bx.toFixed(1)}" y="${mirY + 18}" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--fg)">B(24cm)</text>

          <line x1="${ax}" y1="${sy.toFixed(1)}" x2="${ax}" y2="${mirY}" stroke="var(--muted)" stroke-dasharray="3 3"/>
          <line x1="${bx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${mirY}" stroke="var(--muted)" stroke-dasharray="3 3"/>

          <line x1="${ax}" y1="${sy.toFixed(1)}" x2="${ix.toFixed(1)}" y2="${mirY}" stroke="#d97706" stroke-width="2.3" marker-end="url(#arr-amber)"/>
          <line x1="${ix.toFixed(1)}" y1="${mirY}" x2="${bx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#d97706" stroke-width="2.3" marker-end="url(#arr-amber)"/>
          <circle cx="${ix.toFixed(1)}" cy="${mirY}" r="4.2" fill="#dc2626"/>
          <text x="${ix.toFixed(1)}" y="${mirY - 8}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">I</text>

          <circle cx="${ax}" cy="${sy.toFixed(1)}" r="5.5" fill="#f59e0b"/>
          <text x="${ax - 10}" y="${sy.toFixed(1)}" text-anchor="end" font-size="9.6" font-weight="800" fill="#d97706">S (5cm)</text>
          <circle cx="${bx.toFixed(1)}" cy="${my.toFixed(1)}" r="5.5" fill="#059669"/>
          <text x="${(bx + 10).toFixed(1)}" y="${(my + 4).toFixed(1)}" font-size="9.6" font-weight="800" fill="#059669">M (13cm)</text>

          ${st >= 1 ? `
            <line x1="${ax}" y1="${mirY}" x2="${ax}" y2="${sPy.toFixed(1)}" stroke="#7c3aed" stroke-dasharray="3 3"/>
            <line x1="${ax}" y1="${sPy.toFixed(1)}" x2="${ix.toFixed(1)}" y2="${mirY}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3"/>
            <circle cx="${ax}" cy="${sPy.toFixed(1)}" r="5" fill="none" stroke="#7c3aed" stroke-width="2"/>
            <text x="${ax - 10}" y="${(sPy + 4).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="800" fill="#7c3aed">S' (−5cm)</text>
          ` : ''}

          ${st >= 2 ? `
            <line x1="${ax}" y1="${sPy.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3"/>
          ` : ''}

          ${st >= 3 ? `
            <line x1="${ax}" y1="${sPy.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${sPy.toFixed(1)}" stroke="#059669" stroke-width="1.4"/>
            <line x1="${bx.toFixed(1)}" y1="${mirY}" x2="${bx.toFixed(1)}" y2="${sPy.toFixed(1)}" stroke="#059669" stroke-width="1.4"/>
            <text x="${((ax + bx) / 2).toFixed(1)}" y="${(sPy + 15).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Cạnh ngang = 24 cm</text>
          ` : ''}

          <rect x="316" y="34" width="186" height="210" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="330" y="58" font-size="10.2" font-weight="800" fill="var(--fg)">Quãng Đường Thử SI + IM</text>
          <text x="330" y="84" font-size="9.6" fill="var(--fg)">• AI = ${x.toFixed(2)} cm</text>
          <text x="330" y="106" font-size="9.6" fill="var(--fg)">• SI = ${d1.toFixed(2)} cm</text>
          <text x="330" y="128" font-size="9.6" fill="var(--fg)">• IM = ${d2.toFixed(2)} cm</text>
          <text x="330" y="152" font-size="10" font-weight="800" fill="#d97706">• Tổng = ${tot.toFixed(2)} cm</text>
          ${st >= 3 ? `<text x="330" y="178" font-size="9.5" font-weight="700" fill="#7c3aed">√(24² + 18²) = √900</text>` : ''}
          ${st === 4 ? badgeStage4(326, 198, 166, 'S\'M = 30 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi <code>S', I, M</code> thẳng hàng (<code>AI = 20/3 ≈ 6.67 cm</code>): góc tới bằng góc phản xạ và quãng đường đạt cực tiểu <b>30 cm</b>!`
          : `Thử điểm chạm <code>AI = ${x.toFixed(2)} cm</code>: tổng đường gấp khúc <code>SI + IM = ${tot.toFixed(2)} cm</code> (góc tới và góc phản xạ chưa bằng nhau).`;
        return { valText: `AI = ${x.toFixed(2)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 104-4: Hệ hai gương phẳng góc 18° */
  window.VARIANT_STAGE_CAPTIONS['104-4'] = {
    title: 'Hệ Hai Gương Phẳng Hợp Góc Nhọn α = 18° & Quạt Trải Phẳng Gương Ảo',
    guide: 'Kéo thanh trượt hành trình tia sáng để quan sát tia phản xạ dích dắc trong hốc hai gương phẳng hợp góc <code>18°</code> tương đương một đường thẳng cắt qua quạt gương ảo.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tia sáng đi vào song song với gương <code>G₁</code>, chạm gương <code>G₂</code> (góc giữa hai gương <code>α = 18°</code>). Kéo thanh trượt hành trình tia sáng!',
      '👣 <b>Bước 1/4:</b> Phương pháp trải gương: lật đối xứng liên tiếp tạo quạt các vạch gương ảo ở các góc <code>18°, 36°, 54°, …</code> quanh đỉnh <code>O</code>; đường đi tia sáng duỗi thành 1 đường thẳng ngang!',
      '🔎 <b>Bước 2/4:</b> Ở lần chạm thứ 5 (vạch quạt <code>5 × 18° = 90°</code>), tia sáng đập <b>vuông góc</b> vào gương <code>G₂</code>!',
      '📐 <b>Bước 3/4:</b> Tia sáng bật ngược trùng khít lộ trình cũ ra ngoài qua các vạch quạt <code>108°, 126°, 144°, 162°</code> (còn vạch <code>180°</code> song song với đường ngang nên không cắt!).',
      '🎯 <b>Bước 4/4:</b> Đường thẳng ngang cắt đúng 9 vạch quạt (<code>18°..162°</code>) tương ứng tổng cộng <b>9 lần phản xạ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔦 Tiến trình truyền tia sáng qua hệ gương:',
      min: 15, max: 100, step: 5, initVal: 25,
      stageValues: [25, 45, 56, 85, 100],
      render(pct, st) {
        // Lowered O(268, 240), fanR = 144, labelR = 157 -> highest label 90° is at y = 83, zero collision with top-left pillNote!
        const ox = 268, oy = 240, rayY = 198, h = oy - rayY; // h = 42 px
        const fanR = 144, lblR = 157;
        const endX = 486 - (pct / 100) * 392;
        const rad18 = (18 * Math.PI) / 180;
        const g2Len = 212;
        const g2EndX = ox + g2Len * Math.cos(rad18);
        const g2EndY = oy - g2Len * Math.sin(rad18);

        let hits = 0;
        let fanSvg = '';
        const bouncePts = [];
        for (let k = 1; k <= 9; k++) {
          const deg = k * 18;
          const rad = (deg * Math.PI) / 180;
          const lx = ox + fanR * Math.cos(rad);
          const ly = oy - fanR * Math.sin(rad);
          const ix = ox + h / Math.tan(rad);
          const rk = h / Math.sin(rad);
          // Physical point inside wedge: odd k on G2 (18°), even k on G1 (0°)
          const pkX = (k % 2 === 1) ? (ox + rk * Math.cos(rad18)) : (ox + rk);
          const pkY = (k % 2 === 1) ? (oy - rk * Math.sin(rad18)) : oy;
          bouncePts.push({ x: pkX, y: pkY });

          const hit = endX <= ix;
          if (hit) hits++;
          if (st >= 1 && k > 1) {
            fanSvg += `
              <line x1="${ox}" y1="${oy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="${k === 5 ? 'rgba(220,38,38,0.55)' : 'var(--border)'}" stroke-width="${k === 5 ? 1.7 : 1.3}" stroke-dasharray="4 3"/>
              <text x="${(ox + lblR * Math.cos(rad)).toFixed(1)}" y="${(oy - lblR * Math.sin(rad) + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="700" fill="${k === 5 ? '#dc2626' : 'var(--muted)'}">${deg}°</text>
            `;
          }
          if (hit && (st >= 1 || k === 1)) {
            fanSvg += `<circle cx="${ix.toFixed(1)}" cy="${rayY}" r="${k === 5 ? 4.8 : 3.5}" fill="${k === 5 ? '#dc2626' : '#10b981'}"/>`;
          }
        }

        // Physical zig-zag path inside the real 18° wedge G1-O-G2 up to min(hits, 5) + return leg
        let physPoly = `492,${rayY}`;
        const nIn = Math.min(hits, 5);
        for (let i = 0; i < nIn; i++) {
          physPoly += ` ${bouncePts[i].x.toFixed(1)},${bouncePts[i].y.toFixed(1)}`;
        }
        let physRet = '';
        if (hits > 5) {
          physRet = `${bouncePts[4].x.toFixed(1)},${bouncePts[4].y.toFixed(1)}`;
          for (let i = 5; i < hits; i++) {
            physRet += ` ${bouncePts[i].x.toFixed(1)},${bouncePts[i].y.toFixed(1)}`;
          }
          if (hits === 9) {
            physRet += ` 492,${(rayY + 3).toFixed(1)}`;
          }
        }

        const svgBody = `
          ${fanSvg}

          <line x1="${ox}" y1="${oy}" x2="492" y2="${oy}" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
          ${[300, 340, 380, 420, 460].map(hx => `<line x1="${hx}" y1="${oy}" x2="${hx - 6}" y2="${oy + 7}" stroke="#64748b" stroke-width="1.1"/>`).join('')}
          <text x="492" y="${oy + 18}" text-anchor="end" font-size="9.4" font-weight="800" fill="#0284c7">Gương thật G₁ (0°)</text>

          <line x1="${ox}" y1="${oy}" x2="${g2EndX.toFixed(1)}" y2="${g2EndY.toFixed(1)}" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
          ${[45, 85, 125, 165, 200].map(r => {
            const bx = ox + r * Math.cos(rad18), by = oy - r * Math.sin(rad18);
            return `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx - 5).toFixed(1)}" y2="${(by - 6).toFixed(1)}" stroke="#64748b" stroke-width="1.1"/>`;
          }).join('')}
          <text x="${(g2EndX + 2).toFixed(1)}" y="${(g2EndY - 8).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="800" fill="#0284c7">Gương thật G₂ (18°)</text>

          ${st >= 3 ? `
            <line x1="${ox}" y1="${oy}" x2="30" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
            <text x="30" y="${oy + 18}" font-size="9.1" font-weight="700" fill="var(--muted)">Vạch 180° (Song song, không cắt!)</text>
          ` : ''}

          <polyline points="${physPoly}" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          ${physRet ? `<polyline points="${physRet}" fill="none" stroke="#059669" stroke-width="1.7" stroke-dasharray="3 2"/>` : ''}
          ${hits >= 5 ? `<circle cx="${bouncePts[4].x.toFixed(1)}" cy="${bouncePts[4].y.toFixed(1)}" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>` : ''}

          <line x1="492" y1="${rayY}" x2="${endX.toFixed(1)}" y2="${rayY}" stroke="#d97706" stroke-width="2.3" stroke-dasharray="${st >= 1 ? '6 3' : '0'}" marker-end="url(#arr-amber)"/>
          <text x="492" y="${rayY + 14}" text-anchor="end" font-size="9.1" font-weight="800" fill="#d97706">Tia tới ∥ G₁</text>

          <circle cx="${ox}" cy="${oy}" r="4.5" fill="var(--fg)"/>
          <text x="${ox}" y="${oy + 18}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Đỉnh O (α = 18°)</text>

          ${st === 1 ? pillNote(20, 16, 250, 'Trải phẳng: đường gấp khúc thành tia thẳng!', '#0284c7') : ''}
          ${st === 2 ? pillNote(20, 16, 244, 'Lần #5 tại 90°: Đập vuông góc vào G₂!', '#dc2626') : ''}
          ${st === 3 ? pillNote(20, 16, 252, 'Quay ra cắt tiếp 108°, 126°, 144°, 162°', '#059669') : ''}
          ${st === 4 ? badgeStage4(20, 14, 252, 'Cắt 9 vạch (18°..162°) ⇒ 9 lần!') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tia trải thẳng cắt đúng 9 vạch quạt (<code>18°..162°</code>) tương ứng 9 lần nảy gấp khúc trong góc nhọn <code>G₁OG₂</code> ⇒ <b>9 lần phản xạ</b>!`
          : `Tiến trình đường truyền: <code>${pct}%</code> — tia sáng đã phản xạ <code>${hits}</code> lần giữa hai gương <code>G₁, G₂</code> tính tới vị trí hiện tại.`;
        return { valText: `${pct}%`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 105 — TẦN SỐ ÂM & TIẾNG VANG SONAR (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_105_echo = [
    '🖼️ <b>Bước 0/4 (Phát xung Sonar):</b> Tàu khảo sát phát xung siêu âm <code>40 kHz</code> (<code>v = 1500 m/s</code>) thẳng đứng xuống đáy đại dương. Kéo thanh trượt thời gian <code>t</code>!',
    '👣 <b>Bước 1/4 (Chạm đáy biển tại nửa hành trình):</b> Tại <code>t = 0.90 s</code>, xung siêu âm chạm đúng mặt đáy đại dương ở độ sâu <code>h</code>.',
    '🔎 <b>Bước 2/4 (Phản xạ khứ hồi):</b> Xung siêu âm dội ngược từ đáy biển hướng thẳng đứng lên đầu thu dưới đáy tàu (tổng đường đi khứ hồi là <code>2h</code>).',
    '📐 <b>Bước 3/4 (Thu tín hiệu tại Δt = 1.80 s):</b> Tổng quãng đường sóng đi và về trong <code>1.80 s</code> là <code>S = 1500 × 1.80 = 2700 m = 2h</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Khi xung phản xạ chạm đáy tàu trên mặt cắt đại dương, chia đôi quãng đường khứ hồi <code>h = S ÷ 2 = 2700 ÷ 2</code> chốt độ sâu <b>h = 1350 m</b>!'
  ];

  window.VIZ_REGISTRY.phys_105_echo = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌊 Thời gian truyền xung siêu âm <code>t</code>:',
      min: 0.2, max: 1.8, step: 0.05, initVal: 0.55,
      stageValues: [0.55, 0.9, 1.35, 1.8, 1.8],
      render(t, st) {
        const seaTop = 58, seaBot = 228;
        const span = seaBot - seaTop; // 170 px
        const goingDown = t <= 0.9;
        const pulseY = goingDown
          ? seaTop + (t / 0.9) * span
          : seaBot - ((t - 0.9) / 0.9) * span;
        const sTravel = 1500 * t;

        const svgBody = `
          <rect x="26" y="${seaTop}" width="234" height="${span}" rx="6" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.5"/>
          <path d="M 26 ${seaBot} L 70 222 L 125 228 L 190 228 L 260 223 L 260 246 L 26 246 Z" fill="rgba(120,113,108,0.45)"/>
          <text x="143" y="242" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Đáy đại dương</text>

          <polygon points="104,58 182,58 194,40 92,40" fill="#0284c7"/>
          <rect x="128" y="26" width="28" height="14" rx="2" fill="#d97706"/>
          <text x="143" y="21" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Tàu Sonar (40 kHz)</text>

          <line x1="143" y1="${seaTop}" x2="143" y2="${seaBot}" stroke="var(--muted)" stroke-dasharray="4 3"/>
          <path d="M 121 ${pulseY.toFixed(1)} Q 143 ${(pulseY + (goingDown ? 12 : -12)).toFixed(1)} 165 ${pulseY.toFixed(1)}" fill="none" stroke="${goingDown ? '#0284c7' : '#059669'}" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="143" cy="${pulseY.toFixed(1)}" r="4.5" fill="${goingDown ? '#0284c7' : '#059669'}"/>

          <rect x="280" y="34" width="218" height="212" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="294" y="56" font-size="10.3" font-weight="800" fill="var(--fg)">Máy Hiện Sóng Sonar A(t)</text>
          <line x1="296" y1="126" x2="482" y2="126" stroke="var(--fg)" stroke-width="1.4"/>
          <polyline points="296,126 308,126 312,84 316,126 ${t >= 1.78 ? '456,126 460,92 464,126 480,126' : '480,126'}" fill="none" stroke="#059669" stroke-width="2"/>
          <text x="312" y="141" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Phát 0s</text>
          ${t >= 1.78 ? `<text x="460" y="141" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Thu 1.8s</text>` : ''}

          <text x="294" y="166" font-size="9.6" fill="var(--fg)">• v(nước biển) = 1500 m/s</text>
          <text x="294" y="186" font-size="9.6" fill="#0284c7" font-weight="700">• Quãng đường sóng đi: ${sTravel.toFixed(0)} m</text>
          ${st >= 3 ? `<text x="294" y="206" font-size="9.6" fill="#7c3aed" font-weight="800">• Khứ hồi: 2h = 2700 m</text>` : ''}
          ${st === 4 ? badgeStage4(296, 214, 188, 'Độ sâu h = 1350 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Sau <code>Δt = 1.80 s</code>: tổng đường đi khứ hồi <code>2h = 2700 m</code> ⇒ Độ sâu đáy biển <b>h = 1350 m</b>!`
          : `Tại <code>t = ${t.toFixed(2)} s</code>: xung siêu âm đang ${goingDown ? 'truyền thẳng xuống đáy biển' : 'phản xạ ngược lên mặt biển'}, tổng quãng đường sóng đã đi là <code>${sTravel.toFixed(0)} m</code>.`;
        return { valText: `${t.toFixed(2)} s`, svgBody, readoutHtml };
      }
    });
  };

  /* 105-2: Tiếng gõ ống thép 2 môi trường */
  window.VARIANT_STAGE_CAPTIONS['105-2'] = {
    title: 'Đua Tốc Độ Truyền Âm Một Chiều Qua Thành Ống Thép & Không Khí',
    guide: 'Kéo thanh trượt thử chiều dài đường ống thép <code>L</code> để đối chiếu cuộc đua truyền âm một chiều trong thành thép và trong không khí tới khi khớp độ trễ thời gian.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nhát búa gõ ở đầu ống phát đồng thời sóng âm trong thép (<code>v₂ = 5100 m/s</code>) và trong không khí (<code>v₁ = 340 m/s</code>). Kéo thử chiều dài ống <code>L</code>!',
      '👣 <b>Bước 1/4:</b> Nhận xét tỉ số vàng: <code>5100 ÷ 340 = 15</code> ⇒ Âm đi trong không khí tốn thời gian gấp đúng <code>15 lần</code> âm đi trong thép (<code>t₁ = 15 t₂</code>)!',
      '🔎 <b>Bước 2/4:</b> Quan sát khoảng cách tách đôi giữa mặt sóng đỏ (trong thép) và mặt sóng lam (trong khí): hiệu thời gian tới đầu thu là <code>Δt = t₁ − t₂ = 15t₂ − t₂ = 14t₂</code>.',
      '📐 <b>Bước 3/4:</b> Với <code>Δt = 2.80 s</code>, suy ra thời gian âm truyền trong thép là <code>t₂ = 2.80 ÷ 14 = 0.20 s</code> (và trong không khí là <code>3.00 s</code>).',
      '🎯 <b>Bước 4/4:</b> Tại vạch đích có độ trễ <code>Δt = 2.80 s</code> trên thước đo ống, nhân <code>L = v₂·t₂ = 5100 × 0.20</code> xác định chính xác chiều dài đường ống thép <b>1020 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔧 Thử chiều dài đường ống thép <code>L</code>:',
      min: 340, max: 1360, step: 34, initVal: 680,
      stageValues: [680, 816, 918, 986, 1020],
      render(L, st) {
        const tAir = L / 340;
        const tSteel = L / 5100;
        const dt = tAir - tSteel;
        const pipeW = 120 + ((L - 340) / 1020) * 320;

        const svgBody = `
          <rect x="26" y="28" width="468" height="114" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="40" y="48" font-size="10.2" font-weight="800" fill="var(--fg)">Mô Hình Đường Ống Thép Dài L = ${L} m</text>

          <line x1="36" y1="54" x2="46" y2="70" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="42" y="66" width="9" height="6" rx="1.5" fill="#475569"/>
          <path d="M 40 60 Q 34 68 40 76" fill="none" stroke="#f59e0b" stroke-width="1.4"/>
          <rect x="52" y="68" width="${pipeW.toFixed(1)}" height="22" rx="2" fill="#64748b" stroke="var(--fg)" stroke-width="1.6"/>
          <ellipse cx="52" cy="79" rx="4.5" ry="11" fill="#94a3b8" stroke="var(--fg)" stroke-width="1.4"/>
          <ellipse cx="${(52 + pipeW).toFixed(1)}" cy="79" rx="4.5" ry="11" fill="#475569" stroke="var(--fg)" stroke-width="1.4"/>
          ${[0.25, 0.5, 0.75].map(fr => `<path d="M ${(52 + pipeW * fr).toFixed(1)} 71 Q ${(57 + pipeW * fr).toFixed(1)} 79 ${(52 + pipeW * fr).toFixed(1)} 87" fill="none" stroke="#fbbf24" stroke-width="1.5"/>`).join('')}
          <line x1="58" y1="79" x2="${(44 + pipeW).toFixed(1)}" y2="79" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#arr-amber)"/>
          <text x="${clamp(52 + pipeW / 2, 175, 336).toFixed(1)}" y="62" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">Sóng trong thép: v₂ = 5100 m/s (t₂ = ${tSteel.toFixed(2)} s)</text>

          ${[0.22, 0.48, 0.74].map(fr => `<path d="M ${(52 + pipeW * fr).toFixed(1)} 105 Q ${(58 + pipeW * fr).toFixed(1)} 112 ${(52 + pipeW * fr).toFixed(1)} 119" fill="none" stroke="#38bdf8" stroke-width="1.4"/>`).join('')}
          <line x1="56" y1="112" x2="${(44 + pipeW).toFixed(1)}" y2="112" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="6 3" marker-end="url(#arr-blue)"/>
          <circle cx="${(56 + pipeW).toFixed(1)}" cy="96" r="5.5" fill="none" stroke="#059669" stroke-width="1.8"/>
          <text x="${clamp(52 + pipeW / 2, 180, 336).toFixed(1)}" y="132" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Sóng trong không khí: v₁ = 340 m/s (t₁ = ${tAir.toFixed(2)} s)</text>

          <rect x="26" y="154" width="468" height="104" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="40" y="176" font-size="10.2" font-weight="800" fill="var(--fg)">So Sánh Độ Trễ Hai Tiếng Gõ Δt = t₁ − t₂</text>
          <text x="40" y="200" font-size="9.8" fill="var(--fg)">• Với L = ${L} m ⇒ Độ trễ đo được: <tspan font-weight="800" fill="#7c3aed">Δt = ${dt.toFixed(2)} giây</tspan> (Mục tiêu đề bài: 2.80 giây)</text>
          ${st >= 1 ? `<text x="40" y="222" font-size="9.5" font-weight="700" fill="#059669">• Tỉ số tốc độ: v₂ = 15 v₁ ⇒ Δt = 14 t₂</text>` : ''}
          ${st >= 3 && st < 4 ? `<text x="40" y="242" font-size="9.5" font-weight="700" fill="#d97706">• Cần t₂ = 2.80 ÷ 14 = 0.20 s (t₁ = 3.00 s)</text>` : ''}
          ${st === 4 ? badgeStage4(268, 218, 212, 'Khớp Δt = 2.8 s ⇒ L = 1020 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>L = 1020 m</code>: <code>t<sub>kk</sub> = 3.00 s</code>, <code>t<sub>thép</sub> = 0.20 s</code> ⇒ Độ trễ <code>3.00 − 0.20 = 2.80 s</code> ⇒ <b>L = 1020 m</b>!`
          : `Thử chiều dài ống <code>L = ${L} m</code>: âm trong thép tới sau <code>${tSteel.toFixed(2)} s</code>, âm không khí tới sau <code>${tAir.toFixed(2)} s</code> ⇒ Cách nhau <code>Δt = ${dt.toFixed(2)} s</code>.`;
        return { valText: `L = ${L} m`, svgBody, readoutHtml };
      }
    });
  };

  /* 105-3: Hai vách núi song song */
  window.VARIANT_STAGE_CAPTIONS['105-3'] = {
    title: 'Phản Xạ Sóng Âm Giữa Hai Vách Núi Đá Song Song',
    guide: 'Kéo thanh trượt thời gian <code>t</code> sau tiếng pháo hiệu để theo dõi hai mặt sóng âm tách sang hai bên, phản xạ trên hai vách núi song song rồi lần lượt quay về.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nhà địa chất nổ pháo hiệu tại <code>M</code> giữa hai vách núi song song (<code>v = 340 m/s</code>). Kéo thanh trượt thời gian <code>t</code>!',
      '👣 <b>Bước 1/4:</b> Lúc <code>t₁ = 1.20 s</code>, sóng phản xạ từ vách núi gần (bên trái) về tới <code>M</code> ⇒ <code>d₁ = 340 × 1.2 ÷ 2 = 204 m</code>.',
      '🔎 <b>Bước 2/4:</b> Tiếng vang thứ hai đến "sau đó thêm 0.8 s", tức tại thời điểm tuyệt đối <code>t₂ = 1.2 + 0.8 = 2.00 s</code> kể từ lúc nổ pháo!',
      '📐 <b>Bước 3/4:</b> Lúc <code>t₂ = 2.00 s</code>, sóng phản xạ từ vách núi xa (bên phải) về tới <code>M</code> ⇒ <code>d₂ = 340 × 2.0 ÷ 2 = 340 m</code>.',
      '🎯 <b>Bước 4/4:</b> Cộng hai mũi tên kích thước ngang từ điểm nổ <code>M</code> tới hai vách đá trên sơ đồ thung lũng cho tổng khoảng cách <code>D = d₁ + d₂ = 204 + 340</code> = <b>544 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian tính từ lúc nổ pháo <code>t</code>:',
      min: 0.2, max: 2.4, step: 0.1, initVal: 0.7,
      stageValues: [0.7, 1.2, 1.6, 2.0, 2.0],
      render(t, st) {
        const lx = 66, rx = 454, mx = 211.5;
        const pxPerM = (rx - lx) / 544;
        const distM = 340 * t * pxPerM;
        const dL = mx - lx, dR = rx - mx;
        const xWaveL = distM <= dL ? (mx - distM) : Math.min(rx, lx + (distM - dL));
        const xWaveR = distM <= dR ? (mx + distM) : Math.max(lx, rx - (distM - dR));

        const svgBody = `
          <rect x="44" y="42" width="22" height="176" rx="3" fill="#64748b"/>
          <rect x="454" y="42" width="22" height="176" rx="3" fill="#64748b"/>
          <line x1="44" y1="218" x2="476" y2="218" stroke="var(--fg)" stroke-width="2"/>
          <text x="55" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Vách 1</text>
          <text x="465" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Vách 2</text>

          <line x1="${mx}" y1="68" x2="${mx}" y2="218" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${mx}" cy="186" r="5.5" fill="#d97706"/>
          <line x1="${mx}" y1="192" x2="${mx}" y2="218" stroke="#d97706" stroke-width="2.4"/>
          <text x="${mx}" y="233" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">Vị trí M</text>

          <text x="${((lx + mx) / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">← Sóng nhánh trái</text>
          <line x1="${xWaveL.toFixed(1)}" y1="104" x2="${xWaveL.toFixed(1)}" y2="174" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>

          <text x="${((mx + rx) / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Sóng nhánh phải →</text>
          <line x1="${xWaveR.toFixed(1)}" y1="120" x2="${xWaveR.toFixed(1)}" y2="188" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>

          ${st >= 1 ? `
            <line x1="${lx}" y1="204" x2="${mx}" y2="204" stroke="#0284c7" stroke-width="1.8" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)"/>
            <text x="${((lx + mx) / 2).toFixed(1)}" y="197" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">d₁ = 204 m (1.2s)</text>
          ` : ''}
          ${st >= 2 ? pillNote(142, 36, 240, 't₂ = 1.2 + 0.8 = 2.0 s kể từ lúc phát nổ!', '#d97706') : ''}
          ${st >= 3 ? `
            <line x1="${mx}" y1="204" x2="${rx}" y2="204" stroke="#7c3aed" stroke-width="1.8" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
            <text x="${((mx + rx) / 2).toFixed(1)}" y="197" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">d₂ = 340 m (2.0s)</text>
          ` : ''}
          ${st === 4 ? badgeStage4(154, 240, 214, 'D = 204 + 340 = 544 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Vách trái cách <code>204 m</code>, vách phải cách <code>340 m</code> ⇒ Khoảng cách giữa hai vách núi <b>D = 544 m</b>!`
          : `Lúc <code>t = ${t.toFixed(1)} s</code>: mỗi mặt sóng đã truyền được tổng quãng đường <code>${(340 * t).toFixed(0)} m</code> (${t >= 1.2 ? 'đã nghe tiếng vang 1 lúc 1.2 s' : 'chưa có tiếng vang nào về tới M'}${t >= 2.0 ? ' và tiếng vang 2 lúc 2.0 s' : ''}).`;
        return { valText: `t = ${t.toFixed(1)} s`, svgBody, readoutHtml };
      }
    });
  };

  /* 105-4: Tàu hỏa kéo còi trước vách núi */
  window.VARIANT_STAGE_CAPTIONS['105-4'] = {
    title: 'Tiếng Vang Khi Đầu Máy Xe Lửa Đang Tiến Về Phía Vách Núi',
    guide: 'Kéo thanh trượt thời gian <code>t</code> kể từ lúc kéo còi để quan sát mặt sóng âm lao tới vách núi rồi dội ngược lại đón gặp đúng đầu máy xe lửa đang tiến lên.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tàu chạy đều <code>u = 72 km/h = 20 m/s</code> kéo còi tại <code>A</code> hướng về vách núi <code>H</code> (<code>v<sub>âm</sub> = 340 m/s</code>). Kéo thanh trượt thời gian <code>t</code>!',
      '👣 <b>Bước 1/4:</b> Trong <code>Δt = 4.0 s</code>, đầu tàu tiến từ <code>A</code> đến <code>B</code> được đoạn <code>AB = 20 × 4.0 = 80 m</code>, còn sóng âm đi được tổng cộng <code>1360 m</code>.',
      '🔎 <b>Bước 2/4:</b> Theo dõi đường gấp khúc tia âm trên hình: sóng truyền <code>A → H</code> (<code>L₁ + 80 m</code>) rồi dội ngược <code>H → B</code> (<code>L₁</code>) gặp đúng mũi tàu vừa tới <code>B</code>!',
      '📐 <b>Bước 3/4:</b> Phương trình khép kín: <code>(L₁ + 80) + L₁ = 1360 ⇒ 2 L₁ = 1280</code> (lúc phát còi cách <code>L₀ = 720 m</code>).',
      '🎯 <b>Bước 4/4:</b> Ngay tại thời điểm nghe thấy tiếng vang (tại <code>B</code>), đầu tàu cách vách núi <b>L₁ = 640 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚂 Thời gian kể từ lúc kéo còi <code>t</code>:',
      min: 0.4, max: 4.0, step: 0.2, initVal: 1.2,
      stageValues: [1.2, 2.0, 3.0, 3.8, 4.0],
      render(t, st) {
        // A at x = 74, Cliff H at x = 448 (720 m -> 374 px), B at x = 74 + 80*(374/720) = 115.6 (or clearer schematic separation 138)
        const ax = 74, hx = 448, sc = (hx - ax) / 720;
        const bx = ax + 80 * sc; // 115.6 -> 41.6 px ahead of ax, cleanly clearing 34px-wide ghost train!
        const trainX = ax + 20 * t * sc;
        const sSound = 340 * t;
        const soundX = sSound <= 720 ? (ax + sSound * sc) : Math.max(trainX, hx - (sSound - 720) * sc);

        const svgBody = `
          <polygon points="${hx},44 496,44 496,206 ${hx},206" fill="rgba(100,116,139,0.45)" stroke="var(--fg)" stroke-width="1.8"/>
          <text x="472" y="130" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Vách núi</text>
          <line x1="22" y1="206" x2="496" y2="206" stroke="var(--fg)" stroke-width="2.2"/>

          <rect x="${ax - 34}" y="178" width="34" height="24" rx="4" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 2" opacity="0.72"/>
          <text x="${ax - 17}" y="172" text-anchor="middle" font-size="9" font-weight="700" fill="var(--muted)">t=0</text>
          <line x1="${ax}" y1="88" x2="${ax}" y2="206" stroke="var(--muted)" stroke-dasharray="3 3"/>
          <text x="${ax - 6}" y="221" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">A (t=0)</text>

          <line x1="${bx.toFixed(1)}" y1="120" x2="${bx.toFixed(1)}" y2="206" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 3"/>
          <text x="${(bx + 4).toFixed(1)}" y="221" font-size="9.2" font-weight="800" fill="#0284c7">B (4.0s: +80m)</text>

          <rect x="${(trainX - 34).toFixed(1)}" y="178" width="34" height="24" rx="4" fill="#0284c7"/>
          <circle cx="${(trainX - 26).toFixed(1)}" cy="204" r="2.8" fill="#0f172a"/>
          <circle cx="${(trainX - 8).toFixed(1)}" cy="204" r="2.8" fill="#0f172a"/>
          <text x="${(trainX - 17).toFixed(1)}" y="193" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">Tàu</text>

          <line x1="${ax}" y1="98" x2="${(sSound <= 720 ? soundX : hx).toFixed(1)}" y2="98" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>
          <text x="260" y="91" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">Tia âm đi: A → Vách núi</text>

          ${sSound > 720 ? `
            <line x1="${hx}" y1="124" x2="${soundX.toFixed(1)}" y2="124" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>
            <text x="282" y="138" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Tia âm phản xạ: Vách núi → B</text>
          ` : ''}
          <circle cx="${soundX.toFixed(1)}" cy="${sSound <= 720 ? 98 : 124}" r="4.8" fill="${sSound <= 720 ? '#d97706' : '#059669'}"/>

          ${st >= 1 ? pillNote(66, 26, 300, 'Sau 4.0 s: Tàu tiến AB = 80 m • Âm đi 1360 m', '#0284c7') : ''}
          ${st >= 2 ? pillNote(66, 52, 300, 'Quãng đường âm: (L₁ + 80) + L₁ = 1360 m', '#7c3aed') : ''}
          ${st >= 3 ? `
            <line x1="${bx.toFixed(1)}" y1="158" x2="${hx}" y2="158" stroke="#059669" stroke-width="2" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
            <text x="${((bx + hx) / 2).toFixed(1)}" y="152" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Đoạn cần tìm BH = L₁ (lúc nghe vang)</text>
          ` : ''}
          ${st === 4 ? badgeStage4(142, 234, 236, 'Lúc nghe vang: L₁ = 640 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Lúc kéo còi tại A cách vách <code>720 m</code>; sau <code>4.0 s</code> tàu tiến <code>80 m</code> tới B nên lúc nghe tiếng vang cách vách <b>640 m</b>!`
          : `Tại <code>t = ${t.toFixed(1)} s</code>: đầu tàu đã tiến thêm <code>${(20 * t).toFixed(0)} m</code> kể từ A, còn sóng âm đã truyền được <code>${sSound.toFixed(0)} m</code>.`;
        return { valText: `t = ${t.toFixed(1)} s`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 106 — ĐỘ CHIA NHỎ NHẤT & ĐỒ THỊ THỰC NGHIỆM (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_106_measure = [
    '🖼️ <b>Bước 0/4 (Bình chia độ thực nghiệm):</b> Giữa hai mốc <code>20 cm³</code> và <code>40 cm³</code> có <code>10 khoảng chia</code>; mực nước đầu ở <code>44 cm³</code>. Kéo thanh trượt thả dần từng viên bi!',
    '👣 <b>Bước 1/4 (Xác định ĐCNN):</b> Mỗi khoảng chia nhỏ trên bình ứng với <code>ĐCNN = (40 − 20) ÷ 10 = 2 cm³</code> (lớn hơn thể tích 1 viên bi!).',
    '🔎 <b>Bước 2/4 (Đo gộp N = 20 viên bi):</b> Thả đủ <code>20 viên bi</code> giống nhau, đáy mặt khum nước dâng lên đúng vạch thứ <code>7</code> trên mốc <code>60 cm³</code>, tức <code>V<sub>sau</sub> = 60 + 7 × 2 = 74 cm³</code>.',
    '📐 <b>Bước 3/4 (Tổng thể tích chiếm chỗ):</b> Tổng thể tích 20 viên bi là <code>ΔV = 74 − 44 = 30 cm³</code> (giúp giảm sai số đọc vạch đi 20 lần!).',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đối chiếu độ dâng mặt khum chất lỏng <code>ΔV = 30 cm³</code> cho <code>N = 20</code> viên bi chìm dưới đáy ống chốt thể tích 1 viên là <code>30 ÷ 20</code> = <b>1.5 cm³</b>!'
  ];

  window.VIZ_REGISTRY.phys_106_measure = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚪ Số viên bi thép đã thả vào bình <code>n</code>:',
      min: 0, max: 20, step: 2, initVal: 0,
      stageValues: [0, 6, 20, 20, 20],
      render(n, st) {
        const vol = 44 + n * 1.5;
        // Cylinder from y = 240 (0 cm³) to y = 40 (100 cm³) -> 2 px per cm³
        const yOf = (v) => 240 - v * 2.0;
        const wy = yOf(vol);

        let ticks = '';
        for (let v = 0; v <= 100; v += 2) {
          const isMaj = v % 20 === 0;
          const y = yOf(v);
          ticks += `<line x1="152" y1="${y}" x2="${isMaj ? 172 : 162}" y2="${y}" stroke="var(--fg)" stroke-width="${isMaj ? 1.6 : 0.9}"/>`;
          if (isMaj) {
            ticks += `<text x="180" y="${y + 3.5}" font-size="9.4" font-weight="800" fill="var(--fg)">${v}</text>`;
          }
        }

        let marbles = '';
        for (let i = 0; i < n; i++) {
          const col = i % 5;
          const row = Math.floor(i / 5);
          marbles += `<circle cx="${94 + col * 13}" cy="${233 - row * 11}" r="5" fill="#475569" stroke="#cbd5e1" stroke-width="0.8"/>`;
        }

        const svgBody = `
          <rect x="82" y="34" width="70" height="208" rx="4" fill="none" stroke="var(--fg)" stroke-width="2.2"/>
          <line x1="72" y1="242" x2="162" y2="242" stroke="var(--fg)" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="84" y="${wy.toFixed(1)}" width="66" height="${(240 - wy).toFixed(1)}" fill="rgba(14,165,233,0.28)"/>
          <path d="M 84 ${(wy - 2).toFixed(1)} Q 117 ${(wy + 3).toFixed(1)} 150 ${(wy - 2).toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          ${ticks}
          ${marbles}
          <text x="117" y="24" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">cm³</text>

          <rect x="230" y="34" width="268" height="210" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="246" y="58" font-size="10.5" font-weight="800" fill="var(--fg)">Kính Lúp Đọc Vạch Mặt Khum</text>
          <text x="246" y="84" font-size="9.7" fill="var(--fg)">• Mực nước gốc (0 bi): V₀ = 44 cm³</text>
          ${st >= 1 ? `<text x="246" y="108" font-size="9.7" font-weight="800" fill="#d97706">• 10 khoảng giữa 20..40 ⇒ ĐCNN = 2 cm³</text>` : ''}
          ${st >= 2 ? `<text x="246" y="132" font-size="9.7" font-weight="800" fill="#0284c7">• Thả 20 bi: vạch #7 trên 60 ⇒ V = 74 cm³</text>` : ''}
          ${st >= 3 ? `<text x="246" y="156" font-size="9.7" font-weight="800" fill="#7c3aed">• Tổng 20 bi dâng: ΔV = 74 − 44 = 30 cm³</text>` : ''}
          ${st === 4 ? badgeStage4(258, 194, 214, '1 viên bi: V₁ = 1.5 cm³') : ''}
        `;

        const vachTren60 = ((vol - 60) / 2).toFixed(1);
        const readoutHtml = st === 4
          ? `Thả <code>20 viên bi</code> làm nước dâng từ <code>44 cm³</code> lên <code>74 cm³</code> (<code>ΔV = 30 cm³</code>) ⇒ Mỗi viên bi có thể tích <b>1.5 cm³</b>!`
          : `Đã thả <code>n = ${n}</code> viên bi: đáy mặt khum đang ở mức${vol >= 60 ? ` cao hơn mốc <code>60 cm³</code> là <code>${vachTren60}</code> khoảng ĐCNN` : ` trên mốc <code>40 cm³</code> là <code>${((vol - 40) / 2).toFixed(1)}</code> khoảng ĐCNN`}.`;
        return { valText: `${n} viên bi`, svgBody, readoutHtml };
      }
    });
  };

  /* 106-2: Thước kẹp du xích Vernier 1/20 mm */
  window.VARIANT_STAGE_CAPTIONS['106-2'] = {
    title: 'Thước Kẹp Du Xích Vernier (Độ Chính Xác 1/20 = 0.05 mm)',
    guide: 'Kéo thanh trượt độ mở mỏ thước kẹp Vernier để quan sát vạch <code>0</code> du xích chỉ phần nguyên và tìm đúng vạch phụ du xích trùng thẳng hàng với thước chính.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thử hàm trượt thước kẹp (<code>20 khoảng du xích = 19 mm</code> thước chính) để quan sát sự trùng vạch du xích!',
      '👣 <b>Bước 1/4:</b> Áp khít hàm kẹp vào ống đồng: vạch số <code>0</code> của du xích vượt qua vạch <code>24 mm</code> (chưa tới <code>25 mm</code>) ⇒ Phần nguyên <code>L₀ = 24 mm</code>.',
      '🔎 <b>Bước 2/4:</b> Độ chính xác của du xích là hiệu 1 khoảng thước chính và 1 khoảng du xích: <code>Δ = 1.00 − 0.95 = 0.05 mm</code>.',
      '📐 <b>Bước 3/4:</b> Dò dọc du xích thấy <b>vạch thứ 13</b> trùng khít thẳng hàng tuyệt đối với vạch <code>37 mm</code> của thước chính ⇒ Phần lẻ <code>13 × 0.05 = 0.65 mm</code>.',
      '🎯 <b>Bước 4/4:</b> Ghép vạch nguyên <code>24 mm</code> trước mốc <code>0</code> với mũi tên đỏ tại vạch trùng <code>#13</code> trên du xích chốt đường kính ngoài ống đồng <code>d = 24 + 0.65</code> = <b>24.65 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Độ mở hàm thước kẹp (mm):',
      min: 21.0, max: 26.0, step: 0.05, initVal: 22.35,
      stageValues: [22.35, 24.65, 24.65, 24.65, 24.65],
      render(d, st) {
        const xMm = (mm) => 44 + (mm - 20) * 17.6;
        const intPart = Math.floor(d + 1e-6);
        const kMatch = Math.round((d - intPart) / 0.05) % 20;
        const xHit = xMm(d + kMatch * 0.95);
        const pipePx = 24 + (d - 21) * 2.4;
        const jawFixedX = 362;
        const jawMovX = jawFixedX + pipePx;

        let mainTicks = '';
        for (let m = 20; m <= 45; m++) {
          const x = xMm(m);
          const is5 = m % 5 === 0;
          mainTicks += `<line x1="${x.toFixed(1)}" y1="112" x2="${x.toFixed(1)}" y2="${is5 ? 84 : 96}" stroke="var(--fg)" stroke-width="${is5 ? 1.8 : 1.1}"/>`;
          if (is5 || m === 24 || m === 37) {
            mainTicks += `<text x="${x.toFixed(1)}" y="78" text-anchor="middle" font-size="9.3" font-weight="${m === 24 || m === 37 ? '800' : '600'}" fill="${m === 24 ? '#0284c7' : (m === 37 && st >= 2 ? '#dc2626' : 'var(--fg)')}">${m}</text>`;
          }
        }

        let vernTicks = '';
        for (let k = 0; k <= 20; k++) {
          const posMm = d + k * 0.95;
          if (posMm > 45.4) continue;
          const x = xMm(posMm);
          const isHit = k === kMatch;
          vernTicks += `<line x1="${x.toFixed(1)}" y1="114" x2="${x.toFixed(1)}" y2="${isHit && st >= 2 ? 142 : (k % 5 === 0 ? 136 : 126)}" stroke="${isHit && st >= 2 ? '#dc2626' : '#0284c7'}" stroke-width="${isHit && st >= 2 ? 2.5 : 1.2}"/>`;
          if (k % 5 === 0 || (isHit && st >= 2)) {
            vernTicks += `<text x="${x.toFixed(1)}" y="${isHit && st >= 2 ? 155 : 150}" text-anchor="middle" font-size="9.1" font-weight="800" fill="${isHit && st >= 2 ? '#dc2626' : '#0284c7'}">${k}</text>`;
          }
        }

        const svgBody = `
          <text x="28" y="28" font-size="9.9" font-weight="800" fill="var(--fg)">Thước Kẹp Du Xích Vernier 1/20 (0.05 mm)</text>
          <text x="28" y="46" font-size="9.1" font-weight="700" fill="var(--muted)">Phóng đại vùng đọc vạch 20..45 mm</text>

          <rect x="${jawFixedX - 10}" y="16" width="136" height="8" rx="2" fill="#94a3b8" stroke="var(--fg)" stroke-width="1"/>
          <path d="M ${jawFixedX - 10} 14 L ${jawFixedX} 14 L ${jawFixedX} 54 L ${jawFixedX - 5} 54 L ${jawFixedX - 10} 36 Z" fill="#64748b" stroke="var(--fg)" stroke-width="1.2"/>
          <circle cx="${(jawFixedX + pipePx / 2).toFixed(1)}" cy="38" r="${(pipePx / 2).toFixed(1)}" fill="rgba(217,119,6,0.32)" stroke="#d97706" stroke-width="3.6"/>
          <circle cx="${(jawFixedX + pipePx / 2).toFixed(1)}" cy="38" r="${Math.max(4, pipePx / 2 - 5).toFixed(1)}" fill="var(--card)" stroke="#b45309" stroke-width="1.1"/>
          <path d="M ${jawMovX.toFixed(1)} 14 L ${(jawMovX + 12).toFixed(1)} 14 L ${(jawMovX + 12).toFixed(1)} 34 L ${(jawMovX + 5).toFixed(1)} 54 L ${jawMovX.toFixed(1)} 54 Z" fill="#0284c7" stroke="var(--fg)" stroke-width="1.2"/>
          <text x="${jawFixedX - 16}" y="38" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">Mỏ tĩnh</text>
          <text x="${(jawMovX + 16).toFixed(1)}" y="38" font-size="9" font-weight="700" fill="#0284c7">Mỏ động</text>

          <rect x="28" y="60" width="468" height="52" rx="4" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.6"/>
          ${mainTicks}

          <rect x="${(xMm(d) - 10).toFixed(1)}" y="114" width="360" height="48" rx="4" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.6"/>
          ${vernTicks}

          ${st >= 1 ? pillNote(28, 184, 214, 'Vạch 0 qua 24 mm ⇒ Nguyên = 24 mm', '#0284c7') : ''}
          ${st >= 2 ? `
            <line x1="${xHit.toFixed(1)}" y1="181" x2="${xHit.toFixed(1)}" y2="159" stroke="#dc2626" stroke-width="2.3" marker-end="url(#arr-red)"/>
            ${pillNote(256, 184, 238, 'Vạch #13 trùng khít (Δ = 1÷20 = 0.05 mm)', '#dc2626')}
          ` : ''}
          ${st >= 3 ? `
            <circle cx="${xHit.toFixed(1)}" cy="113" r="8.5" fill="none" stroke="#dc2626" stroke-width="2"/>
            ${pillNote(28, 214, 240, 'Phần lẻ: 13 × 0.05 = +0.65 mm (vạch 37)', '#7c3aed')}
          ` : ''}
          ${st === 4 ? badgeStage4(284, 212, 210, 'Đường kính d = 24.65 mm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Ghép phần nguyên và phần du xích: <code>24 mm + 13 × 0.05 mm</code> = <b>24.65 mm</b>!`
          : (st === 0
            ? `Độ mở thử hiện tại: vạch <code>0</code> vượt qua <code>${intPart} mm</code> và vạch du xích thứ <code>k = ${kMatch}</code> đang trùng thẳng hàng với thước chính.`
            : `Đã kẹp khít ống đồng của đề bài: vạch <code>0</code> nằm ngay sau vạch <code>24 mm</code>, mũi tên đỏ chỉ vạch du xích <code>#13</code> trùng thẳng hàng nhất!`);
        return { valText: st === 0 ? `${d.toFixed(2)} mm` : (st === 4 ? '24.65 mm' : 'Đang đọc vạch...'), svgBody, readoutHtml };
      }
    });
  };

  /* 106-3: Hiệu chuẩn lò xo đo khối lượng riêng dung dịch */
  window.VARIANT_STAGE_CAPTIONS['106-3'] = {
    title: 'Đồ Thị Hiệu Chuẩn Tuyến Tính Lò Xo ℓ(m) & Phép Cân Trừ Bì Cốc Dung Dịch',
    guide: 'Kéo thanh trượt khối lượng treo <code>m</code> dọc đường thẳng hiệu chuẩn độ dãn lò xo <code>ℓ(m)</code> để thực hiện phép trừ bì cốc rỗng và suy ra khối lượng dung dịch.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đường thẳng đàn hồi đi qua hai điểm chuẩn <code>(150 g; 18.0 cm)</code> và <code>(400 g; 23.0 cm)</code>. Kéo thử khối lượng treo <code>m</code>!',
      '👣 <b>Bước 1/4:</b> Độ dốc hiệu chuẩn: <code>κ = (400 − 150) ÷ (23.0 − 18.0) = 50 g/cm</code> (tung độ gốc <code>ℓ₀ = 15.0 cm ≠ 0</code>!).',
      '🔎 <b>Bước 2/4:</b> Đánh dấu chấm tím trên đường chuẩn ứng với cốc nhựa rỗng tại <code>ℓ<sub>c</sub> = 16.6 cm</code> để trừ bì khối lượng cốc <code>m<sub>c</sub> = 50 × (16.6 − 15.0) = 80 g</code>.',
      '📐 <b>Bước 3/4:</b> Rót <code>200 cm³</code> dung dịch muối làm lò xo dãn lên <code>21.2 cm</code> ⇒ Độ dãn riêng do dung dịch <code>Δℓ = 4.6 cm ⇒ m<sub>dd</sub> = 50 × 4.6 = 230 g</code>!',
      '🎯 <b>Bước 4/4:</b> Khối lượng riêng của dung dịch muối là <code>230 g ÷ 200 cm³ = 1.15 g/cm³</code> = <b>1150 kg/m³</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚖️ Khối lượng treo thử trên đồ thị <code>m</code>:',
      min: 0, max: 450, step: 10, initVal: 250,
      stageValues: [250, 150, 80, 310, 310],
      render(m, st) {
        const len = 15.0 + 0.02 * m;
        const gx = (mv) => 224 + (mv / 450) * 256;
        const gy = (lv) => 232 - ((lv - 14) / 11) * 184;
        const spEnd = 62 + (len - 14) * 12;

        const svgBody = `
          <rect x="22" y="24" width="144" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <line x1="60" y1="42" x2="128" y2="42" stroke="var(--fg)" stroke-width="3"/>
          <path d="${springPath(94, 44, spEnd, 7, 10)}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <rect x="70" y="${spEnd.toFixed(1)}" width="48" height="36" rx="5" fill="rgba(16,185,129,0.25)" stroke="#059669" stroke-width="1.8"/>
          <text x="94" y="${(spEnd + 22).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">${m} g</text>
          <text x="94" y="236" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">ℓ = ${len.toFixed(1)} cm</text>

          <line x1="224" y1="36" x2="224" y2="232" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="224" y1="232" x2="492" y2="232" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="182" y="44" font-size="9.5" font-weight="800" fill="var(--fg)">ℓ (cm)</text>
          <text x="494" y="250" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--fg)">m (g)</text>

          ${[15, 18, 21.2, 23].map(lv => `
            <line x1="220" y1="${gy(lv).toFixed(1)}" x2="484" y2="${gy(lv).toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>
            <text x="216" y="${(gy(lv) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${lv}</text>
          `).join('')}

          <line x1="${gx(0).toFixed(1)}" y1="${gy(15).toFixed(1)}" x2="${gx(450).toFixed(1)}" y2="${gy(24).toFixed(1)}" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="${gx(150).toFixed(1)}" cy="${gy(18).toFixed(1)}" r="4.5" fill="#d97706"/>
          <circle cx="${gx(400).toFixed(1)}" cy="${gy(23).toFixed(1)}" r="4.5" fill="#d97706"/>
          <circle cx="${gx(m).toFixed(1)}" cy="${gy(len).toFixed(1)}" r="5" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>

          ${st >= 1 ? pillNote(238, 34, 246, 'Hệ số dãn: κ = 250 g ÷ 5.0 cm = 50 g/cm', '#0284c7') : ''}
          ${st >= 2 ? `<circle cx="${gx(80).toFixed(1)}" cy="${gy(16.6).toFixed(1)}" r="4.5" fill="#7c3aed"/>` : ''}
          ${st >= 3 ? `
            <line x1="${gx(310).toFixed(1)}" y1="${gy(16.6).toFixed(1)}" x2="${gx(310).toFixed(1)}" y2="${gy(21.2).toFixed(1)}" stroke="#dc2626" stroke-width="2" marker-start="url(#arr-red)" marker-end="url(#arr-red)"/>
            <text x="${(gx(310) + 8).toFixed(1)}" y="${((gy(16.6) + gy(21.2)) / 2 - 4).toFixed(1)}" font-size="9.1" font-weight="800" fill="#dc2626">Δℓ = 4.6 cm</text>
            <text x="${(gx(310) + 8).toFixed(1)}" y="${((gy(16.6) + gy(21.2)) / 2 + 10).toFixed(1)}" font-size="9.1" font-weight="800" fill="#dc2626">⇒ 230 g</text>
          ` : ''}
          ${st === 4 ? badgeStage4(258, 198, 226, 'D = 230g ÷ 200cm³ = 1150 kg/m³') : ''}
        `;

        const readoutHtml = st === 4
          ? `Độ dãn thêm <code>Δℓ = 21.2 − 16.6 = 4.6 cm</code> ⇒ <code>m<sub>dd</sub> = 230 g</code> cho <code>200 cm³</code> ⇒ <b>D = 1150 kg/m³</b>!`
          : `Tại tải treo <code>m = ${m} g</code>: chiều dài lò xo trên đường thẳng hiệu chuẩn là <code>ℓ = ${len.toFixed(1)} cm</code> (độ dãn so với tự nhiên <code>Δℓ = ${(len - 15).toFixed(1)} cm</code>).`;
        return { valText: `m = ${m} g`, svgBody, readoutHtml };
      }
    });
  };

  /* 106-4: Xử lý điểm dị biệt Outlier trong phép đo chu kỳ con lắc */
  window.VARIANT_STAGE_CAPTIONS['106-4'] = {
    title: 'Biểu Đồ Phân Tán 5 Lần Đo & Loại Bỏ Điểm Sai Số Thô (Outlier)',
    guide: 'Kéo thanh trượt rà soát lần lượt 5 điểm đo thời gian dao động trên biểu đồ phân tán để nhận diện và gạch bỏ điểm dị biệt sai số thô (outlier) trước khi lấy trung bình.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Bảng 5 lần bấm giây cho <code>N = 20 dao động</code> con lắc: <code>31.8, 32.1, 31.9, 28.2, 32.2 s</code>. Kéo thanh chọn kiểm tra từng lần đo!',
      '👣 <b>Bước 1/4:</b> Phát hiện điểm dị biệt: lần đo #4 (<code>28.2 s</code>) lệch tới <code>−3.8 s</code> so với cụm 4 điểm còn lại (do học sinh đếm thiếu số dao động!).',
      '🔎 <b>Bước 2/4:</b> Loại bỏ điểm sai số thô <code>t₄ = 28.2 s</code>, giữ lại tập mẫu chuẩn gồm đúng <code>n = 4</code> lần đo hợp lệ.',
      '📐 <b>Bước 3/4:</b> Thời gian trung bình của 20 dao động trên 4 lần hợp lệ là <code>t<sub>tb</sub> = (31.8 + 32.1 + 31.9 + 32.2) ÷ 4 = 32.0 s</code>.',
      '🎯 <b>Bước 4/4:</b> Đường trung bình nét đứt lục qua 4 điểm hợp lệ ở <code>t<sub>tb</sub> = 32.0 s</code> chia cho <code>N = 20</code> dao động chốt chu kỳ con lắc <b>T = 1.60 s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-4'] = function (mountEl) {
    const rawData = [31.8, 32.1, 31.9, 28.2, 32.2];
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔎 Rà soát lần đo thứ <code>i</code>:',
      min: 1, max: 5, step: 1, initVal: 1,
      stageValues: [1, 4, 4, 5, 5],
      render(idx, st) {
        const iSel = Math.round(idx) - 1;
        const gx = (i) => 196 + i * 68;
        const gy = (tv) => 226 - ((tv - 27.0) / 6.2) * 158;

        const svgBody = `
          <rect x="18" y="34" width="102" height="212" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="69" y="54" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">Con Lắc Đơn</text>
          <line x1="44" y1="74" x2="94" y2="74" stroke="var(--fg)" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="69" y1="74" x2="69" y2="164" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="69" y1="74" x2="86" y2="152" stroke="var(--fg)" stroke-width="1.7"/>
          <path d="M 50 152 Q 69 164 88 152" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/>
          <circle cx="86" cy="152" r="6.5" fill="#d97706" stroke="var(--fg)" stroke-width="1.2"/>
          <text x="69" y="194" text-anchor="middle" font-size="9.1" font-weight="700" fill="#0284c7">Đo N = 20 chu kỳ</text>
          <text x="69" y="214" text-anchor="middle" font-size="9.1" fill="var(--muted)">5 lần độc lập</text>

          <line x1="162" y1="42" x2="162" y2="226" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="162" y1="226" x2="496" y2="226" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="154" y="48" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--fg)">t₂₀(s)</text>

          ${[28.0, 30.0, 32.0].map(tv => `
            <line x1="158" y1="${gy(tv).toFixed(1)}" x2="490" y2="${gy(tv).toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>
            <text x="154" y="${(gy(tv) + 3.4).toFixed(1)}" text-anchor="end" font-size="9.1" fill="var(--muted)">${tv.toFixed(1)}</text>
          `).join('')}

          <rect x="170" y="${gy(32.35).toFixed(1)}" width="318" height="${(gy(31.65) - gy(32.35)).toFixed(1)}" fill="rgba(16,185,129,0.14)"/>
          ${st >= 3 ? `
            <line x1="162" y1="${gy(32.0).toFixed(1)}" x2="490" y2="${gy(32.0).toFixed(1)}" stroke="#059669" stroke-width="2" stroke-dasharray="6 3"/>
            <line x1="274" y1="132" x2="274" y2="${(gy(32.0) + 5).toFixed(1)}" stroke="#059669" stroke-width="1.5" marker-end="url(#arr-green)"/>
            ${pillNote(180, 134, 188, 't(TB) hợp lệ = 32.0 s', '#059669')}
          ` : ''}

          ${rawData.map((val, i) => {
            const cx = gx(i), cy = gy(val);
            const isOut = i === 3;
            const col = isOut && st >= 1 ? '#dc2626' : '#0284c7';
            return `
              <circle cx="${cx}" cy="${cy.toFixed(1)}" r="${i === iSel ? 6.8 : 5}" fill="${col}" stroke="#ffffff" stroke-width="1.6"/>
              ${isOut && st >= 2 ? `<line x1="${cx - 9}" y1="${(cy - 9).toFixed(1)}" x2="${cx + 9}" y2="${(cy + 9).toFixed(1)}" stroke="#dc2626" stroke-width="2.4"/><line x1="${cx + 9}" y1="${(cy - 9).toFixed(1)}" x2="${cx - 9}" y2="${(cy + 9).toFixed(1)}" stroke="#dc2626" stroke-width="2.4"/>` : ''}
              <text x="${cx}" y="${(cy - 11).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="${col}">${val.toFixed(1)}s</text>
              <text x="${cx}" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Lần ${i + 1}</text>
            `;
          }).join('')}

          ${st >= 1 && st < 4 ? pillNote(176, 30, 314, 'Lần 4 (28.2 s): Outlier sai số thô (đếm thiếu)!', '#dc2626') : ''}
          ${st === 4 ? badgeStage4(204, 28, 256, 'T = 32.0 ÷ 20 = 1.60 s') : ''}
        `;

        const vCur = rawData[iSel];
        const readoutHtml = st === 4
          ? `Loại <code>t₄ = 28.2 s</code>, trung bình 4 lần hợp lệ là <code>32.0 s</code> cho <code>20 dao động</code> ⇒ Chu kỳ <b>T = 1.60 s</b>!`
          : `Đang kiểm tra <b>Lần đo ${iSel + 1}</b>: <code>t = ${vCur.toFixed(1)} s</code> cho 20 dao động (${iSel === 3 ? 'nằm tách biệt hẳn khỏi cụm dữ liệu 31.8..32.2 s!' : 'nằm gọn trong dải tản mạn ngẫu nhiên hẹp ±0.2 s'}).`;
        return { valText: `Lần ${iSel + 1} (${vCur.toFixed(1)} s)`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 201 — HỆ RÒNG RỌC, LIÊN KẾT ĐỘNG HỌC & CÔNG CƠ HỌC (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_201_pulley = [
    '🖼️ <b>Bước 0/4 (Hệ ròng rọc lũy thừa):</b> Tải <code>M = 68 kg</code> treo vào ròng rọc động <code>R₁</code>, nối tiếp lên ròng rọc động <code>R₂</code> (mỗi ròng rọc động nặng <code>4 kg</code>) và ròng rọc cố định <code>R₃</code>. Kéo thanh trượt độ nâng <code>h</code>!',
    '👣 <b>Bước 1/4 (Lực căng dây tầng 1):</b> Ròng rọc động <code>R₁</code> gánh <code>680 + 40 = 720 N</code> chia đều cho 2 nhánh dây 1 ⇒ <code>T₁ = 360 N</code>.',
    '🔎 <b>Bước 2/4 (Lực kéo tay người):</b> Ròng rọc động <code>R₂</code> chịu <code>T₁ + 40 = 400 N</code> chia đều cho 2 nhánh dây 2 ⇒ Lực kéo của người <code>F = 200 N</code>.',
    '📐 <b>Bước 3/4 (Liên kết động học quãng đường):</b> Khi tải lên cao <code>h = 1.5 m</code>, <code>R₂</code> đi lên <code>2h = 3.0 m</code> và tay người kéo đi xuống <code>s = 4h = 6.0 m</code> (<code>A<sub>ích</sub> = 1020 J, A<sub>tp</sub> = 1200 J</code>)!',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đối chiếu bảng đo công có ích nâng tải và công toàn phần ở dây kéo chốt hiệu suất cơ học <code>H = (1020 ÷ 1200) × 100%</code> = <b>85%</b>!'
  ];

  window.VIZ_REGISTRY.phys_201_pulley = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🏗️ Độ cao nâng kiện hàng <code>h</code>:',
      min: 0.2, max: 1.5, step: 0.1, initVal: 0.6,
      stageValues: [0.6, 0.9, 1.2, 1.5, 1.5],
      render(h, st) {
        const dh = h * 12;
        const yR1 = 186 - dh;
        const yR2 = 122 - 2 * dh * 0.72;
        const yR3 = 52;
        const yHand = clamp(106 + 4 * dh * 0.68, 106, 234);

        const svgBody = `
          <line x1="48" y1="24" x2="232" y2="24" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/>
          ${[64, 92, 120, 148, 176, 204].map(hx => `<line x1="${hx}" y1="24" x2="${hx + 7}" y2="15" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}

          <circle cx="73" cy="26.5" r="2.3" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="73" y1="29" x2="73" y2="${yR1.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>
          <line x1="103" y1="${yR1.toFixed(1)}" x2="103" y2="${(yR2 + 22).toFixed(1)}" stroke="#0284c7" stroke-width="2"/>

          <circle cx="88" cy="26.5" r="2.3" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="88" y1="29" x2="88" y2="${yR2.toFixed(1)}" stroke="#7c3aed" stroke-width="2"/>
          <line x1="118" y1="${yR2.toFixed(1)}" x2="118" y2="${yR3}" stroke="#7c3aed" stroke-width="2"/>

          <line x1="154" y1="${yR3}" x2="154" y2="${yHand.toFixed(1)}" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
          <text x="162" y="${yHand.toFixed(1)}" font-size="9.3" font-weight="800" fill="#059669">F kéo (s=${(4 * h).toFixed(1)}m)</text>

          <circle cx="88" cy="${yR1.toFixed(1)}" r="15" fill="var(--card-alt)" stroke="#0284c7" stroke-width="2.3"/>
          <path d="M 84 ${yR1.toFixed(1)} L 84 ${(yR1 + 18).toFixed(1)} Q 88 ${(yR1 + 22).toFixed(1)} 92 ${(yR1 + 18).toFixed(1)} L 92 ${yR1.toFixed(1)}" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <circle cx="88" cy="${yR1.toFixed(1)}" r="3" fill="#0284c7"/>
          <circle cx="88" cy="${(yR1 + 22).toFixed(1)}" r="2.4" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <text x="64" y="${(yR1 + 4).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="800" fill="#0284c7">R₁</text>

          <rect x="64" y="${(yR1 + 26).toFixed(1)}" width="48" height="28" rx="5" fill="#d97706"/>
          <text x="88" y="${(yR1 + 44).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#ffffff">68 kg</text>

          <circle cx="103" cy="${yR2.toFixed(1)}" r="15" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="2.3"/>
          <path d="M 99 ${yR2.toFixed(1)} L 99 ${(yR2 + 18).toFixed(1)} Q 103 ${(yR2 + 22).toFixed(1)} 107 ${(yR2 + 18).toFixed(1)} L 107 ${yR2.toFixed(1)}" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <circle cx="103" cy="${yR2.toFixed(1)}" r="3" fill="#7c3aed"/>
          <circle cx="103" cy="${(yR2 + 22).toFixed(1)}" r="2.4" fill="var(--card)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="64" y="${(yR2 + 4).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="800" fill="#7c3aed">R₂</text>

          <circle cx="136" cy="${yR3}" r="18" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2.3"/>
          <path d="M 131.5 ${yR3} L 131.5 28 Q 136 24 140.5 28 L 140.5 ${yR3}" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <circle cx="136" cy="${yR3}" r="3.2" fill="var(--fg)"/>
          <text x="162" y="${yR3 + 4}" font-size="9.3" font-weight="800" fill="var(--fg)">R₃</text>

          <rect x="266" y="28" width="234" height="222" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="280" y="52" font-size="10.3" font-weight="800" fill="var(--fg)">Động Học &amp; Công Cơ Học (h = ${h.toFixed(1)} m)</text>
          <text x="280" y="76" font-size="9.5" fill="var(--fg)">• R₁ đi lên: h = ${h.toFixed(1)} m (m₀ = 4 kg)</text>
          <text x="280" y="96" font-size="9.5" fill="#7c3aed" font-weight="700">• R₂ đi lên: 2h = ${(2 * h).toFixed(1)} m (gấp đôi R₁!)</text>
          <text x="280" y="116" font-size="9.5" fill="#059669" font-weight="700">• Dây kéo đi: s = 4h = ${(4 * h).toFixed(1)} m</text>
          ${st >= 1 ? `<text x="280" y="140" font-size="9.5" font-weight="700" fill="#0284c7">• Lực căng dây 1: T₁ = 720 ÷ 2 = 360 N</text>` : ''}
          ${st >= 2 ? `<text x="280" y="160" font-size="9.5" font-weight="700" fill="#d97706">• Lực kéo tay: F = (360 + 40) ÷ 2 = 200 N</text>` : ''}
          ${st >= 3 ? `<text x="280" y="182" font-size="9.5" font-weight="800" fill="var(--fg)">• A(ích) = ${(680 * h).toFixed(0)} J • A(tp) = ${(200 * 4 * h).toFixed(0)} J</text>` : ''}
          ${st === 4 ? badgeStage4(284, 204, 198, 'Hiệu suất H = 85%') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi nâng tải <code>h = 1.5 m</code>: <code>A<sub>ích</sub> = 1020 J</code>, <code>A<sub>tp</sub> = 200 × 6.0 = 1200 J</code> ⇒ Hiệu suất <b>H = 85%</b>!`
          : `Khi tải đi lên <code>h = ${h.toFixed(1)} m</code>: ròng rọc động <code>R₁</code> đi lên <code>${h.toFixed(1)} m</code>, ròng rọc động <code>R₂</code> đi lên <code>${(2 * h).toFixed(1)} m</code> và đầu dây kéo dịch chuyển <code>s = ${(4 * h).toFixed(1)} m</code>.`;
        return { valText: `h = ${h.toFixed(1)} m`, svgBody, readoutHtml };
      }
    });
  };

  /* 201-2: Người đứng trên sàn tự nâng mình */
  window.VARIANT_STAGE_CAPTIONS['201-2'] = {
    title: 'Phương Pháp Biên Hệ Kín {Người + Sàn} Tự Nâng Qua 3 Nhánh Dây',
    guide: 'Kéo thanh trượt lực kéo tay <code>F</code> của người thợ đứng trên sàn treo để kiểm tra tổng lực nâng của 3 nhánh dây cắt qua đường biên hệ kín và áp lực chân nén sàn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Người thợ (<code>60 kg</code>) đứng trên sàn treo (<code>24 kg</code>) tự kéo nhánh dây thứ 3 thẳng đứng xuống. Kéo thử lực kéo <code>F</code>!',
      '👣 <b>Bước 1/4:</b> Khoanh đường biên hệ kín <code>{Người + Sàn + R₂}</code>: phản lực giữa chân người và mặt sàn trở thành nội lực tự triệt tiêu!',
      '🔎 <b>Bước 2/4:</b> Đếm số nhánh dây cắt qua biên hệ hướng lên: 2 nhánh ở ròng rọc động <code>R₂</code> CỘNG 1 nhánh dây kéo ngược lên tay người = <b>3 nhánh</b> (<code>3F</code>)!',
      '📐 <b>Bước 3/4:</b> Tổng trọng lượng hệ là <code>(60 + 24) × 10 = 840 N</code> ⇒ Cần <code>3F = 840 N</code> (kiểm tra áp lực chân lên sàn <code>N = 600 − F &gt; 0</code>).',
      '🎯 <b>Bước 4/4:</b> Hệ đi lên đều khi người kéo dây với lực <b>F = 280 N</b> (áp lực chân nén sàn là <code>320 N</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['201-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '💪 Thử lực kéo dây của người thợ <code>F</code>:',
      min: 160, max: 420, step: 10, initVal: 210,
      stageValues: [210, 240, 260, 270, 280],
      render(F, st) {
        const Fup = 3 * F;
        const Ptot = 840;
        const Nfoot = 600 - F;

        // Exact parallel vertical tangent geometry:
        // R1 fixed: cx = 148, cy = 48, r1 = 24 -> left rim 124, center bottom hook 148, right rim 172
        // R2 movable: cx = 136, cy = 152, r2 = 12 -> left rim 124, right rim 148
        const svgBody = `
          <line x1="72" y1="20" x2="232" y2="20" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/>

          <line x1="148" y1="81" x2="148" y2="152" stroke="#0284c7" stroke-width="2.1"/>
          <line x1="124" y1="152" x2="124" y2="48" stroke="#0284c7" stroke-width="2.1"/>
          <line x1="172" y1="48" x2="172" y2="162" stroke="#059669" stroke-width="2.3"/>
          <line x1="172" y1="164" x2="172" y2="188" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>

          <circle cx="148" cy="48" r="24" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2.4"/>
          <path d="M 143 48 L 143 24 Q 148 20 153 24 L 153 48" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <path d="M 144 48 L 144 76 Q 148 80 152 76 L 152 48" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <circle cx="148" cy="48" r="3.4" fill="var(--fg)"/>
          <circle cx="148" cy="80" r="2.5" fill="var(--card)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="116" y="52" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--fg)">R₁</text>

          <circle cx="136" cy="152" r="12" fill="var(--card-alt)" stroke="#0284c7" stroke-width="2.3"/>
          <path d="M 132 152 L 132 169 Q 136 173 140 169 L 140 152" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <circle cx="136" cy="152" r="2.8" fill="#0284c7"/>
          <line x1="136" y1="172" x2="136" y2="206" stroke="var(--fg)" stroke-width="2.4"/>
          <text x="116" y="156" text-anchor="end" font-size="9.3" font-weight="800" fill="#0284c7">R₂</text>

          <rect x="86" y="206" width="132" height="14" rx="4" fill="#d97706"/>
          <circle cx="188" cy="144" r="8.5" fill="#0284c7"/>
          <line x1="188" y1="153" x2="188" y2="206" stroke="#0284c7" stroke-width="3.2"/>
          <line x1="188" y1="164" x2="172" y2="162" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="172" cy="162" r="2.6" fill="#059669"/>

          ${st >= 1 ? `
            <rect x="74" y="116" width="156" height="112" rx="10" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>
            <text x="152" y="246" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7c3aed">Hệ kín {Người + Sàn}: P = 840 N</text>
          ` : ''}

          ${st >= 2 ? `
            <line x1="124" y1="116" x2="124" y2="92" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
            <line x1="148" y1="116" x2="148" y2="92" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
            <line x1="172" y1="116" x2="172" y2="92" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
            <text x="180" y="106" font-size="9.3" font-weight="800" fill="#059669">3 nhánh × T</text>
          ` : ''}

          <rect x="256" y="28" width="244" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="272" y="52" font-size="10.4" font-weight="800" fill="var(--fg)">Kiểm Tra Cân Bằng Hệ (F = ${F} N)</text>
          <text x="272" y="78" font-size="9.7" fill="#dc2626" font-weight="700">• Tổng trọng lượng hệ: 840 N (↓)</text>
          <text x="272" y="102" font-size="9.7" fill="#059669" font-weight="700">• Tổng 3 nhánh dây nâng: 3F = ${Fup} N (↑)</text>
          <text x="272" y="126" font-size="9.7" fill="var(--fg)" font-weight="800">• Hợp lực (3F − 840): ${(Fup - Ptot >= 0 ? '+' : '') + (Fup - Ptot)} N</text>
          ${st >= 3 ? `<text x="272" y="154" font-size="9.6" font-weight="700" fill="#0284c7">• Áp lực chân lên sàn: N = ${Nfoot} N</text>` : ''}
          ${st >= 3 ? `<text x="272" y="176" font-size="9.4" fill="var(--muted)">(N &gt; 0 ⇒ Người đứng vững trên sàn)</text>` : ''}
          ${st === 4 ? badgeStage4(276, 198, 204, 'Cân bằng: F = 280 N') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>F = 280 N</code>: <code>3F = 840 N = (60 + 24)g</code> và chân nén sàn <code>N = 320 N &gt; 0</code> ⇒ Lực kéo bằng <b>280 N</b>!`
          : `Với lực kéo thử <code>F = ${F} N</code>: tổng 3 nhánh dây nâng hệ một lực <code>3F = ${Fup} N</code> (${Fup === 840 ? 'cân bằng vừa khít 840 N!' : (Fup < 840 ? 'chưa đủ nâng tổng trọng lượng 840 N' : 'vượt quá 840 N, hệ tăng tốc đi lên')}).`;
        return { valText: `F = ${F} N`, svgBody, readoutHtml };
      }
    });
  };

  /* 201-3: Công suất kéo qua ròng rọc động trên mặt phẳng nghiêng */
  window.VARIANT_STAGE_CAPTIONS['201-3'] = {
    title: 'Hệ Ròng Rọc Động Trên Mặt Phẳng Nghiêng Có Ma Sát & Công Suất Động Cơ',
    guide: 'Kéo thanh trượt thời gian cuốn cáp <code>t</code> để so sánh quãng đường dây thu vào tang động cơ gấp đôi quãng đường xe goòng leo lên dọc mặt phẳng nghiêng có ma sát.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Xe <code>A</code> (<code>50 kg</code>) đi lên mặt nghiêng (<code>L = 5 m, h = 3 m</code>) nhờ động cơ cuốn cáp ở tốc độ dây <code>v<sub>d</sub> = 1.2 m/s</code>.',
      '👣 <b>Bước 1/4:</b> Thành phần trọng lực dọc dốc là <code>mg(h ÷ L) = 500 × 3/5 = 300 N</code>; cộng ma sát <code>50 N</code> cho tổng lực cản tại xe <code>F<sub>xe</sub> = 350 N</code>.',
      '🔎 <b>Bước 2/4:</b> Ròng rọc động gắn đầu xe chia đôi lực kéo cho 2 nhánh cáp song song mặt dốc ⇒ Lực căng cáp vào động cơ <code>F = 350 ÷ 2 = 175 N</code>.',
      '📐 <b>Bước 3/4:</b> Liên kết vận tốc: dây thu vào <code>v<sub>d</sub> = 1.2 m/s</code> thì xe chỉ tiến lên với tốc độ một nửa <code>v<sub>xe</sub> = 0.6 m/s</code>!',
      '🎯 <b>Bước 4/4:</b> Bảng đo động lực học tại tang cuốn xác nhận bảo toàn công suất qua ròng rọc động: <code>P = F·v<sub>d</sub> = 175 × 1.2 = 350 × 0.6</code> = <b>210 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['201-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian động cơ cuốn dây <code>t</code>:',
      min: 0.5, max: 5.0, step: 0.5, initVal: 1.0,
      stageValues: [1.0, 2.0, 3.0, 4.0, 5.0],
      render(t, st) {
        // 3-4-5 slope: base (38, 228) to apex (238, 78): L = 250 px, unit u = (0.8, -0.6), outward normal n = (-0.6, -0.8)
        const ux = 0.8, uy = -0.6, nx = -0.6, ny = -0.8;
        const frac = (0.65 + Math.min(2.4, 0.48 * t)) / 5.0; // cart contact along slope
        const cx = 38 + frac * 200, cy = 228 - frac * 150;
        const pt = (du, dn) => [cx + du * ux + dn * nx, cy + du * uy + dn * ny];
        const slopePt = (uPx, dn) => [38 + uPx * ux + dn * nx, 228 + uPx * uy + dn * ny];

        // Movable pulley attached in front of cart at local (du = 26, dn = 15), radius r = 6.5
        const rPul = 6.5;
        const [px, py] = pt(26, 15);
        // Exact tangent points at normal offsets 15 - 6.5 = 8.5 and 15 + 6.5 = 21.5
        const [pLowX, pLowY] = [px - rPul * nx, py - rPul * ny];
        const [pHighX, pHighY] = [px + rPul * nx, py + rPul * ny];

        // Fixed anchor post at u = 238 along slope (normal offset 8.5 -> 100% parallel to slope!)
        const [ancBaseX, ancBaseY] = slopePt(238, 0);
        const [ancTopX, ancTopY] = slopePt(238, 12);
        const [tieX, tieY] = slopePt(238, 8.5);

        // Motor winch drum at u = 252 along slope, drum radius 8.5, center at dn = 13.0 -> top tangent at dn = 21.5!
        const [drumX, drumY] = slopePt(252, 13.0);
        const [winchX, winchY] = slopePt(252, 21.5);

        // Cart body corners (du in [-22, 18], dn in [7, 23]) and wheels
        const [b1x, b1y] = pt(-22, 7), [b2x, b2y] = pt(18, 7), [b3x, b3y] = pt(18, 23), [b4x, b4y] = pt(-22, 23);
        const [w1x, w1y] = pt(-12, 4.2), [w2x, w2y] = pt(9, 4.2);
        const [brStartX, brStartY] = pt(18, 15);
        const [lblX, lblY] = pt(-2, 14);

        const svgBody = `
          <polygon points="38,228 264,228 264,78 238,78" fill="rgba(148,163,184,0.18)" stroke="var(--fg)" stroke-width="2" stroke-linejoin="round"/>
          ${[56, 88, 120, 152, 184, 216, 248].map(gx => `<line x1="${gx}" y1="228" x2="${gx - 8}" y2="236" stroke="var(--muted)" stroke-width="1.2"/>`).join('')}
          <text x="150" y="250" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--fg)">Dốc L = 5 m • Cao h = 3 m</text>

          <line x1="${ancBaseX.toFixed(1)}" y1="${ancBaseY.toFixed(1)}" x2="${ancTopX.toFixed(1)}" y2="${ancTopY.toFixed(1)}" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="${tieX.toFixed(1)}" cy="${tieY.toFixed(1)}" r="2.3" fill="#dc2626"/>

          <rect x="234" y="54" width="28" height="24" rx="4" fill="#7c3aed"/>
          <circle cx="${drumX.toFixed(1)}" cy="${drumY.toFixed(1)}" r="8.5" fill="var(--card)" stroke="#7c3aed" stroke-width="2.2"/>
          <circle cx="${drumX.toFixed(1)}" cy="${drumY.toFixed(1)}" r="2.4" fill="#7c3aed"/>
          <text x="244" y="45" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Động cơ</text>

          <line x1="${pLowX.toFixed(1)}" y1="${pLowY.toFixed(1)}" x2="${tieX.toFixed(1)}" y2="${tieY.toFixed(1)}" stroke="#059669" stroke-width="2"/>
          <line x1="${pHighX.toFixed(1)}" y1="${pHighY.toFixed(1)}" x2="${winchX.toFixed(1)}" y2="${winchY.toFixed(1)}" stroke="#059669" stroke-width="2.1"/>

          <polygon points="${b1x.toFixed(1)},${b1y.toFixed(1)} ${b2x.toFixed(1)},${b2y.toFixed(1)} ${b3x.toFixed(1)},${b3y.toFixed(1)} ${b4x.toFixed(1)},${b4y.toFixed(1)}" fill="#0284c7" stroke="var(--fg)" stroke-width="1.2" stroke-linejoin="round"/>
          <circle cx="${w1x.toFixed(1)}" cy="${w1y.toFixed(1)}" r="4.2" fill="#334155" stroke="#ffffff" stroke-width="1.1"/>
          <circle cx="${w2x.toFixed(1)}" cy="${w2y.toFixed(1)}" r="4.2" fill="#334155" stroke="#ffffff" stroke-width="1.1"/>
          <line x1="${brStartX.toFixed(1)}" y1="${brStartY.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--fg)" stroke-width="2.2"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${rPul}" fill="var(--card)" stroke="#059669" stroke-width="2.1"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="1.8" fill="#059669"/>
          <text x="${lblX.toFixed(1)}" y="${(lblY + 3).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff" transform="rotate(-36.87, ${lblX.toFixed(1)}, ${lblY.toFixed(1)})">50kg</text>

          <rect x="278" y="32" width="222" height="214" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="292" y="56" font-size="10.3" font-weight="800" fill="var(--fg)">Bảng Đo Động Lực &amp; Công Suất</text>
          <text x="292" y="80" font-size="9.6" fill="var(--fg)">• Dây đã cuốn: s(dây) = ${(1.2 * t).toFixed(2)} m</text>
          <text x="292" y="100" font-size="9.6" fill="#0284c7" font-weight="700">• Xe tiến dọc dốc: s(xe) = ${(0.6 * t).toFixed(2)} m</text>
          ${st >= 1 ? `<text x="292" y="124" font-size="9.6" font-weight="700" fill="#dc2626">• Lực cản tại xe: 300 + 50 = 350 N</text>` : ''}
          ${st >= 2 ? `<text x="292" y="146" font-size="9.6" font-weight="700" fill="#059669">• Lực căng 1 nhánh cáp: F = 175 N</text>` : ''}
          ${st >= 3 ? `<text x="292" y="168" font-size="9.6" font-weight="700" fill="#7c3aed">• v(dây) = 1.2 m/s • v(xe) = 0.6 m/s</text>` : ''}
          ${st === 4 ? badgeStage4(296, 196, 190, 'Công suất P = 210 W') : ''}
        `;

        const readoutHtml = st === 4
          ? `Bảo toàn công suất: <code>P = F × v<sub>d</sub> = 175 × 1.2 = 350 × 0.6</code> = <b>210 W</b>!`
          : `Sau <code>t = ${t.toFixed(1)} s</code>: tang động cơ đã thu vào <code>${(1.2 * t).toFixed(2)} m</code> dây cáp trong khi xe goòng đi lên được <code>${(0.6 * t).toFixed(2)} m</code> dọc mặt dốc.`;
        return { valText: `t = ${t.toFixed(1)} s`, svgBody, readoutHtml };
      }
    });
  };

  /* 201-4: Liên kết dây liên tục 4 ròng rọc Kvant */
  window.VARIANT_STAGE_CAPTIONS['201-4'] = {
    title: 'Hệ Bốn Ròng Rọc Một Dây Liên Tục & Phương Trình Bảo Toàn Dây 3y₁ + 2y₂ = L',
    guide: 'Kéo thanh trượt thử khối lượng tải <code>m<sub>B</sub></code> để quan sát độ dịch chuyển ngược chiều theo phương trình bảo toàn dây liên tục <code>3y₁ + 2y₂ = const</code> của hệ 4 ròng rọc.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vật <code>A</code> (<code>21 kg</code>) treo ở <code>D₁</code> (có khung thép cứng đón nhánh dây thứ 5 từ <code>C₂</code> thả thẳng xuống!), vật <code>B</code> treo ở <code>D₂</code>. Kéo thử khối lượng <code>m<sub>B</sub></code>!',
      '👣 <b>Bước 1/4:</b> Toàn hệ chỉ có <b>1 sợi dây liên tục duy nhất</b> không ma sát nên cả 5 nhánh dây thẳng đứng đều có cùng lực căng <code>T</code>!',
      '🔎 <b>Bước 2/4:</b> Cụm <code>{D₁ + A}</code> được nâng bởi 2 nhánh vành + 1 đầu dây từ <code>C₂</code> buộc vào khung cứng của <code>D₁</code> = <b>3 nhánh hướng lên</b> ⇒ <code>3T = 210 N ⇒ T = 70 N</code>.',
      '📐 <b>Bước 3/4:</b> Cụm <code>{D₂ + B}</code> chỉ có <b>2 nhánh hướng lên</b> (<code>2T</code>), khớp bảo toàn chiều dài dây <code>3y₁ + 2y₂ = const ⇒ Δy₂ = −1.5 Δy₁</code>!',
      '🎯 <b>Bước 4/4:</b> Khi cụm <code>3 nhánh</code> ở khung <code>D₁</code> cân bằng với cụm <code>2 nhánh</code> ở <code>D₂</code> trên sơ đồ dây liên tục, khối lượng vật B chốt tại <code>m<sub>B</sub> = (2/3) × 21</code> = <b>14 kg</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['201-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚖️ Thử khối lượng vật B (kg):',
      min: 8, max: 22, step: 1, initVal: 18,
      stageValues: [18, 17, 16, 15, 14],
      render(mB, st) {
        // D1 (cx=90, r=13), C1 (cx=116, r=13), D2 (cx=142, r=13), C2 (cx=168, r=13)
        // 5 vertical tangent branches at x = 77, 103, 129, 155, 181!
        const delta = clamp((mB - 14) * 1.5, -9, 9);
        const y1Real = 178 - delta; // in [169, 187]
        const y2Real = 106 + 1.5 * delta; // in [92.5, 119.5], Load B bottom <= 161 < y1Real + 16!
        const armY = y1Real + 16;

        const svgBody = `
          <line x1="48" y1="24" x2="218" y2="24" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/>

          <circle cx="77" cy="26.5" r="2.3" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="77" y1="29" x2="77" y2="${y1Real.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>
          <line x1="103" y1="${y1Real.toFixed(1)}" x2="103" y2="52" stroke="#0284c7" stroke-width="2"/>
          <line x1="129" y1="52" x2="129" y2="${y2Real.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>
          <line x1="155" y1="${y2Real.toFixed(1)}" x2="155" y2="52" stroke="#0284c7" stroke-width="2"/>
          <line x1="181" y1="52" x2="181" y2="${(armY - 3).toFixed(1)}" stroke="#dc2626" stroke-width="2.1"/>

          <circle cx="116" cy="52" r="13" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2.2"/>
          <path d="M 112 52 L 112 28 Q 116 24 120 28 L 120 52" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <circle cx="116" cy="52" r="2.8" fill="var(--fg)"/>
          <text x="116" y="75" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">C₁</text>

          <circle cx="168" cy="52" r="13" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2.2"/>
          <path d="M 164 52 L 164 28 Q 168 24 172 28 L 172 52" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <circle cx="168" cy="52" r="2.8" fill="var(--fg)"/>
          <text x="192" y="56" font-size="9.1" font-weight="800" fill="var(--fg)">C₂</text>

          <circle cx="142" cy="${y2Real.toFixed(1)}" r="13" fill="var(--card-alt)" stroke="#059669" stroke-width="2.3"/>
          <path d="M 138 ${y2Real.toFixed(1)} L 138 ${(y2Real + 16).toFixed(1)} L 146 ${(y2Real + 16).toFixed(1)} L 146 ${y2Real.toFixed(1)}" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
          <circle cx="142" cy="${y2Real.toFixed(1)}" r="2.8" fill="#059669"/>
          <text x="160" y="${(y2Real + 4).toFixed(1)}" font-size="9.1" font-weight="800" fill="#059669">D₂</text>
          <rect x="122" y="${(y2Real + 17).toFixed(1)}" width="40" height="25" rx="4" fill="#059669"/>
          <text x="142" y="${(y2Real + 33).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">B:${mB}kg</text>

          <path d="M 86 ${y1Real.toFixed(1)} L 86 ${armY.toFixed(1)} L 181 ${armY.toFixed(1)}" fill="none" stroke="#475569" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
          <line x1="94" y1="${y1Real.toFixed(1)}" x2="94" y2="${armY.toFixed(1)}" stroke="#475569" stroke-width="2.2"/>
          <circle cx="181" cy="${(armY - 2).toFixed(1)}" r="2.8" fill="var(--card)" stroke="#dc2626" stroke-width="1.6"/>
          <text x="200" y="${(armY + 3).toFixed(1)}" font-size="9" font-weight="700" fill="#475569">Khung D₁</text>

          <circle cx="90" cy="${y1Real.toFixed(1)}" r="13" fill="var(--card-alt)" stroke="#0284c7" stroke-width="2.3"/>
          <circle cx="90" cy="${y1Real.toFixed(1)}" r="2.8" fill="#0284c7"/>
          <text x="69" y="${(y1Real + 4).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="800" fill="#0284c7">D₁</text>
          <rect x="68" y="${(armY + 4).toFixed(1)}" width="44" height="26" rx="4" fill="#0284c7"/>
          <text x="90" y="${(armY + 20.5).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">A:21kg</text>

          <rect x="266" y="28" width="236" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="280" y="52" font-size="10.2" font-weight="800" fill="var(--fg)">Phân Tích Lực Căng &amp; Công Ảo</text>
          <text x="280" y="78" font-size="9.5" fill="var(--fg)">• Vật A cố định: P(A) = 210 N</text>
          <text x="280" y="100" font-size="9.5" fill="#059669" font-weight="700">• Vật B đang thử: P(B) = ${mB * 10} N</text>
          ${st >= 1 ? `<text x="280" y="124" font-size="9.4" font-weight="700" fill="#0284c7">• 1 sợi dây liên tục ⇒ 5 nhánh đều = T</text>` : ''}
          ${st >= 2 ? `<text x="280" y="146" font-size="9.4" font-weight="700" fill="#dc2626">• Khung D₁ nhận 3 nhánh ↑ ⇒ T = 70 N</text>` : ''}
          ${st >= 3 ? `<text x="280" y="168" font-size="9.4" font-weight="700" fill="#7c3aed">• D₂ nhận 2 nhánh ↑: 3y₁ + 2y₂ = const</text>` : ''}
          ${st === 4 ? badgeStage4(284, 198, 200, 'Cân bằng: m(B) = 14 kg') : ''}
        `;

        const diffWork = 210 * 2 - (mB * 10) * 3;
        const readoutHtml = st === 4
          ? `Cân bằng tuyệt đối: <code>D₁</code> chịu <code>3T = 210 N</code> (<code>T = 70 N</code>) ⇒ <code>D₂</code> chịu <code>2T = 140 N</code> ⇒ <b>m<sub>B</sub> = 14 kg</b>!`
          : `Thử <code>m<sub>B</sub> = ${mB} kg</code>: xét dịch chuyển ảo nhỏ, độ lệch cân bằng lực quy đổi là <code>${diffWork === 0 ? '0 (cân bằng!)' : (diffWork > 0 ? 'vật A thắng kéo vật B đi lên' : 'vật B quá nặng kéo vật A đi lên')}</code>.`;
        return { valText: `m(B) = ${mB} kg`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 202 — CÂN BẰNG NHIỆT CHUYỂN PHA NƯỚC ĐÁ – HƠI NƯỚC (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_202_phase = [
    '🖼️ <b>Bước 0/4 (Giản đồ chuyển pha T–Q):</b> Thả <code>200 g</code> đá ở <code>−16 °C</code> vào <code>400 g</code> nước ở <code>25 °C</code>. Kéo thanh trượt nhiệt lượng trao đổi <code>Q</code>!',
    '👣 <b>Bước 1/4 (Làm ấm đá lên 0 °C):</b> Đá chỉ cần <code>Q₁ = 0.2 × 2100 × 16 = 6.72 kJ</code> để tăng từ <code>−16 °C</code> lên chạm thềm nóng chảy <code>0 °C</code>.',
    '🔎 <b>Bước 2/4 (Khóa tại thềm 0 °C):</b> Nước hạ về <code>0 °C</code> tỏa tối đa <code>42.0 kJ</code> — nhỏ hơn mức <code>6.72 + 67.2 = 73.92 kJ</code> cần để tan hết đá ⇒ Hệ dừng ở <code>0 °C</code>!',
    '📐 <b>Bước 3/4 (Lượng đá nóng chảy):</b> Nhiệt dư trên thềm <code>0 °C</code> là <code>42.0 − 6.72 = 35.28 kJ</code> làm tan được <code>Δm = 35 280 ÷ 336 000 = 105 g</code> đá!',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tổng khối lượng nước lỏng trong bình là <code>400 + 105</code> = <b>505 g</b> (còn <code>95 g</code> đá ở <code>0 °C</code>)!'
  ];

  window.VIZ_REGISTRY.phys_202_phase = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔥 Nhiệt lượng đã trao đổi từ nước sang đá <code>Q</code>:',
      min: 0, max: 42, step: 1.5, initVal: 15,
      stageValues: [15, 6.72, 27, 42, 42],
      render(QkJ, st) {
        const Q = st === 1 ? 6.72 : QkJ;
        const tWater = 25 - (Q / 42) * 25;
        const tIce = Q <= 6.72 ? (-16 + (Q / 6.72) * 16) : 0;
        const meltedG = Q <= 6.72 ? 0 : ((Q - 6.72) * 1000) / 336;
        const gx = (qk) => 68 + (qk / 75) * 412;
        const gy = (tp) => 166 - (tp / 30) * 112;

        const svgBody = `
          <line x1="68" y1="36" x2="68" y2="236" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="68" y1="${gy(0).toFixed(1)}" x2="492" y2="${gy(0).toFixed(1)}" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="20" y="44" font-size="9.5" font-weight="800" fill="var(--fg)">T (°C)</text>
          <text x="494" y="${(gy(0) + 15).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="800" fill="var(--fg)">Q (kJ)</text>

          ${[-16, 0, 25].map(tv => `
            <text x="60" y="${(gy(tv) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="700" fill="var(--muted)">${tv}°</text>
          `).join('')}

          <polyline points="${gx(0).toFixed(1)},${gy(-16).toFixed(1)} ${gx(6.72).toFixed(1)},${gy(0).toFixed(1)} ${gx(73.92).toFixed(1)},${gy(0).toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="4 3"/>
          <text x="488" y="${(gy(0) - 8).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="700" fill="#0284c7">Thềm tan hết 200g đá (73.92 kJ)</text>

          <line x1="${gx(0).toFixed(1)}" y1="${gy(25).toFixed(1)}" x2="${gx(42).toFixed(1)}" y2="${gy(0).toFixed(1)}" stroke="#d97706" stroke-width="2.4"/>
          <text x="${gx(18).toFixed(1)}" y="${gy(18).toFixed(1)}" font-size="9.4" font-weight="800" fill="#d97706">Nước 400g nguội dần (tối đa 42 kJ)</text>

          <circle cx="${gx(Q).toFixed(1)}" cy="${gy(tWater).toFixed(1)}" r="4.8" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="${gx(Q).toFixed(1)}" cy="${gy(tIce).toFixed(1)}" r="4.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>

          ${st >= 1 ? pillNote(84, 206, 178, 'Q(đá → 0 °C) = 6.72 kJ', '#0284c7') : ''}
          ${st >= 2 ? `
            <line x1="${gx(42).toFixed(1)}" y1="42" x2="${gx(42).toFixed(1)}" y2="232" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3"/>
            <text x="${(gx(42) - 6).toFixed(1)}" y="54" text-anchor="end" font-size="9.3" font-weight="800" fill="#7c3aed">Ngân sách tối đa 42.0 kJ</text>
          ` : ''}
          ${st >= 3 && st < 4 ? pillNote(274, 206, 214, 'ΔQ = 35.28 kJ ⇒ Đá tan Δm = 105 g', '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(268, 204, 222, 'Nước lỏng: 400 + 105 = 505 g') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>Q = 42.00 kJ</code>: cả hệ dừng ở <code>0 °C</code>, đá tan <code>105 g</code> ⇒ Tổng khối lượng nước lỏng là <b>505 g</b>!`
          : `Đã truyền <code>Q = ${Q.toFixed(2)} kJ</code>: nước hạ xuống <code>${tWater.toFixed(1)} °C</code>, đá ở <code>${tIce.toFixed(1)} °C</code>${meltedG > 0 ? ` (đã tan được <code>${meltedG.toFixed(1)} g</code> đá)` : ''}.`;
        return { valText: `${Q.toFixed(2)} kJ`, svgBody, readoutHtml };
      }
    });
  };

  /* 202-2: Sục hơi nước 100 °C vào hỗn hợp đá + nước ở 0 °C */
  window.VARIANT_STAGE_CAPTIONS['202-2'] = {
    title: 'Cân Bằng Nhiệt Chuyển Pha Kép: Sục Hơi Nước 100 °C Vào Đá – Nước 0 °C',
    guide: 'Kéo thanh trượt nhiệt độ thử nghiệm <code>t</code> để tìm giao điểm cân bằng giữa đường nhiệt tỏa của hơi nước ngưng tụ và đường nhiệt thu của hỗn hợp nước đá đang tan.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Dẫn <code>50 g</code> hơi nước <code>100 °C</code> vào hỗn hợp <code>300 g</code> nước + <code>150 g</code> đá ở <code>0 °C</code>. Kéo thử nhiệt độ cuối <code>t</code>!',
      '👣 <b>Bước 1/4:</b> Chỉ riêng quá trình ngưng tụ <code>50 g</code> hơi ở <code>100 °C</code> đã tỏa <code>m₃L = 113.4 kJ</code> &gt; nhiệt làm tan hết <code>150 g</code> đá (<code>50.4 kJ</code>)!',
      '🔎 <b>Bước 2/4:</b> Cộng thêm phần nhiệt lượng của <code>50 g</code> nước sôi vừa ngưng tụ hạ từ <code>100 °C</code> xuống <code>t</code>: <code>Q<sub>tỏa</sub> = 113.4 + 0.21(100 − t)</code> (kJ).',
      '📐 <b>Bước 3/4:</b> Đá tan hết thành nước ở <code>0 °C</code> rồi cùng <code>300 g</code> nước tăng lên <code>t</code> ⇒ Tổng khối lượng nước cuối cùng là <code>300 + 150 + 50 = 500 g</code>!',
      '🎯 <b>Bước 4/4:</b> Giao điểm hai đường nhiệt lượng <code>Q<sub>tỏa</sub>(t)</code> và <code>Q<sub>thu</sub>(t)</code> trên đồ thị tại mức <code>126.0 kJ</code> chốt nhiệt độ cân bằng của <code>500 g</code> nước là <b>t = 40 °C</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Thử nhiệt độ cân bằng cuối cùng <code>t</code>:',
      min: 10, max: 75, step: 5, initVal: 25,
      stageValues: [25, 30, 35, 45, 40],
      render(t, st) {
        const Qtoa = 113.4 + 0.05 * 4.2 * (100 - t); // kJ
        const Qthu = 50.4 + 0.45 * 4.2 * t; // kJ
        const hToa = clamp(Qtoa * 0.72, 18, 116);
        const hThu = clamp(Qthu * 0.72, 18, 116);

        const svgBody = `
          <rect x="28" y="34" width="186" height="212" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="121" y="54" text-anchor="middle" font-size="10.1" font-weight="800" fill="var(--fg)">Bình Hỗn Hợp Kín</text>
          <path d="M 52 118 L 52 224 Q 52 232 60 232 L 182 232 Q 190 232 190 224 L 190 118" fill="none" stroke="#64748b" stroke-width="2.4"/>
          <rect x="58" y="124" width="126" height="102" rx="5" fill="rgba(14,165,233,0.24)" stroke="#0284c7" stroke-width="1.8"/>
          <line x1="58" y1="124" x2="184" y2="124" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M 56 80 L 98 80 L 98 158" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="98" cy="146" r="3.2" fill="rgba(255,255,255,0.8)" stroke="#dc2626" stroke-width="1.2"/>
          <circle cx="105" cy="136" r="2.6" fill="rgba(255,255,255,0.8)" stroke="#dc2626" stroke-width="1.1"/>
          <circle cx="92" cy="132" r="2.4" fill="rgba(255,255,255,0.8)" stroke="#dc2626" stroke-width="1.1"/>
          <polygon points="122,126 138,122 142,136 126,139" fill="rgba(186,230,253,0.85)" stroke="#0284c7" stroke-width="1.2"/>
          <polygon points="148,125 164,123 166,135 150,137" fill="rgba(186,230,253,0.85)" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="174" y1="76" x2="174" y2="156" stroke="var(--fg)" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="174" cy="158" r="4.5" fill="#dc2626"/>
          <text x="42" y="72" font-size="9.2" font-weight="800" fill="#dc2626">Hơi 50g (100°C)</text>
          <text x="121" y="182" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">300g Nước + 150g Đá</text>
          <text x="121" y="204" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--fg)">Tổng sau cùng: 500g</text>

          <rect x="232" y="34" width="264" height="212" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="364" y="56" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Đối Chiếu Ngân Sách Nhiệt Tại t = ${t} °C</text>

          <rect x="284" y="${(222 - hToa).toFixed(1)}" width="54" height="${hToa.toFixed(1)}" rx="5" fill="#dc2626"/>
          <text x="311" y="${(215 - hToa).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">${Qtoa.toFixed(1)} kJ</text>
          <text x="311" y="238" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--fg)">Hơi tỏa</text>

          <rect x="388" y="${(222 - hThu).toFixed(1)}" width="54" height="${hThu.toFixed(1)}" rx="5" fill="#0284c7"/>
          <text x="415" y="${(215 - hThu).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">${Qthu.toFixed(1)} kJ</text>
          <text x="415" y="238" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--fg)">Đá+Nước thu</text>

          ${st >= 1 && st < 4 ? pillNote(246, 66, 236, 'Ngưng tụ: 113.4 kJ • Tan đá: 50.4 kJ', '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(258, 66, 214, 'Cân bằng: t = 40 °C (126 kJ)') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>t = 40 °C</code>: <code>Q<sub>tỏa</sub> = 113.4 + 12.6 = 126.0 kJ = Q<sub>thu</sub> = 50.4 + 75.6 kJ</code> ⇒ Đáp số <b>40 °C</b>!`
          : `Thử <code>t = ${t} °C</code>: hơi ngưng tụ và hạ nhiệt tỏa <code>${Qtoa.toFixed(2)} kJ</code>, trong khi đá tan và tăng nhiệt thu <code>${Qthu.toFixed(2)} kJ</code> (lệch <code>${Math.abs(Qtoa - Qthu).toFixed(2)} kJ</code>).`;
        return { valText: `t = ${t} °C`, svgBody, readoutHtml };
      }
    });
  };

  /* 202-3: Đồ thị đun nóng khối nước đá theo thời gian T(τ) */
  window.VARIANT_STAGE_CAPTIONS['202-3'] = {
    title: 'Đọc Độ Dốc Đồ Thị Đun Nóng Chuyển Pha T(τ) Với Công Suất Không Đổi',
    guide: 'Kéo thanh trượt thời điểm đun <code>τ</code> dọc đồ thị chuyển pha <code>T(τ)</code> để so sánh độ dốc đoạn tăng nhiệt và bề rộng đoạn nằm ngang nóng chảy dưới công suất không đổi.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đun khối nước đá từ <code>−20 °C</code> bằng công suất không đổi <code>P</code>. Kéo con trỏ thời gian đun <code>τ</code> trên đồ thị!',
      '👣 <b>Bước 1/4:</b> Giai đoạn 1 (<code>0 → 2 phút</code>): nước đá tăng <code>20 °C</code> trong <code>2 phút</code> ⇒ Tốc độ tăng nhiệt ở pha rắn là <code>10 °C/phút</code>.',
      '🔎 <b>Bước 2/4:</b> Giai đoạn 2 (<code>2 → 18 phút</code>, kéo dài <code>16 phút</code>): thềm nằm ngang <code>0 °C</code> đến khi toàn bộ khối đá nóng chảy hoàn toàn.',
      '📐 <b>Bước 3/4:</b> Giai đoạn 3 (<code>18 → 28 phút</code>): cùng khối lượng <code>m</code> nhưng nước lỏng có <code>c<sub>n</sub> = 2 c<sub>đ</sub></code> nên độ dốc giảm một nửa còn <code>5 °C/phút</code>!',
      '🎯 <b>Bước 4/4:</b> Sau <code>10 phút</code> đun tiếp từ <code>0 °C</code> (tại <code>τ = 28 phút</code>), nhiệt độ nước đạt <code>5 × 10</code> = <b>50 °C</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời điểm đun trên đồ thị <code>τ</code>:',
      min: 0, max: 26, step: 1, initVal: 10,
      stageValues: [10, 2, 18, 24, 26],
      render(tauRaw, st) {
        const tau = st === 4 ? 28 : tauRaw;
        const tempAt = (tm) => tm <= 2 ? (-20 + 10 * tm) : (tm <= 18 ? 0 : 5 * (tm - 18));
        const tCur = tempAt(tau);
        const gx = (tm) => 68 + (tm / 30) * 412;
        const gy = (tp) => 192 - (tp / 55) * 136;

        const maxPlot = st === 4 ? 28 : Math.max(18, tau);
        const endY = gy(tempAt(maxPlot));

        const svgBody = `
          <line x1="68" y1="36" x2="68" y2="244" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="68" y1="${gy(0).toFixed(1)}" x2="490" y2="${gy(0).toFixed(1)}" stroke="var(--fg)" stroke-width="1.4"/>
          <text x="20" y="44" font-size="9.5" font-weight="800" fill="var(--fg)">T (°C)</text>
          <text x="492" y="${(gy(0) + 15).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="800" fill="var(--fg)">τ (phút)</text>

          ${[-20, 0, 30].map(tv => `
            <text x="60" y="${(gy(tv) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${tv}°</text>
          `).join('')}
          ${[2, 18, 28].map(tm => `
            <line x1="${gx(tm).toFixed(1)}" y1="44" x2="${gx(tm).toFixed(1)}" y2="240" stroke="var(--border)" stroke-dasharray="3 3"/>
            <text x="${gx(tm).toFixed(1)}" y="254" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">${tm}p</text>
          `).join('')}

          <polyline points="${gx(0).toFixed(1)},${gy(-20).toFixed(1)} ${gx(2).toFixed(1)},${gy(0).toFixed(1)} ${gx(18).toFixed(1)},${gy(0).toFixed(1)} ${gx(maxPlot).toFixed(1)},${endY.toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="2.7"/>
          <circle cx="${gx(tau).toFixed(1)}" cy="${gy(tCur).toFixed(1)}" r="5.2" fill="${st === 4 ? '#10b981' : '#d97706'}" stroke="#ffffff" stroke-width="1.6"/>

          ${st >= 1 ? pillNote(84, 40, 178, 'Đá: +10 °C/phút (c = 2100)', '#0284c7') : ''}
          ${st >= 2 ? `<text x="${gx(10).toFixed(1)}" y="${(gy(0) - 8).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">Nóng chảy 16 phút (0 °C)</text>` : ''}
          ${st >= 3 ? pillNote(274, 40, 206, 'Nước: +5 °C/phút (c = 4200 = 2c(đá))', '#059669') : ''}
          ${st === 4 ? `
            <line x1="68" y1="${gy(50).toFixed(1)}" x2="${gx(28).toFixed(1)}" y2="${gy(50).toFixed(1)}" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="60" y="${(gy(50) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="800" fill="#059669">50°</text>
            ${badgeStage4(84, 72, 212, 'Tại τ = 28 phút: t = 50 °C')}
          ` : ''}
        `;

        const readoutHtml = st === 4
          ? `Đun tiếp <code>10 phút</code> sau khi tan hết (<code>τ = 28 phút</code>) với tốc độ <code>5 °C/phút</code> ⇒ Nhiệt độ nước đạt <b>50 °C</b>!`
          : `Tại phút thứ <code>τ = ${tau}</code>: mẫu đang ở trạng thái <b>${tau < 2 ? 'nước đá rắn' : (tau <= 18 ? 'hỗn hợp đá đang tan ở 0 °C' : 'nước lỏng hoàn toàn')}</b> với nhiệt độ <code>${tCur.toFixed(1)} °C</code>.`;
        return { valText: `τ = ${tau} phút`, svgBody, readoutHtml };
      }
    });
  };

  /* 202-4: Tảng nước đá ngậm viên bạc tan trong bình trụ */
  window.VARIANT_STAGE_CAPTIONS['202-4'] = {
    title: 'Định Lý Bất Biến Nước Đá Tan & Độ Hạ Mực Nước Khi Viên Bạc Rơi Xuống Đáy',
    guide: 'Kéo thanh trượt phần trăm khối nước đá đã tan để quan sát viên bi bạc tách rơi xuống đáy bình trụ làm giảm thể tích chiếm chỗ và hạ thấp mực nước.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tảng đá (<code>2500 g</code>) ngậm viên bi bạc (<code>210 g, D = 10.5 g/cm³</code>) nổi tự do trong bình trụ <code>S = 100 cm²</code>. Kéo thanh trượt tiến trình đá tan!',
      '👣 <b>Bước 1/4:</b> Khi đang nổi, khối <code>{đá + bạc}</code> chiếm tổng thể tích nước <code>V<sub>đầu</sub> = 2500 + 210 = 2710 cm³</code>.',
      '🔎 <b>Bước 2/4:</b> Riêng <code>2500 g</code> đá khi tan tạo ra đúng <code>2500 cm³</code> nước — lấp vừa khít 100% phần thể tích nước mà đá từng chiếm (bất biến với <code>m<sub>đ</sub></code>!).',
      '📐 <b>Bước 3/4:</b> Viên bi bạc rơi xuống đáy chỉ còn chiếm thể tích thật <code>210 ÷ 10.5 = 20 cm³</code> thay vì <code>210 cm³</code> ⇒ Giảm <code>ΔV = 210 − 20 = 190 cm³</code>!',
      '🎯 <b>Bước 4/4:</b> Trên diện tích đáy <code>S = 100 cm²</code>, mực nước hạ xuống <code>190 ÷ 100 = 1.9 cm</code> = <b>19 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧊 Phần trăm khối nước đá đã tan:',
      min: 0, max: 100, step: 5, initVal: 20,
      stageValues: [20, 40, 65, 95, 100],
      render(pct, st) {
        // Until ice is too small to float silver (around ~85% melted), system floats and water level DOES NOT CHANGE AT ALL! Then drops smoothly to +19 px lower!
        const dropFrac = pct <= 80 ? 0 : (pct - 80) / 20;
        const wy = 78 + dropFrac * 18;
        const iceSize = Math.max(0, (1 - pct / 100) * 74);
        const agY = pct <= 80 ? (wy + 16) : (wy + 16 + dropFrac * (228 - (wy + 16)));

        const svgBody = `
          <rect x="68" y="${wy.toFixed(1)}" width="184" height="${(246 - wy).toFixed(1)}" fill="rgba(14,165,233,0.24)"/>
          <path d="M 62 38 L 66 38 L 66 242 Q 66 248 72 248 L 248 248 Q 254 248 254 242 L 254 38 L 258 38" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round"/>
          ${[64, 94, 124, 154, 184, 214].map(gy => `<line x1="66" y1="${gy}" x2="75" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}
          <line x1="68" y1="78" x2="252" y2="78" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="68" y1="${wy.toFixed(1)}" x2="252" y2="${wy.toFixed(1)}" stroke="#0284c7" stroke-width="2.2"/>

          ${iceSize > 3 ? `
            <rect x="${(160 - iceSize / 2).toFixed(1)}" y="${(wy - iceSize * 0.14).toFixed(1)}" width="${iceSize.toFixed(1)}" height="${(iceSize * 0.85).toFixed(1)}" rx="6" fill="rgba(186,230,253,0.75)" stroke="#0284c7" stroke-width="1.6"/>
            <line x1="120" y1="${(wy + 36).toFixed(1)}" x2="120" y2="${(wy + 12).toFixed(1)}" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>
          ` : ''}

          <circle cx="160" cy="${clamp(agY, 86, 234).toFixed(1)}" r="10.5" fill="#64748b" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="202" y1="${(clamp(agY, 86, 214) - 8).toFixed(1)}" x2="202" y2="${(clamp(agY, 86, 214) + 16).toFixed(1)}" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-red)"/>
          <text x="160" y="${(clamp(agY, 86, 234) + 3.2).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Ag</text>

          <rect x="278" y="38" width="222" height="210" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="292" y="62" font-size="10.2" font-weight="800" fill="var(--fg)">Kiểm Toán Thể Tích Dưới Mặt Nước</text>
          <text x="292" y="88" font-size="9.5" fill="var(--fg)">• Bình trụ: S = 100 cm²</text>
          <text x="292" y="108" font-size="9.5" fill="var(--fg)">• Bi bạc: 210 g (D = 10.5 g/cm³)</text>
          ${st >= 1 ? `<text x="292" y="132" font-size="9.5" font-weight="700" fill="#0284c7">• Đá tan 100% bù khít V(đá chìm)!</text>` : ''}
          ${st >= 3 ? `
            <text x="292" y="156" font-size="9.5" font-weight="700" fill="#d97706">• Bạc lúc nổi chiếm: 210 cm³</text>
            <text x="292" y="176" font-size="9.5" font-weight="700" fill="#7c3aed">• Bạc chìm đáy chiếm: 20 cm³</text>
            <text x="292" y="196" font-size="9.5" font-weight="800" fill="#dc2626">⇒ Giảm ΔV = 190 cm³</text>
          ` : ''}
          ${st === 4 ? badgeStage4(296, 208, 188, 'Hạ Δh = 19 mm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi đá tan <code>100%</code> và bi bạc nằm ở đáy: <code>ΔV = 210 − 20 = 190 cm³</code> ⇒ Mực nước hạ <b>Δh = 19 mm</b>!`
          : `Đá đã tan <code>${pct}%</code>: ${pct <= 80 ? 'phần đá còn lại vẫn đủ sức giữ viên bạc nổi nên mực nước CHƯA hề thay đổi!' : 'phao đá không còn đỡ nổi viên bạc, bạc chìm xuống làm mực nước sụt giảm!'}`;
        return { valText: `${pct}% đá tan`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 203 — MẠCH CẦU ĐIỆN TRỞ & CÔNG SUẤT BIẾN TRỞ (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_203_bridge = [
    '🖼️ <b>Bước 0/4 (Sơ đồ mạch cầu ampe kế):</b> Mạch cầu <code>R₁ = 3 Ω, R₂ = 12 Ω, R₃ = 6 Ω, R₄ = 4 Ω</code> với ampe kế lý tưởng (<code>R<sub>A</sub> = 0</code>) nối giữa <code>M</code> và <code>N</code>. Kéo thử điện áp nguồn <code>U</code>!',
    '👣 <b>Bước 1/4 (Chập nút thế M ≡ N):</b> Vì <code>R<sub>A</sub> = 0</code> nên <code>V<sub>M</sub> = V<sub>N</sub></code>; mạch chập thành <code>(R₁ ∥ R₃ = 2 Ω)</code> nối tiếp <code>(R₂ ∥ R₄ = 3 Ω) ⇒ R<sub>td</sub> = 5 Ω</code>.',
    '🔎 <b>Bước 2/4 (Phân áp tại U = 60 V):</b> Dòng mạch chính <code>I = 60 ÷ 5 = 12 A</code> ⇒ <code>U<sub>AM</sub> = 24 V</code> và <code>U<sub>MB</sub> = 36 V</code>.',
    '📐 <b>Bước 3/4 (Định luật nút dòng tại M):</b> Dòng qua <code>R₁</code> vào M là <code>I₁ = 24 ÷ 3 = 8 A</code>; dòng qua <code>R₂</code> rời M là <code>I₂ = 36 ÷ 12 = 3 A</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Theo mũi tên dòng điện qua nhánh cầu chập nút <code>M → N</code> trên sơ đồ, định luật Kirchhoff I chốt số chỉ ampe kế <code>I<sub>A</sub> = I₁ − I₂ = 8 − 3</code> = <b>5 A</b>!'
  ];

  window.VIZ_REGISTRY.phys_203_bridge = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Hiệu điện thế nguồn cấp <code>U<sub>AB</sub></code>:',
      min: 15, max: 60, step: 5, initVal: 25,
      stageValues: [25, 40, 60, 60, 60],
      render(U, st) {
        const Itot = U / 5;
        const Uam = Itot * 2, Umb = Itot * 3;
        const I1 = Uam / 3, I2 = Umb / 12, I3 = Uam / 6, I4 = Umb / 4;

        const svgBody = `
          <polyline points="163,234 38,234 38,118 68,118" fill="none" stroke="var(--fg)" stroke-width="2"/>
          <polyline points="272,118 298,118 298,234 173,234" fill="none" stroke="var(--fg)" stroke-width="2"/>
          ${dcSourceH(168, 234, `Nguồn U(AB) = ${U} V`, 22)}

          <line x1="68" y1="118" x2="170" y2="44" stroke="var(--fg)" stroke-width="2"/>
          <line x1="68" y1="118" x2="170" y2="192" stroke="var(--fg)" stroke-width="2"/>
          <line x1="170" y1="44" x2="272" y2="118" stroke="var(--fg)" stroke-width="2"/>
          <line x1="170" y1="192" x2="272" y2="118" stroke="var(--fg)" stroke-width="2"/>
          <line x1="170" y1="44" x2="170" y2="192" stroke="#059669" stroke-width="2.3"/>

          ${resistorBox(90, 69, 52, 22, 'R₁=3Ω', '#0284c7')}
          ${resistorBox(198, 69, 56, 22, 'R₂=12Ω', '#0284c7')}
          ${resistorBox(90, 147, 52, 22, 'R₃=6Ω', '#d97706')}
          ${resistorBox(198, 147, 52, 22, 'R₄=4Ω', '#d97706')}

          <circle cx="170" cy="118" r="15" fill="var(--card)" stroke="#059669" stroke-width="2.4"/>
          <text x="170" y="122" text-anchor="middle" font-size="10.8" font-weight="800" fill="#059669">A</text>

          <circle cx="68" cy="118" r="3.8" fill="var(--fg)"/>
          <text x="58" y="110" text-anchor="end" font-size="9.6" font-weight="800" fill="var(--fg)">A(+)</text>
          <circle cx="272" cy="118" r="3.8" fill="var(--fg)"/>
          <text x="278" y="110" font-size="9.6" font-weight="800" fill="var(--fg)">B(−)</text>
          <circle cx="170" cy="44" r="4" fill="#0284c7"/>
          <text x="170" y="33" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0284c7">M</text>
          <circle cx="170" cy="192" r="4" fill="#d97706"/>
          <text x="170" y="209" text-anchor="middle" font-size="9.8" font-weight="800" fill="#d97706">N</text>

          <rect x="316" y="28" width="186" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="330" y="52" font-size="10.2" font-weight="800" fill="var(--fg)">Thông Số Mạch (U = ${U} V)</text>
          <text x="330" y="76" font-size="9.5" fill="var(--fg)">• I₁ = ${I1.toFixed(2)} A • I₂ = ${I2.toFixed(2)} A</text>
          <text x="330" y="96" font-size="9.5" fill="var(--fg)">• I₃ = ${I3.toFixed(2)} A • I₄ = ${I4.toFixed(2)} A</text>
          ${st >= 1 ? `<text x="330" y="120" font-size="9.5" font-weight="700" fill="#7c3aed">• R(td) = (3∥6) + (12∥4) = 5 Ω</text>` : ''}
          ${st >= 2 ? `<text x="330" y="142" font-size="9.5" font-weight="700" fill="#0284c7">• U(AM) = 24 V • U(MB) = 36 V</text>` : ''}
          ${st >= 3 ? `<text x="330" y="164" font-size="9.5" font-weight="800" fill="#059669">• Nút M: I(A) = I₁ − I₂ (M → N)</text>` : ''}
          ${st === 4 ? badgeStage4(326, 196, 166, 'I(A) = 8 − 3 = 5 A') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>U<sub>AB</sub> = 60 V</code>: <code>I₁ = 8 A</code> vào M, <code>I₂ = 3 A</code> rời M ⇒ Dòng qua ampe kế là <b>5 A</b> (từ M sang N)!`
          : `Với điện áp thử <code>U = ${U} V</code>: dòng chính <code>I = ${Itot.toFixed(2)} A</code>, dòng nhánh <code>I₁ = ${I1.toFixed(2)} A</code> và <code>I₂ = ${I2.toFixed(2)} A</code>.`;
        return { valText: `U = ${U} V`, svgBody, readoutHtml };
      }
    });
  };

  /* 203-2: Mạch cầu tổng quát 5 điện trở */
  window.VARIANT_STAGE_CAPTIONS['203-2'] = {
    title: 'Phương Pháp Điện Thế Nút Trên Mạch Cầu Không Cân Bằng 5 Điện Trở',
    guide: 'Kéo thanh trượt thử điện thế nút <code>V<sub>M</sub></code> trên mạch cầu 5 điện trở đối xứng chéo để quan sát tổng dòng vào – ra nút <code>M</code> hội tụ về trạng thái bảo toàn Kirchhoff.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mạch cầu 5 điện trở (<code>R₁ = R₄ = 2 Ω, R₂ = R₃ = 6 Ω, R₅ = 2 Ω</code>, <code>U<sub>AB</sub> = 30 V</code>). Kéo thử điện thế nút <code>V<sub>M</sub></code>!',
      '👣 <b>Bước 1/4:</b> Chọn <code>V<sub>B</sub> = 0 V, V<sub>A</sub> = 30 V</code>; nhờ tính đối xứng chéo của cầu, ta luôn có <code>V<sub>M</sub> + V<sub>N</sub> = 30 V</code>!',
      '🔎 <b>Bước 2/4:</b> Viết định luật bảo toàn dòng tại nút <code>M</code>: tổng dòng đi vào <code>I₁</code> phải bằng tổng dòng đi ra <code>I₂ + I₅</code>.',
      '📐 <b>Bước 3/4:</b> Sự mất cân bằng dòng tại nút <code>M</code> triệt tiêu về <code>0</code> khi <code>V<sub>M</sub> = 18.0 V</code> và <code>V<sub>N</sub> = 12.0 V</code> (<code>U<sub>MN</sub> = 6.0 V</code>).',
      '🎯 <b>Bước 4/4:</b> Khi độ lệch dòng nút trên bảng kiểm tra về <code>0 A</code> (<code>U<sub>MN</sub> = 6.0 V</code>), định luật Ohm trên nhánh cầu giữa chốt dòng qua <code>R₅ = 2 Ω</code> là <code>6.0 ÷ 2</code> = <b>3 A</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔋 Thử điện thế nút <code>V<sub>M</sub></code> (với <code>V<sub>N</sub> = 30 − V<sub>M</sub></code>):',
      min: 12, max: 24, step: 0.5, initVal: 21.5,
      stageValues: [21.5, 20.0, 19.0, 18.0, 18.0],
      render(Vm, st) {
        const Vn = 30 - Vm;
        const I1 = (30 - Vm) / 2;
        const I2 = Vm / 6;
        const I5 = (Vm - Vn) / 2;
        const errM = I1 - (I2 + I5);

        const svgBody = `
          <polyline points="163,234 38,234 38,118 68,118" fill="none" stroke="var(--fg)" stroke-width="2"/>
          <polyline points="270,118 296,118 296,234 173,234" fill="none" stroke="var(--fg)" stroke-width="2"/>
          ${dcSourceH(168, 234, 'Nguồn U(AB) = 30 V', 22)}

          <line x1="68" y1="118" x2="169" y2="44" stroke="var(--fg)" stroke-width="2"/>
          <line x1="68" y1="118" x2="169" y2="192" stroke="var(--fg)" stroke-width="2"/>
          <line x1="169" y1="44" x2="270" y2="118" stroke="var(--fg)" stroke-width="2"/>
          <line x1="169" y1="192" x2="270" y2="118" stroke="var(--fg)" stroke-width="2"/>
          <line x1="169" y1="44" x2="169" y2="192" stroke="#7c3aed" stroke-width="2.2"/>

          ${resistorBox(90, 68, 52, 22, 'R₁=2Ω', '#0284c7')}
          ${resistorBox(196, 68, 52, 22, 'R₂=6Ω', '#0284c7')}
          ${resistorBox(90, 148, 52, 22, 'R₃=6Ω', '#d97706')}
          ${resistorBox(196, 148, 52, 22, 'R₄=2Ω', '#d97706')}
          ${resistorBox(143, 107, 52, 22, 'R₅=2Ω', '#7c3aed')}
          <circle cx="68" cy="118" r="3.8" fill="var(--fg)"/>
          <circle cx="270" cy="118" r="3.8" fill="var(--fg)"/>
          <circle cx="169" cy="44" r="4.2" fill="#0284c7"/>
          <circle cx="169" cy="192" r="4.2" fill="#d97706"/>

          <text x="60" y="110" text-anchor="end" font-size="9.4" font-weight="800" fill="var(--fg)">A(30V)</text>
          <text x="276" y="110" font-size="9.4" font-weight="800" fill="var(--fg)">B(0V)</text>
          <text x="169" y="33" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">M (${Vm.toFixed(1)}V)</text>
          <text x="169" y="209" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">N (${Vn.toFixed(1)}V)</text>

          <rect x="310" y="28" width="192" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="324" y="52" font-size="10.2" font-weight="800" fill="var(--fg)">Kiểm Tra Định Luật Nút M</text>
          <text x="324" y="78" font-size="9.5" fill="#0284c7" font-weight="700">• Dòng vào I₁ = ${I1.toFixed(2)} A</text>
          <text x="324" y="100" font-size="9.5" fill="var(--fg)">• Dòng sang B: I₂ = ${I2.toFixed(2)} A</text>
          <text x="324" y="122" font-size="9.5" fill="#7c3aed" font-weight="700">• Dòng cầu I₅ = ${I5.toFixed(2)} A</text>
          <text x="324" y="146" font-size="9.6" font-weight="800" fill="${Math.abs(errM) < 0.02 ? '#059669' : '#dc2626'}">• Lệch dòng ΔI = ${errM.toFixed(2)} A</text>
          ${st >= 1 ? `<text x="324" y="170" font-size="9.3" font-weight="700" fill="var(--muted)">Đối xứng: V(M)+V(N) = 30 V</text>` : ''}
          ${st === 4 ? badgeStage4(322, 196, 168, 'Cầu R₅: I₅ = 3 A') : ''}
        `;

        const readoutHtml = st === 4
          ? `Nghiệm nút duy nhất <code>V<sub>M</sub> = 18.0 V, V<sub>N</sub> = 12.0 V</code> cho <code>ΔI = 0</code> ⇒ Dòng qua cầu <b>I₅ = 3 A</b>!`
          : `Thử <code>V<sub>M</sub> = ${Vm.toFixed(1)} V</code> (<code>V<sub>N</sub> = ${Vn.toFixed(1)} V</code>): dòng vào M là <code>${I1.toFixed(2)} A</code> trong khi tổng dòng rời M là <code>${(I2 + I5).toFixed(2)} A</code> (dư <code>${errM.toFixed(2)} A</code>).`;
        return { valText: `V(M) = ${Vm.toFixed(1)} V`, svgBody, readoutHtml };
      }
    });
  };

  /* 203-3: Cực đại công suất biến trở P(Rx) */
  window.VARIANT_STAGE_CAPTIONS['203-3'] = {
    title: 'Đường Cong Công Suất Biến Trở P(Rₓ) & Điểm Rơi Bất Đẳng Thức Cauchy',
    guide: 'Kéo thanh trượt giá trị biến trở <code>R<sub>x</sub></code> để dò đỉnh cực đại trên đường cong công suất tỏa nhiệt <code>P(R<sub>x</sub>)</code> khi biến trở khớp với điện trở nguồn tương đương.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nguồn <code>U = 30 V</code> cấp cho <code>R₀ = 6 Ω</code> nối tiếp <code>(R₁ = 12 Ω ∥ R<sub>x</sub>)</code>. Kéo con chạy biến trở <code>R<sub>x</sub></code> để khảo sát công suất!',
      '👣 <b>Bước 1/4:</b> Biểu diễn điện áp trên nhánh song song rút gọn nhân tử <code>(12 + R<sub>x</sub>)</code> còn <code>U<sub>x</sub> = 20 R<sub>x</sub> ÷ (R<sub>x</sub> + 4)</code>.',
      '🔎 <b>Bước 2/4:</b> Điện trở ra tương đương nhìn từ hai chốt biến trở là <code>R<sub>th</sub> = R₀ ∥ R₁ = (6 × 12) ÷ 18 = 4 Ω</code> (không phải 6 Ω!).',
      '📐 <b>Bước 3/4:</b> Áp dụng bất đẳng thức Cauchy: <code>√R<sub>x</sub> + 4 ÷ √R<sub>x</sub> ≥ 4</code>, dấu bằng đạt đúng tại điểm rơi <code>R<sub>x</sub> = 4 Ω</code>.',
      '🎯 <b>Bước 4/4:</b> Tại đỉnh <code>R<sub>x</sub> = 4 Ω</code>, công suất tỏa nhiệt trên biến trở đạt cực đại <b>P<sub>max</sub> = 25 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎛️ Giá trị biến trở con chạy <code>R<sub>x</sub></code>:',
      min: 0.5, max: 16.0, step: 0.5, initVal: 10.0,
      stageValues: [10.0, 8.0, 6.0, 4.5, 4.0],
      render(Rx, st) {
        const pOf = (r) => (400 * r) / ((r + 4) * (r + 4));
        const Px = pOf(Rx);
        const Ux = (20 * Rx) / (Rx + 4);
        const gx = (r) => 242 + (r / 16.5) * 238;
        const gy = (p) => 218 - (p / 28) * 160;
        const wiperX = 132 + clamp(Rx / 16.0, 0.1, 0.9) * 40;

        let curvePts = '242,218 ';
        for (let r = 0.25; r <= 16.5; r += 0.5) {
          curvePts += `${gx(r).toFixed(1)},${gy(pOf(r)).toFixed(1)} `;
        }

        const svgBody = `
          <rect x="18" y="28" width="186" height="222" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="111" y="48" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">Mạch Hỗn Hợp U = 30 V</text>

          <polyline points="105,192 28,192 28,112 42,112" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
          <polyline points="186,112 194,112 194,192 115,192" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
          ${dcSourceH(110, 192, '', 0)}

          <line x1="88" y1="112" x2="104" y2="112" stroke="var(--fg)" stroke-width="1.9"/>
          <line x1="104" y1="80" x2="104" y2="148" stroke="var(--fg)" stroke-width="1.9"/>
          <line x1="104" y1="80" x2="186" y2="80" stroke="var(--fg)" stroke-width="1.9"/>
          <line x1="104" y1="148" x2="122" y2="148" stroke="var(--fg)" stroke-width="1.9"/>
          <line x1="178" y1="148" x2="186" y2="148" stroke="var(--fg)" stroke-width="1.9"/>
          <line x1="186" y1="80" x2="186" y2="148" stroke="var(--fg)" stroke-width="1.9"/>

          ${resistorBox(42, 101, 46, 22, 'R₀=6Ω', 'var(--fg)')}
          ${resistorBox(122, 69, 56, 22, 'R₁=12Ω', '#0284c7')}
          ${resistorBox(122, 137, 56, 22, `Rₓ=${Rx}Ω`, '#059669')}
          <polyline points="114,148 114,119 ${wiperX.toFixed(1)},119 ${wiperX.toFixed(1)},135" fill="none" stroke="#059669" stroke-width="1.7" marker-end="url(#arr-green)"/>

          <text x="111" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Uₓ = ${Ux.toFixed(2)} V</text>
          <text x="111" y="238" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">Pₓ = ${Px.toFixed(2)} W</text>

          <line x1="242" y1="42" x2="242" y2="218" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="242" y1="218" x2="492" y2="218" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="214" y="48" font-size="9.3" font-weight="800" fill="var(--fg)">P(W)</text>
          ${[0, 4, 8, 12, 16].map(rv => `<text x="${gx(rv).toFixed(1)}" y="234" text-anchor="middle" font-size="9.2" fill="var(--muted)">${rv}</text>`).join('')}
          <text x="366" y="256" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">Biến trở Rₓ (Ω)</text>

          <polyline points="${curvePts.trim()}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          ${st >= 2 ? `
            <line x1="${gx(4).toFixed(1)}" y1="${gy(25).toFixed(1)}" x2="${gx(4).toFixed(1)}" y2="218" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="${(gx(4) + 10).toFixed(1)}" y="206" font-size="9.2" font-weight="800" fill="#7c3aed">R(th) = 6∥12 = 4 Ω</text>
          ` : ''}
          <circle cx="${gx(Rx).toFixed(1)}" cy="${gy(Px).toFixed(1)}" r="5.2" fill="${st === 4 ? '#10b981' : '#d97706'}" stroke="#ffffff" stroke-width="1.6"/>

          ${st >= 1 && st < 4 ? pillNote(256, 36, 232, 'Uₓ = 20 Rₓ ÷ (Rₓ + 4)', '#0284c7') : ''}
          ${st === 4 ? badgeStage4(264, 36, 224, 'Đỉnh Rₓ = 4 Ω ⇒ P(max) = 25 W') : ''}
        `;

        const readoutHtml = st === 4
          ? `Đạt đỉnh cực đại tại <code>R<sub>x</sub> = 4.0 Ω</code>: <code>U<sub>x</sub> = 10.0 V</code> ⇒ Công suất cực đại <b>P<sub>max</sub> = 25 W</b>!`
          : `Tại <code>R<sub>x</sub> = ${Rx.toFixed(1)} Ω</code>: hiệu điện thế trên biến trở là <code>U<sub>x</sub> = ${Ux.toFixed(2)} V</code> và công suất tỏa nhiệt là <code>P<sub>x</sub> = ${Px.toFixed(2)} W</code>.`;
        return { valText: `Rₓ = ${Rx.toFixed(1)} Ω`, svgBody, readoutHtml };
      }
    });
  };

  /* 203-4: Hai giá trị biến trở cùng công suất — Viète */
  window.VARIANT_STAGE_CAPTIONS['203-4'] = {
    title: 'Hai Nghiệm Biến Trở Cùng Công Suất & Định Lý Viète r = √(R₁R₂)',
    guide: 'Kéo thanh trượt quét biến trở <code>R<sub>x</sub></code> qua hai nghiệm cho cùng công suất trên đường cong <code>P(R)</code> để kiểm chứng định lý Viète trung bình nhân tại đỉnh cực đại.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tại <code>R₁ = 2 Ω</code> và <code>R₂ = 8 Ω</code>, biến trở cho cùng một công suất <code>P₀ = 32 W</code>. Kéo con chạy <code>R<sub>x</sub></code> dọc đường cong!',
      '👣 <b>Bước 1/4:</b> Đường cắt ngang <code>P = 32 W</code> cắt đồ thị tại hai nghiệm <code>R₁ = 2 Ω</code> và <code>R₂ = 8 Ω</code> của phương trình <code>P₀ R² − (U² − 2P₀r)R + P₀r² = 0</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng Định lý Viète cho tích hai nghiệm: <code>R₁ R₂ = r² ⇒ r = √(2 × 8) = 4 Ω</code> (trung bình nhân, không phải trung bình cộng 5 Ω!).',
      '📐 <b>Bước 3/4:</b> Thay <code>r = 4 Ω, R₁ = 2 Ω, P₀ = 32 W</code> tìm được bình phương điện áp nguồn <code>U² = 576</code> (<code>U = 24 V</code>).',
      '🎯 <b>Bước 4/4:</b> Đưa con trỏ lên đúng đỉnh parabol công suất tại điểm phối hợp trở kháng <code>R<sub>x</sub> = r = 4 Ω</code>, ta đọc được <code>P<sub>max</sub> = U² ÷ (4r) = 576 ÷ 16</code> = <b>36 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎛️ Quét giá trị biến trở <code>R<sub>x</sub></code>:',
      min: 1.0, max: 12.0, step: 0.5, initVal: 2.0,
      stageValues: [2.0, 8.0, 5.0, 3.0, 4.0],
      render(Rx, st) {
        const pOf = (r) => (576 * r) / ((r + 4) * (r + 4));
        const Px = pOf(Rx);
        const gx = (r) => 68 + (r / 12.8) * 404;
        const gy = (p) => 218 - (p / 40) * 164;

        let pts = '';
        for (let r = 0.4; r <= 12.5; r += 0.3) {
          pts += `${gx(r).toFixed(1)},${gy(pOf(r)).toFixed(1)} `;
        }

        const svgBody = `
          <line x1="68" y1="40" x2="68" y2="218" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="68" y1="218" x2="488" y2="218" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="22" y="48" font-size="9.5" font-weight="800" fill="var(--fg)">P (W)</text>
          ${[2, 4, 8, 12].map(rv => `<text x="${gx(rv).toFixed(1)}" y="235" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">${rv}Ω</text>`).join('')}
          <text x="275" y="258" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Giá trị biến trở Rₓ (Ω)</text>

          <line x1="68" y1="${gy(32).toFixed(1)}" x2="480" y2="${gy(32).toFixed(1)}" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="476" y="${(gy(32) + 14).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="800" fill="#d97706">Mức P₀ = 32 W</text>

          <polyline points="${pts.trim()}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
          <circle cx="${gx(2).toFixed(1)}" cy="${gy(32).toFixed(1)}" r="4.5" fill="#d97706"/>
          <circle cx="${gx(8).toFixed(1)}" cy="${gy(32).toFixed(1)}" r="4.5" fill="#d97706"/>

          ${st >= 2 ? `
            <line x1="${gx(4).toFixed(1)}" y1="54" x2="${gx(4).toFixed(1)}" y2="218" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4 3"/>
            <text x="${(gx(4) + 6).toFixed(1)}" y="206" font-size="9.3" font-weight="800" fill="#7c3aed">r = √(2×8) = 4 Ω</text>
          ` : ''}
          ${st >= 3 && st < 4 ? pillNote(238, 38, 240, 'Từ P(2Ω) = 32 W ⇒ U² = 576 (U = 24 V)', '#0284c7') : ''}
          ${st === 4 ? badgeStage4(236, 36, 244, 'Đỉnh Rₓ = 4 Ω ⇒ P(max) = 36 W') : ''}

          <circle cx="${gx(Rx).toFixed(1)}" cy="${gy(Px).toFixed(1)}" r="5.5" fill="${st === 4 ? '#10b981' : '#059669'}" stroke="#ffffff" stroke-width="1.6"/>
        `;

        const readoutHtml = st === 4
          ? `Trung bình nhân Viète <code>r = √(2 × 8) = 4 Ω</code>, <code>U = 24 V</code> ⇒ Đỉnh cực đại <b>P<sub>max</sub> = 36 W</b>!`
          : `Đang đặt con chạy tại <code>R<sub>x</sub> = ${Rx.toFixed(1)} Ω</code>${st === 0 ? ' (một trong hai mốc đề cho có <code>P₀ = 32.0 W</code>)' : `: công suất tương ứng trên đường cong là <code>${Px.toFixed(2)} W</code>`}.`;
        return { valText: `Rₓ = ${Rx.toFixed(1)} Ω`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 204 — KHÚC XẠ, PHẢN XẠ TOÀN PHẦN & THẤU KÍNH (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_204_lens = [
    '🖼️ <b>Bước 0/4 (Khúc xạ qua bản thủy tinh):</b> Điểm sáng <code>S</code> ở mặt dưới bản thủy tinh dày <code>h = 24 cm</code> (chiết suất <code>n = 5/3</code>). Kéo thử bán kính điểm tới <code>r</code> trên mặt trên!',
    '👣 <b>Bước 1/4 (Tiệm cận góc giới hạn):</b> Theo định luật Snell <code>(5/3) sin i = sin r<sub>kk</sub></code>; khi <code>sin i<sub>gh</sub> = 3/5</code> thì tia khúc xạ là là sát mặt thoáng (<code>r<sub>kk</sub> = 90°</code>)!',
    '🔎 <b>Bước 2/4 (Vùng phản xạ toàn phần):</b> Mọi tia chạm mặt trên ở ngoài bán kính tới hạn đều bị <b>phản xạ toàn phần 100%</b> trở lại lòng thủy tinh mà không cần che!',
    '📐 <b>Bước 3/4 (Tam giác vuông 3–4–5):</b> Quan sát tam giác vuông tạo bởi tia tới hạn đỏ và trục đứng <code>SO</code>: từ <code>sin i<sub>gh</sub> = 3/5</code> suy ra <code>cos i<sub>gh</sub> = 4/5</code> và <code>tan i<sub>gh</sub> = 3/4</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đĩa chắn sáng trên mặt bản thủy tinh vừa khít nón tới hạn xác định bán kính tối thiểu <code>R<sub>min</sub> = h·tan i<sub>gh</sub> = 24 × (3/4)</code> = <b>18 cm</b>!'
  ];

  window.VIZ_REGISTRY.phys_204_lens = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔦 Bán kính điểm tới từ tâm <code>O</code> trên mặt trên (cm):',
      min: 4, max: 28, step: 1, initVal: 10,
      stageValues: [10, 17, 23, 20, 18],
      render(radCm, st) {
        const ox = 250, topY = 102, botY = 228; // h = 24 cm -> 126 px (5.25 px/cm)
        const sc = 5.25;
        const ix = ox + radCm * sc;
        const sinI = radCm / Math.hypot(radCm, 24);
        const sinR = (5 / 3) * sinI;
        const isTIR = sinR >= 0.9999;

        let outRay = '';
        if (!isTIR) {
          const cosR = Math.sqrt(Math.max(0, 1 - sinR * sinR));
          const ex = ix + 64 * sinR;
          const ey = topY - 64 * cosR;
          outRay = `<line x1="${ix.toFixed(1)}" y1="${topY}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>`;
        } else {
          const rx = ix + 54 * sinI;
          const ry = topY + 54 * (24 / Math.hypot(radCm, 24));
          outRay = `<line x1="${ix.toFixed(1)}" y1="${topY}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>`;
        }

        const diskR = 18 * sc; // 94.5 px -> left edge 155.5, right edge 344.5

        const svgBody = `
          <rect x="28" y="${topY}" width="464" height="${botY - topY}" rx="4" fill="rgba(14,165,233,0.18)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="42" y="66" font-size="9.3" font-weight="700" fill="var(--muted)">Không khí (n₀ = 1)</text>
          <text x="42" y="216" font-size="9.3" font-weight="800" fill="#0284c7">Bản thủy tinh flin (n = 5/3, h = 24 cm)</text>

          ${st >= 1 ? `
            <polygon points="${ox},${botY} ${(ox - diskR).toFixed(1)},${topY} ${(ox + diskR).toFixed(1)},${topY}" fill="rgba(16,185,129,0.12)"/>
            <line x1="${ox}" y1="${botY}" x2="${(ox - diskR).toFixed(1)}" y2="${topY}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="${ox}" y1="${botY}" x2="${(ox + diskR).toFixed(1)}" y2="${topY}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="${(ox - diskR).toFixed(1)}" y1="${topY - 1.5}" x2="${(ox - diskR - 46).toFixed(1)}" y2="${topY - 1.5}" stroke="#059669" stroke-width="1.7" stroke-dasharray="3 2" marker-end="url(#arr-green)"/>
            <line x1="${(ox + diskR).toFixed(1)}" y1="${topY - 1.5}" x2="${(ox + diskR + 46).toFixed(1)}" y2="${topY - 1.5}" stroke="#059669" stroke-width="1.7" stroke-dasharray="3 2" marker-end="url(#arr-green)"/>
            <text x="${(ox - diskR - 6).toFixed(1)}" y="${topY - 10}" text-anchor="end" font-size="9" font-weight="700" fill="#059669">r = 90°</text>
            <text x="${(ox + diskR + 6).toFixed(1)}" y="${topY - 10}" font-size="9" font-weight="700" fill="#059669">r = 90°</text>
          ` : ''}

          <line x1="${ox}" y1="46" x2="${ox}" y2="238" stroke="var(--muted)" stroke-dasharray="4 3"/>
          <circle cx="${ox}" cy="${botY}" r="5.5" fill="#f59e0b"/>
          <text x="${ox}" y="250" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Nguồn điểm S</text>
          <text x="${ox - 8}" y="${topY - 8}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--fg)">O</text>

          <line x1="${ox}" y1="${botY}" x2="${ix.toFixed(1)}" y2="${topY}" stroke="#f59e0b" stroke-width="2.5"/>
          <line x1="${ix.toFixed(1)}" y1="${topY - 38}" x2="${ix.toFixed(1)}" y2="${topY + 42}" stroke="var(--muted)" stroke-dasharray="3 3"/>
          ${outRay}

          ${st >= 2 ? `
            <line x1="${(ox - diskR).toFixed(1)}" y1="${topY}" x2="${(ox + diskR).toFixed(1)}" y2="${topY}" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
            <text x="${(ox - diskR * 0.48).toFixed(1)}" y="${topY - 10}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">Đĩa chắn</text>
          ` : ''}
          ${st >= 1 && st < 4 ? pillNote(28, 22, 232, 'sin i(gh) = 3/5 ⇒ tan i(gh) = 3/4', '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(28, 20, 248, 'Bán kính đĩa: R(min) = 18 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Nón giới hạn đối xứng <code>±18 cm</code> (<code>OI = 24 × 3/4 = 18 cm</code>): mọi tia ngoài đĩa đều phản xạ toàn phần ⇒ <b>R<sub>min</sub> = 18 cm</b>!`
          : `Tia tới chạm mặt trên cách tâm O đoạn <code>${radCm} cm</code> (<code>sin i = ${sinI.toFixed(3)}</code>): ${isTIR ? '<b>đã xảy ra PHẢN XẠ TOÀN PHẦN</b> (không ló ra không khí!)' : `tia sáng vẫn KHÚC XẠ thoát ra không khí với <code>sin r = ${sinR.toFixed(3)}</code>`}.`;
        return { valText: `r = ${radCm} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 204-2: Phương pháp Bessel hai vị trí thấu kính */
  window.VARIANT_STAGE_CAPTIONS['204-2'] = {
    title: 'Băng Quang Học Bessel: Hai Vị Trí Thấu Kính Hội Tụ Cho Ảnh Nét Trên Màn',
    guide: 'Kéo thanh trượt vị trí thấu kính <code>d</code> dọc băng quang học Bessel giữa vật và màn cố định để tìm hai vị trí liên hợp đối xứng đều cho ảnh thật sắc nét trên màn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vật <code>AB</code> và màn <code>E</code> cố định cách nhau <code>L = 90 cm</code>. Kéo dịch chuyển thấu kính hội tụ dọc băng quang học để dò vị trí ảnh rõ nét!',
      '👣 <b>Bước 1/4:</b> Vị trí ảnh nét thứ nhất tại <code>d₁ = 30 cm</code> (<code>d₁\' = 60 cm</code>): ảnh thật trên màn ngược chiều, cao gấp 2 lần vật.',
      '🔎 <b>Bước 2/4:</b> Dịch thấu kính thêm đúng <code>ℓ = 30 cm</code> sang vị trí liên hợp <code>d₂ = 60 cm</code> (<code>d₂\' = 30 cm</code>): ảnh thật lại nét căng trên màn (thu nhỏ 1/2 lần)!',
      '📐 <b>Bước 3/4:</b> Giải hệ tổng – hiệu <code>d₁ + d₁\' = 90 cm</code> và <code>d₁\' − d₁ = 30 cm</code> (hoặc công thức Bessel <code>f = (L² − ℓ²) ÷ 4L</code>).',
      '🎯 <b>Bước 4/4:</b> Đối chiếu hai vị trí liên hợp đối xứng trên băng quang học Bessel (<code>d = 30 cm, d\' = 60 cm</code>) chốt tiêu cự thấu kính <code>f = 1 ÷ (1/30 + 1/60)</code> = <b>20 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔍 Vị trí thấu kính cách vật <code>d</code>:',
      min: 24, max: 68, step: 2, initVal: 44,
      stageValues: [44, 30, 60, 60, 30],
      render(d, st) {
        const ax = 58, ex = 418, cy = 142, sc = 4.0;
        const lx = ax + d * sc;
        const f = 20;
        const dp = (d * f) / (d - f);
        const imgX = lx + dp * sc;
        const hObj = 32;
        const hImg = -hObj * (dp / d);
        const sharp = Math.abs(d - 30) < 0.5 || Math.abs(d - 60) < 0.5;

        const tToScreen = (ex - lx) / (imgX - lx);
        const yRay1AtScreen = (cy - hObj) + tToScreen * ((cy - hImg) - (cy - hObj));
        const yRay2AtScreen = cy + tToScreen * ((cy - hImg) - cy);

        // Conjugate ghost lens position when st >= 2
        const dGhost = Math.abs(d - 30) < 1 ? 60 : 30;
        const lxGhost = ax + dGhost * sc;

        const svgBody = `
          <line x1="34" y1="${cy}" x2="492" y2="${cy}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>

          <line x1="${ax}" y1="${cy}" x2="${ax}" y2="${cy - hObj}" stroke="#0284c7" stroke-width="3.2" marker-end="url(#arr-blue)"/>
          <text x="${ax}" y="${cy + 18}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">Vật AB</text>

          <line x1="${ex}" y1="42" x2="${ex}" y2="238" stroke="var(--fg)" stroke-width="3.2"/>
          <text x="${ex + 10}" y="54" font-size="9.4" font-weight="800" fill="var(--fg)">Màn E (90cm)</text>

          ${st >= 2 ? `
            <line x1="${lxGhost.toFixed(1)}" y1="68" x2="${lxGhost.toFixed(1)}" y2="216" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 3" opacity="0.72" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
            <text x="${lxGhost.toFixed(1)}" y="228" text-anchor="middle" font-size="9.1" font-weight="700" fill="#7c3aed">Vị trí liên hợp (${dGhost}cm)</text>
            <line x1="${ax + 30 * sc}" y1="238" x2="${ax + 60 * sc}" y2="238" stroke="#7c3aed" stroke-width="2" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
            <text x="${ax + 45 * sc}" y="256" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">Khoảng dịch ℓ = 60 − 30 = 30 cm</text>
          ` : ''}

          <line x1="${lx.toFixed(1)}" y1="62" x2="${lx.toFixed(1)}" y2="222" stroke="#059669" stroke-width="2.6" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
          <text x="${lx.toFixed(1)}" y="52" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">TK (d=${d}cm)</text>

          <polyline points="${ax},${cy - hObj} ${lx.toFixed(1)},${cy - hObj} ${ex},${clamp(yRay1AtScreen, 44, 236).toFixed(1)}" fill="none" stroke="#d97706" stroke-width="1.7"/>
          <polyline points="${ax},${cy - hObj} ${lx.toFixed(1)},${cy} ${ex},${clamp(yRay2AtScreen, 44, 236).toFixed(1)}" fill="none" stroke="#d97706" stroke-width="1.7"/>

          ${sharp ? `
            <line x1="${ex}" y1="${cy}" x2="${ex}" y2="${(cy - hImg).toFixed(1)}" stroke="#10b981" stroke-width="3.4" marker-end="url(#arr-green)"/>
            <text x="${ex + 10}" y="${cy + 30}" font-size="9.4" font-weight="800" fill="#059669">Ảnh nét!</text>
          ` : `
            <line x1="${ex}" y1="${clamp(yRay1AtScreen, 44, 236).toFixed(1)}" x2="${ex}" y2="${clamp(yRay2AtScreen, 44, 236).toFixed(1)}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
            <text x="${ex + 10}" y="${cy + 28}" font-size="9.2" font-weight="700" fill="#dc2626">Vệt mờ</text>
          `}

          ${st === 3 ? pillNote(64, 20, 252, 'd₁ = 30 cm, d₁\' = 60 cm (L = 90 cm)', '#0284c7') : ''}
          ${st === 4 ? badgeStage4(64, 18, 244, 'Tiêu cự Bessel: f = 20 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Hai vị trí liên hợp <code>(30 cm; 60 cm)</code> và <code>(60 cm; 30 cm)</code> cách nhau <code>ℓ = 30 cm</code> ⇒ Tiêu cự <b>f = 20 cm</b>!`
          : `Đang đặt thấu kính tại <code>d = ${d} cm</code> (cách màn <code>${90 - d} cm</code>): ${sharp ? '<b>chùm tia hội tụ đúng trên màn E tạo ảnh thật sắc nét!</b>' : 'điểm hội tụ nằm lệch khỏi mặt màn E nên trên màn chỉ thu được vệt sáng mờ'}.`;
        return { valText: `d = ${d} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 204-3: Dịch vật qua tiêu điểm đổi từ ảnh thật sang ảnh ảo gấp đôi */
  window.VARIANT_STAGE_CAPTIONS['204-3'] = {
    title: 'Đổi Bản Chất Ảnh Thật Sang Ảnh Ảo Khi Dịch Vật Qua Tiêu Điểm Chính F',
    guide: 'Kéo thanh trượt thử tiêu cự <code>f</code> của thấu kính hội tụ để đối chiếu chùm tia tạo ảnh thật ngược chiều khi vật ở ngoài tiêu điểm với ảnh ảo cùng chiều khi dịch vào trong.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vật đặt ở <code>d₁ = 24 cm</code> cho chùm tia hội tụ tạo ảnh thật <code>A₁B₁</code>; dịch vào <code>d₂ = 12 cm &lt; f</code> cho ảnh ảo cao gấp 2 lần. Kéo thử tiêu cự <code>f</code>!',
      '👣 <b>Bước 1/4:</b> Điều kiện tạo ảnh thật ở <code>24 cm</code> và ảnh ảo ở <code>12 cm</code> khóa tiêu cự: <code>12 cm &lt; f &lt; 24 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Tại <code>d₂ = 12 cm</code> (trong khoảng <code>OF</code>): chùm tia ló phân kỳ có đường kéo dài nét đứt cắt nhau phía trước thấu kính tại ảnh ảo <code>A₂B₂</code> (<code>k₂ = f ÷ (f − 12)</code>)!',
      '📐 <b>Bước 3/4:</b> So sánh chiều cao ảnh ảo nét đứt <code>A₂B₂</code> với ảnh thật <code>A₁B₁</code> trên hình vẽ để lập tỉ số phóng đại <code>k₂ ÷ k₁ = (24 − f) ÷ (f − 12) = 2</code>.',
      '🎯 <b>Bước 4/4:</b> Tỉ số độ cao bằng đúng <code>2.00</code> khi tiêu cự thấu kính là <b>f = 16 cm</b> (<code>k₁ = 2, k₂ = 4</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔬 Thử giá trị tiêu cự thấu kính <code>f</code>:',
      min: 14.5, max: 18.0, step: 0.5, initVal: 17.5,
      stageValues: [17.5, 17.0, 15.5, 16.5, 16.0],
      render(f, st) {
        // Unclamped paraxial ray-tracing scale: lx = 244, cy = 168, xSc = 3.2 px/cm, h0 = 14 px
        const lx = 244, cy = 168, xSc = 3.2, h0 = 14;
        const d1p = (24 * f) / (24 - f);
        const absD2p = (12 * f) / (f - 12);
        const k1 = d1p / 24;
        const k2 = absD2p / 12;
        const ratio = k2 / k1;

        const x1 = lx - 24 * xSc; // 167.2
        const x2 = lx - 12 * xSc; // 205.6
        const xF = lx - f * xSc;
        const xFp = lx + f * xSc;
        const xImg1 = lx + d1p * xSc;
        const h1Px = h0 * k1;
        const xImg2 = lx - absD2p * xSc;
        const h2Px = h0 * k2;

        // Diverging emerging rays for d2 = 12 out to dxOut = 84 px right of lens
        const dxOut = 84;
        const yOut2a = (cy - h0) + (dxOut / (f * xSc)) * h0;
        const yOut2b = cy + (dxOut / (12 * xSc)) * h0;

        const svgBody = `
          <line x1="18" y1="${cy}" x2="498" y2="${cy}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>

          <line x1="${lx}" y1="64" x2="${lx}" y2="250" stroke="#059669" stroke-width="2.6"/>
          <polyline points="${lx - 6},72 ${lx},63 ${lx + 6},72" fill="none" stroke="#059669" stroke-width="2.2"/>
          <polyline points="${lx - 6},242 ${lx},251 ${lx + 6},242" fill="none" stroke="#059669" stroke-width="2.2"/>
          <text x="${lx}" y="54" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">TK O (f=${f.toFixed(1)}cm)</text>

          <circle cx="${xF.toFixed(1)}" cy="${cy}" r="3.4" fill="#dc2626"/>
          <line x1="${xF.toFixed(1)}" y1="${cy}" x2="${xF.toFixed(1)}" y2="${cy + 16}" stroke="#dc2626" stroke-width="1.1"/>
          <text x="${xF.toFixed(1)}" y="${cy + 27}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">F</text>

          <circle cx="${xFp.toFixed(1)}" cy="${cy}" r="3.4" fill="#dc2626"/>
          <text x="${xFp.toFixed(1)}" y="${cy + 15}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">F'</text>

          <polyline points="${x1.toFixed(1)},${cy - h0} ${lx},${cy - h0} ${xImg1.toFixed(1)},${(cy + h1Px).toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="${x1.toFixed(1)}" y1="${cy - h0}" x2="${xImg1.toFixed(1)}" y2="${(cy + h1Px).toFixed(1)}" stroke="#0284c7" stroke-width="1.5"/>

          <line x1="${x1.toFixed(1)}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${cy - h0}" stroke="#0284c7" stroke-width="2.8"/>
          <circle cx="${x1.toFixed(1)}" cy="${cy - h0}" r="2.4" fill="#0284c7"/>
          <text x="${(x1 - 4).toFixed(1)}" y="${cy + 14}" text-anchor="end" font-size="9" font-weight="700" fill="#0284c7">d₁=24</text>

          <line x1="${xImg1.toFixed(1)}" y1="${cy}" x2="${xImg1.toFixed(1)}" y2="${(cy + h1Px).toFixed(1)}" stroke="#0284c7" stroke-width="2.8" marker-end="url(#arr-blue)"/>
          <text x="${clamp(xImg1, 336, 456).toFixed(1)}" y="${(cy + h1Px + 14).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">A₁B₁ (k₁=${k1.toFixed(2)})</text>

          <line x1="${x2.toFixed(1)}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${cy - h0}" stroke="#7c3aed" stroke-width="2.8"/>
          <circle cx="${x2.toFixed(1)}" cy="${cy - h0}" r="2.4" fill="#7c3aed"/>
          <text x="${(x2 + 4).toFixed(1)}" y="${cy + 14}" font-size="9" font-weight="700" fill="#7c3aed">d₂=12</text>

          ${st >= 2 ? `
            <polyline points="${x2.toFixed(1)},${cy - h0} ${lx},${cy - h0} ${(lx + dxOut).toFixed(1)},${yOut2a.toFixed(1)}" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-violet)"/>
            <line x1="${x2.toFixed(1)}" y1="${cy - h0}" x2="${(lx + dxOut).toFixed(1)}" y2="${yOut2b.toFixed(1)}" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-violet)"/>
            <line x1="${lx}" y1="${cy - h0}" x2="${xImg2.toFixed(1)}" y2="${(cy - h2Px).toFixed(1)}" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>
            <line x1="${lx}" y1="${cy}" x2="${xImg2.toFixed(1)}" y2="${(cy - h2Px).toFixed(1)}" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>
            <line x1="${xImg2.toFixed(1)}" y1="${cy}" x2="${xImg2.toFixed(1)}" y2="${(cy - h2Px).toFixed(1)}" stroke="#7c3aed" stroke-width="2.8" stroke-dasharray="4 2" marker-end="url(#arr-violet)"/>
            <text x="${clamp(xImg2, 58, 150).toFixed(1)}" y="${(cy - h2Px - 7).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">A₂B₂ ảo (k₂=${k2.toFixed(2)})</text>
          ` : ''}

          <rect x="278" y="16" width="222" height="78" rx="8" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="290" y="36" font-size="9.4" font-weight="800" fill="var(--fg)">Tỉ số k₂ ÷ k₁ = ${ratio.toFixed(2)} (Cần = 2.00)</text>
          ${st === 1 ? `<text x="290" y="56" font-size="9.1" font-weight="700" fill="#0284c7">Miền hợp lệ: 12 cm &lt; f &lt; 24 cm</text>` : ''}
          ${st >= 2 && st < 4 ? `<text x="290" y="56" font-size="9.2" font-weight="700" fill="#7c3aed">PT: (24 − f) ÷ (f − 12) = 2</text>` : ''}
          ${st === 3 ? `<text x="290" y="76" font-size="9.1" font-weight="700" fill="#059669">⇒ 24 − f = 2f − 24 ⇒ 3f = 48</text>` : ''}
          ${st === 4 ? badgeStage4(288, 56, 202, 'Khớp tỉ số 2 ⇒ f = 16 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>f = 16.0 cm</code>: ảnh thật cao <code>k₁ = 2</code> lần vật (<code>d₁' = 48 cm</code>), ảnh ảo cao <code>k₂ = 4</code> lần vật (<code>d₂' = −48 cm</code>) ⇒ <b>f = 16 cm</b>!`
          : `Với tiêu cự thử <code>f = ${f.toFixed(1)} cm</code>: <code>k₁ = ${k1.toFixed(2)}</code>, <code>k₂ = ${k2.toFixed(2)}</code> ⇒ Tỉ số <code>k₂ ÷ k₁ = ${ratio.toFixed(2)}</code> (chưa bằng 2.00).`;
        return { valText: `f = ${f.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 204-4: Quang hệ hai thấu kính đồng trục (Hội tụ + Phân kỳ) */
  window.VARIANT_STAGE_CAPTIONS['204-4'] = {
    title: 'Quang Hệ Đồng Trục: Thấu Kính Hội Tụ L₁ Ghép Với Thấu Kính Phân Kỳ L₂',
    guide: 'Kéo thanh trượt khoảng cách vật <code>d₁</code> trước thấu kính hội tụ <code>L₁</code> để theo dõi tia sáng qua ảnh trung gian truyền tiếp tới thấu kính phân kỳ <code>L₂</code> tạo ảnh cuối cùng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thấu kính hội tụ <code>L₁ (f₁ = +20 cm)</code> đặt cách thấu kính phân kỳ <code>L₂ (f₂ = −30 cm)</code> một khoảng <code>a = 80 cm</code>. Kéo thử khoảng cách vật <code>d₁</code>!',
      '👣 <b>Bước 1/4:</b> Tại đúng giả thiết <code>d₁ = 30 cm</code>, chùm tia từ <code>AB</code> qua <code>L₁</code> hội tụ tạo ảnh thật trung gian <code>A₁B₁</code> cách <code>O₁</code> đoạn <code>d₁\' = 60 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Vì <code>a = 80 cm &gt; 60 cm</code>, <code>A₁B₁</code> nằm <b>trước</b> <code>L₂</code> một đoạn <code>d₂ = 80 − 60 = +20 cm</code>, truyền chùm tia tới đập vào <code>L₂</code>!',
      '📐 <b>Bước 3/4:</b> Thấu kính phân kỳ <code>L₂</code> bẻ chùm tia ló phân kỳ ra ngoài; đường kéo dài nét đứt ngược về trước <code>L₂</code> cắt nhau tại ảnh ảo <code>A₂B₂</code> (<code>1/|d₂\'| = 1/20 + 1/30 = 1/12</code>).',
      '🎯 <b>Bước 4/4:</b> Ảnh ảo cuối cùng <code>A₂B₂</code> nằm trước quang tâm <code>O₂</code> một khoảng <b>12 cm</b> (<code>d₂\' = −12 cm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Khoảng cách vật trước thấu kính L₁ (<code>d₁</code>):',
      min: 28, max: 42, step: 2, initVal: 38,
      stageValues: [38, 30, 30, 30, 30],
      render(d1, st) {
        // Scale 1 cm = 3.1 px: O1 at x = 166, O2 at x = 166 + 80*3.1 = 414, axis cy = 142
        const sc = 3.1, o1 = 166, o2 = 414, cy = 142, h0 = 16;
        const objX = o1 - d1 * sc;
        const d1p = (d1 * 20) / (d1 - 20); // in [38.2, 70.0] cm < 80 cm always!
        const a1X = o1 + d1p * sc;
        const d2 = 80 - d1p; // in [10.0, 41.8] cm > 0
        const absD2p = (d2 * 30) / (d2 + 30); // at d1=30 -> d2=20 -> absD2p=12.0 cm!
        const a2X = o2 - absD2p * sc;
        const h1 = h0 * (d1p / d1); // inverted real intermediate image below axis (cy + h1)
        const h2 = h1 * (absD2p / d2); // virtual final image also inverted below axis (cy + h2)

        // Exact ray trace from B(objX, cy - h0) through L1 -> B1(a1X, cy + h1) -> hits L2 at x = o2
        const ratioL2 = (o2 - o1) / (a1X - o1);
        const yHit1 = (cy - h0) + ratioL2 * (h0 + h1);
        const yHit2 = cy + ratioL2 * h1;

        // Diverging refraction at L2: emerging rays radiate strictly along lines from B2(a2X, cy + h2) through (o2, yHit)
        const dx2 = o2 - a2X;
        const dyOut1 = yHit1 - (cy + h2);
        const tOut1 = Math.min(76 / dx2, dyOut1 > 0 ? (248 - yHit1) / dyOut1 : 2.0);
        const xEnd1 = o2 + tOut1 * dx2, yEnd1 = yHit1 + tOut1 * dyOut1;

        const dyOut2 = yHit2 - (cy + h2);
        const tOut2 = Math.min(76 / dx2, dyOut2 > 0 ? (248 - yHit2) / dyOut2 : 2.0);
        const xEnd2 = o2 + tOut2 * dx2, yEnd2 = yHit2 + tOut2 * dyOut2;

        const svgBody = `
          <line x1="18" y1="${cy}" x2="502" y2="${cy}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>

          <line x1="${o1}" y1="54" x2="${o1}" y2="236" stroke="#0284c7" stroke-width="2.6"/>
          <polyline points="${o1 - 6},62 ${o1},53 ${o1 + 6},62" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <polyline points="${o1 - 6},228 ${o1},237 ${o1 + 6},228" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <text x="${o1}" y="43" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">L₁ (f₁=+20cm)</text>
          <text x="${o1 - 8}" y="${cy - 5}" text-anchor="end" font-size="9" font-weight="700" fill="#0284c7">O₁</text>
          <circle cx="${(o1 + 20 * sc).toFixed(1)}" cy="${cy}" r="2.8" fill="#0284c7"/>
          <text x="${(o1 + 20 * sc).toFixed(1)}" y="${cy - 6}" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">F₁'</text>

          <line x1="${o2}" y1="56" x2="${o2}" y2="234" stroke="#7c3aed" stroke-width="2.6"/>
          <polyline points="${o2 - 7},48 ${o2},57 ${o2 + 7},48" fill="none" stroke="#7c3aed" stroke-width="2.3"/>
          <polyline points="${o2 - 7},242 ${o2},233 ${o2 + 7},242" fill="none" stroke="#7c3aed" stroke-width="2.3"/>
          <text x="${o2}" y="41" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">L₂ (f₂=−30cm)</text>
          <text x="${o2 + 7}" y="${cy - 5}" font-size="9" font-weight="700" fill="#7c3aed">O₂</text>

          <polyline points="${objX.toFixed(1)},${cy - h0} ${o1},${cy - h0} ${o2},${yHit1.toFixed(1)} ${xEnd1.toFixed(1)},${yEnd1.toFixed(1)}" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#arr-amber)"/>
          <polyline points="${objX.toFixed(1)},${cy - h0} ${o1},${cy} ${o2},${yHit2.toFixed(1)} ${xEnd2.toFixed(1)},${yEnd2.toFixed(1)}" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#arr-amber)"/>

          <line x1="${o2}" y1="${yHit1.toFixed(1)}" x2="${a2X.toFixed(1)}" y2="${(cy + h2).toFixed(1)}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="${o2}" y1="${yHit2.toFixed(1)}" x2="${a2X.toFixed(1)}" y2="${(cy + h2).toFixed(1)}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>
          ${st >= 3 ? `<line x1="${a1X.toFixed(1)}" y1="${(cy + h1).toFixed(1)}" x2="${o2}" y2="${cy}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 3"/>` : ''}

          <line x1="${objX.toFixed(1)}" y1="${cy}" x2="${objX.toFixed(1)}" y2="${cy - h0}" stroke="#d97706" stroke-width="3" marker-end="url(#arr-amber)"/>
          <text x="${objX.toFixed(1)}" y="${cy + 15}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">AB</text>

          <line x1="${a1X.toFixed(1)}" y1="${cy}" x2="${a1X.toFixed(1)}" y2="${(cy + h1).toFixed(1)}" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arr-blue)"/>
          <text x="${(a1X - 4).toFixed(1)}" y="${(cy + h1 + 13).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="800" fill="#0284c7">A₁B₁</text>

          <line x1="${a2X.toFixed(1)}" y1="${cy}" x2="${a2X.toFixed(1)}" y2="${(cy + h2).toFixed(1)}" stroke="#059669" stroke-width="2.8" stroke-dasharray="4 2" marker-end="url(#arr-green)"/>
          <circle cx="${a2X.toFixed(1)}" cy="${(cy + h2).toFixed(1)}" r="2.6" fill="#059669"/>
          <text x="${a2X.toFixed(1)}" y="${cy - 7}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">A₂B₂ (ảo)</text>

          ${st === 1 ? pillNote(182, 54, 220, 'Qua L₁: d₁\' = (30 × 20) ÷ 10 = 60 cm', '#0284c7') : ''}
          ${st === 2 ? `
            ${pillNote(182, 54, 220, 'd₁\' = 60 cm ⇒ d₂ = 80 − 60 = +20 cm', '#7c3aed')}
            <line x1="${a1X.toFixed(1)}" y1="226" x2="${o2}" y2="226" stroke="#7c3aed" stroke-width="1.8" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
            <text x="${((a1X + o2) / 2).toFixed(1)}" y="242" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">d₂ = 20 cm</text>
          ` : ''}
          ${st === 3 ? pillNote(182, 54, 222, 'Qua L₂: 1/|d₂\'| = 1/20 + 1/30 = 1/12', '#059669') : ''}
          ${st === 4 ? badgeStage4(186, 52, 214, 'Cách O₂: |d₂\'| = 12 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Với <code>d₁ = 30 cm</code>: <code>d₁' = 60 cm</code> ⇒ vật thật <code>d₂ = +20 cm</code> trước <code>L₂</code> ⇒ Ảnh ảo cuối <code>A₂B₂</code> cách <code>O₂</code> đúng <b>12 cm</b>!`
          : `Đang đặt vật tại <code>d₁ = ${d1} cm</code>: ảnh trung gian <code>A₁B₁</code> hiện ở <code>d₁' = ${d1p.toFixed(1)} cm</code> sau <code>O₁</code> (trước <code>L₂</code> đoạn <code>d₂ = ${d2.toFixed(1)} cm</code>, tạo ảnh ảo <code>A₂B₂</code> trước <code>O₂</code>).`;
        return { valText: `d₁ = ${d1} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 205 — LỰC TỪ & CẢM ỨNG ĐIỆN TỪ LENZ (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_205_emag = [
    '🖼️ <b>Bước 0/4 (Cân từ trường Ampere):</b> Thanh đồng (<code>ℓ = 40 cm, m = 48 g</code>) treo nằm ngang trong từ trường đều <code>B = 0.50 T</code> hướng vào mặt giấy (<code>⊗</code>). Kéo thử dòng điện <code>I</code>!',
    '👣 <b>Bước 1/4 (Quy tắc bàn tay trái):</b> Đường sức từ <code>⊗</code> xuyên vào lòng bàn tay, dòng điện <code>I</code> từ phải sang trái ⇒ Ngón cái chỉ thẳng <b>xuống dưới</b> (lực từ cùng chiều trọng lực <code>P</code>)!',
    '🔎 <b>Bước 2/4 (Tính lực tại I = 1.2 A):</b> Trọng lượng thanh <code>P = 480 mN</code>; độ lớn lực từ <code>F<sub>t</sub> = 0.50 × 1.2 × 0.40 = 0.24 N = 240 mN</code>.',
    '📐 <b>Bước 3/4 (Cân bằng tĩnh học):</b> Hai sợi dây treo phải đỡ đồng thời cả trọng lực lẫn lực điện từ hướng xuống: <code>F<sub>căng</sub> = P + F<sub>t</sub></code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Quan sát cặp mũi tên lực căng hướng lên cân bằng với <code>P + F<sub>t</sub></code> hướng xuống trên thanh đồng: tổng lực căng hai dây là <code>480 + 240</code> = <b>720 mN</b>!'
  ];

  window.VIZ_REGISTRY.phys_205_emag = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Cường độ dòng điện qua thanh đồng <code>I</code> (chiều Phải → Trái):',
      min: 0.0, max: 2.0, step: 0.1, initVal: 0.5,
      stageValues: [0.5, 0.8, 1.2, 1.2, 1.2],
      render(I, st) {
        const PmN = 480;
        const FtmN = Math.round(0.5 * I * 0.4 * 1000);
        const Ttot = PmN + FtmN;

        let crosses = '';
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 5; c++) {
            // Skip middle crosses so NO ⊗ ever sits underneath "Dòng I = ..." or "P = 480 mN / F(t) = 240 mN"!
            if (r === 1 && c >= 1 && c <= 3) continue;
            if (r === 2 && c >= 1 && c <= 3) continue;
            const cx = 56 + c * 45, cy = 62 + r * 52;
            crosses += bFieldCross(cx, cy, 7.2);
          }
        }

        const svgBody = `
          <line x1="56" y1="30" x2="236" y2="30" stroke="var(--fg)" stroke-width="3.6" stroke-linecap="round"/>
          ${crosses}
          <text x="146" y="218" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0284c7">Từ trường đều B = 0.50 T (⊗ vào trong)</text>

          <line x1="88" y1="30" x2="88" y2="124" stroke="#059669" stroke-width="2.2"/>
          <line x1="204" y1="30" x2="204" y2="124" stroke="#059669" stroke-width="2.2"/>

          <rect x="72" y="120" width="148" height="16" rx="4" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
          <line x1="196" y1="128" x2="96" y2="128" stroke="#ffffff" stroke-width="2" marker-end="url(#arr-blue)"/>
          <text x="146" y="114" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">Dòng I = ${I.toFixed(1)} A (←)</text>

          <line x1="138" y1="136" x2="138" y2="178" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
          <text x="130" y="172" text-anchor="end" font-size="9.2" font-weight="800" fill="#dc2626">P = 480 mN</text>

          ${FtmN > 0 ? `
            <line x1="154" y1="136" x2="154" y2="${(136 + FtmN * 0.14).toFixed(1)}" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#arr-violet)"/>
            <text x="162" y="${(138 + FtmN * 0.14).toFixed(1)}" font-size="9.2" font-weight="800" fill="#7c3aed">F(t) = ${FtmN} mN</text>
          ` : ''}

          <rect x="274" y="28" width="226" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="288" y="52" font-size="10.2" font-weight="800" fill="var(--fg)">Cân Lực Từ Bàn Tay Trái</text>
          <text x="288" y="78" font-size="9.5" fill="var(--fg)">• Trọng lực thanh: P = 480 mN (↓)</text>
          <text x="288" y="100" font-size="9.5" fill="#7c3aed" font-weight="700">• Lực từ B·I·ℓ: F(t) = ${FtmN} mN (↓)</text>
          ${st >= 1 ? `<text x="288" y="124" font-size="9.4" font-weight="700" fill="#0284c7">• Bàn tay trái: B⊗ + I(←) ⇒ F(t) hướng xuống!</text>` : ''}
          ${st >= 3 ? `<text x="288" y="150" font-size="9.6" font-weight="800" fill="#059669">• Tổng lực căng: 2T = P + F(t)</text>` : ''}
          ${st === 4 ? badgeStage4(288, 194, 198, 'Tổng lực căng = 720 mN') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>I = 1.2 A</code>: <code>P = 480 mN</code> cùng chiều xuống với <code>F<sub>t</sub> = 240 mN</code> ⇒ Tổng lực căng hai dây là <b>720 mN</b>!`
          : `Với dòng điện thử <code>I = ${I.toFixed(1)} A</code>: lực từ hướng xuống có độ lớn <code>${FtmN} mN</code>, tổng hai dây treo đang chịu <code>${Ttot} mN</code>.`;
        return { valText: `I = ${I.toFixed(1)} A`, svgBody, readoutHtml };
      }
    });
  };

  /* 205-2: Thanh trượt trên hai ray ngang trong từ trường */
  window.VARIANT_STAGE_CAPTIONS['205-2'] = {
    title: 'Thanh Dẫn MN Trượt Trên Hai Ray Ngang & Định Luật Bảo Toàn Năng Lượng Lenz',
    guide: 'Kéo thanh trượt tốc độ kéo thanh dẫn <code>v</code> trên hai ray ngang trong từ trường để quan sát suất điện động cảm ứng, lực hãm từ Lenz và công suất nhiệt Joule tăng theo.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thanh <code>MN</code> (<code>ℓ = 0.50 m, r = 0.2 Ω</code>) trượt trên hai ray kín qua <code>R = 0.3 Ω</code> trong từ trường <code>B = 1.0 T</code>. Kéo thử tốc độ trượt <code>v</code>!',
      '👣 <b>Bước 1/4:</b> Tại <code>v = 8.0 m/s</code>, hiệu điện thế cảm ứng sinh ra trên thanh là <code>e = B ℓ v = 1.0 × 0.50 × 8.0 = 4.0 V</code>.',
      '🔎 <b>Bước 2/4:</b> Dòng điện cảm ứng chạy qua vòng mạch tổng trở <code>R + r = 0.5 Ω</code> đạt <code>I<sub>c</sub> = 4.0 ÷ 0.5 = 8.0 A</code>.',
      '📐 <b>Bước 3/4:</b> Quy tắc Lenz sinh lực phanh từ ngược chiều vận tốc; công suất kéo cơ học <code>F × v</code> bằng đúng công suất tỏa nhiệt Joule <code>I<sub>c</sub>²(R + r) = 32 W</code>!',
      '🎯 <b>Bước 4/4:</b> Đối chiếu mũi tên lực kéo cơ học cân bằng với lực hãm từ Lenz trên thanh <code>MN</code>: từ <code>F = P<sub>Joule</sub> ÷ v = 32 ÷ 8.0</code> chốt lực kéo <b>4 N</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['205-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚀 Tốc độ kéo thanh dẫn <code>v</code>:',
      min: 2.0, max: 10.0, step: 0.5, initVal: 5.0,
      stageValues: [5.0, 8.0, 8.0, 8.0, 8.0],
      render(v, st) {
        const emf = 1.0 * 0.5 * v;
        const Ic = emf / 0.5;
        const Fpull = 1.0 * Ic * 0.5;
        const Pjoule = Ic * Ic * 0.5;
        const rodX = 138 + (v / 10) * 76;
        const fieldPts = [
          [92, 98], [92, 170], [244, 98], [244, 170]
        ];

        const svgBody = `
          ${fieldPts.map(([fx, fy]) => bFieldCross(fx, fy, 6.8)).join('')}
          <text x="154" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Từ trường B = 1.0 T (⊗ thẳng đứng xuống)</text>

          <line x1="56" y1="74" x2="262" y2="74" stroke="var(--fg)" stroke-width="2.6"/>
          <line x1="56" y1="194" x2="262" y2="194" stroke="var(--fg)" stroke-width="2.6"/>
          <line x1="56" y1="74" x2="56" y2="194" stroke="var(--fg)" stroke-width="2.2"/>
          ${resistorBox(28, 121, 56, 26, 'R=0.3Ω', '#0284c7')}

          <line x1="126" y1="74" x2="88" y2="74" stroke="#0284c7" stroke-width="2" marker-end="url(#arr-blue)"/>
          <text x="106" y="66" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">← I(c)</text>
          <line x1="88" y1="194" x2="126" y2="194" stroke="#0284c7" stroke-width="2" marker-end="url(#arr-blue)"/>

          <rect x="${(rodX - 5).toFixed(1)}" y="64" width="10" height="140" rx="3" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
          <line x1="${rodX.toFixed(1)}" y1="176" x2="${rodX.toFixed(1)}" y2="94" stroke="#ffffff" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="${rodX.toFixed(1)}" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">M (r=0.2Ω)</text>
          <text x="${rodX.toFixed(1)}" y="218" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">N</text>

          <line x1="${(rodX + 6).toFixed(1)}" y1="134" x2="${(rodX + 44).toFixed(1)}" y2="134" stroke="#059669" stroke-width="2.6" marker-end="url(#arr-green)"/>
          <text x="${(rodX + 25).toFixed(1)}" y="124" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">F kéo</text>

          <line x1="${(rodX - 6).toFixed(1)}" y1="134" x2="${(rodX - 44).toFixed(1)}" y2="134" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr-red)"/>
          <text x="${(rodX - 27).toFixed(1)}" y="124" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">F(t) Lenz</text>

          <rect x="278" y="30" width="222" height="216" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="292" y="54" font-size="10.2" font-weight="800" fill="var(--fg)">Máy Phát Tuyến Tính (v = ${v.toFixed(1)} m/s)</text>
          <text x="292" y="80" font-size="9.5" fill="var(--fg)">• Suất điện động: e = ${emf.toFixed(2)} V</text>
          <text x="292" y="102" font-size="9.5" fill="#0284c7" font-weight="700">• Dòng cảm ứng: I(c) = ${Ic.toFixed(2)} A</text>
          <text x="292" y="124" font-size="9.5" fill="#7c3aed" font-weight="700">• Công suất nhiệt: P = ${Pjoule.toFixed(1)} W</text>
          ${st >= 2 ? `<text x="292" y="150" font-size="9.4" font-weight="700" fill="#dc2626">• Tổng trở kín: R + r = 0.50 Ω</text>` : ''}
          ${st >= 3 ? `<text x="292" y="172" font-size="9.4" font-weight="800" fill="#059669">• Bảo toàn: F × v = I²(R + r) = 32 W</text>` : ''}
          ${st === 4 ? badgeStage4(294, 196, 190, 'Lực kéo F = 4 N') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>v = 8.0 m/s</code>: <code>e = 4.0 V ⇒ I<sub>c</sub> = 8.0 A ⇒ F = B I<sub>c</sub> ℓ</code> = <b>4 N</b> (khớp <code>32 W ÷ 8.0 m/s</code>)!`
          : `Với tốc độ thử <code>v = ${v.toFixed(1)} m/s</code>: suất điện động cảm ứng <code>e = ${emf.toFixed(2)} V</code>, dòng cảm ứng <code>${Ic.toFixed(2)} A</code> và lực phanh từ Lenz <code>${Fpull.toFixed(2)} N</code>.`;
        return { valText: `v = ${v.toFixed(1)} m/s`, svgBody, readoutHtml };
      }
    });
  };

  /* 205-3: Máy biến thế truyền tải điện đi xa */
  window.VARIANT_STAGE_CAPTIONS['205-3'] = {
    title: 'Máy Biến Thế Tăng Thế & Đường Cong Giảm Hao Phí ΔP ~ 1/U²',
    guide: 'Kéo thanh trượt hệ số tăng thế <code>k = N₂ ÷ N₁</code> của máy biến thế để quan sát dòng điện trên đường dây giảm xuống và công suất hao phí sụt nhanh theo quy luật <code>1/k²</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Trạm phát <code>P = 110 kW, U₁ = 2.2 kV</code> (<code>N₁ = 400 vòng</code>) truyền qua đường dây <code>R<sub>d</sub> = 20 Ω</code>. Kéo thử hệ số tăng thế <code>k = N₂ ÷ N₁</code>!',
      '👣 <b>Bước 1/4:</b> Khi chưa tăng thế (<code>k = 1</code>): dòng truyền tải <code>I₁ = 50 A</code> làm hao phí tới <code>ΔP₁ = 50² × 20 = 50 000 W</code> (mất 45.5% công suất!).',
      '🔎 <b>Bước 2/4:</b> Vì <code>ΔP = R<sub>d</sub> P² ÷ U²</code> tỉ lệ nghịch với <code>k²</code>, muốn giảm hao phí từ <code>50 000 W</code> xuống <code>500 W</code> (<code>100 lần</code>) cần <code>k = √100 = 10</code>!',
      '📐 <b>Bước 3/4:</b> Tại <code>k = 10</code>: điện áp tăng lên <code>U₂ = 22 kV</code>, dòng dây giảm còn <code>I₂ = 5 A ⇒ ΔP₂ = 5² × 20 = 500 W</code>.',
      '🎯 <b>Bước 4/4:</b> Chấm nghiệm trên đường cong giảm hao phí <code>ΔP ∝ 1/k²</code> tại tỉ số tăng thế <code>k = 10</code> xác định số vòng cuộn thứ cấp <code>N₂ = 10 × 400</code> = <b>4000 vòng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['205-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔌 Hệ số tăng thế thử nghiệm <code>k = N₂ ÷ N₁</code>:',
      min: 1, max: 12, step: 1, initVal: 4,
      stageValues: [4, 1, 6, 10, 10],
      render(k, st) {
        const U2 = 2.2 * k; // kV
        const I2 = 50 / k; // A
        const dP = 50000 / (k * k); // W
        const N2 = 400 * k;

        const svgBody = `
          <rect x="28" y="42" width="194" height="196" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="125" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">Lõi Thép Máy Biến Thế</text>
          <rect x="74" y="84" width="102" height="106" rx="6" fill="none" stroke="#64748b" stroke-width="10"/>
          <rect x="77" y="87" width="96" height="100" rx="4" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5 3"/>
          <line x1="94" y1="84" x2="156" y2="84" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-violet)"/>
          <line x1="156" y1="190" x2="94" y2="190" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-violet)"/>
          <line x1="46" y1="100" x2="74" y2="100" stroke="#d97706" stroke-width="1.8"/>
          <line x1="46" y1="174" x2="74" y2="174" stroke="#d97706" stroke-width="1.8"/>
          <line x1="46" y1="100" x2="46" y2="174" stroke="#d97706" stroke-width="1.6"/>
          <circle cx="46" cy="137" r="10" fill="var(--card)" stroke="#d97706" stroke-width="1.8"/>
          <path d="M 40 137 Q 43 131 46 137 T 52 137" fill="none" stroke="#d97706" stroke-width="1.5"/>
          <line x1="176" y1="96" x2="210" y2="96" stroke="#0284c7" stroke-width="1.8"/>
          <line x1="176" y1="178" x2="210" y2="178" stroke="#0284c7" stroke-width="1.8"/>
          <path d="${springPath(74, 96, 178, 5, 9)}" fill="none" stroke="#d97706" stroke-width="2.4"/>
          <path d="${springPath(176, 92, 182, clamp(4 + k, 5, 11), 10)}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <text x="74" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">N₁ = 400 vòng</text>
          <text x="176" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">N₂ = k·N₁</text>

          <rect x="242" y="42" width="256" height="196" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="258" y="66" font-size="10.2" font-weight="800" fill="var(--fg)">Đường Dây R(d) = 20 Ω (Hệ số k = ${k})</text>
          <text x="258" y="92" font-size="9.6" fill="#0284c7" font-weight="700">• Điện áp truyền tải: U₂ = ${U2.toFixed(1)} kV</text>
          <text x="258" y="114" font-size="9.6" fill="var(--fg)">• Dòng trên dây: I₂ = ${I2.toFixed(2)} A</text>
          <text x="258" y="138" font-size="9.8" font-weight="800" fill="${Math.abs(dP - 500) < 1 ? '#059669' : '#dc2626'}">• Hao phí ΔP = ${dP.toFixed(0)} W (Mục tiêu: 500 W)</text>
          ${st >= 2 ? `<text x="258" y="164" font-size="9.4" font-weight="700" fill="#7c3aed">• Giảm hao phí 100 lần ⇒ Tăng áp √100 = 10 lần!</text>` : ''}
          ${st === 4 ? badgeStage4(264, 188, 214, 'k = 10 ⇒ N₂ = 4000 vòng') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tăng áp <code>k = 10 lần</code> (<code>U₂ = 22.0 kV, I₂ = 5.0 A</code>) đưa hao phí về đúng <code>500 W</code> ⇒ <b>N₂ = 4000 vòng</b>!`
          : `Với hệ số tăng thế thử <code>k = ${k}</code>: điện áp đầu dây là <code>${U2.toFixed(1)} kV</code>, công suất tỏa nhiệt hao phí trên đường dây là <code>ΔP = ${dP.toFixed(0)} W</code>${st === 0 ? '' : ` (ứng với <code>N₂ = ${N2} vòng</code>)`}.`;
        return { valText: `k = ${k} lần`, svgBody, readoutHtml };
      }
    });
  };

  /* 205-4: Thả nam châm rơi về phía vòng dây đồng trên cân điện tử */
  window.VARIANT_STAGE_CAPTIONS['205-4'] = {
    title: 'Tương Tác Từ Cảm Ứng Lenz & Phản Lực Newton III Lên Mặt Cân Điện Tử',
    guide: 'Kéo thanh trượt gia tốc rơi tức thời <code>a</code> của thanh nam châm phía trên vòng dây đồng để quan sát cặp lực đẩy cảm ứng Lenz – phản lực Newton III nén thêm lên mặt cân.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vòng dây đồng (<code>60 g → 600 mN</code>) đặt trên cân điện tử; nam châm (<code>50 g</code>) rơi thẳng đứng xuống tâm vòng. Kéo thử gia tốc rơi <code>a</code> của nam châm!',
      '👣 <b>Bước 1/4:</b> Khi nam châm tiến lại gần làm từ thông tăng, dòng cảm ứng trong vòng dây sinh lực đẩy từ <code>F<sub>t</sub></code> hướng <b>thẳng đứng lên trên</b> hãm nam châm lại!',
      '🔎 <b>Bước 2/4:</b> Với gia tốc đo được <code>a = 6.4 m/s² &lt; g</code>: lực đẩy từ lên nam châm là <code>F<sub>t</sub> = 0.050 × (10 − 6.4) = 0.18 N = 180 mN</code>.',
      '📐 <b>Bước 3/4:</b> Theo Định luật III Newton, nam châm đẩy ngược vòng dây <b>hướng thẳng đứng xuống mặt cân</b> một lực <code>F\'<sub>t</sub> = 180 mN</code>!',
      '🎯 <b>Bước 4/4:</b> Màn hình LED của cân điện tử dưới vòng dây đồng cộng gộp trọng lượng vòng và phản lực từ Lenz chốt số chỉ <code>N = 600 + 180</code> = <b>780 mN</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['205-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧲 Gia tốc rơi tức thời của nam châm <code>a</code>:',
      min: 2.0, max: 10.0, step: 0.4, initVal: 10.0,
      stageValues: [10.0, 8.0, 6.4, 6.4, 6.4],
      render(a, st) {
        const Ft = Math.round(0.05 * (10 - a) * 1000); // mN
        const scaleRead = 600 + Ft;

        const svgBody = `
          <path d="M 104 96 C 90 124, 72 146, 68 172" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>
          <path d="M 114 96 L 114 152" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>
          <path d="M 124 96 C 138 124, 156 146, 160 172" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-blue)"/>
          <rect x="98" y="34" width="32" height="62" rx="4" fill="#dc2626"/>
          <rect x="98" y="65" width="32" height="31" rx="2" fill="#0284c7"/>
          <text x="114" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">N</text>
          <text x="114" y="85" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">S</text>
          <text x="140" y="66" font-size="9.4" font-weight="700" fill="var(--fg)">50 g (a=${a.toFixed(1)} m/s² ↓)</text>

          ${Ft > 0 ? `
            <line x1="84" y1="88" x2="84" y2="${(88 - clamp(Ft * 0.16, 12, 46)).toFixed(1)}" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>
            <text x="78" y="72" text-anchor="end" font-size="9.2" font-weight="800" fill="#059669">F(t)↑</text>
          ` : ''}

          <line x1="78" y1="176" x2="78" y2="198" stroke="#64748b" stroke-width="2"/>
          <line x1="150" y1="176" x2="150" y2="198" stroke="#64748b" stroke-width="2"/>
          <line x1="60" y1="192" x2="168" y2="192" stroke="var(--fg)" stroke-width="2.6" stroke-linecap="round"/>
          <ellipse cx="114" cy="158" rx="68" ry="18" fill="none" stroke="#d97706" stroke-width="5"/>
          <path d="M 92 174 L 132 174" fill="none" stroke="#ffffff" stroke-width="1.6" marker-end="url(#arr-amber)"/>
          <text x="192" y="162" font-size="9.4" font-weight="800" fill="#d97706">Vòng đồng 60 g</text>
          ${Ft > 0 && st >= 3 ? `
            <line x1="114" y1="162" x2="114" y2="190" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#arr-violet)"/>
            <text x="122" y="186" font-size="9.2" font-weight="800" fill="#7c3aed">F'(t)=${Ft}mN ↓</text>
          ` : ''}

          <rect x="44" y="198" width="140" height="44" rx="7" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2"/>
          <rect x="66" y="208" width="96" height="24" rx="4" fill="#0f172a"/>
          <text x="114" y="224" text-anchor="middle" font-size="11" font-weight="800" fill="#34d399">${scaleRead} mN</text>

          <rect x="272" y="34" width="228" height="210" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="286" y="58" font-size="10.2" font-weight="800" fill="var(--fg)">Động Lực Học Cảm Ứng Lenz</text>
          <text x="286" y="84" font-size="9.5" fill="var(--fg)">• Trọng lượng vòng đồng: 600 mN</text>
          <text x="286" y="106" font-size="9.5" fill="#059669" font-weight="700">• Lực hãm nam châm: F(t) = ${Ft} mN (↑)</text>
          ${st >= 2 ? `<text x="286" y="130" font-size="9.4" font-weight="700" fill="#0284c7">• m(nc)·(g − a) = 0.05 × 3.6 = 180 mN</text>` : ''}
          ${st >= 3 ? `<text x="286" y="152" font-size="9.4" font-weight="700" fill="#7c3aed">• Newton III: nén vòng xuống +180 mN</text>` : ''}
          ${st === 4 ? badgeStage4(288, 192, 196, 'Số chỉ cân = 780 mN') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>a = 6.4 m/s²</code>: phản lực từ Lenz nén thêm <code>180 mN</code> lên vòng dây <code>600 mN</code> ⇒ Cân chỉ <b>780 mN</b>!`
          : `Khi nam châm rơi với gia tốc <code>a = ${a.toFixed(1)} m/s²</code>: lực đẩy từ hãm nam châm là <code>${Ft} mN</code> và đĩa cân chịu tổng lực nén <code>${scaleRead} mN</code>.`;
        return { valText: `a = ${a.toFixed(1)} m/s²`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 206 — HỘP ĐEN ĐIỆN TRỞ & SAI SỐ VÔN–AMPE KẾ (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_206_blackbox = [
    '🖼️ <b>Bước 0/4 (Sơ đồ Ampe kế mắc trong):</b> Vôn kế chỉ <code>U<sub>V</sub> = 18.0 V</code> bao ngoài nhánh nối tiếp <code>{R<sub>x</sub> + Ampe kế}</code> (<code>I<sub>A</sub> = 15.0 mA</code>). Kéo thử điện trở nội <code>R<sub>A</sub></code>!',
    '👣 <b>Bước 1/4 (Dòng thật tuyệt đối):</b> Dòng rẽ qua vôn kế đi ở vòng ngoài nên dòng qua <code>R<sub>x</sub></code> bằng chính xác <code>I<sub>A</sub> = 0.015 A</code> (độc lập hoàn toàn với <code>R<sub>V</sub></code>!).',
    '🔎 <b>Bước 2/4 (Tổng trở nhánh trong):</b> Thương số đo <code>U<sub>V</sub> ÷ I<sub>A</sub> = 18.0 ÷ 0.015 = 1200 Ω</code> chính là tổng <code>R<sub>x</sub> + R<sub>A</sub></code>.',
    '📐 <b>Bước 3/4 (Khử sụt áp dụng cụ):</b> Với thông số kỹ thuật <code>R<sub>A</sub> = 40 Ω</code>, ampe kế tự chiếm mất hiệu điện thế <code>U<sub>A</sub> = 0.6 V</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Hiệu chỉnh sai số hệ thống thu được giá trị thật <code>1200 − 40</code> = <b>1160 Ω</b>!'
  ];

  window.VIZ_REGISTRY.phys_206_blackbox = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔧 Điện trở nội của Ampe kế <code>R<sub>A</sub></code>:',
      min: 0, max: 80, step: 5, initVal: 0,
      stageValues: [0, 15, 25, 40, 40],
      render(RA, st) {
        const Rmeas = 18.0 / 0.015; // 1200
        const RxTrue = Rmeas - RA;
        const UA = 0.015 * RA;
        const Ux = 18.0 - UA;

        const svgBody = `
          <rect x="20" y="28" width="242" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="141" y="48" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Sơ Đồ Ampe Kế Mắc Trong</text>

          <polyline points="136,214 38,214 38,144 244,144 244,214 146,214" fill="none" stroke="var(--fg)" stroke-width="2"/>
          ${dcSourceH(141, 214, 'Nguồn DC', 22)}

          <line x1="60" y1="86" x2="60" y2="144" stroke="#7c3aed" stroke-width="2"/>
          <line x1="222" y1="86" x2="222" y2="144" stroke="#7c3aed" stroke-width="2"/>
          <line x1="60" y1="86" x2="222" y2="86" stroke="#7c3aed" stroke-width="2"/>

          <circle cx="141" cy="86" r="14" fill="var(--card)" stroke="#7c3aed" stroke-width="2.2"/>
          <text x="141" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7c3aed">V</text>
          <text x="141" y="67" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">U(V) = 18.0 V</text>

          ${resistorBox(76, 132, 56, 24, 'Rₓ = ?', '#0284c7')}
          <circle cx="180" cy="144" r="14" fill="var(--card)" stroke="#059669" stroke-width="2.2"/>
          <text x="180" y="148" text-anchor="middle" font-size="10.2" font-weight="800" fill="#059669">A</text>
          <text x="141" y="178" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">I(A) = 15.0 mA • R(A) = ${RA} Ω</text>

          <rect x="274" y="28" width="226" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="288" y="58" font-size="10.2" font-weight="800" fill="var(--fg)">Phân Tích Sai Số Hệ Thống</text>
          <text x="288" y="84" font-size="9.5" fill="var(--fg)">• Tỉ số thô U÷I: 1200 Ω</text>
          <text x="288" y="106" font-size="9.5" fill="#d97706" font-weight="700">• Sụt áp trên A: U(A) = ${UA.toFixed(2)} V</text>
          <text x="288" y="128" font-size="9.5" fill="#0284c7" font-weight="700">• Áp thực trên Rₓ: Uₓ = ${Ux.toFixed(2)} V</text>
          ${st >= 1 ? `<text x="288" y="152" font-size="9.3" font-weight="700" fill="#059669">• Dòng Iₓ = I(A) (không phụ thuộc R(V)!)</text>` : ''}
          ${st >= 2 ? `<text x="288" y="172" font-size="9.4" font-weight="800" fill="#7c3aed">• Rₓ = 1200 − R(A)</text>` : ''}
          ${st === 4 ? badgeStage4(288, 192, 196, 'Giá trị thật Rₓ = 1160 Ω') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khử điện trở nội <code>R<sub>A</sub> = 40 Ω</code> khỏi tổng trở đo <code>1200 Ω</code> ⇒ Điện trở thật <b>R<sub>x</sub> = 1160 Ω</b>!`
          : `Với <code>R<sub>A</sub> = ${RA} Ω</code>: sụt áp trên ampe kế là <code>${UA.toFixed(2)} V</code>, giá trị hiệu chỉnh tương ứng là <code>${RxTrue} Ω</code>.`;
        return { valText: `R(A) = ${RA} Ω`, svgBody, readoutHtml };
      }
    });
  };

  /* 206-2: Sơ đồ Vôn kế mắc trong (Short Shunt) */
  window.VARIANT_STAGE_CAPTIONS['206-2'] = {
    title: 'Sơ Đồ Vôn Kế Mắc Trong & Khử Dòng Rẽ Qua Vôn Kế Thực Tế',
    guide: 'Kéo thanh trượt điện trở nội <code>R<sub>V</sub></code> của vôn kế trong sơ đồ vôn kế mắc trong để quan sát dòng điện rẽ qua vôn kế làm sai lệch dòng đo trên ampe kế mạch chính.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vôn kế (<code>U<sub>V</sub> = 12.0 V</code>) mắc song song trực tiếp với <code>R<sub>x</sub></code>; ampe kế ở ngoài chỉ <code>I<sub>A</sub> = 50.0 mA</code>. Kéo thử điện trở nội vôn kế <code>R<sub>V</sub></code>!',
      '👣 <b>Bước 1/4:</b> Vôn kế ôm trực tiếp hai đầu <code>R<sub>x</sub></code> nên <code>U<sub>x</sub> = 12.0 V</code> đúng tuyệt đối (điện trở <code>R<sub>A</sub> = 2.5 Ω</code> bên ngoài không gây sai số!).',
      '🔎 <b>Bước 2/4:</b> Với <code>R<sub>V</sub> = 1200 Ω</code>, dòng điện rẽ qua bản thân vôn kế là <code>I<sub>V</sub> = 12.0 ÷ 1200 = 0.010 A = 10.0 mA</code>.',
      '📐 <b>Bước 3/4:</b> Theo định luật nút dòng tại đầu vào cụm song song trên sơ đồ, dòng thực qua <code>R<sub>x</sub></code> là <code>I<sub>x</sub> = I<sub>A</sub> − I<sub>V</sub> = 50.0 − 10.0 = 40.0 mA = 0.040 A</code>.',
      '🎯 <b>Bước 4/4:</b> Giá trị thật của điện trở là <code>R<sub>x</sub> = 12.0 ÷ 0.040</code> = <b>300 Ω</b> (lớn hơn hẳn giá trị thô 240 Ω)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📟 Điện trở nội của Vôn kế <code>R<sub>V</sub></code>:',
      min: 800, max: 2400, step: 200, initVal: 2400,
      stageValues: [2400, 1800, 1200, 1200, 1200],
      render(RV, st) {
        const IVmA = (12.0 / RV) * 1000;
        const IxmA = 50.0 - IVmA;
        const Rx = 12.0 / (IxmA / 1000);

        const svgBody = `
          <rect x="20" y="28" width="242" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="141" y="48" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Sơ Đồ Vôn Kế Mắc Trong</text>

          <polyline points="136,214 36,214 36,144 242,144 242,214 146,214" fill="none" stroke="var(--fg)" stroke-width="2"/>
          ${dcSourceH(141, 214, 'Nguồn DC', 22)}

          <circle cx="66" cy="144" r="13.5" fill="var(--card)" stroke="#059669" stroke-width="2.2"/>
          <text x="66" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">A</text>
          <text x="66" y="174" text-anchor="middle" font-size="9.1" font-weight="700" fill="#059669">50 mA</text>

          <line x1="112" y1="86" x2="112" y2="144" stroke="#7c3aed" stroke-width="2"/>
          <line x1="214" y1="86" x2="214" y2="144" stroke="#7c3aed" stroke-width="2"/>
          <line x1="112" y1="86" x2="214" y2="86" stroke="#7c3aed" stroke-width="2"/>
          <circle cx="163" cy="86" r="13.5" fill="var(--card)" stroke="#7c3aed" stroke-width="2.2"/>
          <text x="163" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#7c3aed">V</text>
          <text x="163" y="67" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">12.0V (I(V)=${IVmA.toFixed(1)}mA)</text>

          ${resistorBox(134, 132, 58, 24, 'Rₓ = ?', '#0284c7')}
          <text x="172" y="174" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Iₓ = ${IxmA.toFixed(1)} mA</text>

          <rect x="274" y="28" width="226" height="220" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="288" y="58" font-size="10.2" font-weight="800" fill="var(--fg)">Tách Dòng Rẽ Tại Nút Đo</text>
          <text x="288" y="84" font-size="9.5" fill="var(--fg)">• Phép chia thô 12÷0.05: 240 Ω</text>
          <text x="288" y="106" font-size="9.5" fill="#7c3aed" font-weight="700">• Dòng rẽ qua V: ${IVmA.toFixed(1)} mA</text>
          <text x="288" y="128" font-size="9.5" fill="#0284c7" font-weight="700">• Dòng qua Rₓ: ${IxmA.toFixed(1)} mA</text>
          ${st >= 1 ? `<text x="288" y="152" font-size="9.3" font-weight="700" fill="#d97706">• R(A) = 2.5 Ω nằm ngoài ⇒ Không ảnh hưởng!</text>` : ''}
          ${st >= 3 ? `<text x="288" y="172" font-size="9.4" font-weight="800" fill="#059669">• Rₓ = U(V) ÷ Iₓ = 12.0 ÷ 0.040</text>` : ''}
          ${st === 4 ? badgeStage4(288, 190, 196, 'Giá trị thật Rₓ = 300 Ω') : ''}
        `;

        const readoutHtml = st === 4
          ? `Với <code>R<sub>V</sub> = 1200 Ω</code>: <code>I<sub>V</sub> = 10.0 mA ⇒ I<sub>x</sub> = 40.0 mA</code> ⇒ Giá trị thật <b>R<sub>x</sub> = 300 Ω</b>!`
          : `Với <code>R<sub>V</sub> = ${RV} Ω</code>: vôn kế hút mất dòng rẽ <code>${IVmA.toFixed(1)} mA</code>, còn lại <code>${IxmA.toFixed(1)} mA</code> chạy qua <code>R<sub>x</sub></code> (ứng với <code>${Rx.toFixed(1)} Ω</code>).`;
        return { valText: `R(V) = ${RV} Ω`, svgBody, readoutHtml };
      }
    });
  };

  /* 206-3: Hộp đen 3 chốt hình Sao */
  window.VARIANT_STAGE_CAPTIONS['206-3'] = {
    title: 'Giải Mã Hộp Đen 3 Chốt Mạng Hình Sao & Phép Đo Chập Chốt B ≡ C',
    guide: 'Kéo thanh trượt chuyển đổi chế độ cắm que đo Ôm kế ngoài vỏ hộp đen 3 chốt để giải hệ phương trình tổng đối xứng mạng hình Sao và kiểm tra phép nối tắt hai chốt.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hộp đen 3 chốt <code>A, B, C</code> chứa mạng Sao ẩn bên trong. Kéo thanh chọn chế độ cắm que đo Ôm kế!',
      '👣 <b>Bước 1/4:</b> Ba phép đo hở chốt thứ ba cho hệ tổng đối xứng: <code>R<sub>A</sub> + R<sub>B</sub> = 11 Ω</code>, <code>R<sub>B</sub> + R<sub>C</sub> = 18 Ω</code>, <code>R<sub>C</sub> + R<sub>A</sub> = 17 Ω</code>.',
      '🔎 <b>Bước 2/4:</b> Mở tia X nắp hộp: nửa tổng bằng <code>(11 + 18 + 17) ÷ 2 = 23 Ω</code> ⇒ Giải ra <code>R<sub>A</sub> = 5 Ω, R<sub>B</sub> = 6 Ω, R<sub>C</sub> = 12 Ω</code>!',
      '📐 <b>Bước 3/4:</b> Nối dây đồng chập tắt hai chốt ngoài <code>B ≡ C</code>: hai nhánh <code>R<sub>B</sub> = 6 Ω</code> và <code>R<sub>C</sub> = 12 Ω</code> mắc song song cho <code>(6 × 12) ÷ 18 = 4 Ω</code>.',
      '🎯 <b>Bước 4/4:</b> Khi dây nối tắt chập hai chốt <code>B ≡ C</code> trên sơ đồ tia X mạng hình Sao, màn hình Ôm kế giữa <code>A</code> và <code>(BC)</code> chốt <code>R<sub>A</sub> + (R<sub>B</sub> ∥ R<sub>C</sub>) = 5 + 4</code> = <b>9 Ω</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-3'] = function (mountEl) {
    const modeNames = ['1: Đo A–B (hở C)', '2: Đo B–C (hở A)', '3: Đo C–A (hở B)', '4: Chập B≡C, đo A–(BC)'];
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔌 Chế độ cắm que đo Ôm kế:',
      min: 1, max: 4, step: 1, initVal: 1,
      stageValues: [1, 2, 3, 4, 4],
      render(mRaw, st) {
        const mode = Math.round(mRaw);
        const showXray = st >= 2;
        const meterText = mode === 1 ? '11.0 Ω' : (mode === 2 ? '18.0 Ω' : (mode === 3 ? '17.0 Ω' : (st === 4 ? '9.0 Ω' : '? Ω')));

        const svgBody = `
          <rect x="38" y="42" width="206" height="186" rx="14" fill="${showXray ? 'var(--card-alt)' : '#1e293b'}" stroke="#0284c7" stroke-width="2.4"/>
          <text x="141" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="${showXray ? 'var(--fg)' : '#e2e8f0'}">${showXray ? 'Cấu Trúc Sao Bên Trong Hộp' : 'HỘP ĐEN KÍN 3 CHỐT'}</text>

          <path d="M 38 136 C 18 136, 18 28, 344 38" fill="none" stroke="rgba(2,132,199,0.45)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <path d="M 244 ${mode === 2 ? 184 : 88} C 280 ${mode === 2 ? 184 : 88}, 292 64, 312 68" fill="none" stroke="rgba(5,150,105,0.45)" stroke-width="1.5" stroke-dasharray="4 3"/>

          <circle cx="38" cy="136" r="6" fill="#0284c7"/>
          <text x="26" y="140" text-anchor="end" font-size="10.5" font-weight="800" fill="#0284c7">A</text>
          <circle cx="244" cy="88" r="6" fill="#059669"/>
          <text x="256" y="84" font-size="10.5" font-weight="800" fill="#059669">B</text>
          <circle cx="244" cy="184" r="6" fill="#d97706"/>
          <text x="256" y="196" font-size="10.5" font-weight="800" fill="#d97706">C</text>

          ${showXray ? `
            <line x1="44" y1="136" x2="142" y2="136" stroke="var(--fg)" stroke-width="2"/>
            <line x1="142" y1="136" x2="238" y2="88" stroke="var(--fg)" stroke-width="2"/>
            <line x1="142" y1="136" x2="238" y2="184" stroke="var(--fg)" stroke-width="2"/>
            <circle cx="142" cy="136" r="4" fill="#dc2626"/>
            ${resistorBox(66, 125, 54, 22, 'R₁(A)=5Ω', '#0284c7')}
            ${resistorBox(166, 94, 56, 22, 'R₂(B)=6Ω', '#059669')}
            ${resistorBox(166, 156, 60, 22, 'R₃(C)=12Ω', '#d97706')}
          ` : `
            <circle cx="141" cy="138" r="24" fill="none" stroke="rgba(56,189,248,0.35)" stroke-width="1.6" stroke-dasharray="4 3"/>
            <text x="141" y="146" text-anchor="middle" font-size="24" font-weight="900" fill="#38bdf8">?</text>
          `}

          ${mode === 4 ? `
            <path d="M 244 88 C 276 88, 276 184, 244 184" fill="none" stroke="#dc2626" stroke-width="3.2"/>
            <line x1="258" y1="234" x2="264" y2="168" stroke="#dc2626" stroke-width="1.4" marker-end="url(#arr-red)"/>
            <text x="236" y="248" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">Dây nối tắt B ≡ C</text>
          ` : ''}

          <rect x="312" y="38" width="188" height="196" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="406" y="62" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">Đồng Hồ Ôm Kế Số</text>
          <rect x="336" y="76" width="140" height="36" rx="6" fill="#0f172a"/>
          <text x="406" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#38bdf8">${meterText}</text>

          <text x="326" y="134" font-size="9.4" fill="var(--fg)">• R(AB) = 11 Ω • R(BC) = 18 Ω</text>
          <text x="326" y="154" font-size="9.4" fill="var(--fg)">• R(CA) = 17 Ω ⇒ Tổng÷2 = 23 Ω</text>
          ${st >= 3 ? `<text x="326" y="176" font-size="9.4" font-weight="700" fill="#7c3aed">• Chập B≡C: 5 + (6∥12) = 5 + 4</text>` : ''}
          ${st === 4 ? badgeStage4(324, 192, 164, 'Ôm kế chỉ: 9 Ω') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi nối tắt <code>B ≡ C</code>: <code>R<sub>A</sub> = 5 Ω</code> nối tiếp <code>(6 Ω ∥ 12 Ω = 4 Ω)</code> ⇒ Ôm kế chỉ đúng <b>9 Ω</b>!`
          : `Đang ở chế độ <b>${modeNames[mode - 1]}</b>: ${mode < 4 ? `ôm kế đo trực tiếp tổng hai nhánh nối tiếp bằng <code>${meterText}</code>.` : 'hãy giải 3 điện trở bên trong hộp để tính tổng trở tương đương khi chập B với C!'}`;
        return { valText: modeNames[mode - 1], svgBody, readoutHtml };
      }
    });
  };

  /* 206-4: Phương pháp đường tải hộp nguồn & linh kiện phi tuyến */
  window.VARIANT_STAGE_CAPTIONS['206-4'] = {
    title: 'Phương Pháp Đường Tải Hộp Nguồn U = 12 − 4I Giao Với Đặc Tuyến U = I²',
    guide: 'Kéo thanh trượt quét dòng điện <code>I</code> trên mặt phẳng đặc tuyến <code>U–I</code> để tìm giao điểm làm việc thực tế giữa đường tải thẳng của hộp nguồn và parabol linh kiện phi tuyến.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hộp nguồn kín có 2 điểm đo chuẩn <code>(0.5 A; 10.0 V)</code> và <code>(2.5 A; 2.0 V)</code>, chuẩn bị đấu với linh kiện phi tuyến <code>U = I²</code>. Kéo thử dòng điện <code>I</code>!',
      '👣 <b>Bước 1/4:</b> Kẻ đường thẳng tải đi qua 2 điểm đo: độ dốc cho điện trở trong <code>r = (10 − 2) ÷ (2.5 − 0.5) = 4 Ω</code> và tung độ gốc <code>U₀ = 12.0 V</code>.',
      '🔎 <b>Bước 2/4:</b> Vẽ đường cong đặc tuyến Vôn–Ampe của linh kiện phi tuyến <code>U = I²</code> trên cùng hệ trục tọa độ <code>U–I</code>.',
      '📐 <b>Bước 3/4:</b> Điểm làm việc ổn định là giao điểm duy nhất <code>I² = 12 − 4I ⇒ M(I = 2.0 A; U = 4.0 V)</code>.',
      '🎯 <b>Bước 4/4:</b> Công suất điện tiêu thụ trên linh kiện phi tuyến tại điểm làm việc <code>M</code> là <code>4.0 × 2.0</code> = <b>8 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📈 Quét dòng điện khảo sát <code>I</code> trên mặt phẳng U–I:',
      min: 0.2, max: 2.8, step: 0.1, initVal: 1.0,
      stageValues: [1.0, 1.5, 2.3, 2.0, 2.0],
      render(I, st) {
        const gx = (iv) => 68 + (iv / 3.2) * 392;
        const gy = (uv) => 232 - (uv / 13.0) * 184;
        const Usource = 12 - 4 * I;
        const Udev = I * I;

        let paraPts = '';
        for (let iv = 0; iv <= 3.1; iv += 0.15) {
          paraPts += `${gx(iv).toFixed(1)},${gy(iv * iv).toFixed(1)} `;
        }

        const svgBody = `
          <line x1="68" y1="38" x2="68" y2="232" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="68" y1="232" x2="478" y2="232" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="22" y="46" font-size="9.5" font-weight="800" fill="var(--fg)">U (V)</text>
          <text x="486" y="248" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--fg)">I (A)</text>

          ${[2, 4, 10, 12].map(uv => `
            <line x1="64" y1="${gy(uv).toFixed(1)}" x2="466" y2="${gy(uv).toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>
            <text x="58" y="${(gy(uv) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${uv}</text>
          `).join('')}
          ${[0.5, 1.0, 2.0, 2.5, 3.0].map(iv => `
            <text x="${gx(iv).toFixed(1)}" y="247" text-anchor="middle" font-size="9.2" fill="var(--muted)">${iv}</text>
          `).join('')}

          <circle cx="${gx(0.5).toFixed(1)}" cy="${gy(10).toFixed(1)}" r="4.8" fill="#0284c7"/>
          <circle cx="${gx(2.5).toFixed(1)}" cy="${gy(2).toFixed(1)}" r="4.8" fill="#0284c7"/>

          ${st >= 1 ? `
            <line x1="${gx(0).toFixed(1)}" y1="${gy(12).toFixed(1)}" x2="${gx(3.0).toFixed(1)}" y2="${gy(0).toFixed(1)}" stroke="#0284c7" stroke-width="2.4"/>
            <text x="${gx(0.75).toFixed(1)}" y="${gy(10.6).toFixed(1)}" font-size="9.4" font-weight="800" fill="#0284c7">Đường tải U = 12 − 4I</text>
          ` : ''}

          <polyline points="${paraPts.trim()}" fill="none" stroke="#d97706" stroke-width="2.4"/>
          <text x="${gx(2.7).toFixed(1)}" y="${gy(8.6).toFixed(1)}" font-size="9.4" font-weight="800" fill="#d97706">U = I²</text>

          <line x1="${gx(I).toFixed(1)}" y1="44" x2="${gx(I).toFixed(1)}" y2="232" stroke="var(--muted)" stroke-dasharray="2 2"/>
          <circle cx="${gx(I).toFixed(1)}" cy="${gy(Udev).toFixed(1)}" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.3"/>
          ${st >= 1 ? `<circle cx="${gx(I).toFixed(1)}" cy="${gy(Usource).toFixed(1)}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>` : ''}

          ${st >= 3 ? `
            <circle cx="${gx(2.0).toFixed(1)}" cy="${gy(4.0).toFixed(1)}" r="6" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
            <text x="${(gx(2.0) + 10).toFixed(1)}" y="${(gy(4.0) + 4).toFixed(1)}" font-size="9.6" font-weight="800" fill="#059669">M(2.0 A; 4.0 V)</text>
          ` : ''}
          ${st === 4 ? badgeStage4(236, 40, 232, 'Điểm M(2A; 4V) ⇒ P = 8 W') : ''}
        `;

        const readoutHtml = st === 4
          ? `Giao điểm đường tải và đặc tuyến tại <code>M(I = 2.0 A; U = 4.0 V)</code> ⇒ Công suất linh kiện phi tuyến <b>P = 8 W</b>!`
          : `Tại dòng thử <code>I = ${I.toFixed(1)} A</code>: linh kiện phi tuyến đòi hỏi điện áp <code>U = I² = ${Udev.toFixed(2)} V</code>${st >= 1 ? `, trong khi hai cực hộp nguồn cấp <code>12 − 4I = ${Usource.toFixed(2)} V</code>` : ''}.`;
        return { valText: `I = ${I.toFixed(1)} A`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 107 — ÁP SUẤT CHẤT RẮN, THỦY TĨNH & MÁY ÉP PASCAL (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT[107] = window.VIZ_STAGE_CAPTIONS_EXT.phys_107_pascal = [
    '🖼️ <b>Bước 0/4 (Máy ép thủy lực Pascal):</b> Hai xi-lanh thông đáy (<code>S₁ = 4.0 cm², S₂ = 120 cm²</code>) chứa dầu không nén được ở cùng độ cao. Kéo thanh trượt lực nén <code>F₁</code>!',
    '👣 <b>Bước 1/4 (Nguyên lý Pascal):</b> Áp suất tăng thêm do pít-tông nhỏ tạo ra (<code>p = F₁ ÷ S₁</code>) được chất lỏng truyền nguyên vẹn theo mọi hướng tới đáy pít-tông lớn <code>S₂</code>.',
    '🔎 <b>Bước 2/4 (Hệ số khuếch đại diện tích):</b> Tỉ số tiết diện hai pít-tông là <code>k = S₂ ÷ S₁ = 120 ÷ 4.0 = 30 lần</code> (tại <code>F₁ = 150 N</code>, áp suất dầu đạt <code>p = 375 kPa</code>).',
    '📐 <b>Bước 3/4 (Tính lực nâng tối đa):</b> Quan sát mũi tên lực nâng màu lục dưới pít-tông lớn <code>S₂</code>: từ <code>F₂ ÷ S₂ = F₁ ÷ S₁</code> suy ra <code>F₂ = 30 × 150 N = 4500 N</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đổi sang kilôniutơn thu được trọng lượng vật nặng tối đa nâng được là <b>F₂ = 4.5 kN</b>!'
  ];

  window.VIZ_REGISTRY.phys_107_pascal = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔧 Lực tác dụng lên pít-tông nhỏ <code>F₁</code>:',
      min: 50, max: 200, step: 10, initVal: 80,
      stageValues: [80, 110, 150, 150, 150],
      render(F1, st) {
        const frac = (F1 - 50) / 150;
        const pKpa = (F1 / 0.0004) / 1000;
        const F2kN = (F1 * 30) / 1000;
        const p1Y = 98 + frac * 22;
        const p2Y = 142 - frac * 10;

        const svgBody = `
          <path d="M 46 ${p1Y.toFixed(1)} L 46 232 L 258 232 L 258 ${p2Y.toFixed(1)} L 138 ${p2Y.toFixed(1)} L 138 206 L 72 206 L 72 ${p1Y.toFixed(1)} Z" fill="rgba(245,158,11,0.30)"/>
          <path d="M 42 74 L 46 74 L 46 232 L 258 232 L 258 74 L 262 74 M 72 74 L 72 206 L 138 206 L 138 74" fill="none" stroke="var(--fg)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>

          <rect x="47" y="${(p1Y - 9).toFixed(1)}" width="24" height="9" rx="2" fill="#475569" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="59" y1="${(p1Y - 28).toFixed(1)}" x2="59" y2="${(p1Y - 9).toFixed(1)}" stroke="#475569" stroke-width="3.2"/>
          <line x1="45" y1="${(p1Y - 28).toFixed(1)}" x2="73" y2="${(p1Y - 28).toFixed(1)}" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="59" y1="32" x2="59" y2="${(p1Y - 32).toFixed(1)}" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>
          <text x="59" y="24" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">F₁ = ${F1} N</text>
          <text x="59" y="250" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">S₁ = 4 cm²</text>

          <rect x="139" y="${(p2Y - 10).toFixed(1)}" width="118" height="10" rx="2" fill="#475569" stroke="var(--fg)" stroke-width="1.4"/>
          <rect x="156" y="${(p2Y - 46).toFixed(1)}" width="84" height="36" rx="5" fill="#0284c7" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="198" y="${(p2Y - 24).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">Vật nặng F₂</text>
          <line x1="198" y1="196" x2="198" y2="${(p2Y + 6).toFixed(1)}" stroke="#059669" stroke-width="2.6" marker-end="url(#arr-green)"/>
          <text x="206" y="182" font-size="9.4" font-weight="800" fill="#059669">F₂ ↑</text>
          <text x="198" y="250" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">S₂ = 120 cm²</text>

          <line x1="59" y1="${(p1Y + 12).toFixed(1)}" x2="59" y2="${(p1Y + 34).toFixed(1)}" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <line x1="80" y1="219" x2="104" y2="219" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <line x1="112" y1="219" x2="134" y2="219" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <line x1="156" y1="196" x2="156" y2="${(p2Y + 12).toFixed(1)}" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <line x1="240" y1="196" x2="240" y2="${(p2Y + 12).toFixed(1)}" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>

          <rect x="284" y="26" width="218" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="298" y="50" font-size="10.2" font-weight="800" fill="var(--fg)">Khuếch Đại Lực Thủy Tĩnh</text>
          <text x="298" y="76" font-size="9.5" fill="#dc2626" font-weight="700">• Lực nén nhỏ: F₁ = ${F1} N</text>
          <text x="298" y="98" font-size="9.5" fill="#d97706" font-weight="700">• Áp suất dầu: p = ${pKpa.toFixed(0)} kPa</text>
          ${st >= 1 ? `<text x="298" y="122" font-size="9.3" font-weight="700" fill="#0284c7">• Pascal: p truyền nguyên vẹn tới S₂</text>` : ''}
          ${st >= 2 ? `<text x="298" y="144" font-size="9.4" font-weight="800" fill="#7c3aed">• Hệ số nhân: S₂/S₁ = 120/4 = 30</text>` : ''}
          ${st >= 3 ? `<text x="298" y="168" font-size="9.5" font-weight="800" fill="#059669">• F₂ = 30 × 150 = 4500 N</text>` : ''}
          ${st === 4 ? badgeStage4(296, 198, 194, 'Lực nâng F₂ = 4.5 kN') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>F₁ = 150 N</code>: tỉ số diện tích <code>S₂ ÷ S₁ = 30</code> khuếch đại lực nâng lên <code>4500 N</code> = <b>4.5 kN</b>!`
          : `Với lực nén thử <code>F₁ = ${F1} N</code>: áp suất truyền trong dầu là <code>p = ${pKpa.toFixed(1)} kPa</code>, nâng được tải tương ứng <code>F₂ = ${F2kN.toFixed(2)} kN</code>.`;
        return { valText: `F₁ = ${F1} N`, svgBody, readoutHtml };
      }
    });
  };

  /* 107-2: Ống chữ U Nước – Dầu hỏa */
  window.VARIANT_STAGE_CAPTIONS['107-2'] = {
    title: 'Ống Chữ U Hai Chất Lỏng Không Trộn Lẫn & Mặt Đẳng Áp Chuẩn',
    guide: 'Kéo thanh trượt chiều cao cột dầu hỏa <code>h₂</code> rót vào nhánh trái ống chữ U để quan sát mặt đẳng áp chuẩn tại mặt phân cách và độ chênh hai mặt thoáng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ống chữ U tiết diện đều chứa nước (<code>D₁ = 1000 kg/m³</code>), rót nhẹ cột dầu hỏa (<code>D₂ = 800 kg/m³</code>) vào nhánh trái. Kéo thử chiều cao cột dầu <code>h₂</code>!',
      '👣 <b>Bước 1/4:</b> Kẻ mặt phẳng ngang chuẩn <code>A–A\'</code> đi qua mặt phân cách dầu – nước ở nhánh trái: trong phần nước liên thông phía dưới, <code>p<sub>A</sub> = p<sub>A\'</sub></code>!',
      '🔎 <b>Bước 2/4:</b> Với <code>h₂ = 25.0 cm</code>: cân bằng áp suất <code>D₂ g h₂ = D₁ g h₁ ⇒ h₁ = (800 ÷ 1000) × 25.0 = 20.0 cm</code> nước ở nhánh phải.',
      '📐 <b>Bước 3/4:</b> Vì dầu nhẹ hơn nước nên mặt thoáng dầu ở nhánh trái phải dâng cao hơn mặt thoáng nước ở nhánh phải đoạn <code>Δh = h₂ − h₁</code>.',
      '🎯 <b>Bước 4/4:</b> Thước đo hiệu mức chất lỏng giữa hai nhánh ống chữ U xác nhận độ chênh hai mặt thoáng <code>Δh = h₂ − h₁ = 25.0 − 20.0</code> = <b>5.0 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['107-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🫗 Chiều cao cột dầu hỏa rót vào nhánh trái <code>h₂</code>:',
      min: 10.0, max: 27.5, step: 2.5, initVal: 15.0,
      stageValues: [15.0, 20.0, 25.0, 25.0, 25.0],
      render(h2, st) {
        const h1 = 0.8 * h2;
        const dh = h2 - h1;
        const sc = 3.8;
        const yInt = 176;
        const yOil = yInt - h2 * sc;
        const yWatR = yInt - h1 * sc;

        const svgBody = `
          <path d="M 80 ${yInt} L 80 206 C 80 232, 196 232, 196 206 L 196 ${yWatR.toFixed(1)} L 166 ${yWatR.toFixed(1)} L 166 198 C 166 210, 110 210, 110 198 L 110 ${yInt} Z" fill="rgba(14,165,233,0.30)"/>
          <rect x="80" y="${yOil.toFixed(1)}" width="30" height="${(yInt - yOil).toFixed(1)}" fill="rgba(245,158,11,0.38)"/>
          <path d="M 80 ${yOil.toFixed(1)} Q 95 ${(yOil + 4).toFixed(1)} 110 ${yOil.toFixed(1)}" fill="none" stroke="#d97706" stroke-width="2"/>
          <path d="M 166 ${yWatR.toFixed(1)} Q 181 ${(yWatR + 4).toFixed(1)} 196 ${yWatR.toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="2"/>

          <path d="M 80 40 L 80 206 C 80 236, 196 236, 196 206 L 196 40 M 110 40 L 110 198 C 110 212, 166 212, 166 198 L 166 40" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round"/>
          ${[66, 94, 122, 150, 176].map(gy => `
            <line x1="80" y1="${gy}" x2="86" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>
            <line x1="190" y1="${gy}" x2="196" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>
          `).join('')}

          <text x="70" y="${((yOil + yInt) / 2).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="800" fill="#d97706">Dầu</text>
          <text x="206" y="194" font-size="9.3" font-weight="800" fill="#0284c7">Nước</text>

          ${st >= 1 ? `
            <line x1="48" y1="${yInt}" x2="232" y2="${yInt}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>
            <circle cx="95" cy="${yInt}" r="3.2" fill="#dc2626"/>
            <circle cx="181" cy="${yInt}" r="3.2" fill="#dc2626"/>
            <text x="138" y="254" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">Mặt đẳng áp chuẩn A–A' (p(A) = p(A'))</text>
          ` : ''}
          ${st >= 2 ? `
            <line x1="72" y1="${yOil.toFixed(1)}" x2="72" y2="${yInt}" stroke="#d97706" stroke-width="1.6" marker-start="url(#arr-amber)" marker-end="url(#arr-amber)"/>
            <line x1="204" y1="${yWatR.toFixed(1)}" x2="204" y2="${yInt}" stroke="#0284c7" stroke-width="1.6" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)"/>
          ` : ''}
          ${st >= 3 ? `
            <line x1="110" y1="${yOil.toFixed(1)}" x2="152" y2="${yOil.toFixed(1)}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 2"/>
            <line x1="126" y1="${yWatR.toFixed(1)}" x2="166" y2="${yWatR.toFixed(1)}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 2"/>
            <line x1="138" y1="${yOil.toFixed(1)}" x2="138" y2="${yWatR.toFixed(1)}" stroke="#7c3aed" stroke-width="1.8"/>
            <text x="138" y="${(yOil - 8).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7c3aed">Δh</text>
          ` : ''}

          <rect x="276" y="26" width="226" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="290" y="50" font-size="10.2" font-weight="800" fill="var(--fg)">Cân Bằng Thủy Tĩnh Ống Chữ U</text>
          <text x="290" y="76" font-size="9.5" fill="#0284c7" font-weight="700">• Nước: D₁ = 1000 kg/m³</text>
          <text x="290" y="98" font-size="9.5" fill="#d97706" font-weight="700">• Dầu hỏa: D₂ = 800 kg/m³</text>
          <text x="290" y="120" font-size="9.5" fill="var(--fg)">• Cột dầu rót: h₂ = ${h2.toFixed(1)} cm</text>
          ${st >= 2 ? `<text x="290" y="144" font-size="9.5" font-weight="700" fill="#0284c7">• Cột nước cân bằng: h₁ = 20.0 cm</text>` : ''}
          ${st >= 3 ? `<text x="290" y="168" font-size="9.5" font-weight="800" fill="#7c3aed">• Δh = h₂ − h₁ = 25.0 − 20.0</text>` : ''}
          ${st === 4 ? badgeStage4(290, 198, 198, 'Chênh mặt thoáng Δh = 5.0 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Với <code>h₂ = 25.0 cm</code> dầu: cột nước đối trọng cao <code>h₁ = 20.0 cm</code> ⇒ Dầu cao hơn nước đúng <b>Δh = 5.0 cm</b>!`
          : `Khi rót cột dầu <code>h₂ = ${h2.toFixed(1)} cm</code>: cột nước tính từ mặt phân cách lên mặt thoáng nhánh phải cao <code>h₁ = ${h1.toFixed(1)} cm</code> (chênh lệch <code>${dh.toFixed(1)} cm</code>).`;
        return { valText: `h₂ = ${h2.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 107-3: Tàu lặn khảo sát biển sâu & cửa sổ quan sát */
  window.VARIANT_STAGE_CAPTIONS['107-3'] = {
    title: 'Phân Bố Tam Giác Áp Suất Thủy Tĩnh & Lực Ép Lên Cửa Sổ Tàu Lặn',
    guide: 'Kéo thanh trượt độ sâu lặn <code>h</code> dưới mặt biển để quan sát phân bố áp suất thủy tĩnh tăng tuyến tính và sự triệt tiêu áp suất khí quyển hai mặt cửa sổ tàu.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tàu lặn khảo sát dưới biển (<code>ρ = 1020 kg/m³, p₀ = 100 kPa</code>) có khoang trong duy trì <code>p<sub>trong</sub> = 100 kPa</code> và cửa sổ phẳng <code>S = 0.040 m²</code>. Kéo thử độ sâu <code>h</code>!',
      '👣 <b>Bước 1/4:</b> Áp suất khí quyển <code>p₀ = 100 kPa</code> truyền từ mặt biển xuống tự triệt tiêu hoàn toàn với áp suất không khí <code>p<sub>trong</sub> = 100 kPa</code> bên trong khoang tàu!',
      '🔎 <b>Bước 2/4:</b> Tại độ sâu <code>h = 250 m</code>, độ chênh áp suất ròng chỉ còn đúng phần thủy tĩnh: <code>Δp = ρ g h = 1020 × 10 × 250 = 2 550 000 Pa = 2550 kPa</code>.',
      '📐 <b>Bước 3/4:</b> Nhân độ chênh áp suất ròng với diện tích cửa sổ: <code>F = Δp × S = 2550 kPa × 0.040 m²</code>.',
      '🎯 <b>Bước 4/4:</b> Huy hiệu hợp lực vuông góc trên mặt kính tàu lặn ở độ sâu <code>250 m</code> chốt lực ép ròng của nước biển là <code>F = Δp·S</code> = <b>102 kN</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['107-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌊 Độ sâu lặn khảo sát <code>h</code> dưới mặt biển:',
      min: 50, max: 300, step: 25, initVal: 125,
      stageValues: [125, 175, 250, 250, 250],
      render(h, st) {
        const dpKpa = (1020 * 10 * h) / 1000;
        const pOutKpa = 100 + dpKpa;
        const FkN = dpKpa * 0.04;
        const arrLen = 22 + (h / 300) * 52;

        const svgBody = `
          <rect x="22" y="38" width="142" height="206" rx="4" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.4"/>
          <path d="M 22 38 Q 46 31 70 38 T 118 38 T 164 38" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <text x="93" y="24" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Mặt biển (p₀ = 100 kPa)</text>

          <line x1="36" y1="40" x2="36" y2="148" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#arr-blue)"/>
          <text x="42" y="76" font-size="9.2" font-weight="800" fill="#0284c7">h = ${h} m</text>
          <text x="94" y="96" text-anchor="middle" font-size="9.1" font-weight="700" fill="#0284c7">p(ng) = ${pOutKpa.toFixed(0)} kPa</text>

          <rect x="180" y="52" width="88" height="192" rx="6" fill="var(--card)" stroke="var(--border)" stroke-width="1.4"/>
          <path d="M 164 52 L 266 52 L 266 64 L 180 64 L 180 106 L 164 106 Z" fill="#475569" stroke="var(--fg)" stroke-width="1.6"/>
          <path d="M 164 190 L 180 190 L 180 232 L 266 232 L 266 244 L 164 244 Z" fill="#475569" stroke="var(--fg)" stroke-width="1.6"/>

          <rect x="166" y="106" width="12" height="84" rx="1.5" fill="rgba(186,230,253,0.82)" stroke="#0284c7" stroke-width="2"/>
          <line x1="178" y1="112" x2="196" y2="98" stroke="#0284c7" stroke-width="1.1"/>
          <text x="224" y="82" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Khoang tàu</text>
          <text x="224" y="98" text-anchor="middle" font-size="9.1" font-weight="700" fill="#0284c7">Kính 0.040 m²</text>

          ${[116, 132, 148, 164, 180].map(py => `
            <line x1="${(162 - arrLen).toFixed(1)}" y1="${py}" x2="162" y2="${py}" stroke="#0284c7" stroke-width="1.7" marker-end="url(#arr-blue)"/>
          `).join('')}

          ${[122, 148, 174].map(py => `
            <line x1="214" y1="${py}" x2="182" y2="${py}" stroke="#059669" stroke-width="1.7" marker-end="url(#arr-green)"/>
          `).join('')}
          <text x="224" y="204" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Áp khoang:</text>
          <text x="224" y="218" text-anchor="middle" font-size="9.1" font-weight="700" fill="#059669">100 kPa</text>

          ${st >= 2 ? `
            <line x1="66" y1="148" x2="162" y2="148" stroke="#dc2626" stroke-width="3.2" marker-end="url(#arr-red)"/>
            <text x="93" y="212" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">${st === 4 ? 'F = 102 kN →' : 'F = Δp · S →'}</text>
          ` : ''}
          <text x="93" y="234" text-anchor="middle" font-size="9.1" font-weight="700" fill="#0284c7">Nước biển ⊥ mặt kính</text>

          <rect x="280" y="26" width="222" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="294" y="50" font-size="10.1" font-weight="800" fill="var(--fg)">Áp Lực Lên Cửa Sổ Quan Sát</text>
          <text x="294" y="76" font-size="9.5" fill="var(--fg)">• Độ sâu tàu: h = ${h} m</text>
          <text x="294" y="98" font-size="9.5" fill="#0284c7" font-weight="700">• Nước biển: ρ = 1020 kg/m³</text>
          ${st >= 1 ? `<text x="294" y="122" font-size="9.3" font-weight="700" fill="#059669">• p₀ ngoài tự khử p(trong) = 100 kPa</text>` : ''}
          ${st >= 2 ? `<text x="294" y="144" font-size="9.4" font-weight="800" fill="#dc2626">• Áp ròng: Δp = ρgh = ${dpKpa.toFixed(0)} kPa</text>` : ''}
          ${st >= 3 ? `<text x="294" y="168" font-size="9.4" font-weight="800" fill="#7c3aed">• F = 2550 kPa × 0.040 m²</text>` : ''}
          ${st === 4 ? badgeStage4(294, 198, 196, 'Lực ép ròng F = 102 kN') : ''}
        `;

        const readoutHtml = st === 4
          ? `Ở độ sâu <code>h = 250 m</code>: <code>Δp = ρgh = 2550 kPa</code> nhân <code>S = 0.040 m²</code> ⇒ Lực ép ròng <b>F = 102 kN</b>!`
          : `Tại độ sâu thử <code>h = ${h} m</code>: áp suất tuyệt đối ngoài vỏ tàu là <code>${pOutKpa.toFixed(0)} kPa</code>, chênh lệch áp suất ròng vuông góc lên cửa sổ là <code>Δp = ${dpKpa.toFixed(0)} kPa</code> (lực ép <code>${FkN.toFixed(1)} kN</code>).`;
        return { valText: `h = ${h} m`, svgBody, readoutHtml };
      }
    });
  };

  /* 107-4: Viên gạch 3D isometric xoay từ nằm bẹt sang dựng đứng */
  window.VARIANT_STAGE_CAPTIONS['107-4'] = {
    title: 'Viên Gạch Hộp Chữ Nhật 3D Đổi Diện Tích Mặt Đáy Tiếp Xúc Sàn',
    guide: 'Kéo thanh trượt góc xoay <code>θ</code> dựng đứng viên gạch để quan sát diện tích mặt đáy tiếp xúc sàn thu hẹp làm áp suất nén sàn tăng vọt dù trọng lượng không đổi.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Viên gạch đồng chất <code>5.0 × 10.0 × 20.0 cm</code>, khối lượng <code>m = 2.00 kg</code> (<code>P = 20 N</code>) xoay từ nằm bẹt sang dựng đứng. Kéo thanh trượt góc dựng <code>θ</code>!',
      '👣 <b>Bước 1/4:</b> Khi nằm bẹt trên mặt lớn nhất (<code>10 × 20 cm</code>): <code>S₁ = 200 cm² = 0.020 m² ⇒ p₁ = 20 ÷ 0.020 = 1000 Pa = 1.0 kPa</code>.',
      '🔎 <b>Bước 2/4:</b> Khi dựng đứng trên mặt nhỏ nhất (<code>5.0 × 10.0 cm</code>): diện tích tiếp xúc giảm 4 lần còn <code>S₂ = 50 cm² = 0.005 m²</code>!',
      '📐 <b>Bước 3/4:</b> Cùng áp lực <code>F = P = 20 N</code> nhưng diện tích giảm 4 lần nên áp suất tăng gấp 4 lần lên <code>p₂ = 20 ÷ 0.005 = 4000 Pa = 4.0 kPa</code>.',
      '🎯 <b>Bước 4/4:</b> Quan sát biểu đồ cột áp suất khi viên gạch dựng đứng <code>θ = 90°</code>: độ tăng áp suất nén sàn là <code>Δp = p₂ − p₁ = 4.0 − 1.0</code> = <b>3.0 kPa</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['107-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🧱 Góc xoay dựng đứng viên gạch <code>θ</code>:',
      min: 0, max: 90, step: 15, initVal: 0,
      stageValues: [0, 30, 60, 90, 90],
      render(theta, st) {
        const f = theta / 90;
        const pCur = 1.0 + 3.0 * f;
        const wBar2 = 38 + f * 114;

        // Exact 3D oblique scale: 1 cm = 3.8 px -> 20 cm = 76 px, 5 cm = 19 px; depth 10 cm -> (dx=20, dy=-13)
        const svgBody = `
          <line x1="20" y1="188" x2="272" y2="188" stroke="var(--fg)" stroke-width="2.2"/>
          ${[34, 70, 106, 142, 178, 214, 250].map(gx => `<line x1="${gx}" y1="188" x2="${gx - 7}" y2="195" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}

          <g opacity="${(1 - 0.35 * f).toFixed(2)}">
            <polygon points="30,188 106,188 106,169 30,169" fill="#d97706" stroke="var(--fg)" stroke-width="1.5"/>
            <polygon points="30,169 106,169 126,156 50,156" fill="#fbbf24" stroke="var(--fg)" stroke-width="1.5"/>
            <polygon points="106,188 126,175 126,156 106,169" fill="#b45309" stroke="var(--fg)" stroke-width="1.5"/>
            <circle cx="78" cy="172" r="3" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
            <line x1="78" y1="172" x2="78" y2="206" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
            <text x="78" y="146" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">G₁ (P = 20 N)</text>
          </g>

          <rect x="34" y="190" width="88" height="11" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.45)" stroke-width="0.9"/>
          ${[36, 51, 66, 90, 105, 120].map(px => `
            <line x1="${px}" y1="190" x2="${px}" y2="201" stroke="#0284c7" stroke-width="1.5" marker-end="url(#arr-blue)"/>
          `).join('')}
          <text x="78" y="224" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${st >= 1 ? 'p₁ = 1.0 kPa' : 'Đáy rộng 20×10'}</text>
          <text x="78" y="239" text-anchor="middle" font-size="9.0" font-weight="700" fill="#0284c7">(S₁ = 200 cm²)</text>

          <path d="M 122 146 Q 154 112 186 132" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#arr-violet)"/>
          <text x="154" y="114" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">θ = ${theta}°</text>

          <g opacity="${(0.32 + 0.68 * f).toFixed(2)}">
            <polygon points="196,188 215,188 215,112 196,112" fill="#dc2626" stroke="var(--fg)" stroke-width="1.5"/>
            <polygon points="196,112 215,112 235,99 216,99" fill="#f87171" stroke="var(--fg)" stroke-width="1.5"/>
            <polygon points="215,188 235,175 235,99 215,112" fill="#991b1b" stroke="var(--fg)" stroke-width="1.5"/>
            <circle cx="215.5" cy="143.5" r="3" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
            <line x1="215.5" y1="143.5" x2="215.5" y2="178" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
            <text x="216" y="88" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">G₂ (P = 20 N)</text>

            <rect x="199" y="190" width="33" height="44" fill="rgba(220,38,38,0.15)" stroke="rgba(220,38,38,0.45)" stroke-width="0.9"/>
            ${[202, 215.5, 229].map(px => `
              <line x1="${px}" y1="190" x2="${px}" y2="234" stroke="#dc2626" stroke-width="1.7" marker-end="url(#arr-red)"/>
            `).join('')}
          </g>
          <text x="216" y="250" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">${st >= 3 ? 'p₂ = 4.0 kPa (×4)' : 'Đứng (50 cm²)'}</text>

          <rect x="284" y="26" width="218" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="298" y="50" font-size="10.2" font-weight="800" fill="var(--fg)">Thước Đo Áp Suất Lên Sàn</text>
          <text x="298" y="76" font-size="9.4" fill="var(--fg)">• Áp lực không đổi: F = P = 20 N</text>

          <text x="298" y="98" font-size="9.3" font-weight="700" fill="#0284c7">Nằm bẹt (S₁ = 0.020 m²):</text>
          <rect x="298" y="105" width="38" height="14" rx="3" fill="#0284c7"/>
          <text x="344" y="116" font-size="9.3" font-weight="800" fill="#0284c7">${st >= 1 ? 'p₁ = 1.0 kPa' : 'Mức nền p₁'}</text>

          <text x="298" y="138" font-size="9.3" font-weight="700" fill="#dc2626">Góc dựng θ = ${theta}°:</text>
          <rect x="298" y="145" width="${wBar2.toFixed(1)}" height="14" rx="3" fill="#dc2626"/>

          ${st >= 2 ? `<text x="298" y="176" font-size="9.3" font-weight="700" fill="#7c3aed">• S₂ = 0.005 m² (= S₁ ÷ 4)</text>` : ''}
          ${st === 3 ? `<text x="298" y="196" font-size="9.4" font-weight="800" fill="#dc2626">• p₂ = 4.0 kPa ⇒ Δp = p₂ − p₁</text>` : ''}
          ${st === 4 ? badgeStage4(296, 198, 194, 'Tăng thêm Δp = 3.0 kPa') : ''}
        `;

        const readoutHtml = st === 4
          ? `Xoay từ đáy <code>200 cm²</code> (<code>1.0 kPa</code>) sang đáy <code>50 cm²</code> (<code>4.0 kPa</code>) ⇒ Áp suất tăng thêm <b>Δp = 3.0 kPa</b>!`
          : `Góc xoay mô phỏng <code>θ = ${theta}°</code>: cùng trọng lượng <code>P = 20.0 N</code> đặt tại trọng tâm <code>G</code> nhưng diện tích ép thu hẹp dần làm áp suất lên sàn đạt mức quy đổi <code>${pCur.toFixed(2)} kPa</code>.`;
        return { valText: `θ = ${theta}°`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 108 — MẠCH ĐIỆN SƠ CẤP, DÒNG ELECTRON & ĐIỆN NĂNG (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT[108] = window.VIZ_STAGE_CAPTIONS_EXT.phys_108_circuit1 = [
    '🖼️ <b>Bước 0/4 (Vi mô dòng electron):</b> Dòng điện không đổi <code>I = 0.48 A</code> chạy qua đoạn dây đồng có tiết diện thẳng <code>S</code>. Kéo thanh trượt thời gian <code>t</code>!',
    '👣 <b>Bước 1/4 (Chiều quy ước & hạt tải):</b> Các electron tự do mang điện âm (<code>e = 1.60 × 10⁻¹⁹ C</code>) dịch chuyển có hướng <b>ngược chiều</b> với chiều dòng điện quy ước <code>I</code>.',
    '🔎 <b>Bước 2/4 (Tổng điện lượng dịch chuyển):</b> Trong thời gian <code>t = 10.0 s</code>, tổng điện lượng đi qua tiết diện dây là <code>q = I × t = 0.48 × 10.0 = 4.80 C</code>.',
    '📐 <b>Bước 3/4 (Lượng tử hóa điện tích):</b> Tổng số electron đi qua tiết diện thẳng là <code>N = q ÷ e = 4.80 ÷ (1.60 × 10⁻¹⁹)</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Có đúng <b>3.0 × 10¹⁹ hạt</b> electron tự do đã dịch chuyển qua tiết diện dây dẫn!'
  ];

  window.VIZ_REGISTRY.phys_108_circuit1 = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian dòng điện chạy qua dây dẫn <code>t</code>:',
      min: 2.0, max: 12.0, step: 1.0, initVal: 4.0,
      stageValues: [4.0, 6.0, 10.0, 10.0, 10.0],
      render(t, st) {
        const q = 0.48 * t;
        const n19 = q / 1.6;
        const shift = ((t * 14) % 44);

        let electronsSvg = '';
        for (let i = 0; i < 6; i++) {
          const baseX = 68 + i * 32 - shift * 0.45;
          const ex = baseX < 54 ? baseX + 188 : baseX;
          const ey = i % 2 === 0 ? 74 : 102;
          electronsSvg += `
            <circle cx="${ex.toFixed(1)}" cy="${ey}" r="6.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
            <line x1="${(ex - 7).toFixed(1)}" y1="${ey}" x2="${(ex - 17).toFixed(1)}" y2="${ey}" stroke="#0284c7" stroke-width="1.4" marker-end="url(#arr-blue)"/>
          `;
        }

        const svgBody = `
          <line x1="66" y1="36" x2="232" y2="36" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>
          <text x="148" y="25" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">Chiều dòng điện quy ước I = 0.48 A</text>

          <rect x="46" y="56" width="204" height="64" fill="rgba(217,119,6,0.22)" stroke="#b45309" stroke-width="2"/>
          <ellipse cx="46" cy="88" rx="9" ry="32" fill="rgba(217,119,6,0.34)" stroke="#b45309" stroke-width="1.8"/>
          <ellipse cx="250" cy="88" rx="9" ry="32" fill="rgba(180,83,9,0.38)" stroke="#b45309" stroke-width="1.8"/>
          <ellipse cx="148" cy="88" rx="9" ry="32" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 2"/>
          ${electronsSvg}
          <text x="148" y="138" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Hạt electron (e⁻) trôi ngược chiều điện trường</text>

          <rect x="86" y="156" width="124" height="92" rx="8" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.8"/>
          <path d="M 106 214 A 42 42 0 0 1 190 214" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
          ${[-60, -30, 0, 30, 60].map(deg => {
            const r = (deg - 90) * Math.PI / 180;
            return `<line x1="${(148 + 36 * Math.cos(r)).toFixed(1)}" y1="${(214 + 36 * Math.sin(r)).toFixed(1)}" x2="${(148 + 42 * Math.cos(r)).toFixed(1)}" y2="${(214 + 42 * Math.sin(r)).toFixed(1)}" stroke="var(--fg)" stroke-width="1.2"/>`;
          }).join('')}
          <line x1="148" y1="214" x2="164" y2="180" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="148" cy="214" r="3.5" fill="var(--fg)"/>
          <text x="148" y="236" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Ampe kế: I = 0.48 A</text>

          <rect x="282" y="26" width="220" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="296" y="50" font-size="10.2" font-weight="800" fill="var(--fg)">Định Nghĩa Cường Độ Dòng I = q/t</text>
          <text x="296" y="76" font-size="9.5" fill="var(--fg)">• Dòng không đổi: I = 0.48 A</text>
          <text x="296" y="98" font-size="9.5" fill="#0284c7" font-weight="700">• Thời gian đo: t = ${t.toFixed(1)} s</text>
          <text x="296" y="120" font-size="9.5" fill="#d97706" font-weight="700">• Điện lượng: q = ${q.toFixed(2)} C</text>
          ${st >= 1 ? `<text x="296" y="144" font-size="9.3" font-weight="700" fill="var(--muted)">• Điện tích nguyên tố: 1.60×10⁻¹⁹ C</text>` : ''}
          ${st >= 2 ? `<text x="296" y="166" font-size="9.4" font-weight="800" fill="#059669">• Tại t = 10.0 s ⇒ q = 4.80 C</text>` : ''}
          ${st === 3 ? `<text x="296" y="188" font-size="9.4" font-weight="800" fill="#7c3aed">• N = 4.80 ÷ 1.60 × 10¹⁹ hạt</text>` : ''}
          ${st === 4 ? badgeStage4(294, 198, 196, 'N = 3.0 × 10¹⁹ hạt') : ''}
        `;

        const readoutHtml = st === 4
          ? `Trong <code>t = 10.0 s</code>: <code>q = 4.80 C</code> ⇒ Tổng số electron qua tiết diện là <b>3.0 × 10¹⁹ hạt</b>!`
          : `Sau <code>t = ${t.toFixed(1)} s</code>: điện lượng chuyển qua tiết diện dây là <code>q = ${q.toFixed(2)} C</code>${t !== 10 ? ` (ứng với <code>${n19.toFixed(2)} × 10¹⁹</code> electron)` : ''}.`;
        return { valText: `t = ${t.toFixed(1)} s`, svgBody, readoutHtml };
      }
    });
  };

  /* 108-2: Sơ đồ mạch đèn hỗn hợp Đ1 nt (Đ2 // Đ3) */
  window.VARIANT_STAGE_CAPTIONS['108-2'] = {
    title: 'Sơ Đồ Mạch Đèn Hỗn Hợp Đ₁ Nối Tiếp Cụm Song Song (Đ₂ ∥ Đ₃)',
    guide: 'Kéo thanh trượt hiệu điện thế nguồn <code>U</code> cấp cho mạch đèn hỗn hợp nối tiếp – song song để theo dõi sự phân bố áp trên các vôn kế và dòng nhánh ở nút rẽ.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nguồn một chiều cấp điện cho bóng đèn <code>Đ₁</code> nối tiếp cụm song song <code>(Đ₂ ∥ Đ₃)</code> kèm các vôn kế, ampe kế lý tưởng. Kéo thử điện áp nguồn <code>U</code>!',
      '👣 <b>Bước 1/4:</b> Tại <code>U = 12.0 V</code> và vôn kế <code>U₁ = 7.0 V</code>: hiệu điện thế trên cụm song song là <code>U₂₃ = U − U₁ = 12.0 − 7.0 = 5.0 V</code> (<code>U₂ = U₃ = 5.0 V</code>).',
      '🔎 <b>Bước 2/4:</b> Áp dụng định luật nút dòng điện tại nút rẽ <code>M</code>: <code>I₃ = I₁ − I₂ = 0.80 − 0.30 = 0.50 A</code>.',
      '📐 <b>Bước 3/4:</b> Tính công suất tiêu thụ trên bóng đèn <code>Đ₃</code> bằng tích hiệu điện thế và dòng điện qua nó: <code>P₃ = U₃ × I₃ = 5.0 × 0.50</code>.',
      '🎯 <b>Bước 4/4:</b> Quan sát độ sáng đèn <code>Đ₃</code> và bảng thông số mạch hỗn hợp: công suất tiêu thụ trên <code>Đ₃</code> là <code>P₃ = U₃·I₃ = 5.0 × 0.50</code> = <b>2.5 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['108-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔋 Hiệu điện thế hai cực nguồn điện <code>U</code>:',
      min: 6.0, max: 12.0, step: 1.5, initVal: 9.0,
      stageValues: [9.0, 12.0, 12.0, 12.0, 12.0],
      render(U, st) {
        const scale = U / 12.0;
        const U1 = 7.0 * scale;
        const I1 = 0.80 * scale;
        const I2 = 0.30 * scale;

        const svgBody = `
          <line x1="34" y1="44" x2="146" y2="44" stroke="var(--fg)" stroke-width="2"/>
          <line x1="156" y1="44" x2="268" y2="44" stroke="var(--fg)" stroke-width="2"/>
          ${dcSourceH(151, 44, `Nguồn U = ${U.toFixed(1)} V`, -21)}

          <line x1="34" y1="44" x2="34" y2="168" stroke="var(--fg)" stroke-width="2"/>
          <line x1="268" y1="44" x2="268" y2="168" stroke="var(--fg)" stroke-width="2"/>
          <line x1="34" y1="168" x2="152" y2="168" stroke="var(--fg)" stroke-width="2"/>

          <line x1="86" y1="112" x2="86" y2="168" stroke="#7c3aed" stroke-width="1.6"/>
          <line x1="134" y1="112" x2="134" y2="168" stroke="#7c3aed" stroke-width="1.6"/>
          <line x1="86" y1="112" x2="134" y2="112" stroke="#7c3aed" stroke-width="1.6"/>
          <circle cx="86" cy="168" r="2.8" fill="#7c3aed"/>
          <circle cx="134" cy="168" r="2.8" fill="#7c3aed"/>

          <line x1="152" y1="124" x2="152" y2="214" stroke="var(--fg)" stroke-width="2"/>
          <line x1="256" y1="124" x2="256" y2="214" stroke="var(--fg)" stroke-width="2"/>
          <line x1="256" y1="168" x2="268" y2="168" stroke="var(--fg)" stroke-width="2"/>
          <line x1="152" y1="124" x2="256" y2="124" stroke="var(--fg)" stroke-width="2"/>
          <line x1="152" y1="214" x2="256" y2="214" stroke="var(--fg)" stroke-width="2"/>
          <circle cx="152" cy="168" r="3.6" fill="#0284c7"/>
          <circle cx="256" cy="168" r="3.6" fill="#0284c7"/>
          <text x="163" y="172" font-size="9.3" font-weight="800" fill="#0284c7">M</text>

          <circle cx="58" cy="168" r="12" fill="var(--card)" stroke="#059669" stroke-width="2"/>
          <text x="58" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">A₁</text>
          <text x="58" y="196" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">${I1.toFixed(2)}A</text>

          <circle cx="110" cy="112" r="11.5" fill="var(--card)" stroke="#7c3aed" stroke-width="2"/>
          <text x="110" y="115.5" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7c3aed">V₁</text>
          <text x="110" y="94" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">${U1.toFixed(1)}V</text>

          ${iecLamp(110, 168, 12, '#d97706', '#f59e0b')}
          <text x="110" y="196" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">Đ₁</text>

          <circle cx="180" cy="124" r="11.5" fill="var(--card)" stroke="#0284c7" stroke-width="2"/>
          <text x="180" y="127.5" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">A₂</text>
          ${iecLamp(226, 124, 12, '#d97706', '#f59e0b')}
          <text x="206" y="100" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Đ₂ (${I2.toFixed(2)}A)</text>

          ${iecLamp(204, 214, 12, '#059669', '#10b981')}
          <text x="204" y="244" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Đ₃ (Nhánh dưới)</text>

          <rect x="284" y="26" width="218" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="298" y="50" font-size="10.1" font-weight="800" fill="var(--fg)">Phân Tích Nút &amp; Áp Nhánh</text>
          <text x="298" y="76" font-size="9.5" fill="#059669" font-weight="700">• Dòng chính: I₁ = ${I1.toFixed(2)} A</text>
          <text x="298" y="98" font-size="9.5" fill="#7c3aed" font-weight="700">• Áp trên Đ₁: U₁ = ${U1.toFixed(1)} V</text>
          ${st >= 1 ? `<text x="298" y="122" font-size="9.4" font-weight="800" fill="#d97706">• U₂₃ = 12.0 − 7.0 = 5.0 V</text>` : ''}
          ${st >= 2 ? `<text x="298" y="146" font-size="9.4" font-weight="800" fill="#0284c7">• I₃ = 0.80 − 0.30 = 0.50 A</text>` : ''}
          ${st >= 3 ? `<text x="298" y="170" font-size="9.5" font-weight="800" fill="var(--fg)">• P₃ = U₃ × I₃ = 5.0 × 0.50</text>` : ''}
          ${st === 4 ? badgeStage4(296, 198, 194, 'Công suất P₃ = 2.5 W') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>U = 12.0 V</code>: <code>U₃ = 5.0 V</code> và <code>I₃ = 0.50 A</code> ⇒ Công suất tiêu thụ trên bóng đèn <code>Đ₃</code> là <b>2.5 W</b>!`
          : `Với nguồn thử <code>U = ${U.toFixed(1)} V</code>: ampe kế chính chỉ <code>I₁ = ${I1.toFixed(2)} A</code>, vôn kế hai đầu Đ₁ chỉ <code>U₁ = ${U1.toFixed(1)} V</code>, nhánh Đ₂ nhận <code>I₂ = ${I2.toFixed(2)} A</code>.`;
        return { valText: `U = ${U.toFixed(1)} V`, svgBody, readoutHtml };
      }
    });
  };

  /* 108-3: Ấm đun nước điện & Công tơ điện năng kWh */
  window.VARIANT_STAGE_CAPTIONS['108-3'] = {
    title: 'Ấm Đun Nước Định Mức 220V–1500W & Công Tơ Đo Điện Năng Tháng (kWh)',
    guide: 'Kéo thanh trượt số ngày đun nước trong tháng để theo dõi chỉ số điện năng thương mại tích lũy bằng <code>kWh</code> trên mặt công tơ và chi phí tiền điện tương ứng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ấm đun nước <code>220 V – 1500 W</code> hoạt động đúng định mức trung bình <code>40 phút/ngày</code>. Kéo thanh trượt số ngày đun trong tháng!',
      '👣 <b>Bước 1/4:</b> Đổi chuẩn đơn vị thương mại: công suất <code>P = 1500 W = 1.50 kW</code>; thời gian mỗi ngày <code>40 phút = 2/3 giờ</code>.',
      '🔎 <b>Bước 2/4:</b> Trong trọn <code>30 ngày</code> của tháng, tổng thời gian ấm hoạt động là <code>t = 30 × (2/3) = 20.0 giờ</code>.',
      '📐 <b>Bước 3/4:</b> Điện năng tiêu thụ hiện trên công tơ là <code>A = P × t = 1.50 kW × 20.0 h = 30.0 kWh</code> (30 số điện).',
      '🎯 <b>Bước 4/4:</b> Đọc chỉ số <code>30.0 kWh</code> trên mặt công tơ điện tử nhân với đơn giá <code>2500 đồng/kWh</code> cho tổng tiền điện tháng là <code>30 × 2.5</code> = <b>75 nghìn đồng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['108-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📅 Số ngày đun nước trong tháng (40 phút/ngày):',
      min: 6, max: 30, step: 3, initVal: 12,
      stageValues: [12, 18, 30, 30, 30],
      render(days, st) {
        const hours = days * (2 / 3);
        const kwh = 1.5 * hours;
        const barW = (kwh / 30) * 186;

        const svgBody = `
          <path d="M 42 84 L 32 96 L 42 108" fill="none" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>
          <path d="M 116 86 C 134 86, 134 148, 116 148" fill="none" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M 46 76 L 114 76 L 120 172 Q 120 180 110 180 L 50 180 Q 40 180 40 172 Z" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2.2"/>
          <rect x="44" y="112" width="72" height="64" rx="4" fill="rgba(14,165,233,0.26)"/>
          <path d="M 52 166 L 62 156 L 72 166 L 82 156 L 92 166 L 102 156 L 108 166" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="64" cy="138" r="3" fill="rgba(255,255,255,0.8)" stroke="#0284c7" stroke-width="1.1"/>
          <circle cx="84" cy="128" r="3.6" fill="rgba(255,255,255,0.8)" stroke="#0284c7" stroke-width="1.1"/>
          <circle cx="96" cy="144" r="2.6" fill="rgba(255,255,255,0.8)" stroke="#0284c7" stroke-width="1.1"/>
          <path d="M 70 66 Q 66 54 72 44 M 88 66 Q 84 54 90 44" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
          <text x="80" y="204" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">Ấm 220V – 1500W</text>

          <path d="M 120 168 C 138 168, 140 144, 154 144" fill="none" stroke="var(--fg)" stroke-width="2.2"/>

          <rect x="154" y="60" width="110" height="122" rx="8" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="2"/>
          <text x="209" y="80" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">CÔNG TƠ kWh</text>
          <rect x="165" y="90" width="88" height="26" rx="4" fill="#0f172a"/>
          <text x="209" y="107" text-anchor="middle" font-size="10.4" font-weight="800" fill="#34d399">${kwh.toFixed(1)} kWh</text>
          <ellipse cx="209" cy="144" rx="34" ry="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
          <rect x="${(196 + (days % 5) * 5).toFixed(1)}" y="140" width="10" height="8" rx="1.5" fill="#dc2626"/>
          <text x="209" y="170" text-anchor="middle" font-size="9.2" fill="var(--muted)">Đĩa quay cảm ứng</text>

          <rect x="280" y="26" width="222" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="294" y="50" font-size="10.2" font-weight="800" fill="var(--fg)">Tích Lũy Điện Năng Trong Tháng</text>
          <text x="294" y="76" font-size="9.5" fill="var(--fg)">• Số ngày đun: ${days} ngày (× 40 phút)</text>
          <text x="294" y="98" font-size="9.5" fill="#0284c7" font-weight="700">• Tổng thời gian: t = ${hours.toFixed(1)} giờ</text>
          <rect x="294" y="110" width="186" height="13" rx="4" fill="rgba(2,132,199,0.16)"/>
          <rect x="294" y="110" width="${barW.toFixed(1)}" height="13" rx="4" fill="#0284c7"/>
          ${st >= 1 ? `<text x="294" y="144" font-size="9.3" font-weight="700" fill="#d97706">• Đổi: P = 1.50 kW • 40p = 2/3 giờ</text>` : ''}
          ${st >= 2 ? `<text x="294" y="166" font-size="9.4" font-weight="800" fill="#059669">• 30 ngày: A = 1.5 × 20 = 30 kWh</text>` : ''}
          ${st === 3 ? `<text x="294" y="188" font-size="9.4" font-weight="800" fill="#7c3aed">• Tiền = 30 × 2500 đồng/kWh</text>` : ''}
          ${st === 4 ? badgeStage4(294, 198, 196, 'Tiền điện = 75 nghìn đồng') : ''}
        `;

        const readoutHtml = st === 4
          ? `Sau <code>30 ngày</code> (<code>20.0 giờ</code>): <code>A = 30.0 kWh</code> × <code>2500 đ/kWh</code> = <b>75 nghìn đồng</b>!`
          : `Tính đến ngày thứ <code>${days}</code>: ấm đã hoạt động <code>${hours.toFixed(1)} giờ</code> và tiêu thụ <code>${kwh.toFixed(1)} kWh</code> điện năng.`;
        return { valText: `${days} ngày`, svgBody, readoutHtml };
      }
    });
  };

  /* 108-4: Pin dự phòng 10 000 mAh qua bộ đổi DC hiệu suất 90% nuôi đèn LED */
  window.VARIANT_STAGE_CAPTIONS['108-4'] = {
    title: 'Dòng Truyền Năng Lượng Pin Dự Phòng (mAh Sang Wh) Qua Mạch Đổi Điện DC',
    guide: 'Kéo thanh trượt thời gian thắp sáng <code>t</code> để theo dõi dòng chuyển hóa năng lượng từ dung lượng <code>mAh</code> của lõi pin qua mạch đổi áp hiệu suất <code>90%</code> tới đèn LED.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Pin dự phòng <code>Q = 10000 mAh</code> (<code>U = 3.70 V</code>) cấp điện qua mạch đổi áp <code>η = 90%</code> cho đèn LED cắm trại <code>P = 3.33 W</code>. Kéo thử thời gian sáng <code>t</code>!',
      '👣 <b>Bước 1/4:</b> Đổi dung lượng <code>10 000 mAh = 10.0 Ah</code> ⇒ Tổng năng lượng dự trữ trong lõi pin là <code>W<sub>pin</sub> = U × Q = 3.70 × 10.0 = 37.0 Wh</code> (<code>133.2 kJ</code>).',
      '🔎 <b>Bước 2/4:</b> Do mạch chuyển đổi có hiệu suất <code>η = 90%</code> (hao phí nhiệt <code>10%</code>), phần điện năng có ích tới đèn là <code>W<sub>ích</sub> = 0.90 × 37.0 = 33.3 Wh</code>.',
      '📐 <b>Bước 3/4:</b> Với công suất đèn không đổi <code>P = 3.33 W</code>, thời gian sáng tối đa là <code>t<sub>max</sub> = W<sub>ích</sub> ÷ P = 33.3 Wh ÷ 3.33 W</code>.',
      '🎯 <b>Bước 4/4:</b> Khi thanh dung lượng pin trên sơ đồ chạm vạch cạn <code>0%</code>, công thức <code>t<sub>max</sub> = W<sub>ích</sub> ÷ P = 33.3 ÷ 3.33</code> chốt thời gian sáng tối đa <b>10.0 giờ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['108-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⛺ Thời gian thắp sáng đèn cắm trại <code>t</code>:',
      min: 1.0, max: 10.0, step: 0.5, initVal: 4.0,
      stageValues: [4.0, 6.0, 8.0, 10.0, 10.0],
      render(t, st) {
        const remPct = Math.max(0, 100 - (t / 10) * 100);
        const wTime = (t / 10) * 412;

        const svgBody = `
          <rect x="22" y="28" width="134" height="104" rx="10" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.8"/>
          <rect x="156" y="64" width="6" height="32" rx="2" fill="#0284c7"/>
          <text x="89" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">Pin Li-ion 3.70 V</text>
          <text x="89" y="68" text-anchor="middle" font-size="9.4" font-weight="700" fill="var(--fg)">10 000 mAh</text>
          ${[0, 1, 2, 3].map(i => `<rect x="${38 + i * 26}" y="80" width="21" height="22" rx="3" fill="${remPct > i * 25 ? '#10b981' : 'rgba(148,163,184,0.25)'}"/>`).join('')}
          <text x="89" y="120" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">Pin còn: ${remPct.toFixed(0)}%</text>

          <line x1="164" y1="80" x2="188" y2="80" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>

          <rect x="192" y="28" width="128" height="104" rx="10" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="1.8"/>
          <text x="256" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">Mạch Đổi Điện DC</text>
          <path d="M 218 72 Q 226 58 234 72 Q 242 58 250 72 Q 258 58 266 72 Q 274 58 282 72" fill="none" stroke="#7c3aed" stroke-width="2"/>
          <text x="256" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">η = 90%</text>
          <line x1="256" y1="98" x2="256" y2="114" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arr-red)"/>
          <text x="256" y="126" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Hao phí nhiệt 10%</text>

          <line x1="322" y1="80" x2="348" y2="80" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>

          <rect x="352" y="28" width="146" height="104" rx="10" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.8"/>
          <text x="425" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Đèn LED Cắm Trại</text>
          <circle cx="425" cy="78" r="13" fill="#fbbf24" stroke="#d97706" stroke-width="1.6"/>
          ${[-50, -25, 0, 25, 50].map(dg => {
            const rd = (dg - 90) * Math.PI / 180;
            return `<line x1="${(425 + 16 * Math.cos(rd)).toFixed(1)}" y1="${(78 + 16 * Math.sin(rd)).toFixed(1)}" x2="${(425 + 24 * Math.cos(rd)).toFixed(1)}" y2="${(78 + 24 * Math.sin(rd)).toFixed(1)}" stroke="#f59e0b" stroke-width="1.8"/>`;
          }).join('')}
          <text x="425" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Tải P = 3.33 W</text>

          <rect x="22" y="146" width="476" height="114" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="38" y="168" font-size="9.8" font-weight="800" fill="var(--fg)">Trục Thời Gian Thắp Sáng &amp; Xả Điện Năng (Đang xét t = ${t.toFixed(1)} giờ)</text>
          <rect x="54" y="180" width="412" height="14" rx="5" fill="rgba(148,163,184,0.24)"/>
          <rect x="54" y="180" width="${wTime.toFixed(1)}" height="14" rx="5" fill="#10b981"/>
          ${[0, 2, 4, 6, 8, 10].map(hv => `<text x="${(54 + (hv / 10) * 412).toFixed(1)}" y="209" text-anchor="middle" font-size="9.2" fill="var(--muted)">${hv}h</text>`).join('')}

          ${st === 0 ? `<text x="260" y="238" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Năng lượng đèn đã dùng sau ${t.toFixed(1)} h: W = ${(3.33 * t).toFixed(2)} Wh</text>` : ''}
          ${st === 1 ? `<text x="260" y="238" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">Bước 1: 10 000 mAh = 10.0 Ah ⇒ W(pin) = 3.70 × 10.0 = 37.0 Wh</text>` : ''}
          ${st === 2 ? `<text x="260" y="238" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7c3aed">Bước 2: Qua mạch η = 90% ⇒ W(ích) = 0.90 × 37.0 = 33.3 Wh</text>` : ''}
          ${st === 3 ? `<text x="260" y="238" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Bước 3: Thời gian sáng tối đa t = W(ích) ÷ P = 33.3 ÷ 3.33</text>` : ''}
          ${st === 4 ? badgeStage4(148, 222, 224, 'Thắp sáng tối đa: 10.0 giờ') : ''}
        `;

        const readoutHtml = st === 4
          ? `<code>W<sub>pin</sub> = 37.0 Wh</code> → qua <code>η = 90%</code> còn <code>33.3 Wh</code> chia cho <code>3.33 W</code> ⇒ Đèn sáng tối đa <b>10.0 giờ</b>!`
          : `Sau <code>t = ${t.toFixed(1)} giờ</code> thắp sáng: đèn LED đã tiêu thụ <code>${(3.33 * t).toFixed(2)} Wh</code> điện năng đầu ra.`;
        return { valText: `t = ${t.toFixed(1)} giờ`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 207 — BÌNH THÔNG NHAU ĐA CHẤT LỎNG, PISTON & LƯU LƯỢNG (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT[207] = window.VIZ_STAGE_CAPTIONS_EXT.phys_207_fluid = [
    '🖼️ <b>Bước 0/4 (Bình thông nhau lệch tiết diện):</b> Hai bình trụ thông đáy <code>S₁ = 30 cm², S₂ = 10 cm²</code> ban đầu có mực nước ngang nhau. Kéo thanh trượt khối lượng dầu rót vào nhánh lớn <code>m</code>!',
    '👣 <b>Bước 1/4 (Bảo toàn thể tích nước chuyển nhánh):</b> Khi nước ở nhánh lớn <code>S₁</code> bị ép tụt xuống đoạn <code>x</code> so với vạch gốc thì nước ở nhánh nhỏ <code>S₂</code> dâng lên <code>y = (S₁ ÷ S₂)x = 3x</code>!',
    '🔎 <b>Bước 2/4 (Chiều cao cột dầu tại m = 240 g):</b> Thể tích dầu <code>V<sub>d</sub> = 240 ÷ 0.80 = 300 cm³</code> nằm trong nhánh <code>S₁ = 30 cm²</code> tạo cột dầu cao <code>h<sub>d</sub> = 10.0 cm</code>.',
    '📐 <b>Bước 3/4 (Cân bằng áp suất tại mặt phân cách):</b> Độ cao nước nhánh phải tính từ mặt phân cách là <code>x + y = 4x</code> ⇒ <code>1.00 × 4x = 0.80 × 10.0 ⇒ x = 2.0 cm</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Mực nước ở nhánh nhỏ <code>S₂</code> dâng cao hơn vị trí ban đầu một đoạn <code>y = 3x = 3 × 2.0</code> = <b>6.0 cm</b>!'
  ];

  window.VIZ_REGISTRY.phys_207_fluid = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🫗 Khối lượng dầu rót vào nhánh lớn S₁ (<code>m</code>):',
      min: 60, max: 240, step: 30, initVal: 120,
      stageValues: [120, 180, 240, 240, 240],
      render(m, st) {
        const Vd = m / 0.8;
        const hd = Vd / 30;
        const xDep = 0.2 * hd;
        const yRise = 3 * xDep;
        const y0 = 158;
        const sc = 5.2;
        const yInt = y0 + xDep * sc;
        const yOil = yInt - hd * sc;
        const yRight = y0 - yRise * sc;

        const svgBody = `
          <path d="M 48 ${yInt.toFixed(1)} L 48 236 L 224 236 L 224 ${yRight.toFixed(1)} L 194 ${yRight.toFixed(1)} L 194 214 L 138 214 L 138 ${yInt.toFixed(1)} Z" fill="rgba(14,165,233,0.30)"/>
          <rect x="48" y="${yOil.toFixed(1)}" width="90" height="${(yInt - yOil).toFixed(1)}" fill="rgba(245,158,11,0.38)"/>
          <line x1="48" y1="${yOil.toFixed(1)}" x2="138" y2="${yOil.toFixed(1)}" stroke="#d97706" stroke-width="2"/>
          <line x1="194" y1="${yRight.toFixed(1)}" x2="224" y2="${yRight.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>

          <path d="M 44 42 L 48 42 L 48 236 L 224 236 L 224 42 L 228 42 M 138 42 L 138 214 L 194 214 L 194 42" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          ${[74, 102, 130, 158, 186].map(gy => `
            <line x1="48" y1="${gy}" x2="55" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>
            <line x1="217" y1="${gy}" x2="224" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>
          `).join('')}

          <line x1="36" y1="${y0}" x2="246" y2="${y0}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 3"/>
          <text x="93" y="28" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">S₁ = 30 cm²</text>
          <text x="209" y="28" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">S₂ = 10 cm²</text>
          <text x="136" y="254" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Vạch đỏ: Mực nước gốc ban đầu</text>

          <text x="93" y="${((yOil + yInt) / 2 + 3).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#b45309">Dầu h(d)</text>
          <text x="93" y="202" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Nước</text>

          ${st >= 1 ? `
            <line x1="233" y1="${y0}" x2="233" y2="${yRight.toFixed(1)}" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>
            <text x="255" y="${((y0 + yRight) / 2 + 3).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">y = 3x</text>
          ` : ''}

          <rect x="278" y="26" width="224" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="292" y="50" font-size="10.1" font-weight="800" fill="var(--fg)">Giải Hệ Thể Tích &amp; Áp Suất</text>
          <text x="292" y="76" font-size="9.4" fill="#d97706" font-weight="700">• Dầu rót: m = ${m} g (${Vd.toFixed(0)} cm³)</text>
          <text x="292" y="98" font-size="9.4" fill="var(--fg)">• Cột dầu trên S₁: h(d) = ${hd.toFixed(1)} cm</text>
          ${st >= 1 ? `<text x="292" y="122" font-size="9.4" font-weight="800" fill="#059669">• S₁·x = S₂·y ⇒ 30x = 10y ⇒ y = 3x</text>` : ''}
          ${st >= 2 ? `<text x="292" y="144" font-size="9.3" font-weight="700" fill="#0284c7">• Cột nước đối trọng: h(n) = x + y = 4x</text>` : ''}
          ${st >= 3 ? `<text x="292" y="168" font-size="9.4" font-weight="800" fill="#7c3aed">• 1.0·(4x) = 0.80×10 ⇒ x = 2.0 cm</text>` : ''}
          ${st === 4 ? badgeStage4(292, 198, 196, 'Nhánh S₂ dâng y = 6.0 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Rót <code>240 g</code> dầu (<code>h<sub>d</sub> = 10.0 cm</code>): nhánh lớn hạ <code>x = 2.0 cm</code>, nhánh nhỏ dâng <code>y = 3x</code> = <b>6.0 cm</b>!`
          : `Với lượng dầu thử <code>m = ${m} g</code>: cột dầu cao <code>${hd.toFixed(1)} cm</code>, mặt phân cách hạ <code>x = ${xDep.toFixed(2)} cm</code> và nhánh nhỏ dâng lên <code>y = ${yRise.toFixed(2)} cm</code>.`;
        return { valText: `m = ${m} g`, svgBody, readoutHtml };
      }
    });
  };

  /* 207-2: Hai xi-lanh pít-tông nhẹ thông nhau 40 cm² & 60 cm² + quả cân 1.20 kg */
  window.VARIANT_STAGE_CAPTIONS['207-2'] = {
    title: 'Hệ Hai Xi-Lanh Pít-Tông Thủy Tĩnh Đặt Quả Cân Lệch Nhánh',
    guide: 'Kéo thanh trượt khối lượng quả cân <code>m</code> đặt lên pít-tông nhánh trái để quan sát thể tích nước ép sang nhánh phải và độ chênh lệch độ cao cân bằng thủy tĩnh.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai nhánh trụ thông nhau <code>S₁ = 40 cm², S₂ = 60 cm²</code> chứa nước có pít-tông nhẹ không ma sát ban đầu ngang nhau. Kéo thử khối lượng quả cân <code>m</code> đặt lên <code>S₁</code>!',
      '👣 <b>Bước 1/4:</b> Khi pít-tông <code>S₁</code> đi xuống <code>x₁</code> và pít-tông <code>S₂</code> đi lên <code>x₂</code>, độ chênh lệch độ cao giữa hai pít-tông chính là tổng <code>Δh = x₁ + x₂</code> (với <code>40 x₁ = 60 x₂</code>).',
      '🔎 <b>Bước 2/4:</b> Đặt quả cân <code>m = 1.20 kg</code> (<code>P = 12.0 N</code>) lên <code>S₁ = 40 × 10⁻⁴ m²</code> tạo áp suất nén thêm <code>Δp = 12.0 ÷ 0.004 = 3000 Pa</code>.',
      '📐 <b>Bước 3/4:</b> Khi cân bằng trở lại, áp suất nén thêm được cân bằng trực tiếp bởi cột nước chênh lệch <code>Δh</code>: <code>D g Δh = 3000 ⇒ 10 000 × Δh = 3000</code>.',
      '🎯 <b>Bước 4/4:</b> Độ chênh lệch độ cao giữa hai pít-tông là <code>Δh = 0.30 m</code> = <b>30.0 cm</b> (<code>x₁ = 18 cm, x₂ = 12 cm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['207-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚖️ Khối lượng quả cân đồng đặt lên pít-tông S₁ (<code>m</code>):',
      min: 0.20, max: 1.40, step: 0.20, initVal: 0.60,
      stageValues: [0.60, 0.80, 1.20, 1.20, 1.20],
      render(m, st) {
        const dpPa = (m * 10) / 0.004;
        const dhCm = dpPa / 100;
        const x1Cm = 0.6 * dhCm;
        const x2Cm = 0.4 * dhCm;
        const y0 = 144;
        const sc = 1.45;
        const yP1 = y0 + x1Cm * sc;
        const yP2 = y0 - x2Cm * sc;

        const svgBody = `
          <path d="M 48 ${yP1.toFixed(1)} L 48 236 L 242 236 L 242 ${yP2.toFixed(1)} L 158 ${yP2.toFixed(1)} L 158 214 L 104 214 L 104 ${yP1.toFixed(1)} Z" fill="rgba(14,165,233,0.28)"/>
          <path d="M 44 46 L 48 46 L 48 236 L 242 236 L 242 46 L 246 46 M 104 46 L 104 214 L 158 214 L 158 46" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

          <line x1="38" y1="${y0}" x2="252" y2="${y0}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="76" y="28" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">S₁ = 40 cm²</text>
          <text x="200" y="28" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">S₂ = 60 cm²</text>

          <rect x="49" y="${(yP1 - 8).toFixed(1)}" width="54" height="8" rx="2" fill="#475569" stroke="var(--fg)" stroke-width="1.4"/>
          <rect x="159" y="${(yP2 - 8).toFixed(1)}" width="82" height="8" rx="2" fill="#475569" stroke="var(--fg)" stroke-width="1.4"/>

          <rect x="59" y="${(yP1 - 34).toFixed(1)}" width="34" height="26" rx="3" fill="#b45309" stroke="var(--fg)" stroke-width="1.4"/>
          <circle cx="76" cy="${(yP1 - 38).toFixed(1)}" r="4.2" fill="#f59e0b" stroke="var(--fg)" stroke-width="1.2"/>
          <text x="76" y="${(yP1 - 17).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">${m.toFixed(1)}kg</text>

          <line x1="104" y1="${yP1.toFixed(1)}" x2="140" y2="${yP1.toFixed(1)}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="122" y1="${yP2.toFixed(1)}" x2="158" y2="${yP2.toFixed(1)}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="131" y1="${yP2.toFixed(1)}" x2="131" y2="${yP1.toFixed(1)}" stroke="#7c3aed" stroke-width="2" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
          <text x="131" y="${(yP2 - 7).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">Δh</text>
          <text x="145" y="254" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Nước D = 1000 kg/m³</text>

          <rect x="278" y="26" width="224" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="292" y="50" font-size="10.1" font-weight="800" fill="var(--fg)">Cân Bằng Áp Suất Hai Pít-Tông</text>
          <text x="292" y="76" font-size="9.4" fill="#d97706" font-weight="700">• Quả cân trên S₁: m = ${m.toFixed(2)} kg</text>
          <text x="292" y="98" font-size="9.4" fill="var(--fg)">• Áp suất tăng: Δp = ${dpPa.toFixed(0)} Pa</text>
          ${st >= 1 ? `<text x="292" y="122" font-size="9.3" font-weight="700" fill="#0284c7">• 40·x₁ = 60·x₂ (Δh = x₁ + x₂)</text>` : ''}
          ${st >= 2 ? `<text x="292" y="144" font-size="9.4" font-weight="800" fill="#dc2626">• Với m = 1.20 kg ⇒ Δp = 3000 Pa</text>` : ''}
          ${st >= 3 ? `<text x="292" y="168" font-size="9.4" font-weight="800" fill="#7c3aed">• D·g·Δh = 3000 ⇒ 10⁴·Δh = 3000</text>` : ''}
          ${st === 4 ? badgeStage4(292, 198, 196, 'Chênh độ cao Δh = 30.0 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Quả cân <code>1.20 kg</code> trên <code>S₁ = 40 cm²</code> tạo <code>Δp = 3000 Pa</code> ⇒ Cột nước chênh lệch <b>Δh = 30.0 cm</b>!`
          : `Với quả cân thử <code>m = ${m.toFixed(2)} kg</code>: pít-tông nhỏ hạ <code>x₁ = ${x1Cm.toFixed(1)} cm</code>, pít-tông lớn nâng <code>x₂ = ${x2Cm.toFixed(1)} cm</code>.`;
        return { valText: `m = ${m.toFixed(2)} kg`, svgBody, readoutHtml };
      }
    });
  };

  /* 207-3: Phương trình liên tục ống dòng thu hẹp Venturi S1 v1 = S2 v2 */
  window.VARIANT_STAGE_CAPTIONS['207-3'] = {
    title: 'Ống Dòng Thu Hẹp Venturi & Phương Trình Liên Tục S₁v₁ = S₂v₂',
    guide: 'Kéo thanh trượt tốc độ dòng nước đầu vào <code>v₁</code> ở đoạn ống rộng để quan sát các vectơ vận tốc dòng chảy tăng vọt qua cổ ống thu hẹp theo bình phương tỉ số đường kính.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Dòng nước không nén được chảy ổn định từ đoạn ống rộng đường kính <code>d₁ = 6.0 cm</code> sang đoạn vòi hẹp <code>d₂ = 2.0 cm</code>. Kéo thử tốc độ dòng vào <code>v₁</code>!',
      '👣 <b>Bước 1/4:</b> Bảo toàn lưu lượng thể tích qua mọi mặt cắt trong cùng một đơn vị thời gian: <code>Q = S₁ v₁ = S₂ v₂</code>.',
      '🔎 <b>Bước 2/4:</b> Vì tiết diện hình tròn <code>S = πd² ÷ 4</code> tỉ lệ với <b>bình phương</b> đường kính nên <code>S₁ ÷ S₂ = (6.0 ÷ 2.0)² = 9 lần</code> (không phải 3 lần!).',
      '📐 <b>Bước 3/4:</b> Tại <code>v₁ = 0.80 m/s</code>, tốc độ dòng chảy tại vòi hẹp tăng vọt gấp 9 lần: <code>v₂ = 9 × v₁ = 9 × 0.80</code>.',
      '🎯 <b>Bước 4/4:</b> Quan sát chùm vectơ vận tốc dài vọt tại cổ thắt Venturi: phương trình liên tục <code>v₂ = (d₁/d₂)²·v₁ = 9 × 0.80</code> chốt tốc độ phun <b>v₂ = 7.20 m/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['207-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚿 Tốc độ dòng nước tại đoạn ống rộng <code>v₁</code>:',
      min: 0.30, max: 0.90, step: 0.10, initVal: 0.50,
      stageValues: [0.50, 0.60, 0.80, 0.80, 0.80],
      render(v1, st) {
        const v2 = 9 * v1;
        const len1 = 18 + v1 * 24;
        const len2 = 42 + v1 * 88;

        const svgBody = `
          <path d="M 42 46 L 198 46 C 250 46, 266 80, 314 80 L 474 80 L 474 114 L 314 114 C 266 114, 250 148, 198 148 L 42 148 Z" fill="rgba(14,165,233,0.22)" stroke="var(--fg)" stroke-width="2.2"/>
          <ellipse cx="62" cy="97" rx="10" ry="51" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 2"/>
          <ellipse cx="452" cy="97" rx="5" ry="17" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="1.5" stroke-dasharray="3 2"/>

          ${[-34, -17, 0, 17, 34].map(dy => `
            <path d="M 44 ${(97 + dy).toFixed(1)} L 196 ${(97 + dy).toFixed(1)} C 248 ${(97 + dy).toFixed(1)}, 268 ${(97 + dy * 0.32).toFixed(1)}, 316 ${(97 + dy * 0.32).toFixed(1)} L 472 ${(97 + dy * 0.32).toFixed(1)}" fill="none" stroke="rgba(2,132,199,0.42)" stroke-width="1.3"/>
          `).join('')}

          <line x1="102" y1="97" x2="${(102 + len1).toFixed(1)}" y2="97" stroke="#0284c7" stroke-width="3" marker-end="url(#arr-blue)"/>
          <text x="126" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">v₁ = ${v1.toFixed(2)} m/s</text>
          <text x="126" y="165" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Đoạn rộng d₁ = 6.0 cm</text>

          <line x1="322" y1="97" x2="${clamp(322 + len2, 350, 444).toFixed(1)}" y2="97" stroke="#059669" stroke-width="3" marker-end="url(#arr-green)"/>
          <text x="392" y="68" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">${st === 4 || Math.abs(v1 - 0.8) > 0.01 ? `v₂ = ${v2.toFixed(2)} m/s` : 'v₂ = 9 × v₁'}</text>
          <text x="392" y="134" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Vòi hẹp d₂ = 2.0 cm</text>

          <rect x="22" y="176" width="476" height="84" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="38" y="198" font-size="9.9" font-weight="800" fill="var(--fg)">Bảo Toàn Lưu Lượng Thể Tích: Q = S₁·v₁ = S₂·v₂ (Chất lỏng không nén được)</text>
          ${st === 0 ? `<text x="260" y="232" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0284c7">Tại v₁ = ${v1.toFixed(2)} m/s: các đường dòng ép sát nhau khi chui vào cổ hẹp d₂!</text>` : ''}
          ${st === 1 ? `<text x="260" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">Bước 1: Tiết diện ống tròn S = πd²/4 tỉ lệ với bình phương đường kính</text>` : ''}
          ${st === 2 ? `<text x="260" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7c3aed">Bước 2: Tỉ số tiết diện S₁ ÷ S₂ = (d₁ ÷ d₂)² = (6.0 ÷ 2.0)² = 9 lần</text>` : ''}
          ${st === 3 ? `<text x="260" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">Bước 3: Suy ra v₂ = 9 × v₁ = 9 × 0.80 m/s</text>` : ''}
          ${st === 4 ? badgeStage4(146, 216, 228, 'Tốc độ vòi hẹp: v₂ = 7.20 m/s') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tỉ số diện tích <code>(6.0 ÷ 2.0)² = 9</code> khuếch đại tốc độ dòng từ <code>0.80 m/s</code> lên <b>v₂ = 7.20 m/s</b>!`
          : `Với tốc độ đầu vào thử <code>v₁ = ${v1.toFixed(2)} m/s</code>: lưu lượng thể tích qua ống đạt <code>Q = ${(Math.PI * 9 * v1 * 100).toFixed(0)} cm³/s</code>.`;
        return { valText: `v₁ = ${v1.toFixed(2)} m/s`, svgBody, readoutHtml };
      }
    });
  };

  /* 207-4: Cục nước đá ngậm bi hợp kim 160 g (D = 8.0 g/cm³) tan trong bình S = 70 cm² */
  window.VARIANT_STAGE_CAPTIONS['207-4'] = {
    title: 'Cục Nước Đá Ngậm Bi Hợp Kim Tan Hết & Độ Hạ Mực Nước Bình Trụ',
    guide: 'Kéo thanh trượt tiến trình truyền nhiệt làm tan cục nước đá ngậm bi hợp kim trong cốc trụ để thấy riêng phần đá tan giữ nguyên mức nước còn viên bi chìm làm nước hạ xuống.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Cục nước đá gắn chặt viên bi hợp kim tối màu (<code>m<sub>k</sub> = 160 g, D<sub>k</sub> = 8.00 g/cm³</code>) đang nổi cân bằng trong cốc trụ <code>S = 70 cm²</code>. Kéo thanh trượt tiến trình đá tan!',
      '👣 <b>Bước 1/4:</b> Khi hệ đang nổi cân bằng: tổng thể tích nước bị chiếm chỗ là <code>V₁ = (m<sub>đ</sub> + 160) ÷ 1.00 = m<sub>đ</sub>/D<sub>n</sub> + 160 cm³</code>.',
      '🔎 <b>Bước 2/4:</b> Phần nước do riêng cục đá tan ra có thể tích đúng bằng <code>m<sub>đ</sub>/D<sub>n</sub></code> — tự bù vừa khít phần đá từng chiếm chỗ!',
      '📐 <b>Bước 3/4:</b> Khi đá tan hết, viên bi hợp kim chìm xuống đáy chỉ còn chiếm thể tích thật <code>V<sub>k</sub> = 160 ÷ 8.00 = 20 cm³</code> ⇒ Hụt đi <code>ΔV = 160 − 20 = 140 cm³</code>!',
      '🎯 <b>Bước 4/4:</b> Trên tiết diện cốc <code>S = 70 cm²</code>, mực nước hạ xuống một đoạn <code>140 ÷ 70 = 2.0 cm</code> = <b>20 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['207-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔥 Tiến trình truyền nhiệt làm tan khối nước đá:',
      min: 0, max: 100, step: 10, initVal: 30,
      stageValues: [30, 50, 70, 90, 100],
      render(pct, st) {
        const sunken = st >= 3 || pct >= 80;
        const y0 = 84;
        const wy = sunken ? 106 : y0;
        const iceR = clamp((1 - pct / 95) * 34, 0, 34);
        const ballY = sunken ? 235 : 98;

        const svgBody = `
          <rect x="58" y="${wy}" width="168" height="${248 - wy}" fill="rgba(14,165,233,0.25)"/>
          <path d="M 52 40 L 58 44 L 58 244 Q 58 250 64 250 L 220 250 Q 226 250 226 244 L 226 40 L 232 40" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round"/>
          ${[68, 98, 128, 158, 188, 218].map(gy => `<line x1="58" y1="${gy}" x2="67" y2="${gy}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}

          <line x1="58" y1="${y0}" x2="226" y2="${y0}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="58" y1="${wy}" x2="226" y2="${wy}" stroke="#0284c7" stroke-width="2.2"/>
          <text x="142" y="28" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">Bình trụ S = 70 cm²</text>

          ${!sunken && iceR > 6 ? `
            <polygon points="${(142 - iceR).toFixed(1)},${(wy - 8).toFixed(1)} ${(142 + iceR).toFixed(1)},${(wy - 10).toFixed(1)} ${(142 + iceR * 0.92).toFixed(1)},${(wy + iceR * 1.3).toFixed(1)} ${(142 - iceR * 0.92).toFixed(1)},${(wy + iceR * 1.25).toFixed(1)}" fill="rgba(186,230,253,0.78)" stroke="#0284c7" stroke-width="1.6"/>
            <line x1="94" y1="128" x2="94" y2="96" stroke="#059669" stroke-width="2.1" marker-end="url(#arr-green)"/>
          ` : ''}

          <circle cx="142" cy="${ballY}" r="12" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.5"/>
          <text x="142" y="${ballY + 3.4}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Bi</text>

          ${sunken ? `
            <line x1="142" y1="220" x2="142" y2="196" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-violet)"/>
            <line x1="238" y1="${y0}" x2="238" y2="${wy}" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-red)"/>
            <text x="246" y="99" font-size="9.3" font-weight="800" fill="#dc2626">ΔH</text>
          ` : `
            <line x1="190" y1="96" x2="190" y2="128" stroke="#dc2626" stroke-width="2.1" marker-end="url(#arr-red)"/>
          `}

          <rect x="276" y="26" width="226" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="290" y="50" font-size="10.1" font-weight="800" fill="var(--fg)">So Sánh Hai Trạng Thái Cân Bằng</text>
          <text x="290" y="76" font-size="9.4" fill="var(--fg)">• Bi hợp kim: 160 g (8.00 g/cm³)</text>
          <text x="290" y="98" font-size="9.4" fill="#0284c7" font-weight="700">• Pha: ${sunken ? 'Đá tan hết, bi chìm đáy' : 'Khối đá ngậm bi đang nổi'}</text>
          ${st >= 1 ? `<text x="290" y="122" font-size="9.3" font-weight="700" fill="#d97706">• Lúc nổi: bi ép chiếm 160 cm³ nước</text>` : ''}
          ${st >= 2 ? `<text x="290" y="144" font-size="9.3" font-weight="700" fill="#059669">• Đá tan tự lấp khít chỗ đá chìm!</text>` : ''}
          ${st >= 3 ? `<text x="290" y="168" font-size="9.4" font-weight="800" fill="#7c3aed">• Chìm đáy: V(bi)=20 cm³ ⇒ ΔV=140 cm³</text>` : ''}
          ${st === 4 ? badgeStage4(290, 198, 198, 'Hạ xuống ΔH = 20 mm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Thể tích chiếm chỗ giảm <code>ΔV = 160 − 20 = 140 cm³</code> trên đáy <code>S = 70 cm²</code> ⇒ Mực nước hạ <code>2.0 cm</code> = <b>20 mm</b>!`
          : `Tiến trình tan đá <code>${pct}%</code>: ${!sunken ? 'khối đá vẫn đủ sức giữ viên bi nổi cân bằng nên mực nước giữ nguyên ở vạch đỏ' : 'viên bi hợp kim đã rời khỏi băng chìm xuống đáy cốc làm mực nước sụt giảm'}.`;
        return { valText: `${pct}%`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 208 — SÓNG CƠ, THANG LOGARIT DECIBEL & HIỆU ỨNG DOPPLER (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT[208] = window.VIZ_STAGE_CAPTIONS_EXT.phys_208_decibel = [
    '🖼️ <b>Bước 0/4 (Gợn sóng mặt nước):</b> Nguồn rung điều hòa tạo các vòng gợn sóng tròn đồng tâm; đo dọc phương truyền thấy <code>7</code> đỉnh sóng liên tiếp cách nhau <code>24.0 cm</code>. Kéo thử tần số <code>f</code>!',
    '👣 <b>Bước 1/4 (Bẫy trồng cây 7 đỉnh = 6λ):</b> Giữa <code>7</code> đỉnh sóng liên tiếp chỉ có đúng <code>7 − 1 = 6</code> khoảng bước sóng (<code>6λ = 24.0 cm</code>)!',
    '🔎 <b>Bước 2/4 (Tính bước sóng λ):</b> Chia khoảng cách tổng cho 6 khoảng thu được bước sóng <code>λ = 24.0 ÷ 6 = 4.0 cm</code>.',
    '📐 <b>Bước 3/4 (Công thức truyền sóng tại f = 5.0 Hz):</b> Mỗi giây nguồn phát ra <code>5.0</code> bước sóng nên <code>v = λ × f = 4.0 cm × 5.0 Hz</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Quan sát thước đo 6 khoảng bước sóng tròn đồng tâm ứng với <code>f = 5.0 Hz</code>: công thức <code>v = λ·f = 4.0 × 5.0</code> chốt tốc độ sóng <b>v = 20.0 cm/s</b>!'
  ];

  window.VIZ_REGISTRY.phys_208_decibel = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌊 Tần số rung của mũi nhọn trên mặt hồ <code>f</code>:',
      min: 2.0, max: 6.0, step: 0.5, initVal: 3.0,
      stageValues: [3.0, 4.0, 5.0, 5.0, 5.0],
      render(f, st) {
        const vCur = 4.0 * f;
        let sinePath = 'M 220 138';
        for (let px = 220; px <= 472; px += 2) {
          const rad = ((px - 224) / 40) * 2 * Math.PI;
          const py = 138 - 26 * Math.cos(rad);
          sinePath += ` L ${px} ${py.toFixed(1)}`;
        }

        const svgBody = `
          <rect x="18" y="26" width="166" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="101" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Gợn Sóng Tròn (f=${f.toFixed(1)}Hz)</text>
          ${[13, 26, 39, 52, 65].map(r => `<circle cx="101" cy="144" r="${r}" fill="none" stroke="#0284c7" stroke-width="1.6"/>`).join('')}
          ${[19.5, 32.5, 45.5, 58.5].map(r => `<circle cx="101" cy="144" r="${r}" fill="none" stroke="rgba(2,132,199,0.35)" stroke-width="1" stroke-dasharray="3 3"/>`).join('')}
          <circle cx="101" cy="144" r="3.8" fill="#dc2626"/>
          <line x1="101" y1="144" x2="172" y2="144" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <text x="101" y="234" text-anchor="middle" font-size="9.2" fill="var(--muted)">Nhìn từ trên mặt hồ</text>

          <rect x="196" y="26" width="306" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="349" y="48" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Mặt Cắt Sóng Ngang: 7 Đỉnh Sóng Liên Tiếp</text>
          <line x1="212" y1="138" x2="486" y2="138" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="${sinePath}" fill="none" stroke="#0284c7" stroke-width="2.4"/>

          ${[0, 1, 2, 3, 4, 5, 6].map(k => {
            const cx = 224 + k * 40;
            return `
              <circle cx="${cx}" cy="112" r="3.6" fill="#dc2626"/>
              <text x="${cx}" y="101" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">#${k + 1}</text>
            `;
          }).join('')}

          ${st >= 1 ? `
            <line x1="224" y1="76" x2="464" y2="76" stroke="#d97706" stroke-width="1.8" marker-start="url(#arr-amber)" marker-end="url(#arr-amber)"/>
            <text x="344" y="68" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">7 đỉnh liên tiếp = 6 khoảng λ = 24.0 cm</text>
          ` : ''}
          ${st >= 2 ? `
            <line x1="224" y1="180" x2="264" y2="180" stroke="#059669" stroke-width="2" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
            <text x="349" y="196" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">1 bước sóng: λ = 24.0 ÷ 6 = 4.0 cm</text>
          ` : ''}
          ${st === 3 ? pillNote(234, 210, 230, 'v = λ × f = 4.0 cm × 5.0 Hz', '#7c3aed') : ''}
          ${st === 4 ? badgeStage4(238, 208, 222, 'Tốc độ sóng v = 20.0 cm/s') : ''}
        `;

        const readoutHtml = st === 4
          ? `<code>7</code> đỉnh liên tiếp chứa <code>6λ = 24.0 cm ⇒ λ = 4.0 cm</code>; nhân với <code>f = 5.0 Hz</code> cho <b>v = 20.0 cm/s</b>!`
          : `Với tần số thử <code>f = ${f.toFixed(1)} Hz</code> trên hệ sóng có <code>7</code> gợn lồi cách nhau <code>24.0 cm</code>${f === 5 ? ': đã đúng tần số của đề bài!' : ` (tốc độ ứng với tần số thử này là <code>${vCur.toFixed(1)} cm/s</code>)`}.`;
        return { valText: `f = ${f.toFixed(1)} Hz`, svgBody, readoutHtml };
      }
    });
  };

  /* 208-2: Sóng cầu đẳng hướng & Thang logarit Decibel 80 dB -> 60 dB */
  window.VARIANT_STAGE_CAPTIONS['208-2'] = {
    title: 'Sóng Âm Cầu Đẳng Hướng I ~ 1/r² & Thang Đo Logarit Decibel (dB)',
    guide: 'Kéo thanh trượt dịch chuyển micro thu âm ra xa nguồn âm điểm đẳng hướng để quan sát mặt cầu năng lượng giãn rộng theo <code>1/r²</code> và chỉ số mức âm giảm theo thang lôgarit <code>dB</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nguồn âm điểm phát đẳng hướng cho mức cường độ âm <code>L<sub>A</sub> = 80 dB</code> tại <code>r<sub>A</sub> = 3.0 m</code>. Kéo dịch chuyển máy đo âm <code>M</code> ra xa nguồn!',
      '👣 <b>Bước 1/4:</b> Mức âm giảm từ <code>80 dB</code> xuống <code>60 dB</code> (<code>ΔL = 20 dB = 2 B</code>) nghĩa là cường độ âm <code>I</code> giảm <code>10² = 100 lần</code> (<code>I<sub>A</sub> ÷ I<sub>B</sub> = 100</code>)!',
      '🔎 <b>Bước 2/4:</b> Do năng lượng trải đều trên mặt cầu diện tích <code>4πr²</code> nên <code>I ~ 1/r² ⇒ (r<sub>B</sub> ÷ r<sub>A</sub>)² = I<sub>A</sub> ÷ I<sub>B</sub> = 100</code>.',
      '📐 <b>Bước 3/4:</b> Lấy căn bậc hai hai vế: khoảng cách phải tăng gấp <code>√100 = 10 lần</code> so với mốc <code>r<sub>A</sub> = 3.0 m</code>.',
      '🎯 <b>Bước 4/4:</b> Khi vạch báo trên máy đo âm <code>M</code> chạm ngưỡng <code>60 dB</code> trên đường suy giảm lôgarit, khoảng cách tới nguồn âm chốt tại <code>r<sub>B</sub> = 10 × 3.0</code> = <b>30.0 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['208-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎤 Khoảng cách từ micro thu âm tới nguồn <code>r</code>:',
      min: 3.0, max: 33.0, step: 1.5, initVal: 9.0,
      stageValues: [9.0, 15.0, 24.0, 30.0, 30.0],
      render(r, st) {
        const Lr = 80 - 20 * Math.log10(r / 3.0);
        const sc = 6.8;
        const sx = 46, sy = 136;
        const xA = sx + 3.0 * sc;
        const xM = sx + r * sc;
        const nSeg = clamp(Math.round((Lr - 50) / 4), 1, 8);

        const svgBody = `
          <rect x="18" y="26" width="276" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="156" y="48" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Mặt Cầu Đẳng Hướng S = 4πr²</text>

          <rect x="28" y="130" width="8" height="12" rx="1.5" fill="#475569"/>
          <polygon points="36,130 48,120 48,152 36,142" fill="#0284c7"/>
          <line x1="${sx}" y1="${sy}" x2="280" y2="${sy}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 3"/>

          ${[3, 9, 15, 22, 30].map(rm => {
            const rad = rm * sc;
            const dy = clamp(rad * 0.42, 16, 62);
            return `<path d="M ${(sx + rad * 0.92).toFixed(1)} ${(sy - dy).toFixed(1)} Q ${(sx + rad * 1.04).toFixed(1)} ${sy} ${(sx + rad * 0.92).toFixed(1)} ${(sy + dy).toFixed(1)}" fill="none" stroke="rgba(2,132,199,0.34)" stroke-width="1.4"/>`;
          }).join('')}

          <circle cx="${xA.toFixed(1)}" cy="${sy}" r="4.5" fill="#d97706"/>
          <line x1="${xA.toFixed(1)}" y1="${sy - 5}" x2="88" y2="92" stroke="#d97706" stroke-width="1.2"/>
          <text x="92" y="88" font-size="9.3" font-weight="800" fill="#d97706">A (3.0 m: 80 dB)</text>

          <circle cx="${xM.toFixed(1)}" cy="${sy}" r="5.5" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>
          <text x="${clamp(xM, 90, 242).toFixed(1)}" y="170" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">M (${r.toFixed(1)} m)</text>
          <text x="156" y="232" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">${st >= 1 ? 'Giảm 20 dB ⇔ I giảm 10² = 100 lần' : 'L = 10·log₁₀(I / I₀) giảm logarit theo r'}</text>

          <rect x="304" y="26" width="198" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="403" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">Máy Đo Mức Cường Độ Âm</text>
          <rect x="324" y="60" width="158" height="34" rx="6" fill="#0f172a"/>
          <text x="403" y="82" text-anchor="middle" font-size="11.4" font-weight="800" fill="#38bdf8">L = ${Lr.toFixed(1)} dB</text>

          ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `
            <rect x="${324 + i * 20}" y="104" width="17" height="12" rx="2" fill="${i < nSeg ? (i >= 6 ? '#dc2626' : (i >= 3 ? '#f59e0b' : '#10b981')) : 'rgba(148,163,184,0.22)'}"/>
          `).join('')}

          <text x="318" y="140" font-size="9.3" fill="var(--fg)">• Mốc A: r(A) = 3.0 m (80 dB)</text>
          ${st >= 2 ? `<text x="318" y="162" font-size="9.3" font-weight="700" fill="#0284c7">• [r(B) ÷ r(A)]² = I(A) ÷ I(B) = 100</text>` : ''}
          ${st >= 3 ? `<text x="318" y="184" font-size="9.4" font-weight="800" fill="#059669">• r(B) = 10 × 3.0 m (L = 60 dB)</text>` : ''}
          ${st === 4 ? badgeStage4(318, 200, 172, 'Điểm B: r(B) = 30 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Để giảm <code>20 dB</code> (<code>I</code> giảm <code>100 lần</code>), khoảng cách phải tăng <code>√100 = 10 lần</code> ⇒ <b>r<sub>B</sub> = 30 m</b>!`
          : `Tại vị trí micro <code>r = ${r.toFixed(1)} m</code>: mức cường độ âm đo được là <code>L = ${Lr.toFixed(2)} dB</code> (mục tiêu cần giảm về <code>60.0 dB</code>).`;
        return { valText: `r = ${r.toFixed(1)} m`, svgBody, readoutHtml };
      }
    });
  };

  /* 208-3: Ống thủy tinh cộng hưởng âm cột khí f = 425 Hz, l1 = 20.0 cm -> v = 340 m/s */
  window.VARIANT_STAGE_CAPTIONS['208-3'] = {
    title: 'Thí Nghiệm Âm Thoa & Ống Thủy Tinh Cộng Hưởng Cột Khí Trong Bình Nước',
    guide: 'Kéo thanh trượt thay đổi chiều dài cột khí <code>ℓ</code> trong ống thủy tinh cắm vào bình nước dưới âm thoa để bắt đúng đỉnh cộng hưởng âm to nhất ứng với 1/4 bước sóng dừng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Âm thoa <code>f = 425 Hz</code> rung sát miệng ống thủy tinh thẳng đứng cắm trong bình nước. Kéo hạ mực nước để thay đổi chiều dài cột khí <code>ℓ</code>!',
      '👣 <b>Bước 1/4:</b> Mặt nước đóng vai trò đầu phản xạ kín (<b>Nút dao động N</b>), còn miệng ống hở sát âm thoa đóng vai trò <b>Bụng dao động A</b>.',
      '🔎 <b>Bước 2/4:</b> Âm cộng hưởng nghe to nhất lần đầu tiên khi cột khí ngắn nhất chứa đúng một phần tư bó sóng dừng: <code>ℓ₁ = λ ÷ 4 = 20.0 cm = 0.20 m</code>!',
      '📐 <b>Bước 3/4:</b> Suy ra bước sóng âm trong không khí <code>λ = 4 × 0.20 = 0.80 m</code>, thay vào công thức <code>v = λ × f = 0.80 × 425</code>.',
      '🎯 <b>Bước 4/4:</b> Tại chiều dài cột khí cộng hưởng 1/4 bó sóng dừng <code>ℓ₁ = 0.20 m</code> dưới âm thoa <code>425 Hz</code>, hệ thức <code>v = 4ℓ₁·f</code> chốt tốc độ truyền âm <b>v = 340 m/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['208-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Chiều dài cột khí trong ống cộng hưởng <code>ℓ</code>:',
      min: 8.0, max: 26.0, step: 1.0, initVal: 13.0,
      stageValues: [13.0, 17.0, 20.0, 20.0, 20.0],
      render(Lcm, st) {
        const topY = 58;
        const sc = 5.4;
        const yWat = topY + Lcm * sc;
        const isRes = Math.abs(Lcm - 20.0) < 0.4;
        const amp = 4 + 16 * Math.exp(-Math.pow((Lcm - 20.0) / 2.8, 2));

        let envL = `M ${(136 - amp).toFixed(1)} ${topY}`;
        let envR = `M ${(136 + amp).toFixed(1)} ${topY}`;
        for (let s = 1; s <= 16; s++) {
          const fr = s / 16;
          const yy = topY + fr * (yWat - topY);
          const dx = amp * Math.cos(fr * Math.PI * 0.5);
          envL += ` L ${(136 - dx).toFixed(1)} ${yy.toFixed(1)}`;
          envR += ` L ${(136 + dx).toFixed(1)} ${yy.toFixed(1)}`;
        }

        const svgBody = `
          <line x1="136" y1="14" x2="136" y2="25" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 124 46 L 124 31 Q 124 25 136 25 Q 148 25 148 31 L 148 46" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
          <path d="M 116 28 Q 112 36 116 44 M 156 28 Q 160 36 156 44" fill="none" stroke="#d97706" stroke-width="1.5"/>
          <text x="204" y="38" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d97706">f = 425 Hz</text>

          <rect x="74" y="${yWat.toFixed(1)}" width="124" height="${(248 - yWat).toFixed(1)}" fill="rgba(14,165,233,0.28)"/>
          <line x1="74" y1="${yWat.toFixed(1)}" x2="198" y2="${yWat.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>
          <path d="M 70 92 L 74 92 L 74 244 Q 74 250 80 250 L 192 250 Q 198 250 198 244 L 198 92 L 202 92" fill="none" stroke="var(--fg)" stroke-width="2"/>

          <line x1="112" y1="${topY}" x2="112" y2="238" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="160" y1="${topY}" x2="160" y2="238" stroke="#0284c7" stroke-width="2.4"/>
          ${[0, 5, 10, 15, 20, 25].map(cm => `<line x1="160" y1="${(topY + cm * sc).toFixed(1)}" x2="167" y2="${(topY + cm * sc).toFixed(1)}" stroke="var(--muted)" stroke-width="1.1"/>`).join('')}

          <path d="${envL}" fill="none" stroke="${isRes ? '#059669' : '#7c3aed'}" stroke-width="2.2"/>
          <path d="${envR}" fill="none" stroke="${isRes ? '#059669' : '#7c3aed'}" stroke-width="2.2" stroke-dasharray="4 2"/>
          <circle cx="136" cy="${yWat.toFixed(1)}" r="3.8" fill="#dc2626"/>

          <line x1="56" y1="${topY}" x2="56" y2="${yWat.toFixed(1)}" stroke="#059669" stroke-width="1.7" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
          <text x="36" y="${((topY + yWat) / 2 + 3).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">ℓ=${Lcm}cm</text>

          <rect x="268" y="26" width="234" height="226" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="282" y="50" font-size="10.1" font-weight="800" fill="var(--fg)">Sóng Dừng Cột Khí Một Đầu Kín</text>
          <text x="282" y="76" font-size="9.5" fill="var(--fg)">• Tần số âm thoa: f = 425 Hz</text>
          <text x="282" y="98" font-size="9.5" fill="#0284c7" font-weight="700">• Cột khí đang mở: ℓ = ${Lcm.toFixed(1)} cm</text>
          <text x="282" y="120" font-size="9.5" font-weight="800" fill="${isRes ? '#059669' : 'var(--muted)'}">• Âm thanh: ${isRes ? 'TO CỰC ĐẠI (Lần 1)!' : 'Âm nhỏ (lệch cộng hưởng)'}</text>
          ${st >= 1 ? `<text x="282" y="144" font-size="9.3" font-weight="700" fill="#dc2626">• Mặt nước = Nút • Miệng ống = Bụng</text>` : ''}
          ${st >= 2 ? `<text x="282" y="166" font-size="9.4" font-weight="800" fill="#059669">• Cộng hưởng #1: ℓ₁ = λ/4 = 0.20 m</text>` : ''}
          ${st === 3 ? `<text x="282" y="188" font-size="9.4" font-weight="800" fill="#7c3aed">• λ = 0.80 m ⇒ v = 0.80 × 425</text>` : ''}
          ${st === 4 ? badgeStage4(282, 198, 206, 'Tốc độ âm v = 340 m/s') : ''}
        `;

        const readoutHtml = st === 4
          ? `Cộng hưởng đầu tiên tại <code>ℓ₁ = λ/4 = 0.20 m ⇒ λ = 0.80 m</code>; nhân <code>425 Hz</code> cho <b>v = 340 m/s</b>!`
          : `Tại chiều dài cột khí <code>ℓ = ${Lcm.toFixed(1)} cm</code>: ${isRes ? '<b>miệng ống rơi đúng vào bụng sóng dừng nên âm cộng hưởng vang to nhất!</b>' : 'sóng phản xạ từ mặt nước chưa đồng pha tối ưu với âm thoa ở miệng ống.'}`;
        return { valText: `ℓ = ${Lcm.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 208-4: Hiệu ứng Doppler xe cứu thương vượt qua người đứng yên */
  window.VARIANT_STAGE_CAPTIONS['208-4'] = {
    title: 'Mặt Sóng Nén – Giãn Doppler & Độ Nhảy Tần Số Khi Xe Cứu Thương Vượt Qua',
    guide: 'Kéo thanh trượt tọa độ xe cứu thương <code>x</code> đi ngang qua người đứng bên đường để quan sát các vòng mặt sóng bị nén ngắn phía trước đầu xe và giãn rộng phía sau đuôi xe.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Xe cứu thương phát còi <code>f₀ = 864 Hz</code> chạy thẳng đều với <code>v<sub>s</sub> = 20 m/s</code> qua người đứng yên bên đường (<code>v = 340 m/s</code>). Kéo thử tọa độ xe <code>x</code>!',
      '👣 <b>Bước 1/4:</b> Khi xe tiến lại gần (<code>x &lt; 0</code>): mặt sóng phía trước bị nén ngắn làm tần số tăng lên <code>f<sub>tiến</sub> = 864 × 340 ÷ (340 − 20) = 918 Hz</code>.',
      '🔎 <b>Bước 2/4:</b> Khi xe đã vượt qua chạy ra xa (<code>x &gt; 0</code>): mặt sóng phía sau giãn rộng làm tần số hạ xuống <code>f<sub>lùi</sub> = 864 × 340 ÷ (340 + 20) = 816 Hz</code>.',
      '📐 <b>Bước 3/4:</b> Ngay khoảnh khắc xe vượt ngang qua người nghe, cao độ tiếng còi sụt giảm đột ngột một lượng <code>Δf = f<sub>tiến</sub> − f<sub>lùi</sub> = 918 − 816</code>.',
      '🎯 <b>Bước 4/4:</b> Quan sát bậc nhảy sụt tần số trên đồ thị Doppler khi xe vượt qua mốc <code>x = 0</code>: độ giảm tần số nghe thấy là <code>Δf = 918 − 816</code> = <b>102 Hz</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['208-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🚑 Tọa độ xe cứu thương <code>x</code> so với người nghe (x = 0):',
      min: -60, max: 60, step: 10, initVal: -40,
      stageValues: [-40, -20, 30, 40, 40],
      render(pos, st) {
        const obsX = 260;
        const ambX = obsX + pos * 2.1;
        const sirenX = ambX + 4;
        const sirenY = 81;
        const gx = (xv) => 260 + (xv / 65) * 195;

        const svgBody = `
          <clipPath id="doppler-sky-208">
            <rect x="19" y="15" width="482" height="99" rx="9"/>
          </clipPath>

          <rect x="18" y="14" width="484" height="114" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <line x1="28" y1="114" x2="492" y2="114" stroke="var(--fg)" stroke-width="2"/>

          <g clip-path="url(#doppler-sky-208)">
            ${[1, 2, 3, 4, 5, 6, 7].map(k => {
              const cxk = sirenX - k * 7.5;
              const rk = k * 15.5;
              return `
                <circle cx="${cxk.toFixed(1)}" cy="${sirenY}" r="${rk.toFixed(1)}" fill="none" stroke="${pos < 0 ? '#0284c7' : '#d97706'}" stroke-width="1.35" opacity="${(0.82 - k * 0.07).toFixed(2)}"/>
                <circle cx="${cxk.toFixed(1)}" cy="${sirenY}" r="1.3" fill="var(--muted)" opacity="0.55"/>
              `;
            }).join('')}
          </g>

          <text x="30" y="30" font-size="9.1" font-weight="700" fill="#d97706">← Phía sau: λ giãn dài</text>
          <text x="${obsX}" y="30" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Người nghe (x = 0)</text>
          <text x="490" y="30" text-anchor="end" font-size="9.1" font-weight="700" fill="#0284c7">Phía trước: λ nén ngắn →</text>

          <circle cx="${obsX}" cy="88" r="5" fill="#059669"/>
          <line x1="${obsX}" y1="93" x2="${obsX}" y2="114" stroke="#059669" stroke-width="2.4"/>
          <line x1="${obsX}" y1="38" x2="${obsX}" y2="124" stroke="#059669" stroke-width="1.1" stroke-dasharray="3 3"/>

          <g transform="translate(${ambX.toFixed(1)}, 96)">
            <rect x="-20" y="-12" width="40" height="20" rx="4" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
            <polygon points="10,-9 18,-9 18,-1 10,-1" fill="#bae6fd"/>
            <line x1="-8" y1="-2" x2="0" y2="-2" stroke="#ffffff" stroke-width="2.3"/>
            <line x1="-4" y1="-6" x2="-4" y2="2" stroke="#ffffff" stroke-width="2.3"/>
            <circle cx="4" cy="-15" r="3.2" fill="#dc2626"/>
            <circle cx="-11" cy="10" r="3.6" fill="#0f172a"/>
            <circle cx="11" cy="10" r="3.6" fill="#0f172a"/>
          </g>
          <line x1="${(ambX + 23).toFixed(1)}" y1="96" x2="${(ambX + 46).toFixed(1)}" y2="96" stroke="#dc2626" stroke-width="1.9" marker-end="url(#arr-red)"/>

          <line x1="68" y1="146" x2="68" y2="242" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="68" y1="242" x2="486" y2="242" stroke="var(--fg)" stroke-width="1.6"/>
          <text x="20" y="154" font-size="9.4" font-weight="800" fill="var(--fg)">f (Hz)</text>
          <text x="276" y="262" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Vị trí xe cứu thương x (vₛ = 20 m/s →)</text>

          <line x1="68" y1="194" x2="478" y2="194" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="60" y="197.5" text-anchor="end" font-size="9.2" font-weight="700" fill="var(--muted)">864</text>

          <polyline points="68,164 ${obsX},164 ${obsX},224 468,224" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <circle cx="${gx(pos).toFixed(1)}" cy="${pos <= 0 ? 164 : 224}" r="5.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>

          <text x="160" y="155" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">${st >= 1 ? 'f(tiến) = 918 Hz' : 'f(tiến) &gt; f₀'}</text>
          <text x="368" y="236" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">${st >= 2 ? 'f(lùi) = 816 Hz' : 'f(lùi) &lt; f₀'}</text>

          ${st >= 3 ? `
            <line x1="${obsX}" y1="166" x2="${obsX}" y2="222" stroke="#7c3aed" stroke-width="2.2" marker-start="url(#arr-violet)" marker-end="url(#arr-violet)"/>
          ` : ''}
          ${st === 3 ? `<text x="368" y="182" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7c3aed">Δf = 918 − 816</text>` : ''}
          ${st === 4 ? badgeStage4(280, 148, 212, 'Độ giảm Δf = 102 Hz') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tần số sụt giảm từ <code>f<sub>tiến</sub> = 918 Hz</code> xuống <code>f<sub>lùi</sub> = 816 Hz</code> ⇒ Độ nhảy Doppler <b>Δf = 102 Hz</b>!`
          : `Xe đang ở tọa độ <code>x = ${pos} m</code> (${pos < 0 ? 'đang tiến lại gần người nghe, mặt sóng phía trước bị nén ngắn' : (pos > 0 ? 'đã vượt qua và chạy ra xa, mặt sóng phía sau giãn dài' : 'đang đi ngang qua ngay trước mặt người nghe')}).`;
        return { valText: `x = ${pos} m`, svgBody, readoutHtml };
      }
    });
  };
})();
