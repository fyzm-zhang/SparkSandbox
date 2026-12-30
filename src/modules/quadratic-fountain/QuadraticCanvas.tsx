import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Rocket, Trees, Grid3X3, Hand } from 'lucide-react';
import type { TopicCanvasProps } from '../../types/sandbox';
import { soundEngine } from '../../utils/sound';

// 数学逻辑坐标系范围：x ∈ [-5, 5], y ∈ [-3.5, 6.5]
const X_MIN = -5;
const X_MAX = 5;
const Y_MIN = -3.5;
const Y_MAX = 6.5;

// SVG 视口像素尺寸（矢量无限缩放）
const SVG_W = 720;
const SVG_H = 520;
const PAD = { left: 48, right: 32, top: 32, bottom: 42 };
const PLOT_W = SVG_W - PAD.left - PAD.right;
const PLOT_H = SVG_H - PAD.top - PAD.bottom;

function mathToSvg(x: number, y: number): { sx: number; sy: number } {
  const sx = PAD.left + ((x - X_MIN) / (X_MAX - X_MIN)) * PLOT_W;
  const sy = PAD.top + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * PLOT_H;
  return { sx, sy };
}

function svgToMath(sx: number, sy: number): { x: number; y: number } {
  const x = X_MIN + ((sx - PAD.left) / PLOT_W) * (X_MAX - X_MIN);
  const y = Y_MAX - ((sy - PAD.top) / PLOT_H) * (Y_MAX - Y_MIN);
  return { x, y };
}

function formatVertexFormula(a: number, h: number, k: number): string {
  if (Math.abs(a) < 0.001) {
    return `y = ${k.toFixed(1)}`;
  }
  const aStr =
    Math.abs(a - 1) < 0.001
      ? ''
      : Math.abs(a + 1) < 0.001
        ? '-'
        : a.toFixed(1);

  let xPart = 'x²';
  if (Math.abs(h) >= 0.001) {
    const sign = h > 0 ? '-' : '+';
    xPart = `(x ${sign} ${Math.abs(h).toFixed(1)})²`;
  }

  let kPart = '';
  if (Math.abs(k) >= 0.001) {
    const sign = k > 0 ? '+' : '-';
    kPart = ` ${sign} ${Math.abs(k).toFixed(1)}`;
  }

  return `y = ${aStr}${xPart}${kPart}`;
}

function formatGeneralFormula(a: number, h: number, k: number): string {
  // y = a(x - h)^2 + k = a x^2 - 2ah x + (a h^2 + k)
  const b = -2 * a * h;
  const c = a * h * h + k;
  if (Math.abs(a) < 0.001) {
    return `y = 0x² + 0x + ${c.toFixed(1)}`;
  }
  const aPart = `${a.toFixed(1)}x²`;
  const bPart =
    Math.abs(b) < 0.01
      ? ''
      : ` ${b > 0 ? '+' : '-'} ${Math.abs(b).toFixed(1)}x`;
  const cPart =
    Math.abs(c) < 0.01
      ? ''
      : ` ${c > 0 ? '+' : '-'} ${Math.abs(c).toFixed(1)}`;
  return `y = ${aPart}${bPart}${cPart}`;
}

