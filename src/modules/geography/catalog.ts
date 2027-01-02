import { GRADE_METAS, type GradeId } from '../../types/sandbox';

function entry<Id extends string>(id: Id, gradeId: GradeId, chapter: string, title: string) {
  return { id, gradeId, chapter, title, subject: '初中地理',
    grade: GRADE_METAS.find(g => g.id === gradeId)?.label ?? '',
    questCount: 1, trapIds: [id + '-t1', id + '-t2'] };
}

// 年级为建议，具体教材册次随版本变化。
export const GEOGRAPHY_CATALOG = [
  entry('geo-coordinates', 'G7', '地球与地图 · 经纬网', '经纬网 · 坐标定位台'),
  entry('geo-daynight', 'G7', '地球运动 · 自转', '地球自转 · 昼夜与地方时观察台'),
  entry('geo-seasons', 'G7', '地球运动 · 公转', '地球公转 · 四季与昼长观察台'),
  entry('geo-sun', 'G7', '地球运动 · 太阳高度', '正午太阳高度 · 纬度与季节对比台'),
  entry('geo-scale', 'G7', '地球与地图 · 比例尺', '地图比例尺 · 图上与实地距离换算台'),
  entry('geo-contour', 'G7', '地球与地图 · 等高线', '等高线 · 地形与坡度观察台'),
  entry('geo-profile', 'G7', '地球与地图 · 地形剖面', '地形剖面 · 高度与地势观察台'),
  entry('geo-river', 'G7', '陆地与海洋 · 河流流域', '河流流域 · 分水岭与汇流观察台'),
  entry('geo-water', 'G7', '天气与气候 · 水循环', '水循环 · 水量收支示意台'),
  entry('geo-climate', 'G7', '天气与气候 · 气候类型', '气温降水图 · 气候特征对比台'),
  entry('geo-monsoon', 'G8', '中国地理 · 季风', '季风示意 · 海陆热力差异观察台'),
  entry('geo-population', 'G8', '人文地理 · 人口分布', '人口密度 · 面积与人口对比台'),
] as const;
export type GeographyId = typeof GEOGRAPHY_CATALOG[number]['id'];
