import type { GradeId, RoadmapPreviewItem, TopicModule } from '../types/sandbox';
import { GEOGRAPHY_CATALOG } from './geography/catalog';
import { CHEMISTRY_CATALOG } from './chemistry/catalog';
import { BIOLOGY_CATALOG } from './biology/catalog';

export type SubjectKey = 'math' | 'physics' | 'biology' | 'chemistry' | 'geography';

/**
 * 轻量级课程目录索引条目（首屏仅加载目录元数据，具体年级的题库与关卡按需懒加载）
 */
export interface ModuleCatalogItem {
  id: string;
  gradeId: GradeId;
  subject: string;
  grade: string;
  chapter: string;
  title: string;
  questCount: number;
  trapIds: string[];
}

export const MODULE_CATALOG: ModuleCatalogItem[] = [
  { id: "g1-make-ten", gradeId: 'G1', subject: "小学数学", grade: "一年级", chapter: "上册 · 20以内的进位加法", title: "凑十法与破十法 · 能量蛋盒实验室", questCount: 2, trapIds: ["g1-mt-tr1", "g1-mt-tr2"] },
  { id: "g1-place-value", gradeId: 'G1', subject: "小学数学", grade: "一年级", chapter: "下册 · 100以内的加法和减法", title: "位值制与竖式进退位 · 十进制积木银行", questCount: 2, trapIds: ["g1-pv-tr1"] },
  { id: "g1-clock-gear", gradeId: 'G1', subject: "小学数学", grade: "一年级", chapter: "上/下册 · 认识钟表与时间", title: "认识钟表 · 时分 1:12 齿轮联动台", questCount: 2, trapIds: ["g1-ck-tr1"] },
  { id: "g2-multiply-remainder", gradeId: 'G2', subject: "小学数学", grade: "二年级", chapter: "下册 · 表内除法与有余数的除法", title: "乘除点阵与有余数的除法 · 分草莓果盘", questCount: 1, trapIds: ["g2-ar-tr1", "g2-ar-tr2"] },
  { id: "g2-broken-ruler", gradeId: 'G2', subject: "小学数学", grade: "二年级", chapter: "上册 · 长度单位与测量", title: "断尺量长度 · 刻度差测量实验室", questCount: 1, trapIds: ["g2-br-tr1"] },
  { id: "g2-angles-shapes", gradeId: 'G2', subject: "小学数学", grade: "二年级", chapter: "上册 · 角的初步认识", title: "角的大小之谜 · 放大镜防骗实验室", questCount: 1, trapIds: ["g2-ag-tr1"] },
  { id: "g3-perimeter-area", gradeId: 'G3', subject: "小学数学", grade: "三年级", chapter: "上/下册 · 周长与面积综合辨析", title: "周长与面积大辨析 · 剪角平移实验室", questCount: 1, trapIds: ["g3-pa-tr1", "g3-pa-tr2"] },
  { id: "g3-fraction-intro", gradeId: 'G3', subject: "小学数学", grade: "三年级", chapter: "上册 · 分数的初步认识", title: "分数切披萨 · 分子分母比大小", questCount: 3, trapIds: ["g3-fp-tr1", "g3-fp-tr2", "g3-fp-tr3"] },
  { id: "g3-venn-overlap", gradeId: 'G3', subject: "小学数学", grade: "三年级", chapter: "上册 · 数学广角——集合", title: "集合重叠问题 · 双呼啦圈点名台", questCount: 1, trapIds: ["g3-vn-tr1"] },
  { id: "g4-decimal-shift", gradeId: 'G4', subject: "小学数学", grade: "四年级", chapter: "下册 · 小数的意义和性质", title: "小数点移动规律 · 十进制缩放显微镜", questCount: 1, trapIds: ["g4-dc-tr1"] },
  { id: "g4-distributive-law", gradeId: 'G4', subject: "小学数学", grade: "四年级", chapter: "下册 · 运算律（乘法分配律）", title: "乘法分配律 · 两块菜地合拼沙盒", questCount: 1, trapIds: ["g4-dl-tr1", "g4-dl-tr2"] },
  { id: "g4-triangle-sticks", gradeId: 'G4', subject: "小学数学", grade: "四年级", chapter: "下册 · 三角形的特性与内角和", title: "三角形三边关系 · 木棒搭桥实验室", questCount: 1, trapIds: ["g4-ts-tr1", "g4-ts-tr2"] },
  { id: "g4-chicken-rabbit", gradeId: 'G4', subject: "小学数学", grade: "四年级", chapter: "下册 · 数学广角——鸡兔同笼", title: "鸡兔同笼 · 吹哨抬腿仿真剧场", questCount: 1, trapIds: ["g4-cr-tr1", "g4-cr-tr2"] },
  { id: "g5-polygon-area", gradeId: 'G5', subject: "小学数学", grade: "五年级", chapter: "上册 · 多边形的面积", title: "三角形与梯形面积 · 旋转倍拼工作台", questCount: 1, trapIds: ["g5-pg-tr1", "g5-pg-tr2"] },
  { id: "g5-lcm-fraction", gradeId: 'G5', subject: "小学数学", grade: "五年级", chapter: "下册 · 分数的意义和加减法", title: "异分母分数通分 · 透明胶片网格叠合台", questCount: 1, trapIds: ["g5-lf-tr1"] },
  { id: "g5-equation-balance", gradeId: 'G5', subject: "小学数学", grade: "五年级", chapter: "上册 · 简易方程", title: "简易方程 · 双盘物理平衡天平", questCount: 1, trapIds: ["g5-eq-tr1"] },
  { id: "g5-tree-planting", gradeId: 'G5', subject: "小学数学", grade: "五年级", chapter: "上册 · 数学广角——植树问题", title: "植树与锯木头爬楼梯 · 间隔段数沙盒", questCount: 1, trapIds: ["g5-tp-tr1"] },
  { id: "g6-circle-pi", gradeId: 'G6', subject: "小学数学", grade: "六年级", chapter: "上册 · 圆的周长与面积", title: "圆的化曲为直 · 扇形咬合变长方形", questCount: 1, trapIds: ["g6-ci-tr1", "g6-ci-tr2"] },
  { id: "g6-cylinder-cone", gradeId: 'G6', subject: "小学数学", grade: "六年级", chapter: "下册 · 圆柱与圆锥", title: "圆柱与圆锥 · 等底等高 1:3 倒水实验室", questCount: 1, trapIds: ["g6-cc-tr1", "g6-cc-tr2"] },
  { id: "g6-motion-problems", gradeId: 'G6', subject: "小学数学", grade: "六年级", chapter: "综合专题 · 行程问题（火车过桥与相遇追及）", title: "火车过桥慢动作 · 动态时间轴实验室", questCount: 1, trapIds: ["g6-mp-tr1"] },
  { id: "g7-numberline-abs", gradeId: 'G7', subject: "初中数学", grade: "七年级", chapter: "上册 · 有理数与绝对值几何最值", title: "数轴动点与绝对值距离和 |x-a|+|x-b|", questCount: 1, trapIds: ["g7-abs-tr1", "g7-abs-tr2"] },
  { id: "g7-linear-system", gradeId: 'G7', subject: "初中数学", grade: "七年级", chapter: "上/下册 · 一元一次方程与二元一次方程组", title: "二元一次方程组 · 直线交点与消元台", questCount: 3, trapIds: ["g7-ls-tr1", "g7-ls-tr2", "g7-ls-tr3"] },
  { id: "g7-parallel-angles", gradeId: 'G7', subject: "初中数学", grade: "七年级", chapter: "下册 · 相交线与平行线", title: "平行线拐点“猪蹄模型” · 辅助线发射台", questCount: 1, trapIds: ["g7-pa-tr1"] },
  { id: "g7-inequality-range", gradeId: 'G7', subject: "初中数学", grade: "七年级", chapter: "下册 · 一元一次不等式组含参压轴", title: "含参不等式组 · 空心与实心临界滑块", questCount: 1, trapIds: ["g7-iq-tr1", "g7-iq-tr2"] },
  { id: "g8-congruent-ssa", gradeId: 'G8', subject: "初中数学", grade: "八年级", chapter: "上册 · 全等三角形判定", title: "全等三角形判定 · SSA 钟摆致命反例台", questCount: 1, trapIds: ["g8-ssa-tr1"] },
  { id: "g8-shortest-path", gradeId: 'G8', subject: "初中数学", grade: "八年级", chapter: "上册 · 轴对称与最短路径", title: "将军饮马模型 · 河岸镜像折线拉直台", questCount: 1, trapIds: ["g8-dh-tr1"] },
  { id: "g8-algebra-square", gradeId: 'G8', subject: "初中数学", grade: "八年级", chapter: "上册 · 乘法公式、因式分解与分式", title: "完全平方拼图与分式“除零增根”警报", questCount: 1, trapIds: ["g8-cs-tr1", "g8-cs-tr2"] },
  { id: "g8-pythagoras-quad", gradeId: 'G8', subject: "初中数学", grade: "八年级", chapter: "下册 · 勾股定理与特殊四边形", title: "勾股定理正方形面积与分类讨论台", questCount: 1, trapIds: ["g8-py-tr1", "g8-py-tr2"] },
  { id: "g8-primary-function", gradeId: 'G8', subject: "初中数学", grade: "八年级", chapter: "下册 · 一次函数图像与性质", title: "一次函数 y = kx + b · 象限与零点导航仪", questCount: 1, trapIds: ["g8-pf-tr1"] },
  { id: "g9-quadratic-eq", gradeId: 'G9', subject: "初中数学", grade: "九年级", chapter: "上册 · 一元二次方程判别式与韦达定理", title: "根的判别式 Δ 与韦达定理 · 零点升降台", questCount: 1, trapIds: ["g9-qe-tr1", "g9-qe-tr2"] },
  { id: "quadratic-fountain", gradeId: 'G9', subject: "初中数学", grade: "九年级", chapter: "上册 · 二次函数的图像和性质", title: "二次函数 · 彩虹喷泉实验室", questCount: 3, trapIds: ["qf-tr1", "qf-tr2", "qf-tr3"] },
  { id: "g9-circle-inscribed", gradeId: 'G9', subject: "初中数学", grade: "九年级", chapter: "上册 · 圆周角定理与隐圆模型", title: "圆周角与“一弦对两角” · 隐圆探照灯", questCount: 1, trapIds: ["g9-ci-tr1"] },
  { id: "g9-inverse-similar", gradeId: 'G9', subject: "初中数学", grade: "九年级", chapter: "下册 · 反比例函数与相似三角形", title: "反比例函数 |k| 面积守恒 · 变形矩形台", questCount: 1, trapIds: ["g9-ik-tr1", "g9-ik-tr2"] },
  { id: "g9-probability-tree", gradeId: 'G9', subject: "初中数学", grade: "九年级", chapter: "上册 · 概率初步（列表法与树状图）", title: "放回 vs 不放回摸球 · 等可能列表矩阵", questCount: 1, trapIds: ["g9-pr-tr1"] },
  { id: "phy8-reflection-refraction", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八上 · 光的反射与折射", title: "光的反射与折射 · 激光入水偏折台", questCount: 1, trapIds: ["phy8-rf-tr1", "phy8-rf-tr2"] },
  { id: "phy8-convex-lens", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八上 · 凸透镜成像规律", title: "凸透镜成像 · 光具座动态追迹台", questCount: 1, trapIds: ["phy8-cl-tr1"] },
  { id: "phy8-density-phase", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八上 · 物态变化与质量密度", title: "晶体熔化与水沸腾 · 双平台加热实验室", questCount: 1, trapIds: ["phy8-pm-tr1"] },
  { id: "phy8-friction-inertia", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八下 · 运动和力（二力平衡与摩擦力）", title: "二力平衡与静/滑动摩擦力 · 拉木块实验台", questCount: 1, trapIds: ["phy8-fr-tr1", "phy8-fr-tr2"] },
  { id: "phy8-liquid-pressure", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八下 · 固体压强与液体压强", title: "液体压强帕斯卡桶 · 三种异形杯对比台", questCount: 1, trapIds: ["phy8-lp-tr1"] },
  { id: "phy8-buoyancy-archimedes", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八下 · 浮力与阿基米德原理", title: "阿基米德浮力与潜深真相 · 弹簧秤浸水台", questCount: 1, trapIds: ["phy8-by-tr1"] },
  { id: "phy8-lever-pulley", gradeId: 'G8', subject: "初中物理", grade: "八年级", chapter: "八下 · 杠杆力臂与简单机械效率", title: "杠杆平衡与斜拉力臂 · 弹簧秤倾斜实验台", questCount: 3, trapIds: ["phy8-lv-tr1", "phy8-lv-tr2", "phy8-lv-tr3"] },
  { id: "phy9-heat-engine", gradeId: 'G9', subject: "初中物理", grade: "九年级", chapter: "第十三、十四章 · 内能、比热容与热机", title: "比热容吸热比赛 · 水与油双烧杯加热台", questCount: 1, trapIds: ["phy9-sh-tr1", "phy9-sh-tr2"] },
  { id: "phy9-ohm-circuit", gradeId: 'G9', subject: "初中物理", grade: "九年级", chapter: "第十七章 · 欧姆定律与动态电路", title: "欧姆定律与滑动变阻器 · 动态分压电路台", questCount: 1, trapIds: ["phy9-oc-tr1"] },
  { id: "phy9-electric-power", gradeId: 'G9', subject: "初中物理", grade: "九年级", chapter: "第十八章 · 电功率与焦耳定律", title: "灯泡明暗大反转 · 串联3W比6W更亮实验室", questCount: 1, trapIds: ["phy9-bp-tr1", "phy9-bp-tr2"] },
  { id: "phy9-safe-electricity", gradeId: 'G9', subject: "初中物理", grade: "九年级", chapter: "第十九章 · 家庭电路与安全用电", title: "家庭电路故障排查 · 测电笔断零线实验室", questCount: 1, trapIds: ["phy9-hm-tr1"] },
  { id: "phy9-electromagnetism", gradeId: 'G9', subject: "初中物理", grade: "九年级", chapter: "第二十章 · 电与磁（电磁铁、电动机与发电机）", title: "电与磁三巨头 · 电磁铁、电动机与发电机辨析台", questCount: 1, trapIds: ["phy9-em-tr1"] },
  ...BIOLOGY_CATALOG,
  ...CHEMISTRY_CATALOG,
  ...GEOGRAPHY_CATALOG,
];

export function getModuleSubjectKey(mod: { subject: string }): SubjectKey {
  if (mod.subject.includes('地理')) return 'geography';
  if (mod.subject.includes('化学')) return 'chemistry';
  return mod.subject.includes('生物') ? 'biology' : mod.subject.includes('物理') ? 'physics' : 'math';
}

export const MATH_CATALOG: ModuleCatalogItem[] = MODULE_CATALOG.filter(
  (m) => getModuleSubjectKey(m) === 'math'
);

export const PHYSICS_CATALOG: ModuleCatalogItem[] = MODULE_CATALOG.filter(
  (m) => getModuleSubjectKey(m) === 'physics'
);
export const BIOLOGY_MODULE_CATALOG: ModuleCatalogItem[] = MODULE_CATALOG.filter(
  (m) => getModuleSubjectKey(m) === 'biology'
);

export const CHEMISTRY_MODULE_CATALOG: ModuleCatalogItem[] = MODULE_CATALOG.filter(
  (m) => getModuleSubjectKey(m) === 'chemistry'
);

export const GEOGRAPHY_MODULE_CATALOG: ModuleCatalogItem[] = MODULE_CATALOG.filter(
  (m) => getModuleSubjectKey(m) === 'geography'
);

export const JUNIOR_HIGH_ROADMAP_PREVIEWS: RoadmapPreviewItem[] = [];

type PackKey =
  | 'math-g1-2'
  | 'math-g3-4'
  | 'math-g5-6'
  | 'math-g7'
  | 'math-g8'
  | 'math-g9'
  | 'phy-g8'
  | 'phy-g9'
  | 'biology'
  | 'chemistry'
  | 'geography';

const packCache = new Map<PackKey, Promise<TopicModule[]>>();
const moduleSyncCache = new Map<string, TopicModule>();

function resolvePackKey(item: ModuleCatalogItem): PackKey {
  if (getModuleSubjectKey(item) === 'geography') return 'geography';
  if (getModuleSubjectKey(item) === 'chemistry') return 'chemistry';
  if (getModuleSubjectKey(item) === 'biology') return 'biology';
  if (getModuleSubjectKey(item) === 'physics') {
    return item.gradeId === 'G8' ? 'phy-g8' : 'phy-g9';
  }
  switch (item.gradeId) {
    case 'G1':
    case 'G2':
      return 'math-g1-2';
    case 'G3':
    case 'G4':
      return 'math-g3-4';
    case 'G5':
    case 'G6':
      return 'math-g5-6';
    case 'G7':
      return 'math-g7';
    case 'G8':
      return 'math-g8';
    case 'G9':
      return 'math-g9';
  }
}

function loadPack(key: PackKey): Promise<TopicModule[]> {
  const cached = packCache.get(key);
  if (cached) return cached;

  let loader: Promise<TopicModule[]>;
  switch (key) {
    case 'math-g1-2':
      loader = import('./elementary/grades1to2').then((m) => m.GRADES_1_TO_2_MODULES);
      break;
    case 'math-g3-4':
      loader = import('./elementary/grades3to4').then((m) => m.GRADES_3_TO_4_MODULES);
      break;
    case 'math-g5-6':
      loader = import('./elementary/grades5to6').then((m) => m.GRADES_5_TO_6_MODULES);
      break;
    case 'math-g7':
      loader = import('./junior/grade7').then((m) => m.GRADE_7_MODULES);
      break;
    case 'math-g8':
      loader = import('./junior/grade8').then((m) => m.GRADE_8_MODULES);
      break;
    case 'math-g9':
      loader = import('./junior/grade9').then((m) => m.GRADE_9_MODULES);
      break;
    case 'phy-g8':
      loader = import('./physics/grade8Physics').then((m) => m.GRADE_8_PHYSICS_MODULES);
      break;
    case 'phy-g9':
      loader = import('./physics/grade9Physics').then((m) => m.GRADE_9_PHYSICS_MODULES);
      break;
    case 'geography':
      loader = import('./geography/topics').then((m) => m.GEOGRAPHY_MODULES);
      break;
    case 'chemistry':
      loader = import('./chemistry/topics').then((m) => m.CHEMISTRY_MODULES);
      break;
    case 'biology':
      loader = import('./biology/topics').then((m) => m.BIOLOGY_MODULES);
      break;
  }

  const tracked = Promise.all([loader, import('./corePractice')]).then(([loaded, { addCorePractice }]) => {
    const mods = loaded.map(addCorePractice);
    mods.forEach((mod) => moduleSyncCache.set(mod.id, mod));
    return mods;
  });
  packCache.set(key, tracked);
  return tracked;
}

export function getCachedModule(id: string): TopicModule | null {
  return moduleSyncCache.get(id) ?? null;
}

export async function loadModuleById(id: string): Promise<TopicModule | null> {
  const hit = moduleSyncCache.get(id);
  if (hit) return hit;
  const meta = MODULE_CATALOG.find((m) => m.id === id);
  if (!meta) return null;
  const mods = await loadPack(resolvePackKey(meta));
  return mods.find((m) => m.id === id) ?? null;
}

export async function loadAllModules(): Promise<{
  math: TopicModule[];
  physics: TopicModule[];
  biology: TopicModule[];
  chemistry: TopicModule[];
  geography: TopicModule[];
  all: TopicModule[];
}> {
  const [g12, g34, g56, g7, g8, g9, p8, p9, biology, chemistry, geography] = await Promise.all([
    loadPack('math-g1-2'),
    loadPack('math-g3-4'),
    loadPack('math-g5-6'),
    loadPack('math-g7'),
    loadPack('math-g8'),
    loadPack('math-g9'),
    loadPack('phy-g8'),
    loadPack('phy-g9'),
    loadPack('biology'),
    loadPack('chemistry'),
    loadPack('geography'),
  ]);
  const math = [...g12, ...g34, ...g56, ...g7, ...g8, ...g9];
  const physics = [...p8, ...p9];
  return { math, physics, biology, chemistry, geography, all: [...math, ...physics, ...biology, ...chemistry, ...geography] };
}
