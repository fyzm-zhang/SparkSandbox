import { GRADE_METAS, type GradeId } from '../../types/sandbox';

function entry<Id extends string>(id: Id, gradeId: GradeId, chapter: string, title: string) {
  return {
    id, gradeId, chapter, title, subject: '初中生物',
    grade: GRADE_METAS.find((g) => g.id === gradeId)?.label ?? '',
    questCount: 1, trapIds: [id + '-t1', id + '-t2'],
  };
}

// 年级为专题建议，具体册次随教材版本而变化。
export const BIOLOGY_CATALOG = [
  entry('bio-cell', 'G7', '细胞 · 结构与功能', '动植物细胞 · 结构观察台'),
  entry('bio-osmosis', 'G7', '细胞 · 水分进出', '细胞吸水与失水 · 水分移动台'),
  entry('bio-photosynthesis', 'G7', '绿色植物 · 光合作用', '光合作用 · 光照与二氧化碳对比台'),
  entry('bio-plant-transport', 'G7', '绿色植物 · 蒸腾作用', '植物蒸腾 · 水分运输观察台'),
  entry('bio-respiration', 'G7', '生物体的能量 · 细胞呼吸', '细胞呼吸 · 氧气与能量示意台'),
  entry('bio-breathing', 'G7', '人体 · 呼吸运动', '呼吸与膈肌 · 胸腔变化观察台'),
  entry('bio-circulation', 'G7', '人体 · 血液循环', '血液循环 · 肺循环与体循环路线台'),
  entry('bio-reflex', 'G7', '人体 · 反射与神经调节', '反射弧 · 神经信号传递示意台'),
  entry('bio-genetics', 'G8', '遗传与变异 · 基因与性状', '孟德尔遗传 · 亲代组合概率台'),
  entry('bio-food-chain', 'G8', '生态系统 · 食物链与能量', '食物链 · 能量传递对比台'),
  entry('bio-population', 'G8', '生态系统 · 种群变化', '种群增长 · 环境容纳量曲线台'),
  entry('bio-selection', 'G8', '生物进化 · 自然选择', '自然选择 · 遗传变异比例观察台'),
] as const;

export type BiologyId = typeof BIOLOGY_CATALOG[number]['id'];