export const QuadraticCanvas: React.FC<TopicCanvasProps> = ({
  params,
  onParamChange,
  activeQuest,
  isQuestSolved,
  lastChangedKey,
  presetNote,
}) => {
  const a = params.a ?? 0.8;
  const h = params.h ?? 0;
  const k = params.k ?? -1.5;

  const [sceneSkin, setSceneSkin] = useState<'garden' | 'pure'>('garden');
  const [formulaMode, setFormulaMode] = useState<'vertex' | 'general'>('vertex');
  const [isDraggingVertex, setIsDraggingVertex] = useState(false);

  // 飞行能量球物理模拟状态
  const [ballX, setBallX] = useState<number | null>(null);
  const [ballFeedback, setBallFeedback] = useState<string | null>(null);
  const animRef = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const evalY = useCallback(
    (xVal: number) => a * Math.pow(xVal - h, 2) + k,
    [a, h, k]
  );

  // 发射小球沿着当前抛物线飞行
  const launchBall = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    soundEngine.playLaunchPop();
    setBallFeedback(null);

    const startX = -3.5;
    const endX = 4.6;
    const durationMs = 1500;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const curX = startX + (endX - startX) * progress;
      const curY = a * Math.pow(curX - h, 2) + k;

      // 第 3 关：检测是否撞上 x = 1 处高 2.5 米的红墙
      if (
        activeQuest?.id === 'quest-3-over-wall' &&
        curX >= 0.92 &&
        curX <= 1.08 &&
        curY <= 2.55
      ) {
        setBallX(1.0);
        setBallFeedback('💥 哎呀，在 x=1 处撞上矮墙啦！试着把拱桥抬高一点～');
        return;
      }

      setBallX(curX);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setTimeout(() => setBallX(null), 500);
      }
    };

    animRef.current = requestAnimationFrame(step);
  }, [a, h, k, activeQuest]);

  // 通关瞬间自动发射庆祝小球
  const prevSolvedRef = useRef(false);
  useEffect(() => {
    if (isQuestSolved && !prevSolvedRef.current) {
      launchBall();
    }
    prevSolvedRef.current = isQuestSolved;
  }, [isQuestSolved, launchBall]);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  // 画布内手势/鼠标直接拖拽抛物线顶点 (h, k)
  const updateVertexFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = SVG_W / rect.width;
    const scaleY = SVG_H / rect.height;
    const sx = (clientX - rect.left) * scaleX;
    const sy = (clientY - rect.top) * scaleY;
    const { x, y } = svgToMath(sx, sy);

    // 按 0.5 步长吸附网格，让初中生特别容易对准整数/半整数坐标！
    const snappedH = Math.max(-4, Math.min(4, Math.round(x * 2) / 2));
    const snappedK = Math.max(-3, Math.min(5, Math.round(y * 2) / 2));
    onParamChange('h', snappedH);
    onParamChange('k', snappedK);
  };

  const handlePointerDownVertex = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    setIsDraggingVertex(true);
  };

  const handlePointerMoveSvg = (e: React.PointerEvent) => {
    if (!isDraggingVertex) return;
    updateVertexFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUpSvg = () => {
    if (isDraggingVertex) {
      setIsDraggingVertex(false);
    }
  };

  // 生成平滑的抛物线 SVG 路径
  const buildParabolaPath = () => {
    const samples = 140;
    const cmds: string[] = [];
    let penDown = false;

    for (let i = 0; i <= samples; i++) {
      const xVal = X_MIN + ((X_MAX - X_MIN) * i) / samples;
      const yVal = evalY(xVal);
      if (yVal >= Y_MIN - 1.2 && yVal <= Y_MAX + 1.2) {
        const { sx, sy } = mathToSvg(xVal, yVal);
        cmds.push(`${penDown ? 'L' : 'M'} ${sx.toFixed(2)} ${sy.toFixed(2)}`);
        penDown = true;
      } else {
        penDown = false;
      }
    }
    return cmds.join(' ');
  };

  // 动态生成顶部实时“观察小发现”大白话提示
  const getLiveObservationBanner = (): string => {
    if (ballFeedback) return ballFeedback;
    if (presetNote) return presetNote;
    if (Math.abs(a) < 0.05) {
      return '✨ 惊喜彩蛋：当 a = 0 时平方项消失，弯弯的抛物线退化成一条水平直线 y = k 啦！';
    }
    if (lastChangedKey === 'a') {
      return a > 0
        ? `观察 a = +${a.toFixed(1)}：a 是正数，曲线开口朝上像微笑；|a| 越大开口收得越紧！`
        : `观察 a = ${a.toFixed(1)}：a 是负数，曲线开口朝下像彩虹拱桥；|a| 越大喷泉越陡！`;
    }
    if (lastChangedKey === 'h') {
      return `观察左右平移 h = ${h > 0 ? '+' : ''}${h.toFixed(1)}：整条抛物线和对称轴 x = ${h} 一起左右平移，形状胖瘦完全不变！`;
    }
    if (lastChangedKey === 'k') {
      return `观察上下高度 k = ${k > 0 ? '+' : ''}${k.toFixed(1)}：顶点高度稳稳停在 y = ${k}，就像坐电梯上下升降！`;
    }
    return '💡 试试直接按住画布上的圆球拖动最高点，或者滑动右侧滑块，看看曲线怎么变化！';
  };

  const originSvg = mathToSvg(0, 0);
  const vertexSvg = mathToSvg(h, k);
  const symTop = mathToSvg(h, Y_MAX);
  const symBottom = mathToSvg(h, Y_MIN);

  const xTicks = [-4, -3, -2, -1, 1, 2, 3, 4];
  const yTicks = [-3, -2, -1, 1, 2, 3, 4, 5, 6];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      {/* 画布顶部工具与动态公式栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* 当前实时函数解析式徽章（可一键切换顶点式 / 一般式） */}
        <button
          type="button"
          onClick={() => setFormulaMode((m) => (m === 'vertex' ? 'general' : 'vertex'))}
          className="min-h-[42px] px-3.5 py-1.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white flex items-center gap-2.5 transition cursor-pointer shadow-xs"
          title="点击切换【顶点式】与【一般式】对照观察"
        >
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-sky-500/25 text-sky-300 font-semibold">
            {formulaMode === 'vertex' ? '顶点式（点我切一般式）' : '一般式（点我切顶点式）'}
          </span>
          <span className="font-mono font-bold text-sm sm:text-base tracking-wide text-amber-300">
            {formulaMode === 'vertex'
              ? formatVertexFormula(a, h, k)
              : formatGeneralFormula(a, h, k)}
          </span>
        </button>

        {/* 右侧：视图皮肤切换 + 发射小球物理验证 */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSceneSkin((s) => (s === 'garden' ? 'pure' : 'garden'))}
            className="min-h-[42px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            title="切换花园情境视图或纯净数学坐标纸"
          >
            {sceneSkin === 'garden' ? (
              <>
                <Grid3X3 className="w-4 h-4 text-slate-500" />
                <span className="hidden sm:inline">纯净坐标纸</span>
              </>
            ) : (
              <>
                <Trees className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">花园情境</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={launchBall}
            className="min-h-[42px] px-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 active:scale-96 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Rocket className="w-4 h-4" />
            发射能量球
          </button>
        </div>
      </div>

      {/* 实时动态规律提示气泡 */}
      <div className="px-3.5 py-2 rounded-2xl bg-[#F6F5F0] border border-slate-200/70 text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-2">
        <Hand className="w-4 h-4 text-amber-600 shrink-0" />
        <span className="leading-snug">{getLiveObservationBanner()}</span>
      </div>

      {/* 核心交互式矢量 SVG 可视化画布 */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 select-none">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full h-auto block touch-none"
          onPointerMove={handlePointerMoveSvg}
          onPointerUp={handlePointerUpSvg}
          onPointerCancel={handlePointerUpSvg}
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF8FF" />
              <stop offset="100%" stopColor="#F9FBF7" />
            </linearGradient>
            <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6F5EA" />
              <stop offset="100%" stopColor="#F3F7F0" />
            </linearGradient>
            <clipPath id="plotClip">
              <rect x={PAD.left} y={PAD.top} width={PLOT_W} height={PLOT_H} rx={8} />
            </clipPath>
          </defs>

          {/* 背景层：柔和护眼花园天空与地面草坪 vs 纯净教辅米白底 */}
          {sceneSkin === 'garden' ? (
            <>
              <rect x={0} y={0} width={SVG_W} height={originSvg.sy} fill="url(#skyGrad)" />
              <rect
                x={0}
                y={originSvg.sy}
                width={SVG_W}
                height={SVG_H - originSvg.sy}
                fill="url(#grassGrad)"
              />
            </>
          ) : (
            <rect x={0} y={0} width={SVG_W} height={SVG_H} fill="#FCFBF8" />
          )}

          {/* 细柔和坐标网格线 */}
          <g stroke="#CBD5E1" strokeOpacity={0.45} strokeWidth={1}>
            {Array.from({ length: X_MAX - X_MIN + 1 }, (_, idx) => X_MIN + idx).map((gx) => {
              const { sx } = mathToSvg(gx, 0);
              return <line key={`gx-${gx}`} x1={sx} y1={PAD.top} x2={sx} y2={SVG_H - PAD.bottom} />;
            })}
            {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((gy) => {
              const { sy } = mathToSvg(0, gy);
              return <line key={`gy-${gy}`} x1={PAD.left} y1={sy} x2={SVG_W - PAD.right} y2={sy} />;
            })}
          </g>

          {/* 中国初中教材标准平面直角坐标系：x 轴、y 轴、实心箭头与斜体 O, x, y */}
          <g stroke="#334155" strokeWidth={2}>
            {/* x 轴 */}
            <line
              x1={PAD.left}
              y1={originSvg.sy}
              x2={SVG_W - PAD.right + 6}
              y2={originSvg.sy}
            />
            {/* y 轴 */}
            <line
              x1={originSvg.sx}
              y1={SVG_H - PAD.bottom}
              x2={originSvg.sx}
              y2={PAD.top - 6}
            />
          </g>
          {/* x 轴与 y 轴实心尖箭头 */}
          <polygon
            points={`${SVG_W - PAD.right + 12},${originSvg.sy} ${SVG_W - PAD.right},${originSvg.sy - 5} ${SVG_W - PAD.right},${originSvg.sy + 5}`}
            fill="#334155"
          />
          <polygon
            points={`${originSvg.sx},${PAD.top - 12} ${originSvg.sx - 5},${PAD.top} ${originSvg.sx + 5},${PAD.top}`}
            fill="#334155"
          />

          {/* 坐标刻度与数字 + O, x, y 标准标注 */}
          <g fill="#475569" fontSize={13} fontFamily="ui-monospace, SFMono-Regular, monospace">
            {xTicks.map((tx) => {
              const { sx } = mathToSvg(tx, 0);
              return (
                <g key={`xt-${tx}`}>
                  <line
                    x1={sx}
                    y1={originSvg.sy - 4}
                    x2={sx}
                    y2={originSvg.sy + 4}
                    stroke="#334155"
                    strokeWidth={1.6}
                  />
                  <text x={sx} y={originSvg.sy + 19} textAnchor="middle">
                    {tx}
                  </text>
                </g>
              );
            })}
            {yTicks.map((ty) => {
              const { sy } = mathToSvg(0, ty);
              return (
                <g key={`yt-${ty}`}>
                  <line
                    x1={originSvg.sx - 4}
                    y1={sy}
                    x2={originSvg.sx + 4}
                    y2={sy}
                    stroke="#334155"
                    strokeWidth={1.6}
                  />
                  <text x={originSvg.sx - 10} y={sy + 4} textAnchor="end">
                    {ty}
                  </text>
                </g>
              );
            })}
          </g>
          <text
            x={originSvg.sx - 14}
            y={originSvg.sy + 18}
            fill="#1E293B"
            fontSize={16}
            fontStyle="italic"
            fontFamily="Georgia, serif"
            fontWeight="bold"
          >
            O
          </text>
          <text
            x={SVG_W - PAD.right + 16}
            y={originSvg.sy + 5}
            fill="#1E293B"
            fontSize={17}
            fontStyle="italic"
            fontFamily="Georgia, serif"
            fontWeight="bold"
          >
            x
          </text>
          <text
            x={originSvg.sx + 10}
            y={PAD.top - 4}
            fill="#1E293B"
            fontSize={17}
            fontStyle="italic"
            fontFamily="Georgia, serif"
            fontWeight="bold"
          >
            y
          </text>

          {/* 闯关道具层（根据当前选中的关卡渲染星星、云朵框、向日葵花盆、矮墙与靶心） */}
          {activeQuest?.id === 'quest-1-arch-star' && (() => {
            const starPos = mathToSvg(0, 4);
            return (
              <g transform={`translate(${starPos.sx}, ${starPos.sy})`}>
                <circle
                  r={22}
                  fill={isQuestSolved ? '#FEF08A' : '#FEF9C3'}
                  stroke="#F59E0B"
                  strokeWidth={2}
                  strokeDasharray={isQuestSolved ? undefined : '4 3'}
                />
                <text x={0} y={7} textAnchor="middle" fontSize={22}>
                  ⭐
                </text>
                <text
                  x={28}
                  y={16}
                  fill="#B45309"
                  fontSize={12}
                  fontWeight="bold"
                >
                  目标星星 (0, 4)
                </text>
              </g>
            );
          })()}

          {activeQuest?.id === 'quest-2-water-flower' && (() => {
            const cloudPos = mathToSvg(1, 4);
            const flowerPos = mathToSvg(3, 0);
            return (
              <g>
                {/* (1, 4) 最高点云朵瞄准环 */}
                <g transform={`translate(${cloudPos.sx}, ${cloudPos.sy})`}>
                  <circle
                    r={18}
                    fill="#E0F2FE"
                    fillOpacity={0.75}
                    stroke="#0284C7"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                  />
                  <text
                    x={0}
                    y={-24}
                    textAnchor="middle"
                    fill="#0369A1"
                    fontSize={12}
                    fontWeight="bold"
                  >
                    ☁️ 最高点对准 (1, 4)
                  </text>
                </g>
                {/* (3, 0) 向日葵花盆 */}
                <g transform={`translate(${flowerPos.sx}, ${flowerPos.sy})`}>
                  <circle
                    r={22}
                    fill={isQuestSolved ? '#DCFCE7' : '#FEF3C7'}
                    stroke={isQuestSolved ? '#16A34A' : '#D97706'}
                    strokeWidth={2.2}
                  />
                  <text x={0} y={8} textAnchor="middle" fontSize={22}>
                    🌻
                  </text>
                  <text
                    x={0}
                    y={36}
                    textAnchor="middle"
                    fill="#92400E"
                    fontSize={12}
                    fontWeight="bold"
                  >
                    向日葵 (3, 0)
                  </text>
                </g>
              </g>
            );
          })()}

          {activeQuest?.id === 'quest-3-over-wall' && (() => {
            const wallBase = mathToSvg(1, 0);
            const wallTop = mathToSvg(1, 2.5);
            const targetPos = mathToSvg(4, 1);
            return (
              <g>
                {/* x = 1 处高 2.5 米的红色障碍墙 */}
                <rect
                  x={wallTop.sx - 7}
                  y={wallTop.sy}
                  width={14}
                  height={wallBase.sy - wallTop.sy}
                  rx={4}
                  fill="#FB7185"
                  stroke="#E11D48"
                  strokeWidth={2}
                />
                <text
                  x={wallTop.sx}
                  y={wallTop.sy - 10}
                  textAnchor="middle"
                  fill="#BE123C"
                  fontSize={12}
                  fontWeight="bold"
                >
                  🧱 矮墙 (x=1, 高2.5)
                </text>
                {/* (4, 1) 终点靶心 */}
                <g transform={`translate(${targetPos.sx}, ${targetPos.sy})`}>
                  <circle
                    r={21}
                    fill={isQuestSolved ? '#DCFCE7' : '#FFE4E6'}
                    stroke={isQuestSolved ? '#16A34A' : '#E11D48'}
                    strokeWidth={2.2}
                  />
                  <text x={0} y={7} textAnchor="middle" fontSize={21}>
                    🎯
                  </text>
                  <text
                    x={0}
                    y={35}
                    textAnchor="middle"
                    fill="#9F1239"
                    fontSize={12}
                    fontWeight="bold"
                  >
                    靶心 (4, 1)
                  </text>
                </g>
              </g>
            );
          })()}

          {/* 对称轴 x = h 琥珀色虚线（与滑块 h 同色编码） */}
          <g clipPath="url(#plotClip)">
            <line
              x1={vertexSvg.sx}
              y1={symTop.sy}
              x2={vertexSvg.sx}
              y2={symBottom.sy}
              stroke="#D97706"
              strokeWidth={2}
              strokeDasharray="6 5"
              opacity={0.85}
            />
            {/* 顶点高度 y = k 翡翠绿水平辅助虚线（与滑块 k 同色编码） */}
            <line
              x1={originSvg.sx}
              y1={vertexSvg.sy}
              x2={vertexSvg.sx}
              y2={vertexSvg.sy}
              stroke="#059669"
              strokeWidth={2}
              strokeDasharray="4 4"
              opacity={0.75}
            />

            {/* 二次函数主曲线（与滑块 a 同色编码，通关时泛起翡翠光晕） */}
            {isQuestSolved && (
              <path
                d={buildParabolaPath()}
                fill="none"
                stroke="#34D399"
                strokeWidth={11}
                strokeLinecap="round"
                opacity={0.35}
              />
            )}
            <path
              d={buildParabolaPath()}
              fill="none"
              stroke="#0284C7"
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 沿抛物线飞行的物理能量球 */}
            {ballX !== null && (() => {
              const by = evalY(ballX);
              const bPos = mathToSvg(ballX, by);
              return (
                <g transform={`translate(${bPos.sx}, ${bPos.sy})`}>
                  <circle r={15} fill="#38BDF8" opacity={0.35} />
                  <circle r={9} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2.5} />
                </g>
              );
            })()}
          </g>

          {/* 对称轴文字标签 */}
          <g transform={`translate(${Math.min(SVG_W - 95, Math.max(65, vertexSvg.sx))}, ${PAD.top + 18})`}>
            <rect x={-46} y={-13} width={92} height={22} rx={6} fill="#FEF3C7" stroke="#F59E0B" />
            <text x={0} y={2} textAnchor="middle" fill="#B45309" fontSize={11.5} fontWeight="bold">
              对称轴 x = {h}
            </text>
          </g>

          {/* 可直接用手指/鼠标按住拖拽的抛物线顶点圆球 (h, k) */}
          <g
            transform={`translate(${vertexSvg.sx}, ${vertexSvg.sy})`}
            onPointerDown={handlePointerDownVertex}
            className="cursor-grab active:cursor-grabbing"
          >
            {/* 48px 隐形超大触控热区，专为平板手指优化 */}
            <circle r={26} fill="transparent" />
            <circle
              r={isDraggingVertex ? 16 : 12}
              fill="#059669"
              fillOpacity={0.2}
            />
            <circle
              r={isDraggingVertex ? 10 : 8}
              fill="#10B981"
              stroke="#FFFFFF"
              strokeWidth={3}
            />
            {/* 顶点实时坐标气泡 */}
            <g transform={`translate(0, ${a >= 0 ? 28 : -20})`}>
              <rect
                x={-58}
                y={-13}
                width={116}
                height={24}
                rx={8}
                fill="#0F172A"
                fillOpacity={0.88}
              />
              <text
                x={0}
                y={3}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize={11.5}
                fontWeight="bold"
              >
                {Math.abs(a) < 0.05 ? '直线高度' : a < 0 ? '最高点' : '最低点'} ({h}, {k})
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};
