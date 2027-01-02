import { beforeAll, describe, expect, it } from 'vitest';
import { MODULE_CATALOG, loadAllModules } from '../modules/registry';
import { displayLetter, seededShuffle } from '../utils/shuffle';
import {
  loadAllProgress,
  loadLearnerName,
  loadRhythmSnapshot,
  saveAllProgress,
  saveLearnerName,
  saveRhythmSnapshot,
} from '../utils/storage';
import type { ParamControl, TopicModule } from '../types/sandbox';

let MATH_MODULES: TopicModule[] = [];
let PHYSICS_MODULES: TopicModule[] = [];
let BIOLOGY_MODULES: TopicModule[] = [];
let CHEMISTRY_MODULES: TopicModule[] = [];
let GEOGRAPHY_MODULES: TopicModule[] = [];
let TOPIC_MODULES: TopicModule[] = [];

beforeAll(async () => {
  const loaded = await loadAllModules();
  MATH_MODULES = loaded.math;
  PHYSICS_MODULES = loaded.physics;
  BIOLOGY_MODULES = loaded.biology;
  CHEMISTRY_MODULES = loaded.chemistry;
  GEOGRAPHY_MODULES = loaded.geography;
  TOPIC_MODULES = loaded.all;
});

/**
 * 在滑块合法范围内搜索是否存在能通关的参数组合（用于校验每个关卡都真实可解）
 */
function canSolveWithinBounds(
  paramsMeta: ParamControl[],
  baseParams: Record<string, number>,
  checkSuccess: (p: Record<string, number>) => boolean
): boolean {
  // 生成每个参数的候选采样点（覆盖 min..max 的所有离散步进点，若步进过多则取均匀点+整数点）
  const candidatesPerParam: Record<string, number[]> = {};
  for (const ctrl of paramsMeta) {
    const vals = new Set<number>([ctrl.min, ctrl.max, ctrl.defaultValue]);
    if (baseParams[ctrl.key] !== undefined) vals.add(baseParams[ctrl.key]);
    const stepsCount = Math.round((ctrl.max - ctrl.min) / ctrl.step);
    if (stepsCount <= 60) {
      for (let i = 0; i <= stepsCount; i++) {
        const decimals = ctrl.step.toString().includes('.')
          ? ctrl.step.toString().split('.')[1].length
          : 0;
        vals.add(Number((ctrl.min + i * ctrl.step).toFixed(decimals)));
      }
    } else {
      for (let i = 0; i <= 40; i++) {
        vals.add(ctrl.min + ((ctrl.max - ctrl.min) * i) / 40);
      }
    }
    candidatesPerParam[ctrl.key] = [...vals].filter((v) => v >= ctrl.min && v <= ctrl.max);
  }

  // 1) 单参数调节即可过关
  for (const ctrl of paramsMeta) {
    for (const v of candidatesPerParam[ctrl.key]) {
      if (checkSuccess({ ...baseParams, [ctrl.key]: v })) return true;
    }
  }

  // 2) 双参数组合调节过关
  for (let i = 0; i < paramsMeta.length; i++) {
    for (let j = i + 1; j < paramsMeta.length; j++) {
      const p1 = paramsMeta[i];
      const p2 = paramsMeta[j];
      for (const v1 of candidatesPerParam[p1.key]) {
        for (const v2 of candidatesPerParam[p2.key]) {
          if (checkSuccess({ ...baseParams, [p1.key]: v1, [p2.key]: v2 })) return true;
        }
      }
    }
  }

  // 3) 三参数及以上回溯搜索（针对 3 参数关卡）
  const keys = paramsMeta.map((p) => p.key);
  const current = { ...baseParams };
  function dfs(idx: number): boolean {
    if (idx === keys.length) return checkSuccess(current);
    const k = keys[idx];
    const list = candidatesPerParam[k];
    // 若单参数较多则抽样关键点防组合爆炸
    const sampled =
      list.length <= 15
        ? list
        : list.filter(
            (v, index) =>
              index % Math.ceil(list.length / 15) === 0 || v === 0 || Number.isInteger(v)
          );
    for (const v of sampled) {
      current[k] = v;
      if (dfs(idx + 1)) return true;
    }
    return false;
  }
  return dfs(0);
}

