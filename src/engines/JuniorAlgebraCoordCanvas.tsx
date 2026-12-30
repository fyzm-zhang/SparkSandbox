import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type JuniorAlgebraVariant =
  | 'abs-distance'
  | 'linear-intersection'
  | 'inequality-interval'
  | 'complete-square-area'
  | 'primary-function'
  | 'discriminant-roots'
  | 'inverse-k-area';

interface JuniorAlgebraCoordCanvasProps extends TopicCanvasProps {
  variant: JuniorAlgebraVariant;
}

export function createJuniorAlgebraCanvas(
  variant: JuniorAlgebraVariant
): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <JuniorAlgebraCoordCanvas {...props} variant={variant} />
  );
  Comp.displayName = `JuniorAlgebraCoordCanvas(${variant})`;
  return Comp;
}

export const JuniorAlgebraCoordCanvas: React.FC<JuniorAlgebraCoordCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  // 公共直角坐标转换：x ∈ [-6, 6], y ∈ [-5, 5]
  const mapCoord = (x: number, y: number) => ({
    sx: 360 + (x / 6) * 280,
    sy: 225 - (y / 5) * 175,
  });

  const renderAxes = () => {
    const o = mapCoord(0, 0);
    return (
      <g>
        <g stroke="#E2E8F0" strokeWidth={1}>
          {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((gx) => {
            const p = mapCoord(gx, 0);
            return <line key={`gx-${gx}`} x1={p.sx} y1={35} x2={p.sx} y2={415} />;
          })}
          {[-4, -3, -2, -1, 1, 2, 3, 4].map((gy) => {
            const p = mapCoord(0, gy);
            return <line key={`gy-${gy}`} x1={60} y1={p.sy} x2={660} y2={p.sy} />;
          })}
        </g>
        <line x1={60} y1={o.sy} x2={665} y2={o.sy} stroke="#334155" strokeWidth={2} />
        <line x1={o.sx} y1={415} x2={o.sx} y2={30} stroke="#334155" strokeWidth={2} />
        <polygon points={`672,${o.sy} 662,${o.sy - 5} 662,${o.sy + 5}`} fill="#334155" />
        <polygon points={`${o.sx},22 ${o.sx - 5},32 ${o.sx + 5},32`} fill="#334155" />
        <text x={o.sx - 14} y={o.sy + 18} fill="#0F172A" fontSize={15} fontStyle="italic" fontWeight="bold">O</text>
        <text x={676} y={o.sy + 5} fill="#0F172A" fontSize={15} fontStyle="italic" fontWeight="bold">x</text>
        <text x={o.sx + 10} y={28} fill="#0F172A" fontSize={15} fontStyle="italic" fontWeight="bold">y</text>
        {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((tx) => {
          const p = mapCoord(tx, 0);
          return (
            <text key={`tx-${tx}`} x={p.sx} y={o.sy + 18} textAnchor="middle" fill="#64748B" fontSize={11}>
              {tx}
            </text>
          );
        })}
        {[-4, -3, -2, -1, 1, 2, 3, 4].map((ty) => {
          const p = mapCoord(0, ty);
          return (
            <text key={`ty-${ty}`} x={o.sx - 8} y={p.sy + 4} textAnchor="end" fill="#64748B" fontSize={11}>
              {ty}
            </text>
          );
        })}
      </g>
    );
  };

  const renderHeader = () => {
    switch (variant) {
      case 'abs-distance': {
        const a = params.a ?? -2;
        const b = params.b ?? 3;
        const x = params.x ?? 0;
        const d1 = Math.abs(x - a);
        const d2 = Math.abs(x - b);
        return `|x - (${a})| + |x - (${b})| = ${d1.toFixed(1)} + ${d2.toFixed(1)} = ${(d1 + d2).toFixed(1)} （理论最小值 = ${Math.abs(b - a).toFixed(1)}）`;
      }
      case 'linear-intersection': {
        const k1 = params.k1 ?? 1;
        const b1 = params.b1 ?? 1;
        const k2 = params.k2 ?? -1;
        const b2 = params.b2 ?? 3;
        if (Math.abs(k1 - k2) < 0.01) {
          return Math.abs(b1 - b2) < 0.01
            ? `两直线完全重合 → 方程组有无数个解`
            : `斜率相同 k1=k2=${k1}，两直线平行无交点 → 方程组无解！`;
        }
        const ix = (b2 - b1) / (k1 - k2);
        const iy = k1 * ix + b1;
        return `L1: y=${k1}x${b1 >= 0 ? '+' : ''}${b1} 与 L2: y=${k2}x${b2 >= 0 ? '+' : ''}${b2} → 唯一交点解 (${ix.toFixed(1)}, ${iy.toFixed(1)})`;
      }
      case 'inequality-interval': {
        const m = params.m ?? 5;
        const strictRight = Math.round(params.strict ?? 0) === 1; // 0: x <= m (实心), 1: x < m (空心)
        const op = strictRight ? '<' : '≤';
        const ints: number[] = [];
        for (let k = -5; k <= 8; k++) {
          if (k > 2 && (strictRight ? k < m : k <= m)) ints.push(k);
        }
        const hasSol = m > 2;
        return `不等式组：{ x > 2 且 x ${op} ${m} } → ${hasSol ? `有解，包含 ${ints.length} 个整数解 [${ints.join(', ')}]` : '无公共部分（无解！）'}`;
      }
      case 'complete-square-area': {
        const a = params.a ?? 4;
        const b = params.b ?? 2;
        return `(${a} + ${b})² = ${a}² + 2×${a}×${b} + ${b}² = ${a * a} + ${2 * a * b} + ${b * b} = ${(a + b) * (a + b)} （若漏算2ab会少 ${2 * a * b}！）`;
      }
      case 'primary-function': {
        const k = params.k ?? 1.5;
        const b = params.b ?? 2;
        const quads: string[] = [];
        if (k > 0 && b > 0) quads.push('一、二、三');
        else if (k > 0 && b < 0) quads.push('一、三、四');
        else if (k > 0 && Math.abs(b) < 0.01) quads.push('一、三（过原点）');
        else if (k < 0 && b > 0) quads.push('一、二、四');
        else if (k < 0 && b < 0) quads.push('二、三、四');
        else if (k < 0 && Math.abs(b) < 0.01) quads.push('二、四（过原点）');
        else quads.push('平行于 x 轴（k=0 退化为常函数）');
        return `y = ${k.toFixed(1)}x ${b >= 0 ? '+' : '-'} ${Math.abs(b).toFixed(1)} ｜ 经过第 ${quads[0]} 象限`;
      }
      case 'discriminant-roots': {
        const c = params.c ?? 3;
        const delta = 16 - 4 * c; // y = x^2 - 4x + c
        const status =
          Math.abs(delta) < 0.05
            ? 'Δ = 0（2个相等实根 x₁=x₂=2）'
            : delta > 0
              ? `Δ = ${delta.toFixed(1)} > 0（2个不等实根，x₁+x₂=4, x₁x₂=${c}）`
              : `Δ = ${delta.toFixed(1)} < 0（抛物线悬空，无实数根！）`;
        return `方程 x² - 4x + (${c}) = 0 ｜ ${status}`;
      }
      case 'inverse-k-area': {
        const k = params.k ?? 6;
        const xp = params.xp ?? 2;
        const effX = Math.abs(xp) < 0.4 ? 0.5 : xp;
        const yp = k / effX;
        return `y = ${k}/x ｜ 动点 P(${effX.toFixed(1)}, ${yp.toFixed(2)}) → 垂线矩形面积 = |x·y| = |k| = ${Math.abs(k).toFixed(1)}（恒定不变！）`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'abs-distance':
        return '💡 |x - a| 的几何真身就是“数轴上点 x 到点 a 的距离”！把动点 P 拖进 A、B 中间试试，总距离直接锁死最小值！';
      case 'linear-intersection':
        return '💡 二元一次方程组的解不是凭空算的，它就是平面上两条一次函数直线的唯一公共交点！';
      case 'inequality-interval':
        return '💡 拖动右端点 m 并切换“实心≤ / 空心<”：专门观察临界整数点处到底包不包含，彻底治好含参不等式压轴题丢分！';
      case 'complete-square-area':
        return '💡 拉开拼图间距看清楚：(a+b)² 绝不等于 a²+b²！右上和左下那两块橙色长方形 2ab 谁也吃不掉！';
      case 'primary-function':
        return '💡 k 管爬坡还是下坡（k>0 右上爬，k<0 右下溜），b 管直线撞在 y 轴正半轴还是负半轴！';
      case 'discriminant-roots':
        return '💡 用韦达定理 x₁+x₂=-b/a 前必须先瞄一眼 Δ≥0！你看当 c>4 时抛物线悬在空中根本没根，硬算两根之和就是假答案！';
      case 'inverse-k-area':
        return '💡 拖动横坐标 xp 让点 P 沿双曲线滑行：长方形忽扁忽瘦，但长×宽 = |x·y| 永远等于 |k|（三角形面积永远是 |k|/2）！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'abs-distance': {
        const a = params.a ?? -2;
        const b = params.b ?? 3;
        const x = params.x ?? 0;
        const xToPx = (v: number) => 360 + (v / 6) * 280;
        const pa = xToPx(a);
        const pb = xToPx(b);
        const px = xToPx(x);
        const d1 = Math.abs(x - a);
        const d2 = Math.abs(x - b);
        const leftEnd = Math.min(pa, pb);
        const rightEnd = Math.max(pa, pb);

        return (
          <g>
            {/* 最小距离平台区高亮 */}
            <rect x={leftEnd} y={205} width={rightEnd - leftEnd} height={44} rx={8} fill="#DCFCE7" />
            <text x={(leftEnd + rightEnd) / 2} y={194} textAnchor="middle" fill="#15803D" fontSize={13} fontWeight="bold">
              黄金最小距离区间 [{Math.min(a, b)}, {Math.max(a, b)}]（站在里面总长恒为 {Math.abs(b - a)}）
            </text>

            {/* 数轴 */}
            <line x1={55} y1={227} x2={665} y2={227} stroke="#1E293B" strokeWidth={3} />
            <polygon points="673,227 661,221 661,233" fill="#1E293B" />
            {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((n) => (
              <g key={n}>
                <line x1={xToPx(n)} y1={220} x2={xToPx(n)} y2={234} stroke="#1E293B" strokeWidth={2} />
                <text x={xToPx(n)} y={256} textAnchor="middle" fill="#475569" fontSize={13} fontWeight="bold">
                  {n}
                </text>
              </g>
            ))}

            {/* 两条橡皮筋 */}
            <line x1={px} y1={155} x2={pa} y2={227} stroke="#0284C7" strokeWidth={4} />
            <line x1={px} y1={155} x2={pb} y2={227} stroke="#D97706" strokeWidth={4} />

            {/* 定点 A, B 与动点 P */}
            <circle cx={pa} cy={227} r={9} fill="#0284C7" stroke="#FFF" strokeWidth={2} />
            <text x={pa} y={282} textAnchor="middle" fill="#0284C7" fontSize={14} fontWeight="bold">A({a})</text>
            <circle cx={pb} cy={227} r={9} fill="#D97706" stroke="#FFF" strokeWidth={2} />
            <text x={pb} y={282} textAnchor="middle" fill="#D97706" fontSize={14} fontWeight="bold">B({b})</text>

            <circle cx={px} cy={155} r={12} fill="#E11D48" stroke="#FFF" strokeWidth={2.5} />
            <text x={px} y={134} textAnchor="middle" fill="#E11D48" fontSize={15} fontWeight="bold">
              动点 P(x={x})
            </text>

            {/* 底部总长拼合能量条 */}
            <g transform="translate(130, 330)">
              <text x={0} y={-10} fill="#334155" fontSize={13} fontWeight="bold">
                两条橡皮筋总长度 = {d1.toFixed(1)} + {d2.toFixed(1)} = {(d1 + d2).toFixed(1)}：
              </text>
              <rect x={0} y={0} width={d1 * 36} height={24} rx={4} fill="#0284C7" />
              <rect x={d1 * 36} y={0} width={d2 * 36} height={24} rx={4} fill="#D97706" />
            </g>
          </g>
        );
      }

      case 'linear-intersection': {
        const k1 = params.k1 ?? 1;
        const b1 = params.b1 ?? 1;
        const k2 = params.k2 ?? -1;
        const b2 = params.b2 ?? 3;
        const p1A = mapCoord(-6, k1 * -6 + b1);
        const p1B = mapCoord(6, k1 * 6 + b1);
        const p2A = mapCoord(-6, k2 * -6 + b2);
        const p2B = mapCoord(6, k2 * 6 + b2);
        const parallel = Math.abs(k1 - k2) < 0.01;
        const ix = parallel ? 0 : (b2 - b1) / (k1 - k2);
        const iy = k1 * ix + b1;
        const inter = mapCoord(ix, iy);

        return (
          <g>
            {renderAxes()}
            <line x1={p1A.sx} y1={p1A.sy} x2={p1B.sx} y2={p1B.sy} stroke="#0284C7" strokeWidth={3.5} />
            <line x1={p2A.sx} y1={p2A.sy} x2={p2B.sx} y2={p2B.sy} stroke="#E11D48" strokeWidth={3.5} />
            {!parallel && ix >= -6 && ix <= 6 && iy >= -5 && iy <= 5 && (
              <g>
                <circle cx={inter.sx} cy={inter.sy} r={9} fill="#10B981" stroke="#FFF" strokeWidth={2.5} />
                <rect x={inter.sx + 12} y={inter.sy - 16} width={132} height={26} rx={8} fill="#0F172A" />
                <text x={inter.sx + 78} y={inter.sy + 1} textAnchor="middle" fill="#FACC15" fontSize={12} fontWeight="bold">
                  交点解 ({ix.toFixed(1)}, {iy.toFixed(1)})
                </text>
              </g>
            )}
          </g>
        );
      }

      case 'inequality-interval': {
        const m = params.m ?? 5;
        const strict = Math.round(params.strict ?? 0) === 1;
        const xToPx = (v: number) => 85 + ((v + 1) / 9) * 550; // v ∈ [-1, 8]
        const x2 = xToPx(2);
        const xm = xToPx(m);

        return (
          <g>
            {/* 公共解集阴影框 */}
            {m > 2 && (
              <rect
                x={x2}
                y={165}
                width={xm - x2}
                height={95}
                fill="#34D399"
                fillOpacity={0.28}
              />
            )}

            {/* 数轴 */}
            <line x1={60} y1={260} x2={660} y2={260} stroke="#1E293B" strokeWidth={3} />
            <polygon points="668,260 656,254 656,266" fill="#1E293B" />
            {[-1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
              const isInside = n > 2 && (strict ? n < m : n <= m);
              return (
                <g key={n}>
                  <line x1={xToPx(n)} y1={253} x2={xToPx(n)} y2={267} stroke="#1E293B" strokeWidth={2} />
                  {isInside && (
                    <circle cx={xToPx(n)} cy={260} r={14} fill="#10B981" fillOpacity={0.35} stroke="#059669" strokeWidth={2} />
                  )}
                  <text
                    x={xToPx(n)}
                    y={292}
                    textAnchor="middle"
                    fill={isInside ? '#047857' : '#475569'}
                    fontSize={isInside ? 16 : 13}
                    fontWeight="bold"
                  >
                    {n}
                  </text>
                </g>
              );
            })}

            {/* 射线 1: x > 2（空心向右） */}
            <path d={`M ${x2} 260 L ${x2} 195 L 650 195`} fill="none" stroke="#0284C7" strokeWidth={3.5} />
            <circle cx={x2} cy={260} r={6.5} fill="#FFFFFF" stroke="#0284C7" strokeWidth={3} />
            <text x={x2 + 12} y={185} fill="#0284C7" fontSize={13} fontWeight="bold">x &gt; 2（空心不含2）</text>

            {/* 射线 2: x <= m 或 x < m（向左） */}
            <path d={`M ${xm} 260 L ${xm} 150 L 75 150`} fill="none" stroke="#E11D48" strokeWidth={3.5} />
            <circle
              cx={xm}
              cy={260}
              r={6.5}
              fill={strict ? '#FFFFFF' : '#E11D48'}
              stroke="#E11D48"
              strokeWidth={3}
            />
            <text x={xm - 10} y={138} textAnchor="end" fill="#E11D48" fontSize={13} fontWeight="bold">
              x {strict ? '<' : '≤'} {m}（{strict ? '空心不含端点' : '实心包含端点'}）
            </text>

            <text x={360} y={365} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight="bold">
              {m <= 2
                ? `⚠️ 当 m = ${m} 时，一左一右背道而驰（或仅空心擦肩），没有任何公共解（无解）！`
                : `绿圈高亮的就是满足不等式组的全部整数解！`}
            </text>
          </g>
        );
      }

      case 'complete-square-area': {
        const a = params.a ?? 4;
        const b = params.b ?? 2;
        const split = params.split ?? 0; // 0..1 拆开间距
        const unit = 36;
        const gap = split * 28;
        const total = (a + b) * unit + gap;
        const sx = (720 - total) / 2;
        const sy = (410 - total) / 2;
        const aw = a * unit;
        const bw = b * unit;

        return (
          <g>
            {/* 左上 a^2 */}
            <rect x={sx} y={sy} width={aw} height={aw} fill="#BAE6FD" stroke="#0284C7" strokeWidth={2.5} rx={4} />
            <text x={sx + aw / 2} y={sy + aw / 2 + 6} textAnchor="middle" fill="#0369A1" fontSize={18} fontWeight="bold">
              a² = {a * a}
            </text>

            {/* 右上 ab */}
            <rect x={sx + aw + gap} y={sy} width={bw} height={aw} fill="#FDE68A" stroke="#D97706" strokeWidth={2.5} rx={4} />
            <text x={sx + aw + gap + bw / 2} y={sy + aw / 2 + 6} textAnchor="middle" fill="#B45309" fontSize={16} fontWeight="bold">
              ab={a * b}
            </text>

            {/* 左下 ab */}
            <rect x={sx} y={sy + aw + gap} width={aw} height={bw} fill="#FDE68A" stroke="#D97706" strokeWidth={2.5} rx={4} />
            <text x={sx + aw / 2} y={sy + aw + gap + bw / 2 + 5} textAnchor="middle" fill="#B45309" fontSize={16} fontWeight="bold">
              ab={a * b}
            </text>

            {/* 右下 b^2 */}
            <rect x={sx + aw + gap} y={sy + aw + gap} width={bw} height={bw} fill="#BBF7D0" stroke="#059669" strokeWidth={2.5} rx={4} />
            <text x={sx + aw + gap + bw / 2} y={sy + aw + gap + bw / 2 + 5} textAnchor="middle" fill="#15803D" fontSize={15} fontWeight="bold">
              b²={b * b}
            </text>

            <text x={360} y={415} textAnchor="middle" fill="#0F172A" fontSize={16.5} fontWeight="bold">
              大正方形由 4 块组成：蓝(a²) + 两块橙(2ab) + 绿(b²)，写成 a²+b² 就丢了两块橙色面积！
            </text>
          </g>
        );
      }

      case 'primary-function': {
        const k = params.k ?? 1.5;
        const b = params.b ?? 2;
        const pA = mapCoord(-6, k * -6 + b);
        const pB = mapCoord(6, k * 6 + b);
        const yInt = mapCoord(0, b);
        const hasXInt = Math.abs(k) > 0.05;
        const x0 = hasXInt ? -b / k : 0;
        const xInt = mapCoord(x0, 0);

        return (
          <g>
            {renderAxes()}
            <line x1={pA.sx} y1={pA.sy} x2={pB.sx} y2={pB.sy} stroke="#0284C7" strokeWidth={4} />
            <circle cx={yInt.sx} cy={yInt.sy} r={7} fill="#059669" stroke="#FFF" strokeWidth={2} />
            <text x={yInt.sx + 12} y={yInt.sy - 6} fill="#059669" fontSize={13} fontWeight="bold">
              y轴截距 (0, {b})
            </text>
            {hasXInt && x0 >= -6 && x0 <= 6 && (
              <g>
                <circle cx={xInt.sx} cy={xInt.sy} r={7} fill="#E11D48" stroke="#FFF" strokeWidth={2} />
                <text x={xInt.sx} y={xInt.sy - 12} textAnchor="middle" fill="#E11D48" fontSize={13} fontWeight="bold">
                  零点 ({x0.toFixed(1)}, 0)
                </text>
              </g>
            )}
          </g>
        );
      }

      case 'discriminant-roots': {
        const c = params.c ?? 3;
        const delta = 16 - 4 * c;
        const pts: string[] = [];
        for (let i = 0; i <= 100; i++) {
          const xv = -1.5 + (7 * i) / 100;
          const yv = xv * xv - 4 * xv + c;
          if (yv <= 5.5 && yv >= -4.8) {
            const p = mapCoord(xv, yv);
            pts.push(`${pts.length === 0 ? 'M' : 'L'} ${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`);
          }
        }
        const roots: number[] =
          Math.abs(delta) < 0.05
            ? [2]
            : delta > 0
              ? [2 - Math.sqrt(delta) / 2, 2 + Math.sqrt(delta) / 2]
              : [];

        return (
          <g>
            {renderAxes()}
            <path d={pts.join(' ')} fill="none" stroke="#0284C7" strokeWidth={4} />
            {roots.map((rx, idx) => {
              const rp = mapCoord(rx, 0);
              return (
                <g key={idx}>
                  <circle cx={rp.sx} cy={rp.sy} r={8} fill="#E11D48" stroke="#FFF" strokeWidth={2} />
                  <text x={rp.sx} y={rp.sy + 28} textAnchor="middle" fill="#E11D48" fontSize={12.5} fontWeight="bold">
                    x={rx.toFixed(2)}
                  </text>
                </g>
              );
            })}
          </g>
        );
      }

      case 'inverse-k-area': {
        const k = params.k ?? 6;
        const xp = params.xp ?? 2;
        const effX = Math.abs(xp) < 0.4 ? 0.5 : xp;
        const yp = k / effX;
        const o = mapCoord(0, 0);
        const p = mapCoord(effX, yp);
        const pxAxis = mapCoord(effX, 0);
        const pyAxis = mapCoord(0, yp);

        const buildBranch = (sign: 1 | -1) => {
          const cmds: string[] = [];
          for (let i = 1; i <= 80; i++) {
            const xv = sign * (0.35 + (5.65 * i) / 80);
            const yv = k / xv;
            if (Math.abs(yv) <= 5.2) {
              const pt = mapCoord(xv, yv);
              cmds.push(`${cmds.length === 0 ? 'M' : 'L'} ${pt.sx.toFixed(1)} ${pt.sy.toFixed(1)}`);
            }
          }
          return cmds.join(' ');
        };

        return (
          <g>
            {renderAxes()}
            {/* 面积恒定矩形 */}
            {Math.abs(k) > 0.05 && (
              <rect
                x={Math.min(o.sx, p.sx)}
                y={Math.min(o.sy, p.sy)}
                width={Math.abs(p.sx - o.sx)}
                height={Math.abs(p.sy - o.sy)}
                fill="#FDE68A"
                fillOpacity={0.5}
                stroke="#D97706"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
            )}
            {Math.abs(k) > 0.05 && (
              <>
                <path d={buildBranch(1)} fill="none" stroke="#0284C7" strokeWidth={3.5} />
                <path d={buildBranch(-1)} fill="none" stroke="#0284C7" strokeWidth={3.5} />
              </>
            )}
            <circle cx={p.sx} cy={p.sy} r={8} fill="#E11D48" stroke="#FFF" strokeWidth={2} />
            <circle cx={pxAxis.sx} cy={pxAxis.sy} r={4} fill="#D97706" />
            <circle cx={pyAxis.sx} cy={pyAxis.sy} r={4} fill="#D97706" />
            <text
              x={(o.sx + p.sx) / 2}
              y={(o.sy + p.sy) / 2 + 5}
              textAnchor="middle"
              fill="#92400E"
              fontSize={15}
              fontWeight="bold"
            >
              S = |k| = {Math.abs(k)}
            </text>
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
        <svg viewBox="0 0 720 440" className="w-full h-auto block">
          {renderSvg()}
        </svg>
      </div>
    </div>
  );
};
