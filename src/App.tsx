import React, { useState, useEffect, useCallback } from 'react';
import { TOPIC_MODULES } from './modules/registry';
import type { PresetItem, RhythmConfig, TopicModule } from './types/sandbox';
import { HeaderBar } from './components/HeaderBar';
import { ParameterPanel } from './components/ParameterPanel';
import { QuestCardPanel } from './components/QuestCardPanel';
import { RestOverlay } from './components/RestOverlay';
import { soundEngine } from './utils/sound';

function getInitialParamsForModule(mod: TopicModule, questId: string | null): Record<string, number> {
  const quest = mod.quests.find((q) => q.id === questId);
  if (quest) {
    return { ...quest.initialParams };
  }
  const defaults: Record<string, number> = {};
  mod.params.forEach((p) => {
    defaults[p.key] = p.defaultValue;
  });
  return defaults;
}

export const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState<string>(TOPIC_MODULES[0].id);
  const activeModule =
    TOPIC_MODULES.find((m) => m.id === activeModuleId) ?? TOPIC_MODULES[0];

  const firstQuestId = activeModule.quests[0]?.id ?? null;
  const [activeQuestId, setActiveQuestId] = useState<string | null>(firstQuestId);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [params, setParams] = useState<Record<string, number>>(() =>
    getInitialParamsForModule(activeModule, firstQuestId)
  );
  const [lastChangedKey, setLastChangedKey] = useState<string | null>(null);
  const [presetNote, setPresetNote] = useState<string | null>(null);
  const [muted, setMuted] = useState<boolean>(false);

  // 学习与休息防沉迷番茄钟状态（默认学习 20 分钟、休息 5 分钟）
  const [rhythmConfig, setRhythmConfig] = useState<RhythmConfig>({
    studyMinutes: 20,
    restMinutes: 5,
    strictRest: false,
  });
  const [rhythmPhase, setRhythmPhase] = useState<'studying' | 'resting'>('studying');
  const [studySecondsLeft, setStudySecondsLeft] = useState<number>(20 * 60);
  const [restSecondsLeft, setRestSecondsLeft] = useState<number>(5 * 60);
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);

  const activeQuest = activeModule.quests.find((q) => q.id === activeQuestId) ?? null;
  const isCurrentQuestSolved = activeQuest ? solvedIds.includes(activeQuest.id) : false;

  // 切换知识点模块
  const handleSelectModule = (id: string) => {
    const nextMod = TOPIC_MODULES.find((m) => m.id === id);
    if (!nextMod) return;
    const nextFirstQuest = nextMod.quests[0]?.id ?? null;
    setActiveModuleId(id);
    setActiveQuestId(nextFirstQuest);
    setParams(getInitialParamsForModule(nextMod, nextFirstQuest));
    setLastChangedKey(null);
    setPresetNote(null);
  };

  // 切换关卡或进入自由探索模式
  const handleSelectQuest = (questId: string | null) => {
    setActiveQuestId(questId);
    setPresetNote(null);
    setLastChangedKey(null);
    if (questId !== null) {
      const targetQuest = activeModule.quests.find((q) => q.id === questId);
      if (targetQuest && !solvedIds.includes(questId)) {
        setParams({ ...targetQuest.initialParams });
      }
    }
  };

  // 参数变更并实时检测闯关是否成功
  const handleParamChange = useCallback(
    (key: string, value: number) => {
      setPresetNote(null);
      setLastChangedKey(key);
      setParams((prev) => {
        const next = { ...prev, [key]: value };
        if (
          activeQuest &&
          !solvedIds.includes(activeQuest.id) &&
          activeQuest.checkSuccess(next)
        ) {
          setSolvedIds((old) =>
            old.includes(activeQuest.id) ? old : [...old, activeQuest.id]
          );
          soundEngine.playSuccessChime();
        }
        return next;
      });
    },
    [activeQuest, solvedIds]
  );

  // 应用趣味预设场景时自动切入自由探索模式，避免误通关剧透
  const handleApplyPreset = (preset: PresetItem) => {
    setActiveQuestId(null);
    setParams({ ...preset.values });
    setLastChangedKey(null);
    setPresetNote(preset.note);
  };

  // 重置当前模式参数（若在关卡中，允许重新挑战）
  const handleResetParams = () => {
    setPresetNote(null);
    setLastChangedKey(null);
    if (activeQuest) {
      setSolvedIds((prev) => prev.filter((id) => id !== activeQuest.id));
      setParams({ ...activeQuest.initialParams });
    } else {
      setParams(getInitialParamsForModule(activeModule, null));
    }
  };

  // 番茄钟计时器主循环
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (rhythmPhase === 'studying') {
        if (isTimerPaused) return;
        setStudySecondsLeft((prev) => {
          if (prev <= 1) {
            setRhythmPhase('resting');
            setRestSecondsLeft(rhythmConfig.restMinutes * 60);
            soundEngine.playRestBell();
            return 0;
          }
          return prev - 1;
        });
      } else {
        setRestSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [rhythmPhase, isTimerPaused, rhythmConfig.restMinutes]);

  const handleUpdateRhythmConfig = (next: RhythmConfig) => {
    const studyChanged = next.studyMinutes !== rhythmConfig.studyMinutes;
    setRhythmConfig(next);
    if (studyChanged && rhythmPhase === 'studying') {
      setStudySecondsLeft(next.studyMinutes * 60);
    }
  };

  const handleStartRestNow = () => {
    setRhythmPhase('resting');
    setRestSecondsLeft(rhythmConfig.restMinutes * 60);
    soundEngine.playRestBell();
  };

  const handleFinishRest = () => {
    setRhythmPhase('studying');
    setStudySecondsLeft(rhythmConfig.studyMinutes * 60);
    setIsTimerPaused(false);
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  };

  const CanvasComponent = activeModule.CanvasComponent;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-slate-800">
      {/* 顶部栏：模块标题 + 音效控制 + 学习/休息节奏守护番茄钟 */}
      <HeaderBar
        modules={TOPIC_MODULES}
        activeModule={activeModule}
        onSelectModule={handleSelectModule}
        muted={muted}
        onToggleMute={handleToggleMute}
        secondsLeft={studySecondsLeft}
        isPaused={isTimerPaused}
        rhythmConfig={rhythmConfig}
        onTogglePause={() => setIsTimerPaused((p) => !p)}
        onResetStudy={() => setStudySecondsLeft(rhythmConfig.studyMinutes * 60)}
        onStartRestNow={handleStartRestNow}
        onUpdateRhythmConfig={handleUpdateRhythmConfig}
      />

      {/* 主工作台：桌面端左画布右控制栏，iPad 平板竖屏自适应为上画布 + 下双栏触控台 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {activeModule.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeModule.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* 左侧 / 上方：实时动态交互画布 */}
          <div className="lg:col-span-7">
            <CanvasComponent
              params={params}
              onParamChange={handleParamChange}
              activeQuest={activeQuest}
              isQuestSolved={isCurrentQuestSolved}
              lastChangedKey={lastChangedKey}
              presetNote={presetNote}
            />
          </div>

          {/* 右侧 / 下方：iPad 竖屏 (md) 自动并排展示闯关卡片与大尺寸滑块面板，大屏桌面垂直堆叠 */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
            <QuestCardPanel
              quests={activeModule.quests}
              activeQuestId={activeQuestId}
              solvedIds={solvedIds}
              params={params}
              onSelectQuest={handleSelectQuest}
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
        </div>
      </main>

      {/* 极简页脚 */}
      <footer className="py-3 px-4 text-center text-xs text-slate-400 border-t border-slate-200/60">
        悟理沙盒 SparkSandbox · 开源互动探究学习计划（MIT License）· 让理解发生在背诵之前
      </footer>

      {/* 护眼/伸展休息提醒全屏遮罩 */}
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
