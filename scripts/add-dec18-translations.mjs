import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'data', 'word-translations.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const LANGS = [
  { code: 'es', language: 'Spanish', nativeName: 'Español' },
  { code: 'fr', language: 'French', nativeName: 'Français' },
  { code: 'de', language: 'German', nativeName: 'Deutsch' },
  { code: 'hi', language: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'pt', language: 'Portuguese', nativeName: 'Português' },
  { code: 'it', language: 'Italian', nativeName: 'Italiano' },
  { code: 'ja', language: 'Japanese', nativeName: '日本語' },
  { code: 'zh', language: 'Chinese', nativeName: '中文' },
  { code: 'ar', language: 'Arabic', nativeName: 'العربية' },
  { code: 'ru', language: 'Russian', nativeName: 'Русский' },
  { code: 'ko', language: 'Korean', nativeName: '한국어' },
  { code: 'nl', language: 'Dutch', nativeName: 'Nederlands' },
  { code: 'tr', language: 'Turkish', nativeName: 'Türkçe' },
  { code: 'bn', language: 'Bengali', nativeName: 'বাংলা' },
];

const GLOSS = {
  TOWING: {
    es: 'remolcando / remolque',
    fr: 'remorquage / en train de remorquer',
    de: 'abschleppen / Abschleppen',
    hi: 'खींचना / टो करना',
    pt: 'rebocando / reboque',
    it: 'traino / rimorchio',
    ja: 'けん引している',
    zh: '拖曳 / 牵引',
    ar: 'قطر / سحب مركبة',
    ru: 'буксировка',
    ko: '견인하는',
    nl: 'slepen / wegslepen',
    tr: 'çekme / yedekte çekmek',
    bn: 'টো করা / টেনে নেওয়া',
  },
  ASSOCIATION: {
    es: 'asociación',
    fr: 'association',
    de: 'Vereinigung / Assoziation',
    hi: 'संघ / संगठन',
    pt: 'associação',
    it: 'associazione',
    ja: '協会 / 団体',
    zh: '协会 / 联合',
    ar: 'جمعية / رابطة',
    ru: 'ассоциация / объединение',
    ko: '협회 / 연합',
    nl: 'vereniging / associatie',
    tr: 'dernek / birlik',
    bn: 'সমিতি / সংঘ',
  },
  NONSENSICAL: {
    es: 'absurdo / sin sentido',
    fr: 'absurde / dénué de sens',
    de: 'unsinnig / absurd',
    hi: 'बेतुका / निरर्थक',
    pt: 'absurdo / sem sentido',
    it: 'assurdo / privo di senso',
    ja: 'ばかげた / 無意味な',
    zh: '荒谬的 / 无意义的',
    ar: 'سخيف / بلا معنى',
    ru: 'бессмысленный / абсурдный',
    ko: '터무니없는 / 무의미한',
    nl: 'onzinnig / absurd',
    tr: 'saçma / anlamsız',
    bn: 'অযৌক্তিক / অর্থহীন',
  },
  EUPHEMISMS: {
    es: 'eufemismos',
    fr: 'euphémismes',
    de: 'Euphemismen',
    hi: 'सुशब्द / व्यंजनात्मक शब्द',
    pt: 'eufemismos',
    it: 'eufemismi',
    ja: '婉曲表現',
    zh: '委婉语',
    ar: 'تعبيرات ملطفة',
    ru: 'эвфемизмы',
    ko: '완곡어법',
    nl: 'eufemismen',
    tr: 'örtmece ifadeler',
    bn: 'মসৃণ শব্দ / উফেমিজম',
  },
  MANTA: {
    es: 'manta (raya)',
    fr: 'raie manta',
    de: 'Mantarochen',
    hi: 'मंटा रे',
    pt: 'manta / raia-manta',
    it: 'manta',
    ja: 'マンタ',
    zh: '蝠鲼',
    ar: 'سمكة المانتا',
    ru: 'манта',
    ko: '쥐가오리 / 만타',
    nl: 'manta / duivelsrog',
    tr: 'manta vatozu',
    bn: 'মান্টা রে',
  },
  SOAPSTONE: {
    es: 'esteatita / piedra jabón',
    fr: 'stéatite / pierre à savon',
    de: 'Speckstein',
    hi: 'साबुन पत्थर / स्टीटाइट',
    pt: 'esteatita / pedra-sabão',
    it: 'steatite / pietra saponaria',
    ja: '滑石 / ソープストーン',
    zh: '皂石',
    ar: 'حجر الصابون',
    ru: 'мыльный камень / стеатит',
    ko: '활석 / 솝스톤',
    nl: 'speksteen',
    tr: 'sabuntaşı',
    bn: 'সাবান পাথর',
  },
  HISTRIONICS: {
    es: 'histrionismo / teatralidad',
    fr: 'histrionisme / théâtralité',
    de: 'Schauspielerei / Theatralik',
    hi: 'नाटकीयता / अतिनाट्य',
    pt: 'histrionismo / teatralidade',
    it: 'istrionismo / teatralità',
    ja: '芝居がかった態度',
    zh: '夸张做作 / 戏剧化表现',
    ar: 'تمثيل مبالغ / تهويل',
    ru: 'театральность / истерика',
    ko: '연극적인 태도',
    nl: 'histrioniek / theatraliteit',
    tr: 'gösterişli tavır / histriyonik',
    bn: 'নাটকীয় আচরণ',
  },
};

function rowsFor(meanings) {
  return LANGS.map((lang) => ({
    code: lang.code,
    language: lang.language,
    nativeName: lang.nativeName,
    meaning: meanings[lang.code],
  }));
}

let added = 0;
for (const [answer, meanings] of Object.entries(GLOSS)) {
  if (data[answer]?.length) {
    console.log('skip', answer);
    continue;
  }
  data[answer] = rowsFor(meanings);
  added += 1;
  console.log('added', answer);
}

const sorted = Object.fromEntries(
  Object.entries(data).sort(([a], [b]) => a.localeCompare(b))
);
fs.writeFileSync(file, `${JSON.stringify(sorted, null, 2)}\n`);
console.log('added', added);
