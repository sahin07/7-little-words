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
  GUARANTEED: {
    es: 'garantizado / asegurado',
    fr: 'garanti / assuré',
    de: 'garantiert / gesichert',
    hi: 'गारंटीड / सुनिश्चित',
    pt: 'garantido / assegurado',
    it: 'garantito / assicurato',
    ja: '保証された / 確実な',
    zh: '有保证的 / 确定的',
    ar: 'مضمون / مؤكد',
    ru: 'гарантированный',
    ko: '보장된 / 확실한',
    nl: 'gegarandeerd / verzekerd',
    tr: 'garantili / kesin',
    bn: 'নিশ্চিত / গ্যারান্টিযুক্ত',
  },
  GUMPTION: {
    es: 'iniciativa / empuje',
    fr: 'initiative / allant',
    de: 'Unternehmungsgeist / Tatkraft',
    hi: 'साहस / पहल',
    pt: 'iniciativa / garra',
    it: 'iniziativa / grinta',
    ja: '積極性 / やる気',
    zh: '进取心 / 魄力',
    ar: 'مبادرة / همة',
    ru: 'инициатива / хватка',
    ko: '진취성 / 패기',
    nl: 'initiatief / pit',
    tr: 'girişimcilik / azim',
    bn: 'উদ্যোগ / সাহস',
  },
  PINNACLE: {
    es: 'pináculo / cima',
    fr: 'pinacle / sommet',
    de: 'Gipfel / Höhepunkt',
    hi: 'शिखर / चरम',
    pt: 'pináculo / auge',
    it: 'pinnacolo / apice',
    ja: '頂点 / 絶頂',
    zh: '巅峰 / 顶点',
    ar: 'قمة / ذروة',
    ru: 'вершина / пик',
    ko: '정점 / 절정',
    nl: 'top / hoogtepunt',
    tr: 'zirve / doruk',
    bn: 'শিখর / চূড়া',
  },
  CONTRIBUTES: {
    es: 'contribuye / aporta',
    fr: 'contribue / apporte',
    de: 'trägt bei / leistet',
    hi: 'योगदान देता है',
    pt: 'contribui / acrescenta',
    it: 'contribuisce / apporta',
    ja: '貢献する / もたらす',
    zh: '贡献 / 带来',
    ar: 'يساهم / يقدم',
    ru: 'вносит вклад',
    ko: '기여하다 / 보태다',
    nl: 'draagt bij / levert',
    tr: 'katkıda bulunur',
    bn: 'অবদান রাখে',
  },
  COGENT: {
    es: 'convincente / persuasivo',
    fr: 'convaincant / persuasif',
    de: 'überzeugend / stichhaltig',
    hi: 'प्रभावशाली / ठोस',
    pt: 'convincente / persuasivo',
    it: 'convincente / persuasivo',
    ja: '説得力のある',
    zh: '令人信服的',
    ar: 'مقنع / دامغ',
    ru: 'убедительный',
    ko: '설득력 있는',
    nl: 'overtuigend / steekhoudend',
    tr: 'ikna edici / inandırıcı',
    bn: 'বিশ্বাসযোগ্য / জোরালো',
  },
  MORAINE: {
    es: 'morrena',
    fr: 'moraine',
    de: 'Moräne',
    hi: 'हिमोढ़ / मोरेन',
    pt: 'morena / moreia',
    it: 'morena',
    ja: 'モレーン / 氷堆石',
    zh: '冰碛',
    ar: 'ركام جليدي',
    ru: 'морена',
    ko: '빙퇴석',
    nl: 'morene',
    tr: 'moren',
    bn: 'মোরেন / হিমবাহের স্তূপ',
  },
  KITH: {
    es: 'amigos / conocidos',
    fr: 'amis / connaissances',
    de: 'Freunde / Bekannte',
    hi: 'मित्र / जान-पहचान वाले',
    pt: 'amigos / conhecidos',
    it: 'amici / conoscenti',
    ja: '友人 / 知人',
    zh: '朋友 / 熟人',
    ar: 'أصدقاء / معارف',
    ru: 'друзья / знакомые',
    ko: '친구 / 지인',
    nl: 'vrienden / kennissen',
    tr: 'dostlar / tanıdıklar',
    bn: 'বন্ধু / পরিচিতজন',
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
