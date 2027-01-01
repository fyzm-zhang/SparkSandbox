import type { TopicModule } from '../types/sandbox';

export function getInitialParamsForModule(
  mod: TopicModule,
  questId: string | null
): Record<string, number> {
  const defaults = Object.fromEntries(mod.params.map((p) => [p.key, p.defaultValue]));
  const quest = mod.quests.find((q) => q.id === questId);
  return { ...defaults, ...quest?.initialParams };
}
