export function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rand, min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}

export function pick(rand, items) {
  return items[randInt(rand, 0, items.length - 1)];
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function uniqueChoices(correct, wrongs) {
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

export function makeQuestion(rand, prompt, correct, wrongs, explanation) {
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

export function nearby(correct, spread = 2) {
  const n = Number(correct);
  if (!Number.isFinite(n)) return [`${correct}0`, `Not ${correct}`, 'None'];
  return [n + spread, n - spread, n + spread + 1, n + 1, n - 1, n * 2]
    .filter((value) => value !== n)
    .map(String);
}

export function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

export function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i += 1) {
    if (n % i === 0) return false;
  }
  return true;
}

export function fromBank(rand, bank, level, index) {
  const item = bank[(level - 1) * 7 + index] || bank[index % bank.length];
  const [prompt, correct, wrongs, explanation] = item;
  return makeQuestion(rand, prompt, correct, wrongs, explanation);
}

export function assertQuiz(quiz) {
  if (quiz.levels.length !== 3) throw new Error(`${quiz.slug}: need 3 levels`);
  const prompts = new Set();
  for (const level of quiz.levels) {
    if (level.questions.length !== 7) throw new Error(`${quiz.slug}: level ${level.level} needs 7 questions`);
    for (const question of level.questions) {
      if (question.choices.length !== 4) throw new Error(`${quiz.slug}: need 4 choices`);
      if (new Set(question.choices).size !== 4) {
        throw new Error(`${quiz.slug}: duplicate choices in ${question.prompt}`);
      }
      if (question.answerIndex < 0 || question.answerIndex > 3) {
        throw new Error(`${quiz.slug}: bad answer`);
      }
      if (prompts.has(question.prompt)) {
        throw new Error(`${quiz.slug}: duplicate prompt ${question.prompt}`);
      }
      prompts.add(question.prompt);
    }
  }
}
