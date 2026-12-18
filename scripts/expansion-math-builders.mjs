import {
  fromBank,
  gcd,
  isPrime,
  lcm,
  makeQuestion,
  nearby,
  pick,
  randInt,
} from './quiz-gen-helpers.mjs';

function digitValueQuestion(rand, level, index) {
  const places = ['ones', 'tens', 'hundreds', 'thousands'];
  const place = places[Math.min(level, 3)];
  const n = randInt(rand, 10 ** Math.min(level, 3), 10 ** (Math.min(level, 3) + 1) - 1);
  const divisor = 10 ** places.indexOf(place);
  const digit = Math.floor(n / divisor) % 10;
  const value = digit * divisor;
  if (index % 3 === 0) {
    return makeQuestion(rand, `In ${n}, what is the value of the ${place} digit?`, value, nearby(value, divisor), `The ${place} digit is ${digit}, so its value is ${value}.`);
  }
  if (index % 3 === 1) {
    const hundreds = Math.floor(n / 100) % 10;
    const tens = Math.floor(n / 10) % 10;
    const ones = n % 10;
    const expanded = [hundreds ? `${hundreds * 100}` : null, tens ? `${tens * 10}` : null, `${ones}`].filter(Boolean).join(' + ');
    return makeQuestion(rand, `Which is the expanded form of ${n}?`, expanded, [`${n}`, `${hundreds} + ${tens} + ${ones}`, `${hundreds * 100} + ${ones}`], `${n} = ${expanded}.`);
  }
  return makeQuestion(rand, `In ${n}, which digit is in the ${place} place?`, digit, nearby(digit, 1), `The ${place} digit of ${n} is ${digit}.`);
}

function roundingQuestion(rand, level, index) {
  const place = level === 1 ? 10 : level === 2 ? 100 : 1000;
  const n = randInt(rand, place + 3, place * 8 + index * 7);
  const rounded = Math.round(n / place) * place;
  return makeQuestion(
    rand,
    `Round ${n} to the nearest ${place}.`,
    rounded,
    nearby(rounded, place).concat([String(n)]),
    `${n} is closer to ${rounded} than to the neighboring ${place}s.`
  );
}

function primeQuestion(rand, level, index) {
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  const composites = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 22, 25, 27];
  if (index % 3 === 0) {
    const n = pick(rand, level === 1 ? primes.slice(0, 6) : primes);
    return makeQuestion(rand, `Which statement about ${n} is true?`, 'Prime', ['Composite', 'Even square', 'Multiple of 4'], `${n} has exactly two factors: 1 and ${n}.`);
  }
  if (index % 3 === 1) {
    const n = pick(rand, composites);
    return makeQuestion(rand, `Is ${n} prime or composite?`, 'Composite', ['Prime', 'Neither', 'Negative'], `${n} has a factor other than 1 and itself.`);
  }
  const n = pick(rand, [12, 18, 20, 24, 30, 36]);
  const factors = [];
  for (let i = 1; i <= n; i += 1) if (n % i === 0) factors.push(i);
  return makeQuestion(rand, `How many positive factors does ${n} have?`, factors.length, nearby(factors.length, 1), `${n} factors: ${factors.join(', ')}.`);
}

function factorQuestion(rand, level, index) {
  const a = randInt(rand, 4, 8 + level * 2);
  const b = randInt(rand, 6, 10 + level * 3);
  if (index % 2 === 0) {
    const g = gcd(a, b);
    return makeQuestion(rand, `What is the GCF of ${a} and ${b}?`, g, nearby(g, 1).concat([String(a)]), `The greatest common factor of ${a} and ${b} is ${g}.`);
  }
  const l = lcm(a, b);
  return makeQuestion(rand, `What is the LCM of ${a} and ${b}?`, l, nearby(l, a).concat([String(a * b)]), `The least common multiple of ${a} and ${b} is ${l}.`);
}

function pemdasQuestion(rand, level, index) {
  const a = randInt(rand, 2, 6 + level);
  const b = randInt(rand, 2, 5 + level);
  const c = randInt(rand, 2, 4 + level);
  if (index % 3 === 0) {
    const value = a + b * c;
    return makeQuestion(rand, `What is ${a} + ${b} × ${c}?`, value, nearby(value, 2).concat([String((a + b) * c)]), `Multiply first: ${b} × ${c} = ${b * c}, then add ${a}.`);
  }
  if (index % 3 === 1) {
    const value = (a + b) * c;
    return makeQuestion(rand, `What is (${a} + ${b}) × ${c}?`, value, nearby(value, 2).concat([String(a + b * c)]), `Parentheses first: ${a + b} × ${c} = ${value}.`);
  }
  const value = a * b - c;
  return makeQuestion(rand, `What is ${a} × ${b} − ${c}?`, value, nearby(value, 2), `Multiply first: ${a * b} − ${c} = ${value}.`);
}

function negativeQuestion(rand, level, index) {
  const a = randInt(rand, -8 - level, -1);
  const b = randInt(rand, 1, 8 + level);
  if (index % 3 === 0) {
    return makeQuestion(rand, `What is ${a} + ${b}?`, a + b, nearby(a + b, 1), `${a} + ${b} = ${a + b}.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `Which number is farther left on the number line: ${a} or ${b}?`, a, [b, 0, Math.abs(a)], `${a} is less than ${b}, so it sits farther left.`);
  }
  return makeQuestion(rand, `What is ${b} − (${a})?`, b - a, nearby(b - a, 1), `Subtracting a negative is adding: ${b} − (${a}) = ${b - a}.`);
}

function squareRootQuestion(rand, level, index) {
  const n = 2 + (level - 1) * 7 + index;
  const square = n * n;
  if (index % 2 === 0) {
    return makeQuestion(rand, `What is ${n}²?`, square, nearby(square, n), `${n} × ${n} = ${square}.`);
  }
  return makeQuestion(rand, `What is √${square}?`, n, nearby(n, 1), `${n} × ${n} = ${square}, so √${square} = ${n}.`);
}

function cubeQuestion(rand, level, index) {
  const n = 2 + (level - 1) * 7 + index;
  const cube = n ** 3;
  if (index % 2 === 0) {
    return makeQuestion(rand, `What is ${n}³?`, cube, nearby(cube, n), `${n} × ${n} × ${n} = ${cube}.`);
  }
  return makeQuestion(rand, `What is the cube root of ${cube}?`, n, nearby(n, 1), `${n}³ = ${cube}.`);
}

function scientificQuestion(rand, level, index) {
  const coeff = randInt(rand, 2, 9);
  const exp = randInt(rand, 2, 3 + level);
  const value = coeff * 10 ** exp;
  if (index % 2 === 0) {
    return makeQuestion(rand, `Write ${value} in scientific notation.`, `${coeff} × 10^${exp}`, [`${coeff} × 10^${exp - 1}`, `${value} × 10^${exp}`, `${coeff} × 10`], `${value} = ${coeff} × 10^${exp}.`);
  }
  return makeQuestion(rand, `What is ${coeff} × 10^${exp} in standard form?`, value, nearby(value, 10 ** (exp - 1)), `${coeff} × 10^${exp} = ${value}.`);
}

function absoluteQuestion(rand, level, index) {
  const n = randInt(rand, -12 - level, 12 + level) || -4;
  if (index % 2 === 0) {
    return makeQuestion(rand, `What is |${n}|?`, Math.abs(n), nearby(Math.abs(n), 1).concat([String(n)]), `Absolute value is distance from zero, so |${n}| = ${Math.abs(n)}.`);
  }
  const a = randInt(rand, -6, 6);
  const b = randInt(rand, -6, 6);
  const dist = Math.abs(a - b);
  return makeQuestion(rand, `What is the distance between ${a} and ${b} on the number line?`, dist, nearby(dist, 1), `|${a} − ${b}| = ${dist}.`);
}

function sequenceQuestion(rand, level, index) {
  if (index % 3 === 0) {
    const start = 2 + (level - 1) * 7 + index;
    const step = 2 + (index % (2 + level));
    const next = start + step * 3;
    return makeQuestion(rand, `What comes next: ${start}, ${start + step}, ${start + step * 2}, …?`, next, nearby(next, step), `The sequence adds ${step} each time.`);
  }
  if (index % 3 === 1) {
    const start = 2 + (level - 1) * 7 + index;
    const next = start * 8;
    return makeQuestion(rand, `What comes next: ${start}, ${start * 2}, ${start * 4}, …?`, next, nearby(next, start), `Each term doubles.`);
  }
  const n = 3 + (level - 1) * 7 + index;
  return makeQuestion(rand, `The rule is “multiply by 2, then add 1.” If the term is ${n}, what is the next term?`, n * 2 + 1, nearby(n * 2 + 1, 1), `${n} × 2 + 1 = ${n * 2 + 1}.`);
}

function logicQuestion(rand, level, index) {
  const banks = [
    ['If all glims are trows and no trows are flinks, can a glim be a flink?', 'No', ['Yes', 'Only on Tuesdays', 'Always'], 'A glim is a trow, and no trow is a flink.'],
    ['A statement and its negation cannot both be true. What is this called?', 'Law of non-contradiction', ['Commutative law', 'Pythagorean theorem', 'Mean'], 'A claim and its opposite cannot both hold.'],
    ['If it rains, the match is cancelled. The match was not cancelled. What follows?', 'It did not rain', ['It rained', 'The match was delayed', 'Nothing'], 'This is the contrapositive of the original if-then.'],
    ['All squares are rectangles. This shape is a square. What else is it?', 'A rectangle', ['A circle', 'Not a rectangle', 'A triangle'], 'Every square is a rectangle.'],
    ['If A implies B and B is false, what can you say about A?', 'A is false', ['A is true', 'A is unknown', 'B is true'], 'If the result is false, the condition cannot be true.'],
    ['Which word makes “If P, then Q” false?', 'P true and Q false', ['P false and Q false', 'P true and Q true', 'P false and Q true'], 'An implication fails only when the hypothesis is true and the conclusion is false.'],
    ['Three boxes: one has two gold, one two silver, one mixed. Labels are all wrong. You pick a gold from the mixed-looking box. What is that box?', 'Two gold', ['Two silver', 'Mixed', 'Empty'], 'The mixed label is wrong, so a gold draw means the box is two gold.'],
  ];
  const extra = [
    ['If some A are B and all B are C, what must be true?', 'Some A are C', ['All A are C', 'No A are C', 'All C are A'], 'The A that are B must also be C.'],
    ['A number is even if it is divisible by 2. 14 is even. What rule was used?', 'Definition', ['Guessing', 'Rounding', 'Estimation'], 'The definition of even applies directly.'],
    ['Either the red cup or the blue cup has the prize. The red cup is empty. Where is the prize?', 'Blue cup', ['Red cup', 'Neither', 'Both'], 'One of the two cups has it, and red does not.'],
    ['If n is odd, n+1 is even. n = 9. What is n+1?', 'Even', ['Odd', 'Prime only', 'Negative'], '9 is odd, so 10 is even.'],
    ['“All cats are mammals” is true. Which is the converse?', 'All mammals are cats', ['No cats are mammals', 'Some mammals are cats', 'All cats are animals'], 'The converse swaps the two parts.'],
    ['A valid argument can have a false conclusion only if…', 'A premise is false', ['The logic is perfect', 'Every premise is true', 'It is a tautology'], 'True premises and valid logic force a true conclusion.'],
    ['If P or Q is true and P is false, what is Q?', 'True', ['False', 'Unknown', 'Both'], 'If the combined statement is true and P is false, Q must be true.'],
    ['If every mammal is warm-blooded and a whale is a mammal, a whale is…', 'Warm-blooded', ['Cold-blooded', 'Not a mammal', 'A fish'], 'The general rule applies to the whale.'],
    ['Which is a counterexample to “all primes are odd”?', '2', ['3', '5', '7'], '2 is prime and even.'],
    ['If two statements cannot both be false and one is false, the other is…', 'True', ['False', 'Unknown', 'Both false'], 'At least one must hold.'],
    ['“Some birds cannot fly” means…', 'At least one bird cannot fly', ['No birds can fly', 'All birds can fly', 'Most birds are mammals'], 'Some means at least one.'],
    ['If A is sufficient for B, and A is true, then B is…', 'True', ['False', 'Unknown', 'Irrelevant'], 'A sufficient condition guarantees the result.'],
    ['A necessary condition must be true for the result to happen. Oxygen is necessary for ordinary fire. If there is fire, oxygen is…', 'Present', ['Absent', 'Optional', 'Unrelated'], 'Without the necessary condition, the result cannot occur.'],
    ['Which argument form is valid: if P then Q; P; therefore…', 'Q', ['Not Q', 'Not P', 'P and not Q'], 'Modus ponens.'],
  ];
  return fromBank(rand, [...banks, ...extra], level, index);
}

function setQuestion(rand, level, index) {
  const sets = [
    ['A = {1, 2, 3}, B = {3, 4}. What is A ∪ B?', '{1, 2, 3, 4}', ['{3}', '{1, 2}', '{4}'], 'Union keeps every element that is in A or B.'],
    ['A = {1, 2, 3}, B = {3, 4}. What is A ∩ B?', '{3}', ['{1, 2, 3, 4}', '{4}', '{1, 2}'], 'Intersection keeps shared elements.'],
    ['Is {1, 2} a subset of {1, 2, 3}?', 'Yes', ['No', 'Only if ordered', 'Never'], 'Every element of {1, 2} is in {1, 2, 3}.'],
    ['What is the empty set’s cardinality?', '0', ['1', 'Undefined', 'Infinite'], 'The empty set has no elements.'],
    ['A = {2, 4, 6}. How many elements are in A?', '3', ['2', '4', '6'], 'The set has three members.'],
    ['Which set equals {1, 2, 2, 3}?', '{1, 2, 3}', ['{1, 2, 2, 3, 3}', '{2, 3}', '{1}'], 'Sets do not keep duplicate elements.'],
    ['If A ⊆ B and B ⊆ A, what is true?', 'A = B', ['A is empty', 'B is empty', 'A ∩ B is empty'], 'Each set contains the other, so they are equal.'],
    ['A = {a, b}, B = {b, c}. What is A − B?', '{a}', ['{b}', '{c}', '{a, b, c}'], 'Difference keeps elements in A that are not in B.'],
    ['The universal set is {1, 2, 3, 4} and A = {1, 2}. What is A complement?', '{3, 4}', ['{1, 2}', '{1, 2, 3, 4}', '{ }'], 'The complement is everything in the universe that is not in A.'],
    ['How many subsets does {x, y} have?', '4', ['2', '3', '1'], 'The subsets are {}, {x}, {y}, and {x, y}.'],
    ['Is 5 an element of {2, 4, 6}?', 'No', ['Yes', 'Sometimes', 'Only if even'], '5 is not listed in the set.'],
    ['A ∩ A equals what?', 'A', ['Empty set', 'Universal set', 'A complement'], 'Intersecting a set with itself returns the same set.'],
    ['A ∪ empty set equals what?', 'A', ['Empty set', 'Universal set', 'A complement'], 'Union with empty changes nothing.'],
    ['If A and B are disjoint, what is A ∩ B?', 'Empty set', ['A', 'B', 'A ∪ B'], 'Disjoint sets share no elements.'],
    ['Which symbol means “is an element of”?', '∈', ['∪', '∩', '⊆'], '∈ means membership.'],
    ['{1, 2} × {a} has how many ordered pairs?', '2', ['1', '3', '4'], 'The pairs are (1, a) and (2, a).'],
    ['Is the set of even numbers closed under addition?', 'Yes', ['No', 'Only for odds', 'Only for primes'], 'Even plus even is even.'],
    ['A = {1, 2, 3, 4}, B = {2, 4, 6}. What is A ∩ B?', '{2, 4}', ['{1, 3}', '{6}', '{1, 2, 3, 4, 6}'], 'Shared values are 2 and 4.'],
    ['What is the power set of a 3-element set’s size?', '8', ['3', '6', '9'], 'A set with n elements has 2^n subsets.'],
    ['If |A| = 5 and |B| = 3 and |A ∩ B| = 2, what is |A ∪ B|?', '6', ['8', '5', '3'], '|A ∪ B| = |A| + |B| − |A ∩ B| = 6.'],
    ['Which collection is not a set of unique values as written?', '{1, 1, 2}', ['{1, 2}', '{ }', '{a}'], 'A set cannot list the same element twice as distinct members.'],
  ];
  return fromBank(rand, sets, level, index);
}

function vennQuestion(rand, level, index) {
  const onlyA = 2 + index;
  const onlyB = 2 + level + (index % 3);
  const both = 1 + (index % 3);
  if (index % 3 === 0) {
    return makeQuestion(rand, `A Venn diagram shows ${onlyA} only in A, ${onlyB} only in B, and ${both} in both. How many are in A?`, onlyA + both, nearby(onlyA + both, 1), `A includes the ${onlyA} only-A items plus the ${both} shared items.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `A Venn diagram shows ${onlyA} only in A, ${onlyB} only in B, and ${both} in both. How many are in A or B?`, onlyA + onlyB + both, nearby(onlyA + onlyB + both, 1), `Add the three regions: ${onlyA + onlyB + both}.`);
  }
  return makeQuestion(rand, `A Venn diagram for sets of size ${onlyA + both} and ${onlyB + both} shows ${both} items in the overlap of A and B. What does the overlap represent?`, 'A ∩ B', ['A ∪ B', 'A only', 'Neither'], 'The overlap is the intersection.');
}

