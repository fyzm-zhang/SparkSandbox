import type { AllLearningProgress, ModuleLearningProgress } from '../types/sandbox';

const STORAGE_KEY = 'spark_sandbox_learning_progress_v2';
const LEARNER_NAME_KEY = 'spark_sandbox_learner_name';

export function createEmptyModuleProgress(): ModuleLearningProgress {
  return {
    solvedQuestIds: [],
    readPitfallIds: [],
    trapAttempts: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadAllProgress(): AllLearningProgress {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as AllLearningProgress;
  } catch {
    return {};
  }
}

export function saveAllProgress(progress: AllLearningProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // 忽略隐私模式配额异常
  }
}

export function loadLearnerName(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(LEARNER_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveLearnerName(name: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LEARNER_NAME_KEY, name);
  } catch {
    // 存储被禁用时静默忽略，避免白屏
  }
}

/**
 * 护眼计时持久化：只存“阶段结束的时间戳”，刷新后按时间差计算剩余秒数
 */
export interface RhythmSnapshot {
  phase: 'studying' | 'resting';
  /** 当前阶段结束的时间戳（毫秒）；暂停时为 null */
  endsAt: number | null;
  /** 暂停时冻结的剩余秒数 */
  pausedSecondsLeft: number | null;
  studyMinutes: number;
  restMinutes: number;
  strictRest: boolean;
}

const RHYTHM_KEY = 'spark_sandbox_rhythm_v1';

export function loadRhythmSnapshot(): RhythmSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(RHYTHM_KEY);
    return raw ? (JSON.parse(raw) as RhythmSnapshot) : null;
  } catch {
    return null;
  }
}

export function saveRhythmSnapshot(snap: RhythmSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RHYTHM_KEY, JSON.stringify(snap));
  } catch {
    // 忽略
  }
}
