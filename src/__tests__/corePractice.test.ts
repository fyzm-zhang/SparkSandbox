import { describe, expect, it } from 'vitest';
import { loadAllModules } from '../modules/registry';
import { getRetryPractice } from '../components/RetryPractice';

describe('核心课程与订正练习', () => {
  it('核心课程至少包含三关和三题', async () => {
    const { all } = await loadAllModules();
    for (const id of ['g3-fraction-intro', 'g7-linear-system', 'phy8-lever-pulley', 'quadratic-fountain']) {
      const mod = all.find((item) => item.id === id);
      expect(mod).toBeDefined();
      expect(mod!.quests.length).toBeGreaterThanOrEqual(3);
      expect(mod!.traps.length).toBeGreaterThanOrEqual(3);
      for (const trap of mod!.traps) {
        expect(trap.retryVariant).toBeDefined();
        const retry = getRetryPractice(trap);
        expect(retry.question).not.toBe(trap.question);
        expect(retry.options.filter((option) => option.isCorrect)).toHaveLength(1);
        expect(new Set(retry.options.map((option) => option.id)).size).toBe(retry.options.length);
        expect(retry.options.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('其余课程提供带提示的订正，保留原题选项标识', async () => {
    const { all } = await loadAllModules();
    const trap = all.find((mod) => mod.id === 'g1-make-ten')!.traps[0];
    const retry = getRetryPractice(trap);
    expect(retry.question).toContain(trap.shieldTip);
    expect(retry.options.map((option) => option.id)).toEqual(trap.options.map((option) => option.id));
  });
});
