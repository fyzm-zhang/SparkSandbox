import type { RoadmapPreviewItem, TopicModule } from '../types/sandbox';
import { GRADES_1_TO_2_MODULES } from './elementary/grades1to2';
import { GRADES_3_TO_4_MODULES } from './elementary/grades3to4';
import { GRADES_5_TO_6_MODULES } from './elementary/grades5to6';
import { GRADE_7_MODULES } from './junior/grade7';
import { GRADE_8_MODULES } from './junior/grade8';
import { GRADE_9_MODULES } from './junior/grade9';
import { GRADE_8_PHYSICS_MODULES } from './physics/grade8Physics';
import { GRADE_9_PHYSICS_MODULES } from './physics/grade9Physics';

export type SubjectKey = 'math' | 'physics';

export const MATH_MODULES: TopicModule[] = [
  ...GRADES_1_TO_2_MODULES,
  ...GRADES_3_TO_4_MODULES,
  ...GRADES_5_TO_6_MODULES,
  ...GRADE_7_MODULES,
  ...GRADE_8_MODULES,
  ...GRADE_9_MODULES,
];

export const PHYSICS_MODULES: TopicModule[] = [
  ...GRADE_8_PHYSICS_MODULES,
  ...GRADE_9_PHYSICS_MODULES,
];

/**
 * 全局已上线可玩知识点模块注册表（数学34节 + 物理12节 = 共46个完整互动模块）
 */
export const TOPIC_MODULES: TopicModule[] = [...MATH_MODULES, ...PHYSICS_MODULES];

export function getModuleSubjectKey(mod: TopicModule): SubjectKey {
  return mod.subject.includes('物理') ? 'physics' : 'math';
}

export const JUNIOR_HIGH_ROADMAP_PREVIEWS: RoadmapPreviewItem[] = [];
