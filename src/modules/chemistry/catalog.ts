import { GRADE_METAS, type GradeId } from '../../types/sandbox';

function entry<Id extends string>(id: Id, gradeId: GradeId, chapter: string, title: string) {
  return {
    id, gradeId, chapter, title, subject: '初中化学',
    grade: GRADE_METAS.find((g) => g.id === gradeId)?.label ?? '',
    questCount: 1, trapIds: [id + '-t1', id + '-t2'],
  };
}

// 年级为专题建议，具体册次随教材版本变化。
export const CHEMISTRY_CATALOG = [
  entry('chem-atom', 'G9', '物质结构 · 原子', '原子结构 · 质子与中子观察台'),
  entry('chem-ion', 'G9', '物质结构 · 离子', '离子形成 · 电子数与电荷联动台'),
  entry('chem-molecule', 'G9', '物质结构 · 分子', '常见分子 · 原子组成观察台'),
  entry('chem-periodic', 'G9', '元素 · 周期表', '元素周期表 · 周期与族定位台'),
  entry('chem-balance', 'G9', '化学反应 · 化学方程式', '化学方程式 · 原子数配平台'),
  entry('chem-conservation', 'G9', '化学反应 · 质量守恒', '质量守恒 · 封闭系统质量对比台'),
  entry('chem-formula', 'G9', '化学式 · 相对质量', '化学式计算 · 相对质量拆分台'),
  entry('chem-concentration', 'G9', '溶液 · 溶质质量分数', '溶液浓度 · 溶质与溶剂配比台'),
  entry('chem-solubility', 'G9', '溶液 · 溶解度', '溶解度 · 饱和与析出观察台'),
  entry('chem-ph', 'G9', '酸和碱 · 酸碱度', 'pH 标度 · 酸碱性观察台'),
  entry('chem-neutral', 'G9', '酸和碱 · 中和反应', '酸碱中和 · 离子数量示意台'),
  entry('chem-rate', 'G9', '化学反应 · 反应速率', '反应快慢 · 温度与浓度示意台'),
] as const;

export type ChemistryId = typeof CHEMISTRY_CATALOG[number]['id'];
