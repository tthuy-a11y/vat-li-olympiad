/* ==========================================================================
   UNIVERSAL 4-LEVEL STEM OLYMPIAD AGGREGATOR & VIRTUAL LAB DISPATCHER (V1.0)
   Supports Physics (vat-li), Chemistry (hoa-hoc), and Biology (sinh-hoc)
   across 4 Progressive Competency Levels:
     • Level 1 (C1): Lớp 6–7 (Nền tảng KHTN, Vanda, Kangaroo Science, IJSO Jr)
     • Level 2 (C2): Lớp 8–9 (HSG THCS, Tuyển sinh vào 10 Chuyên & IJSO Quốc tế)
     • Level 3 (C3): Lớp 10–11 (Chuyên THPT, Olympic 30/4, Duyên hải & Vòng Mở QT)
     • Level 4 (C4): Lớp 11–12 (HSG Quốc gia VPhO/VChO/VBO & IPhO/IChO/IBO)
   ========================================================================== */

window.SCIENCE_HELPERS = Object.assign({
  frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
  binom: (n, k) => `<span class="m-binom"><span class="m-binom-inner"><span>${n}</span><span>${k}</span></span></span>`,
  rxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`,
  eqRxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`,
  nuclide: (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`,
  vec: (s) => `<span class="m-vec">${s}</span>`
}, window.SCIENCE_HELPERS || {});

window.MATH_HELPERS = window.SCIENCE_HELPERS;

(function () {
  const cfg = window.SUBJECT_CONFIG || {};
  const levels = Array.isArray(cfg.levels) && cfg.levels.length ? cfg.levels : [1, 2, 3, 4];

  // Merge Encyclopedia & Deep 6-Pillar Pedagogy from per-level modules
  window.FORMULA_ENCYCLOPEDIA_V22 = Object.assign(
    {},
    window.FORMULA_ENCYCLOPEDIA_V22 || {},
    window.ENCYCLOPEDIA_LEVEL_1 || {},
    window.ENCYCLOPEDIA_LEVEL_2 || {},
    window.ENCYCLOPEDIA_LEVEL_3 || {},
    window.ENCYCLOPEDIA_LEVEL_4 || {}
  );

  window.DEEP_PEDAGOGY_V32 = Object.assign(
    {},
    window.DEEP_PEDAGOGY_V32 || {},
    window.DEEP_PEDAGOGY_LEVEL_1 || {},
    window.DEEP_PEDAGOGY_LEVEL_2 || {},
    window.DEEP_PEDAGOGY_LEVEL_3 || {},
    window.DEEP_PEDAGOGY_LEVEL_4 || {}
  );

  const raw = [].concat(
    window.COMPILED_LEVEL_1 || [],
    window.COMPILED_LEVEL_2 || [],
    window.COMPILED_LEVEL_3 || [],
    window.COMPILED_LEVEL_4 || []
  );

  const taxMap = window.CURRICULUM_TAXONOMY_V15 || {};
  const domainList = window.DOMAIN_CATALOG_V15 || [];
  const domainByKey = {};
  domainList.forEach(d => { domainByKey[d.key] = d; });

  const levelShortMap = cfg.levelShort || {
    1: 'Cấp 1 (L6–7)',
    2: 'Cấp 2 (L8–9 Chuyên)',
    3: 'Cấp 3 (L10–11)',
    4: 'Cấp 4 (QG & QT)'
  };
  const levelCodePrefix = cfg.levelCodePrefix || {
    1: 'C1',
    2: 'C2',
    3: 'C3',
    4: 'C4'
  };

  const normalized = raw.map(item => {
    const merged = Object.assign({}, item);
    if (!merged.grade && merged.level) merged.grade = merged.level;
    if (!merged.gradeLabel) merged.gradeLabel = levelShortMap[merged.grade] || `Cấp ${merged.grade}`;
    const tax = taxMap[merged.id] || {};
    const domKey = tax.domain || merged.domain || (domainList[0] ? domainList[0].key : 'core');
    const dMeta = domainByKey[domKey] || { key: domKey, order: 9, icon: '①', short: 'Chuyên đề', label: 'Chuyên đề Olympiad' };
    merged.domain = dMeta.key;
    merged.domainOrder = dMeta.order;
    merged.domainIcon = dMeta.icon;
    merged.domainShort = dMeta.short;
    merged.domainLabel = dMeta.label;
    merged.curriculumRank = typeof tax.rank === 'number'
      ? tax.rank
      : (typeof merged.curriculumRank === 'number' ? merged.curriculumRank : 50);
    merged.traditions = Array.isArray(tax.traditions) && tax.traditions.length
      ? tax.traditions.slice()
      : (Array.isArray(merged.traditions) && merged.traditions.length ? merged.traditions.slice() : ['vn', 'intl']);
    if (!merged.legacyCode) merged.legacyCode = merged.code || '';
    return merged;
  });

  normalized.sort((a, b) =>
    (a.grade - b.grade) ||
    (a.curriculumRank - b.curriculumRank) ||
    (a.domainOrder - b.domainOrder) ||
    (a.id - b.id)
  );

  const rankCounterByGrade = {};
  const examCounterByGrade = {};
  levels.forEach(lv => {
    rankCounterByGrade[lv] = 0;
    examCounterByGrade[lv] = 0;
  });

  normalized.forEach(p => {
    const g = p.grade;
    rankCounterByGrade[g] = (rankCounterByGrade[g] || 0) + 1;
    const exCnt = 1 + (p.exam2 ? 1 : 0) + (p.exam3 ? 1 : 0) + (p.exam4 ? 1 : 0);
    examCounterByGrade[g] = (examCounterByGrade[g] || 0) + exCnt;
    const pre = levelCodePrefix[g] || ('C' + g);
    const seqStr = String(rankCounterByGrade[g]).padStart(2, '0');
    p.code = `${pre} • CĐ ${seqStr}`;
    if (p.topic) {
      const cleanT = String(p.topic).replace(/^(?:Dạng|Chuyên\s*đề)\s*\d+\s*:\s*/i, '').trim();
      p.topic = `Chuyên đề ${seqStr}: ${cleanT}`;
    }
  });

  window.LEVEL_METADATA = window.LEVEL_METADATA || {};
  levels.forEach(g => {
    if (window.LEVEL_METADATA[g]) {
      const c = rankCounterByGrade[g] || 0;
      const e = examCounterByGrade[g] || 0;
      window.LEVEL_METADATA[g].title = `${window.LEVEL_METADATA[g].baseTitle} (${c} Chuyên Đề • ${e} Bài)`;
    }
  });

  window.PROBLEMS_DATA = normalized;

  // Universal Virtual Lab Visualizer Dispatcher (supports Exam 1 VIZ_REGISTRY & Exam 2..4 VARIANT_VIZ_REGISTRY)
  window.VIZ_CLEANUP = null;
  window.VIZ_ACTIVE_SET_STAGE = null;
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};

  window.mountVisualizer = function (vizId, mountEl, subExam, prob) {
    if (typeof window.VIZ_CLEANUP === 'function') {
      try { window.VIZ_CLEANUP(); } catch (_) {}
      window.VIZ_CLEANUP = null;
    }
    window.VIZ_ACTIVE_SET_STAGE = null;
    if (!mountEl) return;
    mountEl.innerHTML = '';

    const ex = subExam || 1;
    if (ex >= 2 && prob && window.VARIANT_VIZ_REGISTRY) {
      const vKey = prob.id + '-' + ex;
      const vFn = window.VARIANT_VIZ_REGISTRY[vKey];
      if (typeof vFn === 'function') {
        vFn(mountEl, prob, ex);
        return;
      }
    }
    const baseFn = window.VIZ_REGISTRY && window.VIZ_REGISTRY[vizId];
    if (typeof baseFn === 'function') {
      baseFn(mountEl, ex, prob);
    }
  };
})();
