import React, { useState, useEffect, useLayoutEffect, useCallback, useRef, Suspense } from 'react';
import { Gamepad2, AlertTriangle, ShieldCheck, Award } from 'lucide-react';
import {
  JUNIOR_HIGH_ROADMAP_PREVIEWS,
  MATH_CATALOG,
  BIOLOGY_MODULE_CATALOG,
  CHEMISTRY_MODULE_CATALOG,
  GEOGRAPHY_MODULE_CATALOG,
  MODULE_CATALOG,
  PHYSICS_CATALOG,
  getCachedModule,
  getModuleSubjectKey,
  loadAllModules,
  loadModuleById,
  type SubjectKey,
} from './modules/registry';
import type {
  AllLearningProgress,
  PitfallItem,
  PresetItem,
  RhythmConfig,
  TopicModule,
  TrapQuestion,
} from './types/sandbox';
import { HeaderBar } from './components/HeaderBar';
import { CurriculumSidebar } from './components/CurriculumSidebar';
import { ParameterPanel } from './components/ParameterPanel';
import { QuestCardPanel } from './components/QuestCardPanel';
import { PitfallPanel } from './components/PitfallPanel';
import { TrapQuizPanel } from './components/TrapQuizPanel';
import { LearningReportPanel } from './components/LearningReportPanel';
import { RestOverlay } from './components/RestOverlay';
import { soundEngine } from './utils/sound';
import { getInitialParamsForModule } from './utils/moduleParams';
import {
  EDITION_SOURCES, getEditionLabel, getPlacementGrade,
  loadEditionPlacements, loadPreferredEdition, savePreferredEdition,
} from './modules/editions';
import type { EditionId, EditionPlacements, SpecificEdition } from './modules/editions/types';
import { TextbookComparison } from './components/TextbookComparison';
import { ObservationNotebook } from './components/ObservationNotebook';
import { CanvasWithMotion } from './components/CanvasWithMotion';
import { GRADE_METAS } from './types/sandbox';
import {
  loadAllProgress,
  loadLearnerName,
  loadRhythmSnapshot,
  saveAllProgress,
  saveLearnerName,
  saveRhythmSnapshot,
  createEmptyModuleProgress,
} from './utils/storage';

type LearningStepTab = 'explore' | 'pitfalls' | 'traps' | 'report';

/** 从 URL 的 #模块id 读取当前课（刷新不丢位置、可分享单课链接） */
function getModuleIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  let id: string;
  try {
    id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  } catch {
    return null;
  }
  return MODULE_CATALOG.some((m) => m.id === id) ? id : null;
}


