import React, { useState } from 'react';
import type { TrapQuestion } from '../types/sandbox';
import { displayLetter, seededShuffle } from '../utils/shuffle';

export function getRetryPractice(trap: TrapQuestion): NonNullable<TrapQuestion['retryVariant']> {
  return trap.retryVariant ?? {
    question: `根据复盘提示“${trap.shieldTip}”，再判断原题中哪个选项符合这一规律？原题：${trap.question}`,
    options: trap.options,
    shieldTip: trap.shieldTip,
  };
}

export const RetryPractice: React.FC<{
  trap: TrapQuestion;
  onComplete: () => void;
  onClose: () => void;
}> = ({ trap, onComplete, onClose }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const practice = getRetryPractice(trap);
  const options = seededShuffle(practice.options, `${trap.id}:retry`);
  const chosen = options.find((option) => option.id === selected);

  return (
    <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 space-y-3">
      <h4 className="font-bold text-sky-900">{trap.retryVariant ? '变式订正' : '提示订正'}</h4>
      <p className="text-sm font-semibold text-slate-900">{practice.question}</p>
      <div role="group" aria-label="订正练习选项" className="space-y-2">
        {options.map((option, index) => (
          <button key={option.id} type="button" aria-pressed={selected === option.id}
            onClick={() => {
              setSelected(option.id);
              if (option.isCorrect) onComplete();
            }}
            className={`w-full min-h-[44px] rounded-xl border px-3 py-2 text-left text-sm font-semibold ${selected === option.id ? 'border-rose-400 bg-rose-50 text-rose-900' : 'border-slate-200 bg-white text-slate-800 hover:bg-sky-100'}`}>
            {displayLetter(index)}. {option.label}
          </button>
        ))}
      </div>
      {chosen && !chosen.isCorrect && <p role="status" className="text-sm text-rose-800">{chosen.diagnosis}</p>}
      <button type="button" onClick={onClose} className="min-h-[44px] text-sm font-semibold text-sky-800 underline">
        返回原题
      </button>
    </div>
  );
};
