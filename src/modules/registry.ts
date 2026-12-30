import type { RoadmapPreviewItem, TopicModule } from '../types/sandbox';
import { GRADES_1_TO_2_MODULES } from './elementary/grades1to2';
import { GRADES_3_TO_4_MODULES } from './elementary/grades3to4';
import { GRADES_5_TO_6_MODULES } from './elementary/grades5to6';
import { GRADE_7_MODULES } from './junior/grade7';
import { GRADE_8_MODULES } from './junior/grade8';
import { GRADE_9_MODULES } from './junior/grade9';

/**
 * 全局已上线可玩知识点模块注册表（V3.0 九年义务教育全满贯）
 * 小学 1～6 年级（20 节） + 初中 7～9 年级（14 节） = 共 34 个完整互动模块，100% 解锁可玩！
 */
export const TOPIC_MODULES: TopicModule[] = [
  ...GRADES_1_TO_2_MODULES,
  ...GRADES_3_TO_4_MODULES,
  ...GRADES_5_TO_6_MODULES,
  ...GRADE_7_MODULES,
  ...GRADE_8_MODULES,
  ...GRADE_9_MODULES,
];

/**
 * 1～9 年级核心单元已 100% 上线解锁，预告列表清空（保留接口方便未来扩充高中/奥赛拓展专题）
 */
export const JUNIOR_HIGH_ROADMAP_PREVIEWS: RoadmapPreviewItem[] = [];