describe('SparkSandbox 课程模块与参数范围完整性测试', () => {
  it('注册表包含数学、物理、生物、化学和地理模块，所有模块 ID 唯一且与首屏目录索引严格一致', () => {
    expect(MATH_MODULES.length).toBe(34);
    expect(PHYSICS_MODULES.length).toBe(12);
    expect(BIOLOGY_MODULES.length).toBe(12);
    expect(CHEMISTRY_MODULES.length).toBe(12);
    expect(GEOGRAPHY_MODULES.length).toBe(12);
    expect(TOPIC_MODULES.length).toBe(82);
    expect(MODULE_CATALOG.length).toBe(82);

    const ids = TOPIC_MODULES.map((m) => m.id);
    expect(new Set(ids).size).toBe(TOPIC_MODULES.length);

    // 确保首屏轻量目录索引与懒加载模块真实元数据 100% 同步
    for (let i = 0; i < TOPIC_MODULES.length; i++) {
      const mod = TOPIC_MODULES[i];
      const cat = MODULE_CATALOG[i];
      expect(cat).toEqual({
        id: mod.id,
        gradeId: mod.gradeId,
        subject: mod.subject,
        grade: mod.grade,
        chapter: mod.chapter,
        title: mod.title,
        questCount: mod.quests.length,
        trapIds: mod.traps.map((t) => t.id),
      });
    }
  });

  it('所有滑块自身范围合法，且预设/关卡初始值/易错演示/陷阱演示参数均不越界', () => {
    const violations: string[] = [];

    for (const mod of TOPIC_MODULES) {
      const paramMap = new Map<string, ParamControl>();
      for (const p of mod.params) {
        if (p.min >= p.max || p.step <= 0) {
          violations.push(`${mod.id}: 参数 ${p.key} 的 min/max/step 非法`);
        }
        if (p.defaultValue < p.min || p.defaultValue > p.max) {
          violations.push(
            `${mod.id}: 参数 ${p.key} defaultValue=${p.defaultValue} 超出 [${p.min}, ${p.max}]`
          );
        }
        paramMap.set(p.key, p);
      }

      const checkParamBag = (source: string, bag?: Record<string, number>) => {
        if (!bag) return;
        for (const [k, val] of Object.entries(bag)) {
          const ctrl = paramMap.get(k);
          if (!ctrl) {
            violations.push(`${mod.id} (${source}): 引用了未定义参数键 "${k}"`);
            continue;
          }
          if (val < ctrl.min - 1e-9 || val > ctrl.max + 1e-9) {
            violations.push(
              `${mod.id} (${source}): ${k}=${val} 超出滑块范围 [${ctrl.min}, ${ctrl.max}]`
            );
          }
        }
      };

      for (const pre of mod.presets) checkParamBag(`preset:${pre.id}`, pre.values);
      for (const q of mod.quests) checkParamBag(`quest:${q.id}`, q.initialParams);
      for (const pf of mod.pitfalls) checkParamBag(`pitfall:${pf.id}`, pf.demoParams);
      for (const tr of mod.traps) checkParamBag(`trap:${tr.id}`, tr.demoParams);
    }

    expect(violations).toEqual([]);
  });
});

describe('SparkSandbox 引导闯关过关条件可解性测试', () => {
  it('每个关卡初始状态未提前过关，且在滑块合法范围内必定可通关', () => {
    const questIds = new Set<string>();
    const failures: string[] = [];

    for (const mod of TOPIC_MODULES) {
      expect(mod.quests.length).toBeGreaterThanOrEqual(1);
      const defaults = Object.fromEntries(mod.params.map((p) => [p.key, p.defaultValue]));

      for (const q of mod.quests) {
        expect(questIds.has(q.id)).toBe(false);
        questIds.add(q.id);

        const startParams = { ...defaults, ...q.initialParams };
        if (q.checkSuccess(startParams)) {
          failures.push(`${mod.id}/${q.id}: initialParams 无需操作已直接判定过关`);
        }
        expect(q.liveProgressHint(startParams).trim().length).toBeGreaterThan(0);

        if (!canSolveWithinBounds(mod.params, startParams, q.checkSuccess)) {
          failures.push(`${mod.id}/${q.id}: 在滑块 [min, max] 范围内未找到可过关参数`);
        }
      }
    }

    expect(failures).toEqual([]);
  });
});

