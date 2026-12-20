export const HUNGER_GAMES_DISTRICT_QUIZ_PATH = '/hunger-games-district-quiz';

export type DistrictId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface DistrictResult {
  id: DistrictId;
  name: string;
  industry: string;
  headline: string;
  personality: string;
  traits: string[];
  strengths: string[];
}

export interface DistrictChoice {
  label: string;
  scores: Partial<Record<DistrictId, number>>;
}

export interface DistrictQuestion {
  prompt: string;
  choices: DistrictChoice[];
}

export const DISTRICT_RESULTS: DistrictResult[] = [
  {
    id: 1,
    name: 'District 1',
    industry: 'Luxury and craftsmanship',
    headline: 'You belong to District 1 — Luxury and craftsmanship.',
    personality:
      'You notice finish, presentation, and the extra care that makes ordinary work feel special. You like a clear goal and the satisfaction of doing it well enough that other people notice.',
    traits: ['Ambitious', 'Polished', 'Goal-focused', 'Proud of skilled work'],
    strengths: [
      'Turning a rough idea into something finished',
      'Staying motivated when the standard is high',
      'Presenting a plan so other people can follow it',
    ],
  },
  {
    id: 2,
    name: 'District 2',
    industry: 'Masonry and defence',
    headline: 'You belong to District 2 — Masonry and defence.',
    personality:
      'You are steady under pressure and willing to take the hard job. You think in structures: what holds, what protects, and what the group needs from you when the situation gets serious.',
    traits: ['Determined', 'Protective', 'Disciplined', 'Direct'],
    strengths: [
      'Holding a plan together when others hesitate',
      'Making a practical defence before a problem grows',
      'Taking responsibility in a tense moment',
    ],
  },
  {
    id: 3,
    name: 'District 3',
    industry: 'Technology and electronics',
    headline: 'You belong to District 3 — Technology.',
    personality:
      'You are curious, analytical, and happiest when you understand how something works. You solve problems by testing an idea, checking the result, and trying a cleaner method.',
    traits: ['Curious', 'Analytical', 'Inventive', 'Precise'],
    strengths: [
      'Finding the fault in a system',
      'Explaining a complicated idea in plain steps',
      'Building a tool that saves the group time',
    ],
  },
  {
    id: 4,
    name: 'District 4',
    industry: 'Fishing and the sea',
    headline: 'You belong to District 4 — Fishing and the sea.',
    personality:
      'You read changing conditions quickly and stay useful when the ground is unfamiliar. You are independent, observant, and comfortable working with what the day actually provides.',
    traits: ['Adaptable', 'Observant', 'Independent', 'Patient'],
    strengths: [
      'Finding food and supplies in a new place',
      'Staying calm when conditions change',
      'Working alone without losing track of the group',
    ],
  },
  {
    id: 5,
    name: 'District 5',
    industry: 'Power and energy',
    headline: 'You belong to District 5 — Power and energy.',
    personality:
      'You keep systems running. You notice what everything else depends on, and you would rather fix the source of a problem than keep patching the symptoms.',
    traits: ['Reliable', 'Systematic', 'Alert', 'Practical'],
    strengths: [
      'Keeping an essential system working',
      'Spotting the weak point before it fails',
      'Staying useful during a long, quiet watch',
    ],
  },
  {
    id: 6,
    name: 'District 6',
    industry: 'Transportation',
    headline: 'You belong to District 6 — Transportation.',
    personality:
      'You think in routes, timing, and the next safe move. You are good at getting people and information from one place to another without wasting the chance.',
    traits: ['Mobile', 'Quick-thinking', 'Coordinated', 'Aware of timing'],
    strengths: [
      'Finding a workable route through unfamiliar ground',
      'Moving a group without losing anyone',
      'Changing plans when the first path closes',
    ],
  },
  {
    id: 7,
    name: 'District 7',
    industry: 'Lumber and forestry',
    headline: 'You belong to District 7 — Lumber and forestry.',
    personality:
      'You are resourceful and most at ease when you can work with your hands and your surroundings. You prefer a clear task, open air, and the freedom to solve a problem in your own way.',
    traits: ['Resourceful', 'Independent', 'Hardworking', 'Grounded'],
    strengths: [
      'Making shelter or tools from what is nearby',
      'Staying oriented in a forest or wild place',
      'Working steadily without needing an audience',
    ],
  },
  {
    id: 8,
    name: 'District 8',
    industry: 'Textiles',
    headline: 'You belong to District 8 — Textiles.',
    personality:
      'You are a maker. You see how separate pieces can become something useful, and you have the patience to repair, reshape, and finish what other people would throw away.',
    traits: ['Creative', 'Patient', 'Dexterous', 'Practical'],
    strengths: [
      'Repairing gear so it lasts another day',
      'Turning spare material into something the group can use',
      'Noticing small details that change the result',
    ],
  },
  {
    id: 9,
    name: 'District 9',
    industry: 'Grain',
    headline: 'You belong to District 9 — Grain.',
    personality:
      'You think ahead about stores, seasons, and what the group will need later. You are steady, practical, and good at turning patient work into something that feeds everyone.',
    traits: ['Steady', 'Farsighted', 'Practical', 'Consistent'],
    strengths: [
      'Planning supplies before they run low',
      'Keeping a routine when the days blur together',
      'Sharing work so the whole group can eat',
    ],
  },
  {
    id: 10,
    name: 'District 10',
    industry: 'Livestock',
    headline: 'You belong to District 10 — Livestock.',
    personality:
      'You are responsible for living things and for the daily care other people overlook. You stay calm around nervous creatures and people, and you notice when something is wrong before it becomes a crisis.',
    traits: ['Caring', 'Watchful', 'Patient', 'Dependable'],
    strengths: [
      'Keeping a group healthy through ordinary care',
      'Reading mood and warning signs early',
      'Doing the unglamorous work that keeps everyone going',
    ],
  },
  {
    id: 11,
    name: 'District 11',
    industry: 'Agriculture',
    headline: 'You belong to District 11 — Agriculture.',
    personality:
      'You are grounded and generous with useful help. You understand growing things, shared work, and the difference between a quick fix and a harvest that lasts.',
    traits: ['Helpful', 'Patient', 'Grounded', 'Community-minded'],
    strengths: [
      'Finding food and knowing what is safe to use',
      'Helping a group work as one team',
      'Waiting for the right moment instead of rushing a result',
    ],
  },
  {
    id: 12,
    name: 'District 12',
    industry: 'Coal mining',
    headline: 'You belong to District 12 — Coal mining.',
    personality:
      'You are resilient and resourceful in tight places. You do not need perfect conditions to keep going, and you protect the people beside you when the work is hard and the margin is thin.',
    traits: ['Resilient', 'Loyal', 'Brave', 'Resourceful'],
    strengths: [
      'Staying calm in a dark or confined situation',
      'Enduring a long effort without dropping the task',
      'Looking after the people closest to you',
    ],
  },
];