function unitQuestion(rand, level, index) {
  const rows = [
    [2, 'km', 'm', 2000, '1 km = 1000 m'],
    [3, 'm', 'cm', 300, '1 m = 100 cm'],
    [4, 'kg', 'g', 4000, '1 kg = 1000 g'],
    [5, 'L', 'mL', 5000, '1 L = 1000 mL'],
    [2, 'hours', 'minutes', 120, '1 hour = 60 minutes'],
    [6, 'cm', 'mm', 60, '1 cm = 10 mm'],
    [3, 'm', 'mm', 3000, '1 m = 1000 mm'],
  ];
  const [amount, from, to, factorBase, note] = rows[((level - 1) * 7 + index) % rows.length];
  const shown = 2 + (level - 1) * 7 + index;
  const answer = shown * (factorBase / amount);
  return makeQuestion(rand, `Convert ${shown} ${from} to ${to}.`, answer, nearby(answer, answer / shown || 10), `${note}, so ${shown} ${from} = ${answer} ${to}.`);
}

function perimeterAreaQuestion(rand, level, index) {
  const l = randInt(rand, 3, 6 + level);
  const w = randInt(rand, 2, 5 + level);
  if (index % 2 === 0) {
    return makeQuestion(rand, `A rectangle is ${l} by ${w}. What is its perimeter?`, 2 * (l + w), nearby(2 * (l + w), 2), `Perimeter = 2(l + w) = ${2 * (l + w)}.`);
  }
  return makeQuestion(rand, `A rectangle is ${l} by ${w}. What is its area?`, l * w, nearby(l * w, 2), `Area = l × w = ${l * w}.`);
}

function surfaceQuestion(rand, level, index) {
  const s = 2 + (level - 1) * 7 + index;
  if (index % 2 === 0) {
    return makeQuestion(rand, `A cube has edge ${s}. What is its surface area?`, 6 * s * s, nearby(6 * s * s, s), `A cube has 6 faces of area ${s * s}, so surface area is ${6 * s * s}.`);
  }
  const l = s + 1;
  const w = s;
  const h = 2;
  const area = 2 * (l * w + l * h + w * h);
  return makeQuestion(rand, `A rectangular prism is ${l} by ${w} by ${h}. What is its surface area?`, area, nearby(area, 2), `Surface area = 2(lw + lh + wh) = ${area}.`);
}

function volumeQuestion(rand, level, index) {
  const s = 2 + (level - 1) * 4 + index;
  if (index % 3 === 0) {
    return makeQuestion(rand, `A cube has edge ${s}. What is its volume?`, s ** 3, nearby(s ** 3, s), `Volume = s³ = ${s ** 3}.`);
  }
  if (index % 3 === 1) {
    const l = s + 2;
    const w = s;
    const h = 3;
    return makeQuestion(rand, `A prism is ${l} by ${w} by ${h}. What is its volume?`, l * w * h, nearby(l * w * h, 3), `Volume = lwh = ${l * w * h}.`);
  }
  const r = 2;
  const h = 3 + (level - 1) * 7 + index;
  const volume = Math.round(Math.PI * r * r * h);
  return makeQuestion(rand, `A cylinder has radius 2 and height ${h}. Using π ≈ 3.14, what is the volume to the nearest whole number?`, volume, nearby(volume, 3), `V = πr²h ≈ 3.14 × 4 × ${h} = ${volume}.`);
}

function angleQuestion(rand, level, index) {
  const banks = [
    ['An angle of 90° is called what?', 'Right', ['Acute', 'Obtuse', 'Straight'], 'A right angle measures 90°.'],
    ['An angle less than 90° is called what?', 'Acute', ['Right', 'Obtuse', 'Reflex'], 'Acute angles are smaller than 90°.'],
    ['An angle greater than 90° and less than 180° is called what?', 'Obtuse', ['Acute', 'Right', 'Straight'], 'Obtuse angles sit between 90° and 180°.'],
    ['A straight angle measures how many degrees?', '180', ['90', '360', '45'], 'A straight line is 180°.'],
    ['Complementary angles add to how many degrees?', '90', ['180', '360', '45'], 'Complementary angles sum to 90°.'],
    ['Supplementary angles add to how many degrees?', '180', ['90', '360', '270'], 'Supplementary angles sum to 180°.'],
    ['Two angles that form a straight line are…', 'Supplementary', ['Complementary', 'Vertical only', 'Acute'], 'Adjacent angles on a straight line sum to 180°.'],
    ['Vertical angles are…', 'Equal', ['Supplementary always', 'Complementary', 'Always 90°'], 'Vertical angles formed by intersecting lines are equal.'],
    ['The sum of angles in a triangle is…', '180°', ['90°', '360°', '270°'], 'Triangle angles always add to 180°.'],
    ['If two angles of a triangle are 40° and 60°, what is the third?', '80°', ['100°', '90°', '70°'], '180 − 40 − 60 = 80.'],
    ['An angle of 360° is a…', 'Full turn', ['Right angle', 'Straight angle', 'Acute angle'], 'One full rotation is 360°.'],
    ['Adjacent angles share a…', 'Ray', ['Circle', 'Hypotenuse', 'Radius only'], 'Adjacent angles share a vertex and a ray.'],
    ['If one complementary angle is 35°, what is the other?', '55°', ['65°', '145°', '35°'], '90 − 35 = 55.'],
    ['If one supplementary angle is 110°, what is the other?', '70°', ['80°', '110°', '250°'], '180 − 110 = 70.'],
    ['A reflex angle is greater than…', '180°', ['90°', '45°', '360°'], 'Reflex angles are between 180° and 360°.'],
    ['Corresponding angles formed by a transversal of parallel lines are…', 'Equal', ['Always 90°', 'Supplementary only', 'Unequal'], 'Corresponding angles are equal when lines are parallel.'],
    ['Alternate interior angles are equal when lines are…', 'Parallel', ['Perpendicular only', 'Skew', 'Curved'], 'The parallel-line theorem gives equal alternate interior angles.'],
    ['The exterior angle of a triangle equals…', 'The sum of the remote interior angles', ['90° always', 'The adjacent interior angle', '360°'], 'Exterior angle theorem.'],
    ['How many degrees are in a right angle plus a straight angle?', '270', ['180', '360', '90'], '90 + 180 = 270.'],
    ['If a triangle has a 90° angle, what kind of triangle is it?', 'Right', ['Acute', 'Obtuse', 'Equilateral only'], 'A right triangle has one right angle.'],
    ['Two adjacent angles that form a right angle are…', 'Complementary', ['Supplementary', 'Vertical', 'Reflex'], 'They add to 90°.'],
  ];
  return fromBank(rand, banks, level, index);
}

function symmetryQuestion(rand, level, index) {
  const banks = [
    ['How many lines of symmetry does a square have?', '4', ['1', '2', '0'], 'A square has 4 lines of symmetry.'],
    ['How many lines of symmetry does a circle have?', 'Infinite', ['1', '2', '4'], 'Any diameter is a line of symmetry.'],
    ['A letter H has how many lines of reflection symmetry?', '2', ['0', '1', '4'], 'H is symmetric vertically and horizontally.'],
    ['Rotational symmetry of order 4 means the shape matches itself after a turn of…', '90°', ['45°', '180°', '30°'], '360° / 4 = 90°.'],
    ['Does a scalene triangle have reflection symmetry?', 'No', ['Yes', 'Only horizontally', 'Only after 90°'], 'All sides different means no line of symmetry.'],
    ['A rectangle that is not a square has how many lines of symmetry?', '2', ['4', '1', '0'], 'The midlines of the sides are the two lines.'],
    ['An equilateral triangle has rotational symmetry of order…', '3', ['2', '4', '1'], 'It matches every 120°.'],
    ['Reflection symmetry is also called…', 'Mirror symmetry', ['Translational only', 'Scaling', 'Shearing'], 'A reflection flips the shape across a line.'],
    ['A regular pentagon has how many lines of symmetry?', '5', ['4', '6', '1'], 'One line through each vertex and opposite side.'],
    ['If a shape looks the same after a half-turn, it has rotational symmetry of order…', '2', ['1', '4', '3'], 'A 180° match is order 2.'],
    ['The letter O has rotational symmetry of order…', 'Infinite or any', ['1 only', '2 only', 'None'], 'A circle-like O matches after any turn.'],
    ['Is a parallelogram always reflection-symmetric?', 'No', ['Yes', 'Only if it is a square', 'Only vertically'], 'A general parallelogram has rotational but not reflection symmetry.'],
    ['A line of symmetry divides a shape into…', 'Two matching halves', ['Three parts', 'Unequal pieces', 'A circle'], 'Each half is the mirror of the other.'],
    ['How many lines of symmetry does the letter A have in standard block form?', '1', ['0', '2', '4'], 'A vertical line down the middle.'],
    ['Rotational symmetry of order 1 means…', 'Only a full turn matches', ['Any turn matches', 'A half-turn matches', 'A quarter-turn matches'], 'Order 1 is the trivial full rotation.'],
    ['A rhombus that is not a square typically has how many lines of symmetry?', '2', ['4', '0', '1'], 'The diagonals are lines of symmetry.'],
    ['Which transformation keeps a shape’s symmetry line in place if the line is the mirror?', 'Reflection', ['Translation', 'Dilation only', 'A random turn'], 'Reflection across the symmetry line maps the shape to itself.'],
    ['A regular hexagon has rotational symmetry of order…', '6', ['3', '4', '2'], 'It matches every 60°.'],
    ['Does the letter F have reflection symmetry?', 'No', ['Yes', 'Horizontal only', 'Vertical only'], 'F has no mirror line.'],
    ['If a figure has 6 lines of symmetry, it is likely a regular…', 'Hexagon', ['Triangle', 'Rectangle', 'Trapezoid'], 'A regular n-gon has n lines of symmetry.'],
    ['Point symmetry is the same as rotational symmetry of order…', '2', ['1', '3', '4'], 'A 180° turn is point symmetry.'],
  ];
  return fromBank(rand, banks, level, index);
}

function transformQuestion(rand, level, index) {
  const x = 1 + (level - 1) * 7 + index;
  const y = 1 + (level - 1) * 7 + index;
  if (index % 3 === 0) {
    return makeQuestion(rand, `Translate (${x}, ${y}) by 2 right and 1 up. What is the image?`, `(${x + 2}, ${y + 1})`, [`(${x}, ${y})`, `(${x + 1}, ${y + 2})`, `(${x - 2}, ${y})`], 'Add 2 to x and 1 to y.');
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `Reflect (${x}, ${y}) across the y-axis. What is the image?`, `(${-x}, ${y})`, [`(${x}, ${-y})`, `(${-x}, ${-y})`, `(${y}, ${x})`], 'Reflection across the y-axis changes the sign of x.');
  }
  return makeQuestion(rand, `Rotate (${x}, 0) by 90° counterclockwise about the origin. What is the image?`, `(0, ${x})`, [`(0, ${-x})`, `(${-x}, 0)`, `(${x}, ${x})`], 'A 90° counterclockwise rotation sends (x, 0) to (0, x).');
}

function congruenceQuestion(rand, level, index) {
  const banks = [
    ['Congruent figures have the same…', 'Size and shape', ['Color only', 'Position only', 'Area only'], 'Congruence means identical size and shape.'],
    ['If two triangles have three equal sides, they are congruent by…', 'SSS', ['AAA', 'SSA always', 'AA'], 'Three equal sides determine congruence.'],
    ['SAS congruence uses…', 'Two sides and the included angle', ['Three angles', 'Two angles and a non-included side', 'One side only'], 'The angle must be between the two sides.'],
    ['ASA congruence uses…', 'Two angles and the included side', ['Three sides', 'Two sides only', 'One angle'], 'The side must sit between the two angles.'],
    ['AAS congruence is also called…', 'Angle-angle-side', ['Side-side-side', 'Angle-angle-angle', 'Hypotenuse only'], 'Two angles and a non-included side.'],
    ['HL congruence applies to…', 'Right triangles', ['Any obtuse triangle', 'Circles', 'Trapezoids only'], 'Hypotenuse-leg is a right-triangle test.'],
    ['Are all squares with side 4 congruent?', 'Yes', ['No', 'Only if rotated', 'Only if colored the same'], 'Same side length means same size and shape.'],
    ['Congruent polygons have corresponding angles that are…', 'Equal', ['Supplementary', 'Complementary', 'Unrelated'], 'Corresponding parts of congruent figures match.'],
    ['If two figures are congruent, their areas are…', 'Equal', ['Always different', 'Doubled', 'Unrelated'], 'Same size and shape means same area.'],
    ['CPCTC means corresponding parts of congruent triangles are…', 'Congruent', ['Parallel', 'Similar only', 'Unequal'], 'Once triangles are congruent, matching parts match.'],
    ['AAA is enough to prove congruence?', 'No', ['Yes', 'Only for squares', 'Only for circles'], 'AAA proves similarity, not congruence.'],
    ['Two circles with the same radius are…', 'Congruent', ['Only similar', 'Never congruent', 'Always concentric'], 'Equal radii make congruent circles.'],
    ['A reflection of a triangle produces a triangle that is…', 'Congruent', ['Larger', 'Smaller', 'Not a triangle'], 'Reflections preserve size and shape.'],
    ['If AB = DE, BC = EF, and AC = DF, the triangles are congruent by…', 'SSS', ['ASA', 'AAA', 'HL'], 'All three sides match.'],
    ['Included side means the side…', 'Between two angles', ['Opposite the largest angle', 'Outside the triangle', 'On a circle'], 'The included side connects the two given angles.'],
    ['Can congruent figures be flipped?', 'Yes', ['No', 'Only squares', 'Only circles'], 'Orientation can reverse; size and shape still match.'],
    ['If two triangles are congruent, corresponding sides are…', 'Equal', ['Proportional only', 'Perpendicular', 'Parallel always'], 'Congruence gives equal corresponding sides.'],
    ['SSA is a reliable congruence test?', 'No', ['Yes', 'Always for acute triangles', 'Always for obtuse'], 'SSA can be ambiguous.'],
    ['Two rectangles 3 by 5 and 5 by 3 are…', 'Congruent', ['Only similar', 'Not similar', 'Different areas'], 'They have the same side lengths.'],
    ['A glide reflection of a figure is…', 'Congruent to the original', ['Larger', 'A different shape', 'Always a circle'], 'Isometries preserve congruence.'],
    ['If corresponding angles and sides match, the figures are…', 'Congruent', ['Only similar if scaled', 'Always dilated', 'Unrelated'], 'Matching corresponding parts is congruence.'],
  ];
  return fromBank(rand, banks, level, index);
}

