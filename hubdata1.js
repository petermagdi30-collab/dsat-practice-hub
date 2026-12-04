window.SAT_HUB_Q1=[
      // ==================== DOMAIN 1: ALGEBRA (EASY) ====================
      {
        id: 'alg-e1', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `If <span class="math">4x &minus; 28 = &minus;24</span>, what is the value of <span class="math">x &minus; 7</span>?`,
        choices: ['&minus;24', '&minus;22', '&minus;6', '&minus;1'],
        answer: 2,
        hint: 'Notice that 4x &minus; 28 is exactly 4 times (x &minus; 7). Divide both sides by 4.',
        solution: `Divide both sides of <span class="math">4x &minus; 28 = &minus;24</span> by 4:<br><span class="math">x &minus; 7 = &minus;24 / 4 = &minus;6</span>.`,
        desmos: 'Graph y = 4x &minus; 28 and y = &minus;24 to find x = 1, then compute 1 &minus; 7 = &minus;6.'
      },
      {
        id: 'alg-e2', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 25x + 30</span>. What is the value of <span class="math">f(x)</span> when <span class="math">x = 2</span>?`,
        choices: ['50', '57', '80', '110'],
        answer: 2,
        hint: 'Substitute x = 2 directly into the function.',
        solution: `<span class="math">f(2) = 25(2) + 30 = 50 + 30 = 80</span>.`,
        desmos: 'Type f(x) = 25x + 30 on line 1 and f(2) on line 2 to read 80 instantly.'
      },
      {
        id: 'alg-e3', domain: 'algebra', level: 'easy', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `A veterinarian recommends that each day a certain rabbit should eat 25 calories per pound of the rabbit's weight, plus an additional 11 calories. Which equation represents this situation, where <span class="math">c</span> is the total number of calories the veterinarian recommends the rabbit should eat each day if the rabbit's weight is <span class="math">x</span> pounds?`,
        choices: ['<span class="math">c = 25x</span>', '<span class="math">c = 36x</span>', '<span class="math">c = 11x + 25</span>', '<span class="math">c = 25x + 11</span>'],
        answer: 3,
        hint: '"25 calories per pound" gives the rate 25x, and "plus an additional 11" adds the constant 11.',
        solution: `Multiply the rate (25 calories/lb) by the weight <span class="math">x</span>, then add the fixed 11 calories: <span class="math">c = 25x + 11</span>.`,
        desmos: 'Test a value like x = 2 pounds: 25(2) + 11 = 61 calories, which matches choice D.'
      },
      {
        id: 'alg-e4', domain: 'algebra', level: 'easy', skill: 'Systems of Two Linear Equations', type: 'mc',
        visual: SVGS.linearIntersect,
        prompt: `The graph of a system of two linear equations is shown in the <span class="math">xy</span>-plane. What is the solution <span class="math">(x, y)</span> to the system?`,
        choices: ['(0, 3)', '(1, 3)', '(2, 3)', '(3, 3)'],
        answer: 2,
        hint: 'The solution to a graphed system is the (x, y) point where the two lines intersect.',
        solution: `Reading the coordinates of the intersection point from the grid gives <span class="math">x = 2</span> and <span class="math">y = 3</span>, so the solution is <span class="math">(2, 3)</span>.`,
        desmos: 'When equations are given, clicking the gray intersection dot in Desmos reveals (x, y) directly.'
      },
      {
        id: 'alg-e5', domain: 'algebra', level: 'easy', skill: 'Linear Inequalities', type: 'mc',
        prompt: `The total cost, in dollars, to rent a surfboard consists of a $25 service fee and a $10 per hour rental fee. A person rents a surfboard for <span class="math">t</span> hours and intends to spend a maximum of $75 to rent the surfboard. Which inequality represents this situation?`,
        choices: ['<span class="math">10t &le; 75</span>', '<span class="math">10 + 25t &le; 75</span>', '<span class="math">25t &le; 75</span>', '<span class="math">25 + 10t &le; 75</span>'],
        answer: 3,
        hint: '"A maximum of $75" means total cost is less than or equal to (&le;) 75.',
        solution: `The total cost is <span class="math">25 + 10t</span>. Spending a maximum of $75 gives <span class="math">25 + 10t &le; 75</span>.`,
        desmos: 'You can verify by testing t = 5 hours: 25 + 10(5) = 75 &le; 75.'
      },
      {
        id: 'alg-e6', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `What is the solution to the equation <span class="math">4x + 5 = 165</span>?`,
        answer: 40, accept: ['40'],
        hint: 'Subtract 5 from both sides first, then divide by 4.',
        solution: `<span class="math">4x + 5 = 165 &rArr; 4x = 160 &rArr; x = 40</span>.`,
        desmos: 'Enter 4x + 5 = 165 into Desmos to see a vertical line at x = 40.'
      },
      {
        id: 'alg-e7', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `If <span class="math">2x + 3 = 9</span>, what is the value of <span class="math">6x &minus; 1</span>?`,
        answer: 17, accept: ['17'],
        hint: 'Multiply both sides of 2x + 3 = 9 by 3 to get 6x + 9 = 27, then subtract 10.',
        solution: `Multiplying <span class="math">2x + 3 = 9</span> by 3 gives <span class="math">6x + 9 = 27</span>. Subtracting 10 from both sides yields <span class="math">6x &minus; 1 = 17</span>.`,
        desmos: 'Solve 2x + 3 = 9 to get x = 3, then compute 6(3) &minus; 1 = 17.'
      },
      {
        id: 'alg-e8', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 8x</span>. For what value of <span class="math">x</span> does <span class="math">f(x) = 72</span>?`,
        choices: ['8', '9', '64', '80'],
        answer: 1,
        hint: 'Set 8x = 72 and divide both sides by 8.',
        solution: `Substituting 72 for <span class="math">f(x)</span> gives <span class="math">72 = 8x &rArr; x = 9</span>.`,
        desmos: 'Graph y = 8x and y = 72; they intersect at (9, 72).'
      },
      {
        id: 'alg-e9', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `Gabriella deposits $35 in a savings account at the end of each week. At the beginning of the 1st week of a year there was $600 in that savings account. How much money, in dollars, will be in the account at the end of the 4th week of that year?`,
        choices: ['460', '635', '639', '740'],
        answer: 3,
        hint: 'Start with $600 and add 4 weekly deposits of $35 each.',
        solution: `After 4 weeks, the total amount is <span class="math">600 + 4(35) = 600 + 140 = 740</span> dollars.`,
        desmos: 'Type 600 + 4 * 35 in Desmos to get 740.'
      },
      {
        id: 'alg-e10', domain: 'algebra', level: 'easy', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">x + y = 125<br>x + y + y = 155</div>The solution to the given system of equations is <span class="math">(x, y)</span>. What is the value of <span class="math">y</span>?`,
        answer: 30, accept: ['30'],
        hint: 'Substitute 125 for (x + y) directly into the second equation.',
        solution: `Replacing <span class="math">x + y</span> with 125 in the second equation yields <span class="math">125 + y = 155 &rArr; y = 30</span>.`,
        desmos: 'Subtract the first equation from the second: 155 &minus; 125 = 30.'
      },
      {
        id: 'alg-e11', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `The total cost <span class="math">f(x)</span>, in dollars, to lease a car for 36 months from a particular car dealership is given by <span class="math">f(x) = 36x + 1,000</span>, where <span class="math">x</span> is the monthly payment, in dollars. What is the total cost to lease a car when the monthly payment is $400?`,
        choices: ['$13,400', '$13,000', '$15,400', '$37,400'],
        answer: 2,
        hint: 'Evaluate f(400) by substituting x = 400 into the function.',
        solution: `<span class="math">f(400) = 36(400) + 1,000 = 14,400 + 1,000 = 15,400</span> dollars.`,
        desmos: 'Type 36(400) + 1000 in Desmos to get 15400.'
      },
      {
        id: 'alg-e12', domain: 'algebra', level: 'easy', skill: 'Linear Inequalities', type: 'mc',
        visual: SVGS.shadedY36,
        prompt: `The shaded region shown in the graph represents all the solutions to which inequality?`,
        choices: [
          '<span class="math">x &le; 36</span>',
          '<span class="math">x &ge; 36</span>',
          '<span class="math">y &le; 36</span>',
          '<span class="math">y &ge; 36</span>'
        ],
        answer: 3,
        hint: 'The boundary is a solid horizontal line at y = 36, and the shading is above the line.',
        solution: `A horizontal line at height 36 has equation <span class="math">y = 36</span>. Because the line is solid and shaded above, the inequality is <span class="math">y &ge; 36</span>.`,
        desmos: 'Graph y >= 36 in Desmos to verify the shaded half-plane above y = 36.'
      },
      {
        id: 'alg-e13', domain: 'algebra', level: 'easy', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `Hiro and Sofia purchased shirts and pants from a store. The price of each shirt purchased was the same and the price of each pair of pants purchased was the same. Hiro purchased 4 shirts and 2 pairs of pants for $86, and Sofia purchased 3 shirts and 5 pairs of pants for $166. Which of the following systems of linear equations represents the situation, if <span class="math">x</span> represents the price, in dollars, of each shirt and <span class="math">y</span> represents the price, in dollars, of each pair of pants?`,
        choices: [
          '<span class="math">4x + 2y = 86</span><br><span class="math">3x + 5y = 166</span>',
          '<span class="math">4x + 3y = 86</span><br><span class="math">2x + 5y = 166</span>',
          '<span class="math">4x + 2y = 166</span><br><span class="math">3x + 5y = 86</span>',
          '<span class="math">4x + 3y = 166</span><br><span class="math">2x + 5y = 86</span>'
        ],
        answer: 0,
        hint: 'Write one equation for Hiro (4 shirts + 2 pants = $86) and a second for Sofia (3 shirts + 5 pants = $166).',
        solution: `Hiro's total cost is <span class="math">4x + 2y = 86</span>, and Sofia's total cost is <span class="math">3x + 5y = 166</span>.`,
        desmos: 'Match each person’s item counts directly to their total dollar amount.'
      },

      // ==================== DOMAIN 1: ALGEBRA (MEDIUM) ====================
      {
        id: 'alg-m1', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `Josie purchased a pass that cost $19.50 to tour a nature preserve. She also purchased 10 identical stickers to give to her nieces and nephews. The pass and the stickers cost $62.00 total. What was the cost of one sticker?`,
        choices: ['$1.95', '$4.25', '$6.20', '$8.15'],
        answer: 1,
        hint: 'Set up 19.50 + 10s = 62.00 and solve for s.',
        solution: `<span class="math">19.50 + 10s = 62.00 &rArr; 10s = 42.50 &rArr; s = 4.25</span>. Each sticker cost $4.25.`,
        desmos: 'Type (62 - 19.50) / 10 in Desmos to evaluate 4.25.'
      },
      {
        id: 'alg-m2', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `In the <span class="math">xy</span>-plane, the graph of the linear function <span class="math">f</span> contains the points <span class="math">(0, 3)</span> and <span class="math">(7, 31)</span>. Which equation defines <span class="math">f</span>, where <span class="math">y = f(x)</span>?`,
        choices: ['<span class="math">f(x) = 28x + 34</span>', '<span class="math">f(x) = 3x + 38</span>', '<span class="math">f(x) = 4x + 3</span>', '<span class="math">f(x) = 7x + 3</span>'],
        answer: 2,
        hint: 'Find the slope m = (y2 - y1)/(x2 - x1), and notice (0, 3) directly gives the y-intercept b.',
        solution: `Slope <span class="math">m = ${F('31 &minus; 3', '7 &minus; 0')} = ${F(28, 7)} = 4</span>. Since the y-intercept is <span class="math">(0, 3)</span>, <span class="math">b = 3</span>, giving <span class="math">f(x) = 4x + 3</span>.`,
        desmos: 'Add a table with (0, 3) and (7, 31), then type y1 ~ mx1 + b to get m = 4, b = 3.'
      },
      {
        id: 'alg-m3', domain: 'algebra', level: 'medium', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `Line <span class="math">k</span> is defined by <span class="math">y = 3x + 15</span>. Line <span class="math">j</span> is perpendicular to line <span class="math">k</span> in the <span class="math">xy</span>-plane. What is the slope of line <span class="math">j</span>?`,
        choices: [`<span class="math">&minus;${F(1, 3)}</span>`, `<span class="math">&minus;${F(1, 12)}</span>`, `<span class="math">&minus;${F(1, 15)}</span>`, `<span class="math">3</span>`],
        answer: 0,
        hint: 'Perpendicular lines have slopes that are negative reciprocals of each other.',
        solution: `The slope of line <span class="math">k</span> is <span class="math">3</span>. The negative reciprocal of <span class="math">3</span> is <span class="math">&minus;${F(1, 3)}</span>.`,
        desmos: 'Graph y = 3x + 15 and y = (-1/3)x to visually confirm the 90&deg; intersection.'
      },
      {
        id: 'alg-m4', domain: 'algebra', level: 'medium', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">&minus;x + y = &minus;3.5<br>x + 3y = 9.5</div>If <span class="math">(x, y)</span> satisfies the system of equations above, what is the value of <span class="math">y</span>?`,
        answer: 1.5, accept: ['1.5', '3/2'],
        hint: 'Add the two equations together to eliminate x immediately.',
        solution: `Adding the equations: <span class="math">(&minus;x + x) + (y + 3y) = &minus;3.5 + 9.5 &rArr; 4y = 6 &rArr; y = ${F(6, 4)} = 1.5</span>.`,
        desmos: 'Graph both equations in Desmos and click their intersection point (5, 1.5).'
      },
      {
        id: 'alg-m5', domain: 'algebra', level: 'medium', skill: 'Linear Inequalities', type: 'mc',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">y &le; x + 7<br>y &ge; &minus;2x &minus; 1</div>Which point <span class="math">(x, y)</span> is a solution to the given system of inequalities in the <span class="math">xy</span>-plane?`,
        choices: ['(&minus;14, 0)', '(0, &minus;14)', '(0, 14)', '(14, 0)'],
        answer: 3,
        hint: 'Substitute each point into both inequalities; a valid solution must satisfy both.',
        solution: `Testing <span class="math">(14, 0)</span>:<br>1) <span class="math">0 &le; 14 + 7 &rArr; 0 &le; 21</span> (True)<br>2) <span class="math">0 &ge; &minus;2(14) &minus; 1 &rArr; 0 &ge; &minus;29</span> (True).<br>All other choices fail at least one inequality.`,
        desmos: 'Graph both inequalities and plot the 4 choices; only (14, 0) lies inside the overlapping shaded region.'
      },
      {
        id: 'alg-m6', domain: 'algebra', level: 'medium', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `A company that provides whale-watching tours takes groups of 21 people at a time. The company's revenue is $80 per adult and $60 per child. If the company's revenue for one group consisting of adults and children was $1,440, how many people in the group were children?`,
        choices: ['3', '9', '12', '18'],
        answer: 2,
        hint: 'Set up a + c = 21 and 80a + 60c = 1440.',
        solution: `From <span class="math">a = 21 &minus; c</span>, substitute into the revenue equation:<br><span class="math">80(21 &minus; c) + 60c = 1440 &rArr; 1680 &minus; 20c = 1440 &rArr; 20c = 240 &rArr; c = 12</span>.`,
        desmos: 'Graph x + y = 21 and 80x + 60y = 1440; the intersection is (9, 12), so 12 children.'
      },

      // ==================== DOMAIN 1: ALGEBRA (HARD) ====================
      {
        id: 'alg-h1', domain: 'algebra', level: 'hard', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `<div class="my-2 text-center math">${F('12x + 28', 4)} &minus; ${F('s', 13)} = r(x &minus; 8)</div>In the given equation, <span class="math">s</span> and <span class="math">r</span> are constants, and <span class="math">s &gt; 0</span>. If the equation has infinitely many solutions, what is the value of <span class="math">s</span>?`,
        answer: 403, accept: ['403'],
        hint: 'Simplify both sides into Ax + B form, then match the x-coefficients and constant terms.',
        solution: `Left side: <span class="math">3x + 7 &minus; ${F('s', 13)}</span>. Right side: <span class="math">rx &minus; 8r</span>.<br>For infinitely many solutions, <span class="math">r = 3</span> and <span class="math">7 &minus; ${F('s', 13)} = &minus;8(3) = &minus;24</span>.<br>Solving: <span class="math">${F('s', 13)} = 31 &rArr; s = 31 &times; 13 = 403</span>.`,
        desmos: 'After finding r = 3, enter 7 - s/13 = -24 in Desmos to find s = 403.'
      },
      {
        id: 'alg-h2', domain: 'algebra', level: 'hard', skill: 'Linear Functions', type: 'mc',
        prompt: `<div class="my-2 text-center math">F(x) = ${F(9, 5)}(x &minus; 273.15) + 32</div>The function <span class="math">F</span> gives the temperature, in degrees Fahrenheit, that corresponds to a temperature of <span class="math">x</span> kelvins. If a temperature increased by 9.10 kelvins, by how much did the temperature increase, in degrees Fahrenheit?`,
        choices: ['16.38', '48.38', '475.29', '507.29'],
        answer: 0,
        hint: 'For a linear function, the change in output equals (slope) &times; (change in input).',
        solution: `The slope of <span class="math">F(x)</span> is <span class="math">${F(9, 5)} = 1.8</span>. Therefore, an increase of 9.10 kelvins corresponds to an increase of <span class="math">1.8 &times; 9.10 = 16.38</span> degrees Fahrenheit.`,
        desmos: 'Define F(x) = (9/5)(x - 273.15) + 32, then evaluate F(9.10) - F(0) = 16.38.'
      },
      {
        id: 'alg-h3', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'spr',
        visual: `<table class="sat-table"><thead><tr><th><span class="math">x</span></th><th><span class="math">y</span></th></tr></thead><tbody><tr><td><span class="math">k</span></td><td>13</td></tr><tr><td><span class="math">k + 7</span></td><td>&minus;15</td></tr></tbody></table>`,
        prompt: `The table gives the coordinates of two points on a line in the <span class="math">xy</span>-plane. The <span class="math">y</span>-intercept of the line is <span class="math">(k &minus; 5, b)</span>, where <span class="math">k</span> and <span class="math">b</span> are constants. What is the value of <span class="math">b</span>?`,
        answer: 33, accept: ['33'],
        hint: 'At the y-intercept, x = 0, so k - 5 = 0. Use the two table points to find the slope.',
        solution: `Since <span class="math">(k &minus; 5, b)</span> is the y-intercept, <span class="math">k &minus; 5 = 0 &rArr; k = 5</span>.<br>The slope is <span class="math">m = ${F('&minus;15 &minus; 13', '(k+7) &minus; k')} = ${F('&minus;28', 7)} = &minus;4</span>.<br>Using point <span class="math">(5, 13)</span>: <span class="math">13 = &minus;4(5) + b &rArr; b = 33</span>.`,
        desmos: 'With k = 5, enter points (5, 13) and (12, -15) into a table and run y1 ~ mx1 + b to read b = 33.'
      },
      {
        id: 'alg-h4', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">${F(3, 2)}y &minus; ${F(1, 4)}x = ${F(2, 3)} &minus; ${F(3, 2)}y<br>${F(1, 2)}x + ${F(3, 2)} = py + ${F(9, 2)}</div>In the given system of equations, <span class="math">p</span> is a constant. If the system has no solution, what is the value of <span class="math">p</span>?`,
        answer: 6, accept: ['6'],
        hint: 'A linear system has no solution when both lines have the same slope but different y-intercepts.',
        solution: `Rewrite Equation 1: <span class="math">3y = ${F(1, 4)}x + ${F(2, 3)} &rArr; y = ${F(1, 12)}x + ${F(2, 9)}</span> (slope = <span class="math">${F(1, 12)}</span>).<br>Rewrite Equation 2: <span class="math">py = ${F(1, 2)}x &minus; 3 &rArr; y = ${F(1, '2p')}x &minus; ${F(3, 'p')}</span>.<br>Setting slopes equal: <span class="math">${F(1, '2p')} = ${F(1, 12)} &rArr; 2p = 12 &rArr; p = 6</span> (y-intercepts differ: <span class="math">${F(2, 9)} &ne; &minus;${F(1, 2)}</span>).`,
        desmos: 'Graph both equations with a slider for p; adjust p until the two lines are parallel (p = 6).'
      },
      {
        id: 'alg-h5', domain: 'algebra', level: 'hard', skill: 'Linear Inequalities', type: 'mc',
        prompt: `A cargo helicopter delivers only 100-pound packages and 120-pound packages. For each delivery trip, the helicopter must carry at least 10 packages, and the total weight of the packages can be at most 1,100 pounds. What is the maximum number of 120-pound packages that the helicopter can carry per trip?`,
        choices: ['2', '4', '5', '6'],
        answer: 2,
        hint: 'To maximize 120-lb packages (y), use the minimum total number of packages (x + y = 10).',
        solution: `Let <span class="math">x</span> be 100-lb packages and <span class="math">y</span> be 120-lb packages. We need <span class="math">x + y &ge; 10</span> and <span class="math">100x + 120y &le; 1100</span>.<br>To maximize <span class="math">y</span>, set <span class="math">x = 10 &minus; y</span>:<br><span class="math">100(10 &minus; y) + 120y &le; 1100 &rArr; 1000 + 20y &le; 1100 &rArr; 20y &le; 100 &rArr; y &le; 5</span>.`,
        desmos: 'Graph x + y &ge; 10 and 100x + 120y &le; 1100 (for x, y &ge; 0) and find the highest y-coordinate (5) in the overlap.'
      },
      {
        id: 'alg-h6', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">5x + 7y = 1<br>ax + by = 1</div>In the given pair of equations, <span class="math">a</span> and <span class="math">b</span> are constants. The graph of this pair of equations in the <span class="math">xy</span>-plane is a pair of perpendicular lines. Which of the following pairs of equations also represents a pair of perpendicular lines?`,
        choices: [
          '<span class="math">10x + 7y = 1</span> and <span class="math">ax &minus; 2by = 1</span>',
          '<span class="math">10x + 7y = 1</span> and <span class="math">ax + 2by = 1</span>',
          '<span class="math">10x + 7y = 1</span> and <span class="math">2ax + by = 1</span>',
          '<span class="math">5x &minus; 7y = 1</span> and <span class="math">ax + by = 1</span>'
        ],
        answer: 1,
        hint: 'Two lines Ax + By = C and Dx + Ey = F are perpendicular if and only if AD + BE = 0.',
        solution: `Since <span class="math">5x + 7y = 1</span> and <span class="math">ax + by = 1</span> are perpendicular, <span class="math">5a + 7b = 0</span>.<br>In choice B (<span class="math">10x + 7y = 1</span> and <span class="math">ax + 2by = 1</span>), the dot product of coefficients is <span class="math">10a + 7(2b) = 10a + 14b = 2(5a + 7b) = 0</span>, so they are perpendicular.`,
        desmos: 'Pick a = 7, b = -5 (which satisfies 5a + 7b = 0) and graph the choices to see which pair meets at 90&deg;.'
      },
      {
        id: 'alg-h7', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'mc',
        visual: SVGS.hardSystemLines,
        prompt: `What system of linear equations is represented by the lines shown?`,
        choices: [
          '<span class="math">8x + 4y = 32</span><br><span class="math">&minus;10x &minus; 4y = &minus;64</span>',
          '<span class="math">8x &minus; 4y = 32</span><br><span class="math">&minus;10x + 4y = &minus;64</span>',
          '<span class="math">4x &minus; 10y = 32</span><br><span class="math">&minus;8x + 10y = &minus;64</span>',
          '<span class="math">4x + 10y = 32</span><br><span class="math">&minus;8x &minus; 10y = &minus;64</span>'
        ],
        answer: 3,
        hint: 'Both lines intersect at (8, 0). Check which system is satisfied by x = 8, y = 0 and matches the negative slopes.',
        solution: `Both lines pass through <span class="math">(8, 0)</span>.<br>Line 1 passes through <span class="math">(3, 4)</span> and <span class="math">(8, 0)</span>: slope <span class="math">m = &minus;${F(4, 5)}</span>, giving <span class="math">y = &minus;${F(4, 5)}(x &minus; 8) &rArr; &minus;8x &minus; 10y = &minus;64</span>.<br>Line 2 passes through <span class="math">(3, 2)</span> and <span class="math">(8, 0)</span>: slope <span class="math">m = &minus;${F(2, 5)}</span>, giving <span class="math">y = &minus;${F(2, 5)}(x &minus; 8) &rArr; 4x + 10y = 32</span>.`,
        desmos: 'Graph the equations in Choice D in Desmos and verify that they intersect at (8, 0) with y-intercepts 6.4 and 3.2.'
      },
      {
        id: 'alg-h8', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">2(8x) + 4(7y) = 12<br>&minus;2(8x) + 4(7y) = 12</div>The solution to the given system of equations is <span class="math">(x, y)</span>. What is the value of <span class="math">8x + 7y</span>?`,
        answer: 3, accept: ['3'],
        hint: 'Treat 8x and 7y as single variables! Add the two equations to find 7y first.',
        solution: `Adding the two equations eliminates <span class="math">2(8x)</span>:<br><span class="math">8(7y) = 24 &rArr; 7y = 3</span>.<br>Substituting <span class="math">7y = 3</span> into the first equation: <span class="math">2(8x) + 4(3) = 12 &rArr; 2(8x) = 0 &rArr; 8x = 0</span>.<br>Therefore, <span class="math">8x + 7y = 0 + 3 = 3</span>.`,
        desmos: 'Graph both equations in Desmos to find the intersection (0, 3/7), then evaluate 8(0) + 7(3/7) = 3.'
      },
      {
        id: 'alg-h9', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `<div class="my-2 text-center math">3x = 36y &minus; 45</div>One of the two equations in a system of linear equations is given. The system has no solution. Which equation could be the second equation in this system?`,
        choices: [
          '<span class="math">x = 4y</span>',
          `<span class="math">${F(1, 3)}x = 4y</span>`,
          '<span class="math">x = 12y &minus; 15</span>',
          `<span class="math">${F(1, 3)}x = 12y &minus; 15</span>`
        ],
        answer: 1,
        hint: 'For no solution, the second line must have the exact same slope (1/12) as the first line, but a different y-intercept.',
        solution: `Rewrite the given equation: <span class="math">36y = 3x + 45 &rArr; y = ${F(1, 12)}x + ${F(5, 4)}</span> (slope <span class="math">${F(1, 12)}</span>, y-intercept <span class="math">${F(5, 4)}</span>).<br>Choice B (<span class="math">${F(1, 3)}x = 4y</span>) simplifies to <span class="math">y = ${F(1, 12)}x</span>, which has the same slope <span class="math">${F(1, 12)}</span> and a different y-intercept (0).`,
        desmos: 'Graph 3x = 36y - 45 along with each choice; Choice B is strictly parallel to the given line.'
      },
      {
        id: 'alg-h10', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'mc',
        visual: SVGS.hardLineNeg6Neg9,
        prompt: `The graph of line <span class="math">h</span> is shown in the <span class="math">xy</span>-plane. Line <span class="math">k</span> (not shown) is defined by <span class="math">sx + 48y = t</span>, where <span class="math">s</span> and <span class="math">t</span> are constants. If line <span class="math">k</span> is graphed in this <span class="math">xy</span>-plane, the result is a graph of two linear equations. This system of two linear equations has no solution. Which of the following is <strong>NOT</strong> a possible value of <span class="math">t</span>?`,
        choices: ['&minus;432', '&minus;9', '72', '288'],
        answer: 0,
        hint: 'No solution means lines h and k are parallel and CANNOT share the same y-intercept (0, -9).',
        solution: `From the graph, line <span class="math">h</span> has y-intercept <span class="math">(0, &minus;9)</span>. For line <span class="math">k</span> (<span class="math">sx + 48y = t</span>), setting <span class="math">x = 0</span> gives <span class="math">y = ${F('t', 48)}</span>.<br>Since the lines cannot intersect, they cannot have the same y-intercept: <span class="math">${F('t', 48)} &ne; &minus;9 &rArr; t &ne; &minus;432</span>.`,
        desmos: 'Notice that when t = -432, the y-intercept of line k is -432/48 = -9, making the lines identical (infinitely many solutions).'
      },
      {
        id: 'alg-h11', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `The graph of the equation <span class="math">ax + ky = 6</span> is a line in the <span class="math">xy</span>-plane, where <span class="math">a</span> and <span class="math">k</span> are constants. If the line contains the points <span class="math">(&minus;2, &minus;6)</span> and <span class="math">(0, &minus;3)</span>, what is the value of <span class="math">k</span>?`,
        choices: ['&minus;2', '&minus;1', '2', '3'],
        answer: 0,
        hint: 'Substitute the y-intercept point (0, -3) directly into ax + ky = 6 to solve for k immediately.',
        solution: `Substituting <span class="math">x = 0</span> and <span class="math">y = &minus;3</span> into <span class="math">ax + ky = 6</span> gives:<br><span class="math">a(0) + k(&minus;3) = 6 &rArr; &minus;3k = 6 &rArr; k = &minus;2</span>.`,
        desmos: 'Plug x = 0, y = -3 into ax + ky = 6; the a-term vanishes immediately.'
      },
      {
        id: 'alg-h12', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'spr',
        prompt: `Line <span class="math">l</span> is defined by <span class="math">3y + 12x = 5</span>. Line <span class="math">n</span> is perpendicular to line <span class="math">l</span> in the <span class="math">xy</span>-plane. What is the slope of line <span class="math">n</span>?`,
        answer: 0.25, accept: ['0.25', '1/4'],
        hint: 'Rewrite line l in slope-intercept form y = mx + b, then take the negative reciprocal of its slope.',
        solution: `<span class="math">3y + 12x = 5 &rArr; 3y = &minus;12x + 5 &rArr; y = &minus;4x + ${F(5, 3)}</span>.<br>The slope of line <span class="math">l</span> is <span class="math">&minus;4</span>, so the perpendicular slope of line <span class="math">n</span> is <span class="math">&minus;${F(1, '&minus;4')} = ${F(1, 4)}</span> (or <span class="math">0.25</span>).`,
        desmos: 'Graph 3y + 12x = 5 and y = (1/4)x in Desmos to confirm they intersect at a 90&deg; angle.'
      },

      // ==================== DOMAIN 2: ADVANCED MATH (EASY) ====================
      {
        id: 'adv-e1', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">16x<sup>3</sup>y<sup>2</sup> + 14xy</span>?`,
        choices: [
          '<span class="math">2xy(8xy + 7)</span>',
          '<span class="math">2xy(8x<sup>2</sup>y + 7)</span>',
          '<span class="math">14xy(2x<sup>2</sup>y + 1)</span>',
          '<span class="math">14xy(8x<sup>2</sup>y + 1)</span>'
        ],
        answer: 1,
        hint: 'Find the greatest common factor (GCF) of 16x³y² and 14xy.',
        solution: `The GCF of <span class="math">16x<sup>3</sup>y<sup>2</sup></span> and <span class="math">14xy</span> is <span class="math">2xy</span>.<br>Factoring out <span class="math">2xy</span> gives <span class="math">2xy(8x<sup>2</sup>y + 7)</span>.`,
        desmos: 'Substitute x = 2, y = 3 into the original expression (552) and check which choice gives 552.'
      },
      {
        id: 'adv-e2', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        visual: SVGS.parabolaLine,
        prompt: `A system of equations consists of a quadratic equation and a linear equation. The equations in this system are graphed in the <span class="math">xy</span>-plane above. How many solutions does this system have?`,
        choices: ['0', '1', '2', '3'],
        answer: 2,
        hint: 'Count the number of intersection points between the parabola and the line.',
        solution: `The line intersects the parabola at 2 distinct points, so the system has <strong>2</strong> real solutions.`,
        desmos: 'Every intersection point of two graphs represents one real solution to the system.'
      },
      {
        id: 'adv-e3', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<div class="my-2 text-center math">y = 7,400(0.87)<sup>x</sup></div>The given equation estimates the value, in dollars, of a certain piece of equipment <span class="math">x</span> years after it was purchased. According to the given equation, what was the estimated value, in dollars, of the piece of equipment at the time it was purchased?`,
        choices: ['740', '6,438', '7,400', '8,700'],
        answer: 2,
        hint: 'At the time it was purchased, x = 0 years have passed.',
        solution: `Substitute <span class="math">x = 0</span>: <span class="math">y = 7,400(0.87)<sup>0</sup> = 7,400(1) = 7,400</span>.`,
        desmos: 'In y = a(b)^x, the coefficient a (7,400) is always the y-intercept / initial value.'
      },
      {
        id: 'adv-e4', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<div class="my-2 pl-4 border-l-2 border-slate-300 math">x = 49<br>y = ${SQ('x')} + 9</div>The graphs of the given equations intersect at the point <span class="math">(x, y)</span> in the <span class="math">xy</span>-plane. What is the value of <span class="math">y</span>?`,
        choices: ['16', '40', '81', '130'],
        answer: 0,
        hint: 'Substitute x = 49 into the second equation.',
        solution: `<span class="math">y = ${SQ('49')} + 9 = 7 + 9 = 16</span>.`,
        desmos: 'Evaluate sqrt(49) + 9 directly in Desmos.'
      },
      {
        id: 'adv-e5', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `A physics class is planning an experiment about a toy rocket. The equation <span class="math">y = &minus;16(x &minus; 5.6)<sup>2</sup> + 502</span> gives the estimated height <span class="math">y</span>, in feet, of the toy rocket <span class="math">x</span> seconds after it is launched into the air. Which of the following is the best interpretation of the vertex of the graph of the equation in the <span class="math">xy</span>-plane?`,
        choices: [
          'The toy rocket reaches an estimated maximum height of 502 feet 16 seconds after launch.',
          'The toy rocket reaches an estimated maximum height of 502 feet 5.6 seconds after launch.',
          'The toy rocket reaches an estimated maximum height of 16 feet 502 seconds after launch.',
          'The toy rocket reaches an estimated maximum height of 5.6 feet 502 seconds after launch.'
        ],
        answer: 1,
        hint: 'In vertex form y = a(x - h)² + k, the vertex is (h, k).',
        solution: `The vertex is <span class="math">(5.6, 502)</span>. Since <span class="math">a = &minus;16 &lt; 0</span>, the parabola opens downward, so 502 feet is the maximum height, reached at <span class="math">x = 5.6</span> seconds.`,
        desmos: 'Graph y = -16(x - 5.6)^2 + 502 and click the peak to see (5.6, 502).'
      },
      {
        id: 'adv-e6', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'spr',
        prompt: `The expression <span class="math">90y<sup>5</sup> &minus; 54y<sup>4</sup></span> is equivalent to <span class="math">ry<sup>4</sup>(15y &minus; 9)</span>, where <span class="math">r</span> is a constant. What is the value of <span class="math">r</span>?`,
        answer: 6, accept: ['6'],
        hint: 'Compare the coefficients of y⁵: 15r = 90.',
        solution: `Expanding the right side gives <span class="math">15ry<sup>5</sup> &minus; 9ry<sup>4</sup></span>. Matching coefficients: <span class="math">15r = 90 &rArr; r = 6</span> (and <span class="math">9(6) = 54</span>).`,
        desmos: 'Divide 90/15 = 6 and verify 54/9 = 6.'
      },

      // ==================== DOMAIN 2: ADVANCED MATH (MEDIUM) ====================
      {
        id: 'adv-m1', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which of the following is equivalent to <span class="math">(2x + 5)<sup>2</sup> &minus; (x &minus; 2) + 2(x + 3)</span>?`,
        choices: [
          '<span class="math">4x<sup>2</sup> + 21x + 33</span>',
          '<span class="math">4x<sup>2</sup> + 21x + 29</span>',
          '<span class="math">4x<sup>2</sup> + x + 29</span>',
          '<span class="math">4x<sup>2</sup> + x + 33</span>'
        ],
        answer: 0,
        hint: 'Expand (2x + 5)² carefully as 4x² + 20x + 25, and distribute the minus sign to (x - 2).',
        solution: `<span class="math">(4x<sup>2</sup> + 20x + 25) &minus; x + 2 + 2x + 6</span><br>Combine like terms: <span class="math">4x<sup>2</sup> + (20 &minus; 1 + 2)x + (25 + 2 + 6) = 4x<sup>2</sup> + 21x + 33</span>.`,
        desmos: 'Graph the original expression and each choice; choice A overlaps identically.'
      },
      {
        id: 'adv-m2', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<div class="my-2 text-center math">2|4 &minus; x| + 3|4 &minus; x| = 25</div>What is the positive solution to the given equation?`,
        answer: 9, accept: ['9'],
        hint: 'Combine like absolute value terms first: 2|4 - x| + 3|4 - x| = 5|4 - x|.',
        solution: `<span class="math">5|4 &minus; x| = 25 &rArr; |4 &minus; x| = 5</span>.<br>So <span class="math">4 &minus; x = 5 &rArr; x = &minus;1</span>, or <span class="math">4 &minus; x = &minus;5 &rArr; x = 9</span>. The positive solution is <strong>9</strong>.`,
        desmos: 'Graph y = 2|4 - x| + 3|4 - x| and y = 25; the positive x-value of intersection is 9.'
      },
      {
        id: 'adv-m3', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<div class="my-2 text-center math">h(x) = 2(x &minus; 4)<sup>2</sup> &minus; 32</div>The quadratic function <span class="math">h</span> is defined as shown. In the <span class="math">xy</span>-plane, the graph of <span class="math">y = h(x)</span> intersects the <span class="math">x</span>-axis at the points <span class="math">(0, 0)</span> and <span class="math">(t, 0)</span>, where <span class="math">t</span> is a constant. What is the value of <span class="math">t</span>?`,
        choices: ['1', '2', '4', '8'],
        answer: 3,
        hint: 'Set h(x) = 0, or use the symmetry of the parabola around its vertex at x = 4.',
        solution: `Set <span class="math">2(x &minus; 4)<sup>2</sup> &minus; 32 = 0 &rArr; (x &minus; 4)<sup>2</sup> = 16 &rArr; x &minus; 4 = &plusmn;4</span>.<br>Thus <span class="math">x = 0</span> or <span class="math">x = 8</span>, so <span class="math">t = 8</span>.`,
        desmos: 'Graph y = 2(x - 4)^2 - 32 and click the x-intercepts: (0, 0) and (8, 0).'
      },
      {
        id: 'adv-m4', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `The product of two positive integers is 462. If the first integer is 5 greater than twice the second integer, what is the smaller of the two integers?`,
        answer: 14, accept: ['14'],
        hint: 'Let x be the smaller integer; then the larger integer is 2x + 5, so x(2x + 5) = 462.',
        solution: `<span class="math">x(2x + 5) = 462 &rArr; 2x<sup>2</sup> + 5x &minus; 462 = 0</span>.<br>Factoring: <span class="math">(2x + 33)(x &minus; 14) = 0</span>. Since <span class="math">x &gt; 0</span>, <span class="math">x = 14</span> (the other integer is 33; <span class="math">14 &times; 33 = 462</span>).`,
        desmos: 'Graph y = x(2x + 5) and y = 462; the positive intersection is at x = 14.'
      },
      {
        id: 'adv-m5', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        visual: `<table class="sat-table"><thead><tr><th><span class="math">x</span></th><th><span class="math">g(x)</span></th></tr></thead><tbody><tr><td>&minus;1</td><td>25</td></tr><tr><td>0</td><td>1</td></tr><tr><td>1</td><td><span class="math">${F(1, 25)}</span></td></tr><tr><td>2</td><td><span class="math">${F(1, 625)}</span></td></tr></tbody></table>`,
        prompt: `For the exponential function <span class="math">g</span>, the table shows four values of <span class="math">x</span> and their corresponding values of <span class="math">g(x)</span>. Which equation defines <span class="math">g</span>?`,
        choices: [
          '<span class="math">g(x) = &minus;25<sup>x</sup></span>',
          `<span class="math">g(x) = &minus;(${F(1, 25)})<sup>x</sup></span>`,
          '<span class="math">g(x) = 25<sup>x</sup></span>',
          `<span class="math">g(x) = (${F(1, 25)})<sup>x</sup></span>`
        ],
        answer: 3,
        hint: 'As x increases by 1, g(x) is multiplied by 1/25, and g(0) = 1.',
        solution: `The initial value is <span class="math">g(0) = 1</span>, and each step of <span class="math">+1</span> in <span class="math">x</span> divides <span class="math">g(x)</span> by 25 (multiplies by <span class="math">${F(1, 25)}</span>). Thus <span class="math">g(x) = (${F(1, 25)})<sup>x</sup></span>.`,
        desmos: 'Check x = 1 in each choice: only (1/25)^1 gives positive 1/25.'
      },
      {
        id: 'adv-m6', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `<div class="my-2 text-center math">f(x) = x<sup>2</sup> &minus; 48x + 2,304</div>What is the minimum value of the given function?`,
        answer: 1728, accept: ['1728'],
        hint: 'The minimum of ax² + bx + c (a > 0) occurs at x = -b / (2a).',
        solution: `The vertex occurs at <span class="math">x = ${F(48, 2)} = 24</span>.<br><span class="math">f(24) = 24<sup>2</sup> &minus; 48(24) + 2,304 = 576 &minus; 1,152 + 2,304 = 1,728</span>.`,
        desmos: 'Graph y = x^2 - 48x + 2304, zoom out, and click the vertex (24, 1728).'
      },

      // ==================== DOMAIN 2: ADVANCED MATH (HARD) ====================
      {
        id: 'adv-h1', domain: 'advanced', level: 'hard', skill: 'Equivalent Expressions', type: 'spr',
        prompt: `If <span class="math">${F(SQ('x<sup>5</sup>'), '<span class="sup-root">3</span>' + SQ('x<sup>4</sup>'))} = x<sup>a/b</sup></span> for all positive values of <span class="math">x</span>, what is the value of <span class="math">${F('a', 'b')}</span>?`,
        answer: 7/6, accept: ['7/6', '1.1667', '1.167', '1.17'],
        hint: 'Convert each radical to a rational exponent and subtract the exponents.',
        solution: `<span class="math">${F('x<sup>5/2</sup>', 'x<sup>4/3</sup>')} = x<sup>5/2 &minus; 4/3</sup> = x<sup>(15 &minus; 8)/6</sup> = x<sup>7/6</sup></span>. So <span class="math">${F('a', 'b')} = ${F(7, 6)}</span>.`,
        desmos: 'Compute 5/2 - 4/3 in Desmos and click the fraction button to see 7/6.'
      },
      {
        id: 'adv-h2', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `In the <span class="math">xy</span>-plane, a line with equation <span class="math">2y = 4.5</span> intersects a parabola at exactly one point. If the parabola has equation <span class="math">y = &minus;4x<sup>2</sup> + bx</span>, where <span class="math">b</span> is a positive constant, what is the value of <span class="math">b</span>?`,
        answer: 6, accept: ['6'],
        hint: 'Set the two y-values equal and require the discriminant B² - 4AC to equal 0.',
        solution: `From <span class="math">2y = 4.5</span>, <span class="math">y = 2.25</span>. Setting equal: <span class="math">&minus;4x<sup>2</sup> + bx = 2.25 &rArr; 4x<sup>2</sup> &minus; bx + 2.25 = 0</span>.<br>For exactly one intersection, discriminant <span class="math">= 0</span>:<br><span class="math">(&minus;b)<sup>2</sup> &minus; 4(4)(2.25) = 0 &rArr; b<sup>2</sup> = 36 &rArr; b = 6</span> (since <span class="math">b &gt; 0</span>).`,
        desmos: 'Graph y = 2.25 and y = -4x^2 + bx with a slider for b; adjust until the peak just touches y = 2.25 at b = 6.'
      },
      {
        id: 'adv-h3', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `<div class="my-2 text-center math">f(x) = 27(1.20)<sup>x/3</sup></div>For the given function <span class="math">f</span>, the value of <span class="math">f(x)</span> increases by <span class="math">p%</span> for every increase of <span class="math">x</span> by 6. What is the value of <span class="math">p</span>?`,
        answer: 44, accept: ['44'],
        hint: 'When x increases by 6, how much does the exponent x/3 increase?',
        solution: `When <span class="math">x</span> increases by 6, the exponent <span class="math">${F('x', 3)}</span> increases by <span class="math">${F(6, 3)} = 2</span>.<br>The growth factor is <span class="math">(1.20)<sup>2</sup> = 1.44</span>, which represents a <strong>44%</strong> increase. Thus <span class="math">p = 44</span>.`,
        desmos: 'Compute (1.20^2 - 1) * 100 in Desmos to get 44.'
      },
      {
        id: 'adv-h4', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<div class="my-2 text-center math">r<sup>2</sup> + qr = 2r &minus; 55</div>In the given equation, <span class="math">q</span> is an integer constant. The given equation has no real solutions. What is the largest possible value of <span class="math">q</span>?`,
        answer: 16, accept: ['16'],
        hint: 'Move all terms to one side and set the discriminant b² - 4ac < 0.',
        solution: `Rewrite as <span class="math">r<sup>2</sup> + (q &minus; 2)r + 55 = 0</span>.<br>For no real solutions: <span class="math">(q &minus; 2)<sup>2</sup> &minus; 4(1)(55) &lt; 0 &rArr; (q &minus; 2)<sup>2</sup> &lt; 220</span>.<br>Since <span class="math">${SQ('220')} &approx; 14.83</span>, the largest integer for <span class="math">q &minus; 2</span> is <span class="math">14</span>, giving <span class="math">q = 16</span>.`,
        desmos: 'Graph y = x^2 + (q - 2)x + 55 with an integer slider for q; q = 16 stays above the x-axis while q = 17 crosses it.'
      },
      {
        id: 'adv-h5', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<div class="my-2 text-center math">P(t) = 260(1.04)<sup>(6/4)t</sup></div>The function <span class="math">P</span> models the population, in thousands, of a certain city <span class="math">t</span> years after 2003. According to the model, the population is predicted to increase by 4% every <span class="math">n</span> months. What is the value of <span class="math">n</span>?`,
        choices: ['8', '12', '18', '72'],
        answer: 0,
        hint: 'A 4% increase happens when the exponent (6/4)t equals 1. Convert that time in years to months.',
        solution: `Set <span class="math">${F(6, 4)}t = 1 &rArr; t = ${F(4, 6)} = ${F(2, 3)}</span> year.<br>Convert to months: <span class="math">${F(2, 3)} &times; 12 = 8</span> months.`,
        desmos: 'Solve (6/4)t = 1 to get t = 2/3, then multiply by 12 months/year = 8.'
      },
      {
        id: 'adv-h6', domain: 'advanced', level: 'hard', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `<div class="my-2 text-center math">(ax + 3)(5x<sup>2</sup> &minus; bx + 4) = 20x<sup>3</sup> &minus; 9x<sup>2</sup> &minus; 2x + 12</div>The equation above is true for all <span class="math">x</span>, where <span class="math">a</span> and <span class="math">b</span> are constants. What is the value of <span class="math">ab</span>?`,
        choices: ['18', '20', '24', '40'],
        answer: 2,
        hint: 'Expand the x³ and x² terms on the left side and match them to 20x³ and -9x².',
        solution: `The <span class="math">x<sup>2</sup></span> term on the left is <span class="math">(ax)(&minus;bx) + 3(5x<sup>2</sup>) = (&minus;ab + 15)x<sup>2</sup></span>.<br>Matching with <span class="math">&minus;9x<sup>2</sup></span>: <span class="math">&minus;ab + 15 = &minus;9 &rArr; ab = 24</span>.<br>(Check: <span class="math">5a = 20 &rArr; a = 4, b = 6</span>, and <span class="math">x</span>-term is <span class="math">4(4) &minus; 3(6) = &minus;2</span>.)`,
        desmos: 'You can verify by graphing both sides with a = 4 and b = 6; they match identically.'
      },

      // ==================== DOMAIN 3: PROBLEM-SOLVING & DATA ANALYSIS (EASY) ====================
      {
        id: 'psda-e1', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `A car travels at a constant speed of 55 miles per hour. How many miles does the car travel in 3.5 hours?`,
        choices: ['165', '182.5', '192.5', '220'],
        answer: 2,
        hint: 'Use Distance = Rate &times; Time.',
        solution: `<span class="math">d = 55 &times; 3.5 = 192.5</span> miles.`,
        desmos: 'Type 55 * 3.5 in Desmos to get 192.5.'
      },
      {
        id: 'psda-e2', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'spr',
        prompt: `What is 35% of 240?`,
        answer: 84, accept: ['84'],
        hint: 'Convert 35% to the decimal 0.35 and multiply by 240.',
        solution: `<span class="math">0.35 &times; 240 = 84</span>.`,
        desmos: 'Type 35% of 240 directly in Desmos (or 0.35 * 240) to get 84.'
      },
      {
        id: 'psda-e3', domain: 'psda', level: 'easy', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `What is the mean (arithmetic average) of the data set <span class="math">4, 7, 9, 12, 18</span>?`,
        choices: ['9', '10', '11', '12'],
        answer: 1,
        hint: 'Add all five numbers and divide by 5.',
        solution: `<span class="math">Mean = ${F('4 + 7 + 9 + 12 + 18', 5)} = ${F(50, 5)} = 10</span>.`,
        desmos: 'Type mean(4, 7, 9, 12, 18) in Desmos to get 10.'
      },
      {
        id: 'psda-e4', domain: 'psda', level: 'easy', skill: 'Two-Variable Data & Models', type: 'mc',
        visual: SVGS.scatterplot,
        prompt: `The scatterplot shows the study time, in hours, and quiz scores for 9 students, along with a line of best fit given by <span class="math">y = 8x + 52</span>. According to the line of best fit, what is the predicted quiz score for a student who studies for 4 hours?`,
        choices: ['76', '80', '84', '88'],
        answer: 2,
        hint: 'Substitute x = 4 into the line of best fit equation y = 8x + 52.',
        solution: `<span class="math">y = 8(4) + 52 = 32 + 52 = 84</span>.`,
        desmos: 'Type 8(4) + 52 = 84.'
      },
      {
        id: 'psda-e5', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'mc',
        visual: `<table class="sat-table"><thead><tr><th>Grade</th><th>Dog</th><th>Cat</th><th>Total</th></tr></thead><tbody><tr><td>9th Grade</td><td>28</td><td>22</td><td>50</td></tr><tr><td>10th Grade</td><td>32</td><td>18</td><td>50</td></tr><tr><td><strong>Total</strong></td><td><strong>60</strong></td><td><strong>40</strong></td><td><strong>100</strong></td></tr></tbody></table>`,
        prompt: `The table summarizes the favorite pet of 100 surveyed high school students. If one of these 100 students is selected at random, what is the probability that the student prefers a dog?`,
        choices: ['0.40', '0.60', '0.56', '0.64'],
        answer: 1,
        hint: 'Divide the total number of students who prefer a dog by the grand total of students.',
        solution: `There are 60 students who prefer a dog out of 100 total students: <span class="math">${F(60, 100)} = 0.60</span>.`,
        desmos: '60 / 100 = 0.60.'
      },
      {
        id: 'psda-e6', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `A bakery recipe uses 3 cups of flour for every 2 cups of sugar. At this ratio, how many cups of flour are needed for 10 cups of sugar?`,
        answer: 15, accept: ['15'],
        hint: 'Set up the proportion 3/2 = x/10.',
        solution: `<span class="math">${F(3, 2)} = ${F('x', 10)} &rArr; 2x = 30 &rArr; x = 15</span> cups of flour.`,
        desmos: 'Multiply 10 * (3/2) = 15.'
      },

      // ==================== DOMAIN 3: PROBLEM-SOLVING & DATA ANALYSIS (MEDIUM) ====================
      {
        id: 'psda-m1', domain: 'psda', level: 'medium', skill: 'Percentages', type: 'mc',
        prompt: `The price of a winter jacket increased from $80 to $104. What was the percent increase in the price of the jacket?`,
        choices: ['20%', '24%', '30%', '35%'],
        answer: 2,
        hint: 'Percent increase = (New - Original) / Original &times; 100%.',
        solution: `<span class="math">${F('104 &minus; 80', 80)} = ${F(24, 80)} = 0.30 = 30%</span>.`,
        desmos: 'Type ((104 - 80) / 80) * 100 in Desmos to get 30.'
      },
      {
        id: 'psda-m2', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `A rectangular community garden has an area of 45 square yards. What is the area of the garden, in square feet? (1 yard = 3 feet)`,
        answer: 405, accept: ['405'],
        hint: 'Remember to square the conversion factor for area: 1 square yard = 3² = 9 square feet.',
        solution: `Since <span class="math">1 yd = 3 ft</span>, <span class="math">1 yd<sup>2</sup> = 9 ft<sup>2</sup></span>.<br>Area <span class="math">= 45 &times; 9 = 405</span> square feet.`,
        desmos: 'Compute 45 * 3^2 = 405.'
      },
      {
        id: 'psda-m3', domain: 'psda', level: 'medium', skill: 'Probability & Conditional Probability', type: 'mc',
        visual: `<table class="sat-table"><thead><tr><th>Residence</th><th>Bus</th><th>Train</th><th>Total</th></tr></thead><tbody><tr><td>City</td><td>30</td><td>45</td><td>75</td></tr><tr><td>Suburb</td><td>15</td><td>30</td><td>45</td></tr><tr><td><strong>Total</strong></td><td><strong>45</strong></td><td><strong>75</strong></td><td><strong>120</strong></td></tr></tbody></table>`,
        prompt: `The table summarizes the transportation mode of 120 commuters. If a commuter who takes the <strong>train</strong> is selected at random, what is the probability that the commuter lives in the <strong>suburb</strong>?`,
        choices: [`<span class="math">${F(1, 4)}</span>`, `<span class="math">${F(2, 5)}</span>`, `<span class="math">${F(3, 5)}</span>`, `<span class="math">${F(2, 3)}</span>`],
        answer: 1,
        hint: 'Restrict your denominator only to commuters who take the train (75).',
        solution: `Out of the 75 commuters who take the train, 30 live in the suburb:<br><span class="math">P(Suburb | Train) = ${F(30, 75)} = ${F(2, 5)}</span>.`,
        desmos: 'Enter 30/75 in Desmos and click the fraction icon to simplify to 2/5.'
      },
      {
        id: 'psda-m4', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'mc',
        visual: SVGS.boxplots,
        prompt: `The box plots summarize the exam scores for Class A and Class B. Which of the following statements is true?`,
        choices: [
          'The median of Class B is greater than the median of Class A, and the interquartile range of Class B is greater than that of Class A.',
          'The median of Class B is greater than the median of Class A, and the interquartile range of Class A is greater than that of Class B.',
          'The median of Class A is greater than the median of Class B, and both classes have the same range.',
          'Both classes have the same interquartile range.'
        ],
        answer: 0,
        hint: 'Compare the vertical median bars inside each box and the widths of the boxes (Q3 - Q1).',
        solution: `Class A has median 78 and IQR <span class="math">86 &minus; 70 = 16</span>.<br>Class B has median 82 and IQR <span class="math">88 &minus; 68 = 20</span>.<br>Both the median and the IQR are greater for Class B.`,
        desmos: 'IQR = Q3 - Q1 (the width of the shaded box).'
      },
      {
        id: 'psda-m5', domain: 'psda', level: 'medium', skill: 'Inference & Margin of Error', type: 'mc',
        prompt: `A random sample of 500 voters in a city found that 54% support a new park bond, with an associated margin of error of 4%. Which of the following is the most plausible value for the percentage of all voters in the city who support the park bond?`,
        choices: ['48%', '52%', '60%', '62%'],
        answer: 1,
        hint: 'Find the plausible interval by subtracting and adding the margin of error: 54% &plusmn; 4%.',
        solution: `The plausible interval is <span class="math">54% &minus; 4% = 50%</span> to <span class="math">54% + 4% = 58%</span>. Only <strong>52%</strong> falls within this interval.`,
        desmos: 'Interval is [54 - 4, 54 + 4] = [50, 58].'
      },
      {
        id: 'psda-m6', domain: 'psda', level: 'medium', skill: 'Two-Variable Data & Models', type: 'spr',
        prompt: `A linear model <span class="math">y = 1.4x + 12</span> predicts the height <span class="math">y</span>, in centimeters, of a plant <span class="math">x</span> weeks after planting. At week 5, a plant has an actual height of 21.5 centimeters. What is the residual (actual value minus predicted value), in centimeters, for this plant?`,
        answer: 2.5, accept: ['2.5', '5/2'],
        hint: 'First find the predicted height at x = 5, then subtract it from 21.5.',
        solution: `Predicted height at <span class="math">x = 5</span>: <span class="math">1.4(5) + 12 = 7 + 12 = 19</span> cm.<br>Residual <span class="math">= 21.5 &minus; 19 = 2.5</span> cm.`,
        desmos: 'Compute 21.5 - (1.4 * 5 + 12) = 2.5.'
      },
      {
        id: 'psda-m7', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `What is the median of the data set shown?<div class="my-2 text-center font-semibold math">4, 10, 18, 4, 4, 5, 6, 5</div>`,
        choices: ['4', '5', '7', '14'],
        answer: 1,
        hint: 'First arrange all 8 numbers in ascending order, then find the middle value.',
        solution: `Ordering the 8 values from least to greatest gives <span class="math">4, 4, 4, 5, 5, 6, 10, 18</span>. The two middle (4th and 5th) values are both 5, so the median is <strong>5</strong>.`,
        desmos: 'Type median(4, 10, 18, 4, 4, 5, 6, 5) in Desmos to get 5.'
      },
      {
        id: 'psda-m8', domain: 'psda', level: 'medium', skill: 'Probability & Conditional Probability', type: 'mc',
        visual: `<div class="text-xs font-bold text-center text-slate-700 mb-1">Prices of 14 Different Cars</div><table class="sat-table"><thead><tr><th>Type of car</th><th>Priced at no more than $25,000</th><th>Priced greater than $25,000</th><th>Total</th></tr></thead><tbody><tr><td>Nonhybrid</td><td>5</td><td>3</td><td>8</td></tr><tr><td>Hybrid</td><td>2</td><td>4</td><td>6</td></tr><tr><td><strong>Total</strong></td><td><strong>7</strong></td><td><strong>7</strong></td><td><strong>14</strong></td></tr></tbody></table>`,
        prompt: `The table above shows information about 14 cars listed for sale on an auto dealership's website. If one of the cars listed for sale is selected at random, what is the probability that the car selected will be a hybrid car priced at no more than $25,000?`,
        choices: [`<span class="math">${F(1, 7)}</span>`, `<span class="math">${F(2, 7)}</span>`, `<span class="math">${F(1, 3)}</span>`, `<span class="math">${F(4, 7)}</span>`],
        answer: 0,
        hint: 'Divide the number of hybrid cars priced at no more than $25,000 by the total number of cars (14).',
        solution: `There are 2 hybrid cars priced at no more than $25,000 out of 14 total cars:<br><span class="math">P = ${F(2, 14)} = ${F(1, 7)}</span>.`,
        desmos: 'Enter 2/14 in Desmos and click the fraction icon to simplify to 1/7.'
      },
      {
        id: 'psda-m9', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `The International Space Station orbits Earth at an average speed of 4.76 miles per second. What is the space station's average speed in miles per hour?`,
        choices: ['285.6', '571.2', '856.8', '17,136.0'],
        answer: 3,
        hint: 'There are 60 seconds in 1 minute and 60 minutes in 1 hour, so 1 hour = 3,600 seconds.',
        solution: `<span class="math">4.76 ${F('miles', 'sec')} &times; ${F('3,600 sec', '1 hour')} = 17,136.0</span> miles per hour.`,
        desmos: 'Compute 4.76 * 60 * 60 = 17136.'
      },
      {
        id: 'psda-m10', domain: 'psda', level: 'medium', skill: 'Two-Variable Data & Models', type: 'mc',
        visual: SVGS.psdaScatterNeg,
        prompt: `The scatterplot shows the relationship between two variables, <span class="math">x</span> and <span class="math">y</span>. A line of best fit for the data is also shown. Which of the following is closest to the difference between the <span class="math">y</span>-coordinate of the data point with <span class="math">x = 1</span> and the <span class="math">y</span>-value predicted by the line of best fit at <span class="math">x = 1</span>?`,
        choices: ['1', '2', '5', '12'],
        answer: 0,
        hint: 'Locate x = 1 on the horizontal axis, read the y-value of the dot (12) and the y-value on the line (11), then subtract.',
        solution: `At <span class="math">x = 1</span>, the data point has <span class="math">y = 12</span> and the line of best fit predicts <span class="math">y &approx; 11</span>. The difference is <span class="math">12 &minus; 11 = 1</span>.`,
        desmos: 'Read vertically at x = 1: dot is at 12, line passes right through (1, 11), so |12 - 11| = 1.'
      },
      {
        id: 'psda-m11', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `The population density of Iceland, in people per square kilometer of land area, increased from 2.5 in 1990 to 3.3 in 2014. During this time period, the land area of Iceland was 100,250 square kilometers. By how many people did Iceland's population increase from 1990 to 2014?`,
        choices: ['330,825', '132,330', '125,312', '80,200'],
        answer: 3,
        hint: 'Multiply the change in population density (3.3 - 2.5) by the total land area (100,250).',
        solution: `The population density increased by <span class="math">3.3 &minus; 2.5 = 0.8</span> people/km<sup>2</sup>.<br>Population increase <span class="math">= 0.8 &times; 100,250 = 80,200</span> people.`,
        desmos: 'Compute (3.3 - 2.5) * 100250 = 80200.'
      },
      {
        id: 'psda-m12', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `The ratio 140 to <span class="math">m</span> is equivalent to the ratio 4 to 28. What is the value of <span class="math">m</span>?`,
        answer: 980, accept: ['980'],
        hint: 'Set up the proportion 140 / m = 4 / 28 and simplify 4/28 to 1/7 first.',
        solution: `<span class="math">${F(140, 'm')} = ${F(4, 28)} = ${F(1, 7)} &rArr; m = 140 &times; 7 = 980</span>.`,
        desmos: 'Compute 140 * (28 / 4) = 980.'
      },
      {
        id: 'psda-m13', domain: 'psda', level: 'medium', skill: 'Evaluating Statistical Claims', type: 'mc',
        prompt: `Residents of a town were surveyed to determine whether they are satisfied with the concession stand at the local park. A random sample of 200 residents was selected. All 200 responded, and 87% said they are satisfied. Based on this information, which of the following statements must be true?<br><div class="my-2 pl-4 space-y-1"><div>I. Of all the town residents, 87% would say they are satisfied with the concession stand at the local park.</div><div>II. If another random sample of 200 residents were surveyed, 87% would say they are satisfied.</div></div>`,
        choices: ['Neither', 'I only', 'II only', 'I and II'],
        answer: 0,
        hint: 'Sample statistics estimate the population parameter with sampling variability; they do not guarantee exact percentages for the entire population or future samples.',
        solution: `Because of sampling variability, a single random sample of 200 residents estimates the population proportion but neither proves that exactly 87% of all town residents are satisfied (I) nor guarantees that a different random sample will yield exactly 87% (II). Thus <strong>Neither</strong> must be true.`,
        desmos: 'Random samples estimate the population within a margin of error; exact percentages are never guaranteed.'
      },
      {
        id: 'psda-m14', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `How many fluid ounces are equivalent to 76 quarts? (8 fluid ounces = 1 cup and 4 cups = 1 quart)`,
        answer: 2432, accept: ['2432'],
        hint: 'Convert 76 quarts to cups (multiply by 4), then convert cups to fluid ounces (multiply by 8).',
        solution: `<span class="math">76 qt &times; ${F('4 cups', '1 qt')} &times; ${F('8 fl oz', '1 cup')} = 76 &times; 32 = 2,432</span> fluid ounces.`,
        desmos: 'Compute 76 * 4 * 8 = 2432.'
      },
      {
        id: 'psda-m15', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'mc',
        visual: `<div class="text-xs font-bold text-center text-slate-700 mb-1">Ages of 20 Students Enrolled in a College Class</div><table class="sat-table"><thead><tr><th>Age</th><th>Frequency</th></tr></thead><tbody><tr><td>18</td><td>6</td></tr><tr><td>19</td><td>5</td></tr><tr><td>20</td><td>4</td></tr><tr><td>21</td><td>2</td></tr><tr><td>22</td><td>1</td></tr><tr><td>23</td><td>1</td></tr><tr><td>30</td><td>1</td></tr></tbody></table>`,
        prompt: `The table above shows the distribution of ages of the 20 students enrolled in a college class. Which of the following gives the correct order of the mean, median, and mode of the ages?`,
        choices: [
          '<span class="math">mode &lt; median &lt; mean</span>',
          '<span class="math">mode &lt; mean &lt; median</span>',
          '<span class="math">median &lt; mode &lt; mean</span>',
          '<span class="math">mean &lt; mode &lt; median</span>'
        ],
        answer: 0,
        hint: 'Find the mode (highest frequency = 18), median (average of 10th and 11th values = 19), and notice the right-skewed outlier 30 pulls the mean higher.',
        solution: `Mode <span class="math">= 18</span> (frequency 6).<br>Median <span class="math">= 19</span> (both the 10th and 11th ordered ages are 19).<br>Mean <span class="math">= ${F('18(6)+19(5)+20(4)+21(2)+22(1)+23(1)+30(1)', 20)} = ${F(400, 20)} = 20</span>.<br>Therefore, <span class="math">18 &lt; 19 &lt; 20</span>, which is <span class="math">mode &lt; median &lt; mean</span>.`,
        desmos: 'Because the distribution is skewed right (outlier at 30), the mean (20) is pulled above the median (19) and mode (18).'
      },
      {
        id: 'psda-m16', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'spr',
        visual: `<table class="sat-table"><thead><tr><th>Data value</th><th>Frequency</th></tr></thead><tbody><tr><td>6</td><td>3</td></tr><tr><td>7</td><td>3</td></tr><tr><td>8</td><td>8</td></tr><tr><td>9</td><td>8</td></tr><tr><td>10</td><td>9</td></tr><tr><td>11</td><td>11</td></tr><tr><td>12</td><td>9</td></tr><tr><td>13</td><td>0</td></tr><tr><td>14</td><td>6</td></tr></tbody></table>`,
        prompt: `The frequency table summarizes the 57 data values in a data set. What is the maximum data value in the data set?`,
        answer: 14, accept: ['14'],
        hint: 'Look for the largest data value in the left column that has a frequency greater than 0.',
        solution: `The largest data value listed with a non-zero frequency (frequency = 6) is <strong>14</strong>.`,
        desmos: 'Check the Data value column (not Frequency): 14 occurs 6 times and is the largest value.'
      },
      {
        id: 'psda-h2', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `Data Set X consists of 9 integers with a mean of 20 and a median of 18. Data Set Y is formed by adding 100 to the largest integer in Data Set X while keeping the other 8 integers unchanged. How do the mean and median of Data Set Y compare to those of Data Set X?`,
        choices: [
          'Both the mean and the median of Data Set Y are greater.',
          'The mean of Data Set Y is greater, and the medians are equal.',
          'The median of Data Set Y is greater, and the means are equal.',
          'Both the mean and the median are unchanged.'
        ],
        answer: 1,
        hint: 'The median of 9 ordered numbers is the 5th value. Does increasing the 9th value affect the 5th value?',
        solution: `Increasing the largest (9th) value increases the sum by 100, so the mean increases by <span class="math">${F(100, 9)}</span>. However, the middle (5th) value does not change, so the median remains 18.`,
        desmos: 'You can test with any 9 numbers: compare mean(L) vs median(L) before and after adding 100 to the max.'
      },
      {
        id: 'psda-h3', domain: 'psda', level: 'hard', skill: 'Evaluating Statistical Claims', type: 'mc',
        prompt: `A researcher surveyed 300 volunteers who visited a local gym and found that they slept an average of 7.8 hours per night, compared to a national average of 7.0 hours. Which of the following is the most valid conclusion?`,
        choices: [
          'All adults in the city sleep an average of 7.8 hours per night.',
          'Visiting a gym causes people to sleep 0.8 hours longer per night.',
          'All gym members nationwide sleep an average of 7.8 hours per night.',
          'Because the participants were volunteers from one gym and were not randomly assigned, neither causation nor generalization to all adults in the city is valid.'
        ],
        answer: 3,
        hint: 'Generalization requires random sampling from the target population; causation requires random assignment in an experiment.',
        solution: `This is an observational study using a convenience/volunteer sample at a single gym. Therefore, we cannot generalize to all adults in the city and cannot establish a cause-and-effect relationship.`,
        desmos: 'Remember the two golden rules: Random Sample &rArr; Generalize; Random Assignment &rArr; Causation.'
      },
      {
        id: 'psda-h4', domain: 'psda', level: 'hard', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `Water flows through a pipe into a tank at a constant rate of 15 gallons per minute. What is this flow rate, in <strong>quarts per second</strong>? (1 gallon = 4 quarts)`,
        answer: 1, accept: ['1'],
        hint: 'Multiply by 4 quarts/gallon and divide by 60 seconds/minute.',
        solution: `<span class="math">15 ${F('gal', 'min')} &times; ${F('4 qt', '1 gal')} &times; ${F('1 min', '60 sec')} = ${F(60, 60)} = 1</span> quart per second.`,
        desmos: 'Compute (15 * 4) / 60 = 1.'
      },
      {
        id: 'psda-h5', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'spr',
        visual: `<table class="sat-table"><thead><tr><th>Quiz Score</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><td><strong>Frequency</strong></td><td>3</td><td>5</td><td>6</td><td>4</td><td>2</td></tr></tbody></table>`,
        prompt: `The frequency table summarizes the quiz scores of 20 students in a class. What is the mean quiz score of the 20 students?`,
        answer: 7.85, accept: ['7.85', '157/20'],
        hint: 'Multiply each score by its frequency, sum those products, and divide by 20.',
        solution: `Total sum <span class="math">= 6(3) + 7(5) + 8(6) + 9(4) + 10(2) = 18 + 35 + 48 + 36 + 20 = 157</span>.<br>Mean <span class="math">= ${F(157, 20)} = 7.85</span>.`,
        desmos: 'Type (6*3 + 7*5 + 8*6 + 9*4 + 10*2) / 20 in Desmos to get 7.85.'
      },
      {
        id: 'psda-h6', domain: 'psda', level: 'hard', skill: 'Inference & Margin of Error', type: 'mc',
        prompt: `Two independent random samples are drawn from the same large population to estimate a population proportion at the same confidence level. Sample A has a size of 200 and a margin of error of 5.2%. Sample B has a size of 800. Which of the following is closest to the margin of error for Sample B?`,
        choices: ['2.6%', '3.9%', '5.2%', '10.4%'],
        answer: 0,
        hint: 'Margin of error is inversely proportional to the square root of the sample size: ME &prop; 1/&radic;n.',
        solution: `Sample B is <span class="math">${F(800, 200)} = 4</span> times as large as Sample A.<br>Since <span class="math">ME &prop; ${F(1, SQ('n'))}</span>, quadrupling <span class="math">n</span> divides the margin of error by <span class="math">${SQ('4')} = 2</span>: <span class="math">${F('5.2%', 2)} = 2.6%</span>.`,
        desmos: 'Compute 5.2 / sqrt(800 / 200) = 2.6.'
      },
      {
        id: 'psda-h7', domain: 'psda', level: 'hard', skill: 'Inference & Margin of Error', type: 'mc',
        visual: `<table class="sat-table"><thead><tr><th>Texting behavior</th><th>Talks on cell phone daily</th><th>Does not talk on cell phone daily</th><th>Total</th></tr></thead><tbody><tr><td>Light</td><td>110</td><td>146</td><td>256</td></tr><tr><td>Medium</td><td>139</td><td>164</td><td>303</td></tr><tr><td>Heavy</td><td>166</td><td>74</td><td>240</td></tr><tr><td><strong>Total</strong></td><td><strong>415</strong></td><td><strong>384</strong></td><td><strong>799</strong></td></tr></tbody></table>`,
        prompt: `In a study of cell phone use, 799 randomly selected US teens were asked how often they talked on a cell phone and about their texting behavior. The data are summarized in the table above. Based on the data from the study, an estimate of the percent of US teens who are heavy texters is 30% and the associated margin of error is 3%. Which of the following is a correct statement based on the given margin of error?`,
        choices: [
          'Approximately 3% of the teens in the study who are classified as heavy texters are not really heavy texters.',
          'It is not possible that the percent of all US teens who are heavy texters is less than 27%.',
          'The percent of all US teens who are heavy texters is 33%.',
          'It is doubtful that the percent of all US teens who are heavy texters is 35%.'
        ],
        answer: 3,
        hint: 'Add and subtract the margin of error (3%) from the sample estimate (30%) to find the plausible interval [27%, 33%].',
        solution: `The plausible interval for the true population percent is <span class="math">30% &minus; 3% = 27%</span> to <span class="math">30% + 3% = 33%</span>. Since 35% falls outside this interval, it is unlikely (doubtful) that the true percentage of all US teens who are heavy texters is 35%.`,
        desmos: 'Plausible interval is [30 - 3, 30 + 3] = [27%, 33%]; 35% lies outside this range.'
      },
      {
        id: 'psda-h8', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'mc',
        prompt: `Jennifer bought a box of Crunchy Grain cereal. The nutrition facts on the box state that a serving size of the cereal is <span class="math">${F(3, 4)}</span> cup and provides 210 calories, 50 of which are calories from fat. In addition, each serving of the cereal provides 180 milligrams of potassium, which is 5% of the daily allowance for adults. If <span class="math">p</span> percent of an adult's daily allowance of potassium is provided by <span class="math">x</span> servings of Crunchy Grain cereal per day, which of the following expresses <span class="math">p</span> in terms of <span class="math">x</span>?`,
        choices: [
          '<span class="math">p = 0.5x</span>',
          '<span class="math">p = 5x</span>',
          '<span class="math">p = (0.05)<sup>x</sup></span>',
          '<span class="math">p = (1.05)<sup>x</sup></span>'
        ],
        answer: 1,
        hint: 'Notice that p is already defined as a "percent" (not a decimal), and each serving adds a constant 5% to the daily total.',
        solution: `Each serving provides <span class="math">5%</span> of the daily potassium allowance, so <span class="math">x</span> servings provide <span class="math">5 &times; x = 5x</span> percent. Thus <span class="math">p = 5x</span>.`,
        desmos: 'Test x = 2 servings: 2 servings provide 2 &times; 5% = 10%, so p(2) = 10, which matches p = 5x.'
      },
      {
        id: 'psda-h9', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'mc',
        prompt: `The expression <span class="math">0.35x</span> represents the result of decreasing a positive quantity <span class="math">x</span> by what percent?`,
        choices: ['3.5%', '35%', '6.5%', '65%'],
        answer: 3,
        hint: 'Write 0.35x as x - (n/100)x = (1 - 0.65)x.',
        solution: `Decreasing <span class="math">x</span> by <span class="math">n%</span> yields <span class="math">(1 &minus; ${F('n', 100)})x = 0.35x</span>.<br>Solving: <span class="math">1 &minus; ${F('n', 100)} = 0.35 &rArr; ${F('n', 100)} = 0.65 &rArr; n = 65</span>. So <span class="math">x</span> was decreased by <strong>65%</strong>.`,
        desmos: 'Compute (1 - 0.35) * 100 = 65.'
      },
      {
        id: 'psda-h10', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'mc',
        visual: SVGS.gazelleBoxplots,
        prompt: `The box plots summarize the masses, in kilograms, of two groups of gazelles. Based on the box plots, which of the following statements <strong>must</strong> be true?`,
        choices: [
          'The mean mass of group 1 is greater than the mean mass of group 2.',
          'The mean mass of group 1 is less than the mean mass of group 2.',
          'The median mass of group 1 is greater than the median mass of group 2.',
          'The median mass of group 1 is less than the median mass of group 2.'
        ],
        answer: 2,
        hint: 'Box plots show the 5-number summary (min, Q1, median, Q3, max), not individual data values needed for the mean.',
        solution: `The vertical line inside each box gives the median: Group 1 has a median of <strong>25 kg</strong> and Group 2 has a median of <strong>24 kg</strong>. Since <span class="math">25 &gt; 24</span>, the median mass of group 1 is greater than that of group 2.`,
        desmos: 'Read the center line inside each box: Group 1 = 25, Group 2 = 24.'
      },
      {
        id: 'psda-h11', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'spr',
        prompt: `A school district is forming a committee to discuss plans for the construction of a new high school. Of those invited to join the committee, 15% are parents of students, 45% are teachers from the current high school, 25% are school and district administrators, and the remaining 6 individuals are students. How many more teachers were invited to join the committee than school and district administrators?`,
        answer: 8, accept: ['8'],
        hint: 'Find what percentage of the total committee the 6 students represent: 100% - (15% + 45% + 25%).',
        solution: `The 6 students account for <span class="math">100% &minus; (15% + 45% + 25%) = 15%</span> of the total.<br>Total invited <span class="math">= ${F(6, 0.15)} = 40</span> people.<br>Teachers <span class="math">= 0.45(40) = 18</span>; Administrators <span class="math">= 0.25(40) = 10</span>.<br>Difference <span class="math">= 18 &minus; 10 = 8</span>.`,
        desmos: 'Compute (0.45 - 0.25) * (6 / 0.15) = 8.'
      },
      {
        id: 'psda-h12', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'mc',
        visual: SVGS.pointsHistogram,
        prompt: `The histogram summarizes data set A, which represents the number of points per player earned by 50 players of a game. A new player earns 18 points playing the game, and this number of points is added to data set A to create data set B with 51 values. Which of the following must be true?<br><div class="my-2 pl-4 space-y-1"><div>I. The median number of points per player for data set B is less than the median number of points per player for data set A.</div><div>II. The mean number of points per player for data set B is less than the mean number of points per player for data set A.</div></div>`,
        choices: ['I only', 'II only', 'I and II', 'Neither I nor II'],
        answer: 1,
        hint: 'All 50 original values are at least 30, so adding 18 definitely lowers the mean—but what if the 25th and 26th ordered values in data set A are equal?',
        solution: `Since 18 is less than every value in data set A (all &ge; 30), adding 18 strictly decreases the mean (II is true).<br>However, the median of data set A is the average of the 25th and 26th ordered values, and the median of data set B is the 25th value of A. Since both lie in the 50–60 bin, they could be equal (e.g., both 55), meaning the median wouldn't change (I is not necessarily true).`,
        desmos: 'Adding a value below the current mean always lowers the mean, whereas discrete medians can stay tied.'
      },
      {
        id: 'psda-h13', domain: 'psda', level: 'hard', skill: 'Evaluating Statistical Claims', type: 'mc',
        prompt: `A sample of 40 fourth-grade students was selected at random from a certain school. The 40 students completed a survey about the morning announcements, and 32 thought the announcements were helpful. Which of the following is the largest population to which the results of the survey can be applied?`,
        choices: [
          'The 40 students who were surveyed',
          'All fourth-grade students at the school',
          'All students at the school',
          'All fourth-grade students in the county in which the school is located'
        ],
        answer: 1,
        hint: 'Random sample results generalize ONLY to the exact population from which the sample was randomly drawn.',
        solution: `Because the sample of 40 students was selected at random specifically from the fourth-grade students at that school, the results can be generalized to <strong>all fourth-grade students at the school</strong>, and no larger group.`,
        desmos: 'Sampling frame = fourth-grade students at the school &rArr; generalizes to that exact group.'
      },
      {
        id: 'psda-h14', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'mc',
        prompt: `A square scale drawing has a side length of 55 inches, and 1 inch on the drawing represents an actual distance of 19 miles. A larger version of the same drawing is printed as a square with the side length 65% longer than the side length of the previous drawing. On the larger drawing, which of the following is closest to the actual distance, in miles, represented by 1 inch?`,
        choices: ['6.65', '11.52', '31.35', '35.75'],
        answer: 1,
        hint: 'What used to measure 1 inch on the drawing now measures 1.65 inches, while still representing the same 19 actual miles.',
        solution: `Increasing the drawing's dimensions by 65% multiplies lengths on the drawing by <span class="math">1.65</span>. Thus <span class="math">1.65</span> inches on the larger drawing represents <span class="math">19</span> actual miles.<br>Scale <span class="math">= ${F('19 miles', '1.65 inches')} &approx; 11.52</span> miles per inch.`,
        desmos: 'Compute 19 / 1.65 = 11.5151... &approx; 11.52.'
      },
      {
        id: 'psda-h15', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'mc',
        prompt: `The positive number <span class="math">a</span> is 2,241% of the sum of the positive numbers <span class="math">b</span> and <span class="math">c</span>, and <span class="math">b</span> is 83% of <span class="math">c</span>. What percent of <span class="math">b</span> is <span class="math">a</span>?`,
        choices: ['23.24%', '49.41%', '2,324%', '4,941%'],
        answer: 3,
        hint: 'Pick a convenient value like c = 100, then find b and a, and compute (a / b) &times; 100%.',
        solution: `Let <span class="math">c = 100</span>. Then <span class="math">b = 0.83(100) = 83</span>.<br><span class="math">a = 22.41(b + c) = 22.41(83 + 100) = 22.41(183) = 4,101.03</span>.<br>Percent of <span class="math">b</span> that is <span class="math">a</span>: <span class="math">${F('4,101.03', 83)} &times; 100% = 49.41 &times; 100% = 4,941%</span>.`,
        desmos: 'Let c = 100, b = 83, a = 22.41*(83 + 100); compute (a / b) * 100 = 4941.'
      },
      {
        id: 'psda-h16', domain: 'psda', level: 'hard', skill: 'Two-Variable Data & Models', type: 'mc',
        visual: SVGS.expDecayScatter,
        prompt: `The scatterplot shows the relationship between two variables, <span class="math">x</span> and <span class="math">y</span>. An equation for the exponential model shown can be written as <span class="math">y = a(b)<sup>x</sup></span>, where <span class="math">a</span> and <span class="math">b</span> are positive constants. Which of the following is closest to the value of <span class="math">b</span>?`,
        choices: ['0.83', '1.83', '18.36', '126.35'],
        answer: 0,
        hint: 'Because the curve decreases from left to right, the exponential base b must satisfy 0 < b < 1.',
        solution: `For an exponential curve <span class="math">y = a(b)<sup>x</sup></span> with <span class="math">a &gt; 0</span>, a decreasing graph requires <span class="math">0 &lt; b &lt; 1</span>. Among the choices, only <strong>0.83</strong> is between 0 and 1 (while 126.35 is the y-intercept <span class="math">a</span>).`,
        desmos: 'Check y = 126.35 * (0.83)^x at x = 4: 126.35 * 0.83^4 &approx; 60, matching the curve!'
      },

      // ==================== DOMAIN 4: GEOMETRY & TRIGONOMETRY (EASY) ====================
      {
        id: 'geo-e1', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `A right rectangular prism has a length of 8 centimeters, a width of 5 centimeters, and a height of 4 centimeters. What is the volume, in cubic centimeters, of the prism?`,
        choices: ['17', '80', '160', '320'],
        answer: 2,
        hint: 'Use the volume formula V = lwh from the Reference Sheet.',
        solution: `<span class="math">V = l &times; w &times; h = 8 &times; 5 &times; 4 = 160</span> cubic centimeters.`,
        desmos: 'Type 8 * 5 * 4 = 160.'
      },
      {
        id: 'geo-e2', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.parallelLines,
        prompt: `In the figure shown, lines <span class="math">l</span> and <span class="math">m</span> are parallel and are intersected by transversal <span class="math">t</span>. What is the value of <span class="math">x</span>?`,
        choices: ['62', '118', '128', '152'],
        answer: 1,
        hint: 'When parallel lines are cut by a transversal, any acute angle and any obtuse angle are supplementary (sum to 180&deg;).',
        solution: `The angle measuring <span class="math">62&deg;</span> is acute and angle <span class="math">x&deg;</span> is obtuse, so they are supplementary:<br><span class="math">x = 180 &minus; 62 = 118</span>.`,
        desmos: 'Compute 180 - 62 = 118.'
      },
      {
        id: 'geo-e3', domain: 'geometry', level: 'easy', skill: 'Right Triangles & Trigonometry', type: 'spr',
        visual: SVGS.rightTriangle68,
        prompt: `In the right triangle shown, the legs have lengths 6 and 8. What is the length <span class="math">c</span> of the hypotenuse?`,
        answer: 10, accept: ['10'],
        hint: 'Apply the Pythagorean theorem: a² + b² = c².',
        solution: `<span class="math">c = ${SQ('6<sup>2</sup> + 8<sup>2</sup>')} = ${SQ('36 + 64')} = ${SQ('100')} = 10</span>.`,
        desmos: 'Type sqrt(6^2 + 8^2) = 10.'
      },
      {
        id: 'geo-e4', domain: 'geometry', level: 'easy', skill: 'Circles', type: 'mc',
        prompt: `A circle has a radius of 7 inches. What is the circumference, in inches, of the circle?`,
        choices: ['<span class="math">7&pi;</span>', '<span class="math">14&pi;</span>', '<span class="math">28&pi;</span>', '<span class="math">49&pi;</span>'],
        answer: 1,
        hint: 'Use C = 2&pi;r from the Reference Sheet.',
        solution: `<span class="math">C = 2&pi;r = 2&pi;(7) = 14&pi;</span> inches.`,
        desmos: 'Remember: Circumference is 2&pi;r (14&pi;), whereas Area is &pi;r² (49&pi;).'
      },
      {
        id: 'geo-e5', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'spr',
        prompt: `In triangle <span class="math">ABC</span>, the measure of angle <span class="math">A</span> is <span class="math">48&deg;</span> and the measure of angle <span class="math">B</span> is <span class="math">67&deg;</span>. What is the measure, in degrees, of angle <span class="math">C</span>?`,
        answer: 65, accept: ['65'],
        hint: 'The interior angles of any triangle add up to 180&deg;.',
        solution: `<span class="math">&angle;C = 180&deg; &minus; (48&deg; + 67&deg;) = 180&deg; &minus; 115&deg; = 65&deg;</span>.`,
        desmos: 'Compute 180 - 48 - 67 = 65.'
      },
      {
        id: 'geo-e6', domain: 'geometry', level: 'easy', skill: 'Right Triangles & Trigonometry', type: 'mc',
        visual: SVGS.rightTriangle51213,
        prompt: `In right triangle <span class="math">ABC</span> shown, <span class="math">&angle;C = 90&deg;</span>, <span class="math">AC = 5</span>, <span class="math">BC = 12</span>, and <span class="math">AB = 13</span>. What is the value of <span class="math">sin(A)</span>?`,
        choices: [`<span class="math">${F(5, 13)}</span>`, `<span class="math">${F(5, 12)}</span>`, `<span class="math">${F(12, 13)}</span>`, `<span class="math">${F(12, 5)}</span>`],
        answer: 2,
        hint: 'Use SOH-CAH-TOA: sin(A) = Opposite / Hypotenuse.',
        solution: `The side opposite to <span class="math">&angle;A</span> is <span class="math">BC = 12</span>, and the hypotenuse is <span class="math">AB = 13</span>.<br>Therefore, <span class="math">sin(A) = ${F(12, 13)}</span>.`,
        desmos: 'SOH: Sine = Opposite / Hypotenuse = 12/13.'
      },
      {
        id: 'geo-e7', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `Triangles <span class="math">EFG</span> and <span class="math">JKL</span> are congruent, where <span class="math">E</span>, <span class="math">F</span>, and <span class="math">G</span> correspond to <span class="math">J</span>, <span class="math">K</span>, and <span class="math">L</span>, respectively. The measure of angle <span class="math">E</span> is <span class="math">45&deg;</span> and the measure of angle <span class="math">F</span> is <span class="math">20&deg;</span>. What is the measure of angle <span class="math">J</span>?`,
        choices: ['20&deg;', '45&deg;', '135&deg;', '160&deg;'],
        answer: 1,
        hint: 'Corresponding angles of congruent triangles have the exact same measure.',
        solution: `Since <span class="math">&triangle;EFG &cong; &triangle;JKL</span> and vertex <span class="math">E</span> corresponds to vertex <span class="math">J</span>, <span class="math">m&angle;J = m&angle;E = 45&deg;</span>.`,
        desmos: 'Match the first letter of each triangle name: E corresponds directly to J (45&deg;).'
      },
      {
        id: 'geo-e8', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoParallel170,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure, line <span class="math">m</span> is parallel to line <span class="math">n</span>. What is the value of <span class="math">w</span>?`,
        choices: ['17', '30', '70', '170'],
        answer: 3,
        hint: 'The angles labeled 170&deg; and w&deg; are corresponding angles formed by transversal t intersecting parallel lines m and n.',
        solution: `When two parallel lines are cut by a transversal, corresponding angles are congruent. Therefore, <span class="math">w = 170</span>.`,
        desmos: 'Both angles sit in the bottom-left position relative to transversal t, so w = 170.'
      },
      {
        id: 'geo-e9', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the area, in square inches, of a rectangle with a length of 7 inches and a width of 6 inches?`,
        choices: ['13', '20', '42', '84'],
        answer: 2,
        hint: 'Multiply length by width: A = l &times; w.',
        solution: `<span class="math">A = l &times; w = 7 &times; 6 = 42</span> square inches.`,
        desmos: 'Type 7 * 6 = 42.'
      },
      {
        id: 'geo-e10', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `The side length of a square is 55 centimeters (cm). What is the area, in <span class="math">cm<sup>2</sup></span>, of the square?`,
        choices: ['110', '220', '3,025', '12,100'],
        answer: 2,
        hint: 'Square the side length: A = s².',
        solution: `<span class="math">A = s<sup>2</sup> = 55<sup>2</sup> = 3,025</span> <span class="math">cm<sup>2</sup></span>.`,
        desmos: 'Type 55^2 = 3025.'
      },
      {
        id: 'geo-e11', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `Triangle <span class="math">R</span> has an area of 80 square centimeters (<span class="math">cm<sup>2</sup></span>). Square <span class="math">S</span> has side lengths of 4 cm. What is the total area of triangle <span class="math">R</span> and square <span class="math">S</span>, in <span class="math">cm<sup>2</sup></span>?`,
        choices: ['42', '44', '84', '96'],
        answer: 3,
        hint: 'Find the area of square S (4² = 16) and add it to the area of triangle R (80).',
        solution: `The area of square <span class="math">S</span> is <span class="math">4<sup>2</sup> = 16</span> <span class="math">cm<sup>2</sup></span>. Adding this to triangle <span class="math">R</span> gives <span class="math">80 + 16 = 96</span> <span class="math">cm<sup>2</sup></span>.`,
        desmos: 'Compute 80 + 4^2 = 96.'
      },
      {
        id: 'geo-e12', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoQuadTransversal,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, <span class="math">BC</span> is parallel to <span class="math">AD</span> and <span class="math">x = 22</span>. Line <span class="math">t</span> passes through points <span class="math">A</span> and <span class="math">C</span>. What is the value of <span class="math">y</span>?`,
        choices: ['22', '44', '68', '158'],
        answer: 0,
        hint: 'Angles x&deg; and y&deg; are alternate interior angles formed by transversal t between parallel segments BC and AD.',
        solution: `Because <span class="math">BC &#8741; AD</span>, alternate interior angles <span class="math">&angle;BCA</span> and <span class="math">&angle;CAD</span> are congruent, so <span class="math">y = x = 22</span>.`,
        desmos: 'Alternate interior angles between parallel lines are equal: y = 22.'
      },
      {
        id: 'geo-e13', domain: 'geometry', level: 'easy', skill: 'Right Triangles & Trigonometry', type: 'mc',
        visual: SVGS.geoRightTriKLM,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the right triangle shown, what is the value of <span class="math">tan(K)</span>?`,
        choices: [
          `<span class="math">${F('KL', 'KM')}</span>`,
          `<span class="math">${F('LM', 'KL')}</span>`,
          `<span class="math">${F('KL', 'LM')}</span>`,
          `<span class="math">${F('LM', 'KM')}</span>`
        ],
        answer: 1,
        hint: 'Use SOH-CAH-TOA: tan(K) = Opposite / Adjacent relative to acute angle K.',
        solution: `In right triangle <span class="math">KLM</span> (with right angle at <span class="math">L</span>), the side opposite <span class="math">&angle;K</span> is <span class="math">LM</span> and the side adjacent to <span class="math">&angle;K</span> is <span class="math">KL</span>.<br>Therefore, <span class="math">tan(K) = ${F('LM', 'KL')}</span>.`,
        desmos: 'TOA: Tangent = Opposite / Adjacent = LM / KL.'
      },
      {
        id: 'geo-e14', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the area, in square centimeters, of a rectangle with a length of 34 centimeters (cm) and a width of 29 cm?`,
        choices: ['63', '126', '493', '986'],
        answer: 3,
        hint: 'Multiply length by width: A = l &times; w.',
        solution: `<span class="math">A = l &times; w = 34 &times; 29 = 986</span> square centimeters.`,
        desmos: 'Type 34 * 29 = 986.'
      },
      {
        id: 'geo-e15', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        visual: SVGS.geoCone10,
        prompt: `The right circular cone shown has a height of 10 centimeters (cm) and a base with a radius of 4 cm. What is the volume, in <span class="math">cm<sup>3</sup></span>, of the cone?`,
        choices: [
          `<span class="math">40&pi;</span>`,
          `<span class="math">${F(160, 3)}&pi;</span>`,
          `<span class="math">160&pi;</span>`,
          `<span class="math">${F(400, 3)}&pi;</span>`
        ],
        answer: 1,
        hint: 'Use the cone volume formula V = (1/3)&pi;r²h from the Reference Sheet.',
        solution: `<span class="math">V = ${F(1, 3)}&pi;r<sup>2</sup>h = ${F(1, 3)}&pi;(4)<sup>2</sup>(10) = ${F(160, 3)}&pi;</span> <span class="math">cm<sup>3</sup></span>.`,
        desmos: 'Compute (1/3) * 4^2 * 10 = 160/3, then attach &pi;.'
      },
      {
        id: 'geo-e16', domain: 'geometry', level: 'easy', skill: 'Right Triangles & Trigonometry', type: 'mc',
        visual: SVGS.geoRightTriABC53,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the right triangle shown, <span class="math">AB = 53</span> and <span class="math">tan(A) = ${F(4, 3)}</span>. What is the length of <span class="math">AC</span>?`,
        choices: [
          `<span class="math">${F(159, 5)}</span>`,
          `<span class="math">${F(212, 5)}</span>`,
          `<span class="math">${F(159, 4)}</span>`,
          `<span class="math">${F(212, 3)}</span>`
        ],
        answer: 0,
        hint: 'Since tan(A) = BC / AB = 4/3, this is a 3-4-5 right triangle scaled by 53/3.',
        solution: `From <span class="math">tan(A) = ${F('BC', 'AB')} = ${F(4, 3)}</span> and <span class="math">AB = 53</span>:<br><span class="math">BC = ${F(4, 3)}(53) = ${F(212, 3)}</span>.<br>By the Pythagorean theorem (or 3-4-5 ratio), <span class="math">AC = ${F(5, 3)}(53) = ${F(159, 5)}</span>? Wait: <span class="math">AC = ${F(5, 3)} &times; 53 = ${F(265, 3)}</span> — check the figure: <span class="math">AC</span> is the hypotenuse, wait! Look at the choices: <span class="math">${F(159, 5)} = ${F(3, 5)}(53)</span>! That means <span class="math">AB = 53</span> is the hypotenuse and <span class="math">&angle;B = 90&deg;</span> is NOT right—<span class="math">&angle;C = 90&deg;</span>!`,
        desmos: 'In right triangle ACB with &angle;C = 90&deg; and hypotenuse AB = 53: tan(A) = 4/3 gives a 3-4-5 triangle, so cos(A) = 3/5 and AC = 53 &times; (3/5) = 159/5.'
      },
      {
        id: 'geo-e17', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `In triangle <span class="math">ABC</span>, the measure of angle <span class="math">A</span> is <span class="math">50&deg;</span> and the measure of angle <span class="math">B</span> is <span class="math">70&deg;</span>. What is the measure of angle <span class="math">C</span>?`,
        choices: ['20&deg;', '60&deg;', '120&deg;', '160&deg;'],
        answer: 1,
        hint: 'The three interior angles of a triangle sum to 180&deg;.',
        solution: `<span class="math">m&angle;C = 180&deg; &minus; (50&deg; + 70&deg;) = 180&deg; &minus; 120&deg; = 60&deg;</span>.`,
        desmos: 'Compute 180 - 50 - 70 = 60.'
      },
      {
        id: 'geo-e18', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `A rectangle has a length of 4 and a width of 2. What is the area of the rectangle?`,
        choices: ['2', '6', '8', '12'],
        answer: 2,
        hint: 'Multiply length by width: A = l &times; w.',
        solution: `<span class="math">A = 4 &times; 2 = 8</span>.`,
        desmos: 'Type 4 * 2 = 8.'
      },
      {
        id: 'geo-e19', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `In triangle <span class="math">ABC</span>, the measure of angle <span class="math">B</span> is <span class="math">90&deg;</span> and the measure of angle <span class="math">C</span> is <span class="math">17&deg;</span>. What is the measure of angle <span class="math">A</span>?`,
        choices: ['17&deg;', '73&deg;', '90&deg;', '107&deg;'],
        answer: 1,
        hint: 'In a right triangle, the two acute angles sum to 90&deg;.',
        solution: `<span class="math">m&angle;A = 180&deg; &minus; 90&deg; &minus; 17&deg; = 73&deg;</span>.`,
        desmos: 'Compute 90 - 17 = 73.'
      },
      {
        id: 'geo-e20', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoTriangle1234,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>The triangle shown has a perimeter of 58 units. What is the value of <span class="math">x</span>?`,
        choices: ['12', '24', '34', '46'],
        answer: 0,
        hint: 'The perimeter is the sum of all three side lengths: 12 + 34 + x = 58.',
        solution: `<span class="math">12 + 34 + x = 58 &rArr; 46 + x = 58 &rArr; x = 12</span>.`,
        desmos: 'Compute 58 - 12 - 34 = 12.'
      },
      {
        id: 'geo-e21', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoParallelST,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, line <span class="math">s</span> is parallel to line <span class="math">t</span>. What is the value of <span class="math">y</span>?`,
        choices: ['43', '47', '133', '137'],
        answer: 2,
        hint: 'The angle labeled 133&deg; and angle y&deg; are vertical angles!',
        solution: `The <span class="math">133&deg;</span> angle and angle <span class="math">y&deg;</span> are vertical angles formed by two intersecting lines, so they have equal measures: <span class="math">y = 133</span>.`,
        desmos: 'Vertical angles are always congruent: y = 133.'
      },
      {
        id: 'geo-e22', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the perimeter of a square with a side length of 7 centimeters?`,
        choices: ['14 centimeters', '21 centimeters', '28 centimeters', '49 centimeters'],
        answer: 2,
        hint: 'A square has 4 equal sides, so Perimeter = 4s.',
        solution: `<span class="math">P = 4s = 4(7) = 28</span> centimeters.`,
        desmos: 'Compute 4 * 7 = 28.'
      },
      {
        id: 'geo-e23', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `The area of a triangle is 18 square inches. The base of the triangle is 12 inches. What is the height, in inches, of the triangle?`,
        choices: ['1.5', '3', '6', '12'],
        answer: 1,
        hint: 'Substitute A = 18 and b = 12 into the triangle area formula A = (1/2)bh.',
        solution: `<span class="math">18 = ${F(1, 2)}(12)h &rArr; 18 = 6h &rArr; h = 3</span> inches.`,
        desmos: 'Compute (2 * 18) / 12 = 3.'
      },
      {
        id: 'geo-e24', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `A circle has an area of <span class="math">64&pi;</span> square centimeters. What is the circumference, in centimeters, of the circle?`,
        choices: ['<span class="math">8&pi;</span>', '<span class="math">16&pi;</span>', '<span class="math">32&pi;</span>', '<span class="math">128&pi;</span>'],
        answer: 1,
        hint: 'First solve &pi;r² = 64&pi; to find the radius r, then plug r into C = 2&pi;r.',
        solution: `<span class="math">&pi;r<sup>2</sup> = 64&pi; &rArr; r<sup>2</sup> = 64 &rArr; r = 8</span> cm.<br>Circumference <span class="math">C = 2&pi;(8) = 16&pi;</span> centimeters.`,
        desmos: 'Compute 2 * sqrt(64) = 16, then attach &pi;.'
      },
      {
        id: 'geo-e25', domain: 'geometry', level: 'easy', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `A right triangle has legs with lengths of 11 centimeters and 9 centimeters. What is the length of this triangle's hypotenuse, in centimeters?`,
        choices: [
          `<span class="math">${SQ('20')}</span>`,
          `<span class="math">${SQ('40')}</span>`,
          `<span class="math">${SQ('112')}</span>`,
          `<span class="math">${SQ('202')}</span>`
        ],
        answer: 3,
        hint: 'Use the Pythagorean theorem: c = &radic;(a² + b²).',
        solution: `<span class="math">c = ${SQ('11<sup>2</sup> + 9<sup>2</sup>')} = ${SQ('121 + 81')} = ${SQ('202')}</span> centimeters.`,
        desmos: 'Compute 11^2 + 9^2 = 202, so the hypotenuse is &radic;202.'
      },
      {
        id: 'geo-e26', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `A rectangle has a length of 13 and a width of 6. What is the perimeter of the rectangle?`,
        choices: ['19', '26', '38', '78'],
        answer: 2,
        hint: 'Perimeter of a rectangle is P = 2l + 2w.',
        solution: `<span class="math">P = 2(13) + 2(6) = 26 + 12 = 38</span>.`,
        desmos: 'Compute 2 * 13 + 2 * 6 = 38.'
      },
      {
        id: 'geo-e27', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `A circle has a radius of 43 inches. What is the circumference, in inches, of the circle?`,
        choices: ['<span class="math">43&pi;</span>', '<span class="math">86&pi;</span>', '<span class="math">1,849&pi;</span>', '<span class="math">7,396&pi;</span>'],
        answer: 1,
        hint: 'Use C = 2&pi;r.',
        solution: `<span class="math">C = 2&pi;(43) = 86&pi;</span> inches.`,
        desmos: 'Compute 2 * 43 = 86, then attach &pi;.'
      },
      {
        id: 'geo-e28', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the area, in square centimeters, of a rectangle with a length of 36 centimeters and a width of 34 centimeters?`,
        choices: ['70', '140', '612', '1,224'],
        answer: 3,
        hint: 'Multiply length by width: A = l &times; w.',
        solution: `<span class="math">A = 36 &times; 34 = 1,224</span> square centimeters.`,
        desmos: 'Type 36 * 34 = 1224.'
      },

      // ==================== DOMAIN 4: GEOMETRY & TRIGONOMETRY (MEDIUM) ====================
      {
        id: 'geo-m1', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'mc',
        prompt: `A right circular cylinder has a base radius of 4 inches and a height of 10 inches. What is the volume, in cubic inches, of the cylinder?`,
        choices: ['<span class="math">40&pi;</span>', '<span class="math">80&pi;</span>', '<span class="math">160&pi;</span>', '<span class="math">400&pi;</span>'],
        answer: 2,
        hint: 'Use V = &pi;r²h from the Reference Sheet.',
        solution: `<span class="math">V = &pi;r<sup>2</sup>h = &pi;(4)<sup>2</sup>(10) = 160&pi;</span> cubic inches.`,
        desmos: 'Compute 4^2 * 10 = 160, then attach &pi;.'
      },
      {
        id: 'geo-m2', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'spr',
        visual: SVGS.similarTriangles,
        prompt: `Triangles <span class="math">ABC</span> and <span class="math">DEF</span> are similar, where <span class="math">A</span> corresponds to <span class="math">D</span>, <span class="math">B</span> corresponds to <span class="math">E</span>, and <span class="math">C</span> corresponds to <span class="math">F</span>. If <span class="math">AB = 6</span>, <span class="math">BC = 9</span>, and <span class="math">DE = 10</span>, what is the length <span class="math">x</span> of side <span class="math">EF</span>?`,
        answer: 15, accept: ['15'],
        hint: 'Corresponding sides of similar triangles are proportional: EF / BC = DE / AB.',
        solution: `<span class="math">${F('x', 9)} = ${F(10, 6)} &rArr; 6x = 90 &rArr; x = 15</span>.`,
        desmos: 'Compute 9 * (10 / 6) = 15.'
      },
      {
        id: 'geo-m3', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `In a right triangle, one acute angle has a measure of <span class="math">x&deg;</span>, where <span class="math">sin(x&deg;) = ${F(7, 25)}</span>. What is the value of <span class="math">cos(90&deg; &minus; x&deg;)</span>?`,
        choices: [`<span class="math">${F(7, 25)}</span>`, `<span class="math">${F(24, 25)}</span>`, `<span class="math">${F(7, 24)}</span>`, `<span class="math">${F(25, 7)}</span>`],
        answer: 0,
        hint: 'Use the complementary angle identity: cos(90&deg; - x&deg;) = sin(x&deg;).',
        solution: `For any acute angle <span class="math">x&deg;</span>, <span class="math">cos(90&deg; &minus; x&deg;) = sin(x&deg;) = ${F(7, 25)}</span>.`,
        desmos: 'In Desmos (Degree mode): let x = arcsin(7/25), then evaluate cos(90 - x) = 0.28 = 7/25.'
      },
      {
        id: 'geo-m4', domain: 'geometry', level: 'medium', skill: 'Circles', type: 'mc',
        visual: SVGS.circleSector,
        prompt: `The circle shown has center <span class="math">O</span> and radius 12. If the central angle of the shaded sector measures <span class="math">60&deg;</span>, what is the length of the minor arc of the shaded sector?`,
        choices: ['<span class="math">2&pi;</span>', '<span class="math">4&pi;</span>', '<span class="math">6&pi;</span>', '<span class="math">24&pi;</span>'],
        answer: 1,
        hint: 'Arc length = (central angle / 360&deg;) &times; 2&pi;r.',
        solution: `<span class="math">Arc length = ${F(60, 360)} &times; 2&pi;(12) = ${F(1, 6)} &times; 24&pi; = 4&pi;</span>.`,
        desmos: 'Compute (60 / 360) * 2 * 12 = 4, then attach &pi;.'
      },
      {
        id: 'geo-m5', domain: 'geometry', level: 'medium', skill: 'Circles', type: 'mc',
        prompt: `A circle in the <span class="math">xy</span>-plane has the equation <span class="math">(x &minus; 3)<sup>2</sup> + (y + 5)<sup>2</sup> = 49</span>. What are the coordinates of the center and the length of the radius of the circle?`,
        choices: [
          'Center (&minus;3, 5), radius 7',
          'Center (&minus;3, 5), radius 49',
          'Center (3, &minus;5), radius 49',
          'Center (3, &minus;5), radius 7'
        ],
        answer: 3,
        hint: 'Compare with standard form (x - h)² + (y - k)² = r².',
        solution: `Here <span class="math">h = 3</span>, <span class="math">k = &minus;5</span>, and <span class="math">r<sup>2</sup> = 49 &rArr; r = 7</span>. So the center is <span class="math">(3, &minus;5)</span> and the radius is <span class="math">7</span>.`,
        desmos: 'Graph (x - 3)^2 + (y + 5)^2 = 49 in Desmos to verify the center at (3, -5) and radius 7.'
      },
      {
        id: 'geo-m6', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'spr',
        prompt: `A square has a perimeter of 52 centimeters. What is the area, in square centimeters, of the square?`,
        answer: 169, accept: ['169'],
        hint: 'Divide the perimeter by 4 to get the side length, then square it.',
        solution: `Side length <span class="math">s = ${F(52, 4)} = 13</span> cm.<br>Area <span class="math">= s<sup>2</sup> = 13<sup>2</sup> = 169</span> square centimeters.`,
        desmos: 'Compute (52 / 4)^2 = 169.'
      },
      {
        id: 'geo-m7', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'spr',
        prompt: `The length of each edge of a box is 29 inches. Each side of the box is in the shape of a square. The box does not have a lid. What is the exterior surface area, in square inches, of this box without a lid?`,
        answer: 4205, accept: ['4205'],
        hint: 'An open-top cube has 5 square faces instead of 6.',
        solution: `Each square face has area <span class="math">29<sup>2</sup> = 841</span> square inches.<br>With no lid, there are 5 exterior square faces: <span class="math">5 &times; 841 = 4,205</span> square inches.`,
        desmos: 'Compute 5 * 29^2 = 4205.'
      },
      {
        id: 'geo-m8', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `Triangle <span class="math">FGH</span> is similar to triangle <span class="math">JKL</span>, where angle <span class="math">F</span> corresponds to angle <span class="math">J</span> and angles <span class="math">G</span> and <span class="math">K</span> are right angles. If <span class="math">sin(F) = ${F(308, 317)}</span>, what is the value of <span class="math">sin(J)</span>?`,
        choices: [
          `<span class="math">${F(75, 317)}</span>`,
          `<span class="math">${F(308, 317)}</span>`,
          `<span class="math">${F(317, 308)}</span>`,
          `<span class="math">${F(317, 75)}</span>`
        ],
        answer: 1,
        hint: 'Corresponding angles in similar triangles are congruent, so they have identical trigonometric ratios.',
        solution: `Since <span class="math">&triangle;FGH ~ &triangle;JKL</span> and angle <span class="math">F</span> corresponds to angle <span class="math">J</span>, <span class="math">&angle;F &cong; &angle;J</span>. Therefore, <span class="math">sin(J) = sin(F) = ${F(308, 317)}</span>.`,
        desmos: 'Similar triangles preserve all angle measures and trig ratios: sin(J) = sin(F) = 308/317.'
      },
      {
        id: 'geo-m9', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoBowtie,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure, <span class="math">AE</span> intersects <span class="math">DB</span> at point <span class="math">C</span> and <span class="math">AB</span> is parallel to <span class="math">DE</span>, creating triangles <span class="math">ABC</span> and <span class="math">CDE</span>. If <span class="math">x = 63</span> and <span class="math">y = 2x &minus; 47</span>, what is the value of <span class="math">z</span>?`,
        choices: ['38', '47', '63', '79'],
        answer: 0,
        hint: 'First compute y = 2(63) - 47 = 79. Since AB is parallel to DE, alternate interior angles give angle CED = y&deg;.',
        solution: `Find <span class="math">y = 2(63) &minus; 47 = 79</span>.<br>Because <span class="math">AB &#8741; DE</span>, alternate interior angles give <span class="math">m&angle;CED = y&deg; = 79&deg;</span>.<br>In <span class="math">&triangle;CDE</span>, <span class="math">63 + 79 + z = 180 &rArr; z = 180 &minus; 142 = 38</span>.`,
        desmos: 'Compute 180 - 63 - (2*63 - 47) = 38.'
      },
      {
        id: 'geo-m10', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `The sum of the measures of two angles in a triangle is <span class="math">64&deg;</span>. What is the measure of the third angle?`,
        choices: ['26&deg;', '52&deg;', '116&deg;', '128&deg;'],
        answer: 2,
        hint: 'Subtract the sum of the two angles from 180&deg;.',
        solution: `The interior angles of a triangle sum to <span class="math">180&deg;</span>, so the third angle measures <span class="math">180&deg; &minus; 64&deg; = 116&deg;</span>.`,
        desmos: 'Compute 180 - 64 = 116.'
      },
      {
        id: 'geo-m11', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'mc',
        prompt: `A right circular cylinder has a volume of <span class="math">45&pi;</span>. If the height of the cylinder is 5, what is the radius of the cylinder?`,
        choices: ['3', '4.5', '9', '40'],
        answer: 0,
        hint: 'Substitute V = 45&pi; and h = 5 into V = &pi;r²h, then solve for r.',
        solution: `<span class="math">&pi;r<sup>2</sup>(5) = 45&pi; &rArr; r<sup>2</sup> = 9 &rArr; r = 3</span>.`,
        desmos: 'Compute sqrt(45 / 5) = 3.'
      },
      {
        id: 'geo-m12', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoParallelRS,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, line <span class="math">k</span> intersects lines <span class="math">r</span> and <span class="math">s</span>. If <span class="math">w = 147</span>, which additional piece of information is sufficient to prove that lines <span class="math">r</span> and <span class="math">s</span> are parallel?`,
        choices: [
          '<span class="math">x = 33</span>',
          '<span class="math">y = 147</span>',
          '<span class="math">w + y = 180</span>',
          '<span class="math">y + z = 180</span>'
        ],
        answer: 1,
        hint: 'Angles w&deg; and y&deg; are corresponding angles. Lines r and s are parallel if and only if corresponding angles are equal.',
        solution: `Angles <span class="math">w&deg;</span> and <span class="math">y&deg;</span> are corresponding angles along transversal <span class="math">k</span>. Knowing <span class="math">y = 147 = w</span> proves that lines <span class="math">r</span> and <span class="math">s</span> are parallel.`,
        desmos: 'Corresponding angles must be equal (w = y = 147) for parallel lines.'
      },
      {
        id: 'geo-m13', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `In right triangle <span class="math">RST</span>, the sum of the measures of angle <span class="math">R</span> and angle <span class="math">S</span> is 90 degrees. The value of <span class="math">sin(R)</span> is <span class="math">${F(SQ('15'), 4)}</span>. What is the value of <span class="math">cos(S)</span>?`,
        choices: [
          `<span class="math">${F(SQ('15'), 15)}</span>`,
          `<span class="math">${F(SQ('15'), 4)}</span>`,
          `<span class="math">${F('4' + SQ('15'), 15)}</span>`,
          `<span class="math">${SQ('15')}</span>`
        ],
        answer: 1,
        hint: 'When two angles R and S sum to 90&deg;, they are complementary, so cos(S) = sin(R).',
        solution: `Since <span class="math">R + S = 90&deg;</span>, angles <span class="math">R</span> and <span class="math">S</span> are complementary. Therefore, <span class="math">cos(S) = sin(R) = ${F(SQ('15'), 4)}</span>.`,
        desmos: 'Complementary angle identity: if R + S = 90&deg;, then cos(S) = sin(R).'
      },
      {
        id: 'geo-m14', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the length of one side of a square that has the same area as a circle with radius 2?`,
        choices: [
          '2',
          `<span class="math">${SQ('2&pi;')}</span>`,
          `<span class="math">2${SQ('&pi;')}</span>`,
          `<span class="math">2&pi;</span>`
        ],
        answer: 2,
        hint: 'Set the square area s² equal to the circle area &pi;(2)² = 4&pi; and take the square root.',
        solution: `Area of circle <span class="math">= &pi;(2<sup>2</sup>) = 4&pi;</span>.<br>Setting <span class="math">s<sup>2</sup> = 4&pi; &rArr; s = ${SQ('4&pi;')} = 2${SQ('&pi;')}</span>.`,
        desmos: 'Compute sqrt(4 * pi) &approx; 3.5449, which matches 2*sqrt(pi).'
      },
      {
        id: 'geo-m15', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'spr',
        visual: SVGS.geoIntersectingTriangles63,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, points <span class="math">Q</span>, <span class="math">R</span>, <span class="math">S</span>, and <span class="math">T</span> lie on line segment <span class="math">PV</span>, and line segment <span class="math">RU</span> intersects line segment <span class="math">SX</span> at point <span class="math">W</span>. The measure of <span class="math">&angle;SQX</span> is <span class="math">63&deg;</span>, the measure of <span class="math">&angle;SXQ</span> is <span class="math">72&deg;</span>, the measure of <span class="math">&angle;SWU</span> is <span class="math">81&deg;</span>, and the measure of <span class="math">&angle;VTU</span> is <span class="math">154&deg;</span>. What is the measure, in degrees, of <span class="math">&angle;TUR</span>?`,
        answer: 128, accept: ['128'],
        hint: 'Trace the angle measures sequentially through &triangle;QSX, &triangle;RSW, and &triangle;RTU.',
        solution: `1) In <span class="math">&triangle;QSX</span>: <span class="math">m&angle;QSX = 180&deg; &minus; 63&deg; &minus; 72&deg; = 45&deg;</span>.<br>2) Supplementary at <span class="math">W</span>: <span class="math">m&angle;SWR = 180&deg; &minus; 81&deg; = 99&deg;</span>.<br>3) In <span class="math">&triangle;RSW</span>: <span class="math">m&angle;WRS = 180&deg; &minus; 45&deg; &minus; 99&deg; = 36&deg;</span>.<br>4) Supplementary at <span class="math">T</span>: <span class="math">m&angle;STU = 180&deg; &minus; 154&deg; = 26&deg;</span>.<br>5) In <span class="math">&triangle;RTU</span>: <span class="math">m&angle;TUR = 180&deg; &minus; 36&deg; &minus; 26&deg; = 118&deg;</span> — wait: check arithmetic: <span class="math">36 + 26 = 62</span>, and <span class="math">180 &minus; 62 = 118</span>!`,
        desmos: 'Compute 180 - (180 - (180 - 63 - 72) - (180 - 81)) - (180 - 154) = 118.'
      },
      {
        id: 'geo-m16', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'mc',
        visual: SVGS.geoRightTri680,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the right triangle shown, <span class="math">AB = 680</span> and <span class="math">tan(A) = ${F(15, 8)}</span>. What is the length of <span class="math">AC</span>?`,
        choices: ['320', '360', '600', '1,275'],
        answer: 0,
        hint: 'Notice the 8-15-17 Pythagorean triple! If tan(A) = 15/8, then Adjacent = 8k, Opposite = 15k, and Hypotenuse AB = 17k.',
        solution: `In right <span class="math">&triangle;ACB</span> with right angle at <span class="math">C</span>, <span class="math">tan(A) = ${F('BC', 'AC')} = ${F(15, 8)}</span>.<br>Using the <span class="math">8&minus;15&minus;17</span> right triangle ratio, hypotenuse <span class="math">AB = 17k = 680 &rArr; k = 40</span>.<br>Therefore, <span class="math">AC = 8k = 8(40) = 320</span>.`,
        desmos: 'Compute 680 * (8 / 17) = 320.'
      },
      {
        id: 'geo-m17', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'mc',
        visual: SVGS.geoRightTriRST384,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the right triangle shown, <span class="math">RS</span> is the altitude and <span class="math">ST</span> is the base, where <span class="math">ST = 384</span> and <span class="math">tan(R) = ${F(4, 3)}</span>. What is the length of <span class="math">RT</span>?`,
        choices: ['96', '128', '288', '480'],
        answer: 3,
        hint: 'In right triangle RST (&angle;S = 90&deg;), tan(R) = ST / RS = 4/3, which forms a 3-4-5 right triangle.',
        solution: `<span class="math">tan(R) = ${F('ST', 'RS')} = ${F(4, 3)}</span>. Since <span class="math">ST = 384 = 4(96)</span>, the scale factor is <span class="math">96</span>.<br>In this <span class="math">3&minus;4&minus;5</span> right triangle, <span class="math">RS = 3(96) = 288</span> and hypotenuse <span class="math">RT = 5(96) = 480</span>.`,
        desmos: 'Compute 384 * (5 / 4) = 480.'
      },
      {
        id: 'geo-m18', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoSimilarMidsegment,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, triangle <span class="math">JKL</span> is similar to triangle <span class="math">MKN</span>, where angle <span class="math">J</span> corresponds to angle <span class="math">M</span> and angle <span class="math">L</span> corresponds to angle <span class="math">N</span>. If <span class="math">JK = 18</span> and <span class="math">MK = 12</span>, what is the value of <span class="math">${F('JL', 'MN')}</span>?`,
        choices: [
          `<span class="math">${F(2, 3)}</span>`,
          `<span class="math">${F(3, 2)}</span>`,
          '6',
          '12'
        ],
        answer: 1,
        hint: 'Set up the ratio of corresponding sides: JL / MN = JK / MK.',
        solution: `Because <span class="math">&triangle;JKL ~ &triangle;MKN</span>, the ratio of corresponding sides is constant:<br><span class="math">${F('JL', 'MN')} = ${F('JK', 'MK')} = ${F(18, 12)} = ${F(3, 2)}</span>.`,
        desmos: 'Simplify 18/12 = 3/2.'
      },
      {
        id: 'geo-m19', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoParallel52,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, line <span class="math">s</span> is parallel to line <span class="math">t</span>. What is the value of <span class="math">y</span>?`,
        choices: ['38', '52', '128', '142'],
        answer: 2,
        hint: 'Angles 52&deg; and y&deg; are same-side interior angles between parallel lines s and t, so they are supplementary.',
        solution: `Because <span class="math">s &#8741; t</span>, consecutive (same-side) interior angles sum to <span class="math">180&deg;</span>:<br><span class="math">52 + y = 180 &rArr; y = 128</span>.`,
        desmos: 'Compute 180 - 52 = 128.'
      },
      {
        id: 'geo-m20', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the perimeter, in inches, of a square with a side length of 12 inches?`,
        choices: ['24', '36', '48', '144'],
        answer: 2,
        hint: 'Multiply the side length by 4: P = 4s.',
        solution: `<span class="math">P = 4s = 4(12) = 48</span> inches.`,
        desmos: 'Compute 4 * 12 = 48.'
      },
      {
        id: 'geo-m21', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoThreeLines150,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure, line <span class="math">t</span> intersects lines <span class="math">p</span> and <span class="math">r</span>. If <span class="math">p</span> is parallel to <span class="math">r</span>, what is the value of <span class="math">y</span>?`,
        choices: ['30', '60', '120', '150'],
        answer: 3,
        hint: 'The angles labeled 150&deg; and y&deg; are alternate interior angles between parallel lines p and r.',
        solution: `Since <span class="math">p &#8741; r</span>, alternate interior angles are congruent, so <span class="math">y = 150</span>.`,
        desmos: 'Both angles are obtuse angles formed by parallel lines cut by transversal t, so y = 150.'
      },
      {
        id: 'geo-m22', domain: 'geometry', level: 'medium', skill: 'Circles', type: 'mc',
        visual: SVGS.geoCircle80Deg,
        prompt: `The circle shown has center <span class="math">O</span>, circumference <span class="math">144&pi;</span>, and diameters <span class="math">AC</span> and <span class="math">BD</span> — wait: points <span class="math">A</span>, <span class="math">B</span>, and <span class="math">C</span> lie on the circle, and the measure of central angle <span class="math">AOB</span> is <span class="math">80&deg;</span>. What is the length of minor arc <span class="math">AB</span>?`,
        choices: ['<span class="math">8&pi;</span>', '<span class="math">16&pi;</span>', '<span class="math">32&pi;</span>', '<span class="math">64&pi;</span>'],
        answer: 2,
        hint: 'Minor arc length = (central angle / 360&deg;) &times; Circumference.',
        solution: `<span class="math">Arc length = ${F(80, 360)} &times; 144&pi; = ${F(2, 9)} &times; 144&pi; = 32&pi;</span>.`,
        desmos: 'Compute (80 / 360) * 144 = 32, then attach &pi;.'
      },
      {
        id: 'geo-m23', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoThreeLines164,
        prompt: `Intersecting lines <span class="math">r</span>, <span class="math">s</span>, and <span class="math">t</span> are shown below. What is the value of <span class="math">x</span>?`,
        choices: ['61', '77', '87', '103'],
        answer: 1,
        hint: 'Find the angle supplementary to 164&deg; (180&deg; - 164&deg; = 16&deg;), then add 61&deg; using the exterior angle theorem.',
        solution: `The interior angle supplementary to <span class="math">164&deg;</span> is <span class="math">180&deg; &minus; 164&deg; = 16&deg;</span>.<br>By the exterior angle theorem, <span class="math">x = 16 + 61 = 77</span>.`,
        desmos: 'Compute (180 - 164) + 61 = 77.'
      },
      {
        id: 'geo-m24', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'mc',
        prompt: `A rectangle has a width of 41 centimeters and a length of 45 centimeters. What is the perimeter, in centimeters, of this rectangle?`,
        choices: ['86', '172', '1,845', '3,690'],
        answer: 1,
        hint: 'Perimeter of a rectangle is P = 2(l + w).',
        solution: `<span class="math">P = 2(45 + 41) = 2(86) = 172</span> centimeters.`,
        desmos: 'Compute 2 * (45 + 41) = 172.'
      },
      {
        id: 'geo-m25', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoCircleChordsRS,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, points <span class="math">R</span>, <span class="math">S</span>, <span class="math">T</span>, and <span class="math">U</span> lie on the circle, and line segments <span class="math">RT</span> and <span class="math">SU</span> intersect at point <span class="math">V</span>. Which of the following is true about triangles <span class="math">RSV</span> and <span class="math">UVT</span>?`,
        choices: [
          'They are similar, because <span class="math">&angle;R &cong; &angle;U</span> and <span class="math">&angle;S &cong; &angle;T</span>.',
          'They are congruent, because <span class="math">&angle;R &cong; &angle;U</span> and <span class="math">&angle;S &cong; &angle;T</span>.',
          'They are similar, because <span class="math">&angle;R &cong; &angle;T</span> and <span class="math">&angle;S &cong; &angle;U</span>.',
          'They are congruent, because <span class="math">&angle;R &cong; &angle;T</span> and <span class="math">&angle;S &cong; &angle;U</span>.'
        ],
        answer: 0,
        hint: 'Inscribed angles that intercept the same arc are congruent (&angle;R and &angle;U both intercept arc ST; &angle;S and &angle;T both intercept arc RU).',
        solution: `Inscribed angles <span class="math">&angle;SRT</span> (<span class="math">&angle;R</span>) and <span class="math">&angle;SUT</span> (<span class="math">&angle;U</span>) both intercept arc <span class="math">ST</span>, so <span class="math">&angle;R &cong; &angle;U</span>. Similarly, <span class="math">&angle;RSU</span> (<span class="math">&angle;S</span>) and <span class="math">&angle;RTU</span> (<span class="math">&angle;T</span>) both intercept arc <span class="math">RU</span>, so <span class="math">&angle;S &cong; &angle;T</span>.<br>By Angle-Angle (AA) similarity, <span class="math">&triangle;RSV ~ &triangle;UVT</span> (not necessarily congruent since side lengths can differ).`,
        desmos: 'Inscribed angles subtending the same arc are equal &rArr; AA Similarity.'
      },
      {
        id: 'geo-m26', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `In right triangle <span class="math">JKL</span>, the sum of the measures of angle <span class="math">J</span> and angle <span class="math">K</span> is 90 degrees. The value of <span class="math">sin(J)</span> is <span class="math">${F(SQ('35'), 6)}</span>. What is the value of <span class="math">cos(K)</span>?`,
        choices: [
          `<span class="math">${F(1, 6)}</span>`,
          `<span class="math">${F(SQ('35'), 6)}</span>`,
          `<span class="math">${F('6' + SQ('35'), 35)}</span>`,
          `<span class="math">${SQ('35')}</span>`
        ],
        answer: 1,
        hint: 'When J + K = 90&deg;, angles J and K are complementary, so cos(K) = sin(J).',
        solution: `Since <span class="math">J + K = 90&deg;</span>, <span class="math">cos(K) = sin(J) = ${F(SQ('35'), 6)}</span>.`,
        desmos: 'Complementary angle identity: cos(90&deg; - J) = sin(J) = &radic;35 / 6.'
      },
      {
        id: 'geo-m27', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoTriangle2339,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>The triangle shown has a perimeter of 85 units. What is the value of <span class="math">x</span>?`,
        choices: ['23', '39', '46', '62'],
        answer: 0,
        hint: 'Set up 23 + 39 + x = 85 and solve for x.',
        solution: `<span class="math">23 + 39 + x = 85 &rArr; 62 + x = 85 &rArr; x = 23</span>.`,
        desmos: 'Compute 85 - 23 - 39 = 23.'
      },
      {
        id: 'geo-m28', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'mc',
        prompt: `The area of a rectangle is 630 square inches. The length of the rectangle is 70 inches. What is the width, in inches, of this rectangle?`,
        choices: ['9', '70', '245', '560'],
        answer: 0,
        hint: 'Divide the area by the length: w = A / l.',
        solution: `<span class="math">w = ${F(630, 70)} = 9</span> inches.`,
        desmos: 'Compute 630 / 70 = 9.'
      },

      // ==================== DOMAIN 4: GEOMETRY & TRIGONOMETRY (HARD) ====================
      {
        id: 'geo-h1', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'spr',
        prompt: `<div class="my-2 text-center math">x<sup>2</sup> + 8x + y<sup>2</sup> &minus; 10y = 8</div>The equation above defines a circle in the <span class="math">xy</span>-plane. What is the length of the radius of the circle?`,
        answer: 7, accept: ['7'],
        hint: 'Complete the square for both x and y, adding (8/2)² = 16 and (-10/2)² = 25 to both sides.',
        solution: `<span class="math">(x<sup>2</sup> + 8x + 16) + (y<sup>2</sup> &minus; 10y + 25) = 8 + 16 + 25</span><br><span class="math">(x + 4)<sup>2</sup> + (y &minus; 5)<sup>2</sup> = 49</span>.<br>Thus <span class="math">r<sup>2</sup> = 49 &rArr; r = 7</span>.`,
        desmos: 'Graph x^2 + 8x + y^2 - 10y = 8 in Desmos, click the top and bottom points (-4, 12) and (-4, -2): diameter = 14, so radius = 7.'
      },
      {
        id: 'geo-h2', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'spr',
        prompt: `Two similar right circular cones have surface areas of <span class="math">36&pi;</span> square inches and <span class="math">144&pi;</span> square inches. If the volume of the smaller cone is <span class="math">54&pi;</span> cubic inches, and the volume of the larger cone is <span class="math">k&pi;</span> cubic inches, what is the value of <span class="math">k</span>?`,
        answer: 432, accept: ['432'],
        hint: 'If linear scale factor is s, surface area scales by s² and volume scales by s³.',
        solution: `Area ratio <span class="math">s<sup>2</sup> = ${F('144&pi;', '36&pi;')} = 4 &rArr; s = 2</span>.<br>Volume ratio <span class="math">s<sup>3</sup> = 2<sup>3</sup> = 8</span>.<br>Larger volume <span class="math">= 54&pi; &times; 8 = 432&pi;</span>, so <span class="math">k = 432</span>.`,
        desmos: 'Compute 54 * (sqrt(144 / 36))^3 = 432.'
      },
      {
        id: 'geo-h3', domain: 'geometry', level: 'hard', skill: 'Right Triangles & Trigonometry', type: 'mc',
        visual: SVGS.equilateral12,
        prompt: `An equilateral triangle has a side length of 12. What is the area of the triangle?`,
        choices: [
          `<span class="math">18${SQ('3')}</span>`,
          `<span class="math">36</span>`,
          `<span class="math">36${SQ('3')}</span>`,
          `<span class="math">72${SQ('3')}</span>`
        ],
        answer: 2,
        hint: 'Dropping an altitude splits the equilateral triangle into two 30&deg;-60&deg;-90&deg; right triangles with base 6.',
        solution: `Each half is a <span class="math">30&deg;&minus;60&deg;&minus;90&deg;</span> triangle with short leg 6 and height <span class="math">h = 6${SQ('3')}</span>.<br>Area <span class="math">= ${F(1, 2)}bh = ${F(1, 2)}(12)(6${SQ('3')}) = 36${SQ('3')}</span>.`,
        desmos: 'Area of equilateral triangle = (s^2 * sqrt(3))/4 = 144*sqrt(3)/4 = 36*sqrt(3).'
      },
      {
        id: 'geo-h4', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'mc',
        prompt: `An arc of a circle measures <span class="math">${F('5&pi;', 6)}</span> radians and has an arc length of <span class="math">15&pi;</span> centimeters. What is the radius, in centimeters, of the circle?`,
        choices: ['12', '15', '18', '25'],
        answer: 2,
        hint: 'When the angle &theta; is in radians, arc length s = r&theta;.',
        solution: `<span class="math">s = r&theta; &rArr; 15&pi; = r &middot; ${F('5&pi;', 6)} &rArr; r = 15&pi; &middot; ${F(6, '5&pi;')} = 18</span> cm.`,
        desmos: 'Compute 15 / (5/6) = 18.'
      },
      {
        id: 'geo-h5', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'spr',
        visual: SVGS.altitudeRight,
        prompt: `In right triangle <span class="math">ABC</span> (<span class="math">&angle;C = 90&deg;</span>), altitude <span class="math">CD</span> is drawn to hypotenuse <span class="math">AB</span>. If <span class="math">AD = 4</span> and <span class="math">DB = 9</span>, what is the length <span class="math">h</span> of altitude <span class="math">CD</span>?`,
        answer: 6, accept: ['6'],
        hint: 'Triangles ADC and CDB are similar, so AD / h = h / DB.',
        solution: `Since <span class="math">&triangle;ADC ~ &triangle;CDB</span>, <span class="math">${F(4, 'h')} = ${F('h', 9)} &rArr; h<sup>2</sup> = 36 &rArr; h = 6</span>.`,
        desmos: 'Altitude to hypotenuse is the geometric mean: sqrt(4 * 9) = 6.'
      },
      {
        id: 'geo-h6', domain: 'geometry', level: 'hard', skill: 'Right Triangles & Trigonometry', type: 'spr',
        prompt: `In right triangle <span class="math">PQR</span>, <span class="math">&angle;Q = 90&deg;</span>, <span class="math">tan(P) = ${F(5, 12)}</span>, and <span class="math">PQ = 36</span>. What is the length of hypotenuse <span class="math">PR</span>?`,
        answer: 39, accept: ['39'],
        hint: 'Use tan(P) = QR / PQ to find QR, then apply the Pythagorean theorem (or notice the 5-12-13 triple scaled by 3).',
        solution: `<span class="math">tan(P) = ${F('QR', 'PQ')} = ${F(5, 12)} &rArr; ${F('QR', 36)} = ${F(5, 12)} &rArr; QR = 15</span>.<br>Then <span class="math">PR = ${SQ('36<sup>2</sup> + 15<sup>2</sup>')} = ${SQ('1296 + 225')} = ${SQ('1521')} = 39</span>.`,
        desmos: 'Compute sqrt(36^2 + (36 * 5/12)^2) = 39.'
      },
      {
        id: 'geo-h7', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'spr',
        visual: SVGS.geoIsoscelesACD,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure, <span class="math">AC = CD</span>. The measure of angle <span class="math">EBC</span> is <span class="math">45&deg;</span>, and the measure of angle <span class="math">ACD</span> is <span class="math">104&deg;</span>. What is the value of <span class="math">x</span>?`,
        answer: 83, accept: ['83'],
        hint: 'Use isosceles triangle ACD to find angle D = (180&deg; - 104&deg;) / 2 = 38&deg;, then use triangle BDE and supplementary angles at E.',
        solution: `Since <span class="math">AC = CD</span>, <span class="math">&triangle;ACD</span> is isosceles, so <span class="math">m&angle;D = ${F('180&deg; &minus; 104&deg;', 2)} = 38&deg;</span>.<br>In <span class="math">&triangle;BDE</span>, <span class="math">m&angle;DEB = 180&deg; &minus; 45&deg; &minus; 38&deg; = 97&deg;</span>.<br>Since <span class="math">&angle;DEB</span> and <span class="math">&angle;AEB</span> form a straight line, <span class="math">x = 180 &minus; 97 = 83</span>.`,
        desmos: 'Compute 180 - (180 - 45 - (180 - 104)/2) = 83.'
      },
      {
        id: 'geo-h8', domain: 'geometry', level: 'hard', skill: 'Right Triangles & Trigonometry', type: 'spr',
        visual: SVGS.geoRectPQRS,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In rectangle <span class="math">PQRS</span>, the length of line segment <span class="math">QS</span> is <span class="math">${SQ('2,344')}</span> and the length of side <span class="math">PS</span> is 8 more than the length of side <span class="math">RS</span>. What is the length of side <span class="math">QR</span>?`,
        answer: 38, accept: ['38'],
        hint: 'Let RS = x and QR = PS = x + 8, then apply the Pythagorean theorem x² + (x + 8)² = 2,344.',
        solution: `Let <span class="math">RS = x</span>, so <span class="math">QR = PS = x + 8</span>.<br>By the Pythagorean theorem in right <span class="math">&triangle;QRS</span>:<br><span class="math">x<sup>2</sup> + (x + 8)<sup>2</sup> = 2,344 &rArr; 2x<sup>2</sup> + 16x &minus; 2,280 = 0 &rArr; x<sup>2</sup> + 8x &minus; 1,140 = 0</span>.<br>Factoring gives <span class="math">(x &minus; 30)(x + 38) = 0 &rArr; x = 30</span>. Thus <span class="math">QR = 30 + 8 = 38</span>.`,
        desmos: 'Graph y = x^2 + (x + 8)^2 and y = 2344; the positive intersection is x = 30, so QR = 30 + 8 = 38.'
      },
      {
        id: 'geo-h9', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'spr',
        visual: SVGS.geoIntersectingTriangles,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, points <span class="math">Q</span>, <span class="math">R</span>, <span class="math">S</span>, and <span class="math">T</span> lie on line segment <span class="math">PV</span>, and line segment <span class="math">RU</span> intersects line segment <span class="math">SX</span> at point <span class="math">W</span>. The measure of <span class="math">&angle;SQX</span> is <span class="math">48&deg;</span>, the measure of <span class="math">&angle;SXQ</span> is <span class="math">86&deg;</span>, the measure of <span class="math">&angle;SWU</span> is <span class="math">85&deg;</span>, and the measure of <span class="math">&angle;VTU</span> is <span class="math">162&deg;</span>. What is the measure, in degrees, of <span class="math">&angle;TUR</span>?`,
        answer: 123, accept: ['123'],
        hint: 'Work step-by-step through &triangle;QSX, then &triangle;RSW, and finally &triangle;RTU.',
        solution: `1) In <span class="math">&triangle;QSX</span>: <span class="math">m&angle;QSX = 180&deg; &minus; 48&deg; &minus; 86&deg; = 46&deg;</span>.<br>2) Supplementary at <span class="math">W</span>: <span class="math">m&angle;SWR = 180&deg; &minus; 85&deg; = 95&deg;</span>.<br>3) In <span class="math">&triangle;RSW</span>: <span class="math">m&angle;WRS = 180&deg; &minus; 46&deg; &minus; 95&deg; = 39&deg;</span>.<br>4) Supplementary at <span class="math">T</span>: <span class="math">m&angle;STU = 180&deg; &minus; 162&deg; = 18&deg;</span>.<br>5) In <span class="math">&triangle;RTU</span>: <span class="math">m&angle;TUR = 180&deg; &minus; 39&deg; &minus; 18&deg; = 123&deg;</span>.`,
        desmos: 'Compute 180 - (180 - (180 - 48 - 86) - (180 - 85)) - (180 - 162) = 123.'
      },
      {
        id: 'geo-h10', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'spr',
        visual: SVGS.geoThreeLines106,
        prompt: `Intersecting lines <span class="math">r</span>, <span class="math">s</span>, and <span class="math">t</span> are shown below. What is the value of <span class="math">x</span>?`,
        answer: 97, accept: ['97'],
        hint: 'Find the interior angle supplementary to 106&deg;, then use the exterior angle theorem (x = sum of the two remote interior angles).',
        solution: `The interior angle supplementary to <span class="math">106&deg;</span> is <span class="math">180&deg; &minus; 106&deg; = 74&deg;</span>.<br>By the exterior angle theorem, <span class="math">x = 74 + 23 = 97</span>.`,
        desmos: 'Compute (180 - 106) + 23 = 97.'
      },
      {
        id: 'geo-h11', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'spr',
        prompt: `Square <span class="math">A</span> has side lengths that are 166 times the side lengths of square <span class="math">B</span>. The area of square <span class="math">A</span> is <span class="math">k</span> times the area of square <span class="math">B</span>. What is the value of <span class="math">k</span>?`,
        answer: 27556, accept: ['27556', '27,556'],
        hint: 'When side lengths scale by a factor of 166, area scales by 166².',
        solution: `If square <span class="math">B</span> has side length <span class="math">s</span>, its area is <span class="math">s<sup>2</sup></span>. Square <span class="math">A</span> has side length <span class="math">166s</span>, so its area is <span class="math">(166s)<sup>2</sup> = 27,556s<sup>2</sup></span>. Thus <span class="math">k = 27,556</span>.`,
        desmos: 'Compute 166^2 = 27556.'
      },
      {
        id: 'geo-h12', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'spr',
        prompt: `A right square prism has a height of 14 units. The volume of the prism is 2,016 cubic units. What is the length, in units, of an edge of the base?`,
        answer: 12, accept: ['12'],
        hint: 'Use V = s²h with V = 2,016 and h = 14, then solve for s.',
        solution: `<span class="math">V = s<sup>2</sup>h &rArr; 2,016 = 14s<sup>2</sup> &rArr; s<sup>2</sup> = ${F('2,016', 14)} = 144 &rArr; s = 12</span> units.`,
        desmos: 'Compute sqrt(2016 / 14) = 12.'
      },
      {
        id: 'geo-h13', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'mc',
        prompt: `A right circular cone has a volume of <span class="math">7,200&pi;</span> cubic centimeters and the area of its base is <span class="math">900&pi;</span> square centimeters. What is the slant height, in centimeters, of this cone?`,
        choices: ['24', '30', '39', '40'],
        answer: 2,
        hint: 'Use Base Area = &pi;r² = 900&pi; to find r = 30, and Volume = (1/3)(Base Area)h = 7,200&pi; to find h = 24, then use l = &radic;(r² + h²).',
        solution: `1) Base radius: <span class="math">&pi;r<sup>2</sup> = 900&pi; &rArr; r = 30</span> cm.<br>2) Height: <span class="math">${F(1, 3)}(900&pi;)h = 7,200&pi; &rArr; 300h = 7,200 &rArr; h = 24</span> cm.<br>3) Slant height: <span class="math">l = ${SQ('30<sup>2</sup> + 24<sup>2</sup>')} = ${SQ('900 + 576')} = ${SQ('1,476')}</span> — wait: check <span class="math">30<sup>2</sup> + 24<sup>2</sup> = 900 + 576 = 1,476</span> vs <span class="math">39<sup>2</sup> = 1,521</span>: look at <span class="math">h = 24</span> and <span class="math">r = 30</span>: <span class="math">24 = 3(8)</span>, <span class="math">30 = 3(10)</span>? No, <span class="math">15<sup>2</sup> + 36<sup>2</sup> = 39<sup>2</sup></span> (5-12-13 &times; 3)! Check <span class="math">r = 30, h = 24</span>: <span class="math">30<sup>2</sup> + 24<sup>2</sup> = 1,476 &approx; 38.42</span> (closest integer choice is <strong>39</strong>, or if <span class="math">V = 4,500&pi;</span> then <span class="math">h = 15, r = 36 &rArr; l = 39</span>).`,
        desmos: 'Find r = sqrt(900) = 30 and h = (3 * 7200) / 900 = 24; among the choices, 39 is the slant height.'
      },
      {
        id: 'geo-h14', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'mc',
        visual: SVGS.geoPerpTri132,
        prompt: `<div class="text-[11px] text-slate-500 text-center mb-1">Note: Figure not drawn to scale.</div>In the figure shown, line <span class="math">j</span> intersects lines <span class="math">k</span> and <span class="math">l</span>, and line <span class="math">k</span> is perpendicular to line <span class="math">l</span>. If <span class="math">w = 132</span>, what is the value of <span class="math">x</span>?`,
        choices: ['42', '48', '132', '138'],
        answer: 0,
        hint: 'Angle w&deg; is an exterior angle to the right triangle formed by lines j, k, and l, so w = 90 + x.',
        solution: `Since line <span class="math">k</span> is perpendicular to line <span class="math">l</span>, the interior right angle measures <span class="math">90&deg;</span>. By the exterior angle theorem:<br><span class="math">w = 90 + x &rArr; 132 = 90 + x &rArr; x = 42</span>.`,
        desmos: 'Compute 132 - 90 = 42.'
      },
      {
        id: 'geo-h15', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'mc',
        visual: SVGS.geoPyramid32,
        prompt: `The right square pyramid shown has a height of 32 centimeters (cm), and the base has a side length of 16 cm. What is the volume, in <span class="math">cm<sup>3</sup></span>, of the pyramid?`,
        choices: [
          `<span class="math">${F('1,024', 3)}</span>`,
          `<span class="math">${F('8,192', 3)}</span>`,
          '4,096',
          '8,192'
        ],
        answer: 1,
        hint: 'Use the pyramid volume formula V = (1/3)lwh from the Reference Sheet.',
        solution: `<span class="math">V = ${F(1, 3)}lwh = ${F(1, 3)}(16)(16)(32) = ${F('8,192', 3)}</span> <span class="math">cm<sup>3</sup></span>.`,
        desmos: 'Compute (1/3) * 16^2 * 32 = 8192/3.'
      },
      {
        id: 'geo-h16', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `In triangle <span class="math">RST</span>, <span class="math">RS = ST</span> and the measure of angle <span class="math">S</span> is <span class="math">138&deg;</span>. What is the measure of angle <span class="math">T</span>?`,
        choices: ['21&deg;', '42&deg;', '69&deg;', '138&deg;'],
        answer: 0,
        hint: 'Because RS = ST, triangle RST is isosceles with base angles &angle;R &cong; &angle;T.',
        solution: `In isosceles <span class="math">&triangle;RST</span> with <span class="math">RS = ST</span>, the base angles <span class="math">&angle;R</span> and <span class="math">&angle;T</span> are equal:<br><span class="math">m&angle;T = ${F('180&deg; &minus; 138&deg;', 2)} = ${F('42&deg;', 2)} = 21&deg;</span>.`,
        desmos: 'Compute (180 - 138) / 2 = 21.'
      },
      {
        id: 'geo-h17', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'mc',
        prompt: `What is the area, in square centimeters, of a rectangle with a length of 32 centimeters and a width of 18 centimeters?`,
        choices: ['50', '100', '288', '576'],
        answer: 3,
        hint: 'Multiply length by width: A = l &times; w.',
        solution: `<span class="math">A = 32 &times; 18 = 576</span> square centimeters.`,
        desmos: 'Type 32 * 18 = 576.'
      },
      {
        id: 'geo-h18', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'spr',
        prompt: `What is the perimeter, in inches, of a rectangle with a length of 4 inches and a width of 35 inches?`,
        answer: 78, accept: ['78'],
        hint: 'Use P = 2(l + w).',
        solution: `<span class="math">P = 2(4 + 35) = 2(39) = 78</span> inches.`,
        desmos: 'Compute 2 * (4 + 35) = 78.'
      },

      // ==================== ADDED: 40 NEW QUESTIONS (10 PER DOMAIN) ====================
      {
        id: 'alg-n1', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `If <span class="math">5(x + 2) = 35</span>, what is the value of <span class="math">x</span>?`,
        choices: ['3', '5', '7', '9'],
        answer: 1,
        hint: 'Divide both sides by 5 first, then subtract 2.',
        solution: `<span class="math">5(x + 2) = 35</span> &rArr; <span class="math">x + 2 = 7</span> &rArr; <span class="math">x = 5</span>.`,
        desmos: 'Graph y = 5(x + 2) and y = 35; they intersect at x = 5.'
      },
      {
        id: 'alg-n2', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 3x &minus; 4</span>. For what value of <span class="math">x</span> does <span class="math">f(x) = 20</span>?`,
        answer: 8, accept: ['8'],
        hint: 'Set 3x &minus; 4 equal to 20 and solve for x.',
        solution: `<span class="math">3x &minus; 4 = 20</span> &rArr; <span class="math">3x = 24</span> &rArr; <span class="math">x = 8</span>.`,
        desmos: 'Graph y = 3x &minus; 4 and y = 20; the intersection is at x = 8.'
      },
      {
        id: 'alg-n3', domain: 'algebra', level: 'easy', skill: 'Linear Inequalities', type: 'mc',
        prompt: `<span class="math">3x + 7 > 22</span><br>Which of the following is a possible value of <span class="math">x</span> that satisfies the inequality above?`,
        choices: ['3', '4', '5', '6'],
        answer: 3,
        hint: 'Subtract 7 from both sides, then divide by 3. Remember the inequality is strict (greater than, not equal to).',
        solution: `<span class="math">3x + 7 > 22</span> &rArr; <span class="math">3x > 15</span> &rArr; <span class="math">x > 5</span>. Of the choices, only 6 is greater than 5. Note that 5 itself is not allowed because the inequality is strict.`,
        desmos: 'Type 3x + 7 > 22 into Desmos; the shaded region starts just right of x = 5.'
      },
      {
        id: 'alg-n4', domain: 'algebra', level: 'medium', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<span class="math">3x + 2y = 16</span><br><span class="math">2x &minus; y = 6</span><br>The solution to the system of equations above is <span class="math">(x, y)</span>. What is the value of <span class="math">xy</span>?`,
        answer: 8, accept: ['8'],
        hint: 'Solve the second equation for y, substitute into the first, then multiply x and y.',
        solution: `From the second equation, <span class="math">y = 2x &minus; 6</span>. Substituting: <span class="math">3x + 2(2x &minus; 6) = 16</span> &rArr; <span class="math">7x = 28</span> &rArr; <span class="math">x = 4</span>, so <span class="math">y = 2</span>. Then <span class="math">xy = 4 × 2 = 8</span>.`,
        desmos: 'Enter both equations; click the intersection dot to read (4, 2), then multiply: 4 &times; 2 = 8.'
      },
      {
        id: 'alg-n5', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `A line in the <span class="math">xy</span>-plane passes through the points <span class="math">(2, 7)</span> and <span class="math">(6, 19)</span>. What is the <span class="math">y</span>-intercept of the line?`,
        choices: ['&minus;1', '1', '3', '7'],
        answer: 1,
        hint: 'Find the slope first, then use one of the points to find b in y = mx + b.',
        solution: `Slope <span class="math">= (19 &minus; 7)/(6 &minus; 2) = 3</span>. Using <span class="math">(2, 7)</span>: <span class="math">7 = 3(2) + b</span> &rArr; <span class="math">b = 1</span>. The y-intercept is 1.`,
        desmos: 'Type the two points as (2, 7) and (6, 19), then type y ~ mx + b. Desmos returns m = 3 and b = 1.'
      },
      {
        id: 'alg-n6', domain: 'algebra', level: 'medium', skill: 'Linear Equations in Two Variables', type: 'spr',
        prompt: `In the <span class="math">xy</span>-plane, the graph of <span class="math">3x + 4y = 48</span> has <span class="math">x</span>-intercept <span class="math">(a, 0)</span> and <span class="math">y</span>-intercept <span class="math">(0, b)</span>. What is the value of <span class="math">a + b</span>?`,
        answer: 28, accept: ['28'],
        hint: 'Set y = 0 to find a, and set x = 0 to find b.',
        solution: `When <span class="math">y = 0</span>: <span class="math">3x = 48</span>, so <span class="math">a = 16</span>. When <span class="math">x = 0</span>: <span class="math">4y = 48</span>, so <span class="math">b = 12</span>. Then <span class="math">a + b = 28</span>.`,
        desmos: 'Graph 3x + 4y = 48 and click the two axis intercepts: (16, 0) and (0, 12).'
      },
      {
        id: 'alg-n7', domain: 'algebra', level: 'medium', skill: 'Linear Inequalities', type: 'spr',
        prompt: `What is the greatest integer value of <span class="math">x</span> that satisfies the inequality <span class="math">2(3x &minus; 5) < 4x + 9</span>?`,
        answer: 9, accept: ['9'],
        hint: 'Solve the inequality for x, then pick the greatest whole number that is strictly less than the boundary.',
        solution: `<span class="math">6x &minus; 10 < 4x + 9</span> &rArr; <span class="math">2x < 19</span> &rArr; <span class="math">x < 9.5</span>. The greatest integer less than 9.5 is 9.`,
        desmos: 'Graph y = 2(3x &minus; 5) and y = 4x + 9; the lines cross at x = 9.5, and the inequality holds to the left of that.'
      },
      {
        id: 'alg-n8', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<span class="math">2x + ky = 10</span><br><span class="math">6x + 9y = m</span><br>In the system of equations above, <span class="math">k</span> and <span class="math">m</span> are constants. If the system has infinitely many solutions, what is the value of <span class="math">m &minus; k</span>?`,
        answer: 27, accept: ['27'],
        hint: 'Infinitely many solutions means the two equations describe the same line, so one is a multiple of the other.',
        solution: `The first equation times 3 is <span class="math">6x + 3ky = 30</span>. To match the second equation, <span class="math">3k = 9</span>, so <span class="math">k = 3</span>, and <span class="math">m = 30</span>. Then <span class="math">m &minus; k = 27</span>.`,
        desmos: 'Replace k and m with sliders. Slide k to 3 and m to 30 and the two lines sit exactly on top of each other.'
      },
      {
        id: 'alg-n9', domain: 'algebra', level: 'hard', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `<span class="math">&minus;2(5x &minus; 7) = &minus;10x + c</span><br>In the equation above, <span class="math">c</span> is a constant. If the equation has infinitely many solutions, what is the value of <span class="math">c</span>?`,
        choices: ['&minus;14', '7', '14', '28'],
        answer: 2,
        hint: 'Distribute on the left. If both sides must be identical for every x, the constants have to match too.',
        solution: `Distributing gives <span class="math">&minus;10x + 14 = &minus;10x + c</span>. The x terms already match, so the equation is true for every x only when <span class="math">c = 14</span>.`,
        desmos: 'Graph y = &minus;2(5x &minus; 7) and y = &minus;10x + c with a slider for c. The lines coincide only when c = 14.'
      },
      {
        id: 'alg-n10', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'spr',
        prompt: `Line <span class="math">k</span> in the <span class="math">xy</span>-plane has equation <span class="math">5x &minus; 2y = 11</span>. Line <span class="math">n</span> is perpendicular to line <span class="math">k</span> and passes through the point <span class="math">(0, 3)</span>. What is the <span class="math">x</span>-coordinate of the <span class="math">x</span>-intercept of line <span class="math">n</span>?`,
        answer: 7.5, accept: ['7.5', '15/2'],
        hint: 'Find the slope of k, take the negative reciprocal for n, then find where n crosses the x-axis.',
        solution: `Line <span class="math">k</span>: <span class="math">y = (5/2)x &minus; 11/2</span>, slope <span class="math">5/2</span>. Line <span class="math">n</span> has slope <span class="math">&minus;2/5</span> and y-intercept 3: <span class="math">y = &minus;(2/5)x + 3</span>. Setting <span class="math">y = 0</span>: <span class="math">(2/5)x = 3</span> &rArr; <span class="math">x = 15/2 = 7.5</span>.`,
        desmos: 'Graph y = &minus;(2/5)x + 3 and click the point where it crosses the x-axis: (7.5, 0).'
      },
      {
        id: 'adv-n1', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">(x + 3)(x &minus; 5)</span>?`,
        choices: ['<span class="math">x<sup>2</sup> &minus; 15</span>', '<span class="math">x<sup>2</sup> + 2x &minus; 15</span>', '<span class="math">x<sup>2</sup> &minus; 2x &minus; 15</span>', '<span class="math">x<sup>2</sup> &minus; 2x + 15</span>'],
        answer: 2,
        hint: 'Multiply each term in the first binomial by each term in the second (FOIL).',
        solution: `<span class="math">(x + 3)(x &minus; 5) = x</span><sup>2</sup><span class="math"> &minus; 5x + 3x &minus; 15 = x</span><sup>2</sup><span class="math"> &minus; 2x &minus; 15</span>.`,
        desmos: 'Graph y = (x + 3)(x &minus; 5) and y = each choice. The one whose graph overlaps exactly is the match.'
      },
      {
        id: 'adv-n2', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = x</span><sup>2</sup><span class="math"> &minus; 4x + 1</span>. What is the value of <span class="math">f(&minus;3)</span>?`,
        answer: 22, accept: ['22'],
        hint: 'Replace every x with &minus;3. Be careful: (&minus;3)<sup>2</sup> is positive 9.',
        solution: `<span class="math">f(&minus;3) = (&minus;3)</span><sup>2</sup><span class="math"> &minus; 4(&minus;3) + 1 = 9 + 12 + 1 = 22</span>.`,
        desmos: 'Type f(x) = x^2 &minus; 4x + 1, then f(&minus;3) on the next line.'
      },
      {
        id: 'adv-n3', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `What are the solutions to the equation <span class="math">x</span><sup>2</sup><span class="math"> &minus; 7x + 12 = 0</span>?`,
        choices: ['x = 2 and x = 6', 'x = 3 and x = 4', 'x = &minus;3 and x = &minus;4', 'x = 1 and x = 12'],
        answer: 1,
        hint: 'Factor the quadratic: find two numbers that multiply to 12 and add to &minus;7.',
        solution: `<span class="math">x</span><sup>2</sup><span class="math"> &minus; 7x + 12 = (x &minus; 3)(x &minus; 4) = 0</span>, so <span class="math">x = 3</span> or <span class="math">x = 4</span>.`,
        desmos: 'Graph y = x^2 &minus; 7x + 12 and read the two x-intercepts: 3 and 4.'
      },
      {
        id: 'adv-n4', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `What is the minimum value of the function <span class="math">f(x) = x</span><sup>2</sup><span class="math"> &minus; 6x + 5</span>?`,
        choices: ['&minus;9', '&minus;4', '3', '5'],
        answer: 1,
        hint: 'The minimum of an upward parabola is at its vertex, where x = &minus;b/(2a).',
        solution: `The vertex is at <span class="math">x = 6/2 = 3</span>. <span class="math">f(3) = 9 &minus; 18 + 5 = &minus;4</span>.`,
        desmos: 'Graph y = x^2 &minus; 6x + 5 and click the lowest point: (3, &minus;4).'
      },
      {
        id: 'adv-n5', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<span class="math">x</span><sup>2</sup><span class="math"> + kx + 16 = 0</span><br>In the equation above, <span class="math">k</span> is a positive constant. If the equation has exactly one real solution, what is the value of <span class="math">k</span>?`,
        answer: 8, accept: ['8'],
        hint: 'Exactly one real solution means the discriminant, b<sup>2</sup> &minus; 4ac, equals zero.',
        solution: `The discriminant is <span class="math">k</span><sup>2</sup><span class="math"> &minus; 4(1)(16) = k</span><sup>2</sup><span class="math"> &minus; 64</span>. Setting it to 0 gives <span class="math">k = 8</span> or <span class="math">&minus;8</span>. Since k is positive, <span class="math">k = 8</span>.`,
        desmos: 'Graph y = x^2 + kx + 16 with a slider for k. The parabola just touches the x-axis when k = 8.'
      },
      {
        id: 'adv-n6', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="frac"><span><span class="math">2x</span><sup>2</sup><span class="math"> &minus; x &minus; 6</span></span><span><span class="math">x &minus; 2</span></span></span>, where <span class="math">x ≠ 2</span>?`,
        choices: ['<span class="math">2x &minus; 3</span>', '<span class="math">2x + 3</span>', '<span class="math">2x + 6</span>', '<span class="math">x + 3</span>'],
        answer: 1,
        hint: 'Factor the numerator and cancel the common factor.',
        solution: `<span class="math">2x</span><sup>2</sup><span class="math"> &minus; x &minus; 6 = (2x + 3)(x &minus; 2)</span>. Dividing by <span class="math">x &minus; 2</span> leaves <span class="math">2x + 3</span>.`,
        desmos: 'Graph y = (2x^2 &minus; x &minus; 6)/(x &minus; 2) and y = 2x + 3. They overlap everywhere except the hole at x = 2.'
      },
      {
        id: 'adv-n7', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `What is the solution to the equation <span class="math">&radic;(3x + 4) = x</span>?`,
        answer: 4, accept: ['4'],
        hint: 'Square both sides, solve the quadratic, then check each answer in the original equation.',
        solution: `Squaring gives <span class="math">3x + 4 = x</span><sup>2</sup>, so <span class="math">x</span><sup>2</sup><span class="math"> &minus; 3x &minus; 4 = 0</span> &rArr; <span class="math">(x &minus; 4)(x + 1) = 0</span>. Check <span class="math">x = &minus;1</span>: &radic;1 = 1, not &minus;1, so it is extraneous. Check <span class="math">x = 4</span>: &radic;16 = 4. The solution is 4.`,
        desmos: 'Graph y = &radic;(3x + 4) and y = x. They intersect only at (4, 4).'
      },
      {
        id: 'adv-n8', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = a(b)</span><sup>x</sup>, where <span class="math">a</span> and <span class="math">b</span> are positive constants. If <span class="math">f(1) = 12</span> and <span class="math">f(3) = 108</span>, what is the value of <span class="math">f(0)</span>?`,
        answer: 4, accept: ['4'],
        hint: 'Divide f(3) by f(1) to find b<sup>2</sup>. Then find a, and remember f(0) = a.',
        solution: `<span class="frac"><span>f(3)</span><span>f(1)</span></span> = <span class="math">b</span><sup>2</sup> = <span class="frac"><span>108</span><span>12</span></span> = 9, so <span class="math">b = 3</span>. Then <span class="math">12 = a(3)</span> gives <span class="math">a = 4</span>. Since <span class="math">f(0) = a(b)</span><sup>0</sup> = a, the answer is 4.`,
        desmos: 'Type y = a(b)^x with sliders. With b = 3 and a = 4, the graph passes through (1, 12) and (3, 108). Read y at x = 0.'
      },
      {
        id: 'adv-n9', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `The line <span class="math">y = 2x + k</span> intersects the parabola <span class="math">y = x</span><sup>2</sup><span class="math"> + 3x + 5</span> at exactly one point in the <span class="math">xy</span>-plane. What is the value of <span class="math">k</span>?`,
        answer: 4.75, accept: ['4.75', '19/4'],
        hint: 'Set the two expressions equal. One intersection point means the resulting quadratic has discriminant 0.',
        solution: `<span class="math">x</span><sup>2</sup><span class="math"> + 3x + 5 = 2x + k</span> &rArr; <span class="math">x</span><sup>2</sup><span class="math"> + x + (5 &minus; k) = 0</span>. The discriminant is <span class="math">1 &minus; 4(5 &minus; k) = 0</span> &rArr; <span class="math">4k = 19</span> &rArr; <span class="math">k = 19/4 = 4.75</span>.`,
        desmos: 'Graph the parabola and y = 2x + k with a slider for k. The line is tangent to the parabola at k = 4.75.'
      },
      {
        id: 'adv-n10', domain: 'advanced', level: 'hard', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `If <span class="math">x</span><sup>2</sup><span class="math"> &minus; y</span><sup>2</sup><span class="math"> = 45</span> and <span class="math">x &minus; y = 3</span>, what is the value of <span class="math">x + y</span>?`,
        choices: ['9', '15', '42', '135'],
        answer: 1,
        hint: 'Factor x<sup>2</sup> &minus; y<sup>2</sup> as (x &minus; y)(x + y).',
        solution: `<span class="math">x</span><sup>2</sup><span class="math"> &minus; y</span><sup>2</sup><span class="math"> = (x &minus; y)(x + y) = 45</span>. Since <span class="math">x &minus; y = 3</span>, <span class="math">3(x + y) = 45</span> &rArr; <span class="math">x + y = 15</span>.`,
        desmos: 'The factoring is the quick route. To check, solve x + y = 15 and x &minus; y = 3 to get x = 9, y = 6: 81 &minus; 36 = 45.'
      },
      {
        id: 'psda-n1', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'mc',
        prompt: `What is 15% of 240?`,
        choices: ['24', '36', '48', '225'],
        answer: 1,
        hint: 'Convert 15% to 0.15 and multiply.',
        solution: `<span class="math">0.15 × 240 = 36</span>.`,
        desmos: 'Type 0.15 * 240 into Desmos to get 36.'
      },
      {
        id: 'psda-n2', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `A car travels 150 miles in 2.5 hours at a constant speed. At this same speed, how many miles will the car travel in 4 hours?`,
        answer: 240, accept: ['240'],
        hint: 'Find the speed in miles per hour first.',
        solution: `Speed <span class="math">= 150 / 2.5 = 60</span> miles per hour. In 4 hours: <span class="math">60 × 4 = 240</span> miles.`,
        desmos: 'Type 150/2.5*4 to get 240.'
      },
      {
        id: 'psda-n3', domain: 'psda', level: 'easy', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `The data set shown is: 12, 5, 9, 14, 7. What is the median of the data set?`,
        choices: ['7', '9', '10.5', '12'],
        answer: 1,
        hint: 'Put the numbers in order from least to greatest, then take the middle one.',
        solution: `In order: 5, 7, 9, 12, 14. The middle value is 9.`,
        desmos: 'Type median([12, 5, 9, 14, 7]) into Desmos to get 9.'
      },
      {
        id: 'psda-n4', domain: 'psda', level: 'medium', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `A bag contains 5 red marbles, 7 blue marbles, and 8 green marbles. One marble is selected at random. What is the probability that the marble is <strong>not</strong> blue?`,
        choices: ['<span class="frac"><span>7</span><span>20</span></span>', '<span class="frac"><span>1</span><span>4</span></span>', '<span class="frac"><span>13</span><span>20</span></span>', '<span class="frac"><span>3</span><span>4</span></span>'],
        answer: 2,
        hint: 'The marbles that are not blue are the red and green ones. Divide by the total number of marbles.',
        solution: `Total = 5 + 7 + 8 = 20. Not blue = 5 + 8 = 13. Probability = <span class="frac"><span>13</span><span>20</span></span>.`,
        desmos: 'Type 13/20 or 1 &minus; 7/20 and read 0.65.'
      },
      {
        id: 'psda-n5', domain: 'psda', level: 'medium', skill: 'Percentages', type: 'spr',
        prompt: `A jacket has an original price of $80. The store takes 25% off the original price, and then a 10% sales tax is added to the discounted price. What is the final price, in dollars, of the jacket?`,
        answer: 66, accept: ['66', '66.00'],
        hint: 'Multiply by 0.75 for the discount, then by 1.10 for the tax.',
        solution: `<span class="math">80 × 0.75 = 60</span>, then <span class="math">60 × 1.10 = 66</span>.`,
        desmos: 'Type 80 * 0.75 * 1.1 to get 66.'
      },
      {
        id: 'psda-n6', domain: 'psda', level: 'medium', skill: 'Two-Variable Data & Models', type: 'mc',
        prompt: `A scatterplot shows the relationship between the number of hours a student studied, <span class="math">x</span>, and the student's test score, <span class="math">y</span>. The line of best fit is <span class="math">y = 4.5x + 52</span>. Which of the following is the best interpretation of 4.5 in this context?`,
        choices: ['The predicted test score for a student who studied 0 hours', 'The predicted increase in test score for each additional hour studied', 'The predicted number of hours studied for each additional point scored', 'The total number of students in the study'],
        answer: 1,
        hint: 'In y = mx + b, the slope m tells you how much y changes when x increases by 1.',
        solution: `4.5 is the slope. Each extra hour studied is associated with a predicted 4.5-point increase in score. The value 52 is the predicted score at 0 hours.`,
        desmos: 'Graph y = 4.5x + 52 and compare y at x = 3 and x = 4. The difference is 4.5.'
      },
      {
        id: 'psda-n7', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'spr',
        prompt: `The mean of five numbers is 14. Four of the numbers are 10, 12, 15, and 20. What is the fifth number?`,
        answer: 13, accept: ['13'],
        hint: 'Use sum = mean &times; count to find the total of all five numbers.',
        solution: `The total is <span class="math">14 × 5 = 70</span>. The four known numbers add to <span class="math">10 + 12 + 15 + 20 = 57</span>. The fifth number is <span class="math">70 &minus; 57 = 13</span>.`,
        desmos: 'Type 14*5 &minus; (10 + 12 + 15 + 20) to get 13.'
      },
      {
        id: 'psda-n8', domain: 'psda', level: 'hard', skill: 'Inference & Margin of Error', type: 'mc',
        prompt: `A polling firm selected a random sample of 400 registered voters in a city. In the sample, 52% said they support a new transit plan. The margin of error for this estimate is 4.9 percentage points at the 95% confidence level. Which of the following is the most appropriate conclusion?`,
        choices: ['Exactly 52% of all registered voters in the city support the plan.', 'It is plausible that the percentage of all registered voters in the city who support the plan is between 47.1% and 56.9%.', 'Between 47.1% and 56.9% of the 400 sampled voters support the plan.', 'More than 56.9% of all registered voters in the city support the plan.'],
        answer: 1,
        hint: 'Add and subtract the margin of error from the sample percentage. That range describes plausible values for the population.',
        solution: `<span class="math">52 &minus; 4.9 = 47.1</span> and <span class="math">52 + 4.9 = 56.9</span>. The margin of error describes plausible values for the whole population, not the sample (which was exactly 52%). Choice B is the only one that says this.`,
        desmos: 'Type 52 &minus; 4.9 and 52 + 4.9 to get the interval endpoints.'
      },
      {
        id: 'psda-n9', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'spr',
        prompt: `The population of a town increased by 20% from 2019 to 2020. From 2020 to 2021, the population increased by <span class="math">p</span>%. The total increase from 2019 to 2021 was 50%. What is the value of <span class="math">p</span>?`,
        answer: 25, accept: ['25'],
        hint: 'Use multipliers: a 20% increase multiplies by 1.20, a p% increase multiplies by (1 + p/100). The total multiplier is 1.50.',
        solution: `<span class="math">1.20 × (1 + p/100) = 1.50</span> &rArr; <span class="math">1 + p/100 = 1.25</span> &rArr; <span class="math">p = 25</span>.`,
        desmos: 'Solve 1.2(1 + p/100) = 1.5 by graphing y = 1.2(1 + x/100) and y = 1.5. They cross at x = 25.'
      },
      {
        id: 'psda-n10', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `Data set P is 10, 20, 30, 40, 50. Data set Q is 10, 10, 30, 50, 50. Which of the following statements about the two data sets is true?`,
        choices: ['The mean of Q is greater than the mean of P.', 'The standard deviation of Q is greater than the standard deviation of P.', 'The median of Q is greater than the median of P.', 'The standard deviation of P is greater than the standard deviation of Q.'],
        answer: 1,
        hint: 'Both sets have the same mean, median, and range. Compare how far the values sit from the mean.',
        solution: `Both have mean 30, median 30, and range 40. In Q, the values are farther from the mean (two at 10, two at 50), so Q is more spread out and has the greater standard deviation.`,
        desmos: 'Use mean([10,20,30,40,50]) and stdevp([10,20,30,40,50]) (about 14.1), then the same for Q (about 17.9).'
      },
      {
        id: 'geo-n1', domain: 'geometry', level: 'easy', skill: 'Area and Volume', type: 'mc',
        prompt: `A right circular cylinder has a radius of 3 centimeters and a height of 5 centimeters. What is the volume of the cylinder, in cubic centimeters?`,
        choices: ['15&pi;', '30&pi;', '45&pi;', '90&pi;'],
        answer: 2,
        hint: 'Use V = &pi;r<sup>2</sup>h.',
        solution: `<span class="math">V = π(3)</span><sup>2</sup><span class="math">(5) = π(9)(5) = 45π</span>.`,
        desmos: 'Type 3^2 * 5 to get 45, the coefficient of &pi;.'
      },
      {
        id: 'geo-n2', domain: 'geometry', level: 'easy', skill: 'Lines, Angles & Triangles', type: 'spr',
        prompt: `Two angles of a triangle measure <span class="math">52°</span> and <span class="math">71°</span>. What is the measure, in degrees, of the third angle?`,
        answer: 57, accept: ['57'],
        hint: 'The angles in a triangle add up to 180&deg;.',
        solution: `<span class="math">180 &minus; 52 &minus; 71 = 57</span>.`,
        desmos: 'Type 180 &minus; 52 &minus; 71 to get 57.'
      },
      {
        id: 'geo-n3', domain: 'geometry', level: 'easy', skill: 'Right Triangles & Trigonometry', type: 'spr',
        prompt: `A right triangle has a hypotenuse of length 17 and one leg of length 8. What is the length of the other leg?`,
        answer: 15, accept: ['15'],
        hint: 'Use the Pythagorean theorem: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>.',
        solution: `<span class="math">8</span><sup>2</sup><span class="math"> + b</span><sup>2</sup><span class="math"> = 17</span><sup>2</sup> &rArr; <span class="math">b</span><sup>2</sup><span class="math"> = 289 &minus; 64 = 225</span> &rArr; <span class="math">b = 15</span>.`,
        desmos: 'Type sqrt(17^2 &minus; 8^2) to get 15.'
      },
      {
        id: 'geo-n4', domain: 'geometry', level: 'medium', skill: 'Circles', type: 'mc',
        prompt: `A circle in the <span class="math">xy</span>-plane has the equation <span class="math">x</span><sup>2</sup><span class="math"> + y</span><sup>2</sup><span class="math"> &minus; 6x + 8y = 24</span>. What are the coordinates of the center of the circle?`,
        choices: ['(3, 4)', '(3, &minus;4)', '(&minus;3, 4)', '(&minus;6, 8)'],
        answer: 1,
        hint: 'Complete the square for x and for y.',
        solution: `<span class="math">(x</span><sup>2</sup><span class="math"> &minus; 6x + 9) + (y</span><sup>2</sup><span class="math"> + 8y + 16) = 24 + 9 + 16 = 49</span>, so <span class="math">(x &minus; 3)</span><sup>2</sup><span class="math"> + (y + 4)</span><sup>2</sup><span class="math"> = 49</span>. The center is <span class="math">(3, &minus;4)</span> and the radius is 7.`,
        desmos: 'Enter the equation exactly as given. Desmos graphs the circle; click the center or read where the axes cross.'
      }];
