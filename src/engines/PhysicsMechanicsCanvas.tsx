import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type PhysicsMechanicsVariant =
  | 'friction-block'
  | 'liquid-pressure-vessel'
  | 'buoyancy-tank'
  | 'lever-force-arm';

interface PhysicsMechanicsCanvasProps extends TopicCanvasProps {
  variant: PhysicsMechanicsVariant;
}

export function createPhysicsMechanicsCanvas(
  variant: PhysicsMechanicsVariant
): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <PhysicsMechanicsCanvas {...props} variant={variant} />
  );
  Comp.displayName = `PhysicsMechanicsCanvas(${variant})`;
  return Comp;
}

export const PhysicsMechanicsCanvas: React.FC<PhysicsMechanicsCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'friction-block': {
        const pull = params.pull ?? 3;
        const normal = params.normal ?? 10;
        const mu = params.mu ?? 0.4;
        const fSlide = Number((normal * mu).toFixed(1));
        const fMaxStatic = Number((fSlide * 1.15).toFixed(1));
        if (pull === 0) {
          return `拉力 F = 0 N → 静止无相对运动趋势，摩擦力 f = 0 N`;
        }
        if (pull <= fMaxStatic) {
          return `推不动【静止状态】！拉力 F = ${pull} N → 静摩擦力 f = ${pull} N（二力平衡，随拉力同步变！）`;
        }
        return `【滑动加速中】拉力 F = ${pull} N > 滑动摩擦力 f = ${fSlide} N（压力与粗糙度不变，滑动摩擦力锁死 ${fSlide}N 不变！）`;
      }
      case 'liquid-pressure-vessel': {
        const h = params.depth ?? 10; // cm
        const rho = params.rho ?? 1.0; // g/cm^3
        // p = rho * 1000 * 10 * (h/100) = rho * h * 100 Pa; 底面积 S = 100 cm^2 = 0.01 m^2 => F = p * S = rho * h N
        const pPa = Math.round(rho * h * 100);
        const fBottom = (pPa * 0.01).toFixed(1);
        return `水深同为 h=${h}cm，底面积同为 100cm² → 三种异形杯底液体压强均为 p = ρgh = ${pPa} Pa，液体对底压力均为 ${fBottom} N！`;
      }
      case 'buoyancy-tank': {
        // 物块高 10cm, 体积 1000cm³(边长10cm), 重 G=15N, ρ液 默认1.0 => 完全浸没最大浮力 10N
        const depth = params.depth ?? 5; // 物体底部下探水面的深度 0..20cm (0..10为渐浸，10..20为完全浸没后继续下潜!)
        const rhoLiq = params.rhoLiq ?? 1.0;
        const gObj = 15;
        const subRatio = Math.max(0, Math.min(1, depth / 10));
        const fBuoy = Number((rhoLiq * 10 * subRatio).toFixed(1));
        const springRead = Number((gObj - fBuoy).toFixed(1));
        return `下探深度 ${depth}cm（浸入体积 ${(subRatio * 100).toFixed(0)}%）→ 浮力 F浮 = ${fBuoy} N ｜ 弹簧测力计示数 = ${springRead} N`;
      }
      case 'lever-force-arm': {
        // 左端 F2 = 6N, L2 = 4格 => 阻力矩 = 24
        const dRight = params.dRight ?? 4; // 右侧挂点距支点格数
        const angleDeg = params.angleDeg ?? 90; // 拉力与杠杆夹角 30°..90°
        const realArm = dRight * Math.sin((angleDeg * Math.PI) / 180);
        const fPull = 24 / realArm;
        return `左阻力×力臂 = 6N×4格 = 24 ｜ 右拉力夹角 ${angleDeg.toFixed(0)}° → 真实垂直力臂 L₁ = ${realArm.toFixed(2)}格 → 所需拉力 F₁ = ${fPull.toFixed(1)} N！`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'friction-block':
        return '区分两阶段：没拉动时是【静摩擦力 = 拉力】；一旦拉动滑起来，哪怕拉力加到 12N 狂飙，【滑动摩擦力只看压力和粗糙度，一牛顿都不增加】！';
      case 'liquid-pressure-vessel':
        return '看下面三个胖瘦迥异的杯子：水量重轻完全不同，但只要液面深度 h 一样，杯底受到的液体压强 p=ρgh 和压力 F=pS 完全相等！';
      case 'buoyancy-tank':
        return '把下探深度从 10cm（刚好淹没头顶）继续往深水 20cm 拉：V排不再变大，浮力和弹簧秤读数纹丝不动——水深不会让浸没的物体浮力变大！';
      case 'lever-force-arm':
        return '把测力计倾斜角从 90° 调到 30° 试试：作用点位置没变，但从支点 O 到力作用线的【红色垂直力臂】缩水了一半，拉力直接翻倍！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'friction-block': {
        const pull = params.pull ?? 3;
        const normal = params.normal ?? 10;
        const mu = params.mu ?? 0.4;
        const fSlide = Number((normal * mu).toFixed(1));
        const fMaxStatic = Number((fSlide * 1.15).toFixed(1));
        const isMoving = pull > fMaxStatic;
        const fActual = pull === 0 ? 0 : isMoving ? fSlide : pull;

        return (
          <g>
            {/* 桌面（根据粗糙度显示纹理） */}
            <rect x={45} y={295} width={630} height={26} rx={6} fill={mu > 0.5 ? '#CBD5E1' : '#E2E8F0'} />
            <line x1={45} y1={295} x2={675} y2={295} stroke="#334155" strokeWidth={3.5} />
            {mu > 0.5 &&
              Array.from({ length: 28 }, (_, i) => (
                <line key={i} x1={55 + i * 22} y1={295} x2={63 + i * 22} y2={288} stroke="#64748B" strokeWidth={2} />
              ))}
            <text x={360} y={348} textAnchor="middle" fill="#475569" fontSize={13.5} fontWeight="bold">
              接触面粗糙程度 μ = {mu}（{mu >= 0.6 ? '粗糙毛巾面' : mu <= 0.25 ? '光滑冰玻璃面' : '普通木板面'}）
            </text>

            {/* 木块与上方叠放压力砝码 */}
            <g transform={`translate(${isMoving ? 285 : 255}, 205)`}>
              <rect width={160} height={90} rx={12} fill="#FDE68A" stroke="#D97706" strokeWidth={3} />
              <text x={80} y={52} textAnchor="middle" fill="#78350F" fontSize={16} fontWeight="bold">
                总压力 F压 = {normal}N
              </text>
              {normal > 10 && (
                <rect x={40} y={-36} width={80} height={36} rx={6} fill="#64748B" stroke="#334155" strokeWidth={2} />
              )}

              {/* 向右的拉力箭头（蓝色） */}
              {pull > 0 && (
                <g>
                  <line x1={160} y1={45} x2={160 + pull * 16} y2={45} stroke="#0284C7" strokeWidth={6} />
                  <polygon
                    points={`${168 + pull * 16},45 ${156 + pull * 16},37 ${156 + pull * 16},53`}
                    fill="#0284C7"
                  />
                  <text x={165 + pull * 8} y={30} textAnchor="middle" fill="#0284C7" fontSize={15} fontWeight="bold">
                    拉力 F = {pull}N
                  </text>
                </g>
              )}

              {/* 向左的摩擦力箭头（红色） */}
              {fActual > 0 && (
                <g>
                  <line x1={0} y1={72} x2={-fActual * 16} y2={72} stroke="#E11D48" strokeWidth={6} />
                  <polygon
                    points={`${-8 - fActual * 16},72 ${4 - fActual * 16},64 ${4 - fActual * 16},80`}
                    fill="#E11D48"
                  />
                  <text x={-fActual * 8 - 15} y={58} textAnchor="middle" fill="#E11D48" fontSize={15} fontWeight="bold">
                    {isMoving ? `滑动摩擦 f=${fActual}N` : `静摩擦 f=${fActual}N`}
                  </text>
                </g>
              )}
            </g>

            <rect x={135} y={48} width={450} height={44} rx={14} fill={isMoving ? '#FFF1F2' : '#ECFDF5'} stroke={isMoving ? '#FB7185' : '#34D399'} />
            <text x={360} y={75} textAnchor="middle" fill="#0F172A" fontSize={15.5} fontWeight="bold">
              {pull === 0
                ? '尚未施力：静止无摩擦'
                : isMoving
                  ? `🚀 正在向右加速滑动！合力 = ${pull} - ${fActual} = ${(pull - fActual).toFixed(1)}N（f 不随拉力变大！）`
                  : `⚖️ 静止平衡状态：静摩擦力自动匹配拉力（${fActual}N = ${pull}N）`}
            </text>
          </g>
        );
      }

      case 'liquid-pressure-vessel': {
        const h = params.depth ?? 10; // 4..14 cm
        const rho = params.rho ?? 1.0;
        const baseY = 330;
        const hPx = h * 13;
        const topY = baseY - hPx;
        const pPa = Math.round(rho * h * 100);
        const liqColor = rho > 1.05 ? '#34D399' : rho < 0.9 ? '#FBBF24' : '#38BDF8';

        return (
          <g>
            {/* 桌面与同高度液面虚线 */}
            <line x1={40} y1={baseY} x2={680} y2={baseY} stroke="#334155" strokeWidth={4} />
            <line x1={55} y1={topY} x2={665} y2={topY} stroke="#0284C7" strokeWidth={2} strokeDasharray="6 4" />
            <text x={65} y={topY - 10} fill="#0369A1" fontSize={13.5} fontWeight="bold">
              同一液面深度 h = {h} cm
            </text>

            {/* 杯1：直柱杯 (底宽 90) */}
            <g>
              <polygon
                points={`110,${baseY} 200,${baseY} 200,${topY} 110,${topY}`}
                fill={liqColor}
                fillOpacity={0.6}
              />
              <polyline points={`110,${baseY - 195} 110,${baseY} 200,${baseY} 200,${baseY - 195}`} fill="none" stroke="#1E293B" strokeWidth={3} />
              <text x={155} y={baseY + 28} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight="bold">
                ① 直筒杯 (F水 = G水)
              </text>
              <text x={155} y={baseY + 50} textAnchor="middle" fill="#E11D48" fontSize={13} fontWeight="bold">
                底压强 p = {pPa} Pa
              </text>
            </g>

            {/* 杯2：上宽下窄敞口杯 (底宽同为 90，水更多更重！) */}
            <g>
              <polygon
                points={`315,${baseY} 405,${baseY} ${405 + h * 2.4},${topY} ${315 - h * 2.4},${topY}`}
                fill={liqColor}
                fillOpacity={0.6}
              />
              <polyline
                points={`278,${baseY - 195} 315,${baseY} 405,${baseY} 442,${baseY - 195}`}
                fill="none"
                stroke="#1E293B"
                strokeWidth={3}
              />
              <text x={360} y={baseY + 28} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight="bold">
                ② 敞口杯 (F水 &lt; G水)
              </text>
              <text x={360} y={baseY + 50} textAnchor="middle" fill="#E11D48" fontSize={13} fontWeight="bold">
                底压强 p = {pPa} Pa
              </text>
            </g>

            {/* 杯3：上窄下宽缩口杯 (底宽同为 90，水很少却产生一样大的底压力！) */}
            <g>
              <polygon
                points={`520,${baseY} 610,${baseY} ${610 - h * 2.0},${topY} ${520 + h * 2.0},${topY}`}
                fill={liqColor}
                fillOpacity={0.6}
              />
              <polyline
                points={`550,${baseY - 195} 520,${baseY} 610,${baseY} 580,${baseY - 195}`}
                fill="none"
                stroke="#1E293B"
                strokeWidth={3}
              />
              <text x={565} y={baseY + 28} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight="bold">
                ③ 缩口杯 (F水 &gt; G水)
              </text>
              <text x={565} y={baseY + 50} textAnchor="middle" fill="#E11D48" fontSize={13} fontWeight="bold">
                底压强 p = {pPa} Pa
              </text>
            </g>
          </g>
        );
      }

      case 'buoyancy-tank': {
        const depth = params.depth ?? 5; // 0..20 cm
        const rhoLiq = params.rhoLiq ?? 1.0;
        const subRatio = Math.max(0, Math.min(1, depth / 10));
        const fBuoy = Number((rhoLiq * 10 * subRatio).toFixed(1));
        const springRead = Number((15 - fBuoy).toFixed(1));

        const waterSurfaceY = 195;
        const tankBotY = 395;
        // 物块高 70px(对应 10cm)，底部 y = waterSurfaceY + (depth / 10) * 70
        const blockH = 70;
        const blockBotY = waterSurfaceY + (depth / 10) * blockH;
        const blockTopY = blockBotY - blockH;

        return (
          <g>
            {/* 水箱 */}
            <rect x={220} y={waterSurfaceY} width={280} height={tankBotY - waterSurfaceY} fill={rhoLiq > 1.05 ? '#A7F3D0' : '#BAE6FD'} fillOpacity={0.65} />
            <polyline points={`220,155 220,${tankBotY} 500,${tankBotY} 500,155`} fill="none" stroke="#334155" strokeWidth={3.5} />
            <line x1={220} y1={waterSurfaceY} x2={500} y2={waterSurfaceY} stroke="#0284C7" strokeWidth={2.5} strokeDasharray="6 4" />
            <text x={235} y={380} fill="#0369A1" fontSize={13} fontWeight="bold">
              {rhoLiq > 1.05 ? `浓盐水 (ρ=${rhoLiq}g/cm³)` : `清水 (ρ=${rhoLiq}g/cm³)`}
            </text>

            {/* 顶部弹簧测力计 */}
            <rect x={332} y={22} width={56} height={74} rx={10} fill="#0F172A" />
            <text x={360} y={48} textAnchor="middle" fill="#94A3B8" fontSize={12}>弹簧秤</text>
            <text x={360} y={78} textAnchor="middle" fill="#FACC15" fontSize={20} fontFamily="monospace" fontWeight="bold">
              {springRead}N
            </text>
            <line x1={360} y1={96} x2={360} y2={blockTopY} stroke="#475569" strokeWidth={2.5} />

            {/* 被吊物块 (重 G = 15N) */}
            <rect x={320} y={blockTopY} width={80} height={blockH} rx={8} fill="#F97316" stroke="#C2410C" strokeWidth={2.5} />
            <text x={360} y={blockTopY + 40} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight="bold">
              G = 15N
            </text>

            {/* 向上浮力箭头 */}
            {fBuoy > 0 && (
              <g>
                <line x1={430} y1={blockBotY} x2={430} y2={blockBotY - fBuoy * 6.5} stroke="#059669" strokeWidth={6} />
                <polygon
                  points={`430,${blockBotY - fBuoy * 6.5 - 10} 422,${blockBotY - fBuoy * 6.5 + 2} 438,${blockBotY - fBuoy * 6.5 + 2}`}
                  fill="#059669"
                />
                <text x={515} y={blockBotY - fBuoy * 3} fill="#047857" fontSize={15} fontWeight="bold">
                  F浮 = {fBuoy}N
                </text>
              </g>
            )}

            {/* 右侧小卡片提示称重法公式 */}
            <rect x={525} y={60} width={165} height={85} rx={14} fill="#F8FAFC" stroke="#CBD5E1" />
            <text x={607} y={92} textAnchor="middle" fill="#334155" fontSize={13} fontWeight="bold">称重法测浮力：</text>
            <text x={607} y={122} textAnchor="middle" fill="#0284C7" fontSize={15} fontWeight="bold">
              F浮 = G - F拉 = {fBuoy}N
            </text>
          </g>
        );
      }

      case 'lever-force-arm': {
        const dRight = params.dRight ?? 4;
        const angleDeg = params.angleDeg ?? 90;
        const ox = 330;
        const oy = 185;
        const gridPx = 42; // 每格 42px
        const leftX = ox - 4 * gridPx;
        const rightX = ox + dRight * gridPx;
        const rad = (angleDeg * Math.PI) / 180;

        // 拉力方向向量 (向右下方倾斜 angleDeg：90°为竖直向下 (0, 1)；30°为向右下 (cos30, sin30))
        const dirX = Math.cos(rad);
        const dirY = Math.sin(rad);
        // 支点 O 到过 (rightX, oy) 方向 (dirX, dirY) 直线的垂足计算
        // 向量 OP = (dRight*gridPx, 0)，在 dir 上的投影标量 proj = dRight*gridPx * dirX
        const proj = dRight * gridPx * dirX;
        const footX = rightX - proj * dirX;
        const footY = oy - proj * dirY;
        const realArmGrids = dRight * Math.sin(rad);
        const fPull = 24 / realArmGrids;

        return (
          <g>
            {/* 支点三角座 */}
            <polygon points={`${ox - 22},${oy + 42} ${ox + 22},${oy + 42} ${ox},${oy + 4}`} fill="#475569" />
            {/* 水平平衡杠杆尺 */}
            <line x1={ox - 6 * gridPx} y1={oy} x2={ox + 6 * gridPx} y2={oy} stroke="#1E293B" strokeWidth={8} strokeLinecap="round" />
            {[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map((gIdx) => (
              <g key={gIdx}>
                <line x1={ox + gIdx * gridPx} y1={oy - 7} x2={ox + gIdx * gridPx} y2={oy + 7} stroke="#F8FAFC" strokeWidth={2.5} />
                <text x={ox + gIdx * gridPx} y={oy - 14} textAnchor="middle" fill="#64748B" fontSize={12} fontWeight="bold">
                  {Math.abs(gIdx)}
                </text>
              </g>
            ))}
            <circle cx={ox} cy={oy} r={6} fill="#FACC15" stroke="#0F172A" strokeWidth={2} />
            <text x={ox} y={oy + 62} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight="bold">支点 O</text>

            {/* 左侧阻力钩码：4格处挂 6N */}
            <line x1={leftX} y1={oy} x2={leftX} y2={oy + 95} stroke="#0284C7" strokeWidth={4} />
            <rect x={leftX - 28} y={oy + 95} width={56} height={46} rx={8} fill="#0284C7" />
            <text x={leftX} y={oy + 123} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight="bold">F₂=6N</text>
            <text x={(ox + leftX) / 2} y={oy - 32} textAnchor="middle" fill="#0284C7" fontSize={13.5} fontWeight="bold">
              左力臂 L₂ = 4格
            </text>

            {/* 右侧斜拉弹簧测力计作用线（无限延长虚线 + 实际拉力箭头） */}
            <line
              x1={rightX - dirX * 135}
              y1={oy - dirY * 135}
              x2={rightX + dirX * 135}
              y2={oy + dirY * 135}
              stroke="#94A3B8"
              strokeWidth={1.8}
              strokeDasharray="5 4"
            />
            <line
              x1={rightX}
              y1={oy}
              x2={rightX + dirX * 135}
              y2={oy + dirY * 135}
              stroke="#059669"
              strokeWidth={5.5}
            />
            <line className="experiment-flow" x1={rightX} y1={oy} x2={rightX + dirX * 135} y2={oy + dirY * 135}
              stroke="#D1FAE5" strokeWidth={2.5} strokeDasharray="7 16" />
            <circle cx={rightX} cy={oy} r={6} fill="#059669" />
            {/* 从支点到力作用线的垂线 */}
            <line x1={ox} y1={oy} x2={footX} y2={footY} stroke="#E11D48" strokeWidth={4.5} />
            <circle cx={footX} cy={footY} r={5} fill="#E11D48" />
            {/* 将说明放在图下方，避免与刻度和力作用线重叠 */}
            <text x={360} y={365} textAnchor="middle" fill="#E11D48" fontSize={16} fontWeight="bold">
              真实垂直力臂 L₁ = {realArmGrids.toFixed(2)}格
            </text>
            <text x={360} y={395} textAnchor="middle" fill="#047857" fontSize={16} fontWeight="bold">
              弹簧秤 F₁ = {fPull.toFixed(1)} N (夹角{angleDeg.toFixed(0)}°)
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
        <svg viewBox="0 0 720 430" className="w-full h-auto block">
          {renderSvg()}
        </svg>
      </div>
    </div>
  );
};