export const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState<string>(
    () => getModuleIdFromHash() ?? MODULE_CATALOG[0].id
  );
  const activeCatalogMeta =
    MODULE_CATALOG.find((m) => m.id === activeModuleId) ?? MODULE_CATALOG[0];
  const [loadedModule, setLoadedModule] = useState<TopicModule | null>(() =>
    getCachedModule(activeCatalogMeta.id)
  );
  const activeModule = loadedModule?.id === activeCatalogMeta.id ? loadedModule : null;
  const [activeSubject, setActiveSubject] = useState<SubjectKey>(() =>
    getModuleSubjectKey(activeCatalogMeta)
  );
  const [edition, setEdition] = useState<EditionId>(loadPreferredEdition);
  const displayEdition = (activeSubject === 'biology' || activeSubject === 'chemistry' || activeSubject === 'geography') ? 'general' : edition;
  const [editionData, setEditionData] = useState<{
    id: SpecificEdition; placements: EditionPlacements;
  } | null>(null);
  const [editionError, setEditionError] = useState(false);
  const [editionRetry, setEditionRetry] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setEditionError(false);
    if (displayEdition !== 'general') {
      loadEditionPlacements(displayEdition).then((placements) => {
        if (!cancelled) setEditionData({ id: displayEdition, placements });
      }).catch(() => {
        if (!cancelled) setEditionError(true);
      });
    }
    return () => { cancelled = true; };
  }, [displayEdition, editionRetry]);
  const placements = displayEdition !== 'general' && editionData?.id === displayEdition
    ? editionData.placements : null;
  const editionLoading = displayEdition !== 'general' && !placements && !editionError;
  const activePlacement = placements?.[activeCatalogMeta.id];
  const isSuggestedOnlySubject =
    activeSubject === 'biology' || activeSubject === 'chemistry' || activeSubject === 'geography';
  const displayMeta = activePlacement ? {
    ...activeCatalogMeta,
    grade: GRADE_METAS.find((g) => g.id === getPlacementGrade(activePlacement))?.label ?? activeCatalogMeta.grade,
    chapter: (activePlacement[1] === '全' ? '全一册' : activePlacement[1] + '册') + ' · ' + activePlacement[2],
  } : displayEdition === 'general' && !isSuggestedOnlySubject ? activeCatalogMeta : {
    ...activeCatalogMeta,
    grade: '专题建议：' + activeCatalogMeta.grade,
    chapter: displayEdition === 'general' ? activeCatalogMeta.chapter : '本版章节待核对',
  };
  const handleSelectEdition = (id: EditionId) => {
    setEdition(id);
    savePreferredEdition(id);
  };
  const [lastModuleBySubject, setLastModuleBySubject] = useState<Record<SubjectKey, string>>({
    math: MATH_CATALOG[0].id,
    physics: PHYSICS_CATALOG[0].id,
    biology: BIOLOGY_MODULE_CATALOG[0].id,
    chemistry: CHEMISTRY_MODULE_CATALOG[0].id,
    geography: GEOGRAPHY_MODULE_CATALOG[0].id,
  });

  const [allProgress, setAllProgress] = useState<AllLearningProgress>(() => loadAllProgress());
  const [learnerName, setLearnerName] = useState<string>(() => loadLearnerName());

  const [activeQuestId, setActiveQuestId] = useState<string | null>(
    () => activeModule?.quests[0]?.id ?? null
  );
  const [activeTab, setActiveTab] = useState<LearningStepTab>('explore');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const [params, setParams] = useState<Record<string, number>>(() =>
    activeModule ? getInitialParamsForModule(activeModule, activeModule.quests[0]?.id ?? null) : {}
  );
  const paramsRef = useRef(params);
  useLayoutEffect(() => { paramsRef.current = params; }, [params]);
  const [lastChangedKey, setLastChangedKey] = useState<string | null>(null);
  const [presetNote, setPresetNote] = useState<string | null>(null);
  const [muted, setMuted] = useState<boolean>(false);

  // 按年级/学科懒加载当前课程模块
  useEffect(() => {
    let cancelled = false;
    loadModuleById(activeCatalogMeta.id).then((mod) => {
      if (cancelled || !mod) return;
      setLoadedModule(mod);
      const firstQ = mod.quests[0]?.id ?? null;
      setActiveQuestId(firstQ);
      setParams(getInitialParamsForModule(mod, firstQ));
    });
    return () => {
      cancelled = true;
    };
  }, [activeCatalogMeta.id]);

  // 防沉迷番茄钟状态：只保存“阶段结束时间戳”，刷新页面后按时间差继续计时
  const [initialSnap] = useState(() => loadRhythmSnapshot());
  const [rhythmConfig, setRhythmConfig] = useState<RhythmConfig>(() =>
    initialSnap
      ? {
          studyMinutes: initialSnap.studyMinutes,
          restMinutes: initialSnap.restMinutes,
          strictRest: initialSnap.strictRest,
        }
      : { studyMinutes: 20, restMinutes: 5, strictRest: false }
  );
  const [rhythmPhase, setRhythmPhase] = useState<'studying' | 'resting'>(
    () => initialSnap?.phase ?? 'studying'
  );
  const [pausedSecondsLeft, setPausedSecondsLeft] = useState<number | null>(
    () => initialSnap?.pausedSecondsLeft ?? null
  );
  const [phaseEndsAt, setPhaseEndsAt] = useState<number | null>(() =>
    initialSnap && (initialSnap.endsAt !== null || initialSnap.pausedSecondsLeft !== null)
      ? initialSnap.endsAt
      : Date.now() + 20 * 60 * 1000
  );
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const phaseSecondsLeft =
    pausedSecondsLeft ?? Math.max(0, Math.ceil(((phaseEndsAt ?? nowMs) - nowMs) / 1000));
  const isTimerPaused = pausedSecondsLeft !== null;
  const studySecondsLeft = rhythmPhase === 'studying' ? phaseSecondsLeft : 0;
  const restSecondsLeft = rhythmPhase === 'resting' ? phaseSecondsLeft : 0;

  const currentModuleProgress =
    allProgress[activeCatalogMeta.id] ?? createEmptyModuleProgress();
  const solvedIds = currentModuleProgress.solvedQuestIds;
  const activeQuest = activeModule?.quests.find((q) => q.id === activeQuestId) ?? null;
  const isCurrentQuestSolved = activeQuest ? solvedIds.includes(activeQuest.id) : false;

  // 持久化学习进度
  useEffect(() => {
    saveAllProgress(allProgress);
  }, [allProgress]);

  const handleChangeLearnerName = (name: string) => {
    setLearnerName(name);
    saveLearnerName(name);
  };

  // 更新当前知识点的进度辅助函数
  const updateModuleProgress = useCallback(
    (
      modId: string,
      updater: (prev: typeof currentModuleProgress) => typeof currentModuleProgress
    ) => {
      setAllProgress((prevAll) => {
        const base = prevAll[modId] ?? createEmptyModuleProgress();
        const updated = updater(base);
        return {
          ...prevAll,
          [modId]: { ...updated, updatedAt: new Date().toISOString() },
        };
      });
    },
    []
  );

  // 切换知识点模块
  const handleSelectModule = (id: string) => {
    const nextMeta = MODULE_CATALOG.find((m) => m.id === id);
    if (!nextMeta) return;
    const subj = getModuleSubjectKey(nextMeta);
    setActiveSubject(subj);
    setLastModuleBySubject((prev) => ({ ...prev, [subj]: id }));
    setActiveModuleId(id);
    setActiveTab('explore');
    setLastChangedKey(null);
    setPresetNote(null);
    const cached = getCachedModule(id);
    if (cached) {
      const nextFirstQuest = cached.quests[0]?.id ?? null;
      setLoadedModule(cached);
      setActiveQuestId(nextFirstQuest);
      setParams(getInitialParamsForModule(cached, nextFirstQuest));
    }
  };

  // URL 路由：当前课写入 #模块id；手动改地址或打开分享链接时跳到对应课
  const selectModuleRef = useRef(handleSelectModule);
  useEffect(() => {
    selectModuleRef.current = handleSelectModule;
  });
  useEffect(() => {
    if (window.location.hash !== `#${activeModuleId}`) {
      window.history.replaceState(null, '', `#${activeModuleId}`);
    }
  }, [activeModuleId]);
  useEffect(() => {
    const onHashChange = () => {
      const id = getModuleIdFromHash();
      if (id) selectModuleRef.current(id);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // 切换学科大类（数学 <-> 物理）自动恢复或进入该学科首课
  const handleSelectSubject = (subj: SubjectKey) => {
    setActiveSubject(subj);
    if (getModuleSubjectKey(activeCatalogMeta) !== subj) {
      const targetId =
        lastModuleBySubject[subj] ??
        (subj === 'geography' ? GEOGRAPHY_MODULE_CATALOG[0].id : subj === 'chemistry' ? CHEMISTRY_MODULE_CATALOG[0].id : subj === 'biology' ? BIOLOGY_MODULE_CATALOG[0].id : subj === 'physics' ? PHYSICS_CATALOG[0].id : MATH_CATALOG[0].id);
      handleSelectModule(targetId);
    }
  };

  // 切换探究小关卡或进入自由探索模式
  const handleSelectQuest = (questId: string | null) => {
    setActiveQuestId(questId);
    setPresetNote(null);
    setLastChangedKey(null);
    if (questId !== null && activeModule) {
      const targetQuest = activeModule.quests.find((q) => q.id === questId);
      if (targetQuest && !solvedIds.includes(questId)) {
        setParams(getInitialParamsForModule(activeModule, questId));
      }
    }
  };

  // 参数变更并实时判定探究关卡是否达成
  const handleParamChange = useCallback(
    (key: string, value: number) => {
      setPresetNote(null);
      setLastChangedKey(key);
      const next = { ...paramsRef.current, [key]: value };
      paramsRef.current = next;
      setParams(next);
      if (
        activeQuest &&
        !solvedIds.includes(activeQuest.id) &&
        activeQuest.checkSuccess(next)
      ) {
        updateModuleProgress(activeCatalogMeta.id, (prog) => ({
          ...prog,
          solvedQuestIds: prog.solvedQuestIds.includes(activeQuest.id)
            ? prog.solvedQuestIds
            : [...prog.solvedQuestIds, activeQuest.id],
        }));
        soundEngine.playSuccessChime();
      }
    },
    [activeQuest, solvedIds, activeCatalogMeta.id, updateModuleProgress]
  );

  const handleApplyPreset = (preset: PresetItem) => {
    setActiveQuestId(null);
    if (activeModule) setParams({ ...getInitialParamsForModule(activeModule, null), ...preset.values });
    setLastChangedKey(null);
    setPresetNote(preset.note);
  };

  // 重置只还原参数，不删除通关记录
  const handleResetParams = () => {
    if (!activeModule) return;
    setPresetNote(null);
    setLastChangedKey(null);
    setParams(getInitialParamsForModule(activeModule, activeQuest?.id ?? null));
  };

  // 清除本关记录并重玩（单独按钮触发）
  const handleReplayQuest = () => {
    if (!activeQuest) return;
    updateModuleProgress(activeCatalogMeta.id, (prog) => ({
      ...prog,
      solvedQuestIds: prog.solvedQuestIds.filter((id) => id !== activeQuest.id),
    }));
    setPresetNote(null);
    setLastChangedKey(null);
    if (activeModule) setParams(getInitialParamsForModule(activeModule, activeQuest.id));
  };

  // 易错点阅读与画布投射
  const handleMarkPitfallRead = (pitfallId: string) => {
    updateModuleProgress(activeCatalogMeta.id, (prog) => ({
      ...prog,
      readPitfallIds: prog.readPitfallIds.includes(pitfallId)
        ? prog.readPitfallIds
        : [...prog.readPitfallIds, pitfallId],
    }));
  };

  const handleProjectPitfallToCanvas = (pitfall: PitfallItem) => {
    if (!pitfall.demoParams) return;
    setActiveQuestId(null);
    if (activeModule) setParams({ ...getInitialParamsForModule(activeModule, null), ...pitfall.demoParams });
    setPresetNote(pitfall.demoNote ?? `📖 正在演示易错实例：${pitfall.title}`);
    soundEngine.playLaunchPop();
  };

  // 陷阱题作答与首次错因记录
  const handleSelectTrapOption = (trap: TrapQuestion, optionId: string) => {
    const opt = trap.options.find((o) => o.id === optionId);
    if (!opt) return;

    if (opt.isCorrect) {
      soundEngine.playSuccessChime();
    } else {
      soundEngine.playLaunchPop();
    }

    updateModuleProgress(activeCatalogMeta.id, (prog) => {
      const existing = prog.trapAttempts[trap.id];
      if (!existing) {
        return {
          ...prog,
          trapAttempts: {
            ...prog.trapAttempts,
            [trap.id]: {
              questionId: trap.id,
              firstOptionId: optionId,
              latestOptionId: optionId,
              fellIntoTrapOnFirstTry: !opt.isCorrect,
              isNowSolved: opt.isCorrect,
              attemptCount: 1,
            },
          },
        };
      }
      return {
        ...prog,
        trapAttempts: {
          ...prog.trapAttempts,
          [trap.id]: {
            ...existing,
            latestOptionId: optionId,
            isNowSolved: existing.isNowSolved || opt.isCorrect,
            attemptCount: existing.attemptCount + 1,
          },
        },
      };
    });
  };

  const handleDemoTrapOnCanvas = (demoParams: Record<string, number>, title: string) => {
    setActiveQuestId(null);
    if (activeModule) setParams({ ...getInitialParamsForModule(activeModule, null), ...demoParams });
    setPresetNote(`🔎 已在画布摆出【${title}】情境，观察图像找找线索吧！`);
    soundEngine.playLaunchPop();
  };

  // 番茄钟：每秒刷新“当前时间”，剩余秒数由结束时间戳推算
  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  // 学习阶段到点自动进入休息
  useEffect(() => {
    if (rhythmPhase === 'studying' && !isTimerPaused && phaseSecondsLeft <= 0) {
      setRhythmPhase('resting');
      setPhaseEndsAt(Date.now() + rhythmConfig.restMinutes * 60 * 1000);
      soundEngine.playRestBell();
    }
  }, [rhythmPhase, isTimerPaused, phaseSecondsLeft, rhythmConfig.restMinutes]);

  // 持久化计时状态，刷新页面无法绕过休息
  useEffect(() => {
    saveRhythmSnapshot({
      phase: rhythmPhase,
      endsAt: phaseEndsAt,
      pausedSecondsLeft,
      ...rhythmConfig,
    });
  }, [rhythmPhase, phaseEndsAt, pausedSecondsLeft, rhythmConfig]);

  const restartStudyCountdown = (minutes: number) => {
    const secs = minutes * 60;
    if (isTimerPaused) {
      setPausedSecondsLeft(secs);
    } else {
      setPhaseEndsAt(Date.now() + secs * 1000);
    }
  };

  const handleTogglePause = () => {
    if (isTimerPaused) {
      setPhaseEndsAt(Date.now() + (pausedSecondsLeft ?? 0) * 1000);
      setPausedSecondsLeft(null);
    } else {
      setPausedSecondsLeft(phaseSecondsLeft);
      setPhaseEndsAt(null);
    }
  };

  const handleUpdateRhythmConfig = (next: RhythmConfig) => {
    const studyChanged = next.studyMinutes !== rhythmConfig.studyMinutes;
    setRhythmConfig(next);
    if (studyChanged && rhythmPhase === 'studying') {
      restartStudyCountdown(next.studyMinutes);
    }
  };

  const handleStartRestNow = () => {
    setRhythmPhase('resting');
    setPausedSecondsLeft(null);
    setPhaseEndsAt(Date.now() + rhythmConfig.restMinutes * 60 * 1000);
    soundEngine.playRestBell();
  };

  const handleFinishRest = () => {
    setRhythmPhase('studying');
    setPausedSecondsLeft(null);
    setPhaseEndsAt(Date.now() + rhythmConfig.studyMinutes * 60 * 1000);
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  };

  const handleExportTotalSummary = async () => {
    const [{ all }, exporter] = await Promise.all([
      loadAllModules(),
      import('./utils/reportExporter'),
    ]);
    exporter.exportAllStudiedSummaryHtml(all, allProgress, learnerName);
  };

  const CanvasComponent = activeModule?.CanvasComponent ?? null;
  const solvedTrapsCount = activeModule
    ? activeModule.traps.filter((t) => currentModuleProgress.trapAttempts[t.id]?.isNowSolved).length
    : activeCatalogMeta.trapIds.filter((tid) => currentModuleProgress.trapAttempts[tid]?.isNowSolved)
        .length;

  const STEP_TABS: {
    id: LearningStepTab;
    label: string;
    badge: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'explore',
      label: '1.动手闯关',
      badge: `${solvedIds.length}/${activeModule?.quests.length ?? activeCatalogMeta.questCount}`,
      icon: Gamepad2,
    },
    {
      id: 'pitfalls',
      label: '2.易错避坑',
      badge: `${activeModule?.pitfalls.length ?? '-'}例`,
      icon: AlertTriangle,
    },
    {
      id: 'traps',
      label: '3.陷阱挑战',
      badge: `${solvedTrapsCount}/${activeModule?.traps.length ?? activeCatalogMeta.trapIds.length}`,
      icon: ShieldCheck,
    },
    {
      id: 'report',
      label: '4.成果报告',
      badge: '导出',
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-slate-800">
      <HeaderBar
        activeModule={displayMeta}
        activeSubject={activeSubject}
        onSelectSubject={handleSelectSubject}
        totalModulesCount={MODULE_CATALOG.length}
        onOpenMobileCurriculum={() => setMobileSidebarOpen(true)}
        muted={muted}
        onToggleMute={handleToggleMute}
        secondsLeft={studySecondsLeft}
        isPaused={isTimerPaused}
        rhythmConfig={rhythmConfig}
        onTogglePause={handleTogglePause}
        onResetStudy={() => restartStudyCountdown(rhythmConfig.studyMinutes)}
        onStartRestNow={handleStartRestNow}
        onUpdateRhythmConfig={handleUpdateRhythmConfig}
      />

      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {/* 左侧：中小学多学科课本目录树 */}
        <CurriculumSidebar
          modules={MODULE_CATALOG}
          edition={displayEdition}
          placements={placements}
          editionLoading={editionLoading}
          editionError={displayEdition !== 'general' && editionError}
          onSelectEdition={handleSelectEdition}
          onRetryEdition={() => setEditionRetry((n) => n + 1)}
          activeSubject={activeSubject}
          onSelectSubject={handleSelectSubject}
          roadmapPreviews={JUNIOR_HIGH_ROADMAP_PREVIEWS}
          activeModuleId={activeCatalogMeta.id}
          allProgress={allProgress}
          onSelectModule={handleSelectModule}
          onExportTotalReport={handleExportTotalSummary}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* 右侧主沙盒工作台 */}
        <main className="flex-1 min-w-0 px-3 sm:px-6 py-4 sm:py-6">
          <div className="mb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-700 mb-1">
              <span>{activeCatalogMeta.subject}</span>
              <span>•</span>
              <span>{displayMeta.grade}</span>
              <span>•</span>
              <span>{displayMeta.chapter}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {activeCatalogMeta.title}
            </h2>
            {activeModule && (
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeModule.subtitle}</p>
            )}
            {displayEdition !== 'general' && (
              <p className="text-xs text-slate-600 mt-1">
                {getEditionLabel(edition)}：{activePlacement ? <>
                  关联知识点「{activePlacement[3]}」 · <a className="underline text-sky-700" href={EDITION_SOURCES[activePlacement[4]].url} target="_blank" rel="noreferrer">{EDITION_SOURCES[activePlacement[4]].label}</a>
                </> : editionLoading ? '目录加载中…' : '本专题的章节对应关系尚待核对，仍可使用通用实验。'}
              </p>
            )}
            {activeSubject !== 'biology' && activeSubject !== 'chemistry' && activeSubject !== 'geography' && <TextbookComparison key={activeCatalogMeta.id} moduleId={activeCatalogMeta.id} />}
          </div>

          {!activeModule || !CanvasComponent ? (
            <div
              role="status"
              className="min-h-[360px] rounded-3xl bg-white border border-slate-200/90 flex items-center justify-center text-sm text-slate-500"
            >
              课程模块加载中…
            </div>
          ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
            {/* 左栏/上方：动态交互画布（在任何学习步骤下都保持可见，随时联动验证！） */}
            <div className="lg:col-span-7 space-y-4">
              <Suspense
                fallback={
                  <div
                    role="status"
                    className="min-h-[320px] rounded-3xl bg-white border border-slate-200/90 flex items-center justify-center text-sm text-slate-500"
                  >
                    实验台加载中…
                  </div>
                }
              >
                <CanvasWithMotion key={activeCatalogMeta.id} Canvas={CanvasComponent} controls={activeModule.params}
                  params={params}
                  onParamChange={handleParamChange}
                  activeQuest={activeTab === 'explore' ? activeQuest : null}
                  isQuestSolved={isCurrentQuestSolved}
                  lastChangedKey={lastChangedKey}
                  presetNote={presetNote}
                />
              </Suspense>

              <ObservationNotebook key={activeCatalogMeta.id} controls={activeModule.params}
                values={params} observation={activeModule.summaryPoints[0]} />

              {/* 当切换到避坑或陷阱挑战标签时，画布下方依然提供参数控制台方便孩子自己动手验证 */}
              {activeTab !== 'explore' && (
                <ParameterPanel
                  paramsMeta={activeModule.params}
                  values={params}
                  presets={activeModule.presets}
                  onChange={handleParamChange}
                  onApplyPreset={handleApplyPreset}
                  onReset={handleResetParams}
                />
              )}
            </div>

            {/* 右栏/下方：四步完整学习闭环面板 */}
            <div className="lg:col-span-5 space-y-4">
              {/* 四步闭环导航条（44px+ 平板触控友好） */}
              <div
                role="tablist"
                aria-label="四步学习闭环"
                className="bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-2xs grid grid-cols-4 gap-1"
              >
                {STEP_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[46px] px-1.5 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-center transition cursor-pointer ${
                        active
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs font-extrabold">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          active ? 'text-sky-100' : 'text-slate-400'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeTab === 'explore' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                  <QuestCardPanel
                    quests={activeModule.quests}
                    activeQuestId={activeQuestId}
                    solvedIds={solvedIds}
                    params={params}
                    onSelectQuest={handleSelectQuest}
                    onReplayQuest={handleReplayQuest}
                  />
                  <ParameterPanel
                    paramsMeta={activeModule.params}
                    values={params}
                    presets={activeModule.presets}
                    onChange={handleParamChange}
                    onApplyPreset={handleApplyPreset}
                    onReset={handleResetParams}
                  />
                </div>
              )}

              {activeTab === 'pitfalls' && (
                <PitfallPanel
                  pitfalls={activeModule.pitfalls}
                  readIds={currentModuleProgress.readPitfallIds}
                  onMarkRead={handleMarkPitfallRead}
                  onProjectToCanvas={handleProjectPitfallToCanvas}
                />
              )}

              {activeTab === 'traps' && (
                <TrapQuizPanel
                  traps={activeModule.traps}
                  attempts={currentModuleProgress.trapAttempts}
                  onSelectOption={handleSelectTrapOption}
                  onDemoQuestionOnCanvas={handleDemoTrapOnCanvas}
                />
              )}

              {activeTab === 'report' && (
                <LearningReportPanel
                  module={activeModule}
                  progress={currentModuleProgress}
                  learnerName={learnerName}
                  onChangeLearnerName={handleChangeLearnerName}
                  onExportHtml={() =>
                    import('./utils/reportExporter').then((m) =>
                      m.exportModuleHtmlReport(activeModule, currentModuleProgress, learnerName)
                    )
                  }
                  onExportMarkdown={() =>
                    import('./utils/reportExporter').then((m) =>
                      m.exportModuleMarkdownReport(activeModule, currentModuleProgress, learnerName)
                    )
                  }
                  onExportTotalHtml={handleExportTotalSummary}
                />
              )}
            </div>
          </div>
          )}
        </main>
      </div>

      <footer className="py-3 px-4 text-center text-xs text-slate-400 border-t border-slate-200/60">
        悟理沙盒 SparkSandbox · 数学、物理、生物、化学、地理互动专题（MIT License）
      </footer>

      {rhythmPhase === 'resting' && (
        <RestOverlay
          restSecondsLeft={restSecondsLeft}
          strictRest={rhythmConfig.strictRest}
          onFinishRest={handleFinishRest}
        />
      )}
    </div>
  );
};

export default App;
