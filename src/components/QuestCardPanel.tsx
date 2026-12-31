import React from 'react';
import {
  Trophy,
  Target,
  Lightbulb,
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import type { QuestChallenge } from '../types/sandbox';

interface QuestCardPanelProps {
  quests: QuestChallenge[];
  activeQuestId: string | null; // null 表示自由探索沙盒模式
  solvedIds: string[];
  params: Record<string, number>;
  onSelectQuest: (questId: string | null) => void;
  /** 清除当前关卡通关记录并重玩 */
  onReplayQuest?: () => void;
}

export const QuestCardPanel: React.FC<QuestCardPanelProps> = ({
  quests,
  activeQuestId,
  solvedIds,
  params,
  onSelectQuest,
  onReplayQuest,
}) => {
  const activeQuest = quests.find((q) => q.id === activeQuestId) ?? null;
  const isCurrentSolved = activeQuest ? solvedIds.includes(activeQuest.id) : false;
  const currentIndex = activeQuest ? quests.findIndex((q) => q.id === activeQuest.id) : -1;
  const nextQuest =
    currentIndex >= 0 && currentIndex < quests.length - 1 ? quests[currentIndex + 1] : null;
  const allSolved = quests.length > 0 && quests.every((q) => solvedIds.includes(q.id));

  return (
    <section
      className={`rounded-3xl border p-4 sm:p-5 transition-all shadow-xs ${
        isCurrentSolved
          ? 'bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/70 border-emerald-300'
          : 'bg-white border-slate-200/90'
      }`}
    >
      {/* 关卡切换胶囊条（触控大尺寸） */}
      <div className="flex flex-wrap items-center gap-2 pb-3.5 border-b border-slate-100">
        {quests.map((q) => {
          const solved = solvedIds.includes(q.id);
          const selected = q.id === activeQuestId;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuest(q.id)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                selected
                  ? solved
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-sky-600 text-white shadow-xs'
                  : solved
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {solved ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Target className="w-3.5 h-3.5 shrink-0" />
              )}
              第 {q.level} 关
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onSelectQuest(null)}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ml-auto ${
            activeQuestId === null
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          自由探索
        </button>
      </div>

      {/* 内容主体：区分「闯关模式」与「自由探索模式」 */}
      {activeQuest ? (
        <div className="mt-3.5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold text-base text-slate-900">{activeQuest.title}</h3>
            <span className="text-xs font-semibold text-slate-400 shrink-0">
              已通关 {solvedIds.length}/{quests.length}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeQuest.story}</p>

          {/* 挑战目标框 */}
          <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5">
            <Target className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm font-semibold text-amber-950">
              闯关目标：{activeQuest.goalHint}
            </div>
          </div>

          {/* 未通关：实时温和脚手架引导；已通关：正向庆祝 + 大白话悟道解析 */}
          {!isCurrentSolved ? (
            <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 text-xs text-sky-900 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{activeQuest.liveProgressHint(params)}</span>
            </div>
          ) : (
            <div className="space-y-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-emerald-600 text-white shadow-sm">
                <div className="flex items-center gap-2 font-extrabold text-sm">
                  <Trophy className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>挑战成功！{activeQuest.encouragement}</span>
                </div>
              </div>

              {/* 核心教育理念：用一句大白话悟出本质规律，而非背公式 */}
              <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  顿悟时刻（不用死记硬背的秘密）：
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeQuest.plainExplanation}
                </p>
              </div>

              {onReplayQuest && (
                <button
                  type="button"
                  onClick={onReplayQuest}
                  className="w-full min-h-[44px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold transition cursor-pointer"
                >
                  清除本关记录，重玩一次
                </button>
              )}

              {nextQuest ? (
                <button
                  type="button"
                  onClick={() => onSelectQuest(nextQuest.id)}
                  className="w-full min-h-[46px] rounded-2xl bg-sky-600 hover:bg-sky-700 active:scale-99 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
                >
                  进入下一关：{nextQuest.title}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="p-3 rounded-2xl bg-amber-100/80 border border-amber-300 text-amber-950 text-xs font-bold text-center">
                  🏆 太厉害啦！全部 {quests.length} 个挑战满星通关！点右上角「自由探索」尽情做实验吧！
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-indigo-950">
              🧭 自由探索沙盒模式
            </h3>
            {allSolved && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                🏆 全通关大师
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            在这里没有任何任务限制！你可以随意拖动右侧滑块组合参数，也可以试试下方的一键趣味场景，看看左边的图像会发生什么变化！
          </p>
        </div>
      )}
    </section>
  );
};
