
    /* =========================================================================
       1. DOMAIN METADATA & OFFICIAL SAT SKILLS
    ========================================================================= */
    const DOMAINS = [
      {
        id: 'algebra',
        name: 'Algebra',
        short: 'Algebra',
        color: 'blue',
        description: 'Linear equations, functions, systems, and inequalities in one and two variables.',
        skills: [
          'Linear Equations in One Variable',
          'Linear Functions',
          'Linear Equations in Two Variables',
          'Systems of Two Linear Equations',
          'Linear Inequalities'
        ]
      },
      {
        id: 'advanced',
        name: 'Advanced Math',
        short: 'Advanced Math',
        color: 'indigo',
        description: 'Equivalent expressions, quadratics, polynomials, exponentials, radicals, and nonlinear systems.',
        skills: [
          'Equivalent Expressions',
          'Nonlinear Equations & Systems',
          'Nonlinear Functions'
        ]
      },
      {
        id: 'psda',
        name: 'Problem-Solving & Data Analysis',
        short: 'Data Analysis',
        color: 'teal',
        description: 'Ratios, percentages, distributions, scatterplots, probability, margin of error, and study design.',
        skills: [
          'Ratios, Rates, Proportions & Units',
          'Percentages',
          'One-Variable Data & Distributions',
          'Two-Variable Data & Models',
          'Probability & Conditional Probability',
          'Inference & Margin of Error',
          'Evaluating Statistical Claims'
        ]
      },
      {
        id: 'geometry',
        name: 'Geometry & Trigonometry',
        short: 'Geometry & Trig',
        color: 'violet',
        description: 'Area, volume, parallel lines, similar triangles, right triangle trigonometry, and circles.',
        skills: [
          'Area and Volume',
          'Lines, Angles & Triangles',
          'Right Triangles & Trigonometry',
          'Circles'
        ]
      }
    ];

    const LEVELS = [
      { id: 'easy', label: 'Easy', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200', btn: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-900', dot: 'bg-emerald-500' },
      { id: 'medium', label: 'Medium', badge: 'bg-amber-100 text-amber-800 border-amber-200', btn: 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-900', dot: 'bg-amber-500' },
      { id: 'hard', label: 'Hard', badge: 'bg-rose-100 text-rose-800 border-rose-200', btn: 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-900', dot: 'bg-rose-500' }
    ];

    /* =========================================================================
       2. INLINE SVG & HTML HELPER BUILDERS FOR CRISP VISUALS
    ========================================================================= */
    const F = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
    const SQ = (x) => `<span class="sqrt"><span class="sqrt-rad">&radic;</span><span class="sqrt-body">${x}</span></span>`;

    const SVGS = {
      linearIntersect: `
        <svg viewBox="0 0 260 210" class="w-full max-w-[270px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#334155"/></marker></defs>
          <!-- Grid -->
          <g stroke="#E2E8F0" stroke-width="1">
            ${[30,60,90,120,150,180,210,240].map(x=>`<line x1="${x}" y1="15" x2="${x}" y2="195"/>`).join('')}
            ${[30,60,90,120,150,180].map(y=>`<line x1="15" y1="${y}" x2="245" y2="${y}"/>`).join('')}
          </g>
          <!-- Axes (origin at 90, 150; 1 unit = 30px) -->
          <line x1="15" y1="150" x2="245" y2="150" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <line x1="90" y1="195" x2="90" y2="15" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="242" y="142" font-size="11" font-style="italic" fill="#0F172A">x</text>
          <text x="97" y="23" font-size="11" font-style="italic" fill="#0F172A">y</text>
          <!-- Ticks -->
          <g font-size="10" fill="#475569" text-anchor="middle">
            <text x="120" y="164">1</text><text x="150" y="164">2</text><text x="180" y="164">3</text><text x="210" y="164">4</text>
            <text x="79" y="124">1</text><text x="79" y="94">2</text><text x="79" y="64">3</text><text x="79" y="34">4</text>
            <text x="80" y="162">O</text>
          </g>
          <!-- Line y = 3 (y=60) -->
          <line x1="20" y1="60" x2="240" y2="60" stroke="#1D4ED8" stroke-width="2.4"/>
          <!-- Line y = 2.5x - 2: at x=0 y=-2(210), at x=2 y=3(60), at x=2.6 y=4.5(15) -->
          <line x1="94" y1="198" x2="168" y2="15" stroke="#0F172A" stroke-width="2.4"/>
          <!-- Intersection (2,3) -> (150, 60) -->
          <circle cx="150" cy="60" r="4.5" fill="#DC2626"/>
        </svg>`,

      parabolaLine: `
        <svg viewBox="0 0 260 200" class="w-full max-w-[260px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <g stroke="#E2E8F0" stroke-width="1">
            ${[30,60,90,120,150,180,210,240].map(x=>`<line x1="${x}" y1="15" x2="${x}" y2="185"/>`).join('')}
            ${[30,60,90,120,150,180].map(y=>`<line x1="15" y1="${y}" x2="245" y2="${y}"/>`).join('')}
          </g>
          <line x1="15" y1="120" x2="245" y2="120" stroke="#334155" stroke-width="1.6"/>
          <line x1="130" y1="185" x2="130" y2="15" stroke="#334155" stroke-width="1.6"/>
          <text x="238" y="114" font-size="11" font-style="italic" fill="#0F172A">x</text>
          <text x="136" y="24" font-size="11" font-style="italic" fill="#0F172A">y</text>
          <!-- Parabola opening upward -->
          <path d="M 50 25 Q 130 245 210 25" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          <!-- Secant line crossing twice -->
          <line x1="25" y1="115" x2="235" y2="62" stroke="#0F172A" stroke-width="2.2"/>
          <circle cx="77" cy="102" r="4" fill="#DC2626"/>
          <circle cx="195" cy="72" r="4" fill="#DC2626"/>
        </svg>`,

      scatterplot: `
        <svg viewBox="0 0 280 200" class="w-full max-w-[290px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <g stroke="#E2E8F0" stroke-width="1">
            ${[50,90,130,170,210,250].map(x=>`<line x1="${x}" y1="20" x2="${x}" y2="165"/>`).join('')}
            ${[30,60,90,120,150].map(y=>`<line x1="45" y1="${y}" x2="260" y2="${y}"/>`).join('')}
          </g>
          <line x1="45" y1="165" x2="260" y2="165" stroke="#334155" stroke-width="1.6"/>
          <line x1="45" y1="165" x2="45" y2="20" stroke="#334155" stroke-width="1.6"/>
          <g font-size="10" fill="#475569" text-anchor="middle">
            <text x="50" y="178">0</text><text x="90" y="178">1</text><text x="130" y="178">2</text>
            <text x="170" y="178">3</text><text x="210" y="178">4</text><text x="250" y="178">5</text>
            <text x="152" y="194" font-weight="600" fill="#0F172A">Study Time (hours)</text>
          </g>
          <g font-size="10" fill="#475569" text-anchor="end">
            <text x="40" y="154">50</text><text x="40" y="124">65</text><text x="40" y="94">80</text><text x="40" y="64">95</text>
          </g>
          <text x="14" y="95" font-size="10" font-weight="600" fill="#0F172A" transform="rotate(-90 14 95)" text-anchor="middle">Quiz Score</text>
          <!-- Line of best fit: y = 8x + 52 (y=50 -> 150px, 15pts=30px -> 1pt=2px) -->
          <!-- x=0: y=52 (146px); x=5: y=92 (66px) -->
          <line x1="50" y1="146" x2="250" y2="66" stroke="#1D4ED8" stroke-width="2.2"/>
          <!-- Scatter points -->
          <g fill="#0F172A">
            <circle cx="70" cy="142" r="3.2"/><circle cx="90" cy="126" r="3.2"/><circle cx="110" cy="128" r="3.2"/>
            <circle cx="130" cy="112" r="3.2"/><circle cx="150" cy="108" r="3.2"/><circle cx="170" cy="94" r="3.2"/>
            <circle cx="190" cy="92" r="3.2"/><circle cx="210" cy="78" r="3.2"/><circle cx="230" cy="74" r="3.2"/>
          </g>
        </svg>`,

      boxplots: `
        <svg viewBox="0 0 320 150" class="w-full max-w-[330px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Axis 50 to 100: x = 40 + (val-50)*5 -->
          <line x1="35" y1="120" x2="300" y2="120" stroke="#334155" stroke-width="1.5"/>
          <g font-size="10" fill="#475569" text-anchor="middle">
            ${[50,60,70,80,90,100].map(v => {
              const x = 40 + (v - 50) * 5;
              return `<line x1="${x}" y1="116" x2="${x}" y2="124" stroke="#334155"/><text x="${x}" y="137">${v}</text>`;
            }).join('')}
          </g>
          <!-- Class A: min 60(90), Q1 70(140), med 78(180), Q3 86(220), max 95(265) -->
          <text x="10" y="42" font-size="11" font-weight="700" fill="#1D4ED8">Class A</text>
          <line x1="90" y1="38" x2="140" y2="38" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="220" y1="38" x2="265" y2="38" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="90" y1="30" x2="90" y2="46" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="265" y1="30" x2="265" y2="46" stroke="#1D4ED8" stroke-width="2"/>
          <rect x="140" y="26" width="80" height="24" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="180" y1="26" x2="180" y2="50" stroke="#1E3A8A" stroke-width="2.5"/>
          <!-- Class B: min 55(65), Q1 68(130), med 82(200), Q3 88(230), max 98(280) -->
          <text x="10" y="92" font-size="11" font-weight="700" fill="#0F766E">Class B</text>
          <line x1="65" y1="88" x2="130" y2="88" stroke="#0F766E" stroke-width="2"/>
          <line x1="230" y1="88" x2="280" y2="88" stroke="#0F766E" stroke-width="2"/>
          <line x1="65" y1="80" x2="65" y2="96" stroke="#0F766E" stroke-width="2"/>
          <line x1="280" y1="80" x2="280" y2="96" stroke="#0F766E" stroke-width="2"/>
          <rect x="130" y="76" width="100" height="24" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
          <line x1="200" y1="76" x2="200" y2="100" stroke="#115E59" stroke-width="2.5"/>
        </svg>`,

      parallelLines: `
        <svg viewBox="0 0 260 150" class="w-full max-w-[260px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="20" y1="45" x2="240" y2="45" stroke="#0F172A" stroke-width="2.2"/>
          <line x1="20" y1="105" x2="240" y2="105" stroke="#0F172A" stroke-width="2.2"/>
          <line x1="75" y1="140" x2="185" y2="10" stroke="#1D4ED8" stroke-width="2.2"/>
          <text x="228" y="38" font-size="12" font-style="italic" fill="#0F172A">l</text>
          <text x="228" y="98" font-size="12" font-style="italic" fill="#0F172A">m</text>
          <text x="184" y="25" font-size="12" font-style="italic" fill="#1D4ED8">t</text>
          <!-- Angles -->
          <text x="166" y="40" font-size="12" font-weight="600" fill="#0F172A">62&deg;</text>
          <text x="118" y="100" font-size="12" font-weight="700" fill="#DC2626">x&deg;</text>
          <!-- Parallel markers -->
          <path d="M48,41 L55,45 L48,49" fill="none" stroke="#0F172A" stroke-width="1.6"/>
          <path d="M48,101 L55,105 L48,109" fill="none" stroke="#0F172A" stroke-width="1.6"/>
        </svg>`,

      rightTriangle68: `
        <svg viewBox="0 0 220 150" class="w-full max-w-[220px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="45,120 175,120 45,30" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>
          <rect x="45" y="106" width="14" height="14" fill="none" stroke="#1D4ED8" stroke-width="1.6"/>
          <text x="28" y="80" font-size="13" font-weight="700" fill="#0F172A">6</text>
          <text x="110" y="138" font-size="13" font-weight="700" fill="#0F172A">8</text>
          <text x="122" y="68" font-size="13" font-weight="700" fill="#DC2626">c</text>
        </svg>`,

      rightTriangle51213: `
        <svg viewBox="0 0 240 150" class="w-full max-w-[230px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="40,120 195,120 40,35" fill="#F5F3FF" stroke="#6D28D9" stroke-width="2.2"/>
          <rect x="40" y="106" width="14" height="14" fill="none" stroke="#6D28D9" stroke-width="1.6"/>
          <text x="25" y="128" font-size="12" font-weight="700" fill="#0F172A">C</text>
          <text x="34" y="28" font-size="12" font-weight="700" fill="#0F172A">A</text>
          <text x="200" y="126" font-size="12" font-weight="700" fill="#0F172A">B</text>
          <text x="24" y="82" font-size="12" font-weight="600" fill="#334155">5</text>
          <text x="115" y="137" font-size="12" font-weight="600" fill="#334155">12</text>
          <text x="128" y="70" font-size="12" font-weight="600" fill="#334155">13</text>
        </svg>`,

      similarTriangles: `
        <svg viewBox="0 0 300 140" class="w-full max-w-[300px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Triangle ABC -->
          <polygon points="25,115 115,115 55,45" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>
          <text x="15" y="123" font-size="11" font-weight="700">B</text>
          <text x="118" y="123" font-size="11" font-weight="700">C</text>
          <text x="52" y="38" font-size="11" font-weight="700">A</text>
          <text x="28" y="75" font-size="11" font-weight="600" fill="#1D4ED8">6</text>
          <text x="68" y="130" font-size="11" font-weight="600" fill="#1D4ED8">9</text>
          <!-- Triangle DEF -->
          <polygon points="155,115 280,115 198,20" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
          <text x="145" y="123" font-size="11" font-weight="700">E</text>
          <text x="283" y="123" font-size="11" font-weight="700">F</text>
          <text x="195" y="14" font-size="11" font-weight="700">D</text>
          <text x="160" y="65" font-size="11" font-weight="600" fill="#0F766E">10</text>
          <text x="215" y="130" font-size="12" font-weight="700" fill="#DC2626">x</text>
        </svg>`,

      circleSector: `
        <svg viewBox="0 0 200 175" class="w-full max-w-[200px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <circle cx="100" cy="90" r="65" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
          <path d="M100,90 L165,90 A65,65 0 0,0 132.5,33.7 Z" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="100" cy="90" r="3" fill="#0F172A"/>
          <text x="86" y="95" font-size="12" font-weight="700">O</text>
          <text x="128" y="105" font-size="11" font-weight="600" fill="#1D4ED8">12</text>
          <text x="115" y="80" font-size="11" font-weight="700" fill="#DC2626">60&deg;</text>
        </svg>`,

      equilateral12: `
        <svg viewBox="0 0 210 155" class="w-full max-w-[210px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="35,130 175,130 105,22" fill="#F5F3FF" stroke="#6D28D9" stroke-width="2.2"/>
          <line x1="105" y1="22" x2="105" y2="130" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,3"/>
          <rect x="105" y="118" width="12" height="12" fill="none" stroke="#6D28D9" stroke-width="1.4"/>
          <text x="55" y="75" font-size="12" font-weight="700" fill="#0F172A">12</text>
          <text x="145" y="75" font-size="12" font-weight="700" fill="#0F172A">12</text>
          <text x="100" y="146" font-size="12" font-weight="700" fill="#0F172A">12</text>
        </svg>`,

      altitudeRight: `
        <svg viewBox="0 0 260 150" class="w-full max-w-[250px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="30,120 230,120 92,35" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>
          <line x1="92" y1="35" x2="92" y2="120" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
          <rect x="92" y="108" width="12" height="12" fill="none" stroke="#DC2626" stroke-width="1.5"/>
          <text x="20" y="128" font-size="12" font-weight="700">A</text>
          <text x="234" y="128" font-size="12" font-weight="700">B</text>
          <text x="89" y="27" font-size="12" font-weight="700">C</text>
          <text x="88" y="137" font-size="12" font-weight="700">D</text>
          <text x="58" y="135" font-size="11" font-weight="600" fill="#1D4ED8">4</text>
          <text x="158" y="135" font-size="11" font-weight="600" fill="#1D4ED8">9</text>
          <text x="98" y="82" font-size="12" font-weight="700" fill="#DC2626">h</text>
        </svg>`,

      shadedY36: `
        <svg viewBox="0 0 260 220" class="w-full max-w-[260px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <defs><marker id="arr2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#0F172A"/></marker></defs>
          <!-- Shaded region y >= 36: origin (130, 195), y scale: 5 units = 13px -> y=36 is 195 - 36*2.6 = 101.4 -->
          <rect x="20" y="15" width="220" height="86.4" fill="#CBD5E1" fill-opacity="0.7"/>
          <g stroke="#94A3B8" stroke-width="0.7">
            ${[40,70,100,130,160,190,220].map(x=>`<line x1="${x}" y1="15" x2="${x}" y2="205"/>`).join('')}
            ${[39,52,65,78,91,104,117,130,143,156,169,182,195].map(y=>`<line x1="20" y1="${y}" x2="240" y2="${y}"/>`).join('')}
          </g>
          <!-- Axes -->
          <line x1="20" y1="195" x2="245" y2="195" stroke="#0F172A" stroke-width="1.8" marker-end="url(#arr2)"/>
          <line x1="130" y1="208" x2="130" y2="12" stroke="#0F172A" stroke-width="1.8" marker-end="url(#arr2)"/>
          <text x="242" y="188" font-size="11" font-style="italic" fill="#0F172A">x</text>
          <text x="136" y="20" font-size="11" font-style="italic" fill="#0F172A">y</text>
          <text x="120" y="207" font-size="10" fill="#0F172A">O</text>
          <g font-size="9" fill="#334155" text-anchor="middle">
            <text x="40" y="207">&minus;15</text><text x="70" y="207">&minus;10</text><text x="100" y="207">&minus;5</text>
            <text x="160" y="207">5</text><text x="190" y="207">10</text><text x="220" y="207">15</text>
          </g>
          <g font-size="9" fill="#334155" text-anchor="end">
            <text x="126" y="185">5</text><text x="126" y="159">15</text><text x="126" y="133">25</text>
            <text x="126" y="107">35</text><text x="126" y="81">45</text><text x="126" y="55">55</text>
          </g>
          <!-- Solid boundary line y = 36 -->
          <line x1="20" y1="101.4" x2="240" y2="101.4" stroke="#0F172A" stroke-width="2.6"/>
        </svg>`,

      hardSystemLines: `
        <svg viewBox="0 0 260 220" class="w-full max-w-[260px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Origin (55, 175), 1 unit = 17px -->
          <g stroke="#E2E8F0" stroke-width="1">
            ${[21,38,55,72,89,106,123,140,157,174,191,208,225].map(x=>`<line x1="${x}" y1="15" x2="${x}" y2="205"/>`).join('')}
            ${[22,39,56,73,90,107,124,141,158,175,192].map(y=>`<line x1="15" y1="${y}" x2="240" y2="${y}"/>`).join('')}
          </g>
          <line x1="15" y1="175" x2="242" y2="175" stroke="#0F172A" stroke-width="1.6"/>
          <line x1="55" y1="205" x2="55" y2="14" stroke="#0F172A" stroke-width="1.6"/>
          <text x="236" y="169" font-size="11" font-style="italic">x</text>
          <text x="61" y="22" font-size="11" font-style="italic">y</text>
          <text x="46" y="187" font-size="10">O</text>
          <g font-size="9" fill="#334155" text-anchor="middle">
            <text x="21" y="187">&minus;2</text><text x="89" y="187">2</text><text x="123" y="187">4</text>
            <text x="157" y="187">6</text><text x="191" y="187">8</text><text x="225" y="187">10</text>
          </g>
          <g font-size="9" fill="#334155" text-anchor="end">
            <text x="50" y="144">2</text><text x="50" y="110">4</text><text x="50" y="76">6</text><text x="50" y="42">8</text>
          </g>
          <!-- Line 1: (-2, 8) to (10, -1.6) -> (21, 39) to (225, 202.2) -->
          <line x1="21" y1="39" x2="225" y2="202.2" stroke="#1D4ED8" stroke-width="2.3"/>
          <!-- Line 2: (-2, 4) to (10, -0.8) -> (21, 107) to (225, 188.6) -->
          <line x1="21" y1="107" x2="225" y2="188.6" stroke="#0F172A" stroke-width="2.3"/>
          <circle cx="191" cy="175" r="3.5" fill="#DC2626"/>
        </svg>`,

      hardLineNeg6Neg9: `
        <svg viewBox="0 0 240 220" class="w-full max-w-[240px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Origin (205, 25), 1 unit = 14px -->
          <g stroke="#E2E8F0" stroke-width="1">
            ${[23,37,51,65,79,93,107,121,135,149,163,177,191,205].map(x=>`<line x1="${x}" y1="15" x2="${x}" y2="205"/>`).join('')}
            ${[25,39,53,67,81,95,109,123,137,151,165,179,193].map(y=>`<line x1="15" y1="${y}" x2="225" y2="${y}"/>`).join('')}
          </g>
          <line x1="15" y1="25" x2="228" y2="25" stroke="#0F172A" stroke-width="1.6"/>
          <line x1="205" y1="208" x2="205" y2="12" stroke="#0F172A" stroke-width="1.6"/>
          <text x="223" y="19" font-size="11" font-style="italic">x</text>
          <text x="211" y="20" font-size="11" font-style="italic">y</text>
          <text x="195" y="36" font-size="10">O</text>
          <g font-size="9" fill="#334155" text-anchor="middle">
            <text x="37" y="19">&minus;12</text><text x="93" y="19">&minus;8</text><text x="149" y="19">&minus;4</text>
          </g>
          <g font-size="9" fill="#334155" text-anchor="start">
            <text x="210" y="84">&minus;4</text><text x="210" y="140">&minus;8</text><text x="210" y="196">&minus;12</text>
          </g>
          <!-- Line through (-6, 0) -> (121, 25) and (0, -9) -> (205, 151) -->
          <line x1="114" y1="14.5" x2="215" y2="166" stroke="#1D4ED8" stroke-width="2.4"/>
          <circle cx="121" cy="25" r="4" fill="#0F172A"/>
          <circle cx="205" cy="151" r="4" fill="#0F172A"/>
        </svg>`,

      psdaScatterNeg: `
        <svg viewBox="0 0 260 220" class="w-full max-w-[260px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <defs><marker id="arr3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#0F172A"/></marker></defs>
          <!-- Origin (40, 185): x from 0 to 6 (32px/unit), y from 6 to 12 (25px/unit) -->
          <g stroke="#E2E8F0" stroke-width="1">
            ${[40,72,104,136,168,200,232].map(x=>`<line x1="${x}" y1="20" x2="${x}" y2="185"/>`).join('')}
            ${[35,60,85,110,135,160,185].map(y=>`<line x1="40" y1="${y}" x2="240" y2="${y}"/>`).join('')}
          </g>
          <line x1="36" y1="185" x2="244" y2="185" stroke="#0F172A" stroke-width="1.6" marker-end="url(#arr3)"/>
          <line x1="40" y1="189" x2="40" y2="15" stroke="#0F172A" stroke-width="1.6" marker-end="url(#arr3)"/>
          <text x="241" y="179" font-size="11" font-style="italic">x</text>
          <text x="46" y="21" font-size="11" font-style="italic">y</text>
          <g font-size="10" fill="#334155" text-anchor="middle">
            <text x="40" y="198">0</text><text x="72" y="198">1</text><text x="104" y="198">2</text>
            <text x="136" y="198">3</text><text x="168" y="198">4</text><text x="200" y="198">5</text><text x="232" y="198">6</text>
          </g>
          <g font-size="10" fill="#334155" text-anchor="end">
            <text x="34" y="188">6</text><text x="34" y="163">7</text><text x="34" y="138">8</text>
            <text x="34" y="113">9</text><text x="34" y="88">10</text><text x="34" y="63">11</text><text x="34" y="38">12</text>
          </g>
          <!-- Line of best fit: y = -1.16x + 12.16 -> (0, 12.16)->(40,31) to (5.3, 6)->(209.6,185) -->
          <line x1="40" y1="31" x2="209.6" y2="185" stroke="#1D4ED8" stroke-width="2.2"/>
          <!-- Data Points -->
          <g fill="#0F172A">
            <circle cx="40" cy="35" r="3.4"/>
            <circle cx="64" cy="60" r="3.4"/>
            <circle cx="72" cy="35" r="3.4"/>
            <circle cx="88" cy="79" r="3.4"/>
            <circle cx="104" cy="85" r="3.4"/>
            <circle cx="112" cy="104" r="3.4"/>
            <circle cx="136" cy="110" r="3.4"/>
            <circle cx="152" cy="135" r="3.4"/>
            <circle cx="160" cy="129" r="3.4"/>
            <circle cx="168" cy="160" r="3.4"/>
          </g>
        </svg>`,

      gazelleBoxplots: `
        <svg viewBox="0 0 340 155" class="w-full max-w-[340px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Axis 20 to 32: x = 75 + (val - 20) * 20 -->
          <line x1="65" y1="115" x2="325" y2="115" stroke="#0F172A" stroke-width="1.6"/>
          <g font-size="10" fill="#334155" text-anchor="middle">
            ${[20,21,22,23,24,25,26,27,28,29,30,31,32].map(v => {
              const x = 75 + (v - 20) * 20;
              return `<line x1="${x}" y1="110" x2="${x}" y2="120" stroke="#0F172A" stroke-width="1.2"/>${v % 2 === 0 ? `<text x="${x}" y="133">${v}</text>` : ''}`;
            }).join('')}
            <text x="195" y="148" font-weight="600" fill="#0F172A">Mass (kilograms)</text>
          </g>
          <!-- Group 1: min 21(95), Q1 22(115), med 25(175), Q3 26(195), max 28(235) -->
          <text x="12" y="42" font-size="11" font-weight="700" fill="#1D4ED8">Group 1</text>
          <line x1="95" y1="38" x2="115" y2="38" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="195" y1="38" x2="235" y2="38" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="95" y1="30" x2="95" y2="46" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="235" y1="30" x2="235" y2="46" stroke="#1D4ED8" stroke-width="2"/>
          <rect x="115" y="26" width="80" height="24" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="175" y1="26" x2="175" y2="50" stroke="#1E3A8A" stroke-width="2.5"/>
          <!-- Group 2: min 22(115), Q1 23(135), med 24(155), Q3 25(175), max 28(235) -->
          <text x="12" y="88" font-size="11" font-weight="700" fill="#0F766E">Group 2</text>
          <line x1="115" y1="84" x2="135" y2="84" stroke="#0F766E" stroke-width="2"/>
          <line x1="175" y1="84" x2="235" y2="84" stroke="#0F766E" stroke-width="2"/>
          <line x1="115" y1="76" x2="115" y2="92" stroke="#0F766E" stroke-width="2"/>
          <line x1="235" y1="76" x2="235" y2="92" stroke="#0F766E" stroke-width="2"/>
          <rect x="135" y="72" width="40" height="24" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
          <line x1="155" y1="72" x2="155" y2="96" stroke="#115E59" stroke-width="2.5"/>
        </svg>`,

      pointsHistogram: `
        <svg viewBox="0 0 290 195" class="w-full max-w-[290px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Origin (50, 155), x: 0..70 (3px/unit), y: 0..30 (4.33px/unit) -->
          <g stroke="#E2E8F0" stroke-width="1">
            ${[25,46.7,68.3,90,111.7,133.3].map(y=>`<line x1="50" y1="${y}" x2="270" y2="${y}"/>`).join('')}
          </g>
          <!-- Bars: 30-40 (freq 4), 40-50 (freq 7), 50-60 (freq 27), 60-70 (freq 12) -->
          <rect x="140" y="137.7" width="30" height="17.3" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
          <rect x="170" y="124.7" width="30" height="30.3" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
          <rect x="200" y="38.0" width="30" height="117.0" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
          <rect x="230" y="103.0" width="30" height="52.0" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
          <!-- Axes -->
          <line x1="46" y1="155" x2="274" y2="155" stroke="#0F172A" stroke-width="1.6"/>
          <line x1="50" y1="159" x2="50" y2="20" stroke="#0F172A" stroke-width="1.6"/>
          <g font-size="10" fill="#334155" text-anchor="middle">
            ${[0,10,20,30,40,50,60,70].map(v => {
              const x = 50 + v * 3;
              return `<line x1="${x}" y1="152" x2="${x}" y2="158" stroke="#0F172A"/><text x="${x}" y="169">${v}</text>`;
            }).join('')}
            <text x="160" y="186" font-weight="600" fill="#0F172A">Number of points</text>
          </g>
          <g font-size="10" fill="#334155" text-anchor="end">
            <text x="44" y="158">0</text><text x="44" y="136">5</text><text x="44" y="115">10</text>
            <text x="44" y="93">15</text><text x="44" y="71">20</text><text x="44" y="50">25</text><text x="44" y="28">30</text>
          </g>
          <text x="14" y="90" font-size="10" font-weight="600" fill="#0F172A" transform="rotate(-90 14 90)" text-anchor="middle">Frequency</text>
        </svg>`,

      expDecayScatter: `
        <svg viewBox="0 0 265 215" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <defs><marker id="arr4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#0F172A"/></marker></defs>
          <!-- Origin (42, 185), x: 0..14 (14px/unit), y: 0..150 (1.0667px/unit) -->
          <g stroke="#E2E8F0" stroke-width="0.9">
            ${[56,70,84,98,112,126,140,154,168,182,196,210,224,238].map(x=>`<line x1="${x}" y1="20" x2="${x}" y2="185"/>`).join('')}
            ${[25,35.7,46.3,57,67.7,78.3,89,99.7,110.3,121,131.7,142.3,153,163.7,174.3].map(y=>`<line x1="42" y1="${y}" x2="245" y2="${y}"/>`).join('')}
          </g>
          <line x1="38" y1="185" x2="248" y2="185" stroke="#0F172A" stroke-width="1.6" marker-end="url(#arr4)"/>
          <line x1="42" y1="189" x2="42" y2="15" stroke="#0F172A" stroke-width="1.6" marker-end="url(#arr4)"/>
          <text x="246" y="179" font-size="11" font-style="italic">x</text>
          <text x="48" y="21" font-size="11" font-style="italic">y</text>
          <text x="34" y="196" font-size="10">O</text>
          <g font-size="9" fill="#334155" text-anchor="middle">
            ${[2,4,6,8,10,12,14].map(v=>`<text x="${42 + v*14}" y="197">${v}</text>`).join('')}
          </g>
          <g font-size="9" fill="#334155" text-anchor="end">
            ${[20,40,60,80,100,120,140].map(v=>`<text x="37" y="${188 - v*1.0667}">${v}</text>`).join('')}
          </g>
          <!-- Curve y = 126.35 * (0.83)^x -->
          <path d="M 42 50.2 Q 95 118 238 175.1" fill="none" stroke="#1D4ED8" stroke-width="2.3"/>
          <!-- Scatter points -->
          <g fill="#0F172A">
            <circle cx="59" cy="69.8" r="3.4"/>
            <circle cx="91" cy="112.5" r="3.4"/>
            <circle cx="109" cy="133.8" r="3.4"/>
            <circle cx="132" cy="142.3" r="3.4"/>
            <circle cx="153" cy="157.3" r="3.4"/>
            <circle cx="206" cy="167.9" r="3.4"/>
          </g>
        </svg>`,

      geoParallel170: `
        <svg viewBox="0 0 260 155" class="w-full max-w-[260px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="20" y1="52" x2="235" y2="52" stroke="#0F172A" stroke-width="2.2"/>
          <line x1="20" y1="108" x2="235" y2="108" stroke="#0F172A" stroke-width="2.2"/>
          <line x1="35" y1="16" x2="235" y2="145" stroke="#1D4ED8" stroke-width="2.2"/>
          <text x="24" y="20" font-size="12" font-style="italic" fill="#1D4ED8">t</text>
          <text x="239" y="56" font-size="12" font-style="italic" fill="#0F172A">m</text>
          <text x="239" y="112" font-size="12" font-style="italic" fill="#0F172A">n</text>
          <text x="64" y="68" font-size="11" font-weight="700" fill="#0F172A">170&deg;</text>
          <text x="150" y="124" font-size="11" font-weight="700" fill="#DC2626">w&deg;</text>
        </svg>`,

      geoQuadTransversal: `
        <svg viewBox="0 0 280 135" class="w-full max-w-[280px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Parallel segments BC and AD -->
          <polygon points="48,30 232,30 245,105 38,105" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
          <!-- Transversal t through A(38,105) and C(232,30) -->
          <line x1="15" y1="114" x2="262" y2="18" stroke="#1D4ED8" stroke-width="2.2"/>
          <text x="264" y="18" font-size="12" font-style="italic" fill="#1D4ED8">t</text>
          <text x="42" y="22" font-size="12" font-style="italic" font-weight="700">B</text>
          <text x="228" y="22" font-size="12" font-style="italic" font-weight="700">C</text>
          <text x="28" y="122" font-size="12" font-style="italic" font-weight="700">A</text>
          <text x="246" y="122" font-size="12" font-style="italic" font-weight="700">D</text>
          <text x="190" y="42" font-size="11" font-weight="700" fill="#DC2626">x&deg;</text>
          <text x="74" y="99" font-size="11" font-weight="700" fill="#1D4ED8">y&deg;</text>
        </svg>`,

      geoBowtie: `
        <svg viewBox="0 0 270 165" class="w-full max-w-[270px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Bowtie triangles ABC and CDE intersecting at C(132, 82) -->
          <polygon points="75,26 28,136 132,82" fill="#EFF6FF" stroke="#0F172A" stroke-width="2"/>
          <polygon points="132,82 242,26 196,138" fill="#F0FDFA" stroke="#0F172A" stroke-width="2"/>
          <text x="68" y="19" font-size="12" font-style="italic" font-weight="700">A</text>
          <text x="16" y="146" font-size="12" font-style="italic" font-weight="700">B</text>
          <text x="129" y="71" font-size="12" font-style="italic" font-weight="700">C</text>
          <text x="245" y="23" font-size="12" font-style="italic" font-weight="700">D</text>
          <text x="194" y="153" font-size="12" font-style="italic" font-weight="700">E</text>
          <text x="74" y="44" font-size="11" font-weight="700" fill="#1D4ED8">y&deg;</text>
          <text x="148" y="88" font-size="11" font-weight="700" fill="#0F766E">x&deg;</text>
          <text x="220" y="45" font-size="11" font-weight="700" fill="#DC2626">z&deg;</text>
        </svg>`,

      geoParallelRS: `
        <svg viewBox="0 0 240 225" class="w-full max-w-[230px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="90" y1="25" x2="90" y2="210" stroke="#0F172A" stroke-width="2"/>
          <line x1="168" y1="25" x2="168" y2="210" stroke="#0F172A" stroke-width="2"/>
          <line x1="32" y1="26" x2="220" y2="202" stroke="#1D4ED8" stroke-width="2.1"/>
          <text x="87" y="17" font-size="12" font-style="italic">r</text>
          <text x="165" y="17" font-size="12" font-style="italic">s</text>
          <text x="20" y="23" font-size="12" font-style="italic" fill="#1D4ED8">k</text>
          <text x="97" y="74" font-size="11" font-weight="700" fill="#0F172A">w&deg;</text>
          <text x="96" y="106" font-size="11" font-weight="700" fill="#475569">x&deg;</text>
          <text x="175" y="147" font-size="11" font-weight="700" fill="#DC2626">y&deg;</text>
          <text x="174" y="179" font-size="11" font-weight="700" fill="#475569">z&deg;</text>
        </svg>`,

      geoIsoscelesACD: `
        <svg viewBox="0 0 280 185" class="w-full max-w-[280px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- D(22, 155), A(258, 155), C(140, 74), B(228, 13.6) on line DC extended, E(182, 155) -->
          <polygon points="22,155 258,155 140,74" fill="#EFF6FF" stroke="#0F172A" stroke-width="2"/>
          <line x1="140" y1="74" x2="228" y2="13.6" stroke="#0F172A" stroke-width="2"/>
          <line x1="228" y1="13.6" x2="182" y2="155" stroke="#1D4ED8" stroke-width="2.1"/>
          <text x="10" y="168" font-size="12" font-style="italic" font-weight="700">D</text>
          <text x="126" y="68" font-size="12" font-style="italic" font-weight="700">C</text>
          <text x="233" y="16" font-size="12" font-style="italic" font-weight="700">B</text>
          <text x="177" y="171" font-size="12" font-style="italic" font-weight="700">E</text>
          <text x="260" y="168" font-size="12" font-style="italic" font-weight="700">A</text>
          <text x="195" y="149" font-size="11" font-weight="700" fill="#DC2626">x&deg;</text>
        </svg>`,

      geoRectPQRS: `
        <svg viewBox="0 0 270 155" class="w-full max-w-[270px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <rect x="32" y="26" width="206" height="96" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.1"/>
          <line x1="32" y1="26" x2="238" y2="122" stroke="#1D4ED8" stroke-width="2.2"/>
          <text x="22" y="20" font-size="12" font-style="italic" font-weight="700">Q</text>
          <text x="240" y="20" font-size="12" font-style="italic" font-weight="700">R</text>
          <text x="22" y="138" font-size="12" font-style="italic" font-weight="700">P</text>
          <text x="240" y="138" font-size="12" font-style="italic" font-weight="700">S</text>
        </svg>`,

      geoIntersectingTriangles: `
        <svg viewBox="0 0 290 175" class="w-full max-w-[290px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Line PV at y=28: P(14), Q(42), R(72), S(182), T(255), V(278) -->
          <line x1="14" y1="28" x2="278" y2="28" stroke="#0F172A" stroke-width="2.1"/>
          <!-- Triangle QSX with X(72, 95) -->
          <polyline points="42,28 72,95 182,28" fill="none" stroke="#1D4ED8" stroke-width="2"/>
          <!-- Triangle RTU with U(182, 145) -->
          <polyline points="72,28 182,145 255,28" fill="none" stroke="#0F766E" stroke-width="2"/>
          <text x="10" y="21" font-size="11" font-style="italic" font-weight="700">P</text>
          <text x="38" y="21" font-size="11" font-style="italic" font-weight="700">Q</text>
          <text x="68" y="21" font-size="11" font-style="italic" font-weight="700">R</text>
          <text x="179" y="21" font-size="11" font-style="italic" font-weight="700">S</text>
          <text x="252" y="21" font-size="11" font-style="italic" font-weight="700">T</text>
          <text x="273" y="21" font-size="11" font-style="italic" font-weight="700">V</text>
          <text x="68" y="111" font-size="11" font-style="italic" font-weight="700">X</text>
          <text x="102" y="83" font-size="11" font-style="italic" font-weight="700">W</text>
          <text x="179" y="161" font-size="11" font-style="italic" font-weight="700">U</text>
        </svg>`,

      geoThreeLines106: `
        <svg viewBox="0 0 265 180" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Line t horizontal at y=132 -->
          <line x1="18" y1="132" x2="245" y2="132" stroke="#0F172A" stroke-width="2"/>
          <!-- Line r rising left-to-right -->
          <line x1="35" y1="162" x2="178" y2="20" stroke="#1D4ED8" stroke-width="2"/>
          <!-- Line s falling left-to-right -->
          <line x1="112" y1="20" x2="225" y2="162" stroke="#0F766E" stroke-width="2"/>
          <text x="180" y="24" font-size="11" font-style="italic" fill="#1D4ED8">r</text>
          <text x="103" y="24" font-size="11" font-style="italic" fill="#0F766E">s</text>
          <text x="242" y="126" font-size="11" font-style="italic" fill="#0F172A">t</text>
          <text x="32" y="126" font-size="11" font-weight="700" fill="#0F172A">106&deg;</text>
          <text x="137" y="67" font-size="11" font-weight="700" fill="#0F172A">23&deg;</text>
          <text x="210" y="126" font-size="11" font-weight="700" fill="#DC2626">x&deg;</text>
        </svg>`,

      geoRightTriKLM: `
        <svg viewBox="0 0 215 160" class="w-full max-w-[215px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="48,132 162,132 162,28" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.1"/>
          <rect x="150" y="120" width="12" height="12" fill="none" stroke="#1D4ED8" stroke-width="1.5"/>
          <text x="34" y="138" font-size="12" font-style="italic" font-weight="700">M</text>
          <text x="166" y="138" font-size="12" font-style="italic" font-weight="700">L</text>
          <text x="162" y="22" font-size="12" font-style="italic" font-weight="700">K</text>
        </svg>`,

      geoCone10: `
        <svg viewBox="0 0 200 185" class="w-full max-w-[200px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <ellipse cx="100" cy="40" rx="52" ry="15" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.9"/>
          <line x1="48" y1="40" x2="100" y2="162" stroke="#0F172A" stroke-width="2"/>
          <line x1="152" y1="40" x2="100" y2="162" stroke="#0F172A" stroke-width="2"/>
          <line x1="100" y1="40" x2="100" y2="162" stroke="#DC2626" stroke-width="1.7" stroke-dasharray="4,3"/>
          <rect x="100" y="40" width="9" height="9" fill="none" stroke="#DC2626" stroke-width="1.4"/>
          <text x="106" y="102" font-size="11" font-weight="700" fill="#DC2626">10 cm</text>
        </svg>`,

      geoRightTriABC53: `
        <svg viewBox="0 0 230 165" class="w-full max-w-[230px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="48,132 178,132 48,30" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.1"/>
          <rect x="48" y="120" width="12" height="12" fill="none" stroke="#1D4ED8" stroke-width="1.5"/>
          <text x="34" y="138" font-size="12" font-style="italic" font-weight="700">B</text>
          <text x="182" y="138" font-size="12" font-style="italic" font-weight="700">C</text>
          <text x="42" y="24" font-size="12" font-style="italic" font-weight="700">A</text>
          <text x="24" y="85" font-size="12" font-weight="700" fill="#0F172A">53</text>
        </svg>`,

      geoTriangle1234: `
        <svg viewBox="0 0 265 145" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="40,120 230,120 155,34" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>
          <text x="27" y="124" font-size="12" font-weight="700" fill="#0F172A">12</text>
          <text x="200" y="75" font-size="12" font-weight="700" fill="#0F172A">34</text>
          <text x="132" y="136" font-size="12" font-style="italic" font-weight="700" fill="#DC2626">x</text>
        </svg>`,

      geoParallelST: `
        <svg viewBox="0 0 250 185" class="w-full max-w-[250px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="25" y1="62" x2="225" y2="62" stroke="#0F172A" stroke-width="2"/>
          <line x1="25" y1="125" x2="225" y2="125" stroke="#0F172A" stroke-width="2"/>
          <line x1="125" y1="18" x2="125" y2="170" stroke="#0F172A" stroke-width="2"/>
          <line x1="48" y1="168" x2="205" y2="18" stroke="#1D4ED8" stroke-width="2"/>
          <rect x="125" y="114" width="11" height="11" fill="none" stroke="#0F172A" stroke-width="1.4"/>
          <text x="16" y="66" font-size="12" font-style="italic">s</text>
          <text x="16" y="129" font-size="12" font-style="italic">t</text>
          <text x="164" y="56" font-size="11" font-weight="700" fill="#0F172A">133&deg;</text>
          <text x="103" y="84" font-size="11" font-weight="700" fill="#DC2626">y&deg;</text>
        </svg>`,

      geoIntersectingTriangles63: `
        <svg viewBox="0 0 290 175" class="w-full max-w-[290px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="14" y1="28" x2="278" y2="28" stroke="#0F172A" stroke-width="2.1"/>
          <polyline points="42,28 72,95 182,28" fill="none" stroke="#1D4ED8" stroke-width="2"/>
          <polyline points="72,28 182,145 255,28" fill="none" stroke="#0F766E" stroke-width="2"/>
          <text x="10" y="21" font-size="11" font-style="italic" font-weight="700">P</text>
          <text x="38" y="21" font-size="11" font-style="italic" font-weight="700">Q</text>
          <text x="68" y="21" font-size="11" font-style="italic" font-weight="700">R</text>
          <text x="179" y="21" font-size="11" font-style="italic" font-weight="700">S</text>
          <text x="252" y="21" font-size="11" font-style="italic" font-weight="700">T</text>
          <text x="273" y="21" font-size="11" font-style="italic" font-weight="700">V</text>
          <text x="68" y="111" font-size="11" font-style="italic" font-weight="700">X</text>
          <text x="102" y="83" font-size="11" font-style="italic" font-weight="700">W</text>
          <text x="179" y="161" font-size="11" font-style="italic" font-weight="700">U</text>
        </svg>`,

      geoRightTri680: `
        <svg viewBox="0 0 230 165" class="w-full max-w-[230px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="48,132 178,132 48,30" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.1"/>
          <rect x="48" y="120" width="12" height="12" fill="none" stroke="#1D4ED8" stroke-width="1.5"/>
          <text x="34" y="138" font-size="12" font-style="italic" font-weight="700">B</text>
          <text x="182" y="138" font-size="12" font-style="italic" font-weight="700">C</text>
          <text x="42" y="24" font-size="12" font-style="italic" font-weight="700">A</text>
          <text x="20" y="85" font-size="12" font-weight="700" fill="#0F172A">680</text>
        </svg>`,

      geoRightTriRST384: `
        <svg viewBox="0 0 245 160" class="w-full max-w-[245px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="42,130 202,130 202,32" fill="#F5F3FF" stroke="#6D28D9" stroke-width="2.1"/>
          <rect x="190" y="118" width="12" height="12" fill="none" stroke="#6D28D9" stroke-width="1.5"/>
          <text x="28" y="136" font-size="12" font-style="italic" font-weight="700">T</text>
          <text x="205" y="136" font-size="12" font-style="italic" font-weight="700">S</text>
          <text x="202" y="26" font-size="12" font-style="italic" font-weight="700">R</text>
          <text x="112" y="146" font-size="12" font-weight="700" fill="#0F172A">384</text>
        </svg>`,

      geoSimilarMidsegment: `
        <svg viewBox="0 0 265 180" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- J(38,148), K(142,24), L(226,148) -->
          <polygon points="38,148 142,24 226,148" fill="#EFF6FF" stroke="#0F172A" stroke-width="2"/>
          <!-- M on JK, N on KL -->
          <line x1="82" y1="95" x2="191" y2="95" stroke="#1D4ED8" stroke-width="2"/>
          <text x="24" y="156" font-size="12" font-style="italic" font-weight="700">J</text>
          <text x="139" y="18" font-size="12" font-style="italic" font-weight="700">K</text>
          <text x="230" y="156" font-size="12" font-style="italic" font-weight="700">L</text>
          <text x="64" y="96" font-size="12" font-style="italic" font-weight="700" fill="#1D4ED8">M</text>
          <text x="196" y="96" font-size="12" font-style="italic" font-weight="700" fill="#1D4ED8">N</text>
        </svg>`,

      geoParallel52: `
        <svg viewBox="0 0 250 185" class="w-full max-w-[250px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="25" y1="62" x2="225" y2="62" stroke="#0F172A" stroke-width="2"/>
          <line x1="25" y1="125" x2="225" y2="125" stroke="#0F172A" stroke-width="2"/>
          <line x1="125" y1="18" x2="125" y2="170" stroke="#0F172A" stroke-width="2"/>
          <line x1="48" y1="168" x2="205" y2="18" stroke="#1D4ED8" stroke-width="2"/>
          <rect x="125" y="114" width="11" height="11" fill="none" stroke="#0F172A" stroke-width="1.4"/>
          <text x="16" y="66" font-size="12" font-style="italic">s</text>
          <text x="16" y="129" font-size="12" font-style="italic">t</text>
          <text x="131" y="55" font-size="11" font-weight="700" fill="#0F172A">52&deg;</text>
          <text x="103" y="84" font-size="11" font-weight="700" fill="#DC2626">y&deg;</text>
        </svg>`,

      geoThreeLines150: `
        <svg viewBox="0 0 255 170" class="w-full max-w-[255px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="22" y1="54" x2="232" y2="54" stroke="#0F172A" stroke-width="2"/>
          <line x1="22" y1="115" x2="232" y2="115" stroke="#0F172A" stroke-width="2"/>
          <line x1="42" y1="152" x2="212" y2="18" stroke="#1D4ED8" stroke-width="2"/>
          <text x="236" y="58" font-size="12" font-style="italic">p</text>
          <text x="236" y="119" font-size="12" font-style="italic">r</text>
          <text x="215" y="21" font-size="12" font-style="italic" fill="#1D4ED8">t</text>
          <text x="118" y="48" font-size="11" font-weight="700" fill="#0F172A">150&deg;</text>
          <text x="102" y="131" font-size="11" font-weight="700" fill="#DC2626">y&deg;</text>
        </svg>`,

      geoCircle80Deg: `
        <svg viewBox="0 0 225 185" class="w-full max-w-[225px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <circle cx="112" cy="92" r="68" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
          <!-- Points A, B, C on circle with central angle AOB = 80 deg -->
          <line x1="112" y1="92" x2="112" y2="24" stroke="#1D4ED8" stroke-width="1.9"/>
          <line x1="112" y1="92" x2="179" y2="80" stroke="#1D4ED8" stroke-width="1.9"/>
          <line x1="112" y1="24" x2="53" y2="126" stroke="#0F172A" stroke-width="1.8"/>
          <line x1="179" y1="80" x2="53" y2="126" stroke="#0F172A" stroke-width="1.8"/>
          <circle cx="112" cy="92" r="2.8" fill="#0F172A"/>
          <text x="98" y="102" font-size="12" font-style="italic" font-weight="700">O</text>
          <text x="108" y="18" font-size="12" font-style="italic" font-weight="700">A</text>
          <text x="184" y="83" font-size="12" font-style="italic" font-weight="700">B</text>
          <text x="39" y="133" font-size="12" font-style="italic" font-weight="700">C</text>
          <text x="122" y="75" font-size="11" font-weight="700" fill="#DC2626">80&deg;</text>
        </svg>`,

      geoThreeLines164: `
        <svg viewBox="0 0 265 180" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <line x1="18" y1="132" x2="245" y2="132" stroke="#0F172A" stroke-width="2"/>
          <line x1="35" y1="162" x2="178" y2="20" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="112" y1="20" x2="225" y2="162" stroke="#0F766E" stroke-width="2"/>
          <text x="180" y="24" font-size="11" font-style="italic" fill="#1D4ED8">r</text>
          <text x="103" y="24" font-size="11" font-style="italic" fill="#0F766E">s</text>
          <text x="242" y="126" font-size="11" font-style="italic" fill="#0F172A">t</text>
          <text x="32" y="126" font-size="11" font-weight="700" fill="#0F172A">164&deg;</text>
          <text x="137" y="67" font-size="11" font-weight="700" fill="#0F172A">61&deg;</text>
          <text x="210" y="126" font-size="11" font-weight="700" fill="#DC2626">x&deg;</text>
        </svg>`,

      geoCircleChordsRS: `
        <svg viewBox="0 0 225 185" class="w-full max-w-[225px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <circle cx="112" cy="92" r="68" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
          <!-- Chords RT and SU intersecting at V -->
          <line x1="64" y1="44" x2="165" y2="135" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="64" y1="140" x2="174" y2="62" stroke="#0F766E" stroke-width="2"/>
          <text x="51" y="42" font-size="12" font-style="italic" font-weight="700">R</text>
          <text x="51" y="148" font-size="12" font-style="italic" font-weight="700">S</text>
          <text x="178" y="62" font-size="12" font-style="italic" font-weight="700">U</text>
          <text x="169" y="143" font-size="12" font-style="italic" font-weight="700">T</text>
          <text x="116" y="109" font-size="12" font-style="italic" font-weight="700" fill="#DC2626">V</text>
        </svg>`,

      geoTriangle2339: `
        <svg viewBox="0 0 265 145" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <polygon points="40,120 230,120 155,34" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>
          <text x="27" y="124" font-size="12" font-weight="700" fill="#0F172A">23</text>
          <text x="200" y="75" font-size="12" font-weight="700" fill="#0F172A">39</text>
          <text x="132" y="136" font-size="12" font-style="italic" font-weight="700" fill="#DC2626">x</text>
        </svg>`,

      geoPerpTri132: `
        <svg viewBox="0 0 265 165" class="w-full max-w-[265px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Line l horizontal at y=132 -->
          <line x1="18" y1="132" x2="245" y2="132" stroke="#0F172A" stroke-width="2"/>
          <!-- Line k perpendicular to l at x=122 -->
          <line x1="122" y1="18" x2="122" y2="152" stroke="#0F172A" stroke-width="2"/>
          <!-- Line j slanted through (122, 42) and (212, 132) -->
          <line x1="92" y1="12" x2="236" y2="156" stroke="#1D4ED8" stroke-width="2"/>
          <rect x="122" y="120" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="1.4"/>
          <text x="242" y="126" font-size="12" font-style="italic">l</text>
          <text x="128" y="23" font-size="12" font-style="italic">k</text>
          <text x="83" y="22" font-size="12" font-style="italic" fill="#1D4ED8">j</text>
          <text x="132" y="114" font-size="11" font-weight="700" fill="#0F172A">w&deg;</text>
          <text x="163" y="126" font-size="11" font-weight="700" fill="#DC2626">x&deg;</text>
        </svg>`,

      geoPyramid32: `
        <svg viewBox="0 0 230 185" class="w-full max-w-[230px] mx-auto my-2 bg-white rounded-xl border border-slate-200">
          <!-- Base parallelogram -->
          <polygon points="48,144 156,144 188,112 80,112" fill="#EFF6FF" stroke="#0F172A" stroke-width="1.9"/>
          <!-- Apex at (118, 28) -->
          <line x1="118" y1="28" x2="48" y2="144" stroke="#0F172A" stroke-width="1.9"/>
          <line x1="118" y1="28" x2="156" y2="144" stroke="#0F172A" stroke-width="1.9"/>
          <line x1="118" y1="28" x2="188" y2="112" stroke="#0F172A" stroke-width="1.9"/>
          <line x1="118" y1="28" x2="80" y2="112" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,3"/>
          <!-- Height line -->
          <line x1="118" y1="28" x2="118" y2="128" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>
          <text x="124" y="88" font-size="11" font-weight="700" fill="#DC2626">32 cm</text>
          <text x="86" y="159" font-size="11" font-weight="700" fill="#0F172A">16 cm</text>
          <text x="178" y="135" font-size="11" font-weight="700" fill="#0F172A">16 cm</text>
        </svg>`
    };

    /* =========================================================================
       3. VERIFIED 200-QUESTION BANK
    ========================================================================= */
    