describe('SparkSandbox 陷阱题库结构与选项随机打乱测试', () => {
  it('全部陷阱题均不少于 3 个选项、仅 1 个正确答案，且每个错误选项均有专属错因诊断', () => {
    const trapIds = new Set<string>();
    let totalTraps = 0;

    for (const mod of TOPIC_MODULES) {
      expect(mod.traps.length).toBeGreaterThanOrEqual(1);
      for (const tr of mod.traps) {
        totalTraps++;
        expect(trapIds.has(tr.id)).toBe(false);
        trapIds.add(tr.id);

        expect(tr.options.length).toBeGreaterThanOrEqual(3);
        const optIds = tr.options.map((o) => o.id);
        expect(new Set(optIds).size).toBe(optIds.length);

        const correctOpts = tr.options.filter((o) => o.isCorrect);
        expect(correctOpts.length).toBe(1);

        for (const opt of tr.options) {
          expect(opt.label.trim().length).toBeGreaterThan(0);
          expect(opt.diagnosis.trim().length).toBeGreaterThan(10);
          if (!opt.isCorrect) {
            expect((opt.trapTag ?? '').trim().length).toBeGreaterThan(0);
          }
        }
      }
    }

    expect(totalTraps).toBeGreaterThanOrEqual(66);
  });

  it('打乱后正确答案均匀分布在 A/B/C 各位置，且答错后切换种子可产生新排列', () => {
    const letterCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    let reshuffledOnRetryCount = 0;

    for (const mod of TOPIC_MODULES) {
      for (const tr of mod.traps) {
        const firstOrder = seededShuffle(tr.options, `${tr.id}:0`);
        // 相同种子两次调用结果严格一致（刷新不跳动）
        expect(seededShuffle(tr.options, `${tr.id}:0`).map((o) => o.id)).toEqual(
          firstOrder.map((o) => o.id)
        );

        const correctIdx = firstOrder.findIndex((o) => o.isCorrect);
        const letter = displayLetter(correctIdx);
        letterCounts[letter] = (letterCounts[letter] ?? 0) + 1;

        const retryOrder = seededShuffle(tr.options, `${tr.id}:1`);
        if (retryOrder.map((o) => o.id).join(',') !== firstOrder.map((o) => o.id).join(',')) {
          reshuffledOnRetryCount++;
        }
      }
    }

    // 打破原先“0 道是 A、76% 是 B”的位置规律：A/B/C 每个位置至少承载 20% 以上的正确答案
    expect(letterCounts.A).toBeGreaterThanOrEqual(14);
    expect(letterCounts.B).toBeGreaterThanOrEqual(14);
    expect(letterCounts.C).toBeGreaterThanOrEqual(14);
    expect(reshuffledOnRetryCount).toBeGreaterThan(40);
  });
});

describe('SparkSandbox 本地存储异常容错测试', () => {
  it('当 localStorage 被浏览器禁用抛出异常时，所有读写函数均安全降级不崩溃', () => {
    const brokenStorage = {
      getItem: () => {
        throw new Error('SecurityError: storage disabled');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    const origWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', {
      value: { localStorage: brokenStorage },
      configurable: true,
      writable: true,
    });

    try {
      expect(loadAllProgress()).toEqual({});
      expect(() => saveAllProgress({})).not.toThrow();
      expect(loadLearnerName()).toBe('');
      expect(() => saveLearnerName('小宇')).not.toThrow();
      expect(loadRhythmSnapshot()).toBeNull();
      expect(() =>
        saveRhythmSnapshot({
          phase: 'resting',
          endsAt: Date.now() + 60_000,
          pausedSecondsLeft: null,
          studyMinutes: 20,
          restMinutes: 5,
          strictRest: true,
        })
      ).not.toThrow();
    } finally {
      if (origWindow === undefined) {
        // @ts-expect-error restore undefined window in Node test env
        delete globalThis.window;
      } else {
        Object.defineProperty(globalThis, 'window', {
          value: origWindow,
          configurable: true,
          writable: true,
        });
      }
    }
  });
});
