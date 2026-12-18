import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const quizzesPath = join(root, 'data', 'quizzes.json');

const CATALOG = [
  { category: 'Math', group: 'Grade 1', topics: ['General Quiz', 'Addition', 'Counting', 'Data', 'Estimation', 'Geometry (Plane)', 'Geometry (Solid)', 'Measurement', 'Money', 'Numbers', 'Pre-Algebra', 'Probability', 'Subtraction', 'Time'] },
  { category: 'Math', group: 'Grade 2', topics: ['General Quiz', 'Addition', 'Counting', 'Data', 'Division', 'Estimation', 'Geometry (Plane)', 'Measurement', 'Money', 'Multiplication', 'Numbers', 'Pre-Algebra', 'Subtraction', 'Time'] },
  { category: 'Math', group: 'Grade 3', topics: ['General Quiz', 'Addition', 'Counting', 'Data', 'Division', 'Estimation', 'Fractions', 'Geometry (Plane)', 'Geometry (Solid)', 'Measurement', 'Money', 'Multiplication', 'Numbers', 'Pre-Algebra', 'Subtraction', 'Time'] },
  { category: 'Math', group: 'Grade 4', topics: ['General Quiz', 'Addition', 'Counting', 'Data', 'Decimals', 'Division', 'Estimation', 'Fractions', 'Geometry (Plane)', 'Geometry (Solid)', 'Measurement', 'Money', 'Multiplication', 'Numbers', 'Pre-Algebra', 'Subtraction', 'Time'] },
  { category: 'Math', group: 'Grade 5', topics: ['General Quiz', 'Algebra', 'Coordinates', 'Data', 'Decimals', 'Division', 'Estimation', 'Fractions', 'Geometry (Plane)', 'Geometry (Solid)', 'Logic', 'Measurement', 'Multiplication', 'Numbers', 'Percentages', 'Probability', 'Ratios', 'Time'] },
  { category: 'Math', group: 'Grade 6', topics: ['General Quiz', 'Algebra', 'Coordinates', 'Data', 'Decimals', 'Estimation', 'Exponents', 'Fractions', 'Geometry (Plane)', 'Geometry (Solid)', 'Linear Equations', 'Measurement', 'Numbers', 'Percentages', 'Probability', 'Ratios', 'Subtraction', 'Time'] },
  { category: 'Math', group: 'Grade 7', topics: ['General Quiz', 'Algebra', 'Data', 'Decimals', 'Estimation', 'Exponents', 'Fractions', 'Functions', 'Geometry (Plane)', 'Geometry (Solid)', 'Graphs', 'Inequalities', 'Linear Equations', 'Measurement', 'Money', 'Numbers', 'Percentages', 'Polynomials', 'Probability', 'Ratios', 'Trigonometry'] },
  { category: 'Math', group: 'Grade 8', topics: ['General Quiz', 'Algebra', 'Coordinates', 'Estimation', 'Exponents', 'Functions', 'Geometry (Plane)', 'Graphs', 'Inequalities', 'Logic', 'Measurement', 'Numbers', 'Percentages', 'Polynomials', 'Ratios'] },
  { category: 'Math', group: 'High School Geometry', topics: ['General Quiz', 'Coordinates', 'Geometry (Plane)', 'Geometry (Solid)', 'Measurement', 'Trigonometry'] },
  { category: 'Math', group: 'High School Statistics', topics: ['General Quiz', 'Combinations', 'Probability', 'Statistics'] },
  { category: 'Math', group: 'High School Finance', topics: ['General Quiz', 'Budgeting', 'Interest'] },
  { category: 'Math', group: 'Algebra 1', topics: ['General Quiz', 'Algebra', 'Coordinates', 'Exponents', 'Functions', 'Graphs', 'Inequalities', 'Linear Equations', 'Measurement', 'Numbers', 'Polynomials', 'Quadratic Equations', 'Sets'] },
  { category: 'Math', group: 'Algebra 2', topics: ['General Quiz', 'Algebra', 'Complex Numbers', 'Exponents', 'Functions', 'Graphs', 'Inequalities', 'Linear Equations', 'Logarithms', 'Matrices', 'Numbers', 'Polynomials', 'Quadratic Equations', 'Sequences and Sums', 'Sets', 'Vectors'] },
  { category: 'Math', group: 'Calculus', topics: ['General Quiz', 'Derivatives', 'Differential Equations', 'Functions', 'Infinite Series', 'Integrals', 'Limits', 'Trigonometry'] },
  { category: 'Physics', group: 'Physics', topics: ['General Quiz', 'Electromagnetism', 'Energy and Power', 'Force', 'Momentum', 'Motion', 'Waves'] },
];

