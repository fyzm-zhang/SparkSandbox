import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type GeometryCutVariant =
  | 'perimeter-vs-area'
  | 'triangle-sticks'
  | 'polygon-cut-double'
  | 'circle-unroll-slice'
  | 'cylinder-cone-water';

interface GeometryCutCanvasProps extends TopicCanvasProps {
  variant: GeometryCutVariant;
}

export function createGeometryCutCanvas(variant: GeometryCutVariant): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <GeometryCutCanvas {...props} variant={variant} />
  );
  Comp.displayName = `GeometryCutCanvas(${variant})`;
  return Comp;
}

export const GeometryCutCanvas: React.FC<GeometryCutCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'perimeter-vs-area': {
        const w = Math.round(params.w ?? 6);
        const h = Math.round(params.h ?? 4);
        const cut = Math.min(Math.min(w - 1, h - 1), Math.round(params.cut ?? 0));
        const area = w * h - cut * cut;
        const perim = 2 * (w + h);
        return `周长（外圈红篱笆）= ${perim} 厘米${cut > 0 ? '（挖角后不变！）' : ''} ｜ 面积（绿草砖）= ${area} 平方厘米`;
      }
      case 'triangle-sticks': {
        const a = params.a ?? 4;
        const b = params.b ?? 5;
        const c = params.c ?? 6;
        const valid = a + b > c && a + c > b && b + c > a;
        return valid
          ? `三边 (${a}, ${b}, ${c})：两边之和 ${Math.min(a, b) + Math.min(Math.max(a, b), c)} > ${Math.max(a, b, c)} → ✅ 成功拼成三角形（内角和 180°）`
          : `三边 (${a}, ${b}, ${c})：短边之和 ≤ 最长边 → ❌ 够不着，无法闭合！`;
      }
      case 'polygon-cut-double': {
        const b1 = params.topBase ?? 0;
        const b2 = params.base ?? 6;
        const h = params.height ?? 4;
        const shapeName = b1 === 0 ? '三角形' : '梯形';
        const area = ((b1 + b2) * h) / 2;
        return b1 === 0
          ? `${shapeName}面积 = 底(${b2}) × 高(${h}) ÷ 2 = ${area}`
          : `${shapeName}面积 = (上底${b1} + 下底${b2}) × 高(${h}) ÷ 2 = ${area}`;
      }
      case 'circle-unroll-slice': {
        const r = params.r ?? 2;
        const slices = Math.round(params.slices ?? 16);
        const c = (2 * Math.PI * r).toFixed(2);
        const s = (Math.PI * r * r).toFixed(2);
        return `半径 r = ${r} ｜ 周长 C ≈ ${c} ｜ 切成 ${slices} 份拼长方形：面积 S = πr² ≈ ${s}`;
      }
      case 'cylinder-cone-water': {
        const r = params.r ?? 3;
        const h = params.h ?? 6;
        const pours = Math.round(params.pours ?? 1);
        const vCyl = Math.PI * r * r * h;
        const vCone = vCyl / 3;
        return `等底等高（r=${r}, h=${h}）｜ 倒入 ${pours} 杯圆锥水 → 占圆柱体积的 ${pours}/3 （单圆锥体积 ≈ ${vCone.toFixed(1)}）`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'perimeter-vs-area':
        return '💡 在右上角挖去一块小正方形后，试试把「平移凹边复原」拉到 1：凹进去的两条短边往外一推，篱笆总长一毫米都没少！';
      case 'triangle-sticks':
        return '💡 只有任意两根短木棒加起来比最长木棒更长，拱起的桥顶才能合拢；刚好相等也只会平躺在底边上哦！';
      case 'polygon-cut-double':
        return '💡 把「复制旋转拼合」滑块拉到 1：两个一模一样的三角形/梯形刚好拼成一个大平行四边形，所以求单个面积一定要除以 2！';
      case 'circle-unroll-slice':
        return '💡 把扇形切分份数从 4 拉到 32：份数越多，上下咬合拼成的图形越像“宽为 πr、高为 r”的标准长方形！';
      case 'cylinder-cone-water':
        return '💡 记住前提“等底等高”：拿左边的圆锥杯往圆柱缸里倒水，不多不少刚好 3 满杯装平缸口，所以圆锥体积要乘 1/3！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'perimeter-vs-area': {
        const w = Math.round(params.w ?? 6);
        const h = Math.round(params.h ?? 4);
        const cut = Math.min(Math.min(w - 1, h - 1), Math.round(params.cut ?? 0));
        const push = params.pushOut ?? 0;
        const cell = 44;
        const sx = (720 - w * cell) / 2;
        const sy = (410 - h * cell) / 2;

        return (
          <g>
            {/* 绿色面积方砖 */}
            {Array.from({ length: h }, (_, rIdx) =>
              Array.from({ length: w }, (__, cIdx) => {
                const isCutOut = cut > 0 && cIdx >= w - cut && rIdx < cut;
                if (isCutOut) return null;
                return (
                  <rect
                    key={`${rIdx}-${cIdx}`}
                    x={sx + cIdx * cell}
                    y={sy + rIdx * cell}
                    width={cell}
                    height={cell}
                    fill="#DCFCE7"
                    stroke="#86EFAC"
                    strokeWidth={1.5}
                  />
                );
              })
            )}

            {/* 外围周长红篱笆 */}
            {cut === 0 ? (
              <rect
                x={sx}
                y={sy}
                width={w * cell}
                height={h * cell}
                fill="none"
                stroke="#E11D48"
                strokeWidth={5}
              />
            ) : (
              <g>
                {/* 固定不变的主边框部分 */}
                <path
                  d={`M ${sx + (w - cut) * cell} ${sy} L ${sx} ${sy} L ${sx} ${sy + h * cell} L ${sx + w * cell} ${sy + h * cell} L ${sx + w * cell} ${sy + cut * cell}`}
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                {/* 凹进去的竖边（向右平移 push * cut * cell） */}
                <line
                  x1={sx + (w - cut) * cell + push * cut * cell}
                  y1={sy}
                  x2={sx + (w - cut) * cell + push * cut * cell}
                  y2={sy + cut * cell}
                  stroke="#F59E0B"
                  strokeWidth={5.5}
                />
                {/* 凹进去的横边（向上平移 push * cut * cell） */}
                <line
                  x1={sx + (w - cut) * cell}
                  y1={sy + cut * cell - push * cut * cell}
                  x2={sx + w * cell}
                  y2={sy + cut * cell - push * cut * cell}
                  stroke="#0284C7"
                  strokeWidth={5.5}
                />
              </g>
            )}

            <text x={360} y={405} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight="bold">
              {cut > 0
                ? `右上角挖去 ${cut}×${cut}=${cut * cut} 格后：草坪面积变小了，但橙蓝两段凹边往外一推刚好补齐原长方形周长！`
                : `长 ${w} cm，宽 ${h} cm → 周长 = (${w}+${h})×2 = ${2 * (w + h)} cm，面积 = ${w}×${h} = ${w * h} cm²`}
            </text>
          </g>
        );
      }

      case 'triangle-sticks': {
        const a = params.a ?? 4;
        const b = params.b ?? 5;
        const c = params.c ?? 6;
        const scale = 38;
        const bx1 = (720 - c * scale) / 2;
        const bx2 = bx1 + c * scale;
        const by = 320;
        const valid = a + b > c && a + c > b && b + c > a;

        let topAx = bx1 + a * scale * 0.85;
        let topAy = by - a * scale * 0.35;
        let topBx = bx2 - b * scale * 0.85;
        let topBy = by - b * scale * 0.35;

        if (valid) {
          const cosA = (a * a + c * c - b * b) / (2 * a * c);
          const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          topAx = bx1 + a * scale * cosA;
          topAy = by - a * scale * sinA;
          topBx = topAx;
          topBy = topAy;
        } else if (Math.abs(a + b - c) < 0.01) {
          // 刚好平躺成一条直线
          topAx = bx1 + a * scale;
          topAy = by;
          topBx = topAx;
          topBy = by;
        }

        return (
          <g>
            {valid && (
              <polygon
                points={`${bx1},${by} ${bx2},${by} ${topAx},${topAy}`}
                fill="#E0F2FE"
                fillOpacity={0.55}
              />
            )}
            {/* 底边 c */}
            <line x1={bx1} y1={by} x2={bx2} y2={by} stroke="#2563EB" strokeWidth={8} strokeLinecap="round" />
            <text x={(bx1 + bx2) / 2} y={by + 30} textAnchor="middle" fill="#1D4ED8" fontSize={16} fontWeight="bold">
              底边 c = {c}
            </text>

            {/* 左棒 a */}
            <line x1={bx1} y1={by} x2={topAx} y2={topAy} stroke="#E11D48" strokeWidth={8} strokeLinecap="round" />
            {/* 右棒 b */}
            <line x1={bx2} y1={by} x2={topBx} y2={topBy} stroke="#059669" strokeWidth={8} strokeLinecap="round" />

            <circle cx={bx1} cy={by} r={6} fill="#FFF" stroke="#0F172A" strokeWidth={2} />
            <circle cx={bx2} cy={by} r={6} fill="#FFF" stroke="#0F172A" strokeWidth={2} />
            <circle cx={topAx} cy={topAy} r={6} fill="#E11D48" />
            {!valid && <circle cx={topBx} cy={topBy} r={6} fill="#059669" />}

            <text x={360} y={75} textAnchor="middle" fill={valid ? '#059669' : '#E11D48'} fontSize={19} fontWeight="bold">
              {valid
                ? `🎉 完美合拢！红(${a}) + 绿(${b}) > 蓝(${c})，三个内角加起来恒等于 180°`
                : Math.abs(a + b - c) < 0.01
                  ? `⚠️ 刚好相等（${a} + ${b} = ${c}）：两根短棒彻底趴平在底边上，立不起来！`
                  : `❌ 合不拢！两根短棒加起来还够不着两端，中间差了一截缺口！`}
            </text>
          </g>
        );
      }

      case 'polygon-cut-double': {
        const b1 = params.topBase ?? 0;
        const b2 = params.base ?? 6;
        const h = params.height ?? 4;
        const prog = params.cloneRotate ?? 0; // 0..1 旋转 180°
        const scale = 38;
        const x0 = 140;
        const yBottom = 320;
        const yTop = yBottom - h * scale;

        // 原图形四个点（当 b1=0 时退化为三角形）
        const pBL = { x: x0, y: yBottom };
        const pBR = { x: x0 + b2 * scale, y: yBottom };
        const pTL = { x: x0 + 1.0 * scale, y: yTop };
        const pTR = { x: pTL.x + b1 * scale, y: yTop };

        // 绕右腰 (pTR -> pBR) 的中点旋转 180 * prog 度
        const midX = (pTR.x + pBR.x) / 2;
        const midY = (pTR.y + pBR.y) / 2;
        const angleDeg = 180 * prog;

        const ptsStr = `${pBL.x},${pBL.y} ${pBR.x},${pBR.y} ${pTR.x},${pTR.y} ${pTL.x},${pTL.y}`;

        return (
          <g>
            {/* 原图形 */}
            <polygon points={ptsStr} fill="#BAE6FD" stroke="#0284C7" strokeWidth={3} />
            {/* 垂直高虚线 */}
            <line x1={pTL.x} y1={yTop} x2={pTL.x} y2={yBottom} stroke="#E11D48" strokeWidth={2.2} strokeDasharray="5 4" />
            <text x={pTL.x - 10} y={(yTop + yBottom) / 2} textAnchor="end" fill="#E11D48" fontSize={15} fontWeight="bold">
              高 h={h}
            </text>
            <text x={(pBL.x + pBR.x) / 2} y={yBottom + 26} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight="bold">
              {b1 === 0 ? `底 = ${b2}` : `下底 = ${b2}`}
            </text>
            {b1 > 0 && (
              <text x={(pTL.x + pTR.x) / 2} y={yTop - 12} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight="bold">
                上底 = {b1}
              </text>
            )}

            {/* 旋转复制出的第二个图形 */}
            {prog > 0.02 && (
              <g transform={`rotate(${angleDeg}, ${midX}, ${midY})`} opacity={0.78}>
                <polygon points={ptsStr} fill="#FDE68A" stroke="#D97706" strokeWidth={2.5} strokeDasharray="5 3" />
              </g>
            )}

            <circle cx={midX} cy={midY} r={5} fill="#D97706" />
            <text x={360} y={398} textAnchor="middle" fill="#0F172A" fontSize={16.5} fontWeight="bold">
              {prog > 0.95
                ? `✨ 拼成了大平行四边形（总底 = ${b1 + b2}，面积 = ${(b1 + b2) * h}）→ 原图形占它的一半 = ${((b1 + b2) * h) / 2}！`
                : '👉 拖动「复制旋转拼合」滑块到 1，亲手推导出为什么要“除以 2”！'}
            </text>
          </g>
        );
      }

      case 'circle-unroll-slice': {
        const r = params.r ?? 2;
        const slices = Math.max(4, Math.round((params.slices ?? 16) / 2) * 2);
        const scale = 34;
        const rPx = r * scale;
        const half = slices / 2;
        const rectW = Math.PI * rPx;
        const sliceW = rectW / half;

        return (
          <g>
            {/* 左侧原圆切分图 */}
            <g transform="translate(185, 220)">
              {Array.from({ length: slices }, (_, i) => {
                const a1 = (i / slices) * Math.PI * 2;
                const a2 = ((i + 1) / slices) * Math.PI * 2;
                const x1 = rPx * Math.cos(a1);
                const y1 = rPx * Math.sin(a1);
                const x2 = rPx * Math.cos(a2);
                const y2 = rPx * Math.sin(a2);
                return (
                  <path
                    key={i}
                    d={`M 0 0 L ${x1} ${y1} A ${rPx} ${rPx} 0 0 1 ${x2} ${y2} Z`}
                    fill={i < half ? '#38BDF8' : '#FBBF24'}
                    stroke="#FFF"
                    strokeWidth={1.2}
                  />
                );
              })}
              <text x={0} y={rPx + 32} textAnchor="middle" fill="#334155" fontSize={14} fontWeight="bold">
                切成 {slices} 等份扇形
              </text>
            </g>

            {/* 右侧上下交错咬合拼成近似长方形 */}
            <g transform={`translate(355, ${220 - rPx / 2})`}>
              {Array.from({ length: half }, (_, i) => {
                const xLeft = i * sliceW;
                return (
                  <g key={i}>
                    {/* 上排倒插蓝扇形 */}
                    <polygon
                      points={`${xLeft},0 ${xLeft + sliceW},0 ${xLeft + sliceW / 2},${rPx}`}
                      fill="#38BDF8"
                      stroke="#0284C7"
                      strokeWidth={1}
                    />
                    {/* 下排正插黄扇形 */}
                    <polygon
                      points={`${xLeft + sliceW / 2},${rPx} ${xLeft + sliceW * 1.5},${rPx} ${xLeft + sliceW},0`}
                      fill="#FBBF24"
                      stroke="#D97706"
                      strokeWidth={1}
                    />
                  </g>
                );
              })}
              <text x={rectW / 2} y={rPx + 32} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight="bold">
                近似长方形的长 = 周长一半 πr ≈ {(Math.PI * r).toFixed(2)}
              </text>
              <text x={-12} y={rPx / 2 + 5} textAnchor="end" fill="#E11D48" fontSize={15} fontWeight="bold">
                宽 = r ({r})
              </text>
            </g>
          </g>
        );
      }

      case 'cylinder-cone-water': {
        const r = params.r ?? 3;
        const h = params.h ?? 5;
        const pours = Math.round(params.pours ?? 1); // 0..3
        const rw = r * 22;
        const hh = h * 36;
        const coneX = 210;
        const cylX = 485;
        const baseY = 335;
        const waterH = (pours / 3) * hh;

        return (
          <g>
            {/* 左侧等底等高圆锥杯 */}
            <g>
              <polygon
                points={`${coneX - rw},${baseY - hh} ${coneX + rw},${baseY - hh} ${coneX},${baseY}`}
                fill="#BAE6FD"
                fillOpacity={0.5}
                stroke="#0284C7"
                strokeWidth={2.5}
              />
              <ellipse cx={coneX} cy={baseY - hh} rx={rw} ry={14} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
              <text x={coneX} y={baseY + 34} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight="bold">
                等底等高圆锥量杯 (1 份)
              </text>
            </g>

            {/* 右侧等底等高圆柱玻璃缸 */}
            <g>
              {/* 水位填充 */}
              {pours > 0 && (
                <g>
                  <rect
                    x={cylX - rw}
                    y={baseY - waterH}
                    width={rw * 2}
                    height={waterH}
                    fill="#38BDF8"
                    fillOpacity={0.65}
                  />
                  <ellipse cx={cylX} cy={baseY - waterH} rx={rw} ry={14} fill="#0284C7" fillOpacity={0.55} />
                </g>
              )}
              <rect
                x={cylX - rw}
                y={baseY - hh}
                width={rw * 2}
                height={hh}
                fill="none"
                stroke="#334155"
                strokeWidth={2.5}
              />
              <ellipse cx={cylX} cy={baseY - hh} rx={rw} ry={14} fill="none" stroke="#334155" strokeWidth={2.5} />
              <ellipse cx={cylX} cy={baseY} rx={rw} ry={14} fill="#38BDF8" fillOpacity={pours > 0 ? 0.65 : 0.1} stroke="#334155" strokeWidth={2.5} />

              {/* 1/3 与 2/3 刻度线 */}
              {[1, 2, 3].map((step) => (
                <g key={step}>
                  <line
                    x1={cylX + rw - 10}
                    y1={baseY - (step / 3) * hh}
                    x2={cylX + rw + 8}
                    y2={baseY - (step / 3) * hh}
                    stroke="#E11D48"
                    strokeWidth={2}
                  />
                  <text
                    x={cylX + rw + 14}
                    y={baseY - (step / 3) * hh + 4}
                    fill="#E11D48"
                    fontSize={13}
                    fontWeight="bold"
                  >
                    {step}/3
                  </text>
                </g>
              ))}
              <text x={cylX} y={baseY + 34} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight="bold">
                等底等高圆柱缸（当前已倒 {pours} 杯）
              </text>
            </g>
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
        <svg viewBox="0 0 720 450" className="w-full h-auto block">
          {renderSvg()}
        </svg>
      </div>
    </div>
  );
};