function similarityQuestion(rand, level, index) {
  const k = 2 + (level % 3);
  const side = 3 + (level - 1) * 7 + index;
  if (index % 2 === 0) {
    return makeQuestion(rand, `Two similar triangles have scale factor ${k}. A side of ${side} corresponds to what length?`, side * k, nearby(side * k, 1), `Multiply by the scale factor: ${side} × ${k} = ${side * k}.`);
  }
  return makeQuestion(rand, `Similar figures with a side of ${side} have corresponding angles that are…`, 'Equal', ['Always 90°', 'Supplementary', 'Unrelated'], 'Similarity keeps shape, so corresponding angles match.');
}

function fractionSubjectQuestion(rand, level, index) {
  const den = pick(rand, [2, 3, 4, 5, 6, 8]);
  const num = randInt(rand, 1, den - 1);
  if (index % 3 === 0) {
    return makeQuestion(rand, `Which fraction equals ${num}/${den}?`, `${num * 2}/${den * 2}`, [`${num}/${den + 1}`, `${num + 1}/${den}`, `${den}/${num}`], `Multiply numerator and denominator by 2.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `What is ${num}/${den} + ${den - num}/${den}?`, '1', [`${num}/${den}`, `${den}/${num}`, '2'], 'The numerators add to the denominator.');
  }
  const whole = randInt(rand, 1, 3);
  return makeQuestion(rand, `Write ${whole} ${num}/${den} as an improper fraction.`, `${whole * den + num}/${den}`, [`${whole + num}/${den}`, `${whole * num}/${den}`, `${num}/${whole * den}`], `${whole} × ${den} + ${num} = ${whole * den + num}.`);
}

function geometrySubjectQuestion(rand, level, index) {
  return angleQuestion(rand, level, index);
}

function trigSubjectQuestion(rand, level, index) {
  const banks = [
    ['What is sin(0°)?', '0', ['1', '1/2', '√2'], 'Sine of 0° is 0.'],
    ['What is cos(0°)?', '1', ['0', '1/2', '−1'], 'Cosine of 0° is 1.'],
    ['What is sin(90°)?', '1', ['0', '1/2', '√3/2'], 'Sine of 90° is 1.'],
    ['What is cos(90°)?', '0', ['1', '−1', '1/2'], 'Cosine of 90° is 0.'],
    ['What is tan(45°)?', '1', ['0', '√3', '1/2'], 'Tangent of 45° is 1.'],
    ['In a right triangle, sine is opposite over…', 'Hypotenuse', ['Adjacent', 'Opposite', 'Base'], 'SOH: sine = opposite/hypotenuse.'],
    ['Cosine is adjacent over…', 'Hypotenuse', ['Opposite', 'Adjacent', 'Leg'], 'CAH: cosine = adjacent/hypotenuse.'],
    ['Tangent is opposite over…', 'Adjacent', ['Hypotenuse', 'Opposite', 'Base'], 'TOA: tangent = opposite/adjacent.'],
    ['What is sin(30°)?', '1/2', ['√3/2', '1', '0'], 'Sine of 30° is 1/2.'],
    ['What is cos(60°)?', '1/2', ['√3/2', '1', '0'], 'Cosine of 60° is 1/2.'],
    ['What is the reciprocal of sine?', 'Cosecant', ['Secant', 'Cotangent', 'Tangent'], 'csc = 1/sin.'],
    ['What is the reciprocal of cosine?', 'Secant', ['Cosecant', 'Cotangent', 'Sine'], 'sec = 1/cos.'],
    ['A full turn is how many radians?', '2π', ['π', 'π/2', '1'], '360° = 2π radians.'],
    ['180° equals how many radians?', 'π', ['2π', 'π/2', 'π/4'], 'A straight angle is π radians.'],
    ['What is tan(0°)?', '0', ['1', 'Undefined', '√3'], 'tan 0° = 0/1 = 0.'],
    ['Where is tan(90°) ?', 'Undefined', ['0', '1', '−1'], 'Cosine is 0 at 90°, so tangent is undefined.'],
    ['The Pythagorean identity is sin²θ + cos²θ = ?', '1', ['0', 'tan θ', '2'], 'This identity holds for every angle.'],
    ['If sin θ = 3/5 in a right triangle, and the hypotenuse is 5, what is the opposite side?', '3', ['4', '5', '8'], 'Opposite = 3 when hypotenuse is 5.'],
    ['What is cos(180°)?', '−1', ['1', '0', '1/2'], 'Cosine of 180° is −1.'],
    ['What is sin(180°)?', '0', ['1', '−1', '1/2'], 'Sine of 180° is 0.'],
    ['The period of sine is…', '360° or 2π', ['90°', '180°', '45°'], 'Sine repeats every full turn.'],
  ];
  return fromBank(rand, banks, level, index);
}

function probabilitySubjectQuestion(rand, level, index) {
  const red = 1 + (index % 4);
  const blue = 2 + level + (index % 3);
  const total = red + blue;
  if (index % 3 === 0) {
    return makeQuestion(rand, `A bag has ${red} red and ${blue} blue marbles. Probability of red?`, `${red}/${total}`, [`${blue}/${total}`, `${red}/${blue}`, `${total}/${red}`], `${red} red out of ${total}.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `Fair coin trial ${(level - 1) * 7 + index + 1}: probability of heads on one flip?`, '1/2', ['1', '0', '1/4'], 'Two equally likely faces.');
  }
  const face = 1 + (((level - 1) * 7 + index) % 6);
  return makeQuestion(rand, `Fair die roll ${(level - 1) * 7 + index + 1}: probability of a ${face}?`, '1/6', ['1/4', '1/2', `${face}/6`], 'One favorable face out of six.');
}

function advancedAlgebraQuestion(rand, level, index) {
  const a = 2 + (level - 1) * 7 + index;
  if (index % 3 === 0) {
    return makeQuestion(rand, `Simplify (${a}x)/${a}.`, 'x', [`${a}x`, `${a}`, '1'], `Divide numerator and denominator by ${a}.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `Solve (x + ${a})/${a} = 2.`, a, nearby(a, 1), `x + ${a} = ${2 * a}, so x = ${a}.`);
  }
  return makeQuestion(rand, `Which identity is true for a = ${a}?`, `(${a} + b)² = ${a * a} + ${2 * a}b + b²`, [`(${a} + b)² = ${a * a} + b²`, `(${a} + b)² = ${a * a} − b²`, `(${a} − b)² = ${a * a} + b²`], 'The square of a binomial expands with the middle term 2ab.');
}

function complexSubjectQuestion(rand, level, index) {
  const a = 1 + (level - 1) * 7 + index;
  const b = 1 + index;
  if (index % 3 === 0) {
    return makeQuestion(rand, `What is i² + ${a} − ${a}?`, '−1', ['1', 'i', '0'], 'By definition i² = −1.');
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `What is (${a} + ${b}i) + (2 + i)?`, `${a + 2} + ${b + 1}i`, [`${a} + ${b}i`, `${a + 2} + ${b}i`, `${a} + ${b + 1}i`], 'Add real and imaginary parts separately.');
  }
  return makeQuestion(rand, `What is the conjugate of ${a} + ${b}i?`, `${a} − ${b}i`, [`${a} + ${b}i`, `${-a} + ${b}i`, `${b} + ${a}i`], 'The conjugate flips the sign of the imaginary part.');
}

function conicQuestion(rand, level, index) {
  const banks = [
    ['x² + y² = 9 is a…', 'Circle', ['Parabola', 'Ellipse only if stretched', 'Hyperbola'], 'Equal squared terms and a positive radius give a circle.'],
    ['The graph of y = x² is a…', 'Parabola', ['Circle', 'Hyperbola', 'Line'], 'A quadratic in one variable graphs as a parabola.'],
    ['x²/9 + y²/4 = 1 is an…', 'Ellipse', ['Circle', 'Parabola', 'Hyperbola'], 'Two positive squared terms with different denominators make an ellipse.'],
    ['x²/9 − y²/4 = 1 is a…', 'Hyperbola', ['Ellipse', 'Circle', 'Parabola'], 'A difference of squared terms is a hyperbola.'],
    ['The center of (x − 2)² + (y + 1)² = 16 is…', '(2, −1)', ['(−2, 1)', '(2, 1)', '(−2, −1)'], 'The form (x − h)² + (y − k)² gives center (h, k).'],
    ['The radius of x² + y² = 25 is…', '5', ['25', '10', '√5'], 'r² = 25 so r = 5.'],
    ['A parabola has a focus and a…', 'Directrix', ['Asymptote only', 'Center only', 'Vertex that is a focus'], 'Every point is equally far from focus and directrix.'],
    ['The vertex of y = (x − 3)² + 2 is…', '(3, 2)', ['(−3, 2)', '(3, −2)', '(2, 3)'], 'Vertex form y = (x − h)² + k.'],
    ['For an ellipse, the longer axis is the…', 'Major axis', ['Minor axis', 'Directrix', 'Asymptote'], 'The major axis is the longer one.'],
    ['Hyperbolas have…', 'Two branches', ['One vertex only', 'No asymptotes', 'A single focus'], 'A hyperbola opens in two opposite branches.'],
    ['The standard circle centered at the origin is…', 'x² + y² = r²', ['y = x²', 'x² − y² = 1', 'xy = 1'], 'Distance from origin equals r.'],
    ['If the squared terms have opposite signs, the conic is a…', 'Hyperbola', ['Circle', 'Ellipse', 'Parabola'], 'Opposite signs mean a hyperbola.'],
    ['If only one variable is squared, the conic is a…', 'Parabola', ['Circle', 'Ellipse', 'Hyperbola'], 'One squared variable indicates a parabola.'],
    ['The eccentricity of a circle is…', '0', ['1', 'Greater than 1', 'Infinite'], 'A circle has eccentricity 0.'],
    ['The eccentricity of a parabola is…', '1', ['0', '2', '1/2'], 'Parabolas have eccentricity 1.'],
    ['Foci of an ellipse lie on the…', 'Major axis', ['Minor axis always', 'Directrix only', 'Asymptote'], 'The two foci sit on the major axis.'],
    ['Asymptotes are associated with a…', 'Hyperbola', ['Circle', 'Ellipse', 'Parabola'], 'Hyperbola branches approach asymptotes.'],
    ['(x + 4)² + (y − 5)² = 1 has radius…', '1', ['4', '5', '2'], 'r² = 1.'],
    ['y² = 8x opens…', 'Right', ['Left', 'Up', 'Down'], 'x is linear and positive, so it opens right.'],
    ['A circle is a special ellipse with equal…', 'Axes', ['Foci outside', 'Asymptotes', 'Vertices at infinity'], 'When major and minor axes match, the ellipse is a circle.'],
    ['The distance from center to vertex along the major axis is the…', 'Semi-major axis', ['Radius of curvature only', 'Latus rectum', 'Directrix'], 'That length is a.'],
  ];
  return fromBank(rand, banks, level, index);
}

function matrixSubjectQuestion(rand, level, index) {
  const a = 1 + (level - 1) * 7 + index;
  const b = 1 + index;
  if (index % 3 === 0) {
    return makeQuestion(rand, `Top-left of [[${a}, 1], [2, 3]] + [[${b}, 0], [0, 1]]?`, a + b, nearby(a + b, 1), `Add matching entries.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `What is the determinant of [[${a}, 0], [0, ${b}]]?`, a * b, nearby(a * b, 1), `For a diagonal matrix, det = product of diagonal entries.`);
  }
  return makeQuestion(rand, `If I is the 2×2 identity and A has top-left ${a}, what is the top-left of I A?`, a, nearby(a, 1), 'Multiplying by the identity leaves the matrix unchanged.');
}

function vectorSubjectQuestion(rand, level, index) {
  const a = 2 + (level - 1) * 7 + index;
  const b = 1 + index;
  if (index % 3 === 0) {
    return makeQuestion(rand, `What is <${a}, ${b}> + <1, 2>?`, `<${a + 1}, ${b + 2}>`, [`<${a}, ${b}>`, `<${a + 1}, ${b}>`, `<1, 2>`], 'Add components.');
  }
  if (index % 3 === 1) {
    const scale = 1 + (level - 1) * 7 + index;
    return makeQuestion(rand, `What is the magnitude of <${3 * scale}, ${4 * scale}>?`, 5 * scale, nearby(5 * scale, 1), `√(${9 * scale * scale}+${16 * scale * scale}) = ${5 * scale}.`);
  }
  return makeQuestion(rand, `What is 2<${a}, ${b}>?`, `<${2 * a}, ${2 * b}>`, [`<${a}, ${b}>`, `<${a + 2}, ${b + 2}>`, `<${2 * a}, ${b}>`], 'Scalar multiplication multiplies each component.');
}

function seriesSubjectQuestion(rand, level, index) {
  if (index % 2 === 0) {
    const a = 2 + (level - 1) * 7 + index;
    const d = 2 + (level % 3);
    const n = 5;
    const sum = (n / 2) * (2 * a + (n - 1) * d);
    return makeQuestion(rand, `Sum of the first 5 terms of the arithmetic series starting ${a} with difference ${d}?`, sum, nearby(sum, d), `S = n/2 × (2a + (n−1)d) = ${sum}.`);
  }
  const start = 1 + (level - 1) * 7 + index;
  return makeQuestion(rand, `Sum of infinite geometric series ${start} + ${start}/3 + ${start}/9 + …?`, `${(start * 3) / 2}`, [`${start}`, `${start * 2}`, `${start * 3}`], `S = a/(1−r) = ${start}/(1−1/3).`);
}

function permutationQuestion(rand, level, index) {
  const serial = (level - 1) * 7 + index + 1;
  if (index % 2 === 0) {
    const people = 6 + serial;
    const value = people * (people - 1) * (people - 2);
    return makeQuestion(rand, `How many ways can 3 ordered officers be chosen from ${people} people?`, value, nearby(value, people), `P(${people},3) = ${value}.`);
  }
  const letters = 5 + serial;
  return makeQuestion(rand, `How many 2-letter arrangements can be made from ${letters} letters with no repeats?`, letters * (letters - 1), nearby(letters * (letters - 1), 2), `P(${letters},2) = ${letters}×${letters - 1}.`);
}

function factorial(n) {
  let v = 1;
  for (let i = 2; i <= n; i += 1) v *= i;
  return v;
}

function combinationSubjectQuestion(rand, level, index) {
  const n = 5 + (level - 1) * 7 + index;
  const value = (n * (n - 1)) / 2;
  if (index % 2 === 0) {
    return makeQuestion(rand, `How many ways can you choose 2 items from ${n}?`, value, nearby(value, 1), `C(${n},2) = ${value}.`);
  }
  return makeQuestion(rand, `When choosing ${n} items, combinations ignore…`, 'Order', ['The items', 'The total', 'The count'], 'Choosing a group does not depend on order.');
}

function binomialQuestion(rand, level, index) {
  const banks = [
    ['The expansion of (x + y)² is…', 'x² + 2xy + y²', ['x² + y²', 'x² − y²', '2x + 2y'], 'Square of a binomial.'],
    ['The coefficient of x in (x + 1)² is…', '2', ['1', '0', '3'], '(x + 1)² = x² + 2x + 1.'],
    ['How many terms are in the expansion of (x + y)^n?', 'n + 1', ['n', '2n', 'n²'], 'Powers run from 0 to n.'],
    ['C(5, 0) equals…', '1', ['0', '5', '10'], 'There is one way to choose nothing.'],
    ['C(5, 1) equals…', '5', ['1', '10', '20'], 'Five ways to choose one item.'],
    ['C(5, 2) equals…', '10', ['5', '20', '25'], '5×4/2 = 10.'],
    ['The leading term of (x + 2)³ is…', 'x³', ['2x³', '8', '6x'], 'The highest power comes from x·x·x.'],
    ['The constant term of (x + 2)³ is…', '8', ['2', '6', '1'], '2³ = 8.'],
    ['Pascal’s triangle row for n = 3 is…', '1 3 3 1', ['1 2 1', '1 4 6 4 1', '1 1'], 'Those are the binomial coefficients.'],
    ['(x − y)² equals…', 'x² − 2xy + y²', ['x² + 2xy + y²', 'x² − y²', 'x² + y²'], 'The middle term is negative.'],
    ['The binomial theorem expands…', '(x + y)^n', ['x^n + y^n only', 'n(x + y)', 'xy'], 'It writes the power as a sum of terms.'],
    ['C(n, k) equals C(n, n − k) because…', 'Choosing k is leaving out n − k', ['n is even', 'k is 0', 'Factorials fail'], 'The two choices describe the same split.'],
    ['In (1 + x)^4, the coefficient of x² is…', '6', ['4', '8', '1'], 'C(4, 2) = 6.'],
    ['The sum of coefficients in (x + y)^n is…', '2^n', ['n', 'n²', '0'], 'Set x = y = 1.'],
    ['(x + y)^0 equals…', '1', ['0', 'x + y', 'xy'], 'Any nonzero expression to the 0 power is 1.'],
    ['The middle term of (x + y)^4 uses coefficient…', '6', ['4', '1', '8'], 'C(4, 2) = 6.'],
    ['C(6, 3) equals…', '20', ['15', '18', '36'], '6×5×4 / 6 = 20.'],
    ['If a term is C(n, k) x^{n−k} y^k, k counts the power of…', 'y', ['x', 'n', 'C'], 'y is raised to k.'],
    ['(2x + 1)² = ?', '4x² + 4x + 1', ['2x² + 1', '4x² + 1', '2x + 1'], 'Square the binomial carefully.'],
    ['The second entry of Pascal row n is…', 'n', ['1', 'n²', '2n'], 'C(n, 1) = n.'],
    ['Binomial coefficients are always…', 'Integers for whole n and k', ['Fractions only', 'Negative', 'Irrational'], 'C(n, k) is an integer when n and k are whole numbers.'],
  ];
  return fromBank(rand, banks, level, index);
}