export const DISTRICT_QUESTIONS: DistrictQuestion[] = [
  {
    prompt: 'What describes you best?',
    choices: [
      { label: 'Creative and ambitious', scores: { 1: 3 } },
      { label: 'Brave and determined', scores: { 2: 3 } },
      { label: 'Curious and analytical', scores: { 3: 3 } },
      { label: 'Independent and resourceful', scores: { 7: 3 } },
    ],
  },
  {
    prompt: 'What would be your strongest survival skill?',
    choices: [
      { label: 'Building useful tools', scores: { 2: 3 } },
      { label: 'Finding food and resources', scores: { 11: 3 } },
      { label: 'Planning and strategy', scores: { 5: 3 } },
      { label: 'Staying calm under pressure', scores: { 12: 3 } },
    ],
  },
  {
    prompt: 'Which environment would you prefer?',
    choices: [
      { label: 'A busy city', scores: { 1: 3 } },
      { label: 'A quiet forest', scores: { 7: 3 } },
      { label: 'A coastal community', scores: { 4: 3 } },
      { label: 'A peaceful countryside', scores: { 9: 3 } },
    ],
  },
  {
    prompt: 'What role do you naturally take in a team?',
    choices: [
      { label: 'The leader', scores: { 2: 3 } },
      { label: 'The problem solver', scores: { 3: 3 } },
      { label: 'The protector', scores: { 12: 3 } },
      { label: 'The creative thinker', scores: { 8: 3 } },
    ],
  },
  {
    prompt: 'What motivates you most?',
    choices: [
      { label: 'Recognition', scores: { 1: 3 } },
      { label: 'Freedom', scores: { 4: 3 } },
      { label: 'Knowledge', scores: { 3: 3 } },
      { label: 'Helping others', scores: { 10: 3 } },
    ],
  },
  {
    prompt: 'Which challenge would you enjoy most?',
    choices: [
      { label: 'Solving a technical problem', scores: { 3: 3 } },
      { label: 'Navigating an unfamiliar place', scores: { 6: 3 } },
      { label: 'Creating something useful', scores: { 8: 3 } },
      { label: 'Developing a winning strategy', scores: { 2: 3 } },
    ],
  },
  {
    prompt: 'How would you spend a free afternoon?',
    choices: [
      { label: 'Finishing something that looks impressive', scores: { 1: 3 } },
      { label: 'Going somewhere new', scores: { 6: 3 } },
      { label: 'Helping with shared daily work', scores: { 11: 3 } },
      { label: 'Doing steady physical work', scores: { 12: 3 } },
    ],
  },
  {
    prompt: 'Where do you recharge?',
    choices: [
      { label: 'On the move, going somewhere new', scores: { 6: 3 } },
      { label: 'Among trees, away from noise', scores: { 7: 3 } },
      { label: 'By the water', scores: { 4: 3 } },
      { label: 'In a quiet room, figuring out how things work', scores: { 5: 3 } },
    ],
  },
  {
    prompt: 'Which task feels most like you?',
    choices: [
      { label: 'Looking after others through the day', scores: { 10: 3 } },
      { label: 'Keeping an essential system running', scores: { 5: 3 } },
      { label: 'Mending or making something by hand', scores: { 8: 3 } },
      { label: 'Sorting supplies and checking what is left', scores: { 9: 3 } },
    ],
  },
  {
    prompt: 'What do friends usually ask you for?',
    choices: [
      { label: 'Help getting somewhere', scores: { 6: 3 } },
      { label: 'A calm head in a hard moment', scores: { 12: 3 } },
      { label: 'Help repairing something worn', scores: { 8: 3 } },
      { label: 'Advice about what to save and share', scores: { 11: 3 } },
    ],
  },
  {
    prompt: 'When a plan starts to fail, what do you do first?',
    choices: [
      { label: 'Check whether the essential tools still work', scores: { 5: 3 } },
      { label: 'Stay useful even when the day changes', scores: { 4: 3 } },
      { label: 'Make sure the people who need care are safe', scores: { 10: 3 } },
      { label: 'Think about what the group will need next', scores: { 9: 3 } },
    ],
  },
  {
    prompt: 'Which compliment fits you best?',
    choices: [
      { label: 'You are at home away from crowds', scores: { 7: 3 } },
      { label: 'You take care of what a group depends on', scores: { 11: 3 } },
      { label: 'You notice when someone needs help', scores: { 10: 3 } },
      { label: 'You think ahead about what people will need', scores: { 9: 3 } },
    ],
  },
];

