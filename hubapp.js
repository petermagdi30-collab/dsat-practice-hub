const DEFAULT_QUESTIONS = (window.SAT_HUB_Q1||[]).concat(window.SAT_HUB_Q2||[]);


    /* =========================================================================
       4. PERSISTENT STATE MANAGEMENT (localStorage)
    ========================================================================= */
    const STORAGE_KEY = 'sat_math_hub_state_v1';
    const CUSTOM_Q_KEY = 'sat_math_hub_custom_q_v1';

    let state = {
      studentName: 'Student',
      answers: {},       // { [qId]: { userAnswer, isCorrect, timestamp } }
      flagged: {},       // { [qId]: true }
      eliminated: {}     // { [qId]: [idx1, idx2] }
    };

    let customQuestions = [];
    let currentView = 'home'; // 'home' | 'practice' | 'dashboard'
    let session = {
      title: '',
      domainId: null,
      levelId: null,
      questions: [],
      index: 0,
      eliminateMode: false,
      showHint: false,
      navOpen: false,
      isRetryMissed: false
    };

    // Timer state
    let timerSeconds = 0;
    let timerInterval = null;
    let timerVisible = true;
    let desmosLoaded = false;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state = { ...state, ...parsed };
        }
        const rawCustom = localStorage.getItem(CUSTOM_Q_KEY);
        if (rawCustom) {
          customQuestions = JSON.parse(rawCustom);
        }
      } catch (e) {
        console.error('Failed to load state:', e);
      }
      document.getElementById('student-name-label').textContent = state.studentName || 'Student';
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.error('Failed to save state:', e);
      }
    }

    function getAllQuestions() {
      return [...DEFAULT_QUESTIONS, ...customQuestions];
    }

    /* =========================================================================
       5. SAFE NUMERIC / FRACTION PARSER FOR SPR QUESTIONS
    ========================================================================= */
    function parseNumericInput(raw) {
      if (typeof raw !== 'string') return NaN;
      const cleaned = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
      if (!cleaned) return NaN;
      // Exact fraction form: optional minus, digits/decimal, slash, digits/decimal
      if (/^-?\d*\.?\d+\/-?\d*\.?\d+$/.test(cleaned)) {
        const [num, den] = cleaned.split('/').map(Number);
        if (den === 0 || isNaN(num) || isNaN(den)) return NaN;
        return num / den;
      }
      if (/^-?\d*\.?\d+$/.test(cleaned)) {
        return Number(cleaned);
      }
      return NaN;
    }

    function checkSPRAnswer(q, rawInput) {
      const cleaned = rawInput.trim().replace(/,/g, '').replace(/\s+/g, '');
      if (!cleaned) return false;
      if (Array.isArray(q.accept)) {
        for (const acc of q.accept) {
          if (cleaned.toLowerCase() === String(acc).trim().toLowerCase()) return true;
        }
      }
      const parsed = parseNumericInput(cleaned);
      if (isNaN(parsed)) return false;
      const target = typeof q.answer === 'number' ? q.answer : parseNumericInput(String(q.answer));
      if (isNaN(target)) return false;
      return Math.abs(parsed - target) < 0.005;
    }

    /* =========================================================================
       6. STATS COMPUTATION HELPERS
    ========================================================================= */
    function getStatsForList(list) {
      let answered = 0, correct = 0;
      for (const q of list) {
        const rec = state.answers[q.id];
        if (rec) {
          answered++;
          if (rec.isCorrect) correct++;
        }
      }
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : null;
      return { total: list.length, answered, correct, accuracy };
    }

    /* =========================================================================
       7. RENDERING: HOME / DOMAIN HUB VIEW
    ========================================================================= */
    function navigateHome() {
      currentView = 'home';
      renderHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderHome() {
      const allQ = getAllQuestions();
      const overall = getStatsForList(allQ);
      const pctDone = allQ.length ? Math.round((overall.answered / allQ.length) * 100) : 0;

      const domainColorMap = {
        blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',   bar: 'bg-blue-600' },
        indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', bar: 'bg-indigo-600' },
        teal:   { bg: 'bg-teal-50',   text: 'text-teal-700',   border: 'border-teal-200',   bar: 'bg-teal-600' },
        violet: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', bar: 'bg-violet-600' }
      };

      const cardsHtml = DOMAINS.map(d => {
        const domQs = allQ.filter(q => q.domain === d.id);
        const domStats = getStatsForList(domQs);
        const domPct = domStats.total ? Math.round((domStats.answered / domStats.total) * 100) : 0;
        const c = domainColorMap[d.color];

        const levelBtns = LEVELS.map(lvl => {
          const lvlQs = domQs.filter(q => q.level === lvl.id);
          const ls = getStatsForList(lvlQs);
          return `
            <button onclick="startSession('${d.id}', '${lvl.id}')"
              class="flex flex-col items-start justify-between p-3 rounded-xl border ${lvl.btn} transition text-left group focus:outline-none focus:ring-2 focus:ring-blue-500">
              <div class="w-full flex items-center justify-between mb-1.5">
                <span class="flex items-center gap-1.5 font-bold text-xs sm:text-sm">
                  <span class="w-2 h-2 rounded-full ${lvl.dot}"></span>${lvl.label}
                </span>
                <span class="text-[11px] font-semibold opacity-80">${ls.answered}/${ls.total}</span>
              </div>
              <div class="w-full flex items-center justify-between text-[11px]">
                <span class="opacity-75">${ls.accuracy !== null ? ls.accuracy + '% acc' : 'Start &rarr;'}</span>
                <span class="font-semibold group-hover:translate-x-0.5 transition">&rsaquo;</span>
              </div>
            </button>
          `;
        }).join('');

        return `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${c.bg} ${c.text} border ${c.border} mb-1.5">
                    ${d.skills.length} Official Skills
                  </span>
                  <h2 class="text-lg sm:text-xl font-bold text-slate-900">${d.name}</h2>
                </div>
                <div class="text-right shrink-0">
                  <div class="text-sm font-bold text-slate-900">${domStats.answered}/${domStats.total}</div>
                  <div class="text-[11px] text-slate-500">${domStats.accuracy !== null ? domStats.accuracy + '% accuracy' : 'Not started'}</div>
                </div>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 mb-3">${d.description}</p>
              <!-- Progress bar -->
              <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-3">
                <div class="h-full ${c.bar} rounded-full transition-all duration-300" style="width:${domPct}%"></div>
              </div>
              <!-- Skill pills -->
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${d.skills.map(s => `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">${s}</span>`).join('')}
              </div>
            </div>

            <div>
              <div class="grid grid-cols-3 gap-2 mb-2.5">
                ${levelBtns}
              </div>
              <button onclick="startSession('${d.id}', 'all')"
                class="w-full py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition">
                Practice All Levels (${domQs.length} Questions)
              </button>
            </div>
          </div>
        `;
      }).join('');

      document.getElementById('app-main').innerHTML = `
        <div class="animate-reveal space-y-6">
          <!-- Overall Progress Banner -->
          <section class="bg-gradient-to-r from-slate-900 via-blue-950 to-blue-900 text-white rounded-2xl p-5 sm:p-6 shadow-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div class="text-xs uppercase tracking-wider text-blue-200 font-semibold mb-1">Bluebook-Style Interactive Practice</div>
                <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight">Welcome back, ${escapeHtml(state.studentName || 'Student')}</h1>
                <p class="text-xs sm:text-sm text-blue-100/90 mt-1">Select a domain and difficulty level below to practice with instant feedback, step-by-step solutions, and Desmos tips.</p>
              </div>
              <div class="flex items-center gap-3 sm:gap-5 bg-white/10 backdrop-blur rounded-xl px-4 py-3 shrink-0">
                <div class="text-center">
                  <div class="text-lg sm:text-2xl font-extrabold">${overall.answered}<span class="text-sm font-medium text-blue-200">/${overall.total}</span></div>
                  <div class="text-[11px] text-blue-200">Completed</div>
                </div>
                <div class="w-px h-9 bg-white/20"></div>
                <div class="text-center">
                  <div class="text-lg sm:text-2xl font-extrabold text-emerald-300">${overall.accuracy !== null ? overall.accuracy + '%' : '--'}</div>
                  <div class="text-[11px] text-blue-200">Accuracy</div>
                </div>
                <div class="w-px h-9 bg-white/20"></div>
                <div class="text-center">
                  <div class="text-lg sm:text-2xl font-extrabold text-amber-300">${pctDone}%</div>
                  <div class="text-[11px] text-blue-200">Mastery</div>
                </div>
              </div>
            </div>
            <div class="mt-4 w-full h-2 bg-white/15 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-400 rounded-full transition-all duration-500" style="width:${pctDone}%"></div>
            </div>
          </section>

          <!-- 4 Domain Cards Grid -->
          <section class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            ${cardsHtml}
          </section>
        </div>
      `;
    }

    /* =========================================================================
       8. PRACTICE WORKSPACE (BLUEBOOK-STYLE)
    ========================================================================= */
    function startSession(domainId, levelId, customList = null, customTitle = null) {
      const allQ = getAllQuestions();
      let list = customList;
      if (!list) {
        list = allQ.filter(q => (domainId === 'all' || q.domain === domainId) && (levelId === 'all' || q.level === levelId));
      }
      if (!list.length) {
        showToast('No questions found for this selection.', 'rose');
        return;
      }

      const domObj = DOMAINS.find(d => d.id === domainId);
      const lvlObj = LEVELS.find(l => l.id === levelId);

      session = {
        title: customTitle || `${domObj ? domObj.name : 'All Domains'} — ${lvlObj ? lvlObj.label : 'All Levels'}`,
        domainId,
        levelId,
        questions: list,
        index: 0,
        eliminateMode: false,
        showHint: false,
        navOpen: false,
        isRetryMissed: !!customList
      };
      currentView = 'practice';
      renderPractice();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderPractice() {
      const q = session.questions[session.index];
      const domObj = DOMAINS.find(d => d.id === q.domain);
      const lvlObj = LEVELS.find(l => l.id === q.level) || LEVELS[0];
      const rec = state.answers[q.id];
      const isFlagged = !!state.flagged[q.id];
      const elimList = state.eliminated[q.id] || [];
      const letters = ['A', 'B', 'C', 'D'];

      // Build Choice / Input UI
      let inputHtml = '';
      if (q.type === 'mc') {
        inputHtml = `
          <div class="space-y-2.5 mt-5" id="mc-options">
            ${q.choices.map((choiceHtml, idx) => {
              const isElim = elimList.includes(idx);
              const isSelected = rec && rec.userAnswer === idx;
              const isCorrectChoice = idx === q.answer;

              let borderClass = 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40';
              let badgeClass = 'bg-slate-100 text-slate-700 border-slate-300';

              if (rec) {
                if (isCorrectChoice) {
                  borderClass = 'border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500';
                  badgeClass = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isSelected && !rec.isCorrect) {
                  borderClass = 'border-rose-500 bg-rose-50/80 ring-1 ring-rose-500';
                  badgeClass = 'bg-rose-600 text-white border-rose-600';
                } else {
                  borderClass = 'border-slate-200 bg-white opacity-75';
                }
              } else if (session.pendingChoice === idx) {
                borderClass = 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20';
                badgeClass = 'bg-blue-700 text-white border-blue-700';
              }

              return `
                <div class="flex items-center gap-2">
                  <button type="button" ${rec ? 'disabled' : `onclick="selectMC(${idx})"`}
                    class="flex-1 flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition ${borderClass} ${isElim && !rec ? 'choice-eliminated' : ''} ${rec ? 'cursor-default' : 'cursor-pointer'}">
                    <span class="w-8 h-8 rounded-full border flex items-center justify-center font-bold text-sm shrink-0 ${badgeClass}">
                      ${letters[idx]}
                    </span>
                    <span class="text-sm sm:text-base text-slate-800 leading-snug">${choiceHtml}</span>
                  </button>
                  ${session.eliminateMode && !rec ? `
                    <button type="button" onclick="toggleEliminate(${idx})" title="Cross out choice ${letters[idx]}"
                      class="w-9 h-9 rounded-lg border ${isElim ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-100'} flex items-center justify-center font-bold text-xs shrink-0 transition">
                      &times;
                    </button>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        // Student-Produced Response (SPR)
        const val = rec ? rec.userAnswer : (session.pendingSPR || '');
        let inputBorder = 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20';
        if (rec) {
          inputBorder = rec.isCorrect
            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
            : 'border-rose-500 bg-rose-50 text-rose-900';
        }
        inputHtml = `
          <div class="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <label for="spr-input" class="block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
              Student-Produced Response (Enter a number or fraction like 3/4 or 1.5)
            </label>
            <div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
              <input id="spr-input" type="text" autocomplete="off" ${rec ? 'disabled' : ''}
                value="${escapeHtml(String(val))}"
                oninput="updatePendingSPR(this.value)"
                placeholder="Type your answer..."
                class="flex-1 max-w-xs px-4 py-3 rounded-xl border-2 font-mono text-lg font-semibold bg-white focus:outline-none focus:ring-4 transition ${inputBorder}" />
              <div id="spr-preview" class="text-xs text-slate-500 font-medium">
                ${!rec && val ? formatSPRPreview(val) : ''}
              </div>
            </div>
          </div>
        `;
      }

      // Feedback Panel
      let feedbackHtml = '';
      if (rec) {
        const correctDisplay = q.type === 'mc'
          ? `${letters[q.answer]} (${q.choices[q.answer]})`
          : (q.accept ? q.accept[0] : q.answer);
        const userDisplay = q.type === 'mc'
          ? letters[rec.userAnswer]
          : escapeHtml(String(rec.userAnswer));

        feedbackHtml = `
          <div class="mt-6 rounded-2xl border ${rec.isCorrect ? 'border-emerald-300 bg-emerald-50/70' : 'border-rose-300 bg-rose-50/70'} p-5 animate-reveal space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${rec.isCorrect ? 'bg-emerald-600' : 'bg-rose-600'}">
                  ${rec.isCorrect ? '&#10003;' : '&#10007;'}
                </span>
                <div>
                  <div class="font-bold text-base ${rec.isCorrect ? 'text-emerald-900' : 'text-rose-900'}">
                    ${rec.isCorrect ? 'Correct! Great work.' : 'Not quite — review the solution below.'}
                  </div>
                  <div class="text-xs text-slate-600">
                    Your Answer: <strong class="text-slate-900">${userDisplay}</strong> &bull;
                    Correct Answer: <strong class="text-emerald-800">${correctDisplay}</strong>
                  </div>
                </div>
              </div>
              <button onclick="clearQuestionAnswer('${q.id}')" class="text-xs font-semibold text-slate-500 hover:text-slate-800 underline">
                Try Again
              </button>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-4">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Step-by-Step Solution</div>
              <div class="text-sm text-slate-800 leading-relaxed">${q.solution}</div>
            </div>

            ${q.desmos ? `
              <div class="bg-blue-50/80 rounded-xl border border-blue-200 p-3.5 flex items-start gap-2.5">
                <span class="px-2 py-0.5 rounded bg-blue-700 text-white text-[10px] font-bold uppercase tracking-wide shrink-0 mt-0.5">Desmos Tip</span>
                <div class="text-xs sm:text-sm text-blue-950 leading-snug">${q.desmos}</div>
              </div>
            ` : ''}
          </div>
        `;
      }

      // Navigator Popover Grid
      const navGridHtml = session.navOpen ? `
        <div class="absolute bottom-16 left-1/2 -translate-x-1/2 w-[310px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-30 animate-reveal">
          <div class="flex items-center justify-between mb-3">
            <span class="font-bold text-sm text-slate-900">Question Navigator</span>
            <button onclick="toggleNavPopover()" class="text-slate-400 hover:text-slate-700 text-lg leading-none">&times;</button>
          </div>
          <div class="grid grid-cols-6 gap-2 mb-3">
            ${session.questions.map((item, i) => {
              const r = state.answers[item.id];
              const fl = state.flagged[item.id];
              let cls = 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
              if (r && r.isCorrect) cls = 'bg-emerald-100 text-emerald-800 border-emerald-300';
              else if (r && !r.isCorrect) cls = 'bg-rose-100 text-rose-800 border-rose-300';
              if (i === session.index) cls += ' ring-2 ring-blue-600 font-extrabold';
              return `
                <button onclick="jumpToIndex(${i})" class="relative h-9 rounded-lg border text-xs font-semibold transition ${cls}">
                  ${i + 1}
                  ${fl ? '<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white"></span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-500 border-t border-slate-100 pt-2.5">
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-emerald-200 border border-emerald-400"></span>Correct</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-rose-200 border border-rose-400"></span>Incorrect</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Flagged</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-slate-200"></span>Unanswered</span>
          </div>
        </div>
      ` : '';

      const canCheck = !rec && (
        (q.type === 'mc' && session.pendingChoice !== undefined && session.pendingChoice !== null) ||
        (q.type === 'spr' && session.pendingSPR && session.pendingSPR.trim().length > 0)
      );

      document.getElementById('app-main').innerHTML = `
        <div class="max-w-3xl mx-auto animate-reveal pb-16">
          <!-- Practice Top Strip -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xs px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              <button onclick="navigateHome()" class="text-xs font-semibold text-slate-500 hover:text-blue-700 flex items-center gap-1 pr-2 border-r border-slate-200">
                &larr; Hub
              </button>
              <span class="font-bold text-xs sm:text-sm text-slate-900">${domObj ? domObj.short : 'Practice'}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold border ${lvlObj.badge}">${lvlObj.label}</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">${q.skill}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-slate-500 mr-1">Q ${session.index + 1} of ${session.questions.length}</span>
              <button onclick="toggleFlag('${q.id}')"
                class="px-2.5 py-1 rounded-lg border text-xs font-semibold transition flex items-center gap-1 ${isFlagged ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}">
                <span>&#9873;</span><span class="hidden sm:inline">${isFlagged ? 'Flagged' : 'Flag'}</span>
              </button>
              ${q.type === 'mc' ? `
                <button onclick="toggleEliminateMode()"
                  class="px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${session.eliminateMode ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}">
                  <span class="line-through">ABC</span>
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Question Card -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
            <div class="flex items-center justify-between mb-3">
              <span class="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                Question ${session.index + 1}
              </span>
              <span class="text-[11px] text-slate-400 font-medium">
                ${q.type === 'mc' ? 'Multiple Choice (Keys A–D / 1–4)' : 'Student-Produced Response'}
              </span>
            </div>

            ${q.visual ? `<div class="my-3 overflow-x-auto">${q.visual}</div>` : ''}

            <div class="text-base sm:text-[17px] text-slate-900 leading-relaxed font-normal">
              ${q.prompt}
            </div>

            ${inputHtml}

            <!-- Hint Area -->
            ${!rec && session.showHint && q.hint ? `
              <div class="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 animate-reveal">
                <strong>Hint:</strong> ${q.hint}
              </div>
            ` : ''}

            <!-- Action Buttons -->
            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <div>
                ${!rec && q.hint ? `
                  <button onclick="toggleHint()" class="px-3.5 py-2 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-semibold transition">
                    ${session.showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                ` : ''}
              </div>
              <div class="flex items-center gap-2.5">
                ${!rec ? `
                  <button id="check-answer-btn" onclick="submitCurrentAnswer()" ${canCheck ? '' : 'disabled'}
                    class="px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm transition ${canCheck ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
                    Check Answer
                  </button>
                ` : `
                  ${session.index < session.questions.length - 1 ? `
                    <button onclick="nextQuestion()" class="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm shadow-sm transition">
                      Next Question &rarr;
                    </button>
                  ` : `
                    <button onclick="openDashboard(true)" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition">
                      Finish &amp; View Report &rarr;
                    </button>
                  `}
                `}
              </div>
            </div>

            ${feedbackHtml}
          </div>

          <!-- Bottom Bar -->
          <div class="relative mt-5 bg-white rounded-2xl border border-slate-200 shadow-xs px-4 py-3 flex items-center justify-between gap-2">
            <button onclick="prevQuestion()" ${session.index === 0 ? 'disabled' : ''}
              class="px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold transition ${session.index === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-700 hover:bg-slate-100'}">
              &larr; Previous
            </button>

            <button onclick="toggleNavPopover()"
              class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition flex items-center gap-1.5">
              <span>Question ${session.index + 1} of ${session.questions.length}</span>
              <span class="text-[10px]">&#9650;</span>
            </button>

            <div class="flex items-center gap-2">
              ${session.index < session.questions.length - 1 ? `
                <button onclick="nextQuestion()" class="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition">
                  Next &rarr;
                </button>
              ` : `
                <button onclick="openDashboard(true)" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition">
                  Finish
                </button>
              `}
            </div>

            ${navGridHtml}
          </div>
        </div>
      `;

      // Focus SPR input automatically if unanswered
      if (q.type === 'spr' && !rec) {
        const inp = document.getElementById('spr-input');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }
    }

    function formatSPRPreview(val) {
      const p = parseNumericInput(val);
      if (!val.trim()) return '';
      if (isNaN(p)) return '<span class="text-rose-600">Enter a valid number or fraction</span>';
      return `<span class="text-slate-600">Parsed value: <strong>${Number(p.toFixed(4))}</strong></span>`;
    }

    function selectMC(idx) {
      session.pendingChoice = idx;
      renderPractice();
    }

    function updatePendingSPR(val) {
      session.pendingSPR = val;
      const preview = document.getElementById('spr-preview');
      if (preview) preview.innerHTML = formatSPRPreview(val);
      const btn = document.getElementById('check-answer-btn');
      if (btn) {
        const ok = val.trim().length > 0;
        btn.disabled = !ok;
        btn.className = ok
          ? 'px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm transition bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
          : 'px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm transition bg-slate-200 text-slate-400 cursor-not-allowed';
      }
    }

    function submitCurrentAnswer() {
      const q = session.questions[session.index];
      if (state.answers[q.id]) return;

      let userAnswer, isCorrect;
      if (q.type === 'mc') {
        if (session.pendingChoice === undefined || session.pendingChoice === null) return;
        userAnswer = session.pendingChoice;
        isCorrect = userAnswer === q.answer;
      } else {
        const raw = (session.pendingSPR || '').trim();
        if (!raw) return;
        userAnswer = raw;
        isCorrect = checkSPRAnswer(q, raw);
      }

      state.answers[q.id] = { userAnswer, isCorrect, timestamp: Date.now() };
      saveState();
      session.pendingChoice = null;
      session.pendingSPR = '';
      session.showHint = false;
      renderPractice();
    }

    function clearQuestionAnswer(qId) {
      delete state.answers[qId];
      saveState();
      session.pendingChoice = null;
      session.pendingSPR = '';
      renderPractice();
    }

    function toggleFlag(qId) {
      if (state.flagged[qId]) delete state.flagged[qId];
      else state.flagged[qId] = true;
      saveState();
      renderPractice();
    }

    function toggleEliminateMode() {
      session.eliminateMode = !session.eliminateMode;
      renderPractice();
    }

    function toggleEliminate(idx) {
      const qId = session.questions[session.index].id;
      const list = state.eliminated[qId] || [];
      if (list.includes(idx)) {
        state.eliminated[qId] = list.filter(i => i !== idx);
      } else {
        state.eliminated[qId] = [...list, idx];
      }
      saveState();
      renderPractice();
    }

    function toggleHint() {
      session.showHint = !session.showHint;
      renderPractice();
    }

    function toggleNavPopover() {
      session.navOpen = !session.navOpen;
      renderPractice();
    }

    function jumpToIndex(i) {
      session.index = i;
      session.pendingChoice = null;
      session.pendingSPR = '';
      session.showHint = false;
      session.navOpen = false;
      renderPractice();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function prevQuestion() {
      if (session.index > 0) jumpToIndex(session.index - 1);
    }

    function nextQuestion() {
      if (session.index < session.questions.length - 1) jumpToIndex(session.index + 1);
    }

    /* =========================================================================
       9. SUMMARY & SCORE REPORT DASHBOARD
    ========================================================================= */
    function openDashboard(fromSession = false) {
      currentView = 'dashboard';
      renderDashboard(fromSession);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderDashboard(fromSession) {
      const allQ = getAllQuestions();
      const overall = getStatsForList(allQ);
      const hasSession = fromSession && session.questions.length > 0;
      const activeList = hasSession ? session.questions : allQ;
      const activeStats = getStatsForList(activeList);

      const missedList = activeList.filter(q => state.answers[q.id] && !state.answers[q.id].isCorrect);
      const allMissed = allQ.filter(q => state.answers[q.id] && !state.answers[q.id].isCorrect);
      const letters = ['A', 'B', 'C', 'D'];

      // Domain x Level Matrix Rows
      const matrixRows = DOMAINS.map(d => {
        const domQs = allQ.filter(q => q.domain === d.id);
        const ds = getStatsForList(domQs);
        const cells = LEVELS.map(lvl => {
          const lq = domQs.filter(q => q.level === lvl.id);
          const ls = getStatsForList(lq);
          const accText = ls.accuracy !== null ? `${ls.accuracy}%` : '—';
          return `
            <td class="px-3 py-3 text-center">
              <button onclick="startSession('${d.id}', '${lvl.id}')" class="inline-flex flex-col items-center px-2.5 py-1 rounded-lg hover:bg-slate-100 transition">
                <span class="font-bold text-slate-900 text-xs sm:text-sm">${ls.correct}/${ls.total}</span>
                <span class="text-[11px] ${ls.accuracy === null ? 'text-slate-400' : ls.accuracy >= 80 ? 'text-emerald-600 font-semibold' : ls.accuracy >= 50 ? 'text-amber-600 font-semibold' : 'text-rose-600 font-semibold'}">${accText}</span>
              </button>
            </td>
          `;
        }).join('');
        return `
          <tr class="border-t border-slate-100">
            <td class="px-4 py-3 font-semibold text-slate-900 text-xs sm:text-sm">${d.name}</td>
            ${cells}
            <td class="px-3 py-3 text-center font-bold text-xs sm:text-sm text-blue-700">${ds.correct}/${ds.total} (${ds.accuracy !== null ? ds.accuracy + '%' : '—'})</td>
          </tr>
        `;
      }).join('');

      // Missed Questions List
      const missedHtml = missedList.length === 0
        ? `<div class="p-6 text-center text-sm text-slate-500">No missed questions in this view! ${activeStats.answered === 0 ? 'Start practicing from the Domain Hub to track your progress.' : 'Excellent accuracy!'}</div>`
        : `<div class="divide-y divide-slate-100">
            ${missedList.map(q => {
              const dom = DOMAINS.find(d => d.id === q.domain);
              const lvl = LEVELS.find(l => l.id === q.level);
              const rec = state.answers[q.id];
              const uAns = q.type === 'mc' ? letters[rec.userAnswer] : rec.userAnswer;
              const cAns = q.type === 'mc' ? letters[q.answer] : (q.accept ? q.accept[0] : q.answer);
              return `
                <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-bold text-xs text-slate-900">${dom ? dom.short : ''}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${lvl ? lvl.badge : ''}">${lvl ? lvl.label : ''}</span>
                      <span class="text-xs text-slate-500">${q.skill}</span>
                    </div>
                    <div class="text-xs text-slate-600">
                      Your answer: <strong class="text-rose-600">${escapeHtml(String(uAns))}</strong> &bull;
                      Correct: <strong class="text-emerald-700">${escapeHtml(String(cAns))}</strong>
                    </div>
                  </div>
                  <button onclick="jumpToQuestionById('${q.id}')"
                    class="no-print self-start sm:self-center px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition shrink-0">
                    Jump &rarr;
                  </button>
                </div>
              `;
            }).join('')}
          </div>`;

      document.getElementById('app-main').innerHTML = `
        <div class="max-w-5xl mx-auto space-y-6 animate-reveal">
          <!-- Header & Export Actions -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 print-card">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">Performance Report</div>
                <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">
                  ${hasSession ? session.title : 'Overall Digital SAT Math Dashboard'}
                </h1>
                <p class="text-xs sm:text-sm text-slate-500 mt-1">
                  Student: <strong class="text-slate-800">${escapeHtml(state.studentName || 'Student')}</strong> &bull;
                  Date: <strong class="text-slate-800">${new Date().toLocaleDateString()}</strong>
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 no-print">
                <button onclick="copyScoreReport(${hasSession})" class="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shadow-xs transition">
                  Copy Score Report
                </button>
                <button onclick="downloadScoreReport(${hasSession})" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">
                  Download (.txt)
                </button>
                <button onclick="window.print()" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">
                  Print / Save PDF
                </button>
              </div>
            </div>

            <!-- Summary Metric Tiles -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="text-xs text-slate-500 font-medium">${hasSession ? 'Set Score' : 'Total Correct'}</div>
                <div class="text-2xl font-extrabold text-slate-900 mt-0.5">${activeStats.correct}<span class="text-sm font-medium text-slate-400">/${activeStats.total}</span></div>
              </div>
              <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <div class="text-xs text-emerald-700 font-medium">Accuracy</div>
                <div class="text-2xl font-extrabold text-emerald-800 mt-0.5">${activeStats.accuracy !== null ? activeStats.accuracy + '%' : '—'}</div>
              </div>
              <div class="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                <div class="text-xs text-blue-700 font-medium">Answered</div>
                <div class="text-2xl font-extrabold text-blue-900 mt-0.5">${activeStats.answered}<span class="text-sm font-medium text-blue-400">/${activeStats.total}</span></div>
              </div>
              <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <div class="text-xs text-rose-700 font-medium">Missed</div>
                <div class="text-2xl font-extrabold text-rose-800 mt-0.5">${missedList.length}</div>
              </div>
            </div>
          </div>

          <!-- All 4 Domains Overview Matrix -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden print-card">
            <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 class="font-bold text-slate-900 text-sm sm:text-base">All 4 Domains Overview (Easy / Medium / Hard)</h2>
              <span class="text-xs text-slate-500">Overall: <strong>${overall.correct}/${overall.total}</strong> (${overall.accuracy !== null ? overall.accuracy + '%' : '—'})</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                    <th class="px-4 py-3 font-bold">Official Domain</th>
                    <th class="px-3 py-3 text-center font-bold text-emerald-700">Easy</th>
                    <th class="px-3 py-3 text-center font-bold text-amber-700">Medium</th>
                    <th class="px-3 py-3 text-center font-bold text-rose-700">Hard</th>
                    <th class="px-3 py-3 text-center font-bold text-blue-700">Domain Total</th>
                  </tr>
                </thead>
                <tbody>${matrixRows}</tbody>
              </table>
            </div>
          </div>

          <!-- Missed Questions Breakdown -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden print-card">
            <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <h2 class="font-bold text-slate-900 text-sm sm:text-base">Missed Questions Breakdown (${missedList.length})</h2>
              <div class="flex items-center gap-2 no-print">
                ${allMissed.length > 0 ? `
                  <button onclick="retryMissedOnly(${hasSession})" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition">
                    Retry Missed Only (${missedList.length || allMissed.length})
                  </button>
                ` : ''}
                <button onclick="navigateHome()" class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition">
                  &larr; Back to Hub
                </button>
              </div>
            </div>
            ${missedHtml}
          </div>
        </div>
      `;
    }

    function jumpToQuestionById(qId) {
      const allQ = getAllQuestions();
      const target = allQ.find(q => q.id === qId);
      if (!target) return;
      const list = allQ.filter(q => q.domain === target.domain && q.level === target.level);
      const idx = list.findIndex(q => q.id === qId);
      startSession(target.domain, target.level);
      if (idx >= 0) jumpToIndex(idx);
    }

    function retryMissedOnly(fromSession) {
      const allQ = getAllQuestions();
      const pool = fromSession && session.questions.length ? session.questions : allQ;
      const missed = pool.filter(q => state.answers[q.id] && !state.answers[q.id].isCorrect);
      const list = missed.length ? missed : allQ.filter(q => state.answers[q.id] && !state.answers[q.id].isCorrect);
      if (!list.length) {
        showToast('No missed questions to retry!', 'emerald');
        return;
      }
      // Clear previous wrong answers on these items so student can re-attempt cleanly
      list.forEach(q => { delete state.answers[q.id]; });
      saveState();
      startSession('all', 'all', list, 'Retry Missed Questions');
    }

    function buildReportText(fromSession) {
      const allQ = getAllQuestions();
      const hasSession = fromSession && session.questions.length > 0;
      const activeList = hasSession ? session.questions : allQ;
      const s = getStatsForList(activeList);
      const overall = getStatsForList(allQ);
      const missed = activeList.filter(q => state.answers[q.id] && !state.answers[q.id].isCorrect);
      const letters = ['A', 'B', 'C', 'D'];

      let lines = [
        '============================================',
        'DIGITAL SAT MATH PRACTICE HUB - SCORE REPORT',
        '============================================',
        `Student Name: ${state.studentName || 'Student'}`,
        `Date: ${new Date().toLocaleString()}`,
        `Section: ${hasSession ? session.title : 'All 4 Official Domains'}`,
        `Score: ${s.correct} / ${s.total} (${s.answered} answered)`,
        `Accuracy: ${s.accuracy !== null ? s.accuracy + '%' : 'N/A'}`,
        '',
        '--- DOMAIN BREAKDOWN (OVERALL) ---'
      ];

      DOMAINS.forEach(d => {
        const dq = allQ.filter(q => q.domain === d.id);
        const ds = getStatsForList(dq);
        const lvlParts = LEVELS.map(l => {
          const ls = getStatsForList(dq.filter(q => q.level === l.id));
          return `${l.label}: ${ls.correct}/${ls.total}`;
        }).join(' | ');
        lines.push(`${d.name}: ${ds.correct}/${ds.total} (${ds.accuracy !== null ? ds.accuracy + '%' : '—'}) [${lvlParts}]`);
      });

      lines.push('');
      lines.push(`--- MISSED QUESTIONS (${missed.length}) ---`);
      if (!missed.length) {
        lines.push('None!');
      } else {
        missed.forEach((q, i) => {
          const rec = state.answers[q.id];
          const uAns = q.type === 'mc' ? letters[rec.userAnswer] : rec.userAnswer;
          const cAns = q.type === 'mc' ? letters[q.answer] : (q.accept ? q.accept[0] : q.answer);
          lines.push(`${i + 1}. [${q.domain.toUpperCase()} - ${q.level.toUpperCase()}] ${q.skill} | Your Ans: ${uAns} | Correct: ${cAns}`);
        });
      }
      lines.push('============================================');
      return lines.join('\n');
    }

    function copyScoreReport(fromSession) {
      const text = buildReportText(fromSession);
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Score report copied to clipboard!', 'emerald');
      } catch (err) {
        showToast('Copy failed — use Download (.txt) instead.', 'rose');
      }
      document.body.removeChild(ta);
    }

    function downloadScoreReport(fromSession) {
      const text = buildReportText(fromSession);
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeName = (state.studentName || 'Student').replace(/[^a-z0-9]/gi, '_');
      a.download = `SAT_Math_Report_${safeName}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Score report downloaded!', 'blue');
    }

    /* =========================================================================
       10. MODALS: STUDENT NAME, REFERENCE SHEET, IMPORT QUESTIONS, RESET
    ========================================================================= */
    function openModal(title, bodyHtml) {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = bodyHtml;
      document.getElementById('modal-backdrop').classList.remove('hidden');
    }

    function closeModal() {
      document.getElementById('modal-backdrop').classList.add('hidden');
    }

    function openNameModal() {
      openModal('Edit Student Name', `
        <form onsubmit="saveStudentName(event)" class="space-y-4">
          <p class="text-slate-600">Your name will appear on your Score Report when copying, downloading, or printing.</p>
          <input id="name-input" type="text" maxlength="40" value="${escapeHtml(state.studentName || '')}"
            placeholder="Enter your full name"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 text-base" />
          <div class="flex justify-end gap-2">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50">Cancel</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold">Save Name</button>
          </div>
        </form>
      `);
      setTimeout(() => document.getElementById('name-input')?.focus(), 50);
    }

    function saveStudentName(e) {
      e.preventDefault();
      const val = document.getElementById('name-input').value.trim() || 'Student';
      state.studentName = val;
      saveState();
      document.getElementById('student-name-label').textContent = val;
      closeModal();
      showToast(`Student name updated to ${val}`, 'blue');
      if (currentView === 'home') renderHome();
      else if (currentView === 'dashboard') renderDashboard(false);
    }

    function openReferenceModal() {
      openModal('Official Digital SAT Math Reference Sheet', `
        <div class="space-y-5">
          <!-- 2D Formulas -->
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Area, Circumference &amp; Triangles</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-bold text-slate-900">Circle</div>
                <div class="math mt-1">A = &pi;r<sup>2</sup> &nbsp;&bull;&nbsp; C = 2&pi;r</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-bold text-slate-900">Rectangle &amp; Triangle</div>
                <div class="math mt-1">A = lw &nbsp;&bull;&nbsp; A = ${F(1, 2)}bh</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-bold text-slate-900">Pythagorean Theorem</div>
                <div class="math mt-1">a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-bold text-slate-900">Right Triangle Trig (SOH-CAH-TOA)</div>
                <div class="math mt-1">sin = Opp/Hyp &bull; cos = Adj/Hyp &bull; tan = Opp/Adj</div>
              </div>
            </div>
          </div>

          <!-- Special Right Triangles SVG -->
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Special Right Triangles</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <div class="text-xs font-bold text-slate-700 mb-1">30&deg;–60&deg;–90&deg; Triangle</div>
                <svg viewBox="0 0 200 120" class="w-44 mx-auto">
                  <polygon points="35,100 165,100 35,25" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>
                  <rect x="35" y="88" width="12" height="12" fill="none" stroke="#1D4ED8" stroke-width="1.5"/>
                  <text x="15" y="68" font-size="12" font-weight="700">x</text>
                  <text x="88" y="116" font-size="12" font-weight="700">x&radic;3</text>
                  <text x="108" y="56" font-size="12" font-weight="700">2x</text>
                  <text x="41" y="47" font-size="10" fill="#475569">60&deg;</text>
                  <text x="128" y="94" font-size="10" fill="#475569">30&deg;</text>
                </svg>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <div class="text-xs font-bold text-slate-700 mb-1">45&deg;–45&deg;–90&deg; Triangle</div>
                <svg viewBox="0 0 200 120" class="w-44 mx-auto">
                  <polygon points="50,100 140,100 50,18" fill="#F5F3FF" stroke="#6D28D9" stroke-width="2"/>
                  <rect x="50" y="88" width="12" height="12" fill="none" stroke="#6D28D9" stroke-width="1.5"/>
                  <text x="35" y="64" font-size="12" font-weight="700">s</text>
                  <text x="90" y="116" font-size="12" font-weight="700">s</text>
                  <text x="102" y="56" font-size="12" font-weight="700">s&radic;2</text>
                  <text x="55" y="42" font-size="10" fill="#475569">45&deg;</text>
                  <text x="110" y="94" font-size="10" fill="#475569">45&deg;</text>
                </svg>
              </div>
            </div>
          </div>

          <!-- 3D Volume Formulas -->
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">3D Volume Formulas</h3>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Prism:</strong> <span class="math">V = lwh</span></div>
              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Cylinder:</strong> <span class="math">V = &pi;r<sup>2</sup>h</span></div>
              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Sphere:</strong> <span class="math">V = ${F(4, 3)}&pi;r<sup>3</sup></span></div>
              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Cone:</strong> <span class="math">V = ${F(1, 3)}&pi;r<sup>2</sup>h</span></div>
              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Pyramid:</strong> <span class="math">V = ${F(1, 3)}lwh</span></div>
            </div>
          </div>

          <div class="text-xs text-slate-600 bg-blue-50 border border-blue-200 rounded-xl p-3 space-y-1">
            <div>&bull; The number of degrees of arc in a circle is <strong>360</strong>.</div>
            <div>&bull; The number of radians of arc in a circle is <strong>2&pi;</strong>.</div>
            <div>&bull; The sum of the measures in degrees of the angles of a triangle is <strong>180</strong>.</div>
          </div>
        </div>
      `);
    }

    function openImportModal() {
      const sampleJson = JSON.stringify([
        {
          skill: "Linear Equations in One Variable",
          type: "mc",
          prompt: "If 3x + 9 = 24, what is the value of x?",
          choices: ["3", "5", "8", "11"],
          answer: 1,
          hint: "Subtract 9 from both sides, then divide by 3.",
          solution: "3x = 15, so x = 5.",
          desmos: "Enter 3x + 9 = 24 to see x = 5."
        }
      ], null, 2);

      openModal('Manage / Import Custom Questions', `
        <div class="space-y-4">
          <p class="text-xs sm:text-sm text-slate-600">
            Teachers can expand any Domain &amp; Difficulty Level by pasting a JSON array of questions below. Imported questions are saved locally in your browser.
          </p>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Target Domain</label>
              <select id="import-domain" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">
                ${DOMAINS.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Target Level</label>
              <select id="import-level" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">
                ${LEVELS.map(l => `<option value="${l.id}">${l.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">JSON Question Array</label>
            <textarea id="import-json" rows="8" class="w-full p-3 rounded-xl border border-slate-300 font-mono text-xs focus:border-blue-600 focus:outline-none">${escapeHtml(sampleJson)}</textarea>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div class="text-xs text-slate-500">
              Currently imported: <strong>${customQuestions.length}</strong> custom question(s)
              ${customQuestions.length > 0 ? `<button onclick="clearCustomQuestions()" class="ml-2 text-rose-600 hover:underline font-semibold">Clear Imported</button>` : ''}
            </div>
            <div class="flex gap-2">
              <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs">Cancel</button>
              <button onclick="importCustomQuestions()" class="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs">Import Questions</button>
            </div>
          </div>
        </div>
      `);
    }

    function importCustomQuestions() {
      const domain = document.getElementById('import-domain').value;
      const level = document.getElementById('import-level').value;
      const raw = document.getElementById('import-json').value.trim();
      try {
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr) || !arr.length) throw new Error('Input must be a non-empty JSON array.');
        const valid = arr.map((q, i) => {
          if (!q.prompt || q.answer === undefined) throw new Error(`Question #${i + 1} missing prompt or answer.`);
          return {
            id: `custom-${Date.now()}-${i}`,
            domain,
            level,
            skill: q.skill || 'Custom Skill',
            type: q.type === 'spr' ? 'spr' : 'mc',
            prompt: q.prompt,
            choices: q.choices || ['A', 'B', 'C', 'D'],
            answer: q.answer,
            accept: q.accept || [String(q.answer)],
            hint: q.hint || '',
            solution: q.solution || 'No solution provided.',
            desmos: q.desmos || ''
          };
        });
        customQuestions = [...customQuestions, ...valid];
        localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
        closeModal();
        showToast(`Imported ${valid.length} question(s) successfully!`, 'emerald');
        if (currentView === 'home') renderHome();
      } catch (err) {
        showToast(`Import Error: ${err.message}`, 'rose');
      }
    }

    function clearCustomQuestions() {
      customQuestions = [];
      localStorage.removeItem(CUSTOM_Q_KEY);
      closeModal();
      showToast('All custom imported questions cleared.', 'blue');
      if (currentView === 'home') renderHome();
    }

    function openResetModal() {
      openModal('Reset All Progress?', `
        <div class="space-y-4">
          <p class="text-slate-600">This will clear all recorded answers, accuracy stats, flagged questions, and choice eliminations across all 4 domains. Your student name and imported questions will be kept.</p>
          <div class="flex justify-end gap-2">
            <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold">Cancel</button>
            <button onclick="confirmResetProgress()" class="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold">Yes, Reset Progress</button>
          </div>
        </div>
      `);
    }

    function confirmResetProgress() {
      state.answers = {};
      state.flagged = {};
      state.eliminated = {};
      saveState();
      closeModal();
      showToast('All practice progress has been reset.', 'blue');
      navigateHome();
    }

    /* =========================================================================
       11. TIMER, DESMOS DRAGGING, TOASTS & KEYBOARD SHORTCUTS
    ========================================================================= */
    function formatTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function toggleTimerVisibility() {
      timerVisible = !timerVisible;
      document.getElementById('timer-controls').classList.toggle('hidden', !timerVisible);
    }

    function toggleTimerRun() {
      const btn = document.getElementById('timer-toggle-btn');
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.textContent = 'Start';
      } else {
        timerInterval = setInterval(() => {
          timerSeconds++;
          document.getElementById('timer-display').textContent = formatTime(timerSeconds);
        }, 1000);
        btn.textContent = 'Pause';
      }
    }

    function resetTimer() {
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
      timerSeconds = 0;
      document.getElementById('timer-display').textContent = '00:00';
      document.getElementById('timer-toggle-btn').textContent = 'Start';
    }

    function toggleDesmos() {
      const panel = document.getElementById('desmos-panel');
      const isHidden = panel.classList.contains('hidden');
      if (isHidden) {
        if (!desmosLoaded) {
          document.getElementById('desmos-iframe').src = 'https://www.desmos.com/testing/cb-sat-ap/graphing';
          desmosLoaded = true;
        }
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    }

    // Make Desmos Floating Panel Draggable (Mouse & Touch)
    (function initDesmosDrag() {
      const panel = document.getElementById('desmos-panel');
      const header = document.getElementById('desmos-header');
      let dragging = false, offsetX = 0, offsetY = 0;

      function startDrag(clientX, clientY) {
        dragging = true;
        const rect = panel.getBoundingClientRect();
        offsetX = clientX - rect.left;
        offsetY = clientY - rect.top;
        panel.style.right = 'auto';
        panel.style.left = rect.left + 'px';
        panel.style.top = rect.top + 'px';
        document.getElementById('desmos-iframe').style.pointerEvents = 'none';
      }

      function moveDrag(clientX, clientY) {
        if (!dragging) return;
        const x = Math.max(0, Math.min(window.innerWidth - 120, clientX - offsetX));
        const y = Math.max(0, Math.min(window.innerHeight - 60, clientY - offsetY));
        panel.style.left = x + 'px';
        panel.style.top = y + 'px';
      }

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        document.getElementById('desmos-iframe').style.pointerEvents = 'auto';
      }

      header.addEventListener('mousedown', e => { if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') startDrag(e.clientX, e.clientY); });
      window.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
      window.addEventListener('mouseup', endDrag);

      header.addEventListener('touchstart', e => {
        if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
          startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
      window.addEventListener('touchmove', e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
      window.addEventListener('touchend', endDrag);
    })();

    // Keyboard Shortcuts for Practice Workspace
    document.addEventListener('keydown', e => {
      if (currentView !== 'practice') return;
      if (!document.getElementById('modal-backdrop').classList.contains('hidden')) return;
      const activeTag = document.activeElement?.tagName;
      const q = session.questions[session.index];
      const rec = state.answers[q.id];

      if (e.key === 'Enter') {
        if (!rec) {
          submitCurrentAnswer();
        } else if (session.index < session.questions.length - 1) {
          nextQuestion();
        }
        return;
      }

      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.key === 'ArrowLeft') prevQuestion();
      else if (e.key === 'ArrowRight') nextQuestion();
      else if (q.type === 'mc' && !rec) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined && idx < q.choices.length) selectMC(idx);
      }
    });

    function showToast(msg, color = 'blue') {
      const styles = {
        blue: 'bg-slate-900 text-white',
        emerald: 'bg-emerald-700 text-white',
        rose: 'bg-rose-700 text-white'
      };
      const el = document.createElement('div');
      el.className = `px-4 py-2.5 rounded-xl shadow-lg text-xs sm:text-sm font-semibold animate-reveal ${styles[color] || styles.blue}`;
      el.textContent = msg;
      document.getElementById('toast-container').appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.3s'; setTimeout(() => el.remove(), 300); }, 2600);
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    /* =========================================================================
       12. INITIALIZE APP
    ========================================================================= */
    window.onload = function () {
      loadState();
      renderHome();
    };
  
