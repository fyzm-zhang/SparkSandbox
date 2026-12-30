import type { TopicModule } from '../../types/sandbox';
import { QUADRATIC_PARAMS, QUADRATIC_PRESETS, QUADRATIC_QUESTS } from './config';
import { QuadraticCanvas } from './QuadraticCanvas';

export const quadraticFountainModule: TopicModule = {
  id: 'quadratic-fountain',
  subject: '初中数学',
  grade: '八～九年级',
  title: '二次函数 · 彩虹喷泉实验室',
  subtitle: '不用死背“左加右减”，亲手拖动抛物线与发射能量球，在闯关中看穿 a、h、k 的几何秘密',
  params: QUADRATIC_PARAMS,
  presets: QUADRATIC_PRESETS,
  quests: QUADRATIC_QUESTS,
  CanvasComponent: QuadraticCanvas,
};