function numberTheoryQuestion(rand, level, index) {
  const serial = (level - 1) * 7 + index;
  if (index % 3 === 0) {
    const n = 12 + serial;
    return makeQuestion(rand, `Is ${n} divisible by 3?`, n % 3 === 0 ? 'Yes' : 'No', ['Yes', 'No', 'Only if even', 'Maybe'], n % 3 === 0 ? `${n} ÷ 3 = ${n / 3}.` : `${n} is not a multiple of 3.`);
  }
  if (index % 3 === 1) {
    const a = 10 + serial;
    return makeQuestion(rand, `What is ${a} mod 5?`, a % 5, nearby(a % 5, 1).concat(['5']), `${a} = 5×${Math.floor(a / 5)} + ${a % 5}.`);
  }
  const n = 8 + serial;
  return makeQuestion(rand, `Is ${n} prime?`, isPrime(n) ? 'Yes' : 'No', ['Yes', 'No', 'Only if odd', 'Undefined'], isPrime(n) ? `${n} is prime.` : `${n} has a factor besides 1 and itself.`);
}

function inductionQuestion(rand, level, index) {
  const banks = [
    ['Mathematical induction proves a statement for…', 'All natural numbers after a base case', ['Only one number', 'Only even numbers', 'Only primes'], 'Base case plus inductive step covers every later integer.'],
    ['The first step of induction is the…', 'Base case', ['Conclusion', 'Graph', 'Average'], 'You check the starting value.'],
    ['The inductive hypothesis assumes the statement is true for…', 'n = k', ['n = k + 1 already proved', 'n = 0 only', 'No value'], 'You assume it holds at k.'],
    ['The inductive step proves the statement for…', 'n = k + 1', ['n = k − 1 only', 'n = 0', 'Every real number at once'], 'Assume k, prove k+1.'],
    ['If the base case fails, induction…', 'Does not prove the claim', ['Still works', 'Proves the opposite', 'Is unnecessary'], 'The chain never starts.'],
    ['Induction is commonly used for statements about…', 'Positive integers', ['Irrational circles', 'Random strings only', 'Paint colors'], 'The well-ordering of natural numbers supports induction.'],
    ['Strong induction assumes the claim for…', 'All values up to k', ['Only k', 'Only k+1', 'No values'], 'Strong induction uses every earlier case.'],
    ['To prove 1+2+…+n = n(n+1)/2, a base case can be…', 'n = 1', ['n = 100', 'n = −1', 'n = 1/2'], 'The smallest usual starting value is 1.'],
    ['After proving n = 1 and the inductive step, the claim holds for…', 'Every positive integer', ['Only n = 1', 'Only even n', 'Only n = 2'], 'The step carries the truth forward forever.'],
    ['The inductive step must use…', 'The hypothesis that k holds', ['A graph only', 'A calculator only', 'A counterexample'], 'You apply the assumed case to reach the next one.'],
    ['A counterexample shows a universal claim is…', 'False', ['True', 'Inductive', 'A base case'], 'One failure is enough to refute “for all”.'],
    ['Well-ordering says every nonempty set of natural numbers has a…', 'Least element', ['Greatest element always', 'Average', 'Negative member'], 'This principle is equivalent in strength to induction.'],
    ['If P(1) is true and P(k) implies P(k+1), then P(5) is…', 'True', ['False', 'Unknown', 'Only even'], 'The chain reaches 5.'],
    ['Induction does not directly prove statements about…', 'All real numbers', ['All integers n ≥ 1', 'Sums of integers', 'Divisibility patterns'], 'Reals are not reached by +1 steps from 1.'],
    ['The sentence “assume true for k” is the…', 'Inductive hypothesis', ['Base case', 'Conclusion of the theorem only', 'Axiom of choice'], 'That assumption is the inductive hypothesis.'],
    ['To prove a formula for n ≥ 3, the base case is usually…', 'n = 3', ['n = 1 always', 'n = 0', 'n = 100'], 'Start at the first claimed value.'],
    ['If the inductive step is wrong, the proof…', 'Fails', ['Still holds', 'Becomes a base case', 'Needs no change'], 'Both parts are required.'],
    ['Induction is a form of…', 'Deductive proof', ['Measurement', 'Estimation', 'Random sampling'], 'It is a logical proof method.'],
    ['Proving P(k+1) from P(k) is like…', 'Climbing one stair at a time', ['Guessing the average', 'Measuring a circle', 'Rounding'], 'Each successor follows from the previous case.'],
    ['A loop invariant proof is similar to…', 'Induction', ['A pie chart', 'A histogram', 'A Venn diagram only'], 'Both carry a truth from one stage to the next.'],
    ['The conclusion of an induction proof is that the statement holds for…', 'All integers in the claimed range', ['Only the base case', 'Only k', 'Only even k'], 'That is the point of the method.'],
  ];
  return fromBank(rand, banks, level, index);
}

function discreteQuestion(rand, level, index) {
  const banks = [
    ['A graph consists of vertices and…', 'Edges', ['Angles only', 'Probabilities', 'Matrices only'], 'Edges connect vertices.'],
    ['A relation that is reflexive, symmetric, and transitive is an…', 'Equivalence relation', ['Function only', 'Inequality', 'Sequence'], 'Those three properties define equivalence.'],
    ['The degree of a vertex is the number of…', 'Edges incident to it', ['Vertices in the graph', 'Faces only', 'Colors'], 'Degree counts touching edges.'],
    ['A path that starts and ends at the same vertex is a…', 'Cycle', ['Tree', 'Isolated vertex', 'Matching only'], 'A closed path is a cycle.'],
    ['A tree is a connected graph with no…', 'Cycles', ['Vertices', 'Edges', 'Leaves'], 'Trees are acyclic and connected.'],
    ['Boolean AND is true only when…', 'Both inputs are true', ['Either input is true', 'Both are false', 'One is false'], 'AND requires both.'],
    ['Boolean OR is false only when…', 'Both inputs are false', ['Both are true', 'One is true', 'They differ'], 'OR fails only if both fail.'],
    ['NOT true equals…', 'False', ['True', 'Unknown', 'Both'], 'Negation flips the value.'],
    ['A function assigns each input…', 'Exactly one output', ['Two outputs', 'No output', 'Every output'], 'That is the definition of a function.'],
    ['The pigeonhole principle says if n+1 items go into n boxes, one box has…', 'At least two', ['Zero', 'Exactly one', 'All items'], 'At least one box is repeated.'],
    ['An adjacency matrix records…', 'Which vertices are connected', ['Only vertex colors', 'Only degrees of faces', 'Only weights of dice'], 'A 1 often marks an edge.'],
    ['A complete graph Kn has an edge between…', 'Every pair of distinct vertices', ['No vertices', 'Only leaves', 'Only one pair'], 'Every pair is joined.'],
    ['Euler’s handshaking lemma says the sum of degrees is…', 'Twice the number of edges', ['Equal to vertices', 'Equal to edges', 'Always odd'], 'Each edge contributes 2 to the degree sum.'],
    ['A truth table for n Boolean variables has how many rows?', '2^n', ['n', '2n', 'n²'], 'Each variable doubles the rows.'],
    ['Implication P → Q is false only when…', 'P true and Q false', ['Both false', 'Both true', 'P false and Q true'], 'That is the only failing case.'],
    ['A set with n elements has how many subsets?', '2^n', ['n', 'n²', 'n!'], 'Each element is in or out.'],
    ['Big-O notation describes…', 'An upper growth bound', ['Exact runtime always', 'A graph drawing', 'A truth value'], 'O(f) bounds growth from above.'],
    ['A recurrence defines a term using…', 'Earlier terms', ['Only the last letter', 'A random color', 'A Venn region'], 'Later values depend on previous ones.'],
    ['XOR is true when inputs…', 'Differ', ['Are both true', 'Are both false', 'Are equal'], 'Exclusive or is true for unlike bits.'],
    ['A bipartite graph’s vertices split into two sets with edges…', 'Only between the sets', ['Only inside one set', 'To every vertex in the same set', 'Forming a single cycle always'], 'No edge stays inside one part.'],
    ['The empty graph has edges numbering…', '0', ['1', 'Equal to vertices', 'Infinite'], 'No connections means no edges.'],
  ];
  return fromBank(rand, banks, level, index);
}

function linearProgrammingQuestion(rand, level, index) {
  const banks = [
    ['Linear programming optimizes a…', 'Linear objective under linear constraints', ['Circle area only', 'Random guess', 'Quadratic root only'], 'Both the goal and the limits are linear.'],
    ['A feasible region is the set of points that…', 'Satisfy all constraints', ['Maximize nothing', 'Lie outside every constraint', 'Are only integers always'], 'Feasible means allowed.'],
    ['In two variables, the optimum of a linear program occurs at a…', 'Vertex of the feasible region', ['Random interior point always', 'Circle center', 'Undefined point'], 'A linear objective attains extrema at corners.'],
    ['A constraint x ≥ 0 means x is…', 'Nonnegative', ['Negative', 'Zero only', 'Greater than 10'], 'The variable cannot be negative.'],
    ['If the feasible region is empty, the problem is…', 'Infeasible', ['Unbounded always', 'Already optimal', 'Integer only'], 'No point satisfies every constraint.'],
    ['An unbounded feasible region may make the objective…', 'Arbitrarily large or small', ['Always zero', 'Always 1', 'Undefined because empty'], 'You can keep improving without a last corner.'],
    ['The objective function is the quantity you…', 'Maximize or minimize', ['Ignore', 'Graph as a constraint only', 'Set to zero always'], 'It is the goal.'],
    ['Slack is the unused amount in a…', '≤ constraint', ['Objective only', 'Vertex label', 'Axis title'], 'Slack measures leftover capacity.'],
    ['Integer programming requires variables to be…', 'Whole numbers', ['Any real', 'Negative only', 'Complex'], 'Decisions like “how many trucks” are integers.'],
    ['A binding constraint holds with…', 'Equality at the solution', ['Strict leftover always', 'No relation', 'Negative slack always'], 'The solution sits on that boundary.'],
    ['The graphical method is practical mainly for…', 'Two variables', ['Twenty variables', 'No constraints', 'Nonlinear circles only'], 'You can draw two axes.'],
    ['If two vertices give the same best value, every point between them is…', 'Also optimal', ['Infeasible', 'Worse', 'Undefined'], 'A linear objective is constant along that edge if both ends match.'],
    ['x + y ≤ 10 is a…', 'Linear inequality', ['Quadratic equation', 'Circle', 'Absolute value identity'], 'The left side is linear.'],
    ['Nonnegativity constraints keep solutions in the…', 'First quadrant, including axes', ['Third quadrant only', 'Unit circle', 'Negative x only'], 'x ≥ 0 and y ≥ 0.'],
    ['A corner point is also called a…', 'Vertex', ['Focus', 'Asymptote', 'Radius'], 'Corners are vertices of the polygon.'],
    ['Maximizing profit with limited labor and materials is a classic…', 'Linear programming model', ['Geometry proof', 'Induction base case', 'Trig identity'], 'Resources become constraints.'],
    ['If a constraint is redundant, removing it…', 'Does not change the feasible region', ['Empties the region', 'Always doubles the optimum', 'Removes the objective'], 'It was already implied.'],
    ['The simplex method moves from vertex to…', 'Adjacent vertex', ['A random interior point', 'The origin only', 'A circle'], 'It walks the edges of the feasible polyhedron.'],
    ['A minimization LP can be rewritten by maximizing the…', 'Negative of the objective', ['Constraints only', 'Number of vertices', 'Slack names'], 'min f is max −f.'],
    ['Feasible points that are not vertices can still be optimal when…', 'The objective is constant on a face', ['The region is empty', 'There is one variable only always', 'The objective is quadratic'], 'An entire edge can tie.'],
    ['Decision variables represent…', 'Choices you control', ['Fixed labels only', 'The graph title', 'Unused slack names only'], 'They are the unknowns to choose.'],
  ];
  return fromBank(rand, banks, level, index);
}

