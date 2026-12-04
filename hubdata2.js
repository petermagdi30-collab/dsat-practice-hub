window.SAT_HUB_Q2=[,
      {
        id: 'geo-n5', domain: 'geometry', level: 'medium', skill: 'Right Triangles & Trigonometry', type: 'spr',
        prompt: `In a right triangle, the sine of an acute angle measuring <span class="math">32°</span> equals the cosine of an acute angle measuring <span class="math">k°</span>. What is the value of <span class="math">k</span>?`,
        answer: 58, accept: ['58'],
        hint: 'The sine of an angle equals the cosine of its complement.',
        solution: `<span class="math">sin(x°) = cos(90° &minus; x°)</span>, so <span class="math">k = 90 &minus; 32 = 58</span>.`,
        desmos: 'Set Desmos to degrees and compare sin(32) and cos(58). Both are about 0.5299.'
      },
      {
        id: 'geo-n6', domain: 'geometry', level: 'medium', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `Triangle <span class="math">ABC</span> is similar to triangle <span class="math">DEF</span>. The ratio of each side length of <span class="math">ABC</span> to its corresponding side length of <span class="math">DEF</span> is 2 to 3. The area of triangle <span class="math">ABC</span> is 28 square units. What is the area, in square units, of triangle <span class="math">DEF</span>?`,
        choices: ['42', '49', '63', '94.5'],
        answer: 2,
        hint: 'When the side lengths scale by a factor k, the area scales by k<sup>2</sup>.',
        solution: `The scale factor from <span class="math">ABC</span> to <span class="math">DEF</span> is <span class="frac"><span>3</span><span>2</span></span>, so the area is multiplied by <span class="frac"><span>9</span><span>4</span></span>. <span class="math">28 × 9/4 = 63</span>.`,
        desmos: 'Type 28 * (3/2)^2 to get 63.'
      },
      {
        id: 'geo-n7', domain: 'geometry', level: 'medium', skill: 'Area and Volume', type: 'spr',
        prompt: `A right circular cone has a volume of <span class="math">96π</span> cubic centimeters and a base radius of 6 centimeters. What is the height, in centimeters, of the cone?`,
        answer: 8, accept: ['8'],
        hint: 'Use V = (1/3)&pi;r<sup>2</sup>h and solve for h.',
        solution: `<span class="math">96π = (1/3)π(6)</span><sup>2</sup><span class="math">h = 12πh</span> &rArr; <span class="math">h = 8</span>.`,
        desmos: 'Type 96 / (36/3) to get 8.'
      },
      {
        id: 'geo-n8', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'spr',
        prompt: `A sector of a circle has a radius of 9 and an arc length of <span class="math">6π</span>. The area of the sector is <span class="math">kπ</span>. What is the value of <span class="math">k</span>?`,
        answer: 27, accept: ['27'],
        hint: 'Sector area = &frac12; &times; radius &times; arc length. Or find the central angle first.',
        solution: `Area <span class="math">= (1/2)(9)(6π) = 27π</span>. (Check: the central angle is <span class="math">6π / 9 = 2π/3</span> radians, which is 120&deg;, one third of the circle. <span class="math">(1/3)π(9)</span><sup>2</sup><span class="math"> = 27π</span>.)`,
        desmos: 'Type 0.5 * 9 * 6 to get 27.'
      },
      {
        id: 'geo-n9', domain: 'geometry', level: 'hard', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `A rectangle has a perimeter of 34 and a diagonal of length 13. What is the area of the rectangle?`,
        choices: ['48', '60', '120', '169'],
        answer: 1,
        hint: 'Let the sides be l and w. Then l + w = 17 and l<sup>2</sup> + w<sup>2</sup> = 169. Use (l + w)<sup>2</sup> to find lw.',
        solution: `<span class="math">(l + w)</span><sup>2</sup><span class="math"> = 289 = l</span><sup>2</sup><span class="math"> + 2lw + w</span><sup>2</sup><span class="math"> = 169 + 2lw</span>, so <span class="math">2lw = 120</span> and <span class="math">lw = 60</span>. (The sides are 5 and 12.)`,
        desmos: 'Solve l + w = 17 and l^2 + w^2 = 169 by graphing the line and the circle: they meet at (5, 12) and (12, 5). Area = 5 &times; 12 = 60.'
      },
      {
        id: 'geo-n10', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `Triangle <span class="math">ABC</span> has side lengths <span class="math">AB = 13</span>, <span class="math">BC = 14</span>, and <span class="math">CA = 15</span>. What is the area of triangle <span class="math">ABC</span>?`,
        choices: ['70', '84', '91', '105'],
        answer: 1,
        hint: 'Drop an altitude to the side of length 14 and use the Pythagorean theorem on the two right triangles, or use Heron\'s formula.',
        solution: `Let the altitude from <span class="math">A</span> to <span class="math">BC</span> be h, splitting <span class="math">BC</span> into x and <span class="math">14 &minus; x</span>. <span class="math">13</span><sup>2</sup><span class="math"> &minus; x</span><sup>2</sup><span class="math"> = 15</span><sup>2</sup><span class="math"> &minus; (14 &minus; x)</span><sup>2</sup> gives <span class="math">x = 5</span>, so <span class="math">h = 12</span>. Area <span class="math">= (1/2)(14)(12) = 84</span>.`,
        desmos: 'Heron: type s = 21, then sqrt(s(s &minus; 13)(s &minus; 14)(s &minus; 15)) to get 84.'
      },
      // SAT Practice Test #8, Math Module 1, Question 1
      {
        id: 'alg-o-e1', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `A bus is traveling at a constant speed along a straight portion of road. The equation <span class="math">d = 30t</span> gives the distance <span class="math">d</span>, in feet from a road marker, that the bus will be <span class="math">t</span> seconds after passing the marker. How many feet from the marker will the bus be 2 seconds after passing the marker?`,
        choices: ['30', '32', '60', '90'],
        answer: 2,
        hint: 'Substitute 2 for t in the equation.',
        solution: `<span class="math">d = 30(2) = 60</span> feet.`,
        desmos: 'Type 30 * 2 into Desmos to get 60.'
      },
      // SAT Practice Test #8, Math Module 1, Question 6
      {
        id: 'alg-o-e2', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `<span class="math">2.6 + x = 2.8</span><br>What value of <span class="math">x</span> is the solution to the given equation?`,
        answer: 0.2, accept: ['0.2', '.2', '1/5'],
        hint: 'Subtract 2.6 from both sides.',
        solution: `<span class="math">x = 2.8 &minus; 2.6 = 0.2</span>.`,
        desmos: 'Graph y = 2.6 + x and y = 2.8; they cross at x = 0.2.'
      },
      // SAT Practice Test #8, Math Module 1, Question 8
      {
        id: 'alg-o-e3', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `<span class="math">f(x) = 4x + b</span><br>For the linear function <span class="math">f</span>, <span class="math">b</span> is a constant and <span class="math">f(7) = 28</span>. What is the value of <span class="math">b</span>?`,
        choices: ['0', '1', '4', '7'],
        answer: 0,
        hint: 'Substitute 7 for x and 28 for f(x).',
        solution: `<span class="math">28 = 4(7) + b</span> gives <span class="math">28 = 28 + b</span>, so <span class="math">b = 0</span>.`,
        desmos: 'Graph y = 4x + b with a slider for b. The graph passes through (7, 28) when b = 0.'
      },
      // SAT Practice Test #8, Math Module 2, Question 4
      {
        id: 'alg-o-e4', domain: 'algebra', level: 'easy', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `Sean rents a tent at a cost of $11 per day plus a one-time insurance fee of $10. Which equation represents the total cost <span class="math">c</span>, in dollars, to rent the tent with insurance for <span class="math">d</span> days?`,
        choices: ['<span class="math">c = 11(d + 10)</span>', '<span class="math">c = 10(d + 11)</span>', '<span class="math">c = 11d + 10</span>', '<span class="math">c = 10d + 11</span>'],
        answer: 2,
        hint: 'The daily rate is multiplied by the number of days. The one-time fee is added once.',
        solution: `Rental cost is <span class="math">11d</span> and the fee is 10, so <span class="math">c = 11d + 10</span>.`,
        desmos: 'Let d = 3: 11(3) + 10 = 43. Check which choice gives 43.'
      },
      // SAT Practice Test #8, Math Module 2, Question 6
      {
        id: 'alg-o-e5', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `The function <span class="math">g</span> is defined by <span class="math">g(x) = 6x</span>. For what value of <span class="math">x</span> is <span class="math">g(x) = 54</span>?`,
        answer: 9, accept: ['9'],
        hint: 'Set 6x equal to 54.',
        solution: `<span class="math">6x = 54</span> gives <span class="math">x = 9</span>.`,
        desmos: 'Graph y = 6x and y = 54; they cross at x = 9.'
      },
      // SAT Practice Test #8, Math Module 2, Question 8
      {
        id: 'alg-o-e6', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = </span><span class="math"><span class="frac"><span>1</span><span>10</span></span></span><span class="math">x &minus; 2</span>. What is the <span class="math">y</span>-intercept of the graph of <span class="math">y = f(x)</span> in the <span class="math">xy</span>-plane?`,
        choices: ['<span class="math">(&minus;2, 0)</span>', '<span class="math">(0, &minus;2)</span>', '<span class="math">(0, <span class="frac"><span>1</span><span>10</span></span>)</span>', '<span class="math">(<span class="frac"><span>1</span><span>10</span></span>, 0)</span>'],
        answer: 1,
        hint: 'The y-intercept is the point where x = 0.',
        solution: `<span class="math">f(0) = (1/10)(0) &minus; 2 = &minus;2</span>, so the y-intercept is <span class="math">(0, &minus;2)</span>.`,
        desmos: 'Graph y = x/10 &minus; 2 and click where it crosses the y-axis.'
      },
      // SAT Practice Test #8, Math Module 2, Question 9
      {
        id: 'alg-o-e7', domain: 'algebra', level: 'easy', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `A producer is creating a video with a length of 70 minutes. The video will consist of segments that are 1 minute long and segments that are 3 minutes long. Which equation represents this situation, where <span class="math">x</span> represents the number of 1-minute segments and <span class="math">y</span> represents the number of 3-minute segments?`,
        choices: ['<span class="math">4xy = 70</span>', '<span class="math">4(x + y) = 70</span>', '<span class="math">3x + y = 70</span>', '<span class="math">x + 3y = 70</span>'],
        answer: 3,
        hint: 'Total minutes = (minutes per 1-minute segment)(number of them) + (minutes per 3-minute segment)(number of them).',
        solution: `The 1-minute segments contribute <span class="math">1 &times; x</span> minutes and the 3-minute segments contribute <span class="math">3y</span> minutes, so <span class="math">x + 3y = 70</span>.`,
        desmos: 'Try x = 10 and y = 20: 10 + 3(20) = 70.'
      },
      // SAT Practice Test #8, Math Module 2, Question 11
      {
        id: 'alg-o-e8', domain: 'algebra', level: 'easy', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `<span class="math">y = &minus;3x</span><br><span class="math">4x + y = 15</span><br>The solution to the given system of equations is <span class="math">(x, y)</span>. What is the value of <span class="math">x</span>?`,
        choices: ['1', '5', '15', '45'],
        answer: 2,
        hint: 'Substitute &minus;3x for y in the second equation.',
        solution: `<span class="math">4x + (&minus;3x) = 15</span> gives <span class="math">x = 15</span>.`,
        desmos: 'Graph both equations and click their intersection: (15, &minus;45).'
      },
      // SAT Practice Test #9, Math Module 1, Question 2
      {
        id: 'alg-o-e9', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `<span class="math">16x + 30 = 190</span><br>Which equation has the same solution as the given equation?`,
        choices: ['<span class="math">16x = 30</span>', '<span class="math">16x = 130</span>', '<span class="math">16x = 160</span>', '<span class="math">16x = 190</span>'],
        answer: 2,
        hint: 'Subtract 30 from both sides.',
        solution: `<span class="math">16x = 190 &minus; 30 = 160</span>.`,
        desmos: 'Type 190 &minus; 30 to get 160.'
      },
      // SAT Practice Test #9, Math Module 1, Question 3
      {
        id: 'alg-o-e10', domain: 'algebra', level: 'easy', skill: 'Linear Inequalities', type: 'mc',
        prompt: `Ty set a goal to walk at least 24 kilometers every day to prepare for a multiday hike. On a certain day, Ty plans to walk at an average speed of 4 kilometers per hour. What is the minimum number of hours Ty must walk on that day to fulfill the daily goal?`,
        choices: ['4', '6', '20', '24'],
        answer: 1,
        hint: 'Divide the goal by the speed.',
        solution: `<span class="math">24 / 4 = 6</span> hours.`,
        desmos: 'Type 24/4 to get 6.'
      },
      // SAT Practice Test #9, Math Module 1, Question 7
      {
        id: 'alg-o-e11', domain: 'algebra', level: 'easy', skill: 'Linear Functions', type: 'spr',
        prompt: `A student council group is selling school posters for a fundraiser. They use the function <span class="math">p(x) = 5x &minus; 220</span> to determine their profit <span class="math">p(x)</span>, in dollars, for selling <span class="math">x</span> school posters. In order to earn a profit of $900, how many school posters must they sell?`,
        answer: 224, accept: ['224'],
        hint: 'Set p(x) equal to 900 and solve.',
        solution: `<span class="math">5x &minus; 220 = 900</span> gives <span class="math">5x = 1,120</span>, so <span class="math">x = 224</span>.`,
        desmos: 'Graph y = 5x &minus; 220 and y = 900. They cross at x = 224.'
      },
      // SAT Practice Test #9, Math Module 1, Question 8
      {
        id: 'alg-o-e12', domain: 'algebra', level: 'easy', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `Jay walks at a speed of 3 miles per hour and runs at a speed of 5 miles per hour. He walks for <span class="math">w</span> hours and runs for <span class="math">r</span> hours for a combined total of 14 miles. Which equation represents this situation?`,
        choices: ['<span class="math">3w + 5r = 14</span>', '<span class="math"><span class="frac"><span>1</span><span>3</span></span></span><span class="math"> w + </span><span class="math"><span class="frac"><span>1</span><span>5</span></span></span><span class="math"> r = 14</span>', '<span class="math"><span class="frac"><span>1</span><span>3</span></span></span><span class="math"> w + </span><span class="math"><span class="frac"><span>1</span><span>5</span></span></span><span class="math"> r = 112</span>', '<span class="math">3w + 5r = 112</span>'],
        answer: 0,
        hint: 'Distance = speed &times; time for each part, and the parts add to 14.',
        solution: `Walking covers <span class="math">3w</span> miles and running covers <span class="math">5r</span> miles, so <span class="math">3w + 5r = 14</span>.`,
        desmos: 'Test numbers: w = 3, r = 1 gives 3(3) + 5(1) = 14.'
      },
      // SAT Practice Test #9, Math Module 1, Question 9
      {
        id: 'alg-o-e13', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `John paid a total of $165 for a microscope by making a down payment of $37 plus <span class="math">p</span> monthly payments of $16 each. Which of the following equations represents this situation?`,
        choices: ['<span class="math">16p &minus; 37 = 165</span>', '<span class="math">37p &minus; 16 = 165</span>', '<span class="math">16p + 37 = 165</span>', '<span class="math">37p + 16 = 165</span>'],
        answer: 2,
        hint: 'The monthly payments total 16p, added to the down payment.',
        solution: `<span class="math">16p + 37 = 165</span>.`,
        desmos: 'Test p = 8: 16(8) + 37 = 165, which matches.'
      },
      // SAT Practice Test #9, Math Module 2, Question 1
      {
        id: 'alg-o-e14', domain: 'algebra', level: 'easy', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `<span class="math">w + 7 = 357</span><br>What value of <span class="math">w</span> is the solution to the given equation?`,
        choices: ['51', '350', '364', '3,577'],
        answer: 1,
        hint: 'Subtract 7 from both sides.',
        solution: `<span class="math">w = 357 &minus; 7 = 350</span>.`,
        desmos: 'Type 357 &minus; 7 to get 350.'
      },
      // SAT Practice Test #8, Math Module 1, Question 10
      {
        id: 'alg-o-m1', domain: 'algebra', level: 'medium', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `What is the equation of the line that passes through the point <span class="math">(0, 5)</span> and is parallel to the graph of <span class="math">y = 7x + 4</span> in the <span class="math">xy</span>-plane?`,
        choices: ['<span class="math">y = 5x</span>', '<span class="math">y = 7x + 5</span>', '<span class="math">y = 7x</span>', '<span class="math">y = 5x + 7</span>'],
        answer: 1,
        hint: 'Parallel lines have the same slope. The point (0, 5) gives the y-intercept.',
        solution: `The slope is 7 and the y-intercept is 5, so <span class="math">y = 7x + 5</span>.`,
        desmos: 'Graph y = 7x + 4 and each choice. The parallel one that passes through (0, 5) is the answer.'
      },
      // SAT Practice Test #8, Math Module 1, Question 13
      {
        id: 'alg-o-m2', domain: 'algebra', level: 'medium', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<span class="math">2a + 8b = 198</span><br><span class="math">2a + 4b = 98</span><br>The solution to the given system of equations is <span class="math">(a, b)</span>. What is the value of <span class="math">b</span>?`,
        answer: 25, accept: ['25'],
        hint: 'Subtract the second equation from the first to eliminate a.',
        solution: `<span class="math">(2a + 8b) &minus; (2a + 4b) = 198 &minus; 98</span> gives <span class="math">4b = 100</span>, so <span class="math">b = 25</span>.`,
        desmos: 'Enter both equations and click the intersection point. Read the b-value.'
      },
      // SAT Practice Test #8, Math Module 2, Question 14
      {
        id: 'alg-o-m3', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `If <span class="math"><span class="frac"><span>x</span><span>y</span></span></span> <span class="math">= 4</span> and <span class="math"><span class="frac"><span>24x</span><span>ny</span></span></span> <span class="math">= 4</span>, what is the value of <span class="math">n</span>?`,
        answer: 24, accept: ['24'],
        hint: 'Rewrite 24x/(ny) as (24/n)(x/y).',
        solution: `<span class="math"><span class="frac"><span>24x</span><span>ny</span></span></span> = <span class="math"><span class="frac"><span>24</span><span>n</span></span></span><span class="math"><span class="frac"><span>x</span><span>y</span></span></span> = <span class="math"><span class="frac"><span>24</span><span>n</span></span></span>(4) = 4, so <span class="math">n = 24</span>.`,
        desmos: 'Try x = 4, y = 1: 24(4)/(n) = 4 gives n = 24.'
      },
      // SAT Practice Test #8, Math Module 2, Question 15
      {
        id: 'alg-o-m4', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `A bowl contains 20 ounces of water. When the bowl is uncovered, the amount of water in the bowl decreases by 1 ounce every 4 days. If 9 ounces of water remain in this bowl, how many days has it been uncovered?`,
        choices: ['3', '7', '36', '44'],
        answer: 3,
        hint: 'Find how many ounces have evaporated, then multiply by 4 days per ounce.',
        solution: `<span class="math">20 &minus; 9 = 11</span> ounces have evaporated, and <span class="math">11 &times; 4 = 44</span> days.`,
        desmos: 'Graph y = 20 &minus; x/4 and y = 9. They cross at x = 44.'
      },
      // SAT Practice Test #8, Math Module 2, Question 16
      {
        id: 'alg-o-m5', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `If <span class="math">9(4 &minus; 3x) + 2 = 8(4 &minus; 3x) + 18</span>, what is the value of <span class="math">4 &minus; 3x</span>?`,
        choices: ['-16', '-4', '4', '16'],
        answer: 3,
        hint: 'Treat 4 &minus; 3x as a single unknown, u.',
        solution: `Let <span class="math">u = 4 &minus; 3x</span>. Then <span class="math">9u + 2 = 8u + 18</span>, so <span class="math">u = 16</span>.`,
        desmos: 'Replace 4 &minus; 3x with u and solve 9u + 2 = 8u + 18.'
      },
      // SAT Practice Test #8, Math Module 2, Question 17
      {
        id: 'alg-o-m6', domain: 'algebra', level: 'medium', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `A certain township consists of a 5-hectare industrial park and a 24-hectare neighborhood. The total number of trees in the township is 4,529. The equation <span class="math">5x + 24y = 4,529</span> represents this situation. Which of the following is the best interpretation of <span class="math">x</span> in this context?`,
        choices: ['The average number of trees per hectare in the industrial park', 'The average number of trees per hectare in the neighborhood', 'The total number of trees in the industrial park', 'The total number of trees in the neighborhood'],
        answer: 0,
        hint: 'The coefficient 5 is the number of hectares in the industrial park.',
        solution: `<span class="math">5x</span> is the number of trees in the industrial park, so x is trees per hectare there.`,
        desmos: 'Check units: hectares &times; trees per hectare = trees.'
      },
      // SAT Practice Test #9, Math Module 1, Question 10
      {
        id: 'alg-o-m7', domain: 'algebra', level: 'medium', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `<span class="math">y &minus; 57 = px</span><br>The given equation relates the positive numbers <span class="math">p</span>, <span class="math">x</span>, and <span class="math">y</span>. Which equation correctly expresses <span class="math">y</span> in terms of <span class="math">p</span> and <span class="math">x</span>?`,
        choices: ['<span class="math">y = 57x + p</span>', '<span class="math">y = px + 57</span>', '<span class="math">y = 57px</span>', '<span class="math">y = </span><span class="math"><span class="frac"><span>px</span><span>57</span></span></span>'],
        answer: 1,
        hint: 'Add 57 to both sides.',
        solution: `<span class="math">y = px + 57</span>.`,
        desmos: 'Test p = 2, x = 3: y = 63, and only px + 57 gives 63.'
      },
      // SAT Practice Test #9, Math Module 1, Question 13
      {
        id: 'alg-o-m8', domain: 'algebra', level: 'medium', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<span class="math">y = &minus;2x</span><br><span class="math">3x + y = 40</span><br>The solution to the given system of equations is <span class="math">(x, y)</span>. What is the value of <span class="math">x</span>?`,
        answer: 40, accept: ['40'],
        hint: 'Substitute &minus;2x for y in the second equation.',
        solution: `<span class="math">3x &minus; 2x = 40</span> gives <span class="math">x = 40</span>.`,
        desmos: 'Graph both equations and click the intersection. The x-coordinate is 40.'
      },
      // SAT Practice Test #9, Math Module 1, Question 16
      {
        id: 'alg-o-m9', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `A wire with a length of 106 inches is cut into two parts. One part has a length of <span class="math">x</span> inches, and the other part has a length of <span class="math">y</span> inches. The value of <span class="math">x</span> is 6 more than 4 times the value of <span class="math">y</span>. What is the value of <span class="math">x</span>?`,
        choices: ['25', '28', '56', '86'],
        answer: 3,
        hint: 'Write both equations: x + y = 106 and x = 4y + 6.',
        solution: `<span class="math">4y + 6 + y = 106</span> gives <span class="math">5y = 100</span>, so <span class="math">y = 20</span> and <span class="math">x = 106 &minus; 20 = 86</span>.`,
        desmos: 'Graph x + y = 106 and x = 4y + 6. They cross where x = 86.'
      },
      // SAT Practice Test #9, Math Module 1, Question 18
      {
        id: 'alg-o-m10', domain: 'algebra', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `A landscaper uses a hose that puts <span class="math">88x</span> ounces of water in a bucket in <span class="math">5y</span> minutes. Which expression represents the number of ounces of water the hose puts in the bucket in <span class="math">9y</span> minutes at this rate?`,
        choices: ['<span class="math"><span class="frac"><span>9x</span><span>440</span></span></span>', '<span class="math"><span class="frac"><span>440x</span><span>9</span></span></span>', '<span class="math"><span class="frac"><span>5x</span><span>792</span></span></span>', '<span class="math"><span class="frac"><span>792x</span><span>5</span></span></span>'],
        answer: 3,
        hint: 'Find the rate per minute, then multiply by 9y minutes.',
        solution: `Rate = <span class="math"><span class="frac"><span>88x</span><span>5y</span></span></span> ounces per minute. In <span class="math">9y</span> minutes: <span class="math"><span class="frac"><span>88x</span><span>5y</span></span></span> &times; <span class="math">9y</span> = <span class="math"><span class="frac"><span>792x</span><span>5</span></span></span>.`,
        desmos: 'Let x = 1, y = 1: the hose puts 88/5 ounces per minute, so in 9 minutes it puts 792/5.'
      },
      // SAT Practice Test #9, Math Module 2, Question 10
      {
        id: 'alg-o-m11', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 7x &minus; 84</span>. What is the x-intercept of the graph of <span class="math">y = f(x)</span> in the <span class="math">xy</span>-plane?`,
        choices: ['<span class="math">(&minus;12, 0)</span>', '<span class="math">(&minus;7, 0)</span>', '<span class="math">(7, 0)</span>', '<span class="math">(12, 0)</span>'],
        answer: 3,
        hint: 'Set f(x) = 0 and solve.',
        solution: `<span class="math">7x &minus; 84 = 0</span> gives <span class="math">x = 12</span>, so the x-intercept is <span class="math">(12, 0)</span>.`,
        desmos: 'Graph y = 7x &minus; 84 and click where it crosses the x-axis: (12, 0).'
      },
      // SAT Practice Test #9, Math Module 2, Question 12
      {
        id: 'alg-o-m12', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `<span class="math">w(t) = 300 &minus; 4t</span><br>The function <span class="math">w</span> models the volume of liquid, in milliliters, in a container <span class="math">t</span> seconds after it begins draining from a hole at the bottom. According to the model, what is the predicted volume, in milliliters, draining from the container each second?`,
        choices: ['300', '296', '75', '4'],
        answer: 3,
        hint: 'The slope gives the change per second.',
        solution: `The volume decreases by 4 milliliters each second, so 4 milliliters drain each second.`,
        desmos: 'Each second t increases by 1, w decreases by 4.'
      },
      // SAT Practice Test #9, Math Module 2, Question 13
      {
        id: 'alg-o-m13', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'spr',
        prompt: `<span class="math">h(x) = x + b</span><br>For the linear function <span class="math">h</span>, <span class="math">b</span> is a constant and <span class="math">h(0) = 45</span>. What is the value of <span class="math">b</span>?`,
        answer: 45, accept: ['45'],
        hint: 'Substitute 0 for x and 45 for h(x).',
        solution: `<span class="math">45 = 0 + b</span>, so <span class="math">b = 45</span>.`,
        desmos: 'Type 45 &minus; 0 to get 45.'
      },
      // SAT Practice Test #10, Math Module 1, Question 10
      {
        id: 'alg-o-m14', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `If <span class="math">4x + 2 = 12</span>, what is the value of <span class="math">16x + 8</span>?`,
        choices: ['40', '48', '56', '60'],
        answer: 1,
        hint: 'Notice that 16x + 8 is 4 times (4x + 2).',
        solution: `<span class="math">16x + 8 = 4(4x + 2) = 4(12) = 48</span>.`,
        desmos: 'Solve 4x + 2 = 12 to get x = 2.5, then type 16(2.5) + 8 to get 48.'
      },
      // SAT Practice Test #10, Math Module 1, Question 12
      {
        id: 'alg-o-m15', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `An airplane descends from an altitude of 9,500 feet to 5,000 feet at a constant rate of 400 feet per minute. What type of function best models the relationship between the descending airplane's altitude and time?`,
        choices: ['Decreasing exponential', 'Decreasing linear', 'Increasing exponential', 'Increasing linear'],
        answer: 1,
        hint: 'A constant rate of change means a linear function, and the altitude is going down.',
        solution: `The altitude decreases by the same 400 feet each minute, so a decreasing linear function models it.`,
        desmos: 'Graph y = 9500 &minus; 400x. It is a line going down.'
      },
      // SAT Practice Test #10, Math Module 1, Question 13
      {
        id: 'alg-o-m16', domain: 'algebra', level: 'medium', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<span class="math">3x + 6 = 4y</span><br><span class="math">3x + 4 = 2y</span><br>The solution to the given system of equations is <span class="math">(x, y)</span>. What is the value of <span class="math">y</span>?`,
        answer: 1, accept: ['1'],
        hint: 'Subtract the second equation from the first.',
        solution: `<span class="math">(3x + 6) &minus; (3x + 4) = 4y &minus; 2y</span> gives <span class="math">2 = 2y</span>, so <span class="math">y = 1</span>.`,
        desmos: 'Graph both equations and click the intersection. The y-coordinate is 1.'
      },
      // SAT Practice Test #10, Math Module 1, Question 18
      {
        id: 'alg-o-m17', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `The function <span class="math">h</span> is defined by <span class="math">h(x) = 4x + 28</span>. The graph of <span class="math">y = h(x)</span> in the <span class="math">xy</span>-plane has an x-intercept at <span class="math">(a, 0)</span> and a y-intercept at <span class="math">(0, b)</span>, where <span class="math">a</span> and <span class="math">b</span> are constants. What is the value of <span class="math">a + b</span>?`,
        choices: ['21', '28', '32', '35'],
        answer: 0,
        hint: 'Find each intercept: set y = 0 for a, and set x = 0 for b.',
        solution: `<span class="math">0 = 4a + 28</span> gives <span class="math">a = &minus;7</span>, and <span class="math">b = 28</span>. So <span class="math">a + b = 21</span>.`,
        desmos: 'Graph y = 4x + 28 and click both intercepts: (&minus;7, 0) and (0, 28).'
      },
      // SAT Practice Test #10, Math Module 2, Question 12
      {
        id: 'alg-o-m18', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `<span class="math">66x = 66x</span><br>How many solutions does the given equation have?`,
        choices: ['Exactly one', 'Exactly two', 'Infinitely many', 'Zero'],
        answer: 2,
        hint: 'Both sides are identical, so every value of x works.',
        solution: `Subtracting <span class="math">66x</span> from both sides gives <span class="math">0 = 0</span>, which is always true. Every real number is a solution.`,
        desmos: 'Graph y = 66x and y = 66x. The graphs overlap everywhere.'
      },
      // SAT Practice Test #10, Math Module 2, Question 13
      {
        id: 'alg-o-m19', domain: 'algebra', level: 'medium', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `Vivian bought party hats and cupcakes for $71. Each package of party hats cost $3, and each cupcake cost $1. If Vivian bought 10 packages of party hats, how many cupcakes did she buy?`,
        answer: 41, accept: ['41'],
        hint: 'Subtract the cost of the hats from the total.',
        solution: `The hats cost <span class="math">10 &times; 3 = 30</span> dollars, leaving <span class="math">71 &minus; 30 = 41</span> dollars for $1 cupcakes: 41 cupcakes.`,
        desmos: 'Type 71 &minus; 10*3 to get 41.'
      },
      // SAT Practice Test #7, Math Module 1, Question 10
      {
        id: 'alg-o-m20', domain: 'algebra', level: 'medium', skill: 'Linear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = </span><span class="math"><span class="frac"><span>1</span><span>2</span></span></span><span class="math">(x + 6)</span>. What is the value of <span class="math">f(4)</span>?`,
        choices: ['20', '12', '10', '5'],
        answer: 3,
        hint: 'Substitute 4 for x.',
        solution: `<span class="math">f(4) = </span><span class="math"><span class="frac"><span>1</span><span>2</span></span></span><span class="math">(4 + 6) = </span><span class="math"><span class="frac"><span>1</span><span>2</span></span></span><span class="math">(10) = 5</span>.`,
        desmos: 'Type (1/2)(4 + 6) to get 5.'
      },
      // SAT Practice Test #8, Math Module 1, Question 21
      {
        id: 'alg-o-h1', domain: 'algebra', level: 'hard', skill: 'Linear Inequalities', type: 'spr',
        prompt: `A small business owner budgets $2,200 to purchase candles. The owner must purchase a minimum of 200 candles to maintain the discounted pricing. If the owner pays $4.90 per candle to purchase small candles and $11.60 per candle to purchase large candles, what is the maximum number of large candles the owner can purchase to stay within the budget and maintain the discounted pricing?`,
        answer: 182, accept: ['182'],
        hint: 'Let s be small candles and L large candles: s + L is at least 200 and 4.90s + 11.60L is at most 2,200. To make L as large as possible, use s + L = 200.',
        solution: `With <span class="math">s = 200 &minus; L</span>: <span class="math">4.90(200 &minus; L) + 11.60L &le; 2,200</span> gives <span class="math">980 + 6.7L &le; 2,200</span>, so <span class="math">L &le; 182.09</span>. The maximum whole number is 182.`,
        desmos: 'Graph 4.9(200 &minus; x) + 11.6x &le; 2200 and read the boundary x &asymp; 182.09.'
      },
      // SAT Practice Test #8, Math Module 1, Question 22
      {
        id: 'alg-o-h2', domain: 'algebra', level: 'hard', skill: 'Linear Inequalities', type: 'mc',
        prompt: `<span class="math">y &le; x + 7</span><br><span class="math">y &ge; &minus;2x &minus; 1</span><br>Which point <span class="math">(x, y)</span> is a solution to the given system of inequalities in the <span class="math">xy</span>-plane?`,
        choices: ['<span class="math">(&minus;14, 0)</span>', '<span class="math">(0, &minus;14)</span>', '<span class="math">(0, 14)</span>', '<span class="math">(14, 0)</span>'],
        answer: 3,
        hint: 'Test each point in both inequalities.',
        solution: `<span class="math">(14, 0)</span>: <span class="math">0 &le; 21</span> is true and <span class="math">0 &ge; &minus;29</span> is true. Every other choice fails at least one inequality.`,
        desmos: 'Graph both inequalities and plot the four points. Only (14, 0) is in the shaded overlap.'
      },
      // SAT Practice Test #8, Math Module 2, Question 23
      {
        id: 'alg-o-h3', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `<span class="math">y = 6x + 18</span><br>One of the equations in a system of two linear equations is given. The system has no solution. Which equation could be the second equation in the system?`,
        choices: ['<span class="math">&minus;6x + y = 18</span>', '<span class="math">&minus;6x + y = 22</span>', '<span class="math">&minus;12x + y = 36</span>', '<span class="math">&minus;12x + y = 18</span>'],
        answer: 1,
        hint: 'A system with no solution is two parallel lines: same slope, different y-intercepts.',
        solution: `<span class="math">y = 6x + 18</span> has slope 6 and y-intercept 18. <span class="math">&minus;6x + y = 22</span> is <span class="math">y = 6x + 22</span>: same slope, different intercept. Choice A is the same line. C and D have slope 12.`,
        desmos: 'Graph all options. The one that never crosses y = 6x + 18 is B.'
      },
      // SAT Practice Test #8, Math Module 2, Question 25
      {
        id: 'alg-o-h4', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `<span class="math">2x + 3y = 7</span><br><span class="math">10x + 15y = 35</span><br>For each real number <span class="math">r</span>, which of the following points lies on the graph of each equation in the <span class="math">xy</span>-plane for the given system?`,
        choices: ['<span class="math">(<span class="frac"><span>r</span><span>5</span></span> + 7, &minus;<span class="frac"><span>r</span><span>5</span></span> + 35)</span>', '<span class="math">(&minus;<span class="frac"><span>3r</span><span>2</span></span> + <span class="frac"><span>7</span><span>2</span></span>, r)</span>', '<span class="math">(r, <span class="frac"><span>2r</span><span>3</span></span> + <span class="frac"><span>7</span><span>3</span></span>)</span>', '<span class="math">(r, &minus;<span class="frac"><span>3r</span><span>2</span></span> + <span class="frac"><span>7</span><span>2</span></span>)</span>'],
        answer: 1,
        hint: 'The second equation is 5 times the first, so both describe the same line.',
        solution: `Solving <span class="math">2x + 3y = 7</span> for x with <span class="math">y = r</span>: <span class="math">x = (7 &minus; 3r)/2 = &minus;3r/2 + 7/2</span>. So <span class="math">(&minus;3r/2 + 7/2, r)</span> lies on the line. In choice C the y-value has the wrong sign for the slope.`,
        desmos: 'Graph both equations. They coincide. Test r = 1: (2, 1) is on 2x + 3y = 7.'
      },
      // SAT Practice Test #9, Math Module 1, Question 19
      {
        id: 'alg-o-h5', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'mc',
        prompt: `<span class="math">4x &minus; 9y = 9y + 5</span><br><span class="math">hy = 2 + 4x</span><br>In the given system of equations, <span class="math">h</span> is a constant. If the system has no solution, what is the value of <span class="math">h</span>?`,
        choices: ['&minus;9', '0', '9', '18'],
        answer: 3,
        hint: 'Rewrite both equations in standard form; no solution means the variable terms match but the constants do not.',
        solution: `The first equation is <span class="math">4x &minus; 18y = 5</span> and the second is <span class="math">4x &minus; hy = &minus;2</span>. For no solution, <span class="math">h = 18</span>.`,
        desmos: 'Graph 4x &minus; 18y = 5 and 4x &minus; 18y = &minus;2 with a slider for h. The lines are parallel when h = 18.'
      },
      // SAT Practice Test #9, Math Module 1, Question 25
      {
        id: 'alg-o-h6', domain: 'algebra', level: 'hard', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `One gallon of stain will cover 170 square feet of a surface. A yard has a total fence area of <span class="math">w</span> square feet. Which equation represents the total amount of stain <span class="math">S</span>, in gallons, needed to stain the fence in this yard twice?`,
        choices: ['<span class="math">S = </span><span class="math"><span class="frac"><span>w</span><span>170</span></span></span>', '<span class="math">S = 170w</span>', '<span class="math">S = 340w</span>', '<span class="math">S = </span><span class="math"><span class="frac"><span>w</span><span>85</span></span></span>'],
        answer: 3,
        hint: 'Staining twice means covering 2w square feet.',
        solution: `Twice the area is <span class="math">2w</span> square feet, and each gallon covers 170, so <span class="math">S = 2w/170 = w/85</span>.`,
        desmos: 'Let w = 170: staining twice needs 2 gallons, and w/85 = 2.'
      },
      // SAT Practice Test #9, Math Module 2, Question 22
      {
        id: 'alg-o-h7', domain: 'algebra', level: 'hard', skill: 'Linear Inequalities', type: 'mc',
        prompt: `<span class="math">y > 13x &minus; 18</span><br>For which of the following tables are all the values of <span class="math">x</span> and their corresponding values of <span class="math">y</span> solutions to the given inequality?`,
        choices: ['<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">21</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">47</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">8</td><td class="border border-slate-300 px-3 py-1 text-center">86</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">26</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">42</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">8</td><td class="border border-slate-300 px-3 py-1 text-center">86</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">16</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">42</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">8</td><td class="border border-slate-300 px-3 py-1 text-center">81</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">26</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">52</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">8</td><td class="border border-slate-300 px-3 py-1 text-center">91</td></tr></tbody></table>'],
        answer: 3,
        hint: 'Test each table value: y must be greater than 13x &minus; 18.',
        solution: `For <span class="math">x = 3, 5, 8</span>, the values <span class="math">13x &minus; 18</span> are 21, 47, and 86. Only the table with <span class="math">y = 26, 52, 91</span> is greater at every point.`,
        desmos: 'Graph y = 13x &minus; 18 and plot each table&#39;s points. Only one table has all points above the line.'
      },
      // SAT Practice Test #10, Math Module 1, Question 19
      {
        id: 'alg-o-h8', domain: 'algebra', level: 'hard', skill: 'Linear Inequalities', type: 'mc',
        prompt: `<span class="math">y < 5x + 6</span><br>For which of the following tables are all the values of <span class="math">x</span> and their corresponding values of <span class="math">y</span> solutions to the given inequality?`,
        choices: ['<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">17</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">27</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">7</td><td class="border border-slate-300 px-3 py-1 text-center">37</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">17</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">35</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">7</td><td class="border border-slate-300 px-3 py-1 text-center">37</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">25</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">35</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">7</td><td class="border border-slate-300 px-3 py-1 text-center">45</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">21</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">5</td><td class="border border-slate-300 px-3 py-1 text-center">31</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">7</td><td class="border border-slate-300 px-3 py-1 text-center">41</td></tr></tbody></table>'],
        answer: 0,
        hint: 'Test each table value: y must be less than 5x + 6.',
        solution: `For <span class="math">x = 3, 5, 7</span>, the values <span class="math">5x + 6</span> are 21, 31, and 41. Only the table with <span class="math">y = 17, 27, 37</span> is less at every point.`,
        desmos: 'Graph y = 5x + 6 and plot each table&#39;s points. Only one table has all points below the line.'
      },
      // SAT Practice Test #10, Math Module 1, Question 20
      {
        id: 'alg-o-h9', domain: 'algebra', level: 'hard', skill: 'Systems of Two Linear Equations', type: 'spr',
        prompt: `<span class="math">y = 4x + 1</span><br><span class="math">4y = 15x &minus; 8</span><br>The solution to the given system of equations is <span class="math">(x, y)</span>. What is the value of <span class="math">x &minus; y</span>?`,
        answer: 35, accept: ['35'],
        hint: 'Substitute 4x + 1 for y in the second equation.',
        solution: `<span class="math">4(4x + 1) = 15x &minus; 8</span> gives <span class="math">16x + 4 = 15x &minus; 8</span>, so <span class="math">x = &minus;12</span> and <span class="math">y = &minus;47</span>. Then <span class="math">x &minus; y = &minus;12 + 47 = 35</span>.`,
        desmos: 'Graph both equations and click the intersection: (&minus;12, &minus;47). Then type &minus;12 &minus; (&minus;47).'
      },
      // SAT Practice Test #10, Math Module 1, Question 26
      {
        id: 'alg-o-h10', domain: 'algebra', level: 'hard', skill: 'Linear Functions', type: 'mc',
        prompt: `A window repair specialist charges $220 for the first two hours of repair plus an hourly fee for each additional hour. The total cost for 5 hours of repair is $400. Which function <span class="math">f</span> gives the total cost, in dollars, for <span class="math">x</span> hours of repair, where <span class="math">x &ge; 2</span>?`,
        choices: ['<span class="math">f(x) = 60x + 100</span>', '<span class="math">f(x) = 60x + 220</span>', '<span class="math">f(x) = 80x</span>', '<span class="math">f(x) = 80x + 220</span>'],
        answer: 0,
        hint: 'Find the hourly fee from the 5-hour cost, then build the function.',
        solution: `The 3 extra hours cost <span class="math">400 &minus; 220 = 180</span> dollars, so the fee is $60 per hour. Then <span class="math">f(x) = 220 + 60(x &minus; 2) = 60x + 100</span>.`,
        desmos: 'Check x = 5 in each choice. Only 60(5) + 100 gives 400.'
      },
      // SAT Practice Test #10, Math Module 2, Question 19
      {
        id: 'alg-o-h11', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'mc',
        prompt: `Keenan made 32 cups of vegetable broth. Keenan then filled <span class="math">x</span> small jars and <span class="math">y</span> large jars with all the vegetable broth he made. The equation <span class="math">3x + 5y = 32</span> represents this situation. Which is the best interpretation of <span class="math">5y</span> in this context?`,
        choices: ['The number of large jars Keenan filled', 'The number of small jars Keenan filled', 'The total number of cups of vegetable broth in the large jars', 'The total number of cups of vegetable broth in the small jars'],
        answer: 2,
        hint: 'Each large jar holds 5 cups, and y jars are filled.',
        solution: `<span class="math">5y</span> multiplies 5 cups per large jar by <span class="math">y</span> large jars, so it is the total cups in the large jars.`,
        desmos: 'Test y = 4 large jars: 5(4) = 20 cups in large jars.'
      },
      // SAT Practice Test #10, Math Module 2, Question 21
      {
        id: 'alg-o-h12', domain: 'algebra', level: 'hard', skill: 'Linear Equations in Two Variables', type: 'spr',
        prompt: `Line <span class="math">&ell;</span> is defined by <span class="math">3y + 12x = 5</span>. Line <span class="math">n</span> is perpendicular to line <span class="math">&ell;</span> in the <span class="math">xy</span>-plane. What is the slope of line <span class="math">n</span>?`,
        answer: '1/4', accept: ['1/4', '0.25', '.25'],
        hint: 'Find the slope of line &ell;, then take the negative reciprocal.',
        solution: `Line <span class="math">&ell;</span> is <span class="math">y = &minus;4x + </span><span class="math"><span class="frac"><span>5</span><span>3</span></span></span>, with slope &minus;4. The perpendicular slope is <span class="math"><span class="frac"><span>1</span><span>4</span></span></span>.`,
        desmos: 'Graph both lines with slopes &minus;4 and 1/4. They meet at a right angle.'
      },
      // SAT Practice Test #10, Math Module 2, Question 22
      {
        id: 'alg-o-h13', domain: 'algebra', level: 'hard', skill: 'Linear Equations in One Variable', type: 'mc',
        prompt: `<span class="math">|-5x + 13| = 73</span><br>What is the sum of the solutions to the given equation?`,
        choices: ['<span class="math">-</span><span class="math"><span class="frac"><span>146</span><span>5</span></span></span>', '&minus;12', '0', '<span class="math"><span class="frac"><span>26</span><span>5</span></span></span>'],
        answer: 3,
        hint: 'Split into two equations: &minus;5x + 13 = 73 or &minus;5x + 13 = &minus;73.',
        solution: `The solutions are <span class="math">x = &minus;12</span> and <span class="math">x = 86/5</span>. Their sum is <span class="math">&minus;12 + 86/5 = 26/5</span>.`,
        desmos: 'Graph y = |&minus;5x + 13| and y = 73. Add the x-coordinates of the intersection points.'
      },
      // SAT Practice Test #7, Math Module 1, Question 21
      {
        id: 'alg-o-h14', domain: 'algebra', level: 'hard', skill: 'Linear Equations in One Variable', type: 'spr',
        prompt: `In August, a car dealer completed 15 more than 3 times the number of sales the car dealer completed in September. In August and September, the car dealer completed 363 sales. How many sales did the car dealer complete in September?`,
        answer: 87, accept: ['87'],
        hint: 'Let s be September sales; then August sales are 3s + 15.',
        solution: `<span class="math">s + 3s + 15 = 363</span> gives <span class="math">4s = 348</span>, so <span class="math">s = 87</span>.`,
        desmos: 'Type (363 &minus; 15)/4 to get 87.'
      },
      // SAT Practice Test #7, Math Module 1, Question 23
      {
        id: 'alg-o-h15', domain: 'algebra', level: 'hard', skill: 'Linear Inequalities', type: 'mc',
        prompt: `In a set of four consecutive odd integers, where the integers are ordered from least to greatest, the first integer is represented by <span class="math">x</span>. The product of 12 and the fourth odd integer is at most 26 less than the sum of the first and third odd integers. Which inequality represents this situation?`,
        choices: ['<span class="math">12(x + 6) &le; x + (x + 4) &minus; 26</span>', '<span class="math">12(x + 6) &ge; 26 &minus; (x + (x + 4))</span>', '<span class="math">12(x + 4) &le; x + (x + 3) &minus; 26</span>', '<span class="math">12(x + 4) &ge; 26 &minus; (x + (x + 3))</span>'],
        answer: 0,
        hint: 'The four odd integers are x, x + 2, x + 4, x + 6.',
        solution: `The fourth odd integer is <span class="math">x + 6</span>, and "at most" means &le;. The sum of the first and third is <span class="math">x + (x + 4)</span>, so <span class="math">12(x + 6) &le; x + (x + 4) &minus; 26</span>.`,
        desmos: 'Test x = 1: 12(7) = 84 and 1 + 5 &minus; 26 = &minus;20, and 84 &le; &minus;20 is false, so x = 1 fails, as expected.'
      },
      // SAT Practice Test #8, Math Module 1, Question 4
      {
        id: 'adv-o-e1', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">(2x<sup>2</sup> + x &minus; 9) + (x<sup>2</sup> + 6x + 1)</span>?`,
        choices: ['<span class="math">2x<sup>2</sup> + 7x + 10</span>', '<span class="math">2x<sup>2</sup> + 6x &minus; 8</span>', '<span class="math">3x<sup>2</sup> + 7x &minus; 10</span>', '<span class="math">3x<sup>2</sup> + 7x &minus; 8</span>'],
        answer: 3,
        hint: 'Add like terms: the x<sup>2</sup> terms, the x terms, and the constants.',
        solution: `<span class="math">2x<sup>2</sup> + x<sup>2</sup> = 3x<sup>2</sup></span>, <span class="math">x + 6x = 7x</span>, <span class="math">&minus;9 + 1 = &minus;8</span>. The sum is <span class="math">3x<sup>2</sup> + 7x &minus; 8</span>.`,
        desmos: 'Graph y = (2x^2 + x &minus; 9) + (x^2 + 6x + 1) and each choice. The matching graph overlaps exactly.'
      },
      // SAT Practice Test #8, Math Module 2, Question 7
      {
        id: 'adv-o-e2', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 8x<sup>3</sup> + 4</span>. What is the value of <span class="math">f(2)</span>?`,
        answer: 68, accept: ['68'],
        hint: 'Substitute 2 for x and remember to cube first.',
        solution: `<span class="math">f(2) = 8(2<sup>3</sup>) + 4 = 8(8) + 4 = 68</span>.`,
        desmos: 'Type f(x) = 8x^3 + 4, then f(2).'
      },
      // SAT Practice Test #9, Math Module 1, Question 4
      {
        id: 'adv-o-e3', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `The function <span class="math">g</span> is defined by <span class="math">g(x) = x<sup>2</sup> + 9</span>. For which value of <span class="math">x</span> is <span class="math">g(x) = 25</span>?`,
        choices: ['4', '5', '9', '13'],
        answer: 0,
        hint: 'Set the function equal to 25 and solve.',
        solution: `<span class="math">x<sup>2</sup> + 9 = 25</span> gives <span class="math">x<sup>2</sup> = 16</span>, and 4 is the choice that works.`,
        desmos: 'Graph y = x^2 + 9 and y = 25. They cross at x = 4 (and x = &minus;4).'
      },
      // SAT Practice Test #9, Math Module 1, Question 5
      {
        id: 'adv-o-e4', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">9x<sup>2</sup> + 5x</span>?`,
        choices: ['<span class="math">x(9x + 5)</span>', '<span class="math">5x(9x + 1)</span>', '<span class="math">9x(x + 5)</span>', '<span class="math">x<sup>2</sup>(9x + 5)</span>'],
        answer: 0,
        hint: 'Factor out the common factor x.',
        solution: `<span class="math">9x<sup>2</sup> + 5x = x(9x + 5</span>).`,
        desmos: 'Let x = 2: the given expression is 46, and only 2(23) = 46 matches.'
      },
      // SAT Practice Test #9, Math Module 2, Question 2
      {
        id: 'adv-o-e5', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">16(x + 15)</span>?`,
        choices: ['<span class="math">16x + 31</span>', '<span class="math">16x + 240</span>', '<span class="math">16x + 1</span>', '<span class="math">16x + 15</span>'],
        answer: 1,
        hint: 'Distribute the 16 to both terms.',
        solution: `<span class="math">16(x + 15) = 16x + 240</span>.`,
        desmos: 'Let x = 1: 16(16) = 256, and only 16 + 240 matches.'
      },
      // SAT Practice Test #9, Math Module 2, Question 9
      {
        id: 'adv-o-e6', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math">x + 7 = 10</span><br><span class="math">(x + 7)<sup>2</sup> = y</span><br>Which ordered pair <span class="math">(x, y)</span> is a solution to the given system of equations?`,
        choices: ['<span class="math">(3, 100)</span>', '<span class="math">(3, 3)</span>', '<span class="math">(3, 10)</span>', '<span class="math">(3, 70)</span>'],
        answer: 0,
        hint: 'Solve the first equation for x, then square x + 7 to get y.',
        solution: `<span class="math">x = 3</span>, and <span class="math">y = (3 + 7)<sup>2</sup> = 100</span>. The solution is <span class="math">(3, 100)</span>.`,
        desmos: 'Graph y = (x+7)^2 and the vertical line x = 3. They meet at (3, 100).'
      },
      // SAT Practice Test #10, Math Module 1, Question 6
      {
        id: 'adv-o-e7', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = x<sup>2</sup> + x + 71</span>. What is the value of <span class="math">f(2)</span>?`,
        answer: 77, accept: ['77'],
        hint: 'Substitute 2 for x.',
        solution: `<span class="math">f(2) = 4 + 2 + 71 = 77</span>.`,
        desmos: 'Type 2^2 + 2 + 71 to get 77.'
      },
      // SAT Practice Test #7, Math Module 1, Question 7
      {
        id: 'adv-o-e8', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `What is an <span class="math">x</span>-coordinate of an <span class="math">x</span>-intercept of the graph of <span class="math">y = 3(x &minus; 14)(x + 5)(x + 4)</span> in the <span class="math">xy</span>-plane?`,
        answer: 14, accept: ['14', '-5', '-4'],
        hint: 'An x-intercept occurs where y = 0.',
        solution: `Setting <span class="math">y = 0</span> gives <span class="math">x = 14</span>, <span class="math">x = &minus;5</span>, or <span class="math">x = &minus;4</span>. Any of these is correct.`,
        desmos: 'Graph y = 3(x &minus; 14)(x + 5)(x + 4). It crosses the x-axis at 14, &minus;5, and &minus;4.'
      },
      // SAT Practice Test #7, Math Module 2, Question 7
      {
        id: 'adv-o-e9', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 5</span><span class="math">(</span><span class="math"><span class="frac"><span>1</span><span>4</span></span></span><span class="math"> &minus; x)<sup>2</sup> + </span><span class="math"><span class="frac"><span>11</span><span>4</span></span></span>. What is the value of <span class="math">f(</span><span class="math"><span class="frac"><span>1</span><span>4</span></span></span><span class="math">)</span>?`,
        answer: '11/4', accept: ['11/4', '2.75'],
        hint: 'Substituting x = 1/4 makes the squared term zero.',
        solution: `<span class="math">f(</span><span class="math"><span class="frac"><span>1</span><span>4</span></span></span><span class="math">) = 5(0)<sup>2</sup> + </span><span class="math"><span class="frac"><span>11</span><span>4</span></span></span> = <span class="math"><span class="frac"><span>11</span><span>4</span></span></span>.`,
        desmos: 'Type 5*(1/4 &minus; 1/4)^2 + 11/4 to see 2.75.'
      },
      // SAT Practice Test #7, Math Module 2, Question 9
      {
        id: 'adv-o-e10', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">23x<sup>3</sup> + 2x<sup>2</sup> + 9x</span>?`,
        choices: ['<span class="math">23x(x<sup>2</sup> + 2x + 9)</span>', '<span class="math">9x(23x<sup>3</sup> + 2x<sup>2</sup> + 1)</span>', '<span class="math">x(23x<sup>2</sup> + 2x + 9)</span>', '<span class="math">34(x<sup>3</sup> + x<sup>2</sup> + x)</span>'],
        answer: 2,
        hint: 'Factor out the common factor x.',
        solution: `Each term has a factor of <span class="math">x</span>: <span class="math">23x<sup>3</sup> + 2x<sup>2</sup> + 9x = x(23x<sup>2</sup> + 2x + 9)</span>.`,
        desmos: 'Test x = 1: the given expression is 34, and only x(23x^2 + 2x + 9) gives 34.'
      },
      // SAT Practice Test #4, Math Module 1, Question 3
      {
        id: 'adv-o-e11', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math"><span class="frac"><span>x^2</span><span>25</span></span></span><span class="math"> = 36</span><br>What is a solution to the given equation?`,
        choices: ['6', '30', '450', '900'],
        answer: 1,
        hint: 'Multiply both sides by 25, then take the square root.',
        solution: `<span class="math">x<sup>2</sup> = 900</span>, so <span class="math">x = 30</span> or <span class="math">x = &minus;30</span>. Of the choices, 30 works.`,
        desmos: 'Type &radic;(36 * 25) to get 30.'
      },
      // SAT Practice Test #4, Math Module 2, Question 3
      {
        id: 'adv-o-e12', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">12x<sup>3</sup> &minus; 5x<sup>3</sup></span>?`,
        choices: ['<span class="math">7x<sup>6</sup></span>', '<span class="math">17x<sup>3</sup></span>', '<span class="math">7x<sup>3</sup></span>', '<span class="math">17x<sup>6</sup></span>'],
        answer: 2,
        hint: 'Combine like terms; the exponent stays the same.',
        solution: `<span class="math">12x<sup>3</sup> &minus; 5x<sup>3</sup> = 7x<sup>3</sup></span>.`,
        desmos: 'Test x = 2: 12(8) &minus; 5(8) = 56, and only 7x^3 gives 56.'
      },
      // SAT Practice Test #4, Math Module 2, Question 8
      {
        id: 'adv-o-e13', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<span class="math">h(x) = x<sup>2</sup> &minus; 3</span><br>Which table gives three values of <span class="math">x</span> and their corresponding values of <span class="math">h(x)</span> for the given function <span class="math">h</span>?`,
        choices: ['<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">x</span></th><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">h(x)</span></th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">1</td><td class="border border-slate-300 px-3 py-1 text-center">4</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">5</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">6</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">x</span></th><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">h(x)</span></th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">1</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;2</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">1</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">6</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">x</span></th><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">h(x)</span></th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">1</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;1</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">6</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">x</span></th><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">h(x)</span></th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">1</td><td class="border border-slate-300 px-3 py-1 text-center">1</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">3</td><td class="border border-slate-300 px-3 py-1 text-center">6</td></tr></tbody></table>'],
        answer: 1,
        hint: 'Compute h(1), h(2), and h(3).',
        solution: `<span class="math">h(1) = &minus;2</span>, <span class="math">h(2) = 1</span>, <span class="math">h(3) = 6</span>, which matches only one table.`,
        desmos: 'Type 1^2 &minus; 3, 2^2 &minus; 3, and 3^2 &minus; 3.'
      },
      // SAT Practice Test #4, Math Module 2, Question 9
      {
        id: 'adv-o-e14', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 270(0.1)<sup>x</sup></span>. What is the value of <span class="math">f(0)</span>?`,
        choices: ['0', '1', '27', '270'],
        answer: 3,
        hint: 'Any nonzero number to the power 0 is 1.',
        solution: `<span class="math">f(0) = 270(0.1)<sup>0</sup> = 270 &times; 1 = 270</span>.`,
        desmos: 'Type 270 * 0.1^0 to get 270.'
      },
      // SAT Practice Test #5, Math Module 2, Question 4
      {
        id: 'adv-o-e15', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">16x<sup>3y</sup><sup>2</sup> + 14xy</span>?`,
        choices: ['<span class="math">2xy(8xy + 7)</span>', '<span class="math">2xy(8x<sup>2y</sup> + 7)</span>', '<span class="math">14xy(2x<sup>2y</sup> + 1)</span>', '<span class="math">14xy(8x<sup>2y</sup> + 1)</span>'],
        answer: 1,
        hint: 'Factor out the greatest common factor, 2xy.',
        solution: `<span class="math">16x<sup>3y</sup><sup>2</sup> + 14xy = 2xy(8x<sup>2y</sup> + 7)</span>.`,
        desmos: 'Test x = 1, y = 1: the sum is 30, and only 2xy(8x^2y + 7) gives 30.'
      },
      // SAT Practice Test #5, Math Module 2, Question 7
      {
        id: 'adv-o-e16', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<span class="math">(d &minus; 30)(d + 30) &minus; 7 = &minus;7</span><br>What is a solution to the given equation?`,
        answer: 30, accept: ['30', '-30'],
        hint: 'Add 7 to both sides, then the product must be zero.',
        solution: `Adding 7 gives <span class="math">(d &minus; 30)(d + 30) = 0</span>, so <span class="math">d = 30</span> or <span class="math">d = &minus;30</span>. Either is correct.`,
        desmos: 'Type (30 &minus; 30)(30 + 30) &minus; 7 to see &minus;7.'
      },
      // SAT Practice Test #5, Math Module 1, Question 5
      {
        id: 'adv-o-e17', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">x</span></th><th class="border border-slate-300 px-3 py-1 bg-slate-50"><span class="math">f(x)</span></th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;1</td><td class="border border-slate-300 px-3 py-1 text-center">16</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">0</td><td class="border border-slate-300 px-3 py-1 text-center">17</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">1</td><td class="border border-slate-300 px-3 py-1 text-center">18</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">19</td></tr></tbody></table>The table shows selected values from function <span class="math">f</span>. Which of the following is the best description of function <span class="math">f</span>?`,
        choices: ['Decreasing linear', 'Increasing linear', 'Decreasing exponential', 'Increasing exponential'],
        answer: 1,
        hint: 'Check whether the values change by a constant difference or a constant factor.',
        solution: `Each time <span class="math">x</span> increases by 1, <span class="math">f(x)</span> increases by 1, a constant difference, and the values grow, so <span class="math">f</span> is increasing linear.`,
        desmos: 'Check differences: 17&minus;16 = 18&minus;17 = 19&minus;18 = 1.'
      },
      // SAT Practice Test #6, Math Module 1, Question 9
      {
        id: 'adv-o-e18', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<span class="math">P(t) = 1,800(1.02)<sup>t</sup></span><br>The function <span class="math">P</span> gives the estimated number of marine mammals in a certain area, where <span class="math">t</span> is the number of years since a study began. What is the best interpretation of <span class="math">P(0) = 1,800</span> in this context?`,
        choices: ['The estimated number of marine mammals in the area was 102 when the study began.', 'The estimated number of marine mammals in the area was 1,800 when the study began.', 'The estimated number of marine mammals in the area increased by 102 each year during the study.', 'The estimated number of marine mammals in the area increased by 1,800 each year during the study.'],
        answer: 1,
        hint: 'P(0) is the value when t = 0, the start of the study.',
        solution: `<span class="math">P(0) = 1,800(1.02)<sup>0</sup> = 1,800</span>, the estimated number when the study began.`,
        desmos: 'Type 1800 * 1.02^0 to see 1,800.'
      },
      // SAT Practice Test #6, Math Module 2, Question 8
      {
        id: 'adv-o-e19', domain: 'advanced', level: 'easy', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">5x<sup>5</sup> &minus; 6x<sup>4</sup> + 8x<sup>3</sup></span>?`,
        choices: ['<span class="math">x<sup>4</sup>(5x &minus; 6)</span>', '<span class="math">x<sup>3</sup>(5x<sup>2</sup> &minus; 6x + 8)</span>', '<span class="math">8x<sup>3</sup>(5x<sup>2</sup> &minus; 6x + 1)</span>', '<span class="math">6x<sup>5</sup>(&minus;6x<sup>4</sup> + 8x<sup>3</sup> + 1)</span>'],
        answer: 1,
        hint: 'Factor out the greatest common factor, x^3.',
        solution: `<span class="math">5x<sup>5</sup> &minus; 6x<sup>4</sup> + 8x<sup>3</sup> = x<sup>3</sup>(5x<sup>2</sup> &minus; 6x + 8)</span>.`,
        desmos: 'Test x = 1: the sum is 7, and only x^3(5x^2 &minus; 6x + 8) gives 7.'
      },
      // SAT Practice Test #6, Math Module 1, Question 3
      {
        id: 'adv-o-e20', domain: 'advanced', level: 'easy', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math">k<sup>2</sup> &minus; 53 = 91</span><br>What is the positive solution to the given equation?`,
        choices: ['144', '72', '38', '12'],
        answer: 3,
        hint: 'Add 53 to both sides, then take the square root.',
        solution: `<span class="math">k<sup>2</sup> = 144</span>, so <span class="math">k = 12</span> (positive).`,
        desmos: 'Type &radic;(91 + 53) to get 12.'
      },
      // Original question (written by Instinct, not College Board)
      {
        id: 'adv-o-e21', domain: 'advanced', level: 'easy', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `If <span class="math">f(x) = x<sup>2</sup> &minus; 3x</span>, what is the value of <span class="math">f(4)</span>?`,
        choices: ['4', '8', '12', '28'],
        answer: 0,
        hint: 'Substitute 4 for x.',
        solution: `<span class="math">f(4) = 4<sup>2</sup> &minus; 3(4) = 16 &minus; 12 = 4</span>.`,
        desmos: 'Type 4^2 &minus; 3*4 to get 4.'
      },
      // SAT Practice Test #8, Math Module 1, Question 12
      {
        id: 'adv-o-m1', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `A model predicts that the population of Bergen was 15,000 in 2005. The model also predicts that each year for the next 5 years, the population <span class="math">p</span> increased by 4% of the previous year's population. Which equation best represents this model, where <span class="math">x</span> is the number of years after 2005, for <span class="math">x &le; 5</span>?`,
        choices: ['<span class="math">p = 0.96(15,000)<sup>x</sup></span>', '<span class="math">p = 1.04(15,000)<sup>x</sup></span>', '<span class="math">p = 15,000(0.96)<sup>x</sup></span>', '<span class="math">p = 15,000(1.04)<sup>x</sup></span>'],
        answer: 3,
        hint: 'A 4% increase each year multiplies the population by 1.04 each year.',
        solution: `Start at 15,000 and multiply by 1.04 each year: <span class="math">p = 15,000(1.04)<sup>x</sup></span>.`,
        desmos: 'Graph y = 15000(1.04)^x and read y at x = 1: 15,600, which is 4% more than 15,000.'
      },
      // SAT Practice Test #8, Math Module 1, Question 14
      {
        id: 'adv-o-m2', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'spr',
        prompt: `The expression <span class="math">90y<sup>5</sup> &minus; 54y<sup>4</sup></span> is equivalent to <span class="math">ry<sup>4</sup>(15y &minus; 9)</span>, where <span class="math">r</span> is a constant. What is the value of <span class="math">r</span>?`,
        answer: 6, accept: ['6'],
        hint: 'Divide 90y<sup>5</sup> by y<sup>4</sup>(15y).',
        solution: `<span class="math">ry<sup>4</sup>(15y) = 15ry<sup>5</sup></span>, which must equal <span class="math">90y<sup>5</sup></span>. So <span class="math">15r = 90</span> and <span class="math">r = 6</span>. Check: <span class="math">6 &times; 9 = 54</span>.`,
        desmos: 'Type 90/15 to get 6.'
      },
      // SAT Practice Test #8, Math Module 1, Question 16
      {
        id: 'adv-o-m3', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `The area <span class="math">A</span>, in square centimeters, of a rectangular cutting board can be represented by the expression <span class="math">w(w + 9)</span>, where <span class="math">w</span> is the width, in centimeters, of the cutting board. Which expression represents the length, in centimeters, of the cutting board?`,
        choices: ['<span class="math">w(w + 9)</span>', '<span class="math">w</span>', '9', '<span class="math">(w + 9)</span>'],
        answer: 3,
        hint: 'Area = length &times; width.',
        solution: `Since area = length &times; width and the width is <span class="math">w</span>, the length is <span class="math">w + 9</span>.`,
        desmos: 'Let w = 2: the area is 2(11) = 22, and 22 &divide; 2 = 11 = w + 9.'
      },
      // SAT Practice Test #8, Math Module 1, Question 17
      {
        id: 'adv-o-m4', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `<span class="math">p = </span><span class="math"><span class="frac"><span>k</span><span>4j + 9</span></span></span><br>The given equation relates the distinct positive numbers <span class="math">p</span>, <span class="math">k</span>, and <span class="math">j</span>. Which equation correctly expresses <span class="math">4j + 9</span> in terms of <span class="math">p</span> and <span class="math">k</span>?`,
        choices: ['<span class="math">4j + 9 = </span><span class="math"><span class="frac"><span>k</span><span>p</span></span></span>', '<span class="math">4j + 9 = kp</span>', '<span class="math">4j + 9 = k &minus; p</span>', '<span class="math">4j + 9 = </span><span class="math"><span class="frac"><span>p</span><span>k</span></span></span>'],
        answer: 0,
        hint: 'Multiply both sides by 4j + 9, then divide by p.',
        solution: `<span class="math">p(4j + 9) = k</span>, so <span class="math">4j + 9 = </span><span class="math"><span class="frac"><span>k</span><span>p</span></span></span>.`,
        desmos: 'Test numbers: j = 1, k = 26 gives p = 2, and 26/2 = 13 = 4(1) + 9.'
      },
      // SAT Practice Test #8, Math Module 2, Question 10
      {
        id: 'adv-o-m5', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = 7x<sup>3</sup></span>. In the <span class="math">xy</span>-plane, the graph of <span class="math">y = g(x)</span> is the result of shifting the graph of <span class="math">y = f(x)</span> down 2 units. Which equation defines function <span class="math">g</span>?`,
        choices: ['<span class="math">g(x) = <span class="frac"><span>7</span><span>2</span></span>x<sup>3</sup></span>', '<span class="math">g(x) = 7x<sup><span class="frac"><span>3</span><span>2</span></span></sup></span>', '<span class="math">g(x) = 7x<sup>3</sup> + 2</span>', '<span class="math">g(x) = 7x<sup>3</sup> &minus; 2</span>'],
        answer: 3,
        hint: 'Shifting a graph down 2 units subtracts 2 from every output.',
        solution: `<span class="math">g(x) = f(x) &minus; 2 = 7x<sup>3</sup> &minus; 2</span>.`,
        desmos: 'Graph y = 7x^3 and y = 7x^3 &minus; 2 and compare.'
      },
      // SAT Practice Test #9, Math Module 1, Question 11
      {
        id: 'adv-o-m6', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `A company opens an account with an initial balance of $36,100.00. The account earns interest, and no additional deposits or withdrawals are made. The account balance is given by an exponential function <span class="math">A</span>, where <span class="math">A(t)</span> is the account balance, in dollars, <span class="math">t</span> years after the account is opened. The account balance after 13 years is $68,071.93. Which equation could define <span class="math">A</span>?`,
        choices: ['<span class="math">A(t) = 36,100.00(1.05)<sup>t</sup></span>', '<span class="math">A(t) = 31,971.93(1.05)<sup>t</sup></span>', '<span class="math">A(t) = 31,971.93(0.05)<sup>t</sup></span>', '<span class="math">A(t) = 36,100.00(0.05)<sup>t</sup></span>'],
        answer: 0,
        hint: 'The initial balance is the coefficient; growth uses a factor greater than 1.',
        solution: `The initial balance is $36,100.00, and the balance grows, so <span class="math">A(t) = 36,100.00(1.05)<sup>t</sup></span>. Check: <span class="math">36,100(1.05)<sup>13</sup> &asymp; 68,071.93</span>.`,
        desmos: 'Type 36100 * 1.05^13 to see about 68,071.93.'
      },
      // SAT Practice Test #9, Math Module 1, Question 17
      {
        id: 'adv-o-m7', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<span class="math">f(x) = (x + 6)(x + 5)(x &minus; 4)</span><br>The function <span class="math">f</span> is given. Which table of values represents <span class="math">y = f(x) &minus; 3</span>?`,
        choices: ['<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;6</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;9</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;5</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;8</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">1</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;6</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;5</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;3</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;6</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;5</td><td class="border border-slate-300 px-3 py-1 text-center">&minus;2</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">7</td></tr></tbody></table>', '<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">y</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;6</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">&minus;5</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr></tbody></table>'],
        answer: 1,
        hint: 'Each of &minus;6, &minus;5, and 4 is a zero of f, so f(x) &minus;3 = &minus;3 at all three.',
        solution: `<span class="math">f(&minus;6) = f(&minus;5) = f(4) = 0</span>, so <span class="math">y = 0 &minus; 3 = &minus;3</span> at each x-value. Only table B shows &minus;3 throughout.`,
        desmos: 'Graph y = (x+6)(x+5)(x&minus;4) &minus; 3 and check the table values.'
      },
      // SAT Practice Test #9, Math Module 2, Question 11
      {
        id: 'adv-o-m8', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Time (years)</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Total amount (dollars)</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">0</td><td class="border border-slate-300 px-3 py-1 text-center">604.00</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">1</td><td class="border border-slate-300 px-3 py-1 text-center">606.42</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">608.84</td></tr></tbody></table>Rosa opened a savings account at a bank. The table shows the exponential relationship between the time <span class="math">t</span>, in years, since Rosa opened the account and the total amount <span class="math">n</span>, in dollars, in the account. If Rosa made no additional deposits or withdrawals, which of the following equations best represents the relationship between <span class="math">t</span> and <span class="math">n</span>?`,
        choices: ['<span class="math">n = (1 + 604)<sup>t</sup></span>', '<span class="math">n = (1 + 0.004)<sup>t</sup></span>', '<span class="math">n = 604(1 + 0.004)<sup>t</sup></span>', '<span class="math">n = 0.004(1 + 604)<sup>t</sup></span>'],
        answer: 2,
        hint: 'The initial amount is the coefficient, and the growth factor is the ratio of consecutive amounts.',
        solution: `At <span class="math">t = 0</span>, <span class="math">n = 604</span>, so the coefficient is 604. The ratio is <span class="math">606.42 / 604 &asymp; 1.004</span>. So <span class="math">n = 604(1.004)<sup>t</sup></span>.`,
        desmos: 'Type 604 * 1.004^2 to see 608.84, matching the table.'
      },
      // SAT Practice Test #9, Math Module 2, Question 14
      {
        id: 'adv-o-m9', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<span class="math">z<sup>2</sup> + 10z &minus; 24 = 0</span><br>What is one of the solutions to the given equation?`,
        answer: 2, accept: ['2', '-12'],
        hint: 'Factor the quadratic.',
        solution: `<span class="math">(z + 12)(z &minus; 2) = 0</span>, so <span class="math">z = 2</span> or <span class="math">z = &minus;12</span>.`,
        desmos: 'Graph y = z^2 + 10z &minus; 24. It crosses the z-axis at 2 and &minus;12.'
      },
      // SAT Practice Test #9, Math Module 2, Question 18
      {
        id: 'adv-o-m10', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<span class="math">m(t) = &minus;0.0274</span><span class="math">(</span><span class="math"><span class="frac"><span>t</span><span>7</span></span></span><span class="math">)<sup>2</sup> + 7.3873</span><span class="math">(</span><span class="math"><span class="frac"><span>t</span><span>7</span></span></span><span class="math">) + 75.032</span><br>The function <span class="math">m</span> gives the predicted body mass <span class="math">m(t)</span>, in kilograms (kg), of a certain animal <span class="math">t</span> days after it was born in a wildlife reserve, where <span class="math">t &le; 390</span>. Which of the following is the best interpretation of the statement "<span class="math">m(330)</span> is approximately equal to 362" in this context?`,
        choices: ['The predicted body mass of the animal was approximately 330 kg 362 days after it was born.', 'The predicted body mass of the animal was approximately 362 kg 330 days after it was born.', 'The predicted body mass of the animal was approximately 362 kg <span class="math"><span class="frac"><span>330</span><span>7</span></span></span> days after it was born.', 'The predicted body mass of the animal was approximately <span class="math"><span class="frac"><span>330</span><span>7</span></span></span> kg 362 days after it was born.'],
        answer: 1,
        hint: 'The input is days and the output is kilograms.',
        solution: `<span class="math">m(330) &asymp; 362</span> means that 330 days after birth, the predicted mass is about 362 kg.`,
        desmos: 'Type the function into Desmos and evaluate m(330) to see about 362.'
      },
      // SAT Practice Test #10, Math Module 1, Question 11
      {
        id: 'adv-o-m11', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math">(m<sup>4q</sup><sup>4z</sup><sup>-1</sup>)(mq<sup>5z</sup><sup>3</sup>)</span>, where <span class="math">m</span>, <span class="math">q</span>, and <span class="math">z</span> are positive?`,
        choices: ['<span class="math">m<sup>4q</sup><sup>20z</sup><sup>-3</sup></span>', '<span class="math">m<sup>5q</sup><sup>9z</sup><sup>2</sup></span>', '<span class="math">m<sup>6q</sup><sup>8z</sup><sup>-1</sup></span>', '<span class="math">m<sup>20q</sup><sup>12z</sup><sup>-2</sup></span>'],
        answer: 1,
        hint: 'Add the exponents of each base when multiplying.',
        solution: `<span class="math">m<sup>4+1</sup> q<sup>4+5</sup> z<sup>-1+3</sup> = m<sup>5q</sup><sup>9z</sup><sup>2</sup></span>.`,
        desmos: 'Let m = q = z = 2: the given product is 2^11, and only m^5q^9z^2 matches.'
      },
      // SAT Practice Test #10, Math Module 1, Question 14
      {
        id: 'adv-o-m12', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = (x &minus; 6)(x &minus; 2)(x + 6)</span>. In the <span class="math">xy</span>-plane, the graph of <span class="math">y = g(x)</span> is the result of translating the graph of <span class="math">y = f(x)</span> up 4 units. What is the value of <span class="math">g(0)</span>?`,
        answer: 76, accept: ['76'],
        hint: 'Translating up 4 adds 4 to every output, so g(0) = f(0) + 4.',
        solution: `<span class="math">f(0) = (&minus;6)(&minus;2)(6) = 72</span>, so <span class="math">g(0) = 72 + 4 = 76</span>.`,
        desmos: 'Type (0&minus;6)(0&minus;2)(0+6) + 4 to get 76.'
      },
      // SAT Practice Test #10, Math Module 1, Question 15
      {
        id: 'adv-o-m13', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The function <span class="math">f(w) = 6w<sup>2</sup></span> gives the area of a rectangle, in square feet (ft<sup>2</sup>), if its width is <span class="math">w</span> ft and its length is 6 times its width. Which of the following is the best interpretation of <span class="math">f(14) = 1,176</span>?`,
        choices: ['If the width of the rectangle is 14 ft, then the area of the rectangle is 1,176 ft<sup>2</sup>.', 'If the width of the rectangle is 14 ft, then the length of the rectangle is 1,176 ft.', 'If the width of the rectangle is 1,176 ft, then the length of the rectangle is 14 ft.', 'If the width of the rectangle is 1,176 ft, then the area of the rectangle is 14 ft<sup>2</sup>.'],
        answer: 0,
        hint: 'The input is the width and the output is the area.',
        solution: `<span class="math">f(14) = 1,176</span> means a width of 14 ft gives an area of 1,176 ft<sup>2</sup>.`,
        desmos: 'Type 6 * 14^2 to get 1,176.'
      },
      // SAT Practice Test #10, Math Module 1, Question 16
      {
        id: 'adv-o-m14', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The number of bacteria in a liquid medium doubles every day. There are 44,000 bacteria in the liquid medium at the start of an observation. Which of the following represents the number of bacteria, <span class="math">y</span>, in the liquid medium <span class="math">t</span> days after the start of the observation?`,
        choices: ['<span class="math">y = </span><span class="math"><span class="frac"><span>1</span><span>2</span></span></span><span class="math">(44,000)<sup>t</sup></span>', '<span class="math">y = 2(44,000)<sup>t</sup></span>', '<span class="math">y = 44,000</span><span class="math">(</span><span class="math"><span class="frac"><span>1</span><span>2</span></span></span><span class="math">)<sup>t</sup></span>', '<span class="math">y = 44,000(2)<sup>t</sup></span>'],
        answer: 3,
        hint: 'Doubling means multiplying by 2 each day, starting from 44,000.',
        solution: `Start at 44,000 and multiply by 2 each day: <span class="math">y = 44,000(2)<sup>t</sup></span>.`,
        desmos: 'At t = 1 the count should be 88,000. Type 44000*2^1 to check.'
      },
      // SAT Practice Test #10, Math Module 1, Question 17
      {
        id: 'adv-o-m15', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">x</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">h(x)</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">0</td><td class="border border-slate-300 px-3 py-1 text-center">1.23</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">1.54</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">1.94</td></tr></tbody></table>The table shows the exponential relationship between the number of years, <span class="math">x</span>, since Hana started training in pole vault, and the estimated height <span class="math">h(x)</span>, in meters, of her best pole vault for that year. Which of the following functions best represents this relationship, where <span class="math">x &le; 4</span>?`,
        choices: ['<span class="math">h(x) = 1.12(0.23)<sup>x</sup></span>', '<span class="math">h(x) = 1.12(1.23)<sup>x</sup></span>', '<span class="math">h(x) = 1.23(0.12)<sup>x</sup></span>', '<span class="math">h(x) = 1.23(1.12)<sup>x</sup></span>'],
        answer: 3,
        hint: 'The value at x = 0 is the coefficient, and the heights grow, so the base is greater than 1.',
        solution: `At <span class="math">x = 0</span>, <span class="math">h = 1.23</span>, so the coefficient is 1.23. The heights increase, and <span class="math">1.23(1.12)<sup>2</sup> &asymp; 1.54</span>, matching the table. So <span class="math">h(x) = 1.23(1.12)<sup>x</sup></span>.`,
        desmos: 'Type 1.23 * 1.12^4 to see about 1.94, matching the table.'
      },
      // SAT Practice Test #10, Math Module 2, Question 10
      {
        id: 'adv-o-m16', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math">y = 76</span><br><span class="math">y = x<sup>2</sup> &minus; 5</span><br>The graphs of the given equations in the <span class="math">xy</span>-plane intersect at the point <span class="math">(x, y)</span>. What is a possible value of <span class="math">x</span>?`,
        choices: ['<span class="math">-</span><span class="math"><span class="frac"><span>76</span><span>5</span></span></span>', '&minus;9', '5', '76'],
        answer: 1,
        hint: 'Set the equations equal: x^2 &minus; 5 = 76.',
        solution: `<span class="math">x<sup>2</sup> = 81</span>, so <span class="math">x = 9</span> or <span class="math">x = &minus;9</span>. Of the choices, &minus;9 works.`,
        desmos: 'Graph y = 76 and y = x^2 &minus; 5. They cross at x = 9 and x = &minus;9.'
      },
      // SAT Practice Test #10, Math Module 2, Question 14
      {
        id: 'adv-o-m17', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The exponential function <span class="math">g</span> is defined by <span class="math">g(x) = 19 &times; a<sup>x</sup></span>, where <span class="math">a</span> is a positive constant. If <span class="math">g(3) = 2,375</span>, what is the value of <span class="math">g(4)</span>?`,
        answer: 11875, accept: ['11875', '11,875'],
        hint: 'Find a from g(3), then multiply by a to get g(4).',
        solution: `<span class="math">19a<sup>3</sup> = 2,375</span> gives <span class="math">a<sup>3</sup> = 125</span>, so <span class="math">a = 5</span>. Then <span class="math">g(4) = 19 &times; 5<sup>4</sup> = 11,875</span>.`,
        desmos: 'Type 19 * 5^4 to get 11,875.'
      },
      // SAT Practice Test #10, Math Module 2, Question 17
      {
        id: 'adv-o-m18', domain: 'advanced', level: 'medium', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math"><span class="frac"><span>8x(x - 7) - 3(x - 7)</span><span>2x - 14</span></span></span>, where <span class="math">x > 7</span>?`,
        choices: ['<span class="math"><span class="frac"><span>x - 7</span><span>5</span></span></span>', '<span class="math"><span class="frac"><span>8x - 3</span><span>2</span></span></span>', '<span class="math"><span class="frac"><span>8x^2 - 3x - 14</span><span>2x - 14</span></span></span>', '<span class="math"><span class="frac"><span>8x^2 - 3x - 77</span><span>2x - 14</span></span></span>'],
        answer: 1,
        hint: 'Factor (x &minus; 7) out of the numerator and 2 out of the denominator.',
        solution: `The numerator is <span class="math">(8x &minus; 3)(x &minus; 7)</span> and the denominator is <span class="math">2(x &minus; 7)</span>. Canceling gives <span class="math"><span class="frac"><span>8x - 3</span><span>2</span></span></span>.`,
        desmos: 'Let x = 8: the given expression is 61/2, and only (8x &minus; 3)/2 matches.'
      },
      // SAT Practice Test #10, Math Module 2, Question 18
      {
        id: 'adv-o-m19', domain: 'advanced', level: 'medium', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = (&minus;8)(2)<sup>x</sup> + 22</span>. What is the y-intercept of the graph of <span class="math">y = f(x)</span> in the <span class="math">xy</span>-plane?`,
        choices: ['<span class="math">(0, 14)</span>', '<span class="math">(0, 2)</span>', '<span class="math">(0, 22)</span>', '<span class="math">(0, &minus;8)</span>'],
        answer: 0,
        hint: 'The y-intercept is f(0).',
        solution: `<span class="math">f(0) = &minus;8(1) + 22 = 14</span>, so the y-intercept is <span class="math">(0, 14)</span>.`,
        desmos: 'Graph y = &minus;8(2^x) + 22 and click the y-intercept: (0, 14).'
      },
      // SAT Practice Test #7, Math Module 1, Question 16
      {
        id: 'adv-o-m20', domain: 'advanced', level: 'medium', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = |x &minus; 4x|</span>. What value of <span class="math">a</span> satisfies <span class="math">f(5) &minus; f(a) = &minus;15</span>?`,
        choices: ['&minus;20', '5', '10', '45'],
        answer: 2,
        hint: 'Simplify f(x) = |&minus;3x|, then substitute.',
        solution: `<span class="math">f(5) = |-15| = 15</span> and <span class="math">f(a) = |-3a|</span>. So <span class="math">15 &minus; |-3a| = &minus;15</span>, giving <span class="math">|-3a| = 30</span>, so <span class="math">a = 10</span> or <span class="math">a = &minus;10</span>. Of the choices, 10 works.`,
        desmos: 'Type |5 &minus; 4*5| &minus; |10 &minus; 4*10| to see &minus;15.'
      },
      // SAT Practice Test #8, Math Module 1, Question 20
      {
        id: 'adv-o-h1', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `<span class="math">y = x<sup>2</sup> &minus; 14x + 22</span><br>The given equation relates the variables <span class="math">x</span> and <span class="math">y</span>. For what value of <span class="math">x</span> does the value of <span class="math">y</span> reach its minimum?`,
        answer: 7, accept: ['7'],
        hint: 'The minimum of an upward parabola is at x = &minus;b/(2a).',
        solution: `<span class="math">x = 14 / 2 = 7</span>.`,
        desmos: 'Graph y = x^2 &minus; 14x + 22 and click the lowest point. It is at x = 7.'
      },
      // SAT Practice Test #8, Math Module 1, Question 24
      {
        id: 'adv-o-h2', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math">x &minus; 29 = (x &minus; a)(x &minus; 29)</span><br>Which of the following are solutions to the given equation, where <span class="math">a</span> is a constant and <span class="math">a > 30</span>?<br>I. <span class="math">a</span><br>II. <span class="math">a + 1</span><br>III. 29`,
        choices: ['I and II only', 'I and III only', 'II and III only', 'I, II, and III'],
        answer: 2,
        hint: 'Move everything to one side and factor out (x &minus; 29).',
        solution: `<span class="math">(x &minus; 29) &minus; (x &minus; a)(x &minus; 29) = 0</span> gives <span class="math">(x &minus; 29)(1 &minus; x + a) = 0</span>. So <span class="math">x = 29</span> or <span class="math">x = a + 1</span>. Only II and III.`,
        desmos: 'Set a = 31 and graph both sides. They cross at x = 29 and x = 32 = a + 1.'
      },
      // SAT Practice Test #8, Math Module 1, Question 25
      {
        id: 'adv-o-h3', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `In the <span class="math">xy</span>-plane, the graph of the equation <span class="math">y = &minus;x<sup>2</sup> + 9x &minus; 100</span> intersects the line <span class="math">y = c</span> at exactly one point. What is the value of <span class="math">c</span>?`,
        choices: ['<span class="math">&minus;<span class="frac"><span>481</span><span>4</span></span></span>', '<span class="math">&minus;100</span>', '<span class="math">&minus;<span class="frac"><span>319</span><span>4</span></span></span>', '<span class="math">&minus;<span class="frac"><span>9</span><span>2</span></span></span>'],
        answer: 2,
        hint: 'A horizontal line touches a downward parabola once at its vertex.',
        solution: `The vertex is at <span class="math">x = 9/2</span>. <span class="math">y = &minus;(81/4) + 81/2 &minus; 100 = &minus;319/4</span>, so <span class="math">c = &minus;319/4</span>.`,
        desmos: 'Graph the parabola and click its vertex at (4.5, &minus;79.75). That is &minus;319/4.'
      },
      // SAT Practice Test #8, Math Module 1, Question 26
      {
        id: 'adv-o-h4', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The functions <span class="math">f</span> and <span class="math">g</span> are defined by the given equations, where <span class="math">x &ge; 0</span>. Which of the following equations displays, as a constant or coefficient, the maximum value of the function it defines, where <span class="math">x &ge; 0</span>?<br>I. <span class="math">f(x) = 18(1.25)<sup>x</sup> + 41</span><br>II. <span class="math">g(x) = 9(0.73)<sup>x</sup></span>`,
        choices: ['I only', 'II only', 'I and II', 'Neither I nor II'],
        answer: 1,
        hint: 'Decide whether each function increases or decreases for x &ge; 0.',
        solution: `<span class="math">f</span> grows because 1.25 is greater than 1, so it has no maximum. <span class="math">g</span> decays because 0.73 is less than 1, so its maximum is at <span class="math">x = 0</span>: <span class="math">g(0) = 9</span>, the coefficient. Only II.`,
        desmos: 'Graph both. f climbs forever; g starts at (0, 9) and falls.'
      },
      // SAT Practice Test #8, Math Module 2, Question 26
      {
        id: 'adv-o-h5', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math"><span class="frac"><span>x^2</span><span>&radic;(x^2 &minus; c^2)</span></span></span> <span class="math">=</span> <span class="math"><span class="frac"><span>c^2</span><span>&radic;(x^2 &minus; c^2)</span></span></span> <span class="math">+ 39</span><br>In the given equation, <span class="math">c</span> is a positive constant. Which of the following is one of the solutions to the given equation?`,
        choices: ['<span class="math">&minus;c</span>', '<span class="math">&minus;c<sup>2</sup> &minus; 39<sup>2</sup></span>', '&minus;&radic;<span class="math">(39<sup>2</sup> &minus; c<sup>2</sup>)</span>', '&minus;&radic;<span class="math">(c<sup>2</sup> + 39<sup>2</sup>)</span>'],
        answer: 3,
        hint: 'Move the c<sup>2</sup> fraction to the left and combine.',
        solution: `<span class="math"><span class="frac"><span>x^2 - c^2</span><span>&radic;(x^2 &minus; c^2)</span></span></span> = &radic;(x<sup>2</sup> &minus; c<sup>2</sup>) = 39, so <span class="math">x<sup>2</sup> &minus; c<sup>2</sup> = 39<sup>2</sup></span> and <span class="math">x = &plusmn;</span>&radic;<span class="math">(c<sup>2</sup> + 39<sup>2</sup>)</span>. The negative root is choice D.`,
        desmos: 'Set c = 1 and graph both sides. They cross at x = &plusmn;&radic;1522.'
      },
      // SAT Practice Test #8, Math Module 2, Question 27
      {
        id: 'adv-o-h6', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The quadratic function <span class="math">g</span> models the depth, in meters, below the surface of the water of a seal <span class="math">t</span> minutes after the seal entered the water during a dive. The function estimates that the seal reached its maximum depth of 302.4 meters 6 minutes after it entered the water and then reached the surface of the water 12 minutes after it entered the water. Based on the function, what was the estimated depth, to the nearest meter, of the seal 10 minutes after it entered the water?`,
        answer: 168, accept: ['168'],
        hint: 'The seal is at the surface at t = 0 and t = 12, and the vertex is at t = 6.',
        solution: `Write <span class="math">g(t) = 302.4 &minus; a(t &minus; 6)<sup>2</sup></span>. At <span class="math">t = 0</span>, <span class="math">g = 0</span>, so <span class="math">a = 302.4/36 = 8.4</span>. Then <span class="math">g(10) = 302.4 &minus; 8.4(16) = 168</span>.`,
        desmos: 'Graph y = 302.4 &minus; 8.4(x &minus; 6)^2 and read y at x = 10.'
      },
      // SAT Practice Test #9, Math Module 1, Question 21
      {
        id: 'adv-o-h7', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<span class="math">&radic;(x &minus; 2)<sup>2</sup> = &radic;(3x + 34)</span><br>What is the smallest solution to the given equation?`,
        answer: -3, accept: ['-3'],
        hint: 'Square both sides, solve, and check each solution in the original equation.',
        solution: `Squaring gives <span class="math">(x &minus; 2)<sup>2</sup> = 3x + 34</span>, so <span class="math">x<sup>2</sup> &minus; 7x &minus; 30 = 0</span> and <span class="math">(x &minus; 10)(x + 3) = 0</span>. Both 10 and &minus;3 check out; the smallest is &minus;3.`,
        desmos: 'Graph y = sqrt((x&minus;2)^2) and y = sqrt(3x+34). They cross at x = &minus;3 and x = 10.'
      },
      // SAT Practice Test #9, Math Module 1, Question 22
      {
        id: 'adv-o-h8', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `Function <span class="math">f</span> is defined by <span class="math">f(x) = (x + 6)(x + 5)(x + 1)</span>. Function <span class="math">g</span> is defined by <span class="math">g(x) = f(x &minus; 1)</span>. The graph of <span class="math">y = g(x)</span> in the <span class="math">xy</span>-plane has x-intercepts at <span class="math">(a, 0)</span>, <span class="math">(b, 0)</span>, and <span class="math">(c, 0)</span>, where <span class="math">a</span>, <span class="math">b</span>, and <span class="math">c</span> are distinct constants. What is the value of <span class="math">a + b + c</span>?`,
        choices: ['&minus;15', '&minus;9', '11', '15'],
        answer: 1,
        hint: 'The zeros of g(x) = f(x &minus; 1) are each 1 more than the zeros of f.',
        solution: `The zeros of <span class="math">f</span> are &minus;6, &minus;5, and &minus;1, so the zeros of <span class="math">g</span> are &minus;5, &minus;4, and 0. Their sum is <span class="math">&minus;5 &minus; 4 + 0 = &minus;9</span>.`,
        desmos: 'Graph y = (x+5)(x+4)(x) and read the three x-intercepts: &minus;5, &minus;4, 0.'
      },
      // SAT Practice Test #9, Math Module 1, Question 23
      {
        id: 'adv-o-h9', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `For <span class="math">x > 0</span>, the function <span class="math">f</span> is defined as follows:<br><br><span class="math">f(x)</span> equals 201% of <span class="math">x</span><br><br>Which of the following could describe this function?`,
        choices: ['Decreasing exponential', 'Decreasing linear', 'Increasing exponential', 'Increasing linear'],
        answer: 3,
        hint: '201% of x is 2.01x, which is a line with positive slope.',
        solution: `<span class="math">f(x) = 2.01x</span> is a linear function, and since 2.01 is positive, it is increasing.`,
        desmos: 'Graph y = 2.01x. It is a straight line that rises.'
      },
      // SAT Practice Test #9, Math Module 1, Question 24
      {
        id: 'adv-o-h10', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `<span class="math">f(x) = 4x<sup>2</sup> + 64x + 262</span><br>The function <span class="math">g</span> is defined by <span class="math">g(x) = f(x + 5)</span>. For what value of <span class="math">x</span> does <span class="math">g(x)</span> reach its minimum?`,
        choices: ['&minus;13', '&minus;8', '&minus;5', '&minus;3'],
        answer: 0,
        hint: 'Find where f reaches its minimum, then shift by 5.',
        solution: `The minimum of <span class="math">f</span> is at <span class="math">x = &minus;64/8 = &minus;8</span>. Since <span class="math">g(x) = f(x + 5)</span>, the minimum of <span class="math">g</span> is at <span class="math">x + 5 = &minus;8</span>, so <span class="math">x = &minus;13</span>.`,
        desmos: 'Graph y = 4(x+5)^2 + 64(x+5) + 262 and click the vertex: (&minus;13, &minus;6).'
      },
      // SAT Practice Test #9, Math Module 2, Question 20
      {
        id: 'adv-o-h11', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f(t) = 60,000(2)</span><span class="math"><span class="frac"><span>t</span><span>410</span></span></span> gives the number of bacteria in a population <span class="math">t</span> minutes after an initial observation. How much time, in minutes, does it take for the number of bacteria in the population to double?`,
        answer: 410, accept: ['410'],
        hint: 'The population doubles when the exponent increases by 1.',
        solution: `The exponent <span class="math"><span class="frac"><span>t</span><span>410</span></span></span> increases by 1 when <span class="math">t</span> increases by 410, so the population doubles every 410 minutes.`,
        desmos: 'Type 60000*2^(410/410) and 60000*2^(0/410). The first is double the second.'
      },
      // SAT Practice Test #9, Math Module 2, Question 21
      {
        id: 'adv-o-h12', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = a<sup>x</sup> + b</span>, where <span class="math">a</span> and <span class="math">b</span> are constants and <span class="math">a > 0</span>. In the <span class="math">xy</span>-plane, the graph of <span class="math">y = f(x)</span> has a y-intercept at <span class="math">(0, &minus;25)</span> and passes through the point <span class="math">(2, 23)</span>. What is the value of <span class="math">a + b</span>?`,
        answer: -19, accept: ['-19'],
        hint: 'Use the y-intercept to find b, then the point (2, 23) to find a.',
        solution: `<span class="math">f(0) = 1 + b = &minus;25</span> gives <span class="math">b = &minus;26</span>. Then <span class="math">f(2) = a<sup>2</sup> &minus; 26 = 23</span> gives <span class="math">a<sup>2</sup> = 49</span>, so <span class="math">a = 7</span>. Therefore <span class="math">a + b = 7 &minus; 26 = &minus;19</span>.`,
        desmos: 'Graph y = 7^x &minus; 26. It passes through (0, &minus;25) and (2, 23).'
      },
      // SAT Practice Test #9, Math Module 2, Question 25
      {
        id: 'adv-o-h13', domain: 'advanced', level: 'hard', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which expression is equivalent to <span class="math"><span class="frac"><span>y + 12</span><span>x - 8</span></span></span> + <span class="math"><span class="frac"><span>y(x - 8)</span><span>x^2y - 8xy</span></span></span>?`,
        choices: ['<span class="math"><span class="frac"><span>xy + y + 4</span><span>x^3y - 16x^2y + 64xy</span></span></span>', '<span class="math"><span class="frac"><span>xy + 9y + 12</span><span>x^2y - 8xy + x - 8</span></span></span>', '<span class="math"><span class="frac"><span>xy^2 + 13xy - 8y</span><span>x^2y - 8xy</span></span></span>', '<span class="math"><span class="frac"><span>xy^2 + 13xy - 8y</span><span>x^3y - 16x^2y + 64xy</span></span></span>'],
        answer: 2,
        hint: 'Factor x^2y &minus; 8xy = xy(x &minus; 8), which cancels the second fraction down to 1/x.',
        solution: `The sum is <span class="math"><span class="frac"><span>y + 12</span><span>x - 8</span></span></span> + <span class="math"><span class="frac"><span>1</span><span>x</span></span></span> = <span class="math"><span class="frac"><span>xy + 13x - 8</span><span>x^2 - 8x</span></span></span>. Multiplying numerator and denominator by <span class="math">y</span> gives <span class="math"><span class="frac"><span>xy^2 + 13xy - 8y</span><span>x^2y - 8xy</span></span></span>.`,
        desmos: 'Let x = 9, y = 1: the given expression is 13 + 1/9 &asymp; 13.11. Only choice C matches.'
      },
      // SAT Practice Test #9, Math Module 2, Question 26
      {
        id: 'adv-o-h14', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `The function <span class="math">f</span> is defined by <span class="math">f(x) = a(2.2<sup>x</sup> + 2.2<sup>b</sup>)</span>, where <span class="math">a</span> and <span class="math">b</span> are integer constants and <span class="math">0 < a < b</span>. The functions <span class="math">g</span> and <span class="math">h</span> are equivalent to function <span class="math">f</span>, where <span class="math">k</span> and <span class="math">m</span> are constants. Which of the following equations displays the y-coordinate of the y-intercept of the graph of <span class="math">y = f(x)</span> in the <span class="math">xy</span>-plane as a constant or coefficient?<br>I. <span class="math">g(x) = a(2.2<sup>x</sup> + k)</span><br>II. <span class="math">h(x) = a(2.2)<sup>x</sup> + m</span>`,
        choices: ['I only', 'II only', 'I and II', 'Neither I nor II'],
        answer: 3,
        hint: 'Find the y-intercept of f and check whether either form shows it as a single constant or coefficient.',
        solution: `The y-intercept is <span class="math">f(0) = a(1 + 2.2<sup>b</sup>)</span>. In I, the displayed value would be <span class="math">a(1 + k)</span>, which is not a single constant or coefficient. In II, the intercept is <span class="math">a + m</span>, also not displayed as one constant or coefficient. Neither works.`,
        desmos: 'Test a = 1, b = 2: f(0) = 1 + 4.84 = 5.84, which appears in neither form directly.'
      },
      // SAT Practice Test #9, Math Module 2, Question 27
      {
        id: 'adv-o-h15', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<span class="math">x(kx &minus; 56) = &minus;16</span><br>In the given equation, <span class="math">k</span> is an integer constant. If the equation has no real solution, what is the least possible value of <span class="math">k</span>?`,
        answer: 50, accept: ['50'],
        hint: 'Rewrite as a quadratic in x and use the discriminant.',
        solution: `<span class="math">kx<sup>2</sup> &minus; 56x + 16 = 0</span> has no real solution when <span class="math">56<sup>2</sup> &minus; 64k < 0</span>, so <span class="math">k > 49</span>. The least integer is 50.`,
        desmos: 'Graph y = x(50x &minus; 56) + 16. It never touches the x-axis. With k = 49 it does.'
      },
      // SAT Practice Test #10, Math Module 1, Question 27
      {
        id: 'adv-o-h16', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'spr',
        prompt: `<span class="math">x(x + 1) &minus; 56 = 4x(x &minus; 7)</span><br>What is the sum of the solutions to the given equation?`,
        answer: '29/3', accept: ['29/3', '9.667', '9.666', '9.67'],
        hint: 'Expand both sides, collect terms into a quadratic, and use the fact that the sum of the solutions of ax^2 + bx + c = 0 is &minus;b/a.',
        solution: `<span class="math">x<sup>2</sup> + x &minus; 56 = 4x<sup>2</sup> &minus; 28x</span> gives <span class="math">3x<sup>2</sup> &minus; 29x + 56 = 0</span>. The sum of the solutions is <span class="math">29/3 &asymp; 9.67</span>.`,
        desmos: 'Graph y = x(x+1) &minus; 56 and y = 4x(x&minus;7). Add the two x-coordinates where they cross.'
      },
      // SAT Practice Test #10, Math Module 2, Question 23
      {
        id: 'adv-o-h17', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'mc',
        prompt: `For the exponential function <span class="math">f</span>, the value of <span class="math">f(1)</span> is <span class="math">k</span>, where <span class="math">k</span> is a constant. Which of the following equivalent forms of the function <span class="math">f</span> shows the value of <span class="math">k</span> as the coefficient or the base?`,
        choices: ['<span class="math">f(x) = 50(1.6)<sup>x+1</sup></span>', '<span class="math">f(x) = 80(1.6)<sup>x</sup></span>', '<span class="math">f(x) = 128(1.6)<sup>x-1</sup></span>', '<span class="math">f(x) = 204.8(1.6)<sup>x-2</sup></span>'],
        answer: 2,
        hint: 'The coefficient of a(1.6)^(x&minus;1) is the value of f at x = 1.',
        solution: `When <span class="math">x = 1</span>, the exponent <span class="math">x &minus; 1</span> is 0, so <span class="math">f(1)</span> equals the coefficient 128. That form displays <span class="math">k</span> as the coefficient.`,
        desmos: 'Type 80 * 1.6 to get 128, the value of f(1).'
      },
      // SAT Practice Test #10, Math Module 2, Question 24
      {
        id: 'adv-o-h18', domain: 'advanced', level: 'hard', skill: 'Nonlinear Equations & Systems', type: 'mc',
        prompt: `<span class="math">&minus;9x<sup>2</sup> + 30x + c = 0</span><br>In the given equation, <span class="math">c</span> is a constant. The equation has exactly one solution. What is the value of <span class="math">c</span>?`,
        choices: ['3', '0', '&minus;25', '&minus;53'],
        answer: 2,
        hint: 'Exactly one solution means the discriminant is zero.',
        solution: `<span class="math">30<sup>2</sup> &minus; 4(&minus;9)(c) = 0</span> gives <span class="math">900 + 36c = 0</span>, so <span class="math">c = &minus;25</span>.`,
        desmos: 'Graph y = &minus;9x^2 + 30x &minus; 25. It just touches the x-axis once.'
      },
      // SAT Practice Test #10, Math Module 2, Question 25
      {
        id: 'adv-o-h19', domain: 'advanced', level: 'hard', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `Which of the following expressions has a factor of <span class="math">x + 2b</span>, where <span class="math">b</span> is a positive integer constant?`,
        choices: ['<span class="math">3x<sup>2</sup> + 7x + 14b</span>', '<span class="math">3x<sup>2</sup> + 28x + 14b</span>', '<span class="math">3x<sup>2</sup> + 42x + 14b</span>', '<span class="math">3x<sup>2</sup> + 49x + 14b</span>'],
        answer: 3,
        hint: 'If x + 2b is a factor, substituting x = &minus;2b must give 0 for a positive integer b.',
        solution: `Substituting <span class="math">x = &minus;2b</span> into each choice gives <span class="math">12b<sup>2</sup></span>, <span class="math">12b<sup>2</sup> &minus; 42b</span>, <span class="math">12b<sup>2</sup> &minus; 70b</span>, and <span class="math">12b<sup>2</sup> &minus; 84b</span>. Only the last equals 0 for a positive integer: <span class="math">b = 7</span>. Check: <span class="math">3x<sup>2</sup> + 49x + 98 = (x + 14)(3x + 7)</span>.`,
        desmos: 'Let b = 7 and graph y = 3x^2 + 49x + 98. It crosses at x = &minus;14 = &minus;2b.'
      },
      // SAT Practice Test #7, Math Module 1, Question 19
      {
        id: 'adv-o-h20', domain: 'advanced', level: 'hard', skill: 'Equivalent Expressions', type: 'mc',
        prompt: `<span class="math"><span class="frac"><span>12</span><span>n</span></span></span><span class="math"> &minus; </span><span class="math"><span class="frac"><span>2</span><span>t</span></span></span><span class="math"> = -</span><span class="math"><span class="frac"><span>2</span><span>w</span></span></span><br>The given equation relates the variables <span class="math">n</span>, <span class="math">t</span>, and <span class="math">w</span>, where <span class="math">n > 0</span>, <span class="math">t > 0</span>, and <span class="math">w > t</span>. Which expression is equivalent to <span class="math">n</span>?`,
        choices: ['<span class="math">12tw</span>', '<span class="math">6(t &minus; w)</span>', '<span class="math"><span class="frac"><span>w - t</span><span>6tw</span></span></span>', '<span class="math"><span class="frac"><span>6tw</span><span>w - t</span></span></span>'],
        answer: 3,
        hint: 'Combine the right side over a common denominator, then take the reciprocal.',
        solution: `The right side is <span class="math"><span class="frac"><span>2w - 2t</span><span>tw</span></span></span>, so <span class="math"><span class="frac"><span>12</span><span>n</span></span></span> = <span class="math"><span class="frac"><span>2(w - t)</span><span>tw</span></span></span>. Taking reciprocals and multiplying by 12 gives <span class="math">n = </span><span class="math"><span class="frac"><span>6tw</span><span>w - t</span></span></span>.`,
        desmos: 'Test t = 1, w = 3: the equation gives n = 9, and only 6tw/(w &minus; t) equals 9.'
      },
      // SAT Practice Test #7, Math Module 1, Question 27
      {
        id: 'adv-o-h21', domain: 'advanced', level: 'hard', skill: 'Nonlinear Functions', type: 'spr',
        prompt: `<span class="math">f(x) = (x &minus; 2)(x + 15)</span><br>The function <span class="math">f</span> is defined by the given equation. For what value of <span class="math">x</span> does <span class="math">f(x)</span> reach its minimum?`,
        answer: '-13/2', accept: ['-13/2', '-6.5'],
        hint: 'The minimum of a parabola is halfway between its x-intercepts.',
        solution: `The x-intercepts are at <span class="math">x = 2</span> and <span class="math">x = &minus;15</span>, so the minimum occurs at <span class="math">x = </span><span class="math"><span class="frac"><span>2 - 15</span><span>2</span></span></span> = <span class="math"><span class="frac"><span>-13</span><span>2</span></span></span>.`,
        desmos: 'Graph y = (x &minus; 2)(x + 15) and find the vertex: x = &minus;6.5.'
      },
      // SAT Practice Test #8, Math Module 1, Question 2
      {
        id: 'psda-o-e1', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `For a particular machine that produces beads, 29 out of every 100 beads it produces have a defect. A bead produced by the machine will be selected at random. What is the probability of selecting a bead that has a defect?`,
        choices: ['<span class="math"><span class="frac"><span>1</span><span>2,900</span></span></span>', '<span class="math"><span class="frac"><span>1</span><span>29</span></span></span>', '<span class="math"><span class="frac"><span>29</span><span>100</span></span></span>', '<span class="math"><span class="frac"><span>29</span><span>10</span></span></span>'],
        answer: 2,
        hint: 'Probability = favorable outcomes divided by total outcomes.',
        solution: `29 of every 100 beads are defective, so the probability is <span class="math"><span class="frac"><span>29</span><span>100</span></span></span>.`,
        desmos: 'Type 29/100 to see 0.29.'
      },
      // SAT Practice Test #8, Math Module 1, Question 5
      {
        id: 'psda-o-e2', domain: 'psda', level: 'easy', skill: 'Inference & Margin of Error', type: 'mc',
        prompt: `An analyst collected data on the price of a carton of grape tomatoes at 30 locations selected at random in Utah. The mean price of a carton of grape tomatoes in Utah was estimated to be $4.23, with an associated margin of error of $0.08. Which of the following is a plausible statement about the mean price of a carton of grape tomatoes for all locations that sell this product in Utah?`,
        choices: ['It is between $4.15 and $4.31.', 'It is either less than $4.15 or greater than $4.31.', 'It is less than $4.15.', 'It is greater than $4.31.'],
        answer: 0,
        hint: 'Subtract and add the margin of error to the estimate.',
        solution: `<span class="math">4.23 &minus; 0.08 = 4.15</span> and <span class="math">4.23 + 0.08 = 4.31</span>. Plausible values for the mean price lie between $4.15 and $4.31.`,
        desmos: 'Type 4.23 &minus; 0.08 and 4.23 + 0.08.'
      },
      // SAT Practice Test #8, Math Module 1, Question 7
      {
        id: 'psda-o-e3', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'spr',
        prompt: `Out of 300 seeds that were planted, 80% sprouted. How many of these seeds sprouted?`,
        answer: 240, accept: ['240'],
        hint: 'Multiply the total by 0.80.',
        solution: `<span class="math">300 &times; 0.80 = 240</span>.`,
        desmos: 'Type 0.8 * 300 to get 240.'
      },
      // SAT Practice Test #8, Math Module 2, Question 2
      {
        id: 'psda-o-e4', domain: 'psda', level: 'easy', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Type of store</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Average number of employees</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">Warehouse store</td><td class="border border-slate-300 px-3 py-1 text-center">365</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Department store</td><td class="border border-slate-300 px-3 py-1 text-center">213</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Supermarket</td><td class="border border-slate-300 px-3 py-1 text-center">130</td></tr></tbody></table>For a certain region, the table shows the average number of store employees in 2016 by type of store. Based on the table, how much greater was the average number of store employees in warehouse stores than in supermarkets?`,
        choices: ['83', '152', '235', '495'],
        answer: 2,
        hint: 'Subtract the supermarket average from the warehouse store average.',
        solution: `<span class="math">365 &minus; 130 = 235</span>.`,
        desmos: 'Type 365 &minus; 130 to get 235.'
      },
      // SAT Practice Test #9, Math Module 1, Question 6
      {
        id: 'psda-o-e5', domain: 'psda', level: 'easy', skill: 'One-Variable Data & Distributions', type: 'spr',
        prompt: `Each value in the data set shown represents the height, in centimeters, of a plant.<br><br>6, 10, 13, 2, 15, 22, 10, 4, 4, 4<br><br>What is the mean height, in centimeters, of these plants?`,
        answer: 9, accept: ['9'],
        hint: 'Add all the values and divide by how many there are.',
        solution: `The sum is <span class="math">6 + 10 + 13 + 2 + 15 + 22 + 10 + 4 + 4 + 4 = 90</span>, and <span class="math">90 / 10 = 9</span>.`,
        desmos: 'Type (6+10+13+2+15+22+10+4+4+4)/10 to get 9.'
      },
      // SAT Practice Test #9, Math Module 2, Question 3
      {
        id: 'psda-o-e6', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"></th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Live east of the river</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Live west of the river</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Total</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">Less than 40 years old</td><td class="border border-slate-300 px-3 py-1 text-center">17</td><td class="border border-slate-300 px-3 py-1 text-center">11</td><td class="border border-slate-300 px-3 py-1 text-center">28</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">At least 40 years old</td><td class="border border-slate-300 px-3 py-1 text-center">18</td><td class="border border-slate-300 px-3 py-1 text-center">89</td><td class="border border-slate-300 px-3 py-1 text-center">107</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Total</td><td class="border border-slate-300 px-3 py-1 text-center">35</td><td class="border border-slate-300 px-3 py-1 text-center">100</td><td class="border border-slate-300 px-3 py-1 text-center">135</td></tr></tbody></table>The table summarizes members of a local organization by age and whether they live east or west of the river. If a member of the organization is selected at random, what is the probability that the selected member is at least 40 years old?`,
        choices: ['<span class="math"><span class="frac"><span>28</span><span>135</span></span></span>', '<span class="math"><span class="frac"><span>35</span><span>135</span></span></span>', '<span class="math"><span class="frac"><span>100</span><span>135</span></span></span>', '<span class="math"><span class="frac"><span>107</span><span>135</span></span></span>'],
        answer: 3,
        hint: 'Probability = members at least 40 years old divided by all members.',
        solution: `<span class="math">107</span> members are at least 40 years old out of <span class="math">135</span> total, so the probability is <span class="math"><span class="frac"><span>107</span><span>135</span></span></span>.`,
        desmos: 'Type 107/135 to see about 0.793.'
      },
      // SAT Practice Test #10, Math Module 1, Question 8
      {
        id: 'psda-o-e7', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `The table gives the distribution of votes for a new school mascot and grade level for 80 students.<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Mascot</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Sixth</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Seventh</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Eighth</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Total</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">Badger</td><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">22</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Lion</td><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">2</td><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">20</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Longhorn</td><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">6</td><td class="border border-slate-300 px-3 py-1 text-center">4</td><td class="border border-slate-300 px-3 py-1 text-center">14</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Tiger</td><td class="border border-slate-300 px-3 py-1 text-center">6</td><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">24</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Total</td><td class="border border-slate-300 px-3 py-1 text-center">23</td><td class="border border-slate-300 px-3 py-1 text-center">26</td><td class="border border-slate-300 px-3 py-1 text-center">31</td><td class="border border-slate-300 px-3 py-1 text-center">80</td></tr></tbody></table>If one of these students is selected at random, what is the probability of selecting a student whose vote for new mascot was for a lion?`,
        choices: ['<span class="math"><span class="frac"><span>1</span><span>9</span></span></span>', '<span class="math"><span class="frac"><span>1</span><span>5</span></span></span>', '<span class="math"><span class="frac"><span>1</span><span>4</span></span></span>', '<span class="math"><span class="frac"><span>2</span><span>3</span></span></span>'],
        answer: 2,
        hint: 'Probability = lion voters divided by all students.',
        solution: `20 of the 80 students voted for a lion, and <span class="math"><span class="frac"><span>20</span><span>80</span></span></span> = <span class="math"><span class="frac"><span>1</span><span>4</span></span></span>.`,
        desmos: 'Type 20/80 to see 0.25, which is 1/4.'
      },
      // SAT Practice Test #10, Math Module 2, Question 1
      {
        id: 'psda-o-e8', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `An object's speed is 64 yards per second. What is the object's speed, in feet per second? (1 yard = 3 feet)`,
        choices: ['61', '67', '94', '192'],
        answer: 3,
        hint: 'Multiply yards by 3 to get feet.',
        solution: `<span class="math">64 &times; 3 = 192</span> feet per second.`,
        desmos: 'Type 64 * 3 to get 192.'
      },
      // SAT Practice Test #10, Math Module 2, Question 6
      {
        id: 'psda-o-e9', domain: 'psda', level: 'easy', skill: 'One-Variable Data & Distributions', type: 'spr',
        prompt: `73, 74, 75, 77, 79, 82, 84, 85, 91<br>What is the median of the data shown?`,
        answer: 79, accept: ['79'],
        hint: 'The median is the middle value when the data are in order.',
        solution: `There are 9 values in order, so the median is the 5th value: 79.`,
        desmos: 'Count in from both ends; the middle value is 79.'
      },
      // SAT Practice Test #10, Math Module 2, Question 8
      {
        id: 'psda-o-e10', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'mc',
        prompt: `Of 300,000 paper clips, 234,000 are size large. What percentage of the paper clips are size large?`,
        choices: ['22%', '33%', '66%', '78%'],
        answer: 3,
        hint: 'Divide the large clips by the total and multiply by 100.',
        solution: `<span class="math"><span class="frac"><span>234,000</span><span>300,000</span></span></span> = 0.78 = 78%.`,
        desmos: 'Type 234000/300000 to see 0.78.'
      },
      // SAT Practice Test #7, Math Module 2, Question 2
      {
        id: 'psda-o-e11', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'mc',
        prompt: `There are 250 trees in a park. Of these trees, 6% are birch trees. How many birch trees are in the park?`,
        choices: ['6', '15', '75', '244'],
        answer: 1,
        hint: 'Find 6% of 250.',
        solution: `<span class="math">0.06 &times; 250 = 15</span> birch trees.`,
        desmos: 'Type 0.06 * 250 to get 15.'
      },
      // SAT Practice Test #7, Math Module 2, Question 4
      {
        id: 'psda-o-e12', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `The number of raccoons in a 131-square-mile area is estimated to be 2,358. What is the estimated population density, in raccoons per square mile, of this area?`,
        choices: ['18', '131', '149', '2,376'],
        answer: 0,
        hint: 'Density is the number of raccoons divided by the area.',
        solution: `<span class="math"><span class="frac"><span>2,358</span><span>131</span></span></span> = 18 raccoons per square mile.`,
        desmos: 'Type 2358/131 to get 18.'
      },
      // SAT Practice Test #7, Math Module 2, Question 5
      {
        id: 'psda-o-e13', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `<span class="math">&minus;11, &minus;9, 26</span><br>A data set of three numbers is shown. If a number from this data set is selected at random, what is the probability of selecting a positive number?`,
        choices: ['0', '<span class="math"><span class="frac"><span>1</span><span>3</span></span></span>', '<span class="math"><span class="frac"><span>2</span><span>3</span></span></span>', '1'],
        answer: 1,
        hint: 'Count the positive numbers and divide by the total.',
        solution: `One of the three numbers (26) is positive, so the probability is <span class="math"><span class="frac"><span>1</span><span>3</span></span></span>.`,
        desmos: 'No calculator needed: 1 positive out of 3 total.'
      },
      // SAT Practice Test #4, Math Module 2, Question 2
      {
        id: 'psda-o-e14', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `A fish swam a distance of 5,104 yards. How far did the fish swim, in miles? (1 mile = 1,760 yards)`,
        choices: ['0.3', '2.9', '3,344', '6,864'],
        answer: 1,
        hint: 'Divide the yards by 1,760.',
        solution: `<span class="math"><span class="frac"><span>5,104</span><span>1,760</span></span></span> = 2.9 miles.`,
        desmos: 'Type 5104/1760 to get 2.9.'
      },
      // SAT Practice Test #5, Math Module 2, Question 1
      {
        id: 'psda-o-e15', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'mc',
        prompt: `What is 20% of 440?`,
        choices: ['44', '88', '880', '1,760'],
        answer: 1,
        hint: '20% means multiply by 0.20.',
        solution: `<span class="math">0.20 &times; 440 = 88</span>.`,
        desmos: 'Type 0.2 * 440 to get 88.'
      },
      // SAT Practice Test #6, Math Module 2, Question 3
      {
        id: 'psda-o-e16', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `On a street with 7 houses, 2 houses are blue. If a house from this street is selected at random, what is the probability of selecting a house that is blue?`,
        choices: ['<span class="math"><span class="frac"><span>1</span><span>7</span></span></span>', '<span class="math"><span class="frac"><span>2</span><span>7</span></span></span>', '<span class="math"><span class="frac"><span>5</span><span>7</span></span></span>', '<span class="math"><span class="frac"><span>7</span><span>7</span></span></span>'],
        answer: 1,
        hint: 'Probability = blue houses over total houses.',
        solution: `2 of the 7 houses are blue, so the probability is <span class="math"><span class="frac"><span>2</span><span>7</span></span></span>.`,
        desmos: 'No calculator needed: 2 out of 7.'
      },
      // SAT Practice Test #6, Math Module 2, Question 7
      {
        id: 'psda-o-e17', domain: 'psda', level: 'easy', skill: 'Percentages', type: 'spr',
        prompt: `The amount of Hanna's bill for a food order was $50. Hanna gave a tip of 20% of the amount of the bill. What is the amount, in dollars, of the tip Hanna gave?`,
        answer: 10, accept: ['10'],
        hint: 'Find 20% of 50.',
        solution: `<span class="math">0.20 &times; 50 = 10</span> dollars.`,
        desmos: 'Type 0.2 * 50 to get 10.'
      },
      // SAT Practice Test #6, Math Module 2, Question 9
      {
        id: 'psda-o-e18', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `The ratio of the length of line segment XY to the length of line segment ZV is 6 to 1. If the length of line segment XY is 102 inches, what is the length, in inches, of line segment ZV?`,
        choices: ['17', '96', '102', '612'],
        answer: 0,
        hint: 'XY is 6 times ZV.',
        solution: `<span class="math">ZV = 102 / 6 = 17</span> inches.`,
        desmos: 'Type 102/6 to get 17.'
      },
      // Original question (written by Instinct, not College Board)
      {
        id: 'psda-o-e19', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `A recipe uses 3 cups of flour to make 24 cookies. At this rate, how many cups of flour are needed to make 96 cookies?`,
        choices: ['6', '9', '12', '18'],
        answer: 2,
        hint: '96 cookies is 4 times 24 cookies.',
        solution: `<span class="math">96 / 24 = 4</span>, so the flour needed is <span class="math">3 &times; 4 = 12</span> cups.`,
        desmos: 'Type 3 * (96/24) to get 12.'
      },
      // Original question (written by Instinct, not College Board)
      {
        id: 'psda-o-e20', domain: 'psda', level: 'easy', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `A store sells pens in packs of 6. How many packs does a customer need to buy to get exactly 150 pens?`,
        choices: ['20', '24', '25', '30'],
        answer: 2,
        hint: 'Divide the total number of pens by the number of pens per pack.',
        solution: `<span class="math">150 / 6 = 25</span> packs.`,
        desmos: 'Type 150/6 to get 25.'
      },
      // Original question (written by Instinct, not College Board)
      {
        id: 'psda-o-e21', domain: 'psda', level: 'easy', skill: 'Probability & Conditional Probability', type: 'spr',
        prompt: `A bag contains 4 red marbles and 6 blue marbles. One marble is drawn at random. What is the probability that the marble is red? (Express your answer as a decimal or fraction.)`,
        answer: '2/5', accept: ['2/5', '4/10', '0.4', '.4'],
        hint: 'There are 10 marbles in total, and 4 of them are red.',
        solution: `The probability is <span class="math"><span class="frac"><span>4</span><span>10</span></span></span>, which equals <span class="math"><span class="frac"><span>2</span><span>5</span></span></span> = 0.4.`,
        desmos: 'Type 4/10 to get 0.4.'
      },
      // SAT Practice Test #9, Math Module 1, Question 14
      {
        id: 'psda-o-m1', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'spr',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Data value</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Frequency</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">6</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">7</td><td class="border border-slate-300 px-3 py-1 text-center">3</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">8</td><td class="border border-slate-300 px-3 py-1 text-center">8</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">9</td><td class="border border-slate-300 px-3 py-1 text-center">8</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">10</td><td class="border border-slate-300 px-3 py-1 text-center">9</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">11</td><td class="border border-slate-300 px-3 py-1 text-center">11</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">12</td><td class="border border-slate-300 px-3 py-1 text-center">9</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">13</td><td class="border border-slate-300 px-3 py-1 text-center">0</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">14</td><td class="border border-slate-300 px-3 py-1 text-center">6</td></tr></tbody></table>The frequency table summarizes the 57 data values in a data set. What is the maximum data value in the data set?`,
        answer: 14, accept: ['14'],
        hint: 'The maximum is the largest value whose frequency is not zero.',
        solution: `The largest data value is 14, and its frequency is 6, so the maximum is 14.`,
        desmos: 'Scan the table from the bottom: 14 appears 6 times.'
      },
      // SAT Practice Test #9, Math Module 2, Question 16
      {
        id: 'psda-o-m2', domain: 'psda', level: 'medium', skill: 'Percentages', type: 'mc',
        prompt: `The population of Greenville increased by 7% from 2015 to 2016. If the 2016 population is <span class="math">k</span> times the 2015 population, what is the value of <span class="math">k</span>?`,
        choices: ['0.07', '0.7', '1.07', '1.7'],
        answer: 2,
        hint: 'A 7% increase means the new value is 107% of the old.',
        solution: `<span class="math">k = 1 + 0.07 = 1.07</span>.`,
        desmos: 'Test with 100 people: a 7% increase gives 107, and 107/100 = 1.07.'
      },
      // SAT Practice Test #4, Math Module 1, Question 17
      {
        id: 'psda-o-m3', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `For a certain rectangular region, the ratio of its length to its width is 35 to 10. If the width of the rectangular region increases by 7 units, how must the length change to maintain this ratio?`,
        choices: ['It must decrease by 24.5 units.', 'It must increase by 24.5 units.', 'It must decrease by 7 units.', 'It must increase by 7 units.'],
        answer: 1,
        hint: 'The length is 3.5 times the width, so scale the width change by 3.5.',
        solution: `The ratio <span class="math"><span class="frac"><span>35</span><span>10</span></span></span> = 3.5 means the length is 3.5 times the width. If the width increases by 7, the length must increase by <span class="math">3.5 &times; 7 = 24.5</span> units.`,
        desmos: 'Type 3.5 * 7 to get 24.5.'
      },
      // SAT Practice Test #4, Math Module 2, Question 10
      {
        id: 'psda-o-m4', domain: 'psda', level: 'medium', skill: 'Inference & Margin of Error', type: 'mc',
        prompt: `To estimate the proportion of a population that has a certain characteristic, a random sample was selected from the population. Based on the sample, it is estimated that the proportion of the population that has the characteristic is 0.49, with an associated margin of error of 0.04. Based on this estimate and margin of error, which of the following is the most appropriate conclusion about the proportion of the population that has the characteristic?`,
        choices: ['It is plausible that the proportion is between 0.45 and 0.53.', 'It is plausible that the proportion is less than 0.45.', 'The proportion is exactly 0.49.', 'It is plausible that the proportion is greater than 0.53.'],
        answer: 0,
        hint: 'The plausible values run from estimate &minus; margin to estimate + margin.',
        solution: `<span class="math">0.49 &minus; 0.04 = 0.45</span> and <span class="math">0.49 + 0.04 = 0.53</span>, so it is plausible that the proportion is between 0.45 and 0.53.`,
        desmos: 'Type 0.49 &minus; 0.04 and 0.49 + 0.04 to get the endpoints.'
      },
      // SAT Practice Test #4, Math Module 2, Question 13
      {
        id: 'psda-o-m5', domain: 'psda', level: 'medium', skill: 'Probability & Conditional Probability', type: 'spr',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50"></th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Red</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Blue</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Yellow</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Total</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">Square</td><td class="border border-slate-300 px-3 py-1 text-center">10</td><td class="border border-slate-300 px-3 py-1 text-center">20</td><td class="border border-slate-300 px-3 py-1 text-center">25</td><td class="border border-slate-300 px-3 py-1 text-center">55</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Pentagon</td><td class="border border-slate-300 px-3 py-1 text-center">20</td><td class="border border-slate-300 px-3 py-1 text-center">10</td><td class="border border-slate-300 px-3 py-1 text-center">15</td><td class="border border-slate-300 px-3 py-1 text-center">45</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Total</td><td class="border border-slate-300 px-3 py-1 text-center">30</td><td class="border border-slate-300 px-3 py-1 text-center">30</td><td class="border border-slate-300 px-3 py-1 text-center">40</td><td class="border border-slate-300 px-3 py-1 text-center">100</td></tr></tbody></table>The table summarizes the distribution of color and shape for 100 tiles of equal area. If one of these tiles is selected at random, what is the probability of selecting a red tile? (Express your answer as a decimal or fraction, not as a percent.)`,
        answer: '3/10', accept: ['3/10', '0.3', '.3'],
        hint: 'The probability is the number of red tiles over the total.',
        solution: `There are 30 red tiles out of 100, so the probability is <span class="math"><span class="frac"><span>30</span><span>100</span></span></span> = <span class="math"><span class="frac"><span>3</span><span>10</span></span></span>.`,
        desmos: 'Type 30/100 to get 0.3.'
      },
      // SAT Practice Test #5, Math Module 2, Question 12
      {
        id: 'psda-o-m6', domain: 'psda', level: 'medium', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `At a movie theater, there are a total of 350 customers. Each customer is located in either theater A, theater B, or theater C. If one of these customers is selected at random, the probability of selecting a customer who is located in theater A is 0.48, and the probability of selecting a customer who is located in theater B is 0.24. How many customers are located in theater C?`,
        choices: ['28', '40', '84', '98'],
        answer: 3,
        hint: 'The probabilities add to 1, so find the probability for theater C first.',
        solution: `<span class="math">1 &minus; 0.48 &minus; 0.24 = 0.28</span>, and <span class="math">0.28 &times; 350 = 98</span> customers.`,
        desmos: 'Type (1 &minus; 0.48 &minus; 0.24) * 350 to get 98.'
      },
      // SAT Practice Test #5, Math Module 2, Question 15
      {
        id: 'psda-o-m7', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Nest</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Number of eggs</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">A</td><td class="border border-slate-300 px-3 py-1 text-center">149</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">B</td><td class="border border-slate-300 px-3 py-1 text-center">144</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">C</td><td class="border border-slate-300 px-3 py-1 text-center">148</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">D</td><td class="border border-slate-300 px-3 py-1 text-center">136</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">E</td><td class="border border-slate-300 px-3 py-1 text-center">139</td></tr></tbody></table>Five Eretmochelys imbricata, a type of sea turtle, each have a nest. The table shows an original data set of the number of eggs that each turtle laid in its nest. A sixth nest with 121 eggs is added to create a new data set. Which of the following correctly compares the means of the two data sets?`,
        choices: ['The mean of the original data set is greater than the mean of the new data set.', 'The mean of the original data set is less than the mean of the new data set.', 'The means of both data sets are equal.', 'There is not enough information to compare the means.'],
        answer: 0,
        hint: 'Compare the added value to the original mean.',
        solution: `The original mean is <span class="math"><span class="frac"><span>716</span><span>5</span></span></span> = 143.2. Adding 121, which is below 143.2, pulls the mean down, so the original mean is greater.`,
        desmos: 'Type (149+144+148+136+139)/5 to get 143.2, then compare 121 to it.'
      },
      // SAT Practice Test #5, Math Module 1, Question 17
      {
        id: 'psda-o-m8', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `At a particular track meet, the ratio of coaches to athletes is 1 to 26. If there are <span class="math">x</span> coaches at the track meet, which of the following expressions represents the number of athletes at the track meet?`,
        choices: ['<span class="math"><span class="frac"><span>x</span><span>26</span></span></span>', '<span class="math">26x</span>', '<span class="math">x + 26</span>', '<span class="math"><span class="frac"><span>26</span><span>x</span></span></span>'],
        answer: 1,
        hint: 'Each coach corresponds to 26 athletes.',
        solution: `With 1 coach for every 26 athletes, <span class="math">x</span> coaches means <span class="math">26x</span> athletes.`,
        desmos: 'Test x = 2 coaches: 52 athletes, and only 26x gives 52.'
      },
      // SAT Practice Test #6, Math Module 2, Question 13
      {
        id: 'psda-o-m9', domain: 'psda', level: 'medium', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `Brian saves <span class="math"><span class="frac"><span>2</span><span>5</span></span></span> of the $215 he earns each week from his job. If Brian continues to save at this rate, how much money, in dollars, will Brian save in 9 weeks?`,
        answer: 774, accept: ['774'],
        hint: 'Find the weekly savings first, then multiply by 9.',
        solution: `Weekly savings: <span class="math"><span class="frac"><span>2</span><span>5</span></span></span> * 215 = 86 dollars. Over 9 weeks: <span class="math">86 &times; 9 = 774</span> dollars.`,
        desmos: 'Type (2/5) * 215 * 9 to get 774.'
      },
      // SAT Practice Test #6, Math Module 2, Question 15
      {
        id: 'psda-o-m10', domain: 'psda', level: 'medium', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `<span class="math">4, 10, 18, 4, 4, 5, 6, 5</span><br>What is the median of the data set shown?`,
        choices: ['4', '5', '7', '14'],
        answer: 1,
        hint: 'Order the values and find the middle.',
        solution: `In order: 4, 4, 4, 5, 5, 6, 10, 18. With 8 values, the median is the mean of the 4th and 5th: <span class="math">(5 + 5)/2 = 5</span>.`,
        desmos: 'Sort the values and average the two middle ones.'
      },
      // SAT Practice Test #8, Math Module 1, Question 23
      {
        id: 'psda-o-h1', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Weight (pounds)</th><th class="border border-slate-300 px-3 py-1 bg-slate-50">Frequency</th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">13</td><td class="border border-slate-300 px-3 py-1 text-center">12</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">14</td><td class="border border-slate-300 px-3 py-1 text-center">8</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">15</td><td class="border border-slate-300 px-3 py-1 text-center">5</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">16</td><td class="border border-slate-300 px-3 py-1 text-center">7</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">17</td><td class="border border-slate-300 px-3 py-1 text-center">9</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">18</td><td class="border border-slate-300 px-3 py-1 text-center">10</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">19</td><td class="border border-slate-300 px-3 py-1 text-center">13</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">20</td><td class="border border-slate-300 px-3 py-1 text-center">7</td></tr></tbody></table>The frequency table summarizes a data set of the weights, rounded to the nearest pound, of 71 tortoises. A weight of 39 pounds is added to the original data set, creating a new data set of the weights, rounded to the nearest pound, of 72 tortoises. Which statement best compares the mean and median of the new data set to the mean and median of the original data set?`,
        choices: ['The mean of the new data set is greater than the mean of the original data set, and the median of the new data set is greater than the median of the original data set.', 'The mean of the new data set is greater than the mean of the original data set, and the medians of the two data sets are equal.', 'The mean of the new data set is less than the mean of the original data set, and the median of the new data set is less than the median of the original data set.', 'The mean of the new data set is less than the mean of the original data set, and the medians of the two data sets are equal.'],
        answer: 1,
        hint: 'Adding a value far above the others raises the mean. For the median, find the middle position before and after.',
        solution: `Original: total weight = 1,175 so mean &asymp; 16.55; with 71 values the median is the 36th value, which is 17. Adding 39 gives total 1,214 and 72 values, so the mean &asymp; 16.86, which is greater. The new median is the average of the 36th and 37th values, both 17, so the median stays 17.`,
        desmos: 'Enter the values and frequencies in a Desmos table and use mean() and median() on the list.'
      },
      // SAT Practice Test #8, Math Module 2, Question 21
      {
        id: 'psda-o-h2', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'spr',
        prompt: `The regular price of a shirt at a store is $11.70. The sale price of the shirt is 80% less than the regular price, and the sale price is 30% greater than the store's cost for the shirt. What was the store's cost, in dollars, for the shirt? (Disregard the $ sign when entering your answer. For example, if your answer is $4.97, enter 4.97.)`,
        answer: 1.8, accept: ['1.8', '1.80'],
        hint: 'Find the sale price first, then divide by 1.30 to undo the 30% markup.',
        solution: `Sale price <span class="math">= 11.70(1 &minus; 0.80) = 2.34</span>. If <span class="math">2.34 = 1.30c</span>, then <span class="math">c = 1.80</span>.`,
        desmos: 'Type 11.70 * 0.2 / 1.3 to get 1.8.'
      },
      // SAT Practice Test #9, Math Module 1, Question 20
      {
        id: 'psda-o-h3', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'spr',
        prompt: `13 is <span class="math">p</span>% of 25. What is the value of <span class="math">p</span>?`,
        answer: 52, accept: ['52'],
        hint: 'Divide 13 by 25, then multiply by 100.',
        solution: `<span class="math">13 / 25 = 0.52</span>, so <span class="math">p = 52</span>.`,
        desmos: 'Type 13/25 * 100 to get 52.'
      },
      // SAT Practice Test #9, Math Module 1, Question 26
      {
        id: 'psda-o-h4', domain: 'psda', level: 'hard', skill: 'Probability & Conditional Probability', type: 'mc',
        prompt: `<table class="my-2 text-sm border border-slate-300 border-collapse mx-auto"><thead><tr><th class="border border-slate-300 px-3 py-1 bg-slate-50">Poll Results</th><th class="border border-slate-300 px-3 py-1 bg-slate-50"></th></tr></thead><tbody><tr><td class="border border-slate-300 px-3 py-1 text-center">Angel Cruz</td><td class="border border-slate-300 px-3 py-1 text-center">483</td></tr><tr><td class="border border-slate-300 px-3 py-1 text-center">Terry Smith</td><td class="border border-slate-300 px-3 py-1 text-center">320</td></tr></tbody></table>The table shows the results of a poll. A total of 803 voters selected at random were asked which candidate they would vote for in the upcoming election. According to the poll, if 6,424 people vote in the election, by how many votes would Angel Cruz be expected to win?`,
        choices: ['163', '1,304', '3,864', '5,621'],
        answer: 1,
        hint: 'Scale the poll counts up to 6,424 voters, then subtract.',
        solution: `<span class="math">6,424 / 803 = 8</span>, so Cruz expects <span class="math">483 &times; 8 = 3,864</span> votes and Smith expects <span class="math">320 &times; 8 = 2,560</span>. The margin is <span class="math">3,864 &minus; 2,560 = 1,304</span>.`,
        desmos: 'Type 6424/803 * 483 to get 3864, then subtract 6424 &minus; 3864.'
      },
      // SAT Practice Test #9, Math Module 2, Question 23
      {
        id: 'psda-o-h5', domain: 'psda', level: 'hard', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `A certain town has an area of 4.36 square miles. What is the area, in square yards, of this town? (1 mile = 1,760 yards)`,
        choices: ['404', '7,674', '710,459', '13,505,536'],
        answer: 3,
        hint: 'Square the length conversion: 1 square mile = 1,760^2 square yards.',
        solution: `<span class="math">4.36 &times; 1,760<sup>2</sup> = 4.36 &times; 3,097,600 = 13,505,536</span> square yards.`,
        desmos: 'Type 4.36 * 1760^2 to get 13,505,536.'
      },
      // SAT Practice Test #10, Math Module 1, Question 25
      {
        id: 'psda-o-h6', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'mc',
        prompt: `The result of increasing the quantity <span class="math">x</span> by 1,800% is 684. What is the value of <span class="math">x</span>?`,
        choices: ['12,996', '12,312', '38', '36'],
        answer: 3,
        hint: 'Increasing by 1,800% means the result is 1,900% of x, or 19x.',
        solution: `<span class="math">19x = 684</span>, so <span class="math">x = 36</span>.`,
        desmos: 'Type 684/19 to get 36.'
      },
      // SAT Practice Test #7, Math Module 2, Question 26
      {
        id: 'psda-o-h7', domain: 'psda', level: 'hard', skill: 'Ratios, Rates, Proportions & Units', type: 'mc',
        prompt: `The speed of a vehicle is increasing at a rate of 7.3 meters per second squared. What is this rate, in miles per minute squared, rounded to the nearest tenth? (Use 1 mile = 1,609 meters.)`,
        choices: ['0.3', '16.3', '195.8', '220.4'],
        answer: 1,
        hint: 'Convert meters to miles and seconds squared to minutes squared.',
        solution: `<span class="math">7.3 &times; </span><span class="math"><span class="frac"><span>3,600</span><span>1,609</span></span></span> &asymp; 16.3 miles per minute squared.`,
        desmos: 'Type 7.3 * 3600/1609 to get about 16.3.'
      },
      // SAT Practice Test #7, Math Module 1, Question 20
      {
        id: 'psda-o-h8', domain: 'psda', level: 'hard', skill: 'Two-Variable Data & Models', type: 'spr',
        prompt: `During a study, the temperature, in degrees Celsius (°C), of the air in a chamber was recorded to the nearest integer at certain times. The recorded temperature <span class="math">y</span>, in °C, of the air in the chamber <span class="math">x</span> minutes after the start of the study is given by the pairs <span class="math">(1, 4)</span>, <span class="math">(2, 6)</span>, <span class="math">(3, 12)</span>, <span class="math">(4, 10)</span>, <span class="math">(5, 14)</span>, <span class="math">(6, 16)</span>, <span class="math">(7, 24)</span>. What was the average rate of change, in °C per minute, of the recorded temperature of the air in the chamber from <span class="math">x = 5</span> to <span class="math">x = 7</span>?`,
        answer: 5, accept: ['5'],
        hint: 'Average rate of change = change in y over change in x.',
        solution: `From <span class="math">x = 5</span> to <span class="math">x = 7</span>, the temperature went from 14°C to 24°C: <span class="math"><span class="frac"><span>24 - 14</span><span>7 - 5</span></span></span> = <span class="math"><span class="frac"><span>10</span><span>2</span></span></span> = 5°C per minute.`,
        desmos: 'Type (24 &minus; 14)/(7 &minus; 5) to get 5.'
      },
      // SAT Practice Test #4, Math Module 2, Question 27
      {
        id: 'psda-o-h9', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'spr',
        prompt: `210 is p% greater than 30. What is the value of <span class="math">p</span>?`,
        answer: 600, accept: ['600'],
        hint: '"p% greater" means 30 plus p% of 30.',
        solution: `<span class="math">210 = 30(1 + p/100)</span> gives <span class="math">7 = 1 + p/100</span>, so <span class="math">p = 600</span>.`,
        desmos: 'Type (210/30 &minus; 1) * 100 to get 600.'
      },
      // SAT Practice Test #4, Math Module 2, Question 24
      {
        id: 'psda-o-h10', domain: 'psda', level: 'hard', skill: 'One-Variable Data & Distributions', type: 'mc',
        prompt: `Data set A consists of the 15 values 22, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 25, 25, 26. Data set B is created by adding 56 to each of the values in data set A. Which of the following correctly compares the medians and the ranges of data sets A and B?`,
        choices: ['The median of data set B is equal to the median of data set A, and the range of data set B is equal to the range of data set A.', 'The median of data set B is equal to the median of data set A, and the range of data set B is greater than the range of data set A.', 'The median of data set B is greater than the median of data set A, and the range of data set B is equal to the range of data set A.', 'The median of data set B is greater than the median of data set A, and the range of data set B is greater than the range of data set A.'],
        answer: 2,
        hint: 'Adding the same constant to every value shifts the median but not the spread.',
        solution: `Every value increases by 56, so the median increases by 56 (greater), while the range, max &minus; min, is unchanged (equal).`,
        desmos: 'Compute range and median of both sets; only the median changes.'
      },
      // SAT Practice Test #5, Math Module 2, Question 27
      {
        id: 'psda-o-h11', domain: 'psda', level: 'hard', skill: 'Ratios, Rates, Proportions & Units', type: 'spr',
        prompt: `For an electric field passing through a flat surface perpendicular to it, the electric flux of the electric field through the surface is the product of the electric field's strength and the area of the surface. A certain flat surface consists of two adjacent squares, where the side length, in meters, of the larger square is 3 times the side length, in meters, of the smaller square. An electric field with strength 29.00 volts per meter passes uniformly through this surface, which is perpendicular to the electric field. If the total electric flux of the electric field through this surface is 4,640 volts-meters, what is the electric flux, in volts-meters, of the electric field through the larger square?`,
        answer: 4176, accept: ['4176', '4,176'],
        hint: 'The two areas are in the ratio 9:1, so the total area is 10 small squares.',
        solution: `If the smaller side is <span class="math">s</span>, the total area is <span class="math">s<sup>2</sup> + 9s<sup>2</sup> = 10s<sup>2</sup></span>. From <span class="math">29 &times; 10s<sup>2</sup> = 4,640</span>, <span class="math">s<sup>2</sup> = 16</span>, so the larger area is <span class="math">9 &times; 16 = 144</span> and the flux is <span class="math">29 &times; 144 = 4,176</span>.`,
        desmos: 'Type 29 * 9 * (4640/(29*10)) to get 4,176.'
      },
      // SAT Practice Test #5, Math Module 1, Question 25
      {
        id: 'psda-o-h12', domain: 'psda', level: 'hard', skill: 'Percentages', type: 'mc',
        prompt: `The result of increasing the quantity <span class="math">x</span> by 400% is 60. What is the value of <span class="math">x</span>?`,
        choices: ['12', '15', '240', '340'],
        answer: 0,
        hint: 'Increasing by 400% means adding 4x to x.',
        solution: `<span class="math">x + 4x = 60</span> gives <span class="math">5x = 60</span>, so <span class="math">x = 12</span>.`,
        desmos: 'Type 60/5 to get 12.'
      },
      // SAT Practice Test #8, Math Module 1, Question 19
      {
        id: 'geo-o-h1', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'mc',
        prompt: `The measure of angle <span class="math">R</span> is <span class="math"><span class="frac"><span>2&pi;</span><span>3</span></span></span> radians. The measure of angle <span class="math">T</span> is <span class="math"><span class="frac"><span>5&pi;</span><span>12</span></span></span> radians greater than the measure of angle <span class="math">R</span>. What is the measure of angle <span class="math">T</span>, in degrees?`,
        choices: ['75', '120', '195', '390'],
        answer: 2,
        hint: 'Add the two radian measures, then convert with 180&deg; = &pi; radians.',
        solution: `<span class="math"><span class="frac"><span>2&pi;</span><span>3</span></span></span> + <span class="math"><span class="frac"><span>5&pi;</span><span>12</span></span></span> = <span class="math"><span class="frac"><span>8&pi;</span><span>12</span></span></span> + <span class="math"><span class="frac"><span>5&pi;</span><span>12</span></span></span> = <span class="math"><span class="frac"><span>13&pi;</span><span>12</span></span></span> radians. <span class="math">(13/12)(180) = 195</span> degrees.`,
        desmos: 'Type 13/12 * 180 to get 195.'
      },
      // SAT Practice Test #8, Math Module 1, Question 27
      {
        id: 'geo-o-h2', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'spr',
        prompt: `The perimeter of an equilateral triangle is 852 centimeters. The three vertices of the triangle lie on a circle. The radius of the circle is <span class="math">w&radic;3</span> centimeters. What is the value of <span class="math">w</span>?`,
        answer: '284/3', accept: ['284/3', '94.67', '94.666', '94.667'],
        hint: 'The side is 852 &divide; 3. The circumradius of an equilateral triangle is its side divided by &radic;3.',
        solution: `Side = 284. Radius = <span class="math">284/</span>&radic;3 = <span class="math">(284/3)</span>&radic;3, so <span class="math">w = 284/3 &asymp; 94.67</span>.`,
        desmos: 'Type 284/3 to get 94.67.'
      },
      // SAT Practice Test #8, Math Module 2, Question 20
      {
        id: 'geo-o-h3', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'spr',
        prompt: `A circle has center <span class="math">O</span>, and points <span class="math">R</span> and <span class="math">S</span> lie on the circle. In triangle <span class="math">ORS</span>, the measure of <span class="math">&ang;ROS</span> is 88&deg;. What is the measure of <span class="math">&ang;RSO</span>, in degrees? (Disregard the degree symbol when entering your answer.)`,
        answer: 46, accept: ['46'],
        hint: 'OR and OS are both radii, so triangle ORS is isosceles.',
        solution: `<span class="math">OR = OS</span>, so the base angles are equal: <span class="math">(180 &minus; 88)/2 = 46</span>.`,
        desmos: 'Type (180 &minus; 88)/2 to get 46.'
      },
      // SAT Practice Test #8, Math Module 2, Question 22
      {
        id: 'geo-o-h4', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'mc',
        prompt: `A cube has an edge length of 68 inches. A solid sphere with a radius of 34 inches is inside the cube, such that the sphere touches the center of each face of the cube. To the nearest cubic inch, what is the volume of the space in the cube not taken up by the sphere?`,
        choices: ['149,796', '164,500', '190,955', '310,800'],
        answer: 0,
        hint: 'Subtract the sphere volume, (4/3)&pi;r<sup>3</sup>, from the cube volume.',
        solution: `Cube: <span class="math">68<sup>3</sup> = 314,432</span>. Sphere: <span class="math">(4/3)&pi;(34<sup>3</sup>) &asymp; 164,636</span>. Difference &asymp; 149,796 cubic inches.`,
        desmos: 'Type 68^3 &minus; (4/3)&pi;(34^3).'
      },
      // SAT Practice Test #8, Math Module 2, Question 24
      {
        id: 'geo-o-h5', domain: 'geometry', level: 'hard', skill: 'Right Triangles & Trigonometry', type: 'mc',
        prompt: `Triangles <span class="math">PQR</span> and <span class="math">LMN</span> are graphed in the <span class="math">xy</span>-plane. Triangle <span class="math">PQR</span> has vertices <span class="math">P</span>, <span class="math">Q</span>, and <span class="math">R</span> at <span class="math">(4, 5)</span>, <span class="math">(4, 7)</span>, and <span class="math">(6, 5)</span>, respectively. Triangle <span class="math">LMN</span> has vertices <span class="math">L</span>, <span class="math">M</span>, and <span class="math">N</span> at <span class="math">(4, 5)</span>, <span class="math">(4, 7 + k)</span>, and <span class="math">(6 + k, 5)</span>, respectively, where <span class="math">k</span> is a positive constant. If the measure of <span class="math">&ang;Q</span> is <span class="math">t</span>&deg;, what is the measure of <span class="math">&ang;N</span>?`,
        choices: ['<span class="math">(90 &minus; (t &minus; k))&deg;</span>', '<span class="math">(90 &minus; (t + k))&deg;</span>', '<span class="math">(90 &minus; t)&deg;</span>', '<span class="math">(90 + k)&deg;</span>'],
        answer: 2,
        hint: 'Find the leg lengths of each right triangle.',
        solution: `In <span class="math">PQR</span>: <span class="math">PQ = 2</span> and <span class="math">PR = 2</span>. In <span class="math">LMN</span>: <span class="math">LM = 2 + k</span> and <span class="math">LN = 2 + k</span>. Both are isosceles right triangles, so the triangles are similar and <span class="math">&ang;N = &ang;R</span>. In triangle <span class="math">PQR</span>, <span class="math">&ang;R = 90 &minus; t</span>. So <span class="math">&ang;N = (90 &minus; t)&deg;</span>.`,
        desmos: 'Plot the points in Desmos for k = 1 and read the angles.'
      },
      // SAT Practice Test #9, Math Module 1, Question 27
      {
        id: 'geo-o-h6', domain: 'geometry', level: 'hard', skill: 'Area and Volume', type: 'spr',
        prompt: `Right rectangular prism X is similar to right rectangular prism Y. The surface area of right rectangular prism X is 58 square centimeters (cm<sup>2</sup>), and the surface area of right rectangular prism Y is 1,450 cm<sup>2</sup>. The volume of right rectangular prism Y is 1,250 cubic centimeters (cm<sup>3</sup>). What is the sum of the volumes, in cm<sup>3</sup>, of right rectangular prism X and right rectangular prism Y?`,
        answer: 1260, accept: ['1260', '1,260'],
        hint: 'The ratio of surface areas is the square of the scale factor, and the ratio of volumes is its cube.',
        solution: `Surface area ratio: <span class="math">1,450 / 58 = 25</span>, so the scale factor is 5 and the volume ratio is <span class="math">5<sup>3</sup> = 125</span>. Volume of X = <span class="math">1,250 / 125 = 10</span>. Sum = <span class="math">1,250 + 10 = 1,260</span>.`,
        desmos: 'Type 1250/125 + 1250 to get 1260.'
      },
      // SAT Practice Test #9, Math Module 2, Question 19
      {
        id: 'geo-o-h7', domain: 'geometry', level: 'hard', skill: 'Lines, Angles & Triangles', type: 'mc',
        prompt: `Triangle <span class="math">XYZ</span> is similar to triangle <span class="math">RST</span> such that <span class="math">X</span>, <span class="math">Y</span>, and <span class="math">Z</span> correspond to <span class="math">R</span>, <span class="math">S</span>, and <span class="math">T</span>, respectively. The measure of angle <span class="math">Z</span> is 20&deg; and <span class="math">2XY = RS</span>. What is the measure of angle <span class="math">T</span>?`,
        choices: ['2&deg;', '10&deg;', '20&deg;', '40&deg;'],
        answer: 2,
        hint: 'Corresponding angles of similar triangles are congruent; side lengths do not affect angles.',
        solution: `Angle <span class="math">T</span> corresponds to angle <span class="math">Z</span>, so the measure of angle <span class="math">T</span> is 20&deg;.`,
        desmos: 'No graphing needed. Corresponding angles in similar triangles are equal.'
      },
      // SAT Practice Test #9, Math Module 2, Question 24
      {
        id: 'geo-o-h8', domain: 'geometry', level: 'hard', skill: 'Circles', type: 'mc',
        prompt: `A square is inscribed in a circle. The radius of the circle is <span class="math"><span class="frac"><span>20&radic;2</span><span>2</span></span></span> inches. What is the side length, in inches, of the square?`,
        choices: ['20', '<span class="math"><span class="frac"><span>20&radic;2</span><span>2</span></span></span>', '<span class="math">20&radic;2</span>', '40'],
        answer: 0,
        hint: 'The diagonal of an inscribed square equals the diameter of the circle.',
        solution: `The diameter is <span class="math">20&radic;2</span> inches, and for a square, diagonal = side &times; &radic;2. So the side is <span class="math">20&radic;2 / &radic;2 = 20</span> inches.`,
        desmos: 'Type 20*sqrt(2)/sqrt(2) to get 20.'
      },
      // SAT Practice Test #10, Math Module 1, Question 21
      {
        id: 'geo-o-h9', domain: 'geometry', level: 'hard', skill: 'Right Triangles & Trigonometry', type: 'spr',
        prompt: `A right triangle has legs with lengths of 24 centimeters and 21 centimeters. If the length of this triangle's hypotenuse, in centimeters, can be written in the form <span class="math">3&radic;d</span>, where <span class="math">d</span> is an integer, what is the value of <span class="math">d</span>?`,
        answer: 113, accept: ['113'],
        hint: 'Use the Pythagorean theorem, then factor out the perfect square.',
        solution: `Hypotenuse = <span class="math">&radic;(24<sup>2</sup> + 21<sup>2</sup>) = &radic;1,017 = &radic;(9 &times; 113) = 3&radic;113</span>, so <span class="math">d = 113</span>.`,
        desmos: 'Type sqrt(24^2 + 21^2) to see about 31.89, and 3*sqrt(113) matches.'
      }
    ];
