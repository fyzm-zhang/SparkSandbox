import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type JuniorGeometryVariant =
  | 'parallel-pigfoot'
  | 'ssa-pendulum'
  | 'general-drink-horse'
  | 'pythagoras-quad'
  | 'circle-inscribed'
  | 'probability-bag-tree';

interface JuniorGeometryCanvasProps extends TopicCanvasProps {
  variant: JuniorGeometryVariant;
}

export function createJuniorGeometryCanvas(
  variant: JuniorGeometryVariant
): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <JuniorGeometryCanvas {...props} variant={variant} />
  );
  Comp.displayName = `JuniorGeometryCanvas(${variant})`;
  return Comp;
}

export const JuniorGeometryCanvas: React.FC<JuniorGeometryCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'parallel-pigfoot': {
        const angA = Math.round(params.angA ?? 35);
        const angC = Math.round(params.angC ?? 45);
        const aux = Math.round(params.aux ?? 0);
        return `AB // CD ｜ 上内错角 ∠A = ${angA}°，下内错角 ∠C = ${angC}° → 拐角 ∠APC = ${angA + angC}° ${aux === 1 ? '（已作平行辅助线 PE // AB）' : ''}`;
      }
      case 'ssa-pendulum': {
        const swing = Math.round(params.swing ?? 0);
        return `固定 ∠A = 35°、邻边 AB = 6、对边 BC = 4.2（SSA 条件完全相同！）→ 当前位置：${swing === 0 ? '形态① 锐角 △ABC₁' : '形态② 钝角 △ABC₂（不全等！）'}`;
      }
      case 'general-drink-horse': {
        const px = params.px ?? 1.5;
        const mirror = params.mirror ?? 0;
        // A(1, 3), B(5, 2), P(px, 0) => 最优交点在 x = 1 + (5-1)*3/(3+2) = 3.4
        const dA = Math.hypot(px - 1, 3);
        const dB = Math.hypot(5 - px, 2);
        const minSum = Math.hypot(5 - 1, 3 + 2);
        return `PA + PB = ${dA.toFixed(2)} + ${dB.toFixed(2)} = ${(dA + dB).toFixed(2)} （理论最短直线距离 AB' ≈ ${minSum.toFixed(2)}，在 x=3.4 处取到）${mirror > 0.8 ? ' ✅已镜像' : ''}`;
      }
      case 'pythagoras-quad': {
        const a = params.a ?? 3;
        const b = params.b ?? 4;
        const c = Math.hypot(a, b);
        return `直角边 a=${a}, b=${b} → a² + b² = ${a * a} + ${b * b} = ${a * a + b * b} = c² （斜边 c = ${c.toFixed(2)}）`;
      }
      case 'circle-inscribed': {
        const central = Math.round(params.centralDeg ?? 100);
        const inscribed = central / 2;
        const opposite = 180 - inscribed;
        return `圆心角 ∠AOB = ${central}° → 优弧圆周角 ∠ACB = ${inscribed}°（恒为一半！）｜ 劣弧对角 ∠ADB = ${opposite}°（两解互补！）`;
      }
      case 'probability-bag-tree': {
        const red = Math.round(params.red ?? 2);
        const blue = Math.round(params.blue ?? 1);
        const rep = Math.round(params.replace ?? 0) === 1;
        const total = red + blue;
        const allCases = rep ? total * total : total * (total - 1);
        const bothRed = rep ? red * red : red * (red - 1);
        return `${rep ? '【摸出放回】' : '【摸出不放回】'} ${red}红${blue}蓝连摸两次：等可能总结果 = ${allCases} 种，两次全红 = ${bothRed}/${allCases}`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'parallel-pigfoot':
        return '💡 遇到平行线中间有“拐点”就作平行辅助线！把开关拉到 1：一条虚线把拐角劈成上下两个内错角，瞬间相加得答案！';
      case 'ssa-pendulum':
        return '💡 来回拨动「钟摆切换」滑块：圆弧与底边有两个交点！满足同样“边边角(SSA)”居然能摆出大小完全不同的两个三角形，所以 SSA 绝不能证全等！';
      case 'general-drink-horse':
        return '💡 先把「河岸镜像翻转」拉到 1 把点 B 翻到河对岸 B\'，再拖动饮马点 P 对准直线 AB\'——折线拉直的瞬间周长最短！';
      case 'pythagoras-quad':
        return '💡 勾股定理直角边平方和等于斜边平方；但做题没给图时千万小心“较长边既可能是直角边，也可能是斜边”！';
      case 'circle-inscribed':
        return '💡 任意滑动圆周动点 C：只要弦 AB 不动，优弧上所有圆周角都等于圆心角的一半；而劣弧上的点 D 与它互补（一弦对两角）！';
      case 'probability-bag-tree':
        return '💡 切换「放回 / 不放回」看右侧格子表：不放回时对角线“同一颗球摸自己两次”全部打叉消失，分母直接少了一排！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'parallel-pigfoot': {
        const angA = Math.round(params.angA ?? 35);
        const angC = Math.round(params.angC ?? 45);
        const aux = Math.round(params.aux ?? 0);
        const px = 390;
        const py = 220;
        const topY = 95;
        const botY = 345;
        const rad = (d: number) => (d * Math.PI) / 180;
        const ax = px - (py - topY) / Math.tan(rad(angA));
        const cx = px - (botY - py) / Math.tan(rad(angC));

        return (
          <g>
            {/* 平行线 AB 与 CD */}
            <line x1={70} y1={topY} x2={650} y2={topY} stroke="#1E293B" strokeWidth={3.5} />
            <text x={630} y={topY - 12} fill="#1E293B" fontSize={15} fontWeight="bold">A ─── B</text>
            <line x1={70} y1={botY} x2={650} y2={botY} stroke="#1E293B" strokeWidth={3.5} />
            <text x={630} y={botY + 24} fill="#1E293B" fontSize={15} fontWeight="bold">C ─── D</text>

            {/* 折线 AP 与 CP */}
            <line x1={ax} y1={topY} x2={px} y2={py} stroke="#0284C7" strokeWidth={4} />
            <line x1={cx} y1={botY} x2={px} y2={py} stroke="#D97706" strokeWidth={4} />

            {/* 过拐点 P 的平行辅助线 PE */}
            {aux === 1 && (
              <g>
                <line x1={110} y1={py} x2={620} y2={py} stroke="#10B981" strokeWidth={3} strokeDasharray="7 5" />
                <text x={555} y={py - 10} fill="#059669" fontSize={14} fontWeight="bold">
                  辅助线 PE // AB // CD
                </text>
                <text x={px - 95} y={py - 14} fill="#0284C7" fontSize={14} fontWeight="bold">
                  上半角 = ∠A = {angA}°
                </text>
                <text x={px - 95} y={py + 26} fill="#D97706" fontSize={14} fontWeight="bold">
                  下半角 = ∠C = {angC}°
                </text>
              </g>
            )}

            <circle cx={ax} cy={topY} r={6} fill="#0284C7" />
            <text x={ax + 24} y={topY + 24} fill="#0284C7" fontSize={14} fontWeight="bold">{angA}°</text>

            <circle cx={cx} cy={botY} r={6} fill="#D97706" />
            <text x={cx + 24} y={botY - 12} fill="#D97706" fontSize={14} fontWeight="bold">{angC}°</text>

            <circle cx={px} cy={py} r={8} fill="#E11D48" stroke="#FFF" strokeWidth={2} />
            <text x={px + 16} y={py + 5} fill="#E11D48" fontSize={17} fontWeight="bold">
              拐点 ∠P = {angA + angC}°
            </text>
          </g>
        );
      }

      case 'ssa-pendulum': {
        const swing = Math.round(params.swing ?? 0); // 0 或 1
        // A 在 (130, 330), ∠A = 35°, AB = 260px => B = (130 + 260*cos35, 330 - 260*sin35)
        const ax = 130;
        const ay = 330;
        const abPx = 270;
        const angRad = (35 * Math.PI) / 180;
        const bx = ax + abPx * Math.cos(angRad);
        const by = ay - abPx * Math.sin(angRad);
        const hDist = ay - by; // B 到底边的垂直距离 ≈ 154.8
        const bcPx = 195; // 半径 195 > 154.8 且 < 270，保证与底边交于两点！
        const dx = Math.sqrt(bcPx * bcPx - hDist * hDist);
        const c1x = bx + dx; // 右侧锐角解
        const c2x = bx - dx; // 左侧钝角解
        const curCx = swing === 0 ? c1x : c2x;

        return (
          <g>
            {/* 底边射线 */}
            <line x1={ax} y1={ay} x2={640} y2={ay} stroke="#94A3B8" strokeWidth={3} />
            {/* 以 B 为圆心、BC 为半径的圆弧轨迹 */}
            <circle cx={bx} cy={by} r={bcPx} fill="none" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 4" />

            {/* 另一个幽灵位置对比 */}
            <polygon
              points={`${ax},${ay} ${bx},${by} ${swing === 0 ? c2x : c1x},${ay}`}
              fill="#F1F5F9"
              stroke="#94A3B8"
              strokeDasharray="4 4"
            />

            {/* 当前选中的三角形 */}
            <polygon
              points={`${ax},${ay} ${bx},${by} ${curCx},${ay}`}
              fill={swing === 0 ? '#BAE6FD' : '#FECDD3'}
              fillOpacity={0.65}
              stroke={swing === 0 ? '#0284C7' : '#E11D48'}
              strokeWidth={3.5}
            />

            <circle cx={ax} cy={ay} r={6} fill="#0F172A" />
            <text x={ax - 18} y={ay + 22} fill="#0F172A" fontSize={15} fontWeight="bold">A (35°)</text>
            <circle cx={bx} cy={by} r={7} fill="#0F172A" />
            <text x={bx} y={by - 14} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight="bold">B</text>

            <circle cx={c1x} cy={ay} r={7} fill="#0284C7" />
            <text x={c1x} y={ay + 25} textAnchor="middle" fill="#0284C7" fontSize={14} fontWeight="bold">C₁ (锐角解)</text>

            <circle cx={c2x} cy={ay} r={7} fill="#E11D48" />
            <text x={c2x} y={ay + 25} textAnchor="middle" fill="#E11D48" fontSize={14} fontWeight="bold">C₂ (钝角解)</text>

            <text x={360} y={58} textAnchor="middle" fill="#0F172A" fontSize={16.5} fontWeight="bold">
              看！AB 相等、BC 半径相等、∠A 都是 35°，却拼出了一大一小两个完全不全等的三角形！
            </text>
          </g>
        );
      }

      case 'general-drink-horse': {
        const px = params.px ?? 1.5;
        const mirror = params.mirror ?? 0;
        const toSvg = (x: number, y: number) => ({
          sx: 100 + (x / 6) * 520,
          sy: 255 - y * 48,
        });
        const pA = toSvg(1, 3);
        const pB = toSvg(5, 2);
        const pBPrime = toSvg(5, -2 * mirror);
        const pP = toSvg(px, 0);
        const isOptimal = Math.abs(px - 3.4) <= 0.15 && mirror >= 0.9;

        return (
          <g>
            {/* 蓝色小河河岸 y=0 */}
            <rect x={60} y={255} width={600} height={18} rx={6} fill="#BAE6FD" />
            <line x1={60} y1={255} x2={660} y2={255} stroke="#0284C7" strokeWidth={3} />
            <text x={95} y={270} fill="#0369A1" fontSize={12} fontWeight="bold">小河河岸直线 l</text>

            {/* 镜像连线 AB' 最短直虚线参考 */}
            {mirror > 0.85 && (
              <line
                x1={pA.sx}
                y1={pA.sy}
                x2={pBPrime.sx}
                y2={pBPrime.sy}
                stroke="#10B981"
                strokeWidth={2.5}
                strokeDasharray="6 4"
              />
            )}

            {/* 实际折线 A -> P -> B */}
            <line x1={pA.sx} y1={pA.sy} x2={pP.sx} y2={pP.sy} stroke={isOptimal ? '#059669' : '#0284C7'} strokeWidth={4} />
            <line x1={pP.sx} y1={pP.sy} x2={pB.sx} y2={pB.sy} stroke={isOptimal ? '#059669' : '#D97706'} strokeWidth={4} />

            {/* 对称翻转线段 P -> B' */}
            {mirror > 0.05 && (
              <g>
                <line x1={pB.sx} y1={pB.sy} x2={pBPrime.sx} y2={pBPrime.sy} stroke="#94A3B8" strokeDasharray="4 4" />
                <line x1={pP.sx} y1={pP.sy} x2={pBPrime.sx} y2={pBPrime.sy} stroke="#D97706" strokeWidth={3} strokeDasharray="5 3" />
                <circle cx={pBPrime.sx} cy={pBPrime.sy} r={7} fill="#D97706" />
                <text x={pBPrime.sx + 12} y={pBPrime.sy + 5} fill="#B45309" fontSize={14} fontWeight="bold">
                  对称点 B&apos;(5, -2)
                </text>
              </g>
            )}

            <circle cx={pA.sx} cy={pA.sy} r={8} fill="#0284C7" />
            <text x={pA.sx - 10} y={pA.sy - 12} fill="#0284C7" fontSize={15} fontWeight="bold">营地 A(1,3)</text>

            <circle cx={pB.sx} cy={pB.sy} r={8} fill="#D97706" />
            <text x={pB.sx - 10} y={pB.sy - 12} fill="#B45309" fontSize={15} fontWeight="bold">马棚 B(5,2)</text>

            <circle cx={pP.sx} cy={pP.sy} r={10} fill="#E11D48" stroke="#FFF" strokeWidth={2.5} />
            <text x={pP.sx} y={pP.sy - 16} textAnchor="middle" fill="#E11D48" fontSize={14} fontWeight="bold">
              饮马点 P({px.toFixed(1)}, 0)
            </text>
          </g>
        );
      }

      case 'pythagoras-quad': {
        const a = params.a ?? 3;
        const b = params.b ?? 4;
        const scale = 28;
        const ox = 250;
        const oy = 275;
        const aw = a * scale;
        const bh = b * scale;

        return (
          <g>
            {/* 直角边 a 下方外接正方形 */}
            <rect x={ox} y={oy} width={aw} height={aw} fill="#BAE6FD" stroke="#0284C7" strokeWidth={2.5} />
            <text x={ox + aw / 2} y={oy + aw / 2 + 5} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight="bold">
              a²={a * a}
            </text>

            {/* 直角边 b 左侧外接正方形 */}
            <rect x={ox - bh} y={oy - bh} width={bh} height={bh} fill="#BBF7D0" stroke="#059669" strokeWidth={2.5} />
            <text x={ox - bh / 2} y={oy - bh / 2 + 5} textAnchor="middle" fill="#15803D" fontSize={15} fontWeight="bold">
              b²={b * b}
            </text>

            {/* 中间直角三角形 */}
            <polygon
              points={`${ox},${oy} ${ox + aw},${oy} ${ox},${oy - bh}`}
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth={3}
            />
            {/* 直角符号 */}
            <polyline points={`${ox + 14},${oy} ${ox + 14},${oy - 14} ${ox},${oy - 14}`} fill="none" stroke="#D97706" strokeWidth={2} />

            {/* 右侧等式视觉汇总卡 */}
            <rect x={430} y={115} width={235} height={160} rx={18} fill="#FFF1F2" stroke="#FB7185" strokeWidth={2.5} />
            <text x={547} y={162} textAnchor="middle" fill="#9F1239" fontSize={17} fontWeight="bold">
              斜边大正方形面积 c²
            </text>
            <text x={547} y={208} textAnchor="middle" fill="#E11D48" fontSize={30} fontWeight="bold">
              {a * a} + {b * b} = {a * a + b * b}
            </text>
            <text x={547} y={248} textAnchor="middle" fill="#881337" fontSize={14} fontWeight="bold">
              斜边长 c = √{a * a + b * b} ≈ {Math.hypot(a, b).toFixed(2)}
            </text>
          </g>
        );
      }

      case 'circle-inscribed': {
        const central = Math.round(params.centralDeg ?? 100);
        const posAngle = params.cPos ?? 90; // 优弧上点 C 的角度位置 (30..150)
        const cx = 360;
        const cy = 220;
        const r = 145;
        const rad = (d: number) => (d * Math.PI) / 180;
        // A 和 B 对称分布在下方：中心在 90°(正下方)
        const halfC = central / 2;
        const angA = 90 + halfC;
        const angB = 90 - halfC;
        const pA = { x: cx + r * Math.cos(rad(angA)), y: cy + r * Math.sin(rad(angA)) };
        const pB = { x: cx + r * Math.cos(rad(angB)), y: cy + r * Math.sin(rad(angB)) };
        // 点 C 在上方优弧：角度 -150° .. -30°
        const angC = -160 + ((posAngle - 20) / 140) * 140;
        const pC = { x: cx + r * Math.cos(rad(angC)), y: cy + r * Math.sin(rad(angC)) };
        // 点 D 在下方劣弧正中 90°
        const pD = { x: cx, y: cy + r };

        return (
          <g>
            <circle cx={cx} cy={cy} r={r} fill="#F8FAFC" stroke="#334155" strokeWidth={3} />
            {/* 弦 AB */}
            <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} stroke="#475569" strokeWidth={2.5} strokeDasharray="5 4" />
            {/* 圆心角 AOB */}
            <line x1={cx} y1={cy} x2={pA.x} y2={pA.y} stroke="#E11D48" strokeWidth={3} />
            <line x1={cx} y1={cy} x2={pB.x} y2={pB.y} stroke="#E11D48" strokeWidth={3} />
            {/* 优弧圆周角 ACB */}
            <line x1={pC.x} y1={pC.y} x2={pA.x} y2={pA.y} stroke="#0284C7" strokeWidth={3.5} />
            <line x1={pC.x} y1={pC.y} x2={pB.x} y2={pB.y} stroke="#0284C7" strokeWidth={3.5} />
            {/* 劣弧圆周角 ADB */}
            <line x1={pD.x} y1={pD.y} x2={pA.x} y2={pA.y} stroke="#D97706" strokeWidth={2.2} />
            <line x1={pD.x} y1={pD.y} x2={pB.x} y2={pB.y} stroke="#D97706" strokeWidth={2.2} />

            <circle cx={cx} cy={cy} r={5} fill="#E11D48" />
            <text x={cx} y={cy - 10} textAnchor="middle" fill="#E11D48" fontSize={13.5} fontWeight="bold">
              圆心角 {central}°
            </text>

            <circle cx={pA.x} cy={pA.y} r={6} fill="#0F172A" />
            <text x={pA.x - 18} y={pA.y + 8} fill="#0F172A" fontSize={14} fontWeight="bold">A</text>
            <circle cx={pB.x} cy={pB.y} r={6} fill="#0F172A" />
            <text x={pB.x + 12} y={pB.y + 8} fill="#0F172A" fontSize={14} fontWeight="bold">B</text>

            <circle cx={pC.x} cy={pC.y} r={8} fill="#0284C7" stroke="#FFF" strokeWidth={2} />
            <text x={pC.x} y={pC.y - 14} textAnchor="middle" fill="#0284C7" fontSize={15} fontWeight="bold">
              动点 C (∠ACB = {central / 2}°)
            </text>

            <circle cx={pD.x} cy={pD.y} r={6} fill="#D97706" />
            <text x={pD.x} y={pD.y + 24} textAnchor="middle" fill="#B45309" fontSize={13.5} fontWeight="bold">
              劣弧点 D (∠ADB = {180 - central / 2}°)
            </text>
          </g>
        );
      }

      case 'probability-bag-tree': {
        const red = Math.round(params.red ?? 2);
        const blue = Math.round(params.blue ?? 1);
        const rep = Math.round(params.replace ?? 0) === 1;
        const balls = [
          ...Array.from({ length: red }, (_, i) => ({ label: `红${i + 1}`, isRed: true })),
          ...Array.from({ length: blue }, (_, i) => ({ label: `蓝${i + 1}`, isRed: false })),
        ];
        const n = balls.length;
        const cell = Math.min(54, Math.floor(290 / n));
        const gx0 = 290;
        const gy0 = 90;

        return (
          <g>
            {/* 左侧透明摸球袋 */}
            <rect x={48} y={95} width={175} height={240} rx={24} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={2.5} />
            <text x={135} y={128} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight="bold">
              透明摸球袋 ({red}红{blue}蓝)
            </text>
            {balls.map((b, idx) => (
              <g key={idx} transform={`translate(${88 + (idx % 3) * 48}, ${175 + Math.floor(idx / 3) * 56})`}>
                <circle r={18} fill={b.isRed ? '#E11D48' : '#0284C7'} />
                <text x={0} y={4} textAnchor="middle" fill="#FFF" fontSize={11} fontWeight="bold">
                  {b.label}
                </text>
              </g>
            ))}
            <text x={135} y={312} textAnchor="middle" fill={rep ? '#0284C7' : '#E11D48'} fontSize={13.5} fontWeight="bold">
              模式：{rep ? '摸出后放回' : '摸出后不放回！'}
            </text>

            {/* 右侧两次摸球等可能列表矩阵 */}
            <text x={gx0 + (n * cell) / 2} y={55} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight="bold">
              第二次摸球（列） vs 第一次摸球（行）等可能结果表
            </text>
            {balls.map((rowB, rIdx) =>
              balls.map((colB, cIdx) => {
                const disabled = !rep && rIdx === cIdx;
                const bothRed = !disabled && rowB.isRed && colB.isRed;
                const x = gx0 + cIdx * cell;
                const y = gy0 + rIdx * cell;
                return (
                  <g key={`${rIdx}-${cIdx}`}>
                    <rect
                      x={x}
                      y={y}
                      width={cell - 4}
                      height={cell - 4}
                      rx={8}
                      fill={disabled ? '#E2E8F0' : bothRed ? '#FFE4E6' : '#F0F9FF'}
                      stroke={disabled ? '#CBD5E1' : bothRed ? '#E11D48' : '#7DD3FC'}
                      strokeWidth={bothRed ? 2.2 : 1.2}
                    />
                    <text
                      x={x + (cell - 4) / 2}
                      y={y + (cell - 4) / 2 + 4}
                      textAnchor="middle"
                      fill={disabled ? '#94A3B8' : bothRed ? '#BE123C' : '#0369A1'}
                      fontSize={11}
                      fontWeight="bold"
                    >
                      {disabled ? '×不可重摸' : `${rowB.label[0]}${colB.label[0]}`}
                    </text>
                  </g>
                );
              })
            )}
          </g>
        );
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      <div className="min-h-[42px] px-4 py-2 rounded-2xl bg-slate-900 text-amber-300 font-mono font-bold text-sm sm:text-base flex items-center justify-between gap-2">
        <span>{renderHeader()}</span>
        {isQuestSolved && (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-sans">
            ✨ 已达成目标
          </span>
        )}
      </div>

      <div className="px-3.5 py-2 rounded-2xl bg-[#F6F5F0] border border-slate-200/70 text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
        <span className="leading-snug">{renderBanner()}</span>
      </div>

      <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FCFBF8] select-none">
        <svg viewBox="0 0 720 420" className="w-full h-auto block">
          {renderSvg()}
        </svg>
      </div>
    </div>
  );
};
