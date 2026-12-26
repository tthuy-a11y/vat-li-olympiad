/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — PHÒNG THÍ NGHIỆM ẢO TƯƠNG TÁC MỞ RỘNG (PHẦN 2)
   Chuyên đề 209, 210, 211, 212, 213 (20 Mô Hình SVG 5 Bước = 100 Trạng Thái)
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
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + 17).toFixed(1)}" text-anchor="middle" font-size="10.6" font-weight="800" fill="#059669">${text}</text>
      </g>
    `;
  }

  function pillNote(x, y, w, text, color) {
    const col = color || '#0284c7';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="22" rx="6" fill="var(--card-alt)" stroke="${col}" stroke-width="1.3"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + 14.8).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="700" fill="${col}">${text}</text>
      </g>
    `;
  }

  function resistorBox(x, y, w, h, label, strokeCol) {
    const c = strokeCol || 'var(--fg)';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="var(--card)" stroke="${c}" stroke-width="1.8"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${c}">${label}</text>
      </g>
    `;
  }

  function dcSourceH(cx, y, label, labelDy) {
    const dy = typeof labelDy === 'number' ? labelDy : 21;
    return `
      <g>
        <line x1="${(cx - 5).toFixed(1)}" y1="${(y - 11).toFixed(1)}" x2="${(cx - 5).toFixed(1)}" y2="${(y + 11).toFixed(1)}" stroke="#dc2626" stroke-width="2.4"/>
        <line x1="${(cx + 5).toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(cx + 5).toFixed(1)}" y2="${(y + 6).toFixed(1)}" stroke="#0284c7" stroke-width="3.8"/>
        <text x="${(cx - 13).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">+</text>
        <text x="${(cx + 14).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">−</text>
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
        ${glowCol ? `<circle cx="${cx}" cy="${cy}" r="${rad + 4}" fill="${glowCol}" opacity="0.24"/>` : ''}
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="var(--card)" stroke="${sc}" stroke-width="2"/>
        <line x1="${(cx - Number(d)).toFixed(1)}" y1="${(cy - Number(d)).toFixed(1)}" x2="${(cx + Number(d)).toFixed(1)}" y2="${(cy + Number(d)).toFixed(1)}" stroke="${sc}" stroke-width="1.8"/>
        <line x1="${(cx - Number(d)).toFixed(1)}" y1="${(cy + Number(d)).toFixed(1)}" x2="${(cx + Number(d)).toFixed(1)}" y2="${(cy - Number(d)).toFixed(1)}" stroke="${sc}" stroke-width="1.8"/>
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
     CHUYÊN ĐỀ 209 — CÂN BẰNG MÔMEN VẬT RẮN, ĐĨA KHOÉT LỖ & NGƯỠNG LẬT (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_209_torque_ladder = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Thang đồng chất tựa vào tường thẳng đứng hoàn toàn nhẵn (<code>μ<sub>t</sub> = 0</code>) và sàn ngang nhám. Kéo thanh trượt <code>tan α</code> để quan sát phân tích lực!',
    '👣 <b>Bước 1/4 (Cân bằng tịnh tiến):</b> Vì tường nhẵn không có ma sát đứng, phản lực sàn <code>N₁ = P</code> và lực ma sát nghỉ tại chân thang <code>f<sub>ms</sub> = N₂</code>.',
    '🔎 <b>Bước 2/4 (Đồng quy ba lực & Mômen quanh A):</b> Lấy mômen đối với chân thang <code>A</code>: <code>N₂ · (L sin α) = P · (½ L cos α) ⇒ N₂ = P ÷ (2 tan α)</code>.',
    '📐 <b>Bước 3/4 (Điều kiện không trượt):</b> Để chân thang đứng yên: <code>f<sub>ms</sub> ≤ μ N₁ ⇔ P ÷ (2 tan α) ≤ μ P ⇒ μ<sub>min</sub> = 1 ÷ (2 tan α)</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tại độ dốc đề bài <code>tan α = 1.25</code>, hệ số ma sát nghỉ cực tiểu ở sàn là <b>μ<sub>min</sub> = 0.4</b> (hay <b>0.40</b>)!'
  ];

  window.VIZ_REGISTRY.phys_209_torque_ladder = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Độ dốc góc nghiêng thang <code>tan α</code>:',
      min: 0.80, max: 2.00, step: 0.05, initVal: 1.60,
      stageValues: [1.60, 1.50, 1.40, 1.30, 1.25],
      render(tanA, st) {
        const alpha = Math.atan(tanA);
        const deg = (alpha * 180) / Math.PI;
        const muMin = 1 / (2 * tanA);
        const Lpx = 164;
        const xW = 58, yF = 224;
        const xA = xW + Lpx * Math.cos(alpha);
        const yB = yF - Lpx * Math.sin(alpha);
        const Gx = (xW + xA) / 2, Gy = (yB + yF) / 2;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="36" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Thang Đồng Chất Tựa Tường Nhẵn</text>

          <rect x="44" y="52" width="14" height="172" fill="rgba(148,163,184,0.25)" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="58" y1="50" x2="58" y2="224" stroke="var(--fg)" stroke-width="2.2"/>
          <line x1="42" y1="224" x2="274" y2="224" stroke="var(--fg)" stroke-width="2.2"/>

          <line x1="${xW}" y1="${yB.toFixed(1)}" x2="${xA.toFixed(1)}" y2="${yF}" stroke="#d97706" stroke-width="5.2" stroke-linecap="round"/>
          <circle cx="${Gx.toFixed(1)}" cy="${Gy.toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>

          <line x1="${xW}" y1="${yB.toFixed(1)}" x2="${(xW + 46).toFixed(1)}" y2="${yB.toFixed(1)}" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="68" y="${(yB - 8).toFixed(1)}" font-size="9.3" font-weight="800" fill="#0284c7">N₂</text>

          <line x1="${Gx.toFixed(1)}" y1="${Gy.toFixed(1)}" x2="${Gx.toFixed(1)}" y2="${(Gy + 44).toFixed(1)}" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
          <text x="${(Gx + 8).toFixed(1)}" y="${(Gy + 18).toFixed(1)}" font-size="9.3" font-weight="800" fill="#dc2626">P</text>

          <line x1="${xA.toFixed(1)}" y1="${yF}" x2="${xA.toFixed(1)}" y2="${yF - 46}" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
          <line x1="${xA.toFixed(1)}" y1="${yF}" x2="${(xA - 44).toFixed(1)}" y2="${yF}" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-violet)"/>
          <text x="92" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">f(ms)</text>
          <text x="214" y="246" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Chân A (N₁)</text>

          ${st > 1 ? `
            <line x1="${(xW + 46).toFixed(1)}" y1="${yB.toFixed(1)}" x2="${Gx.toFixed(1)}" y2="${yB.toFixed(1)}" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 3"/>
            <line x1="${Gx.toFixed(1)}" y1="${yB.toFixed(1)}" x2="${Gx.toFixed(1)}" y2="${Gy.toFixed(1)}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3"/>
            <line x1="${xA.toFixed(1)}" y1="${yF}" x2="${Gx.toFixed(1)}" y2="${yB.toFixed(1)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="4 3"/>
            <circle cx="${Gx.toFixed(1)}" cy="${yB.toFixed(1)}" r="3.8" fill="#7c3aed"/>
          ` : ''}

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.9" font-weight="800" fill="var(--fg)">Cân Bằng Mômen Quanh A</text>
          <text x="306" y="64" font-size="9.4" font-weight="700" fill="var(--fg)">• Góc nghiêng: α = ${deg.toFixed(1)}°</text>
          <text x="306" y="86" font-size="9.4" font-weight="700" fill="#d97706">• Độ dốc: tan α = ${tanA.toFixed(2)}</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#059669">• Phương đứng: N₁ = P</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Phương ngang: f(ms) = N₂</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#0284c7">• Mômen A: N₂ = P÷(2 tan α)</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.4" font-weight="800" fill="#7c3aed">• Hệ thức: μ(min) = 1÷(2 tan α)</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Ngưỡng hiện tại: ${muMin.toFixed(3)}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Ngưỡng trượt: μ(min) = 0.4') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>tan α = 1.25</code>: <code>μ<sub>min</sub> = 1 ÷ (2 × 1.25) = 1 ÷ 2.50</code> ⇒ Hệ số ma sát nghỉ cực tiểu <b>0.4</b> (hay <b>0.40</b>)!`
          : `Với <code>tan α = ${tanA.toFixed(2)}</code> (<code>α = ${deg.toFixed(1)}°</code>): phản lực tường là <code>N₂ = ${(0.5 / tanA).toFixed(3)} P</code>, cần hệ số ma sát tối thiểu <code>μ<sub>min</sub> = ${muMin.toFixed(3)}</code>.`;
        return { valText: `tan α = ${tanA.toFixed(2)}`, svgBody, readoutHtml };
      }
    });
  };

  /* 209-2: Bản tròn R = 24 cm khoét lỗ tròn r = 12 cm (Khối lượng âm) */
  window.VARIANT_STAGE_CAPTIONS['209-2'] = {
    title: 'Trọng Tâm Đĩa Tròn Khoét Lỗ & Phương Pháp Ghép Khối Lượng Âm',
    guide: 'Kéo thanh trượt bán kính lỗ khoét <code>r</code> tiếp xúc trong với mép phải đĩa <code>R = 24.0 cm</code> để quan sát độ dịch trọng tâm <code>G</code> sang phía đối diện.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đĩa tròn đồng chất bán kính <code>R = 24.0 cm</code> tâm <code>O</code> bị khoét một lỗ tròn bán kính <code>r</code> tiếp xúc trong với mép phải đĩa.',
      '👣 <b>Bước 1/4:</b> Thay phần bị khoét bằng tổ hợp gồm đĩa nguyên vẹn khối lượng <code>+M</code> đặt tại <code>O</code> và đĩa bù "khối lượng âm" <code>−m₁</code> đặt tại tâm lỗ <code>O₁</code>.',
      '🔎 <b>Bước 2/4:</b> Vì bản mỏng đồng chất, khối lượng tỉ lệ với bình phương bán kính: tại <code>r = 12.0 cm = R ÷ 2</code> thì <code>m₁ = ¼ M</code> và phần còn lại <code>m<sub>còn</sub> = ¾ M</code>.',
      '📐 <b>Bước 3/4:</b> Cân bằng mômen trọng tâm quanh tâm <code>O</code>: <code>m<sub>còn</sub> · OG = m₁ · OO₁ ⇒ (¾ M) · OG = (¼ M) × 12.0 cm</code>.',
      '🎯 <b>Bước 4/4:</b> Khi lỗ khoét đi qua tâm <code>O</code> (<code>r = 12.0 cm</code>), trọng tâm <code>G</code> dịch sang trái cách tâm <code>O</code> đúng <b>4 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['209-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⭕ Bán kính lỗ khoét tiếp xúc mép <code>r</code>:',
      min: 4.0, max: 15.0, step: 0.5, initVal: 6.0,
      stageValues: [6.0, 8.0, 9.5, 11.0, 12.0],
      render(r, st) {
        const R = 24.0;
        const oo1 = R - r;
        const ratio = (r * r) / (R * R);
        const og = (r * r * oo1) / (R * R - r * r);
        const sc = 74 / R;
        const Ox = 146, Oy = 142;
        const rPx = r * sc;
        const O1x = Ox + oo1 * sc;
        const Gx = Ox - og * sc;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="36" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Phương Pháp Khối Lượng Âm (−m₁)</text>
          <text x="146" y="58" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Đĩa đặc R = 24.0 cm</text>

          <circle cx="${Ox}" cy="${Oy}" r="74" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="${O1x.toFixed(1)}" cy="${Oy}" r="${rPx.toFixed(1)}" fill="var(--card)" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
          <line x1="60" y1="${Oy}" x2="234" y2="${Oy}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>

          <circle cx="${Ox}" cy="${Oy}" r="3.6" fill="var(--fg)"/>
          <circle cx="${O1x.toFixed(1)}" cy="${Oy}" r="3.6" fill="#dc2626"/>
          <circle cx="${Gx.toFixed(1)}" cy="${Oy}" r="5.0" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>

          <text x="${(Gx - 5).toFixed(1)}" y="124" text-anchor="end" font-size="9.5" font-weight="800" fill="#059669">G</text>
          <text x="${Ox}" y="164" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">O</text>
          <text x="${O1x.toFixed(1)}" y="124" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">O₁</text>
          <text x="152" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">G luôn dịch ngược hướng tâm lỗ O₁</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Tổ Hợp Trọng Tâm Đĩa Khoét</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="var(--fg)">• Bán kính đĩa: R = 24.0 cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#dc2626">• Bán kính lỗ: r = ${r.toFixed(1)} cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="var(--fg)">• Khoảng tâm: OO₁ = ${oo1.toFixed(1)} cm</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#0284c7">• Tỉ số m₁÷M = (r÷R)² = ${ratio.toFixed(3)}</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#7c3aed">• Cân bằng: m(còn)·OG = m₁·OO₁</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--muted)">• Tại r=12: ¾ M·OG = ¼ M·12</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Độ dịch: OG = ${og.toFixed(2)} cm</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Độ dịch trọng tâm: OG = 4 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi lỗ khoét đi qua tâm <code>O</code> (<code>r = 12.0 cm</code>, <code>OO₁ = 12.0 cm</code>): <code>OG = 12.0 ÷ 3</code> ⇒ Trọng tâm dịch cách <code>O</code> đúng <b>4 cm</b>!`
          : `Với lỗ khoét <code>r = ${r.toFixed(1)} cm</code> (<code>OO₁ = ${oo1.toFixed(1)} cm</code>): phần bị khoét chiếm <code>${(ratio * 100).toFixed(1)}%</code> diện tích, trọng tâm dịch sang trái đoạn <code>OG = ${og.toFixed(2)} cm</code>.`;
        return { valText: `r = ${r.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 209-3: Điều kiện lật thùng gỗ hình hộp m = 40 kg, h = 1.20 m, b = 0.60 m */
  window.VARIANT_STAGE_CAPTIONS['209-3'] = {
    title: 'Ngưỡng Lật Khối Hộp Chữ Nhật & Dịch Chuyển Giá Phản Lực Pháp Tuyến',
    guide: 'Kéo thanh trượt lực đẩy ngang <code>F</code> ở mép trên thùng hàng (<code>m = 40 kg, h = 1.20 m, b = 0.60 m</code>) để quan sát phản lực <code>N</code> dồn dần về gờ lật <code>O</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thùng gỗ nặng <code>P = mg = 400 N</code> đặt trên sàn ngang có gờ chặn nhỏ tại <code>O</code>. Khi <code>F</code> còn nhỏ, thùng đứng yên vững vàng.',
      '👣 <b>Bước 1/4:</b> Khi tăng lực đẩy <code>F</code>, giá của phản lực pháp tuyến <code>N</code> dịch chuyển dần từ tâm đáy sang sát mép phải <code>O</code> để cân bằng mômen.',
      '🔎 <b>Bước 2/4:</b> Mômen giữ chống lật cực đại của trọng lực đối với trục <code>O</code> là <code>M<sub>giữ</sub> = P · (b ÷ 2) = 400 × 0.30 = 120 N·m</code>.',
      '📐 <b>Bước 3/4:</b> Thùng bắt đầu nhấc đáy lật quanh <code>O</code> ngay khi mômen lật <code>M<sub>lật</sub> = F · h</code> chạm ngưỡng <code>120 N·m</code> (toàn bộ phản lực dồn hết vào gờ <code>O</code>).',
      '🎯 <b>Bước 4/4:</b> Từ <code>F<sub>min</sub> × 1.20 = 120 N·m</code>, lực đẩy ngang tối thiểu để thùng bắt đầu lật là <b>100 N</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['209-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🫸 Lực đẩy ngang ở mép trên <code>F</code>:',
      min: 20, max: 125, step: 5, initVal: 45,
      stageValues: [45, 65, 80, 95, 100],
      render(F, st) {
        const P = 400;
        const mHold = 120.0;
        const mPush = 1.2 * F;
        const xN = Math.max(0, 0.30 - mPush / P);
        const tiltDeg = F > 100 ? Math.min(12, (F - 100) * 0.45) : 0;
        const xNpx = 196 - xN * 120;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="36" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Ngưỡng Lật Khối Hộp Quanh Gờ O</text>

          <line x1="42" y1="216" x2="264" y2="216" stroke="var(--fg)" stroke-width="2.2"/>
          <polygon points="196,216 206,216 196,207" fill="#dc2626"/>

          <g transform="rotate(${tiltDeg.toFixed(1)} 196 216)">
            <rect x="124" y="72" width="72" height="144" rx="3" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="2.2"/>
            <circle cx="160" cy="144" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>
            <line x1="160" y1="144" x2="160" y2="196" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
            <text x="150" y="172" text-anchor="end" font-size="9.3" font-weight="800" fill="#dc2626">P</text>
          </g>

          <line x1="68" y1="74" x2="120" y2="74" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arr-blue)"/>
          <text x="92" y="63" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">F = ${F} N</text>

          <line x1="${xNpx.toFixed(1)}" y1="216" x2="${xNpx.toFixed(1)}" y2="174" stroke="#059669" stroke-width="2.2" marker-end="url(#arr-green)"/>
          <circle cx="196" cy="216" r="3.8" fill="#dc2626"/>
          <text x="116" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Đáy b = 0.60 m</text>
          <text x="224" y="242" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">Gờ lật O</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Cân Bằng Mômen Quanh O</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="var(--fg)">• Trọng lượng: P = 400 N</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#0284c7">• Lực đẩy ngang: F = ${F} N</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#d97706">• Mômen lật: F·h = ${mPush.toFixed(1)} N·m</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#dc2626">• Mômen giữ: P·b÷2 = ${mHold.toFixed(1)} N·m</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#059669">• Giá N cách O: ${(xN * 100).toFixed(1)} cm</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#7c3aed">• Chớm lật khi giá N trùng O</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${F < 100 ? '#0284c7' : '#059669'}">• ${F < 100 ? 'Chưa lật (F·h < 120)' : (F === 100 ? 'Chớm lật quanh gờ O!' : 'Vượt ngưỡng, thùng lật!')}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Ngưỡng lật: F(min) = 100 N') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại ngưỡng chớm lật quanh mép <code>O</code>: <code>F<sub>min</sub> × 1.20 = 400 × 0.30 = 120 N·m</code> ⇒ Lực đẩy tối thiểu <b>100 N</b>!`
          : `Khi đẩy <code>F = ${F} N</code>: mômen gây lật là <code>${mPush.toFixed(1)} N·m</code> so với mômen giữ <code>120.0 N·m</code> (phản lực sàn đặt cách mép <code>O</code> đoạn <code>${(xN * 100).toFixed(1)} cm</code>).`;
        return { valText: `F = ${F} N`, svgBody, readoutHtml };
      }
    });
  };

  /* 209-4: Thân gỗ không đồng chất L = 3.00 m nâng hai đầu (360 N & 240 N) */
  window.VARIANT_STAGE_CAPTIONS['209-4'] = {
    title: 'Định Vị Trọng Tâm Thân Gỗ Không Đồng Chất Bằng Phép Cân Hai Đầu',
    guide: 'Kéo thanh trượt thử vị trí trọng tâm <code>AG</code> dọc thân gỗ dài <code>L = 3.00 m</code> cho tới khi hai lực nâng khớp đúng số đo thực nghiệm <code>360 N</code> và <code>240 N</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thân cây gỗ dài <code>L = 3.00 m</code> có đầu gốc <code>A</code> to hơn đầu ngọn <code>B</code>. Thử dịch chuyển vị trí trọng tâm giả định <code>G</code>!',
      '👣 <b>Bước 1/4:</b> Khi nhấc nhẹ đầu <code>A</code> (tựa ở <code>B</code>): <code>F<sub>A</sub> · L = P · BG</code>. Khi nhấc nhẹ đầu <code>B</code> (tựa ở <code>A</code>): <code>F<sub>B</sub> · L = P · AG</code>.',
      '🔎 <b>Bước 2/4:</b> Cộng hai phương trình mômen cho ngay tổng trọng lượng thật của thân gỗ: <code>P = F<sub>A</sub> + F<sub>B</sub> = 360 + 240 = 600 N</code>!',
      '📐 <b>Bước 3/4:</b> Thế <code>P = 600 N</code> vào phương trình mômen quanh đầu <code>A</code>: <code>AG = (F<sub>B</sub> ÷ P) · L = (240 ÷ 600) × 3.00 m</code>.',
      '🎯 <b>Bước 4/4:</b> Trọng tâm <code>G</code> nằm lệch về phía đầu gốc nặng hơn, cách đầu <code>A</code> chính xác <b>1.2 m</b> (hay <b>1.20 m</b>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['209-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Thử khoảng cách trọng tâm <code>AG</code>:',
      min: 0.60, max: 2.40, step: 0.05, initVal: 1.80,
      stageValues: [1.80, 1.65, 1.50, 1.35, 1.20],
      render(ag, st) {
        const P = 600;
        const fa = 200 * (3.0 - ag);
        const fb = 200 * ag;
        const err = Math.abs(fa - 360);
        const Gx = 46 + ag * 70;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="36" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">Cân Hai Đầu Thân Gỗ L = 3.00 m</text>

          <polygon points="46,120 256,130 256,146 46,156" fill="rgba(180,83,9,0.28)" stroke="#b45309" stroke-width="2.2"/>
          <line x1="46" y1="120" x2="46" y2="74" stroke="#0284c7" stroke-width="2.3" marker-end="url(#arr-blue)"/>
          <text x="78" y="68" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">F(A) = 360 N</text>

          <line x1="256" y1="130" x2="256" y2="94" stroke="#7c3aed" stroke-width="2.3" marker-end="url(#arr-violet)"/>
          <text x="226" y="88" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">F(B) = 240 N</text>

          <circle cx="${Gx.toFixed(1)}" cy="138" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="${Gx.toFixed(1)}" y1="143" x2="${Gx.toFixed(1)}" y2="196" stroke="#dc2626" stroke-width="2.3" marker-end="url(#arr-red)"/>
          <text x="152" y="216" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">G (P = 600 N)</text>

          <text x="64" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Đầu gốc A</text>
          <text x="238" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Đầu ngọn B</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Kiểm Định Mômen Hai Đầu</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="var(--fg)">• Số đo: F(A)=360N, F(B)=240N</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#dc2626">• Tổng P = F(A)+F(B) = ${P} N</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#d97706">• Vị trí thử: AG = ${ag.toFixed(2)} m</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#0284c7">• Lực nâng A ứng thử: ${fa.toFixed(0)} N</text>
          <text x="306" y="152" font-size="9.3" font-weight="700" fill="#7c3aed">• Lực nâng B ứng thử: ${fb.toFixed(0)} N</text>
          ${st > 1 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--muted)">• Tỉ lệ đòn: AG÷BG = 240÷360</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${err < 1 ? '#059669' : '#dc2626'}">• Lệch lực: ΔF = ${err.toFixed(0)} N</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Trọng tâm cách A: AG = 1.2 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khớp tuyệt đối số đo hai đầu tại <code>AG = (240 ÷ 600) × 3.00</code> ⇒ Trọng tâm cách đầu <code>A</code> đúng <b>1.2 m</b> (hay <b>1.20 m</b>)!`
          : `Thử đặt trọng tâm tại <code>AG = ${ag.toFixed(2)} m</code> (<code>BG = ${(3 - ag).toFixed(2)} m</code>): lực nâng lý thuyết là <code>F<sub>A</sub> = ${fa.toFixed(0)} N</code> và <code>F<sub>B</sub> = ${fb.toFixed(0)} N</code> (lệch <code>${err.toFixed(0)} N</code>).`;
        return { valText: `AG = ${ag.toFixed(2)} m`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 210 — GƯƠNG QUAY, ẢNH ĐỘNG, HỆ GƯƠNG HỢP GÓC & FERMAT (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_210_mirror_rot = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Tia laser cố định chiếu vuông góc từ <code>A</code> trên màn tới tâm gương phẳng <code>O</code>. Kéo thanh trượt góc quay gương <code>φ</code> để xem tia phản xạ quét trên màn!',
    '👣 <b>Bước 1/4 (Pháp tuyến quay theo gương):</b> Khi gương quay góc <code>φ</code> mà tia tới giữ cố định, pháp tuyến quay góc <code>φ</code> nên góc tới mới tăng từ <code>0°</code> lên <code>i = φ</code>.',
    '🔎 <b>Bước 2/4 (Định lý góc quay gấp đôi):</b> Góc phản xạ mới cũng bằng <code>i\' = φ</code>, do đó tia phản xạ lệch khỏi tia tới ban đầu một góc gấp đôi <code>θ = 2φ</code>!',
    '📐 <b>Bước 3/4 (Tam giác vuông OAB trên màn):</b> Trên màn phẳng song song gương ban đầu cách gương <code>D = 1.20 m</code>, độ dịch vệt sáng là <code>x = D · tan(2φ)</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tại <code>φ = 22.5°</code> thì <code>2φ = 45°</code> (<code>tan 45° = 1</code>), vệt sáng dịch chuyển trên màn một đoạn <b>120 cm</b>!'
  ];

  window.VIZ_REGISTRY.phys_210_mirror_rot = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🪞 Góc quay gương phẳng <code>φ</code>:',
      min: 0.0, max: 26.0, step: 0.5, initVal: 10.0,
      stageValues: [10.0, 14.0, 17.5, 20.0, 22.5],
      render(phi, st) {
        const twoPhi = 2 * phi;
        const rad = (phi * Math.PI) / 180;
        const rad2 = (twoPhi * Math.PI) / 180;
        const xSpot = 120 * Math.tan(rad2);
        const xScr = 74, Ox = 186, Oy = 204;
        const yHit = Oy - 112 * Math.tan(rad2);
        const mx1 = Ox - 34 * Math.sin(rad), my1 = Oy - 34 * Math.cos(rad);
        const mx2 = Ox + 34 * Math.sin(rad), my2 = Oy + 34 * Math.cos(rad);
        const nx = Ox - 54 * Math.cos(rad), ny = Oy - 54 * Math.sin(rad);

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">Gương Quay φ ⇒ Tia Phản Xạ Quay 2φ</text>

          <line x1="${xScr}" y1="56" x2="${xScr}" y2="222" stroke="var(--fg)" stroke-width="3"/>
          <text x="58" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Màn</text>

          <line x1="${Ox}" y1="168" x2="${Ox}" y2="236" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3"/>
          <line x1="${mx1.toFixed(1)}" y1="${my1.toFixed(1)}" x2="${mx2.toFixed(1)}" y2="${my2.toFixed(1)}" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>

          <line x1="${xScr}" y1="${Oy}" x2="${Ox}" y2="${Oy}" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
          <line x1="${Ox}" y1="${Oy}" x2="${xScr}" y2="${yHit.toFixed(1)}" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>
          ${st > 0 ? `<line x1="${Ox}" y1="${Oy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>` : ''}

          <circle cx="${xScr}" cy="${Oy}" r="3.8" fill="#dc2626"/>
          <circle cx="${xScr}" cy="${yHit.toFixed(1)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="${Ox}" cy="${Oy}" r="4" fill="#0284c7"/>

          <text x="58" y="208" text-anchor="end" font-size="9.4" font-weight="800" fill="#dc2626">A</text>
          <text x="214" y="208" font-size="9.4" font-weight="800" fill="#0284c7">Tâm O</text>
          <text x="140" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Chùm tia phản xạ quét góc 2φ</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Định Lý Gương Phẳng Quay</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Góc quay gương: φ = ${phi.toFixed(1)}°</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#7c3aed">• Góc tới mới: i = φ = ${phi.toFixed(1)}°</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#059669">• Góc lệch tia: 2φ = ${twoPhi.toFixed(1)}°</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="var(--fg)">• Màn cách gương: D = 1.20 m</text>` : ''}
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#d97706">• Hệ thức: x = D · tan(2φ)</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--muted)">• Hệ số: tan(2φ) = ${Math.tan(rad2).toFixed(3)}</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Độ dịch vệt: x = ${xSpot.toFixed(1)} cm</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Độ dịch vệt sáng: x = 120 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi gương quay <code>φ = 22.5°</code>: tia phản xạ quay <code>2φ = 45.0°</code> ⇒ Vệt laser dịch chuyển trên màn đúng <b>120 cm</b>!`
          : `Khi quay gương góc <code>φ = ${phi.toFixed(1)}°</code>: tia phản xạ quay góc gấp đôi <code>2φ = ${twoPhi.toFixed(1)}°</code>, vệt laser lệch khỏi <code>A</code> đoạn <code>x = ${xSpot.toFixed(1)} cm</code>.`;
        return { valText: `φ = ${phi.toFixed(1)}°`, svgBody, readoutHtml };
      }
    });
  };

  /* 210-2: Vận tốc ảnh qua gương phẳng chuyển động (v1 = 1.5 m/s, v2 = 0.5 m/s) */
  window.VARIANT_STAGE_CAPTIONS['210-2'] = {
    title: 'Vận Tốc Ảnh Ảo Đối Với Đất Khi Cả Người Lẫn Gương Cùng Tiến Lại Gần',
    guide: 'Kéo thanh trượt tốc độ xe đẩy gương <code>v₂</code> tiến về phía người đi bộ (<code>v₁ = 1.5 m/s</code>) để thấy vì sao tốc độ gương nhân đôi trong biểu thức vận tốc ảnh.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Người đi về phía gương với <code>v₁ = 1.50 m/s</code>. Khi gương đứng yên (<code>v₂ = 0</code>), ảnh tiến ngược lại cũng với tốc độ <code>1.50 m/s</code>.',
      '👣 <b>Bước 1/4:</b> Khi gương tiến lại gần người với tốc độ <code>v₂</code>, tốc độ tiến lại gần nhau giữa người và gương là <code>v<sub>tđ</sub> = v₁ + v₂</code>.',
      '🔎 <b>Bước 2/4:</b> Do tính đối xứng qua mặt gương, trong hệ quy chiếu gắn với gương, ảnh cũng lao về phía gương với tốc độ <code>v₁ + v₂</code>.',
      '📐 <b>Bước 3/4:</b> Chuyển về hệ quy chiếu mặt đất (bản thân gương đang chạy cùng chiều ảnh với tốc độ <code>v₂</code>): <code>v<sub>ảnh</sub> = (v₁ + v₂) + v₂ = v₁ + 2v₂</code>!',
      '🎯 <b>Bước 4/4:</b> Với <code>v₁ = 1.5 m/s</code> và <code>v₂ = 0.5 m/s</code>, tốc độ ảnh đối với mặt đất bằng <code>1.5 + 2 × 0.5</code> = <b>2.5 m/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['210-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🛒 Tốc độ xe đẩy gương <code>v₂</code>:',
      min: 0.0, max: 1.0, step: 0.1, initVal: 0.0,
      stageValues: [0.0, 0.2, 0.3, 0.4, 0.5],
      render(v2, st) {
        const v1 = 1.5;
        const vRel = v1 + v2;
        const vImg = v1 + 2 * v2;
        const xP = 58;
        const xM = 164 - v2 * 18;
        const xI = 2 * xM - xP;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Vận Tốc Ảnh Qua Gương Chuyển Động</text>

          <line x1="34" y1="188" x2="274" y2="188" stroke="var(--fg)" stroke-width="2"/>
          <text x="72" y="64" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Người (v₁)</text>
          <text x="234" y="64" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Ảnh ảo S'</text>

          <circle cx="${xP}" cy="134" r="9" fill="#0284c7"/>
          <line x1="${xP}" y1="143" x2="${xP}" y2="188" stroke="#0284c7" stroke-width="3.2"/>
          <line x1="${xP + 10}" y1="152" x2="${xP + 46}" y2="152" stroke="#0284c7" stroke-width="2.3" marker-end="url(#arr-blue)"/>

          <line x1="${xM.toFixed(1)}" y1="86" x2="${xM.toFixed(1)}" y2="184" stroke="#7c3aed" stroke-width="4"/>
          <circle cx="${(xM - 5).toFixed(1)}" cy="184" r="3.5" fill="#7c3aed"/>
          <circle cx="${(xM + 5).toFixed(1)}" cy="184" r="3.5" fill="#7c3aed"/>
          ${v2 > 0.01 ? `<line x1="${(xM - 4).toFixed(1)}" y1="104" x2="${(xM - 14 - v2 * 24).toFixed(1)}" y2="104" stroke="#7c3aed" stroke-width="2.1" marker-end="url(#arr-violet)"/>` : ''}

          <circle cx="${xI.toFixed(1)}" cy="134" r="9" fill="rgba(5,150,105,0.28)" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="${xI.toFixed(1)}" y1="143" x2="${xI.toFixed(1)}" y2="188" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 2"/>
          <line x1="${(xI - 10).toFixed(1)}" y1="152" x2="${(xI - 18 - vImg * 18).toFixed(1)}" y2="152" stroke="#059669" stroke-width="2.4" marker-end="url(#arr-green)"/>

          <text x="152" y="214" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Đối xứng tức thời: MS' = MS</text>
          <text x="152" y="240" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">x'(t) = 2·x(G) − x(người)</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Hệ Quy Chiếu Mặt Đất</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Người tiến vào: v₁ = 1.50 m/s</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#7c3aed">• Gương tiến vào: v₂ = ${v2.toFixed(2)} m/s</text>
          ${st > 0 ? `<text x="306" y="108" font-size="9.3" font-weight="700" fill="var(--fg)">• Tốc độ khép: v₁+v₂ = ${vRel.toFixed(2)} m/s</text>` : ''}
          ${st > 1 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="#d97706">• Ảnh so với gương: ${vRel.toFixed(2)} m/s</text>` : ''}
          ${st > 2 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="var(--muted)">• Kéo theo gương thêm +v₂</text>` : ''}
          <text x="306" y="174" font-size="9.3" font-weight="800" fill="#7c3aed">• Hệ thức: v(ảnh) = v₁ + 2v₂</text>
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Tốc độ ảnh: ${vImg.toFixed(2)} m/s</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Tốc độ ảnh: v = 2.5 m/s') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi <code>v₁ = 1.5 m/s</code> và gương tiến lại <code>v₂ = 0.5 m/s</code>: <code>v<sub>ảnh</sub> = 1.5 + 2 × 0.5</code> ⇒ Tốc độ ảnh đối với đất là <b>2.5 m/s</b>!`
          : `Với tốc độ gương <code>v₂ = ${v2.toFixed(2)} m/s</code>: người tiến gần gương ở <code>${vRel.toFixed(2)} m/s</code>, kéo ảnh chạy đối với đất ở tốc độ <code>v<sub>ảnh</sub> = ${vImg.toFixed(2)} m/s</code>.`;
        return { valText: `v₂ = ${v2.toFixed(2)} m/s`, svgBody, readoutHtml };
      }
    });
  };

  /* 210-3: Hệ hai gương phẳng hợp góc 60°, nguồn S trên phân giác -> 5 ảnh */
  window.VARIANT_STAGE_CAPTIONS['210-3'] = {
    title: 'Đường Tròn Quỹ Tích Ảnh Ảo Của Hệ Hai Gương Phẳng Hợp Góc α',
    guide: 'Kéo thanh trượt khép dần góc nhị diện <code>α</code> giữa hai gương phẳng từ <code>120°</code> về <code>60°</code> để đếm các ảnh ảo sinh ra trên đường tròn tâm <code>O</code> bán kính <code>OS</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai gương phẳng hợp góc <code>α</code>, nguồn sáng <code>S</code> nằm trên phân giác. Ở <code>α = 120°</code>, chỉ xuất hiện <code>2</code> ảnh bậc nhất trước khi lọt vào vùng khuất.',
      '👣 <b>Bước 1/4:</b> Mọi phép đối xứng qua <code>G₁</code> hoặc <code>G₂</code> đều bảo toàn khoảng cách tới giao tuyến <code>O</code>, nên tất cả ảnh ảo đều nằm trên đường tròn <code>(O; OS)</code>! Ở <code>α = 90°</code> có <code>3</code> ảnh.',
      '🔎 <b>Bước 2/4:</b> Quá trình phản xạ nối tiếp dừng lại ngay khi ảnh rơi vào góc đối đỉnh phía sau lưng cả hai gương. Ở <code>α = 72°</code> thu được <code>4</code> ảnh.',
      '📐 <b>Bước 3/4:</b> Khi khép góc từ <code>66°</code> về <code>60°</code>, hai ảnh phản xạ bậc ba từ hai nhánh tiến lại gần nhau và chập khít làm một tại vị trí đối tâm <code>180°</code>!',
      '🎯 <b>Bước 4/4:</b> Tại <code>α = 60°</code> (<code>360° ÷ 60° = 6</code> chẵn), <code>S</code> và các ảnh lập thành lục giác đều nên có đúng <code>6 − 1</code> = <b>5 ảnh</b> ảo phân biệt!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['210-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📐 Góc nhị diện giữa hai gương <code>α</code>:',
      min: 45, max: 120, step: 3, initVal: 120,
      stageValues: [120, 90, 72, 66, 60],
      render(alpha, st) {
        const Ox = 152, Oy = 136, R = 68;
        const halfRad = ((alpha / 2) * Math.PI) / 180;
        const imgAngles = [];
        for (let k = 1; k < 10; k++) {
          if ((k - 0.5) * alpha < 179.99) {
            const ang = k * alpha;
            if (Math.abs(ang - 180) < 0.2) {
              imgAngles.push(180);
            } else {
              imgAngles.push(ang);
              imgAngles.push(-ang);
            }
          }
        }
        const ptAt = (deg, radLen) => {
          const r = (deg * Math.PI) / 180;
          return { x: Ox + radLen * Math.cos(r), y: Oy - radLen * Math.sin(r) };
        };
        const m1 = ptAt(alpha / 2, 76), m2 = ptAt(-alpha / 2, 76);
        const b1 = ptAt(alpha / 2 + 180, 68), b2 = ptAt(-alpha / 2 + 180, 68);
        const sPt = ptAt(0, R);

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Đường Tròn Ảnh Hệ Hai Gương G₁, G₂</text>

          <circle cx="${Ox}" cy="${Oy}" r="${R}" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="${Ox}" y1="${Oy}" x2="${b1.x.toFixed(1)}" y2="${b1.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>
          <line x1="${Ox}" y1="${Oy}" x2="${b2.x.toFixed(1)}" y2="${b2.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>

          <line x1="${Ox}" y1="${Oy}" x2="${m1.x.toFixed(1)}" y2="${m1.y.toFixed(1)}" stroke="#0284c7" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="${Ox}" y1="${Oy}" x2="${m2.x.toFixed(1)}" y2="${m2.y.toFixed(1)}" stroke="#0284c7" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="${Ox}" y1="${Oy}" x2="${(Ox + 74).toFixed(1)}" y2="${Oy}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 3"/>

          ${imgAngles.map((dg) => {
            const p = ptAt(dg, R);
            const isMerged = Math.abs(Math.abs(dg) - 180) < 0.5;
            return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isMerged ? 5.6 : 4.6}" fill="${isMerged ? '#7c3aed' : '#059669'}" stroke="#ffffff" stroke-width="1.5"/>`;
          }).join('')}

          <circle cx="${Ox}" cy="${Oy}" r="3.6" fill="var(--fg)"/>
          <circle cx="${sPt.x.toFixed(1)}" cy="${sPt.y.toFixed(1)}" r="5.5" fill="#d97706" stroke="#ffffff" stroke-width="1.6"/>
          <text x="${(sPt.x + 12).toFixed(1)}" y="${(sPt.y + 4).toFixed(1)}" font-size="9.5" font-weight="800" fill="#d97706">S</text>
          <text x="152" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Quỹ tích: Đường tròn tâm O bán kính OS</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Đếm Ảnh & Vùng Tử Sau Gương</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Góc hai gương: α = ${alpha}°</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="var(--fg)">• Tỉ số vòng: 360°÷α = ${(360 / alpha).toFixed(2)}</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#d97706">• Nguồn S trên đường phân giác</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="#059669">• Đối xứng bảo toàn bán kính OS</text>` : ''}
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#dc2626">• Dừng khi lọt vùng khuất sau O</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#7c3aed">• Tại 60°: 2 ảnh bậc 3 trùng 180°</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Số ảnh phân biệt: ${imgAngles.length} ảnh</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Tổng số ảnh ảo: 5 ảnh') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>α = 60°</code>: <code>N = (360° ÷ 60°) − 1 = 6 − 1</code> (hai ảnh bậc ba trùng khít tại góc <code>180°</code>) ⇒ Thu được đúng <b>5 ảnh</b>!`
          : `Khi hai gương hợp góc <code>α = ${alpha}°</code>: quá trình phản xạ liên tiếp tạo ra <code>${imgAngles.length}</code> vị trí ảnh ảo phân biệt trên đường tròn <code>(O; OS)</code>.`;
        return { valText: `α = ${alpha}°`, svgBody, readoutHtml };
      }
    });
  };

  /* 210-4: Đường truyền tia sáng khép kín Fermat giữa hai gương 30°, OS = 18.0 cm */
  window.VARIANT_STAGE_CAPTIONS['210-4'] = {
    title: 'Chu Trình Tia Sáng Khép Kín S → M → N → S & Tam Giác Đều Ảnh Ảo Fermat',
    guide: 'Kéo thanh trượt vị trí điểm phản xạ <code>u = OM = ON</code> dọc hai gương hợp góc <code>30°</code> để duỗi thẳng đường gấp khúc nối hai ảnh đối xứng <code>S₁</code> và <code>S₂</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Tia sáng đi từ <code>S</code> tới <code>M</code> trên <code>G₁</code>, sang <code>N</code> trên <code>G₂</code> rồi về lại <code>S</code>. Khi chọn <code>M, N</code> tùy ý, góc phản xạ chưa bằng góc tới.',
      '👣 <b>Bước 1/4:</b> Lấy đối xứng <code>S</code> qua <code>G₁</code> được <code>S₁</code> (<code>SM = S₁M</code>) và lấy đối xứng <code>S</code> qua <code>G₂</code> được <code>S₂</code> (<code>NS = NS₂</code>).',
      '🔎 <b>Bước 2/4:</b> Vì <code>OS₁ = OS₂ = OS</code> và góc mở <code>∠S₁OS₂ = 2α = 2 × 30° = 60°</code>, tam giác <code>△OS₁S₂</code> luôn là một <b>tam giác đều</b>!',
      '📐 <b>Bước 3/4:</b> Tia sáng thỏa mãn định luật phản xạ tại cả hai gương khi và chỉ khi bốn điểm <code>S₁, M, N, S₂</code> thẳng hàng (cực tiểu Fermat <code>L = S₁S₂</code>).',
      '🎯 <b>Bước 4/4:</b> Đường thẳng <code>S₁S₂</code> cắt hai gương tại <code>M, N</code> chuẩn xác, cho tổng chiều dài chu trình <code>L = S₁S₂ = OS</code> = <b>18 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['210-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📍 Tọa độ điểm tới dọc gương <code>u = OM</code>:',
      min: 8.5, max: 18.5, step: 0.25, initVal: 9.5,
      stageValues: [9.5, 11.5, 13.5, 15.0, 16.14],
      render(u, st) {
        const uOpt = (18.0 * Math.cos(Math.PI / 6)) / Math.cos(Math.PI / 12);
        const uEff = st === 4 ? uOpt : u;
        const c15 = Math.cos(Math.PI / 12), s15 = Math.sin(Math.PI / 12);
        const mx = uEff * c15, my = uEff * s15;
        const sm = Math.pow((18.0 - mx) * (18.0 - mx) + my * my, 0.5);
        const mn = 2 * my;
        const L = 2 * sm + mn;
        const Ox = 48, Oy = 138, sc = 9.0;
        const px = (x) => (Ox + x * sc).toFixed(1);
        const pyU = (y) => (Oy - y * sc).toFixed(1);
        const pyD = (y) => (Oy + y * sc).toFixed(1);
        const s1x = 18.0 * Math.cos(Math.PI / 6), s1y = 9.0;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Trải Phẳng Chu Trình Fermat (α = 30°)</text>

          <line x1="${Ox}" y1="${Oy}" x2="${px(21 * c15)}" y2="${pyD(21 * s15)}" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <line x1="${Ox}" y1="${Oy}" x2="${px(21 * c15)}" y2="${pyU(21 * s15)}" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>

          ${st > 0 ? `
            <line x1="${Ox}" y1="${Oy}" x2="${px(s1x)}" y2="${pyD(s1y)}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 3"/>
            <line x1="${Ox}" y1="${Oy}" x2="${px(s1x)}" y2="${pyU(s1y)}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 3"/>
            <circle cx="${px(s1x)}" cy="${pyD(s1y)}" r="4.2" fill="#7c3aed"/>
            <circle cx="${px(s1x)}" cy="${pyU(s1y)}" r="4.2" fill="#7c3aed"/>
            <text x="${(Ox + s1x * sc + 8).toFixed(1)}" y="${pyU(s1y)}" font-size="9.2" font-weight="800" fill="#7c3aed">S₂</text>
            <text x="${(Ox + s1x * sc + 8).toFixed(1)}" y="${pyD(s1y)}" font-size="9.2" font-weight="800" fill="#7c3aed">S₁</text>
          ` : ''}
          ${st > 2 ? `<line x1="${px(s1x)}" y1="${pyD(s1y)}" x2="${px(s1x)}" y2="${pyU(s1y)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3"/>` : ''}

          <polygon points="${px(18)},${Oy} ${px(mx)},${pyD(my)} ${px(mx)},${pyU(my)}" fill="rgba(217,119,6,0.14)" stroke="${st === 4 ? '#059669' : '#d97706'}" stroke-width="2.3"/>
          <circle cx="${px(mx)}" cy="${pyD(my)}" r="4" fill="#0284c7"/>
          <circle cx="${px(mx)}" cy="${pyU(my)}" r="4" fill="#0284c7"/>
          <circle cx="${px(18)}" cy="${Oy}" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>

          <text x="34" y="142" font-size="9.3" font-weight="800" fill="var(--fg)">O</text>
          <text x="${(Ox + 18 * sc + 9).toFixed(1)}" y="142" font-size="9.4" font-weight="800" fill="#dc2626">S</text>
          <text x="122" y="246" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">△OS₁S₂ đều (∠S₁OS₂ = 2α = 60°)</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Trải Phẳng Đường Gấp Khúc</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Góc hai gương: α = 30.0°</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#d97706">• Vị trí thử: OM = ${uEff.toFixed(2)} cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="var(--fg)">• Cạnh bên: SM = NS = ${sm.toFixed(2)} cm</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="var(--fg)">• Đoạn giữa: MN = ${mn.toFixed(2)} cm</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#7c3aed">• Góc mở ảnh: ∠S₁OS₂ = 60°</text>` : ''}
          ${st > 1 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#059669">• Tam giác △OS₁S₂ đều cạnh OS</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Chu vi tia: L = ${L.toFixed(2)} cm</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Chu trình khép kín: L = 18 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi bốn điểm <code>S₁, M, N, S₂</code> thẳng hàng: tia sáng phản xạ đúng quy luật và khép kín với tổng quãng đường <code>L = S₁S₂ = OS</code> = <b>18 cm</b>!`
          : `Thử điểm tới cách đỉnh gương <code>u = ${uEff.toFixed(2)} cm</code>: đường gấp khúc chưa duỗi thẳng nên tổng hành trình là <code>L = ${L.toFixed(2)} cm</code>.`;
        return { valText: `OM = ${uEff.toFixed(2)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 211 — ẤM ĐA DÂY ĐỐT, CHIẾT ÁP CÓ TẢI & GHÉP ĐÈN CỰC ĐẠI (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_211_nonlinear_heater = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Ấm điện có dây đốt <code>R₁</code> (đun sôi riêng mất <code>12 phút</code>) và <code>R₂</code> (mất <code>24 phút</code>). Kéo thanh trượt thời gian <code>t</code> để so sánh tốc độ tăng nhiệt!',
    '👣 <b>Bước 1/4 (Công suất từng dây đốt):</b> Gọi nhiệt lượng cần đun sôi nước là <code>Q</code>: công suất riêng của mỗi dây dưới cùng điện áp <code>U</code> là <code>P₁ = Q ÷ 12</code> và <code>P₂ = Q ÷ 24</code>.',
    '🔎 <b>Bước 2/4 (Ghép song song vào nguồn U):</b> Khi mắc <code>R₁ ∥ R₂</code> vào nguồn <code>U</code> không đổi, cả hai dây cùng nhận đủ hiệu điện thế <code>U</code> nên <code>P<sub>∥</sub> = P₁ + P₂</code>.',
    '📐 <b>Bước 3/4 (Quy tắc cộng nghịch đảo thời gian):</b> Thay <code>P = Q ÷ t</code> vào được <code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂ = 1 ÷ 12 + 1 ÷ 24 = 3 ÷ 24 = 1 ÷ 8</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Đường đun song song cán mốc sôi <code>100 °C</code> đúng tại thời điểm <b>8 phút</b>!'
  ];

  window.VIZ_REGISTRY.phys_211_nonlinear_heater = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⏱️ Thời gian cấp điện đun nước <code>t</code>:',
      min: 0.5, max: 12.0, step: 0.5, initVal: 3.0,
      stageValues: [3.0, 4.5, 6.0, 7.0, 8.0],
      render(t, st) {
        const tPar = Math.min(100, 20 + 80 * (t / 8.0));
        const t1 = Math.min(100, 20 + 80 * (t / 12.0));
        const t2 = Math.min(100, 20 + 80 * (t / 24.0));
        const gx = (tm) => 54 + (tm / 24.0) * 212;
        const gy = (tp) => 210 - ((tp - 20) / 80.0) * 136;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Đồ Thị Tăng Nhiệt Nước T(t)</text>

          <line x1="54" y1="64" x2="54" y2="210" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="54" y1="210" x2="272" y2="210" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="54" y1="${gy(100).toFixed(1)}" x2="268" y2="${gy(100).toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="220" y="62" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">Sôi 100 °C</text>

          ${[20, 60, 100].map((tv) => `<text x="48" y="${(gy(tv) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${tv}°</text>`).join('')}
          ${[0, 6, 12, 18, 24].map((tm) => `<text x="${gx(tm).toFixed(1)}" y="226" text-anchor="middle" font-size="9.2" fill="var(--muted)">${tm}</text>`).join('')}
          <text x="160" y="246" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--fg)">Thời gian đun t (phút)</text>

          <line x1="${gx(0).toFixed(1)}" y1="${gy(20).toFixed(1)}" x2="${gx(24).toFixed(1)}" y2="${gy(100).toFixed(1)}" stroke="#d97706" stroke-width="2.1"/>
          <line x1="${gx(0).toFixed(1)}" y1="${gy(20).toFixed(1)}" x2="${gx(12).toFixed(1)}" y2="${gy(100).toFixed(1)}" stroke="#0284c7" stroke-width="2.2"/>
          <polyline points="${gx(0).toFixed(1)},${gy(20).toFixed(1)} ${gx(8).toFixed(1)},${gy(100).toFixed(1)} ${gx(12).toFixed(1)},${gy(100).toFixed(1)}" fill="none" stroke="#059669" stroke-width="2.6"/>

          <line x1="${gx(t).toFixed(1)}" y1="70" x2="${gx(t).toFixed(1)}" y2="210" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(t2).toFixed(1)}" r="3.8" fill="#d97706"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(t1).toFixed(1)}" r="3.8" fill="#0284c7"/>
          <circle cx="${gx(t).toFixed(1)}" cy="${gy(tPar).toFixed(1)}" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">So Sánh Ba Chế Độ Đun</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Chỉ bật R₁ (t₁=12p): ${t1.toFixed(1)} °C</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#d97706">• Chỉ bật R₂ (t₂=24p): ${t2.toFixed(1)} °C</text>
          <text x="306" y="108" font-size="9.3" font-weight="800" fill="#059669">• Song song R₁∥R₂: ${tPar.toFixed(1)} °C</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="var(--fg)">• Cộng công suất: P(∥) = P₁ + P₂</text>` : ''}
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#7c3aed">• Hệ thức: 1÷t = 1÷12 + 1÷24</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--muted)">• Tốc độ cấp: 3÷24 ấm mỗi phút</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="#059669">• Nhiệt lượng đạt: ${Math.min(100, (t / 8.0) * 100).toFixed(1)}%</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Thời gian đun sôi: 8 phút') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi mắc song song hai dây đốt vào nguồn <code>U</code>: <code>1 ÷ t<sub>∥</sub> = 1 ÷ 12 + 1 ÷ 24 = 1 ÷ 8</code> ⇒ Ấm nước sôi đúng sau <b>8 phút</b>!`
          : `Sau <code>t = ${t.toFixed(1)} phút</code>: chế độ song song đạt <code>${tPar.toFixed(1)} °C</code>, nhanh hơn hẳn bật riêng <code>R₁</code> (<code>${t1.toFixed(1)} °C</code>) hoặc riêng <code>R₂</code> (<code>${t2.toFixed(1)} °C</code>).`;
        return { valText: `t = ${t.toFixed(1)} phút`, svgBody, readoutHtml };
      }
    });
  };

  /* 211-2: Chiết áp phân áp có tải R_AB = 18 Ω, U = 12 V, đèn (6 V - 3 W) */
  window.VARIANT_STAGE_CAPTIONS['211-2'] = {
    title: 'Biến Trở Phân Áp Có Tải & Hiệu Ứng Kéo Sụt Áp Nhánh Song Song',
    guide: 'Kéo con chạy <code>C</code> thay đổi phần điện trở <code>R<sub>AC</sub></code> trên biến trở <code>18.0 Ω</code> để đưa bóng đèn <code>(6 V – 3 W)</code> đạt đúng hiệu điện thế định mức <code>6.00 V</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Biến trở <code>R<sub>AB</sub> = 18.0 Ω</code> mắc phân áp vào nguồn <code>12.0 V</code>, bóng đèn <code>(6 V – 3 W)</code> mắc song song đoạn <code>AC</code>.',
      '👣 <b>Bước 1/4:</b> Bẫy kinh điển: nếu đặt con chạy ở chính giữa (<code>R<sub>AC</sub> = 9.0 Ω</code>), dòng rẽ qua đèn kéo áp thực tế tụt xuống chỉ còn <code>4.36 V</code> (chưa tới <code>6 V</code>)!',
      '🔎 <b>Bước 2/4:</b> Khi đèn sáng bình thường: <code>U<sub>AC</sub> = 6.0 V</code> và <code>I<sub>Đ</sub> = P<sub>đm</sub> ÷ U<sub>đm</sub> = 0.50 A</code> (điện trở đèn <code>R<sub>Đ</sub> = 12.0 Ω</code>).',
      '📐 <b>Bước 3/4:</b> Phần còn lại chịu áp <code>U<sub>CB</sub> = 12.0 − 6.0 = 6.0 V</code> và gánh tổng dòng <code>I<sub>CB</sub> = I<sub>Đ</sub> + I<sub>AC</sub> ⇒ 6 ÷ (18 − x) = 0.5 + 6 ÷ x</code>.',
      '🎯 <b>Bước 4/4:</b> Giải phương trình nút tại <code>C</code> (<code>x² = 144</code>) cho vị trí con chạy duy nhất <code>R<sub>AC</sub></code> = <b>12 Ω</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['211-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎚️ Phần biến trở nhánh đèn <code>R<sub>AC</sub></code>:',
      min: 3.0, max: 16.5, step: 0.5, initVal: 6.0,
      stageValues: [6.0, 9.0, 10.5, 11.5, 12.0],
      render(x, st) {
        const uLamp = (144.0 * x) / (216.0 + 18.0 * x - x * x);
        const pLamp = (uLamp * uLamp) / 12.0;
        const rCb = 18.0 - x;
        const xW = 66 + (x / 18.0) * 172;
        const glow = uLamp > 5.8 ? '#fde047' : (uLamp > 4.0 ? '#fef08a' : '');

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Mạch Chiết Áp Có Tải R(AB) = 18 Ω</text>
          <text x="152" y="72" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">AC = ${x.toFixed(1)} Ω • CB = ${rCb.toFixed(1)} Ω</text>

          <line x1="52" y1="96" x2="66" y2="96" stroke="var(--fg)" stroke-width="2"/>
          <line x1="238" y1="96" x2="252" y2="96" stroke="var(--fg)" stroke-width="2"/>
          <rect x="66" y="86" width="172" height="20" rx="3" fill="var(--card)" stroke="#0284c7" stroke-width="2"/>
          <rect x="66" y="86" width="${(xW - 66).toFixed(1)}" height="20" rx="2" fill="rgba(2,132,199,0.20)"/>

          <polyline points="52,96 52,148 96,148" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
          <polyline points="124,148 ${xW.toFixed(1)},148 ${xW.toFixed(1)},108" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#arr-green)"/>
          ${iecLamp(110, 148, 13, uLamp > 5.8 ? '#059669' : '#d97706', glow)}
          <text x="110" y="176" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">Đ (6V–3W)</text>

          <polyline points="52,148 52,206 147,206" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
          <polyline points="252,96 252,206 157,206" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
          ${dcSourceH(152, 206, '', 0)}

          <text x="42" y="100" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--fg)">A</text>
          <text x="262" y="100" font-size="9.3" font-weight="800" fill="var(--fg)">B</text>
          <text x="152" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Nguồn không đổi hai đầu A, B</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Phân Tích Nút Con Chạy C</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Nhánh trái: R(AC) = ${x.toFixed(1)} Ω</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="var(--fg)">• Nhánh phải: R(CB) = ${rCb.toFixed(1)} Ω</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#d97706">• Áp trên đèn: U(Đ) = ${uLamp.toFixed(2)} V</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Công suất đèn: P = ${pLamp.toFixed(2)} W</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#dc2626">• Tại 9 Ω áp tụt còn 4.36 V!</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#059669">• Định mức cần R(AC∥Đ) = R(CB)</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${Math.abs(uLamp - 6) < 0.05 ? '#059669' : '#d97706'}">• ${Math.abs(uLamp - 6) < 0.05 ? 'Sáng chuẩn định mức 6V–3W!' : (uLamp < 6 ? 'Đèn sáng mờ (thiếu áp)' : 'Vượt áp định mức!')}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Đèn sáng chuẩn: R(AC) = 12 Ω') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>R<sub>AC</sub> = 12.0 Ω</code>: cụm song song <code>(12 ∥ 12) = 6.0 Ω</code> bằng đúng <code>R<sub>CB</sub> = 6.0 Ω</code> nên chia đôi áp chuẩn <code>6.00 V</code> ⇒ <b>12 Ω</b>!`
          : `Khi chỉnh con chạy tại <code>R<sub>AC</sub> = ${x.toFixed(1)} Ω</code>: áp thực tế trên bóng đèn đạt <code>U<sub>Đ</sub> = ${uLamp.toFixed(2)} V</code> (công suất <code>P<sub>Đ</sub> = ${pLamp.toFixed(2)} W</code>).`;
        return { valText: `R(AC) = ${x.toFixed(1)} Ω`, svgBody, readoutHtml };
      }
    });
  };

  /* 211-3: Đun nước có hao phí nhiệt không đổi (1000 W - 10 phút vs 600 W - 20 phút) */
  window.VARIANT_STAGE_CAPTIONS['211-3'] = {
    title: 'Đun Nước Có Công Suất Tỏa Nhiệt Hao Phí Không Đổi Ra Môi Trường',
    guide: 'Kéo thanh trượt thử công suất hao phí <code>P<sub>hp</sub></code> cho tới khi nhiệt lượng hữu ích nước nhận được trong hai lần đun (<code>1000 W</code> trong <code>10 phút</code> và <code>600 W</code> trong <code>20 phút</code>) bằng nhau.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Cùng một ấm nước đun sôi mất <code>t₁ = 10 phút</code> với bếp <code>1000 W</code>, nhưng mất tới <code>t₂ = 20 phút</code> với bếp <code>600 W</code> (vì thời gian thất thoát nhiệt kéo dài gấp đôi!).',
      '👣 <b>Bước 1/4:</b> Công suất thực sự làm nóng nước chỉ còn lại phần hiệu số <code>P<sub>ích</sub> = P<sub>bếp</sub> − P<sub>hp</sub></code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn nhiệt lượng hữu ích làm sôi ấm nước: <code>Q = (P₁ − P<sub>hp</sub>) t₁ = (P₂ − P<sub>hp</sub>) t₂</code>.',
      '📐 <b>Bước 3/4:</b> Vì <code>t₂ = 2 t₁</code> (<code>20 phút = 2 × 10 phút</code>), rút gọn ngay <code>1000 − P<sub>hp</sub> = 2 × (600 − P<sub>hp</sub>) = 1200 − 2 P<sub>hp</sub></code>.',
      '🎯 <b>Bước 4/4:</b> Hai đường nhiệt lượng hữu ích cắt nhau tại <code>Q = 480 kJ</code>, xác định công suất hao phí <b>200 W</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['211-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🌡️ Thử công suất hao phí <code>P<sub>hp</sub></code>:',
      min: 40, max: 360, step: 10, initVal: 80,
      stageValues: [80, 120, 150, 180, 200],
      render(php, st) {
        const q1 = (1000 - php) * 0.6;
        const q2 = (600 - php) * 1.2;
        const diff = Math.abs(q2 - q1);
        const gx = (p) => 56 + (p / 400.0) * 210;
        const gy = (q) => 210 - ((q - 220) / 520.0) * 142;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Giao Điểm Nhiệt Hữu Ích Q₁ = Q₂</text>

          <line x1="56" y1="64" x2="56" y2="210" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="56" y1="210" x2="272" y2="210" stroke="var(--fg)" stroke-width="1.6"/>
          ${[300, 500, 700].map((qv) => `<text x="50" y="${(gy(qv) + 3.4).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${qv}</text>`).join('')}
          ${[0, 120, 240, 360].map((pv) => `<text x="${gx(pv).toFixed(1)}" y="226" text-anchor="middle" font-size="9.2" fill="var(--muted)">${pv}</text>`).join('')}
          <text x="162" y="246" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Công suất hao phí P(hp) (W)</text>

          <line x1="${gx(0).toFixed(1)}" y1="${gy(600).toFixed(1)}" x2="${gx(400).toFixed(1)}" y2="${gy(360).toFixed(1)}" stroke="#0284c7" stroke-width="2.3"/>
          <line x1="${gx(0).toFixed(1)}" y1="${gy(720).toFixed(1)}" x2="${gx(400).toFixed(1)}" y2="${gy(240).toFixed(1)}" stroke="#d97706" stroke-width="2.3"/>

          <line x1="${gx(php).toFixed(1)}" y1="68" x2="${gx(php).toFixed(1)}" y2="210" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${gx(php).toFixed(1)}" cy="${gy(q1).toFixed(1)}" r="4.2" fill="#0284c7"/>
          <circle cx="${gx(php).toFixed(1)}" cy="${gy(q2).toFixed(1)}" r="4.2" fill="#d97706"/>
          ${st === 4 ? `<circle cx="${gx(200).toFixed(1)}" cy="${gy(480).toFixed(1)}" r="5.5" fill="#10b981" stroke="#ffffff" stroke-width="1.6"/>` : ''}

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Kiểm Định Bảo Toàn Nhiệt Q</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Lần 1: 1000 W × 600 s</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#d97706">• Lần 2: 600 W × 1200 s</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="var(--fg)">• Hao phí thử: P(hp) = ${php} W</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#0284c7">• Nhiệt nhận 1: Q₁ = ${q1.toFixed(0)} kJ</text>
          <text x="306" y="152" font-size="9.3" font-weight="700" fill="#d97706">• Nhiệt nhận 2: Q₂ = ${q2.toFixed(0)} kJ</text>
          ${st > 1 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#7c3aed">• Cân bằng: 1000−P = 2(600−P)</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${diff < 1 ? '#059669' : '#dc2626'}">• Chênh lệch: ΔQ = ${diff.toFixed(0)} kJ</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Hao phí môi trường: 200 W') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>P<sub>hp</sub> = 200 W</code>: cả hai lần đun đều cấp đúng <code>Q₁ = Q₂ = 480 kJ</code> vào nước ⇒ Công suất hao phí <b>200 W</b>!`
          : `Thử <code>P<sub>hp</sub> = ${php} W</code>: lần đun 1 cấp <code>Q₁ = ${q1.toFixed(0)} kJ</code> trong khi lần đun 2 cấp <code>Q₂ = ${q2.toFixed(0)} kJ</code> (còn lệch <code>${diff.toFixed(0)} kJ</code>).`;
        return { valText: `P(hp) = ${php} W`, svgBody, readoutHtml };
      }
    });
  };

  /* 211-4: Ghép đèn cực đại E = 24 V, r = 2 Ω với bóng (6 V - 3 W) -> 24 bóng */
  window.VARIANT_STAGE_CAPTIONS['211-4'] = {
    title: 'Ghép Mạng Đèn Đối Xứng Cực Đại & Định Lý Truyền Công Suất Lớn Nhất',
    guide: 'Kéo thanh trượt cường độ dòng mạch chính <code>I</code> để khảo sát parabol công suất mạch ngoài và tìm mạng nguyên <code>m × n</code> bóng đèn <code>(6 V – 3 W)</code> sáng bình thường tối đa.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mỗi bóng đèn <code>(6 V – 3 W)</code> sáng bình thường cần đúng <code>U<sub>đm</sub> = 6.0 V, I<sub>đm</sub> = 0.50 A, P<sub>đm</sub> = 3.0 W</code>.',
      '👣 <b>Bước 1/4:</b> Ghép <code>m</code> dãy song song, mỗi dãy <code>n</code> bóng nối tiếp: định luật Ohm toàn mạch cho <code>24 = 6n + (0.5m) × 2 ⇔ 6n + m = 24</code>. Tại <code>I = 3 A</code> có mạng <code>6 × 3 = 18 bóng</code>.',
      '🔎 <b>Bước 2/4:</b> Tổng công suất toàn bộ đèn bằng công suất mạch ngoài <code>N · 3 = P<sub>ngoài</sub> = E · I − I² r ≤ E² ÷ (4r) = 72 W</code>.',
      '📐 <b>Bước 3/4:</b> Nghiệm nguyên đối xứng bên sườn phải tại <code>I = 9.0 A</code> (<code>m = 18, n = 1</code>) cũng chỉ thắp sáng được <code>18 bóng</code>.',
      '🎯 <b>Bước 4/4:</b> Đỉnh parabol đạt tại <code>I = 6.0 A</code> (<code>R<sub>bộ</sub> = r = 2.0 Ω</code>, mạng <code>m = 12</code> dãy × <code>n = 2</code> bóng) thắp sáng tối đa <b>24 bóng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['211-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⚡ Dòng điện mạch chính <code>I</code>:',
      min: 1.5, max: 10.5, step: 0.5, initVal: 2.0,
      stageValues: [2.0, 3.0, 4.5, 9.0, 6.0],
      render(I, st) {
        const uOut = 24.0 - 2.0 * I;
        const pOut = uOut * I;
        const nCeil = pOut / 3.0;
        const gx = (i) => 54 + (i / 12.0) * 212;
        const gy = (nb) => 210 - (nb / 26.0) * 138;
        let pts = '';
        for (let k = 0; k < 25; k++) {
          const iv = k * 0.5;
          const nv = ((24.0 - 2.0 * iv) * iv) / 3.0;
          pts += `${gx(iv).toFixed(1)},${gy(nv).toFixed(1)} `;
        }

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Parabol Số Đèn Tối Đa N = P(ngoài) ÷ 3</text>

          <line x1="54" y1="64" x2="54" y2="210" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="54" y1="210" x2="272" y2="210" stroke="var(--fg)" stroke-width="1.6"/>
          ${[0, 10, 20].map((nv) => `
            <line x1="51" y1="${gy(nv).toFixed(1)}" x2="266" y2="${gy(nv).toFixed(1)}" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3 3"/>
            <text x="48" y="${(gy(nv) + 3.4).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${nv}</text>
          `).join('')}
          ${[0, 3, 6, 9, 12].map((iv) => `
            <line x1="${gx(iv).toFixed(1)}" y1="210" x2="${gx(iv).toFixed(1)}" y2="214" stroke="var(--fg)" stroke-width="1.2"/>
            <text x="${gx(iv).toFixed(1)}" y="226" text-anchor="middle" font-size="9.2" fill="var(--muted)">${iv}</text>
          `).join('')}
          <text x="160" y="246" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--fg)">Dòng điện mạch chính I (A)</text>

          <polyline points="${pts.trim()}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          ${st > 0 ? `
            <circle cx="${gx(3).toFixed(1)}" cy="${gy(18).toFixed(1)}" r="4.2" fill="#7c3aed"/>
            <circle cx="${gx(9).toFixed(1)}" cy="${gy(18).toFixed(1)}" r="4.2" fill="#7c3aed"/>
          ` : ''}
          <circle cx="${gx(I).toFixed(1)}" cy="${gy(nCeil).toFixed(1)}" r="5.2" fill="${st === 4 ? '#10b981' : '#d97706'}" stroke="#ffffff" stroke-width="1.5"/>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Cực Trị Công Suất & Nghiệm Nguyên</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Dòng mạch chính: I = ${I.toFixed(1)} A</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="var(--fg)">• Áp mạch ngoài: U = ${uOut.toFixed(1)} V</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#d97706">• Công suất ngoài: P = ${pOut.toFixed(1)} W</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Trần P÷3W: ${nCeil.toFixed(2)} bóng</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="var(--fg)">• Phương trình: 6n + m = 24</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#059669">• Đỉnh P(max) = 72 W khi R = r</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${I === 6 ? '#059669' : '#0284c7'}">• ${I === 6 ? 'Khớp mạng 12 dãy × 2 bóng!' : (I === 3 || I === 9 ? 'Khớp mạng nguyên 18 bóng' : 'Chưa khớp bội số nguyên 6 V')}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Thắp sáng tối đa: 24 bóng') : ''}
        `;

        const readoutHtml = st === 4
          ? `Đạt đỉnh công suất mạch ngoài <code>P<sub>max</sub> = 72.0 W</code> tại <code>m = 12</code> dãy song song × <code>n = 2</code> bóng nối tiếp ⇒ Tối đa <b>24 bóng</b>!`
          : `Tại dòng chính <code>I = ${I.toFixed(1)} A</code>: điện áp mạch ngoài là <code>U = ${uOut.toFixed(1)} V</code>, công suất ngoài đạt <code>P = ${pOut.toFixed(1)} W</code>.`;
        return { valText: `I = ${I.toFixed(1)} A`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 212 — ĐỊNH LUẬT TORRICELLI, VENTURI & ỐNG XI-PHÔNG (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_212_bernoulli_siphon = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Bình nước rộng giữ mực nước <code>H = 100 cm</code>, mở lỗ nhỏ ở độ cao <code>y</code> so với sàn. Kéo thanh trượt <code>y</code> để quan sát quỹ đạo parabol của tia nước!',
    '👣 <b>Bước 1/4 (Định luật Torricelli):</b> Lỗ nằm cách mặt thoáng <code>h = H − y</code> nên tốc độ phun ngang ban đầu của tia nước là <code>v₀ = √(2gh)</code>.',
    '🔎 <b>Bước 2/4 (Chuyển động ném ngang):</b> Rời lỗ phun, mỗi phần tử nước rơi tự do từ độ cao <code>y</code> xuống sàn mất thời gian <code>t = √(2y ÷ g)</code>.',
    '📐 <b>Bước 3/4 (Đường tròn Torricelli khử g):</b> Tầm xa ngang <code>x = v₀ · t = √(2gh) · √(2y ÷ g) = 2√(h · y)</code> hoàn toàn độc lập với gia tốc trọng trường <code>g</code>!',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Tại <code>y = 36 cm</code> (<code>h = 64 cm</code>), tầm phun ngang đạt <code>x = 2 × √(64 × 36) = 2 × 8 × 6</code> = <b>96 cm</b>!'
  ];

  window.VIZ_REGISTRY.phys_212_bernoulli_siphon = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '💧 Độ cao lỗ phun so với sàn <code>y</code>:',
      min: 12, max: 88, step: 2, initVal: 20,
      stageValues: [20, 26, 30, 34, 36],
      render(y, st) {
        const H = 100;
        const h = H - y;
        const xRange = 2 * Math.pow(h * y, 0.5);
        const sc = 1.4;
        const yTop = 76, yFl = 216, xWall = 94;
        const yHole = yFl - y * sc;
        let jetPts = '';
        for (let k = 0; k < 17; k++) {
          const s = k / 16.0;
          const jx = xWall + s * xRange * sc;
          const jy = yHole + s * s * (y * sc);
          jetPts += `${jx.toFixed(1)},${jy.toFixed(1)} `;
        }

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Tia Nước Torricelli x = 2√(h·y)</text>
          <text x="66" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">H = 100 cm</text>

          <rect x="38" y="${yTop}" width="56" height="140" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="2"/>
          <line x1="42" y1="${yTop + 28}" x2="90" y2="${yTop + 28}" stroke="rgba(2,132,199,0.35)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="42" y1="${yTop + 70}" x2="90" y2="${yTop + 70}" stroke="rgba(2,132,199,0.35)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="42" y1="${yTop + 112}" x2="90" y2="${yTop + 112}" stroke="rgba(2,132,199,0.35)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="${xWall}" y1="${yHole.toFixed(1)}" x2="${(xWall + 28).toFixed(1)}" y2="${yHole.toFixed(1)}" stroke="#d97706" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <line x1="30" y1="${yFl}" x2="274" y2="${yFl}" stroke="var(--fg)" stroke-width="2.2"/>

          ${st > 1 ? `<path d="M ${xWall} ${yTop} A 70 70 0 0 1 ${xWall} ${yFl}" fill="none" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="4 3"/>` : ''}
          <polyline points="${jetPts.trim()}" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <circle cx="${xWall}" cy="${yHole.toFixed(1)}" r="3.6" fill="#dc2626"/>
          <circle cx="${(xWall + xRange * sc).toFixed(1)}" cy="${yFl}" r="4.6" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>

          <text x="158" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Điểm chạm sàn cách chân bình đoạn x</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Phân Tích Động Học Tia Nước</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="var(--fg)">• Chiều cao cột nước: H = 100 cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#dc2626">• Độ cao lỗ mở: y = ${y} cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#0284c7">• Độ sâu dưới mặt: h = ${h} cm</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="var(--fg)">• Tốc độ phun: v₀ = √(2gh)</text>` : ''}
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#7c3aed">• Rơi tự do: t = √(2y ÷ g)</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#d97706">• Trung bình nhân: √(hy) = ${Math.pow(h * y, 0.5).toFixed(1)}</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Tầm xa ngang: x = ${xRange.toFixed(1)} cm</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Tầm xa tia nước: x = 96 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>y = 36 cm</code> (độ sâu <code>h = 64 cm</code>): <code>x = 2√(64 × 36) = 2 × 48</code> ⇒ Tầm xa ngang của tia nước là <b>96 cm</b>!`
          : `Khi lỗ mở ở <code>y = ${y} cm</code> (cách mặt thoáng <code>h = ${h} cm</code>): tia nước phun ngang chạm sàn tại khoảng cách <code>x = ${xRange.toFixed(1)} cm</code>.`;
        return { valText: `y = ${y} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 212-2: Cực đại tầm phun xa ngang Torricelli (H = 100 cm -> x_max = 100 cm) */
  window.VARIANT_STAGE_CAPTIONS['212-2'] = {
    title: 'Cực Đại Tầm Phun Xa Torricelli & Đường Bao Tuyến Tính 45° Của Họ Tia Nước',
    guide: 'Kéo thanh trượt độ cao lỗ mở <code>y</code> dọc toàn bộ thành bình để tìm vị trí tối ưu cho tầm phun ngang lớn nhất trên mặt sàn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mở lỗ quá thấp gần đáy bình: tốc độ phun rất mạnh nhưng thời gian rơi tự do quá ngắn nên tia nước cắm xuống sàn sớm.',
      '👣 <b>Bước 1/4:</b> Tính đối xứng bù nhau: hai lỗ mở đối xứng qua trung điểm (như <code>y = 30 cm</code> và <code>y = 70 cm</code>) luôn chạm sàn tại cùng một điểm!',
      '🔎 <b>Bước 2/4:</b> Mở lỗ quá cao gần mặt thoáng: thời gian rơi dài nhưng áp suất cột nước <code>h = H − y</code> yếu khiến tốc độ phun nhỏ.',
      '📐 <b>Bước 3/4:</b> Áp dụng bất đẳng thức Cauchy cho hai số dương có tổng không đổi <code>h + y = H</code>: <code>x = 2√(h · y) ≤ h + y = H</code>, dấu bằng đạt tại trung điểm <code>y = h = H ÷ 2</code>.',
      '🎯 <b>Bước 4/4:</b> Mở lỗ đúng chính giữa thành bình (<code>y = 50 cm</code>), tầm phun xa ngang đạt cực đại bằng đúng chiều cao cột nước <b>100 cm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['212-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🎯 Chọn độ cao mở lỗ <code>y</code>:',
      min: 10, max: 90, step: 2, initVal: 18,
      stageValues: [18, 30, 70, 42, 50],
      render(y, st) {
        const H = 100;
        const h = H - y;
        const xRange = 2 * Math.pow(h * y, 0.5);
        const sc = 1.4, yTop = 76, yFl = 216, xWall = 90;
        const jetFor = (yv) => {
          const hv = H - yv;
          const xr = 2 * Math.pow(hv * yv, 0.5);
          const yh = yFl - yv * sc;
          let p = '';
          for (let k = 0; k < 15; k++) {
            const s = k / 14.0;
            p += `${(xWall + s * xr * sc).toFixed(1)},${(yh + s * s * yv * sc).toFixed(1)} `;
          }
          return p.trim();
        };

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Cực Trị Tầm Phun & Đường Bao 45°</text>
          <text x="62" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">${st > 0 ? 'H = 100 cm' : 'Cột nước H'}</text>

          <rect x="36" y="${yTop}" width="54" height="140" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2"/>
          <line x1="40" y1="${yTop + 35}" x2="86" y2="${yTop + 35}" stroke="rgba(2,132,199,0.35)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="40" y1="${yTop + 70}" x2="86" y2="${yTop + 70}" stroke="rgba(2,132,199,0.45)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="40" y1="${yTop + 105}" x2="86" y2="${yTop + 105}" stroke="rgba(2,132,199,0.35)" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="28" y1="${yFl}" x2="274" y2="${yFl}" stroke="var(--fg)" stroke-width="2.2"/>

          ${st > 0 ? `
            <polyline points="${jetFor(30)}" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>
            <polyline points="${jetFor(70)}" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>
          ` : ''}
          ${st > 2 ? `<line x1="${xWall}" y1="${yTop}" x2="${(xWall + 100 * sc).toFixed(1)}" y2="${yFl}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 3"/>` : ''}

          <polyline points="${jetFor(y)}" fill="none" stroke="${st === 4 ? '#059669' : '#0284c7'}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="${xWall}" cy="${(yFl - y * sc).toFixed(1)}" r="3.8" fill="#dc2626"/>
          <circle cx="${(xWall + xRange * sc).toFixed(1)}" cy="${yFl}" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>
          <text x="158" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Đối xứng: x(y) = x(H − y) = 2√(hy)</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Tối Ưu Cauchy h + y = H</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#dc2626">• Độ cao lỗ: y = ${y} cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#0284c7">• Độ sâu lỗ: h = ${h} cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="var(--fg)">• Tích số: h·y = ${h * y} cm²</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Đối xứng: x(30) = x(70)</text>` : ''}
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#d97706">• BĐT: 2√(hy) ≤ h + y = H</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#dc2626">• Điểm rơi cực trị: y = H ÷ 2</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Tầm xa hiện tại: ${xRange.toFixed(1)} cm</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Tầm phun cực đại: 100 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Đạt cực đại tại trung điểm thành bình <code>y = h = 50 cm</code>: <code>x<sub>max</sub> = 2√(50 × 50) = H</code> ⇒ Tầm phun xa nhất bằng <b>100 cm</b>!`
          : `Khi mở lỗ ở độ cao <code>y = ${y} cm</code> (độ sâu dưới mặt thoáng <code>h = ${h} cm</code>): tia nước chạm sàn tại khoảng cách ngang <code>x = ${xRange.toFixed(1)} cm</code>.`;
        return { valText: `y = ${y} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 212-3: Ống lưu lượng kế Venturi S1 = 20 cm², S2 = 10 cm², Δh = 15 cm -> 1 m/s */
  window.VARIANT_STAGE_CAPTIONS['212-3'] = {
    title: 'Lưu Lượng Kế Venturi: Tăng Tốc Cổ Thắt & Độ Hụt Áp Suất Tĩnh',
    guide: 'Kéo thanh trượt độ chênh mực nước <code>Δh</code> giữa hai ống đo áp gắn tại đoạn rộng (<code>S₁ = 20 cm²</code>) và đoạn hẹp (<code>S₂ = 10 cm²</code>) để xác định tốc độ dòng chảy <code>v₁</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Nước chảy dừng qua ống nằm ngang thắt tiết diện từ <code>S₁ = 20.0 cm²</code> xuống <code>S₂ = 10.0 cm²</code> làm cột nước áp kế ở cổ hẹp tụt thấp hơn đoạn rộng!',
      '👣 <b>Bước 1/4:</b> Phương trình liên tục bảo toàn lưu lượng thể tích: <code>S₁ v₁ = S₂ v₂ ⇒ v₂ = (20 ÷ 10) v₁ = 2 v₁</code>.',
      '🔎 <b>Bước 2/4:</b> Hiệu áp suất tĩnh giữa hai mặt cắt được đo trực tiếp bằng độ chênh cột nước: <code>p₁ − p₂ = ρ g Δh</code>.',
      '📐 <b>Bước 3/4:</b> Phương trình Bernoulli trên cùng độ cao: <code>p₁ − p₂ = ½ ρ (v₂² − v₁²) = ½ ρ (4v₁² − v₁²) = (3 ÷ 2) ρ v₁² ⇒ v₁ = √(2gΔh ÷ 3)</code>.',
      '🎯 <b>Bước 4/4:</b> Tại <code>Δh = 15.0 cm = 0.15 m</code>: <code>v₁ = √(2 × 10 × 0.15 ÷ 3) = √1.00</code> = <b>1 m/s</b> (hay <b>1.00 m/s</b>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['212-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '📏 Độ chênh hai cột áp kế <code>Δh</code>:',
      min: 3.0, max: 24.0, step: 0.5, initVal: 6.0,
      stageValues: [6.0, 9.0, 11.5, 13.5, 15.0],
      render(dh, st) {
        const v1 = Math.pow(dh / 15.0, 0.5);
        const v2 = 2.0 * v1;
        const dpKpa = 0.1 * dh;
        const y1 = 72;
        const y2 = y1 + dh * 3.4;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Ống Lưu Lượng Kế Venturi Nằm Ngang</text>
          <text x="78" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Ống 1 (S₁)</text>
          <text x="169" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7c3aed">Ống 2 (S₂)</text>

          <polygon points="34,164 112,164 142,174 196,174 226,164 270,164 270,204 226,204 196,194 142,194 112,204 34,204" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2"/>

          <rect x="72" y="${y1}" width="12" height="${164 - y1}" fill="rgba(2,132,199,0.38)"/>
          <polyline points="72,164 72,60 84,60 84,164" fill="none" stroke="#0284c7" stroke-width="1.8"/>

          <rect x="163" y="${y2.toFixed(1)}" width="12" height="${(174 - y2).toFixed(1)}" fill="rgba(124,58,237,0.35)"/>
          <polyline points="163,174 163,60 175,60 175,174" fill="none" stroke="#7c3aed" stroke-width="1.8"/>

          <line x1="84" y1="${y1}" x2="210" y2="${y1}" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="175" y1="${y2.toFixed(1)}" x2="210" y2="${y2.toFixed(1)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 3"/>
          <text x="238" y="102" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">Δh = ${dh.toFixed(1)}</text>

          <line x1="46" y1="184" x2="${(58 + v1 * 22).toFixed(1)}" y2="184" stroke="#0284c7" stroke-width="2.3" marker-end="url(#arr-blue)"/>
          <line x1="146" y1="184" x2="${(158 + v2 * 18).toFixed(1)}" y2="184" stroke="#059669" stroke-width="2.3" marker-end="url(#arr-green)"/>
          <text x="152" y="240" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Cổ hẹp chảy gấp đôi ⇒ áp tĩnh tụt xuống</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Liên Tục & Định Luật Bernoulli</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="var(--fg)">• Tiết diện: S₁=20, S₂=10 cm²</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#dc2626">• Độ chênh cột: Δh = ${dh.toFixed(1)} cm</text>
          ${st > 0 ? `<text x="306" y="108" font-size="9.3" font-weight="700" fill="#7c3aed">• Liên tục: v₂ = 2 · v₁</text>` : ''}
          ${st > 1 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="#d97706">• Độ giảm áp: Δp = ${dpKpa.toFixed(2)} kPa</text>` : ''}
          ${st > 2 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="var(--fg)">• Bernoulli: 1.5 ρv₁² = ρgΔh</text>` : ''}
          <text x="306" y="174" font-size="9.3" font-weight="700" fill="#7c3aed">• Tốc độ cổ hẹp: v₂ = ${v2.toFixed(2)} m/s</text>
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Tốc độ ống rộng: v₁ = ${v1.toFixed(2)} m/s</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Tốc độ ống rộng: v₁ = 1 m/s') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi <code>Δh = 15.0 cm</code>: <code>v₁ = √(2 × 10 × 0.15 ÷ 3) = 1.00 m/s</code> (cổ hẹp <code>v₂ = 2.00 m/s</code>) ⇒ Tốc độ đoạn rộng là <b>1 m/s</b>!`
          : `Với độ chênh cột nước <code>Δh = ${dh.toFixed(1)} cm</code> (<code>Δp = ${dpKpa.toFixed(2)} kPa</code>): tốc độ dòng nước tại đoạn rộng là <code>v₁ = ${v1.toFixed(2)} m/s</code> và cổ hẹp là <code>v₂ = ${v2.toFixed(2)} m/s</code>.`;
        return { valText: `Δh = ${dh.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 212-4: Giới hạn động lực học đỉnh ống xi-phông (H = 3.20 m -> h_max = 6.8 m) */
  window.VARIANT_STAGE_CAPTIONS['212-4'] = {
    title: 'Giới Hạn Chiều Cao Đỉnh Ống Xi-Phông Theo Bernoulli Động Lực Học',
    guide: 'Kéo thanh trượt nâng dần đỉnh <code>C</code> của ống xi-phông cao hơn mặt hồ một khoảng <code>h</code> để quan sát áp suất tại đỉnh giảm dần về ngưỡng chân không đứt dòng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ống xi-phông đều dẫn nước từ mặt hồ (<code>p₀ = 100 kPa</code>) vắt qua đỉnh bờ đê <code>C</code> xuống đầu ra thấp hơn mặt hồ <code>H = 3.20 m</code>.',
      '👣 <b>Bước 1/4:</b> Viết phương trình Bernoulli từ mặt hồ rộng tới đầu ra tự do ngoài khí quyển (<code>p<sub>ra</sub> = p₀</code>): tốc độ chảy trong toàn ống là <code>v = √(2gH) = 8.0 m/s</code>!',
      '🔎 <b>Bước 2/4:</b> Bẫy chết người: khác với ống Torricelli tĩnh (<code>10.0 m</code>), nước đang chảy ở <code>8.0 m/s</code> làm áp suất tại đỉnh mất thêm thành phần động năng <code>½ρv² = ρgH = 32 kPa</code>!',
      '📐 <b>Bước 3/4:</b> Áp suất tại đỉnh cao nhất <code>C</code> là <code>p<sub>C</sub> = p₀ − ρgh − ½ρv² = p₀ − ρg(h + H)</code>. Điều kiện không đứt dòng <code>p<sub>C</sub> ≥ 0 ⇒ h ≤ p₀÷(ρg) − H</code>.',
      '🎯 <b>Bước 4/4:</b> Đỉnh xi-phông chỉ được cao hơn mặt hồ tối đa <code>h<sub>max</sub> = 10.0 − 3.20</code> = <b>6.8 m</b> (hay <b>6.80 m</b>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['212-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '⛰️ Độ cao đỉnh xi-phông so với hồ <code>h</code>:',
      min: 2.4, max: 8.4, step: 0.2, initVal: 3.6,
      stageValues: [3.6, 4.8, 5.6, 6.4, 6.8],
      render(h, st) {
        const H = 3.2;
        const pC = 100.0 - 10.0 * (h + H);
        const broken = pC < -0.05;
        const yLake = 160, yOut = 198;
        const yC = 160 - h * 11.4;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Giới Hạn Chân Không Đỉnh Xi-Phông</text>
          <text x="164" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="${broken ? '#dc2626' : '#0284c7'}">Đỉnh C (h = ${h.toFixed(1)} m)</text>

          <rect x="34" y="${yLake}" width="80" height="48" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="58" y="150" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Mặt hồ p₀</text>

          <path d="M 84 186 C 84 ${(yC + 10).toFixed(1)}, 130 ${yC.toFixed(1)}, 164 ${yC.toFixed(1)} C 198 ${yC.toFixed(1)}, 236 ${(yC + 20).toFixed(1)}, 236 ${yOut}" fill="none" stroke="${broken ? '#dc2626' : '#0284c7'}" stroke-width="6.5" stroke-linecap="round" ${broken ? 'stroke-dasharray="7 5"' : ''}/>
          <circle cx="164" cy="${yC.toFixed(1)}" r="4.8" fill="${broken ? '#dc2626' : '#059669'}" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="84" cy="186" r="3.2" fill="#0284c7"/>
          <circle cx="236" cy="${yOut}" r="3.6" fill="#059669"/>
          <line x1="236" y1="${yOut}" x2="258" y2="${yOut + 8}" stroke="#059669" stroke-width="2.1" marker-end="url(#arr-green)"/>
          <line x1="164" y1="${yC.toFixed(1)}" x2="164" y2="${yLake}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 3"/>
          <line x1="114" y1="${yLake}" x2="254" y2="${yLake}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>

          <text x="228" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">Đầu ra (−3.2 m)</text>
          <text x="152" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Động năng dòng chảy trừ bớt cột áp H</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Áp Suất Tuyệt Đối Tại Đỉnh C</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="var(--fg)">• Cột khí quyển: p₀÷(ρg) = 10.0 m</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#059669">• Độ hạ đầu ra: H = 3.20 m</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#0284c7">• Độ cao đỉnh thử: h = ${h.toFixed(1)} m</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Tốc độ chảy: v = √(2gH) = 8 m/s</text>` : ''}
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#d97706">• Sụt áp động: ½ρv² = 32.0 kPa</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--fg)">• Điều kiện: h + H ≤ 10.0 m</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${broken ? '#dc2626' : '#059669'}">• ${broken ? 'p(C) < 0 ⇒ Đứt dòng chân không!' : 'Áp đỉnh p(C) = ' + Math.max(0, pC).toFixed(1) + ' kPa'}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Đỉnh tối đa: h(max) = 6.8 m') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại ngưỡng chân không <code>p<sub>C</sub> = 0</code>: <code>h<sub>max</sub> = p₀ ÷ (ρg) − H = 10.0 − 3.20</code> ⇒ Đỉnh ống cao tối đa <b>6.8 m</b> (hay <b>6.80 m</b>)!`
          : (broken
            ? `Ở <code>h = ${h.toFixed(1)} m</code>: tổng cột tĩnh + động vượt quá <code>10.0 m</code> nên cột nước bị bứt đứt tạo bọt chân không tại đỉnh!`
            : `Ở <code>h = ${h.toFixed(1)} m</code>: dòng chảy duy trì tốc độ <code>8.0 m/s</code>, áp suất tuyệt đối tại đỉnh còn <code>p<sub>C</sub> = ${pC.toFixed(1)} kPa</code>.`);
        return { valText: `h = ${h.toFixed(1)} m`, svgBody, readoutHtml };
      }
    });
  };

  /* ========================================================================
     CHUYÊN ĐỀ 213 — QUANG HỌC MẮT, KÍNH HIỂN VI & KÍNH THIÊN VĂN (4 LABS)
     ======================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT.phys_213_eye_micro_tele = [
    '🖼️ <b>Bước 0/4 (Khởi tạo):</b> Mắt cận thị có điểm cực viễn <code>OC<sub>V</sub> = 52.0 cm</code>, đeo kính phân kỳ cách mắt <code>ℓ = 2.0 cm</code>. Kéo thanh trượt độ tụ <code>D</code> để hội tụ ảnh lên võng mạc!',
    '👣 <b>Bước 1/4 (Nguyên tắc sửa tật cận thị):</b> Để nhìn vật ở vô cực (<code>d = ∞</code>) không phải điều tiết, kính phân kỳ phải tạo ảnh ảo của vật ở vô cực trùng khít với điểm cực viễn <code>C<sub>V</sub></code>.',
    '🔎 <b>Bước 2/4 (Trừ khoảng cách đeo kính ℓ):</b> Vì kính đặt trước mắt đoạn <code>ℓ = 2.0 cm</code>, khoảng cách từ quang tâm kính <code>K</code> tới điểm cực viễn chỉ còn <code>KC<sub>V</sub> = OC<sub>V</sub> − ℓ = 50.0 cm</code>!',
    '📐 <b>Bước 3/4 (Tiêu cự âm của kính phân kỳ):</b> Với <code>d = ∞</code> thì <code>d\' = f = −KC<sub>V</sub> = −50.0 cm = −0.50 m</code>.',
    '🎯 <b>Bước 4/4 (Kết luận):</b> Độ tụ của kính cận cần đeo là <code>D = 1 ÷ f = 1 ÷ (−0.50 m)</code> = <b>−2 dp</b> (hay <b>−2.0 dp</b>)!'
  ];

  window.VIZ_REGISTRY.phys_213_eye_micro_tele = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '👓 Độ tụ kính phân kỳ <code>D</code>:',
      min: -3.25, max: -0.75, step: 0.25, initVal: -1.0,
      stageValues: [-1.0, -1.25, -1.5, -1.75, -2.0],
      render(D, st) {
        const absD = Math.abs(D);
        const fAbs = 100.0 / absD;
        const distEye = fAbs + 2.0;
        const dTxt = '−' + absD.toFixed(2);
        const fTxt = '−' + fAbs.toFixed(1);
        const xK = 180, xO = 212, xRet = 256, yAx = 138;
        const xCv = 90;
        const xFp = clamp(xK - fAbs * 1.8, 34, 162);
        const xFoc = clamp(256 - (distEye - 52.0) * 0.35, 236, 266);

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Kính Cận Đặt Cách Mắt ℓ = 2.0 cm</text>
          <text x="174" y="80" text-anchor="end" font-size="9.2" font-weight="800" fill="#0284c7">Kính K</text>
          <text x="224" y="80" font-size="9.2" font-weight="800" fill="#059669">Mắt O</text>

          <line x1="28" y1="${yAx}" x2="270" y2="${yAx}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="${xK}" y1="94" x2="${xK}" y2="182" stroke="#0284c7" stroke-width="2.4"/>
          <polyline points="${xK - 5},90 ${xK},96 ${xK + 5},90" fill="none" stroke="#0284c7" stroke-width="2"/>
          <polyline points="${xK - 5},186 ${xK},180 ${xK + 5},186" fill="none" stroke="#0284c7" stroke-width="2"/>

          <circle cx="234" cy="${yAx}" r="22" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2"/>
          <ellipse cx="${xO + 2}" cy="${yAx}" rx="3.5" ry="13" fill="rgba(2,132,199,0.30)" stroke="#0284c7" stroke-width="1.5"/>

          <line x1="32" y1="${yAx - 12}" x2="${xK}" y2="${yAx - 12}" stroke="#d97706" stroke-width="2"/>
          <line x1="32" y1="${yAx + 12}" x2="${xK}" y2="${yAx + 12}" stroke="#d97706" stroke-width="2"/>
          <line x1="${xFp.toFixed(1)}" y1="${yAx}" x2="${xK}" y2="${yAx - 12}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 3"/>
          <line x1="${xFp.toFixed(1)}" y1="${yAx}" x2="${xK}" y2="${yAx + 12}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 3"/>
          <polyline points="${xK},${yAx - 12} ${xO},${yAx - 15} ${xFoc.toFixed(1)},${yAx}" fill="none" stroke="#059669" stroke-width="2"/>
          <polyline points="${xK},${yAx + 12} ${xO},${yAx + 15} ${xFoc.toFixed(1)},${yAx}" fill="none" stroke="#059669" stroke-width="2"/>

          <circle cx="${xCv}" cy="${yAx}" r="4" fill="#dc2626"/>
          <circle cx="${xFp.toFixed(1)}" cy="${yAx}" r="4.2" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="${xRet}" cy="${yAx}" r="3.5" fill="#059669"/>
          <text x="${xCv}" y="172" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">C(V)</text>
          <text x="152" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">KC(V) = OC(V) − ℓ = 52 − 2 cm</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Hội Tụ Chùm Sáng Từ Vô Cực</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#dc2626">• Cực viễn mắt: OC(V) = 52.0 cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="var(--fg)">• Kính cách mắt: ℓ = 2.0 cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#0284c7">• Độ tụ thử: D = ${dTxt} dp</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Tiêu cự kính: f = ${fTxt} cm</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="var(--fg)">• Ảnh F' cách mắt: ${distEye.toFixed(1)} cm</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#059669">• Điều kiện nét: F' trùng C(V)</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${Math.abs(absD - 2) < 0.05 ? '#059669' : '#d97706'}">• ${Math.abs(absD - 2) < 0.05 ? 'Hội tụ đúng trên võng mạc!' : 'Tiêu điểm chưa chạm võng mạc'}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Độ tụ kính cận: D = −2 dp') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi <code>f = −(52.0 − 2.0) = −50.0 cm = −0.50 m</code>: tiêu điểm ảnh trùng khít <code>C<sub>V</sub></code> ⇒ Độ tụ kính cận cần đeo là <b>−2 dp</b>!`
          : `Thử kính <code>D = ${dTxt} dp</code> (<code>f = ${fTxt} cm</code>): chùm sáng từ vô cực cho ảnh ảo cách mắt <code>${distEye.toFixed(1)} cm</code> (chưa trùng điểm cực viễn <code>52.0 cm</code>).`;
        return { valText: `D = ${dTxt} dp`, svgBody, readoutHtml };
      }
    });
  };

  /* 213-2: Kính lão / viễn thị OC_C = 50 cm đọc sách ở d = 25 cm -> f = 50 cm */
  window.VARIANT_STAGE_CAPTIONS['213-2'] = {
    title: 'Sửa Tật Viễn Thị: Đưa Ảnh Ảo Trang Sách Từ 25 cm Ra Điểm Cực Cận',
    guide: 'Kéo thanh trượt tiêu cự thấu kính hội tụ <code>f</code> đeo sát mắt để đẩy ảnh ảo của trang sách (<code>d = 25.0 cm</code>) lùi đúng ra điểm cực cận của mắt viễn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mắt viễn thị có điểm cực cận lùi ra xa nên không thể đọc trực tiếp trang sách đặt ở khoảng cực cận chuẩn <code>d = 25.0 cm</code>.',
      '👣 <b>Bước 1/4:</b> Thấu kính hội tụ đeo sát mắt (<code>ℓ = 0</code>) phải tạo ra một <b>ảnh ảo cùng chiều</b> của trang sách nằm ngay tại điểm cực cận <code>OC<sub>C</sub> = 50.0 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Vì ảnh ảo nằm cùng phía với trang sách trước kính nên theo quy ước dấu quang học: <code>d = +25.0 cm</code> và <code>d\' = −50.0 cm</code> (bẫy quên dấu trừ!).',
      '📐 <b>Bước 3/4:</b> Áp dụng công thức thấu kính mỏng: <code>1 ÷ f = 1 ÷ d + 1 ÷ d\' = 1 ÷ 25.0 + 1 ÷ (−50.0) = (2 − 1) ÷ 50.0 = 1 ÷ 50.0</code>.',
      '🎯 <b>Bước 4/4:</b> Tiêu cự tối thiểu của thấu kính hội tụ cần đeo là <b>50 cm</b> (tương ứng độ tụ <code>D = +2.0 dp</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['213-2'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔍 Tiêu cự kính hội tụ <code>f</code>:',
      min: 30, max: 80, step: 5, initVal: 75,
      stageValues: [75, 65, 60, 55, 50],
      render(f, st) {
        const d = 25.0;
        const dImgAbs = (d * f) / (f - d);
        const xK = 212, yAx = 148;
        const xBook = 136;
        const xCc = 60;
        const xImg = clamp(xK - dImgAbs * 3.04, 34, 150);
        const hImg = clamp(18 * (dImgAbs / 25.0), 18, 52);

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Kính Hội Tụ Sửa Mắt Viễn Đọc Sách</text>
          <text x="68" y="64" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">Cực cận C(C)</text>
          <text x="212" y="64" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Kính sát mắt</text>

          <line x1="28" y1="${yAx}" x2="270" y2="${yAx}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="${xK}" y1="96" x2="${xK}" y2="196" stroke="#0284c7" stroke-width="2.4"/>
          <polyline points="${xK - 5},102 ${xK},95 ${xK + 5},102" fill="none" stroke="#0284c7" stroke-width="2"/>
          <polyline points="${xK - 5},190 ${xK},197 ${xK + 5},190" fill="none" stroke="#0284c7" stroke-width="2"/>
          <circle cx="234" cy="${yAx}" r="20" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2"/>

          <line x1="${xBook}" y1="${yAx}" x2="${xBook}" y2="${yAx - 18}" stroke="#d97706" stroke-width="2.5" marker-end="url(#arr-amber)"/>
          <line x1="${xImg.toFixed(1)}" y1="${yAx}" x2="${xImg.toFixed(1)}" y2="${(yAx - hImg).toFixed(1)}" stroke="#7c3aed" stroke-width="2.3" stroke-dasharray="4 2" marker-end="url(#arr-violet)"/>
          <line x1="${xImg.toFixed(1)}" y1="${(yAx - hImg).toFixed(1)}" x2="${xK}" y2="${yAx - 18}" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 3"/>
          <line x1="${xBook}" y1="${yAx - 18}" x2="${xK}" y2="${yAx - 18}" stroke="#d97706" stroke-width="1.8"/>

          <circle cx="${xCc}" cy="${yAx}" r="4.2" fill="#dc2626"/>
          <text x="${xBook}" y="178" text-anchor="middle" font-size="9.2" font-weight="700" fill="#d97706">Sách (25 cm)</text>
          <text x="152" y="242" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Ảnh ảo cùng chiều: d' = −OC(C)</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Dịch Ảnh Ảo Tới Điểm Cực Cận</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#d97706">• Vị trí đặt sách: d = 25.0 cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#dc2626">• ${st > 0 ? 'Cực cận mắt: OC(C) = 50.0 cm' : 'Điểm cực cận lùi xa mắt'}</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#0284c7">• Tiêu cự thử: f = ${f} cm</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#7c3aed">• Ảnh ảo hiện tại: d' = −${dImgAbs.toFixed(1)} cm</text>
          ${st > 1 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="var(--fg)">• Công thức: 1÷f = 1÷25 − 1÷50</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="#059669">• Bội giác ảnh: k = +2.0 lần</text>` : ''}
          <text x="306" y="196" font-size="9.4" font-weight="800" fill="${f === 50 ? '#059669' : '#d97706'}">• ${f === 50 ? 'Ảnh chạm đúng điểm cực cận!' : (dImgAbs < 50 ? 'Ảnh còn gần hơn C(C), mờ!' : 'Ảnh xa hơn C(C), dư độ tụ')}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Tiêu cự kính lão: f = 50 cm') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi đeo kính hội tụ <code>f = 50 cm</code>: sách ở <code>25.0 cm</code> cho ảnh ảo tại <code>d' = −50.0 cm</code> trùng khít <code>C<sub>C</sub></code> ⇒ Tiêu cự cần đeo là <b>50 cm</b>!`
          : `Thử thấu kính hội tụ tiêu cự <code>f = ${f} cm</code>: trang sách ở <code>25.0 cm</code> cho ảnh ảo cách mắt <code>${dImgAbs.toFixed(1)} cm</code> (chưa trùng điểm cực cận nên chưa tối ưu).`;
        return { valText: `f = ${f} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 213-3: Kính hiển vi f1 = 0.50 cm, f2 = 2.50 cm, δ = 15.0 cm, Đ = 25 cm -> 300 */
  window.VARIANT_STAGE_CAPTIONS['213-3'] = {
    title: 'Kính Hiển Vi Quang Học Ngắm Chừng Ở Vô Cực: G_∞ = (δ · Đ) ÷ (f₁ · f₂)',
    guide: 'Kéo thanh trượt độ dài quang học <code>δ = F\'₁F₂</code> của ống kính hiển vi (<code>f₁ = 0.50 cm, f₂ = 2.50 cm, Đ = 25.0 cm</code>) để quan sát sự nhân bội hai tầng phóng đại.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kính hiển vi gồm vật kính tiêu cự rất ngắn <code>f₁ = 0.50 cm</code> và thị kính đóng vai trò kính lúp <code>f₂ = 2.50 cm</code>.',
      '👣 <b>Bước 1/4:</b> Để mắt ngắm chừng ở vô cực không điều tiết, ảnh thật trung gian <code>A₁B₁</code> tạo bởi vật kính phải rơi đúng vào tiêu điểm vật <code>F₂</code> của thị kính!',
      '🔎 <b>Bước 2/4:</b> Khi đó khoảng cách ảnh <code>d\'₁ = f₁ + δ</code>, suy ra số phóng đại dài của vật kính là <code>|k₁| = (d\'₁ − f₁) ÷ f₁ = δ ÷ f₁</code>.',
      '📐 <b>Bước 3/4:</b> Thị kính phóng đại góc thêm <code>G₂ = Đ ÷ f₂ = 25.0 ÷ 2.50 = 10×</code>, nên số bội giác toàn hệ là <code>G<sub>∞</sub> = |k₁| · G₂ = (δ · Đ) ÷ (f₁ · f₂)</code>.',
      '🎯 <b>Bước 4/4:</b> Với <code>δ = 15.0 cm</code>: <code>|k₁| = 15.0 ÷ 0.50 = 30×</code> nhân với <code>G₂ = 10×</code> cho số bội giác <b>300</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['213-3'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔬 Độ dài quang học ống kính <code>δ</code>:',
      min: 6.0, max: 18.0, step: 0.5, initVal: 8.0,
      stageValues: [8.0, 10.0, 12.0, 13.5, 15.0],
      render(delta, st) {
        const k1 = delta / 0.5;
        const g2 = 25.0 / 2.5;
        const gInf = k1 * g2;
        const yAx = 136, x1 = 74;
        const x2 = 154 + delta * 4.5;
        const xImg1 = x2 - 26;

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Kính Hiển Vi Ngắm Chừng Vô Cực</text>
          <text x="74" y="70" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Vật kính O₁</text>
          <text x="216" y="70" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Thị kính O₂</text>

          <line x1="28" y1="${yAx}" x2="272" y2="${yAx}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="${x1}" y1="98" x2="${x1}" y2="174" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="${x2.toFixed(1)}" y1="92" x2="${x2.toFixed(1)}" y2="180" stroke="#7c3aed" stroke-width="2.4"/>

          <line x1="48" y1="${yAx}" x2="48" y2="${yAx - 10}" stroke="#d97706" stroke-width="2.3"/>
          <line x1="${xImg1.toFixed(1)}" y1="${yAx}" x2="${xImg1.toFixed(1)}" y2="${yAx + 30}" stroke="#dc2626" stroke-width="2.3" marker-end="url(#arr-red)"/>

          <polyline points="48,${yAx - 10} ${x1},${yAx - 10} ${xImg1.toFixed(1)},${yAx + 30} ${x2.toFixed(1)},${yAx + 36} 268,${yAx + 20}" fill="none" stroke="#0284c7" stroke-width="1.6"/>
          <polyline points="48,${yAx - 10} ${x1},${yAx} ${xImg1.toFixed(1)},${yAx + 30} ${x2.toFixed(1)},${yAx} 268,${yAx - 16}" fill="none" stroke="#059669" stroke-width="1.6"/>

          <text x="152" y="208" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Ảnh thật A₁B₁ rơi đúng tiêu điểm F₂</text>
          <text x="152" y="242" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">G(∞) = (δ · Đ) ÷ (f₁ · f₂)</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Nhân Bội Hai Tầng Quang Học</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Vật kính: f₁ = 0.50 cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#7c3aed">• Thị kính: f₂ = 2.50 cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="var(--fg)">• Độ dài quang: δ = ${delta.toFixed(1)} cm</text>
          <text x="306" y="130" font-size="9.3" font-weight="700" fill="#dc2626">• Tầng 1: |k₁| = δ÷f₁ = ${k1.toFixed(0)}×</text>
          ${st > 0 ? `<text x="306" y="152" font-size="9.3" font-weight="700" fill="#7c3aed">• Tầng 2: G₂ = Đ÷f₂ = ${g2.toFixed(0)}×</text>` : ''}
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--muted)">• Tích số: G(∞) = |k₁| × G₂</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Số bội giác: G(∞) = ${gInf.toFixed(0)}</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Số bội giác vô cực: 300') : ''}
        `;

        const readoutHtml = st === 4
          ? `Tại <code>δ = 15.0 cm</code>: vật kính phóng đại <code>30×</code> và thị kính bội giác <code>10×</code> ⇒ Số bội giác vô cực <code>G<sub>∞</sub> = 30 × 10</code> = <b>300</b>!`
          : `Với độ dài quang học <code>δ = ${delta.toFixed(1)} cm</code>: vật kính phóng đại <code>|k₁| = ${k1.toFixed(0)}×</code>, kết hợp thị kính <code>10×</code> cho bội giác <code>G<sub>∞</sub> = ${gInf.toFixed(0)}</code>.`;
        return { valText: `δ = ${delta.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };

  /* 213-4: Kính thiên văn khúc xạ f1 = 90 cm, f2 = 3 cm ngắm Mặt Trăng 0.50° -> 15° */
  window.VARIANT_STAGE_CAPTIONS['213-4'] = {
    title: 'Hệ Vô Tiêu Kính Thiên Văn Khúc Xạ Kepler & Khuếch Đại Góc Trông Mặt Trăng',
    guide: 'Kéo thanh trượt tiêu cự thị kính <code>f₂</code> ghép đồng trục vô tiêu với vật kính <code>f₁ = 90.0 cm</code> để phóng đại đường kính góc <code>α₀ = 0.50°</code> của Mặt Trăng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chùm tia song song từ mép đĩa Mặt Trăng hợp với quang trục góc tự nhiên <code>α₀ = 0.50°</code> đi vào vật kính tiêu cự dài <code>f₁ = 90.0 cm</code>.',
      '👣 <b>Bước 1/4:</b> Ở chế độ ngắm chừng vô cực (hệ vô tiêu), tiêu điểm ảnh <code>F\'₁</code> của vật kính trùng khít tiêu điểm vật <code>F₂</code> của thị kính (<code>L = f₁ + f₂</code>).',
      '🔎 <b>Bước 2/4:</b> Ảnh thật trung gian của Mặt Trăng trên tiêu diện chung có chiều cao <code>h = f₁ · tan α₀ ≈ f₁ · α₀</code>.',
      '📐 <b>Bước 3/4:</b> Qua thị kính tiêu cự ngắn <code>f₂</code>, chùm tia ló song song nghiêng góc <code>α ≈ h ÷ f₂ = (f₁ ÷ f₂) · α₀ = G<sub>∞</sub> · α₀</code>.',
      '🎯 <b>Bước 4/4:</b> Với <code>f₂ = 3.0 cm</code>: <code>G<sub>∞</sub> = 90.0 ÷ 3.0 = 30×</code>, góc trông ảnh Mặt Trăng qua kính đạt <code>30 × 0.50°</code> = <b>15 °</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['213-4'] = function (mountEl) {
    mountInteractiveLab(mountEl, {
      sliderLabel: '🔭 Tiêu cự thị kính <code>f₂</code>:',
      min: 3.0, max: 10.0, step: 0.5, initVal: 9.0,
      stageValues: [9.0, 7.5, 5.0, 4.0, 3.0],
      render(f2, st) {
        const f1 = 90.0;
        const alpha0 = 0.5;
        const gInf = f1 / f2;
        const alphaOut = gInf * alpha0;
        const yAx = 136, x1 = 76, xF = 184;
        const x2 = 184 + f2 * 5.2;
        const dyOut = clamp(alphaOut * 1.6, 8, 28);

        const svgBody = `
          <rect x="18" y="18" width="268" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="152" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">Hệ Vô Tiêu Kính Thiên Văn Khúc Xạ</text>
          <text x="82" y="68" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Vật kính (90 cm)</text>
          <text x="226" y="68" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Thị kính O₂</text>

          <line x1="28" y1="${yAx}" x2="272" y2="${yAx}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="${x1}" y1="86" x2="${x1}" y2="186" stroke="#0284c7" stroke-width="2.6"/>
          <line x1="${x2.toFixed(1)}" y1="104" x2="${x2.toFixed(1)}" y2="168" stroke="#7c3aed" stroke-width="2.4"/>

          <line x1="${xF}" y1="${yAx}" x2="${xF}" y2="${yAx + 20}" stroke="#dc2626" stroke-width="2.2"/>
          <polyline points="32,${yAx - 18} ${x1},${yAx - 10} ${xF},${yAx + 20} ${x2.toFixed(1)},${yAx + 24} 270,${(yAx + 24 - dyOut).toFixed(1)}" fill="none" stroke="#d97706" stroke-width="1.8"/>
          <polyline points="32,${yAx - 8} ${x1},${yAx} ${xF},${yAx + 20} ${x2.toFixed(1)},${yAx} 270,${(yAx - dyOut).toFixed(1)}" fill="none" stroke="#059669" stroke-width="1.8"/>

          <circle cx="${xF}" cy="${yAx}" r="3.5" fill="#dc2626"/>
          <text x="152" y="208" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Tiêu diện chung F'₁ ≡ F₂</text>
          <text x="152" y="242" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">α = G(∞) · α₀ = (f₁ ÷ f₂) · α₀</text>

          <rect x="294" y="18" width="210" height="240" rx="10" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="399" y="40" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">Phóng Đại Góc Hệ Vô Tiêu</text>
          <text x="306" y="64" font-size="9.3" font-weight="700" fill="#0284c7">• Tiêu cự vật kính: f₁ = 90.0 cm</text>
          <text x="306" y="86" font-size="9.3" font-weight="700" fill="#7c3aed">• Tiêu cự thị kính: f₂ = ${f2.toFixed(1)} cm</text>
          <text x="306" y="108" font-size="9.3" font-weight="700" fill="#d97706">• Góc tự nhiên: α₀ = 0.50°</text>
          ${st > 0 ? `<text x="306" y="130" font-size="9.3" font-weight="700" fill="var(--fg)">• Độ dài ống: L = ${(f1 + f2).toFixed(1)} cm</text>` : ''}
          <text x="306" y="152" font-size="9.3" font-weight="700" fill="#0284c7">• Bội giác: G(∞) = ${gInf.toFixed(1)}×</text>
          ${st > 2 ? `<text x="306" y="174" font-size="9.3" font-weight="700" fill="var(--muted)">• Góc ảnh: α = ${gInf.toFixed(1)} × 0.50°</text>` : ''}
          <text x="306" y="196" font-size="9.5" font-weight="800" fill="#059669">• Góc trông ảnh: α = ${alphaOut.toFixed(2)}°</text>
          ${st === 4 ? badgeStage4(304, 216, 190, 'Góc trông Mặt Trăng: 15 °') : ''}
        `;

        const readoutHtml = st === 4
          ? `Khi dùng thị kính <code>f₂ = 3.0 cm</code>: <code>G<sub>∞</sub> = 90.0 ÷ 3.0 = 30×</code> ⇒ Góc trông ảnh Mặt Trăng qua kính là <code>30 × 0.50°</code> = <b>15 °</b>!`
          : `Với thị kính <code>f₂ = ${f2.toFixed(1)} cm</code>: kính thiên văn đạt số bội giác <code>G<sub>∞</sub> = ${gInf.toFixed(1)}×</code>, mở rộng góc trông Mặt Trăng lên <code>α = ${alphaOut.toFixed(2)}°</code>.`;
        return { valText: `f₂ = ${f2.toFixed(1)} cm`, svgBody, readoutHtml };
      }
    });
  };
})();