export function scoreDistrictAnswers(answers: number[]): DistrictResult {
  const totals = new Map<DistrictId, number>();
  for (const district of DISTRICT_RESULTS) totals.set(district.id, 0);

  answers.forEach((choiceIndex, questionIndex) => {
    const choice = DISTRICT_QUESTIONS[questionIndex]?.choices[choiceIndex];
    if (!choice) return;
    for (const [district, points] of Object.entries(choice.scores)) {
      const id = Number(district) as DistrictId;
      totals.set(id, (totals.get(id) ?? 0) + (points ?? 0));
    }
  });

  let winner = DISTRICT_RESULTS[0];
  let best = -1;
  let bestLatest = -1;
  const latest = new Map<DistrictId, number>();

  answers.forEach((choiceIndex, questionIndex) => {
    const choice = DISTRICT_QUESTIONS[questionIndex]?.choices[choiceIndex];
    if (!choice) return;
    for (const district of Object.keys(choice.scores)) {
      latest.set(Number(district) as DistrictId, questionIndex);
    }
  });

  for (const district of DISTRICT_RESULTS) {
    const score = totals.get(district.id) ?? 0;
    const scoredAt = latest.get(district.id) ?? -1;
    if (score > best || (score === best && scoredAt > bestLatest)) {
      best = score;
      bestLatest = scoredAt;
      winner = district;
    }
  }
  return winner;
}

export function getDistrictResult(id: DistrictId): DistrictResult {
  return DISTRICT_RESULTS.find((district) => district.id === id) ?? DISTRICT_RESULTS[0];
}
