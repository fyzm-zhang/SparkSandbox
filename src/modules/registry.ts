import type { RoadmapPreviewItem, TopicModule } from '../types/sandbox';
import { GRADES_1_TO_2_MODULES } from './elementary/grades1to2';
import { GRADES_3_TO_4_MODULES } from './elementary/grades3to4';
import { GRADES_5_TO_6_MODULES } from './elementary/grades5to6';
import { quadraticFountainModule } from './quadratic-fountain';

/**
 * 全局已上线可玩知识点模块注册表
 * 小学 1～6 年级 20 个核心课标单元已全量铺满上线 + 初中九年级《二次函数》示范模块（共 21 个）
 */
export const TOPIC_MODULES: TopicModule[] = [
  ...GRADES_1_TO_2_MODULES,
  ...GRADES_3_TO_4_MODULES,
  ...GRADES_5_TO_6_MODULES,
  quadraticFountainModule,
];

/**
 * 初中 7～9 年级开源社区共建路线图预告（显示在年级导航树中，方便家长预览体系与开发者认领）
 */
export const JUNIOR_HIGH_ROADMAP_PREVIEWS: RoadmapPreviewItem[] = [
  {
    id: 'preview-g7-abs',
    gradeId: 'G7',
    chapter: '七年级上 · 有理数与数轴',
    title: '数轴动点与绝对值距离最值 |x-a|+|x-b|',
    painPoint: '零点分段讨论死记硬背，动点追及找不准方向',
    plannedPlay: '数轴橡皮筋总长实时测距仪 + 负负得正小人转身剧场',
  },
  {
    id: 'preview-g7-parallel',
    gradeId: 'G7',
    chapter: '七年级下 · 相交线与平行线',
    title: '三线八角聚光灯与“猪蹄/铅笔”拐点辅助线',
    painPoint: '复杂图形认不出同位角内错角，拐点题想不到添平行线',
    plannedPlay: '一键高亮 F/Z/U 截线骨架 + 拖动拐点自动发射平行辅助线',
  },
  {
    id: 'preview-g7-ineq',
    gradeId: 'G7',
    chapter: '七年级下 · 一元一次不等式组',
    title: '含参不等式组 · 空心与实心区间临界滑块',
    painPoint: '乘负数忘变号，含参压轴题“取不取等号”全靠猜',
    plannedPlay: '数轴双射线端点左右滑动，实时统计公共阴影区整数解个数',
  },
  {
    id: 'preview-g8-congruent',
    gradeId: 'G8',
    chapter: '八年级上 · 全等三角形与轴对称',
    title: 'SSA 致命反例钟摆 & 将军饮马对称拉直台',
    painPoint: '误用边边角证全等；几何辅助线听懂却想不到',
    plannedPlay: '圆规画弧摆出两解证伪 SSA + 河岸镜像折叠把折线拉成直线',
  },
  {
    id: 'preview-g8-linear',
    gradeId: 'G8',
    chapter: '八年级下 · 勾股定理与一次函数',
    title: '立体蚂蚁最短展开路 & 双车 s-t 折线图同步台',
    painPoint: '圆柱长方体表面最短路展不对；行程折线图交点斜率读不懂',
    plannedPlay: '3D 纸盒三向平铺对比对角线 + 上方公路赛跑下方同步绘出 s-t 直线',
  },
  {
    id: 'preview-g9-circle',
    gradeId: 'G9',
    chapter: '九年级上/下 · 圆、隐圆与相似三角形',
    title: '定弦定角隐圆探照灯 & 一线三等角联动尺',
    painPoint: '中考几何压轴题里的“隐圆”与瓜豆轨迹完全看不出来',
    plannedPlay: '固定弦滑动定角三角板自动描出隐圆轨迹 + 荧光笔追踪从动点',
  },
];
