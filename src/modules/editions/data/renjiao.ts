import type { EditionPlacements } from '../types';

const placements = {
  "g1-make-ten": [
    1,
    "上",
    "第5单元 · 20以内的进位加法",
    "凑十法",
    "libre"
  ],
  "g1-place-value": [
    1,
    "下",
    "第5单元 · 100以内的笔算加、减法",
    "100以内的笔算加、减法",
    "libre"
  ],
  "g1-clock-gear": [
    2,
    "下",
    "第1单元 · 时间在哪里",
    "认识时间",
    "libre"
  ],
  "g2-multiply-remainder": [
    2,
    "下",
    "第2单元 · 有余数的除法",
    "有余数的除法",
    "libre"
  ],
  "g2-broken-ruler": [
    2,
    "上",
    "第4单元 · 厘米和米",
    "厘米和米",
    "libre"
  ],
  "g2-angles-shapes": [
    3,
    "上",
    "第5单元 · 线和角",
    "角的认识",
    "libre"
  ],
  "g3-perimeter-area": [
    3,
    "下",
    "第4单元 · 图形的面积",
    "图形的面积",
    "libre"
  ],
  "g3-fraction-intro": [
    3,
    "上",
    "第6单元 · 分数的初步认识",
    "分数的初步认识",
    "libre"
  ],
  "g4-decimal-shift": [
    4,
    "下",
    "第4单元 · 小数的意义和性质",
    "小数点移动引起小数大小的变化",
    "libre"
  ],
  "g4-chicken-rabbit": [
    4,
    "下",
    "第9单元 · 数学广角——鸡兔同笼",
    "鸡兔同笼",
    "libre"
  ],
  "g5-polygon-area": [
    5,
    "上",
    "第6单元 · 多边形的面积",
    "三角形的面积",
    "libre"
  ],
  "g5-lcm-fraction": [
    5,
    "下",
    "第6单元 · 分数的加法和减法",
    "异分母分数加减法",
    "libre"
  ],
  "g5-equation-balance": [
    5,
    "上",
    "第5单元 · 简易方程",
    "简易方程",
    "libre"
  ],
  "g5-tree-planting": [
    5,
    "上",
    "第7单元 · 数学广角——植树问题",
    "植树问题",
    "libre"
  ],
  "g6-circle-pi": [
    6,
    "上",
    "第4单元 · 圆",
    "圆的面积",
    "libre"
  ],
  "g6-cylinder-cone": [
    6,
    "下",
    "第3单元 · 圆柱与圆锥",
    "圆锥的体积",
    "libre"
  ],
  "g7-numberline-abs": [
    7,
    "上",
    "第1章 · 有理数",
    "绝对值",
    "libre"
  ],
  "g7-linear-system": [
    7,
    "下",
    "第10章 · 二元一次方程组",
    "二元一次方程组",
    "libre"
  ],
  "g7-parallel-angles": [
    7,
    "下",
    "第7章 · 相交线与平行线",
    "平行线的性质",
    "libre"
  ],
  "g7-inequality-range": [
    7,
    "下",
    "第11章 · 不等式与不等式组",
    "一元一次不等式组",
    "libre"
  ],
  "g8-congruent-ssa": [
    8,
    "上",
    "第14章 · 全等三角形",
    "三角形全等的判定",
    "libre"
  ],
  "g8-shortest-path": [
    8,
    "上",
    "第15章 · 轴对称",
    "最短路径问题",
    "libre"
  ],
  "g8-algebra-square": [
    8,
    "上",
    "第17章 · 因式分解",
    "完全平方公式因式分解",
    "libre"
  ],
  "g8-pythagoras-quad": [
    8,
    "下",
    "第20章 · 勾股定理",
    "勾股定理",
    "libre"
  ],
  "g8-primary-function": [
    8,
    "下",
    "第23章 · 一次函数",
    "一次函数",
    "libre"
  ],
  "g9-quadratic-eq": [
    9,
    "上",
    "第25章 · 一元二次方程",
    "一元二次方程根的判别式",
    "libre"
  ],
  "quadratic-fountain": [
    9,
    "上",
    "第26章 · 二次函数",
    "二次函数的性质",
    "libre"
  ],
  "g9-circle-inscribed": [
    9,
    "上",
    "第29章 · 圆",
    "圆周角定理",
    "libre"
  ],
  "g9-inverse-similar": [
    9,
    "上",
    "第27章 · 反比例函数",
    "反比例函数",
    "libre"
  ],
  "g9-probability-tree": [
    9,
    "下",
    "第34章 · 随机事件的概率",
    "用列举法求概率",
    "libre"
  ],
  "phy8-reflection-refraction": [
    8,
    "上",
    "第四章 · 光现象",
    "光的反射与折射",
    "pep8u"
  ],
  "phy8-convex-lens": [
    8,
    "上",
    "第五章 · 透镜及其应用",
    "凸透镜成像",
    "pep8u"
  ],
  "phy8-density-phase": [
    8,
    "上",
    "第三章 · 物态变化",
    "熔化与沸腾",
    "pep8u"
  ],
  "phy8-friction-inertia": [
    8,
    "下",
    "第八章 · 运动和力",
    "力的平衡与摩擦",
    "pep8x"
  ],
  "phy8-liquid-pressure": [
    8,
    "下",
    "第九章 · 压强",
    "液体压强",
    "pep8x"
  ],
  "phy8-buoyancy-archimedes": [
    8,
    "下",
    "第十章 · 浮力",
    "阿基米德原理",
    "pep8x"
  ],
  "phy8-lever-pulley": [
    8,
    "下",
    "第十二章 · 简单机械",
    "杠杆与机械效率",
    "pep8x"
  ],
  "phy9-heat-engine": [
    9,
    "全",
    "第十三、十四章 · 内能及其利用",
    "比热容与内能",
    "pep9"
  ],
  "phy9-ohm-circuit": [
    9,
    "全",
    "第十七章 · 欧姆定律",
    "欧姆定律",
    "pep9"
  ],
  "phy9-electric-power": [
    9,
    "全",
    "第十八章 · 电功率",
    "电功率",
    "pep9"
  ],
  "phy9-safe-electricity": [
    9,
    "全",
    "第十九章 · 生活用电",
    "家庭电路",
    "pep9"
  ],
  "phy9-electromagnetism": [
    9,
    "全",
    "第二十章 · 电与磁",
    "电与磁",
    "pep9"
  ]
} satisfies EditionPlacements;

export default placements;
