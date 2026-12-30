import React from 'react';
import { Sparkles, Volume2, VolumeX, BookOpen } from 'lucide-react';
import type { RhythmConfig, TopicModule } from '../types/sandbox';
import { StudyRhythmTimer } from './StudyRhythmTimer';

interface HeaderBarProps {
  modules: TopicModule[];
  activeModule: TopicModule;
  onSelectModule: (id: string) => void;
  muted: boolean;
  onToggleMute: () => void;
  secondsLeft: number;
  isPaused: boolean;
  rhythmConfig: RhythmConfig;
  onTogglePause: () => void;
  onResetStudy: () => void;
  onStartRestNow: () => void;
  onUpdateRhythmConfig: (next: RhythmConfig) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  modules,
  activeModule,
  onSelectModule,
  muted,
  onToggleMute,
  secondsLeft,
  isPaused,
  rhythmConfig,
  onTogglePause,
  onResetStudy,
  onStartRestNow,
  onUpdateRhythmConfig,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F6F5F0]/90 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* 左侧品牌与模块选择 */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base sm:text-lg text-slate-900 truncate">
                悟理沙盒
              </h1>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-sky-100 text-sky-800">
                {activeModule.subject} · {activeModule.grade}
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate hidden sm:block">
              动手试错看见规律，不靠死记硬背学理科
            </p>
          </div>

          {/* 未来扩展多知识点时的快捷切换下拉器 */}
          {modules.length > 1 && (
            <div className="ml-2 flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-2.5 min-h-[40px]">
              <BookOpen className="w-4 h-4 text-slate-400" />
              <select
                value={activeModule.id}
                onChange={(e) => onSelectModule(e.target.value)}
                className="text-sm font-medium text-slate-700 bg-transparent outline-none cursor-pointer"
              >
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* 右侧：音效开关 + 身心节奏防沉迷番茄钟 */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            className="min-h-[44px] min-w-[44px] rounded-full bg-white/90 hover:bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 transition cursor-pointer shadow-xs"
            title={muted ? '开启提示音效' : '关闭提示音效'}
            aria-label={muted ? '开启提示音效' : '关闭提示音效'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <StudyRhythmTimer
            secondsLeft={secondsLeft}
            isPaused={isPaused}
            config={rhythmConfig}
            onTogglePause={onTogglePause}
            onResetStudy={onResetStudy}
            onStartRestNow={onStartRestNow}
            onUpdateConfig={onUpdateRhythmConfig}
          />
        </div>
      </div>
    </header>
  );
};