function precalcQuestion(rand, level, index) {
  if (index % 3 === 0) {
    const x = 1 + (level - 1) * 7 + index;
    return makeQuestion(rand, `If f(x) = 2x + 3, what is f(${x})?`, 2 * x + 3, nearby(2 * x + 3, 1), `2×${x} + 3 = ${2 * x + 3}.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `For the function y = sin x + ${(level - 1) * 7 + index}, the graph still repeats every how many radians?`, '2π', ['π', 'π/2', '1'], 'Adding a constant shifts the graph but does not change the period.');
  }
  return makeQuestion(rand, `The function f(x) = ${(level - 1) * 7 + index + 2}x passes the horizontal line test. It is…`, 'One-to-one', ['Even only', 'Odd only', 'Constant always'], 'Each output comes from at most one input.');
}

function continuityQuestion(rand, level, index) {
  const banks = [
    ['A function is continuous at a if the limit equals…', 'f(a)', ['0', 'Infinity', 'The derivative'], 'Limit, value, and defined point must agree.'],
    ['A polynomial is continuous…', 'Everywhere', ['Only at 0', 'Nowhere', 'Only on integers'], 'Polynomials have no breaks.'],
    ['1/x is discontinuous at…', '0', ['1', '−1', '2'], 'Division by zero.'],
    ['A jump discontinuity happens when left and right limits…', 'Exist but differ', ['Are equal', 'Are both infinite', 'Do not exist and are equal'], 'The graph jumps.'],
    ['If lim x→a f(x) = L but f(a) ≠ L, the discontinuity is…', 'Removable', ['Infinite', 'Jump', 'None'], 'Redefining f(a) can fix it.'],
    ['The intermediate value theorem needs a function that is…', 'Continuous on a closed interval', ['Differentiable only', 'Discrete', 'Undefined'], 'Continuity lets the graph hit every value between.'],
    ['|x| is continuous at 0?', 'Yes', ['No', 'Only from the right', 'Only from the left'], 'Both sides approach 0 and f(0) = 0.'],
    ['A continuous function on [a, b] attains its…', 'Maximum and minimum', ['Only average', 'No extreme', 'Infinite values always'], 'Extreme value theorem.'],
    ['If f is continuous and f(1) = −2, f(3) = 4, then f has a root in…', '(1, 3)', ['(4, 5)', 'Nowhere', '(−2, −1) only'], 'It changes sign, so IVT gives a zero.'],
    ['sin x is continuous…', 'Everywhere', ['Only at 0', 'Only on [0, π]', 'Nowhere'], 'Sine has no breaks.'],
    ['A removable discontinuity looks like a…', 'Hole', ['Vertical asymptote', 'Jump', 'Corner that still matches'], 'The limit exists but the point is missing or wrong.'],
    ['Infinite discontinuity often comes with a…', 'Vertical asymptote', ['Hole only', 'Horizontal shift', 'Constant value'], 'The function blows up.'],
    ['Continuity from the right means the right-hand limit equals…', 'The function value', ['0', 'The left limit only if different', 'Infinity'], 'One-sided continuity.'],
    ['The sum of continuous functions is…', 'Continuous', ['Never continuous', 'Continuous only at 0', 'Undefined'], 'Continuity is preserved by addition.'],
    ['A step function is continuous?', 'No, in general', ['Yes everywhere', 'Yes at integers only', 'Yes if increasing'], 'Steps jump.'],
    ['If f is continuous at a, then lim x→a f(x) …', 'Exists', ['Is infinite', 'Does not exist', 'Equals 0'], 'Continuity requires the limit to exist and match f(a).'],
    ['x² is continuous at x = 3 and equals…', '9', ['6', '3', '0'], 'Direct substitution works.'],
    ['A function continuous on an open interval may lack a…', 'Maximum', ['Limit at interior points where it is defined', 'Value at interior points', 'Graph'], 'Without endpoints, extremes may not be attained.'],
    ['Piecewise functions need matching values at the…', 'Break points', ['Y-intercept only', 'Origin only', 'Endpoints of the universe'], 'The pieces must meet.'],
    ['e^x is continuous…', 'For all real x', ['Only x > 0', 'Only at 0', 'Nowhere'], 'The exponential has no breaks.'],
    ['If both one-sided limits equal f(a), the function is…', 'Continuous at a', ['Discontinuous', 'Undefined', 'Only differentiable'], 'That is the continuity checklist.'],
  ];
  return fromBank(rand, banks, level, index);
}

function diffRulesQuestion(rand, level, index) {
  const n = 2 + index + (level - 1);
  if (index % 3 === 0) {
    const answer = n === 2 ? '2x' : `${n}x^${n - 1}`;
    return makeQuestion(rand, `Derivative of x^${n}?`, answer, [`x^${n}`, `${n}x^${n}`, `x^${n - 1}`], `Power rule: ${answer}.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(rand, `Derivative of the constant ${(level - 1) * 7 + index}?`, '0', ['1', String((level - 1) * 7 + index), 'x'], 'Constants do not change.');
  }
  return makeQuestion(rand, `For y = x^${(level - 1) * 7 + index + 2} · e^x, the product rule says (fg)′ = ?`, "f′g + fg′", ["f′g′", "f′ + g′", "fg"], 'Differentiate one factor at a time and add.');
}

function implicitQuestion(rand, level, index) {
  const banks = [
    ['Implicit differentiation treats y as a function of…', 'x', ['A constant only', 'y itself only', 'Nothing'], 'You differentiate both sides with respect to x.'],
    ['When differentiating y² with respect to x you get…', '2y y′', ['2y', 'y²', '2x'], 'Chain rule brings out y′.'],
    ['For x² + y² = 25, dy/dx equals…', '−x/y', ['x/y', '−y/x', '2x'], '2x + 2y y′ = 0 so y′ = −x/y.'],
    ['If xy = 6, then y′ = ?', '−y/x', ['y/x', 'x/y', '6'], 'Product rule: y + x y′ = 0.'],
    ['Implicit differentiation is useful when y is not isolated as…', 'f(x)', ['A constant', 'An integer', 'A matrix'], 'The equation still defines y in terms of x.'],
    ['d/dx [x] = ?', '1', ['0', 'x', 'y'], 'x differentiates to 1.'],
    ['d/dx [y] = ?', 'y′', ['1', 'y', '0'], 'y depends on x.'],
    ['A vertical tangent can occur when dy/dx is…', 'Undefined', ['0', '1', 'Equal to y'], 'Infinite slope is vertical.'],
    ['For x² + y² = 1 at (0, 1), the tangent slope is…', '0', ['1', 'Undefined', '−1'], 'y′ = −x/y = 0.'],
    ['Differentiating both sides keeps the equation…', 'Balanced', ['Linear always', 'Undefined', 'Equal to zero always'], 'Same operation on both sides.'],
    ['If y = x², implicit differentiation of y − x² = 0 gives y′ = ?', '2x', ['x', '2y', '0'], 'It matches the explicit derivative.'],
    ['The chain rule is required because y is…', 'A function of x', ['Always constant', 'Always 1', 'Independent'], 'y changes when x changes.'],
    ['For x³ + y³ = 1, 3x² + 3y² y′ = 0, so y′ = ?', '−x²/y²', ['x²/y²', '−x/y', '1'], 'Solve for y′.'],
    ['A horizontal tangent occurs when dy/dx = ?', '0', ['1', 'Undefined', 'x'], 'Zero slope is horizontal.'],
    ['You can find a second derivative implicitly by differentiating…', 'y′ again', ['Only x', 'The original constant', 'The graph title'], 'Differentiate the first-derivative equation.'],
    ['If an equation fails the vertical line test, it may still define y…', 'Locally as a function', ['Never', 'Only as a constant', 'Only at infinity'], 'Implicit pieces can still be functions.'],
    ['d/dx [sin y] = ?', 'cos(y) y′', ['cos y', 'sin y', '−sin y'], 'Chain rule.'],
    ['Related rates also use…', 'Implicit differentiation with respect to time', ['Only factoring', 'Only graphs of circles', 'Only induction'], 'Quantities change with t.'],
    ['At a point where y = 0 on x² + y² = 25, the tangent is…', 'Vertical', ['Horizontal', 'Slope 1', 'Undefined circle'], 'y′ = −x/y blows up when y = 0.'],
    ['Solving for y′ after differentiating is the last…', 'Algebra step', ['Graphing step', 'Base case', 'Rounding step'], 'Isolate the derivative.'],
    ['Implicit curves can have more than one y for a given…', 'x', ['Derivative always', 'Constant', 'Radius'], 'Circles are the classic example.'],
  ];
  return fromBank(rand, banks, level, index);
}

function applicationsQuestion(rand, level, index) {
  const banks = [
    ['The derivative f′(a) is the slope of the…', 'Tangent line at a', ['Secant through origin', 'X-axis always', 'Normal only'], 'Instantaneous rate of change.'],
    ['If s(t) is position, s′(t) is…', 'Velocity', ['Acceleration', 'Distance only', 'Mass'], 'Velocity is the derivative of position.'],
    ['If v(t) is velocity, v′(t) is…', 'Acceleration', ['Position', 'Speed always positive', 'Jerk only'], 'Acceleration is the derivative of velocity.'],
    ['A linear approximation uses the…', 'Tangent line', ['Secant at infinity', 'Average only', 'Integral only'], 'L(x) = f(a) + f′(a)(x − a).'],
    ['If f′(x) > 0 on an interval, f is…', 'Increasing', ['Decreasing', 'Constant', 'Undefined'], 'Positive slope means rising.'],
    ['If f′(x) < 0, f is…', 'Decreasing', ['Increasing', 'Constant', 'Always positive'], 'Negative slope means falling.'],
    ['Newton’s method uses tangent lines to approximate…', 'Roots', ['Integrals only', 'Areas of circles', 'Means'], 'Each tangent intercept is a better guess.'],
    ['Marginal cost is the derivative of…', 'Cost', ['Revenue only', 'Profit only', 'Price only'], 'It is the extra cost of one more unit.'],
    ['The derivative of revenue is…', 'Marginal revenue', ['Average cost', 'Fixed cost', 'Demand only'], 'Same idea as marginal cost.'],
    ['If f′(c) = 0, c is a…', 'Critical point', ['Always a maximum', 'Always a root of f', 'Discontinuity'], 'Critical points include zeros of the derivative.'],
    ['A particle at rest has velocity…', '0', ['Maximum', 'Negative always', 'Undefined'], 'v = 0 means instantaneously stopped.'],
    ['Speed is the absolute value of…', 'Velocity', ['Acceleration', 'Position', 'Time'], 'Speed ignores direction.'],
    ['The equation of the tangent at a uses slope…', 'f′(a)', ['f(a)', '0 always', '1 always'], 'Point-slope form with that slope.'],
    ['If a population’s derivative is positive, the population is…', 'Growing', ['Shrinking', 'Constant', 'Zero'], 'Positive rate of change.'],
    ['Differentials estimate change by dy = …', "f′(x) dx", ['f(x) dx', 'dx', 'f′(x)'], 'Linear change estimate.'],
    ['A horizontal tangent has derivative…', '0', ['1', 'Undefined', 'Equal to x'], 'Slope zero.'],
    ['The normal line is perpendicular to the…', 'Tangent line', ['X-axis always', 'Y-axis always', 'Secant at infinity'], 'Slopes multiply to −1 when both exist.'],
    ['If f″ > 0, the graph is…', 'Concave up', ['Concave down', 'Linear', 'Undefined'], 'The first derivative is increasing.'],
    ['L’Hôpital’s rule applies to indeterminate forms like…', '0/0', ['1/1', '2/3', '5/1'], 'It uses derivatives of numerator and denominator.'],
    ['Related rates connect changing quantities with…', 'The chain rule', ['Only addition', 'Only factorials', 'Only Venn diagrams'], 'Each quantity depends on time.'],
    ['Optimization finds a maximum or minimum using…', 'Derivatives and critical points', ['Only averages', 'Only rounding', 'Only counting'], 'Set the derivative to zero and test.'],
  ];
  return fromBank(rand, banks, level, index);
}

function maximaQuestion(rand, level, index) {
  const banks = [
    ['A local maximum occurs where f changes from…', 'Increasing to decreasing', ['Decreasing to increasing', 'Constant to constant', 'Undefined to zero'], 'The graph peaks.'],
    ['A local minimum occurs where f changes from…', 'Decreasing to increasing', ['Increasing to decreasing', 'Positive to positive', 'Linear to linear'], 'The graph bottoms out.'],
    ['The first derivative test looks at the sign of…', 'f′', ['f″ only', 'f only', 'The integral'], 'Sign changes of f′ locate extrema.'],
    ['If f′(c) = 0 and f″(c) > 0, c is a…', 'Local minimum', ['Local maximum', 'Inflection only', 'Asymptote'], 'Concave up at a flat point is a valley.'],
    ['If f′(c) = 0 and f″(c) < 0, c is a…', 'Local maximum', ['Local minimum', 'Root of f', 'Discontinuity'], 'Concave down at a flat point is a peak.'],
    ['An absolute maximum on [a, b] is the largest…', 'Function value on the interval', ['Derivative', 'X-value', 'Average'], 'Compare critical values and endpoints.'],
    ['Endpoints must be checked for…', 'Absolute extrema on a closed interval', ['Local slope only', 'Continuity of polynomials', 'The domain of sin'], 'Closed interval method.'],
    ['A critical point satisfies f′ = 0 or…', 'f′ undefined', ['f = 0', 'f″ = 1', 'x = 0 only'], 'Both cases can host extrema.'],
    ['f(x) = x² has a minimum at…', '0', ['1', '−1', '2'], 'The vertex of the parabola.'],
    ['f(x) = −x² has a maximum at…', '0', ['1', '2', 'None'], 'It opens downward.'],
    ['If f″(c) = 0, the second derivative test is…', 'Inconclusive', ['A maximum', 'A minimum', 'An asymptote'], 'You need another test.'],
    ['A closed interval continuous function always has…', 'Absolute max and min', ['No extrema', 'Only a max', 'Only a min'], 'Extreme value theorem.'],
    ['The largest value among critical points and endpoints is the…', 'Absolute maximum', ['Local only always', 'Inflection', 'Root'], 'Compare the candidate values.'],
    ['f(x) = x³ has a critical point at 0 that is…', 'Neither max nor min', ['A maximum', 'A minimum', 'An endpoint'], 'The derivative does not change sign.'],
    ['Optimization word problems end by checking…', 'That the critical value answers the question', ['Only the algebra of f′', 'Only a graph title', 'Only units of time'], 'Interpret the result in context.'],
    ['If f′ never zero and never undefined, extrema on [a, b] can occur only at…', 'Endpoints', ['The midpoint always', 'Infinity', 'Every interior point'], 'No interior critical points.'],
    ['A plateau where f′ = 0 on an interval can be a…', 'Local max or min along the flat stretch', ['Vertical asymptote', 'Discontinuity', 'Hole'], 'Flat stretches need extra checking.'],
    ['The first derivative test can be used when f″ is…', 'Hard to compute', ['Never zero', 'Always positive', 'Undefined everywhere'], 'Sign charts of f′ still work.'],
    ['For f(x) = (x − 1)², the minimum value is…', '0', ['1', '2', '−1'], 'The square is smallest at x = 1.'],
    ['An open interval may have a local max without an…', 'Absolute max', ['Derivative', 'Domain', 'Graph'], 'The function can keep rising toward an endpoint it never reaches.'],
    ['Fermat’s theorem says an interior extremum of a differentiable function has…', 'f′ = 0', ['f = 0', 'f″ = 0', 'f′ undefined'], 'The tangent is horizontal.'],
  ];
  return fromBank(rand, banks, level, index);
}

function relatedRatesQuestion(rand, level, index) {
  if (index % 2 === 0) {
    return makeQuestion(rand, `A circle has area A = πr² and radius changing from ${2 + (level - 1) * 7 + index}. Then dA/dt equals…`, '2πr dr/dt', ['2πr', 'πr²', 'dr/dt'], 'Differentiate both sides with respect to t.');
  }
  const rate = 2 + index;
  const radius = 2 + level;
  return makeQuestion(rand, `A radius grows at ${rate} cm/s. At r = ${radius}, dA/dt for A = πr² is…`, `${2 * radius * rate}π`, [`${rate}π`, `${radius * rate}π`, `${radius * radius * rate}π`], `dA/dt = 2πr dr/dt = ${2 * radius * rate}π.`);
}

function definiteQuestion(rand, level, index) {
  const a = 1 + (level - 1) * 7 + index;
  if (index % 2 === 0) {
    return makeQuestion(rand, `∫ from 0 to ${a} of 2x dx = ?`, a * a, nearby(a * a, 1), `Antiderivative x² from 0 to ${a} is ${a * a}.`);
  }
  return makeQuestion(rand, `For the interval ending at ${a}, a definite integral represents signed…`, 'Area', ['Slope', 'Average of derivatives only', 'A root'], 'Net area between the curve and the axis.');
}

function integrationTechQuestion(rand, level, index) {
  const banks = [
    ['The reverse of the chain rule in integration is…', 'Substitution', ['Parts only', 'Partial fractions only', 'Trig identities only'], 'u-substitution undoes the chain rule.'],
    ['Integration by parts comes from the…', 'Product rule', ['Quotient rule only', 'Power rule only', 'Chain rule only'], '∫u dv = uv − ∫v du.'],
    ['∫ 1/x dx = ?', 'ln|x| + C', ['1/x² + C', 'x + C', 'e^x + C'], 'The log derivative is 1/x.'],
    ['∫ e^x dx = ?', 'e^x + C', ['xe^x + C', 'e^x / x + C', 'ln x + C'], 'e^x is its own integral.'],
    ['∫ cos x dx = ?', 'sin x + C', ['−sin x + C', 'cos x + C', '−cos x + C'], 'The derivative of sine is cosine.'],
    ['∫ sin x dx = ?', '−cos x + C', ['cos x + C', 'sin x + C', '−sin x + C'], 'Differentiate to check.'],
    ['Partial fractions split a rational function into…', 'Simpler fractions', ['Polynomials only', 'Trig functions only', 'Matrices'], 'Then each piece integrates more easily.'],
    ['A trig substitution is useful for integrands with…', 'Square roots of quadratics', ['Only polynomials', 'Only logs', 'Only constants'], 'Identities simplify the radical.'],
    ['∫ x^n dx for n ≠ −1 is…', 'x^{n+1}/(n+1) + C', ['n x^{n−1} + C', 'x^n + C', 'ln|x| + C'], 'Power rule reversed.'],
    ['The constant of integration appears in…', 'Indefinite integrals', ['Every definite integral’s final number', 'Limits only', 'Derivatives'], 'Antiderivatives differ by a constant.'],
    ['∫ k f(x) dx = ?', 'k ∫ f(x) dx', ['∫ k + ∫ f', 'k + ∫ f', '∫ f / k'], 'Constants factor out.'],
    ['u-sub for ∫ 2x (x² + 1)^3 dx uses u = ?', 'x² + 1', ['2x', 'x³', 'x'], 'du = 2x dx.'],
    ['∫ sec² x dx = ?', 'tan x + C', ['sec x + C', 'cot x + C', 'sin x + C'], 'Derivative of tan is sec².'],
    ['Improper integrals use…', 'Limits', ['Only algebra of polynomials', 'Only matrices', 'Only counting'], 'An infinite bound or discontinuity is handled by a limit.'],
    ['∫ 1/(1 + x²) dx = ?', 'arctan x + C', ['ln|1 + x²| + C', '1/x + C', 'arcsin x + C'], 'Standard inverse-trig integral.'],
    ['Tabular integration is a shortcut for repeated…', 'Integration by parts', ['Substitution', 'Partial fractions', 'Riemann sums'], 'It organizes repeated parts.'],
    ['A reduction formula lowers the…', 'Power in the integrand', ['Constant of integration', 'Number of variables always', 'Limit of a sequence'], 'It rewrites a harder integral in terms of a simpler one.'],
    ['∫ tan x dx = ?', '−ln|cos x| + C', ['ln|sin x| + C', 'sec x + C', 'x tan x + C'], 'Write tan as sin/cos and substitute.'],
    ['Numerical integration is used when an antiderivative is…', 'Hard or impossible in elementary functions', ['A polynomial', 'A constant', 'Already known'], 'Methods like Simpson’s rule approximate the value.'],
    ['The substitution u = g(x) requires du = …', "g′(x) dx", ['g(x) dx', 'dx', 'x dx'], 'Differentiate the substitution.'],
    ['Checking an indefinite integral is done by…', 'Differentiating the answer', ['Integrating again', 'Graphing only', 'Rounding'], 'The derivative should return the integrand.'],
  ];
  return fromBank(rand, banks, level, index);
}

function areaUnderQuestion(rand, level, index) {
  const b = 2 + (level - 1) * 7 + index;
  if (index % 2 === 0) {
    return makeQuestion(rand, `Area under y = 2 from x = 0 to x = ${b}?`, 2 * b, nearby(2 * b, 1), `A rectangle of height 2 and width ${b} has area ${2 * b}.`);
  }
  return makeQuestion(rand, `Area under y = x from 0 to ${b}?`, (b * b) / 2, nearby((b * b) / 2, 1), `The triangle has area ${b}²/2.`);
}

function revolutionQuestion(rand, level, index) {
  const banks = [
    ['The disk method integrates…', 'π [R(x)]²', ['2π R', 'R²', 'π R'], 'Each slice is a disk of area πR².'],
    ['The washer method subtracts the…', 'Inner radius squared from the outer', ['Heights only', 'Arc lengths', 'Slopes'], 'A washer is a disk with a hole.'],
    ['The shell method uses cylinders of radius…', 'x or y, depending on the axis', ['Always 1', 'The function value only', 'π'], 'Shells wrap around the axis of rotation.'],
    ['Volume of a solid of revolution is found with…', 'A definite integral', ['Only a derivative', 'Only a limit of a sequence', 'Only a matrix'], 'Add infinitely many slices.'],
    ['Rotating y = √x from 0 to 1 about the x-axis gives disks of radius…', '√x', ['x', 'x²', '1'], 'The radius is the function value.'],
    ['A sphere can be generated by rotating a…', 'Semicircle', ['Square', 'Triangle always', 'Line segment only'], 'Rotation of a half-disk/semicircle about the diameter.'],
    ['If you rotate about the y-axis with shells, the radius is usually…', 'x', ['y', '1', 'π'], 'Distance from the y-axis is x.'],
    ['Washer outer radius is the farther curve from the…', 'Axis of rotation', ['Origin only', 'X-intercept', 'Y-intercept'], 'Outer means larger distance to the axis.'],
    ['The disk method is a special washer method with inner radius…', '0', ['1', 'The outer radius', 'π'], 'No hole means inner radius 0.'],
    ['Units of a volume integral are…', 'Cubic units', ['Square units', 'Linear units', 'Degrees'], 'Volume is three-dimensional.'],
    ['Cross sections perpendicular to the axis of rotation in the disk method are…', 'Circles or washers', ['Triangles only', 'Squares only', 'Lines'], 'Rotation creates circular slices.'],
    ['If a region is rotated about a line other than an axis, radii are…', 'Distances to that line', ['Always x', 'Always y', 'Always 1'], 'Measure to the actual axis.'],
    ['Shell circumference is…', '2π times radius', ['π r²', 'r', '2r'], 'A cylindrical shell unwraps to that length.'],
    ['Shell height is the…', 'Function value or difference of functions', ['Radius only', 'π', 'Axis label'], 'The strip’s length becomes the shell height.'],
    ['Shell thickness is…', 'dx or dy', ['The radius', '2π', 'The volume'], 'The thin wall has thickness dx.'],
    ['Cavalieri’s principle says solids with equal slice areas have equal…', 'Volumes', ['Surface areas always', 'Heights always', 'Radii always'], 'Matching cross sections give matching volumes.'],
    ['Rotating a rectangle about one side produces a…', 'Cylinder', ['Sphere', 'Cone', 'Torus always'], 'That is the classic cylinder.'],
    ['Rotating a right triangle about a leg produces a…', 'Cone', ['Cylinder', 'Sphere', 'Cube'], 'The hypotenuse sweeps the lateral surface.'],
    ['A torus comes from rotating a circle about a line that…', 'Does not cut the circle', ['Is a diameter', 'Is a radius', 'Passes through the center'], 'The hole appears when the axis is outside.'],
    ['If you reverse limits, the volume integral changes…', 'Sign', ['Units', 'The solid', 'The axis'], 'Definite integrals flip sign when limits swap.'],
    ['The method of known cross sections generalizes disks by replacing πR² with…', 'The given slice area A(x)', ['The derivative', 'The arc length', 'The average value only'], 'Volume = ∫ A(x) dx.'],
  ];
  return fromBank(rand, banks, level, index);
}

function partialQuestion(rand, level, index) {
  if (index % 2 === 0) {
    return makeQuestion(rand, `For f(x, y) = x² y + ${(level - 1) * 7 + index}, ∂f/∂x = ?`, '2x y', ['x²', '2x', 'y'], 'Treat y as constant and differentiate in x.');
  }
  return makeQuestion(rand, `For f(x, y) = x² y + ${(level - 1) * 7 + index}, ∂f/∂y = ?`, 'x²', ['2x y', '2x', 'y'], 'Treat x as constant.');
}

function multivariableQuestion(rand, level, index) {
  const banks = [
    ['A function of two variables assigns a number to each…', '(x, y)', ['x only', 'A matrix only', 'A sequence'], 'The domain is a set of points in the plane.'],
    ['The graph of z = f(x, y) is a…', 'Surface', ['Line always', 'Circle always', 'Point'], 'Three coordinates make a surface.'],
    ['A level curve is where f(x, y) equals a…', 'Constant', ['Derivative', 'Maximum only', 'Vector'], 'Contour lines are level curves.'],
    ['The gradient points in the direction of…', 'Steepest ascent', ['Steepest descent only', 'The x-axis always', 'Zero always'], '∇f is the fastest increase.'],
    ['A critical point of f(x, y) satisfies…', '∇f = 0 or undefined', ['f = 0', 'Only ∂f/∂x = 0', 'x = y'], 'Both partials vanish or fail to exist.'],
    ['The double integral ∬ dA over a region gives its…', 'Area', ['Perimeter', 'Slope', 'Gradient'], 'Integrating 1 measures area.'],
    ['Clairaut’s theorem says mixed partials are equal when they are…', 'Continuous', ['Zero', 'Linear', 'Undefined'], 'f_xy = f_yx under continuity.'],
    ['A saddle point is a critical point that is…', 'Neither local max nor local min', ['Always a maximum', 'Always a minimum', 'A discontinuity'], 'The surface rises in one direction and falls in another.'],
    ['The domain of √(x² + y²) is…', 'The whole plane', ['x > 0 only', 'The unit circle only', 'Empty'], 'The square root of a sum of squares is always defined for reals.'],
    ['∂/∂x treats y as…', 'Constant', ['Zero always', 'Equal to x', 'A derivative'], 'That is the meaning of a partial.'],
    ['The tangent plane approximates a surface…', 'Near a point', ['Everywhere exactly', 'Only at infinity', 'Only on axes'], 'It is the linear approximation.'],
    ['A vector field assigns a vector to each…', 'Point', ['Scalar only', 'Matrix only', 'Integer only'], 'Like wind velocity at each location.'],
    ['Divergence measures…', 'Outflow from a point', ['Rotation only', 'Length only', 'Area only'], 'Positive divergence is a source.'],
    ['Curl measures…', 'Rotation', ['Outflow only', 'Length', 'Average value'], 'Curl detects spinning.'],
    ['Green’s theorem relates a line integral around a closed curve to a…', 'Double integral over the enclosed region', ['Single derivative', 'Triple integral always', 'Limit of a sequence'], 'It is a 2D Stokes theorem.'],
    ['A triple integral can compute…', 'Volume or mass', ['Only slope', 'Only a partial derivative', 'Only a contour'], 'Integrating 1 over a solid gives volume.'],
    ['The chain rule in several variables uses…', 'Partial derivatives', ['Only ordinary derivatives of one variable', 'Only integrals', 'Only matrices of constants'], 'Each path of dependence contributes a term.'],
    ['Constrained extrema can be found with…', 'Lagrange multipliers', ['Only completing the square', 'Only factorials', 'Only Venn diagrams'], '∇f = λ∇g on the constraint.'],
    ['Continuity in two variables requires the limit to be the same along…', 'Every path', ['The x-axis only', 'One line', 'The origin only'], 'Path dependence means the limit fails.'],
    ['The directional derivative is the gradient dotted with a…', 'Unit vector', ['Zero vector', 'Normal to the domain only', 'Constant matrix'], 'It measures change in that direction.'],
    ['Fubini’s theorem lets you evaluate a double integral as…', 'Iterated integrals', ['A single derivative', 'A cross product only', 'A limit of a sequence only'], 'You can integrate one variable at a time under the usual hypotheses.'],
  ];
  return fromBank(rand, banks, level, index);
}

function parametricQuestion(rand, level, index) {
  const t = 1 + (level - 1) * 7 + index;
  if (index % 2 === 0) {
    return makeQuestion(rand, `If x = t and y = t², the point at t = ${t} is…`, `(${t}, ${t * t})`, [`(${t * t}, ${t})`, `(${t}, ${t})`, `(0, ${t})`], 'Plug t into both equations.');
  }
  return makeQuestion(rand, `In the curve x = t, y = t² with sample t = ${t}, parametric equations give x and y in terms of a…`, 'Parameter', ['Slope only', 'Radius only', 'Matrix'], 'Usually the parameter is t.');
}

function polarQuestion(rand, level, index) {
  const banks = [
    ['Polar coordinates use r and…', 'θ', ['x only', 'z', 'A matrix'], 'r is distance from the origin, θ is the angle.'],
    ['The pole is the…', 'Origin', ['Point (1, 0)', 'Unit circle', 'X-intercept'], 'r = 0 at the pole.'],
    ['x = r cos θ and y = …', 'r sin θ', ['r cos θ', 'r tan θ', 'θ'], 'These convert polar to Cartesian.'],
    ['r² equals…', 'x² + y²', ['x + y', 'xy', 'x² − y²'], 'Distance squared.'],
    ['The graph of r = 2 is a…', 'Circle', ['Line', 'Spiral', 'Parabola'], 'Constant radius.'],
    ['θ = π/4 is a…', 'Ray or line through the origin', ['Circle', 'Cardioid', 'Spiral'], 'Constant angle.'],
    ['A negative r means the point is plotted in the…', 'Opposite direction', ['Same direction', 'Origin only', 'First quadrant always'], 'Negative radius flips through the pole.'],
    ['r = 2 cos θ is a…', 'Circle', ['Line', 'Spiral', 'Rose with 4 petals'], 'This is a standard polar circle.'],
    ['A cardioid looks like a…', 'Heart', ['Rose', 'Circle only', 'Line'], 'r = a(1 ± cos θ) is a cardioid.'],
    ['A rose curve has the form r = a cos(nθ) or…', 'a sin(nθ)', ['a + cos θ', 'θ', '1/θ'], 'Petals come from the nθ factor.'],
    ['The area in polar coordinates uses (1/2)∫ r²…', 'dθ', ['dr', 'dx', 'dy'], 'The polar area formula.'],
    ['Converting (r, θ) = (2, 0) to Cartesian gives…', '(2, 0)', ['(0, 2)', '(2, 2)', '(0, 0)'], 'θ = 0 is the positive x-axis.'],
    ['(r, θ) = (2, π/2) is the Cartesian point…', '(0, 2)', ['(2, 0)', '(0, −2)', '(2, 2)'], 'Straight up the y-axis.'],
    ['The limaçon r = 1 + 2 cos θ has an inner…', 'Loop', ['Four petals', 'Asymptote', 'Straight side'], 'When the constant term is smaller than the cosine coefficient, an inner loop appears.'],
    ['Archimedean spirals look like r proportional to…', 'θ', ['1/θ', 'cos θ', 'A constant'], 'r = aθ winds outward.'],
    ['Polar slope uses dy/dx = (dr/dθ sin θ + r cos θ) over…', 'dr/dθ cos θ − r sin θ', ['r', 'θ', '1'], 'Differentiate x(θ) and y(θ).'],
    ['The circle x² + y² = 9 is r = …', '3', ['9', '√3', '0'], 'Radius 3.'],
    ['Two polar representations can name the…', 'Same point', ['Different origins', 'Different planes', 'No point'], 'θ and θ+2π match, and negative r with a shifted angle can match too.'],
    ['r = θ is a…', 'Spiral', ['Circle', 'Line', 'Rose'], 'Radius grows with angle.'],
    ['The polar axis corresponds to…', 'The positive x-axis', ['The y-axis', 'The origin only', 'A circle'], 'θ = 0.'],
    ['To convert Cartesian to polar, θ = atan2(y, x) and r = …', '√(x² + y²)', ['x + y', 'xy', '|x|'], 'r is the distance from the origin.'],
  ];
  return fromBank(rand, banks, level, index);
}

function mentalQuestion(rand, level, index) {
  const a = randInt(rand, 6, 12 + level * 6);
  const b = randInt(rand, 6, 12 + level * 5);
  if (index % 3 === 0) return makeQuestion(rand, `What is ${a} + ${b}?`, a + b, nearby(a + b, 2), `${a} + ${b} = ${a + b}.`);
  if (index % 3 === 1) return makeQuestion(rand, `What is ${a} × ${Math.min(b, 9)}?`, a * Math.min(b, 9), nearby(a * Math.min(b, 9), a), `Multiply ${a} by ${Math.min(b, 9)}.`);
  return makeQuestion(rand, `What is ${a * 2} − ${b}?`, a * 2 - b, nearby(a * 2 - b, 2), `${a * 2} − ${b} = ${a * 2 - b}.`);
}

function everydayQuestion(rand, level, index) {
  const price = randInt(rand, 4, 9 + level);
  const qty = randInt(rand, 2, 4);
  if (index % 3 === 0) {
    return makeQuestion(rand, `${qty} notebooks cost $${price} each. What is the total?`, `$${qty * price}`, [`$${price}`, `$${qty + price}`, `$${qty * price + 1}`], `${qty} × ${price} = ${qty * price}.`);
  }
  if (index % 3 === 1) {
    const bill = randInt(rand, 18, 30);
    const paid = 40;
    return makeQuestion(rand, `A bill is $${bill}. You pay $${paid}. What change do you get?`, `$${paid - bill}`, [`$${bill}`, `$${paid}`, `$${paid - bill + 2}`], `$${paid} − $${bill} = $${paid - bill}.`);
  }
  const hours = randInt(rand, 2, 5);
  const wage = 10 + level;
  return makeQuestion(rand, `You earn $${wage} an hour for ${hours} hours. What do you earn?`, `$${wage * hours}`, [`$${wage}`, `$${hours}`, `$${wage * hours + wage}`], `${wage} × ${hours} = ${wage * hours}.`);
}

function percentLifeQuestion(rand, level, index) {
  const pct = [10, 20, 25, 50][index % 4];
  const price = 40 + index * 10 + level * 5;
  if (index % 3 === 0) {
    const off = (pct / 100) * price;
    return makeQuestion(rand, `A $${price} jacket is ${pct}% off. How much do you save?`, `$${off}`, [`$${price}`, `$${pct}`, `$${off + 5}`], `${pct}% of ${price} is ${off}.`);
  }
  if (index % 3 === 1) {
    const tip = (20 / 100) * price;
    return makeQuestion(rand, `What is a 20% tip on $${price}?`, `$${tip}`, [`$${price}`, `$${20}`, `$${tip + 4}`], `20% of ${price} is ${tip}.`);
  }
  const tax = (10 / 100) * price;
  return makeQuestion(rand, `A $${price} item has 10% tax. What is the tax?`, `$${tax}`, [`$${price}`, `$${10}`, `$${tax + 2}`], `10% of ${price} is ${tax}.`);
}

function shoppingQuestion(rand, level, index) {
  const a = randInt(rand, 3, 8);
  const b = randInt(rand, 2, 6);
  if (index % 2 === 0) {
    return makeQuestion(rand, `You buy items for $${a} and $${b}. What is the total?`, `$${a + b}`, [`$${a}`, `$${b}`, `$${a * b}`], `$${a} + $${b} = $${a + b}.`);
  }
  const budget = 20 + level * 5;
  return makeQuestion(rand, `You have $${budget} and spend $${a + b}. How much remains?`, `$${budget - a - b}`, [`$${budget}`, `$${a + b}`, `$${budget - a}`], `Subtract the spending from the budget.`);
}

function travelQuestion(rand, level, index) {
  const speed = pick(rand, [40, 50, 60]);
  const time = randInt(rand, 2, 3 + level);
  if (index % 2 === 0) {
    return makeQuestion(rand, `A car travels ${speed} km/h for ${time} hours. How far does it go?`, `${speed * time} km`, [`${speed + time} km`, `${speed} km`, `${time} km`], `Distance = speed × time.`);
  }
  const dist = speed * time;
  return makeQuestion(rand, `A trip is ${dist} km at ${speed} km/h. How many hours does it take?`, time, nearby(time, 1), `Time = distance ÷ speed = ${time}.`);
}

function cookingQuestion(rand, level, index) {
  if (index % 3 === 0) {
    const people = 2 + (level - 1) * 7 + index;
    return makeQuestion(rand, `A recipe for 2 people needs 1 cup of rice. How much rice for ${people * 2} people?`, `${people} cups`, ['1 cup', `${people + 1} cups`, `${people * 2} cups`], `Scale the recipe by ${people}.`);
  }
  if (index % 3 === 1) {
    const cups = 1 + (level - 1) * 7 + index;
    return makeQuestion(rand, `How many tablespoons are in ${cups} cups if 1 cup = 16 tablespoons?`, cups * 16, nearby(cups * 16, 4), `${cups} × 16 = ${cups * 16}.`);
  }
  const cups = 2 + (level - 1) * 7 + index;
  return makeQuestion(rand, `A recipe uses ${cups} cups of flour. How many cups for a half batch?`, cups / 2, nearby(cups / 2, 0.5), `Half of ${cups} is ${cups / 2}.`);
}

function businessQuestion(rand, level, index) {
  const cost = randInt(rand, 8, 15);
  const price = cost + randInt(rand, 3, 8);
  if (index % 3 === 0) {
    return makeQuestion(rand, `An item costs $${cost} and sells for $${price}. What is the profit?`, `$${price - cost}`, [`$${price}`, `$${cost}`, `$${price + cost}`], `Selling price minus cost.`);
  }
  if (index % 3 === 1) {
    const sold = randInt(rand, 3, 6);
    return makeQuestion(rand, `You sell ${sold} items at $${price} each. What is the revenue?`, `$${sold * price}`, [`$${price}`, `$${sold}`, `$${sold + price}`], `Revenue = price × quantity.`);
  }
  const revenue = 50 + index * 5 + level;
  const expense = 35 + index;
  return makeQuestion(rand, `Revenue is $${revenue} and cost is $${expense}. What is the profit?`, `$${revenue - expense}`, [`$${revenue}`, `$${expense}`, `$${revenue + expense}`], `${revenue} − ${expense} = ${revenue - expense}.`);
}

function financeQuestion(rand, level, index) {
  const save = randInt(rand, 10, 20);
  const weeks = randInt(rand, 3, 5);
  if (index % 2 === 0) {
    return makeQuestion(rand, `You save $${save} a week for ${weeks} weeks. How much do you save?`, `$${save * weeks}`, [`$${save}`, `$${weeks}`, `$${save + weeks}`], `${save} × ${weeks} = ${save * weeks}.`);
  }
  const principal = 200 + index * 20 + level * 10;
  const interest = principal * 0.05;
  return makeQuestion(rand, `Simple interest on $${principal} at 5% for 1 year is…`, `$${interest}`, [`$${principal}`, '$5', `$${interest + 5}`], `5% of ${principal} is ${interest}.`);
}

function sportsQuestion(rand, level, index) {
  const a = randInt(rand, 10, 20);
  const b = randInt(rand, 12, 22);
  const c = randInt(rand, 8, 18);
  if (index % 2 === 0) {
    const total = a + b + c;
    const mean = Number.isInteger(total / 3) ? total / 3 : (total / 3).toFixed(1);
    return makeQuestion(rand, `A player scores ${a}, ${b}, and ${c}. What is the mean score?`, mean, nearby(Number(mean), 1), `Add the scores and divide by 3.`);
  }
  return makeQuestion(rand, `Team A scored ${a} and Team B scored ${b}. What is the combined score?`, a + b, nearby(a + b, 1), `${a} + ${b} = ${a + b}.`);
}

function calendarQuestion(rand, level, index) {
  const banks = [
    ['How many days are in a leap-year February?', '29', ['28', '30', '31'], 'Leap years add February 29.'],
    ['How many days are in a common year?', '365', ['364', '366', '360'], 'A common year has 365 days.'],
    ['How many days are in a leap year?', '366', ['365', '364', '360'], 'Leap years have 366 days.'],
    ['If today is Monday, what day is it in 7 days?', 'Monday', ['Sunday', 'Tuesday', 'Friday'], 'Seven days later is the same weekday.'],
    ['If today is Wednesday, what day is it tomorrow?', 'Thursday', ['Tuesday', 'Friday', 'Monday'], 'The next day after Wednesday is Thursday.'],
    ['How many months have 31 days?', '7', ['6', '5', '4'], 'January, March, May, July, August, October, December.'],
    ['How many days are in April?', '30', ['31', '28', '29'], 'April has 30 days.'],
    ['A fortnight is how many days?', '14', ['7', '10', '21'], 'Two weeks.'],
    ['How many hours are in 2 days?', '48', ['24', '36', '12'], '2 × 24 = 48.'],
    ['If a trip starts June 1 and ends June 5, how many nights is that?', '4', ['5', '3', '6'], 'From the 1st to the 5th is 4 nights.'],
    ['What month comes after September?', 'October', ['August', 'November', 'December'], 'October follows September.'],
    ['How many weeks are in 21 days?', '3', ['2', '4', '7'], '21 ÷ 7 = 3.'],
    ['If yesterday was Friday, what day is tomorrow?', 'Sunday', ['Saturday', 'Monday', 'Friday'], 'Today is Saturday, so tomorrow is Sunday.'],
    ['How many days from March 1 to March 8?', '7', ['8', '6', '9'], 'The difference of the dates is 7 days.'],
    ['A quarter of a year is how many months?', '3', ['4', '2', '6'], '12 ÷ 4 = 3.'],
    ['How many minutes are in 3 hours?', '180', ['120', '90', '60'], '3 × 60 = 180.'],
    ['If New Year’s Day is January 1, what is the next day?', 'January 2', ['December 31', 'January 3', 'February 1'], 'The calendar advances one day.'],
    ['How many days are in the first half of a common year if January through June are counted? Use 31+28+31+30+31+30.', '181', ['180', '182', '365'], 'Those months total 181 days in a common year.'],
    ['What is the last day of a common-year February?', '28', ['29', '30', '31'], 'February 28.'],
    ['If a meeting is in 48 hours and it is now 9 a.m. Monday, when is the meeting?', '9 a.m. Wednesday', ['9 a.m. Tuesday', '9 p.m. Tuesday', '9 a.m. Thursday'], '48 hours is two full days.'],
    ['How many weekends are in 14 days if the span includes two Saturdays and two Sundays?', '2', ['1', '3', '4'], 'Two weeks contain two weekends.'],
  ];
  return fromBank(rand, banks, level, index);
}

function sequenceChallengeQuestion(rand, level, index) {
  if (index % 4 === 0) {
    const start = 3 + (level - 1) * 7 + index;
    return makeQuestion(rand, `Find the missing number: ${start}, ${start + 3}, __, ${start + 9}`, start + 6, nearby(start + 6, 1), `The pattern adds 3.`);
  }
  if (index % 4 === 1) {
    const n = 3 + (level - 1) * 7 + index;
    return makeQuestion(rand, `What is the next square after ${n}²?`, (n + 1) ** 2, nearby((n + 1) ** 2, 2), `${n + 1}² = ${(n + 1) ** 2}.`);
  }
  if (index % 4 === 2) {
    const start = 2 + (level - 1) * 7 + index;
    return makeQuestion(rand, `What comes next: ${start}, ${start + 4}, ${start + 10}, ${start + 18}, …?`, start + 28, nearby(start + 28, 2), 'Differences increase by 2 each time.');
  }
  const n = 2 + (level - 1) * 7 + index;
  return makeQuestion(rand, `What comes next: ${n}, ${n * 2}, ${n * 4}, ${n * 8}, …?`, n * 16, nearby(n * 16, n), 'Each term doubles.');
}

function mathPuzzleQuestion(rand, level, index) {
  const banks = [
    ['I am an odd number. Take away one letter and I become even. What number am I?', 'Seven', ['Nine', 'Five', 'Three'], 'Removing the s from seven leaves even.'],
    ['What has a head and a tail but no body?', 'A coin', ['A snake only', 'A river', 'A book'], 'A coin has heads and tails.'],
    ['Half of a number, minus 15, equals 0. What is the number?', '30', ['15', '45', '7.5'], 'Half the number is 15, so the number is 30.'],
    ['A bat and ball cost $1.10. The bat costs $1 more than the ball. How much is the ball?', '$0.05', ['$0.10', '$1.00', '$0.15'], 'If the ball is x, the bat is x+1 and 2x+1 = 1.10.'],
    ['How many times can you subtract 5 from 25?', 'Once', ['Five', 'Twenty-five', 'Zero'], 'After the first subtraction it is no longer 25.'],
    ['What is the next prime after 7?', '11', ['8', '9', '10'], '11 is the next prime.'],
    ['If you have 3 apples and take away 2, how many do you have?', '2', ['1', '3', '5'], 'You took 2, so you have those 2.'],
    ['Divide 30 by half and add 10. What do you get?', '70', ['25', '40', '15'], '30 ÷ 1/2 = 60, plus 10 is 70.'],
    ['What is half of 2, plus 2?', '3', ['2', '4', '1'], 'Half of 2 is 1, and 1 + 2 = 3.'],
    ['A farmer has 17 sheep. All but 9 run away. How many are left?', '9', ['8', '17', '0'], 'All but 9 means 9 remain.'],
    ['Which number equals twice the product of its digits 3 and 6?', '36', ['24', '48', '12'], '3 × 6 = 18, and 2 × 18 = 36.'],
    ['How many months have 28 days?', '12', ['1', '2', '11'], 'Every month has at least 28 days.'],
    ['You take 2 apples from a bowl. How many apples do you then hold?', '2', ['1', '3', '0'], 'You hold the 2 apples you took.'],
    ['What is the smallest positive integer that is divisible by 1 through 5?', '60', ['30', '20', '120'], 'LCM of 1,2,3,4,5 is 60.'],
    ['A clock shows 3:15. What is the smaller angle between hour and minute hands?', '7.5°', ['0°', '15°', '30°'], 'At 3:15 the hour hand has moved 7.5° past 3.'],
    ['If 5 machines make 5 widgets in 5 minutes, how long for 100 machines to make 100 widgets?', '5 minutes', ['100 minutes', '20 minutes', '1 minute'], 'Each machine still needs 5 minutes.'],
    ['What number do you get if you multiply all numbers on a phone keypad?', '0', ['45', '362880', '1'], 'The keypad includes 0.'],
    ['A three-digit number has ones digit 4, tens digit 5 more than that, and hundreds digit 8 less than the tens digit. What is the number?', '194', ['149', '941', '419'], 'The digits are 1, 9, and 4.'],
    ['What is 99 + 9/9?', '100', ['99', '108', '90'], '9/9 = 1, so 99 + 1 = 100.'],
    ['Two ropes each burn in 60 minutes, but not at a steady rate. What time can you measure with both ropes?', '45 minutes', ['30 minutes only', '60 minutes only', '15 minutes only'], 'Light both ends of one rope and one end of the other. When the first rope finishes, light the other end of the second rope.'],
    ['What is the product of all integers from −3 to 3 inclusive?', '0', ['36', '−36', '6'], 'The product includes 0.'],
  ];
  return fromBank(rand, banks, level, index);
}

function riddleQuestion(rand, level, index) {
  const banks = [
    ['The more you take, the more you leave behind. What are they?', 'Footsteps', ['Coins', 'Apples', 'Hours'], 'Each step leaves a footprint.'],
    ['What gets wetter as it dries?', 'A towel', ['A puddle', 'A river', 'Rain'], 'A towel dries by taking water.'],
    ['What has keys but cannot open locks?', 'A piano', ['A map', 'A door', 'A clock'], 'Piano keys.'],
    ['What has a neck but no head?', 'A bottle', ['A shirt only', 'A river', 'A guitar only'], 'A bottle has a neck.'],
    ['What comes once in a minute, twice in a moment, but never in a thousand years?', 'The letter M', ['Time', 'A second', 'The moon'], 'Count the letter M.'],
    ['Forward I am heavy, backward I am not. What am I?', 'Ton', ['Not', 'Ten', 'One'], 'Ton reversed is not.'],
    ['What can travel around the world while staying in a corner?', 'A stamp', ['A plane', 'A cloud', 'A coin'], 'A postage stamp stays on the envelope corner.'],
    ['I speak without a mouth and hear without ears. What am I?', 'An echo', ['A book', 'A clock', 'A shadow'], 'An echo answers sound.'],
    ['What has hands but cannot clap?', 'A clock', ['A glove', 'A statue', 'A tree'], 'Clock hands.'],
    ['The more of this there is, the less you see. What is it?', 'Darkness', ['Light', 'Fog only', 'Smoke only'], 'More darkness means less sight.'],
    ['What goes up but never comes down?', 'Your age', ['A ball', 'Rain', 'A kite'], 'Age only increases.'],
    ['What grooming tool has many teeth but cannot bite?', 'A comb', ['A brush with no teeth', 'A towel', 'A bar of soap'], 'A comb has teeth that do not bite.'],
    ['What building has the most stories?', 'A library', ['A skyscraper', 'A barn', 'A tent'], 'Stories means tales.'],
    ['What is full of holes but still holds water?', 'A sponge', ['A net', 'A sieve', 'A basket'], 'A sponge holds water in its holes.'],
    ['What can you catch but not throw?', 'A cold', ['A ball', 'A fish', 'A bus'], 'You catch a cold.'],
    ['What runs but never walks?', 'A river', ['A person', 'A clock hand', 'A dog'], 'A river runs.'],
    ['What has one eye but cannot see?', 'A needle', ['A camera', 'A storm', 'A potato only'], 'The eye of a needle.'],
    ['If you drop me I may crack, but if you smile I smile back. What am I?', 'A mirror', ['A towel', 'A clock', 'A spoon drawer'], 'A mirror reflects a smile.'],
    ['What belongs to you but others use it more?', 'Your name', ['Your phone', 'Your shoes', 'Your keys'], 'People say your name more than you do.'],
    ['What is always in front of you but cannot be seen?', 'The future', ['Your nose', 'The past', 'A shadow'], 'The future is ahead and unseen.'],
    ['What invention lets you look through a wall?', 'A window', ['A door', 'A mirror', 'A camera'], 'A window is a see-through opening in a wall.'],
  ];
  return fromBank(rand, banks, level, index);
}

function sudokuQuestion(rand, level, index) {
  const banks = [
    ['In a 4×4 Sudoku, each row must contain the digits…', '1 through 4 once each', ['1 through 9', 'Only even digits', 'Any digits'], 'A 4×4 grid uses 1–4.'],
    ['A standard Sudoku grid is…', '9×9', ['4×4 only', '8×8', '10×10'], 'Classic Sudoku is 9 by 9.'],
    ['Each 3×3 box in standard Sudoku must contain…', '1 through 9 once each', ['Only odd numbers', 'The same digit', 'Letters'], 'Rows, columns, and boxes all use 1–9 once.'],
    ['If a row already has 1,2,3,4,5,6,7,8, the missing digit is…', '9', ['1', '8', '0'], 'Only 9 is left.'],
    ['Can a Sudoku digit repeat in a column?', 'No', ['Yes', 'Only 9', 'Only in the last row'], 'Columns cannot repeat digits.'],
    ['A naked single is a cell with…', 'Only one possible digit', ['Two possible digits', 'No possible digit', 'Every digit possible'], 'All other candidates are eliminated.'],
    ['In 4×4 Sudoku, boxes are…', '2×2', ['3×3', '1×4', '4×4'], 'Four 2×2 boxes fill the grid.'],
    ['If a 2×2 box already has 1, 2, and 3, the last cell is…', '4', ['1', '2', '3'], 'The missing digit is 4.'],
    ['Sudoku is solved using…', 'Logic, not arithmetic of the givens', ['Adding rows to 45 always as the only rule', 'Multiplying cells', 'Random guesses only'], 'The rules are placement constraints.'],
    ['A hidden single is a digit that can go in…', 'Only one cell of a unit', ['Every cell', 'No cell', 'Two cells only always'], 'The digit is hidden among other candidates but has one legal home.'],
    ['If two cells in a row can only be 3 and 7, those digits are a…', 'Naked pair', ['Single', 'X-wing only', 'Box'], 'The pair locks 3 and 7 out of other cells in the row.'],
    ['A completed Sudoku row sums to…', '45', ['36', '9', '81'], '1+…+9 = 45.'],
    ['The center cell of a 9×9 Sudoku is in how many units? Row, column, box.', '3', ['1', '2', '9'], 'Every cell belongs to a row, a column, and a box.'],
    ['If a candidate conflicts with a given in its row, it is…', 'Eliminated', ['Forced', 'Doubled', 'Ignored'], 'Givens remove conflicting candidates.'],
    ['A valid Sudoku puzzle has…', 'Exactly one solution', ['Many solutions', 'No solution', 'A solution only if guessed'], 'Uniqueness is part of a proper puzzle.'],
    ['In 4×4 Sudoku, the digit 4 in row 1 means other row-1 cells…', 'Cannot be 4', ['Must be 4', 'Must be 1', 'Can still be 4'], 'No repeats in the row.'],
    ['Scanning a row for a missing digit is a…', 'Cross-hatching check', ['Guess', 'Arithmetic mean', 'Magic square sum'], 'You look across units that share the digit.'],
    ['If a box needs a 5 and only one cell can take it, that cell is…', '5', ['Empty', 'A different digit', 'Unknown forever'], 'The hidden or naked single places 5.'],
    ['Sudoku digits are symbols; you do not…', 'Add them as the solving method', ['Place them', 'Check uniqueness', 'Use candidates'], 'The numbers are labels for constraints.'],
    ['A cell with candidates 2 and 8 is not yet…', 'Solved', ['Empty of candidates', 'Outside the grid', 'A given'], 'It still has two possibilities.'],
    ['The first step on a new Sudoku is usually to…', 'Fill obvious singles', ['Guess the center', 'Add every row', 'Ignore the boxes'], 'Start with forced placements.'],
  ];
  return fromBank(rand, banks, level, index);
}

function matchstickQuestion(rand, level, index) {
  const banks = [
    ['How many matchsticks make the digit 8 in seven-segment style?', '7', ['6', '5', '4'], '8 uses all seven segments.'],
    ['How many matchsticks make the digit 1 in seven-segment style?', '2', ['1', '3', '4'], '1 uses two vertical sticks.'],
    ['How many matchsticks make the digit 7 in seven-segment style?', '3', ['2', '4', '5'], '7 uses the top and two right sticks.'],
    ['Moving one stick, VI can become…', 'IV or XI depending on the move', ['VIII only', 'III only', 'XX'], 'Classic one-stick moves change VI into nearby Roman numerals.'],
    ['To fix 6 + 4 = 4 by moving one stick, a common correction is…', '6 + 4 = 10', ['6 + 4 = 11', '0 + 4 = 4', '6 − 4 = 4'], 'Changing the last 4 into 10, or another valid one-stick fix, restores equality. 6+4=10 is the usual target equation.'],
    ['The equation 5 + 5 + 5 = 550 is wrong. A famous one-stick move makes…', '545 + 5 = 550', ['5 + 5 + 5 = 15', '55 + 5 = 60', '5 + 55 = 60'], 'Moving a stick turns the first 5 into 545-style Roman or segment forms; the well-known fix is 545 + 5 = 550.'],
    ['How many sticks does the digit 0 use?', '6', ['5', '7', '4'], '0 is a rectangle of six sticks.'],
    ['How many sticks does the digit 4 use?', '4', ['3', '5', '6'], '4 uses two left/top pieces and two right pieces in the usual seven-segment drawing.'],
    ['A square made of matchsticks uses how many sticks?', '4', ['3', '5', '8'], 'One square has four sides.'],
    ['Two squares in a row sharing a side use how many sticks?', '7', ['8', '6', '5'], 'The shared side is counted once.'],
    ['If you remove one stick from 8 you can make…', '0, 6, 9, or others depending on the stick', ['Only 1', 'Only 4', 'Only 7'], 'Removing a segment from 8 yields another digit.'],
    ['XI + I = X is false. Moving one stick can make…', 'X + I = XI', ['XI + I = XII', 'X + I = IX', 'I + I = X'], 'Move the leading I of XI to the right side.'],
    ['How many matchsticks are needed for three separate squares?', '12', ['9', '8', '16'], '3 × 4 = 12 if they share no sides.'],
    ['A matchstick plus sign is usually made of how many sticks?', '2', ['1', '3', '4'], 'Plus is one horizontal and one vertical stick.'],
    ['The digit 9 uses how many seven-segment sticks?', '6', ['5', '7', '4'], '9 is like 8 without the bottom-left stick, so 6? Standard 9 uses 6 segments: all except bottom-left. Yes 6.'],
    ['The digit 6 uses how many seven-segment sticks?', '6', ['5', '7', '4'], '6 is 8 without the top-right stick.'],
    ['Moving a stick changes a puzzle only if the new figure…', 'Uses the same sticks in a legal equation', ['Adds extra sticks', 'Removes the equals sign', 'Ignores digits'], 'The stick count stays the same.'],
    ['IV = III − I is false. One correction by moving a stick is…', 'IV = III + I', ['IV = II + I', 'VI = III + I', 'IV = IV'], 'Change the minus into a plus.'],
    ['How many sticks make an equals sign?', '2', ['1', '3', '4'], 'Equals is two horizontal sticks.'],
    ['A triangle of matchsticks uses how many sticks?', '3', ['2', '4', '6'], 'Three sides.'],
    ['If four triangles share sides in a larger triangle divided in four, stick counts drop because…', 'Shared sides are reused', ['Sticks disappear', 'Triangles need no sides', 'The puzzle ignores geometry'], 'Sharing reduces the total.'],
  ];
  return fromBank(rand, banks, level, index);
}

function visualQuestion(rand, level, index) {
  const square = 2 + (level - 1) * 7 + index;
  const triangle = 1 + index + (level % 3);
  if (index % 3 === 0) {
    return makeQuestion(rand, `If □ + □ = ${square * 2}, what is □?`, square, nearby(square, 1), `Two equal squares make ${square * 2}, so each is ${square}.`);
  }
  if (index % 3 === 1) {
    return makeQuestion(
      rand,
      `If □ + □ = ${square * 2} and □ + △ = ${square + triangle}, what is △?`,
      triangle,
      nearby(triangle, 1).concat([String(square)]),
      `□ is ${square}, so △ is ${triangle}.`
    );
  }
  return makeQuestion(
    rand,
    `A square is ${square} and a triangle is ${triangle}. What is □ + △?`,
    square + triangle,
    nearby(square + triangle, 1),
    `${square} + ${triangle} = ${square + triangle}.`
  );
}

function magicSquareQuestion(rand, level, index) {
  const banks = [
    ['A 3×3 magic square using 1–9 has magic constant…', '15', ['12', '18', '9'], 'Each row sums to 15.'],
    ['The center of a 3×3 magic square with 1–9 is…', '5', ['1', '9', '8'], 'The center is the middle value, 5.'],
    ['Rows, columns, and diagonals of a magic square all…', 'Sum to the same number', ['Multiply to 1', 'Contain only odds', 'Increase by 1'], 'That shared sum is the magic constant.'],
    ['If a 3×3 magic square row is 2, 7, 6, the sum is…', '15', ['14', '16', '13'], '2+7+6 = 15.'],
    ['In the classic 1–9 magic square, the four corners are…', 'Even numbers', ['Odd numbers', 'Only primes', 'Only multiples of 5'], 'The corners are 4, 2, 6, and 8 in the usual arrangement.'],
    ['How many cells are in a 3×3 magic square?', '9', ['6', '8', '12'], '3 × 3 = 9.'],
    ['The numbers 1 through 9 sum to…', '45', ['36', '40', '50'], 'So three rows sum to 45, and each row is 15.'],
    ['If the top row of a magic square is 8, 1, 6, the magic constant is…', '15', ['14', '16', '8'], '8+1+6 = 15.'],
    ['A magic square uses each allowed number…', 'Once', ['Twice', 'Never', 'In every row'], 'No repeats.'],
    ['If two cells in a magic row are 4 and 9 and the constant is 15, the third is…', '2', ['3', '1', '5'], '15 − 4 − 9 = 2.'],
    ['The main diagonal of the Lo Shu square can be…', '4, 5, 6', ['1, 2, 3', '9, 9, 9', '2, 2, 2'], 'One standard diagonal is 4-5-6 or 2-5-8 depending on orientation.'],
    ['A 4×4 magic square using 1–16 has magic constant…', '34', ['30', '16', '64'], 'The formula n(n²+1)/2 gives 34 for n = 4.'],
    ['If the center of a 3×3 magic square were not 5, the square using 1–9…', 'Could not be magic', ['Would still work', 'Would sum to 20', 'Would ignore diagonals'], 'The center is forced to be 5.'],
    ['Magic squares are an example of…', 'A number puzzle with equal sums', ['A sorting algorithm', 'A probability tree', 'A derivative'], 'The puzzle is about placement and sums.'],
    ['If a column is 6, 1, 8, it matches the magic constant…', '15', ['14', '16', '21'], '6+1+8 = 15.'],
    ['Rotating a magic square by 90° produces…', 'Another magic square', ['A non-magic grid', 'A Sudoku', 'A prime list'], 'Rotation preserves the equal sums.'],
    ['The opposite edge centers of Lo Shu are pairs that sum with 5 to…', '15', ['10', '12', '18'], 'Each line through the center sums to 15.'],
    ['Can a magic square contain the same number twice?', 'No', ['Yes', 'Only 5', 'Only on diagonals'], 'Classic magic squares use distinct entries.'],
    ['If the bottom row must sum to 15 and shows 4, 9, __, the blank is…', '2', ['3', '1', '5'], '15 − 13 = 2.'],
    ['Durer’s 4×4 square is famous because it is…', 'A magic square', ['A Sudoku', 'A calendar only', 'A prime table'], 'Albrecht Dürer included a 4×4 magic square in Melencolia I.'],
    ['The formula for the magic constant of an n×n square using 1 to n² is…', 'n(n² + 1)/2', ['n²', 'n(n + 1)/2', '2n'], 'That is the standard constant.'],
  ];
  return fromBank(rand, banks, level, index);
}

function logicChallengeQuestion(rand, level, index) {
  return logicQuestion(rand, level, index);
}

export const MATH_BUILDERS = {
  'Place Value': digitValueQuestion,
  'Rounding Numbers': roundingQuestion,
  'Prime Numbers': primeQuestion,
  'Factors & Multiples': factorQuestion,
  'Order of Operations': pemdasQuestion,
  'Negative Numbers': negativeQuestion,
  'Square Roots': squareRootQuestion,
  'Cube Numbers': cubeQuestion,
  'Scientific Notation': scientificQuestion,
  'Absolute Value': absoluteQuestion,
  Sequences: sequenceQuestion,
  'Mathematical Logic': logicQuestion,
  'Set Theory': setQuestion,
  'Venn Diagrams': vennQuestion,
  'Unit Conversion': unitQuestion,
  'Perimeter & Area': perimeterAreaQuestion,
  'Surface Area': surfaceQuestion,
  Volume: volumeQuestion,
  Angles: angleQuestion,
  Symmetry: symmetryQuestion,
  Transformations: transformQuestion,
  Congruence: congruenceQuestion,
  Similarity: similarityQuestion,
  Fractions: fractionSubjectQuestion,
  Geometry: geometrySubjectQuestion,
  Trigonometry: trigSubjectQuestion,
  Probability: probabilitySubjectQuestion,
  'Advanced Algebra': advancedAlgebraQuestion,
  'Complex Numbers': complexSubjectQuestion,
  'Conic Sections': conicQuestion,
  Matrices: matrixSubjectQuestion,
  Vectors: vectorSubjectQuestion,
  'Sequences & Series': seriesSubjectQuestion,
  Permutations: permutationQuestion,
  Combinations: combinationSubjectQuestion,
  'Binomial Theorem': binomialQuestion,
  'Number Theory': numberTheoryQuestion,
  'Mathematical Induction': inductionQuestion,
  'Discrete Mathematics': discreteQuestion,
  'Linear Programming': linearProgrammingQuestion,
  Precalculus: precalcQuestion,
  Functions: precalcQuestion,
  Continuity: continuityQuestion,
  'Differentiation Rules': diffRulesQuestion,
  'Implicit Differentiation': implicitQuestion,
  'Applications of Derivatives': applicationsQuestion,
  'Maxima and Minima': maximaQuestion,
  'Related Rates': relatedRatesQuestion,
  'Definite Integrals': definiteQuestion,
  'Integration Techniques': integrationTechQuestion,
  'Area Under Curves': areaUnderQuestion,
  'Volumes of Revolution': revolutionQuestion,
  'Partial Derivatives': partialQuestion,
  'Multivariable Calculus': multivariableQuestion,
  'Parametric Equations': parametricQuestion,
  'Polar Coordinates': polarQuestion,
  'Everyday Math': everydayQuestion,
  'Mental Math': mentalQuestion,
  'Real-Life Percentages': percentLifeQuestion,
  'Shopping Math': shoppingQuestion,
  'Travel Math': travelQuestion,
  'Cooking Math': cookingQuestion,
  'Business Math': businessQuestion,
  'Personal Finance Math': financeQuestion,
  'Sports Math': sportsQuestion,
  'Calendar Math': calendarQuestion,
  'Number Sequence Challenges': sequenceChallengeQuestion,
  'Math Puzzles': mathPuzzleQuestion,
  'Math Riddles': riddleQuestion,
  'Sudoku & Number Puzzles': sudokuQuestion,
  'Matchstick Math Puzzles': matchstickQuestion,
  'Visual Math Puzzles': visualQuestion,
  'Magic Squares': magicSquareQuestion,
  'Logic Challenges': logicChallengeQuestion,
};