function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rand, min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}

function pick(rand, items) {
  return items[randInt(rand, 0, items.length - 1)];
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function quizSlug(group, topic) {
  const groupSlug = slugify(group);
  if (topic === 'General Quiz') return `${groupSlug}-quiz-7-questions`;
  return `${groupSlug}-${slugify(topic)}-quiz-7-questions`;
}

function uniqueChoices(correct, wrongs) {
  const choices = [String(correct)];
  for (const wrong of wrongs) {
    const value = String(wrong);
    if (!choices.includes(value)) choices.push(value);
    if (choices.length === 4) break;
  }
  let n = 1;
  while (choices.length < 4) {
    const filler = `${correct} (${n})`;
    if (!choices.includes(filler)) choices.push(filler);
    n += 1;
  }
  return choices;
}

function makeQuestion(rand, prompt, correct, wrongs, explanation) {
  const choices = uniqueChoices(correct, wrongs);
  for (let i = choices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return {
    prompt,
    choices,
    answerIndex: choices.indexOf(String(correct)),
    explanation,
  };
}

function nearby(correct, spread = 2) {
  const n = Number(correct);
  if (!Number.isFinite(n)) return [`${correct}0`, `Not ${correct}`, 'None'];
  return [n + spread, n - spread, n + spread + 1, n + 1, n - 1, n * 2]
    .filter((value) => value !== n)
    .map(String);
}

function difficulty(group) {
  if (group.startsWith('Grade ')) return Number(group.slice(6));
  if (group.startsWith('High School')) return 9;
  if (group === 'Algebra 1') return 9;
  if (group === 'Algebra 2') return 10;
  if (group === 'Calculus') return 11;
  return 9;
}

function addQuestion(rand, grade, level) {
  const max = grade <= 1 ? 10 + level * 4 : grade === 2 ? 20 + level * 20 : 50 + grade * 20 * level;
  const a = randInt(rand, 1, max);
  const b = randInt(rand, 1, max);
  const sum = a + b;
  return makeQuestion(rand, `What is ${a} + ${b}?`, sum, nearby(sum, grade + level), `${a} + ${b} = ${sum}.`);
}

function subQuestion(rand, grade, level) {
  const max = grade <= 1 ? 10 + level * 4 : grade === 2 ? 20 + level * 20 : 40 + grade * 15 * level;
  const a = randInt(rand, 5, max);
  const b = randInt(rand, 1, a);
  const diff = a - b;
  return makeQuestion(rand, `What is ${a} − ${b}?`, diff, nearby(diff, grade + level), `${a} − ${b} = ${diff}.`);
}

function mulQuestion(rand, grade, level) {
  const max = grade <= 3 ? 5 + level * 2 : grade <= 5 ? 10 + level : 12 + level * 2;
  const a = randInt(rand, 2, max);
  const b = randInt(rand, 2, max);
  const product = a * b;
  return makeQuestion(rand, `What is ${a} × ${b}?`, product, nearby(product, a), `${a} × ${b} = ${product}.`);
}

function divQuestion(rand, grade, level) {
  const b = randInt(rand, 2, grade <= 3 ? 5 + level : 12);
  const q = randInt(rand, 2, grade <= 3 ? 6 + level : 12);
  const a = b * q;
  return makeQuestion(rand, `What is ${a} ÷ ${b}?`, q, nearby(q, 2), `${a} ÷ ${b} = ${q}.`);
}

function countingQuestion(rand, grade, level) {
  const step = pick(rand, grade <= 1 ? [1, 2, 5] : [2, 5, 10]);
  const start = step * randInt(rand, 1, 4 + level);
  const seq = [start, start + step, start + step * 2];
  const next = start + step * 3;
  return makeQuestion(
    rand,
    `What number comes next: ${seq.join(', ')}, …?`,
    next,
    nearby(next, step),
    `The numbers increase by ${step} each time, so the next number is ${next}.`
  );
}

function numbersQuestion(rand, grade, level) {
  if (grade <= 2) {
    const n = randInt(rand, 11, 20 + level * 10);
    const tens = Math.floor(n / 10);
    return makeQuestion(rand, `How many tens are in ${n}?`, tens, nearby(tens, 1), `${n} has ${tens} tens.`);
  }
  if (grade <= 4) {
    const n = randInt(rand, 100, 400 + level * 100);
    const rounded = Math.round(n / 10) * 10;
    return makeQuestion(rand, `Round ${n} to the nearest ten.`, rounded, nearby(rounded, 10), `${n} rounds to ${rounded}.`);
  }
  const n = randInt(rand, 2, 9);
  const value = n + level * 2;
  const kind = value % 2 === 0 ? 'even' : 'odd';
  return makeQuestion(rand, `Is ${value} even or odd?`, value % 2 === 0 ? 'Even' : 'Odd', ['Even', 'Odd', 'Prime', 'Negative'], `${value} is ${kind}.`);
}

function estimationQuestion(rand, grade, level) {
  const a = randInt(rand, 12, 30 + grade * 8 * level);
  const b = randInt(rand, 12, 30 + grade * 8 * level);
  const exact = a + b;
  const estimate = Math.round(a / 10) * 10 + Math.round(b / 10) * 10;
  return makeQuestion(
    rand,
    `Estimate ${a} + ${b} by rounding each number to the nearest ten.`,
    estimate,
    nearby(estimate, 10).concat(String(exact)),
    `${a} rounds to ${Math.round(a / 10) * 10} and ${b} rounds to ${Math.round(b / 10) * 10}, so the estimate is ${estimate}.`
  );
}

function fractionQuestion(rand, grade, level) {
  const den = pick(rand, grade <= 3 ? [2, 3, 4] : [2, 3, 4, 5, 6, 8]);
  const num = randInt(rand, 1, den - 1);
  if (level === 1) {
    return makeQuestion(
      rand,
      `Which fraction is equal to ${num}/${den}?`,
      `${num * 2}/${den * 2}`,
      [`${num + 1}/${den}`, `${num}/${den + 1}`, `${den}/${num}`],
      `${num}/${den} = ${num * 2}/${den * 2} because both the numerator and denominator are doubled.`
    );
  }
  const add = randInt(rand, 1, den - num);
  const sum = num + add;
  return makeQuestion(
    rand,
    `What is ${num}/${den} + ${add}/${den}?`,
    `${sum}/${den}`,
    [`${sum}/${den + den}`, `${num + add}/${den + 1}`, `${num}/${den}`],
    `Add the numerators and keep the denominator: ${num + add}/${den}.`
  );
}

function decimalQuestion(rand, grade, level) {
  const a = (randInt(rand, 11, 40 + level * 10) / 10).toFixed(1);
  const b = (randInt(rand, 11, 30 + level * 8) / 10).toFixed(1);
  const sum = (Number(a) + Number(b)).toFixed(1);
  return makeQuestion(rand, `What is ${a} + ${b}?`, sum, nearby(sum, 0.2).map((v) => Number(v).toFixed(1)), `${a} + ${b} = ${sum}.`);
}

function percentQuestion(rand, grade, level) {
  const pct = pick(rand, [10, 20, 25, 50]);
  const base = pick(rand, [20, 40, 50, 80, 100, 200]);
  const value = (pct / 100) * base;
  return makeQuestion(rand, `What is ${pct}% of ${base}?`, value, nearby(value, 5), `${pct}% of ${base} is ${value}.`);
}

function ratioQuestion(rand, grade, level) {
  const a = randInt(rand, 2, 4 + level);
  const b = randInt(rand, 2, 5 + level);
  const k = randInt(rand, 2, 3 + level);
  return makeQuestion(
    rand,
    `A ratio is ${a}:${b}. If the first amount is ${a * k}, what is the second amount?`,
    b * k,
    nearby(b * k, 2),
    `The ratio scales by ${k}, so the second amount is ${b * k}.`
  );
}

function moneyQuestion(rand, grade, level) {
  if (grade <= 2) {
    const nickels = randInt(rand, 1, 4 + level);
    const cents = nickels * 5;
    return makeQuestion(rand, `How many cents are in ${nickels} nickels?`, cents, nearby(cents, 5), `A nickel is 5 cents, so ${nickels} nickels are ${cents} cents.`);
  }
  const price = randInt(rand, 3, 8 + level);
  const paid = price + randInt(rand, 1, 5);
  const change = paid - price;
  return makeQuestion(rand, `A snack costs $${price}. You pay $${paid}. How much change do you get?`, `$${change}`, [`$${change + 1}`, `$${paid}`, `$${price}`], `$${paid} − $${price} = $${change}.`);
}

function timeQuestion(rand, grade, level) {
  if (grade <= 2 || level === 1) {
    const hour = randInt(rand, 1, 11);
    return makeQuestion(rand, `How many minutes are in ${hour === 1 ? '1 hour' : 'half an hour'}?`, hour === 1 ? 60 : 30, ['15', '45', '90', '100'], hour === 1 ? 'One hour has 60 minutes.' : 'Half an hour has 30 minutes.');
  }
  const start = randInt(rand, 1, 8);
  const add = randInt(rand, 1, 3);
  return makeQuestion(rand, `It is ${start}:00. What time is it in ${add} hours?`, `${start + add}:00`, [`${start}:00`, `${start + add + 1}:00`, `${add}:00`], `${start}:00 plus ${add} hours is ${start + add}:00.`);
}

function measurementQuestion(rand, grade, level) {
  const kind = pick(rand, ['cm', 'm', 'g']);
  if (kind === 'm') {
    const m = randInt(rand, 1, 3 + level);
    return makeQuestion(rand, `How many centimeters are in ${m} meter${m === 1 ? '' : 's'}?`, m * 100, nearby(m * 100, 10), `1 meter = 100 centimeters, so ${m} m = ${m * 100} cm.`);
  }
  if (kind === 'g') {
    const kg = randInt(rand, 1, 2 + level);
    return makeQuestion(rand, `How many grams are in ${kg} kilogram${kg === 1 ? '' : 's'}?`, kg * 1000, ['100', '500', String(kg * 100), String(kg * 10)], `1 kilogram = 1000 grams.`);
  }
  const cm = randInt(rand, 2, 9) * 10;
  return makeQuestion(rand, `How many millimeters are in ${cm} centimeters?`, cm * 10, nearby(cm * 10, 10), `1 centimeter = 10 millimeters.`);
}

function planeQuestion(rand, grade, level) {
  const shapes = [
    ['triangle', 3],
    ['square', 4],
    ['pentagon', 5],
    ['hexagon', 6],
  ];
  const [name, sides] = pick(rand, grade <= 2 ? shapes.slice(0, 2) : shapes);
  return makeQuestion(rand, `How many sides does a ${name} have?`, sides, nearby(sides, 1), `A ${name} has ${sides} sides.`);
}

function solidQuestion(rand, grade, level) {
  const solids = [
    ['cube', 6, 'faces'],
    ['cube', 8, 'vertices'],
    ['sphere', 0, 'edges'],
    ['cylinder', 2, 'flat faces'],
  ];
  const [name, count, part] = pick(rand, solids);
  return makeQuestion(rand, `How many ${part} does a ${name} have?`, count, nearby(count, 1).concat(['12']), `A ${name} has ${count} ${part}.`);
}

function dataQuestion(rand, grade, level) {
  const a = randInt(rand, 2, 6 + level);
  const b = randInt(rand, 2, 6 + level);
  const c = randInt(rand, 2, 6 + level);
  const total = a + b + c;
  return makeQuestion(
    rand,
    `A chart shows ${a} red, ${b} blue, and ${c} green votes. How many votes are there in all?`,
    total,
    nearby(total, 2),
    `${a} + ${b} + ${c} = ${total}.`
  );
}

function probabilityQuestion(rand, grade, level) {
  const red = randInt(rand, 1, 3);
  const blue = randInt(rand, 1, 4);
  const total = red + blue;
  return makeQuestion(
    rand,
    `A bag has ${red} red marbles and ${blue} blue marbles. What is the probability of drawing a red marble?`,
    `${red}/${total}`,
    [`${blue}/${total}`, `${red}/${blue}`, `${total}/${red}`],
    `There are ${red} red marbles out of ${total} marbles.`
  );
}

function preAlgebraQuestion(rand, grade, level) {
  const x = randInt(rand, 2, 6 + level);
  const add = randInt(rand, 1, 5 + level);
  return makeQuestion(rand, `If x + ${add} = ${x + add}, what is x?`, x, nearby(x, 1), `Subtract ${add} from both sides: x = ${x}.`);
}

function algebraQuestion(rand, grade, level) {
  const a = randInt(rand, 2, 5 + level);
  const x = randInt(rand, 2, 6 + level);
  return makeQuestion(rand, `Solve ${a}x = ${a * x}.`, x, nearby(x, 1), `Divide both sides by ${a}: x = ${x}.`);
}

function linearQuestion(rand, grade, level) {
  const m = randInt(rand, 2, 4 + level);
  const b = randInt(rand, 1, 5);
  const x = randInt(rand, 1, 4);
  const y = m * x + b;
  return makeQuestion(rand, `If y = ${m}x + ${b} and x = ${x}, what is y?`, y, nearby(y, 2), `${m} × ${x} + ${b} = ${y}.`);
}

function inequalityQuestion(rand, grade, level) {
  const x = randInt(rand, 3, 8);
  return makeQuestion(
    rand,
    `Which value of x makes x > ${x} true?`,
    x + 1,
    [x, x - 1, x - 2],
    `${x + 1} is greater than ${x}.`
  );
}

function exponentQuestion(rand, grade, level) {
  const base = randInt(rand, 2, 4 + Math.min(level, 2));
  const exp = randInt(rand, 2, 3);
  const value = base ** exp;
  return makeQuestion(rand, `What is ${base}^${exp}?`, value, nearby(value, base), `${base} multiplied ${exp} times is ${value}.`);
}

function coordQuestion(rand, grade, level) {
  const x = randInt(rand, -3, 4);
  const y = randInt(rand, -3, 4);
  if (x === 0 && y === 0) return coordQuestion(rand, grade, level);
  const axis = x === 0 ? 'y-axis' : y === 0 ? 'x-axis' : `quadrant ${x > 0 && y > 0 ? 'I' : x < 0 && y > 0 ? 'II' : x < 0 && y < 0 ? 'III' : 'IV'}`;
  return makeQuestion(
    rand,
    `The point (${x}, ${y}) lies on which axis or quadrant?`,
    axis,
    ['x-axis', 'y-axis', 'quadrant I', 'quadrant II', 'quadrant III', 'quadrant IV'].filter((item) => item !== axis),
    `(${x}, ${y}) is ${axis === 'x-axis' || axis === 'y-axis' ? `on the ${axis}` : `in ${axis}`}.`
  );
}

function functionQuestion(rand, grade, level) {
  const a = randInt(rand, 2, 5);
  const x = randInt(rand, 1, 5);
  return makeQuestion(rand, `If f(x) = ${a}x + 1, what is f(${x})?`, a * x + 1, nearby(a * x + 1, 2), `f(${x}) = ${a} × ${x} + 1 = ${a * x + 1}.`);
}

function graphQuestion(rand, grade, level) {
  const m = randInt(rand, 1, 4);
  return makeQuestion(rand, `What is the slope of y = ${m}x + 2?`, m, nearby(m, 1), `In y = mx + b, the slope is m, so the slope is ${m}.`);
}

function polynomialQuestion(rand, grade, level) {
  const a = randInt(rand, 1, 4);
  const b = randInt(rand, 1, 5);
  return makeQuestion(
    rand,
    `What is the degree of ${a}x^2 + ${b}x + 3?`,
    2,
    ['1', '3', '0'],
    `The highest power of x is 2, so the degree is 2.`
  );
}

function trigQuestion(rand, grade, level) {
  const facts = [
    ['sin(0°)', '0', 'The sine of 0° is 0.'],
    ['cos(0°)', '1', 'The cosine of 0° is 1.'],
    ['sin(90°)', '1', 'The sine of 90° is 1.'],
    ['cos(90°)', '0', 'The cosine of 90° is 0.'],
    ['tan(45°)', '1', 'The tangent of 45° is 1.'],
  ];
  const [label, answer, explanation] = pick(rand, facts);
  return makeQuestion(rand, `What is ${label}?`, answer, ['0', '1', '1/2', '√2'].filter((item) => item !== answer), explanation);
}

function logicQuestion(rand, grade, level) {
  return makeQuestion(
    rand,
    'If all bloops are razzies and all razzies are lazzies, then all bloops are…',
    'lazzies',
    ['razzies only', 'not lazzies', 'neither'],
    'The two statements chain together, so every bloop is a lazzie.'
  );
}

function comboQuestion(rand, grade, level) {
  const n = randInt(rand, 4, 6);
  const value = (n * (n - 1)) / 2;
  return makeQuestion(rand, `How many ways can you choose 2 items from ${n} items?`, value, nearby(value, 1), `C(${n},2) = ${n}×${n - 1}/2 = ${value}.`);
}

function statsQuestion(rand, grade, level) {
  const nums = [randInt(rand, 2, 6), randInt(rand, 2, 6), randInt(rand, 2, 6)];
  const mean = nums.reduce((a, b) => a + b, 0) / 3;
  const display = Number.isInteger(mean) ? mean : mean.toFixed(1);
  return makeQuestion(rand, `What is the mean of ${nums.join(', ')}?`, display, nearby(Number(display), 1), `Add the numbers and divide by 3.`);
}

function budgetQuestion(rand, grade, level) {
  const income = randInt(rand, 40, 80);
  const spent = randInt(rand, 10, income - 5);
  return makeQuestion(rand, `You have $${income} and spend $${spent}. How much is left?`, `$${income - spent}`, [`$${income}`, `$${spent}`, `$${income - spent + 5}`], `$${income} − $${spent} = $${income - spent}.`);
}

function interestQuestion(rand, grade, level) {
  const principal = pick(rand, [100, 200, 500]);
  const rate = pick(rand, [5, 10]);
  const interest = (principal * rate) / 100;
  return makeQuestion(rand, `What is one year of simple interest on $${principal} at ${rate}%?`, `$${interest}`, [`$${principal}`, `$${rate}`, `$${interest + 10}`], `${rate}% of $${principal} is $${interest}.`);
}

function quadraticQuestion(rand, grade, level) {
  const r1 = randInt(rand, 1, 4);
  const r2 = randInt(rand, 1, 4);
  return makeQuestion(
    rand,
    `One root of (x − ${r1})(x − ${r2}) = 0 is x = ${r1}. What is the other root?`,
    r2,
    nearby(r2, 1),
    `The factors give roots ${r1} and ${r2}.`
  );
}

function setsQuestion(rand, grade, level) {
  return makeQuestion(rand, 'If A = {1, 2, 3} and B = {3, 4}, what is A ∩ B?', '{3}', ['{1, 2}', '{1, 2, 3, 4}', '{4}'], 'The intersection is the shared element, {3}.');
}

function complexQuestion(rand, grade, level) {
  const a = randInt(rand, 1, 4);
  const b = randInt(rand, 1, 4);
  return makeQuestion(rand, `What is (${a} + ${b}i) + (1 + i)?`, `${a + 1} + ${b + 1}i`, [`${a} + ${b}i`, `${a + 1} + ${b}i`, `${a} + ${b + 1}i`], 'Add real parts and imaginary parts separately.');
}

function logQuestion(rand, grade, level) {
  const n = pick(rand, [1, 2, 3]);
  const value = 10 ** n;
  return makeQuestion(rand, `What is log10(${value})?`, n, nearby(n, 1), `10^${n} = ${value}, so the log is ${n}.`);
}

function matrixQuestion(rand, grade, level) {
  const a = randInt(rand, 1, 4);
  const b = randInt(rand, 1, 4);
  return makeQuestion(rand, `What is the top-left entry of [[${a}, 2], [3, 4]] + [[${b}, 0], [1, 1]]?`, a + b, nearby(a + b, 1), `Add the matching entries: ${a} + ${b} = ${a + b}.`);
}

function sequenceQuestion(rand, grade, level) {
  const start = randInt(rand, 2, 5);
  const step = randInt(rand, 2, 4);
  const fourth = start + step * 3;
  return makeQuestion(rand, `What is the 4th term of the arithmetic sequence ${start}, ${start + step}, ${start + step * 2}, …?`, fourth, nearby(fourth, step), `Each term adds ${step}, so the 4th term is ${fourth}.`);
}

function vectorQuestion(rand, grade, level) {
  const a = randInt(rand, 1, 4);
  const b = randInt(rand, 1, 4);
  return makeQuestion(rand, `What is <${a}, 2> + <${b}, 3>?`, `<${a + b}, 5>`, [`<${a}, 5>`, `<${b}, 2>`, `<${a + b}, 2>`], 'Add the matching components.');
}

function limitQuestion(rand, grade, level) {
  const a = randInt(rand, 2, 5);
  return makeQuestion(rand, `What is the limit of ${a}x as x approaches 2?`, a * 2, nearby(a * 2, 1), `${a} × 2 = ${a * 2}.`);
}

function derivativeQuestion(rand, grade, level) {
  const n = randInt(rand, 2, 4);
  const answer = n === 2 ? '2x' : `${n}x^${n - 1}`;
  return makeQuestion(rand, `What is the derivative of x^${n}?`, answer, [`x^${n - 1}`, `${n}x^${n}`, `x^${n}`], `The power rule gives ${answer}.`);
}

function integralQuestion(rand, grade, level) {
  return makeQuestion(rand, 'What is the indefinite integral of 2x?', 'x^2 + C', ['2x^2 + C', 'x + C', '2 + C'], 'The integral of 2x is x^2 + C.');
}

function seriesQuestion(rand, grade, level) {
  return makeQuestion(rand, 'What is the sum of the infinite geometric series 1 + 1/2 + 1/4 + 1/8 + …?', '2', ['1', '1.5', '4'], 'The sum is a/(1−r) = 1/(1−1/2) = 2.');
}

function deQuestion(rand, grade, level) {
  return makeQuestion(rand, 'Which function satisfies y\' = y?', 'y = e^x', ['y = x', 'y = x^2', 'y = 1/x'], 'The derivative of e^x is e^x.');
}

function motionQuestion(rand, grade, level) {
  const v = randInt(rand, 2, 6);
  const t = randInt(rand, 2, 5);
  return makeQuestion(rand, `An object moves at ${v} m/s for ${t} s. How far does it travel?`, `${v * t} m`, [`${v + t} m`, `${v} m`, `${t} m`], `Distance = speed × time = ${v * t} m.`);
}

function forceQuestion(rand, grade, level) {
  const m = randInt(rand, 2, 5);
  const a = randInt(rand, 2, 4);
  return makeQuestion(rand, `What force is needed to give a ${m} kg mass an acceleration of ${a} m/s²?`, `${m * a} N`, [`${m + a} N`, `${m} N`, `${a} N`], `F = ma = ${m * a} N.`);
}

function energyQuestion(rand, grade, level) {
  const w = randInt(rand, 10, 40);
  const t = randInt(rand, 2, 5);
  return makeQuestion(rand, `A machine does ${w * t} J of work in ${t} s. What is its power?`, `${w} W`, [`${w * t} W`, `${t} W`, `${w + t} W`], `Power = work / time = ${w} W.`);
}

function momentumQuestion(rand, grade, level) {
  const m = randInt(rand, 2, 5);
  const v = randInt(rand, 2, 5);
  return makeQuestion(rand, `What is the momentum of a ${m} kg object moving at ${v} m/s?`, `${m * v} kg·m/s`, [`${m + v} kg·m/s`, `${m} kg·m/s`, `${v} kg·m/s`], `p = mv = ${m * v} kg·m/s.`);
}

function waveQuestion(rand, grade, level) {
  const f = randInt(rand, 2, 5);
  const lambda = randInt(rand, 2, 4);
  return makeQuestion(rand, `A wave has frequency ${f} Hz and wavelength ${lambda} m. What is its speed?`, `${f * lambda} m/s`, [`${f + lambda} m/s`, `${f} m/s`, `${lambda} m/s`], `v = fλ = ${f * lambda} m/s.`);
}

function emQuestion(rand, grade, level) {
  return makeQuestion(rand, 'What is the SI unit of electric current?', 'Ampere', ['Volt', 'Ohm', 'Watt'], 'Current is measured in amperes.');
}

const BUILDERS = {
  Addition: addQuestion,
  Subtraction: subQuestion,
  Multiplication: mulQuestion,
  Division: divQuestion,
  Counting: countingQuestion,
  Numbers: numbersQuestion,
  Estimation: estimationQuestion,
  Fractions: fractionQuestion,
  Decimals: decimalQuestion,
  Percentages: percentQuestion,
  Ratios: ratioQuestion,
  Money: moneyQuestion,
  Time: timeQuestion,
  Measurement: measurementQuestion,
  'Geometry (Plane)': planeQuestion,
  'Geometry (Solid)': solidQuestion,
  Data: dataQuestion,
  Probability: probabilityQuestion,
  'Pre-Algebra': preAlgebraQuestion,
  Algebra: algebraQuestion,
  'Linear Equations': linearQuestion,
  Inequalities: inequalityQuestion,
  Exponents: exponentQuestion,
  Coordinates: coordQuestion,
  Functions: functionQuestion,
  Graphs: graphQuestion,
  Polynomials: polynomialQuestion,
  Trigonometry: trigQuestion,
  Logic: logicQuestion,
  Combinations: comboQuestion,
  Statistics: statsQuestion,
  Budgeting: budgetQuestion,
  Interest: interestQuestion,
  'Quadratic Equations': quadraticQuestion,
  Sets: setsQuestion,
  'Complex Numbers': complexQuestion,
  Logarithms: logQuestion,
  Matrices: matrixQuestion,
  'Sequences and Sums': sequenceQuestion,
  Vectors: vectorQuestion,
  Limits: limitQuestion,
  Derivatives: derivativeQuestion,
  Integrals: integralQuestion,
  'Infinite Series': seriesQuestion,
  'Differential Equations': deQuestion,
  Motion: motionQuestion,
  Force: forceQuestion,
  'Energy and Power': energyQuestion,
  Momentum: momentumQuestion,
  Waves: waveQuestion,
  Electromagnetism: emQuestion,
};

function buildQuestion(group, topic, level, index, siblingTopics) {
  const rand = rng(hashSeed(`${group}|${topic}|${level}|${index}`));
  const grade = difficulty(group);
  let useTopic = topic;
  if (topic === 'General Quiz') {
    useTopic = siblingTopics[index % siblingTopics.length];
  }
  const builder = BUILDERS[useTopic] || addQuestion;
  const question = builder(rand, grade, level);
  if (topic === 'General Quiz') {
    question.prompt = `${useTopic}: ${question.prompt}`;
  }
  return question;
}

function buildLevels(group, topic, siblingTopics) {
  return [1, 2, 3].map((level) => ({
    level,
    title: `Level ${level}`,
    questions: Array.from({ length: 7 }, (_, index) =>
      buildQuestion(group, topic, level, index, siblingTopics)
    ),
  }));
}

function assertQuiz(quiz) {
  if (quiz.levels.length !== 3) throw new Error(`${quiz.slug}: need 3 levels`);
  for (const level of quiz.levels) {
    if (level.questions.length !== 7) throw new Error(`${quiz.slug}: level ${level.level} needs 7 questions`);
    for (const question of level.questions) {
      if (question.choices.length !== 4) throw new Error(`${quiz.slug}: need 4 choices`);
      if (new Set(question.choices).size !== 4) throw new Error(`${quiz.slug}: duplicate choices in ${question.prompt}`);
      if (question.answerIndex < 0 || question.answerIndex > 3) throw new Error(`${quiz.slug}: bad answer`);
    }
  }
}

const previous = JSON.parse(readFileSync(quizzesPath, 'utf8'));
const existing = previous.filter(
  (quiz) => !quiz.category || quiz.category === 'Trivia'
);
const schoolSlugs = new Set();
for (const entry of CATALOG) {
  for (const topic of entry.topics) schoolSlugs.add(quizSlug(entry.group, topic));
}
const preserved = previous.filter(
  (quiz) => quiz.category && quiz.category !== 'Trivia' && !schoolSlugs.has(quiz.slug)
);

const trivia = existing.map((quiz) => ({
  ...quiz,
  category: 'Trivia',
  group: 'Trivia',
}));

const generated = [];
for (const entry of CATALOG) {
  const siblings = entry.topics.filter((topic) => topic !== 'General Quiz');
  const slugs = entry.topics.map((topic) => quizSlug(entry.group, topic));
  entry.topics.forEach((topic, topicIndex) => {
    const slug = slugs[topicIndex];
    const relatedSlugs = slugs.filter((item) => item !== slug).slice(0, 4);
    const titlePrefix = entry.group === 'Physics' && topic === 'General Quiz' ? 'Physics' : `${entry.group} ${topic === 'General Quiz' ? '' : topic}`.trim();
    const shortTitle = topic === 'General Quiz' ? entry.group : `${entry.group} ${topic}`;
    const quiz = {
      slug,
      title: `${titlePrefix} Quiz: 7 Questions`,
      shortTitle,
      kicker: entry.group === entry.category ? entry.category : `${entry.category} · ${entry.group}`,
      description: `Three timed levels of seven questions on ${entry.group} ${topic.toLowerCase()}.`,
      topic: `${entry.group} ${topic}`,
      category: entry.category,
      group: entry.group,
      relatedSlugs,
      levels: buildLevels(entry.group, topic, siblings),
    };
    assertQuiz(quiz);
    generated.push(quiz);
  });
}

const slugs = [...trivia, ...generated, ...preserved].map((quiz) => quiz.slug);
if (new Set(slugs).size !== slugs.length) {
  throw new Error('Duplicate quiz slug');
}

writeFileSync(quizzesPath, `${JSON.stringify([...trivia, ...generated, ...preserved], null, 2)}\n`);
console.log(`Wrote ${trivia.length} trivia quizzes, ${generated.length} math/physics quizzes, and kept ${preserved.length} expansion quizzes.`);
