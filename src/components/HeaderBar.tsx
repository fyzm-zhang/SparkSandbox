import React from 'react';
import { Sparkles, Volume2, VolumeX, Menu, Calculator, Atom, Leaf, FlaskConical, Globe } from 'lucide-react';
import type { RhythmConfig } from '../types/sandbox';
import type { SubjectKey } from '../modules/registry';
import { StudyRhythmTimer } from './StudyRhythmTimer';

interface HeaderBarProps {
  activeModule: { subject: string; grade: string; chapter: string };
  activeSubject: SubjectKey;
  onSelectSubject: (subj: SubjectKey) => void;
  totalModulesCount: number;
  onOpenMobileCurriculum: () => void;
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
  activeModule,
  activeSubject,
  onSelectSubject,
  totalModulesCount,
  onOpenMobileCurriculum,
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
    <header className="sticky top-0 z-30 bg-[#F6F5F0]/92 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 py-2.5">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
        {/* 左侧：选课抽屉按钮 + 品牌 + 顶栏快捷双学科切换 */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileCurriculum}
            aria-label="打开中小学选课目录"
            className="xl:hidden min-h-[44px] px-3 rounded-xl bg-white hover:bg-sky-50 border border-slate-200/90 text-slate-800 text-xs font-extrabold flex items-center gap-1.5 shadow-2xs transition cursor-pointer shrink-0"
            title="打开中小学选课目录"
          >
            <Menu className="w-4 h-4 text-sky-600" />
            <span>选课 ({totalModulesCount})</span>
          </button>

          <div className="hidden sm:flex w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white items-center justify-center shadow-sm shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base sm:text-lg text-slate-900 truncate">
                悟理沙盒
              </h1>
              <span
                className={`hidden md:inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold truncate ${
                  activeSubject === 'physics'
                    ? 'bg-indigo-100 text-indigo-800'
                    : activeSubject === 'biology'
                      ? 'bg-emerald-100 text-emerald-800'
                      : activeSubject === 'chemistry'
                        ? 'bg-violet-100 text-violet-800'
                        : activeSubject === 'geography'
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-sky-100 text-sky-800'
                }`}
              >
                {activeModule.subject} · {activeModule.grade} · {activeModule.chapter}
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate hidden lg:block">
              动手试错 → 易错实例辨析 → 陷阱闯关诊断 → 导出温习讲义
            </p>
          </div>

          {/* 顶栏快捷学科切换（平板与桌面均可一键切换数学/物理） */}
          <div
            role="group"
            aria-label="学科切换"
            className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/90 border border-slate-200/80 ml-2 shrink-0"
          >
            <button
              type="button"
              aria-pressed={activeSubject === 'math'}
              onClick={() => onSelectSubject('math')}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer ${
                activeSubject === 'math'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              数学
            </button>
            <button
              type="button"
              aria-pressed={activeSubject === 'physics'}
              onClick={() => onSelectSubject('physics')}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer ${
                activeSubject === 'physics'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Atom className="w-3.5 h-3.5" />
              物理
            </button>
            <button type="button" aria-pressed={activeSubject === 'biology'} onClick={() => onSelectSubject('biology')}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer ${activeSubject === 'biology' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Leaf className="w-3.5 h-3.5" /> 生物
            </button>
            <button type="button" aria-pressed={activeSubject === 'chemistry'} onClick={() => onSelectSubject('chemistry')}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer ${activeSubject === 'chemistry' ? 'bg-violet-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              <FlaskConical className="w-3.5 h-3.5" /> 化学
            </button>
            <button type="button" aria-pressed={activeSubject === 'geography'} onClick={() => onSelectSubject('geography')}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer ${activeSubject === 'geography' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Globe className="w-3.5 h-3.5" /> 地理
            </button>
          </div>
        </div>

        {/* 右侧：音效开关 + 防沉迷番茄钟 */}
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
