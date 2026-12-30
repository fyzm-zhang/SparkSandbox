import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type BalanceMotionVariant = 'equation-balance' | 'tree-planting' | 'train-encounter';

interface BalanceMotionCanvasProps extends TopicCanvasProps {
  variant: BalanceMotionVariant;
}

export function createBalanceMotionCanvas(variant: BalanceMotionVariant): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <BalanceMotionCanvas {...props} variant={variant} />
  );
  Comp.displayName = `BalanceMotionCanvas(${variant})`;
  return Comp;
}

export const BalanceMotionCanvas: React.FC<BalanceMotionCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'equation-balance': {
        // 设定天平原题为 2x + 4 = 14 (每个神秘礼盒真实重 x=5g)
        const takeLeft = Math.round(params.takeLeft ?? 0);
        const takeRight = Math.round(params.takeRight ?? 0);
        const divBoth = Math.max(1, Math.round(params.divBoth ?? 1));
        const leftBoxes = 2 / divBoth;
        const leftW = (4 - takeLeft) / divBoth;
        const rightW = (14 - takeRight) / divBoth;
        const realLeftTotal = (2 * 5 + 4 - takeLeft) / divBoth;
        const balanced = Math.abs(realLeftTotal - rightW) < 0.01;
        return `左盘：${leftBoxes}个礼盒x + ${leftW}g  ${balanced ? '=' : realLeftTotal > rightW ? '>' : '<'}  右盘：${rightW}g ${balanced ? '（✅ 天平水平平衡！）' : '（⚠️ 两边操作不一致，天平歪啦！）'}`;
      }
      case 'tree-planting': {
        const len = Math.round(params.roadLen ?? 20);
        const gap = Math.max(2, Math.round(params.gap ?? 5));
        const mode = Math.round(params.mode ?? 1); // 1:两端栽, 0:一端栽/环形, -1:两端不栽
        const segs = Math.floor(len / gap);
        const trees = segs + mode;
        const modeText = mode === 1 ? '两端都栽（棵数=段数+1）' : mode === 0 ? '只栽一端（棵数=段数）' : '两端有楼不栽（棵数=段数-1）';
        return `路长 ${len}m ÷ 间距 ${gap}m = ${segs} 段 ｜ ${modeText} → 共栽 ${trees} 棵树`;
      }
      case 'train-encounter': {
        const bridge = Math.round(params.bridgeLen ?? 300);
        const train = Math.round(params.trainLen ?? 100);
        const speed = Math.round(params.speed ?? 20);
        const t = params.time ?? 0;
        const dist = Math.min(bridge + train + 60, speed * t);
        return `桥长 ${bridge}m + 车身 ${train}m = 完全过桥总路程 ${bridge + train}m ｜ 时间 t=${t}s，车头已走 ${dist.toFixed(0)}m`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'equation-balance':
        return '💡 方程就像天平：左边拿走几克砝码，右边也必须拿走同样几克，天平才不会歪——这就是课本“移项变号”的真正原因！';
      case 'tree-planting':
        return '💡 别死背加1还是减1！先用总长除以间距算出“有几段间隔”，再看头尾两个端点到底插不插树苗，一眼就数清！';
      case 'train-encounter':
        return '💡 拖动时间 t 慢动作观察：从“车头刚上桥”到“车尾刚离桥”，车头不仅走完了整座桥，还多走了一个自己的车身长！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'equation-balance': {
        const takeLeft = Math.round(params.takeLeft ?? 0);
        const takeRight = Math.round(params.takeRight ?? 0);
        const divBoth = Math.max(1, Math.round(params.divBoth ?? 1));
        const realLeft = (2 * 5 + 4 - takeLeft) / divBoth;
        const realRight = (14 - takeRight) / divBoth;
        const tiltDeg = Math.max(-16, Math.min(16, (realRight - realLeft) * 2.5));
        const leftRemG = Math.max(0, 4 - takeLeft) / divBoth;
        const rightRemG = Math.max(0, 14 - takeRight) / divBoth;
        const boxCount = 2 / divBoth;

        return (
          <g>
            {/* 天平底座 */}
            <polygon points="330,385 390,385 360,245" fill="#475569" />
            <rect x={280} y={385} width={160} height={14} rx={6} fill="#1E293B" />

            {/* 可倾斜横梁与双托盘 */}
            <g transform={`rotate(${tiltDeg}, 360, 245)`}>
              <line x1={150} y1={245} x2={570} y2={245} stroke="#0F172A" strokeWidth={8} strokeLinecap="round" />
              {/* 左托盘 */}
              <rect x={85} y={230} width={135} height={12} rx={5} fill="#0284C7" />
              {Array.from({ length: Math.round(boxCount) }, (_, i) => (
                <g key={i} transform={`translate(${98 + i * 56}, 174)`}>
                  <rect width={48} height={54} rx={10} fill="#0284C7" stroke="#FFF" strokeWidth={2} />
                  <text x={24} y={34} textAnchor="middle" fill="#FFF" fontSize={22} fontWeight="bold" fontStyle="italic">
                    x
                  </text>
                </g>
              ))}
              {leftRemG > 0 && (
                <g transform="translate(155, 192)">
                  <rect width={48} height={38} rx={6} fill="#F59E0B" />
                  <text x={24} y={24} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight="bold">
                    {leftRemG}g
                  </text>
                </g>
              )}

              {/* 右托盘 */}
              <rect x={500} y={230} width={135} height={12} rx={5} fill="#059669" />
              <g transform="translate(530, 174)">
                <rect width={76} height={54} rx={10} fill="#10B981" stroke="#FFF" strokeWidth={2} />
                <text x={38} y={34} textAnchor="middle" fill="#FFF" fontSize={20} fontWeight="bold">
                  {rightRemG}g
                </text>
              </g>
            </g>

            <text x={360} y={76} textAnchor="middle" fill="#0F172A" fontSize={19} fontWeight="bold">
              原方程：2x + 4 = 14 {Math.abs(tiltDeg) < 0.1 && boxCount === 1 && leftRemG === 0 ? `→ 🎉 成功解出 x = ${rightRemG}！` : ''}
            </text>
          </g>
        );
      }

      case 'tree-planting': {
        const len = Math.round(params.roadLen ?? 20);
        const gap = Math.max(2, Math.round(params.gap ?? 5));
        const mode = Math.round(params.mode ?? 1);
        const segs = Math.floor(len / gap);
        const xStart = 85;
        const xEnd = 635;
        const roadW = xEnd - xStart;

        const treePositions: number[] = [];
        for (let i = 0; i <= segs; i++) {
          if (i === 0 && mode === -1) continue;
          if (i === segs && (mode === 0 || mode === -1)) continue;
          treePositions.push(i);
        }

        return (
          <g>
            {/* 小路地面 */}
            <rect x={xStart - 20} y={270} width={roadW + 40} height={24} rx={8} fill="#E2E8F0" />
            <line x1={xStart} y1={270} x2={xEnd} y2={270} stroke="#475569" strokeWidth={3} />

            {/* 两端不栽时画出两端的大楼障碍 */}
            {mode === -1 && (
              <>
                <rect x={xStart - 28} y={190} width={36} height={80} rx={4} fill="#94A3B8" />
                <text x={xStart - 10} y={235} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight="bold">楼</text>
                <rect x={xEnd - 8} y={190} width={36} height={80} rx={4} fill="#94A3B8" />
                <text x={xEnd + 10} y={235} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight="bold">楼</text>
              </>
            )}
            {mode === 0 && (
              <>
                <rect x={xEnd - 8} y={190} width={36} height={80} rx={4} fill="#94A3B8" />
                <text x={xEnd + 10} y={235} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight="bold">墙</text>
              </>
            )}

            {/* 间隔段数弧线标注 */}
            {Array.from({ length: segs }, (_, i) => {
              const x1 = xStart + (i / segs) * roadW;
              const x2 = xStart + ((i + 1) / segs) * roadW;
              const xm = (x1 + x2) / 2;
              return (
                <g key={`seg-${i}`}>
                  <line x1={x1} y1={264} x2={x1} y2={278} stroke="#0F172A" strokeWidth={2} />
                  <path d={`M ${x1 + 4} 312 Q ${xm} 335 ${x2 - 4} 312`} fill="none" stroke="#0284C7" strokeWidth={2} />
                  <text x={xm} y={342} textAnchor="middle" fill="#0284C7" fontSize={12} fontWeight="bold">
                    第{i + 1}段({gap}m)
                  </text>
                </g>
              );
            })}
            <line x1={xEnd} y1={264} x2={xEnd} y2={278} stroke="#0F172A" strokeWidth={2} />

            {/* 种上的小树苗 */}
            {treePositions.map((idx) => {
              const tx = xStart + (idx / segs) * roadW;
              return (
                <g key={`tree-${idx}`} transform={`translate(${tx}, 270)`}>
                  <rect x={-4} y={-32} width={8} height={32} fill="#92400E" />
                  <circle cx={0} cy={-48} r={22} fill="#10B981" stroke="#059669" strokeWidth={2} />
                </g>
              );
            })}

            <text x={360} y={92} textAnchor="middle" fill="#0F172A" fontSize={20} fontWeight="bold">
              共分成 {segs} 段间隔，实际种了 {treePositions.length} 棵小树！
            </text>
          </g>
        );
      }

      case 'train-encounter': {
        const bridge = Math.round(params.bridgeLen ?? 300);
        const train = Math.round(params.trainLen ?? 100);
        const speed = Math.round(params.speed ?? 20);
        const t = params.time ?? 0;

        // 映射：桥起点在 x=210，比例 1m = 0.85px
        const scale = 0.85;
        const bridgeX = 210;
        const bridgePx = bridge * scale;
        const trainPx = train * scale;
        const headX = bridgeX + Math.min(bridge + train + 40, speed * t) * scale;
        const tailX = headX - trainPx;

        return (
          <g>
            {/* 铁轨与大桥 */}
            <line x1={30} y1={230} x2={690} y2={230} stroke="#475569" strokeWidth={4} />
            <rect x={bridgeX} y={230} width={bridgePx} height={28} fill="#BAE6FD" stroke="#0284C7" strokeWidth={2.5} />
            <text x={bridgeX + bridgePx / 2} y={250} textAnchor="middle" fill="#0369A1" fontSize={13} fontWeight="bold">
              大桥长 {bridge} 米
            </text>

            {/* 高铁列车 */}
            <g>
              <rect
                x={tailX}
                y={192}
                width={trainPx}
                height={36}
                rx={10}
                fill="#E11D48"
                stroke="#FFF"
                strokeWidth={2}
              />
              <text x={tailX + trainPx / 2} y={215} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight="bold">
                车身 {train}m
              </text>
              {/* 车头标记旗 */}
              <circle cx={headX} cy={192} r={6} fill="#FACC15" stroke="#0F172A" strokeWidth={2} />
            </g>

            {/* 车头累计行驶轨迹度量条 */}
            {headX > bridgeX && (
              <g>
                <line x1={bridgeX} y1={140} x2={headX} y2={140} stroke="#059669" strokeWidth={5} />
                <line x1={bridgeX} y1={130} x2={bridgeX} y2={195} stroke="#059669" strokeDasharray="4 3" />
                <line x1={headX} y1={130} x2={headX} y2={195} stroke="#059669" strokeDasharray="4 3" />
                <text x={(bridgeX + headX) / 2} y={124} textAnchor="middle" fill="#059669" fontSize={14} fontWeight="bold">
                  车头走过路程：{Math.round((headX - bridgeX) / scale)} 米
                </text>
              </g>
            )}

            <text x={360} y={355} textAnchor="middle" fill="#0F172A" fontSize={16.5} fontWeight="bold">
              {Math.abs(speed * t - (bridge + train)) <= 5
                ? `🎉 车尾刚好离开大桥！用时 t = ${(bridge + train) / speed} 秒，车头足足走了 ${bridge}+${train}=${bridge + train} 米！`
                : `完全过桥所需时间 = (桥长 ${bridge} + 车身 ${train}) ÷ 车速 ${speed} = ${((bridge + train) / speed).toFixed(1)} 秒`}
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
        <svg viewBox="0 0 720 420" className="w-full h-auto block">
          {renderSvg()}
        </svg>
      </div>
    </div>
  );
};
