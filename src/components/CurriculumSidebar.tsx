import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  Lock,
  ShieldAlert,
  X,
  Atom,
  Calculator,
  Leaf,
  FlaskConical,
  Globe,
} from 'lucide-react';
import {
  GRADE_METAS,
  type AllLearningProgress,
  type GradeId,
  type RoadmapPreviewItem,
} from '../types/sandbox';
import {
  getModuleSubjectKey,
  type ModuleCatalogItem,
  type SubjectKey,
} from '../modules/registry';
import { EDITIONS, getPlacementGrade } from '../modules/editions';
import type { EditionId, EditionPlacements } from '../modules/editions/types';

interface CurriculumSidebarProps {
  modules: ModuleCatalogItem[];
  edition: EditionId;
  placements: EditionPlacements | null;
  editionLoading: boolean;
  editionError: boolean;
  onSelectEdition: (id: EditionId) => void;
  onRetryEdition: () => void;
  activeSubject: SubjectKey;
  onSelectSubject: (subj: SubjectKey) => void;
  roadmapPreviews: RoadmapPreviewItem[];
  activeModuleId: string;
  allProgress: AllLearningProgress;
  onSelectModule: (moduleId: string) => void;
  onExportTotalReport: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const CurriculumSidebar: React.FC<CurriculumSidebarProps> = ({
  modules,
  edition,
  placements,
  editionLoading,
  editionError,
  onSelectEdition,
  onRetryEdition,
  activeSubject,
  onSelectSubject,
  roadmapPreviews,
  activeModuleId,
  allProgress,
  onSelectModule,
  onExportTotalReport,
  mobileOpen,
  onCloseMobile,
}) => {
  const [expandedGrades, setExpandedGrades] = useState<Record<GradeId, boolean>>({
    G1: true,
    G2: true,
    G3: true,
    G4: true,
    G5: true,
    G6: true,
    G7: true,
    G8: true,
    G9: true,
  });

  const [previewToast, setPreviewToast] = useState<RoadmapPreviewItem | null>(null);

  const toggleGrade = (gid: GradeId) => {
    setExpandedGrades((prev) => ({ ...prev, [gid]: !prev[gid] }));
  };

  const mathCount = modules.filter((m) => getModuleSubjectKey(m) === 'math').length;
  const physicsCount = modules.filter((m) => getModuleSubjectKey(m) === 'physics').length;
  const biologyCount = modules.filter((m) => getModuleSubjectKey(m) === 'biology').length;

  const chemistryCount = modules.filter((m) => getModuleSubjectKey(m) === 'chemistry').length;

  const geographyCount = modules.filter((m) => getModuleSubjectKey(m) === 'geography').length;

  const subjectModules = modules.filter((m) => getModuleSubjectKey(m) === activeSubject);
  const filteredModules = edition === 'general' ? subjectModules : subjectModules.flatMap((m) => {
    const placement = placements?.[m.id];
    if (!placement) return [];
    const gradeId = getPlacementGrade(placement);
    return [{ ...m, gradeId, grade: GRADE_METAS.find((g) => g.id === gradeId)?.label ?? m.grade,
      chapter: (placement[1] === '全' ? '全一册' : placement[1] + '册') + ' · ' + placement[2] }];
  });
  const unmappedModules = edition !== 'general' && placements
    ? subjectModules.filter((m) => !placements[m.id]) : [];

  const studiedCount = subjectModules.filter((m) => {
    const p = allProgress[m.id];
    return p && (p.solvedQuestIds.length > 0 || Object.keys(p.trapAttempts).length > 0);
  }).length;

  const activeCardClass =
    activeSubject === 'physics'
      ? 'bg-indigo-600 text-white shadow-xs'
      : activeSubject === 'biology'
        ? 'bg-emerald-600 text-white shadow-xs'
        : activeSubject === 'chemistry'
          ? 'bg-violet-600 text-white shadow-xs'
          : activeSubject === 'geography'
            ? 'bg-teal-600 text-white shadow-xs'
            : 'bg-sky-600 text-white shadow-xs';

  const sidebarBody = (
    <div className="h-full flex flex-col bg-white border-r border-slate-200/90 w-76 sm:w-80 select-none">
      {/* 顶部标题与双学科切换器 */}
      <div className="p-3.5 border-b border-slate-100 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 font-extrabold text-sm text-slate-900">
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>中小学课本实验导航</span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeSubject === 'math' ? '1-9年级数学' : activeSubject === 'physics' ? '8-9年级初中物理' : activeSubject === 'biology' ? '初中生物' : activeSubject === 'chemistry' ? '初中化学' : '初中地理'}精选 {subjectModules.length} 单元｜已探索 {studiedCount}/{subjectModules.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="xl:hidden w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
            aria-label="关闭目录"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 数学 / 物理 一键切换胶囊 */}
        <div role="group" aria-label="目录学科切换" className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100">
          <button
            type="button"
            aria-pressed={activeSubject === 'math'}
            onClick={() => onSelectSubject('math')}
            className={`min-h-[38px] rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeSubject === 'math'
                ? 'bg-white text-sky-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            数学 ({mathCount})
          </button>
          <button
            type="button"
            aria-pressed={activeSubject === 'physics'}
            onClick={() => onSelectSubject('physics')}
            className={`min-h-[38px] rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeSubject === 'physics'
                ? 'bg-white text-indigo-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Atom className="w-3.5 h-3.5" />
            物理 ({physicsCount})
          </button>
          <button type="button" aria-pressed={activeSubject === 'biology'} onClick={() => onSelectSubject('biology')}
            className={`min-h-[38px] rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 transition cursor-pointer ${activeSubject === 'biology' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}>
            <Leaf className="w-3.5 h-3.5" /> 生物 ({biologyCount})
          </button>
          <button type="button" aria-pressed={activeSubject === 'chemistry'} onClick={() => onSelectSubject('chemistry')}
            className={`min-h-[38px] rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 transition cursor-pointer ${activeSubject === 'chemistry' ? 'bg-white text-violet-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}>
            <FlaskConical className="w-3.5 h-3.5" /> 化学 ({chemistryCount})
          </button>
          <button type="button" aria-pressed={activeSubject === 'geography'} onClick={() => onSelectSubject('geography')}
            className={`col-span-2 min-h-[38px] rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 transition cursor-pointer ${activeSubject === 'geography' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}>
            <Globe className="w-3.5 h-3.5" /> 地理 ({geographyCount})
          </button>
        </div>
        {(activeSubject === 'biology' || activeSubject === 'chemistry' || activeSubject === 'geography') ? <p className="text-xs text-slate-500">按专题建议年级浏览，教材册次待核对。</p> : <div className="space-y-1">
          <label htmlFor="textbook-edition" className="block text-xs font-bold text-slate-700">选择教材版本</label>
          <select id="textbook-edition" value={edition} onChange={(e) => onSelectEdition(e.target.value as EditionId)}
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800">
            {EDITIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
          <p className="text-xs text-slate-500">{EDITIONS.find((item) => item.id === edition)?.description}；版本目录为部分对应。</p>
        </div>}
      </div>

      {/* 年级折叠目录树（自动只展示当前学科有课程的年级） */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {editionLoading && <p role="status" className="text-sm text-slate-500">正在加载教材目录…</p>}
        {editionError && <p role="alert" className="text-sm text-rose-700">目录加载失败。{' '}
          <button type="button" onClick={onRetryEdition} className="underline">重试</button>
        </p>}
        {GRADE_METAS.map((gMeta) => {
          const gradeModules = filteredModules.filter((m) => m.gradeId === gMeta.id);
          const gradePreviews =
            activeSubject === 'math' && edition === 'general'
              ? roadmapPreviews.filter((r) => r.gradeId === gMeta.id)
              : [];
          if (gradeModules.length === 0 && gradePreviews.length === 0) {
            return null;
          }
          const isOpen = expandedGrades[gMeta.id];

          return (
            <div
              key={gMeta.id}
              className="rounded-2xl border border-slate-200/75 overflow-hidden bg-[#FAF9F5]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGrade(gMeta.id)}
                className="w-full min-h-[42px] px-3 py-2 flex items-center justify-between text-left hover:bg-slate-100/70 transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded-md text-xs font-extrabold text-white"
                    style={{ backgroundColor: gMeta.badgeColor }}
                  >
                    {activeSubject === 'physics' ? '物理' : activeSubject === 'biology' ? '生物' : activeSubject === 'chemistry' ? '化学' : activeSubject === 'geography' ? '地理' : gMeta.stage}
                  </span>
                  <span className="font-bold text-sm text-slate-800">{gMeta.label}</span>
                  <span className="text-xs text-slate-400">({gradeModules.length}节可玩)</span>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {isOpen && (
                <div className="px-2 pb-2 space-y-1.5 bg-white pt-1.5 border-t border-slate-100">
                  {gradeModules.map((mod) => {
                    const active = mod.id === activeModuleId;
                    const prog = allProgress[mod.id];
                    const questsDone =
                      prog &&
                      prog.solvedQuestIds.length >= mod.questCount &&
                      mod.questCount > 0;
                    const trapsDone =
                      prog &&
                      mod.trapIds.length > 0 &&
                      mod.trapIds.every((tid) => prog.trapAttempts[tid]?.isNowSolved);
                    const hadTrapMistake =
                      prog &&
                      mod.trapIds.some((tid) => prog.trapAttempts[tid]?.fellIntoTrapOnFirstTry);

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => {
                          onSelectModule(mod.id);
                          onCloseMobile();
                        }}
                        className={`w-full p-2.5 rounded-xl text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                          active
                            ? activeCardClass
                            : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`text-xs font-medium truncate ${
                              active ? 'text-white/80' : 'text-slate-400'
                            }`}
                          >
                            {mod.chapter}
                          </div>
                          <div className="font-bold text-xs leading-snug mt-0.5">{mod.title}</div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 mt-1">
                          {hadTrapMistake && (
                            <span
                              title="曾在此处踩过陷阱，建议多温习"
                              className={`p-0.5 rounded ${active ? 'text-amber-200' : 'text-rose-500'}`}
                            >
                              <ShieldAlert className="w-3.5 h-3.5" />
                            </span>
                          )}
                          {(questsDone || trapsDone) && (
                            <CheckCircle2
                              className={`w-4 h-4 ${active ? 'text-emerald-200' : 'text-emerald-500'}`}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}

                  {gradePreviews.map((pre) => (
                    <button
                      key={pre.id}
                      type="button"
                      onClick={() => setPreviewToast(pre)}
                      className="w-full p-2.5 rounded-xl text-left bg-slate-50 hover:bg-amber-50/60 border border-dashed border-slate-200 transition cursor-pointer flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs text-slate-400 truncate">
                          {pre.chapter} · 路线图共建中
                        </div>
                        <div className="font-semibold text-xs text-slate-500 leading-snug mt-0.5">
                          {pre.title}
                        </div>
                      </div>
                      <Lock className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {unmappedModules.length > 0 && <details className="rounded-2xl border border-slate-200 p-3 bg-white">
          <summary className="cursor-pointer text-xs font-bold text-slate-600">通用专题（章节待核对）· {unmappedModules.length} 个</summary>
          <div className="mt-2 space-y-1">
            {unmappedModules.map((mod) => <button key={mod.id} type="button" aria-current={mod.id === activeModuleId ? 'page' : undefined}
              onClick={() => { onSelectModule(mod.id); onCloseMobile(); }}
              className={`block w-full rounded-lg px-2 py-2 text-left text-xs ${mod.id === activeModuleId ? activeCardClass : 'hover:bg-slate-100 text-slate-700'}`}>
              {mod.title}
            </button>)}
          </div>
        </details>}
      </div>

      {previewToast && (
        <div className="mx-3 mb-2 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1">
          <div className="flex items-center justify-between font-bold text-amber-950">
            <span>📌 开源共建规划预告</span>
            <button
              type="button"
              onClick={() => setPreviewToast(null)}
              className="text-amber-700 hover:text-amber-950 cursor-pointer"
            >
              关闭
            </button>
          </div>
          <div className="font-semibold text-slate-800">{previewToast.title}</div>
          <div className="text-slate-600">痛点：{previewToast.painPoint}</div>
          <div className="text-emerald-800">沙盒设计：{previewToast.plannedPlay}</div>
        </div>
      )}

      <div className="p-3 border-t border-slate-100 bg-[#FAF9F5]">
        <button
          type="button"
          onClick={onExportTotalReport}
          className="w-full min-h-[44px] px-3 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-98 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-amber-300" />
          导出全部已学总温习报告
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside aria-label="课程目录导航" className="hidden xl:block shrink-0 sticky top-[61px] h-[calc(100vh-61px)]">
        {sidebarBody}
      </aside>

      {mobileOpen && (
        <div role="dialog" aria-modal="true" aria-label="课程目录抽屉" className="fixed inset-0 z-50 xl:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full max-w-[88vw]">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
