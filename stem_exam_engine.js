/* ==========================================================================
   STEM OLYMPIAD MULTI-FORMAT EXAM STUDIO, PARAMETRIC DRILL & REVIEW NOTEBOOK
   Supports:
     • 8 Curated Exam Sets across 4 Levels (Timed Countdown & Open Practice)
     • 3 Authentic Question Types:
         1) 'short' — Quantitative calculation with SI unit & tolerance grading
         2) 'mcq'   — 4-Option experimental / graphical / conceptual analysis
         3) 'tf4'   — 4-Statement (a, b, c, d) True/False cluster (0.1/0.25/0.5/1.0)
     • 6-Domain Diagnostic Breakdown, A4 Printable Exam/Key, 1-Click SVG Lab Jump
     • Parametric Dynamic Numerical Drill & Personal Error/Review Notebook
   ========================================================================== */

(function () {
  const CFG = window.SUBJECT_CONFIG || {};
  const PREFIX = CFG.storagePrefix || 'stem_';
  const EXAM_HIST_KEY = PREFIX + 'exam_history_v1';
  const DRILL_STREAK_KEY = PREFIX + 'drill_streak_v1';

  const GEN = window.PARAMETRIC_DRILL_GENERATORS || {};
  const EXAM_SETS = window.EXAM_SETS_DATA || [];

  let vaultMode = 'exams'; // 'exams' | 'catalog' | 'review'
  let examLevelFilter = 'all';
  let activeExam = null;       // Exam set object currently open
  let examTimedMode = true;    // true = Timed Exam, false = Open Study Mode
  let examSubmitted = false;
  let examRemainingSec = 0;
  let examElapsedSec = 0;
  let examTimerHandle = null;
  let examUserAnswers = {};    // qIndex -> string (for 'short' / 'mcq') or {0:true/false,1:...,2:...,3:...} (for 'tf4')
  let examFlags = {};          // qIndex -> boolean
  let examRevealedQuestions = {}; // qIndex -> boolean (per-question check in Open Practice mode)
  let examReviewFilter = 'all'; // 'all' | 'missed' | 'flagged'
  let examLastReport = null;
  let examHistory = {};        // examId -> { bestPct, bestScore, maxScore, attempts, lastAt }

  // Parametric Drill State
  let drillOpen = false;
  let activeDrillInst = null;
  let drillHintShown = false;
  let drillSolShown = false;
  let drillStreak = 0;
  let rngSeed = Date.now() % 2147483647;

  try {
    examHistory = JSON.parse(localStorage.getItem(EXAM_HIST_KEY) || '{}') || {};
    drillStreak = parseInt(localStorage.getItem(DRILL_STREAK_KEY) || '0', 10) || 0;
  } catch (_) {}

  function saveExamHistory() {
    try { localStorage.setItem(EXAM_HIST_KEY, JSON.stringify(examHistory)); } catch (_) {}
  }

  function saveDrillStreak() {
    try { localStorage.setItem(DRILL_STREAK_KEY, String(drillStreak)); } catch (_) {}
  }

  function makeSeededRng() {
    rngSeed = (rngSeed * 48271 + 12345) % 2147483647;
    let s = rngSeed;
    return {
      next: () => {
        s = (s * 48271) % 2147483647;
        return (s - 1) / 2147483646;
      },
      int: (min, max) => {
        s = (s * 48271) % 2147483647;
        const r = (s - 1) / 2147483646;
        return min + Math.floor(r * (max - min + 1));
      },
      pick: (arr) => {
        s = (s * 48271) % 2147483647;
        const r = (s - 1) / 2147483646;
        return arr[Math.floor(r * arr.length)];
      }
    };
  }

  function levelLabelOf(lv) {
    const map = CFG.levelShort || {
      1: 'Cấp 1 (L6–7)',
      2: 'Cấp 2 (L8–9 Chuyên)',
      3: 'Cấp 3 (L10–11)',
      4: 'Cấp 4 (QG & QT)'
    };
    return map[lv] || `Cấp ${lv}`;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  // ==========================================================================
  // 1. PARAMETRIC DYNAMIC NUMERICAL DRILL (STUDIO DRAWER)
  // ==========================================================================
  function syncVizBanner() {
    const banner = document.getElementById('viz-param-sync-banner');
    if (banner) banner.classList.toggle('hidden', !drillOpen);
  }

  window.syncParametricDrillForProblem = function (probId) {
    const btn = document.getElementById('btn-param-drill');
    const drawer = document.getElementById('parametric-drill-drawer');
    const hasGen = Boolean(GEN[probId]);
    if (btn) btn.classList.toggle('hidden', !hasGen);
    if (!hasGen || (activeDrillInst && activeDrillInst.id !== probId)) {
      drillOpen = false;
      activeDrillInst = null;
      if (drawer) drawer.classList.add('hidden');
      syncVizBanner();
    }
  };

  function renderDrillDrawer() {
    const drawer = document.getElementById('parametric-drill-drawer');
    if (!drawer) return;
    if (!drillOpen || !activeDrillInst) {
      drawer.classList.add('hidden');
      syncVizBanner();
      return;
    }
    drawer.classList.remove('hidden');
    syncVizBanner();

    const unitBadge = activeDrillInst.unit
      ? `<span class="ans-unit-pill">${activeDrillInst.unit}</span>`
      : '';
    const unitCls = activeDrillInst.unit ? ' has-unit-pill' : '';

    drawer.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--border);">
        <div>
          <span class="badge badge-topic" style="margin-right:6px;">🎲 BIẾN SỐ THỰC NGHIỆM MỚI</span>
          <b style="font-size:13.6px;">${activeDrillInst.title || 'Phiếu Luyện Thay Số Tự Động'}</b>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span style="font-size:12px;font-weight:800;color:var(--primary);">Chuỗi đúng: ★ ${drillStreak}</span>
          <button type="button" class="btn-strip-action" onclick="rerollParametricDrill()">🎲 Đổi bộ số khác</button>
          <button type="button" class="btn-strip-action" onclick="toggleParametricDrill(false)">✕ Đóng</button>
        </div>
      </div>
      <div style="font-size:14.2px;line-height:1.62;margin-bottom:11px;">${activeDrillInst.statementHtml}</div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;">
        <div class="ans-input-wrap" style="flex:1 1 190px;">
          <input id="param-drill-input" type="text" class="ans-input${unitCls}" placeholder="Nhập kết quả tính được..." onkeydown="if(event.key==='Enter')checkParametricDrillAnswer()" />
          ${unitBadge}
        </div>
        <button type="button" class="btn btn-primary stepper-btn" onclick="checkParametricDrillAnswer()">✓ Chấm số mới</button>
        <button type="button" class="btn btn-amber stepper-btn" onclick="toggleParametricDrillHint()">💡 Gợi ý công thức</button>
        <button type="button" class="btn stepper-btn" onclick="revealParametricDrillSolution()">📖 Xem giải theo số này</button>
      </div>
      <div id="param-drill-feedback" class="feedback-msg hidden" style="margin-top:9px;"></div>
      <div id="param-drill-hint" class="${drillHintShown ? '' : 'hidden'}" style="margin-top:9px;padding:9px 12px;border-radius:9px;background:var(--amber-soft);font-size:13.2px;">
        <b>💡 Công thức &amp; Hướng tính:</b> ${activeDrillInst.hintHtml || ''}
      </div>
      <div id="param-drill-sol" class="${drillSolShown ? '' : 'hidden'}" style="margin-top:9px;padding:10px 13px;border-radius:9px;background:var(--card);border-left:3.5px solid var(--primary);font-size:13.4px;line-height:1.6;">
        <b>📖 Lời giải chi tiết từng bước với bộ tham số vừa sinh:</b>
        <div class="sol-steps-timeline" style="margin-top:8px;">${(window.OLYMPIAD_RUNTIME && typeof window.OLYMPIAD_RUNTIME.formatSolutionSteps === 'function') ? window.OLYMPIAD_RUNTIME.formatSolutionSteps(activeDrillInst.solutionHtml || '') : (activeDrillInst.solutionHtml || '')}</div>
      </div>
    `;
    if (window.OLYMPIAD_RUNTIME && typeof window.OLYMPIAD_RUNTIME.enhanceMath === 'function') {
      window.OLYMPIAD_RUNTIME.enhanceMath();
    }
  }

  window.toggleParametricDrill = function (forceState) {
    const rt = window.OLYMPIAD_RUNTIME;
    const pid = rt ? rt.getCurrentProblemId() : null;
    if (!pid || !GEN[pid]) return;
    drillOpen = typeof forceState === 'boolean' ? forceState : !drillOpen;
    if (drillOpen && (!activeDrillInst || activeDrillInst.id !== pid)) {
      activeDrillInst = Object.assign({ id: pid }, GEN[pid](makeSeededRng()));
      drillHintShown = false;
      drillSolShown = false;
    }
    renderDrillDrawer();
  };

  window.rerollParametricDrill = function () {
    const rt = window.OLYMPIAD_RUNTIME;
    const pid = rt ? rt.getCurrentProblemId() : (activeDrillInst && activeDrillInst.id);
    if (!pid || !GEN[pid]) return;
    drillOpen = true;
    activeDrillInst = Object.assign({ id: pid }, GEN[pid](makeSeededRng()));
    drillHintShown = false;
    drillSolShown = false;
    renderDrillDrawer();
  };

  window.toggleParametricDrillHint = function () {
    drillHintShown = !drillHintShown;
    const el = document.getElementById('param-drill-hint');
    if (el) el.classList.toggle('hidden', !drillHintShown);
  };

  window.revealParametricDrillSolution = function () {
    drillSolShown = true;
    const el = document.getElementById('param-drill-sol');
    if (el) el.classList.remove('hidden');
  };

  window.checkParametricDrillAnswer = function () {
    if (!activeDrillInst || !window.OLYMPIAD_RUNTIME) return;
    const inp = document.getElementById('param-drill-input');
    const fb = document.getElementById('param-drill-feedback');
    if (!inp || !fb) return;
    const res = window.OLYMPIAD_RUNTIME.gradeAnswer(
      inp.value,
      activeDrillInst.acceptedAnswers,
      activeDrillInst.tolerance,
      activeDrillInst.unit
    );
    fb.classList.remove('hidden');
    if (res.status === 'empty') {
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = 'Hãy nhập kết quả trước khi bấm Chấm số mới.';
      return;
    }
    if (res.status === 'correct') {
      if (!drillSolShown) {
        drillStreak++;
        saveDrillStreak();
      }
      drillSolShown = true;
      window.OLYMPIAD_RUNTIME.playSuccessChime();
      renderDrillDrawer();
      const fbAfter = document.getElementById('param-drill-feedback');
      if (fbAfter) {
        fbAfter.classList.remove('hidden');
        fbAfter.style.background = 'var(--primary-soft)';
        fbAfter.style.color = 'var(--primary)';
        fbAfter.innerHTML = `<span>★ <b>Chính xác (${activeDrillInst.answerDisplay}${activeDrillInst.unit ? ' ' + activeDrillInst.unit : ''})!</b> Bạn đã làm chủ hoàn toàn quy luật biến số thực nghiệm.</span><button type="button" class="btn btn-primary stepper-btn" onclick="rerollParametricDrill()">🎲 Thử bộ số mới tiếp →</button>`;
      }
      return;
    }
    drillStreak = 0;
    saveDrillStreak();
    fb.style.background = 'var(--rose-soft)';
    fb.style.color = 'var(--rose)';
    fb.textContent = 'Chưa khớp kết quả — hãy kiểm tra lại đơn vị, làm tròn hoặc bấm Gợi ý công thức!';
  };

  // ==========================================================================
  // 2. MULTI-FORMAT EXAM STUDIO (WINDOW 3: 8 CURATED EXAM SETS ACROSS 4 LEVELS)
  // ==========================================================================
  window.switchVaultMode = function (mode) {
    vaultMode = (mode === 'catalog' || mode === 'review') ? mode : 'exams';
    const exP = document.getElementById('exam-sets-panel');
    const catP = document.getElementById('catalog-panel');
    const revP = document.getElementById('review-notebook-panel');
    const spoilerBtn = document.getElementById('btn-toggle-cat-answers');
    if (exP) exP.classList.toggle('hidden', vaultMode !== 'exams');
    if (catP) catP.classList.toggle('hidden', vaultMode !== 'catalog');
    if (revP) revP.classList.toggle('hidden', vaultMode !== 'review');
    if (spoilerBtn) spoilerBtn.classList.toggle('hidden', vaultMode !== 'catalog');
    document.querySelectorAll('[data-vmode]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-vmode') === vaultMode);
    });
    window.syncVaultExtendedPanels();
  };

  window.setExamLevelFilter = function (lv) {
    examLevelFilter = String(lv || 'all');
    renderExamStudioPanel();
  };

  window.startCuratedExamSet = function (examId, timed) {
    const found = EXAM_SETS.find(e => e.id === examId);
    if (!found) return;
    stopExamTimer();
    activeExam = found;
    examTimedMode = Boolean(timed);
    examSubmitted = false;
    examUserAnswers = {};
    examFlags = {};
    examRevealedQuestions = {};
    examReviewFilter = 'all';
    examLastReport = null;
    examElapsedSec = 0;
    examRemainingSec = (found.durationMinutes || 60) * 60;

    if (examTimedMode) {
      examTimerHandle = setInterval(() => {
        if (examSubmitted) {
          stopExamTimer();
          return;
        }
        examElapsedSec++;
        examRemainingSec = Math.max(0, examRemainingSec - 1);
        const tEl = document.getElementById('exam-live-timer');
        if (tEl) tEl.textContent = '⏱ ' + formatMMSS(examRemainingSec);
        if (examRemainingSec <= 0) {
          stopExamTimer();
          window.submitActiveExamSet();
        }
      }, 1000);
    }
    renderExamStudioPanel();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.exitActiveExamSet = function () {
    stopExamTimer();
    activeExam = null;
    examSubmitted = false;
    renderExamStudioPanel();
  };

  window.onExamShortInput = function (qIdx, val) {
    if (examSubmitted) return;
    examUserAnswers[qIdx] = val;
    syncExamNavPill(qIdx);
  };

  window.selectExamMcqOption = function (qIdx, optKey) {
    if (examSubmitted) return;
    examUserAnswers[qIdx] = optKey;
    renderExamStudioPanel();
  };

  window.selectExamTf4Choice = function (qIdx, subIdx, boolVal) {
    if (examSubmitted) return;
    if (!examUserAnswers[qIdx] || typeof examUserAnswers[qIdx] !== 'object') {
      examUserAnswers[qIdx] = {};
    }
    examUserAnswers[qIdx][subIdx] = Boolean(boolVal);
    renderExamStudioPanel();
  };

  window.toggleExamQuestionFlag = function (qIdx) {
    examFlags[qIdx] = !examFlags[qIdx];
    renderExamStudioPanel();
  };

  window.toggleOpenExamQuestionSolution = function (qIdx) {
    if (examTimedMode || examSubmitted) return;
    examRevealedQuestions[qIdx] = !examRevealedQuestions[qIdx];
    renderExamStudioPanel();
  };

  window.setExamReviewFilter = function (f) {
    examReviewFilter = f || 'all';
    renderExamStudioPanel();
  };

  window.scrollToExamQuestion = function (qIdx) {
    if (examSubmitted && examReviewFilter !== 'all') {
      examReviewFilter = 'all';
      renderExamStudioPanel();
    }
    const el = document.getElementById('exam-qcard-' + qIdx);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  function isQuestionAnswered(q, ans) {
    if (!q) return false;
    if (q.type === 'tf4') {
      return ans && typeof ans === 'object' && [0, 1, 2, 3].some(i => typeof ans[i] === 'boolean');
    }
    return Boolean(ans && String(ans).trim());
  }

  function syncExamNavPill(qIdx) {
    if (!activeExam) return;
    const pill = document.getElementById('exam-qpill-' + qIdx);
    const q = activeExam.questions[qIdx];
    if (pill && q) {
      pill.classList.toggle('answered', isQuestionAnswered(q, examUserAnswers[qIdx]));
    }
    const cntEl = document.getElementById('exam-answered-counter');
    if (cntEl) {
      const done = activeExam.questions.filter((qq, idx) => isQuestionAnswered(qq, examUserAnswers[idx])).length;
      cntEl.textContent = `Đã làm ${done}/${activeExam.questions.length} câu`;
    }
  }

  function gradeSingleExamQuestion(q, ans) {
    const maxPts = typeof q.points === 'number' ? q.points : 1.0;
    const rt = window.OLYMPIAD_RUNTIME;

    if (q.type === 'mcq') {
      const picked = String(ans || '').trim().toUpperCase();
      const right = String(q.correctOption || 'A').trim().toUpperCase();
      const ok = picked === right;
      return { status: ok ? 'correct' : 'wrong', earned: ok ? maxPts : 0, maxPts, detail: ok ? `Chọn đúng ${right}` : `Đáp án đúng: ${right}` };
    }

    if (q.type === 'tf4') {
      const userObj = (ans && typeof ans === 'object') ? ans : {};
      const stmts = Array.isArray(q.statements) ? q.statements : [];
      let hitCount = 0;
      const subResults = stmts.map((st, idx) => {
        const uVal = userObj[idx];
        const ok = typeof uVal === 'boolean' && uVal === Boolean(st.isTrue);
        if (ok) hitCount++;
        return ok;
      });
      // Official GDPT 2018 & Olympiad progressive scale: 1->10%, 2->25%, 3->50%, 4->100%
      const ratioMap = [0, 0.10, 0.25, 0.50, 1.00];
      const earned = +(maxPts * (ratioMap[hitCount] || 0)).toFixed(2);
      const status = hitCount === 4 ? 'correct' : (hitCount > 0 ? 'partial' : 'wrong');
      return { status, earned, maxPts, hitCount, subResults, detail: `Đúng ${hitCount}/4 mệnh đề (${earned}/${maxPts} đ)` };
    }

    // Default: 'short' quantitative calculation
    const res = rt
      ? rt.gradeAnswer(ans || '', q.acceptedAnswers || [], q.tolerance, q.unit)
      : { status: 'wrong' };
    const ok = res.status === 'correct';
    const primaryAns = (q.acceptedAnswers && q.acceptedAnswers[0]) || '';
    return {
      status: ok ? 'correct' : 'wrong',
      earned: ok ? maxPts : 0,
      maxPts,
      detail: ok
        ? `Chính xác (${primaryAns}${q.unit ? ' ' + q.unit : ''})`
        : `Đáp số chuẩn: ${primaryAns}${q.unit ? ' ' + q.unit : ''}`
    };
  }

  window.submitActiveExamSet = function () {
    if (!activeExam || examSubmitted) return;
    stopExamTimer();
    examSubmitted = true;

    const rt = window.OLYMPIAD_RUNTIME;
    const domains = window.DOMAIN_CATALOG_V15 || [];
    const byDomain = {};
    domains.forEach(d => { byDomain[d.key] = { label: d.icon + ' ' + d.short, earned: 0, max: 0 }; });

    let totalEarned = 0;
    let totalMax = 0;
    const qReports = activeExam.questions.map((q, idx) => {
      const rep = gradeSingleExamQuestion(q, examUserAnswers[idx]);
      totalEarned += rep.earned;
      totalMax += rep.maxPts;
      const dKey = q.domain || (domains[0] && domains[0].key) || 'core';
      if (!byDomain[dKey]) byDomain[dKey] = { label: dKey, earned: 0, max: 0 };
      byDomain[dKey].earned += rep.earned;
      byDomain[dKey].max += rep.maxPts;

      if (rt && q.topicId) {
        const exKey = q.topicId + '-' + (q.subExam || 1);
        rt.recordExamOutcome(exKey, rep.status === 'correct');
      }
      return rep;
    });

    const pct = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;
    const scaled10 = totalMax > 0 ? ((totalEarned / totalMax) * 10).toFixed(2) : '0.00';

    const prev = examHistory[activeExam.id] || { bestPct: 0, attempts: 0 };
    examHistory[activeExam.id] = {
      bestPct: Math.max(prev.bestPct || 0, pct),
      bestScaled10: Math.max(parseFloat(prev.bestScaled10 || '0'), parseFloat(scaled10)).toFixed(2),
      attempts: (prev.attempts || 0) + 1,
      lastAt: new Date().toISOString()
    };
    saveExamHistory();

    examLastReport = {
      totalEarned: +totalEarned.toFixed(2),
      totalMax: +totalMax.toFixed(2),
      pct,
      scaled10,
      qReports,
      byDomain
    };

    if (rt && pct >= 70) rt.playSuccessChime();
    renderExamStudioPanel();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.openLinkedVirtualLabFromExam = function (topicId, subExamNum, openSolution) {
    const rt = window.OLYMPIAD_RUNTIME;
    if (!rt) return;
    if (openSolution) {
      rt.openExamWithFullSolution(topicId, subExamNum || 1);
    } else {
      rt.openExamCleanPractice(topicId, subExamNum || 1);
    }
  };

  window.printCuratedExamPacket = function (examId, withAnswers) {
    const ex = EXAM_SETS.find(e => e.id === examId) || activeExam;
    if (!ex) return;
    const titleBrand = CFG.brandTitle || 'STEM Olympiad Studio';

    const qHtml = ex.questions.map((q, i) => {
      const num = i + 1;
      const typeLbl = q.type === 'mcq'
        ? 'Trắc nghiệm 4 phương án'
        : (q.type === 'tf4' ? 'Đúng / Sai 4 mệnh đề (a, b, c, d)' : `Trả lời ngắn${q.unit ? ' (' + q.unit + ')' : ''}`);
      let bodyExtra = '';
      if (q.svgHtml) {
        bodyExtra += `<div style="margin:8px 0;text-align:center;">${q.svgHtml}</div>`;
      }
      if (q.type === 'mcq' && Array.isArray(q.options)) {
        bodyExtra += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">` +
          q.options.map(o => `<div style="padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;"><b>${o.key}.</b> ${o.html}</div>`).join('') +
          `</div>`;
      } else if (q.type === 'tf4' && Array.isArray(q.statements)) {
        const letters = ['a', 'b', 'c', 'd'];
        bodyExtra += `<div style="margin-top:8px;">` +
          q.statements.map((st, si) => `<div style="padding:4px 8px;border-bottom:1px dashed #cbd5e1;"><b>${letters[si]})</b> ${st.html} <span style="float:right;color:#64748b;">[ Đúng / Sai ]</span></div>`).join('') +
          `</div>`;
      } else if (!withAnswers) {
        bodyExtra += `<div style="margin-top:8px;padding:6px 10px;border:1px dashed #94a3b8;border-radius:6px;color:#475569;">Đáp số của học sinh: ........................................... ${q.unit ? '(' + q.unit + ')' : ''}</div>`;
      }

      let ansBlock = '';
      if (withAnswers) {
        let keyLine = '';
        if (q.type === 'mcq') keyLine = `Phương án đúng: <b>${q.correctOption}</b>`;
        else if (q.type === 'tf4') {
          const letters = ['a', 'b', 'c', 'd'];
          keyLine = 'Đáp án 4 ý: ' + (q.statements || []).map((st, si) => `<b>${letters[si]}) ${st.isTrue ? 'Đúng' : 'Sai'}</b>`).join(' · ');
        } else {
          keyLine = `Đáp số chuẩn: <b>${(q.acceptedAnswers || [])[0] || ''}${q.unit ? ' ' + q.unit : ''}</b>`;
        }
        ansBlock = `
          <div style="margin-top:8px;padding:8px 11px;background:#ecfdf5;border-left:3.5px solid #059669;border-radius:6px;">
            <div>🎯 ${keyLine}</div>
            <div style="margin-top:4px;font-size:13px;">${q.explanationHtml || ''}</div>
          </div>
        `;
      }

      return `
        <div style="margin-bottom:14px;padding:11px 14px;border:1px solid #cbd5e1;border-radius:9px;page-break-inside:avoid;">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;color:#0369a1;font-weight:800;margin-bottom:5px;">
            <span>CÂU ${num} (${q.points || 1} điểm) — ${typeLbl}</span>
            <span>${q.sourceTag || ex.sourceBadge || ''}</span>
          </div>
          <div>${q.promptHtml}</div>
          ${bodyExtra}
          ${ansBlock}
        </div>
      `;
    }).join('');

    const doc = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/>
      <title>${ex.title}</title>
      <style>
        body{font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#0f172a;max-width:850px;margin:18px auto;padding:0 16px;line-height:1.58;font-size:13.8px;}
        .head{border-bottom:2.5px solid #0284c7;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;}
        h1{font-size:18.5px;margin:3px 0;}
        .m-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:0.9em;padding:0 2px;}
        .m-frac .num{border-bottom:1px solid currentColor;padding:0 2px;}
        .math-block{margin:7px 0;padding:7px 11px;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;font-weight:700;text-align:center;}
        ul,ol{margin:5px 0;padding-left:19px;}
        li{margin:3px 0;}
        code{font-family:Consolas,monospace;background:#f1f5f9;padding:1px 4px;border-radius:4px;}
      <` + `/style><` + `/head><body>
      <div class="head">
        <div>
          <div style="font-size:11.5px;font-weight:800;color:#0284c7;text-transform:uppercase;">${titleBrand} • ${levelLabelOf(ex.level)} • ${ex.sourceBadge || ''}</div>
          <h1>${ex.title}</h1>
          <div style="font-size:12.5px;color:#475569;">Thời gian làm bài: ${ex.durationMinutes} phút • Số câu: ${ex.questions.length} câu</div>
        </div>
        <div style="font-size:12px;font-weight:800;color:#059669;">${withAnswers ? 'ĐỀ & HƯỚNG DẪN CHẤM' : 'ĐỀ THI CHÍNH THỨC'}</div>
      </div>
      ${qHtml}
      <script>window.onload=function(){setTimeout(function(){window.print();},250);};<` + `/script>
      <` + `/body><` + `/html>`;

    const w = window.open('', '_blank');
    if (w && w.document) {
      w.document.open();
      w.document.write(doc);
      w.document.close();
    }
  };

  function renderExamCardsList() {
    const levels = Array.isArray(CFG.levels) ? CFG.levels : [1, 2, 3, 4];
    const filtered = EXAM_SETS.filter(e => examLevelFilter === 'all' || String(e.level) === examLevelFilter);

    const filterBtns = [{ k: 'all', lbl: `Tất cả (${EXAM_SETS.length} Bộ đề)` }]
      .concat(levels.map(lv => ({
        k: String(lv),
        lbl: `${levelLabelOf(lv)} (${EXAM_SETS.filter(e => e.level === lv).length})`
      })))
      .map(o => `<button type="button" class="mini-gpill ${examLevelFilter === o.k ? 'active' : ''}" onclick="setExamLevelFilter('${o.k}')">${o.lbl}</button>`)
      .join('');

    const cardsHtml = filtered.map(ex => {
      const hist = examHistory[ex.id];
      const nShort = ex.questions.filter(q => !q.type || q.type === 'short').length;
      const nMcq = ex.questions.filter(q => q.type === 'mcq').length;
      const nTf4 = ex.questions.filter(q => q.type === 'tf4').length;
      const bestBadge = hist
        ? `<span class="exam-best-pill">★ Cao nhất: ${hist.bestScaled10}/10 (${hist.bestPct}%)</span>`
        : `<span class="exam-spec-tag">Chưa thi</span>`;

      return `
        <article class="exam-set-card">
          <div>
            <div class="exam-set-top">
              <span class="exam-lvl-pill">${levelLabelOf(ex.level)} • ${ex.sourceBadge || 'Tuyển chọn'}</span>
              ${bestBadge}
            </div>
            <h4 class="exam-set-title">${ex.title}</h4>
            <div class="exam-set-desc">${ex.description || ex.subtitle || ''}</div>
            <div class="exam-set-specs">
              <span class="exam-spec-tag">⏱ ${ex.durationMinutes} phút</span>
              <span class="exam-spec-tag">📝 ${ex.questions.length} câu</span>
              ${nShort > 0 ? `<span class="exam-spec-tag">🧮 ${nShort} Tự luận ngắn</span>` : ''}
              ${nMcq > 0 ? `<span class="exam-spec-tag">🔘 ${nMcq} Trắc nghiệm</span>` : ''}
              ${nTf4 > 0 ? `<span class="exam-spec-tag">✓✗ ${nTf4} Đúng/Sai 4 ý</span>` : ''}
            </div>
          </div>
          <div class="exam-set-actions">
            <button type="button" class="btn btn-primary stepper-btn" onclick="startCuratedExamSet('${ex.id}', true)">⏱ Thi bấm giờ</button>
            <button type="button" class="btn btn-amber stepper-btn" onclick="startCuratedExamSet('${ex.id}', false)">📖 Luyện đề mở</button>
            <button type="button" class="btn stepper-btn" onclick="printCuratedExamPacket('${ex.id}', false)" title="In Phiếu Đề A4">🖨️ Đề A4</button>
            <button type="button" class="btn stepper-btn" onclick="printCuratedExamPacket('${ex.id}', true)" title="In Đề kèm Đáp án chi tiết A4">🖨️ Đáp án</button>
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="exam-sets-toolbar">
        <div>
          <h3 class="vault-main-title">Phòng Luyện Bộ Đề Thi Tuyển Chọn Đa Cấp Độ (${EXAM_SETS.length} Bộ Đề Hoàn Chỉnh)</h3>
          <div class="vault-sub-note">Đầy đủ 3 định dạng câu hỏi thực chiến (Tính toán định lượng kèm đơn vị SI • Trắc nghiệm phân tích thực nghiệm/đồ thị • Đúng/Sai 4 mệnh đề a–b–c–d). Mỗi câu sau khi nộp đều gắn liên kết mở thẳng <b>Phòng Thí Nghiệm Ảo SVG 5 Bước</b> tương ứng.</div>
        </div>
        <div class="mini-grade-pills">${filterBtns}</div>
      </div>
      <div class="exam-sets-grid">${cardsHtml}</div>
    `;
  }

  function renderActiveExamRunner() {
    const ex = activeExam;
    const doneCnt = ex.questions.filter((q, idx) => isQuestionAnswered(q, examUserAnswers[idx])).length;

    const navPills = ex.questions.map((q, idx) => {
      let cls = 'exam-qnav-pill';
      if (examSubmitted && examLastReport) {
        const st = examLastReport.qReports[idx].status;
        cls += st === 'correct' ? ' graded-ok' : ' graded-miss';
      } else if (isQuestionAnswered(q, examUserAnswers[idx])) {
        cls += ' answered';
      }
      if (examFlags[idx]) cls += ' flagged';
      return `<button type="button" id="exam-qpill-${idx}" class="${cls}" onclick="scrollToExamQuestion(${idx})">${idx + 1}${examFlags[idx] ? '⚑' : ''}</button>`;
    }).join('');

    let resultBannerHtml = '';
    if (examSubmitted && examLastReport) {
      const r = examLastReport;
      const domBars = Object.keys(r.byDomain).map(dk => {
        const d = r.byDomain[dk];
        if (d.max <= 0) return '';
        const dpct = Math.round((d.earned / d.max) * 100);
        return `
          <div style="padding:7px 10px;border-radius:9px;background:var(--card);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:4px;">
              <span>${d.label}</span>
              <span>${d.earned.toFixed(2)}/${d.max.toFixed(2)} đ (${dpct}%)</span>
            </div>
            <div class="mastery-bar-track"><div class="mastery-bar-fill" style="width:${dpct}%"></div></div>
          </div>
        `;
      }).filter(Boolean).join('');

      const missedCnt = r.qReports.filter(qr => qr.status !== 'correct').length;
      const flaggedCnt = ex.questions.filter((_, qi) => Boolean(examFlags[qi])).length;
      resultBannerHtml = `
        <div class="exam-score-hero">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-size:12px;font-weight:850;color:var(--primary);text-transform:uppercase;">KẾT QUẢ CHẤM BÀI &amp; PHÂN TÍCH NĂNG LỰC</div>
              <div style="font-size:21px;font-weight:900;margin-top:2px;">Điểm quy đổi: <span style="color:var(--primary);">${r.scaled10} / 10.0</span> <span style="font-size:14px;color:var(--muted);">(${r.totalEarned} / ${r.totalMax} điểm gốc • ${r.pct}%)</span></div>
            </div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary stepper-btn" onclick="startCuratedExamSet('${ex.id}', ${examTimedMode})">↺ Thi lại đề này</button>
              <button type="button" class="btn stepper-btn" onclick="printCuratedExamPacket('${ex.id}', true)">🖨️ In Đề + Đáp án A4</button>
              <button type="button" class="btn stepper-btn" onclick="exitActiveExamSet()">← Danh sách ${EXAM_SETS.length} Bộ đề</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:12px;">${domBars}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:11px;padding-top:10px;border-top:1px dashed var(--border-bright);">
            <span style="font-size:12px;font-weight:850;color:var(--muted);">Lọc nhanh câu hỏi sau khi chấm:</span>
            <button type="button" class="mini-gpill ${examReviewFilter === 'all' ? 'active' : ''}" onclick="setExamReviewFilter('all')">Tất cả (${ex.questions.length})</button>
            <button type="button" class="mini-gpill ${examReviewFilter === 'missed' ? 'active' : ''}" onclick="setExamReviewFilter('missed')">✗ Chưa trọn điểm (${missedCnt})</button>
            <button type="button" class="mini-gpill ${examReviewFilter === 'flagged' ? 'active' : ''}" onclick="setExamReviewFilter('flagged')">⚑ Đã đánh dấu (${flaggedCnt})</button>
          </div>
        </div>
      `;
    }

    const fmtSteps = (h) => (window.OLYMPIAD_RUNTIME && typeof window.OLYMPIAD_RUNTIME.formatSolutionSteps === 'function')
      ? window.OLYMPIAD_RUNTIME.formatSolutionSteps(h || '')
      : (h || '');

    const questionsHtml = ex.questions.map((q, idx) => {
      if (examSubmitted && examLastReport) {
        if (examReviewFilter === 'missed' && examLastReport.qReports[idx].status === 'correct') return '';
        if (examReviewFilter === 'flagged' && !examFlags[idx]) return '';
      }
      const isQRevealed = examSubmitted || (!examTimedMode && Boolean(examRevealedQuestions[idx]));
      const qRep = (examSubmitted && examLastReport)
        ? examLastReport.qReports[idx]
        : (isQRevealed ? gradeSingleExamQuestion(q, examUserAnswers[idx]) : null);
      const cardStateCls = qRep
        ? (qRep.status === 'correct' ? ' q-correct' : (qRep.status === 'partial' ? ' q-partial' : ' q-wrong'))
        : '';
      const typeName = q.type === 'mcq'
        ? '🔘 Trắc nghiệm 4 lựa chọn'
        : (q.type === 'tf4' ? '✓✗ Đúng / Sai 4 mệnh đề (a–b–c–d)' : '🧮 Tính toán trả lời ngắn');

      let interactionHtml = '';
      if (q.type === 'mcq') {
        const curPick = String(examUserAnswers[idx] || '').toUpperCase();
        const rightOpt = String(q.correctOption || 'A').toUpperCase();
        interactionHtml = `
          <div class="exam-mcq-grid">
            ${(q.options || []).map(opt => {
              const okKey = String(opt.key || '').toUpperCase();
              let oCls = 'exam-mcq-opt';
              if (isQRevealed) {
                if (okKey === rightOpt) oCls += ' opt-right';
                else if (curPick === okKey) oCls += ' opt-wrong';
              } else if (curPick === okKey) {
                oCls += ' selected';
              }
              return `
                <button type="button" class="${oCls}" onclick="selectExamMcqOption(${idx}, '${okKey}')">
                  <span class="exam-mcq-letter">${okKey}</span>
                  <span>${opt.html}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else if (q.type === 'tf4') {
        const letters = ['a', 'b', 'c', 'd'];
        const uMap = (examUserAnswers[idx] && typeof examUserAnswers[idx] === 'object') ? examUserAnswers[idx] : {};
        interactionHtml = `
          <div class="exam-tf4-wrap">
            ${(q.statements || []).map((st, sIdx) => {
              const uVal = uMap[sIdx];
              const verdictBadge = isQRevealed
                ? `<span style="font-size:11.6px;font-weight:850;color:${uVal === Boolean(st.isTrue) ? 'var(--primary)' : 'var(--rose)'};">${st.isTrue ? 'Đáp án: ĐÚNG' : 'Đáp án: SAI'} ${uVal === Boolean(st.isTrue) ? '✓' : '✗'}</span>`
                : '';
              return `
                <div class="exam-tf4-row">
                  <div class="exam-tf4-stmt"><b>${letters[sIdx]})</b> ${st.html}</div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${verdictBadge}
                    <div class="exam-tf4-btns">
                      <button type="button" class="exam-tf4-btn ${uVal === true ? 'active-true' : ''}" onclick="selectExamTf4Choice(${idx}, ${sIdx}, true)">Đúng</button>
                      <button type="button" class="exam-tf4-btn ${uVal === false ? 'active-false' : ''}" onclick="selectExamTf4Choice(${idx}, ${sIdx}, false)">Sai</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        const val = String(examUserAnswers[idx] || '').replace(/"/g, '&quot;');
        const unitPill = q.unit ? `<span class="ans-unit-pill">${q.unit}</span>` : '';
        const unitCls = q.unit ? ' has-unit-pill' : '';
        interactionHtml = `
          <div style="margin-top:10px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <div class="ans-input-wrap" style="min-width:240px;max-width:340px;flex:1;">
              <input type="text" class="ans-input${unitCls}" value="${val}" ${examSubmitted ? 'readonly' : ''} placeholder="${q.placeholder || 'Nhập kết quả số...'}" oninput="onExamShortInput(${idx}, this.value)" />
              ${unitPill}
            </div>
            ${q.unit ? `<span style="font-size:12px;color:var(--muted);">Đơn vị tính: <b>${q.unit}</b> (chỉ cần nhập số)</span>` : ''}
          </div>
        `;
      }

      const openModeQuickCheckBar = (!examTimedMode && !examSubmitted)
        ? `
          <div style="margin-top:9px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn ${isQRevealed ? '' : 'btn-amber'} stepper-btn" onclick="toggleOpenExamQuestionSolution(${idx})">
              ${isQRevealed ? '▴ Ẩn lời giải chi tiết câu này' : '📖 Chấm thử &amp; Xem lời giải chi tiết từng bước'}
            </button>
          </div>
        `
        : '';

      const explainBlock = (isQRevealed && qRep)
        ? `
          <div class="exam-q-explain">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <b style="color:${qRep.status === 'correct' ? 'var(--primary)' : (qRep.status === 'partial' ? 'var(--amber)' : 'var(--rose)')};">
                ${qRep.status === 'correct' ? '✓ ' : (qRep.status === 'partial' ? '◐ ' : '✗ ')}${qRep.detail}
              </b>
              ${q.topicId ? `
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary stepper-btn" onclick="openLinkedVirtualLabFromExam(${q.topicId}, ${q.subExam || 1}, true)">🔬 Mở Mô Hình SVG &amp; Hồ Sơ 6 Mục →</button>
                </div>
              ` : ''}
            </div>
            <div class="sol-steps-timeline">${fmtSteps(q.explanationHtml || '')}</div>
          </div>
        `
        : '';

      return `
        <div id="exam-qcard-${idx}" class="exam-q-card${cardStateCls}">
          <div class="exam-q-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="exam-q-num">CÂU ${idx + 1} / ${ex.questions.length}</span>
              <span class="exam-q-type-tag">${typeName} • ${q.points || 1} điểm</span>
              ${q.sourceTag ? `<span class="exam-q-type-tag">${q.sourceTag}</span>` : ''}
            </div>
            <button type="button" class="btn-strip-action" onclick="toggleExamQuestionFlag(${idx})">${examFlags[idx] ? '⚑ Đã đánh dấu' : '⚐ Đánh dấu xem lại'}</button>
          </div>
          <div style="font-size:14.5px;line-height:1.64;">${q.promptHtml}</div>
          ${q.svgHtml ? `<div class="viz-svg-wrap" style="margin-top:10px;max-width:520px;">${q.svgHtml}</div>` : ''}
          ${interactionHtml}
          ${openModeQuickCheckBar}
          ${explainBlock}
        </div>
      `;
    }).join('');

    return `
      <div class="exam-runner-sticky">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn stepper-btn" onclick="exitActiveExamSet()">← Thoát đề</button>
          <div>
            <div style="font-size:14.2px;font-weight:900;">${ex.title}</div>
            <div id="exam-answered-counter" style="font-size:12px;color:var(--muted);font-weight:750;">Đã làm ${doneCnt}/${ex.questions.length} câu • ${levelLabelOf(ex.level)}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn stepper-btn" onclick="window.OLYMPIAD_RUNTIME && window.OLYMPIAD_RUNTIME.openScientificReference(${examTimedMode && !examSubmitted ? 'true' : 'false'})" title="Mở Bảng hằng số / Bảng tuần hoàn chính thức của đề thi">⚛️ Bảng dữ liệu</button>
          ${examTimedMode
            ? `<span id="exam-live-timer" class="exam-timer-badge">⏱ ${formatMMSS(examRemainingSec)}</span>`
            : `<span class="exam-lvl-pill">📖 Chế độ Luyện đề mở</span>`}
          ${!examSubmitted
            ? `<button type="button" class="btn btn-primary stepper-btn" onclick="submitActiveExamSet()">✓ Nộp bài &amp; Chấm điểm</button>`
            : `<span class="exam-best-pill">Đã chấm xong (${examLastReport.scaled10}/10)</span>`}
        </div>
      </div>
      ${resultBannerHtml}
      <div class="exam-qnav-row">${navPills}</div>
      <div>${questionsHtml}</div>
      ${!examSubmitted ? `
        <div style="display:flex;justify-content:flex-end;margin-top:10px;">
          <button type="button" class="btn btn-primary" onclick="submitActiveExamSet()">✓ Hoàn thành &amp; Nộp bài (${ex.questions.length} câu)</button>
        </div>
      ` : ''}
    `;
  }

  function renderExamStudioPanel() {
    const panel = document.getElementById('exam-sets-panel');
    if (!panel) return;
    panel.innerHTML = activeExam ? renderActiveExamRunner() : renderExamCardsList();
    if (window.OLYMPIAD_RUNTIME && typeof window.OLYMPIAD_RUNTIME.enhanceMath === 'function') {
      window.OLYMPIAD_RUNTIME.enhanceMath();
    }
  }

  // ==========================================================================
  // 3. PERSONAL ERROR & REVIEW NOTEBOOK
  // ==========================================================================
  function flattenProblemPool() {
    const probs = window.PROBLEMS_DATA || [];
    const out = [];
    probs.forEach(p => {
      out.push({ key: p.id + '-1', probId: p.id, examIdx: 1, grade: p.grade, prob: p, title: p.title, examSource: p.exam });
      [2, 3, 4].forEach(exIdx => {
        const sub = p['exam' + exIdx];
        if (!sub) return;
        out.push({
          key: p.id + '-' + exIdx,
          probId: p.id,
          examIdx: exIdx,
          grade: p.grade,
          prob: p,
          title: sub.title || (p.shortTitle + ' (Bài ' + exIdx + ')'),
          examSource: sub.exam || p.exam
        });
      });
    });
    return out;
  }

  function renderReviewNotebookPanel() {
    const el = document.getElementById('review-notebook-panel');
    if (!el) return;
    const rt = window.OLYMPIAD_RUNTIME;
    const revKeys = rt ? rt.getReviewKeys() : [];
    const pool = flattenProblemPool();
    const revItems = revKeys.map(k => pool.find(x => x.key === k)).filter(Boolean);

    if (!revItems.length) {
      el.innerHTML = `
        <div style="padding:26px 18px;text-align:center;background:var(--card-alt);border-radius:13px;border:1.5px dashed var(--border-bright);">
          <div style="font-size:16.5px;font-weight:900;color:var(--primary);margin-bottom:6px;">✓ Sổ Tay Bài Cần Ôn Sâu hiện đang trống!</div>
          <div style="font-size:13.3px;color:var(--muted);max-width:590px;margin:0 auto 14px;">Các câu chưa làm đúng trong <b>Phòng Luyện Bộ Đề Thi</b> hoặc các bài bạn thử sai từ 2 lần trở lên ở Phòng Học sẽ tự động được lưu tại đây để bạn ôn lại kèm mô hình thí nghiệm ảo SVG.</div>
          <button type="button" class="btn btn-primary stepper-btn" onclick="switchVaultMode('exams')">⏱ Thử sức với ${EXAM_SETS.length} Bộ Đề Thi Tuyển Chọn →</button>
        </div>
      `;
      return;
    }

    el.innerHTML = `
      <div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <div>
            <h3 class="vault-main-title">↺ Sổ Tay Bài Tập &amp; Câu Thi Cần Ôn Sâu (${revItems.length} Bài)</h3>
            <div class="vault-sub-note">Mở lại ở chế độ tự giải sạch hoặc xem trọn bộ chuyên khảo 6 mục kèm mô hình tương tác.</div>
          </div>
          <button type="button" class="btn btn-amber stepper-btn" onclick="startReviewSprint()">⚡ Luyện nhanh 4 câu trong sổ tay →</button>
        </div>
        <div style="overflow-x:auto;">
          <table class="catalog-table" style="width:100%;font-size:13px;">
            <thead>
              <tr>
                <th>Mã CĐ</th>
                <th>Cấp độ &amp; Trục</th>
                <th>Bài cần ôn sâu</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${revItems.map(it => `
                <tr>
                  <td><b>${it.prob.code}</b> • Bài ${it.examIdx}</td>
                  <td>${levelLabelOf(it.grade)} • ${it.prob.domainShort || ''}</td>
                  <td><b>${it.title}</b><div style="font-size:11.6px;color:var(--muted);">${it.examSource}</div></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="btn btn-primary stepper-btn" onclick="window.OLYMPIAD_RUNTIME.openExamCleanPractice(${it.probId}, ${it.examIdx})">🎯 Tự giải lại</button>
                      <button type="button" class="btn stepper-btn" onclick="window.OLYMPIAD_RUNTIME.openExamWithFullSolution(${it.probId}, ${it.examIdx})">📖 Hồ sơ 6 Mục</button>
                      <button type="button" class="btn stepper-btn" onclick="window.OLYMPIAD_RUNTIME.clearReviewKey('${it.key}');syncVaultExtendedPanels();">✓ Đã vững</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  window.syncVaultExtendedPanels = function () {
    const rt = window.OLYMPIAD_RUNTIME;
    const revKeys = rt ? rt.getReviewKeys() : [];
    const badge = document.getElementById('vault-review-badge');
    if (badge) badge.textContent = String(revKeys.length);
    const exCntBadge = document.getElementById('vault-exams-badge');
    if (exCntBadge) exCntBadge.textContent = String(EXAM_SETS.length);
    if (vaultMode === 'exams') renderExamStudioPanel();
    else if (vaultMode === 'review') renderReviewNotebookPanel();
  };

  function bootExamEngine() {
    const rt = window.OLYMPIAD_RUNTIME;
    if (rt && rt.getCurrentProblemId()) {
      window.syncParametricDrillForProblem(rt.getCurrentProblemId());
    }
    window.switchVaultMode('exams');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootExamEngine);
  } else {
    bootExamEngine();
  }
})();
