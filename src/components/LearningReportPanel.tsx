import React from 'react';
import {
  Award,
  Download,
  FileText,
  Printer,
  ShieldAlert,
  CheckCircle2,
  User,
} from 'lucide-react';
import type { ModuleLearningProgress, TopicModule } from '../types/sandbox';

interface LearningReportPanelProps {
  module: TopicModule;
  progress: ModuleLearningProgress;
  learnerName: string;
  onChangeLearnerName: (name: string) => void;
  onExportHtml: () => void;
  onExportMarkdown: () => void;
  onExportTotalHtml: () => void;
}

export const LearningReportPanel: React.FC<LearningReportPanelProps> = ({
  module,
  progress,
  learnerName,
  onChangeLearnerName,
  onExportHtml,
  onExportMarkdown,
  onExportTotalHtml,
}) => {
  const solvedQuests = progress.solvedQuestIds.length;
  const totalQuests = module.quests.length;
  const readPitfalls = progress.readPitfallIds.length;
  const totalPitfalls = module.pitfalls.length;

  const firstPassTraps = module.traps.filter(
    (t) =>
      progress.trapAttempts[t.id] &&
      !progress.trapAttempts[t.id].fellIntoTrapOnFirstTry &&
      progress.trapAttempts[t.id].isNowSolved
  );
  const trappedTraps = module.traps.filter(
    (t) => progress.trapAttempts[t.id]?.fellIntoTrapOnFirstTry
  );

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-4">
      <div className="pb-3 border-b border-slate-100">
        <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500" />
          本节学习成果总结与温习讲义导出
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          自动记录你刚才的探究成果与踩过的每一个小陷阱，一键导出专属温习单方便周末再巩固
        </p>
      </div>

      {/* 学习者昵称输入（印在导出讲义抬头） */}
      <div className="flex items-center gap-2.5 bg-[#FAF9F5] p-3 rounded-2xl border border-slate-200/80">
        <User className="w-4 h-4 text-slate-400 shrink-0" />
        <label className="text-xs font-bold text-slate-600 shrink-0" htmlFor="learner-name-input">
          孩子姓名 / 昵称：
        </label>
        <input
          id="learner-name-input"
          type="text"
          value={learnerName}
          onChange={(e) => onChangeLearnerName(e.target.value)}
          placeholder="例如：小宇（导出报告时显示）"
          className="flex-1 bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 outline-none focus:border-sky-500"
        />
      </div>

      {/* 三维学习成果仪表盘 */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="p-3 rounded-2xl bg-sky-50/80 border border-sky-100">
          <div className="text-lg font-extrabold text-sky-700">
            {solvedQuests}/{totalQuests}
          </div>
          <div className="text-[11px] font-semibold text-sky-900/75 mt-0.5">动手闯关</div>
        </div>
        <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-100">
          <div className="text-lg font-extrabold text-amber-700">
            {readPitfalls}/{totalPitfalls}
          </div>
          <div className="text-[11px] font-semibold text-amber-900/75 mt-0.5">易错辨析</div>
        </div>
        <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-100">
          <div className="text-lg font-extrabold text-emerald-700">
            {firstPassTraps.length}/{module.traps.length}
          </div>
          <div className="text-[11px] font-semibold text-emerald-900/75 mt-0.5">首次防坑成功</div>
        </div>
      </div>

      {/* 个性化踩坑复盘高亮提醒 */}
      {trappedTraps.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-rose-50/90 border border-rose-200 space-y-2">
          <div className="text-xs font-extrabold text-rose-800 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            需重点二次温习的陷阱（刚才曾踩过坑）：
          </div>
          <ul className="space-y-1.5 text-xs text-rose-950">
            {trappedTraps.map((t) => {
              const att = progress.trapAttempts[t.id];
              const firstOpt = t.options.find((o) => o.id === att.firstOptionId);
              return (
                <li key={t.id} className="leading-relaxed">
                  • <strong>{t.title}</strong>：首次误选了「{firstOpt?.label}」—— 记住口诀：
                  <span className="font-bold underline decoration-rose-300 ml-1">
                    {t.shieldTip}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* 本节核心温习要点总结 */}
      <div className="p-3.5 rounded-2xl bg-[#F6F5F0] border border-slate-200/80 space-y-2">
        <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          本节核心成果与必记规律总结：
        </div>
        <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-700 leading-relaxed">
          {module.summaryPoints.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ol>
      </div>

      {/* 导出详细温习报告按钮组（46px+ 触控友好大按钮） */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={onExportHtml}
          className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 active:scale-99 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          导出本节详细温习讲义（HTML 可直接打印 / 存 PDF）
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onExportMarkdown}
            className="min-h-[44px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <FileText className="w-4 h-4 text-slate-600" />
            导出 Markdown 错题笔记 (.md)
          </button>

          <button
            type="button"
            onClick={onExportTotalHtml}
            className="min-h-[44px] px-3.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-600" />
            导出跨年级全部已学总报告
          </button>
        </div>
      </div>
    </section>
  );
};
