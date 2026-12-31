import type { TopicModule } from '../../types/sandbox';
import {
  QUADRATIC_PARAMS,
  QUADRATIC_PITFALLS,
  QUADRATIC_PRESETS,
  QUADRATIC_QUESTS,
  QUADRATIC_SUMMARY,
  QUADRATIC_TRAPS,
} from './config';
import { lazyCanvas } from '../../utils/lazyCanvas';

const QuadraticCanvas = lazyCanvas(() => import('./QuadraticCanvas').then((m) => m.QuadraticCanvas));

export const quadraticFountainModule: TopicModule = {
  id: 'quadratic-fountain',
  gradeId: 'G9',
  subject: '初中数学',
  grade: '九年级',
  chapter: '上册 · 二次函数的图像和性质',
  title: '二次函数 · 彩虹喷泉实验室',
  subtitle: '不用死背“左加右减”，亲手拖动抛物线与发射能量球，在闯关中看穿 a、h、k 的几何秘密',
  params: QUADRATIC_PARAMS,
  presets: QUADRATIC_PRESETS,
  quests: QUADRATIC_QUESTS,
  pitfalls: QUADRATIC_PITFALLS,
  traps: QUADRATIC_TRAPS,
  summaryPoints: QUADRATIC_SUMMARY,
  CanvasComponent: QuadraticCanvas,
};
