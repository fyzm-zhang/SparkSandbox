import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Eye, Sparkles, CheckCircle2 } from 'lucide-react';
import type { TrapAttemptRecord, TrapQuestion } from '../types/sandbox';
import { displayLetter, seededShuffle } from '../utils/shuffle';
import { RetryPractice } from './RetryPractice';

interface TrapQuizPanelProps {
  traps: TrapQuestion[];
  attempts: Record<string, TrapAttemptRecord>;
  onSelectOption: (question: TrapQuestion, optionId: string) => void;
  onDemoQuestionOnCanvas: (params: Record<string, number>, title: string) => void;
}

export const TrapQuizPanel: React.FC<TrapQuizPanelProps> = ({
  traps,
  attempts,
  onSelectOption,
  onDemoQuestionOnCanvas,
}) => {
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const solvedCount = traps.filter((t) => attempts[t.id]?.isNowSolved).length;

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            防坑侦探挑战（出题老师常挖的陷阱）
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            每道题都藏着极具迷惑性的陷阱选项！大胆选，选错了会有专门针对你答案的秘密解析
          </p>
        </div>
        <span className="text-xs font-bold text-slate-400 shrink-0">
          已破解 {solvedCount}/{traps.length}
        </span>
      </div>

      <div className="space-y-4">
        {traps.map((trap, idx) => {
          const record = attempts[trap.id];
          const chosenOpt = record
            ? trap.options.find((o) => o.id === record.latestOptionId)
            : null;
          // 打乱选项顺序：未破解时每作答一次重新洗牌，破解后顺序固定
          const shuffleSeed = `${trap.id}:${record?.isNowSolved ? 'solved' : (record?.attemptCount ?? 0)}`;
          const displayOptions = seededShuffle(trap.options, shuffleSeed);

          return (
            <div
              key={trap.id}
              className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200/85 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-extrabold">
                  陷阱关卡 {idx + 1} · {trap.title}
                </span>

                {trap.demoParams && (
                  <button
                    type="button"
                    onClick={() => onDemoQuestionOnCanvas(trap.demoParams!, trap.title)}
                    className="min-h-[34px] px-2.5 rounded-lg bg-white hover:bg-sky-50 border border-slate-200 text-xs font-semibold text-sky-700 flex items-center gap-1 transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    在画布摆出此题
                  </button>
                )}
              </div>

              <p className="text-sm font-bold text-slate-900 leading-relaxed">{trap.question}</p>

              {retryingId === trap.id && !record?.isNowSolved ? (
                <RetryPractice trap={trap} onClose={() => setRetryingId(null)}
                  onComplete={() => {
                    const correct = trap.options.find((option) => option.isCorrect);
                    if (correct) onSelectOption(trap, correct.id);
                    setRetryingId(null);
                  }} />
              ) : (
                <>
              {/* 选项列表（48px+ 平板友好大按钮） */}
              <div className="space-y-2" role="group" aria-label={`陷阱关卡${idx + 1}的选项`}>
                {displayOptions.map((opt, optIdx) => {
                  const isCurrentSelected = record?.latestOptionId === opt.id;
                  let btnStyle =
                    'bg-white hover:bg-slate-50 border-slate-200 text-slate-800';
                  if (isCurrentSelected) {
                    btnStyle = opt.isCorrect
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                      : 'bg-rose-600 border-rose-600 text-white shadow-xs';
                  } else if (record?.isNowSolved && opt.isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectOption(trap, opt.id)}
                      aria-pressed={isCurrentSelected}
                      className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${btnStyle}`}
                    >
                      <span>
                        <strong className="mr-1.5 font-mono">{displayLetter(optIdx)}.</strong>
                        {opt.label}
                      </span>
                      {isCurrentSelected && opt.isCorrect && (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      )}
                      {isCurrentSelected && !opt.isCorrect && (
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* 根据孩子的答案实时展示针对性诊断解答 */}
              {chosenOpt && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3.5 rounded-2xl border text-xs sm:text-sm space-y-2 ${
                    chosenOpt.isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="font-extrabold flex items-center gap-1.5">
                    {chosenOpt.isCorrect ? (
                      record?.fellIntoTrapOnFirstTry ? (
                        <>
                          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>🎉 订正成功！你已经看穿并爬出了刚才的陷阱！（已加入温习报告重点提醒）</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>🛡️ 防坑小侦探！一次直接识破出题老师的陷阱！</span>
                        </>
                      )
                    ) : (
                      <>
                        <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>
                          🪤 哎呀，踩中【{chosenOpt.trapTag ?? '经典迷惑陷阱'}】啦！看看为什么：
                        </span>
                      </>
                    )}
                  </div>

                  <p className="leading-relaxed">{chosenOpt.diagnosis}</p>

                  {chosenOpt.isCorrect ? (
                    <div className="pt-1.5 border-t border-emerald-200/80 text-xs font-bold text-amber-900">
                      🔑 防坑口诀：{trap.shieldTip}
                    </div>
                  ) : (
                    <div className="text-xs font-bold text-rose-700">
                      <button type="button" onClick={() => setRetryingId(trap.id)}
                        className="min-h-[44px] rounded-xl bg-white border border-rose-300 px-3 py-2 text-sm font-bold text-rose-800">
                        {trap.retryVariant ? '做一道变式题订正' : '查看提示并订正'}
                      </button>
                    </div>
                  )}
                </div>
              )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
