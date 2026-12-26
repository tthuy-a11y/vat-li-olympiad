/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v3.5 — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (LEVELS 3 & 4)
   16 Primary Labs (301..308, 401..408) + 48 Variant Labs (301-2..408-4) = 64 Labs
   ViewBox: 0 0 520 276 • Strict Stage-0 Anti-Spoiler • High-Contrast Dual Theme
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  const C = {
    blue: '#0284c7',
    green: '#059669',
    amber: '#d97706',
    red: '#dc2626',
    violet: '#7c3aed',
    fg: 'var(--fg)',
    muted: 'var(--muted)',
    card: 'var(--card)',
    alt: 'var(--card-alt)',
    border: 'var(--border)'
  };

  function defs() {
    return `<defs>
      <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1.5 L9,5 L0,8.5 Z" fill="${C.blue}"/></marker>
      <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1.5 L9,5 L0,8.5 Z" fill="${C.green}"/></marker>
      <marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1.5 L9,5 L0,8.5 Z" fill="${C.amber}"/></marker>
      <marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1.5 L9,5 L0,8.5 Z" fill="${C.red}"/></marker>
      <marker id="arrV" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,1.5 L9,5 L0,8.5 Z" fill="${C.violet}"/></marker>
      <pattern id="hatchGnd" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="var(--muted)" stroke-width="1.2" stroke-opacity="0.45"/>
      </pattern>
    </defs>`;
  }

  function topHeader(title, st) {
    const stNames = ['0·Khám phá', '1·Phân tích', '2·Định luật', '3·Biến đổi', '4·Kết quả'];
    const pillCol = st === 4 ? C.green : (st === 0 ? C.blue : C.violet);
    let cleanTitle = title;
    if (cleanTitle.length > 68) {
      cleanTitle = cleanTitle.slice(0, 66).replace(/\s+\S*$/, '') + '…';
    }
    return `<rect x="14" y="8" width="492" height="22" rx="6" fill="${C.alt}" stroke="${C.border}" stroke-width="1"/>
      <text x="22" y="23" font-size="9.2" font-weight="700" fill="${C.fg}">${cleanTitle}</text>
      <text x="498" y="23" font-size="9.4" font-weight="700" fill="${pillCol}" text-anchor="end">${stNames[st]}</text>`;
  }

  function bottomBanner(msg, st) {
    const stroke = st === 4 ? C.green : (st > 1 ? C.blue : C.border);
    const fill = st === 4 ? 'rgba(5,150,105,0.12)' : C.alt;
    const tCol = st === 4 ? C.green : C.fg;
    if (!(msg.length > 74)) {
      return `<rect x="14" y="242" width="492" height="26" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
        <text x="22" y="259" font-size="9.3" font-weight="600" fill="${tCol}">${msg}</text>`;
    }
    let cut = msg.lastIndexOf(' ', 74);
    if (cut < 38) cut = 74;
    const line1 = msg.slice(0, cut).trim();
    const line2 = msg.slice(cut).trim();
    return `<rect x="14" y="238" width="492" height="31" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
      <text x="22" y="250" font-size="9.2" font-weight="600" fill="${tCol}">${line1}</text>
      <text x="22" y="263" font-size="9.2" font-weight="600" fill="${tCol}">${line2}</text>`;
  }

  function ansBadge(x, y, w, text) {
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="24" rx="6" fill="rgba(5,150,105,0.16)" stroke="${C.green}" stroke-width="1.8"/>
      <text x="${x + w / 2}" y="${y + 16}" font-size="10.5" font-weight="800" fill="${C.green}" text-anchor="middle">${text}</text>
    </g>`;
  }

  function arrow(x1, y1, x2, y2, colKey, sw) {
    const map = { B: [C.blue, 'arrB'], G: [C.green, 'arrG'], A: [C.amber, 'arrA'], R: [C.red, 'arrR'], V: [C.violet, 'arrV'] };
    const pair = map[colKey] || map.B;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${pair[0]}" stroke-width="${sw || 2.2}" marker-end="url(#${pair[1]})"/>`;
  }

  function springPath(x1, y1, x2, y2, coils, amp) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const pad = Math.min(10, len * 0.12);
    const body = len - 2 * pad;
    let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${(x1 + ux * pad).toFixed(1)} ${(y1 + uy * pad).toFixed(1)}`;
    const steps = coils * 2;
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const sgn = (i % 2 === 0) ? 1 : -1;
      const px = x1 + ux * (pad + body * t) + nx * amp * sgn;
      const py = y1 + uy * (pad + body * t) + ny * amp * sgn;
      d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    d += ` L ${(x2 - ux * pad).toFixed(1)} ${(y2 - uy * pad).toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    return d;
  }

  function mountPhysicsLab(mountEl, spec) {
    let stage = 0;
    let val = spec.init;
    mountEl.innerHTML = `
      <div class="viz-svg-wrap">
        <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="${spec.aria || 'Mô hình thí nghiệm ảo Vật lí'}"></svg>
      </div>
      <div class="viz-controls">
        <div class="ctrl-row" style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:12px;font-weight:700;color:var(--fg);min-width:128px;">${spec.sliderLabel}: <b class="js-sv" style="color:var(--primary);"></b></span>
          <input type="range" class="ctrl-slider js-sl" min="${spec.min}" max="${spec.max}" step="${spec.step}" value="${spec.init}" style="flex:1;" />
          <button type="button" class="btn-strip-action js-rst" style="font-size:11.5px;padding:3px 8px;">↺ Mặc định</button>
        </div>
        <div class="readout-box js-ro" style="padding:7px 10px;font-size:12.4px;line-height:1.5;"></div>
      </div>`;

    const svgEl = mountEl.querySelector('svg');
    const slEl = mountEl.querySelector('.js-sl');
    const svEl = mountEl.querySelector('.js-sv');
    const roEl = mountEl.querySelector('.js-ro');
    const rstEl = mountEl.querySelector('.js-rst');

    function render() {
      svEl.innerHTML = spec.fmtVal ? spec.fmtVal(val, stage) : String(val);
      const body = spec.render(stage, val);
      svgEl.innerHTML = defs() + topHeader(spec.header, stage) + body.svg + bottomBanner(body.banner, stage);
      roEl.innerHTML = body.readout;
    }

    slEl.addEventListener('input', function () {
      val = parseFloat(slEl.value);
      render();
    });

    rstEl.addEventListener('click', function () {
      val = spec.init;
      slEl.value = String(spec.init);
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = Math.max(0, Math.min(4, st | 0));
      if (stage === 4 && typeof spec.stage4Val === 'number') {
        val = spec.stage4Val;
        slEl.value = String(val);
      }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  function registerPrimary(vizId, caps, spec) {
    window.VIZ_STAGE_CAPTIONS_EXT[vizId] = caps;
    const idMatch = String(vizId).match(/^phys_(\d+)_/);
    if (idMatch) {
      window.VIZ_STAGE_CAPTIONS_EXT[Number(idMatch[1])] = caps;
    }
    window.VIZ_REGISTRY[vizId] = function (mountEl) {
      mountPhysicsLab(mountEl, spec);
    };
  }

  function registerVariant(vKey, title, caps, spec) {
    window.VARIANT_STAGE_CAPTIONS[vKey] = { title: title, caps: caps };
    window.VARIANT_VIZ_REGISTRY[vKey] = function (mountEl) {
      mountPhysicsLab(mountEl, spec);
    };
  }

  /* ========================================================================
     CHUYÊN ĐỀ 301: BẢO TOÀN ĐỘNG LƯỢNG – CƠ NĂNG & NÊM DI ĐỘNG (4 LABS)
     ======================================================================== */
  registerPrimary('phys_301_collide', [
    '🖼️ <b>Bước 0/4:</b> Vật nhỏ <code>m = 1 kg</code> lao ngang với <code>v₀ = 6 m/s</code> tới chân nêm nhẵn <code>M = 2 kg</code> đang đứng yên trên sàn nhẵn.',
    '👣 <b>Bước 1/4:</b> Phản lực sàn thẳng đứng nên chỉ thành phần <b>động lượng ngang</b> <code>pₓ = m·v₀</code> của hệ <code>(m + M)</code> được bảo toàn.',
    '🔎 <b>Bước 2/4:</b> Khi vật đạt đỉnh cao nhất <code>h<sub>max</sub></code>, vận tốc tỉ đối trên nêm bằng <code>0</code> nên cả hai cùng trôi ngang với <code>V = 2 m/s</code>.',
    '📐 <b>Bước 3/4:</b> Động năng chung lúc đạt đỉnh giữ lại <code>½(m + M)V² = 6 J</code> từ <code>18 J</code> ban đầu, phần còn lại chuyển hóa thành <code>mgh<sub>max</sub></code>.',
    '🎯 <b>Bước 4/4:</b> Quan sát thanh cơ năng bên phải khi viên bi dừng tương đối trên sườn nêm: từ <code>mgh<sub>max</sub> = 18 − 6 = 12 J</code> chốt độ cao cực đại <b>h<sub>max</sub> = 1.2 m</b>!'
  ], {
    header: 'CĐ 301 · Bài 1 — Vật m Trượt Lên Nêm Nhẵn M Tự Do (Sàn Không Ma Sát)',
    sliderLabel: 'Tiến độ leo dốc',
    min: 0, max: 100, step: 2, init: 36, stage4Val: 100,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const f = u / 100;
      const wx = 104 + 64 * f;
      const s = 0.12 + 0.68 * f;
      const lenSlope = Math.hypot(124, 92);
      const nx = -92 / lenSlope;
      const ny = -124 / lenSlope;
      const rBall = 9;
      const cxContact = wx + 124 * s;
      const cyContact = 210 - 92 * s;
      const bx = cxContact + rBall * nx;
      const by = cyContact + rBall * ny;
      const vBlock = (6 - 4 * f).toFixed(2);
      const vWedge = (2 * f).toFixed(2);
      let svg = `<rect x="20" y="210" width="295" height="12" fill="url(#hatchGnd)"/>
        <line x1="20" y1="210" x2="315" y2="210" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="56" y1="210" x2="48" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="88" y1="210" x2="80" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="120" y1="210" x2="112" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="152" y1="210" x2="144" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="184" y1="210" x2="176" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="216" y1="210" x2="208" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="248" y1="210" x2="240" y2="220" stroke="${C.muted}" stroke-width="1.2"/>
        <polygon points="${wx.toFixed(1)},210 ${(wx + 124).toFixed(1)},210 ${(wx + 124).toFixed(1)},118" fill="rgba(2,132,199,0.16)" stroke="${C.blue}" stroke-width="2"/>
        <text x="${(wx + 66).toFixed(1)}" y="198" font-size="10.2" font-weight="700" fill="${C.blue}">M = 2 kg</text>
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${rBall}" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>
        <text x="${(bx - 16).toFixed(1)}" y="${(by - 13).toFixed(1)}" font-size="10" font-weight="700" fill="${C.amber}">m</text>
        ${arrow(bx + 10, by, bx + 10 + 6.5 * parseFloat(vBlock), by, 'A', 2.2)}
        <text x="26" y="54" font-size="10" font-weight="700" fill="${C.fg}">v₀ = 6 m/s, g = 10 m/s²</text>`;
      if (f > 0.05) {
        svg += arrow(wx + 60, 228, wx + 60 + 18 * parseFloat(vWedge), 228, 'B', 2);
        svg += `<text x="${(wx + 14).toFixed(1)}" y="232" font-size="9.5" font-weight="700" fill="${C.blue}">Vₓ</text>`;
      }
      svg += `<rect x="330" y="42" width="172" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="342" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Phân bố Cơ năng (K₀ = 18 J)</text>`;
      const kSys = 18 - 12 * f * (2 - f);
      const uPot = 18 - kSys;
      const wK = Math.round((kSys / 18) * 144);
      const wU = 144 - wK;
      svg += `<rect x="342" y="72" width="${wK}" height="16" rx="3" fill="${C.blue}"/>
        <rect x="${342 + wK}" y="72" width="${wU}" height="16" rx="3" fill="${C.amber}"/>
        <text x="342" y="103" font-size="9.5" fill="${C.blue}">Động năng hệ: ${kSys.toFixed(1)} J</text>
        <text x="342" y="118" font-size="9.5" fill="${C.amber}">Thế năng leo: ${uPot.toFixed(1)} J</text>`;
      if (st > 0) svg += `<text x="342" y="142" font-size="9.6" font-weight="700" fill="${C.violet}">① Bảo toàn pₓ: m·v₀ = (m+M)V</text>`;
      if (st > 1) svg += `<text x="342" y="160" font-size="9.6" font-weight="700" fill="${C.blue}">② Tại đỉnh: V = 6 / 3 = 2.0 m/s</text>`;
      if (st > 2) svg += `<text x="342" y="178" font-size="9.6" font-weight="700" fill="${C.amber}">③ K(chung) = ½·3·2² = 6.0 J</text>`;
      if (st === 4) {
        svg += `<line x1="${cxContact.toFixed(1)}" y1="${cyContact.toFixed(1)}" x2="${cxContact.toFixed(1)}" y2="210" stroke="${C.green}" stroke-width="1.8" stroke-dasharray="4,3"/>`;
        svg += ansBadge(342, 194, 148, 'hₘₐₓ = 1.2 m');
      }
      const banners = [
        'Kéo thanh trượt tiến độ leo dốc: quan sát nêm M bị đẩy trôi sang phải khi vật m leo lên.',
        'Ngoại lực ngang bằng 0 nên tổng động lượng ngang pₓ = 6 kg·m/s được giữ bất biến.',
        'Ở đỉnh cao nhất, vật m tạm dừng đối với nêm (v(tỉ đối) = 0) ⇒ cùng vận tốc ngang V = 2 m/s.',
        'Phần thế năng tích lũy cực đại bằng K₀ − K(chung) = 18 J − 6 J = 12 J.',
        'Chốt kết quả: m·g·hₘₐₓ = 12 J ⇒ Độ cao cực đại trên nêm là 1.2 m!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại đỉnh leo (<code>100%</code>), hai vật cùng chạy ngang <code>V = 2 m/s</code> (giữ <code>6 J</code> động năng), thế năng đạt <code>12 J ⇒ h<sub>max</sub> = 1.2 m</code>.`
        : `<b>Trạng thái mô phỏng (${u}%):</b> Động năng hệ đang bằng <code>${kSys.toFixed(1)} J</code>, thế năng nâng vật <code>${uPot.toFixed(1)} J</code>. Hãy chú ý nêm <code>M</code> không đứng yên!`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('301-2', 'Mô Hình Vật Trượt Từ Đỉnh Rãnh Cong Của Nêm Giật Lùi Tự Do', [
    '🖼️ <b>Bước 0/4:</b> Hệ đứng yên ban đầu: vật <code>m = 1 kg</code> ở độ cao <code>H = 2.4 m</code> trên rãnh cong nhẵn của nêm <code>M = 3 kg</code>.',
    '👣 <b>Bước 1/4:</b> Tổng động lượng ngang ban đầu bằng <code>0</code>; khi vật trượt sang phải thì nêm <code>M</code> giật lùi sang trái.',
    '🔎 <b>Bước 2/4:</b> Quan sát cặp vectơ vận tốc ngược chiều ở chân rãnh tiếp tuyến ngang: bảo toàn động lượng ngang <code>m·v − M·V = 0</code> khóa tỉ số giật lùi <code>V = v / 3</code>.',
    '📐 <b>Bước 3/4:</b> Bảo toàn cơ năng chia thế năng <code>mgH = 24 J</code> theo tỉ lệ nghịch khối lượng <code>K<sub>m</sub> : K<sub>M</sub> = 3 : 1</code>.',
    '🎯 <b>Bước 4/4:</b> Khi vật vừa trượt thoát khỏi chân rãnh cong trên hình, thế <code>V = v/3</code> vào bảo toàn cơ năng <code>(2/3)v² = 24</code> chốt tốc độ đối với sàn <b>v = 6 m/s</b>!'
  ], {
    header: 'CĐ 301 · Bài 2 — Nêm M = 3 kg Giật Lùi Khi Vật m = 1 kg Trượt Xuống Từ H = 2.4 m',
    sliderLabel: 'Tiến độ trượt xuống',
    min: 0, max: 100, step: 2, init: 30, stage4Val: 100,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const f = u / 100;
      const wx = 150 - 42 * f;
      const p0x = wx + 18;
      const p0y = 96;
      const p1x = wx + 38;
      const p1y = 212;
      const p2x = wx + 138;
      const p2y = 212;
      const om = 1 - f;
      const qx = om * om * p0x + 2 * om * f * p1x + f * f * p2x;
      const qy = om * om * p0y + 2 * om * f * p1y + f * f * p2y;
      const txRaw = 2 * om * (p1x - p0x) + 2 * f * (p2x - p1x);
      const tyRaw = 2 * om * (p1y - p0y) + 2 * f * (p2y - p1y);
      const tLen = Math.hypot(txRaw, tyRaw) || 1;
      const utx = txRaw / tLen;
      const uty = tyRaw / tLen;
      const nx = uty;
      const ny = -utx;
      const rBall = 8.5;
      const bx = qx + rBall * nx;
      const by = qy + rBall * ny;
      let svg = `<rect x="20" y="212" width="300" height="12" fill="url(#hatchGnd)"/>
        <line x1="20" y1="212" x2="320" y2="212" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="60" y1="212" x2="52" y2="222" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="120" y1="212" x2="112" y2="222" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="180" y1="212" x2="172" y2="222" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="240" y1="212" x2="232" y2="222" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="42" y1="96" x2="42" y2="212" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,3"/>
        <line x1="38" y1="96" x2="46" y2="96" stroke="${C.muted}" stroke-width="1.3"/>
        <text x="48" y="156" font-size="9.2" font-weight="700" fill="${C.muted}">H=2.4m</text>
        <path d="M ${wx.toFixed(1)} 96 L ${wx.toFixed(1)} 212 L ${p2x.toFixed(1)} 212 Q ${p1x.toFixed(1)} 212 ${p0x.toFixed(1)} 96 Z" fill="rgba(124,58,237,0.15)" stroke="${C.violet}" stroke-width="2"/>
        <circle cx="${qx.toFixed(1)}" cy="${qy.toFixed(1)}" r="2.2" fill="${C.violet}"/>
        <text x="${(wx + 8).toFixed(1)}" y="198" font-size="9.8" font-weight="700" fill="${C.violet}">M=3kg</text>
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${rBall}" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>
        <text x="${(f > 0.65 ? bx - 4 : bx + 12).toFixed(1)}" y="${(by - 12).toFixed(1)}" font-size="9.8" font-weight="700" fill="${C.amber}" text-anchor="${f > 0.65 ? 'middle' : 'start'}">m = 1 kg</text>
        <text x="24" y="54" font-size="10" font-weight="700" fill="${C.fg}">H = 2.4 m, g = 10 m/s², Pₓ(0) = 0</text>`;
      if (f > 0.08) {
        svg += arrow(wx + 44, 230, wx + 44 - 34 * f, 230, 'V', 2.2);
        svg += `<text x="${(wx + 50).toFixed(1)}" y="233" font-size="9.2" font-weight="700" fill="${C.violet}">V</text>`;
        const vxLab = utx * 48 * f - 10 * f * (1 - f);
        const vyLab = uty * 36 * f;
        svg += arrow(bx, by, bx + Math.max(12, vxLab), by + vyLab, 'A', 2.2);
      }
      svg += `<rect x="332" y="42" width="170" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="344" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Kiểm toán Năng lượng (24 J)</text>
        <text x="344" y="82" font-size="9.6" fill="${C.muted}">Thế năng đầu: mgH = 24.0 J</text>`;
      if (st > 0) svg += `<text x="344" y="106" font-size="9.6" font-weight="700" fill="${C.violet}">① pₓ = 0 ⇒ 1·v = 3·V</text>`;
      if (st > 1) svg += `<text x="344" y="126" font-size="9.6" font-weight="700" fill="${C.blue}">② Liên hệ tốc độ: V = v / 3</text>`;
      if (st > 2) svg += `<text x="344" y="146" font-size="9.6" font-weight="700" fill="${C.amber}">③ ½v² + ½·3·(v/3)² = (2/3)v²</text>`;
      if (st === 4) svg += ansBadge(344, 188, 146, 'v = 6 m/s (V = 2 m/s)');
      const banners = [
        'Kéo thanh trượt để quan sát vật m trượt xuống sang phải làm nêm M giật lùi sang trái.',
        'Khối tâm hệ không dịch chuyển theo phương ngang: động lượng hai vật luôn đối nhau.',
        'Khi rời chân rãnh nằm ngang, hai vectơ vận tốc đối với sàn ngược chiều với V = v/3.',
        'Vật nhẹ hơn 3 lần nên chiếm 3/4 tổng cơ năng (18 J cho vật m và 6 J cho nêm M).',
        'Từ ½·1·v² = 18 J thu được tốc độ vật m rời chân nêm là v = 6 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi rời chân nêm, <code>v = 6 m/s</code> sang phải và nêm lùi <code>V = 2 m/s</code> sang trái (tổng động năng <code>18 + 6 = 24 J</code>).`
        : `<b>Khám phá (${u}%):</b> Thế năng đã giải phóng <code>${(24 * f).toFixed(1)} J</code> chia đồng thời cho cả chuyển động của vật <code>m</code> và chuyển động giật lùi của nêm <code>M</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('301-3', 'Mô Hình Hai Xe Đuổi Nhau Nén Lò Xo Giảm Chấn Cực Đại', [
    '🖼️ <b>Bước 0/4:</b> Xe <code>m₁ = 2 kg</code> (<code>v₁ = 8 m/s</code>) tiến tới chạm lò xo <code>k = 600 N/m</code> gắn sau xe <code>m₂ = 6 kg</code> (<code>v₂ = 2 m/s</code>).',
    '👣 <b>Bước 1/4:</b> Chừng nào xe sau còn nhanh hơn xe trước, khoảng cách hai xe còn thu hẹp và lò xo còn tiếp tục bị nén.',
    '🔎 <b>Bước 2/4:</b> Độ nén đạt cực đại đúng tại thời điểm hai xe có cùng vận tốc khối tâm <code>V = (2×8 + 6×2)/8 = 3.5 m/s</code>.',
    '📐 <b>Bước 3/4:</b> Thế năng đàn hồi cực đại bằng độ hụt động năng: <code>W<sub>đh,max</sub> = 76 J − 49 J = 27 J</code>.',
    '🎯 <b>Bước 4/4:</b> Ngay tại điểm giao hai vectơ vận tốc bằng nhau trên ray, thế năng lò xo nén cực đại <code>½·600·Δx<sub>max</sub>² = 27 J</code> chốt <b>Δx<sub>max</sub> = 30 cm</b>!'
  ], {
    header: 'CĐ 301 · Bài 3 — Va Chạm Đàn Hồi Qua Lò Xo k = 600 N/m Trên Ray Nhẵn',
    sliderLabel: 'Pha tương tác lò xo',
    min: 0, max: 100, step: 2, init: 24, stage4Val: 50,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const th = (u / 100) * Math.PI;
      const comp = Math.sin(th);
      const v1 = 3.5 + 4.5 * Math.cos(th);
      const v2 = 3.5 - 1.5 * Math.cos(th);
      const x1 = 44 + 46 * (u / 100);
      const spLen = 84 - 38 * comp;
      const x2 = x1 + 62 + spLen;
      const wEl = 27 * comp * comp;
      let svg = `<rect x="18" y="198" width="302" height="10" fill="url(#hatchGnd)"/>
        <line x1="18" y1="198" x2="320" y2="198" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="60" y1="198" x2="52" y2="207" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="130" y1="198" x2="122" y2="207" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="200" y1="198" x2="192" y2="207" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="270" y1="198" x2="262" y2="207" stroke="${C.muted}" stroke-width="1.2"/>
        <rect x="${x1.toFixed(1)}" y="156" width="62" height="34" rx="6" fill="rgba(2,132,199,0.2)" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="${(x1 + 15).toFixed(1)}" cy="194" r="4" fill="${C.fg}"/><circle cx="${(x1 + 47).toFixed(1)}" cy="194" r="4" fill="${C.fg}"/>
        <text x="${(x1 + 31).toFixed(1)}" y="177" font-size="10" font-weight="700" fill="${C.blue}" text-anchor="middle">m₁=2kg</text>
        <path d="${springPath(x1 + 62, 173, x2, 173, 6, 8)}" fill="none" stroke="${C.amber}" stroke-width="2.2"/>
        <rect x="${x2.toFixed(1)}" y="150" width="76" height="40" rx="6" fill="rgba(5,150,105,0.18)" stroke="${C.green}" stroke-width="2"/>
        <circle cx="${(x2 + 18).toFixed(1)}" cy="194" r="4" fill="${C.fg}"/><circle cx="${(x2 + 58).toFixed(1)}" cy="194" r="4" fill="${C.fg}"/>
        <text x="${(x2 + 38).toFixed(1)}" y="174" font-size="10" font-weight="700" fill="${C.green}" text-anchor="middle">m₂=6kg</text>
        ${arrow(x1 + 20, 142, x1 + 20 + 6 * v1, 142, 'B', 2.2)}
        <text x="${(x1 + 12).toFixed(1)}" y="133" font-size="9.5" font-weight="700" fill="${C.blue}">v₁=${v1.toFixed(1)}</text>
        ${arrow(x2 + 24, 138, x2 + 24 + 6 * v2, 138, 'G', 2.2)}
        <text x="${(x2 + 16).toFixed(1)}" y="129" font-size="9.5" font-weight="700" fill="${C.green}">v₂=${v2.toFixed(1)}</text>
        <text x="24" y="54" font-size="10" font-weight="700" fill="${C.fg}">k = 600 N/m · K₀ = 64 + 12 = 76 J</text>`;
      svg += `<rect x="332" y="42" width="170" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="344" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Thế năng Lò xo W(đh)</text>
        <text x="344" y="80" font-size="9.6" fill="${C.amber}">W(đh) tức thời: ${wEl.toFixed(1)} J</text>`;
      if (st > 0) svg += `<text x="344" y="104" font-size="9.5" font-weight="700" fill="${C.violet}">① Cực đại khi v₁' = v₂' = V</text>`;
      if (st > 1) svg += `<text x="344" y="124" font-size="9.5" font-weight="700" fill="${C.blue}">② V = 28 / 8 = 3.5 m/s</text>`;
      if (st > 2) svg += `<text x="344" y="144" font-size="9.5" font-weight="700" fill="${C.amber}">③ Wₘₐₓ = 76 − 49 = 27 J</text>`;
      if (st === 4) svg += ansBadge(344, 188, 146, 'Δxₘₐₓ = 30 cm');
      const banners = [
        'Kéo thanh trượt pha tương tác để quan sát lò xo nén lại khi v₁ > v₂ và dãn ra khi v₁ < v₂.',
        'Độ nén đạt đỉnh đúng tại pha 50% khi hiệu vận tốc tương đối v₁ − v₂ vừa đổi dấu qua 0.',
        'Bảo toàn động lượng chốt vận tốc chung tại thời điểm nén cực đại là V = 3.5 m/s.',
        'Khối lượng rút gọn μ = 1.5 kg cho thế năng đàn hồi cực đại ½·1.5·(8 − 2)² = 27 J.',
        'Đổi sang đơn vị cm: Δxₘₐₓ = 0.30 m = 30 cm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại lúc hai xe cùng đạt <code>V = 3.5 m/s</code>, thế năng lò xo đạt đỉnh <code>27 J ⇒ Δx<sub>max</sub> = 30 cm</code>.`
        : `<b>Đo tức thời (pha ${u}%):</b> <code>v₁ = ${v1.toFixed(2)} m/s</code>, <code>v₂ = ${v2.toFixed(2)} m/s</code>, năng lượng đàn hồi tích trữ <code>${wEl.toFixed(1)} J</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('301-4', 'Mô Hình Con Lắc Thử Đạn Treo Trên Xe Goòng Tự Do (Hai Giai Đoạn)', [
    '🖼️ <b>Bước 0/4:</b> Viên đạn <code>m₀ = 0.5 kg</code> (<code>v₀ = 16 m/s</code>) lao vào quả cầu <code>m₁ = 1.5 kg</code> treo bằng dây <code>L = 0.96 m</code> dưới xe <code>M = 3 kg</code>.',
    '👣 <b>Bước 1/4:</b> Giai đoạn 1 (va chạm mềm cực nhanh): dây đang thẳng đứng nên xe <code>M</code> chưa chạy, chỉ khối <code>m<sub>g</sub> = 2 kg</code> nhận <code>u = 4.0 m/s</code>.',
    '🔎 <b>Bước 2/4:</b> Giai đoạn 2: khi dây nghiêng góc <code>θ</code>, lực căng dây kéo xe <code>M</code> tăng tốc; tại <code>θ<sub>max</sub></code> toàn hệ cùng có <code>V = 1.6 m/s</code>.',
    '📐 <b>Bước 3/4:</b> Cơ năng chỉ bảo toàn ở Giai đoạn 2: độ giảm động năng <code>16 J − 6.4 J = 9.6 J</code> chuyển thành thế năng nâng cầu.',
    '🎯 <b>Bước 4/4:</b> Quan sát cung văng cực đại của dây treo dưới xe goòng: phương trình thế năng <code>19.2·(1 − cos θ<sub>max</sub>) = 9.6 ⇒ cos θ<sub>max</sub> = 0.5</code> chốt góc lệch <b>θ<sub>max</sub> = 60°</b>!'
  ], {
    header: 'CĐ 301 · Bài 4 — Con Lắc Đạn Đạo Trên Xe Goòng M = 3 kg (L = 0.96 m)',
    sliderLabel: 'Góc văng dây θ',
    min: 0, max: 60, step: 2, init: 24, stage4Val: 60,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const cx = 88 + 36 * (deg / 60);
      const px = cx + 48;
      const py = 82;
      const Lpx = 96;
      const bx = px + Lpx * Math.sin(rad);
      const by = py + Lpx * Math.cos(rad);
      const arcR = 26;
      const arcPath = deg > 2 ? `<path d="M ${px.toFixed(1)} ${(py + arcR).toFixed(1)} A ${arcR} ${arcR} 0 0 0 ${(px + arcR * Math.sin(rad)).toFixed(1)} ${(py + arcR * Math.cos(rad)).toFixed(1)}" fill="none" stroke="${C.violet}" stroke-width="1.5"/>` : '';
      let svg = `<rect x="18" y="206" width="302" height="10" fill="url(#hatchGnd)"/>
        <line x1="18" y1="206" x2="320" y2="206" stroke="${C.fg}" stroke-width="1.8"/>
        <rect x="${cx.toFixed(1)}" y="66" width="84" height="16" rx="4" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="2"/>
        <rect x="${(cx + 8).toFixed(1)}" y="82" width="8" height="108" fill="rgba(2,132,199,0.18)" stroke="${C.blue}" stroke-width="1.8"/>
        <rect x="${cx.toFixed(1)}" y="190" width="96" height="10" rx="3" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="1.6"/>
        <circle cx="${(cx + 22).toFixed(1)}" cy="203" r="4" fill="${C.fg}"/><circle cx="${(cx + 74).toFixed(1)}" cy="203" r="4" fill="${C.fg}"/>
        <text x="${(cx + 44).toFixed(1)}" y="78" font-size="9.6" font-weight="700" fill="${C.blue}" text-anchor="middle">M = 3 kg</text>
        <line x1="${px.toFixed(1)}" y1="${py}" x2="${px.toFixed(1)}" y2="${py + Lpx}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,3"/>
        ${arcPath}
        <line x1="${px.toFixed(1)}" y1="${py}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${C.fg}" stroke-width="2"/>
        <circle cx="${px.toFixed(1)}" cy="${py}" r="3" fill="${C.fg}"/>
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="10.5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.5"/>
        <text x="${(bx + 13).toFixed(1)}" y="${(by + 4).toFixed(1)}" font-size="9.5" font-weight="700" fill="${C.amber}">m₀+m₁</text>
        <text x="22" y="52" font-size="9.8" font-weight="700" fill="${C.fg}">m₀=0.5kg (16 m/s) → m₁=1.5kg</text>`;
      if (deg <= 24) {
        svg += `<circle cx="38" cy="${py + Lpx}" r="3.5" fill="${C.red}"/>`;
        svg += arrow(44, py + Lpx, 82, py + Lpx, 'R', 2.0);
        svg += `<text x="32" y="${py + Lpx - 8}" font-size="9.2" font-weight="700" fill="${C.red}">m₀, v₀</text>`;
      }
      svg += `<rect x="332" y="42" width="170" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="344" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Tách 2 Nhịp Vật Lý</text>`;
      const dh = 0.96 * (1 - Math.cos(rad));
      const uPot = 2.0 * 10 * dh;
      svg += `<text x="344" y="80" font-size="9.5" fill="${C.amber}">Độ nâng Δh: ${dh.toFixed(3)} m (${uPot.toFixed(2)} J)</text>`;
      if (st > 0) svg += `<text x="344" y="104" font-size="9.5" font-weight="700" fill="${C.red}">① Va chạm mềm: u = 4.0 m/s</text>`;
      if (st > 1) svg += `<text x="344" y="124" font-size="9.5" font-weight="700" fill="${C.blue}">② Đỉnh văng: V = 8 / 5 = 1.6 m/s</text>`;
      if (st > 2) svg += `<text x="344" y="144" font-size="9.5" font-weight="700" fill="${C.violet}">③ Wₜ = 16 − 6.4 = 9.6 J</text>`;
      if (st === 4) svg += ansBadge(344, 188, 146, 'θₘₐₓ = 60°');
      const banners = [
        'Kéo góc văng θ để quan sát sợi dây nghiêng kéo xe goòng M trượt theo sang phải.',
        'Nhịp 1 (Δt → 0): dây thẳng đứng chưa đẩy xe M; va chạm mềm tỏa 48 J nhiệt, còn lại K₁ = 16 J.',
        'Nhịp 2: hệ (2 kg + 3 kg) bảo toàn động lượng ngang ⇒ tại đỉnh văng V(chung) = 1.6 m/s.',
        'Thế năng cực đại khối cầu–đạn là 2·10·0.96·(1 − cos θₘₐₓ) = 9.6 J.',
        'Giải 1 − cos θₘₐₓ = 0.5 thu được góc lệch cực đại chính xác θₘₐₓ = 60°!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tách đúng 2 giai đoạn cho <code>u = 4.0 m/s</code>, <code>V = 1.6 m/s</code> và <code>1 − cos θ<sub>max</sub> = 0.5 ⇒ θ<sub>max</sub> = 60°</code>.`
        : `<b>Thử góc lệch θ = ${deg}°:</b> Quả cầu gộp nâng cao <code>Δh = ${dh.toFixed(3)} m</code>, tích lũy thế năng <code>${uPot.toFixed(2)} J</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 302: CHU TRÌNH KHÍ LÝ TƯỞNG p–V & HIỆU SUẤT NHIỆT (4 LABS)
     ======================================================================== */
  registerPrimary('phys_302_pvcycle', [
    '🖼️ <b>Bước 0/4:</b> Chu trình chữ nhật <code>1 → 2 → 3 → 4 → 1</code> của khí lý tưởng đơn nguyên tử giữa <code>(p₀, 2p₀)</code> và <code>(2V₀, 3V₀)</code>.',
    '👣 <b>Bước 1/4:</b> Chu trình thuận chiều kim đồng hồ sinh công dương bằng diện tích hình chữ nhật <code>A = p₀V₀</code>.',
    '🔎 <b>Bước 2/4:</b> Chỉ có nhánh đẳng tích tăng áp <code>1 → 2</code> (<code>Q₁₂ = 3p₀V₀</code>) và đẳng áp dãn nở <code>2 → 3</code> (<code>Q₂₃ = 5p₀V₀</code>) nhận nhiệt!',
    '📐 <b>Bước 3/4:</b> Tổng nhiệt lượng nhận từ nguồn nóng là <code>Q<sub>nhận</sub> = 3p₀V₀ + 5p₀V₀ = 8p₀V₀</code> (hai nhánh 3→4, 4→1 tỏa nhiệt).',
    '🎯 <b>Bước 4/4:</b> Chia diện tích công tô màu lục bên trong chu trình chữ nhật <code>p–V</code> cho tổng nhiệt nhận ở hai nhánh trên chốt hiệu suất <b>η = A / Q<sub>nhận</sub> = 1/8 = 12.5%</b>!'
  ], {
    header: 'CĐ 302 · Bài 1 — Chu Trình Chữ Nhật Khí Đơn Nguyên Tử (i = 3) Trên Mặt Phẳng p–V',
    sliderLabel: 'Vị trí trên chu trình',
    min: 0, max: 400, step: 10, init: 60, stage4Val: 200,
    fmtVal: (s) => `Nhánh ${Math.min(4, Math.floor(s / 100) + 1)}`,
    render: (st, s) => {
      const seg = Math.min(3, Math.floor(s / 100));
      const t = (s - seg * 100) / 100;
      const pts = [[144, 184], [144, 88], [254, 88], [254, 184]];
      const pA = pts[seg];
      const pB = pts[(seg + 1) % 4];
      const dx = pA[0] + (pB[0] - pA[0]) * t;
      const dy = pA[1] + (pB[1] - pA[1]) * t;
      let isoMin = '';
      let isoMax = '';
      for (let v = 1.45; v <= 3.35; v += 0.1) {
        const vx = 34 + 55 * v;
        const p1 = 2.0 / v;
        const y1i = 280 - 96 * p1;
        if (y1i >= 54 && y1i <= 212) isoMin += (isoMin ? ' L ' : 'M ') + `${vx.toFixed(1)} ${y1i.toFixed(1)}`;
        const p3 = 6.0 / v;
        const y3i = 280 - 96 * p3;
        if (y3i >= 54 && y3i <= 212) isoMax += (isoMax ? ' L ' : 'M ') + `${vx.toFixed(1)} ${y3i.toFixed(1)}`;
      }
      let svg = `${arrow(54, 218, 54, 46, 'B', 1.8)}${arrow(54, 218, 304, 218, 'B', 1.8)}
        <text x="40" y="54" font-size="10.5" font-weight="700" fill="${C.fg}">p</text>
        <text x="296" y="233" font-size="10.5" font-weight="700" fill="${C.fg}">V</text>
        <path d="${isoMin}" fill="none" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,3"/>
        <path d="${isoMax}" fill="none" stroke="${C.violet}" stroke-width="1.3" stroke-dasharray="3,3"/>
        <line x1="54" y1="88" x2="144" y2="88" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <line x1="54" y1="184" x2="144" y2="184" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <line x1="144" y1="184" x2="144" y2="218" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <line x1="254" y1="184" x2="254" y2="218" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <text x="28" y="92" font-size="9.6" font-weight="700" fill="${C.fg}">2p₀</text>
        <text x="33" y="188" font-size="9.6" font-weight="700" fill="${C.fg}">p₀</text>
        <text x="134" y="232" font-size="9.6" font-weight="700" fill="${C.fg}">2V₀</text>
        <text x="244" y="232" font-size="9.6" font-weight="700" fill="${C.fg}">3V₀</text>
        <rect x="144" y="88" width="110" height="96" fill="${st > 0 ? 'rgba(5,150,105,0.16)' : 'rgba(2,132,199,0.08)'}" stroke="${C.blue}" stroke-width="2.2"/>
        ${arrow(144, 150, 144, 120, 'R', 2.2)}${arrow(184, 88, 217, 88, 'R', 2.2)}
        ${arrow(254, 122, 254, 154, 'B', 2)}${arrow(214, 184, 181, 184, 'B', 2)}
        <text x="131" y="196" font-size="10" font-weight="800" fill="${C.fg}">1</text>
        <text x="131" y="83" font-size="10" font-weight="800" fill="${C.fg}">2</text>
        <text x="261" y="83" font-size="10" font-weight="800" fill="${C.fg}">3</text>
        <text x="261" y="196" font-size="10" font-weight="800" fill="${C.fg}">4</text>
        <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="6" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>`;
      if (st > 0) svg += `<text x="199" y="140" font-size="10.5" font-weight="800" fill="${C.green}" text-anchor="middle">A = p₀V₀</text>`;
      if (st > 1) svg += `<text x="199" y="74" font-size="9.5" font-weight="700" fill="${C.red}" text-anchor="middle">Q₂₃ = +5p₀V₀</text><text x="98" y="140" font-size="9.1" font-weight="700" fill="${C.red}" text-anchor="middle">Q₁₂ = +3p₀V₀</text>`;
      svg += `<rect x="322" y="42" width="182" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="334" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Bảng Cân Bằng Nhiệt Động</text>
        <text x="334" y="80" font-size="9.5" fill="${C.muted}">Khí đơn nguyên tử: U = 1.5·pV</text>`;
      if (st > 0) svg += `<text x="334" y="102" font-size="9.6" font-weight="700" fill="${C.green}">• Công chu trình: A = 1·p₀V₀</text>`;
      if (st > 1) svg += `<text x="334" y="122" font-size="9.6" font-weight="700" fill="${C.red}">• Nhánh nhận: Q₁₂ + Q₂₃</text>`;
      if (st > 2) svg += `<text x="334" y="142" font-size="9.6" font-weight="700" fill="${C.violet}">• Q(nhận) = (3 + 5)p₀V₀ = 8p₀V₀</text>`;
      if (st === 4) svg += ansBadge(334, 188, 158, 'η = 1/8 = 12.5%');
      const segNames = ['1 → 2 (Đẳng tích tăng áp, nhận nhiệt)', '2 → 3 (Đẳng áp dãn nở, nhận nhiệt)', '3 → 4 (Đẳng tích giảm áp, tỏa nhiệt)', '4 → 1 (Đẳng áp nén khí, tỏa nhiệt)'];
      const banners = [
        'Kéo thanh trượt chạy dọc 4 nhánh chu trình để phân loại nhánh nào nhận nhiệt, nhánh nào tỏa nhiệt.',
        'Miền chữ nhật tô màu có diện tích (2p₀ − p₀)(3V₀ − 2V₀) = p₀V₀ chính là công có ích A.',
        'Nhánh 1→2 nhận Q₁₂ = (3/2)(2V₀)p₀ = 3p₀V₀; nhánh 2→3 nhận Q₂₃ = (5/2)(2p₀)V₀ = 5p₀V₀.',
        'Chỉ đưa các nhánh có Q > 0 vào mẫu số: Q(nhận) = 3p₀V₀ + 5p₀V₀ = 8p₀V₀.',
        'Tỉ số hiệu suất η = A / Q(nhận) = p₀V₀ / (8p₀V₀) = 12.5%!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Công chu trình <code>A = p₀V₀</code> chia tổng nhiệt thu <code>Q<sub>nhận</sub> = 8p₀V₀</code> cho hiệu suất <code>η = 12.5%</code>.`
        : `<b>Đang khảo sát:</b> ${segNames[seg]}. Nhớ rằng <code>ΔU = (3/2)Δ(pV)</code> trên mọi nhánh!`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('302-2', 'Mô Hình Cực Đại Nhiệt Độ Trên Đoạn Thẳng Giảm Áp p–V', [
    '🖼️ <b>Bước 0/4:</b> Đoạn thẳng <code>2(V₀, 3p₀) → 3(3V₀, p₀)</code> trong chu trình tam giác vuông với <code>T₁ = 300 K</code> tại <code>(V₀, p₀)</code>.',
    '👣 <b>Bước 1/4:</b> Dù hai đầu mút <code>2</code> và <code>3</code> có cùng nhiệt độ <code>3T₁ = 900 K</code>, đoạn thẳng vồng cao hơn đường hypebol đẳng nhiệt <code>900 K</code>!',
    '🔎 <b>Bước 2/4:</b> Phương trình đoạn thẳng <code>p/p₀ = 4 − V/V₀</code> cho hàm nhiệt độ parabol <code>T(x) = T₁·x(4 − x)</code>.',
    '📐 <b>Bước 3/4:</b> Đỉnh parabol đạt được tại trung điểm đối xứng <code>x = V/V₀ = 2</code>, nơi đoạn thẳng tiếp xúc đường đẳng nhiệt cao nhất.',
    '🎯 <b>Bước 4/4:</b> Tại tiếp điểm trung tâm <code>(2V₀, 2p₀)</code> nơi đoạn thẳng chạm đường hypebol đẳng nhiệt cao nhất trên giản đồ <code>p–V</code>, nhiệt độ đạt đỉnh <b>T<sub>max</sub> = 4T₁ = 1200 K</b>!'
  ], {
    header: 'CĐ 302 · Bài 2 — Tiếp Điểm Đẳng Nhiệt Cực Đại Trên Đoạn Thẳng (3p₀,V₀) → (p₀,3V₀)',
    sliderLabel: 'Tỉ số thể tích x = V/V₀',
    min: 1.0, max: 3.0, step: 0.05, init: 1.35, stage4Val: 2.0,
    fmtVal: (x) => `x = ${x.toFixed(2)}`,
    render: (st, x) => {
      const y = 4 - x;
      const sx = (v) => 62 + (v - 0.5) * 72;
      const sy = (p) => 214 - (p - 0.3) * 48;
      let iso3 = '';
      let iso4 = '';
      for (let v = 0.85; v < 3.35; v += 0.1) {
        const p3 = 3 / v;
        if (p3 < 3.55) iso3 += (iso3 ? ' L ' : 'M ') + `${sx(v).toFixed(1)} ${sy(p3).toFixed(1)}`;
        const p4 = 4 / v;
        if (p4 < 3.55) iso4 += (iso4 ? ' L ' : 'M ') + `${sx(v).toFixed(1)} ${sy(p4).toFixed(1)}`;
      }
      const px = sx(x);
      const py = sy(y);
      const prod = x * y;
      let svg = `${arrow(64, 214, 64, 44, 'B', 1.8)}${arrow(64, 214, 304, 214, 'B', 1.8)}
        <text x="50" y="52" font-size="10.2" font-weight="700" fill="${C.fg}">p</text>
        <text x="294" y="230" font-size="10.2" font-weight="700" fill="${C.fg}">V</text>
        <path d="${iso3}" fill="none" stroke="${C.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
        <text x="168" y="200" font-size="9.2" fill="${C.muted}" text-anchor="middle">Đẳng nhiệt 900 K</text>
        <line x1="168" y1="189" x2="170" y2="160" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="2,2"/>
        ${st > 1 ? `<path d="${iso4}" fill="none" stroke="${C.green}" stroke-width="1.6" stroke-dasharray="4,2"/>` : ''}
        <polygon points="${sx(1)},${sy(1)} ${sx(1)},${sy(3)} ${sx(3)},${sy(1)}" fill="rgba(2,132,199,0.09)" stroke="${C.blue}" stroke-width="2"/>
        <line x1="64" y1="${sy(3)}" x2="${sx(1)}" y2="${sy(3)}" stroke="${C.muted}" stroke-dasharray="2,2"/>
        <line x1="64" y1="${sy(1)}" x2="${sx(1)}" y2="${sy(1)}" stroke="${C.muted}" stroke-dasharray="2,2"/>
        <line x1="${sx(1)}" y1="${sy(1)}" x2="${sx(1)}" y2="214" stroke="${C.muted}" stroke-dasharray="2,2"/>
        <line x1="${sx(3)}" y1="${sy(1)}" x2="${sx(3)}" y2="214" stroke="${C.muted}" stroke-dasharray="2,2"/>
        <circle cx="${sx(1)}" cy="${sy(1)}" r="3.2" fill="${C.blue}"/>
        <circle cx="${sx(1)}" cy="${sy(3)}" r="3.4" fill="${C.red}"/>
        <circle cx="${sx(3)}" cy="${sy(1)}" r="3.4" fill="${C.red}"/>
        <line x1="${sx(1)}" y1="${sy(3)}" x2="${sx(3)}" y2="${sy(1)}" stroke="${C.red}" stroke-width="2.5"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>
        <text x="58" y="${(sy(3) + 3).toFixed(1)}" font-size="9.4" font-weight="700" fill="${C.fg}" text-anchor="end">2(3p₀)</text>
        <text x="58" y="${(sy(1) + 3).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.fg}" text-anchor="end">p₀</text>
        <text x="${(sx(1) + 7).toFixed(1)}" y="${(sy(3) - 6).toFixed(1)}" font-size="9.5" font-weight="800" fill="${C.red}">2</text>
        <text x="${(sx(3) + 6).toFixed(1)}" y="${(sy(1) - 5).toFixed(1)}" font-size="9.5" font-weight="800" fill="${C.red}">3</text>
        <text x="${sx(3)}" y="228" font-size="9.3" font-weight="700" fill="${C.fg}" text-anchor="middle">3V₀</text>
        <text x="${sx(1)}" y="228" font-size="9.3" font-weight="700" fill="${C.fg}" text-anchor="middle">V₀</text>
        <text x="${sx(1) - 10}" y="${sy(1) + 13}" font-size="9.6" font-weight="700" fill="${C.fg}">1</text>`;
      svg += `<rect x="322" y="42" width="182" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="334" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Khảo sát Tích p·V</text>
        <text x="334" y="80" font-size="9.5" fill="${C.amber}">Tại x=${x.toFixed(2)}: p/p₀=${y.toFixed(2)}</text>
        <text x="334" y="97" font-size="9.5" fill="${C.blue}">Tỉ số T/T₁ = x(4−x) = ${prod.toFixed(3)}</text>`;
      if (st > 0) svg += `<text x="334" y="120" font-size="9.5" font-weight="700" fill="${C.violet}">① Đường 2→3: x + y = 4</text>`;
      if (st > 1) svg += `<text x="334" y="140" font-size="9.5" font-weight="700" fill="${C.green}">② T(x) = T₁·[4 − (x − 2)²]</text>`;
      if (st > 2) svg += `<text x="334" y="160" font-size="9.5" font-weight="700" fill="${C.red}">③ Đỉnh tại trung điểm x = 2</text>`;
      if (st === 4) svg += ansBadge(334, 188, 158, 'Tₘₐₓ = 1200 K');
      const banners = [
        'Kéo x = V/V₀ từ 1.0 đến 3.0 để thấy điểm trạng thái vượt lên trên đường hypebol đẳng nhiệt 900 K!',
        'Hai đầu mút có T₂ = T₃ = 900 K nhưng đoạn thẳng cắt qua các đường đẳng nhiệt cao hơn ở khoảng giữa.',
        'Biểu diễn theo x = V/V₀ cho hàm bậc hai úp ngược T/T₁ = 4x − x² = 4 − (x − 2)².',
        'Tích x(4 − x) đạt cực đại bằng 4 ngay tại trung điểm (V = 2V₀, p = 2p₀).',
        'Với T₁ = 300 K, nhiệt độ đỉnh cực đại của chu trình là Tₘₐₓ = 4 × 300 = 1200 K!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại trung điểm <code>(2V₀, 2p₀)</code>, đoạn thẳng tiếp xúc đường đẳng nhiệt cao nhất <code>T<sub>max</sub> = 4T₁ = 1200 K</code>.`
        : `<b>Thăm dò tại V = ${x.toFixed(2)}V₀:</b> Áp suất <code>p = ${y.toFixed(2)}p₀</code>, hệ số tích <code>pV/(p₀V₀) = ${prod.toFixed(3)}</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('302-3', 'Mô Hình Điểm Đổi Chiều Truyền Nhiệt δQ = 0 Trên Đoạn Thẳng p–V', [
    '🖼️ <b>Bước 0/4:</b> Khí đơn nguyên tử dãn nở dọc đoạn thẳng <code>A(V₀, 3p₀) → B(3V₀, p₀)</code> với <code>p₀V₀ = 200 J</code>.',
    '👣 <b>Bước 1/4:</b> Công toàn đoạn là <code>4p₀V₀ = 800 J</code> và <code>ΔU<sub>AB</sub> = 0</code>, nhưng dòng nhiệt vi phân <code>δQ</code> KHÔNG dương trên toàn đoạn!',
    '🔎 <b>Bước 2/4:</b> Từ <code>δQ = dU + p·dV = p₀V₀(10 − 4x)dx</code>, dòng nhiệt bằng <code>0</code> tại điểm tiếp xúc đoạn nhiệt <code>x* = 2.5</code>!',
    '📐 <b>Bước 3/4:</b> Khí chỉ thực sự <b>nhận nhiệt</b> trên miền <code>[V₀; 2.5V₀]</code> và chuyển sang <b>tỏa nhiệt</b> trên đoạn đuôi <code>[2.5V₀; 3V₀]</code>.',
    '🎯 <b>Bước 4/4:</b> Tích phân miền dương <code>[1; 2.5]</code> cho nhiệt lượng thực sự nhận vào <b>Q<sub>nhận</sub> = 4.5·p₀V₀ = 900 J</b>!'
  ], {
    header: 'CĐ 302 · Bài 3 — Tách Miền Nhận Nhiệt (δQ > 0) & Tỏa Nhiệt (δQ < 0) Dọc Đoạn AB',
    sliderLabel: 'Hoành độ x = V/V₀',
    min: 1.0, max: 3.0, step: 0.05, init: 1.5, stage4Val: 2.5,
    fmtVal: (x) => `${x.toFixed(2)}V₀`,
    render: (st, x) => {
      const sx = (v) => 60 + (v - 0.6) * 86;
      const sy = (p) => 214 - (p - 0.3) * 48;
      const y = 4 - x;
      const dqRate = 10 - 4 * x;
      let adTan = '';
      for (let v = 1.65; v <= 3.25; v += 0.1) {
        const pad = 1.5 * Math.pow(2.5 / v, 5 / 3);
        if (pad <= 3.5 && pad >= 0.5) {
          adTan += (adTan ? ' L ' : 'M ') + `${sx(v).toFixed(1)} ${sy(pad).toFixed(1)}`;
        }
      }
      let svg = `${arrow(60, 214, 60, 44, 'B', 1.8)}${arrow(60, 214, 304, 214, 'B', 1.8)}
        <text x="44" y="52" font-size="10.2" font-weight="700" fill="${C.fg}">p</text>
        <text x="294" y="230" font-size="10.2" font-weight="700" fill="${C.fg}">V</text>
        <polygon points="${sx(1)},214 ${sx(1)},${sy(3)} ${sx(2.5)},${sy(1.5)} ${sx(2.5)},214" fill="rgba(220,38,38,0.13)"/>
        <polygon points="${sx(2.5)},214 ${sx(2.5)},${sy(1.5)} ${sx(3)},${sy(1)} ${sx(3)},214" fill="rgba(2,132,199,0.15)"/>
        <path d="${adTan}" fill="none" stroke="${C.violet}" stroke-width="1.5" stroke-dasharray="4,2"/>
        <line x1="60" y1="${sy(3)}" x2="${sx(1)}" y2="${sy(3)}" stroke="${C.muted}" stroke-dasharray="2,2"/>
        <line x1="60" y1="${sy(1)}" x2="${sx(3)}" y2="${sy(1)}" stroke="${C.muted}" stroke-dasharray="2,2"/>
        <circle cx="${sx(1)}" cy="${sy(3)}" r="3.5" fill="${C.red}"/>
        <circle cx="${sx(3)}" cy="${sy(1)}" r="3.5" fill="${C.blue}"/>
        <line x1="${sx(1)}" y1="${sy(3)}" x2="${sx(2.5)}" y2="${sy(1.5)}" stroke="${C.red}" stroke-width="2.8"/>
        <line x1="${sx(2.5)}" y1="${sy(1.5)}" x2="${sx(3)}" y2="${sy(1)}" stroke="${C.blue}" stroke-width="2.8"/>`;
      if (st > 1) {
        svg += `<circle cx="${sx(2.5)}" cy="${sy(1.5)}" r="5" fill="${C.violet}"/>
          <text x="${(sx(2.5) + 8).toFixed(1)}" y="${(sy(1.5) - 7).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.violet}">M(2.5V₀; 1.5p₀)</text>`;
      }
      svg += `<circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="6" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>
        <text x="${(sx(1) + 6).toFixed(1)}" y="${(sy(3) - 6).toFixed(1)}" font-size="9.6" font-weight="700" fill="${C.red}">A (δQ &gt; 0)</text>
        <text x="${(sx(3) - 2).toFixed(1)}" y="${(sy(1) + 18).toFixed(1)}" font-size="9.5" font-weight="700" fill="${C.blue}" text-anchor="middle">B (δQ &lt; 0)</text>`;
      svg += `<rect x="322" y="42" width="182" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="334" y="60" font-size="10.2" font-weight="700" fill="${C.fg}"> Mật độ dòng nhiệt δQ/dx</text>
        <text x="334" y="82" font-size="9.6" font-weight="700" fill="${!(dqRate < 0) ? C.red : C.blue}">10 − 4x = ${dqRate.toFixed(2)} (${!(dqRate < 0) ? 'Nhận' : 'Tỏa'})</text>`;
      if (st > 0) svg += `<text x="334" y="106" font-size="9.4" font-weight="700" fill="${C.fg}">① dU = (6 − 3x)p₀V₀ dx</text>`;
      if (st > 1) svg += `<text x="334" y="125" font-size="9.4" font-weight="700" fill="${C.violet}">② δQ = 0 tại x* = 2.5</text>`;
      if (st > 2) svg += `<text x="334" y="145" font-size="9.4" font-weight="700" fill="${C.red}">③ Q(AM) = +4.5·p₀V₀</text><text x="334" y="162" font-size="9.3" fill="${C.blue}">   (Q(MB) = −0.5·p₀V₀)</text>`;
      if (st === 4) svg += ansBadge(334, 188, 158, 'Q(nhận) = 900 J');
      const banners = [
        'Kéo x vượt qua mốc 2.50V₀ để quan sát mật độ truyền nhiệt (10 − 4x) đổi dấu từ dương sang âm!',
        'Tổng đại số Q(AB) = 800 J ẩn giấu sự bù trừ giữa phần nhận nhiệt đầu và phần tỏa nhiệt cuối.',
        'Tại M(2.5V₀, 1.5p₀), độ dốc đoạn thẳng bằng đúng độ dốc đoạn nhiệt −γp/V nên δQ = 0.',
        'Tính riêng trên đoạn nhận nhiệt A → M: Q(nhận) = (1.125 + 3.375)p₀V₀ = 4.5·p₀V₀.',
        'Thay p₀V₀ = 200 J chốt đáp số chuẩn Kvant: Q(nhận) = 4.5 × 200 = 900 J!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khí nhận <code>+900 J</code> từ <code>A → M(2.5V₀)</code> rồi tỏa <code>−100 J</code> từ <code>M → B</code> (còn tổng đại số <code>800 J</code> là bẫy!).`
        : `<b>Tại x = ${x.toFixed(2)}:</b> Hệ số vi phân nhiệt <code>(10 − 4x) = ${dqRate.toFixed(2)}</code> ⇒ Khí đang <b>${!(dqRate < 0) ? 'nhận nhiệt' : 'tỏa nhiệt'}</b>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('302-4', 'Mô Hình Đun Nóng Khí Dưới Pít-Tông Nối Lò Xo Trong Chân Không', [
    '🖼️ <b>Bước 0/4:</b> Xi-lanh cách nhiệt trong chân không chứa <code>n = 2 mol</code> khí đơn nguyên tử dưới pít-tông nhẹ gắn lò xo (<code>T₁ = 300 K → T₂ = 500 K</code>).',
    '👣 <b>Bước 1/4:</b> Vì lò xo không biến dạng khi <code>V = 0</code>, cân bằng lực <code>pS = kz</code> với <code>V = Sz</code> tạo đường thẳng <code>p ∝ V</code> đi qua gốc tọa độ!',
    '🔎 <b>Bước 2/4:</b> Diện tích hình thang dưới tia qua gốc tọa độ cho công khí sinh ra <code>A = ½(p₂V₂ − p₁V₁) = ½nRΔT</code>.',
    '📐 <b>Bước 3/4:</b> Cộng cột biến thiên nội năng và diện tích tam giác công dưới đường <code>p ∝ V</code> theo Nguyên lý I: <code>Q = ΔU + A = (3/2)nRΔT + (1/2)nRΔT = 2nR(T₂ − T₁)</code>.',
    '🎯 <b>Bước 4/4:</b> Khi pít-tông nén lò xo tới trạng thái <code>T₂ = 500 K</code> trên hình, thay <code>n = 2 mol, R = 8.31 J/(mol·K), ΔT = 200 K</code> vào <code>2nRΔT</code> chốt nhiệt lượng <b>Q = 6648 J</b>!'
  ], {
    header: 'CĐ 302 · Bài 4 — Pít-Tông Gắn Lò Xo Trong Chân Không (Quy Luật Tuyến Tính p ∝ V)',
    sliderLabel: 'Nhiệt độ khí T',
    min: 300, max: 500, step: 10, init: 360, stage4Val: 500,
    fmtVal: (T) => `${T} K`,
    render: (st, T) => {
      const ratio = Math.pow(T / 300, 0.5);
      const hGas = 62 * ratio;
      const py = 212 - hGas;
      let svg = `<rect x="42" y="48" width="96" height="166" rx="4" fill="none" stroke="${C.fg}" stroke-width="2.2"/>
        <rect x="44" y="${py.toFixed(1)}" width="92" height="${hGas.toFixed(1)}" fill="rgba(217,119,6,0.18)"/>
        <circle cx="62" cy="${(py + hGas * 0.35).toFixed(1)}" r="2.4" fill="${C.amber}"/>
        <circle cx="92" cy="${(py + hGas * 0.42).toFixed(1)}" r="2.4" fill="${C.amber}"/>
        <circle cx="118" cy="${(py + hGas * 0.34).toFixed(1)}" r="2.4" fill="${C.amber}"/>
        <circle cx="76" cy="${(py + hGas * 0.65).toFixed(1)}" r="2.4" fill="${C.amber}"/>
        <circle cx="108" cy="${(py + hGas * 0.68).toFixed(1)}" r="2.4" fill="${C.amber}"/>
        <rect x="44" y="${(py - 8).toFixed(1)}" width="92" height="8" fill="${C.blue}" stroke="${C.fg}" stroke-width="1.2"/>
        <path d="${springPath(90, 48, 90, py - 8, 6, 11)}" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <text x="90" y="200" font-size="9.6" font-weight="700" fill="${C.amber}" text-anchor="middle">n = 2 mol (T=${T}K)</text>
        <text x="90" y="230" font-size="9.4" fill="${C.muted}" text-anchor="middle">Chân không phía trên</text>`;
      const gx0 = 176;
      const gy0 = 208;
      const gx = gx0 + 82 * ratio;
      const gy = gy0 - 82 * ratio;
      svg += `${arrow(gx0, gy0, gx0, 56, 'B', 1.6)}${arrow(gx0, gy0, 312, gy0, 'B', 1.6)}
        <text x="163" y="64" font-size="9.8" font-weight="700" fill="${C.fg}">p</text>
        <text x="304" y="223" font-size="9.8" font-weight="700" fill="${C.fg}">V</text>
        <polygon points="${gx0 + 82},${gy0} ${gx0 + 82},${gy0 - 82} ${gx.toFixed(1)},${gy.toFixed(1)} ${gx.toFixed(1)},${gy0}" fill="rgba(5,150,105,0.18)"/>
        <line x1="${gx0}" y1="${gy0}" x2="${(gx0 + 82 * 1.32).toFixed(1)}" y2="${(gy0 - 82 * 1.32).toFixed(1)}" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <line x1="${gx0 + 82}" y1="${gy0 - 82}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="${C.green}" stroke-width="2.6"/>
        <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="5.5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.3"/>`;
      svg += `<rect x="326" y="42" width="178" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="338" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Phân tích Nguyên lý I</text>
        <text x="338" y="80" font-size="9.4" fill="${C.muted}">R = 8.31 J/(mol·K), ΔT = ${T - 300} K</text>`;
      if (st > 0) svg += `<text x="338" y="103" font-size="9.5" font-weight="700" fill="${C.violet}">① pS = kz ⇒ p = (k/S²)V</text>`;
      if (st > 1) svg += `<text x="338" y="123" font-size="9.5" font-weight="700" fill="${C.green}">② Công A = ½nR·ΔT</text>`;
      if (st > 2) svg += `<text x="338" y="143" font-size="9.5" font-weight="700" fill="${C.amber}">③ Q = (3/2 + 1/2)nR·ΔT</text>`;
      if (st === 4) svg += ansBadge(338, 188, 154, 'Q = 6648 J');
      const dU = 1.5 * 2 * 8.31 * (T - 300);
      const wA = 0.5 * 2 * 8.31 * (T - 300);
      const banners = [
        'Tăng nhiệt độ T từ 300 K lên 500 K: cả thể tích V và áp suất p đều tăng tỉ lệ với √T!',
        'Cân bằng lực với lò xo tạo đường quá trình thẳng đi qua gốc tọa độ (0, 0) trên mặt phẳng p–V.',
        'Công dãn khí đồng thời là độ tăng thế năng đàn hồi lò xo: A = ΔW(đh) = ½nR(T₂ − T₁).',
        'Nhiệt dung mol hiệu dụng của quá trình bằng C = Cᵥ + R/2 = 2R.',
        'Tại T₂ = 500 K: Q = 2 × 2.0 × 8.31 × 200 = 6648 J!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Nội năng tăng <code>4986 J</code> cộng thế năng lò xo tăng <code>1662 J</code> cho tổng nhiệt lượng <code>Q = 6648 J</code>.`
        : `<b>Tại T = ${T} K:</b> Độ tăng nội năng <code>ΔU = ${dU.toFixed(1)} J</code>, công nén lò xo <code>A = ${wA.toFixed(1)} J</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 303: ĐỊNH LUẬT KIRCHHOFF & MẠCH TỤ ĐIỆN CHUYỂN KHÓA (4 LABS)
     ======================================================================== */
  registerPrimary('phys_303_kirchhoff', [
    '🖼️ <b>Bước 0/4:</b> Mạch song song 3 nhánh nối giữa <code>A</code> và <code>B</code>: nguồn <code>E₁ = 15 V (r₁ = 1 Ω)</code>, nguồn <code>E₂ = 6 V (r₂ = 2 Ω)</code> và tải <code>R = 2 Ω</code>.',
    '👣 <b>Bước 1/4:</b> Chọn <code>V<sub>B</sub> = 0</code>, đặt <code>U<sub>AB</sub> = V<sub>A</sub></code>: dòng tổng quát từ hai nguồn hướng tới nút <code>A</code> là <code>(E₁ − U<sub>AB</sub>)/r₁</code> và <code>(E₂ − U<sub>AB</sub>)/r₂</code>.',
    '🔎 <b>Bước 2/4:</b> Định lý nút Millman <code>(15/1 + 6/2) = U<sub>AB</sub>(1/1 + 1/2 + 1/2)</code> xác định ngay điện thế nút <code>U<sub>AB</sub> = 9.0 V</code>!',
    '📐 <b>Bước 3/4:</b> Vì <code>U<sub>AB</sub> = 9.0 V &gt; E₂ = 6 V</code>, nguồn 1 phát <code>6.0 A</code> trong khi nguồn 2 bị nạp ngược <code>1.5 A</code>!',
    '🎯 <b>Bước 4/4:</b> Theo mũi tên dòng điện trên nhánh tải ngoài nối giữa hai nút <code>A–B</code> (<code>U<sub>AB</sub> = 9.0 V</code>), định luật Ohm chốt dòng qua <code>R = 2 Ω</code> là <b>I = U<sub>AB</sub> / R = 4.5 A</b>!'
  ], {
    header: 'CĐ 303 · Bài 1 — Định Lý Điện Thế Nút Millman & Hiện Tượng Nạp Ngược Nguồn Yếu',
    sliderLabel: 'Điện thế thử U(AB)',
    min: 4.0, max: 14.0, step: 0.5, init: 7.0, stage4Val: 9.0,
    fmtVal: (u) => `${u.toFixed(1)} V`,
    render: (st, u) => {
      const i1 = (15 - u) / 1;
      const i2 = (6 - u) / 2;
      const ir = u / 2;
      const resKCL = i1 + i2 - ir;
      let svg = `<line x1="66" y1="66" x2="66" y2="206" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="274" y1="66" x2="274" y2="206" stroke="${C.fg}" stroke-width="2.2"/>
        <circle cx="66" cy="136" r="5" fill="${C.blue}"/><text x="34" y="140" font-size="11" font-weight="800" fill="${C.blue}">A</text>
        <circle cx="274" cy="136" r="5" fill="${C.muted}"/><text x="284" y="140" font-size="11" font-weight="800" fill="${C.fg}">B(0V)</text>
        <line x1="66" y1="66" x2="126" y2="66" stroke="${C.fg}" stroke-width="2"/>
        <line x1="126" y1="52" x2="126" y2="80" stroke="${C.red}" stroke-width="2.3"/>
        <line x1="138" y1="59" x2="138" y2="73" stroke="${C.fg}" stroke-width="3.6"/>
        <text x="116" y="58" font-size="9.2" font-weight="800" fill="${C.red}">+</text>
        <text x="142" y="58" font-size="9.2" font-weight="800" fill="${C.fg}">−</text>
        <line x1="138" y1="66" x2="182" y2="66" stroke="${C.fg}" stroke-width="2"/>
        <rect x="182" y="58" width="44" height="16" rx="3" fill="${C.card}" stroke="${C.blue}" stroke-width="1.8"/>
        <line x1="226" y1="66" x2="274" y2="66" stroke="${C.fg}" stroke-width="2"/>
        <text x="112" y="47" font-size="9.5" font-weight="700" fill="${C.red}">E₁=15V</text>
        <text x="187" y="47" font-size="9.5" font-weight="700" fill="${C.blue}">r₁=1Ω</text>
        <line x1="66" y1="136" x2="126" y2="136" stroke="${C.fg}" stroke-width="2"/>
        <line x1="126" y1="122" x2="126" y2="150" stroke="${C.amber}" stroke-width="2.3"/>
        <line x1="138" y1="129" x2="138" y2="143" stroke="${C.fg}" stroke-width="3.6"/>
        <text x="116" y="128" font-size="9.2" font-weight="800" fill="${C.amber}">+</text>
        <text x="142" y="128" font-size="9.2" font-weight="800" fill="${C.fg}">−</text>
        <line x1="138" y1="136" x2="182" y2="136" stroke="${C.fg}" stroke-width="2"/>
        <rect x="182" y="128" width="44" height="16" rx="3" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/>
        <line x1="226" y1="136" x2="274" y2="136" stroke="${C.fg}" stroke-width="2"/>
        <text x="112" y="117" font-size="9.5" font-weight="700" fill="${C.amber}">E₂=6V</text>
        <text x="187" y="117" font-size="9.5" font-weight="700" fill="${C.amber}">r₂=2Ω</text>
        <line x1="66" y1="206" x2="142" y2="206" stroke="${C.fg}" stroke-width="2"/>
        <rect x="142" y="196" width="64" height="20" rx="3" fill="${C.card}" stroke="${C.green}" stroke-width="2"/>
        <line x1="206" y1="206" x2="274" y2="206" stroke="${C.fg}" stroke-width="2"/>
        <text x="174" y="210" font-size="9.8" font-weight="700" fill="${C.green}" text-anchor="middle">R = 2 Ω</text>
        ${arrow(108, 66, 78, 66, 'R', 2)}
        ${!(i2 < 0) ? arrow(108, 136, 78, 136, 'A', 2) : arrow(78, 136, 108, 136, 'V', 2)}
        ${arrow(84, 206, 124, 206, 'G', 2.2)}`;
      svg += `<rect x="318" y="42" width="186" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Kiểm tra Kirchhoff Nút A</text>
        <text x="330" y="79" font-size="9.4" fill="${C.red}">I₁ = (15 − U)/1 = ${i1.toFixed(2)} A</text>
        <text x="330" y="95" font-size="9.4" fill="${C.amber}">I₂ = (6 − U)/2 = ${i2.toFixed(2)} A</text>
        <text x="330" y="111" font-size="9.4" fill="${C.green}">I(R) = U / 2 = ${ir.toFixed(2)} A</text>
        <text x="330" y="128" font-size="9.4" font-weight="700" fill="${Math.abs(resKCL) < 0.05 ? C.green : C.violet}">Sai lệch ΔI = ${resKCL.toFixed(2)} A</text>`;
      if (st > 0) svg += `<text x="330" y="147" font-size="9.3" font-weight="700" fill="${C.fg}">① KCL nút A: I₁ + I₂ = I(R)</text>`;
      if (st > 1) svg += `<text x="330" y="163" font-size="9.4" font-weight="700" fill="${C.blue}">② Millman: 18 = 2·U(AB) ⇒ 9 V</text>`;
      if (st > 2) svg += `<text x="330" y="179" font-size="9.3" font-weight="700" fill="${C.violet}">③ E₂ bị sạc ngược 1.50 A!</text>`;
      if (st === 4) svg += ansBadge(330, 192, 162, 'I = 4.5 A (U(AB) = 9 V)');
      const banners = [
        'Kéo điện thế thử U(AB) để tìm điểm cân bằng Kirchhoff nơi tổng dòng vào nút A bằng dòng ra (ΔI = 0)!',
        'Tại nút A: I₁ + I₂ = I(R) ⇔ (15 − U(AB))/1 + (6 − U(AB))/2 = U(AB) / 2.',
        'Giải phương trình Millman cho nghiệm duy nhất U(AB) = 18 / 2 = 9.0 V.',
        'Vì U(AB) = 9 V > E₂ = 6 V nên dòng nhánh 2 đảo chiều (I₂ = −1.5 A, nguồn 2 thu điện).',
        'Dòng điện qua điện trở tải R = 2 Ω bằng I = 9.0 / 2 = 4.5 A!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Cân bằng nút đạt tại <code>U<sub>AB</sub> = 9.0 V</code> (<code>I₁ = 6.0 A</code>, <code>I₂ = −1.5 A</code>) ⇒ Dòng qua <code>R</code> là <code>I = 4.5 A</code>.`
        : `<b>Thử U<sub>AB</sub> = ${u.toFixed(1)} V:</b> Tổng lệch dòng tại nút A là <code>I₁ + I₂ − I<sub>R</sub> = ${resKCL.toFixed(2)} A</code> ${Math.abs(resKCL) < 0.05 ? '(Đã cân bằng!)' : '(Chưa cân bằng)'}.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('303-2', 'Mô Hình Mạch Cầu Điện Trở Lệch Đối Xứng Chéo (R₁ = R₄, R₂ = R₃)', [
    '🖼️ <b>Bước 0/4:</b> Quan sát sơ đồ mạch cầu đối xứng chéo nối vào nguồn không đổi <code>U = 7.0 V</code> với cặp nhánh chéo <code>R₁ = R₄</code>, cặp <code>R₂ = R₃ = 2R₁</code> và điện trở cầu giữa <code>R₅</code>.',
    '👣 <b>Bước 1/4:</b> Tích chéo <code>R₁R₄ = 1 ≠ R₂R₃ = 4</code> nên cầu KHÔNG cân bằng; đối xứng tâm bảo đảm <code>V<sub>M</sub> + V<sub>N</sub> = 7 V</code>.',
    '🔎 <b>Bước 2/4:</b> Theo dõi 3 mũi tên dòng rời nút <code>M</code> trên sơ đồ cầu để lập phương trình Kirchhoff I: <code>(V<sub>M</sub> − 7)/1 + V<sub>M</sub>/2 + (2V<sub>M</sub> − 7)/1 = 0 ⇒ 3.5V<sub>M</sub> = 14</code>.',
    '📐 <b>Bước 3/4:</b> Bảng đo thế nút trên hình hiển thị hai đầu nhánh cầu đạt <code>V<sub>M</sub> = 4.0 V</code> và <code>V<sub>N</sub> = 7.0 − 4.0 = 3.0 V</code> (hiệu điện thế cầu <code>U<sub>MN</sub> = 1.0 V</code>).',
    '🎯 <b>Bước 4/4:</b> Mũi tên dòng điện thẳng đứng hướng từ nút <code>M</code> xuống nút <code>N</code> qua nhánh cầu <code>R₅ = 1 Ω</code> chốt cường độ <b>I₅ = (4.0 − 3.0) / 1 = 1 A</b>!'
  ], {
    header: 'CĐ 303 · Bài 2 — Mạch Cầu Lệch Đối Xứng Chéo (U = 7 V, R₁=R₄=1 Ω, R₂=R₃=2 Ω)',
    sliderLabel: 'Điện trở cầu R₅',
    min: 0.5, max: 3.5, step: 0.5, init: 2.0, stage4Val: 1.0,
    fmtVal: (r5) => `${r5.toFixed(1)} Ω`,
    render: (st, r5) => {
      const vm = (7 + 7 / r5) / (1.5 + 2 / r5);
      const vn = 7 - vm;
      const i5 = (vm - vn) / r5;
      let svg = `<polyline points="74,118 36,118 36,214 156,214" fill="none" stroke="${C.fg}" stroke-width="2"/>
        <polyline points="168,214 292,214 292,118 254,118" fill="none" stroke="${C.fg}" stroke-width="2"/>
        <line x1="156" y1="202" x2="156" y2="226" stroke="${C.red}" stroke-width="2.4"/>
        <line x1="168" y1="208" x2="168" y2="220" stroke="${C.fg}" stroke-width="3.6"/>
        <text x="145" y="207" font-size="9.2" font-weight="800" fill="${C.red}">+</text>
        <text x="174" y="207" font-size="9.2" font-weight="800" fill="${C.fg}">−</text>
        <text x="186" y="226" font-size="9.4" font-weight="700" fill="${C.red}">U = 7 V</text>
        <line x1="74" y1="118" x2="164" y2="54" stroke="${C.blue}" stroke-width="2.1"/>
        <line x1="164" y1="54" x2="254" y2="118" stroke="${C.amber}" stroke-width="2.1"/>
        <line x1="74" y1="118" x2="164" y2="182" stroke="${C.amber}" stroke-width="2.1"/>
        <line x1="164" y1="182" x2="254" y2="118" stroke="${C.blue}" stroke-width="2.1"/>
        <g transform="translate(119,86) rotate(-35.4)"><rect x="-18" y="-7" width="36" height="14" rx="2.5" fill="${C.card}" stroke="${C.blue}" stroke-width="1.8"/><text x="0" y="3.5" font-size="9.1" font-weight="700" fill="${C.blue}" text-anchor="middle">R₁=1Ω</text></g>
        <g transform="translate(209,86) rotate(35.4)"><rect x="-18" y="-7" width="36" height="14" rx="2.5" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/><text x="0" y="3.5" font-size="9.1" font-weight="700" fill="${C.amber}" text-anchor="middle">R₃=2Ω</text></g>
        <g transform="translate(119,150) rotate(35.4)"><rect x="-18" y="-7" width="36" height="14" rx="2.5" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/><text x="0" y="3.5" font-size="9.1" font-weight="700" fill="${C.amber}" text-anchor="middle">R₂=2Ω</text></g>
        <g transform="translate(209,150) rotate(-35.4)"><rect x="-18" y="-7" width="36" height="14" rx="2.5" fill="${C.card}" stroke="${C.blue}" stroke-width="1.8"/><text x="0" y="3.5" font-size="9.1" font-weight="700" fill="${C.blue}" text-anchor="middle">R₄=1Ω</text></g>
        <line x1="164" y1="54" x2="164" y2="104" stroke="${C.red}" stroke-width="2.2"/>
        <line x1="164" y1="132" x2="164" y2="182" stroke="${C.red}" stroke-width="2.2"/>
        <circle cx="74" cy="118" r="4.5" fill="${C.blue}"/><text x="72" y="106" font-size="9.8" font-weight="800" fill="${C.blue}" text-anchor="end">A(7V)</text>
        <circle cx="254" cy="118" r="4.5" fill="${C.fg}"/><text x="257" y="106" font-size="9.8" font-weight="800" fill="${C.fg}">B(0V)</text>
        <circle cx="164" cy="54" r="4.5" fill="${C.red}"/><text x="164" y="45" font-size="10" font-weight="800" fill="${C.red}" text-anchor="middle">M</text>
        <circle cx="164" cy="182" r="4.5" fill="${C.violet}"/><text x="164" y="197" font-size="10" font-weight="800" fill="${C.violet}" text-anchor="middle">N</text>
        <rect x="146" y="104" width="36" height="28" rx="4" fill="${C.card}" stroke="${C.red}" stroke-width="1.8"/>
        <text x="164" y="122" font-size="9.5" font-weight="700" fill="${C.red}" text-anchor="middle">R₅</text>
        ${arrow(164, 74, 164, 99, 'R', 2.2)}`;
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Đối xứng Thế Mạch Cầu</text>
        <text x="328" y="80" font-size="9.5" fill="${C.muted}">Đang thử R₅ = ${r5.toFixed(1)} Ω</text>
        <text x="328" y="98" font-size="9.5" fill="${C.fg}">Tổng bất biến: V(M) + V(N) = 7.00 V</text>`;
      if (st > 0) svg += `<text x="328" y="119" font-size="9.5" font-weight="700" fill="${C.violet}">① R₁R₄ ≠ R₂R₃ ⇒ Cầu lệch!</text>`;
      if (st > 1) svg += `<text x="328" y="139" font-size="9.5" font-weight="700" fill="${C.blue}">② Với R₅=1Ω: 3.5·V(M) = 14</text>`;
      if (st > 2) svg += `<text x="328" y="159" font-size="9.5" font-weight="700" fill="${C.amber}">③ V(M) = 4.0 V, V(N) = 3.0 V</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'I₅ = 1 A (M → N)');
      const banners = [
        'Thay đổi điện trở cầu R₅ để thấy tổng điện thế hai nút M và N luôn khóa cứng ở 7.00 V!',
        'Vì R₁ = R₄ = 1 Ω nhỏ hơn R₂ = R₃ = 2 Ω nên nút M gần điện thế A hơn, luôn có V(M) > V(N).',
        'Đặt R₅ = 1 Ω vào phương trình nút M rút gọn còn một ẩn duy nhất: 3.5·V(M) = 14.',
        'Thu được điện thế nguyên tuyệt đẹp V(M) = 4 V và V(N) = 3 V.',
        'Chốt dòng qua cầu R₅ = 1 Ω: I₅ = (4 − 3) / 1 = 1 A!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>R₅ = 1.0 Ω</code>, <code>V<sub>M</sub> = 4.0 V</code> và <code>V<sub>N</sub> = 3.0 V</code> ⇒ Dòng qua cầu <code>I₅ = 1 A</code>.`
        : `<b>Thăm dò R₅ = ${r5.toFixed(1)} Ω:</b> <code>V<sub>M</sub> = ${vm.toFixed(2)} V</code>, <code>V<sub>N</sub> = ${vn.toFixed(2)} V</code> (tổng luôn bằng <code>7.00 V</code>!).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('303-3', 'Mô Hình Bảo Toàn Điện Tích Đảo Cô Lập M Khi Đóng Khóa K Mạch Tụ – Trở', [
    '🖼️ <b>Bước 0/4:</b> Nguồn <code>U = 24 V</code> nối nhánh tụ <code>C₁ = 2 μF, C₂ = 4 μF</code> (nút <code>M</code>) và nhánh trở <code>R₁ = 10 Ω, R₂ = 20 Ω</code> (nút <code>N</code>).',
    '👣 <b>Bước 1/4:</b> Khi khóa <code>K</code> mở, hai bản tụ gắn với nút cô lập <code>M</code> tích điện trái dấu <code>−32 μC</code> và <code>+32 μC</code> nên <code>Q<sub>M,trước</sub> = 0</code>!',
    '🔎 <b>Bước 2/4:</b> Khi đóng khóa <code>K</code> ổn định, dòng 1 chiều <code>0.8 A</code> qua <code>R₁, R₂</code> ghim điện thế <code>V<sub>M</sub> = V<sub>N</sub> = 16 V</code>.',
    '📐 <b>Bước 3/4:</b> Lúc sau tại nút <code>M</code>: bản phải <code>C₁</code> mang <code>−2×(24−16) = −16 μC</code>, bản trái <code>C₂</code> mang <code>+4×16 = +64 μC</code>.',
    '🎯 <b>Bước 4/4:</b> Đối chiếu tổng điện tích đảo cô lập <code>M</code> trước (<code>0 μC</code>) và sau khi đóng khóa (<code>+48 μC</code>) trên sơ đồ tụ – trở chốt điện lượng qua khóa <code>K</code> là <b>|Δq| = 48 μC</b>!'
  ], {
    header: 'CĐ 303 · Bài 3 — Chuyển Khóa K Giữa Nút Tụ M (2 μF – 4 μF) & Nút Trở N (10 Ω – 20 Ω)',
    sliderLabel: 'Trạng thái khóa K',
    min: 0, max: 100, step: 5, init: 0, stage4Val: 100,
    fmtVal: (p) => p < 50 ? 'K đang MỞ' : 'K đã ĐÓNG',
    render: (st, p) => {
      const closed = !(p < 50);
      const vm = closed ? 16 : 8;
      const q1m = -2 * (24 - vm);
      const q2m = 4 * vm;
      const qm = q1m + q2m;
      let svg = `<line x1="48" y1="74" x2="48" y2="196" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="282" y1="74" x2="282" y2="196" stroke="${C.fg}" stroke-width="2.2"/>
        <circle cx="48" cy="135" r="4" fill="${C.blue}"/>
        <circle cx="282" cy="135" r="4" fill="${C.fg}"/>
        <text x="16" y="138" font-size="9.5" font-weight="800" fill="${C.blue}">A(24V)</text>
        <text x="288" y="138" font-size="9.4" font-weight="800" fill="${C.fg}">B(0V)</text>
        <line x1="48" y1="74" x2="96" y2="74" stroke="${C.fg}" stroke-width="2"/>
        <line x1="96" y1="58" x2="96" y2="90" stroke="${C.blue}" stroke-width="2.8"/>
        <line x1="110" y1="58" x2="110" y2="90" stroke="${C.blue}" stroke-width="2.8"/>
        <line x1="110" y1="74" x2="210" y2="74" stroke="${C.violet}" stroke-width="2.3"/>
        <line x1="210" y1="58" x2="210" y2="90" stroke="${C.blue}" stroke-width="2.8"/>
        <line x1="224" y1="58" x2="224" y2="90" stroke="${C.blue}" stroke-width="2.8"/>
        <line x1="224" y1="74" x2="282" y2="74" stroke="${C.fg}" stroke-width="2"/>
        <text x="86" y="49" font-size="9.5" font-weight="700" fill="${C.blue}">C₁=2μF</text>
        <text x="200" y="49" font-size="9.5" font-weight="700" fill="${C.blue}">C₂=4μF</text>
        <rect x="104" y="53" width="112" height="42" rx="6" fill="none" stroke="${C.violet}" stroke-dasharray="4,3"/>
        <circle cx="164" cy="74" r="4.5" fill="${C.violet}"/><text x="150" y="67" font-size="10" font-weight="800" fill="${C.violet}">M</text>
        <line x1="48" y1="196" x2="86" y2="196" stroke="${C.fg}" stroke-width="2"/>
        <rect x="86" y="187" width="52" height="18" rx="3" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/>
        <line x1="138" y1="196" x2="190" y2="196" stroke="${C.fg}" stroke-width="2"/>
        <rect x="190" y="187" width="52" height="18" rx="3" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/>
        <line x1="242" y1="196" x2="282" y2="196" stroke="${C.fg}" stroke-width="2"/>
        <text x="112" y="219" font-size="9.4" font-weight="700" fill="${C.amber}" text-anchor="middle">R₁=10Ω</text>
        <text x="216" y="219" font-size="9.4" font-weight="700" fill="${C.amber}" text-anchor="middle">R₂=20Ω</text>
        <circle cx="164" cy="196" r="4.5" fill="${C.amber}"/><text x="150" y="214" font-size="10" font-weight="800" fill="${C.amber}">N</text>
        <line x1="164" y1="74" x2="164" y2="118" stroke="${C.fg}" stroke-width="2"/>
        <line x1="164" y1="154" x2="164" y2="196" stroke="${C.fg}" stroke-width="2"/>
        <circle cx="164" cy="118" r="2.6" fill="${C.card}" stroke="${C.fg}" stroke-width="1.4"/>
        <circle cx="164" cy="154" r="2.6" fill="${C.card}" stroke="${C.fg}" stroke-width="1.4"/>
        <line x1="164" y1="152" x2="${closed ? 164 : 182}" y2="120" stroke="${closed ? C.green : C.red}" stroke-width="2.6"/>
        <text x="178" y="142" font-size="10" font-weight="800" fill="${closed ? C.green : C.red}">K</text>`;
      if (closed && st > 1) svg += arrow(164, 178, 164, 96, 'G', 2.2);
      svg += `<rect x="322" y="42" width="182" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="334" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Kiểm toán Đảo điện tích M</text>
        <text x="334" y="80" font-size="9.5" fill="${C.amber}">Bộ chia áp: V(N) = 16.0 V</text>`;
      if (st > 0) svg += `<text x="334" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① K mở: −32 + 32 = 0 μC</text>`;
      if (st > 1) svg += `<text x="334" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② K đóng: V(M) = V(N) = 16 V</text>`;
      if (st > 2) svg += `<text x="334" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ q'₁M = −16, q'₂M = +64 μC</text>`;
      if (st === 4) svg += ansBadge(334, 188, 158, '|Δq| = 48 μC (N → M)');
      const banners = [
        'Gạt thanh trượt đóng/mở khóa K để quan sát đảo dẫn điện cô lập M (khung nét đứt tím) nối thông với N.',
        'Khi K mở: hai tụ nối tiếp tích q₀ = 32 μC nhưng hai bản gắn vào M trái dấu nên Q(M)(trước) = 0!',
        'Khi K đóng: nhánh R₁–R₂ ấn định điện thế nút N và M ở mức 24 × 20 / 30 = 16 V.',
        'Tổng đại số điện tích mới trên hai bản nối vào M là Q(M)(sau) = −16 + 64 = +48 μC.',
        'Bảo toàn điện tích chốt điện lượng chạy từ N qua K lên M là |Δq| = 48 μC!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tổng điện tích cụm nút M đổi từ <code>0 μC</code> lên <code>+48 μC</code> ⇒ Điện lượng qua khóa <code>K</code> bằng <code>48 μC</code>.`
        : `<b>Trạng thái (${closed ? 'K ĐÓNG' : 'K MỞ'}):</b> Điện thế nút M đang ở mức <code>${vm} V</code>; hãy chú ý dấu trái nhau của hai bản tụ gắn với M!`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('303-4', 'Mô Hình Nhiệt Lượng Tỏa Ra Trên Điện Trở Khi Đảo Cực Nguồn Nạp Tụ', [
    '🖼️ <b>Bước 0/4:</b> Tụ <code>C = 15 μF</code> đã nạp đầy ở chốt <code>(1)</code> tới <code>E = 20 V</code>, sau đó gạt cầu dao sang chốt <code>(2)</code> đảo ngược cực nguồn qua <code>R = 40 Ω</code>.',
    '👣 <b>Bước 1/4:</b> Năng lượng tĩnh điện trong tụ đầu và cuối đều là <code>½CE² = 3 mJ</code> nên độ biến thiên <code>ΔW<sub>C</sub> = 0</code>!',
    '🔎 <b>Bước 2/4:</b> Bản tụ đổi từ <code>−CE</code> sang <code>+CE</code> nên điện lượng chảy qua nguồn theo chiều lực lạ là <code>Δq = 2CE</code>.',
    '📐 <b>Bước 3/4:</b> Nguồn thực hiện công <code>A<sub>nguồn</sub> = E·(2CE) = 2CE²</code>; toàn bộ công này tiêu tán thành nhiệt trên <code>R</code>.',
    '🎯 <b>Bước 4/4:</b> Khi đường cong quá độ nạp ngược trên đồ thị tiến tới tiệm cận <code>+20 V</code>, bảo toàn năng lượng <code>Q = A<sub>nguồn</sub> = 2CE² = 2 × 15×10⁻⁶ × 20²</code> chốt nhiệt lượng <b>12 mJ</b>!'
  ], {
    header: 'CĐ 303 · Bài 4 — Quá Trình Quá Độ Đảo Cực Nguồn E = 20 V Qua Mạch R–C (C = 15 μF)',
    sliderLabel: 'Thời gian chuẩn hóa t/τ',
    min: 0.0, max: 5.0, step: 0.2, init: 0.8, stage4Val: 5.0,
    fmtVal: (tt) => `${tt.toFixed(1)} τ`,
    render: (st, tt) => {
      const uc = 20 * (1 - 2 * Math.exp(-tt));
      let curve = '';
      for (let z = 0; z < 5.05; z += 0.2) {
        const uz = 20 * (1 - 2 * Math.exp(-z));
        const px = 192 + z * 24;
        const py = 136 - uz * 2.8;
        curve += (curve ? ' L ' : 'M ') + `${px.toFixed(1)} ${py.toFixed(1)}`;
      }
      const cx = 192 + tt * 24;
      const cy = 136 - uc * 2.8;
      let svg = `<rect x="18" y="46" width="152" height="180" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="26" y="62" font-size="9.4" font-weight="700" fill="${C.fg}">Cầu Dao Đảo Cực K (1↔2)</text>
        <polyline points="68,88 34,88 34,132" fill="none" stroke="${C.fg}" stroke-width="1.9"/>
        <line x1="25" y1="132" x2="43" y2="132" stroke="${C.red}" stroke-width="2.3"/>
        <line x1="29" y1="143" x2="39" y2="143" stroke="${C.fg}" stroke-width="3.6"/>
        <text x="24" y="126" font-size="9.1" font-weight="800" fill="${C.red}">+</text>
        <text x="24" y="154" font-size="9.1" font-weight="800" fill="${C.fg}">−</text>
        <polyline points="34,143 34,196 68,196" fill="none" stroke="${C.fg}" stroke-width="1.9"/>
        <polyline points="46,88 46,164 68,164" fill="none" stroke="${C.red}" stroke-width="1.3" stroke-dasharray="2.5,2"/>
        <polyline points="54,196 54,120 68,120" fill="none" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="2.5,2"/>
        <text x="24" y="216" font-size="9.2" font-weight="700" fill="${C.red}">E = 20 V</text>
        <circle cx="68" cy="88" r="2.6" fill="${C.green}"/>
        <circle cx="68" cy="120" r="2.4" fill="${C.muted}"/>
        <circle cx="68" cy="164" r="2.4" fill="${C.muted}"/>
        <circle cx="68" cy="196" r="2.6" fill="${C.green}"/>
        <text x="72" y="83" font-size="9.0" font-weight="800" fill="${C.green}">(2)</text>
        <text x="72" y="124" font-size="9.0" font-weight="700" fill="${C.muted}">(1)</text>
        <text x="72" y="162" font-size="9.0" font-weight="700" fill="${C.muted}">(1')</text>
        <text x="72" y="210" font-size="9.0" font-weight="800" fill="${C.green}">(2')</text>
        <circle cx="94" cy="102" r="2.6" fill="${C.fg}"/>
        <circle cx="94" cy="182" r="2.6" fill="${C.fg}"/>
        <line x1="94" y1="102" x2="68" y2="120" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="2,2"/>
        <line x1="94" y1="182" x2="68" y2="164" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="2,2"/>
        <line x1="94" y1="102" x2="68" y2="88" stroke="${C.green}" stroke-width="2.4"/>
        <line x1="94" y1="182" x2="68" y2="196" stroke="${C.green}" stroke-width="2.4"/>
        <line x1="81" y1="95" x2="81" y2="189" stroke="${C.violet}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <text x="85" y="146" font-size="9.3" font-weight="800" fill="${C.violet}">K</text>
        <line x1="94" y1="102" x2="106" y2="102" stroke="${C.fg}" stroke-width="1.9"/>
        <rect x="106" y="95" width="32" height="14" rx="2.5" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/>
        <text x="122" y="89" font-size="9.1" font-weight="700" fill="${C.amber}" text-anchor="middle">R=40Ω</text>
        <polyline points="138,102 150,102 150,136" fill="none" stroke="${C.fg}" stroke-width="1.9"/>
        <line x1="138" y1="136" x2="162" y2="136" stroke="${C.blue}" stroke-width="2.8"/>
        <line x1="138" y1="148" x2="162" y2="148" stroke="${C.blue}" stroke-width="2.8"/>
        <polyline points="150,148 150,182 94,182" fill="none" stroke="${C.fg}" stroke-width="1.9"/>
        <text x="124" y="170" font-size="9.1" font-weight="700" fill="${C.blue}" text-anchor="middle">C=15μF</text>`;
      svg += `${arrow(192, 206, 192, 56, 'B', 1.5)}${arrow(192, 136, 320, 136, 'B', 1.5)}
        <text x="176" y="64" font-size="9.4" font-weight="700" fill="${C.fg}">u(C)</text>
        <text x="308" y="150" font-size="9.4" font-weight="700" fill="${C.fg}">t/τ</text>
        <line x1="192" y1="80" x2="312" y2="80" stroke="${C.green}" stroke-dasharray="3,3"/>
        <line x1="192" y1="192" x2="312" y2="192" stroke="${C.red}" stroke-dasharray="3,3"/>
        <path d="${curve}" fill="none" stroke="${C.blue}" stroke-width="2.3"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.2"/>`;
      svg += `<rect x="330" y="42" width="174" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="342" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Kiểm toán Năng lượng</text>
        <text x="342" y="80" font-size="9.4" fill="${C.blue}">u(C)(t) = ${uc.toFixed(1)} V</text>`;
      if (st > 0) svg += `<text x="342" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① ΔW(tụ) = 3 − 3 = 0 mJ</text>`;
      if (st > 1) svg += `<text x="342" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② Δq(nguồn) = +2·C·E</text>`;
      if (st > 2) svg += `<text x="342" y="142" font-size="9.4" font-weight="700" fill="${C.amber}">③ Q = A(nguồn) = 2·C·E²</text>`;
      if (st === 4) svg += ansBadge(342, 188, 150, 'Q = 12 mJ');
      const banners = [
        'Kéo thời gian chuẩn hóa t/τ để thấy điện áp trên tụ đảo từ −20 V qua 0 V lên +20 V!',
        'Năng lượng tụ trước và sau khi đảo đều bằng ½CE² = 3.0 mJ ⇒ ΔW(C) = 0.',
        'Nguồn phải bơm điện lượng Δq = CE − (−CE) = 2CE = 600 μC đi qua nguồn.',
        'Bảo toàn năng lượng: A(nguồn) = E·Δq = 2CE² chuyển hóa 100% thành nhiệt trên R.',
        'Chốt kết quả độc lập với R: Q = 2 × 15 μF × 400 V² = 12 mJ!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi quá trình quá độ tắt hẳn, <code>u<sub>C</sub> → +20 V</code>, tổng nhiệt tỏa ra trên <code>R</code> là <code>Q = 2CE² = 12 mJ</code>.`
        : `<b>Tại t = ${tt.toFixed(1)}τ:</b> Hiệu điện thế tức thời trên tụ là <code>u<sub>C</sub> = ${uc.toFixed(2)} V</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 304: GÓC LỆCH CỰC TIỂU LĂNG KÍNH & GIAO THOA KHE YOUNG (4 LABS)
     ======================================================================== */
  registerPrimary('phys_304_prism', [
    '🖼️ <b>Bước 0/4:</b> Tia sáng đơn sắc chiếu tới lăng kính tam giác đều <code>A = 60°</code>, chiết suất <code>n = √2</code> đặt trong không khí.',
    '👣 <b>Bước 1/4:</b> Khảo sát đồ thị góc lệch <code>D(i₁)</code>: đường cong chữ U đạt đáy cực tiểu duy nhất khi tia sáng đi <b>đối xứng</b> qua lăng kính!',
    '🔎 <b>Bước 2/4:</b> Điều kiện đối xứng <code>r₁ = r₂ = A / 2 = 30°</code> cho phép tính ngay góc tới từ định luật Snell.',
    '📐 <b>Bước 3/4:</b> Khi tia khúc xạ trong lòng lăng kính nằm ngang song song đáy trên hình vẽ, định luật Snell <code>sin i = √2 · sin 30° = √2 / 2</code> chốt góc tới đối xứng <code>i₁ = i₂ = 45°</code>.',
    '🎯 <b>Bước 4/4:</b> Điểm đáy thấp nhất trên đường cong chữ U của đồ thị <code>D(i₁)</code> xác nhận góc lệch cực tiểu qua lăng kính đều là <b>D<sub>min</sub> = 2×45° − 60° = 30°</b>!'
  ], {
    header: 'CĐ 304 · Bài 1 — Đường Đi Tia Sáng & Cực Tiểu Góc Lệch Qua Lăng Kính (A = 60°, n = √2)',
    sliderLabel: 'Góc tới mặt bên i₁',
    min: 24, max: 76, step: 1, init: 56, stage4Val: 45,
    fmtVal: (i1) => `${i1}°`,
    render: (st, i1) => {
      const n = Math.pow(2, 0.5);
      const r1 = (Math.asin(Math.sin((i1 * Math.PI) / 180) / n) * 180) / Math.PI;
      const r2 = 60 - r1;
      const s2 = n * Math.sin((r2 * Math.PI) / 180);
      const i2 = s2 < 1 ? (Math.asin(s2) * 180) / Math.PI : 90;
      const D = i1 + i2 - 60;
      let curve = '';
      for (let a = 24; a < 77; a += 2) {
        const rr1 = (Math.asin(Math.sin((a * Math.PI) / 180) / n) * 180) / Math.PI;
        const rr2 = 60 - rr1;
        const ii2 = (Math.asin(Math.min(0.999, n * Math.sin((rr2 * Math.PI) / 180))) * 180) / Math.PI;
        const dd = a + ii2 - 60;
        const gx = 332 + (a - 24) * 3.1;
        const gy = 178 - (dd - 25) * 3.2;
        curve += (curve ? ' L ' : 'M ') + `${gx.toFixed(1)} ${gy.toFixed(1)}`;
      }
      const slopeY = 148 + (r1 - r2) * 0.9;
      const ax = 166;
      const ay = 60;
      const lx = 86;
      const ly = 198.6;
      const rxP = 246;
      const ryP = 198.6;
      const tEntry = 0.47;
      const x1 = lx + (ax - lx) * tEntry;
      const y1 = ly + (ay - ly) * tEntry;
      const thIn = ((i1 - 30) * Math.PI) / 180;
      const thMid = ((r1 - 30) * Math.PI) / 180;
      const uxM = Math.cos(thMid);
      const uyM = -Math.sin(thMid);
      const dxR = rxP - ax;
      const dyR = ryP - ay;
      const detP = -dyR * uxM + dxR * uyM;
      const sRay = (-dyR * (ax - x1) + dxR * (ay - y1)) / detP;
      const x2 = x1 + sRay * uxM;
      const y2 = y1 + sRay * uyM;
      const thOut = ((30 - i2) * Math.PI) / 180;
      const lenIn = 82;
      const xIn0 = x1 - lenIn * Math.cos(thIn);
      const yIn0 = y1 + lenIn * Math.sin(thIn);
      const maxExt = Math.sin(thIn) > 0.05 ? Math.min(118, (y1 - 46) / Math.sin(thIn)) : 118;
      const xExt = x1 + maxExt * Math.cos(thIn);
      const yExt = y1 - maxExt * Math.sin(thIn);
      const lenOut = Math.min(82, (302 - x2) / Math.max(0.25, Math.cos(thOut)));
      const xOut = x2 + lenOut * Math.cos(thOut);
      const yOut = y2 - lenOut * Math.sin(thOut);
      const c30 = 0.866;
      const s30 = 0.5;
      const detVD = -Math.cos(thIn) * Math.sin(thOut) + Math.sin(thIn) * Math.cos(thOut);
      let devArc = '';
      if (Math.abs(detVD) > 0.04) {
        const sVD = (-(x2 - x1) * Math.sin(thOut) - (y2 - y1) * Math.cos(thOut)) / detVD;
        if (sVD > 4 && sVD < maxExt - 6) {
          const vxD = x1 + sVD * Math.cos(thIn);
          const vyD = y1 - sVD * Math.sin(thIn);
          const rArc = 18;
          const ax1 = vxD + rArc * Math.cos(thIn);
          const ay1 = vyD - rArc * Math.sin(thIn);
          const ax2 = vxD + rArc * Math.cos(thOut);
          const ay2 = vyD - rArc * Math.sin(thOut);
          const thMidD = 0.5 * (thIn + thOut);
          devArc = `<line x1="${vxD.toFixed(1)}" y1="${vyD.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${C.green}" stroke-width="1.2" stroke-dasharray="2.5,2.5"/>
            <path d="M ${ax1.toFixed(1)} ${ay1.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="${C.violet}" stroke-width="1.6"/>
            <text x="${(vxD + (rArc + 8) * Math.cos(thMidD)).toFixed(1)}" y="${(vyD - (rArc + 8) * Math.sin(thMidD) + 3).toFixed(1)}" font-size="9.3" font-weight="800" fill="${C.violet}">D</text>`;
        }
      }
      let svg = `<polygon points="${ax},${ay} ${lx},${ly} ${rxP},${ryP}" fill="rgba(2,132,199,0.15)" stroke="${C.blue}" stroke-width="2.2"/>
        <path d="M ${(ax - 8).toFixed(1)} ${(ay + 13.9).toFixed(1)} A 16 16 0 0 0 ${(ax + 8).toFixed(1)} ${(ay + 13.9).toFixed(1)}" fill="none" stroke="${C.blue}" stroke-width="1.4"/>
        <text x="${ax + 13}" y="${ay + 10}" font-size="9.5" font-weight="700" fill="${C.blue}">A = 60°</text>
        <text x="${ax}" y="191" font-size="10" font-weight="700" fill="${C.blue}" text-anchor="middle">n = √2</text>
        <line x1="${(x1 - 26 * c30).toFixed(1)}" y1="${(y1 - 26 * s30).toFixed(1)}" x2="${(x1 + 22 * c30).toFixed(1)}" y2="${(y1 + 22 * s30).toFixed(1)}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${(x2 - 22 * c30).toFixed(1)}" y1="${(y2 + 22 * s30).toFixed(1)}" x2="${(x2 + 26 * c30).toFixed(1)}" y2="${(y2 - 26 * s30).toFixed(1)}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="${(x1 - 29 * c30 - 6).toFixed(1)}" y="${(y1 - 29 * s30).toFixed(1)}" font-size="9.0" fill="${C.muted}">n₁</text>
        <text x="${(x2 + 28 * c30 + 2).toFixed(1)}" y="${(y2 - 28 * s30).toFixed(1)}" font-size="9.0" fill="${C.muted}">n₂</text>
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${xExt.toFixed(1)}" y2="${yExt.toFixed(1)}" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="3,3"/>
        ${devArc}
        <line x1="${xIn0.toFixed(1)}" y1="${yIn0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${C.amber}" stroke-width="2.5"/>
        ${arrow(xIn0, yIn0, 0.45 * xIn0 + 0.55 * x1, 0.45 * yIn0 + 0.55 * y1, 'A', 2.2)}
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${C.red}" stroke-width="2.5"/>
        ${s2 < 1 ? arrow(x2, y2, xOut, yOut, 'G', 2.5) : ''}
        <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.6" fill="${C.amber}"/>
        <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.6" fill="${C.green}"/>
        <text x="22" y="47" font-size="9.4" font-weight="700" fill="${C.fg}">i₁=${i1}° · r₁=${r1.toFixed(1)}° · r₂=${r2.toFixed(1)}° · D=${D.toFixed(1)}°</text>`;
      svg += `<rect x="318" y="40" width="186" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="57" font-size="10" font-weight="700" fill="${C.fg}">Đường cong Góc lệch D(i₁)</text>
        <line x1="332" y1="176" x2="494" y2="176" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="332" y1="72" x2="332" y2="176" stroke="${C.muted}" stroke-width="1.2"/>
        <path d="${curve}" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <circle cx="${(332 + (i1 - 24) * 3.1).toFixed(1)}" cy="${(178 - (D - 25) * 3.2).toFixed(1)}" r="5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.2"/>`;
      if (st > 0) svg += `<text x="330" y="193" font-size="9.3" font-weight="700" fill="${C.violet}">① Đối xứng: r₁ = r₂ = A/2 = 30°</text>`;
      if (st > 1) svg += `<text x="330" y="208" font-size="9.3" font-weight="700" fill="${C.blue}">② Snell: sin i = √2·(1/2) ⇒ i=45°</text>`;
      if (st > 2) svg += `<text x="330" y="223" font-size="9.3" font-weight="700" fill="${C.amber}">③ Đáy cực tiểu: Dₘᵢₙ = 2i − A</text>`;
      if (st === 4) svg += ansBadge(340, 80, 146, 'Dₘᵢₙ = 30°');
      const banners = [
        'Kéo góc tới i₁ qua lại để tìm đáy thấp nhất của đường cong chữ U góc lệch D(i₁)!',
        'Theo tính thuận nghịch ánh sáng, cực tiểu Dₘᵢₙ đạt được khi tia trong lăng kính song song đáy (r₁ = r₂).',
        'Từ r₁ + r₂ = 60° suy ra r = 30°, áp dụng định luật Snell cho góc tới đối xứng i = 45°.',
        'Kiểm tra góc lệch tại vị trí đối xứng: Dₘᵢₙ = 2i − A.',
        'Chốt kết quả tại i₁ = i₂ = 45°: góc lệch cực tiểu bằng Dₘᵢₙ = 30°!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tia sáng đi đối xứng tại <code>i₁ = i₂ = 45°</code> (<code>r₁ = r₂ = 30°</code>), cho góc lệch cực tiểu <code>D<sub>min</sub> = 30°</code>.`
        : `<b>Thử góc tới i₁ = ${i1}°:</b> <code>r₁ = ${r1.toFixed(1)}°</code>, <code>r₂ = ${r2.toFixed(1)}°</code>, góc ló <code>i₂ = ${i2.toFixed(1)}°</code> ${Math.abs(r1 - r2) < 0.5 ? '(Đang đối xứng!)' : '(Chưa đối xứng)'}.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('304-2', 'Mô Hình Hệ Vân Giao Thoa Khe Young — Vân Sáng & Vân Tối Khác Phía', [
    '🖼️ <b>Bước 0/4:</b> Hai khe Young cách nhau <code>a = 1.0 mm</code>, màn cách <code>L = 2.0 m</code> chiếu sáng bởi bức xạ <code>λ = 0.60 μm</code>.',
    '👣 <b>Bước 1/4:</b> Quan sát bước lặp đều đặn giữa các vạch sáng trên màn giao thoa Young: khoảng vân chuẩn xác định từ <code>i = λL / a = (0.60 × 2.0) / 1.0 = 1.2 mm</code>.',
    '🔎 <b>Bước 2/4:</b> Đếm từ vân sáng trung tâm <code>O</code> lên nửa trên màn quan sát: vạch đánh dấu vân sáng bậc 3 nằm tại tọa độ dương <code>x<sub>s3</sub> = +3i = +3 × 1.2 = +3.6 mm</code>.',
    '📐 <b>Bước 3/4:</b> Vân tối thứ 4 ở phía đối diện ứng với bậc bán nguyên <code>−3.5i = −4.2 mm</code> (không phải <code>−4.5i</code>!).',
    '🎯 <b>Bước 4/4:</b> Thước đo kẹp giữa vạch sáng bậc 3 phía trên và vạch tối thứ 4 phía dưới tâm <code>O</code> trên màn chốt khoảng cách <b>Δx = 3.6 − (−4.2) = 7.8 mm</b>!'
  ], {
    header: 'CĐ 304 · Bài 2 — Định Vị Vân Sáng Bậc 3 & Vân Tối Thứ 4 Khác Phía Trên Màn Young',
    sliderLabel: 'Bước sóng thử λ',
    min: 0.45, max: 0.70, step: 0.05, init: 0.50, stage4Val: 0.60,
    fmtVal: (lam) => `${lam.toFixed(2)} μm`,
    render: (st, lam) => {
      const iv = (lam * 2.0) / 1.0;
      const cy = 136;
      const sc = 13.5 / iv;
      let wave = '';
      for (let py = 46; py < 228; py += 2) {
        const xm = (cy - py) / 13.5;
        const inten = Math.pow(Math.cos((Math.PI * xm) / iv), 2);
        const gx = 236 + 52 * inten;
        wave += (wave ? ' L ' : 'M ') + `${gx.toFixed(1)} ${py}`;
      }
      const ys3 = cy - 3 * iv * 13.5;
      const yt4 = cy + 3.5 * iv * 13.5;
      let svg = `<line x1="38" y1="98" x2="38" y2="174" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <line x1="46" y1="98" x2="46" y2="174" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <line x1="56" y1="48" x2="56" y2="110" stroke="${C.fg}" stroke-width="3.6"/>
        <line x1="56" y1="122" x2="56" y2="150" stroke="${C.fg}" stroke-width="3.6"/>
        <line x1="56" y1="162" x2="56" y2="224" stroke="${C.fg}" stroke-width="3.6"/>
        <line x1="50" y1="116" x2="62" y2="116" stroke="${C.amber}" stroke-width="1.8"/>
        <line x1="50" y1="156" x2="62" y2="156" stroke="${C.amber}" stroke-width="1.8"/>
        <text x="20" y="119" font-size="9.6" font-weight="800" fill="${C.blue}">S₁</text>
        <text x="20" y="159" font-size="9.6" font-weight="800" fill="${C.blue}">S₂</text>
        <line x1="236" y1="44" x2="236" y2="228" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="56" y1="136" x2="236" y2="136" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <circle cx="236" cy="136" r="3" fill="${C.fg}"/>
        <text x="228" y="132" font-size="9.8" font-weight="800" fill="${C.fg}" text-anchor="end">O</text>
        <path d="${wave}" fill="none" stroke="${C.amber}" stroke-width="2"/>
        <line x1="56" y1="116" x2="236" y2="${ys3.toFixed(1)}" stroke="${C.green}" stroke-width="1.4" stroke-dasharray="3,2"/>
        <line x1="56" y1="156" x2="236" y2="${yt4.toFixed(1)}" stroke="${C.violet}" stroke-width="1.4" stroke-dasharray="3,2"/>
        <circle cx="288" cy="${ys3.toFixed(1)}" r="4.5" fill="${C.green}"/>
        <circle cx="236" cy="${yt4.toFixed(1)}" r="4.5" fill="${C.violet}"/>
        <text x="72" y="58" font-size="9.5" font-weight="700" fill="${C.fg}">a = 1.0 mm, L = 2.0 m</text>`;
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Trục Tọa Độ Vân Màn</text>
        <text x="328" y="80" font-size="9.5" fill="${C.amber}">Khoảng vân thử i = ${iv.toFixed(2)} mm</text>`;
      if (st > 0) svg += `<text x="328" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① Với λ=0.60μm ⇒ i = 1.2 mm</text>`;
      if (st > 1) svg += `<text x="328" y="122" font-size="9.4" font-weight="700" fill="${C.green}">② Sáng bậc 3: x₁ = +3i = +3.6 mm</text>`;
      if (st > 2) svg += `<text x="328" y="142" font-size="9.4" font-weight="700" fill="${C.violet}">③ Tối thứ 4 âm: x₂ = −3.5i = −4.2</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'Δx = 6.5i = 7.8 mm');
      const banners = [
        'Kéo bước sóng λ để quan sát hệ đường cong cường độ cos² co dãn đối xứng qua vân trung tâm O.',
        'Với λ = 0.60 μm, khoảng vân cơ sở trên màn là i = 0.60 × 2.0 / 1.0 = 1.2 mm.',
        'Vân sáng bậc 3 nằm tại đỉnh cực đại +3i; vân tối thứ 4 bên đối diện nằm tại hõm cực tiểu −3.5i.',
        'Hai vân ở khác phía vân trung tâm nên khoảng cách hình học bằng tổng 3i + 3.5i = 6.5i.',
        'Chốt kết quả: Δx = 6.5 × 1.2 mm = 7.8 mm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>λ = 0.60 μm</code> (<code>i = 1.2 mm</code>), khoảng cách từ <code>+3i</code> đến <code>−3.5i</code> là <code>Δx = 7.8 mm</code>.`
        : `<b>Thăm dò λ = ${lam.toFixed(2)} μm:</b> Khoảng vân trên màn đang là <code>i = ${iv.toFixed(2)} mm</code> (vân tối 1 ở <code>±0.5i</code>, vân tối 4 ở <code>±3.5i</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('304-3', 'Mô Hình Dịch Hệ Vân Young Khi Chèn Bản Mặt Song Song Sau Khe S₁', [
    '🖼️ <b>Bước 0/4:</b> Chèn bản thủy tinh mỏng bề dày <code>e = 12 μm</code>, chiết suất <code>n = 1.50</code> ngay sau khe <code>S₁</code> (<code>a = 1.2 mm, L = 1.8 m</code>).',
    '👣 <b>Bước 1/4:</b> Bản thủy tinh làm chậm pha tia sáng từ <code>S₁</code>, tăng quang lộ nhánh trên thêm một lượng <code>Δδ = (n − 1)e</code>.',
    '🔎 <b>Bước 2/4:</b> Để hiệu quang lộ bằng <code>0</code>, vân trung tâm <code>O\'</code> phải dịch lên phía khe <code>S₁</code> rút ngắn đường hình học!',
    '📐 <b>Bước 3/4:</b> Cân bằng <code>(a·Δy)/L = (n − 1)e</code> cho công thức dịch vân hoàn toàn độc lập với bước sóng <code>λ</code>.',
    '🎯 <b>Bước 4/4:</b> Mũi tên dịch vân trên màn từ gốc <code>O</code> lên <code>O\'</code> về phía khe gắn bản mỏng <code>S₁</code> xác nhận độ dời <code>Δy = (n − 1)e·L / a = 0.5 × 12 μm × 1500</code> = <b>9 mm</b>!'
  ], {
    header: 'CĐ 304 · Bài 3 — Dịch Chuyển Vân Trung Tâm Do Bản Thủy Tinh (n = 1.50, e = 12 μm)',
    sliderLabel: 'Bề dày bản mỏng e',
    min: 0, max: 16, step: 1, init: 6, stage4Val: 12,
    fmtVal: (e) => `${e} μm`,
    render: (st, e) => {
      const dyMm = 0.5 * e * 1.5;
      const oShiftPx = dyMm * 6.5;
      const oY = 148 - oShiftPx;
      let svg = `<line x1="38" y1="98" x2="38" y2="198" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <line x1="47" y1="98" x2="47" y2="198" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <line x1="58" y1="48" x2="58" y2="107" stroke="${C.fg}" stroke-width="3.6"/>
        <line x1="58" y1="119" x2="58" y2="177" stroke="${C.fg}" stroke-width="3.6"/>
        <line x1="58" y1="189" x2="58" y2="230" stroke="${C.fg}" stroke-width="3.6"/>
        <line x1="51" y1="113" x2="64" y2="113" stroke="${C.blue}" stroke-width="1.8"/>
        <line x1="51" y1="183" x2="64" y2="183" stroke="${C.amber}" stroke-width="1.8"/>
        <rect x="64" y="101" width="${(6 + e * 0.7).toFixed(1)}" height="24" rx="2" fill="rgba(2,132,199,0.28)" stroke="${C.blue}" stroke-width="1.6"/>
        <text x="20" y="116" font-size="9.6" font-weight="800" fill="${C.blue}">S₁</text>
        <text x="20" y="186" font-size="9.6" font-weight="800" fill="${C.fg}">S₂</text>
        <text x="74" y="95" font-size="9.3" font-weight="700" fill="${C.blue}">Bản mỏng e=${e}μm</text>
        <line x1="264" y1="44" x2="264" y2="230" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="58" y1="148" x2="264" y2="148" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <circle cx="264" cy="148" r="3" fill="${C.muted}"/>
        <text x="257" y="160" font-size="9.5" font-weight="800" fill="${C.fg}" text-anchor="end">O</text>
        <line x1="${(64 + 6 + e * 0.7).toFixed(1)}" y1="113" x2="264" y2="${oY.toFixed(1)}" stroke="${C.blue}" stroke-width="1.8"/>
        <line x1="58" y1="183" x2="264" y2="${oY.toFixed(1)}" stroke="${C.amber}" stroke-width="1.8"/>
        <circle cx="264" cy="${oY.toFixed(1)}" r="5.5" fill="${C.green}"/>
        <text x="272" y="${(oY + 4).toFixed(1)}" font-size="9.8" font-weight="800" fill="${C.green}">${e === 0 ? "O' ≡ O" : "O' mới"}</text>`;
      if (e > 0) svg += arrow(250, 148, 250, oY + 3, 'G', 2.2);
      svg += `<rect x="318" y="42" width="186" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Bù Trừ Quang Lộ Fermat</text>
        <text x="330" y="80" font-size="9.4" fill="${C.blue}">Độ trễ bản: (n−1)e = ${(0.5 * e).toFixed(1)} μm</text>
        <text x="330" y="98" font-size="9.4" fill="${C.muted}">Tỉ số phóng đại L/a = 1500</text>`;
      if (st > 0) svg += `<text x="330" y="120" font-size="9.4" font-weight="700" fill="${C.violet}">① δ' = a·y/L − (n − 1)e = 0</text>`;
      if (st > 1) svg += `<text x="330" y="140" font-size="9.4" font-weight="700" fill="${C.green}">② Dịch về phía khe S₁ có bản!</text>`;
      if (st > 2) svg += `<text x="330" y="160" font-size="9.4" font-weight="700" fill="${C.amber}">③ Δy = (n − 1)e·L / a</text>`;
      if (st === 4) svg += ansBadge(330, 188, 162, 'Δy = 9 mm (về phía S₁)');
      const banners = [
        'Tăng dần bề dày e của bản thủy tinh đặt sau S₁: vân sáng trung tâm O\' trượt thẳng lên phía S₁!',
        'Bản thủy tinh chiết suất n = 1.50 làm tia S₁ chậm thêm quang lộ (n − 1)e = 0.5e.',
        'Tại O\' dịch lên phía S₁, đường đi hình học từ S₁ ngắn hơn từ S₂ đúng bằng (n − 1)e.',
        'Công thức Δy = (n − 1)eL/a hoàn toàn không chứa bước sóng λ!',
        'Với e = 12 μm và L/a = 1500: độ dịch hệ vân là Δy = 6 μm × 1500 = 9 mm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>e = 12 μm, n = 1.50</code>, quang lộ trễ <code>6 μm</code> kéo vân trung tâm dịch lên phía <code>S₁</code> đúng <code>Δy = 9 mm</code>.`
        : `<b>Thử bề dày e = ${e} μm:</b> Độ tăng quang lộ nhánh trên đang là <code>(n − 1)e = ${(0.5 * e).toFixed(1)} μm</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('304-4', 'Mô Hình Chồng Chập Các Bậc Quang Phổ Ánh Sáng Trắng Tại Điểm M', [
    '🖼️ <b>Bước 0/4:</b> Giao thoa ánh sáng trắng <code>[0.40; 0.76] μm</code> với <code>a = 1.0 mm, L = 2.0 m</code>; xét vạch dò trên màn tại <code>x<sub>M</sub> = 7.2 mm</code>.',
    '👣 <b>Bước 1/4:</b> Quang phổ bậc <code>k</code> trải dài từ mép tím <code>0.80k (mm)</code> đến mép đỏ <code>1.52k (mm)</code>, chồng lấn lên nhau khi <code>k</code> tăng.',
    '🔎 <b>Bước 2/4:</b> Điều kiện cho vân sáng tại <code>x<sub>M</sub> = 7.2 mm</code> là hiệu quang lộ <code>δ<sub>M</sub> = 3.6 μm = k·λ ⇒ λ = 3.6 / k (μm)</code>.',
    '📐 <b>Bước 3/4:</b> Chặn <code>0.40 ≤ 3.6 / k ≤ 0.76</code> cho <code>4.74 ≤ k ≤ 9.0</code> (lấy cả biên tím <code>k = 9, λ = 0.40 μm</code>!).',
    '🎯 <b>Bước 4/4:</b> Đếm trên đường gióng thẳng đứng tại <code>x<sub>M</sub> = 7.2 mm</code> cắt qua các dải phổ cầu vồng bậc <code>k</code> thấy đúng <b>5 bức xạ đơn sắc</b> (<code>k = 5, 6, 7, 8, 9</code>) cho vân sáng!'
  ], {
    header: 'CĐ 304 · Bài 4 — Bản Đồ Phổ Giao Thoa Ánh Sáng Trắng Bậc k = 1..10 Trên Màn',
    sliderLabel: 'Tọa độ điểm dò x',
    min: 2.0, max: 9.0, step: 0.2, init: 4.4, stage4Val: 7.2,
    fmtVal: (x) => `${x.toFixed(1)} mm`,
    render: (st, x) => {
      const sx = (mm) => 46 + mm * 18.5;
      const px = sx(x);
      let svg = `<line x1="46" y1="214" x2="306" y2="214" stroke="${C.fg}" stroke-width="1.6"/>
        <line x1="46" y1="211" x2="46" y2="217" stroke="${C.fg}" stroke-width="1.4"/>
        <line x1="${sx(2).toFixed(1)}" y1="211" x2="${sx(2).toFixed(1)}" y2="217" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(4).toFixed(1)}" y1="211" x2="${sx(4).toFixed(1)}" y2="217" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(6).toFixed(1)}" y1="211" x2="${sx(6).toFixed(1)}" y2="217" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(7.2).toFixed(1)}" y1="210" x2="${sx(7.2).toFixed(1)}" y2="218" stroke="${C.blue}" stroke-width="1.6"/>
        <line x1="${sx(10).toFixed(1)}" y1="211" x2="${sx(10).toFixed(1)}" y2="217" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(12).toFixed(1)}" y1="211" x2="${sx(12).toFixed(1)}" y2="217" stroke="${C.muted}" stroke-width="1.2"/>
        <text x="44" y="229" font-size="9.2" fill="${C.muted}">0</text>
        <text x="${sx(4) - 4}" y="229" font-size="9.2" fill="${C.muted}">4</text>
        <text x="${sx(7.2) - 8}" y="229" font-size="9.2" font-weight="700" fill="${C.blue}">7.2</text>
        <text x="${sx(12) - 6}" y="229" font-size="9.2" fill="${C.muted}">12 mm</text>`;
      let hits = 0;
      for (let k = 1; k < 11; k++) {
        const x1 = sx(0.8 * k);
        const x2 = Math.min(304, sx(1.52 * k));
        const yRow = 42 + (k - 1) * 16.5;
        const hit = !(x < 0.8 * k - 1e-6) && !(x > 1.52 * k + 1e-6);
        if (hit) hits++;
        svg += `<rect x="${x1.toFixed(1)}" y="${yRow.toFixed(1)}" width="${Math.max(3, x2 - x1).toFixed(1)}" height="11" rx="3" fill="${hit ? 'rgba(5,150,105,0.32)' : 'rgba(124,58,237,0.16)'}" stroke="${hit ? C.green : C.violet}" stroke-width="${hit ? 1.8 : 1}"/>
          <text x="20" y="${(yRow + 9).toFixed(1)}" font-size="9.2" font-weight="700" fill="${hit ? C.green : C.muted}">k=${k}</text>`;
        if (hit) {
          svg += `<circle cx="${px.toFixed(1)}" cy="${(yRow + 5.5).toFixed(1)}" r="2.8" fill="${C.green}" stroke="${C.fg}" stroke-width="0.9"/>`;
        }
      }
      svg += `<line x1="${px.toFixed(1)}" y1="38" x2="${px.toFixed(1)}" y2="214" stroke="${C.red}" stroke-width="2" stroke-dasharray="4,2"/>
        <circle cx="${px.toFixed(1)}" cy="214" r="3.5" fill="${C.red}"/>
        <rect x="318" y="42" width="186" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Máy Quét Phổ Tại Điểm Dò</text>
        <text x="330" y="80" font-size="9.5" fill="${C.red}">Vạch dò: x = ${x.toFixed(1)} mm</text>
        <text x="330" y="98" font-size="9.5" fill="${C.blue}">Hiệu đường đi δ = ${(0.5 * x).toFixed(2)} μm</text>`;
      if (st > 0) svg += `<text x="330" y="120" font-size="9.4" font-weight="700" fill="${C.violet}">① Tại x(M)=7.2mm ⇒ λ = 3.6/k</text>`;
      if (st > 1) svg += `<text x="330" y="140" font-size="9.4" font-weight="700" fill="${C.blue}">② Chặn: 4.74 ≤ k ≤ 9.00</text>`;
      if (st > 2) svg += `<text x="330" y="160" font-size="9.4" font-weight="700" fill="${C.green}">③ k ∈ {5, 6, 7, 8, 9}</text>`;
      if (st === 4) svg += ansBadge(330, 188, 162, '5 bức xạ cho vân sáng');
      const banners = [
        'Kéo đường dò đỏ dọc theo màn để đếm trực quan có bao nhiêu dải quang phổ bậc k bị cắt qua!',
        'Quang phổ bậc k trải trên đoạn [0.80k; 1.52k] mm; càng xa tâm càng nhiều bậc đè lên nhau.',
        'Tại x(M) = 7.2 mm, hiệu đường đi cố định là δ(M) = 3.6 μm nên bước sóng vân sáng là λ = 3.6 / k.',
        'Bất đẳng thức đoạn đóng [0.40; 0.76] μm chọn đúng các bậc nguyên từ k = 5 tới k = 9.',
        'Đường dò x(M) = 7.2 mm cắt đúng 5 dải phổ (k = 5, 6, 7, 8, 9) ⇒ 5 bức xạ đơn sắc!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại <code>x<sub>M</sub> = 7.2 mm</code>, có đúng <code>5</code> bậc quang phổ phủ qua ứng với <code>5</code> bức xạ đơn sắc cho vân sáng.`
        : `<b>Đang đặt vạch dò x = ${x.toFixed(1)} mm:</b> Vạch dò đang cắt qua <code>${hits}</code> dải quang phổ bậc nguyên.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 305: CON LẮC LÒ XO THẲNG ĐỨNG & SÓNG DỪNG TRÊN DÂY (4 LABS)
     ======================================================================== */
  registerPrimary('phys_305_shm', [
    '🖼️ <b>Bước 0/4:</b> Con lắc lò xo thẳng đứng <code>k = 40 N/m, m = 0.40 kg</code> dao động với biên độ <code>A = 26 cm</code> (<code>g = 10 m/s²</code>).',
    '👣 <b>Bước 1/4:</b> Tại vị trí cân bằng <code>O (x = 0)</code>, lò xo đã dãn tĩnh <code>Δl₀ = mg/k = 10 cm</code>; tần số góc <code>ω = √(40/0.4) = 10 rad/s</code>.',
    '🔎 <b>Bước 2/4:</b> Vị trí lò xo <b>không biến dạng</b> nằm phía trên VTCB tại li độ <code>x = −Δl₀ = −10 cm</code> (ranh giới giữa miền nén và miền dãn)!',
    '📐 <b>Bước 3/4:</b> Áp dụng hệ thức elip pha độc lập thời gian <code>v = ω·√(A² − x²)</code> với bộ ba Pythagore <code>10 – 24 – 26 cm</code>.',
    '🎯 <b>Bước 4/4:</b> Khi quả nặng đi qua vạch ngang chiều dài tự nhiên <code>x = −10 cm</code> trên elip pha, hệ thức <code>v = ω√(A² − x²)</code> chốt tốc độ <b>v = 240 cm/s = 2.4 m/s</b>!'
  ], {
    header: 'CĐ 305 · Bài 1 — Con Lắc Lò Xo Thẳng Đứng: Vị Trí Tự Nhiên (x = −10 cm) vs VTCB (x = 0)',
    sliderLabel: 'Pha dao động φ',
    min: 0, max: 360, step: 5, init: 35, stage4Val: 113,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const xCm = st === 4 ? -10 : 26 * Math.cos(rad);
      const vMs = 0.1 * Math.pow(Math.max(0, 676 - xCm * xCm), 0.5);
      const yO = 144;
      const yNat = yO - 20;
      const yMass = yO + xCm * 2.0;
      const isComp = yMass < yNat;
      let svg = `<rect x="44" y="38" width="96" height="8" fill="url(#hatchGnd)"/>
        <line x1="44" y1="46" x2="140" y2="46" stroke="${C.fg}" stroke-width="2"/>
        <circle cx="92" cy="46" r="2.8" fill="${C.fg}"/>
        <line x1="32" y1="${yNat}" x2="220" y2="${yNat}" stroke="${C.red}" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="150" y="${yNat - 4}" font-size="9.4" font-weight="700" fill="${C.red}">Tự nhiên (x=−10cm)</text>
        <line x1="32" y1="${yO}" x2="220" y2="${yO}" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3,3"/>
        <text x="150" y="${yO + 12}" font-size="9.4" font-weight="700" fill="${C.blue}">VTCB O (x=0)</text>
        <path d="${springPath(92, 46, 92, yMass - 12, 8, 12)}" fill="none" stroke="${isComp ? C.red : C.green}" stroke-width="2.2"/>
        <rect x="74" y="${(yMass - 12).toFixed(1)}" width="36" height="24" rx="5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.5"/>
        <text x="92" y="${(yMass + 4).toFixed(1)}" font-size="9.6" font-weight="800" fill="#111827" text-anchor="middle">m</text>`;
      svg += `<rect x="254" y="42" width="250" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="266" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Elip Pha (x, v) &amp; Trạng Thái Lò Xo</text>
        <ellipse cx="334" cy="140" rx="56" ry="42" fill="none" stroke="${C.blue}" stroke-width="1.6"/>
        <line x1="270" y1="140" x2="398" y2="140" stroke="${C.muted}" stroke-width="1"/>
        <line x1="334" y1="90" x2="334" y2="190" stroke="${C.muted}" stroke-width="1"/>
        <line x1="${(334 - (10 / 26) * 56).toFixed(1)}" y1="92" x2="${(334 - (10 / 26) * 56).toFixed(1)}" y2="188" stroke="${C.red}" stroke-dasharray="3,2"/>
        <circle cx="${(334 + (xCm / 26) * 56).toFixed(1)}" cy="${(140 - (vMs / 2.6) * 42).toFixed(1)}" r="5" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="404" y="88" font-size="9.4" fill="${C.fg}">x = ${xCm.toFixed(1)} cm</text>
        <text x="404" y="106" font-size="9.4" font-weight="700" fill="${isComp ? C.red : C.green}">${isComp ? 'Đang NÉN' : 'Đang DÃN'}</text>`;
      if (st > 0) svg += `<text x="404" y="128" font-size="9.3" font-weight="700" fill="${C.violet}">ω = 10 rad/s</text>`;
      if (st > 1) svg += `<text x="404" y="146" font-size="9.3" font-weight="700" fill="${C.red}">|xₜₙ| = 10 cm</text>`;
      if (st > 2) svg += `<text x="404" y="164" font-size="9.3" font-weight="700" fill="${C.blue}">√(26²−10²)=24</text>`;
      if (st === 4) svg += ansBadge(274, 194, 210, 'v = 2.4 m/s (tại x = −10 cm)');
      const banners = [
        'Kéo pha φ để thấy lò xo đổi màu xanh (Dãn) ↔ đỏ (Nén) khi vật vượt qua vạch Tự nhiên x = −10 cm!',
        'Tần số góc ω = √(40 / 0.40) = 10 rad/s; độ dãn tĩnh tại VTCB là Δl₀ = 0.40×10 / 40 = 10 cm.',
        'Lò xo không biến dạng tại li độ |x| = Δl₀ = 10 cm chứ không phải tại VTCB x = 0!',
        'Tam giác vuông Pythagore: √(A² − Δl₀²) = √(26² − 10²) = 24 cm = 0.24 m.',
        'Nhân ω = 10 rad/s chốt tốc độ tại vị trí lò xo tự nhiên: v = 2.4 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ngay khi đi qua vạch tự nhiên <code>x = −10 cm</code>, tốc độ của vật là <code>v = 10 × 0.24 = 2.4 m/s</code>.`
        : `<b>Tại pha φ = ${deg}°:</b> Li độ <code>x = ${xCm.toFixed(1)} cm</code>, lò xo đang <b>${isComp ? 'bị nén' : 'bị dãn'}</b> (<code>F<sub>đh</sub> = 0</code> chỉ tại <code>x = −10 cm</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('305-2', 'Mô Hình Điều Kiện Không Tách Rời Giữa Vật m Và Đĩa Lò Xo M', [
    '🖼️ <b>Bước 0/4:</b> Vật <code>m = 0.5 kg</code> đặt tự do trên đĩa <code>M = 1.0 kg</code> gắn đầu trên lò xo thẳng đứng <code>k = 150 N/m</code>.',
    '👣 <b>Bước 1/4:</b> Phản lực tiếp xúc <code>N = m(g − a<sub>xuống</sub>)</code> nhỏ nhất tại biên trên cùng nơi gia tốc hướng xuống đạt cực đại <code>ω²A</code>.',
    '🔎 <b>Bước 2/4:</b> Tần số góc của hệ gắn liền hai vật là <code>ω² = k / (M + m) = 150 / 1.5 = 100 (rad/s)²</code>.',
    '📐 <b>Bước 3/4:</b> Điều kiện không tách rời <code>N<sub>min</sub> ≥ 0 ⇔ ω²A ≤ g</code> (biên trên không vượt quá vị trí lò xo tự nhiên!).',
    '🎯 <b>Bước 4/4:</b> Ngay tại ngưỡng mũi tên phản lực tiếp xúc <code>N<sub>min</sub></code> ở biên trên chạm <code>0 N</code> mà vật chưa rời đĩa, biên độ cực đại chốt tại <b>A<sub>max</sub> = (M + m)g / k = 10 cm</b>!'
  ], {
    header: 'CĐ 305 · Bài 2 — Giới Hạn Phản Lực N ≥ 0 Ở Biên Trên Hệ Hai Vật (M = 1 kg, m = 0.5 kg)',
    sliderLabel: 'Biên độ thử A',
    min: 4, max: 16, step: 1, init: 6, stage4Val: 10,
    fmtVal: (A) => `${A} cm`,
    render: (st, A) => {
      const aMax = 100 * (A / 100);
      const nMin = Math.max(0, 0.5 * (10 - aMax));
      const detach = A > 10;
      const yTop = 148 - A * 4.5;
      const gap = detach ? (A - 10) * 2.5 : 0;
      let svg = `<rect x="66" y="214" width="120" height="10" fill="url(#hatchGnd)"/>
        <line x1="66" y1="214" x2="186" y2="214" stroke="${C.fg}" stroke-width="2"/>
        <line x1="90" y1="214" x2="82" y2="223" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="126" y1="214" x2="118" y2="223" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="162" y1="214" x2="154" y2="223" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="30" y1="68" x2="30" y2="204" stroke="${C.muted}" stroke-width="1.4"/>
        <line x1="26" y1="103" x2="34" y2="103" stroke="${C.red}" stroke-width="1.6"/>
        <line x1="26" y1="148" x2="34" y2="148" stroke="${C.blue}" stroke-width="1.6"/>
        <line x1="26" y1="193" x2="34" y2="193" stroke="${C.muted}" stroke-width="1.4"/>
        <circle cx="30" cy="${yTop.toFixed(1)}" r="3.2" fill="${detach ? C.red : C.amber}"/>
        <line x1="32" y1="103" x2="244" y2="103" stroke="${C.red}" stroke-dasharray="4,3"/>
        <text x="168" y="98" font-size="9.3" font-weight="700" fill="${C.red}">Ngưỡng a = g</text>
        <line x1="32" y1="148" x2="244" y2="148" stroke="${C.blue}" stroke-dasharray="3,3"/>
        <text x="168" y="160" font-size="9.3" font-weight="700" fill="${C.blue}">VTCB chung</text>
        <path d="${springPath(126, 214, 126, yTop + 10, 7, 12)}" fill="none" stroke="${C.blue}" stroke-width="2.2"/>
        <rect x="92" y="${yTop.toFixed(1)}" width="68" height="10" rx="3" fill="${C.blue}" stroke="${C.fg}"/>
        <text x="87" y="${(yTop + 8).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.blue}" text-anchor="end">M = 1.0 kg</text>
        <rect x="104" y="${(yTop - 22 - gap).toFixed(1)}" width="44" height="22" rx="4" fill="${detach ? C.red : C.amber}" stroke="${C.fg}"/>
        <text x="126" y="${(yTop - 8 - gap).toFixed(1)}" font-size="9.4" font-weight="800" fill="#111827" text-anchor="middle">m</text>`;
      if (nMin > 0.05) svg += arrow(126, yTop - 2, 126, yTop - 16 - nMin * 4, 'G', 2.2);
      svg += `<rect x="256" y="42" width="248" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="268" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Kiểm tra Phản lực N Ở Biên Trên</text>
        <text x="268" y="82" font-size="9.5" fill="${C.fg}">Gia tốc đỉnh aₘₐₓ = ω²A = ${aMax.toFixed(1)} m/s²</text>
        <text x="268" y="100" font-size="9.5" font-weight="700" fill="${detach ? C.red : C.green}">${detach ? '⚠️ VẬT BỊ TUNG RỜI KHỎI ĐĨA!' : `✓ Phản lực Nₘᵢₙ = ${nMin.toFixed(2)} N ≥ 0`}</text>`;
      if (st > 0) svg += `<text x="268" y="124" font-size="9.4" font-weight="700" fill="${C.violet}">① m·g − N = m·ω²x ⇒ Nₘᵢₙ ở +A</text>`;
      if (st > 1) svg += `<text x="268" y="144" font-size="9.4" font-weight="700" fill="${C.blue}">② ω² = 150 / (1.0 + 0.5) = 100</text>`;
      if (st > 2) svg += `<text x="268" y="164" font-size="9.4" font-weight="700" fill="${C.amber}">③ A ≤ g / ω² = (M + m)g / k</text>`;
      if (st === 4) svg += ansBadge(268, 188, 220, 'Aₘₐₓ = 10 cm (Nₘᵢₙ = 0 N)');
      const banners = [
        'Tăng dần biên độ thử A để quan sát thời điểm phản lực Nₘᵢₙ giảm tới 0 và vật m tách khỏi đĩa!',
        'Ở biên trên cùng, đĩa chuyển động chậm dần rồi đổi chiều đi xuống với gia tốc hướng xuống ω²A.',
        'Đĩa không thể kéo vật m rơi nhanh hơn g nên điều kiện bám dính suốt chu kỳ là ω²A ≤ g.',
        'Tính cho toàn hệ gắn liền (M + m = 1.5 kg): Aₘₐₓ = 1.5 × 10 / 150 = 0.10 m.',
        'Chốt biên độ cực đại không tách vật: Aₘₐₓ = 10 cm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Biên độ giới hạn để vật <code>m</code> không tách rời đĩa <code>M</code> là <code>A<sub>max</sub> = 10 cm</code>.`
        : `<b>Thử biên độ A = ${A} cm:</b> Gia tốc hướng xuống ở biên trên là <code>${aMax.toFixed(1)} m/s²</code> (${detach ? 'vượt quá g ⇒ tách rời!' : 'nhỏ hơn g ⇒ còn bám khít'}).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('305-3', 'Mô Hình Họa Âm Lẻ Sóng Dừng Trên Dây Một Đầu Cố Định – Một Đầu Tự Do', [
    '🖼️ <b>Bước 0/4:</b> Dây dài <code>L = 1.5 m</code> một đầu ngàm cố định (Nút), một đầu vòng nhẫn tự do (Bụng) cộng hưởng liên tiếp ở <code>45 Hz</code> và <code>75 Hz</code>.',
    '👣 <b>Bước 1/4:</b> Điều kiện biên 1 Nút – 1 Bụng đòi hỏi <code>L = (2k − 1)·λ/4</code> nên dây chỉ có các <b>họa âm bậc lẻ</b> <code>f₀, 3f₀, 5f₀...</code>',
    '🔎 <b>Bước 2/4:</b> Hiệu hai tần số cộng hưởng liên tiếp bằng <code>2f₀</code> (không phải <code>1f₀</code>!): <code>2f₀ = 75 − 45 = 30 Hz ⇒ f₀ = 15 Hz</code>.',
    '📐 <b>Bước 3/4:</b> Quan sát hình ảnh bó sóng dừng giữa đầu ngàm Nút và đầu vòng nhẫn Bụng: <code>45 Hz = 3f₀</code> chứa <code>3·(λ/4)</code> và <code>75 Hz = 5f₀</code> chứa <code>5·(λ/4)</code> dọc chiều dài dây.',
    '🎯 <b>Bước 4/4:</b> Từ họa âm cơ bản <code>f₀ = 15 Hz</code> ứng với <code>λ₀ = 4L = 6.0 m</code> trên sơ đồ sóng dừng một đầu tự do, tốc độ truyền sóng chốt tại <b>v = 4·L·f₀ = 90 m/s</b>!'
  ], {
    header: 'CĐ 305 · Bài 3 — Sóng Dừng Một Đầu Tự Do (L = 1.5 m, Hai Họa Âm Liên Tiếp 45 Hz & 75 Hz)',
    sliderLabel: 'Bậc lẻ (2k − 1)',
    min: 1, max: 7, step: 2, init: 3, stage4Val: 5,
    fmtVal: (m) => `Bậc ${m}`,
    render: (st, m) => {
      let topEnv = '';
      let botEnv = '';
      const x0 = 42;
      const w = 246;
      for (let i = 0; i < 81; i++) {
        const u = i / 80;
        const amp = 38 * Math.sin((m * Math.PI * 0.5) * u);
        const px = x0 + w * u;
        topEnv += (i === 0 ? 'M ' : ' L ') + `${px.toFixed(1)} ${(136 - amp).toFixed(1)}`;
        botEnv += (i === 0 ? 'M ' : ' L ') + `${px.toFixed(1)} ${(136 + amp).toFixed(1)}`;
      }
      let svg = `<rect x="28" y="76" width="14" height="120" fill="url(#hatchGnd)"/>
        <line x1="42" y1="76" x2="42" y2="196" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="288" y1="72" x2="288" y2="200" stroke="${C.fg}" stroke-width="3"/>
        <line x1="42" y1="136" x2="288" y2="136" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <path d="${topEnv}" fill="none" stroke="${C.blue}" stroke-width="2.4"/>
        <path d="${botEnv}" fill="none" stroke="${C.violet}" stroke-width="2" stroke-dasharray="4,2"/>
        <line x1="${(x0 + w * 0.25).toFixed(1)}" y1="${(136 - 38 * Math.sin(m * Math.PI * 0.125)).toFixed(1)}" x2="${(x0 + w * 0.25).toFixed(1)}" y2="${(136 + 38 * Math.sin(m * Math.PI * 0.125)).toFixed(1)}" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <line x1="${(x0 + w * 0.5).toFixed(1)}" y1="${(136 - 38 * Math.sin(m * Math.PI * 0.25)).toFixed(1)}" x2="${(x0 + w * 0.5).toFixed(1)}" y2="${(136 + 38 * Math.sin(m * Math.PI * 0.25)).toFixed(1)}" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <line x1="${(x0 + w * 0.75).toFixed(1)}" y1="${(136 - 38 * Math.sin(m * Math.PI * 0.375)).toFixed(1)}" x2="${(x0 + w * 0.75).toFixed(1)}" y2="${(136 + 38 * Math.sin(m * Math.PI * 0.375)).toFixed(1)}" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <circle cx="${(x0 + w * 0.5).toFixed(1)}" cy="136" r="2.5" fill="${C.muted}"/>
        <circle cx="42" cy="136" r="4.5" fill="${C.red}"/>
        <circle cx="288" cy="${(136 - 38 * Math.sin(m * Math.PI * 0.5)).toFixed(1)}" r="6" fill="none" stroke="${C.amber}" stroke-width="2.6"/>
        <text x="42" y="216" font-size="9.5" font-weight="700" fill="${C.red}">Nút cố định</text>
        <text x="230" y="216" font-size="9.5" font-weight="700" fill="${C.amber}">Nhẫn tự do (Bụng)</text>
        <text x="46" y="60" font-size="9.8" font-weight="700" fill="${C.fg}">L = 1.5 m = ${m}·(λ / 4)</text>`;
      svg += `<rect x="318" y="42" width="186" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Phổ Cộng Hưởng Bậc Lẻ</text>
        <text x="330" y="80" font-size="9.5" fill="${C.blue}">Đang xem họa âm: ${m}·f₀</text>`;
      if (st > 0) svg += `<text x="330" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① Tỉ số 45 : 75 = 3 : 5 (lẻ!)</text>`;
      if (st > 1) svg += `<text x="330" y="122" font-size="9.4" font-weight="700" fill="${C.red}">② f₂ − f₁ = 2f₀ = 30 Hz</text>`;
      if (st > 2) svg += `<text x="330" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ f₀ = v/(4L) = 15 Hz</text>`;
      if (st === 4) svg += ansBadge(330, 188, 162, 'v = 90 m/s');
      const banners = [
        'Đổi bậc lẻ (1, 3, 5, 7) để thấy đầu trái luôn là Nút đứng yên và đầu nhẫn phải luôn là Bụng cực đại!',
        'Vì chỉ tồn tại các bậc lẻ (2k − 1)f₀ nên hai tần số sóng dừng liên tiếp cách nhau đúng 2f₀.',
        'Từ 2f₀ = 75 − 45 = 30 Hz suy ra âm cơ bản của sợi dây là f₀ = 15 Hz (45 Hz là bậc 3, 75 Hz là bậc 5).',
        'Ở âm cơ bản L = λ₀/4 ⇒ λ₀ = 4L = 6.0 m.',
        'Tốc độ truyền sóng trên dây là v = λ₀·f₀ = 6.0 × 15 = 90 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Hiệu hai họa âm lẻ liên tiếp <code>2f₀ = 30 Hz ⇒ f₀ = 15 Hz</code>, chốt tốc độ sóng <code>v = 4Lf₀ = 90 m/s</code>.`
        : `<b>Chế độ bậc lẻ (2k − 1) = ${m}:</b> Chiều dài dây chứa đúng <code>${m}</code> phần tư bước sóng (có <code>${(m + 1) / 2}</code> nút và <code>${(m + 1) / 2}</code> bụng).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('305-4', 'Mô Hình Dịch Vị Trí Cân Bằng Mới Sau Va Chạm Mềm Vào Đĩa Lò Xo', [
    '🖼️ <b>Bước 0/4:</b> Đất sét <code>m = 0.45 kg</code> rơi từ <code>h = 0.80 m</code> dính vào đĩa <code>M = 2.05 kg</code> đang nằm tại VTCB cũ <code>O</code> (<code>k = 90 N/m</code>).',
    '👣 <b>Bước 1/4:</b> Tốc độ chạm đĩa <code>v₀ = √(2gh) = 4.0 m/s</code>; va chạm mềm cho vận tốc hệ ngay sau va chạm <code>V = 0.72 m/s = 72 cm/s</code>.',
    '🔎 <b>Bước 2/4:</b> Sau khi thêm <code>m</code>, tần số góc mới là <code>ω = √(90/2.50) = 6.0 rad/s</code> và <b>VTCB mới O\' dịch xuống dưới</b> <code>x₀ = mg/k = 5 cm</code>!',
    '📐 <b>Bước 3/4:</b> Ngay sau va chạm tại <code>O</code>, hệ có li độ <code>x₀ = −5 cm</code> so với <code>O\'</code> và tỉ số <code>V/ω = 72/6 = 12 cm</code>.',
    '🎯 <b>Bước 4/4:</b> Tổng hợp tam giác vuông <code>5 – 12 – 13</code> chốt biên độ mới <b>A = √(5² + 12²) = 13 cm</b>!'
  ], {
    header: 'CĐ 305 · Bài 4 — Va Chạm Mềm Làm Dịch VTCB (O → O\') Tạo Tam Giác Pha 5–12–13',
    sliderLabel: 'Giai đoạn chuyển động',
    min: 0, max: 100, step: 5, init: 25, stage4Val: 100,
    fmtVal: (u) => u < 45 ? 'Đang rơi' : 'Đã dính & DĐ',
    render: (st, u) => {
      const hit = !(u < 45);
      const yO = 132;
      const yOp = 152;
      const panY = hit ? yOp + 42 * Math.sin(((u - 45) / 55) * 2.2 - 0.39) : yO;
      const clayY = hit ? panY - 10 : 64 + (u / 45) * (yO - 74);
      let svg = `<rect x="44" y="38" width="96" height="8" fill="url(#hatchGnd)"/>
        <line x1="44" y1="46" x2="140" y2="46" stroke="${C.fg}" stroke-width="2"/>
        <circle cx="92" cy="46" r="2.8" fill="${C.fg}"/>
        <line x1="64" y1="46" x2="72" y2="38" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="116" y1="46" x2="124" y2="38" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="34" y1="64" x2="34" y2="196" stroke="${C.muted}" stroke-width="1.3"/>
        <line x1="30" y1="64" x2="38" y2="64" stroke="${C.amber}" stroke-width="1.5"/>
        <line x1="30" y1="${yO}" x2="38" y2="${yO}" stroke="${C.blue}" stroke-width="1.5"/>
        <circle cx="34" cy="${yO}" r="2.8" fill="${C.blue}"/>
        <line x1="34" y1="${yO}" x2="218" y2="${yO}" stroke="${C.blue}" stroke-dasharray="3,3"/>
        <text x="148" y="${yO - 4}" font-size="9.3" font-weight="700" fill="${C.blue}">VTCB cũ O</text>`;
      if (!hit) {
        svg += arrow(108, clayY - 6, 108, clayY + 14, 'A', 1.8);
      }
      if (st > 1 || hit) {
        svg += `<line x1="34" y1="${yOp}" x2="218" y2="${yOp}" stroke="${C.red}" stroke-dasharray="4,2"/>
          <text x="148" y="${yOp + 12}" font-size="9.3" font-weight="700" fill="${C.red}">VTCB mới O' (+5cm)</text>`;
      }
      svg += `<path d="${springPath(92, 46, 92, panY, 7, 12)}" fill="none" stroke="${C.violet}" stroke-width="2.2"/>
        <rect x="64" y="${panY.toFixed(1)}" width="56" height="9" rx="3" fill="${C.blue}" stroke="${C.fg}"/>
        <circle cx="92" cy="${clayY.toFixed(1)}" r="9" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="92" y="224" font-size="9.4" font-weight="700" fill="${C.fg}" text-anchor="middle">M=2.05kg, m=0.45kg</text>`;
      svg += `<rect x="244" y="42" width="260" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="256" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Tam Giác Vuông Biên Độ Quanh O'</text>`;
      if (st > 0) svg += `<text x="256" y="82" font-size="9.4" font-weight="700" fill="${C.blue}">① v₀ = 4.0 m/s ⇒ V = 0.72 m/s</text>`;
      if (st > 1) svg += `<text x="256" y="102" font-size="9.4" font-weight="700" fill="${C.red}">② ω = 6 rad/s; |x₀| = mg/k = 5 cm</text>`;
      if (st > 2) {
        svg += `<polygon points="274,176 370,176 370,136" fill="rgba(5,150,105,0.14)" stroke="${C.green}" stroke-width="2"/>
          <text x="322" y="190" font-size="9.3" font-weight="700" fill="${C.blue}" text-anchor="middle">V/ω = 12 cm</text>
          <text x="378" y="160" font-size="9.3" font-weight="700" fill="${C.red}">|x₀|=5cm</text>`;
      }
      if (st === 4) svg += ansBadge(262, 198, 224, 'A = √(5² + 12²) = 13 cm');
      const banners = [
        'Kéo thanh trượt qua mốc va chạm để thấy vị trí cân bằng của hệ tụt xuống vạch O\' thấp hơn 5 cm!',
        'Va chạm mềm: V = (0.45 × 4.0) / (2.05 + 0.45) = 0.72 m/s = 72 cm/s.',
        'So với VTCB mới O\', vị trí va chạm O đang có li độ ban đầu x₀ = −5 cm chứ không phải 0!',
        'Ghép hai thành phần vuông pha: |x₀| = 5 cm và V/ω = 72 / 6 = 12 cm.',
        'Cạnh huyền Pythagore chốt biên độ chính xác A = 13 cm (tránh bẫy 12 cm)!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Nhờ tính đủ độ dịch VTCB <code>|x₀| = 5 cm</code> cùng <code>V/ω = 12 cm</code>, biên độ thực sự là <code>A = 13 cm</code>.`
        : `<b>Mô phỏng (${u}%):</b> ${hit ? 'Hệ hai vật đang dao động quanh vị trí cân bằng mới O\' với tổng khối lượng 2.50 kg.' : 'Viên đất sét đang rơi tự do hướng tới mặt đĩa ở VTCB cũ O.'}`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 306: THỰC NGHIỆM CON LẮC ĐƠN ĐO g & TRUYỀN SAI SỐ (4 LABS)
     ======================================================================== */
  registerPrimary('phys_306_pendexp', [
    '🖼️ <b>Bước 0/4:</b> Đồ thị thực nghiệm <code>T² (s²)</code> theo chiều dài dây <code>L (m)</code> đi qua <code>P₁(0.25; 1.05)</code> và <code>P₂(1.05; 4.25)</code> kèm thanh sai số.',
    '👣 <b>Bước 1/4:</b> Do chưa cộng bán kính quả nặng <code>r</code>, đường thẳng <code>T² = (4π²/g)(L + r)</code> có tung độ gốc <code>b ≠ 0</code> (không qua gốc O!).',
    '🔎 <b>Bước 2/4:</b> Hệ số góc của đường hồi quy khử hoàn toàn sai số hệ thống <code>r</code>: <code>a = (4.25 − 1.05)/(1.05 − 0.25) = 4.00 s²/m</code>.',
    '📐 <b>Bước 3/4:</b> Đối chiếu độ dốc <code>a = ΔT² / ΔL = 4.00 s²/m</code> của đường thẳng hồi quy trên đồ thị với hệ số góc lý thuyết <code>a = 4π² / g</code> (lấy <code>π² = 9.87</code>).',
    '🎯 <b>Bước 4/4:</b> Nhờ đạo hàm bậc nhất khử sạch sai số hệ thống bán kính cầu trên đồ thị <code>T²(L)</code>, gia tốc trọng trường xác định chính xác là <b>g = 4 × 9.87 / 4.00 = 9.87 m/s²</b>!'
  ], {
    header: 'CĐ 306 · Bài 1 — Hồi Quy Tuyến Tính T² Theo L Khử Sai Số Hệ Thống Bán Kính Quả Cầu',
    sliderLabel: 'Điểm đo dây L',
    min: 0.25, max: 1.05, step: 0.05, init: 0.55, stage4Val: 1.05,
    fmtVal: (L) => `${L.toFixed(2)} m`,
    render: (st, L) => {
      const sx = (l) => 76 + l * 180;
      const sy = (t2) => 210 - t2 * 34;
      const t2Cur = 4.0 * L + 0.05;
      const pts = [[0.25, 1.05], [0.45, 1.86], [0.65, 2.64], [0.85, 3.46], [1.05, 4.25]];
      let ptsSvg = '';
      pts.forEach((p) => {
        const px = sx(p[0]);
        const py = sy(p[1]);
        ptsSvg += `<line x1="${px.toFixed(1)}" y1="${(py - 7).toFixed(1)}" x2="${px.toFixed(1)}" y2="${(py + 7).toFixed(1)}" stroke="${C.amber}" stroke-width="1.5"/>
          <line x1="${(px - 3).toFixed(1)}" y1="${(py - 7).toFixed(1)}" x2="${(px + 3).toFixed(1)}" y2="${(py - 7).toFixed(1)}" stroke="${C.amber}" stroke-width="1.5"/>
          <line x1="${(px - 3).toFixed(1)}" y1="${(py + 7).toFixed(1)}" x2="${(px + 3).toFixed(1)}" y2="${(py + 7).toFixed(1)}" stroke="${C.amber}" stroke-width="1.5"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.6" fill="${C.blue}"/>`;
      });
      let svg = `${arrow(76, 210, 76, 44, 'B', 1.6)}${arrow(76, 210, 294, 210, 'B', 1.6)}
        <text x="40" y="54" font-size="9.8" font-weight="700" fill="${C.fg}">T²(s²)</text>
        <text x="278" y="227" font-size="9.8" font-weight="700" fill="${C.fg}">L(m)</text>
        <line x1="102" y1="52" x2="130" y2="52" stroke="${C.fg}" stroke-width="2"/>
        <line x1="116" y1="52" x2="116" y2="88" stroke="${C.fg}" stroke-width="1.5"/>
        <circle cx="116" cy="93" r="5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.1"/>
        <path d="M 104 87 L 104 99 M 128 87 L 128 99" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <line x1="104" y1="93" x2="128" y2="93" stroke="${C.red}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <line x1="${sx(0)}" y1="${sy(0.05)}" x2="${sx(1.12)}" y2="${sy(4.53)}" stroke="${C.blue}" stroke-width="2.2"/>
        ${ptsSvg}
        <circle cx="${sx(L).toFixed(1)}" cy="${sy(t2Cur).toFixed(1)}" r="5.5" fill="none" stroke="${C.red}" stroke-width="2"/>`;
      if (st > 1) {
        svg += `<polyline points="${sx(0.25)},${sy(1.05)} ${sx(1.05)},${sy(1.05)} ${sx(1.05)},${sy(4.25)}" fill="none" stroke="${C.green}" stroke-width="1.8" stroke-dasharray="4,2"/>
          <text x="${sx(0.65)}" y="${sy(1.05) + 13}" font-size="9.3" font-weight="700" fill="${C.green}" text-anchor="middle">ΔL = 0.80 m</text>
          <text x="${sx(1.05) - 42}" y="${sy(2.65)}" font-size="9.3" font-weight="700" fill="${C.green}">ΔT²=3.20</text>`;
      }
      svg += `<rect x="314" y="42" width="190" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Xử Lý Hồi Quy BPhO</text>
        <text x="326" y="80" font-size="9.4" fill="${C.red}">Dò tại L=${L.toFixed(2)}m: T²=${t2Cur.toFixed(2)}s²</text>
        <text x="326" y="97" font-size="9.3" fill="${C.muted}">Bẫy 1 điểm 4π²L/T²: ${(4 * 9.87 * L / t2Cur).toFixed(2)} (Lệch!)</text>`;
      if (st > 0) svg += `<text x="326" y="119" font-size="9.4" font-weight="700" fill="${C.violet}">① T² = (4π²/g)L + (4π²r/g)</text>`;
      if (st > 1) svg += `<text x="326" y="139" font-size="9.4" font-weight="700" fill="${C.green}">② Hệ số góc a = 3.20/0.80 = 4.00</text>`;
      if (st > 2) svg += `<text x="326" y="159" font-size="9.4" font-weight="700" fill="${C.blue}">③ g = 4π² / a (π² = 9.87)</text>`;
      if (st === 4) svg += ansBadge(326, 188, 166, 'g = 9.87 m/s²');
      const banners = [
        'Kéo L để thấy phép tính ngây thơ 4π²L/T² tại từng điểm lẻ bị trôi giá trị do tung độ gốc b ≠ 0!',
        'Chiều dài thật là L + r nên đường thẳng cắt trục tung tại b = 4π²r/g > 0.',
        'Tam giác độ dốc giữa P₁(0.25; 1.05) và P₂(1.05; 4.25) cho hệ số góc chuẩn a = 4.00 s²/m.',
        'Hệ số góc a = 4π²/g hoàn toàn không phụ thuộc vào bán kính quả nặng r.',
        'Thay π² = 9.87 thu được gia tốc trọng trường chính xác g = 9.87 m/s²!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Hệ số góc <code>a = 4.00 s²/m</code> khử sạch sai số gốc <code>r = 1.25 cm</code>, cho <code>g = 9.87 m/s²</code>.`
        : `<b>Tại L = ${L.toFixed(2)} m:</b> <code>T² = ${t2Cur.toFixed(2)} s²</code>; nếu chia trực tiếp <code>4π²L/T²</code> sẽ bị lệch thành <code>${(4 * 9.87 * L / t2Cur).toFixed(2)} m/s²</code>!`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('306-2', 'Mô Hình Ngoại Suy Tung Độ Gốc T² = 4.00·L + 0.12 Tìm Bán Kính Quả Cầu', [
    '🖼️ <b>Bước 0/4:</b> Đường thẳng hồi quy <code>T² = 4.00·L + 0.12</code> của con lắc đơn có dây buộc ở mép trên quả cầu đặc bán kính <code>r</code>.',
    '👣 <b>Bước 1/4:</b> Khối tâm quả cầu đặc nằm tại tâm hình học nên chiều dài hiệu dụng là <code>L<sub>hd</sub> = L + r</code>.',
    '🔎 <b>Bước 2/4:</b> Đồng nhất <code>T² = a·(L + r) = a·L + a·r</code> cho thấy tung độ gốc <code>b = 0.12 s²</code> bằng đúng tích <code>a·r</code>!',
    '📐 <b>Bước 3/4:</b> Ngoại suy đường thẳng về <code>T² = 0</code> cắt trục hoành âm tại <code>L = −b/a = −r</code> (không cần dùng <code>π</code> hay <code>g</code>!).',
    '🎯 <b>Bước 4/4:</b> Đọc hoành độ giao điểm ngoại suy nét đứt với trục âm <code>L = −b / a</code> trên đồ thị hồi quy chốt bán kính quả cầu kim loại <b>r = 0.12 / 4.00 = 0.03 m = 3 cm</b>!'
  ], {
    header: 'CĐ 306 · Bài 2 — Trích Xuất Bán Kính Quả Cầu r = b / a Từ Đồ Thị T² = 4.00·L + 0.12',
    sliderLabel: 'Chiều dài dây L',
    min: 0.0, max: 0.50, step: 0.02, init: 0.20, stage4Val: 0.0,
    fmtVal: (L) => `${L.toFixed(2)} m`,
    render: (st, L) => {
      const sx = (l) => 112 + l * 310;
      const sy = (t2) => 198 - t2 * 66;
      const t2 = 4.0 * L + 0.12;
      let svg = `${arrow(112, 214, 112, 46, 'B', 1.6)}${arrow(42, 198, 292, 198, 'B', 1.6)}
        <text x="118" y="54" font-size="9.6" font-weight="700" fill="${C.fg}">T²(s²)</text>
        <text x="276" y="214" font-size="9.6" font-weight="700" fill="${C.fg}">L(m)</text>
        <line x1="${sx(0)}" y1="${sy(0.12)}" x2="${sx(0.48)}" y2="${sy(2.04)}" stroke="${C.blue}" stroke-width="2.4"/>
        <line x1="${sx(-0.03)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(0.12)}" stroke="${C.red}" stroke-width="2.2" stroke-dasharray="3,2"/>
        <circle cx="${sx(0)}" cy="${sy(0.12)}" r="4.5" fill="${C.violet}"/>
        <line x1="104" y1="181" x2="110" y2="${(sy(0.12) - 1).toFixed(1)}" stroke="${C.violet}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <text x="102" y="182" font-size="9.3" font-weight="700" fill="${C.violet}" text-anchor="end">b = 0.12 s²</text>
        <text x="${(sx(-0.03) - 2).toFixed(1)}" y="213" font-size="9.1" font-weight="700" fill="${C.red}" text-anchor="end">−r</text>
        <circle cx="${sx(L).toFixed(1)}" cy="${sy(t2).toFixed(1)}" r="5" fill="${C.amber}" stroke="${C.fg}"/>`;
      svg += `<rect x="314" y="40" width="190" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="58" font-size="10.2" font-weight="700" fill="${C.fg}">Cấu Tạo Đầu Treo &amp; Hồi Quy</text>
        <line x1="348" y1="72" x2="380" y2="72" stroke="${C.fg}" stroke-width="2"/>
        <line x1="364" y1="72" x2="364" y2="104" stroke="${C.fg}" stroke-width="2"/>
        <circle cx="364" cy="120" r="16" fill="rgba(2,132,199,0.2)" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="364" cy="120" r="2.5" fill="${C.red}"/>
        <line x1="364" y1="104" x2="364" y2="120" stroke="${C.red}" stroke-width="1.6"/>
        <path d="M 343 113 L 343 127 M 385 113 L 385 127" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <line x1="343" y1="120" x2="385" y2="120" stroke="${C.amber}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <text x="392" y="94" font-size="9.3" fill="${C.fg}">Dây đo L</text>
        <text x="392" y="123" font-size="9.3" font-weight="700" fill="${C.red}">+ Bán kính r</text>`;
      if (st > 0) svg += `<text x="326" y="151" font-size="9.3" font-weight="700" fill="${C.violet}">① T² = a(L + r) = aL + ar</text>`;
      if (st > 1) svg += `<text x="326" y="166" font-size="9.3" font-weight="700" fill="${C.blue}">② a = 4.00, b = a·r = 0.12</text>`;
      if (st > 2) svg += `<text x="326" y="181" font-size="9.3" font-weight="700" fill="${C.amber}">③ Ngoại suy T²=0: L = −b/a = −r</text>`;
      if (st === 4) svg += ansBadge(326, 195, 166, 'r = b/a = 3 cm');
      const banners = [
        'Kéo L về sát 0.00 m: khi dây L → 0 thì T² vẫn còn dư tung độ gốc b = 0.12 s² của riêng quả cầu!',
        'Khoảng cách từ điểm treo tới khối tâm quả cầu luôn là L(hd) = L + r.',
        'Viết T² = a·L + a·r giúp thấy ngay tỉ số b / a cho trực tiếp bán kính r.',
        'Hoàn toàn không cần thay giá trị gần đúng của π hay g.',
        'Chốt kết quả: r = 0.12 / 4.00 = 0.03 m = 3 cm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tỉ số tung độ gốc chia hệ số góc <code>r = 0.12 / 4.00 = 0.03 m = 3 cm</code>.`
        : `<b>Tại L = ${L.toFixed(2)} m:</b> Giá trị trên đường hồi quy là <code>T² = ${t2.toFixed(2)} s²</code> (tại <code>L = 0</code> vẫn còn <code>b = 0.12 s²</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('306-3', 'Mô Hình Ngân Sách Truyền Sai Số Tỉ Đối Phép Đo g = 4π²L / T²', [
    '🖼️ <b>Bước 0/4:</b> Đo <code>L = 100.0 ± 0.4 cm</code> và bấm giây <code>N = 50</code> chu kỳ được <code>t = 100.0 ± 0.3 s</code> để tính <code>g = 4π²L / T²</code>.',
    '👣 <b>Bước 1/4:</b> Đếm <code>N = 50</code> chu kỳ giúp giữ sai số tỉ đối chu kỳ nhỏ bằng <code>δT = Δt / t = 0.3 / 100.0 = 0.3%</code>.',
    '🔎 <b>Bước 2/4:</b> Quan sát thanh ngân sách sai số màu lam của phép đo thước dài trên bảng phân tích: sai số tỉ đối chiều dài dây là <code>δL = ΔL / L = 0.4 / 100.0 = 0.4%</code>.',
    '📐 <b>Bước 3/4:</b> Vì <code>T</code> mang bậc mũ <code>2</code> ở mẫu số, vi phân lôgarit cực đại cộng tuyệt đối: <code>δg = δL + 2·δT</code>!',
    '🎯 <b>Bước 4/4:</b> Cộng thanh sai số chiều dài với thanh sai số chu kỳ nhân đôi trên biểu đồ truyền sai số chốt <b>δg = δL + 2·δT = 0.4% + 2×0.3% = 1.0%</b>!'
  ], {
    header: 'CĐ 306 · Bài 3 — Quy Tắc Cộng Tuyệt Đối & Nhân Đôi Bậc Mũ Trong Truyền Sai Số δg',
    sliderLabel: 'Số chu kỳ đếm N',
    min: 10, max: 75, step: 5, init: 25, stage4Val: 50,
    fmtVal: (N) => `${N} chu kỳ`,
    render: (st, N) => {
      const tTot = 2.0 * N;
      const dL = 0.4;
      const dT = (0.3 / tTot) * 100;
      const dg = dL + 2 * dT;
      const wL = Math.min(80, dL * 45);
      const w2T = Math.min(148, 2 * dT * 45);
      let svg = `<rect x="22" y="42" width="276" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="34" y="62" font-size="10.2" font-weight="700" fill="${C.fg}">Cơ Cấu Đóng Góp Sai Số δg (với N = ${N})</text>
        <text x="34" y="88" font-size="9.4" fill="${C.blue}">Chiều dài δL = ${dL.toFixed(2)}%</text>
        <rect x="34" y="95" width="${wL.toFixed(1)}" height="15" rx="3" fill="${C.blue}"/>
        <text x="34" y="131" font-size="9.4" fill="${C.amber}">Thời gian 2·δT = ${(2 * dT).toFixed(2)}%</text>
        <rect x="34" y="138" width="${w2T.toFixed(1)}" height="15" rx="3" fill="${C.amber}"/>
        <text x="34" y="175" font-size="9.4" font-weight="700" fill="${C.violet}">Tổng δL+2δT: ${dg.toFixed(2)}%</text>
        <rect x="34" y="182" width="${(wL + w2T).toFixed(1)}" height="17" rx="4" fill="rgba(124,58,237,0.25)" stroke="${C.violet}" stroke-width="1.5"/>
        <line x1="234" y1="80" x2="278" y2="80" stroke="${C.fg}" stroke-width="2"/>
        <line x1="256" y1="80" x2="266" y2="132" stroke="${C.fg}" stroke-width="1.6"/>
        <line x1="256" y1="80" x2="256" y2="140" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <circle cx="268" cy="138" r="7" fill="${C.blue}" stroke="${C.fg}" stroke-width="1.2"/>
        <path d="M 244 132 L 244 146 M 278 132 L 278 146" fill="none" stroke="${C.violet}" stroke-width="1.8"/>
        <line x1="244" y1="139" x2="278" y2="139" stroke="${C.red}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <circle cx="260" cy="182" r="16" fill="none" stroke="${C.amber}" stroke-width="1.8"/>
        <line x1="260" y1="162" x2="260" y2="166" stroke="${C.amber}" stroke-width="2"/>
        <line x1="260" y1="182" x2="270" y2="175" stroke="${C.red}" stroke-width="1.8"/>
        <circle cx="260" cy="182" r="2.2" fill="${C.fg}"/>`;
      svg += `<rect x="312" y="42" width="192" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Quy Tắc Vi Phân Lôgarit</text>
        <text x="324" y="80" font-size="9.3" fill="${C.muted}">Δt bấm tay cố định = ±0.3 s</text>`;
      if (st > 0) svg += `<text x="324" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① N=50 ⇒ t=100s ⇒ δT = 0.3%</text>`;
      if (st > 1) svg += `<text x="324" y="122" font-size="9.4" font-weight="700" fill="${C.green}">② δL = 0.4 / 100.0 = 0.4%</text>`;
      if (st > 2) svg += `<text x="324" y="142" font-size="9.4" font-weight="700" fill="${C.red}">③ Mẫu số T² ⇒ Cộng +2·δT!</text>`;
      if (st === 4) svg += ansBadge(324, 188, 168, 'δg = 1.0% (với N = 50)');
      const banners = [
        'Tăng số chu kỳ đếm N từ 10 lên 75 để thấy vì sao đếm nhiều chu kỳ làm thanh cam 2·δT co nhỏ mạnh!',
        'Với N = 50 dao động (t = 100.0 s), sai số phản xạ 0.3 s chỉ còn chiếm δT = 0.3%.',
        'Sai số chiều dài thước đo đóng góp δL = 0.4 / 100.0 = 0.4%.',
        'Mọi phép nhân/chia đều cộng trị tuyệt đối sai số tỉ đối nhân với bậc lũy thừa: δg = δL + 2δT.',
        'Tại N = 50 chuẩn đề bài: δg = 0.4% + 2 × 0.3% = 1.0%!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>N = 50</code> chu kỳ, <code>δg = δL + 2·δT = 0.4% + 0.6% = 1.0%</code>.`
        : `<b>Mô phỏng đếm N = ${N} chu kỳ:</b> Tổng thời gian <code>t = ${tTot.toFixed(1)} s</code>, riêng phần <code>2·δT</code> chiếm <code>${(2 * dT).toFixed(2)}%</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('306-4', 'Mô Hình Con Lắc Trùng Phùng Borda (Du Xích Thời Gian)', [
    '🖼️ <b>Bước 0/4:</b> Con lắc khảo sát (dao động nhanh hơn) đặt trước con lắc đồng hồ chuẩn <code>T₀ = 2.00 s</code>; trùng phùng cùng chiều tại <code>n = 0</code>.',
    '👣 <b>Bước 1/4:</b> Sau mỗi chu kỳ <code>T₀</code>, con lắc khảo sát nhích vượt pha lên trước con lắc chuẩn một góc nhỏ <code>Δφ</code>.',
    '🔎 <b>Bước 2/4:</b> Khi trùng phùng <b>cùng chiều</b> trở lại lần đầu, con lắc nhanh hơn đã vượt đúng 1 vòng pha <code>2π</code> (nhiều hơn <code>1</code> dao động toàn phần!).',
    '📐 <b>Bước 3/4:</b> Trong thời gian con lắc chuẩn thực hiện <code>N = 49</code> chu kỳ <code>T₀</code>, con lắc khảo sát thực hiện <code>N + 1 = 50</code> chu kỳ <code>T</code>.',
    '🎯 <b>Bước 4/4:</b> Ngay tại vạch trùng phùng cùng chiều trở lại <code>n = 49</code> trên thước pha Borda, tỉ số <code>50T = 49T₀</code> chốt chu kỳ con lắc khảo sát <b>T = (49 / 50) × 2.00 = 1.96 s</b>!'
  ], {
    header: 'CĐ 306 · Bài 4 — Phách Cơ Học Hai Con Lắc Trùng Phùng Cùng Chiều Sau N = 49 Chu Kỳ T₀',
    sliderLabel: 'Số chu kỳ chuẩn n',
    min: 0, max: 49, step: 1, init: 14, stage4Val: 49,
    fmtVal: (n) => `n = ${n}`,
    render: (st, n) => {
      const dPhi = (n / 49) * 2 * Math.PI;
      const xRef = 104;
      const xTest = 104 + 42 * Math.sin(dPhi);
      let beat = '';
      for (let k = 0; k < 50; k++) {
        const bx = 204 + k * 2.05;
        const by = 140 - 38 * Math.cos((k / 49) * Math.PI);
        beat += (k === 0 ? 'M ' : ' L ') + `${bx.toFixed(1)} ${by.toFixed(1)}`;
      }
      const inPhase = n === 0 || n === 49;
      let svg = `<rect x="44" y="42" width="120" height="8" fill="url(#hatchGnd)"/>
        <line x1="44" y1="50" x2="164" y2="50" stroke="${C.fg}" stroke-width="1.8"/>
        <circle cx="104" cy="50" r="3" fill="${C.fg}"/>
        <circle cx="104" cy="204" r="7" fill="none" stroke="${C.green}" stroke-width="1.4"/>
        <line x1="95" y1="204" x2="113" y2="204" stroke="${C.green}" stroke-width="1.2"/>
        <line x1="204" y1="140" x2="304" y2="140" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="2,2"/>
        <line x1="104" y1="50" x2="${xRef}" y2="182" stroke="${C.blue}" stroke-width="2.2"/>
        <circle cx="${xRef}" cy="188" r="11" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="2"/>
        <line x1="104" y1="50" x2="${xTest.toFixed(1)}" y2="172" stroke="${C.amber}" stroke-width="2.2"/>
        <circle cx="${xTest.toFixed(1)}" cy="178" r="8.5" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>
        <line x1="104" y1="50" x2="104" y2="218" stroke="${C.green}" stroke-dasharray="3,3"/>
        <text x="34" y="226" font-size="9.3" font-weight="700" fill="${C.fg}">Ống ngắm VTCB (T₀ = 2.00 s)</text>
        <rect x="196" y="72" width="114" height="134" rx="6" fill="${C.alt}" stroke="${C.border}"/>
        <text x="204" y="88" font-size="9.2" font-weight="700" fill="${C.fg}">Độ lệch pha Δn = n/49</text>
        <path d="${beat}" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <circle cx="${(204 + n * 2.05).toFixed(1)}" cy="${(140 - 38 * Math.cos((n / 49) * Math.PI)).toFixed(1)}" r="4.5" fill="${inPhase ? C.green : C.red}"/>`;
      svg += `<rect x="320" y="42" width="184" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="332" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Đếm Trùng Phùng Borda</text>
        <text x="332" y="80" font-size="9.4" fill="${inPhase ? C.green : C.amber}">${inPhase ? '★ TRÙNG PHÙNG CÙNG CHIỀU!' : `Lệch thêm: ${(n / 49).toFixed(2)} chu kỳ`}</text>`;
      if (st > 0) svg += `<text x="332" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① Nhanh hơn ⇒ T &lt; T₀ = 2.00 s</text>`;
      if (st > 1) svg += `<text x="332" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② Cùng chiều kế tiếp: ΔN = +1</text>`;
      if (st > 2) svg += `<text x="332" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ 50 · T = 49 · T₀ = 98.00 s</text>`;
      if (st === 4) svg += ansBadge(332, 188, 160, 'T = 1.96 s');
      const banners = [
        'Kéo n từ 0 đến 49: quan sát thời điểm con lắc chuẩn đi qua ống ngắm thì con lắc khảo sát đang lệch ở đâu!',
        'Tại n ≈ 24.5 hai con lắc đi qua ống ngắm NGƯỢC CHIỀU nhau (lệch 0.5 chu kỳ, chưa phải cùng pha!).',
        'Đúng tại n = 49 chu kỳ chuẩn, con lắc khảo sát vượt tròn 1 chu kỳ để chập khít cùng chiều lần nữa.',
        'Thiết lập phương trình thời gian trùng phùng: (49 + 1)·T = 49 × 2.00 s.',
        'Chốt chu kỳ độ chính xác cao: T = 98.00 / 50 = 1.96 s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Sau <code>49</code> chu kỳ chuẩn (<code>98.00 s</code>), con lắc nhanh hoàn thành <code>50</code> chu kỳ ⇒ <code>T = 1.96 s</code>.`
        : `<b>Sau n = ${n} chu kỳ chuẩn:</b> Con lắc khảo sát đã vượt trước con lắc chuẩn <code>${(n / 49).toFixed(2)}</code> dao động toàn phần.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 401: VẬT RẮN LĂN KHÔNG TRƯỢT & QUỸ ĐẠO KEPLER (4 LABS)
     ======================================================================== */
  registerPrimary('phys_401_rigid', [
    '🖼️ <b>Bước 0/4:</b> Quả cầu đặc đồng chất <code>I = (2/5)MR²</code> thả lăn không trượt từ độ cao <code>h = 2.52 m</code> trên mặt nghiêng <code>α = 30°</code>.',
    '👣 <b>Bước 1/4:</b> Điểm tiếp xúc tức thời <code>C</code> có vận tốc bằng <code>0</code> (<code>v = ωR</code>) nên lực ma sát nghỉ <b>không sinh công</b>!',
    '🔎 <b>Bước 2/4:</b> Động năng vật rắn tách theo định lý König: <code>K = ½Mv² + ½(2/5 MR²)(v/R)² = (7/10)Mv²</code>.',
    '📐 <b>Bước 3/4:</b> Thế năng <code>Mgh</code> chia thành <code>5/7</code> động năng tịnh tiến và <code>2/7</code> động năng quay: <code>v = √[(10/7)gh]</code>.',
    '🎯 <b>Bước 4/4:</b> Tốc độ khối tâm quả cầu ở chân mặt nghiêng là <b>v = √(10 × 10 × 2.52 / 7) = 6 m/s</b>!'
  ], {
    header: 'CĐ 401 · Bài 1 — Quả Cầu Đặc (β = 2/5) Lăn Không Trượt Từ Độ Cao h = 2.52 m',
    sliderLabel: 'Tiến độ lăn xuống',
    min: 0, max: 100, step: 2, init: 36, stage4Val: 100,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const f = u / 100;
      const lenInc = Math.hypot(260, 132);
      const ux = 260 / lenInc;
      const uy = 132 / lenInc;
      const nx = 132 / lenInc;
      const ny = -260 / lenInc;
      const sPos = 0.08 + 0.72 * f;
      const cpx = 36 + 260 * sPos;
      const cpy = 84 + 132 * sPos;
      const cx = cpx + 16 * nx;
      const cy = cpy + 16 * ny;
      const tpx = cpx + 32 * nx;
      const tpy = cpy + 32 * ny;
      const ang = f * 7.2;
      const vCur = 6.0 * Math.pow(f, 0.5);
      let svg = `<polygon points="36,84 36,216 296,216" fill="rgba(2,132,199,0.12)" stroke="${C.blue}" stroke-width="2"/>
        <line x1="36" y1="216" x2="296" y2="216" stroke="${C.fg}" stroke-width="1.8"/>
        <path d="M 256 216 A 40 40 0 0 1 261 198" fill="none" stroke="${C.blue}" stroke-width="1.4"/>
        <line x1="${(cx + 14 * Math.sin(ang)).toFixed(1)}" y1="${(cy - 14 * Math.cos(ang)).toFixed(1)}" x2="${(cx - 14 * Math.sin(ang)).toFixed(1)}" y2="${(cy + 14 * Math.cos(ang)).toFixed(1)}" stroke="${C.amber}" stroke-width="1.4"/>
        <line x1="36" y1="84" x2="36" y2="216" stroke="${C.blue}" stroke-width="2"/>
        <text x="48" y="204" font-size="9.6" font-weight="700" fill="${C.blue}">h = 2.52 m · α = 30°</text>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="16" fill="rgba(217,119,6,0.22)" stroke="${C.amber}" stroke-width="2.2"/>
        <line x1="${(cx - 14 * Math.cos(ang)).toFixed(1)}" y1="${(cy - 14 * Math.sin(ang)).toFixed(1)}" x2="${(cx + 14 * Math.cos(ang)).toFixed(1)}" y2="${(cy + 14 * Math.sin(ang)).toFixed(1)}" stroke="${C.amber}" stroke-width="1.8"/>
        <line x1="${cpx.toFixed(1)}" y1="${cpy.toFixed(1)}" x2="${tpx.toFixed(1)}" y2="${tpy.toFixed(1)}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="2,2"/>
        <circle cx="${cpx.toFixed(1)}" cy="${cpy.toFixed(1)}" r="3.2" fill="${C.red}"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.5" fill="${C.fg}"/>
        <text x="${(cx - 22).toFixed(1)}" y="${(cy - 12).toFixed(1)}" font-size="9.5" font-weight="700" fill="${C.fg}">G</text>`;
      if (f > 0.05) {
        const sV = 3.5 * vCur;
        svg += arrow(cx, cy, cx + ux * sV, cy + uy * sV, 'G', 2.1);
        svg += arrow(tpx, tpy, tpx + ux * 2 * sV, tpy + uy * 2 * sV, 'V', 1.8);
        svg += `<line x1="${cpx.toFixed(1)}" y1="${cpy.toFixed(1)}" x2="${(tpx + ux * 2 * sV).toFixed(1)}" y2="${(tpy + uy * 2 * sV).toFixed(1)}" stroke="${C.violet}" stroke-width="1.2" stroke-dasharray="3,2"/>`;
      }
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Cơ Cấu Động Năng Lăn</text>
        <rect x="328" y="72" width="100" height="14" rx="3" fill="${C.blue}"/>
        <rect x="428" y="72" width="40" height="14" rx="3" fill="${C.violet}"/>
        <text x="328" y="100" font-size="9.3" fill="${C.blue}">Tịnh tiến: 5/7 K</text>
        <text x="418" y="100" font-size="9.3" fill="${C.violet}">Quay: 2/7 K</text>`;
      if (st > 0) svg += `<text x="328" y="122" font-size="9.4" font-weight="700" fill="${C.red}">① Tâm tức thời C: v(C) = 0</text>`;
      if (st > 1) svg += `<text x="328" y="142" font-size="9.4" font-weight="700" fill="${C.blue}">② K = ½Mv²(1 + 2/5) = 0.7Mv²</text>`;
      if (st > 2) svg += `<text x="328" y="162" font-size="9.4" font-weight="700" fill="${C.green}">③ v² = (10/7)·g·h = 36</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'v = 6 m/s');
      const banners = [
        'Kéo tiến độ lăn xuống để quan sát nan hoa quả cầu quay đồng bộ không trượt với vận tốc khối tâm G.',
        'Điểm tiếp xúc đỏ C đứng yên tức thời nên công ma sát nghỉ bằng 0 ⇒ Cơ năng bảo toàn!',
        'Quả cầu đặc có β = 2/5 nên tổng động năng bằng (1 + 2/5)·½Mv² = (7/10)Mv².',
        'Thay g = 10 m/s², h = 2.52 m: v² = (10 / 7) × 25.2 = 36 (m/s)².',
        'Chốt tốc độ khối tâm ở chân mặt nghiêng: v = 6 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ở chân dốc (<code>100%</code>), <code>Mgh = (7/10)Mv² ⇒ v = 6 m/s</code>.`
        : `<b>Tiến độ (${u}%):</b> Quả cầu đã hạ độ cao <code>Δh = ${(2.52 * f).toFixed(2)} m</code>, trong đó luôn có <code>2/7</code> cơ năng nằm ở chuyển động quay.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('401-2', 'Mô Hình Trụ Đặc Ném Trượt Không Quay Chuyển Sang Lăn Không Trượt', [
    '🖼️ <b>Bước 0/4:</b> Trụ đặc <code>I = ½MR²</code> phóng ngang với <code>v₀ = 9.0 m/s, ω₀ = 0</code> trên sàn nhám có <code>μ = 0.20</code>.',
    '👣 <b>Bước 1/4:</b> Ma sát trượt tiêu hao cơ năng, nhưng có giá đi qua điểm cố định <code>A</code> trên mặt sàn nên <b>mô-men động lượng L<sub>A</sub> bảo toàn</b>!',
    '🔎 <b>Bước 2/4:</b> Theo thời gian, <code>v(t) = v₀ − μgt</code> giảm dần còn vận tốc dài vành <code>Rω(t) = 2μgt</code> tăng nhanh gấp đôi.',
    '📐 <b>Bước 3/4:</b> Từ <code>L<sub>A,đầu</sub> = Mv₀R</code> bằng <code>L<sub>A,cuối</sub> = MvR + (½MR²)(v/R) = (3/2)MvR</code> (độc lập với <code>μ</code>!).',
    '🎯 <b>Bước 4/4:</b> Ngay tại giao điểm đường <code>v(t)</code> xanh chạm đường <code>Rω(t)</code> cam làm ma sát trượt tắt hẳn trên đồ thị, tốc độ khối tâm ổn định ở <b>v = (2/3)v₀ = 6 m/s</b>!'
  ], {
    header: 'CĐ 401 · Bài 2 — Bảo Toàn Mô-Men Động Lượng Đối Với Điểm Sàn A (v₀ = 9 m/s, ω₀ = 0)',
    sliderLabel: 'Tiến trình chuyển pha',
    min: 0, max: 100, step: 4, init: 32, stage4Val: 100,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const f = u / 100;
      const vt = 9.0 - 3.0 * f;
      const rw = 6.0 * f;
      const cx = 64 + 170 * f;
      let svg = `<rect x="20" y="198" width="286" height="10" fill="url(#hatchGnd)"/>
        <line x1="20" y1="198" x2="306" y2="198" stroke="${C.fg}" stroke-width="1.8"/>
        <circle cx="38" cy="198" r="4.5" fill="${C.violet}"/><text x="30" y="222" font-size="9.5" font-weight="800" fill="${C.violet}">Điểm sàn A</text>
        <circle cx="${cx.toFixed(1)}" cy="176" r="22" fill="rgba(2,132,199,0.2)" stroke="${C.blue}" stroke-width="2.2"/>
        <line x1="${cx.toFixed(1)}" y1="176" x2="${(cx + 19 * Math.cos(f * 5)).toFixed(1)}" y2="${(176 + 19 * Math.sin(f * 5)).toFixed(1)}" stroke="${C.blue}" stroke-width="2"/>
        ${arrow(cx, 176, cx + 6 * vt, 176, 'B', 2.2)}
        <text x="${(cx - 10).toFixed(1)}" y="146" font-size="9.4" font-weight="700" fill="${C.blue}">v=${vt.toFixed(1)}</text>`;
      if (f < 0.99) {
        svg += arrow(cx, 198, cx - 28, 198, 'R', 2.2);
        svg += `<text x="${(cx - 46).toFixed(1)}" y="192" font-size="9.2" font-weight="700" fill="${C.red}">fₘₛₜ</text>`;
      }
      svg += `<rect x="316" y="40" width="188" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="58" font-size="10" font-weight="700" fill="${C.fg}">Hội Tụ v(t) &amp; R·ω(t)</text>
        <line x1="334" y1="134" x2="486" y2="134" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="334" y1="72" x2="334" y2="134" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="334" y1="78" x2="466" y2="98" stroke="${C.blue}" stroke-width="2"/>
        <line x1="334" y1="134" x2="466" y2="98" stroke="${C.amber}" stroke-width="2"/>
        <circle cx="${(334 + 132 * f).toFixed(1)}" cy="${(78 + 20 * f).toFixed(1)}" r="4" fill="${C.blue}"/>
        <circle cx="${(334 + 132 * f).toFixed(1)}" cy="${(134 - 36 * f).toFixed(1)}" r="4" fill="${C.amber}"/>`;
      if (st > 0) svg += `<text x="328" y="151" font-size="9.3" font-weight="700" fill="${C.violet}">① τ(A)(fₘₛₜ) = 0 ⇒ L(A) bảo toàn!</text>`;
      if (st > 1) svg += `<text x="328" y="166" font-size="9.3" font-weight="700" fill="${C.blue}">② L(A) = M·v·R + I·ω = const</text>`;
      if (st > 2) svg += `<text x="328" y="181" font-size="9.3" font-weight="700" fill="${C.amber}">③ Rω = v ⇒ Mv₀R = (3/2)MvR</text>`;
      if (st === 4) svg += ansBadge(328, 195, 164, 'v = (2/3)v₀ = 6 m/s');
      const banners = [
        'Kéo thanh trượt để quan sát đường v(t) xanh giảm xuống gặp đường Rω(t) cam tăng lên tại điểm lăn thuần túy!',
        'Lực ma sát trượt nằm ngay trên mặt sàn đi qua điểm A nên cánh tay đòn đối với A bằng 0!',
        'Bảo toàn mô-men động lượng quanh A: M·v₀·R = (1 + 1/2)M·v·R = (3/2)M·v·R.',
        'Đúng 1/3 động năng đầu đã tỏa nhiệt ma sát trước khi lực ma sát trượt tắt về 0.',
        'Chốt tốc độ ổn định lăn không trượt: v = (2/3) × 9.0 = 6 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi <code>v = Rω</code>, trượt chấm dứt và hình trụ lăn đều mãi với <code>v = 6 m/s</code>.`
        : `<b>Đang trượt (${u}%):</b> Vận tốc khối tâm <code>v = ${vt.toFixed(2)} m/s</code>, tốc độ dài vành quay <code>Rω = ${rw.toFixed(2)} m/s</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('401-3', 'Mô Hình Phụt Động Cơ Chuyển Quỹ Đạo Tròn Sang Elip Kepler (R₀ → 8R₀)', [
    '🖼️ <b>Bước 0/4:</b> Quan sát tàu vũ trụ trên quỹ đạo tròn bán kính <code>R₀</code> (<code>v₀ = 6.0 km/s</code>) phụt động cơ tiếp tuyến tại cận điểm <code>P</code> để chuyển sang quỹ đạo elip lớn tới viễn điểm <code>A</code>.',
    '👣 <b>Bước 1/4:</b> Đối chiếu vòng tròn nét đứt xanh bán kính <code>R₀</code> quanh tiêu điểm hành tinh: cân bằng lực hướng tâm định chuẩn tham số hấp dẫn <code>G·M = R₀·v₀²</code>.',
    '🔎 <b>Bước 2/4:</b> Định luật II Kepler (bảo toàn mô-men động lượng giữa <code>P</code> và <code>A</code>): <code>v<sub>P</sub>·R₀ = v<sub>A</sub>·(8R₀) ⇒ v<sub>A</sub> = v<sub>P</sub> / 8</code>.',
    '📐 <b>Bước 3/4:</b> Bán trục lớn <code>a = (R₀ + 8R₀)/2 = 4.5R₀</code>; phương trình Vis-Viva cho <code>v<sub>P</sub>² = v₀²·(2 − 1/4.5) = (16/9)v₀²</code>.',
    '🎯 <b>Bước 4/4:</b> Đưa tàu về cận điểm đỏ <code>P (θ = 0°)</code> trên elip Kepler bán trục lớn <code>a = 4.5R₀</code>, hệ thức Vis-Viva chốt tốc độ phóng <b>v<sub>P</sub> = (4/3) × 6.0 = 8 km/s</b>!'
  ], {
    header: 'CĐ 401 · Bài 3 — Chuyển Tiếp Quỹ Đạo Tròn (v₀ = 6 km/s) Sang Elip Cận Điểm R₀ – Viễn Điểm 8R₀',
    sliderLabel: 'Góc tâm sai θ',
    min: 0, max: 180, step: 5, init: 45, stage4Val: 0,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const fx = 76;
      const fy = 136;
      const r0 = 21;
      const aPx = 4.5 * r0;
      const cPx = 3.5 * r0;
      const bPx = Math.pow(aPx * aPx - cPx * cPx, 0.5);
      const ex = fx + cPx;
      const sx = ex - aPx * Math.cos(rad);
      const sy = fy - bPx * Math.sin(rad);
      const radPrev = Math.max(0, rad - 0.35);
      const sx0 = ex - aPx * Math.cos(radPrev);
      const sy0 = fy - bPx * Math.sin(radPrev);
      const rRatio = Math.hypot(sx - fx, sy - fy) / r0;
      const vNow = 6.0 * Math.pow(Math.max(0.05, 2 / rRatio - 1 / 4.5), 0.5);
      let svg = `<circle cx="${fx}" cy="${fy}" r="${r0}" fill="none" stroke="${C.blue}" stroke-width="1.6" stroke-dasharray="3,2"/>
        <ellipse cx="${ex.toFixed(1)}" cy="${fy}" rx="${aPx.toFixed(1)}" ry="${bPx.toFixed(1)}" fill="rgba(124,58,237,0.08)" stroke="${C.violet}" stroke-width="2.2"/>
        <path d="M ${fx} ${fy} L ${sx0.toFixed(1)} ${sy0.toFixed(1)} L ${sx.toFixed(1)} ${sy.toFixed(1)} Z" fill="rgba(217,119,6,0.22)" stroke="${C.amber}" stroke-width="1"/>
        <line x1="${fx - r0}" y1="${fy}" x2="${(fx + 8 * r0).toFixed(1)}" y2="${fy}" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="3,3"/>
        <line x1="${ex.toFixed(1)}" y1="${(fy - bPx).toFixed(1)}" x2="${ex.toFixed(1)}" y2="${(fy + bPx).toFixed(1)}" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="2,3"/>
        <circle cx="${(ex + cPx).toFixed(1)}" cy="${fy}" r="2.6" fill="none" stroke="${C.muted}"/>
        <circle cx="${fx}" cy="${fy}" r="9.5" fill="${C.blue}" stroke="${C.fg}"/>
        <circle cx="${fx - r0}" cy="${fy}" r="4.5" fill="${C.red}"/>
        <text x="${fx - r0 - 14}" y="${fy + 4}" font-size="9.6" font-weight="800" fill="${C.red}">P</text>
        <circle cx="${(fx + 8 * r0).toFixed(1)}" cy="${fy}" r="4.5" fill="${C.green}"/>
        <text x="${(fx + 8 * r0 + 6).toFixed(1)}" y="${fy + 4}" font-size="9.5" font-weight="800" fill="${C.green}">A(8R₀)</text>
        <line x1="${fx}" y1="${fy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="3,2"/>
        <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="5.5" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="24" y="54" font-size="9.6" font-weight="700" fill="${C.fg}">Tròn gốc: R₀, v₀ = 6.0 km/s</text>`;
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Động Lực Học Kepler</text>
        <text x="328" y="80" font-size="9.4" fill="${C.amber}">Khoảng cách r = ${rRatio.toFixed(2)} R₀</text>`;
      if (st > 0) svg += `<text x="328" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① GM = R₀·v₀²</text>`;
      if (st > 1) svg += `<text x="328" y="122" font-size="9.4" font-weight="700" fill="${C.violet}">② Bảo toàn L: v(A) = v(P) / 8</text>`;
      if (st > 2) svg += `<text x="328" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ a = 4.5R₀ ⇒ v(P) = (4/3)v₀</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'v(P) = 8 km/s (v(A) = 1 km/s)');
      const banners = [
        'Kéo góc quỹ đạo θ từ cận điểm P (0°) ra viễn điểm A (180°) để quan sát bán kính vectơ quét elip Kepler!',
        'Từ quỹ đạo tròn tham chiếu suy ra tích hấp dẫn GM = R₀·v₀² mà không cần biết M.',
        'Tại cận điểm P(R₀) và viễn điểm A(8R₀), vận tốc vuông góc bán kính nên v(A) = v(P) / 8.',
        'Bảo toàn cơ năng (hoặc Vis-Viva với a = 4.5R₀) cho tỉ số bình phương (v(P) / v₀)² = 16 / 9.',
        'Chốt tốc độ phóng tại cận điểm P: v(P) = (4/3) × 6.0 = 8 km/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ngay sau khi phụt động cơ tại <code>P</code>, tàu đạt <code>v<sub>P</sub> = 8 km/s</code> (và chậm dần còn <code>1 km/s</code> tại viễn điểm <code>A</code>).`
        : `<b>Tại góc θ = ${deg}°:</b> Tàu đang cách tâm hành tinh <code>r = ${rRatio.toFixed(2)} R₀</code>; càng ra xa tiêu điểm tàu bay càng chậm theo Định luật II Kepler.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('401-4', 'Mô Hình Tâm Va Chạm (Center of Percussion) Của Thanh Quay Quanh Đầu O', [
    '🖼️ <b>Bước 0/4:</b> Thanh mảnh đồng chất dài <code>L = 1.20 m</code> treo tại trục nhẵn đầu trên <code>O</code> (<code>I<sub>O</sub> = ⅓ML²</code>), chịu xung lực ngang tại <code>P</code>.',
    '👣 <b>Bước 1/4:</b> Gõ quá cao gần khối tâm (<code>x &lt; ⅔L</code>) làm ổ trục <code>O</code> bị giật ngược; gõ quá thấp (<code>x &gt; ⅔L</code>) làm ổ trục bị đẩy xuôi!',
    '🔎 <b>Bước 2/4:</b> Hệ xung lượng: <code>J + J<sub>O</sub> = M·ω·(L/2)</code> và mô-men xung lượng quanh <code>O</code>: <code>J·x = (1/3)ML²·ω</code>.',
    '📐 <b>Bước 3/4:</b> Khi mũi tên phản xung đỏ tại ổ trục <code>O</code> trên hình co về <code>J<sub>O</sub> = 0</code>, chia hai phương trình xung lượng khử sạch <code>J, M, ω</code> cho tỉ số tâm va chạm <code>x = (2/3)L</code>!',
    '🎯 <b>Bước 4/4:</b> Vòng tròn xanh báo hiệu êm tuyệt đối tại ổ trục <code>O</code> xuất hiện khi điểm gõ đặt đúng tâm va chạm ("điểm ngọt") <b>x = (2/3) × 1.20 = 0.80 m</b>!'
  ], {
    header: 'CĐ 401 · Bài 4 — Triệt Tiêu Phản Lực Xung Kích Ổ Trục J(O) = 0 Trên Thanh L = 1.20 m',
    sliderLabel: 'Vị trí gõ x = OP',
    min: 0.20, max: 1.20, step: 0.05, init: 0.55, stage4Val: 0.80,
    fmtVal: (x) => `${x.toFixed(2)} m`,
    render: (st, x) => {
      const yO = 56;
      const lenPx = 156;
      const yP = yO + (x / 1.2) * lenPx;
      const yG = yO + 0.5 * lenPx;
      const jORatio = 1.5 * (x / 1.2) - 1.0;
      let svg = `<rect x="116" y="42" width="60" height="10" fill="url(#hatchGnd)"/>
        <line x1="116" y1="52" x2="176" y2="52" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="146" y1="52" x2="146" y2="222" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="3,3"/>
        <rect x="141" y="${yO}" width="10" height="${lenPx}" rx="4" fill="rgba(2,132,199,0.24)" stroke="${C.blue}" stroke-width="2.2"/>
        <path d="M 134 214 A 95 95 0 0 0 178 206" fill="none" stroke="${C.violet}" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#arrV)"/>
        <circle cx="146" cy="${yO}" r="5.5" fill="${C.fg}"/>
        <circle cx="146" cy="${(yO + (2 / 3) * lenPx).toFixed(1)}" r="3.2" fill="${C.green}"/>
        <line x1="138" y1="${(yO + (2 / 3) * lenPx).toFixed(1)}" x2="154" y2="${(yO + (2 / 3) * lenPx).toFixed(1)}" stroke="${C.green}" stroke-width="1.4"/>
        <text x="160" y="${yO + 6}" font-size="10" font-weight="800" fill="${C.fg}">Trục O</text>
        <circle cx="146" cy="${yG}" r="4" fill="${C.amber}"/>
        <text x="160" y="${yG + 4}" font-size="9.4" font-weight="700" fill="${C.amber}">G (0.60 m)</text>
        ${arrow(76, yP, 138, yP, 'G', 2.6)}
        <circle cx="146" cy="${yP.toFixed(1)}" r="3.2" fill="${C.green}"/>
        <text x="30" y="${(yP + 4).toFixed(1)}" font-size="9.5" font-weight="700" fill="${C.green}">Xung J</text>`;
      if (Math.abs(jORatio) > 0.02) {
        svg += arrow(146, yO, 146 + 58 * jORatio, yO, 'R', 2.4);
        svg += `<text x="34" y="62" font-size="9.3" font-weight="700" fill="${C.red}">Phản xung J(O) ≠ 0</text>`;
      } else {
        svg += `<circle cx="146" cy="${yO}" r="10" fill="none" stroke="${C.green}" stroke-width="2"/>`;
      }
      svg += `<rect x="256" y="42" width="248" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="268" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Phản Xung Tại Ổ Trục O</text>
        <text x="268" y="82" font-size="9.5" fill="${C.fg}">Điểm gõ thử: x = ${x.toFixed(2)} m</text>
        <text x="268" y="101" font-size="9.5" font-weight="700" fill="${Math.abs(jORatio) < 0.02 ? C.green : C.red}">Tỉ số J(O) / J = ${jORatio.toFixed(3)}</text>`;
      if (st > 0) svg += `<text x="268" y="124" font-size="9.4" font-weight="700" fill="${C.violet}">① Tại G(0.60m): J(O) = −0.25·J ≠ 0!</text>`;
      if (st > 1) svg += `<text x="268" y="144" font-size="9.4" font-weight="700" fill="${C.blue}">② J = MωL/2 &amp; Jx = (1/3)ML²ω</text>`;
      if (st > 2) svg += `<text x="268" y="164" font-size="9.4" font-weight="700" fill="${C.green}">③ J(O) = 0 ⇔ x = I(O)/(M·OG) = 2L/3</text>`;
      if (st === 4) svg += ansBadge(268, 188, 220, 'x = 0.80 m (J(O) = 0 tuyệt đối)');
      const banners = [
        'Trượt điểm gõ x dọc theo chiều dài thanh để tìm vị trí làm mũi tên đỏ J(O) trên trục O triệt tiêu về 0!',
        'Gõ tại khối tâm 0.60 m vẫn gây phản xung ngược J(O) = −0.25J làm rung giật ổ trục!',
        'Ghép phương trình động lượng khối tâm và mô-men động lượng quanh trục O khi đặt J(O) = 0.',
        'Rút ra tâm va chạm nằm tại x = (2/3)L bên dưới trục quay O.',
        'Với thanh dài L = 1.20 m, vị trí tâm va chạm chính xác là x = 0.80 m!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Đánh đúng tại <code>x = (2/3)L = 0.80 m</code>, phản lực xung kích ngang tại ổ trục bằng <code>0</code>.`
        : `<b>Đang gõ tại x = ${x.toFixed(2)} m:</b> Hệ số giật ổ trục <code>J<sub>O</sub>/J = ${jORatio.toFixed(3)}</code> ${Math.abs(jORatio) < 0.02 ? '(Điểm ngọt êm tuyệt đối!)' : '(Ổ trục bị giật)'}.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 402: QUÁ TRÌNH ĐOẠN NHIỆT POISSON & CHU TRÌNH CARNOT (4 LABS)
     ======================================================================== */
  registerPrimary('phys_402_adiabat', [
    '🖼️ <b>Bước 0/4:</b> Động cơ nhiệt Carnot thuận nghịch làm việc giữa nguồn nóng <code>t₁ = 227 °C</code> và nguồn lạnh <code>t₂ = 27 °C</code> nhận <code>Q₁ = 1500 J</code>.',
    '👣 <b>Bước 1/4:</b> Đổi sang thang nhiệt động tuyệt đối Kelvin: <code>T₁ = 227 + 273 = 500 K</code> và <code>T₂ = 27 + 273 = 300 K</code>.',
    '🔎 <b>Bước 2/4:</b> Chu trình gồm 2 đường đẳng nhiệt và 2 đường đoạn nhiệt Poisson khép kín không sinh entropy (<code>Q₁/T₁ = |Q₂|/T₂</code>).',
    '📐 <b>Bước 3/4:</b> Quan sát độ mở giữa đường đẳng nhiệt đỏ <code>500 K</code> và xanh <code>300 K</code> trên giản đồ <code>p–V</code>: định lý Carnot cho hiệu suất cực đại <code>η = 1 − 300 / 500 = 0.40 (40%)</code>.',
    '🎯 <b>Bước 4/4:</b> Diện tích miền khép kín màu lục <code>A</code> giữa 4 nhánh Carnot ứng với nhiệt nhận <code>Q₁ = 1500 J</code> chốt công cơ học sinh ra là <b>A = 0.40 × 1500 = 600 J</b>!'
  ], {
    header: 'CĐ 402 · Bài 1 — Chu Trình Carnot Thuận Nghịch (T₁ = 500 K, T₂ = 300 K, Q₁ = 1500 J)',
    sliderLabel: 'Nhiệt độ nguồn lạnh t₂',
    min: 27, max: 177, step: 10, init: 77, stage4Val: 27,
    fmtVal: (tc) => `${tc} °C`,
    render: (st, tc) => {
      const T2 = tc + 273;
      const eta = 1 - T2 / 500;
      const wA = 1500 * eta;
      const q2 = 1500 - wA;
      let svg = `${arrow(52, 214, 52, 46, 'B', 1.6)}${arrow(52, 214, 286, 214, 'B', 1.6)}
        <text x="38" y="54" font-size="10" font-weight="700" fill="${C.fg}">p</text>
        <text x="276" y="230" font-size="10" font-weight="700" fill="${C.fg}">V</text>
        <path d="M 84 68 C 118 92 154 101 192 106 C 216 136 238 158 260 178 C 218 173 176 162 136 140 C 114 118 98 95 84 68 Z" fill="rgba(5,150,105,0.16)" stroke="${C.green}" stroke-width="1"/>
        <path d="M 84 68 C 118 92 154 101 192 106" fill="none" stroke="${C.red}" stroke-width="2.6"/>
        <path d="M 192 106 C 216 136 238 158 260 178" fill="none" stroke="${C.violet}" stroke-width="2.2" stroke-dasharray="4,2"/>
        <path d="M 260 178 C 218 173 176 162 136 140" fill="none" stroke="${C.blue}" stroke-width="2.6"/>
        <path d="M 136 140 C 114 118 98 95 84 68" fill="none" stroke="${C.violet}" stroke-width="2.2" stroke-dasharray="4,2"/>
        <circle cx="84" cy="68" r="3.6" fill="${C.red}"/>
        <circle cx="192" cy="106" r="3.6" fill="${C.red}"/>
        <circle cx="260" cy="178" r="3.6" fill="${C.blue}"/>
        <circle cx="136" cy="140" r="3.6" fill="${C.blue}"/>
        <text x="142" y="82" font-size="9.4" font-weight="700" fill="${C.red}">T₁ = 500 K (Q₁=1500J)</text>
        <text x="148" y="192" font-size="9.4" font-weight="700" fill="${C.blue}">T₂ = ${T2} K</text>
        <text x="168" y="138" font-size="9.8" font-weight="800" fill="${C.green}" text-anchor="middle">A</text>`;
      svg += `<rect x="308" y="42" width="196" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="320" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Dòng Năng Lượng Carnot</text>
        <text x="320" y="80" font-size="9.4" fill="${C.fg}">Đổi thang Kelvin: T₂ = ${tc}+273 = ${T2}K</text>`;
      if (st > 0) svg += `<text x="320" y="102" font-size="9.4" font-weight="700" fill="${C.red}">① Nguồn nóng: T₁ = 227+273 = 500K</text>`;
      if (st > 1) svg += `<text x="320" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② Nguồn lạnh chuẩn: T₂ = 300 K</text>`;
      if (st > 2) svg += `<text x="320" y="142" font-size="9.4" font-weight="700" fill="${C.violet}">③ η = 1 − 300/500 = 40%</text>`;
      if (st === 4) svg += ansBadge(320, 188, 172, 'A = 600 J (Q₂ = 900 J)');
      const banners = [
        'Thay đổi nhiệt độ nguồn lạnh t₂ để thấy chênh lệch nhiệt độ (T₁ − T₂) quyết định diện tích sinh công A!',
        'Luôn cộng 273 để đổi sang Kelvin: t₁ = 227 °C → 500 K và t₂ = 27 °C → 300 K.',
        'Hai đường đoạn nhiệt (nét đứt tím) dốc hơn hai đường đẳng nhiệt khép kín chu trình Carnot.',
        'Hiệu suất nhiệt động cực đại đạt η = (500 − 300) / 500 = 40%.',
        'Công cơ học sinh ra trong mỗi chu trình: A = 0.40 × 1500 J = 600 J!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Giữa <code>500 K</code> và <code>300 K</code>, hiệu suất đạt <code>40%</code> ⇒ Công sinh ra <code>A = 600 J</code>.`
        : `<b>Thử nguồn lạnh t₂ = ${tc} °C (${T2} K):</b> Hiệu suất Carnot tương ứng là <code>${(eta * 100).toFixed(1)}%</code>, nhiệt thải cho nguồn lạnh <code>${q2.toFixed(0)} J</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('402-2', 'Mô Hình Nén Đoạn Nhiệt Thuận Nghịch Poisson pVᵞ = const (γ = 5/3)', [
    '🖼️ <b>Bước 0/4:</b> Khí đơn nguyên tử (<code>γ = 5/3</code>) ở <code>V₁ = 8.0 L, T₁ = 300 K</code> được nén đoạn nhiệt thuận nghịch về <code>V₂ = 1.0 L</code>.',
    '👣 <b>Bước 1/4:</b> Đường đoạn nhiệt Poisson <code>pV<sup>5/3</sup> = const</code> dốc vọt lên cao hơn hẳn đường nén đẳng nhiệt Boyle <code>pV = const</code>!',
    '🔎 <b>Bước 2/4:</b> Kết hợp <code>pV = nRT</code> đưa phương trình Poisson về cặp biến nhiệt độ – thể tích: <code>T·V<sup>γ−1</sup> = const</code>.',
    '📐 <b>Bước 3/4:</b> Với <code>γ − 1 = 5/3 − 1 = 2/3</code> và tỉ số nén <code>V₁ / V₂ = 8 = 2³</code>, hệ số tăng nhiệt độ là <code>8<sup>2/3</sup> = 4</code>.',
    '🎯 <b>Bước 4/4:</b> Tại vạch nén cuối <code>V₂ = 1.0 L</code> nơi đường đỏ Poisson vọt lên <code>32p₁</code> trên đồ thị, hệ thức <code>T₂ = T₁·8<sup>2/3</sup></code> chốt nhiệt độ cuối <b>T₂ = 4 × 300 = 1200 K</b>!'
  ], {
    header: 'CĐ 402 · Bài 2 — So Sánh Đường Nén Đoạn Nhiệt Poisson (γ = 5/3) Với Đường Đẳng Nhiệt',
    sliderLabel: 'Thể tích nén V',
    min: 1.0, max: 8.0, step: 0.5, init: 4.0, stage4Val: 1.0,
    fmtVal: (V) => `${V.toFixed(1)} L`,
    render: (st, V) => {
      const sx = (v) => 58 + v * 28;
      const sy = (pRel) => 202 - 144 * Math.pow(Math.max(0, pRel - 1) / 31, 0.68);
      let adPath = '';
      let isoPath = '';
      for (let v = 1.0; v < 8.05; v += 0.25) {
        const pAd = Math.pow(8 / v, 5 / 3);
        const pIso = 8 / v;
        adPath += (adPath ? ' L ' : 'M ') + `${sx(v).toFixed(1)} ${sy(pAd).toFixed(1)}`;
        isoPath += (isoPath ? ' L ' : 'M ') + `${sx(v).toFixed(1)} ${sy(pIso).toFixed(1)}`;
      }
      const tCur = 300 * Math.pow(8 / V, 2 / 3);
      const pCur = Math.pow(8 / V, 5 / 3);
      let svg = `${arrow(58, 214, 58, 44, 'B', 1.6)}${arrow(58, 214, 298, 214, 'B', 1.6)}
        <text x="42" y="54" font-size="9.8" font-weight="700" fill="${C.fg}">p</text>
        <text x="284" y="230" font-size="9.8" font-weight="700" fill="${C.fg}">V(L)</text>
        <path d="${isoPath}" fill="none" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="114" y1="191" x2="114" y2="175" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="2,2"/>
        <text x="114" y="202" font-size="9.2" fill="${C.muted}" text-anchor="middle">Đẳng nhiệt 300 K</text>
        <path d="${adPath}" fill="none" stroke="${C.red}" stroke-width="2.5"/>
        <line x1="${sx(1)}" y1="211" x2="${sx(1)}" y2="217" stroke="${C.fg}" stroke-width="1.4"/>
        <line x1="${sx(4)}" y1="211" x2="${sx(4)}" y2="217" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(8)}" y1="211" x2="${sx(8)}" y2="217" stroke="${C.fg}" stroke-width="1.4"/>
        <text x="${sx(1)}" y="228" font-size="9.1" fill="${C.muted}" text-anchor="middle">1</text>
        <text x="${sx(4)}" y="228" font-size="9.1" fill="${C.muted}" text-anchor="middle">4</text>
        <text x="${sx(8) - 6}" y="228" font-size="9.1" fill="${C.muted}" text-anchor="middle">8</text>
        <line x1="${sx(1)}" y1="${sy(32).toFixed(1)}" x2="${sx(1)}" y2="214" stroke="${C.red}" stroke-width="1.1" stroke-dasharray="2,3"/>
        <circle cx="${sx(8)}" cy="${sy(1).toFixed(1)}" r="3.8" fill="${C.blue}"/>
        <circle cx="${sx(1)}" cy="${sy(32).toFixed(1)}" r="3.8" fill="${C.red}"/>
        <circle cx="${sx(V).toFixed(1)}" cy="${sy(pCur).toFixed(1)}" r="5.5" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="122" y="72" font-size="9.5" font-weight="700" fill="${C.red}">Poisson pV⁵ᐟ³ = const</text>`;
      svg += `<rect x="314" y="42" width="190" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Trạng Thái Nén Đoạn Nhiệt</text>
        <text x="326" y="80" font-size="9.4" fill="${C.amber}">Tại V = ${V.toFixed(1)} L: p/p₁ = ${pCur.toFixed(1)}</text>`;
      if (st > 0) svg += `<text x="326" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① Q = 0 &amp; Thuận nghịch</text>`;
      if (st > 1) svg += `<text x="326" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② T·Vᵞ⁻¹ = const (γ−1=2/3)</text>`;
      if (st > 2) svg += `<text x="326" y="142" font-size="9.4" font-weight="700" fill="${C.red}">③ (8.0 / 1.0)²ᐟ³ = 4</text>`;
      if (st === 4) svg += ansBadge(326, 188, 166, 'T₂ = 1200 K (p₂ = 32p₁)');
      const banners = [
        'Kéo thể tích V giảm từ 8.0 L về 1.0 L để thấy đường nén đoạn nhiệt đỏ vọt cao gấp 4 lần đường đẳng nhiệt!',
        'Không có nhiệt thoát ra ngoài nên toàn bộ công nén làm tăng trực tiếp nội năng và nhiệt độ khí.',
        'Khử p khỏi pVᵞ = const bằng p = nRT/V cho quy luật T·V²ᐟ³ = const.',
        'Nén thể tích giảm 8 lần làm nhiệt độ tăng 8²ᐟ³ = 4 lần (áp suất tăng 8 × 4 = 32 lần).',
        'Tại V₂ = 1.0 L, nhiệt độ cuối của khối khí đạt T₂ = 1200 K!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Nén đoạn nhiệt thuận nghịch từ <code>8.0 L</code> về <code>1.0 L</code> nâng nhiệt độ lên <code>T₂ = 1200 K</code>.`
        : `<b>Tại V = ${V.toFixed(1)} L:</b> Áp suất đã tăng lên gấp <code>${pCur.toFixed(2)}</code> lần áp suất đầu (trong khi nếu nén đẳng nhiệt chỉ tăng <code>${(8 / V).toFixed(2)}</code> lần).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('402-3', 'Mô Hình Dao Động Đoạn Nhiệt Của Pít-Tông Trong Ống Rüchardt Ngang', [
    '🖼️ <b>Bước 0/4:</b> Quan sát bình cách nhiệt <code>V₀ = 14.0 L</code> chứa khí <code>γ = 1.40, p₀ = 100 kPa</code> thông với ống trụ ngang có tiết diện <code>S = 0.0010 m²</code> và pít-tông <code>m = 0.10 kg</code>.',
    '👣 <b>Bước 1/4:</b> Khi pít-tông lệch đoạn nhỏ <code>x</code>, thể tích biến thiên <code>ΔV = S·x ≪ V₀</code> làm áp suất biến thiên đoạn nhiệt.',
    '🔎 <b>Bước 2/4:</b> Vi phân lôgarit <code>pV<sup>γ</sup> = const</code> cho <code>Δp = −(γp₀S / V₀)·x</code> ⇒ Lực hồi phục <code>Fₓ = −(γp₀S² / V₀)·x</code>!',
    '📐 <b>Bước 3/4:</b> Khối khí đóng vai trò lò xo có độ cứng <code>k<sub>khí</sub> = (1.40 × 10⁵ × 10⁻⁶)/(1.40 × 10⁻²) = 10 N/m</code>.',
    '🎯 <b>Bước 4/4:</b> Thay độ cứng lò xo khí đoạn nhiệt <code>k<sub>khí</sub> = 10 N/m</code> và khối lượng pít-tông trên ống Rüchardt vào <code>ω = √(k<sub>khí</sub> / m)</code> chốt tần số góc <b>ω = 10 rad/s</b>!'
  ], {
    header: 'CĐ 402 · Bài 3 — Lò Xo Khí Đoạn Nhiệt Rüchardt (V₀ = 14 L, γ = 1.40, S = 10 cm², m = 0.10 kg)',
    sliderLabel: 'Pha dao động pít-tông',
    min: 0, max: 360, step: 10, init: 40, stage4Val: 180,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const xPx = 22 * Math.cos((deg * Math.PI) / 180);
      const px = 216 + xPx;
      let svg = `<rect x="28" y="64" width="128" height="142" rx="18" fill="rgba(2,132,199,0.16)" stroke="${C.blue}" stroke-width="2.2"/>
        <circle cx="54" cy="88" r="2.8" fill="${C.blue}"/><circle cx="96" cy="82" r="2.8" fill="${C.blue}"/><circle cx="132" cy="94" r="2.8" fill="${C.blue}"/>
        <circle cx="52" cy="176" r="2.8" fill="${C.blue}"/><circle cx="92" cy="184" r="2.8" fill="${C.blue}"/><circle cx="134" cy="174" r="2.8" fill="${C.blue}"/>
        <path d="M 176 74 Q 196 58 216 74 T 256 74" fill="none" stroke="${C.amber}" stroke-width="1.6"/>
        <line x1="156" y1="118" x2="290" y2="118" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="156" y1="152" x2="290" y2="152" stroke="${C.fg}" stroke-width="2.2"/>
        <rect x="152" y="120" width="10" height="30" fill="rgba(2,132,199,0.16)"/>
        <line x1="216" y1="98" x2="216" y2="174" stroke="${C.muted}" stroke-dasharray="3,3"/>
        <rect x="${(px - 9).toFixed(1)}" y="120" width="18" height="30" rx="3" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.5"/>
        <text x="92" y="126" font-size="10" font-weight="700" fill="${C.blue}" text-anchor="middle">V₀ = 14.0 L</text>
        <text x="92" y="146" font-size="9.5" font-weight="700" fill="${C.violet}" text-anchor="middle">γ = 1.40, p₀ = 10⁵Pa</text>
        <text x="216" y="190" font-size="9.3" fill="${C.fg}" text-anchor="middle">S=10cm², m=0.10kg</text>`;
      if (Math.abs(xPx) > 2) svg += arrow(px, 135, px - xPx * 1.4, 135, 'R', 2.2);
      svg += `<rect x="312" y="42" width="192" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Tuyến Tính Hóa Poisson</text>
        <text x="324" y="80" font-size="9.4" fill="${C.muted}">S = 10⁻³ m² ⇒ S² = 10⁻⁶ m⁴</text>`;
      if (st > 0) svg += `<text x="324" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① Δp / p₀ = −γ · (S·x / V₀)</text>`;
      if (st > 1) svg += `<text x="324" y="122" font-size="9.4" font-weight="700" fill="${C.red}">② F = Δp·S = −(γp₀S²/V₀)·x</text>`;
      if (st > 2) svg += `<text x="324" y="142" font-size="9.4" font-weight="700" fill="${C.blue}">③ k(hd) = 10 N/m (có γ = 1.4!)</text>`;
      if (st === 4) svg += ansBadge(324, 188, 168, 'ω = 10 rad/s');
      const banners = [
        'Kéo pha dao động để quan sát lực hồi phục đỏ Δp·S luôn hướng ngược về vị trí cân bằng!',
        'Dao động diễn ra nhanh trong bình cách nhiệt nên áp suất tuân theo Poisson chứ không phải Boyle!',
        'Độ cứng lò xo khí k(hd) = γp₀S²/V₀ lớn gấp γ = 1.40 lần so với giả định đẳng nhiệt sai của Newton.',
        'Đổi chuẩn SI: k(hd) = (1.40 × 10⁵ × 10⁻⁶) / (1.40 × 10⁻²) = 10.0 N/m.',
        'Chia cho khối lượng pít-tông m = 0.10 kg: ω = √(10.0 / 0.10) = 10 rad/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Độ cứng đoạn nhiệt <code>k<sub>eff</sub> = 10 N/m</code> cho tần số góc <code>ω = √(10/0.10) = 10 rad/s</code>.`
        : `<b>Pha φ = ${deg}°:</b> Khi pít-tông nén vào trong (<code>x &lt; 0</code>), áp suất tăng đoạn nhiệt đẩy pít-tông ra; khi dãn ra ngoài, áp suất khí quyển <code>p₀</code> đẩy pít-tông trở lại.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('402-4', 'Mô Hình Nén Cách Nhiệt Bất Thuận Nghịch Khi Buông Đột Ngột Gia Trọng 2m₀', [
    '🖼️ <b>Bước 0/4:</b> Khí đơn nguyên tử ở <code>T₁ = 300 K</code> dưới pít-tông <code>m₀</code> trong chân không; đặt thêm <code>2m₀</code> rồi buông đột ngột!',
    '👣 <b>Bước 1/4:</b> Pít-tông lao xuống dao động tắt dần do ma sát nhớt nội tại — quá trình <b>bất thuận nghịch</b> (<code>ΔS &gt; 0</code>, cấm dùng Poisson!).',
    '🔎 <b>Bước 2/4:</b> Khi dừng hẳn cân bằng cuối, áp suất khí nâng khối <code>3m₀</code> nên <code>p₂ = 3p₁</code>; công trọng lực là <code>p₂(V₁ − V₂)</code>.',
    '📐 <b>Bước 3/4:</b> Nguyên lý I toàn cục (<code>Q = 0</code>): <code>3p₁(V₁ − V₂) = (3/2)(p₂V₂ − p₁V₁) ⇒ 3 − T₂/T₁ = 1.5(T₂/T₁ − 1)</code>.',
    '🎯 <b>Bước 4/4:</b> Nhiệt độ cân bằng cuối là <b>T₂ = (9/5) × 300 = 540 K</b> (cao hơn hẳn mức Poisson 465.6 K)!'
  ], {
    header: 'CĐ 402 · Bài 4 — Nén Đột Ngột Bất Thuận Nghịch (p₁ → 3p₁) So Với Giới Hạn Thuận Nghịch Poisson',
    sliderLabel: 'Tiến trình tắt dần',
    min: 0, max: 100, step: 4, init: 28, stage4Val: 100,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const f = u / 100;
      const volRatio = 0.6 + 0.4 * Math.exp(-3.5 * f) * Math.cos(9 * f);
      const hGas = 115 * volRatio;
      const py = 212 - hGas;
      let damp = '';
      for (let k = 0; k < 51; k++) {
        const z = k / 50;
        const vr = 0.6 + 0.4 * Math.exp(-3.5 * z) * Math.cos(9 * z);
        const gx = 176 + z * 116;
        const gy = 200 - vr * 110;
        damp += (k === 0 ? 'M ' : ' L ') + `${gx.toFixed(1)} ${gy.toFixed(1)}`;
      }
      let svg = `<rect x="38" y="54" width="96" height="160" rx="4" fill="none" stroke="${C.fg}" stroke-width="2.2"/>
        <rect x="40" y="${py.toFixed(1)}" width="92" height="${hGas.toFixed(1)}" fill="rgba(220,38,38,0.18)"/>
        <circle cx="58" cy="${(py + hGas * 0.35).toFixed(1)}" r="2.6" fill="${C.red}"/>
        <circle cx="88" cy="${(py + hGas * 0.28).toFixed(1)}" r="2.6" fill="${C.red}"/>
        <circle cx="114" cy="${(py + hGas * 0.42).toFixed(1)}" r="2.6" fill="${C.red}"/>
        <circle cx="68" cy="${(py + hGas * 0.62).toFixed(1)}" r="2.6" fill="${C.red}"/>
        <circle cx="106" cy="${(py + hGas * 0.66).toFixed(1)}" r="2.6" fill="${C.red}"/>
        <rect x="40" y="${(py - 8).toFixed(1)}" width="92" height="8" fill="${C.blue}" stroke="${C.fg}"/>
        <rect x="54" y="${(py - 26).toFixed(1)}" width="64" height="18" rx="3" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="86" y="${(py - 13).toFixed(1)}" font-size="9.2" font-weight="800" fill="#111827" text-anchor="middle">+2m₀</text>
        <text x="86" y="202" font-size="9.3" font-weight="700" fill="${C.red}" text-anchor="middle">i=3, T₁=300K</text>
        <rect x="168" y="64" width="134" height="148" rx="6" fill="${C.alt}" stroke="${C.border}"/>
        <line x1="176" y1="90" x2="176" y2="202" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="176" y1="202" x2="294" y2="202" stroke="${C.muted}" stroke-width="1.2"/>
        <text x="176" y="80" font-size="9.3" font-weight="700" fill="${C.fg}">Dao động tắt dần V(t)</text>
        <line x1="176" y1="${200 - 0.6 * 110}" x2="294" y2="${200 - 0.6 * 110}" stroke="${C.green}" stroke-dasharray="3,2"/>
        <path d="${damp}" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <circle cx="${(176 + f * 116).toFixed(1)}" cy="${(200 - volRatio * 110).toFixed(1)}" r="4.5" fill="${C.amber}"/>`;
      svg += `<rect x="314" y="42" width="190" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="60" font-size="10" font-weight="700" fill="${C.fg}">Phân Biệt Nguyên Lý I &amp; II</text>
        <text x="326" y="80" font-size="9.3" fill="${C.red}">Bẫy Poisson sai: 465.6 K (Cấm!)</text>`;
      if (st > 0) svg += `<text x="326" y="102" font-size="9.3" font-weight="700" fill="${C.violet}">① Tắt dần nhớt ⇒ Bất thuận nghịch</text>`;
      if (st > 1) svg += `<text x="326" y="122" font-size="9.3" font-weight="700" fill="${C.blue}">② Cân bằng cuối: p₂ = 3·p₁</text>`;
      if (st > 2) svg += `<text x="326" y="142" font-size="9.3" font-weight="700" fill="${C.green}">③ 3 − T₂/T₁ = 1.5·(T₂/T₁ − 1)</text>`;
      if (st === 4) svg += ansBadge(326, 188, 166, 'T₂ = 540 K (V₂ = 0.6 V₁)');
      const banners = [
        'Kéo tiến trình tắt dần để thấy pít-tông dao động quanh vị trí cân bằng mới rồi biến động năng dư thành nội năng!',
        'Quá trình cách nhiệt (Q = 0) nhưng thả đột ngột là bất thuận nghịch nên pVᵞ = const hoàn toàn không đúng!',
        'Bảo toàn năng lượng giữa trạng thái đầu và trạng thái dừng cuối: ΔU = A(trọng lực) = p₂(V₁ − V₂).',
        'Chia cho p₁V₁: (5/2)(T₂ / T₁) = 9/2 ⇒ T₂ / T₁ = 9/5 = 1.80.',
        'Nhiệt độ cuối đạt T₂ = 540 K (nóng hơn nén thuận nghịch 74.4 K do tiêu tán ma sát nhớt)!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Giải bằng Nguyên lý I toàn cục cho <code>V₂ = 0.60 V₁</code> và <code>T₂ = (9/5)×300 = 540 K</code>.`
        : `<b>Tại tiến trình ${u}%:</b> Tỉ số thể tích tức thời <code>V(t)/V₁ ≈ ${volRatio.toFixed(2)}</code> đang dao động tắt dần về mốc cân bằng <code>p₂ = 3p₁</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 403: THANH DẪN TRƯỢT TRONG TỪ TRƯỜNG & CỰC TRỊ RLC (4 LABS)
     ======================================================================== */
  registerPrimary('phys_403_induct', [
    '🖼️ <b>Bước 0/4:</b> Quan sát thanh dẫn <code>m = 0.20 kg</code> trượt dọc hai ray nghiêng nhẵn <code>α = 30°</code> cách nhau <code>L = 1.0 m</code> khép kín qua điện trở tải <code>R</code> trong từ trường vuông góc <code>B = 1.0 T</code>.',
    '👣 <b>Bước 1/4:</b> Khi thanh trượt với vận tốc <code>v</code>, suất điện động <code>e = BLv</code> sinh dòng cảm ứng <code>I = BLv / R</code>.',
    '🔎 <b>Bước 2/4:</b> Lực từ Ampère <code>F<sub>t</sub> = BIL = (B²L² / R)·v</code> hướng ngược lên dọc mặt ray, tăng tỉ lệ thuận với vận tốc!',
    '📐 <b>Bước 3/4:</b> Gia tốc triệt tiêu (<code>a → 0</code>) khi lực hãm từ cân bằng thành phần trọng lực <code>mg·sin 30° = 1.0 N</code>.',
    '🎯 <b>Bước 4/4:</b> Khi đường cong <code>v(t)</code> chạm đường tiệm cận ngang và mũi tên lực từ cân bằng <code>mg·sin 30°</code>, tốc độ ổn định cực đại chốt tại <b>v<sub>max</sub> = mgR·sin α / (B²L²) = 2 m/s</b>!'
  ], {
    header: 'CĐ 403 · Bài 1 — Phanh Điện Từ Thanh Dẫn Trên Ray Nghiêng 30° (B = 1 T, R = 2 Ω)',
    sliderLabel: 'Thời gian chuẩn t/τ',
    min: 0.0, max: 4.5, step: 0.3, init: 0.9, stage4Val: 4.5,
    fmtVal: (tt) => `${tt.toFixed(1)} τ`,
    render: (st, tt) => {
      const f = 1 - Math.exp(-tt);
      const vNow = 2.0 * f;
      const ft = 1.0 * f;
      let curve = '';
      for (let z = 0; z < 4.6; z += 0.3) {
        const gx = 194 + z * 24;
        const gy = 198 - 82 * (1 - Math.exp(-z));
        curve += (curve ? ' L ' : 'M ') + `${gx.toFixed(1)} ${gy.toFixed(1)}`;
      }
      const tFrac = tt / 4.5;
      const rx = 68 + 54 * tFrac;
      const ry = 101.8 + 31.4 * tFrac;
      const bx = rx + 8;
      const by = ry - 8;
      const uxR = 0.864;
      const uyR = 0.503;
      let svg = `<line x1="34" y1="82" x2="168" y2="160" stroke="${C.fg}" stroke-width="2.4"/>
        <line x1="50" y1="66" x2="184" y2="144" stroke="${C.fg}" stroke-width="2.4"/>
        <line x1="34" y1="82" x2="50" y2="66" stroke="${C.fg}" stroke-width="2"/>
        <g transform="translate(42,74) rotate(-45)"><rect x="-12" y="-6" width="24" height="12" rx="2" fill="${C.card}" stroke="${C.amber}" stroke-width="1.7"/></g>
        <text x="24" y="55" font-size="9.3" font-weight="700" fill="${C.amber}">R = 2 Ω</text>
        <circle cx="138" cy="74" r="5.5" fill="none" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="134" y1="70" x2="142" y2="78" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="142" y1="70" x2="134" y2="78" stroke="${C.violet}" stroke-width="1.3"/>
        <circle cx="60" cy="154" r="5.5" fill="none" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="56" y1="150" x2="64" y2="158" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="64" y1="150" x2="56" y2="158" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx + 16).toFixed(1)}" y2="${(ry - 16).toFixed(1)}" stroke="${C.blue}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.8" fill="${C.fg}"/>
        ${arrow(bx, by, bx + 32 * uxR, by + 32 * uyR, 'G', 2.3)}
        <text x="${(bx + 26 * uxR).toFixed(1)}" y="${(by + 32 * uyR + 13).toFixed(1)}" font-size="9.2" font-weight="800" fill="${C.green}" text-anchor="middle">mg·sinα</text>
        ${ft > 0.03 ? `${arrow(bx, by, bx - (7 + 25 * f) * uxR, by - (7 + 25 * f) * uyR, 'R', 2.3)}<text x="${(bx - (9 + 25 * f) * uxR - 3).toFixed(1)}" y="${(by - (7 + 25 * f) * uyR - 5).toFixed(1)}" font-size="9.4" font-weight="800" fill="${C.red}" text-anchor="end">Fₜ</text>` : ''}
        <text x="26" y="198" font-size="9.4" font-weight="700" fill="${C.violet}">B = 1.0 T ⊥ mặt ray, α = 30°</text>
        <rect x="184" y="88" width="126" height="126" rx="6" fill="${C.alt}" stroke="${C.border}"/>
        <text x="192" y="104" font-size="9.2" font-weight="700" fill="${C.fg}">Đường tiệm cận v(t)</text>
        <line x1="194" y1="116" x2="302" y2="116" stroke="${C.green}" stroke-dasharray="3,2"/>
        <path d="${curve}" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="${(194 + tt * 24).toFixed(1)}" cy="${(198 - 82 * f).toFixed(1)}" r="4.5" fill="${C.amber}"/>`;
      svg += `<rect x="320" y="42" width="184" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="332" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Cân Bằng Lực Dọc Ray</text>
        <text x="332" y="80" font-size="9.4" fill="${C.green}">mg·sin 30° = 1.00 N</text>
        <text x="332" y="98" font-size="9.4" fill="${C.red}">Lực từ Fₜ = ${ft.toFixed(2)} N</text>`;
      if (st > 0) svg += `<text x="332" y="120" font-size="9.4" font-weight="700" fill="${C.violet}">① e = BLv ⇒ I = BLv / R</text>`;
      if (st > 1) svg += `<text x="332" y="140" font-size="9.4" font-weight="700" fill="${C.red}">② Fₜ = (B²L² / R)·v</text>`;
      if (st > 2) svg += `<text x="332" y="160" font-size="9.4" font-weight="700" fill="${C.blue}">③ a = 0 ⇔ Fₜ = mg·sin α</text>`;
      if (st === 4) svg += ansBadge(332, 188, 160, 'vₘₐₓ = 2 m/s');
      const banners = [
        'Kéo thời gian t/τ để thấy lực từ đỏ Fₜ lớn dần lên cân bằng khít với trọng lực kéo xanh mg·sin 30°!',
        'Cảm ứng Faraday kết hợp định luật Ohm tạo lực hãm nhớt điện từ tỉ lệ bậc nhất với vận tốc.',
        'Ở chế độ ổn định, công suất trọng lực chuyển hóa 100% thành công suất nhiệt Joule trên R.',
        'Thay số: vₘₐₓ = (0.20 × 10 × 2.0 × 0.5) / (1.0² × 1.0²).',
        'Chốt tốc độ giới hạn ổn định của thanh dẫn: vₘₐₓ = 2 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi <code>F<sub>t</sub> = mg·sin 30° = 1.0 N</code>, thanh trượt đều với <code>v<sub>max</sub> = 2 m/s</code>.`
        : `<b>Tại t = ${tt.toFixed(1)}τ:</b> Lực hãm từ đạt <code>F<sub>t</sub> = ${ft.toFixed(2)} N</code> trên mức kéo <code>1.00 N</code>, gia tốc còn lại <code>${(5 * (1 - f)).toFixed(2)} m/s²</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('403-2', 'Mô Hình Khối Lượng Quán Tính Điện Từ Khi Ray Từ Khép Mạch Qua Tụ C', [
    '🖼️ <b>Bước 0/4:</b> Thanh dẫn <code>m = 1.0 kg</code> được kéo bởi <code>F = 6.0 N</code> trên hai ray ngang (<code>L = 1.0 m, B = 2.0 T</code>) nối siêu tụ <code>C = 0.25 F</code>.',
    '👣 <b>Bước 1/4:</b> Tụ luôn được nạp tới điện áp cảm ứng <code>u<sub>C</sub> = BLv</code> nên điện tích tức thời là <code>q(t) = CBL·v(t)</code>.',
    '🔎 <b>Bước 2/4:</b> Dòng nạp tụ <code>I = dq/dt = CBL·a</code> tỉ lệ với <b>gia tốc a</b> chứ không tỉ lệ với vận tốc!',
    '📐 <b>Bước 3/4:</b> Phương trình Newton <code>F − B²L²C·a = m·a</code> chứng minh tụ tạo thêm khối lượng điện từ <code>m<sub>đt</sub> = B²L²C = 1.0 kg</code>.',
    '🎯 <b>Bước 4/4:</b> Thanh chuyển động nhanh dần đều với gia tốc không đổi <b>a = 6.0 / (1.0 + 1.0) = 3 m/s²</b>!'
  ], {
    header: 'CĐ 403 · Bài 2 — Ray Ngang Nối Siêu Tụ C = 0.25 F (F = 6 N, B = 2 T, L = 1 m, m = 1 kg)',
    sliderLabel: 'Thời gian kéo t',
    min: 0.2, max: 2.6, step: 0.2, init: 0.8, stage4Val: 2.0,
    fmtVal: (t) => `${t.toFixed(1)} s`,
    render: (st, t) => {
      const rx = 102 + t * 50;
      const vNow = 3.0 * t;
      let svg = `<line x1="72" y1="86" x2="296" y2="86" stroke="${C.fg}" stroke-width="2.4"/>
        <line x1="72" y1="176" x2="296" y2="176" stroke="${C.fg}" stroke-width="2.4"/>
        <circle cx="98" cy="110" r="5.5" fill="none" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="94" y1="106" x2="102" y2="114" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="102" y1="106" x2="94" y2="114" stroke="${C.violet}" stroke-width="1.3"/>
        <circle cx="98" cy="154" r="5.5" fill="none" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="94" y1="150" x2="102" y2="158" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="102" y1="150" x2="94" y2="158" stroke="${C.violet}" stroke-width="1.3"/>
        <line x1="72" y1="86" x2="72" y2="123" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="58" y1="123" x2="86" y2="123" stroke="${C.blue}" stroke-width="3.2"/>
        <line x1="58" y1="139" x2="86" y2="139" stroke="${C.blue}" stroke-width="3.2"/>
        <line x1="72" y1="139" x2="72" y2="176" stroke="${C.fg}" stroke-width="2.2"/>
        <text x="53" y="134" font-size="9.2" font-weight="700" fill="${C.blue}" text-anchor="end">C=0.25F</text>
        <rect x="${(rx - 4).toFixed(1)}" y="78" width="8" height="106" rx="3" fill="${C.amber}" stroke="${C.fg}" stroke-width="1.4"/>
        ${arrow(rx + 6, 131, rx + 48, 131, 'G', 2.5)}
        <text x="${(rx + 12).toFixed(1)}" y="122" font-size="9.5" font-weight="700" fill="${C.green}">F = 6 N</text>
        ${st > 1 ? `${arrow(rx - 6, 131, rx - 32, 131, 'R', 2.2)}<text x="${(rx - 19).toFixed(1)}" y="122" font-size="9.3" font-weight="700" fill="${C.red}" text-anchor="middle">Fₜ</text>` : ''}
        <text x="72" y="64" font-size="9.5" font-weight="700" fill="${C.violet}">⊗ B = 2.0 T · L = 1.0 m · m = 1.0 kg</text>
        <text x="72" y="206" font-size="9.4" fill="${C.blue}">v(t) tăng tuyến tính — KHÔNG có vận tốc giới hạn!</text>`;
      svg += `<rect x="314" y="42" width="190" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Hiệu Ứng Quán Tính Điện Từ</text>
        <text x="326" y="80" font-size="9.4" fill="${C.amber}">Điện áp tụ u(C) = BLv = ${(2 * vNow).toFixed(1)} V</text>`;
      if (st > 0) svg += `<text x="326" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① q = C·B·L·v</text>`;
      if (st > 1) svg += `<text x="326" y="122" font-size="9.4" font-weight="700" fill="${C.red}">② I = dq/dt = C·B·L·a = const!</text>`;
      if (st > 2) svg += `<text x="326" y="142" font-size="9.4" font-weight="700" fill="${C.violet}">③ m(đt) = B²L²C = 1.0 kg</text>`;
      if (st === 4) svg += ansBadge(326, 188, 166, 'a = 3 m/s² (I = 1.5 A)');
      const banners = [
        'Kéo thời gian t: điện áp tụ u(C) = BLv tăng không ngừng nên dòng nạp tụ luôn khác 0!',
        'Đạo hàm điện tích q = CBLv cho dòng cảm ứng I = CBL(dv/dt) = CBLa.',
        'Lực cản Ampère Fₜ = BIL = (B²L²C)·a đóng vai trò y hệt lực quán tính của khối lượng phụ!',
        'Khối lượng điện từ B²L²C = 2² × 1² × 0.25 = 1.0 kg cộng vào m = 1.0 kg.',
        'Gia tốc không đổi của thanh dẫn: a = 6.0 / (1.0 + 1.0) = 3 m/s²!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tổng quán tính hiệu dụng <code>m + B²L²C = 2.0 kg</code> cho gia tốc không đổi <code>a = 3 m/s²</code>.`
        : `<b>Tại t = ${t.toFixed(1)} s:</b> Điện áp siêu tụ đang tăng tuyến tính, chia đều công lực kéo cho động năng thanh và năng lượng điện trường tụ.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('403-3', 'Mô Hình Đường Cong Cực Trị U(C)(Z(C)) & Giản Đồ Vectơ Vuông Pha RLC', [
    '🖼️ <b>Bước 0/4:</b> Mạch <code>RLC</code> nối tiếp có <code>U = 120 V, R = 60 Ω, Z<sub>L</sub> = 80 Ω</code> và tụ <code>C</code> biến thiên (<code>Z<sub>C</sub></code> thay đổi).',
    '👣 <b>Bước 1/4:</b> Tại cộng hưởng <code>Z<sub>C</sub> = Z<sub>L</sub> = 80 Ω</code>, <code>I<sub>max</sub> = 2.0 A</code> mới chỉ cho <code>U<sub>C</sub> = 160 V</code> (vẫn đang trên sườn đi lên!).',
    '🔎 <b>Bước 2/4:</b> Trên giản đồ vectơ Fresnel bên phải, cạnh huyền của cụm điện trở – cuộn cảm cố định có tổng trở không đổi <code>Z<sub>RL</sub> = √(R² + Z<sub>L</sub>²) = √(60² + 80²) = 100 Ω</code>.',
    '📐 <b>Bước 3/4:</b> Quan sát góc vuông xuất hiện giữa vectơ <code>U<sub>RL</sub></code> và điện áp nguồn <code>U</code> trên giản đồ Fresnel: đỉnh <code>U<sub>C,max</sub></code> đạt được tại <code>Z<sub>C</sub> = Z<sub>RL</sub>² / Z<sub>L</sub> = 125 Ω</code>.',
    '🎯 <b>Bước 4/4:</b> Chấm đỉnh cao nhất trên đường cong <code>U<sub>C</sub>(Z<sub>C</sub>)</code> vượt hẳn mức cộng hưởng xác nhận điện áp tụ cực đại <b>U<sub>C,max</sub> = U·Z<sub>RL</sub> / R = 120 × 100 / 60 = 200 V</b>!'
  ], {
    header: 'CĐ 403 · Bài 3 — Đỉnh Điện Áp Tụ Điện U(C)(Z(C)) Vượt Trên Điểm Cộng Hưởng (U = 120 V)',
    sliderLabel: 'Dung kháng Z(C)',
    min: 40, max: 180, step: 5, init: 80, stage4Val: 125,
    fmtVal: (zc) => `${zc} Ω`,
    render: (st, zc) => {
      const zTot = Math.hypot(60, 80 - zc);
      const uc = (120 * zc) / zTot;
      const sx = (z) => 42 + (z - 30) * 0.88;
      const sy = (u) => 208 - u * 0.72;
      let curve = '';
      for (let z = 35; z < 185; z += 5) {
        const uz = (120 * z) / Math.hypot(60, 80 - z);
        curve += (curve ? ' L ' : 'M ') + `${sx(z).toFixed(1)} ${sy(uz).toFixed(1)}`;
      }
      const iNow = 120 / zTot;
      const kPh = 0.35;
      const oxP = 204;
      const oyP = 128;
      const xRP = oxP + iNow * 60 * kPh;
      const yRLP = oyP - iNow * 80 * kPh;
      const yTotP = yRLP + uc * kPh;
      const isOpt = Math.abs(zc - 125) < 2;
      let svg = `${arrow(42, 210, 42, 46, 'B', 1.6)}${arrow(42, 208, 182, 208, 'B', 1.6)}
        <text x="18" y="54" font-size="9.2" font-weight="700" fill="${C.fg}">U(C)</text>
        <text x="158" y="225" font-size="9.2" font-weight="700" fill="${C.fg}">Z(C)</text>
        <line x1="42" y1="${sy(200).toFixed(1)}" x2="${sx(125).toFixed(1)}" y2="${sy(200).toFixed(1)}" stroke="${C.green}" stroke-width="1.1" stroke-dasharray="2.5,2.5"/>
        <text x="38" y="${(sy(200) + 3).toFixed(1)}" font-size="9.0" font-weight="700" fill="${C.green}" text-anchor="end">200</text>
        <line x1="${sx(80).toFixed(1)}" y1="208" x2="${sx(80).toFixed(1)}" y2="${sy(160).toFixed(1)}" stroke="${C.amber}" stroke-dasharray="3,3"/>
        <text x="${sx(80).toFixed(1)}" y="223" font-size="9.0" fill="${C.amber}" text-anchor="middle">80</text>
        <line x1="${sx(125).toFixed(1)}" y1="208" x2="${sx(125).toFixed(1)}" y2="${sy(200).toFixed(1)}" stroke="${C.green}" stroke-dasharray="4,2"/>
        <text x="${sx(125).toFixed(1)}" y="223" font-size="9.0" font-weight="700" fill="${C.green}" text-anchor="middle">125</text>
        <path d="${curve}" fill="none" stroke="${C.blue}" stroke-width="2.3"/>
        <circle cx="${sx(80).toFixed(1)}" cy="${sy(160).toFixed(1)}" r="3.3" fill="${C.amber}"/>
        <circle cx="${sx(125).toFixed(1)}" cy="${sy(200).toFixed(1)}" r="3.3" fill="${C.green}"/>
        <circle cx="${sx(zc).toFixed(1)}" cy="${sy(uc).toFixed(1)}" r="5.2" fill="${isOpt ? C.green : C.amber}" stroke="${C.fg}"/>
        <rect x="188" y="42" width="122" height="186" rx="7" fill="${C.alt}" stroke="${C.border}"/>
        <text x="249" y="56" font-size="9.4" font-weight="700" fill="${C.fg}" text-anchor="middle">Giản Đồ Fresnel</text>
        <polygon points="${oxP},${oyP} ${xRP.toFixed(1)},${yRLP.toFixed(1)} ${xRP.toFixed(1)},${yTotP.toFixed(1)}" fill="${isOpt ? 'rgba(5,150,105,0.14)' : 'rgba(124,58,237,0.09)'}"/>
        <line x1="196" y1="${oyP}" x2="296" y2="${oyP}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,2" marker-end="url(#arrB)"/>
        <text x="302" y="${oyP - 4}" font-size="9.1" font-weight="700" fill="${C.blue}" text-anchor="end">I</text>
        ${arrow(oxP, oyP, xRP, oyP, 'A', 2.0)}
        <text x="${((oxP + xRP) / 2 + 4).toFixed(1)}" y="${oyP - 4}" font-size="9.0" font-weight="700" fill="${C.amber}" text-anchor="middle">U(R)</text>
        <line x1="${xRP.toFixed(1)}" y1="${oyP}" x2="${xRP.toFixed(1)}" y2="${yRLP.toFixed(1)}" stroke="${C.blue}" stroke-width="1.4" stroke-dasharray="2.5,2" marker-end="url(#arrB)"/>
        <text x="${(xRP - 5).toFixed(1)}" y="${((oyP + yRLP) / 2 + 4).toFixed(1)}" font-size="9.0" font-weight="700" fill="${C.blue}" text-anchor="end">U(L)</text>
        ${arrow(oxP, oyP, xRP, yRLP, 'V', 2.1)}
        <text x="${(xRP - 2).toFixed(1)}" y="${(yRLP - 5).toFixed(1)}" font-size="9.1" font-weight="800" fill="${C.violet}" text-anchor="end">U(RL)</text>
        ${arrow(xRP + 2.5, yRLP, xRP + 2.5, yTotP, 'G', 2.2)}
        <text x="${(xRP + 8).toFixed(1)}" y="${((yRLP + yTotP) / 2 + 3).toFixed(1)}" font-size="9.1" font-weight="800" fill="${C.green}">U(C)</text>
        ${arrow(oxP, oyP, xRP, yTotP, 'R', 2.0)}
        <text x="${((oxP + xRP) / 2 - 4).toFixed(1)}" y="${((oyP + yTotP) / 2 + 12).toFixed(1)}" font-size="9.1" font-weight="800" fill="${C.red}" text-anchor="end">U</text>
        ${isOpt ? `<polyline points="208.2,122.4 213.8,126.6 209.6,132.2" fill="none" stroke="${C.green}" stroke-width="1.6"/>` : ''}
        <text x="249" y="218" font-size="9.0" font-weight="700" fill="${isOpt ? C.green : C.muted}" text-anchor="middle">${isOpt ? '★ U(RL) ⊥ U (90°)' : 'Kéo tới Z(C) = 125 Ω'}</text>`;
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="60" font-size="10.0" font-weight="700" fill="${C.fg}">Cực Đại Điện Áp Tụ Điện</text>
        <text x="326" y="80" font-size="9.3" fill="${C.blue}">Z(C)=${zc} Ω ⇒ U(C)=${uc.toFixed(1)} V</text>`;
      if (st > 0) svg += `<text x="326" y="102" font-size="9.3" font-weight="700" fill="${C.amber}">① CH 80Ω chỉ cho 160 V!</text>`;
      if (st > 1) svg += `<text x="326" y="122" font-size="9.3" font-weight="700" fill="${C.violet}">② Z(RL) = √(60²+80²) = 100 Ω</text>`;
      if (st > 2) svg += `<text x="326" y="142" font-size="9.3" font-weight="700" fill="${C.green}">③ U(RL)⊥U: Z(C)=100²/80=125Ω</text>`;
      if (st === 4) svg += ansBadge(326, 188, 168, 'U(C,max) = 200 V');
      const banners = [
        'Kéo Z(C) tăng vượt qua điểm cộng hưởng 80 Ω để thấy U(C) vẫn tiếp tục leo lên đỉnh cao hơn hẳn 160 V!',
        'Tại Z(C) = 80 Ω dòng điện đạt đỉnh nhưng tích I·Z(C) chưa đạt cực đại.',
        'Cạnh Z(RL) = 100 Ω tạo góc lệch cos φ(RL) = R / Z(RL) = 60 / 100 = 0.60.',
        'Đường kính đường tròn ngoại tiếp tam giác điện áp là U / cos φ(RL) = 120 / 0.60.',
        'Đạt cực đại tại Z(C) = 125 Ω với điện áp hiệu dụng U(C,max) = 200 V!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại <code>Z<sub>C</sub> = 125 Ω</code>, tam giác điện áp vuông pha (<code>120–160–200 V</code>) chốt <code>U<sub>C,max</sub> = 200 V</code>.`
        : `<b>Thăm dò Z<sub>C</sub> = ${zc} Ω:</b> Tổng trở mạch <code>Z = ${zTot.toFixed(1)} Ω</code>, điện áp hiệu dụng trên tụ <code>U<sub>C</sub> = ${uc.toFixed(1)} V</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('403-4', 'Mô Hình Hai Thanh Dẫn Tự Do Trên Ray Từ & Xung Lượng – Điện Lượng', [
    '🖼️ <b>Bước 0/4:</b> Thanh 1 (<code>m₁ = 0.20 kg, v₀ = 10 m/s</code>) đuổi theo thanh 2 (<code>m₂ = 0.30 kg, đứng yên</code>) trên hai ray nhẵn (<code>L = 0.50 m, B = 2.0 T</code>).',
    '👣 <b>Bước 1/4:</b> Cùng dòng cảm ứng <code>I</code> chạy ngược chiều qua hai thanh tạo cặp nội lực trực đối <code>F<sub>t1</sub> = −F<sub>t2</sub></code> ⇒ <b>Động lượng bảo toàn</b>!',
    '🔎 <b>Bước 2/4:</b> Khi dòng cảm ứng tắt, hai thanh chuyển động cùng vận tốc khối tâm <code>V<sub>∞</sub> = (0.20×10)/(0.50) = 4.0 m/s</code>.',
    '📐 <b>Bước 3/4:</b> Tích phân phương trình chuyển động thanh 2: <code>m₂·dv₂ = B·L·dq ⇒ m₂V<sub>∞</sub> = B·L·|Δq|</code> (độc lập với <code>R₁, R₂</code>!).',
    '🎯 <b>Bước 4/4:</b> Khi hai đường vận tốc trên đồ thị hội tụ về <code>V<sub>∞</sub> = 4.0 m/s</code> làm tắt dòng cảm ứng, định lý xung lượng – điện lượng chốt <b>|Δq| = m₂V<sub>∞</sub> / (BL) = 1.2 C</b>!'
  ], {
    header: 'CĐ 403 · Bài 4 — Hội Tụ Vận Tốc Hai Thanh Dẫn & Điện Lượng Tích Lũy (B·L = 1.0 T·m)',
    sliderLabel: 'Thời gian tương tác',
    min: 0, max: 100, step: 4, init: 28, stage4Val: 100,
    fmtVal: (u) => `${u}%`,
    render: (st, u) => {
      const e = Math.exp(-(u / 100) * 4.2);
      const v1 = 4.0 + 6.0 * e;
      const v2 = 4.0 - 4.0 * e;
      const qCur = 1.2 * (1 - e);
      let c1 = '';
      let c2 = '';
      for (let k = 0; k < 41; k++) {
        const z = k / 40;
        const ez = Math.exp(-z * 4.2);
        const gx = 186 + z * 114;
        c1 += (k === 0 ? 'M ' : ' L ') + `${gx.toFixed(1)} ${(204 - (4 + 6 * ez) * 11).toFixed(1)}`;
        c2 += (k === 0 ? 'M ' : ' L ') + `${gx.toFixed(1)} ${(204 - (4 - 4 * ez) * 11).toFixed(1)}`;
      }
      const x1 = 44 + (u / 100) * 48;
      const x2 = 122 + (u / 100) * 26;
      let svg = `<line x1="26" y1="74" x2="170" y2="74" stroke="${C.fg}" stroke-width="2.2"/>
        <line x1="26" y1="158" x2="170" y2="158" stroke="${C.fg}" stroke-width="2.2"/>
        <circle cx="42" cy="92" r="5" fill="none" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="38.5" y1="88.5" x2="45.5" y2="95.5" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="45.5" y1="88.5" x2="38.5" y2="95.5" stroke="${C.violet}" stroke-width="1.2"/>
        <circle cx="108" cy="142" r="5" fill="none" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="104.5" y1="138.5" x2="111.5" y2="145.5" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="111.5" y1="138.5" x2="104.5" y2="145.5" stroke="${C.violet}" stroke-width="1.2"/>
        <rect x="${x1.toFixed(1)}" y="68" width="7" height="96" rx="2" fill="${C.blue}"/>
        <rect x="${x2.toFixed(1)}" y="68" width="7" height="96" rx="2" fill="${C.green}"/>
        ${arrow(x1 + 7, 102, x1 + 7 + v1 * 2.5, 102, 'B', 2)}
        ${v2 > 0.2 ? arrow(x2 + 7, 132, x2 + 7 + v2 * 2.5, 132, 'G', 2) : ''}
        <text x="28" y="182" font-size="9.3" font-weight="700" fill="${C.violet}">B=2.0T, L=0.5m (BL = 1 T·m)</text>
        <text x="28" y="198" font-size="9.2" fill="${C.muted}">m₁=0.2kg, m₂=0.3kg</text>
        <rect x="178" y="68" width="130" height="146" rx="6" fill="${C.alt}" stroke="${C.border}"/>
        <text x="186" y="84" font-size="9.2" font-weight="700" fill="${C.fg}">Hội tụ v₁(t), v₂(t) → V(∞)</text>
        <line x1="186" y1="${204 - 44}" x2="300" y2="${204 - 44}" stroke="${C.amber}" stroke-dasharray="3,2"/>
        <path d="${c1}" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <path d="${c2}" fill="none" stroke="${C.green}" stroke-width="2"/>`;
      svg += `<rect x="318" y="42" width="186" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Định Lý Xung – Điện Lượng</text>
        <text x="330" y="80" font-size="9.4" fill="${C.blue}">v₁ = ${v1.toFixed(2)} m/s, v₂ = ${v2.toFixed(2)} m/s</text>`;
      if (st > 0) svg += `<text x="330" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① Fₜ₁ + Fₜ₂ = 0 ⇒ p bảo toàn</text>`;
      if (st > 1) svg += `<text x="330" y="122" font-size="9.4" font-weight="700" fill="${C.amber}">② V(∞) = 2.0 / 0.50 = 4.0 m/s</text>`;
      if (st > 2) svg += `<text x="330" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ m₂·V(∞) = B·L·|Δq| (khử R!)</text>`;
      if (st === 4) svg += ansBadge(330, 188, 162, '|Δq| = 1.2 C');
      const banners = [
        'Kéo thời gian tương tác để thấy thanh 1 chậm dần và thanh 2 tăng tốc hội tụ về cùng vận tốc V(∞)!',
        'Tổng động lượng bảo toàn: 0.20 × 10 = (0.20 + 0.30)·V(∞) ⇒ V(∞) = 4.0 m/s.',
        'Viết riêng cho thanh 2: m₂·dv₂ = B·I·L·dt = B·L·dq.',
        'Tích phân từ 0 đến V(∞): |Δq| = m₂·V(∞) / (B·L) — dữ kiện R₁, R₂ hoàn toàn không ảnh hưởng!',
        'Chốt tổng điện lượng qua mạch: |Δq| = (0.30 × 4.0) / 1.0 = 1.2 C!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi hai thanh đạt tốc độ chung <code>V<sub>∞</sub> = 4.0 m/s</code>, tổng điện lượng đã dịch chuyển là <code>|Δq| = 1.2 C</code>.`
        : `<b>Tại tiến độ ${u}%:</b> <code>v₁ = ${v1.toFixed(2)} m/s</code>, <code>v₂ = ${v2.toFixed(2)} m/s</code> (động lượng tổng luôn bằng <code>${(0.2 * v1 + 0.3 * v2).toFixed(2)} kg·m/s</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 404: QUANG HỆ ĐỒNG TRỤC & DỊCH CHUYỂN THẤU KÍNH – ẢNH (4 LABS)
     ======================================================================== */
  registerPrimary('phys_404_optaxis', [
    '🖼️ <b>Bước 0/4:</b> Vật sáng và màn ảnh cố định cách nhau <code>D = 90 cm</code>; dịch thấu kính hội tụ tìm hai vị trí ảnh nét cách nhau <code>l = 30 cm</code>.',
    '👣 <b>Bước 1/4:</b> Theo tính thuận nghịch tia sáng, hai vị trí liên hợp đối xứng nhau qua trung điểm: <code>d₁ + d₁\' = D</code> và <code>d₁\' − d₁ = l</code>.',
    '🔎 <b>Bước 2/4:</b> Giải tổng – hiệu tìm ngay hai vị trí thấu kính tại <code>d₁ = (90 − 30)/2 = 30 cm</code> và <code>d₂ = 60 cm</code>!',
    '📐 <b>Bước 3/4:</b> Thay cặp vị trí đối xứng của thấu kính trên băng quang học vào hệ thức Gauss rút ra công thức thực nghiệm Bessel <code>f = (D² − l²) / (4D) = d₁d₁\' / D</code>.',
    '🎯 <b>Bước 4/4:</b> Từ khoảng cách vật – màn <code>D = 90 cm</code> và độ dịch kính <code>l = 30 cm</code> hiển thị trên thước quang học, công thức Bessel chốt tiêu cự <b>f = (90² − 30²) / 360 = 20 cm</b>!'
  ], {
    header: 'CĐ 404 · Bài 1 — Băng Quang Học Bessel (Vật – Màn Cố Định D = 90 cm, Khoảng Dịch l = 30 cm)',
    sliderLabel: 'Vị trí kính d',
    min: 22, max: 68, step: 2, init: 44, stage4Val: 30,
    fmtVal: (d) => `${d} cm`,
    render: (st, d) => {
      const fTrue = 20;
      const dp = (d * fTrue) / (d - fTrue);
      const sharp = Math.abs(d - 30) < 1 || Math.abs(d - 60) < 1;
      const xObj = 38;
      const xScr = 282;
      const sc = (xScr - xObj) / 90;
      const xLens = xObj + d * sc;
      const xImg = Math.min(296, xLens + dp * sc);
      const hObj = 30;
      const hImg = Math.min(62, hObj * (dp / d));
      let svg = `<line x1="24" y1="136" x2="300" y2="136" stroke="${C.muted}" stroke-width="1.4"/>
        <line x1="${xScr}" y1="56" x2="${xScr}" y2="218" stroke="${C.fg}" stroke-width="3"/>
        <text x="${xScr + 4}" y="51" font-size="9.4" font-weight="700" fill="${C.fg}" text-anchor="end">Màn (90cm)</text>
        ${arrow(xObj, 136, xObj, 136 - hObj, 'G', 2.4)}
        <text x="26" y="152" font-size="9.4" font-weight="700" fill="${C.green}">Vật</text>
        <ellipse cx="${xLens.toFixed(1)}" cy="136" rx="4.5" ry="54" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${(xLens - 5).toFixed(1)},88 ${xLens.toFixed(1)},80 ${(xLens + 5).toFixed(1)},88" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${(xLens - 5).toFixed(1)},184 ${xLens.toFixed(1)},192 ${(xLens + 5).toFixed(1)},184" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="${xLens.toFixed(1)}" cy="136" r="2.5" fill="${C.blue}"/>
        <circle cx="${(xLens - 20 * sc).toFixed(1)}" cy="136" r="2.6" fill="${C.muted}"/>
        <circle cx="${(xLens + 20 * sc).toFixed(1)}" cy="136" r="2.6" fill="${C.muted}"/>
        <line x1="${xObj}" y1="${136 - hObj}" x2="${xLens.toFixed(1)}" y2="${136 - hObj}" stroke="${C.amber}" stroke-width="1.6"/>
        <line x1="${xLens.toFixed(1)}" y1="${136 - hObj}" x2="${xImg.toFixed(1)}" y2="${(136 + hImg).toFixed(1)}" stroke="${C.amber}" stroke-width="1.6"/>
        <line x1="${xObj}" y1="${136 - hObj}" x2="${xImg.toFixed(1)}" y2="${(136 + hImg).toFixed(1)}" stroke="${C.violet}" stroke-width="1.6"/>
        ${arrow(xImg, 136, xImg, 136 + hImg, sharp ? 'G' : 'R', 2.2)}`;
      if (st > 1) {
        const dConj = Math.abs(d - 60) < 8 ? 30 : 60;
        const xConj = xObj + dConj * sc;
        const xL1 = xObj + 30 * sc;
        const xL2 = xObj + 60 * sc;
        svg += `<ellipse cx="${xConj.toFixed(1)}" cy="136" rx="4" ry="52" fill="none" stroke="${C.violet}" stroke-width="1.6" stroke-dasharray="3,2.5"/>
          <polyline points="${(xConj - 4.5).toFixed(1)},90 ${xConj.toFixed(1)},82 ${(xConj + 4.5).toFixed(1)},90" fill="none" stroke="${C.violet}" stroke-width="1.6"/>
          <polyline points="${(xConj - 4.5).toFixed(1)},182 ${xConj.toFixed(1)},190 ${(xConj + 4.5).toFixed(1)},182" fill="none" stroke="${C.violet}" stroke-width="1.6"/>
          <line x1="${xL1.toFixed(1)}" y1="190" x2="${xL1.toFixed(1)}" y2="210" stroke="${C.violet}" stroke-width="1.2" stroke-dasharray="2,2"/>
          <line x1="${xL2.toFixed(1)}" y1="190" x2="${xL2.toFixed(1)}" y2="210" stroke="${C.violet}" stroke-width="1.2" stroke-dasharray="2,2"/>
          <line x1="${xL1.toFixed(1)}" y1="206" x2="${xL2.toFixed(1)}" y2="206" stroke="${C.violet}" stroke-width="1.8" marker-start="url(#arrV)" marker-end="url(#arrV)"/>
          <text x="${(xObj + 45 * sc).toFixed(1)}" y="220" font-size="9.3" font-weight="700" fill="${C.violet}" text-anchor="middle">l = 30 cm</text>`;
      }
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Kiểm tra Độ Nét Trên Màn</text>
        <text x="328" y="80" font-size="9.4" fill="${sharp ? C.green : C.red}">${sharp ? '★ ẢNH RÕ NÉT TRÊN MÀN!' : `Lệch màn: ${(d + dp - 90).toFixed(1)} cm (Mờ)`}</text>`;
      if (st > 0) svg += `<text x="328" y="103" font-size="9.4" font-weight="700" fill="${C.violet}">① Đối xứng: d₁ + d₂ = D = 90</text>`;
      if (st > 1) svg += `<text x="328" y="123" font-size="9.4" font-weight="700" fill="${C.blue}">② d₂ − d₁ = 30 ⇒ d₁=30, d₂=60</text>`;
      if (st > 2) svg += `<text x="328" y="143" font-size="9.4" font-weight="700" fill="${C.amber}">③ Bessel: f = (D² − l²)/(4D)</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'f = 20 cm');
      const banners = [
        'Trượt vị trí thấu kính d dọc băng quang học để tìm đúng 2 vị trí làm mũi tên ảnh rơi khít lên Màn!',
        'Tại trung điểm d = 45 cm ảnh rơi trước màn (d + d\' = 81 cm < 90 cm) nên bị nhòe.',
        'Hai vị trí rõ nét nằm đối xứng tại d₁ = 30 cm (phóng đại) và d₂ = 60 cm (thu nhỏ), cách nhau l = 30 cm.',
        'Thay vào công thức Bessel: (90² − 30²) / (4 × 90) = 7200 / 360.',
        'Chốt tiêu cự thấu kính hội tụ: f = 20 cm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Hai vị trí nét <code>d₁ = 30 cm</code> và <code>d₂ = 60 cm</code> xác định chính xác tiêu cự <code>f = 20 cm</code>.`
        : `<b>Đang đặt kính tại d = ${d} cm:</b> Khoảng cách vật–ảnh tổng cộng đang khác màn <code>${(d + dp - 90).toFixed(1)} cm</code> ${sharp ? '(Ảnh sắc nét!)' : '(Kéo tới 30 hoặc 60 cm để lấy nét!)'}.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('404-2', 'Mô Hình Bất Biến Trung Bình Nhân Chiều Cao Hai Ảnh Liên Hợp Bessel', [
    '🖼️ <b>Bước 0/4:</b> Vật sáng ẩn có chiều cao <code>h</code> tạo hai ảnh thật rõ nét trên màn ở hai vị trí Bessel cao <code>h₁ = 16 mm</code> và <code>h₂ = 4 mm</code>.',
    '👣 <b>Bước 1/4:</b> Quan sát cấu hình thấu kính ở vị trí 1 gần vật trên băng quang học: chùm tia hội tụ tạo ảnh thật lớn trên màn với độ phóng đại <code>|k₁| = h₁ / h = d₁\' / d₁</code>.',
    '🔎 <b>Bước 2/4:</b> Ở vị trí 2 gần màn, <code>d₂ = d₁\'</code> và <code>d₂\' = d₁</code> nên độ phóng đại nghịch đảo: <code>|k₂| = h₂ / h = d₁ / d₁\' = 1 / |k₁|</code>!',
    '📐 <b>Bước 3/4:</b> Đối chiếu hai ảnh thật cao <code>h₁ = 16 mm</code> và <code>h₂ = 4 mm</code> trên màn: nhân hai độ phóng đại liên hợp cho bất biến Abbe <code>(h₁ / h)·(h₂ / h) = 1 ⇒ h² = h₁·h₂</code>.',
    '🎯 <b>Bước 4/4:</b> Khử hoàn toàn khoảng cách và tiêu cự nhờ tính đối xứng thuận nghịch trên sơ đồ tia sáng, trung bình nhân chốt chiều cao thật của vật <b>h = √(16 × 4) = 8 mm</b>!'
  ], {
    header: 'CĐ 404 · Bài 2 — Đối Chiếu Cặp Ảnh Liên Hợp Nghịch Đảo (h₁ = 16 mm & h₂ = 4 mm)',
    sliderLabel: 'Chuyển cấu hình kính',
    min: 0, max: 100, step: 5, init: 20, stage4Val: 100,
    fmtVal: (u) => u < 50 ? 'Vị trí 1 (h₁=16)' : 'Vị trí 2 (h₂=4)',
    render: (st, u) => {
      const pos2 = !(u < 50);
      const xLens = pos2 ? 188 : 114;
      const hImgPx = pos2 ? 16 : 64;
      const xScr = 262;
      let svg = `<line x1="22" y1="132" x2="270" y2="132" stroke="${C.muted}" stroke-width="1.4"/>
        <rect x="27" y="88" width="26" height="44" rx="4" fill="rgba(124,58,237,0.16)" stroke="${C.violet}" stroke-dasharray="3,2"/>
        ${arrow(40, 132, 40, 100, 'V', 2.4)}
        <text x="24" y="150" font-size="9.4" font-weight="700" fill="${C.violet}">Vật h=?</text>
        <ellipse cx="${xLens}" cy="132" rx="4.8" ry="56" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${xLens - 5},82 ${xLens},74 ${xLens + 5},82" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${xLens - 5},182 ${xLens},190 ${xLens + 5},182" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="${xLens}" cy="132" r="2.5" fill="${C.blue}"/>
        <circle cx="${(xLens - 49.3).toFixed(1)}" cy="132" r="2.6" fill="${C.muted}"/>
        <circle cx="${(xLens + 49.3).toFixed(1)}" cy="132" r="2.6" fill="${C.muted}"/>
        <text x="${xLens}" y="66" font-size="9.4" font-weight="700" fill="${C.blue}" text-anchor="middle">${pos2 ? 'Kính ở Vị trí 2' : 'Kính ở Vị trí 1'}</text>
        <line x1="${xScr}" y1="54" x2="${xScr}" y2="216" stroke="${C.fg}" stroke-width="3"/>
        <line x1="40" y1="100" x2="${xLens}" y2="100" stroke="${C.amber}" stroke-width="1.5"/>
        <line x1="${xLens}" y1="100" x2="${xScr}" y2="${132 + hImgPx}" stroke="${C.amber}" stroke-width="1.5"/>
        <line x1="40" y1="100" x2="${xScr}" y2="${132 + hImgPx}" stroke="${C.blue}" stroke-width="1.5"/>
        ${arrow(xScr, 132, xScr, 132 + hImgPx, 'G', 2.8)}
        <text x="${xScr - 8}" y="${132 + hImgPx + 12}" font-size="9.5" font-weight="800" fill="${C.green}" text-anchor="end">${pos2 ? 'h₂ = 4 mm' : 'h₁ = 16 mm'}</text>
        <line x1="278" y1="132" x2="278" y2="196" stroke="${C.green}" stroke-width="${pos2 ? 1.5 : 2.8}" stroke-dasharray="${pos2 ? '3,2' : 'none'}"/>
        <text x="278" y="210" font-size="9.0" font-weight="700" fill="${C.green}" text-anchor="middle">h₁</text>
        <line x1="296" y1="132" x2="296" y2="148" stroke="${C.amber}" stroke-width="${pos2 ? 2.8 : 1.5}" stroke-dasharray="${pos2 ? 'none' : '3,2'}"/>
        <text x="296" y="162" font-size="9.0" font-weight="700" fill="${C.amber}" text-anchor="middle">h₂</text>`;
      svg += `<rect x="314" y="42" width="190" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="326" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Định Lý Nghịch Đảo Abbe</text>
        <text x="326" y="80" font-size="9.4" fill="${C.red}">Bẫy trung bình cộng: 10 mm (Sai!)</text>`;
      if (st > 0) svg += `<text x="326" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① Vị trí 1: h₁ / h = d₁' / d₁</text>`;
      if (st > 1) svg += `<text x="326" y="122" font-size="9.4" font-weight="700" fill="${C.violet}">② Vị trí 2: h₂ / h = d₁ / d₁'</text>`;
      if (st > 2) svg += `<text x="326" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ Nhân vế: |k₁·k₂| = 1 ⇒ h²=h₁h₂</text>`;
      if (st === 4) svg += ansBadge(326, 188, 166, 'h = √(16×4) = 8 mm');
      const banners = [
        'Gạt thanh trượt đổi giữa Vị trí 1 (ảnh lớn 16 mm) và Vị trí 2 (ảnh nhỏ 4 mm) trên cùng màn cố định!',
        'Hai vị trí hoán đổi d và d\' cho nhau nên số phóng đại ở vị trí này là nghịch đảo của vị trí kia.',
        'Nhân hai tỉ số (h₁/h)·(h₂/h) = (d₁\'/d₁)·(d₁/d₁\') = 1 giúp khử mọi khoảng cách chưa biết.',
        'Chiều cao vật là trung bình nhân hình học h = √(h₁·h₂) chứ không phải trung bình cộng.',
        'Chốt kích thước thật của vật sáng: h = √64 = 8 mm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>h₁ = 16 mm</code> và <code>h₂ = 4 mm</code>, chiều cao thật của vật là <code>h = 8 mm</code> (<code>|k₁| = 2, |k₂| = 0.5</code>).`
        : `<b>Đang quan sát ${pos2 ? 'Vị trí 2 (kính gần màn)' : 'Vị trí 1 (kính gần vật)'}:</b> Ảnh thật thu được trên màn cao <code>${pos2 ? '4 mm' : '16 mm'}</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('404-3', 'Mô Hình Hệ Vô Tiêu Galileo Thu Hẹp Chùm Laser Song Song (f₁ = +30, f₂ = −10 cm)', [
    '🖼️ <b>Bước 0/4:</b> Chùm laser song song rộng <code>D₁ = 24 mm</code> chiếu vào thấu kính hội tụ <code>f₁ = +30 cm</code> ghép trước thấu kính phân kỳ <code>f₂ = −10 cm</code>.',
    '👣 <b>Bước 1/4:</b> Sau kính hội tụ <code>O₁</code>, chùm tia hội tụ về tiêu điểm ảnh <code>F₁\'</code> nằm cách <code>O₁</code> đoạn <code>30 cm</code>.',
    '🔎 <b>Bước 2/4:</b> Để chùm ló khỏi kính phân kỳ <code>O₂</code> lại song song trục chính, <code>F₁\'</code> phải trùng tiêu điểm vật ảo <code>F₂</code> (tức <code>a = 30 − 10 = 20 cm</code>)!',
    '📐 <b>Bước 3/4:</b> Xét nón tia sáng hướng về đỉnh chung <code>F₁\' ≡ F₂</code>: tam giác đồng dạng cho <code>D₂ / D₁ = |f₂| / |f₁| = 10 / 30 = 1/3</code>.',
    '🎯 <b>Bước 4/4:</b> Khi khoảng cách hai kính đạt cấu hình vô tiêu <code>a = 20 cm</code> làm chùm laser ló ra song song trên hình, tỉ số tiêu cự chốt đường kính chùm ló <b>D₂ = 24 / 3 = 8 mm</b>!'
  ], {
    header: 'CĐ 404 · Bài 3 — Ống Thu Hẹp Chùm Laser Vô Tiêu Galileo (f₁ = +30 cm, f₂ = −10 cm)',
    sliderLabel: 'Khoảng cách hai kính a',
    min: 14, max: 26, step: 1, init: 24, stage4Val: 20,
    fmtVal: (a) => `${a} cm`,
    render: (st, a) => {
      const x1 = 64;
      const sc = 6.0;
      const x2 = x1 + a * sc;
      const xF1 = x1 + 30 * sc;
      const r1 = 36;
      const rAt2 = r1 * ((30 - a) / 30);
      const xEnd = 298;
      const rEndSigned = rAt2 + (r1 / (300 * sc)) * (20 - a) * (xEnd - x2);
      const colim = a === 20;
      let svg = `<line x1="20" y1="136" x2="306" y2="136" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <polygon points="24,${136 - r1} ${x1},${136 - r1} ${x2.toFixed(1)},${(136 - rAt2).toFixed(1)} ${x2.toFixed(1)},${(136 + rAt2).toFixed(1)} ${x1},${136 + r1} 24,${136 + r1}" fill="rgba(5,150,105,0.15)"/>
        <polygon points="${x2.toFixed(1)},${(136 - rAt2).toFixed(1)} ${xEnd},${(136 - rEndSigned).toFixed(1)} ${xEnd},${(136 + rEndSigned).toFixed(1)} ${x2.toFixed(1)},${(136 + rAt2).toFixed(1)}" fill="${colim ? 'rgba(5,150,105,0.18)' : 'rgba(220,38,38,0.10)'}"/>
        <line x1="24" y1="${136 - r1}" x2="${x1}" y2="${136 - r1}" stroke="${C.green}" stroke-width="2.2"/>
        <line x1="24" y1="${136 + r1}" x2="${x1}" y2="${136 + r1}" stroke="${C.green}" stroke-width="2.2"/>
        <line x1="${x1}" y1="${136 - r1}" x2="${x2.toFixed(1)}" y2="${(136 - rAt2).toFixed(1)}" stroke="${C.green}" stroke-width="2.2"/>
        <line x1="${x1}" y1="${136 + r1}" x2="${x2.toFixed(1)}" y2="${(136 + rAt2).toFixed(1)}" stroke="${C.green}" stroke-width="2.2"/>
        <line x1="${x2.toFixed(1)}" y1="${(136 - rAt2).toFixed(1)}" x2="${xEnd}" y2="${(136 - rEndSigned).toFixed(1)}" stroke="${colim ? C.green : C.red}" stroke-width="2.2"/>
        <line x1="${x2.toFixed(1)}" y1="${(136 + rAt2).toFixed(1)}" x2="${xEnd}" y2="${(136 + rEndSigned).toFixed(1)}" stroke="${colim ? C.green : C.red}" stroke-width="2.2"/>
        <line x1="${x2.toFixed(1)}" y1="${(136 - rAt2).toFixed(1)}" x2="${xF1.toFixed(1)}" y2="136" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
        <line x1="${x2.toFixed(1)}" y1="${(136 + rAt2).toFixed(1)}" x2="${xF1.toFixed(1)}" y2="136" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
        <ellipse cx="${x1}" cy="136" rx="4.2" ry="50" fill="rgba(2,132,199,0.20)" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${x1 - 5.5},92 ${x1},83 ${x1 + 5.5},92" fill="none" stroke="${C.blue}" stroke-width="2.2"/>
        <polyline points="${x1 - 5.5},180 ${x1},189 ${x1 + 5.5},180" fill="none" stroke="${C.blue}" stroke-width="2.2"/>
        <line x1="${x2.toFixed(1)}" y1="93" x2="${x2.toFixed(1)}" y2="179" stroke="${C.violet}" stroke-width="2.2"/>
        <polyline points="${(x2 - 6).toFixed(1)},85 ${x2.toFixed(1)},93 ${(x2 + 6).toFixed(1)},85" fill="none" stroke="${C.violet}" stroke-width="2.2"/>
        <polyline points="${(x2 - 6).toFixed(1)},187 ${x2.toFixed(1)},179 ${(x2 + 6).toFixed(1)},187" fill="none" stroke="${C.violet}" stroke-width="2.2"/>
        <circle cx="${xF1.toFixed(1)}" cy="136" r="3.8" fill="${C.amber}"/>
        <text x="20" y="92" font-size="9.1" font-weight="700" fill="${C.green}">D₁=24mm</text>
        ${colim ? `<text x="260" y="116" font-size="9.1" font-weight="800" fill="${C.green}">D₂=8mm</text>` : ''}
        <text x="${x1}" y="75" font-size="9.3" font-weight="700" fill="${C.blue}" text-anchor="middle">O₁(+30)</text>
        <text x="${x2.toFixed(1)}" y="75" font-size="9.3" font-weight="700" fill="${C.violet}" text-anchor="middle">O₂(−10)</text>
        <text x="${xF1.toFixed(1)}" y="156" font-size="9.3" font-weight="700" fill="${C.amber}" text-anchor="middle">${colim ? "F₁' ≡ F₂" : "F₁'"}</text>`;
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Điều Kiện Đồng Tiêu</text>
        <text x="328" y="80" font-size="9.4" fill="${colim ? C.green : C.red}">${colim ? '★ CHÙM LÓ SONG SONG CHUẨN!' : 'Chùm ló đang bị lệch song song'}</text>`;
      if (st > 0) svg += `<text x="328" y="103" font-size="9.4" font-weight="700" fill="${C.blue}">① d₁ = ∞ ⇒ d₁' = f₁ = +30 cm</text>`;
      if (st > 1) svg += `<text x="328" y="123" font-size="9.4" font-weight="700" fill="${C.violet}">② d₂' = ∞ ⇒ d₂ = f₂ = −10 cm</text>`;
      if (st > 2) svg += `<text x="328" y="143" font-size="9.4" font-weight="700" fill="${C.green}">③ a = 20 cm; D₂/D₁ = 10/30</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'D₂ = 8 mm (a = 20 cm)');
      const banners = [
        'Kéo khoảng cách a giữa hai thấu kính để điều chỉnh chùm tia ló thành chùm trụ song song hoàn hảo!',
        'Chùm hội tụ từ O₁ hướng về tiêu điểm F₁\' cách O₁ đoạn 30 cm.',
        'Kính phân kỳ O₂ phải chặn trước F₁\' đúng |f₂| = 10 cm (vật ảo d₂ = −10 cm) ⇒ a = 20 cm.',
        'Tam giác đồng dạng có đỉnh tại F₁\' cho tỉ số thu hẹp đường kính |f₂| / |f₁| = 1/3.',
        'Chốt đường kính chùm laser song song ló ra: D₂ = 24 mm / 3 = 8 mm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi <code>a = f₁ + f₂ = 20 cm</code>, chùm ló song song và thu hẹp còn <code>D₂ = 8 mm</code>.`
        : `<b>Đang đặt a = ${a} cm:</b> Vật đối với kính phân kỳ có <code>d₂ = a − 30 = ${a - 30} cm</code> ${colim ? '(Trùng khít f₂ = −10 cm!)' : '(Chưa trùng f₂ = −10 cm)'}.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('404-4', 'Mô Hình Phóng Đại Dọc Trục k² & Tốc Độ Ảnh Qua Thấu Kính Hội Tụ', [
    '🖼️ <b>Bước 0/4:</b> Quan sát điểm sáng <code>S</code> tiến dọc trục chính về phía thấu kính hội tụ mỏng (tiêu cự <code>f = 0.20 m</code>) với tốc độ <code>v<sub>S</sub> = 5.0 cm/s</code> đi qua mốc <code>d = 30 cm</code>.',
    '👣 <b>Bước 1/4:</b> Tại <code>d = 30 cm</code>, ảnh thật <code>S\'</code> nằm tại <code>d\' = (30×20)/(30−20) = 60 cm</code> (độ phóng đại ngang <code>|k| = 2</code>).',
    '🔎 <b>Bước 2/4:</b> Đạo hàm theo thời gian <code>1/d + 1/d\' = 1/f</code> cho <code>−(1/d²)(dd/dt) − (1/d\'²)(dd\'/dt) = 0</code>!',
    '📐 <b>Bước 3/4:</b> Vận tốc dọc trục nhân với <b>bình phương</b> số phóng đại: <code>v<sub>S\'</sub> = (d\'/d)²·v<sub>S</sub> = k²·v<sub>S</sub> = 4·v<sub>S</sub></code>!',
    '🎯 <b>Bước 4/4:</b> So sánh độ dài vectơ vận tốc ảnh <code>v<sub>S\'</sub></code> gấp <code>k² = 4</code> lần vectơ <code>v<sub>S</sub></code> tại mốc <code>d = 30 cm</code> trên trục chính chốt tốc độ ảnh <b>v<sub>S\'</sub> = 4 × 5.0 = 20 cm/s</b>!'
  ], {
    header: 'CĐ 404 · Bài 4 — Quy Luật Vận Tốc Dọc Trục v(S)\' = k²·v(S) (f = 20 cm, v(S) = 5 cm/s)',
    sliderLabel: 'Vị trí điểm sáng d',
    min: 25, max: 50, step: 1, init: 40, stage4Val: 30,
    fmtVal: (d) => `${d} cm`,
    render: (st, d) => {
      const dp = (d * 20) / (d - 20);
      const k2 = Math.pow(dp / d, 2);
      const xL = 132;
      const sc = 1.65;
      const xS = xL - d * sc;
      const xSp = xL + dp * sc;
      const vSpEnd = Math.min(308, xSp + 7 + 10 * Math.min(5.0, k2));
      let svg = `<line x1="18" y1="136" x2="310" y2="136" stroke="${C.fg}" stroke-width="1.4"/>
        <polygon points="${xS.toFixed(1)},136 ${xL},88 ${xSp.toFixed(1)},136 ${xL},184" fill="rgba(217,119,6,0.13)"/>
        <line x1="${xS.toFixed(1)}" y1="136" x2="${xL}" y2="88" stroke="${C.amber}" stroke-width="1.7"/>
        ${arrow(xS, 136, 0.45 * xS + 0.55 * xL, 0.45 * 136 + 0.55 * 88, 'A', 1.7)}
        <line x1="${xS.toFixed(1)}" y1="136" x2="${xL}" y2="112" stroke="${C.amber}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${xS.toFixed(1)}" y1="136" x2="${xL}" y2="160" stroke="${C.amber}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${xS.toFixed(1)}" y1="136" x2="${xL}" y2="184" stroke="${C.amber}" stroke-width="1.7"/>
        ${arrow(xS, 136, 0.45 * xS + 0.55 * xL, 0.45 * 136 + 0.55 * 184, 'A', 1.7)}
        <line x1="${xL}" y1="88" x2="${xSp.toFixed(1)}" y2="136" stroke="${C.violet}" stroke-width="1.7"/>
        ${arrow(xL, 88, 0.45 * xL + 0.55 * xSp, 0.45 * 88 + 0.55 * 136, 'V', 1.7)}
        <line x1="${xL}" y1="112" x2="${xSp.toFixed(1)}" y2="136" stroke="${C.violet}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${xL}" y1="160" x2="${xSp.toFixed(1)}" y2="136" stroke="${C.violet}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${xL}" y1="184" x2="${xSp.toFixed(1)}" y2="136" stroke="${C.violet}" stroke-width="1.7"/>
        ${arrow(xL, 184, 0.45 * xL + 0.55 * xSp, 0.45 * 184 + 0.55 * 136, 'V', 1.7)}
        <ellipse cx="${xL}" cy="136" rx="4.6" ry="54" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${xL - 5},88 ${xL},80 ${xL + 5},88" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <polyline points="${xL - 5},184 ${xL},192 ${xL + 5},184" fill="none" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="${(xL - 20 * sc).toFixed(1)}" cy="136" r="2.8" fill="${C.muted}"/><text x="${(xL - 20 * sc).toFixed(1)}" y="153" font-size="9.1" fill="${C.muted}" text-anchor="middle">F</text>
        <circle cx="${(xL + 20 * sc).toFixed(1)}" cy="136" r="2.8" fill="${C.muted}"/><text x="${(xL + 20 * sc).toFixed(1)}" y="153" font-size="9.1" fill="${C.muted}" text-anchor="middle">F'</text>
        <circle cx="${xS.toFixed(1)}" cy="136" r="5.5" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="${(xS - 7).toFixed(1)}" y="128" font-size="9.6" font-weight="800" fill="${C.amber}" text-anchor="end">S</text>
        ${arrow(xS + 6, 136, xS + 23, 136, 'A', 2.4)}
        <text x="${(xS - 7).toFixed(1)}" y="150" font-size="9.1" font-weight="700" fill="${C.amber}" text-anchor="end">v(S)</text>
        <circle cx="${xSp.toFixed(1)}" cy="136" r="5.5" fill="${C.green}" stroke="${C.fg}"/>
        <text x="${Math.min(286, xSp).toFixed(1)}" y="121" font-size="9.6" font-weight="800" fill="${C.green}" text-anchor="middle">S'</text>
        ${arrow(xSp + 6, 136, vSpEnd, 136, 'G', 2.5)}
        <text x="${Math.min(284, (xSp + vSpEnd) / 2).toFixed(1)}" y="153" font-size="9.1" font-weight="800" fill="${C.green}" text-anchor="middle">v(S)'</text>`;
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Đạo Hàm Phương Trình Gauss</text>
        <text x="328" y="80" font-size="9.4" fill="${C.fg}">Tại d=${d}cm ⇒ d'=${dp.toFixed(1)}cm</text>
        <text x="328" y="98" font-size="9.4" fill="${C.violet}">Hệ số dọc trục k² = ${k2.toFixed(2)}</text>`;
      if (st > 0) svg += `<text x="328" y="120" font-size="9.4" font-weight="700" fill="${C.blue}">① Tại d=30cm: d'=60cm, |k|=2</text>`;
      if (st > 1) svg += `<text x="328" y="140" font-size="9.4" font-weight="700" fill="${C.red}">② dd'/dt = −(d'/d)²·(dd/dt)</text>`;
      if (st > 2) svg += `<text x="328" y="160" font-size="9.4" font-weight="700" fill="${C.green}">③ Nhân k² = 4 (Bẫy nhân |k|=2!)</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'v(S)\' = 20 cm/s');
      const banners = [
        'Kéo điểm sáng S tiến gần tiêu điểm F để thấy mũi tên vận tốc xanh của ảnh S\' phóng dài theo bậc hai k²!',
        'Tại d = 30 cm, ảnh thật nằm ở d\' = 60 cm cho tỉ số khoảng cách d\'/d = 2.',
        'Lấy đạo hàm 1/d + 1/d\' = 1/f xuất hiện bình phương mẫu số d² và d\'².',
        'Hệ số phóng đại vận tốc dọc trục là k² = 2² = 4 (cùng chiều không gian với vật S).',
        'Chốt tốc độ tức thời của ảnh: v(S)\' = 4 × 5.0 cm/s = 20 cm/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại <code>d = 30 cm</code> (<code>k² = 4</code>), tốc độ tức thời của ảnh là <code>v<sub>S'</sub> = 20 cm/s</code>.`
        : `<b>Tại d = ${d} cm:</b> <code>|k| = ${(dp / d).toFixed(2)}</code> nhưng hệ số nhân vận tốc dọc trục là <code>k² = ${k2.toFixed(2)}</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 405: QUANG ĐIỆN EINSTEIN, NGUYÊN TỬ BOHR & HẠT NHÂN (4 LABS)
     ======================================================================== */
  registerPrimary('phys_405_modern', [
    '🖼️ <b>Bước 0/4:</b> Khảo sát tế bào quang điện với hai điểm đo chuẩn: <code>λ₁ = 496 nm → U<sub>h1</sub> = 0.50 V</code> và <code>λ₂ = 310 nm → U<sub>h2</sub> = 2.00 V</code>.',
    '👣 <b>Bước 1/4:</b> Trên mặt phẳng <code>U<sub>h</sub></code> theo nghịch đảo bước sóng <code>X = 1/λ</code>, hệ thức Einstein <code>eU<sub>h</sub> = hc(1/λ − 1/λ₀)</code> là đường thẳng!',
    '🔎 <b>Bước 2/4:</b> Lập tỉ số <code>U<sub>h2</sub> / U<sub>h1</sub> = 2.00 / 0.50 = 4</code> khử sạch hằng số <code>hc / e</code> không cần làm tròn!',
    '📐 <b>Bước 3/4:</b> Ngoại suy đường thẳng Millikan – Einstein cắt trục hoành <code>U<sub>h</sub> = 0</code>: giải <code>1/310 − 1/λ₀ = 4·(1/496 − 1/λ₀) ⇒ 3/λ₀ = 1.5/310</code> tìm giao điểm ngưỡng.',
    '🎯 <b>Bước 4/4:</b> Giao điểm cắt trục hoành <code>1/λ₀</code> trên đồ thị tuyến tính quang điện xác định chính xác giới hạn quang điện của catốt là <b>λ₀ = 620 nm</b> (công thoát <code>A = 2.00 eV</code>)!'
  ], {
    header: 'CĐ 405 · Bài 1 — Đường Thẳng Điện Thế Hãm Quang Điện Uₕ Theo 1/λ (Millikan – Einstein)',
    sliderLabel: 'Bước sóng chiếu λ',
    min: 280, max: 600, step: 10, init: 400, stage4Val: 310,
    fmtVal: (lam) => `${lam} nm`,
    render: (st, lam) => {
      const uh = Math.max(0, 1240 / lam - 2.0);
      const inv = 1000 / lam;
      const sx = (iv) => 66 + (iv - 1.3) * 95;
      const sy = (u) => 204 - u * 54;
      let svg = `${arrow(66, 204, 66, 46, 'B', 1.6)}${arrow(66, 204, 302, 204, 'B', 1.6)}
        <text x="28" y="54" font-size="9.5" font-weight="700" fill="${C.fg}">Uₕ(V)</text>
        <text x="256" y="224" font-size="9.3" font-weight="700" fill="${C.fg}">1/λ (μm⁻¹)</text>
        <line x1="${sx(1000 / 620).toFixed(1)}" y1="204" x2="${sx(3.6).toFixed(1)}" y2="${sy(1.24 * 3.6 - 2.0).toFixed(1)}" stroke="${C.blue}" stroke-width="2.3"/>
        <line x1="63" y1="${sy(0.5).toFixed(1)}" x2="69" y2="${sy(0.5).toFixed(1)}" stroke="${C.muted}" stroke-width="1.3"/>
        <line x1="63" y1="${sy(1.0).toFixed(1)}" x2="69" y2="${sy(1.0).toFixed(1)}" stroke="${C.muted}" stroke-width="1.3"/>
        <line x1="63" y1="${sy(2.0).toFixed(1)}" x2="69" y2="${sy(2.0).toFixed(1)}" stroke="${C.muted}" stroke-width="1.3"/>
        <line x1="${sx(1000 / 496).toFixed(1)}" y1="201" x2="${sx(1000 / 496).toFixed(1)}" y2="207" stroke="${C.green}" stroke-width="1.4"/>
        <line x1="${sx(1000 / 310).toFixed(1)}" y1="201" x2="${sx(1000 / 310).toFixed(1)}" y2="207" stroke="${C.violet}" stroke-width="1.4"/>
        <circle cx="${sx(1000 / 496).toFixed(1)}" cy="${sy(0.5).toFixed(1)}" r="4.8" fill="${C.green}"/>
        <text x="${(sx(1000 / 496) + 7).toFixed(1)}" y="${(sy(0.5) + 4).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.green}">(496nm; 0.5V)</text>
        <circle cx="${sx(1000 / 310).toFixed(1)}" cy="${sy(2.0).toFixed(1)}" r="4.8" fill="${C.violet}"/>
        <text x="${(sx(1000 / 310) - 82).toFixed(1)}" y="${(sy(2.0) - 6).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.violet}">(310nm; 2.0V)</text>
        <circle cx="${sx(inv).toFixed(1)}" cy="${sy(uh).toFixed(1)}" r="5.5" fill="none" stroke="${C.amber}" stroke-width="2.2"/>`;
      if (st > 2) {
        svg += `<circle cx="${sx(1000 / 620).toFixed(1)}" cy="204" r="5" fill="${C.red}"/>
          <text x="${(sx(1000 / 620) - 10).toFixed(1)}" y="222" font-size="9.3" font-weight="800" fill="${C.red}">1/λ₀</text>`;
      }
      svg += `<rect x="316" y="42" width="188" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="328" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Khử Hằng Số Tự Nhiên</text>
        <text x="328" y="80" font-size="9.4" fill="${C.amber}">Tại λ=${lam}nm: Uₕ = ${uh.toFixed(2)} V</text>`;
      if (st > 0) svg += `<text x="328" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① eUₕ = hc·(1/λ − 1/λ₀)</text>`;
      if (st > 1) svg += `<text x="328" y="122" font-size="9.4" font-weight="700" fill="${C.violet}">② Tỉ số Uₕ₂ / Uₕ₁ = 4</text>`;
      if (st > 2) svg += `<text x="328" y="142" font-size="9.4" font-weight="700" fill="${C.red}">③ 3/λ₀ = 4/496 − 1/310</text>`;
      if (st === 4) svg += ansBadge(328, 188, 164, 'λ₀ = 620 nm');
      const banners = [
        'Kéo bước sóng λ dài dần ra để thấy điện thế hãm Uₕ giảm tuyến tính theo 1/λ về sát trục hoành!',
        'Hai điểm đo chuẩn xác định duy nhất đường thẳng quang điện mà không cần tra riêng h, c, e.',
        'Chia hai phương trình Einstein: (1/310 − 1/λ₀) = 4 × (1/496 − 1/λ₀).',
        'Vì 496 = 1.6 × 310 nên 4/496 = 2.5/310 ⇒ 3/λ₀ = 1.5/310.',
        'Chốt giới hạn quang điện chính xác tuyệt đối: λ₀ = 620 nm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Đường thẳng Einstein cắt trục hoành <code>U<sub>h</sub> = 0</code> đúng tại <code>λ₀ = 620 nm</code>.`
        : `<b>Thăm dò λ = ${lam} nm:</b> Nghịch đảo bước sóng <code>1/λ = ${inv.toFixed(2)} μm⁻¹</code>, hiệu điện thế hãm tương ứng <code>U<sub>h</sub> = ${uh.toFixed(2)} V</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('405-2', 'Mô Hình Thang Mức Năng Lượng Nguyên Tử Bohr & Các Vạch Phát Xạ Hydro', [
    '🖼️ <b>Bước 0/4:</b> Đám khí nguyên tử Hydro ở trạng thái cơ bản <code>E₁ = −13.6 eV</code> hấp thụ phôtôn <code>ε = 12.75 eV</code>.',
    '👣 <b>Bước 1/4:</b> Theo mũi tên hấp thụ phôtôn hướng lên từ vạch đáy <code>E₁ = −13.6 eV</code> trên giản đồ mức Bohr, năng lượng trạng thái kích thích đạt <code>E<sub>n</sub> = −13.6 + 12.75 = −0.85 eV</code>.',
    '🔎 <b>Bước 2/4:</b> Từ <code>−13.6 / n² = −0.85 ⇒ n² = 16</code> xác định nguyên tử nhảy lên quỹ đạo dừng <code>n = 4</code> (mức <code>N</code>)!',
    '📐 <b>Bước 3/4:</b> Trong một <b>đám khí</b> gồm vô số nguyên tử ở mức <code>n = 4</code>, mọi cặp chuyển mức <code>j → i</code> (<code>1 ≤ i &lt; j ≤ 4</code>) đều xảy ra.',
    '🎯 <b>Bước 4/4:</b> Đếm tổng hợp cả 3 dãy mũi tên chuyển mức (3 Lyman + 2 Balmer + 1 Paschen) trên thang năng lượng Bohr chốt số vạch phát xạ tối đa <b>N<sub>max</sub> = 4×3 / 2 = 6 vạch</b>!'
  ], {
    header: 'CĐ 405 · Bài 2 — Sơ Đồ Chuyển Mức Lượng Tử Bohr Của Đám Khí Hydro (ε = 12.75 eV)',
    sliderLabel: 'Nhóm vạch quan sát',
    min: 1, max: 3, step: 1, init: 1, stage4Val: 3,
    fmtVal: (g) => ['Dãy về n=1', 'Thêm dãy về n=2', 'Đủ cả 3 dãy'][g - 1],
    render: (st, g) => {
      const yLv = { 1: 206, 2: 128, 3: 88, 4: 62 };
      const eLv = { 1: 'n=1 (−13.60 eV)', 2: 'n=2 (−3.40 eV)', 3: 'n=3 (−1.51 eV)', 4: 'n=4 (−0.85 eV)' };
      let svg = '';
      [1, 2, 3, 4].forEach((n) => {
        svg += `<line x1="68" y1="${yLv[n]}" x2="278" y2="${yLv[n]}" stroke="${C.fg}" stroke-width="2"/>
          <circle cx="86" cy="${yLv[n]}" r="2.6" fill="${C.blue}"/>
          <text x="22" y="${yLv[n] + 4}" font-size="9.2" font-weight="700" fill="${C.blue}">${eLv[n].split(' ')[0]}</text>`;
      });
      svg += arrow(86, yLv[1], 86, yLv[4] + 3, 'A', 2.4);
      svg += `<text x="92" y="168" font-size="9.2" font-weight="700" fill="${C.amber}">+12.75eV</text>`;
      const trans = [[4, 1, 'V', 132], [3, 1, 'V', 152], [2, 1, 'V', 172]];
      if (g > 1) trans.push([4, 2, 'B', 202], [3, 2, 'R', 222]);
      if (g > 2) trans.push([4, 3, 'G', 252]);
      trans.forEach((tr) => {
        svg += arrow(tr[3], yLv[tr[0]], tr[3], yLv[tr[1]] - 3, tr[2], 2);
      });
      svg += `<rect x="308" y="42" width="196" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="320" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Tổ Hợp Phổ Đám Khí Hydro</text>
        <text x="320" y="80" font-size="9.2" fill="${C.muted}">E₄=−0.85, E₃=−1.51, E₂=−3.40 eV</text>`;
      if (st > 0) svg += `<text x="320" y="102" font-size="9.4" font-weight="700" fill="${C.amber}">① Eₙ = −13.6 + 12.75 = −0.85 eV</text>`;
      if (st > 1) svg += `<text x="320" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② n² = 13.6 / 0.85 = 16 ⇒ n = 4</text>`;
      if (st > 2) svg += `<text x="320" y="142" font-size="9.4" font-weight="700" fill="${C.violet}">③ Tổ hợp C(4, 2) = n(n − 1)/2</text>`;
      if (st === 4) svg += ansBadge(320, 188, 172, 'Nₘₐₓ = 6 vạch phổ');
      const banners = [
        'Kéo thanh trượt mở lần lượt các dãy phát xạ Lyman (về n=1), Balmer (về n=2) và Paschen (về n=3)!',
        'Hấp thụ cộng hưởng 12.75 eV đưa các nguyên tử từ mức cơ bản −13.60 eV lên mức −0.85 eV.',
        'Giải −13.6 / n² = −0.85 thu được bậc quỹ đạo dừng kích thích n = 4.',
        'Đám khí chứa rất nhiều nguyên tử nên xuất hiện trọn vẹn C(4, 2) = 3 + 2 + 1 chuyển dời.',
        'Tổng số vạch quang phổ phát ra tối đa của đám khí là 6 vạch!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Từ mức <code>n = 4</code>, đám khí phát tối đa <code>3</code> vạch Lyman + <code>2</code> vạch Balmer + <code>1</code> vạch Paschen = <code>6</code> vạch.`
        : `<b>Đang hiển thị (${trans.length} mũi tên phát xạ):</b> Hãy phân biệt "một đám khí" với "một nguyên tử đơn lẻ"!`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('405-3', 'Mô Hình Tam Giác Vuông Động Lượng Phản Ứng Hạt Nhân Rutherford α + ¹⁴N', [
    '🖼️ <b>Bước 0/4:</b> Hạt <code>α (4u, K<sub>α</sub> = 6.00 MeV)</code> bắn vào bia <code>¹⁴N (14u)</code> đứng yên sinh ra <code>p (1u)</code> bay vuông góc và <code>¹⁷O (17u)</code>.',
    '👣 <b>Bước 1/4:</b> Phản ứng <b>thu năng lượng</b> <code>ΔE = 1.20 MeV</code> nên tổng động năng sau phản ứng là <code>K<sub>p</sub> + K<sub>O</sub> = 6.00 − 1.20 = 4.80 MeV</code>!',
    '🔎 <b>Bước 2/4:</b> Vì <code>p<sub>p</sub> ⊥ p<sub>α</sub></code> và <code>p<sub>O</sub> = p<sub>α</sub> − p<sub>p</sub></code>, cạnh huyền tam giác vuông động lượng là <code>p<sub>O</sub></code>: <code>p<sub>O</sub>² = p<sub>α</sub>² + p<sub>p</sub>²</code>!',
    '📐 <b>Bước 3/4:</b> Thay liên hệ phi tương đối tính <code>p² = 2mK</code> vào tam giác vuông động lượng trên hình: <code>17K<sub>O</sub> = 4K<sub>α</sub> + K<sub>p</sub> ⇒ 17(4.80 − K<sub>p</sub>) = 24.0 + K<sub>p</sub></code>.',
    '🎯 <b>Bước 4/4:</b> Khi vectơ động lượng hạt prôtôn vuông góc <code>θ<sub>p</sub> = 90°</code> với chùm hạt <code>α</code> tới trên sơ đồ va chạm, phương trình <code>18K<sub>p</sub> = 57.6</code> chốt động năng <b>K<sub>p</sub> = 3.2 MeV</b>!'
  ], {
    header: 'CĐ 405 · Bài 3 — Phản Ứng Hạt Nhân Thu Năng Lượng α + ¹⁴N → p + ¹⁷O (pₚ ⊥ p(α))',
    sliderLabel: 'Góc bay prôtôn θₚ',
    min: 60, max: 120, step: 5, init: 75, stage4Val: 90,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const cx = 142;
      const cy = 146;
      let svg = `${arrow(36, cy, cx - 12, cy, 'A', 2.8)}
        <text x="40" y="${cy - 10}" font-size="9.5" font-weight="700" fill="${C.amber}">α (6.00 MeV)</text>
        <circle cx="${cx}" cy="${cy}" r="12" fill="rgba(2,132,199,0.25)" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="${C.blue}" stroke-width="1" stroke-dasharray="2,2"/>
        <line x1="28" y1="${cy}" x2="262" y2="${cy}" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="3,3"/>
        <text x="${cx}" y="${cy + 4}" font-size="9.3" font-weight="800" fill="${C.blue}" text-anchor="middle">¹⁴N</text>
        ${arrow(cx, cy, cx + 68 * Math.cos(rad), cy - 68 * Math.sin(rad), 'G', 2.5)}
        <text x="${(cx + 68 * Math.cos(rad) + 6).toFixed(1)}" y="${(cy - 68 * Math.sin(rad)).toFixed(1)}" font-size="9.5" font-weight="700" fill="${C.green}">p (1u)</text>
        ${arrow(cx, cy, cx + 82, cy + 32, 'V', 2.6)}
        <text x="${cx + 52}" y="${cy + 50}" font-size="9.5" font-weight="700" fill="${C.violet}">¹⁷O (17u)</text>`;
      if (deg === 90) {
        svg += `<rect x="${cx}" y="${cy - 12}" width="12" height="12" fill="none" stroke="${C.green}" stroke-width="1.4"/>`;
      }
      svg += `<rect x="308" y="40" width="196" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="320" y="58" font-size="10.2" font-weight="700" fill="${C.fg}">Tam Giác Vectơ Động Lượng</text>
        <polygon points="340,124 424,124 424,80" fill="rgba(124,58,237,0.12)" stroke="${C.violet}" stroke-width="1.8"/>
        <rect x="416" y="116" width="8" height="8" fill="none" stroke="${C.fg}" stroke-width="1.2"/>
        <text x="382" y="137" font-size="9.2" font-weight="700" fill="${C.amber}" text-anchor="middle">p(α)</text>
        <text x="431" y="106" font-size="9.2" font-weight="700" fill="${C.green}">pₚ</text>
        <text x="376" y="92" font-size="9.2" font-weight="700" fill="${C.violet}" text-anchor="end">p(O) (huyền)</text>`;
      if (st > 0) svg += `<text x="320" y="151" font-size="9.3" font-weight="700" fill="${C.red}">① Kₚ + K(O) = 6.0 − 1.2 = 4.8 MeV</text>`;
      if (st > 1) svg += `<text x="320" y="166" font-size="9.3" font-weight="700" fill="${C.blue}">② 17·K(O) = 4·K(α) + 1·Kₚ</text>`;
      if (st > 2) svg += `<text x="320" y="181" font-size="9.3" font-weight="700" fill="${C.violet}">③ 17(4.8 − Kₚ) = 24 + Kₚ ⇒ 18Kₚ=57.6</text>`;
      if (st === 4) svg += ansBadge(320, 195, 172, 'Kₚ = 3.2 MeV (K(O) = 1.6)');
      const banners = [
        'Đưa góc bay của hạt prôtôn về đúng 90° vuông góc với chùm hạt α tới để khóa tam giác vuông động lượng!',
        'Phản ứng thu năng lượng ΔE = 1.20 MeV nên tổng động năng sau phản ứng giảm còn 4.80 MeV.',
        'Cạnh huyền tam giác vuông vectơ p(α) = pₚ + p(O) là p(O) (không phải p(α)!): p(O)² = p(α)² + pₚ².',
        'Chuyển qua p² = 2mK: 17(4.80 − Kₚ) = 24.0 + Kₚ ⇒ 18·Kₚ = 57.6.',
        'Chốt động năng hạt prôtôn bay ra: Kₚ = 3.2 MeV!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại <code>θ<sub>p</sub> = 90°</code>, prôtôn mang động năng <code>K<sub>p</sub> = 3.2 MeV</code> và hạt nhân Ôxi mang <code>K<sub>O</sub> = 1.6 MeV</code>.`
        : `<b>Góc hướng prôtôn θ<sub>p</sub> = ${deg}°:</b> ${deg === 90 ? 'Đang vuông góc chuẩn 90° ⇒ cos 90° = 0!' : 'Khi θ ≠ 90° phải dùng thêm số hạng −2p(α)·pₚ·cos θ.'}`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('405-4', 'Mô Hình Tán Xạ Ngược Compton Tương Đối Tính & Bờ Động Năng Cực Đại', [
    '🖼️ <b>Bước 0/4:</b> Phôtôn tia gamma <code>ε₀ = 510 keV</code> tán xạ Compton lên êlectron tự do đứng yên (<code>m<sub>e</sub>c² = 510 keV</code>).',
    '👣 <b>Bước 1/4:</b> Quan sát sơ đồ va chạm phôtôn – êlectron tương đối tính: chia công thức dịch bước sóng cho <code>hc</code> thu được hệ thức nghịch đảo năng lượng <code>1/ε\' − 1/ε₀ = (1 − cos θ) / (m<sub>e</sub>c²)</code>.',
    '🔎 <b>Bước 2/4:</b> Động năng êlectron <code>K<sub>e</sub> = ε₀ − ε\'</code> đạt cực đại khi phôtôn bị bật ngược trực diện <code>θ = 180°</code> (<code>1 − cos 180° = 2</code>)!',
    '📐 <b>Bước 3/4:</b> Đưa góc tán xạ phôtôn về hướng bật ngược <code>θ = 180°</code> trên đồ thị phổ: <code>1/ε\' = 1/510 + 2/510 = 3/510</code> làm năng lượng phôtôn tán xạ giảm chạm đáy <code>ε\' = 170 keV</code>.',
    '🎯 <b>Bước 4/4:</b> Vạch mép phải cao nhất (bờ Compton) trên phổ động năng êlectron giật lùi xác nhận giá trị cực đại <b>K<sub>e,max</sub> = ε₀ − ε\'<sub>min</sub> = 510 − 170 = 340 keV</b>!'
  ], {
    header: 'CĐ 405 · Bài 4 — Tán Xạ Compton Tương Đối Tính (ε₀ = mₑ·c² = 510 keV, θ → 180°)',
    sliderLabel: 'Góc tán xạ phôtôn θ',
    min: 30, max: 180, step: 10, init: 90, stage4Val: 180,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const epsP = 510 / (1 + (1 - Math.cos(rad)));
      const ke = 510 - epsP;
      let specCurve = '';
      for (let a = 0; a < 181; a += 10) {
        const ep = 510 / (2 - Math.cos((a * Math.PI) / 180));
        const k = 510 - ep;
        const gx = 192 + a * 0.62;
        const gy = 204 - k * 0.32;
        specCurve += (a === 0 ? 'M ' : ' L ') + `${gx.toFixed(1)} ${gy.toFixed(1)}`;
      }
      const cx = 104;
      const cy = 136;
      let svg = `${arrow(24, cy, cx - 10, cy, 'A', 2.5)}
        <text x="26" y="${cy - 10}" font-size="9.3" font-weight="700" fill="${C.amber}">γ₀(510keV)</text>
        <circle cx="${cx}" cy="${cy}" r="7.5" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="1.8"/>
        <text x="${cx}" y="${cy - 11}" font-size="9.3" font-weight="800" fill="${C.blue}" text-anchor="middle">e⁻</text>
        ${arrow(cx, cy, cx + 62 * Math.cos(rad), cy - 62 * Math.sin(rad), 'V', 2.3)}
        <text x="30" y="76" font-size="9.3" font-weight="700" fill="${C.violet}">γ' tán xạ (θ=${deg}°)</text>
        ${arrow(cx, cy, cx + 66, cy + 28 * Math.sin(rad), 'G', 2.4)}
        <text x="116" y="186" font-size="9.3" font-weight="700" fill="${C.green}">e⁻ giật lùi</text>
        <rect x="184" y="72" width="126" height="142" rx="6" fill="${C.alt}" stroke="${C.border}"/>
        <line x1="192" y1="204" x2="304" y2="204" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="192" y1="92" x2="192" y2="204" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="303.6" y1="95" x2="303.6" y2="204" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="2,2"/>
        <line x1="192" y1="95.2" x2="303.6" y2="95.2" stroke="${C.green}" stroke-width="1.0" stroke-dasharray="2,2"/>
        <circle cx="${cx}" cy="${cy}" r="2.2" fill="${C.blue}"/>
        <text x="192" y="88" font-size="9.2" font-weight="700" fill="${C.fg}">Đường Kₑ(θ) tới 180°</text>
        <path d="${specCurve}" fill="none" stroke="${C.green}" stroke-width="2"/>
        <circle cx="${(192 + deg * 0.62).toFixed(1)}" cy="${(204 - ke * 0.32).toFixed(1)}" r="4.5" fill="${C.red}"/>`;
      svg += `<rect x="318" y="42" width="186" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="330" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Động Học Tương Đối Tính</text>
        <text x="330" y="80" font-size="9.4" fill="${C.violet}">Phôtôn còn: ε' = ${epsP.toFixed(1)} keV</text>`;
      if (st > 0) svg += `<text x="330" y="102" font-size="9.3" font-weight="700" fill="${C.blue}">① 1/ε' − 1/ε₀ = (1−cosθ)/510</text>`;
      if (st > 1) svg += `<text x="330" y="122" font-size="9.3" font-weight="700" fill="${C.red}">② Cực đại tại θ = 180° (1−cos=2)</text>`;
      if (st > 2) svg += `<text x="330" y="142" font-size="9.3" font-weight="700" fill="${C.violet}">③ ε'ₘᵢₙ = 510 / 3 = 170 keV</text>`;
      if (st === 4) svg += ansBadge(330, 188, 162, 'Kₑ,ₘₐₓ = 340 keV');
      const banners = [
        'Quay góc tán xạ phôtôn θ từ 30° tới va chạm bật ngược 180° để theo dõi phôtôn nhường năng lượng cho e⁻!',
        'Êlectron tự do không bao giờ hấp thụ trọn 510 keV vì sẽ vi phạm bảo toàn tứ-động lượng Einstein.',
        'Tại tán xạ ngược θ = 180°, thừa số (1 − cos θ) đạt cực đại bằng 2.',
        'Phôtôn bật ngược vẫn giữ lại năng lượng tối thiểu ε\' = 510 / 3 = 170 keV.',
        'Chốt bờ Compton cực đại của êlectron giật lùi: Kₑ,ₘₐₓ = 510 − 170 = 340 keV!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ở góc tán xạ ngược <code>θ = 180°</code>, <code>ε' = 170 keV</code> và êlectron nhận <code>K<sub>e,max</sub> = 340 keV</code> (<code>v = 0.80c</code>).`
        : `<b>Tại góc tán xạ θ = ${deg}°:</b> Phôtôn tán xạ mang đi <code>ε' = ${epsP.toFixed(1)} keV</code>, phần còn lại truyền cho êlectron giật lùi.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 406: THỨ NGUYÊN BUCKINGHAM Π & HỒI QUY IPhO (4 LABS)
     ======================================================================== */
  registerPrimary('phys_406_iphoexp', [
    '🖼️ <b>Bước 0/4:</b> Cầu lửa sóng xung kích G.I. Taylor <code>R = C·E<sup>α</sup>·ρ₀<sup>β</sup>·t<sup>γ</sup></code>: chuẩn <code>(E₁, 1.0 ms → 10 cm)</code>, thử <code>(243E₁, 32.0 ms)</code>.',
    '👣 <b>Bước 1/4:</b> Đối chiếu bảng ma trận thứ nguyên bên phải mặt cầu xung kích Taylor trên hình: biểu diễn <code>[R] = L</code>, <code>[E] = M·L²·T⁻²</code>, <code>[ρ₀] = M·L⁻³</code> và <code>[t] = T</code> qua cơ sở <code>(M, L, T)</code>.',
    '🔎 <b>Bước 2/4:</b> Cân bằng mũ <code>M, L, T</code>: <code>α + β = 0</code>, <code>2α − 3β = 1</code>, <code>−2α + γ = 0</code> ⇒ <code>α = 1/5, β = −1/5, γ = 2/5</code>!',
    '📐 <b>Bước 3/4:</b> Quy luật đồng dạng <code>R₂ / R₁ = (E₂ / E₁)<sup>1/5</sup> · (t₂ / t₁)<sup>2/5</sup> = 243<sup>1/5</sup> × 32<sup>2/5</sup> = 3 × 4 = 12</code>.',
    '🎯 <b>Bước 4/4:</b> Quan sát vòm cầu lửa thứ hai nở rộng gấp <code>3 × 4 = 12</code> lần vòm chuẩn trên hình vẽ theo luật đồng dạng Taylor chốt bán kính <b>R₂ = 12 × 10 = 120 cm</b>!'
  ], {
    header: 'CĐ 406 · Bài 1 — Định Lý Thứ Nguyên Buckingham Π Cho Cầu Lửa Sóng Xung Kích G.I. Taylor',
    sliderLabel: 'Thời điểm chụp t₂',
    min: 1, max: 32, step: 1, init: 8, stage4Val: 32,
    fmtVal: (t) => `${t} ms`,
    render: (st, t) => {
      const rNow = 10 * 3 * Math.pow(t, 0.4);
      const rPx = Math.min(108, rNow * 0.85);
      const rMid = rPx * 0.58;
      let svg = `<rect x="24" y="210" width="272" height="10" fill="url(#hatchGnd)"/>
        <line x1="24" y1="210" x2="296" y2="210" stroke="${C.fg}" stroke-width="2"/>
        <line x1="66" y1="207" x2="66" y2="214" stroke="${C.muted}" stroke-width="1.4"/>
        <line x1="116" y1="207" x2="116" y2="214" stroke="${C.muted}" stroke-width="1.4"/>
        <line x1="216" y1="207" x2="216" y2="214" stroke="${C.muted}" stroke-width="1.4"/>
        <line x1="266" y1="207" x2="266" y2="214" stroke="${C.muted}" stroke-width="1.4"/>
        <path d="M 150 210 A 16 16 0 0 1 182 210" fill="rgba(2,132,199,0.28)" stroke="${C.blue}" stroke-width="1.8"/>
        <path d="M ${(166 - rMid).toFixed(1)} 210 A ${rMid.toFixed(1)} ${rMid.toFixed(1)} 0 0 1 ${(166 + rMid).toFixed(1)} 210" fill="none" stroke="${C.violet}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <path d="M ${(166 - rPx).toFixed(1)} 210 A ${rPx.toFixed(1)} ${rPx.toFixed(1)} 0 0 1 ${(166 + rPx).toFixed(1)} 210" fill="rgba(217,119,6,0.20)" stroke="${C.amber}" stroke-width="2.4"/>
        ${arrow(166, 210 - rPx, 166, Math.max(82, 210 - rPx - 14), 'A', 1.8)}
        ${arrow(166 - rPx * 0.707, 210 - rPx * 0.707, 166 - (rPx + 13) * 0.707, 210 - (rPx + 13) * 0.707, 'A', 1.8)}
        ${arrow(166 + rPx * 0.707, 210 - rPx * 0.707, 166 + (rPx + 13) * 0.707, 210 - (rPx + 13) * 0.707, 'A', 1.8)}
        <circle cx="166" cy="210" r="3.5" fill="${C.red}"/>
        <text x="166" y="72" font-size="9.6" font-weight="700" fill="${C.fg}" text-anchor="middle">Mặt sóng cầu Sedov – Taylor (E₂ = 243·E₁)</text>
        <text x="34" y="198" font-size="9.2" fill="${C.blue}">R₁=10cm (1ms)</text>`;
      svg += `<rect x="312" y="42" width="192" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Ma Trận Thứ Nguyên [M, L, T]</text>
        <text x="324" y="80" font-size="9.3" fill="${C.muted}">[E]=ML²T⁻², [ρ₀]=ML⁻³, [t]=T</text>`;
      if (st > 0) svg += `<text x="324" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① M: α+β=0 · L: 2α−3β=1</text>`;
      if (st > 1) svg += `<text x="324" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② α = 1/5, β = −1/5, γ = 2/5</text>`;
      if (st > 2) svg += `<text x="324" y="142" font-size="9.4" font-weight="700" fill="${C.amber}">③ 243¹ᐟ⁵ × 32²ᐟ⁵ = 3 × 4</text>`;
      if (st === 4) svg += ansBadge(324, 188, 168, 'R₂ = 120 cm (tại 32 ms)');
      const banners = [
        'Kéo thời điểm t₂ từ 1 ms đến 32 ms để quan sát vòm sóng xung kích cam mở rộng chậm dần theo t²ᐟ⁵!',
        'Hệ 3 phương trình tuyến tính từ 3 thứ nguyên độc lập M, L, T giải duy nhất bộ số mũ (α, β, γ).',
        'Tổ hợp không thứ nguyên Π = R / (E·t²/ρ₀)¹ᐟ⁵ = const khóa chặt mọi vụ nổ điểm.',
        'Năng lượng tăng 243 = 3⁵ lần đóng góp nhân 3; thời gian tăng 32 = 2⁵ lần đóng góp nhân 2² = 4.',
        'Chốt bán kính cầu lửa tại t₂ = 32.0 ms: R₂ = 10 × 3 × 4 = 120 cm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>R ∝ E<sup>1/5</sup>·t<sup>2/5</sup></code>, tại <code>E₂ = 243E₁</code> và <code>t₂ = 32 ms</code> bán kính đạt <code>R₂ = 120 cm</code>.`
        : `<b>Đang chụp tại t₂ = ${t} ms (với E₂ = 243E₁):</b> Mặt sóng xung kích bung ra theo quy luật phi tuyến giảm tốc <code>v<sub>s</sub> = dR/dt ∝ t<sup>−3/5</sup></code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('406-2', 'Mô Hình Tán Sắc Dị Thường Sóng Mao Dẫn Bề Mặt Chất Lỏng', [
    '🖼️ <b>Bước 0/4:</b> Sóng mao dẫn bước sóng ngắn trên mặt thoáng chất lỏng sâu có <code>ω = C·σ<sup>a</sup>·ρ<sup>b</sup>·k<sup>c</sup></code>; giảm bước sóng <code>λ</code> đi <code>9</code> lần.',
    '👣 <b>Bước 1/4:</b> Suất căng bề mặt là lực trên chiều dài nên <code>[σ] = (MLT⁻²)/L = MT⁻²</code> (không chứa <code>L</code>!).',
    '🔎 <b>Bước 2/4:</b> Cân bằng <code>[ω] = T⁻¹</code> với <code>[ρ] = ML⁻³, [k] = L⁻¹</code> cho <code>a = 1/2, b = −1/2, c = 3/2</code> (<code>ω ∝ √(σk³/ρ)</code>).',
    '📐 <b>Bước 3/4:</b> Tốc độ truyền pha <code>v<sub>p</sub> = ω / k = C·√(σk / ρ) ∝ 1 / √λ</code> (bước sóng càng ngắn chạy càng nhanh!).',
    '🎯 <b>Bước 4/4:</b> Quan sát gợn sóng mao dẫn nén dày gấp 9 lần trên mặt thoáng chất lỏng: theo quy luật tán sắc dị thường <code>v<sub>p</sub> ∝ 1/√λ</code>, tốc độ truyền pha tăng gấp <b>√9 = 3 lần</b>!'
  ], {
    header: 'CĐ 406 · Bài 2 — Hệ Thức Tán Sắc Sóng Mao Dẫn ω ∝ √(σ·k³/ρ) & Tốc Độ Pha vₚ = ω/k',
    sliderLabel: 'Hệ số nén bước sóng λ₁/λ₂',
    min: 1, max: 9, step: 1, init: 4, stage4Val: 9,
    fmtVal: (f) => `${f} lần`,
    render: (st, f) => {
      const vpGain = Math.pow(f, 0.5);
      let wave = '';
      for (let i = 0; i < 121; i++) {
        const u = i / 120;
        const gx = 28 + u * 264;
        const gy = 136 - 24 * Math.sin(u * Math.PI * 2 * (1.2 + f * 0.55));
        wave += (i === 0 ? 'M ' : ' L ') + `${gx.toFixed(1)} ${gy.toFixed(1)}`;
      }
      const lamPx = 264 / (1.2 + f * 0.55);
      let svg = `<rect x="28" y="136" width="264" height="78" rx="4" fill="rgba(2,132,199,0.16)"/>
        <line x1="28" y1="214" x2="292" y2="214" stroke="${C.blue}" stroke-width="1.6"/>
        <path d="M 36 168 Q 92 160 148 168 T 282 168" fill="none" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="3,3"/>
        <path d="M 36 184 Q 92 178 148 184 T 282 184" fill="none" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="3,3"/>
        <path d="${wave}" fill="none" stroke="${C.blue}" stroke-width="2.4"/>
        <line x1="48" y1="62" x2="${(48 + lamPx).toFixed(1)}" y2="62" stroke="${C.violet}" stroke-width="1.8" marker-start="url(#arrV)" marker-end="url(#arrV)"/>
        <line x1="48" y1="56" x2="48" y2="72" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="${(48 + lamPx).toFixed(1)}" y1="56" x2="${(48 + lamPx).toFixed(1)}" y2="72" stroke="${C.violet}" stroke-width="1.2"/>
        <text x="${(48 + lamPx + 6).toFixed(1)}" y="66" font-size="9.3" font-weight="700" fill="${C.violet}">λ</text>
        <circle cx="88" cy="112" r="2.8" fill="${C.amber}"/>
        ${arrow(88, 112, 70, 124, 'A', 1.6)}
        ${arrow(88, 112, 106, 124, 'A', 1.6)}
        ${arrow(136, 92, 136 + 28 * vpGain, 92, 'G', 2.4)}
        <text x="136" y="82" font-size="9.5" font-weight="700" fill="${C.green}">Tốc độ pha vₚ = ω / k</text>
        <text x="34" y="202" font-size="9.3" font-weight="700" fill="${C.blue}">Chất lỏng: suất căng σ (N/m), mật độ ρ (kg/m³)</text>`;
      svg += `<rect x="308" y="42" width="196" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="320" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Phân Tích Thứ Nguyên Sóng</text>
        <text x="320" y="80" font-size="9.4" fill="${C.red}">Lưu ý vàng: [σ] = M·T⁻² (≠ áp suất!)</text>`;
      if (st > 0) svg += `<text x="320" y="102" font-size="9.4" font-weight="700" fill="${C.violet}">① a = 1/2, b = −1/2, c = 3/2</text>`;
      if (st > 1) svg += `<text x="320" y="122" font-size="9.4" font-weight="700" fill="${C.blue}">② ω ∝ k³ᐟ² ⇒ vₚ = ω/k ∝ k¹ᐟ²</text>`;
      if (st > 2) svg += `<text x="320" y="142" font-size="9.4" font-weight="700" fill="${C.green}">③ vₚ ∝ λ⁻¹ᐟ² (tán sắc mao dẫn)</text>`;
      if (st === 4) svg += ansBadge(320, 188, 172, 'vₚ tăng gấp 3 lần');
      const banners = [
        'Tăng hệ số thu ngắn bước sóng λ₁/λ₂ từ 1 lên 9 để thấy gợn sóng mao dẫn càng dày thì vₚ càng nhanh!',
        'Từ [σ] = MT⁻², [ρ] = ML⁻³, [k] = L⁻¹ giải được duy nhất ω = C·√(σ·k³ / ρ).',
        'Chia ω cho k để lấy tốc độ truyền pha: vₚ = ω / k = C·√(σ·k / ρ) ∝ √k ∝ 1/√λ.',
        'Khi bước sóng giảm 9 lần (k tăng 9 lần): ω tăng 27 lần nhưng vₚ = ω/k tăng 27/9 = √9 lần.',
        'Chốt hệ số tăng tốc độ pha sóng mao dẫn: tăng đúng 3 lần!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Khi <code>λ</code> giảm <code>9</code> lần, tốc độ truyền pha <code>v<sub>p</sub> ∝ λ<sup>−1/2</sup></code> tăng lên đúng <code>3</code> lần.`
        : `<b>Thử nén bước sóng ${f} lần:</b> Số sóng <code>k</code> tăng <code>${f}</code> lần, lực căng bề mặt uống cong mạnh hơn làm sóng chạy nhanh hơn!`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('406-3', 'Mô Hình Hồi Quy Log–Log Đèn Dây Tóc Vonfram Thực Nghiệm IPhO', [
    '🖼️ <b>Bước 0/4:</b> Đồ thị Log–Log <code>Y = ln(P)</code> theo <code>X = ln(R)</code> của dây tóc đèn Vonfram đi qua <code>M₁(1.50; −1.40)</code> và <code>M₂(3.50; 5.00)</code>.',
    '👣 <b>Bước 1/4:</b> Quy luật lũy thừa <code>P = A·R<sup>n</sup></code> biến thành đường thẳng <code>Y = ln A + n·X</code> trên mặt phẳng Log–Log.',
    '🔎 <b>Bước 2/4:</b> Độ dốc đường thẳng cho bậc thực nghiệm <code>n = (5.00 − (−1.40)) / (3.50 − 1.50) = 6.40 / 2.00 = 3.20</code>!',
    '📐 <b>Bước 3/4:</b> Kết hợp bức xạ Stefan–Boltzmann <code>P ∝ T⁴</code> và điện trở <code>R ∝ T<sup>β</sup></code> suy ra <code>P ∝ T<sup>β·n</sup> ⇒ β·n = 4</code>.',
    '🎯 <b>Bước 4/4:</b> Từ hệ số góc <code>n = 3.20</code> của đường thẳng hồi quy qua hai điểm chuẩn trên mặt phẳng Log–Log <code>ln P – ln R</code>, tỉ số <code>β = 4 / n</code> chốt số mũ Vonfram <b>β = 1.25</b>!'
  ], {
    header: 'CĐ 406 · Bài 3 — Đồ Thị Log–Log ln(P) Theo ln(R) Đo Số Mũ Điện Trở Vonfram β (IPhO)',
    sliderLabel: 'Điểm đo X = ln(R)',
    min: 1.5, max: 3.5, step: 0.1, init: 2.2, stage4Val: 3.5,
    fmtVal: (X) => X.toFixed(2),
    render: (st, X) => {
      const Y = -1.4 + 3.2 * (X - 1.5);
      const sx = (x) => 78 + (x - 1.2) * 82;
      const sy = (y) => 176 - y * 21;
      let svg = `${arrow(78, 212, 78, 44, 'B', 1.6)}${arrow(62, 176, 296, 176, 'B', 1.6)}
        <text x="32" y="54" font-size="9.4" font-weight="700" fill="${C.fg}">Y=ln(P)</text>
        <text x="252" y="193" font-size="9.4" font-weight="700" fill="${C.fg}">X=ln(R)</text>
        <line x1="${sx(1.35).toFixed(1)}" y1="${sy(-1.88).toFixed(1)}" x2="${sx(3.6).toFixed(1)}" y2="${sy(5.32).toFixed(1)}" stroke="${C.blue}" stroke-width="2.3"/>
        <line x1="${sx(2.0).toFixed(1)}" y1="173" x2="${sx(2.0).toFixed(1)}" y2="179" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(2.5).toFixed(1)}" y1="173" x2="${sx(2.5).toFixed(1)}" y2="179" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(3.0).toFixed(1)}" y1="173" x2="${sx(3.0).toFixed(1)}" y2="179" stroke="${C.muted}" stroke-width="1.2"/>
        <circle cx="${sx(2.0).toFixed(1)}" cy="${sy(0.25).toFixed(1)}" r="2.8" fill="${C.blue}"/>
        <circle cx="${sx(2.5).toFixed(1)}" cy="${sy(1.75).toFixed(1)}" r="2.8" fill="${C.blue}"/>
        <circle cx="${sx(3.0).toFixed(1)}" cy="${sy(3.45).toFixed(1)}" r="2.8" fill="${C.blue}"/>
        <circle cx="${sx(1.5).toFixed(1)}" cy="${sy(-1.4).toFixed(1)}" r="4.5" fill="${C.violet}"/>
        <text x="${(sx(1.5) + 8).toFixed(1)}" y="${(sy(-1.4) + 5).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.violet}">M₁(1.5; −1.4)</text>
        <circle cx="${sx(3.5).toFixed(1)}" cy="${sy(5.0).toFixed(1)}" r="4.5" fill="${C.green}"/>
        <text x="${(sx(3.5) - 86).toFixed(1)}" y="${(sy(5.0) - 4).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.green}">M₂(3.5; 5.0)</text>
        <circle cx="${sx(X).toFixed(1)}" cy="${sy(Y).toFixed(1)}" r="5.5" fill="none" stroke="${C.amber}" stroke-width="2.2"/>`;
      if (st > 1) {
        svg += `<polyline points="${sx(1.5).toFixed(1)},${sy(-1.4).toFixed(1)} ${sx(3.5).toFixed(1)},${sy(-1.4).toFixed(1)} ${sx(3.5).toFixed(1)},${sy(5.0).toFixed(1)}" fill="none" stroke="${C.amber}" stroke-dasharray="4,2"/>`;
      }
      svg += `<rect x="312" y="42" width="192" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Giải Mã Lũy Thừa Kép</text>
        <text x="324" y="80" font-size="9.4" fill="${C.amber}">Tại X=${X.toFixed(2)} ⇒ Y=ln(P)=${Y.toFixed(2)}</text>`;
      if (st > 0) svg += `<text x="324" y="102" font-size="9.4" font-weight="700" fill="${C.blue}">① ΔY = 5.00 − (−1.40) = 6.40</text>`;
      if (st > 1) svg += `<text x="324" y="122" font-size="9.4" font-weight="700" fill="${C.green}">② Hệ số góc n = 6.40 / 2.00 = 3.20</text>`;
      if (st > 2) svg += `<text x="324" y="142" font-size="9.4" font-weight="700" fill="${C.violet}">③ P ∝ Rⁿ ∝ Tᵝⁿ = T⁴</text>`;
      if (st === 4) svg += ansBadge(324, 188, 168, 'β = 4 / 3.20 = 1.25');
      const banners = [
        'Trượt điểm làm việc dọc đường thẳng Log–Log: công suất đèn tăng vọt từ 0.25 W lên 148 W!',
        'Cẩn thận dấu âm của Y₁ = −1.40: hiệu tung độ ΔY = 5.00 − (−1.40) = +6.40.',
        'Độ dốc Log–Log xác định bậc lũy thừa vĩ mô P ∝ R³·²⁰.',
        'Ghép với định luật bức xạ vật đen Stefan–Boltzmann P ∝ T⁴ cho 3.20·β = 4.',
        'Chốt số mũ nhiệt độ của điện trở Vonfram: β = 1.25!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Hệ số góc <code>n = 3.20</code> kết hợp <code>P ∝ T⁴</code> xác định số mũ <code>β = 4 / 3.20 = 1.25</code>.`
        : `<b>Tại X = ln(R) = ${X.toFixed(2)}:</b> Điện trở thực <code>R ≈ ${Math.exp(X).toFixed(1)} Ω</code>, công suất bức xạ <code>P ≈ ${Math.exp(Y).toFixed(2)} W</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('406-4', 'Mô Hình Hồi Quy Bán Lôgarit (Semi-Log) Giải Mã Hộp Đen Tụ Điện IPhO', [
    '🖼️ <b>Bước 0/4:</b> Siêu tụ <code>C</code> trong hộp đen phóng điện qua vôn kế thực <code>R<sub>V</sub> = 250 kΩ</code>; đồ thị <code>Y = ln(U)</code> theo <code>t (s)</code> qua <code>(10 s; 2.10)</code> và <code>(60 s; 1.10)</code>.',
    '👣 <b>Bước 1/4:</b> Quy luật hàm mũ <code>U(t) = U₀·e<sup>−t/τ</sup></code> lấy lôgarit tự nhiên thành đường thẳng <code>Y = ln U₀ − (1/τ)·t</code>!',
    '🔎 <b>Bước 2/4:</b> Độ dốc âm trên đồ thị bán lôgarit: <code>−1/τ = (1.10 − 2.10) / (60 − 10) = −0.020 s⁻¹</code>.',
    '📐 <b>Bước 3/4:</b> Hằng số thời gian phóng điện của mạch là <code>τ = R<sub>V</sub>·C = 50 s</code> (với <code>R<sub>V</sub> = 2.50 × 10⁵ Ω</code>).',
    '🎯 <b>Bước 4/4:</b> Từ độ dốc đường bán lôgarit <code>ln U(t)</code> suy ra hằng số thời gian <code>τ = 50 s</code>, chia cho điện trở vôn kế <code>R<sub>V</sub> = 250 kΩ</code> chốt điện dung hộp đen <b>C = 200 μF</b>!'
  ], {
    header: 'CĐ 406 · Bài 4 — Đồ Thị Bán Lôgarit ln(U) Theo Thời Gian t (Rᵥ = 250 kΩ)',
    sliderLabel: 'Thời điểm đo t',
    min: 0, max: 75, step: 5, init: 30, stage4Val: 60,
    fmtVal: (t) => `${t} s`,
    render: (st, t) => {
      const yVal = 2.3 - 0.02 * t;
      const uVolt = Math.exp(yVal);
      const sx = (tm) => 66 + tm * 2.8;
      const sy = (yv) => 206 - yv * 62;
      let svg = `${arrow(66, 210, 66, 44, 'B', 1.6)}${arrow(66, 206, 298, 206, 'B', 1.6)}
        <text x="26" y="54" font-size="9.4" font-weight="700" fill="${C.fg}">Y=ln(U)</text>
        <text x="274" y="224" font-size="9.4" font-weight="700" fill="${C.fg}">t (s)</text>
        <line x1="${sx(0)}" y1="${sy(2.3).toFixed(1)}" x2="${sx(76).toFixed(1)}" y2="${sy(0.78).toFixed(1)}" stroke="${C.blue}" stroke-width="2.3"/>
        <line x1="${sx(25)}" y1="203" x2="${sx(25)}" y2="209" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(40)}" y1="203" x2="${sx(40)}" y2="209" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="${sx(75)}" y1="203" x2="${sx(75)}" y2="209" stroke="${C.muted}" stroke-width="1.2"/>
        <circle cx="${sx(25)}" cy="${sy(1.82).toFixed(1)}" r="2.8" fill="${C.blue}"/>
        <circle cx="${sx(40)}" cy="${sy(1.48).toFixed(1)}" r="2.8" fill="${C.blue}"/>
        <circle cx="${sx(75)}" cy="${sy(0.81).toFixed(1)}" r="2.8" fill="${C.blue}"/>
        <circle cx="${sx(10)}" cy="${sy(2.1).toFixed(1)}" r="4.5" fill="${C.green}"/>
        <text x="${sx(10) + 6}" y="${(sy(2.1) - 5).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.green}">A(10s; 2.10)</text>
        <circle cx="${sx(60)}" cy="${sy(1.1).toFixed(1)}" r="4.5" fill="${C.violet}"/>
        <text x="${sx(60) - 54}" y="${(sy(1.1) + 16).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.violet}">B(60s; 1.10)</text>
        <circle cx="${sx(t).toFixed(1)}" cy="${sy(yVal).toFixed(1)}" r="5.5" fill="none" stroke="${C.amber}" stroke-width="2.2"/>`;
      svg += `<rect x="312" y="42" width="192" height="186" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="60" font-size="10.2" font-weight="700" fill="${C.fg}">Giải Mã Hộp Đen RC</text>
        <text x="324" y="80" font-size="9.4" fill="${C.amber}">Tại t=${t}s: U=${uVolt.toFixed(2)}V, lnU=${yVal.toFixed(2)}</text>
        <text x="324" y="98" font-size="9.3" fill="${C.muted}">Điện trở nội vôn kế: Rᵥ = 250 kΩ</text>`;
      if (st > 0) svg += `<text x="324" y="120" font-size="9.4" font-weight="700" fill="${C.blue}">① ln U = ln U₀ − (1 / τ)·t</text>`;
      if (st > 1) svg += `<text x="324" y="140" font-size="9.4" font-weight="700" fill="${C.violet}">② Độ dốc = −1.00 / 50 = −0.02 s⁻¹</text>`;
      if (st > 2) svg += `<text x="324" y="160" font-size="9.4" font-weight="700" fill="${C.green}">③ τ = Rᵥ·C = 50 s</text>`;
      if (st === 4) svg += ansBadge(324, 188, 168, 'C = 200 μF');
      const banners = [
        'Kéo thời gian t để quan sát đường suy giảm mũ U(t) duỗi thẳng tắp trên trục bán lôgarit Y = ln(U)!',
        'Khác với hàm lũy thừa dùng Log–Log, hàm mũ theo thời gian dùng trục tung ln(U) và trục hoành t tuyến tính.',
        'Trong 50 s (từ 10 s đến 60 s), ln(U) giảm đúng 1.00 đơn vị ⇒ hằng số thời gian τ = 50 s.',
        'Chia hằng số thời gian τ = 50 s cho điện trở nội vôn kế Rᵥ = 2.50 × 10⁵ Ω.',
        'Chốt điện dung tụ điện trong hộp đen: C = 2.00 × 10⁻⁴ F = 200 μF!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Từ <code>τ = 50 s</code> và <code>R<sub>V</sub> = 250 kΩ</code>, điện dung hộp đen là <code>C = 200 μF</code>.`
        : `<b>Tại t = ${t} s:</b> Số chỉ vôn kế thực là <code>U = ${uVolt.toFixed(2)} V</code>, tương ứng tung độ bán lôgarit <code>Y = ln(U) = ${yVal.toFixed(2)}</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 307: CHUYỂN ĐỘNG TRÒN, NÉM XIÊN CỰC TRỊ & HQC PHI QUÁN TÍNH (4 LABS)
     ======================================================================== */
  registerPrimary('phys_307_circproj', [
    '🖼️ <b>Bước 0/4:</b> Ô tô vào khúc cua phẳng ngang bán kính <code>R = 90 m</code> có mặt đường nghiêng góc <code>θ</code> (<code>tan θ = 0.50</code>) về tâm cua, hệ số ma sát nghỉ <code>μ = 1/3</code>.',
    '👣 <b>Bước 1/4:</b> Ở vùng tốc độ cao sắp trượt văng ra mép ngoài, lực ma sát nghỉ <code>f<sub>ms</sub></code> đổi chiều hướng <b>xuống dọc mặt dốc</b> để giữ xe!',
    '🔎 <b>Bước 2/4:</b> Gia tốc hướng tâm nằm ngang (hướng về tâm cua <code>O</code>) nên chiếu lên hệ trục ngang – đứng: <code>N·sin θ + f<sub>ms</sub>·cos θ = m·v² / R</code> và <code>N·cos θ − f<sub>ms</sub>·sin θ = m·g</code>.',
    '📐 <b>Bước 3/4:</b> Tại giới hạn trượt <code>f<sub>ms</sub> = μ·N</code>, lập tỉ số hai phương trình cho <code>v<sub>max</sub>² / (R·g) = (tan θ + μ) / (1 − μ·tan θ) = (5/6) / (5/6) = 1</code>.',
    '🎯 <b>Bước 4/4:</b> Từ <code>v<sub>max</sub>² = R·g = 90 × 10 = 900</code> xác định tốc độ qua cua tối đa an toàn <b>v<sub>max</sub> = 30 m/s</b>!'
  ], {
    header: 'CĐ 307 · Bài 1 — Mặt Cắt Khúc Cua Đường Cao Tốc Nghiêng (tan θ = 0.50, R = 90 m, μ = 1/3)',
    sliderLabel: 'Tốc độ vào cua v',
    min: 22, max: 34, step: 1, init: 25, stage4Val: 30,
    fmtVal: (v) => `${v} m/s`,
    render: (st, v) => {
      const aCent = (v * v) / 90;
      const vIdeal = Math.pow(450, 0.5);
      const skid = v > 30;
      const downSlope = v > vIdeal;
      const gx = 190;
      const gy = 131;
      const fLen = Math.min(38, 14 + (v - 21.2) * 2.1);
      let svg = `<rect x="22" y="210" width="276" height="10" fill="url(#hatchGnd)"/>
        <line x1="22" y1="210" x2="298" y2="210" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="32" y1="60" x2="32" y2="210" stroke="${C.violet}" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="32" cy="131" r="3.5" fill="${C.violet}"/>
        <text x="22" y="52" font-size="9.3" font-weight="700" fill="${C.violet}">Trục tâm O</text>
        <line x1="238" y1="64" x2="${(238 - Math.min(84, aCent * 6.2)).toFixed(1)}" y2="64" stroke="${C.green}" stroke-width="2.1" stroke-dasharray="4.5,2.5" marker-end="url(#arrG)"/>
        <text x="196" y="53" font-size="9.2" font-weight="800" fill="${C.green}" text-anchor="middle">a(ht) = v²/R → tâm O</text>
        <polygon points="72,210 292,210 292,100" fill="rgba(2,132,199,0.14)" stroke="${C.blue}" stroke-width="2"/>
        <line x1="72" y1="210" x2="292" y2="100" stroke="${C.blue}" stroke-width="2.6"/>
        <path d="M 112 210 A 40 40 0 0 0 108 192" fill="none" stroke="${C.blue}" stroke-width="1.6"/>
        <text x="118" y="203" font-size="9.4" font-weight="700" fill="${C.blue}">tan θ = 0.50</text>
        <g transform="translate(196, 145) rotate(-26.57)">
          <rect x="-21" y="-6" width="8" height="6" rx="1.5" fill="${C.fg}"/>
          <rect x="13" y="-6" width="8" height="6" rx="1.5" fill="${C.fg}"/>
          <rect x="-23" y="-18" width="46" height="12" rx="3" fill="${skid ? 'rgba(220,38,38,0.28)' : 'rgba(217,119,6,0.26)'}" stroke="${skid ? C.red : C.amber}" stroke-width="1.8"/>
          <polygon points="-15,-18 -10,-27 10,-27 15,-18" fill="rgba(2,132,199,0.22)" stroke="${C.fg}" stroke-width="1.3"/>
          <circle cx="-15" cy="-12" r="2" fill="${C.red}"/>
          <circle cx="15" cy="-12" r="2" fill="${C.red}"/>
        </g>
        <circle cx="${gx}" cy="${gy}" r="3.5" fill="${C.fg}"/>
        ${arrow(gx, gy, gx, gy + 48, 'A', 2.3)}
        <text x="${gx + 7}" y="${gy + 46}" font-size="9.4" font-weight="800" fill="${C.amber}">P = mg</text>
        ${arrow(gx, gy, gx - 22, gy - 44, 'B', 2.3)}
        <text x="${gx - 28}" y="${gy - 40}" font-size="9.5" font-weight="800" fill="${C.blue}" text-anchor="end">N</text>
        ${arrow(gx, gy, gx - 0.8944 * fLen, gy + 0.4472 * fLen, 'R', 2.3)}
        <text x="${(gx - 0.8944 * fLen - 5).toFixed(1)}" y="${(gy + 0.4472 * fLen - 4).toFixed(1)}" font-size="9.4" font-weight="800" fill="${C.red}" text-anchor="end">fₘₛ</text>`;
      if (st > 0) {
        svg += `<line x1="32" y1="${gy}" x2="${gx}" y2="${gy}" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="3,3"/>`;
      }
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Cân Bằng Lực Mặt Cua Nghiêng</text>
        <text x="324" y="77" font-size="9.4" fill="${C.blue}">a(ht) = v²/R = ${aCent.toFixed(2)} m/s²</text>
        <text x="324" y="94" font-size="9.3" font-weight="700" fill="${skid ? C.red : C.green}">${skid ? '⚠️ Vượt ma sát nghỉ ⇒ Văng!' : (downSlope ? '✓ fₘₛ hướng xuống giữ xe' : '✓ fₘₛ hướng lên giữ xe')}</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.green}">① Ox: N·sinθ + fₘₛ·cosθ = mv²/R</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.amber}">② Oy: N·cosθ − fₘₛ·sinθ = mg</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.violet}">③ (tanθ+μ)/(1−μ·tanθ) = 1.00</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'v(max) = √(Rg) = 30 m/s');
      const banners = [
        'Tăng tốc độ vào cua v để quan sát fₘₛ đảo chiều hướng xuống mặt nghiêng chống trượt văng ra ngoài!',
        'Quỹ đạo cua nằm trong mặt phẳng ngang nên hợp lực N + P + fₘₛ phải hướng ngang về tâm cua O.',
        'Chiếu lên trục ngang Ox và trục đứng Oy với fₘₛ = μ·N tại ngưỡng bắt đầu trượt.',
        'Thay tan θ = 1/2 và μ = 1/3: (1/2 + 1/3) / (1 − 1/6) = (5/6) / (5/6) = 1.',
        'Từ v(max)² = R·g = 90 × 10 = 900 chốt tốc độ tối đa an toàn v(max) = 30 m/s!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Nhờ <code>tan θ = 0.50</code> kết hợp <code>μ = 1/3</code>, tốc độ giới hạn qua cua đạt <code>v<sub>max</sub> = √(Rg) = 30 m/s</code>.`
        : `<b>Đang thử v = ${v} m/s:</b> Gia tốc hướng tâm yêu cầu <code>v²/R = ${aCent.toFixed(2)} m/s²</code> (${skid ? 'vượt ngưỡng bám của mặt đường!' : 'xe vẫn bám đường an toàn'}).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('307-2', 'Mô Hình Quỹ Đạo Ném Xiên Lên Sườn Đồi Nghiêng β = 30° & Parabol An Toàn', [
    '🖼️ <b>Bước 0/4:</b> Từ chân sườn đồi nghiêng <code>β = 30°</code>, ném vật với tốc độ đầu <code>v₀ = 30 m/s</code> dưới góc ném <code>α</code> so với phương ngang (<code>g = 10 m/s²</code>).',
    '👣 <b>Bước 1/4:</b> Giao điểm của parabol quỹ đạo với mặt đồi <code>y = x·tan β</code> xác định tầm xa dọc sườn đồi <code>L(α) = 2v₀²·cos α·sin(α − β) / (g·cos² β)</code>.',
    '🔎 <b>Bước 2/4:</b> Biến đổi tích thành hiệu: <code>2·cos α·sin(α − β) = sin(2α − β) − sin β</code>, đồng thời mọi quỹ đạo đều nằm dưới <b>parabol bao an toàn</b>!',
    '📐 <b>Bước 3/4:</b> Tầm xa đạt đỉnh khi <code>sin(2α − 30°) = 1 ⇔ 2α − 30° = 90° ⇒ α<sub>opt</sub> = 60°</code> (tia phân giác giữa mặt đồi và phương thẳng đứng!).',
    '🎯 <b>Bước 4/4:</b> Thay <code>α = 60°</code> (hoặc giao điểm parabol an toàn) thu được tầm xa cực đại dọc sườn đồi <b>L<sub>max</sub> = 60 m</b>!'
  ], {
    header: 'CĐ 307 · Bài 2 — Tối Ưu Góc Ném Xiên Lên Đồi Nghiêng β = 30° (v₀ = 30 m/s, g = 10 m/s²)',
    sliderLabel: 'Góc ném α (với ngang)',
    min: 36, max: 80, step: 2, init: 46, stage4Val: 60,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const a = (deg * Math.PI) / 180;
      const b = Math.PI / 6;
      const Lcur = 120 * (Math.sin(2 * a - b) - 0.5);
      const xHit = Lcur * Math.cos(b);
      const yHit = Lcur * Math.sin(b);
      const x0 = 36;
      const y0 = 208;
      const sc = 3.25;
      let traj = '';
      for (let i = 0; i <= 40; i++) {
        const xm = (xHit * i) / 40;
        const ym = xm * Math.tan(a) - (10 * xm * xm) / (2 * 900 * Math.pow(Math.cos(a), 2));
        const px = x0 + xm * sc;
        const py = Math.max(40, y0 - ym * sc);
        traj += (i === 0 ? 'M ' : ' L ') + `${px.toFixed(1)} ${py.toFixed(1)}`;
      }
      let env = '';
      for (let xm = 0; xm <= 74; xm += 2) {
        const ye = 45 - (xm * xm) / 180;
        if (ye >= 0) {
          env += (env ? ' L ' : 'M ') + `${(x0 + xm * sc).toFixed(1)} ${(y0 - ye * sc).toFixed(1)}`;
        }
      }
      const xEnd = 74;
      const yEnd = xEnd * Math.tan(b);
      let svg = `<rect x="24" y="${y0}" width="272" height="10" fill="url(#hatchGnd)"/>
        <line x1="24" y1="${y0}" x2="296" y2="${y0}" stroke="${C.fg}" stroke-width="1.6"/>
        <line x1="90" y1="${y0}" x2="82" y2="${y0 + 9}" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="160" y1="${y0}" x2="152" y2="${y0 + 9}" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="230" y1="${y0}" x2="222" y2="${y0 + 9}" stroke="${C.muted}" stroke-width="1.2"/>
        <circle cx="${x0}" cy="${y0}" r="3.4" fill="${C.amber}"/>
        <polygon points="${x0},${y0} ${(x0 + xEnd * sc).toFixed(1)},${y0} ${(x0 + xEnd * sc).toFixed(1)},${(y0 - yEnd * sc).toFixed(1)}" fill="rgba(5,150,105,0.12)" stroke="${C.green}" stroke-width="1.8"/>
        <line x1="${x0}" y1="${y0}" x2="${(x0 + xEnd * sc).toFixed(1)}" y2="${(y0 - yEnd * sc).toFixed(1)}" stroke="${C.green}" stroke-width="2.4"/>
        <path d="M ${x0 + 34} ${y0} A 34 34 0 0 0 ${(x0 + 34 * Math.cos(b)).toFixed(1)} ${(y0 - 34 * Math.sin(b)).toFixed(1)}" fill="none" stroke="${C.green}" stroke-width="1.5"/>
        <text x="${x0 + 40}" y="${y0 - 6}" font-size="9.3" font-weight="700" fill="${C.green}">β = 30°</text>
        <path d="${env}" fill="none" stroke="${st > 1 ? C.violet : C.muted}" stroke-width="${st > 1 ? 1.8 : 1.3}" stroke-dasharray="4,3"/>
        <text x="136" y="54" font-size="9.3" font-weight="700" fill="${st > 1 ? C.violet : C.muted}">Vòm bao an toàn</text>
        <path d="${traj}" fill="none" stroke="${C.blue}" stroke-width="2.5"/>
        ${arrow(x0, y0, x0 + 42 * Math.cos(a), y0 - 42 * Math.sin(a), 'A', 2.3)}
        <text x="${(x0 + 44 * Math.cos(a) + 3).toFixed(1)}" y="${(y0 - 44 * Math.sin(a) + 4).toFixed(1)}" font-size="9.4" font-weight="700" fill="${C.amber}">v₀</text>
        <circle cx="${(x0 + xHit * sc).toFixed(1)}" cy="${(y0 - yHit * sc).toFixed(1)}" r="5" fill="${deg === 60 ? C.green : C.red}" stroke="${C.fg}" stroke-width="1.2"/>`;
      if (st > 0) {
        svg += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="124" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="3,2"/>`;
      }
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Cực Trị Tầm Xa Trên Sườn Đồi</text>
        <text x="324" y="77" font-size="9.4" fill="${C.amber}">Góc ném thử: α = ${deg}°</text>
        <text x="324" y="94" font-size="9.4" fill="${C.blue}">Tầm xa dọc dốc: L = ${Lcur.toFixed(1)} m</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.green}">① L = 2v₀²cosα·sin(α−β)/(gcos²β)</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.violet}">② L = [v₀²/(gcos²β)]·[sin(2α−β)−sinβ]</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.amber}">③ Đỉnh: 2α − 30° = 90° ⇒ α = 60°</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'L(max) = 60 m (α = 60°)');
      const banners = [
        'Thay đổi góc ném α từ 36° đến 80° để tìm điểm chạm đồi vươn xa nhất chạm đúng vòm bao an toàn!',
        'Bẫy kinh điển là chọn α = 45° + 30° = 75° (sai!) thay vì tia phân giác giữa mặt dốc và trục thẳng đứng.',
        'Hạ bậc tích lượng giác đưa hàm tầm xa về L(α) = 120·[sin(2α − 30°) − 0.5] (m).',
        'Giá trị lớn nhất đạt được khi 2α − 30° = 90° ⇔ α = 45° + β/2 = 60°.',
        'Tại góc tối ưu α = 60°: L(max) = v₀² / [g(1 + sin 30°)] = 900 / 15 = 60 m!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ở góc phân giác tối ưu <code>α = 60°</code>, quỹ đạo tiếp xúc vòm an toàn ngay trên mặt đồi tại <code>L<sub>max</sub> = 60 m</code>.`
        : `<b>Thử góc ném α = ${deg}°:</b> Điểm rơi dọc mặt sườn đồi đạt <code>L = ${Lcur.toFixed(1)} m</code> (góc nghiêng đối với mặt đồi là <code>α − β = ${deg - 30}°</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('307-3', 'Mô Hình Vòng Quay Dây Thẳng Đứng & Hiệu Lực Căng Bất Biến T(đáy) − T(đỉnh) = 6mg', [
    '🖼️ <b>Bước 0/4:</b> Quả cầu <code>m = 0.50 kg</code> buộc đầu sợi dây mảnh không dãn <code>ℓ = 0.80 m</code> quay tròn trong mặt phẳng thẳng đứng quanh tâm <code>O</code> (<code>g = 10 m/s²</code>).',
    '👣 <b>Bước 1/4:</b> Sợi dây dễ bị chùng nhất tại đỉnh cao nhất <code>B</code>; điều kiện dây căng khắp vòng tròn là <code>T<sub>đỉnh</sub> = m·v<sub>B</sub>²/ℓ − mg ≥ 0</code>!',
    '🔎 <b>Bước 2/4:</b> Đối chiếu quỹ đạo tròn thẳng đứng từ đáy <code>A</code> lên đỉnh cao nhất <code>B</code> (chênh độ cao <code>2ℓ</code>): bảo toàn cơ năng cho hệ thức <code>v<sub>A</sub>² = v<sub>B</sub>² + 4gℓ</code>.',
    '📐 <b>Bước 3/4:</b> Trừ hai phương trình hướng tâm cho bất biến hình học: <code>T<sub>đáy</sub> − T<sub>đỉnh</sub> = 2mg + m(4gℓ)/ℓ = 6mg</code> (độc lập với <code>ℓ</code>!).',
    '🎯 <b>Bước 4/4:</b> Ứng với ngưỡng tới hạn <code>T<sub>đỉnh,min</sub> = 0</code>, lực căng tối thiểu ở đáy là <b>T<sub>đáy,min</sub> = 6 × 0.50 × 10 = 30 N</b>!'
  ], {
    header: 'CĐ 307 · Bài 3 — Điều Kiện Căng Dây Vòng Tròn Đứng (m = 0.50 kg, ℓ = 0.80 m, g = 10 m/s²)',
    sliderLabel: 'Hệ số tốc độ đáy v²/(gℓ)',
    min: 3.5, max: 7.5, step: 0.5, init: 6.5, stage4Val: 5.0,
    fmtVal: (k) => `${k.toFixed(1)} gℓ`,
    render: (st, k) => {
      const mg = 5.0;
      const tBot = (k + 1) * mg;
      const tTop = (k - 5) * mg;
      const slack = k < 5.0;
      const ox = 176;
      const oy = 138;
      const R = 54;
      const hK = Math.round((k / 7.5) * 116);
      let svg = `<rect x="28" y="76" width="18" height="116" rx="4" fill="${C.alt}" stroke="${C.border}"/>
        <rect x="28" y="${192 - hK}" width="18" height="${hK}" rx="4" fill="rgba(2,132,199,0.30)" stroke="${C.blue}"/>
        <line x1="25" y1="${192 - Math.round((5 / 7.5) * 116)}" x2="49" y2="${192 - Math.round((5 / 7.5) * 116)}" stroke="${C.green}" stroke-width="1.8"/>
        <text x="37" y="68" font-size="9.2" font-weight="700" fill="${C.blue}" text-anchor="middle">K(A)</text>
        <text x="37" y="208" font-size="9.2" font-weight="700" fill="${C.green}" text-anchor="middle">Mốc 5gℓ</text>
        <circle cx="${ox}" cy="${oy}" r="${R}" fill="none" stroke="${slack ? C.red : C.blue}" stroke-width="1.8" stroke-dasharray="4,3"/>
        <line x1="${ox}" y1="${oy - R}" x2="${ox}" y2="${oy + R}" stroke="${C.fg}" stroke-width="1.8" stroke-dasharray="${slack ? '3,3' : 'none'}"/>
        <circle cx="${ox}" cy="${oy}" r="3.8" fill="${C.fg}"/>
        <text x="${ox + 8}" y="${oy + 4}" font-size="9.5" font-weight="700" fill="${C.fg}">O (ℓ = 0.80 m)</text>
        <circle cx="${ox}" cy="${oy - R}" r="8" fill="${slack ? 'rgba(220,38,38,0.28)' : 'rgba(124,58,237,0.24)'}" stroke="${slack ? C.red : C.violet}" stroke-width="1.8"/>
        <text x="${ox}" y="${oy - R - 13}" font-size="9.4" font-weight="800" fill="${C.violet}" text-anchor="middle">Đỉnh B</text>
        ${arrow(ox, oy - R + 8, ox, oy - R + 28, 'A', 2.0)}
        <text x="${ox - 6}" y="${oy - R + 25}" font-size="9.1" font-weight="700" fill="${C.amber}" text-anchor="end">mg</text>
        ${!slack && tTop > 0.2 ? arrow(ox + 5, oy - R + 8, ox + 5, oy - R + 12 + tTop * 1.4, 'V', 2.0) : ''}
        ${arrow(ox - 8, oy - R, ox - 36, oy - R, 'B', 1.8)}
        <circle cx="${ox}" cy="${oy + R}" r="8.5" fill="rgba(5,150,105,0.26)" stroke="${C.green}" stroke-width="1.8"/>
        <text x="${ox - 54}" y="${oy + R + 4}" font-size="9.4" font-weight="700" fill="${C.green}">Đáy A</text>
        ${arrow(ox, oy + R - 8, ox, oy + R - 16 - Math.min(34, tBot * 0.75), 'G', 2.5)}
        <text x="${ox + 8}" y="${oy + R - 18}" font-size="9.4" font-weight="700" fill="${C.green}">T(đáy)</text>
        ${arrow(ox, oy + R + 8, ox, oy + R + 26, 'A', 2.0)}
        <text x="${ox + 8}" y="${oy + R + 24}" font-size="9.3" font-weight="700" fill="${C.amber}">mg</text>
        ${arrow(ox + 9, oy + R, ox + 46, oy + R, 'B', 2.1)}`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Đối Chiếu Đáy A &amp; Đỉnh B</text>
        <text x="324" y="77" font-size="9.4" fill="${C.green}">Lực căng đáy: T(A) = ${tBot.toFixed(1)} N</text>
        <text x="324" y="94" font-size="9.4" font-weight="700" fill="${slack ? C.red : C.violet}">${slack ? '⚠️ Dây bị chùng trước đỉnh B!' : `Lực căng đỉnh: T(B) = ${tTop.toFixed(1)} N`}</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.violet}">① T(B) = mv(B)²/ℓ − mg ≥ 0</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② Cơ năng: v(A)² = v(B)² + 4gℓ</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.amber}">③ Bất biến: T(A) − T(B) = 6mg</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'T(đáy,min) = 6mg = 30 N');
      const banners = [
        'Hạ dần hệ số v²/(gℓ) ở đáy A để quan sát ngưỡng tới hạn khi sợi dây vừa chớm chùng tại đỉnh B!',
        'Sợi dây chỉ chịu kéo (không chịu nén như thanh cứng) nên tại đỉnh B bắt buộc v(B)² ≥ g·ℓ.',
        'Hạ độ cao Δh = 2ℓ từ đỉnh xuống đáy giúp bình phương vận tốc tăng thêm 4gℓ.',
        'Ở đáy A: T(A) = mg + m(v(B)² + 4gℓ)/ℓ = T(B) + 6mg (chiều dài dây ℓ = 0.80 m tự triệt tiêu!).',
        'Đặt T(B)ₘᵢₙ = 0 chốt lực căng dây tối thiểu tại đáy: T(đáy,min) = 6 × 5.0 N = 30 N!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại ngưỡng tới hạn <code>v<sub>A</sub>² = 5gℓ</code> (<code>T<sub>đỉnh</sub> = 0</code>), lực căng tại vị trí thấp nhất là <code>T<sub>đáy,min</sub> = 6mg = 30 N</code>.`
        : `<b>Thử v<sub>A</sub>² = ${k.toFixed(1)}gℓ:</b> <code>T<sub>đáy</sub> = ${tBot.toFixed(1)} N</code>, ${slack ? 'không đủ cơ năng vượt qua đỉnh B mà vẫn căng dây!' : `dây vẫn căng ở đỉnh với <code>T<sub>đỉnh</sub> = ${tTop.toFixed(1)} N</code>.`}`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('307-4', 'Mô Hình Quả Bóng Heli Nghiêng Tiến Về Trước Trong Toa Tàu Tăng Tốc', [
    '🖼️ <b>Bước 0/4:</b> Toa tàu kín tăng tốc ngang <code>a = 7.5 m/s²</code> (<code>g = 10 m/s²</code>); bóng heli <code>V = 8.0 L, m = 4.0 g</code> buộc dây xuống sàn trong không khí <code>ρ₀ = 1.25 kg/m³</code>.',
    '👣 <b>Bước 1/4:</b> Trong hệ quy chiếu toa xe, trường trọng lực hiệu dụng <code>g<sub>hd</sub> = g − a</code> hướng <b>xuống và lùi về sau</b> nên lực đẩy Ác-si-mét hướng <b>lên và tiến về trước</b>!',
    '🔎 <b>Bước 2/4:</b> Độ lớn gia tốc trọng trường biểu kiến tạo bộ ba Pythagore: <code>g<sub>hd</sub> = √(g² + a²) = √(10² + 7.5²) = 12.5 m/s²</code>.',
    '📐 <b>Bước 3/4:</b> Khối lượng không khí bị chiếm chỗ là <code>ρ₀V = 10.0 g &gt; m = 4.0 g</code>; cân bằng dọc sợi dây cho <code>T = (ρ₀V − m)·g<sub>hd</sub></code>.',
    '🎯 <b>Bước 4/4:</b> Thay <code>ρ₀V − m = 6.0 g = 0.0060 kg</code> nhân <code>12.5 m/s²</code> thu được lực căng dây <b>T = 0.075 N = 75 mN</b>!'
  ], {
    header: 'CĐ 307 · Bài 4 — Trọng Trường Biểu Kiến g(hd) = 12.5 m/s² Đẩy Bóng Heli Nghiêng Về Trước',
    sliderLabel: 'Gia tốc toa tàu a',
    min: 1.5, max: 10.0, step: 0.5, init: 4.5, stage4Val: 7.5,
    fmtVal: (a) => `${a.toFixed(1)} m/s²`,
    render: (st, a) => {
      const geff = Math.hypot(10, a);
      const phi = Math.atan2(a, 10);
      const tMn = 6.0 * geff;
      const ax = 152;
      const ay = 198;
      const L = 62;
      const bx = ax + L * Math.sin(phi);
      const by = ay - L * Math.cos(phi);
      const ux = Math.sin(phi);
      const uy = -Math.cos(phi);
      let svg = `<rect x="20" y="212" width="282" height="10" fill="url(#hatchGnd)"/>
        <line x1="20" y1="212" x2="302" y2="212" stroke="${C.fg}" stroke-width="1.8"/>
        <rect x="30" y="64" width="262" height="134" rx="8" fill="rgba(2,132,199,0.08)" stroke="${C.blue}" stroke-width="2"/>
        <circle cx="76" cy="205" r="6.5" fill="${C.alt}" stroke="${C.fg}" stroke-width="1.8"/>
        <circle cx="246" cy="205" r="6.5" fill="${C.alt}" stroke="${C.fg}" stroke-width="1.8"/>
        ${arrow(196, 50, 266, 50, 'G', 2.3)}
        <text x="32" y="54" font-size="9.5" font-weight="700" fill="${C.fg}">Toa tàu tăng tốc: a = ${a.toFixed(1)} m/s²</text>
        <line x1="${ax}" y1="76" x2="${ax}" y2="${ay}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,3"/>
        <path d="M ${ax} ${ay - 28} A 28 28 0 0 1 ${(ax + 28 * Math.sin(phi)).toFixed(1)} ${(ay - 28 * Math.cos(phi)).toFixed(1)}" fill="none" stroke="${C.violet}" stroke-width="1.5"/>
        <line x1="${ax}" y1="${ay}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${C.fg}" stroke-width="2"/>
        <circle cx="${ax}" cy="${ay}" r="3.2" fill="${C.fg}"/>
        <ellipse cx="${(bx + 15 * ux).toFixed(1)}" cy="${(by + 15 * uy).toFixed(1)}" rx="15" ry="18" fill="rgba(217,119,6,0.26)" stroke="${C.amber}" stroke-width="2"/>
        <text x="${(bx + 15 * ux).toFixed(1)}" y="${(by + 15 * uy + 4).toFixed(1)}" font-size="9.3" font-weight="800" fill="${C.amber}" text-anchor="middle">He</text>
        ${arrow(bx + 30 * ux, by + 30 * uy, bx + 54 * ux, by + 54 * uy, 'B', 2.2)}
        <text x="${(bx + 52 * ux + 6).toFixed(1)}" y="${(by + 52 * uy + 4).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.blue}">F(A)</text>
        ${arrow(bx, by, bx - 24 * ux, by - 24 * uy, 'R', 2.1)}
        <text x="${(bx - 16 * ux + 8).toFixed(1)}" y="${(by - 16 * uy + 6).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.red}">T</text>`;
      if (st > 0) {
        const vx0 = 88;
        const vy0 = 92;
        const dxA = a * 3.6;
        svg += `${arrow(vx0, vy0, vx0, vy0 + 36, 'A', 1.8)}
          ${arrow(vx0, vy0 + 36, vx0 - dxA, vy0 + 36, 'R', 1.8)}
          ${arrow(vx0, vy0, vx0 - dxA, vy0 + 36, 'V', 2.1)}
          <text x="42" y="146" font-size="9.2" font-weight="700" fill="${C.violet}">g(hd) = g − a</text>`;
      }
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">HQC Phi Quán Tính Toa Xe</text>
        <text x="324" y="77" font-size="9.4" fill="${C.violet}">g(hd) = √(g²+a²) = ${geff.toFixed(2)} m/s²</text>
        <text x="324" y="94" font-size="9.3" fill="${C.blue}">Góc nghiêng tiến: tan φ = ${(a / 10).toFixed(2)}</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.violet}">① Khí đặc dồn sau ⇒ Bóng tiến!</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② g(hd) = √(10² + 7.5²) = 12.5</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.amber}">③ ρ₀V − m = 10.0 − 4.0 = 6.0 g</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'T = 6g × 12.5 = 75 mN');
      const banners = [
        'Tăng gia tốc toa tàu a: khác với con lắc nặng nghiêng lùi, quả bóng heli nhẹ hơn khí nên nghiêng về TRƯỚC!',
        'Trường trọng lực biểu kiến g(hd) = g − a tạo áp suất khí tăng dần về cuối toa, đẩy bóng hướng lên-tiến.',
        'Với g = 10 m/s² và a = 7.5 m/s², tam giác vuông 3–4–5 cho g(hd) = 12.5 m/s².',
        'Hợp lực nổi hiệu dụng dọc phương dây bằng (ρ₀V − m)·g(hd) = (0.010 − 0.004)·g(hd).',
        'Chốt lực căng sợi dây: T = 0.0060 kg × 12.5 m/s² = 0.075 N = 75 mN!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>g<sub>hd</sub> = 12.5 m/s²</code> và <code>ρ₀V − m = 6.0 g</code>, bóng nghiêng tiến góc <code>36.9°</code> với lực căng <code>T = 75 mN</code>.`
        : `<b>Thử gia tốc a = ${a.toFixed(1)} m/s²:</b> Trọng trường hiệu dụng đạt <code>${geff.toFixed(2)} m/s²</code>, bóng nghiêng về phía đầu tàu góc <code>${((phi * 180) / Math.PI).toFixed(1)}°</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 308: HẠT MANG ĐIỆN TRONG TRƯỜNG ĐIỆN TỪ — WIEN, CYCLOTRON & HALL
     ======================================================================== */
  registerPrimary('phys_308_lorentz', [
    '🖼️ <b>Bước 0/4:</b> Chùm đồng vị <code>²⁰Ne⁺</code> và <code>²²Ne⁺</code> (<code>Δm = 2.00 u</code>) bay qua bộ lọc vận tốc Wien (<code>E = 3.20×10⁴ V/m ⊥ B₁ = 0.20 T</code>) vào buồng từ <code>B₂ = 0.40 T</code>.',
    '👣 <b>Bước 1/4:</b> Bộ lọc Wien chỉ cho các hạt có lực điện cân bằng lực Lorentz đi thẳng qua khe: <code>qE = qvB₁ ⇒ v = E / B₁ = 1.60 × 10⁵ m/s</code>!',
    '🔎 <b>Bước 2/4:</b> Trong buồng từ đều <code>B₂</code>, lực Lorentz đóng vai trò hướng tâm tạo bán nguyệt bán kính <code>R = m·v / (e·B₂)</code> tỉ lệ bậc nhất với khối lượng.',
    '📐 <b>Bước 3/4:</b> Sau nửa vòng tròn, hai chùm đập lên kính ảnh tại khoảng cách <code>d = 2R</code> ⇒ Độ tách hai vạch đồng vị là <code>Δd = 2·Δm·v / (e·B₂)</code>.',
    '🎯 <b>Bước 4/4:</b> Thay <code>Δm = 3.32×10⁻²⁷ kg, v = 1.60×10⁵ m/s, B₂ = 0.40 T</code> chốt khoảng tách <b>Δd = 16.6 mm</b>!'
  ], {
    header: 'CĐ 308 · Bài 1 — Bộ Lọc Wien & Khối Phổ Kế Bainbridge Tách Đồng Vị ²⁰Ne⁺ – ²²Ne⁺',
    sliderLabel: 'Từ trường buồng tách B₂',
    min: 0.30, max: 0.60, step: 0.05, init: 0.50, stage4Val: 0.40,
    fmtVal: (b2) => `${b2.toFixed(2)} T`,
    render: (st, b2) => {
      const ddMm = (16.6 * 0.4) / b2;
      const r20 = 37 * (0.4 / b2);
      const r22 = 46 * (0.4 / b2);
      const ySlit = 84;
      const y20 = ySlit + 2 * r20;
      const y22 = ySlit + 2 * r22;
      let svg = `<rect x="126" y="48" width="172" height="178" rx="6" fill="rgba(2,132,199,0.07)" stroke="${C.border}"/>
        <line x1="24" y1="68" x2="114" y2="68" stroke="${C.red}" stroke-width="2.8"/>
        <line x1="24" y1="100" x2="114" y2="100" stroke="${C.blue}" stroke-width="2.8"/>
        <text x="30" y="64" font-size="9.0" font-weight="800" fill="${C.red}">+     +     +</text>
        <text x="30" y="111" font-size="9.0" font-weight="800" fill="${C.blue}">−     −     −</text>
        ${arrow(44, 70, 44, 97, 'R', 1.5)}
        ${arrow(94, 70, 94, 97, 'R', 1.5)}
        <circle cx="69" cy="76" r="4.2" fill="none" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="66.2" y1="73.2" x2="71.8" y2="78.8" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="71.8" y1="73.2" x2="66.2" y2="78.8" stroke="${C.violet}" stroke-width="1.2"/>
        <circle cx="69" cy="92" r="4.2" fill="none" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="66.2" y1="89.2" x2="71.8" y2="94.8" stroke="${C.violet}" stroke-width="1.2"/>
        <line x1="71.8" y1="89.2" x2="66.2" y2="94.8" stroke="${C.violet}" stroke-width="1.2"/>
        <text x="22" y="51" font-size="9.2" font-weight="700" fill="${C.fg}">Lọc Wien (E↓ ⊥ B₁⊗)</text>
        ${arrow(18, ySlit, 124, ySlit, 'G', 2.2)}
        <line x1="126" y1="48" x2="126" y2="${ySlit - 5}" stroke="${C.fg}" stroke-width="3"/>
        <line x1="126" y1="${ySlit + 5}" x2="126" y2="226" stroke="${C.fg}" stroke-width="3"/>
        <rect x="119" y="136" width="7" height="86" rx="1.5" fill="rgba(217,119,6,0.32)" stroke="${C.amber}" stroke-width="1.3"/>
        <circle cx="234" cy="96" r="6" fill="none" stroke="${C.violet}" stroke-width="1.4"/>
        <circle cx="234" cy="96" r="1.8" fill="${C.violet}"/>
        <circle cx="264" cy="146" r="6" fill="none" stroke="${C.violet}" stroke-width="1.4"/>
        <circle cx="264" cy="146" r="1.8" fill="${C.violet}"/>
        <circle cx="226" cy="186" r="6" fill="none" stroke="${C.violet}" stroke-width="1.4"/>
        <circle cx="226" cy="186" r="1.8" fill="${C.violet}"/>
        <text x="192" y="65" font-size="9.3" font-weight="700" fill="${C.violet}">Buồng B₂ ⊙ = ${b2.toFixed(2)} T</text>
        <path d="M 126 ${ySlit} A ${r20.toFixed(1)} ${r20.toFixed(1)} 0 0 1 126 ${y20.toFixed(1)}" fill="none" stroke="${C.blue}" stroke-width="2.2"/>
        <path d="M 126 ${ySlit} A ${r22.toFixed(1)} ${r22.toFixed(1)} 0 0 1 126 ${y22.toFixed(1)}" fill="none" stroke="${C.red}" stroke-width="2.3"/>
        <circle cx="126" cy="${y20.toFixed(1)}" r="3.6" fill="${C.blue}"/>
        <circle cx="126" cy="${y22.toFixed(1)}" r="3.6" fill="${C.red}"/>
        <text x="24" y="${(y20 - 2).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.blue}">²⁰Ne⁺</text>
        <text x="24" y="${(y22 + 9).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.red}">²²Ne⁺</text>`;
      if (st > 1) {
        svg += `<line x1="104" y1="${y20.toFixed(1)}" x2="116" y2="${y20.toFixed(1)}" stroke="${C.green}" stroke-width="1.3"/>
          <line x1="104" y1="${y22.toFixed(1)}" x2="116" y2="${y22.toFixed(1)}" stroke="${C.green}" stroke-width="1.3"/>
          <line x1="107" y1="${y20.toFixed(1)}" x2="107" y2="${y22.toFixed(1)}" stroke="${C.green}" stroke-width="2"/>
          <text x="101" y="${((y20 + y22) / 2 + 3.5).toFixed(1)}" font-size="9.4" font-weight="800" fill="${C.green}" text-anchor="end">Δd</text>`;
      }
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Phân Tách Khối Phổ Đồng Vị</text>
        <text x="324" y="77" font-size="9.4" fill="${C.violet}">Đang đặt B₂ = ${b2.toFixed(2)} T</text>
        <text x="324" y="94" font-size="9.4" fill="${C.amber}">Độ tách kính ảnh: ${ddMm.toFixed(1)} mm</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.green}">① Wien: v = E/B₁ = 1.60×10⁵ m/s</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② Đường kính: d = 2R = 2mv/(eB₂)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.red}">③ Δm = 2u = 3.32×10⁻²⁷ kg</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'Δd = 16.6 mm (B₂ = 0.40 T)');
      const banners = [
        'Điều chỉnh cảm ứng từ B₂ của buồng tách để quan sát hai bán nguyệt ²⁰Ne⁺ và ²²Ne⁺ tách rộng trên kính ảnh!',
        'Bộ lọc Wien lọc đồng nhất vận tốc v = 3.20×10⁴ / 0.20 = 1.60×10⁵ m/s cho cả hai đồng vị.',
        'Nhớ nhân đôi bán kính quỹ đạo vì hạt chạm kính ảnh sau nửa vòng tròn: Δd = 2(R₂₂ − R₂₀).',
        'Thay số SI: Δd = (2 × 3.32×10⁻²⁷ × 1.60×10⁵) / (1.60×10⁻¹⁹ × 0.40) = 16.6×10⁻³ m.',
        'Chốt khoảng cách hai vệt đồng vị Neon trên kính ảnh: Δd = 16.6 mm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>v = 1.60×10⁵ m/s</code> và <code>B₂ = 0.40 T</code>, hai vạch <code>²⁰Ne⁺</code> và <code>²²Ne⁺</code> cách nhau <code>Δd = 16.6 mm</code>.`
        : `<b>Thử B₂ = ${b2.toFixed(2)} T:</b> Khoảng tách giữa hai vệt đồng vị trên kính ảnh đang bằng <code>${ddMm.toFixed(2)} mm</code> (tỉ lệ nghịch với <code>B₂</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('308-2', 'Mô Hình Máy Gia Tốc Cyclotron Hai Hộp Chữ D & Bậc Thang Động Năng', [
    '🖼️ <b>Bước 0/4:</b> Proton (<code>q = +e</code>) xuất phát từ tâm máy Cyclotron, mỗi lần qua khe giữa hai cực chữ D gặp đúng đỉnh điện áp xoay chiều <code>U₀ = 25.0 kV</code>.',
    '👣 <b>Bước 1/4:</b> Từ trường trong hai hộp D chỉ uốn cong quỹ đạo (không sinh công); proton chỉ tăng tốc mỗi khi bay vượt qua khe điện trường!',
    '🔎 <b>Bước 2/4:</b> Trong <b>1 vòng quay hoàn chỉnh</b> (2 nửa vòng tròn), proton bay qua khe gia tốc đúng <b>2 lần</b> nên nhận <code>ΔK₁ = 2·e·U₀ = 50.0 keV</code>!',
    '📐 <b>Bước 3/4:</b> Đổi động năng mục tiêu sang cùng đơn vị: <code>K<sub>max</sub> = 4.00 MeV = 4000 keV</code>; bán kính xoắn ốc mở rộng theo <code>R ∝ √n</code>.',
    '🎯 <b>Bước 4/4:</b> Theo quỹ đạo xoắn ốc mở rộng ra mép ngoài hộp chữ D với bậc tăng <code>50.0 keV/vòng</code>, tổng số vòng quay để proton đạt <code>4000 keV</code> là <b>N = 4000 / 50.0 = 80 vòng</b>!'
  ], {
    header: 'CĐ 308 · Bài 2 — Quỹ Đạo Xoắn Ốc Cyclotron Lawrence (U₀ = 25.0 kV, Kₘₐₓ = 4.00 MeV)',
    sliderLabel: 'Số vòng gia tốc n',
    min: 10, max: 80, step: 5, init: 35, stage4Val: 80,
    fmtVal: (n) => `${n} vòng`,
    render: (st, n) => {
      const kMev = 0.05 * n;
      const cx = 96;
      const cy = 122;
      let spiral = `M ${cx} ${cy}`;
      const halfSteps = Math.max(4, Math.round((n / 80) * 14));
      for (let s = 1; s <= halfSteps; s++) {
        const r = 9 + 44 * Math.pow(s / 14, 0.62);
        for (let j = 1; j <= 10; j++) {
          const ang = (s - 1) * Math.PI + (j / 10) * Math.PI;
          const px = cx + (s % 2 === 1 ? 2 : -2) + r * Math.sin(ang);
          const py = cy - r * Math.cos(ang);
          spiral += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
        }
      }
      let stairs = 'M 190 196';
      const stCount = Math.max(2, Math.round((n / 80) * 10));
      for (let i = 1; i <= stCount; i++) {
        const xA = 190 + ((i - 1) / 10) * 100;
        const xB = 190 + (i / 10) * 100;
        const yB = 196 - (i / 10) * 118;
        stairs += ` L ${xA.toFixed(1)} ${yB.toFixed(1)} L ${xB.toFixed(1)} ${yB.toFixed(1)}`;
      }
      const xCur = 190 + (n / 80) * 100;
      const yCur = 196 - (kMev / 4.0) * 118;
      let svg = `<path d="M 92 62 A 60 60 0 0 0 92 182 Z" fill="rgba(2,132,199,0.13)" stroke="${C.blue}" stroke-width="2"/>
        <path d="M 100 62 A 60 60 0 0 1 100 182 Z" fill="rgba(124,58,237,0.13)" stroke="${C.violet}" stroke-width="2"/>
        <circle cx="58" cy="92" r="5" fill="none" stroke="${C.violet}" stroke-width="1.3"/><circle cx="58" cy="92" r="1.5" fill="${C.violet}"/>
        <circle cx="134" cy="92" r="5" fill="none" stroke="${C.violet}" stroke-width="1.3"/><circle cx="134" cy="92" r="1.5" fill="${C.violet}"/>
        <text x="96" y="52" font-size="9.2" font-weight="700" fill="${C.violet}" text-anchor="middle">B ⊙ · p⁺ (+e) xoắn KĐH</text>
        <path d="${spiral}" fill="none" stroke="${C.amber}" stroke-width="1.9" marker-end="url(#arrA)"/>
        <circle cx="${cx}" cy="${cy}" r="3.2" fill="${C.red}"/>
        <text x="48" y="132" font-size="9.5" font-weight="800" fill="${C.blue}">D₁</text>
        <text x="132" y="132" font-size="9.5" font-weight="800" fill="${C.violet}">D₂</text>
        <line x1="92" y1="182" x2="92" y2="206" stroke="${C.fg}" stroke-width="1.6"/>
        <line x1="100" y1="182" x2="100" y2="206" stroke="${C.fg}" stroke-width="1.6"/>
        <circle cx="96" cy="214" r="9" fill="${C.card}" stroke="${C.red}" stroke-width="1.6"/>
        <path d="M 90 214 Q 93 209 96 214 T 102 214" fill="none" stroke="${C.red}" stroke-width="1.4"/>
        <text x="110" y="218" font-size="9.2" font-weight="700" fill="${C.red}">~25 kV</text>
        ${arrow(190, 198, 190, 56, 'B', 1.5)}
        ${arrow(190, 196, 298, 196, 'B', 1.5)}
        <text x="180" y="53" font-size="9.2" font-weight="700" fill="${C.fg}">K(MeV)</text>
        <text x="276" y="212" font-size="9.2" font-weight="700" fill="${C.fg}">Vòng</text>
        <line x1="190" y1="78" x2="292" y2="78" stroke="${C.green}" stroke-width="1.3" stroke-dasharray="3,2"/>
        <text x="236" y="72" font-size="9.2" font-weight="700" fill="${C.green}">4.00 MeV</text>
        <path d="${stairs}" fill="none" stroke="${C.amber}" stroke-width="2.1"/>
        <circle cx="${xCur.toFixed(1)}" cy="${yCur.toFixed(1)}" r="4.5" fill="${n === 80 ? C.green : C.amber}" stroke="${C.fg}"/>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Tích Lũy Động Năng Proton</text>
        <text x="324" y="77" font-size="9.4" fill="${C.amber}">Sau n = ${n} vòng (${2 * n} lần qua khe)</text>
        <text x="324" y="94" font-size="9.4" fill="${C.blue}">Động năng K = ${kMev.toFixed(2)} MeV</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.red}">① 1 lần qua khe: +eU₀ = 25 keV</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.violet}">② 1 vòng = 2 lần qua: +50 keV</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ N = 4000 keV / 50 keV</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'N = 80 vòng (160 lần khe)');
      const banners = [
        'Kéo số vòng gia tốc n để quan sát quỹ đạo proton mở rộng dần trong hai hộp D và bậc thang K(n) đi lên!',
        'Chu kỳ quay T = 2πm/(qB) không phụ thuộc tốc độ nên hạt luôn đồng bộ pha với nguồn xoay chiều.',
        'Tránh bẫy quên hệ số 2: mỗi vòng tròn khép kín cắt qua khe giữa D₁ và D₂ đúng 2 lần!',
        'Mỗi vòng proton thu thêm ΔK = 2 × 25.0 keV = 50.0 keV = 0.050 MeV.',
        'Để đạt động năng đầu ra 4.00 MeV, proton thực hiện chính xác N = 4.00 / 0.050 = 80 vòng!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Mỗi vòng cộng thêm <code>50.0 keV</code> (2 lần vượt khe), nên proton đạt <code>4.00 MeV</code> sau đúng <code>N = 80 vòng</code>.`
        : `<b>Đang theo dõi vòng thứ ${n}:</b> Proton đã vượt khe <code>${2 * n}</code> lần, tích lũy động năng <code>K = ${kMev.toFixed(2)} MeV</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('308-3', 'Mô Hình Phối Cảnh 3D Quỹ Đạo Đinh Ốc (Helix) Của Electron Trong Từ Trường', [
    '🖼️ <b>Bước 0/4:</b> Electron (<code>e/m = 1.76×10¹¹ C/kg</code>) bay vào từ trường đều <code>B = 2.50×10⁻³ T</code> với <code>v = 3.52×10⁷ m/s</code> hợp góc <code>α = 30°</code> với <code>B</code>.',
    '👣 <b>Bước 1/4:</b> Phân tích vận tốc thành <code>v<sub>∥</sub> = v·cos α</code> dọc theo <code>B</code> (trôi thẳng đều) và <code>v<sub>⊥</sub> = v·sin α</code> vuông góc với <code>B</code> (quay tròn đều)!',
    '🔎 <b>Bước 2/4:</b> Quan sát hình chiếu mặt cắt tròn trên ống trụ xoắn ốc 3D: chỉ thành phần vuông góc <code>v<sub>⊥</sub> = v·sin α</code> sinh lực Lorentz hướng tâm <code>e·v<sub>⊥</sub>·B = m·v<sub>⊥</sub>² / R</code>.',
    '📐 <b>Bước 3/4:</b> Bán kính mặt trụ đinh ốc là <code>R = (v·sin α) / [(e/m)·B]</code> với <code>v / [(e/m)·B] = 0.080 m = 8.0 cm</code>.',
    '🎯 <b>Bước 4/4:</b> Với góc bắn <code>α = 30°</code> (<code>sin 30° = 0.50</code>), bán kính hình trụ xoắn ốc là <b>R = 8.0 × 0.50 = 4.0 cm</b>!'
  ], {
    header: 'CĐ 308 · Bài 3 — Hình Trụ Quỹ Đạo Xoắn Ốc Helical 3D (B = 2.50 mT, v = 3.52×10⁷ m/s)',
    sliderLabel: 'Góc bắn vào từ trường α',
    min: 15, max: 75, step: 5, init: 50, stage4Val: 30,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const rCm = 8.0 * Math.sin(rad);
      const hCm = 2 * Math.PI * 8.0 * Math.cos(rad);
      const rPx = 16 + 38 * Math.sin(rad);
      const cy = 140;
      let helixFront = '';
      let helixBack = '';
      let prevFront = null;
      for (let i = 0; i <= 140; i++) {
        const u = i / 140;
        const phi = u * 3.5 * 2 * Math.PI;
        const px = 56 + u * 204 - 9 * Math.sin(phi);
        const py = cy - rPx * Math.cos(phi);
        const isFront = Math.sin(phi) >= 0;
        if (isFront) {
          helixFront += (prevFront === true ? ' L ' : ' M ') + `${px.toFixed(1)} ${py.toFixed(1)}`;
        } else {
          helixBack += (prevFront === false ? ' L ' : ' M ') + `${px.toFixed(1)} ${py.toFixed(1)}`;
        }
        prevFront = isFront;
      }
      const p1x = 56 + (1 / 3.5) * 204;
      const p2x = 56 + (2 / 3.5) * 204;
      const uMidF = 1.25 / 3.5;
      const xMidF = 56 + uMidF * 204 - 9;
      let svg = `<ellipse cx="56" cy="${cy}" rx="10" ry="${rPx.toFixed(1)}" fill="rgba(2,132,199,0.08)" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <ellipse cx="260" cy="${cy}" rx="10" ry="${rPx.toFixed(1)}" fill="rgba(2,132,199,0.08)" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="56" y1="${(cy - rPx).toFixed(1)}" x2="260" y2="${(cy - rPx).toFixed(1)}" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="4,3"/>
        <line x1="56" y1="${(cy + rPx).toFixed(1)}" x2="260" y2="${(cy + rPx).toFixed(1)}" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="4,3"/>
        <path d="${helixBack.trim()}" fill="none" stroke="${C.violet}" stroke-width="1.5" stroke-dasharray="3,2" stroke-opacity="0.55"/>
        ${arrow(30, cy, 294, cy, 'B', 1.8)}
        <text x="238" y="${cy + 15}" font-size="9.3" font-weight="700" fill="${C.blue}">B = 2.5 mT</text>
        <path d="${helixFront.trim()}" fill="none" stroke="${C.violet}" stroke-width="2.5"/>
        ${arrow(xMidF - 2, cy - 8, xMidF + 3, cy + 10, 'V', 2.0)}
        <circle cx="56" cy="${(cy - rPx).toFixed(1)}" r="4.2" fill="${C.amber}" stroke="${C.fg}"/>
        ${arrow(56, cy - rPx, 56 + 26 * Math.cos(rad), cy - rPx + 14 * Math.sin(rad), 'A', 2.0)}
        <text x="24" y="58" font-size="9.3" font-weight="700" fill="${C.amber}">e⁻(−e), v (α=${deg}°)</text>
        ${arrow(p1x, cy, p1x, cy - rPx, 'R', 2.0)}
        <text x="${(p1x + 5).toFixed(1)}" y="${(cy - rPx * 0.45).toFixed(1)}" font-size="9.5" font-weight="800" fill="${C.red}">R</text>
        <line x1="${p1x.toFixed(1)}" y1="62" x2="${p2x.toFixed(1)}" y2="62" stroke="${C.green}" stroke-width="1.7" marker-start="url(#arrG)" marker-end="url(#arrG)"/>
        <text x="${((p1x + p2x) / 2).toFixed(1)}" y="53" font-size="9.3" font-weight="700" fill="${C.green}" text-anchor="middle">Bước ốc h</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Phân Tích Chuyển Động 3D</text>
        <text x="324" y="77" font-size="9.4" fill="${C.red}">Bán kính trụ thử: R = ${rCm.toFixed(2)} cm</text>
        <text x="324" y="94" font-size="9.3" fill="${C.green}">Bước xoắn ốc: h = ${hCm.toFixed(1)} cm</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.blue}">① v(//) = v·cosα · v(⊥) = v·sinα</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.violet}">② R = m·v(⊥)/(eB) (dùng sinα!)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.amber}">③ v/[(e/m)B] = 8.0 cm; sin30°=0.5</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'R = 4.0 cm (α = 30°)');
      const banners = [
        'Thay đổi góc bắn α từ 15° đến 75° để thấy hình trụ đinh ốc phình rộng theo sin α và nén ngắn theo cos α!',
        'Thành phần v(//) = v·cos α song song với B nên không chịu lực từ, kéo vòng tròn trượt đều thành đường đinh ốc.',
        'Tránh bẫy nhầm cos 30° thay cho sin 30°: bán kính quay tròn chỉ do thành phần vuông góc v(⊥) = v·sin α quyết định!',
        'Tính cụm chuẩn: v / [(e/m)·B] = 3.52×10⁷ / (1.76×10¹¹ × 2.50×10⁻³) = 0.080 m = 8.0 cm.',
        'Nhân sin 30° = 0.50 chốt bán kính mặt trụ chứa quỹ đạo: R = 4.0 cm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ở góc bắn <code>α = 30°</code>, bán kính hình trụ quỹ đạo đinh ốc của electron là <code>R = 8.0 × sin 30° = 4.0 cm</code>.`
        : `<b>Thử góc bắn α = ${deg}°:</b> Mặt trụ bao quanh quỹ đạo có bán kính <code>R = ${rCm.toFixed(2)} cm</code> và bước xoắn <code>h = ${hCm.toFixed(1)} cm</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('308-4', 'Mô Hình 3D Bản Bán Dẫn Cảm Biến Hall & Cân Bằng Điện Trường Ngang E(H)', [
    '🖼️ <b>Bước 0/4:</b> Bản bán dẫn Hall bề dày <code>d = 0.50 mm</code> đặt vuông góc từ trường <code>B = 0.80 T</code>, dòng điện <code>I = 40 mA</code>, mật độ hạt tải <code>n = 2.50×10²¹ m⁻³</code>.',
    '👣 <b>Bước 1/4:</b> Lực từ Lorentz đẩy các hạt tải điện dạt sang mép bên của bản, tích tụ điện tích tạo điện trường ngang Hall <code>E<sub>H</sub></code>!',
    '🔎 <b>Bước 2/4:</b> Khi ổn định, lực điện ngang cân bằng lực từ: <code>e·E<sub>H</sub> = e·v<sub>d</sub>·B ⇒ U<sub>H</sub> = E<sub>H</sub>·w = v<sub>d</sub>·B·w</code>.',
    '📐 <b>Bước 3/4:</b> Thay tốc độ trôi <code>v<sub>d</sub> = I / (n·e·w·d)</code> thì bề rộng <code>w</code> tự giản ước sạch: <code>U<sub>H</sub> = (I·B) / (n·e·d)</code>!',
    '🎯 <b>Bước 4/4:</b> Thay số SI <code>(0.040 × 0.80) / (2.50×10²¹ × 1.60×10⁻¹⁹ × 0.50×10⁻³)</code> chốt <b>U<sub>H</sub> = 0.160 V = 160 mV</b>!'
  ], {
    header: 'CĐ 308 · Bài 4 — Cảm Biến Hall Bán Dẫn 3D (d = 0.50 mm, B = 0.80 T, n = 2.50×10²¹ m⁻³)',
    sliderLabel: 'Cường độ dòng nuôi I',
    min: 15, max: 60, step: 5, init: 25, stage4Val: 40,
    fmtVal: (i) => `${i} mA`,
    render: (st, i) => {
      const uhMv = 4.0 * i;
      const needleAng = -0.6 + (i / 60) * 1.2;
      let svg = `<polygon points="58,124 212,124 248,92 94,92" fill="rgba(2,132,199,0.20)" stroke="${C.blue}" stroke-width="2"/>
        <polygon points="58,124 212,124 212,144 58,144" fill="rgba(2,132,199,0.32)" stroke="${C.blue}" stroke-width="2"/>
        <polygon points="212,124 248,92 248,112 212,144" fill="rgba(124,58,237,0.22)" stroke="${C.blue}" stroke-width="1.8"/>
        ${arrow(108, 52, 108, 86, 'V', 1.8)}
        ${arrow(156, 52, 156, 86, 'V', 1.8)}
        ${arrow(204, 52, 204, 86, 'V', 1.8)}
        <text x="114" y="50" font-size="9.4" font-weight="700" fill="${C.violet}">B = 0.80 T ⊥ bản</text>
        ${arrow(22, 120, 68, 120, 'G', 2.4)}
        <text x="22" y="110" font-size="9.4" font-weight="700" fill="${C.green}">I=${i}mA</text>
        ${arrow(238, 108, 282, 108, 'G', 2.2)}
        <path d="M 76 115 Q 116 109 146 96" fill="none" stroke="${C.amber}" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arrA)"/>
        <text x="108" y="102" font-size="9.3" font-weight="800" fill="${C.red}">+   +   +   +</text>
        <text x="74" y="138" font-size="9.3" font-weight="800" fill="${C.blue}">−   −   −   −</text>
        ${arrow(192, 97, 168, 121, 'R', 2.0)}
        <text x="196" y="109" font-size="9.2" font-weight="700" fill="${C.red}">E(H)</text>
        <text x="22" y="158" font-size="9.2" font-weight="700" fill="${C.fg}">d = 0.50 mm</text>
        <polyline points="136,144 136,198 142,198" fill="none" stroke="${C.blue}" stroke-width="1.6"/>
        <polyline points="172,92 172,76 266,76 266,198 178,198" fill="none" stroke="${C.red}" stroke-width="1.5" stroke-dasharray="3,2"/>
        <circle cx="160" cy="198" r="18" fill="${C.card}" stroke="${C.amber}" stroke-width="2"/>
        <line x1="160" y1="204" x2="${(160 + 13 * Math.sin(needleAng)).toFixed(1)}" y2="${(204 - 13 * Math.cos(needleAng)).toFixed(1)}" stroke="${C.red}" stroke-width="2"/>
        <circle cx="160" cy="204" r="2.2" fill="${C.fg}"/>
        <text x="184" y="216" font-size="9.4" font-weight="700" fill="${C.amber}">mV kế U(H)</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Hiệu Ứng Hall Bán Dẫn</text>
        <text x="324" y="77" font-size="9.4" fill="${C.green}">Dòng điện thử: I = ${i} mA</text>
        <text x="324" y="94" font-size="9.4" fill="${C.amber}">Số chỉ milivôn kế: ${uhMv.toFixed(0)} mV</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.red}">① Dừng dạt ngang: E(H) = v·B</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② I = n·e·(w·d)·v (giản ước w!)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.violet}">③ U(H) = I·B / (n·e·d)</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'U(H) = 160 mV (I = 40 mA)');
      const banners = [
        'Tăng dòng nuôi I từ 15 mA lên 60 mA để quan sát kim milivôn kế Hall lệch tuyến tính theo tích I·B!',
        'Theo I × B (I sang phải, B thẳng đứng xuống), hạt tải +e dạt về mép sau (+) tạo E(H) hướng về mép trước (−)!',
        'Nhân E(H) với bề rộng w để tính U(H) = v·B·w làm triệt tiêu bề rộng w trong công thức I = n·e·w·d·v!',
        'Bán dẫn có mật độ hạt tải n nhỏ hơn kim loại hàng triệu lần nên cho tín hiệu U(H) lớn gấp hàng triệu lần.',
        'Tại I = 40 mA, d = 0.50 mm: U(H) = 0.032 / 0.200 = 0.160 V = 160 mV!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>I = 40 mA, B = 0.80 T, d = 0.50 mm</code>, hiệu điện thế Hall ổn định đạt <code>U<sub>H</sub> = 160 mV</code>.`
        : `<b>Thử dòng điện I = ${i} mA:</b> Thế cân bằng ngang giữa hai mép bên đạt <code>U<sub>H</sub> = ${uhMv.toFixed(0)} mV</code> (chỉ phụ thuộc bề dày <code>d</code> dọc theo <code>B</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 407: PHƯƠNG PHÁP ẢNH ĐIỆN, LƯỚI VÔ HẠN & QUÁ ĐỘ RC (4 LABS)
     ======================================================================== */
  registerPrimary('phys_407_imginf', [
    '🖼️ <b>Bước 0/4:</b> Điện tích điểm <code>q = +4.0 μC</code> đặt cách mặt phẳng kim loại rộng vô hạn nối đất (<code>V = 0</code>) khoảng <code>h = 30 cm = 0.30 m</code>.',
    '👣 <b>Bước 1/4:</b> Theo định lý duy nhất Poisson, điện trường ở nửa không gian trên hệt như trường gây bởi <code>+q</code> tại <code>+z</code> và <b>điện tích ảnh</b> <code>q\' = −q</code> tại <code>−z</code>!',
    '🔎 <b>Bước 2/4:</b> Vì khoảng cách giữa điện tích thật và ảnh luôn là <code>2z</code>, lực hút tĩnh điện tại độ cao <code>z</code> là <code>F(z) = k·q² / (2z)² = k·q² / (4z²)</code>!',
    '📐 <b>Bước 3/4:</b> Tích phân công kéo chậm ra xa vô cùng: <code>A<sub>∞</sub> = ∫<sub>h</sub><sup>∞</sup> [k·q²/(4z²)] dz = k·q² / (4h)</code> (chỉ bằng <b>một nửa</b> công tách hai điện tích thật cố định!).',
    '🎯 <b>Bước 4/4:</b> Thay <code>k·q² = 0.144 N·m², 4h = 1.20 m</code> chốt công cơ học tối thiểu <b>A<sub>∞</sub> = 0.120 J = 120 mJ</b>!'
  ], {
    header: 'CĐ 407 · Bài 1 — Phương Pháp Ảnh Điện Mặt Phẳng Dẫn Nối Đất (q = +4.0 μC, h = 30 cm)',
    sliderLabel: 'Độ cao điện tích z',
    min: 30, max: 75, step: 5, init: 50, stage4Val: 30,
    fmtVal: (z) => `${z} cm`,
    render: (st, z) => {
      const zm = z / 100;
      const fMn = (0.144 / (4 * zm * zm)) * 1000;
      const hPx = 28 + (z - 30) * 0.68;
      const yp = 136;
      const yReal = yp - hPx;
      const yImg = yp + hPx;
      let bell = `M 42 ${yp}`;
      for (let x = 42; x <= 278; x += 6) {
        const r = (x - 160) / (hPx * 1.15);
        const sig = 20 * Math.pow(1 + r * r, -1.5);
        bell += ` L ${x} ${(yp + sig).toFixed(1)}`;
      }
      bell += ` L 278 ${yp} Z`;
      const lands = [76, 118, 160, 202, 244];
      let flines = '';
      lands.forEach((xl, idx) => {
        const dx = (xl - 160) * 0.55;
        flines += `<path d="M 160 ${yReal.toFixed(1)} C ${(160 + dx).toFixed(1)} ${(yReal + hPx * 0.35).toFixed(1)} ${xl} ${(yp - 22).toFixed(1)} ${xl} ${yp}" fill="none" stroke="${C.amber}" stroke-width="1.5"/>`;
        if (st > 0 && idx !== 2) {
          flines += `<path d="M ${xl} ${yp} C ${xl} ${(yp + 22).toFixed(1)} ${(160 + dx).toFixed(1)} ${(yImg - hPx * 0.35).toFixed(1)} 160 ${yImg.toFixed(1)}" fill="none" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="3,3"/>`;
        }
      });
      let svg = `<rect x="34" y="${yp}" width="256" height="8" fill="url(#hatchGnd)"/>
        <path d="${bell}" fill="rgba(2,132,199,0.20)" stroke="${C.blue}" stroke-width="1.4"/>
        <line x1="34" y1="${yp}" x2="290" y2="${yp}" stroke="${C.fg}" stroke-width="2.6"/>
        <line x1="280" y1="${yp}" x2="280" y2="${yp + 12}" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="272" y1="${yp + 12}" x2="288" y2="${yp + 12}" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="275" y1="${yp + 16}" x2="285" y2="${yp + 16}" stroke="${C.fg}" stroke-width="1.6"/>
        <line x1="278" y1="${yp + 20}" x2="282" y2="${yp + 20}" stroke="${C.fg}" stroke-width="1.5"/>
        <text x="36" y="${yp - 7}" font-size="9.3" font-weight="700" fill="${C.fg}">Mặt dẫn V = 0</text>
        <text x="34" y="218" font-size="9.2" font-weight="700" fill="${C.blue}">Cảm ứng mặt σ(r) &lt; 0</text>
        ${flines}
        ${arrow(160, yReal - 9, 160, Math.max(44, yReal - 27), 'G', 2.2)}
        <text x="168" y="${Math.max(54, yReal - 15).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.green}">F(kéo)</text>
        <circle cx="160" cy="${yReal.toFixed(1)}" r="8" fill="rgba(220,38,38,0.25)" stroke="${C.red}" stroke-width="2"/>
        <text x="173" y="${(yReal + 4).toFixed(1)}" font-size="9.4" font-weight="800" fill="${C.red}">+q (+${z}cm)</text>
        <circle cx="160" cy="${yImg.toFixed(1)}" r="8" fill="rgba(2,132,199,0.16)" stroke="${C.blue}" stroke-width="1.8" stroke-dasharray="3,2"/>
        <text x="173" y="${(yImg + 5).toFixed(1)}" font-size="9.4" font-weight="800" fill="${C.blue}">q'=−q (−${z}cm)</text>`;
      if (st > 1) {
        svg += `<line x1="58" y1="${yReal.toFixed(1)}" x2="58" y2="${yImg.toFixed(1)}" stroke="${C.violet}" stroke-width="1.6" marker-start="url(#arrV)" marker-end="url(#arrV)"/>
          <text x="64" y="${yp - 22}" font-size="9.2" font-weight="700" fill="${C.violet}">2z</text>`;
      }
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Tích Phân Công Ảnh Điện</text>
        <text x="324" y="77" font-size="9.4" fill="${C.violet}">Khoảng cách tới ảnh: 2z = ${2 * z} cm</text>
        <text x="324" y="94" font-size="9.4" fill="${C.red}">Lực hút tĩnh điện: ${fMn.toFixed(0)} mN</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.blue}">① Đường sức ⊥ mặt dẫn V = 0</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.red}">② F(z) = k·q² / (2z)² = kq²/(4z²)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ A(∞) = kq²/(4h) (Bẫy chia 2h!)</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'A(∞) = 120 mJ (h = 30 cm)');
      const banners = [
        'Kéo điện tích +q lên cao dần: điện tích ảnh −q cũng lùi xa đối xứng xuống dưới và đường cong σ(r) dẹt dần!',
        'Mọi đường sức điện trên mặt kim loại đều kết thúc vuông góc 90°, tương đương hệ lưỡng cực (+q, −q) cách nhau 2z.',
        'Vì ảnh −q tự lùi theo khi kéo +q (nửa dưới z < 0 không có điện trường thật!), mẫu số công phải là 4h chứ không phải 2h!',
        'Tính tử số: k·q² = 9.0×10⁹ × (4.0×10⁻⁶)² = 0.144 J·m; mẫu số 4h = 4 × 0.30 = 1.20 m.',
        'Chốt công cơ học tối thiểu kéo điện tích ra vô cùng: A(∞) = 0.144 / 1.20 = 120 mJ!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Từ vị trí <code>h = 0.30 m</code>, công kéo điện tích khỏi mặt phẳng dẫn nối đất là <code>A<sub>∞</sub> = kq²/(4h) = 120 mJ</code>.`
        : `<b>Tại độ cao z = ${z} cm:</b> Điện tích ảnh nằm ở <code>−${z} cm</code> (cách <code>${2 * z} cm</code>), lực hút hướng xuống bằng <code>${fMn.toFixed(1)} mN</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('407-2', 'Mô Hình Thang Điện Trở Bán Vô Hạn Mắt Xích Chữ Γ & Phép Cắt Tự Đồng Dạng', [
    '🖼️ <b>Bước 0/4:</b> Mạng thang điện trở bán vô hạn kéo dài về bên phải gồm các mắt xích chữ <code>Γ</code> lặp lại: nhánh dọc <code>R₁ = 4.0 Ω</code>, nhánh ngang <code>R₂ = 3.0 Ω</code>.',
    '👣 <b>Bước 1/4:</b> Nếu tách riêng mắt xích đầu tiên bên trái, toàn bộ phần đuôi vô hạn còn lại vẫn hoàn toàn đẳng cấu với mạng ban đầu nên có điện trở đúng bằng <code>R<sub>AB</sub></code>!',
    '🔎 <b>Bước 2/4:</b> Thay phần đuôi trong khung nét đứt bằng một điện trở tương đương <code>R<sub>AB</sub></code> mắc song song với <code>R₂</code> rồi nối tiếp với <code>R₁</code>.',
    '📐 <b>Bước 3/4:</b> Phương trình điểm bất động: <code>R<sub>AB</sub> = 4 + (3·R<sub>AB</sub>)/(3 + R<sub>AB</sub>) ⇔ R<sub>AB</sub>² − 4·R<sub>AB</sub> − 12 = 0</code>.',
    '🎯 <b>Bước 4/4:</b> Chọn nghiệm vật lý dương duy nhất từ <code>(R<sub>AB</sub> − 6)(R<sub>AB</sub> + 2) = 0</code> chốt <b>R<sub>AB</sub> = 6.0 Ω</b>!'
  ], {
    header: 'CĐ 407 · Bài 2 — Mạng Thang Điện Trở Bán Vô Hạn Chữ Γ (R₁ = 4.0 Ω, R₂ = 3.0 Ω)',
    sliderLabel: 'Số mắt xích hữu hạn N',
    min: 1, max: 7, step: 1, init: 1, stage4Val: 7,
    fmtVal: (n) => n === 7 ? 'N → ∞' : `${n} mắt`,
    render: (st, n) => {
      let rn = 7.0;
      if (n === 7) {
        rn = 6.0;
      } else {
        for (let k = 2; k <= n; k++) {
          rn = 4.0 + (3.0 * rn) / (3.0 + rn);
        }
      }
      let svg = `<circle cx="34" cy="78" r="4.2" fill="${C.blue}"/><text x="20" y="82" font-size="10" font-weight="800" fill="${C.blue}">A</text>
        <circle cx="34" cy="172" r="4.2" fill="${C.fg}"/><text x="20" y="176" font-size="10" font-weight="800" fill="${C.fg}">B</text>
        <line x1="34" y1="172" x2="268" y2="172" stroke="${C.fg}" stroke-width="2"/>
        <line x1="268" y1="172" x2="296" y2="172" stroke="${C.muted}" stroke-width="2" stroke-dasharray="4,3"/>`;
      [0, 1, 2].forEach((idx) => {
        const x0 = 36 + idx * 78;
        svg += `<line x1="${x0}" y1="78" x2="${x0 + 10}" y2="78" stroke="${C.fg}" stroke-width="2"/>
          <rect x="${x0 + 10}" y="70" width="34" height="16" rx="3" fill="${C.card}" stroke="${C.blue}" stroke-width="1.8"/>
          <text x="${x0 + 27}" y="82" font-size="9.2" font-weight="700" fill="${C.blue}" text-anchor="middle">4Ω</text>
          <line x1="${x0 + 44}" y1="78" x2="${x0 + 78}" y2="78" stroke="${C.fg}" stroke-width="2"/>
          <line x1="${x0 + 62}" y1="78" x2="${x0 + 62}" y2="108" stroke="${C.fg}" stroke-width="2"/>
          <rect x="${x0 + 50}" y="108" width="24" height="34" rx="3" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/>
          <text x="${x0 + 62}" y="129" font-size="9.2" font-weight="700" fill="${C.amber}" text-anchor="middle">3Ω</text>
          <line x1="${x0 + 62}" y1="142" x2="${x0 + 62}" y2="172" stroke="${C.fg}" stroke-width="2"/>
          <circle cx="${x0 + 62}" cy="78" r="2.8" fill="${C.fg}"/>
          <circle cx="${x0 + 62}" cy="172" r="2.8" fill="${C.fg}"/>`;
      });
      svg += `<line x1="270" y1="78" x2="296" y2="78" stroke="${C.muted}" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="275" y="129" font-size="9.6" font-weight="800" fill="${C.violet}">… ∞</text>`;
      if (st > 0) {
        svg += `<rect x="113" y="50" width="188" height="134" rx="6" fill="rgba(124,58,237,0.06)" stroke="${C.violet}" stroke-width="1.8" stroke-dasharray="5,3"/>
          <text x="207" y="63" font-size="9.3" font-weight="800" fill="${C.violet}" text-anchor="middle">Mạng con tự đồng dạng ≡ R(AB)</text>`;
      }
      const xBar = 52 + ((rn - 5.8) / 1.4) * 210;
      svg += `<line x1="48" y1="210" x2="282" y2="210" stroke="${C.muted}" stroke-width="1.5"/>
        <circle cx="${xBar.toFixed(1)}" cy="210" r="4.8" fill="${n === 7 ? C.green : C.amber}" stroke="${C.fg}"/>
        <text x="48" y="225" font-size="9.2" fill="${C.muted}">Hội tụ nhanh khi N tăng →</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Phép Quy Nạp Tự Đồng Dạng</text>
        <text x="324" y="77" font-size="9.4" fill="${C.amber}">Số mắt xích: ${n === 7 ? 'Vô hạn (∞)' : n + ' mắt'}</text>
        <text x="324" y="94" font-size="9.4" fill="${C.blue}">Điện trở đo được: ${rn.toFixed(3)} Ω</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.violet}">① Cắt sau mắt 1: đuôi = R(AB)</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② x = R₁ + R₂·x / (R₂ + x)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ x² − 4x − 12 = 0 (x &gt; 0)</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'R(AB) = 6.0 Ω');
      const banners = [
        'Tăng số mắt xích N từ 1 lên 7: quan sát điện trở tương đương hội tụ cực nhanh từ 7.000 Ω về điểm bất động!',
        'Bỏ đi 1 mắt xích đầu tiên của chuỗi vô hạn vẫn để lại chính chuỗi vô hạn ban đầu có điện trở R(AB).',
        'Mạch rút gọn thành R₁ = 4 Ω mắc nối tiếp với cụm song song (R₂ = 3 Ω // R(AB)).',
        'Quy đồng khử mẫu (3 + x) thu được phương trình bậc hai chuẩn Kalda: x² − 4x − 12 = 0.',
        'Loại nghiệm âm −2 Ω, chốt điện trở tương đương toàn mạng: R(AB) = 6.0 Ω!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Nghiệm dương của phương trình tự đồng dạng <code>x² − 4x − 12 = 0</code> cho chính xác <code>R<sub>AB</sub> = 6.0 Ω</code>.`
        : `<b>Thử thang hữu hạn N = ${n}:</b> Điện trở tương đương là <code>${rn.toFixed(4)} Ω</code> (chỉ sau vài mắt xích đã tiến sát giới hạn vô hạn!).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('407-3', 'Mô Hình Lưới Ô Vuông Điện Trở Vô Hạn 2 Chiều & Chồng Chất Dòng Đối Xứng C₄', [
    '🖼️ <b>Bước 0/4:</b> Lưới ô vuông phẳng vô hạn hai chiều có mỗi cạnh giữa hai nút kề nhau là điện trở <code>R = 18.0 Ω</code>; xét hai nút kề sát <code>A</code> và <code>B</code>.',
    '👣 <b>Bước 1/4:</b> Bài toán phụ 1 — Bơm dòng <code>I</code> vào nút <code>A</code> (thu ở <code>∞</code>): do đối xứng quay bậc 4, dòng chia đều <code>4</code> hướng nên cạnh <code>AB</code> nhận <code>I₁ = I / 4</code>!',
    '🔎 <b>Bước 2/4:</b> Bài toán phụ 2 — Hút dòng <code>I</code> ra khỏi nút <code>B</code> (cấp từ <code>∞</code>): do đối xứng bậc 4 quanh <code>B</code>, mỗi cạnh đổ vào <code>B</code> dòng <code>I/4</code> nên <code>AB</code> nhận thêm <code>I₂ = I / 4</code>!',
    '📐 <b>Bước 3/4:</b> Chồng chất hai trạng thái (dòng ở <code>∞</code> tự triệt tiêu!): dòng thực qua cạnh <code>AB</code> là <code>I<sub>AB</sub> = I/4 + I/4 = I/2</code> ⇒ <code>U<sub>AB</sub> = (I/2)·R</code>.',
    '🎯 <b>Bước 4/4:</b> Ở chế độ chồng chất 3 trên lưới vuông vô hạn, dòng hợp thành <code>I / 2</code> qua cạnh <code>AB</code> chốt điện trở tương đương giữa hai nút kề là <b>R<sub>eq</sub> = R / 2 = 9.0 Ω</b>!'
  ], {
    header: 'CĐ 407 · Bài 3 — Nguyên Lý Chồng Chất Dòng Điện Trên Lưới Ô Vuông Vô Hạn (R = 18.0 Ω)',
    sliderLabel: 'Chế độ chồng chất',
    min: 1, max: 3, step: 1, init: 1, stage4Val: 3,
    fmtVal: (m) => ['1·Bơm vào A', '2·Hút khỏi B', '3·Chồng chất A+B'][m - 1],
    render: (st, m) => {
      const xs = [58, 126, 194, 262];
      const ys = [68, 130, 192];
      let svg = '';
      ys.forEach((y) => {
        svg += `<line x1="26" y1="${y}" x2="58" y2="${y}" stroke="${C.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>
          <line x1="58" y1="${y}" x2="262" y2="${y}" stroke="${C.muted}" stroke-width="1.6"/>
          <line x1="262" y1="${y}" x2="294" y2="${y}" stroke="${C.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>`;
      });
      xs.forEach((x) => {
        svg += `<line x1="${x}" y1="44" x2="${x}" y2="68" stroke="${C.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>
          <line x1="${x}" y1="68" x2="${x}" y2="192" stroke="${C.muted}" stroke-width="1.6"/>
          <line x1="${x}" y1="192" x2="${x}" y2="216" stroke="${C.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>`;
      });
      xs.forEach((x) => {
        ys.forEach((y) => {
          svg += `<circle cx="${x}" cy="${y}" r="3" fill="${C.muted}"/>`;
        });
      });
      svg += `<line x1="126" y1="130" x2="194" y2="130" stroke="${m === 3 ? C.green : C.fg}" stroke-width="2.8"/>
        <rect x="145" y="123" width="30" height="14" rx="2.5" fill="${C.card}" stroke="${m === 3 ? C.green : C.violet}" stroke-width="2"/>
        <text x="160" y="133" font-size="9.2" font-weight="800" fill="${m === 3 ? C.green : C.violet}" text-anchor="middle">18Ω</text>
        <circle cx="126" cy="130" r="5.5" fill="${C.blue}" stroke="${C.fg}"/>
        <text x="112" y="122" font-size="9.8" font-weight="800" fill="${C.blue}">A</text>
        <circle cx="194" cy="130" r="5.5" fill="${C.red}" stroke="${C.fg}"/>
        <text x="201" y="122" font-size="9.8" font-weight="800" fill="${C.red}">B</text>`;
      if (m === 1 || m === 3) {
        svg += `${arrow(126, 122, 126, 86, 'B', 2.0)}
          ${arrow(126, 138, 126, 174, 'B', 2.0)}
          ${arrow(118, 130, 76, 130, 'B', 2.0)}
          ${arrow(132, 118, 170, 118, 'B', 2.0)}`;
      }
      if (m === 2 || m === 3) {
        svg += `${arrow(194, 86, 194, 122, 'A', 2.0)}
          ${arrow(194, 174, 194, 138, 'A', 2.0)}
          ${arrow(244, 130, 202, 130, 'A', 2.0)}
          ${arrow(150, 143, 188, 143, 'A', 2.0)}`;
      }
      svg += `<text x="160" y="56" font-size="9.4" font-weight="700" fill="${m === 3 ? C.green : C.blue}" text-anchor="middle">${m === 3 ? 'Chồng chất trên cạnh AB: I/4 + I/4 = I/2' : 'Đối xứng quay 4 hướng: mỗi cạnh mang I/4'}</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Chồng Chất Tuyến Tính Lưới 2D</text>
        <text x="324" y="77" font-size="9.4" fill="${C.blue}">Điện trở cạnh đơn: R = 18.0 Ω</text>
        <text x="324" y="94" font-size="9.4" fill="${m === 3 ? C.green : C.amber}">Dòng cạnh AB: ${m === 3 ? 'I / 2 (50%)' : 'I / 4 (25%)'}</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.blue}">① Bơm I vào A ⇒ I₁(AB) = I/4</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.amber}">② Hút I khỏi B ⇒ I₂(AB) = I/4</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ U(AB) = (I/2)·R ⇒ R(eq) = R/2</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'R(eq) = 18 / 2 = 9.0 Ω');
      const banners = [
        'Chuyển qua 3 chế độ (Bơm nút A → Hút nút B → Chồng chất A+B) để thấy nửa dòng điện đi qua các vòng lưới ngoài!',
        'Khi chỉ bơm dòng I vào nút A rồi thu ở vô cùng, 4 cạnh quanh A bình đẳng tuyệt đối nên mỗi cạnh dẫn I/4.',
        'Khi hút dòng I tại nút B từ vô cùng, 4 cạnh quanh B đều rót dòng I/4 hướng vào B.',
        'Cộng hai nghiệm Kirchhoff hủy hoàn toàn dòng ở vô cùng, cho tổng dòng chảy thẳng qua điện trở AB bằng I/2.',
        'Hiệu điện thế U(AB) = (I/2)·R suy ra ngay điện trở tương đương R(eq) = R/2 = 9.0 Ω!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Nhờ đối xứng <code>C₄</code> và chồng chất dòng <code>I/4 + I/4 = I/2</code>, điện trở tương đương hai nút kề nhau là <code>R<sub>eq</sub> = 9.0 Ω</code>.`
        : `<b>Đang xem chế độ ${m}/3:</b> Dòng trực tiếp qua điện trở cạnh <code>AB</code> là <code>${m === 3 ? 'I/2' : 'I/4'}</code> (phần còn lại vòng qua vô số nhánh song song của lưới 2D).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('407-4', 'Mô Hình Quá Độ Nạp Tụ RC & Tỉ Lệ Phân Chia Năng Lượng 4 : 1 : 3 Tại I = I₀/2', [
    '🖼️ <b>Bước 0/4:</b> Tụ <code>C = 80.0 μF</code> chưa tích điện nối tiếp <code>R = 500 Ω</code> và nguồn <code>ℰ = 100 V</code>; đóng khóa <code>K</code> lúc <code>t = 0</code> cho tới khi <code>I(t₁) = I₀ / 2</code>.',
    '👣 <b>Bước 1/4:</b> Khi <code>I(t₁) = I₀ / 2</code> (tại <code>t₁ = R·C·ln 2</code>), sụt áp trên <code>R</code> còn <code>ℰ/2 = 50 V</code> nên điện áp trên tụ vừa đúng bằng <code>u<sub>C</sub>(t₁) = ℰ/2 = 50 V</code>!',
    '🔎 <b>Bước 2/4:</b> Điện tích tụ đã nhận là <code>q₁ = C·ℰ/2</code> ⇒ Nguồn đã thực hiện công <code>A<sub>nguồn</sub> = ℰ·q₁ = ½Cℰ² = 400 mJ</code>.',
    '📐 <b>Bước 3/4:</b> Năng lượng điện trường tích trong tụ lúc đó mới chỉ đạt <code>W<sub>C</sub> = ½C(ℰ/2)² = ⅛Cℰ² = 100 mJ</code> (tỉ lệ <code>A<sub>ng</sub> : W<sub>C</sub> : Q = 4 : 1 : 3</code>!).',
    '🎯 <b>Bước 4/4:</b> Đối chiếu ba cột năng lượng tỉ lệ <code>4 : 1 : 3</code> tại mốc <code>t₁ = τ·ln 2</code> trên đồ thị quá độ RC chốt nhiệt lượng tỏa ra trên điện trở <b>Q = 400 − 100 = 300 mJ</b>!'
  ], {
    header: 'CĐ 407 · Bài 4 — Quá Độ Nạp Tụ RC (C = 80 μF, R = 500 Ω, ℰ = 100 V) Tới Lúc I(t₁) = I₀/2',
    sliderLabel: 'Thời điểm chuẩn t/τ',
    min: 0.15, max: 2.20, step: 0.05, init: 1.35, stage4Val: 0.70,
    fmtVal: (tt, st) => (st === 4 || Math.abs(tt - 0.70) < 0.02) ? 'ln2 ≈ 0.69τ' : `${tt.toFixed(2)} τ`,
    render: (st, tt) => {
      const exactHalf = st === 4 || Math.abs(tt - 0.70) < 0.02;
      const tUse = exactHalf ? Math.LN2 : tt;
      const ef = exactHalf ? 0.5 : Math.exp(-tUse);
      const uFrac = 1 - ef;
      const aSrc = 800 * uFrac;
      const wCap = 400 * uFrac * uFrac;
      const qHeat = aSrc - wCap;
      let cI = '';
      let cU = '';
      const gx = (z) => 162 + z * 58;
      const gy = (fr) => 198 - fr * 132;
      for (let z = 0; z <= 2.21; z += 0.1) {
        const ez = Math.exp(-z);
        cI += (z === 0 ? 'M ' : ' L ') + `${gx(z).toFixed(1)} ${gy(ez).toFixed(1)}`;
        cU += (z === 0 ? 'M ' : ' L ') + `${gx(z).toFixed(1)} ${gy(1 - ez).toFixed(1)}`;
      }
      let svg = `<rect x="18" y="42" width="130" height="86" rx="6" fill="${C.card}" stroke="${C.border}"/>
        <line x1="34" y1="64" x2="34" y2="83" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="25" y1="83" x2="43" y2="83" stroke="${C.red}" stroke-width="2.3"/>
        <line x1="29" y1="93" x2="39" y2="93" stroke="${C.fg}" stroke-width="3.5"/>
        <text x="23" y="79" font-size="9.0" font-weight="800" fill="${C.red}">+</text>
        <line x1="34" y1="93" x2="34" y2="116" stroke="${C.fg}" stroke-width="1.8"/>
        <text x="44" y="92" font-size="9.0" font-weight="700" fill="${C.red}">ℰ=100V</text>
        <line x1="34" y1="64" x2="50" y2="64" stroke="${C.fg}" stroke-width="1.8"/>
        <circle cx="50" cy="64" r="2.2" fill="${C.card}" stroke="${C.fg}" stroke-width="1.3"/>
        <circle cx="66" cy="64" r="2.2" fill="${C.card}" stroke="${C.fg}" stroke-width="1.3"/>
        <line x1="51" y1="63" x2="65" y2="63" stroke="${C.green}" stroke-width="2.2"/>
        <text x="58" y="55" font-size="9.0" font-weight="800" fill="${C.green}" text-anchor="middle">K</text>
        <line x1="66" y1="64" x2="78" y2="64" stroke="${C.fg}" stroke-width="1.8"/>
        <rect x="78" y="58" width="36" height="12" rx="2" fill="${C.card}" stroke="${C.amber}" stroke-width="1.7"/>
        <text x="96" y="54" font-size="9.0" font-weight="700" fill="${C.amber}" text-anchor="middle">R=500Ω</text>
        <line x1="114" y1="64" x2="128" y2="64" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="128" y1="64" x2="128" y2="83" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="118" y1="83" x2="138" y2="83" stroke="${C.blue}" stroke-width="2.6"/>
        <line x1="118" y1="93" x2="138" y2="93" stroke="${C.blue}" stroke-width="2.6"/>
        <line x1="128" y1="93" x2="128" y2="116" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="34" y1="116" x2="128" y2="116" stroke="${C.fg}" stroke-width="1.8"/>
        <text x="115" y="109" font-size="9.0" font-weight="700" fill="${C.blue}" text-anchor="end">C=80μF</text>
        <rect x="18" y="134" width="130" height="94" rx="6" fill="${C.card}" stroke="${C.border}"/>
        <text x="26" y="149" font-size="9.3" font-weight="700" fill="${C.fg}">Cán cân A : W(C) : Q</text>
        <rect x="26" y="157" width="${Math.max(4, (aSrc / 800) * 108).toFixed(1)}" height="11" rx="2" fill="${C.violet}"/>
        <rect x="26" y="177" width="${Math.max(3, (wCap / 800) * 108).toFixed(1)}" height="11" rx="2" fill="${C.blue}"/>
        <rect x="26" y="197" width="${Math.max(3, (qHeat / 800) * 108).toFixed(1)}" height="11" rx="2" fill="${C.red}"/>
        <text x="26" y="221" font-size="9.1" font-weight="700" fill="${C.red}">Tím:A · Xanh:W · Đỏ:Q</text>
        ${arrow(162, 204, 162, 48, 'B', 1.5)}
        ${arrow(162, 198, 298, 198, 'B', 1.5)}
        <line x1="162" y1="${gy(0.5).toFixed(1)}" x2="294" y2="${gy(0.5).toFixed(1)}" stroke="${C.muted}" stroke-width="1.1" stroke-dasharray="3,2"/>
        ${st > 0 ? `<line x1="${gx(Math.LN2).toFixed(1)}" y1="62" x2="${gx(Math.LN2).toFixed(1)}" y2="198" stroke="${C.green}" stroke-width="1.4" stroke-dasharray="3,2"/>` : ''}
        <path d="${cI}" fill="none" stroke="${C.red}" stroke-width="2.2"/>
        <path d="${cU}" fill="none" stroke="${C.blue}" stroke-width="2.2"/>
        <circle cx="${gx(tUse).toFixed(1)}" cy="${gy(ef).toFixed(1)}" r="4.3" fill="${C.red}" stroke="${C.fg}"/>
        <circle cx="${gx(tUse).toFixed(1)}" cy="${gy(uFrac).toFixed(1)}" r="4.3" fill="${C.blue}" stroke="${C.fg}"/>
        <text x="234" y="62" font-size="9.2" font-weight="700" fill="${C.blue}">u(C)/ℰ</text>
        <text x="234" y="188" font-size="9.2" font-weight="700" fill="${C.red}">I(t)/I₀</text>
        <text x="272" y="214" font-size="9.2" font-weight="700" fill="${C.fg}">t/τ</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Phân Chia Năng Lượng Quá Độ</text>
        <text x="324" y="77" font-size="9.4" fill="${C.red}">Dòng tức thời: I/I₀ = ${ef.toFixed(2)}</text>
        <text x="324" y="94" font-size="9.4" fill="${C.blue}">Áp tụ tức thời: u(C) = ${(100 * uFrac).toFixed(1)} V</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.green}">① I = I₀/2 ⇔ u(C) = ℰ/2 = 50 V</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.violet}">② Công nguồn: ℰ·(Cℰ/2) = 400 mJ</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.blue}">③ W(C) = ½C(ℰ/2)² = 100 mJ (1/4!)</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'Q = 400 − 100 = 300 mJ');
      const banners = [
        'Kéo thời điểm t/τ về giao điểm hai đường cong mũ nơi I(t)/I₀ = u(C)(t)/ℰ = 0.50 (t₁ = RC·ln 2)!',
        'Không cần giải tích phân phức tạp: khi dòng giảm còn một nửa thì u(R) = 50 V nên u(C) = 100 − 50 = 50 V!',
        'Ở nửa đầu quá trình nạp (0 → 50 V), điện trở chịu dòng điện lớn nên chiếm tới 3/4 công của nguồn!',
        'Nguồn xuất A = 400 mJ, tụ chỉ giữ W(C) = 100 mJ (còn nửa sau 50 → 100 V mới tỏa nốt 100 mJ cuối).',
        'Chốt nhiệt lượng Joule–Lenz từ t = 0 đến t₁: Q = (3/8)Cℰ² = 300 mJ!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tại <code>t₁ = τ·ln 2</code> (<code>I = I₀/2</code>), tỉ lệ <code>A<sub>nguồn</sub> : W<sub>C</sub> : Q = 400 : 100 : 300 mJ</code> ⇒ <code>Q = 300 mJ</code>.`
        : `<b>Tại t = ${tUse.toFixed(2)}τ:</b> Dòng nạp còn <code>${(ef * 100).toFixed(0)}%</code> mức cực đại, điện áp trên tụ đạt <code>${(100 * uFrac).toFixed(1)} V</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  /* ========================================================================
     CHUYÊN ĐỀ 408: TƯƠNG ĐỐI TÍNH HẸP EINSTEIN, COMPTON & TỨ XUNG LƯỢNG (4 LABS)
     ======================================================================== */
  registerPrimary('phys_408_relativ', [
    '🖼️ <b>Bước 0/4:</b> Chùm hạt muon vũ trụ (<code>τ₀ = 2.20 μs</code> trong hệ quy chiếu riêng) lao thẳng xuống mặt đất với tốc độ <code>v = 0.800 c</code> (<code>c = 3.00×10⁸ m/s</code>).',
    '👣 <b>Bước 1/4:</b> Nếu tính theo cơ học cổ điển Newton, quãng đường bay trung bình chỉ đạt <code>L₀ = v·τ₀ = 0.800 × 3×10⁸ × 2.20×10⁻⁶ = 528 m</code> (phân rã hết trên cao!).',
    '🔎 <b>Bước 2/4:</b> Với <code>β = v/c = 0.800</code>, thừa số Lorentz là <code>γ = 1 / √(1 − 0.800²) = 1 / 0.600 = 5/3</code>!',
    '📐 <b>Bước 3/4:</b> Trong HQC Trái Đất, đồng hồ hạt muon chạy chậm lại (<b>giãn thời gian</b> <code>τ = γ·τ₀</code>); tương đương trong HQC riêng hạt muon, khí quyển co ngắn <code>L\' = L / γ</code>!',
    '🎯 <b>Bước 4/4:</b> Quãng đường bay trung bình trong HQC Trái Đất là <b>L = γ·v·τ₀ = (5/3) × 528 = 880 m</b>!'
  ], {
    header: 'CĐ 408 · Bài 1 — Giãn Thời Gian Lorentz Của Hạt Muon Tia Vũ Trụ (τ₀ = 2.20 μs, v = 0.800c)',
    sliderLabel: 'Tốc độ hạt muon β = v/c',
    min: 0.40, max: 0.92, step: 0.04, init: 0.60, stage4Val: 0.80,
    fmtVal: (b) => `${b.toFixed(2)} c`,
    render: (st, b) => {
      const gam = 1 / Math.pow(1 - b * b, 0.5);
      const lClass = b * 300 * 2.2;
      const lRel = gam * lClass;
      const yTop = 64;
      const sc = 0.088;
      const yEndC = Math.min(208, yTop + lClass * sc);
      const yEndR = Math.min(210, yTop + lRel * sc);
      const hProp = Math.max(24, (yEndR - yTop) / gam);
      let svg = `<rect x="20" y="212" width="282" height="10" fill="url(#hatchGnd)"/>
        <line x1="20" y1="212" x2="302" y2="212" stroke="${C.fg}" stroke-width="1.8"/>
        <line x1="24" y1="${yTop}" x2="296" y2="${yTop}" stroke="${C.blue}" stroke-width="1.4" stroke-dasharray="4,3"/>
        <line x1="60" y1="212" x2="52" y2="221" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="150" y1="212" x2="142" y2="221" stroke="${C.muted}" stroke-width="1.2"/>
        <line x1="248" y1="212" x2="240" y2="221" stroke="${C.muted}" stroke-width="1.2"/>
        <text x="58" y="54" font-size="9.3" font-weight="700" fill="${C.amber}" text-anchor="middle">Cổ điển (γ=1)</text>
        <text x="150" y="54" font-size="9.3" font-weight="700" fill="${C.green}" text-anchor="middle">HQC Đất (γτ₀)</text>
        <text x="248" y="54" font-size="9.3" font-weight="700" fill="${C.violet}" text-anchor="middle">HQC μ⁻ (L/γ)</text>
        <line x1="58" y1="${yTop}" x2="58" y2="${yEndC.toFixed(1)}" stroke="${C.amber}" stroke-width="2.2" stroke-dasharray="4,2"/>
        <circle cx="58" cy="${yEndC.toFixed(1)}" r="4.5" fill="${C.amber}" stroke="${C.fg}"/>
        <text x="58" y="${(yEndC + 14).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.amber}" text-anchor="middle">${lClass.toFixed(0)} m</text>
        ${arrow(150, yTop, 150, yEndR, 'G', 2.6)}
        <circle cx="150" cy="${yTop}" r="4.5" fill="${C.blue}"/>
        <circle cx="150" cy="${yEndR.toFixed(1)}" r="5" fill="${C.green}" stroke="${C.fg}"/>
        <text x="150" y="${Math.min(207, yEndR + 14).toFixed(1)}" font-size="9.3" font-weight="800" fill="${C.green}" text-anchor="middle">${lRel.toFixed(0)} m</text>
        <rect x="224" y="${(136 - hProp / 2).toFixed(1)}" width="48" height="${hProp.toFixed(1)}" rx="5" fill="rgba(124,58,237,0.16)" stroke="${C.violet}" stroke-width="1.8"/>
        ${arrow(280, 156, 280, 114, 'V', 1.9)}
        <circle cx="248" cy="${(136 - hProp / 2).toFixed(1)}" r="4.2" fill="${C.violet}"/>
        <text x="248" y="198" font-size="9.2" font-weight="700" fill="${C.violet}" text-anchor="middle">Co ngắn 1/γ</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Đối Ngẫu Giãn τ – Co Dài L</text>
        <text x="324" y="77" font-size="9.4" fill="${C.blue}">Hệ số Lorentz: γ = ${gam.toFixed(3)}</text>
        <text x="324" y="94" font-size="9.4" fill="${C.amber}">Quãng cổ điển vτ₀ = ${lClass.toFixed(0)} m</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.red}">① Bẫy v·τ₀ = 528 m (quên γ!)</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② v = 0.8c ⇒ γ = 1/0.6 = 5/3</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ L = v·(γτ₀) = (5/3) × 528 m</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'L = 880 m (γ = 5/3)');
      const banners = [
        'Tăng tốc độ β = v/c lên tiệm cận c để thấy cột bay xanh HQC Đất vượt xa mốc cổ điển cam nhờ thừa số γ!',
        'Ở v = 0.800c, phép nhân cổ điển v·τ₀ chỉ cho 528 m — không giải thích được vì sao muon tới được mặt đất!',
        'Thừa số Lorentz γ = 1 / √(1 − 0.64) = 5/3 kéo dài tuổi thọ đo trong HQC Trái Đất lên τ = 3.67 μs.',
        'Trong HQC gắn với muon, hạt chỉ sống 2.20 μs nhưng lớp khí quyển 880 m tự co ngắn Lorentz còn 528 m!',
        'Hai hệ quy chiếu thống nhất tuyệt đối quãng đường bay trung bình đối với Trái Đất: L = 880 m!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>v = 0.800c</code> (<code>γ = 5/3</code>), quãng đường bay trung bình trong HQC Trái Đất đạt <code>L = 880 m</code> (gấp <code>5/3</code> lần mức cổ điển <code>528 m</code>).`
        : `<b>Thử tốc độ v = ${b.toFixed(2)}c:</b> Hệ số Lorentz <code>γ = ${gam.toFixed(3)}</code> mở rộng tầm bay từ <code>${lClass.toFixed(0)} m</code> lên <code>${lRel.toFixed(0)} m</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('408-2', 'Mô Hình Hai Chùm Proton Ngược Chiều & Bão Hòa Cộng Vận Tốc Einstein', [
    '🖼️ <b>Bước 0/4:</b> Trong ống va chạm thẳng, hai chùm proton bay ngược chiều nhau với tốc độ đối với phòng thí nghiệm cùng bằng <code>u = 0.750 c</code>.',
    '👣 <b>Bước 1/4:</b> Giá trị <code>2u = 1.50 c</code> chỉ là tốc độ khép khoảng cách trong HQC phòng thí nghiệm, <b>không phải</b> tốc độ trong HQC gắn với một chùm hạt!',
    '🔎 <b>Bước 2/4:</b> Công thức biến đổi vận tốc Lorentz giữa hai HQC quán tính: <code>v<sub>rel</sub> = (u + u) / (1 + u·u / c²) = 2u / (1 + u²/c²)</code>.',
    '📐 <b>Bước 3/4:</b> Thay phân số tối giản <code>u / c = 3/4</code>: tử số bằng <code>3/2</code>, mẫu số bằng <code>1 + 9/16 = 25/16</code> (luôn bảo đảm <code>v<sub>rel</sub> &lt; c</code>!).',
    '🎯 <b>Bước 4/4:</b> Tốc độ tương đối giữa hai chùm proton là <b>v<sub>rel</sub> = (3/2) / (25/16) c = (24/25) c = 0.96 c</b>!'
  ], {
    header: 'CĐ 408 · Bài 2 — Bão Hòa Tiệm Cận c Của Cộng Vận Tốc Tương Đối Tính (u₁ = u₂ = 0.750c)',
    sliderLabel: 'Tốc độ mỗi chùm u/c',
    min: 0.25, max: 0.95, step: 0.05, init: 0.50, stage4Val: 0.75,
    fmtVal: (u) => `${u.toFixed(2)} c`,
    render: (st, u) => {
      const vRel = (2 * u) / (1 + u * u);
      const vGal = 2 * u;
      const sx = (x) => 56 + x * 232;
      const sy = (v) => 214 - v * 58;
      let einCurve = '';
      let galLine = '';
      for (let x = 0; x <= 1.01; x += 0.05) {
        const ve = (2 * x) / (1 + x * x);
        einCurve += (x === 0 ? 'M ' : ' L ') + `${sx(x).toFixed(1)} ${sy(ve).toFixed(1)}`;
        if (2 * x <= 1.85) {
          galLine += (x === 0 ? 'M ' : ' L ') + `${sx(x).toFixed(1)} ${sy(2 * x).toFixed(1)}`;
        }
      }
      let svg = `<rect x="30" y="48" width="264" height="28" rx="14" fill="rgba(2,132,199,0.12)" stroke="${C.blue}" stroke-width="1.8"/>
        <rect x="52" y="45" width="12" height="34" rx="2" fill="${C.alt}" stroke="${C.border}"/>
        <rect x="260" y="45" width="12" height="34" rx="2" fill="${C.alt}" stroke="${C.border}"/>
        <circle cx="84" cy="62" r="5.5" fill="${C.blue}"/>
        ${arrow(90, 62, 146, 62, 'B', 2.2)}
        <text x="86" y="90" font-size="9.2" font-weight="700" fill="${C.blue}">p⁺ (+${u.toFixed(2)}c)</text>
        <circle cx="240" cy="62" r="5.5" fill="${C.amber}"/>
        ${arrow(234, 62, 178, 62, 'A', 2.2)}
        <text x="192" y="90" font-size="9.2" font-weight="700" fill="${C.amber}">p⁺ (−${u.toFixed(2)}c)</text>
        ${arrow(56, 214, 56, 102, 'B', 1.5)}
        ${arrow(56, 214, 298, 214, 'B', 1.5)}
        <line x1="56" y1="${sy(1.0).toFixed(1)}" x2="292" y2="${sy(1.0).toFixed(1)}" stroke="${C.red}" stroke-width="1.5" stroke-dasharray="4,2"/>
        <text x="24" y="${(sy(1.0) + 4).toFixed(1)}" font-size="9.2" font-weight="700" fill="${C.red}">1.0c</text>
        <path d="${galLine}" fill="none" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="3,3"/>
        <path d="${einCurve}" fill="none" stroke="${C.green}" stroke-width="2.4"/>
        <circle cx="${sx(u).toFixed(1)}" cy="${sy(vRel).toFixed(1)}" r="5" fill="${C.green}" stroke="${C.fg}"/>
        ${vGal <= 1.85 ? `<circle cx="${sx(u).toFixed(1)}" cy="${sy(vGal).toFixed(1)}" r="3.8" fill="${C.red}"/>` : ''}
        <text x="218" y="176" font-size="9.2" font-weight="700" fill="${C.green}">Einstein &lt; c</text>
        <text x="272" y="229" font-size="9.2" font-weight="700" fill="${C.fg}">u/c</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Biến Đổi Vận Tốc Lorentz</text>
        <text x="324" y="77" font-size="9.4" fill="${C.red}">Cộng cổ điển 2u: ${vGal.toFixed(2)} c ${vGal > 1 ? '(&gt; c!)' : ''}</text>
        <text x="324" y="94" font-size="9.4" fill="${C.green}">Tương đối tính: ${vRel.toFixed(3)} c</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.red}">① Bẫy Galileo: 1.50c vi phạm tiên đề!</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.blue}">② v(rel) = (u₁ + u₂)/(1 + u₁u₂/c²)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.violet}">③ (3/2) / (1 + 9/16) = 24 / 25</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'v(rel) = 0.96 c (24/25 c)');
      const banners = [
        'Kéo u/c vượt quá 0.50c để thấy đường Galileo xám vọt vượt rào chắn đỏ 1.0c trong khi đường Einstein xanh uốn tiệm cận dưới c!',
        'Khi chuyển sang hệ quy chiếu gắn với chùm hạt 2, cả không gian lẫn thời gian đều biến đổi Lorentz làm xuất hiện mẫu số 1 + u²/c².',
        'Bất đẳng thức (1 − u/c)² > 0 bảo đảm 2u / (1 + u²/c²) luôn nhỏ hơn c với mọi u < c.',
        'Thay u = 0.750c = (3/4)c: v(rel)/c = 1.50 / 1.5625 = (3/2) × (16/25).',
        'Chốt tốc độ tương đối giữa hai chùm proton: v(rel) = (24/25)c = 0.96 c!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Với <code>u = 0.750c</code> cho mỗi chùm ngược chiều, tốc độ tương đối Einstein là <code>v<sub>rel</sub> = 0.96 c</code>.`
        : `<b>Đang thử u = ${u.toFixed(2)}c:</b> Công thức Einstein cho <code>v<sub>rel</sub> = ${vRel.toFixed(3)}c &lt; c</code> (so với công thức cổ điển <code>2u = ${vGal.toFixed(2)}c</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('408-3', 'Mô Hình Tán Xạ Ngược Compton Tia X (θ = 180°) & Độ Giãn Bước Sóng 2λ(C)', [
    '🖼️ <b>Bước 0/4:</b> Chùm photon tia X bước sóng <code>λ₀ = 10.00 pm</code> va chạm đàn hồi với electron tự do đứng yên; xét photon tán xạ ngược <code>θ = 180°</code> (<code>λ<sub>C</sub> = 2.43 pm</code>).',
    '👣 <b>Bước 1/4:</b> Photon truyền một phần năng lượng và động lượng làm electron giật lùi, nên photon tán xạ giảm tần số và <b>tăng bước sóng</b> (<code>λ\' &gt; λ₀</code>)!',
    '🔎 <b>Bước 2/4:</b> Bảo toàn năng lượng và động lượng tương đối tính dẫn tới công thức Arthur Compton: <code>Δλ = λ\' − λ₀ = λ<sub>C</sub>·(1 − cos θ)</code>.',
    '📐 <b>Bước 3/4:</b> Ở va chạm trực diện bật ngược <code>θ = 180°</code>, thừa số góc đạt đỉnh <code>1 − cos 180° = 1 − (−1) = 2</code> ⇒ <code>Δλ<sub>max</sub> = 2·λ<sub>C</sub> = 4.86 pm</code>!',
    '🎯 <b>Bước 4/4:</b> So sánh bó sóng tia X bật ngược giãn dài thêm <code>2λ<sub>C</sub> = 4.86 pm</code> so với bó sóng tới trên hình chốt bước sóng tán xạ ngược <b>λ\' = 10.00 + 4.86 = 14.86 pm</b>!'
  ], {
    header: 'CĐ 408 · Bài 3 — Giãn Bước Sóng Bó Sóng Tia X Tán Xạ Ngược Compton (λ₀ = 10.00 pm, λ(C) = 2.43 pm)',
    sliderLabel: 'Góc tán xạ tia X θ',
    min: 30, max: 180, step: 15, init: 90, stage4Val: 180,
    fmtVal: (deg) => `${deg}°`,
    render: (st, deg) => {
      const rad = (deg * Math.PI) / 180;
      const dLam = 2.43 * (1 - Math.cos(rad));
      const lamP = 10.0 + dLam;
      let wpIn = '';
      for (let i = 0; i <= 60; i++) {
        const u = i / 60;
        const env = Math.sin(Math.PI * u);
        const px = 30 + u * 112;
        const py = 92 - 12 * env * Math.sin(u * 2 * Math.PI * 7.5);
        wpIn += (i === 0 ? 'M ' : ' L ') + `${px.toFixed(1)} ${py.toFixed(1)}`;
      }
      const freqOut = 7.5 * (10.0 / lamP);
      let wpOut = '';
      for (let i = 0; i <= 60; i++) {
        const u = i / 60;
        const env = Math.sin(Math.PI * u);
        const px = 154 - u * 118;
        const py = 144 - 12 * env * Math.sin(u * 2 * Math.PI * freqOut);
        wpOut += (i === 0 ? 'M ' : ' L ') + `${px.toFixed(1)} ${py.toFixed(1)}`;
      }
      const cx = 172;
      const cy = 92;
      let svg = `<path d="${wpIn}" fill="none" stroke="${C.violet}" stroke-width="2"/>
        <line x1="26" y1="92" x2="286" y2="92" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="3,3"/>
        <line x1="26" y1="144" x2="164" y2="144" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="3,3"/>
        <line x1="30" y1="178" x2="30" y2="214" stroke="${C.muted}" stroke-width="1.3"/>
        <line x1="170" y1="178" x2="170" y2="195" stroke="${C.violet}" stroke-width="1.3" stroke-dasharray="2,2"/>
        <circle cx="${cx}" cy="${cy}" r="2.4" fill="${C.blue}"/>
        ${arrow(144, 92, 162, 92, 'V', 2.0)}
        <text x="30" y="68" font-size="9.3" font-weight="700" fill="${C.violet}">Tia X tới: λ₀ = 10.00 pm</text>
        <circle cx="${cx}" cy="${cy}" r="7.5" fill="rgba(2,132,199,0.22)" stroke="${C.blue}" stroke-width="2"/>
        <text x="${cx}" y="${cy - 12}" font-size="9.3" font-weight="800" fill="${C.blue}" text-anchor="middle">e⁻</text>
        ${arrow(cx + 8, cy, cx + 68, cy + 20 * Math.sin(rad * 0.5), 'G', 2.3)}
        <text x="206" y="${(cy + 28).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.green}">e⁻ giật lùi</text>
        ${deg < 165 ? arrow(cx, cy, cx + 52 * Math.cos(rad), cy - 42 * Math.sin(rad), 'A', 2.0) : ''}
        <path d="${wpOut}" fill="none" stroke="${C.amber}" stroke-width="2.1"/>
        ${arrow(44, 144, 24, 144, 'A', 2.0)}
        <text x="30" y="168" font-size="9.3" font-weight="700" fill="${C.amber}">Bó sóng tán xạ (θ = ${deg}°, sóng giãn thưa)</text>
        <rect x="30" y="182" width="140" height="10" rx="2" fill="rgba(124,58,237,0.28)" stroke="${C.violet}"/>
        <rect x="30" y="200" width="${(140 * (lamP / 10)).toFixed(1)}" height="10" rx="2" fill="rgba(217,119,6,0.28)" stroke="${C.amber}"/>
        <text x="176" y="191" font-size="9.2" font-weight="700" fill="${C.violet}">λ₀ = 10.00</text>
        <text x="${(36 + 140 * (lamP / 10)).toFixed(1)}" y="209" font-size="9.2" font-weight="700" fill="${C.amber}">+Δλ</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Định Luật Dịch Chuyển Compton</text>
        <text x="324" y="77" font-size="9.4" fill="${C.amber}">Thừa số (1 − cos ${deg}°) = ${(1 - Math.cos(rad)).toFixed(2)}</text>
        <text x="324" y="94" font-size="9.4" fill="${C.blue}">Độ tăng bước sóng: +${dLam.toFixed(2)} pm</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.violet}">① Δλ = λ(C)·(1 − cos θ)</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.red}">② θ = 180° ⇒ 1 − (−1) = 2 (≠ 1!)</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ Δλ(max) = 2 × 2.43 = 4.86 pm</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, "λ' = 14.86 pm (θ = 180°)");
      const banners = [
        'Tăng góc tán xạ θ từ 30° tới va chạm bật ngược 180° để thấy các gợn sóng tia X tán xạ giãn rộng rõ rệt!',
        'Khác với tán xạ sóng cổ điển Thomson (λ\' = λ₀), tính hạt photon bắt buộc bước sóng tăng thêm Δλ.',
        'Độ tăng bước sóng Δλ chỉ phụ thuộc góc tán xạ θ và hằng số λ(C) = 2.43 pm, không phụ thuộc λ₀!',
        'Tại θ = 180°, cos 180° = −1 nên Δλ đạt cực đại 2·λ(C) = 4.86 pm (tránh bẫy quên hệ số 2!).',
        'Cộng vào bước sóng tới 10.00 pm chốt kết quả: λ\' = 14.86 pm!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Ở góc tán xạ ngược <code>θ = 180°</code>, bước sóng tia X tăng thêm <code>2λ<sub>C</sub> = 4.86 pm</code> lên <code>λ' = 14.86 pm</code>.`
        : `<b>Tại góc tán xạ θ = ${deg}°:</b> Bước sóng tia X tăng thêm <code>Δλ = ${dLam.toFixed(2)} pm</code> (tức <code>λ' = ${lamP.toFixed(2)} pm</code>).`;
      return { svg, banner: banners[st], readout: ro };
    }
  });

  registerVariant('408-4', 'Mô Hình Phân Rã Hạt Đứng Yên & Tam Giác Vuông Tứ Xung Lượng E₁² = (p₁c)² + (m₁c²)²', [
    '🖼️ <b>Bước 0/4:</b> Hạt mẹ đứng yên có năng lượng nghỉ <code>m₀c² = 500 MeV</code> tự phân rã thành một phôtôn gamma (<code>m<sub>γ</sub> = 0</code>) và hạt con (<code>m₁c² = 300 MeV</code>).',
    '👣 <b>Bước 1/4:</b> Hạt con bắt buộc phải giật lùi mang động năng <code>K₁ &gt; 0</code> để bảo toàn động lượng nên <code>E<sub>γ</sub></code> <b>nhỏ hơn</b> hiệu năng lượng nghỉ <code>200 MeV</code>!',
    '🔎 <b>Bước 2/4:</b> Hai hạt bay ngược chiều với <code>p₁c = p<sub>γ</sub>c = E<sub>γ</sub></code>, đồng thời bảo toàn năng lượng toàn phần cho <code>E₁ = 500 − E<sub>γ</sub></code>.',
    '📐 <b>Bước 3/4:</b> Hệ thức bất biến tam giác vuông Einstein cho hạt con: <code>E₁² = (p₁c)² + (m₁c²)² ⇔ (500 − E<sub>γ</sub>)² = E<sub>γ</sub>² + 300²</code> (khử sạch bậc hai <code>E<sub>γ</sub>²</code>!).',
    '🎯 <b>Bước 4/4:</b> Giải <code>1000·E<sub>γ</sub> = 500² − 300² = 160 000</code> chốt năng lượng phôtôn <b>E<sub>γ</sub> = 160 MeV</b> (tam giác <code>160–300–340</code>)!'
  ], {
    header: 'CĐ 408 · Bài 4 — Bảo Toàn Tứ Xung Lượng Phân Rã Hạt 500 MeV → γ + Hạt Con 300 MeV',
    sliderLabel: 'Thử năng lượng phôtôn E(γ)',
    min: 100, max: 200, step: 5, init: 190, stage4Val: 160,
    fmtVal: (eg) => `${eg} MeV`,
    render: (st, eg) => {
      const e1Budget = 500 - eg;
      const e1Hypot = Math.hypot(300, eg);
      const errMev = e1Hypot - e1Budget;
      const matched = Math.abs(errMev) < 0.5;
      let gammaWave = 'M 148 74';
      for (let i = 1; i <= 36; i++) {
        const u = i / 36;
        const px = 148 - u * 96;
        const py = 74 - 7 * Math.sin(u * 2 * Math.PI * 5);
        gammaWave += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
      }
      const bx0 = 84;
      const by0 = 198;
      const wMass = 120;
      const hMom = eg * 0.36;
      let svg = `<circle cx="162" cy="74" r="11" fill="rgba(124,58,237,0.14)" stroke="${C.violet}" stroke-width="1.8" stroke-dasharray="3,2"/>
        <circle cx="162" cy="74" r="3" fill="${C.violet}"/>
        <circle cx="${bx0}" cy="${by0}" r="3" fill="${C.blue}"/>
        <circle cx="${bx0 + wMass}" cy="${by0}" r="3" fill="${C.blue}"/>
        <circle cx="${bx0 + wMass}" cy="${(by0 - hMom).toFixed(1)}" r="3.4" fill="${matched ? C.green : C.amber}"/>
        <line x1="28" y1="74" x2="286" y2="74" stroke="${C.muted}" stroke-width="1.0" stroke-dasharray="2,3"/>
        <text x="162" y="54" font-size="9.3" font-weight="700" fill="${C.violet}" text-anchor="middle">Hạt mẹ m₀c² = 500 MeV</text>
        <path d="${gammaWave}" fill="none" stroke="${C.amber}" stroke-width="2"/>
        ${arrow(52, 74, 30, 74, 'A', 2.2)}
        <text x="32" y="96" font-size="9.3" font-weight="700" fill="${C.amber}">γ: p(γ)c = E(γ)</text>
        ${arrow(176, 74, 276, 74, 'B', 2.4)}
        <circle cx="228" cy="74" r="7.5" fill="rgba(2,132,199,0.26)" stroke="${C.blue}" stroke-width="1.8"/>
        <text x="194" y="96" font-size="9.3" font-weight="700" fill="${C.blue}">Hạt con: p₁c = E(γ)</text>
        <polygon points="${bx0},${by0} ${bx0 + wMass},${by0} ${bx0 + wMass},${(by0 - hMom).toFixed(1)}" fill="${matched ? 'rgba(5,150,105,0.15)' : 'rgba(2,132,199,0.10)'}" stroke="${matched ? C.green : C.blue}" stroke-width="2"/>
        <rect x="${bx0 + wMass - 9}" y="${by0 - 9}" width="9" height="9" fill="none" stroke="${C.fg}" stroke-width="1.2"/>
        <text x="${bx0 + wMass / 2}" y="${by0 + 15}" font-size="9.3" font-weight="700" fill="${C.blue}" text-anchor="middle">m₁c² = 300 MeV</text>
        <text x="${bx0 + wMass + 8}" y="${(by0 - hMom / 2 + 3).toFixed(1)}" font-size="9.3" font-weight="700" fill="${C.amber}">p₁c=${eg}</text>
        <text x="138" y="${(by0 - hMom * 0.55 - 12).toFixed(1)}" font-size="9.2" font-weight="700" fill="${matched ? C.green : C.violet}" text-anchor="end">√(300²+p₁²c²)=${e1Hypot.toFixed(0)}</text>`;
      svg += `<rect x="312" y="40" width="192" height="191" rx="8" fill="${C.card}" stroke="${C.border}"/>
        <text x="324" y="58" font-size="10.1" font-weight="700" fill="${C.fg}">Khớp Tam Giác Einstein</text>
        <text x="324" y="77" font-size="9.3" fill="${C.blue}">Ngân sách: 500 − E(γ) = ${e1Budget} MeV</text>
        <text x="324" y="94" font-size="9.3" font-weight="700" fill="${matched ? C.green : C.red}">${matched ? '★ KHỚP BẤT BIẾN (340 = 340)!' : `Lệch cạnh huyền: ${errMev > 0 ? '+' : ''}${errMev.toFixed(1)} MeV`}</text>`;
      if (st > 0) svg += `<text x="324" y="116" font-size="9.3" font-weight="700" fill="${C.amber}">① Động lượng: p₁c = p(γ)c = E(γ)</text>`;
      if (st > 1) svg += `<text x="324" y="135" font-size="9.3" font-weight="700" fill="${C.violet}">② (500 − E(γ))² = E(γ)² + 300²</text>`;
      if (st > 2) svg += `<text x="324" y="154" font-size="9.3" font-weight="700" fill="${C.green}">③ E(γ) = (500² − 300²) / 1000</text>`;
      if (st === 4) svg += ansBadge(324, 194, 168, 'E(γ) = 160 MeV (K₁ = 40)');
      const banners = [
        'Kéo thử E(γ) từ mức bẫy ngây thơ 200 MeV xuống dưới để tìm điểm làm cạnh huyền √(300² + E(γ)²) khớp khít 500 − E(γ)!',
        'Tại E(γ) = 200 MeV thì E₁ chỉ còn 300 MeV trong khi √(300² + 200²) = 360.6 MeV ⇒ Vi phạm bảo toàn năng lượng!',
        'Bình phương hai vế (m₀c² − E(γ))² = E(γ)² + (m₁c²)² giúp triệt tiêu E(γ)² chỉ trong một dòng đại số.',
        'Công thức tổng quát đẹp như mơ: E(γ) = [(m₀c²)² − (m₁c²)²] / (2·m₀c²) = (250000 − 90000) / 1000.',
        'Chốt đáp số: E(γ) = 160 MeV và hạt con mang E₁ = 340 MeV (động năng giật lùi K₁ = 40 MeV)!'
      ];
      const ro = st === 4
        ? `<b>Kết luận Bước 4:</b> Tam giác vuông tương đối tính <code>160 – 300 – 340 MeV</code> khóa chặt <code>E<sub>γ</sub> = 160 MeV</code> (hạt con mang động năng giật lùi <code>40 MeV</code>).`
        : `<b>Thử E<sub>γ</sub> = ${eg} MeV:</b> Năng lượng còn lại cho hạt con là <code>${e1Budget} MeV</code> trong khi hệ thức Einstein đòi hỏi <code>${e1Hypot.toFixed(1)} MeV</code>.`;
      return { svg, banner: banners[st], readout: ro };
    }
  });
  /* ========================================================================
     HƯỚNG DẪN TƯƠNG TÁC THANH TRƯỢT CHO 48 BIẾN THỂ CẤP 3 & 4 (ANTI-SPOILER)
     ======================================================================== */
  window.VARIANT_STAGE_CAPTIONS['301-2'].guide = 'Kéo thanh trượt tiến độ trượt xuống để quan sát vật nhỏ lao xuống rãnh cong sang phải đồng thời đẩy chiếc nêm tự do giật lùi sang trái theo định luật bảo toàn động lượng ngang.';
  window.VARIANT_STAGE_CAPTIONS['301-3'].guide = 'Kéo thanh trượt pha tương tác lò xo giữa hai xe trên ray nhẵn để bắt đúng thời điểm hai xe đạt cùng vận tốc khối tâm làm độ nén và thế năng đàn hồi đạt cực đại.';
  window.VARIANT_STAGE_CAPTIONS['301-4'].guide = 'Kéo thanh trượt góc văng dây <code>θ</code> của con lắc thử đạn treo dưới xe goòng tự do để tách bạch giai đoạn va chạm mềm tức thời với giai đoạn cả hệ cùng trôi ngang.';
  window.VARIANT_STAGE_CAPTIONS['302-2'].guide = 'Kéo thanh trượt tỉ số thể tích <code>x = V/V₀</code> dọc đoạn biến đổi thẳng giảm áp trên giản đồ <code>p–V</code> để tìm tiếp điểm nơi đoạn thẳng chạm đường hypebol đẳng nhiệt cao nhất.';
  window.VARIANT_STAGE_CAPTIONS['302-3'].guide = 'Kéo thanh trượt hoành độ thể tích <code>x = V/V₀</code> dọc đoạn thẳng <code>AB</code> trên mặt phẳng <code>p–V</code> để phát hiện điểm tới hạn đổi dấu truyền nhiệt từ miền thu nhiệt sang miền tỏa nhiệt.';
  window.VARIANT_STAGE_CAPTIONS['302-4'].guide = 'Kéo thanh trượt tăng nhiệt độ khí <code>T</code> dưới pít-tông gắn lò xo trong chân không để quan sát áp suất tăng tỉ lệ bậc nhất với thể tích dọc tia thẳng qua gốc tọa độ.';
  window.VARIANT_STAGE_CAPTIONS['303-2'].guide = 'Kéo thanh trượt thay đổi giá trị điện trở nhánh cầu giữa <code>R₅</code> để quan sát sự phân bố lại điện thế đối xứng tâm tại hai nút <code>M, N</code> và chiều dòng điện chạy qua cầu.';
  window.VARIANT_STAGE_CAPTIONS['303-3'].guide = 'Kéo thanh trượt trạng thái đóng khóa <code>K</code> giữa nhánh tụ điện và nhánh điện trở để theo dõi sự dịch chuyển điện tích vào đảo cô lập <code>M</code> khi thế nút bị ghim bởi cầu phân áp.';
  window.VARIANT_STAGE_CAPTIONS['303-4'].guide = 'Kéo thanh trượt thời gian chuẩn hóa <code>t/τ</code> sau khi gạt cầu dao đảo ngược cực nguồn để quan sát điện tích bản tụ đổi dấu từ <code>−CE</code> sang <code>+CE</code> và nhiệt lượng tích lũy trên điện trở.';
  window.VARIANT_STAGE_CAPTIONS['304-2'].guide = 'Kéo thanh trượt bước sóng ánh sáng đơn sắc <code>λ</code> trong thí nghiệm khe Young để quan sát khoảng vân giãn nở đồng bộ và định vị khoảng cách giữa vân sáng – vân tối nằm khác phía tâm.';
  window.VARIANT_STAGE_CAPTIONS['304-3'].guide = 'Kéo thanh trượt tăng bề dày <code>e</code> của bản thủy tinh mỏng đặt sau khe <code>S₁</code> để quan sát toàn bộ hệ vân giao thoa dịch chuyển về phía khe có bản mỏng do trễ quang lộ.';
  window.VARIANT_STAGE_CAPTIONS['304-4'].guide = 'Kéo thanh trượt dịch chuyển vạch dò tọa độ <code>x</code> trên màn giao thoa ánh sáng trắng để đếm số dải quang phổ cầu vồng bậc cao chồng lấn cho vân sáng trùng nhau tại một điểm.';
  window.VARIANT_STAGE_CAPTIONS['305-2'].guide = 'Kéo thanh trượt tăng dần biên độ dao động thử <code>A</code> của hệ đĩa lò xo thẳng đứng để quan sát mũi tên phản lực tiếp xúc ở vị trí biên trên giảm dần tới ngưỡng sắp tách rời.';
  window.VARIANT_STAGE_CAPTIONS['305-3'].guide = 'Kéo thanh trượt chọn bậc họa âm lẻ <code>(2k − 1)</code> trên sợi dây một đầu ngàm cố định – một đầu vòng nhẫn tự do để quan sát cấu trúc nút – bụng và khoảng cách tần số cộng hưởng.';
  window.VARIANT_STAGE_CAPTIONS['305-4'].guide = 'Kéo thanh trượt qua giai đoạn rơi tự do và va chạm mềm dính vào đĩa lò xo để quan sát vị trí cân bằng mới dịch xuống dưới tạo tam giác vuông pha xác định biên độ mới.';
  window.VARIANT_STAGE_CAPTIONS['306-2'].guide = 'Kéo thanh trượt chiều dài dây treo <code>L</code> về phía ngoại suy âm trên đồ thị hồi quy tuyến tính <code>T²(L)</code> để đọc bán kính quả cầu từ giao điểm cắt trục hoành mà không cần biết <code>g</code>.';
  window.VARIANT_STAGE_CAPTIONS['306-3'].guide = 'Kéo thanh trượt thay đổi số chu kỳ đếm gộp <code>N</code> khi bấm giây con lắc đơn để quan sát thanh sai số tỉ đối thời gian co nhỏ lại trong ngân sách truyền sai số <code>δg = δL + 2δT</code>.';
  window.VARIANT_STAGE_CAPTIONS['306-4'].guide = 'Kéo thanh trượt đếm từng chu kỳ chuẩn <code>n</code> của hệ hai con lắc đặt song song để quan sát độ lệch pha tích lũy dần tới khoảnh khắc hai dây treo trùng phùng cùng chiều trở lại.';
  window.VARIANT_STAGE_CAPTIONS['307-2'].guide = 'Kéo thanh trượt thay đổi góc ném <code>α</code> tại chân sườn đồi nghiêng để quan sát quỹ đạo parabol chạm đường bao parabol an toàn khi hướng ném đi theo tia phân giác tối ưu.';
  window.VARIANT_STAGE_CAPTIONS['307-3'].guide = 'Kéo thanh trượt hệ số tốc độ tại đáy vòng tròn thẳng đứng để kiểm tra lực căng dây ở đỉnh cao nhất và nghiệm lại hiệu số bất biến <code>T<sub>đáy</sub> − T<sub>đỉnh</sub> = 6mg</code>.';
  window.VARIANT_STAGE_CAPTIONS['307-4'].guide = 'Kéo thanh trượt gia tốc ngang <code>a</code> của toa tàu để quan sát vectơ trọng trường biểu kiến nghiêng về sau đẩy quả bóng khí heli nhẹ hơn không khí chúi nghiêng về phía trước.';
  window.VARIANT_STAGE_CAPTIONS['308-2'].guide = 'Kéo thanh trượt số vòng gia tốc <code>n</code> trong máy Cyclotron hai cực chữ D để quan sát bán kính quỹ đạo mở rộng theo <code>√n</code> và bậc thang động năng tăng thêm hai lần mỗi vòng.';
  window.VARIANT_STAGE_CAPTIONS['308-3'].guide = 'Kéo thanh trượt góc bắn <code>α</code> của electron hợp với đường sức từ trường để quan sát sự phân tách vận tốc thành chuyển động quay tròn vuông góc và bước trượt dọc trục xoắn đinh ốc 3D.';
  window.VARIANT_STAGE_CAPTIONS['308-4'].guide = 'Kéo thanh trượt cường độ dòng nuôi <code>I</code> chạy dọc bản bán dẫn Hall để quan sát sự tích tụ điện tích hai mép bên thiết lập điện trường ngang cân bằng với lực từ Lorentz.';
  window.VARIANT_STAGE_CAPTIONS['401-2'].guide = 'Kéo thanh trượt tiến trình chuyển pha trên sàn nhám để quan sát đường vận tốc khối tâm <code>v(t)</code> giảm xuống hội tụ với vận tốc dài vành <code>Rω(t)</code> tăng lên nhờ bảo toàn mô-men động lượng quanh điểm sàn.';
  window.VARIANT_STAGE_CAPTIONS['401-3'].guide = 'Kéo thanh trượt góc quỹ đạo <code>θ</code> từ cận điểm <code>P</code> ra viễn điểm <code>A</code> để quan sát bán kính vectơ tàu vũ trụ quét diện tích trên quỹ đạo chuyển tiếp elip Kepler.';
  window.VARIANT_STAGE_CAPTIONS['401-4'].guide = 'Kéo thanh trượt dịch chuyển vị trí điểm gõ xung kích <code>x = OP</code> dọc theo chiều dài thanh treo để tìm tâm va chạm làm mũi tên phản xung giật ngang tại ổ trục <code>O</code> triệt tiêu hoàn toàn.';
  window.VARIANT_STAGE_CAPTIONS['402-2'].guide = 'Kéo thanh trượt giảm thể tích nén <code>V</code> của khối khí đơn nguyên tử để so sánh đường cong nén đoạn nhiệt Poisson dốc vọt cao hơn hẳn đường nén đẳng nhiệt Boyle.';
  window.VARIANT_STAGE_CAPTIONS['402-3'].guide = 'Kéo thanh trượt pha dao động của pít-tông trong ống ngang Rüchardt để quan sát mũi tên lực hồi phục đàn hồi sinh bởi biến thiên áp suất đoạn nhiệt trong bình khí.';
  window.VARIANT_STAGE_CAPTIONS['402-4'].guide = 'Kéo thanh trượt tiến trình dao động tắt dần nhớt sau khi buông đột ngột gia trọng lên pít-tông để đối chiếu trạng thái dừng cuối theo Nguyên lý I với giới hạn thuận nghịch Poisson.';
  window.VARIANT_STAGE_CAPTIONS['403-2'].guide = 'Kéo thanh trượt thời gian kéo <code>t</code> của thanh dẫn trên hai ray từ khép mạch qua siêu tụ điện để thấy dòng nạp tụ tỉ lệ trực tiếp với gia tốc, tạo ra khối lượng quán tính điện từ hiệu dụng.';
  window.VARIANT_STAGE_CAPTIONS['403-3'].guide = 'Kéo thanh trượt thay đổi dung kháng <code>Z<sub>C</sub></code> trong mạch xoay chiều RLC để theo dõi giản đồ vectơ Fresnel quay tới cấu hình vuông pha đưa điện áp hiệu dụng trên tụ lên đỉnh cực đại.';
  window.VARIANT_STAGE_CAPTIONS['403-4'].guide = 'Kéo thanh trượt thời gian tương tác giữa hai thanh dẫn tự do trên ray từ nhẵn để quan sát cặp nội lực Ampère trực đối đưa hai thanh về vận tốc chung và tích lũy điện lượng.';
  window.VARIANT_STAGE_CAPTIONS['404-2'].guide = 'Kéo thanh trượt chuyển cấu hình thấu kính giữa hai vị trí liên hợp Bessel trên băng quang học để đối chiếu cặp ảnh thật phóng đại – thu nhỏ nghịch đảo và nghiệm lại bất biến trung bình nhân.';
  window.VARIANT_STAGE_CAPTIONS['404-3'].guide = 'Kéo thanh trượt điều chỉnh khoảng cách <code>a</code> giữa thấu kính hội tụ và thấu kính phân kỳ đồng trục để đạt cấu hình vô tiêu Galileo biến chùm laser rộng thành chùm song song thu hẹp.';
  window.VARIANT_STAGE_CAPTIONS['404-4'].guide = 'Kéo thanh trượt vị trí điểm sáng <code>d</code> tiến về phía thấu kính hội tụ để quan sát vectơ vận tốc dọc trục của ảnh thật phóng đại gấp bình phương số phóng đại ngang <code>k²</code>.';
  window.VARIANT_STAGE_CAPTIONS['405-2'].guide = 'Kéo thanh trượt chuyển đổi nhóm dãy vạch quan sát trên sơ đồ mức năng lượng lượng tử Bohr để kiểm đếm đầy đủ các chuyển mức phát xạ Lyman, Balmer và Paschen của đám khí Hydro.';
  window.VARIANT_STAGE_CAPTIONS['405-3'].guide = 'Kéo thanh trượt góc bay của hạt prôtôn trong phản ứng hạt nhân thu năng lượng Rutherford để quan sát tam giác động lượng khép kín vuông góc giữa hạt đạn <code>α</code>, prôtôn và hạt nhân <code>¹⁷O</code>.';
  window.VARIANT_STAGE_CAPTIONS['405-4'].guide = 'Kéo thanh trượt tăng góc tán xạ phôtôn <code>θ</code> tiến tới va chạm bật ngược <code>180°</code> để quan sát động năng êlectron giật lùi tương đối tính tiến sát vạch bờ Compton cực đại.';
  window.VARIANT_STAGE_CAPTIONS['406-2'].guide = 'Kéo thanh trượt hệ số nén bước sóng của sóng mao dẫn trên mặt thoáng chất lỏng để quan sát hiện tượng tán sắc dị thường: bước sóng càng ngắn thì tốc độ truyền pha càng lớn.';
  window.VARIANT_STAGE_CAPTIONS['406-3'].guide = 'Kéo thanh trượt di chuyển điểm đo dọc đường thẳng hồi quy trên mặt phẳng Log–Log <code>ln P – ln R</code> của đèn dây tóc Vonfram để trích xuất độ dốc thực nghiệm và số mũ nhiệt điện trở.';
  window.VARIANT_STAGE_CAPTIONS['406-4'].guide = 'Kéo thanh trượt thời điểm đo <code>t</code> trên đồ thị bán lôgarit <code>ln U(t)</code> khi siêu tụ hộp đen phóng điện qua vôn kế thực để xác định hằng số thời gian tắt dần từ hệ số góc âm.';
  window.VARIANT_STAGE_CAPTIONS['407-2'].guide = 'Kéo thanh trượt tăng số mắt xích chữ <code>Γ</code> hữu hạn <code>N</code> của mạng thang điện trở để quan sát điện trở tương đương đầu vào hội tụ cực nhanh về nghiệm bất biến tự đồng dạng vô hạn.';
  window.VARIANT_STAGE_CAPTIONS['407-3'].guide = 'Kéo thanh trượt chuyển qua 3 chế độ bơm dòng, hút dòng và chồng chất trên lưới ô vuông điện trở vô hạn để thấy đối xứng quay bậc 4 chia đúng một nửa dòng điện đi qua cạnh kề.';
  window.VARIANT_STAGE_CAPTIONS['407-4'].guide = 'Kéo thanh trượt thời điểm chuẩn hóa <code>t/τ</code> trong quá trình nạp tụ RC để theo dõi ba cột năng lượng của nguồn, tụ điện và nhiệt lượng Joule đạt tỉ lệ <code>4 : 1 : 3</code> khi dòng giảm một nửa.';
  window.VARIANT_STAGE_CAPTIONS['408-2'].guide = 'Kéo thanh trượt tăng tốc độ <code>u/c</code> của mỗi chùm proton bay ngược chiều trong ống gia tốc để quan sát đường cong cộng vận tốc tương đối tính Einstein uốn cong tiệm cận dưới ngưỡng <code>c</code>.';
  window.VARIANT_STAGE_CAPTIONS['408-3'].guide = 'Kéo thanh trượt góc tán xạ <code>θ</code> của chùm tia X va chạm với electron tự do để quan sát bó sóng tán xạ giãn bước sóng mạnh dần tới độ dịch cực đại <code>2λ<sub>C</sub></code> ở hướng bật ngược.';
  window.VARIANT_STAGE_CAPTIONS['408-4'].guide = 'Kéo thanh trượt thử giá trị năng lượng phôtôn gamma <code>E<sub>γ</sub></code> sau phân rã hạt mẹ đứng yên để kiểm tra sự khép kín tam giác vuông bất biến tứ xung lượng Minkowski của hạt con giật lùi.';
})();
