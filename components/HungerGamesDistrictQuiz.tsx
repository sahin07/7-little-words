'use client';

import { useMemo, useState } from 'react';
import {
  DISTRICT_QUESTIONS,
  scoreDistrictAnswers,
  type DistrictResult,
} from '@/lib/hunger-games-district-quiz';

export default function HungerGamesDistrictQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<DistrictResult | null>(null);
  const [copied, setCopied] = useState(false);

  const question = DISTRICT_QUESTIONS[step];
  const progress = result ? 100 : Math.round((step / DISTRICT_QUESTIONS.length) * 100);

  const shareText = useMemo(() => {
    if (!result) return '';
    return `${result.headline} ${result.personality}`;
  }, [result]);

  function choose(choiceIndex: number) {
    const nextAnswers = [...answers, choiceIndex];
    if (nextAnswers.length === DISTRICT_QUESTIONS.length) {
      setAnswers(nextAnswers);
      setResult(scoreDistrictAnswers(nextAnswers));
      setCopied(false);
      return;
    }
    setAnswers(nextAnswers);
    setStep(nextAnswers.length);
  }

  function retake() {
    setStep(0);
    setAnswers([]);
    setResult(null);
    setCopied(false);
  }

  async function shareResult() {
    if (!result) return;
    const url = window.location.href;
    const text = `${shareText} ${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: result.headline, text: shareText, url });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-5 sm:p-8 sheet-shadow">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#176B4D]">
          {result ? 'Your district' : `Question ${step + 1} of ${DISTRICT_QUESTIONS.length}`}
        </p>
        <p className="font-mono text-[12px] text-[#515F57]">{progress}%</p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E7E1D2]" aria-hidden="true">
        <div className="h-full rounded-full bg-[#176B4D]" style={{ width: `${progress}%` }} />
      </div>

      {!result && question && (
        <div className="mt-6">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            {question.prompt}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3">
            {question.choices.map((choice, index) => (
              <button
                key={choice.label}
                type="button"
                onClick={() => choose(index)}
                className="min-h-12 rounded-xl border border-[#D4D1C4] bg-white px-4 py-3 text-left text-[15px] font-semibold text-[#14201A] hover:border-[#176B4D] hover:bg-[#E6F4EC] transition-colors cursor-pointer"
              >
                {choice.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className="mt-6">
          <div className="rounded-2xl bg-[#103F2E] px-5 py-6 text-white sm:px-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#F4C44E]">
              District {result.id}
            </p>
            <h2 className="mt-2 font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight">
              {result.headline}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#E7F3EC]">
              Industry: {result.industry}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
              <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Personality</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{result.personality}</p>
            </div>
            <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
              <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Strongest traits</h3>
              <ul className="mt-2 space-y-1.5 text-[14px] text-[#324039]">
                {result.traits.map((trait) => (
                  <li key={trait}>{trait}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Strengths in Panem
            </h3>
            <ul className="mt-2 space-y-1.5 text-[14px] text-[#324039]">
              {result.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-2xl border border-[#C9A227] bg-[#FCF3D4] p-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#8A5A12]">
              Shareable result
            </p>
            <p className="mt-2 font-editorial text-[22px] font-bold text-[#14201A]">
              District {result.id} · {result.industry}
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">{result.personality}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={shareResult}
              className="h-11 rounded-xl bg-[#103F2E] px-4 text-[14px] font-semibold text-white cursor-pointer"
            >
              {copied ? 'Result copied' : 'Share result'}
            </button>
            <button
              type="button"
              onClick={retake}
              className="h-11 rounded-xl border border-[#D4D1C4] bg-white px-4 text-[14px] font-semibold text-[#14201A] cursor-pointer"
            >
              Retake quiz
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
