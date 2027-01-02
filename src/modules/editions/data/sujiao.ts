import type { EditionPlacements } from '../types';

const placements = {
  "g1-make-ten": [
    1,
    "上",
    "十 · 20以内的进位加法",
    "进位加法",
    "sujiao1"
  ],
  "g1-place-value": [
    1,
    "下",
    "四 · 100以内的加法和减法",
    "加减法",
    "sujiao1x"
  ],
  "g3-fraction-intro": [
    3,
    "上",
    "七 · 分数的初步认识（一）",
    "几分之一、几分之几",
    "sujiao3"
  ],
  "g5-polygon-area": [
    5,
    "上",
    "二 · 多边形的面积",
    "三角形与梯形面积",
    "sujiao5"
  ],
  "g5-equation-balance": [
    5,
    "下",
    "一 · 简易方程",
    "等式性质",
    "sujiao5x"
  ],
  "g5-lcm-fraction": [
    5,
    "下",
    "五 · 分数加法和减法",
    "异分母分数加减",
    "sujiao5x"
  ]
} satisfies EditionPlacements;

export default placements;
