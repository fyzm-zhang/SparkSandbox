import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type PhysicsOpticsThermalVariant =
  | 'refraction-laser'
  | 'convex-lens-bench'
  | 'phase-melting-heat'
  | 'specific-heat-compare';

interface PhysicsOpticsThermalCanvasProps extends TopicCanvasProps {
  variant: PhysicsOpticsThermalVariant;
}

export function createPhysicsOpticsThermalCanvas(
  variant: PhysicsOpticsThermalVariant
): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <PhysicsOpticsThermalCanvas {...props} variant={variant} />
  );
  Comp.displayName = `PhysicsOpticsThermalCanvas(${variant})`;
  return Comp;
}

export const PhysicsOpticsThermalCanvas: React.FC<PhysicsOpticsThermalCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'refraction-laser': {
        const inc = params.incDeg ?? 45;
        const incLabel = inc.toFixed(0);
        const n2 = params.nIndex ?? 1.33;
        const fromWater = Math.round(params.fromWater ?? 0) === 1;
        const n1 = fromWater ? n2 : 1.0;
        const nt = fromWater ? 1.0 : n2;
        const sinRef = (n1 / nt) * Math.sin((inc * Math.PI) / 180);
        if (sinRef >= 1) {
          return `水/玻璃射向空气：入射角 ${incLabel}° 已达临界角 → ⚡ 发生全反射（折射光线完全消失，反射角=${incLabel}°）！`;
        }
        const refDeg = ((Math.asin(sinRef) * 180) / Math.PI).toFixed(1);
        return `入射角(与法线夹角!) i = ${incLabel}° ｜ 反射角 r = ${incLabel}° ｜ 折射角 γ = ${refDeg}° （空气中的角永远更大）`;
      }
      case 'convex-lens-bench': {
        const f = params.f ?? 10;
        const u = params.u ?? 25;
        const coverHalf = Math.round(params.coverHalf ?? 0) === 1;
        if (Math.abs(u - f) < 0.3) {
          return `物距 u = ${u}cm = f(${f}cm) → 折射光线平行射出，不成像！`;
        }
        if (u < f) {
          const vAbs = Math.abs((u * f) / (u - f)).toFixed(1);
          return `u(${u}) < f(${f}) → 【放大镜】同侧正立、放大的虚像（像距 |v|=${vAbs}cm）${coverHalf ? '｜挡住半边镜：像仍完整但变暗！' : ''}`;
        }
        const v = (u * f) / (u - f);
        const nature =
          Math.abs(u - 2 * f) < 0.4
            ? '倒立、等大的实像（测焦距法）'
            : u > 2 * f
              ? '【照相机】倒立、缩小的实像'
              : '【投影仪】倒立、放大的实像';
        return `u=${u}cm, f=${f}cm → v=${v.toFixed(1)}cm ｜ ${nature}${coverHalf ? ' ｜ 挡住上半透镜：像仍完整，仅亮度变暗！' : ''}`;
      }
      case 'phase-melting-heat': {
        const t = params.time ?? 4;
        const bp = Math.round(params.boilingPoint ?? 100);
        // 0..3min: -15 -> 0℃(冰升温); 3..7min: 0℃(固液共存熔化); 7..11min: 0 -> bp(水升温); 11..15min: bp(沸腾)
        let temp: number;
        let stateStr: string;
        if (t <= 3) {
          temp = -15 + (t / 3) * 15;
          stateStr = '固态冰吸热升温';
        } else if (t <= 7) {
          temp = 0;
          stateStr = '🔥 晶体熔化期（持续吸热，但温度锁死 0℃ 固液共存！）';
        } else if (t <= 11) {
          temp = ((t - 7) / 4) * bp;
          stateStr = '液态水吸热升温';
        } else {
          temp = bp;
          stateStr = `🫧 液体沸腾期（持续吸热，温度锁死在沸点 ${bp}℃ 不再升高！）`;
        }
        return `加热 t = ${t} min ｜ 当前温度 = ${temp.toFixed(0)}℃ ｜ 状态：${stateStr}`;
      }
      case 'specific-heat-compare': {
        const t = params.heatTime ?? 3;
        const m = params.mass ?? 1;
        // 相同酒精灯每秒供热相同，水升温 ΔT_water = (10 * t) / m, 油比热容约为水的一半 ΔT_oil = (20 * t) / m
        const tWater = 20 + (8 * t) / m;
        const tOil = 20 + (16 * t) / m;
        return `同质量(${m}kg)加热 ${t} 分钟 → 吸收热量 Q水 = Q油（完全相等！）｜ 水温 ${tWater.toFixed(0)}℃ vs 食用油温 ${tOil.toFixed(0)}℃`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'refraction-laser':
        return '光学第一铁律：所有角都是光线和【竖直虚线法线】的夹角！斜射入水时折射光线向法线靠拢（空气里的角总是大角）！';
      case 'convex-lens-bench':
        return '拖动蜡烛靠近焦点看看“物近像远像变大”；再打开「黑纸遮挡上半透镜」开关，亲眼看像为什么不会少掉半截！';
      case 'phase-melting-heat':
        return '注意看 3~7 分钟和 11~15 分钟两段水平平台：酒精灯一直在烧（持续吸热），但晶体熔化和水沸腾时温度计纹丝不动！';
      case 'specific-heat-compare':
        return '相同的酒精灯加热相同时间 = 两杯液体吸收的热量 Q 一模一样！油温蹿得更高是因为油比热容小（“肚量小”易升温）！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'refraction-laser': {
        const inc = params.incDeg ?? 45;
        const incLabel = inc.toFixed(0);
        const n2 = params.nIndex ?? 1.33;
        const fromWater = Math.round(params.fromWater ?? 0) === 1;
        const ox = 360;
        const oy = 225;
        const len = 175;
        const rad = (d: number) => (d * Math.PI) / 180;

        const n1 = fromWater ? n2 : 1.0;
        const nt = fromWater ? 1.0 : n2;
        const sinRef = (n1 / nt) * Math.sin(rad(inc));
        const isTIR = sinRef >= 1;
        const refAngle = isTIR ? 90 : (Math.asin(sinRef) * 180) / Math.PI;

        // 若从空气射入水：入射在左上，反射在右上，折射在右下
        const incX = ox - len * Math.sin(rad(inc));
        const incY = fromWater ? oy + len * Math.cos(rad(inc)) : oy - len * Math.cos(rad(inc));
        const reflX = ox + len * Math.sin(rad(inc));
        const reflY = fromWater ? oy + len * Math.cos(rad(inc)) : oy - len * Math.cos(rad(inc));
        const refrX = ox + len * Math.sin(rad(refAngle));
        const refrY = fromWater ? oy - len * Math.cos(rad(refAngle)) : oy + len * Math.cos(rad(refAngle));

        return (
          <g>
            {/* 上层空气，下层水/玻璃 */}
            <rect x={40} y={25} width={640} height={200} fill="#F8FAFC" />
            <rect x={40} y={225} width={640} height={195} fill="#BAE6FD" fillOpacity={0.55} />
            <line x1={40} y1={oy} x2={680} y2={oy} stroke="#0284C7" strokeWidth={3} />
            <text x={70} y={55} fill="#475569" fontSize={14} fontWeight="bold">空气 (n = 1.00)</text>
            <text x={70} y={255} fill="#0369A1" fontSize={14} fontWeight="bold">
              {n2 > 1.4 ? `玻璃介质 (n = ${n2.toFixed(2)})` : `水介质 (n = ${n2.toFixed(2)})`}
            </text>

            {/* 竖直法线 NN' */}
            <line x1={ox} y1={35} x2={ox} y2={410} stroke="#475569" strokeWidth={2} strokeDasharray="6 5" />
            <text x={ox + 8} y={52} fill="#334155" fontSize={13} fontWeight="bold">法线 N</text>

            {/* 入射光线（鲜红带箭头） */}
            <line x1={incX} y1={incY} x2={ox} y2={oy} stroke="#E11D48" strokeWidth={4.5} strokeLinecap="round" />
            <line className="experiment-flow" x1={incX} y1={incY} x2={ox} y2={oy} stroke="#FFE4E6" strokeWidth={2.5} strokeDasharray="7 16" />
            <circle cx={incX} cy={incY} r={8} fill="#E11D48" />
            <text x={incX} y={incY + (fromWater ? 22 : -14)} textAnchor="middle" fill="#BE123C" fontSize={13} fontWeight="bold">
              激光笔（入射角 {incLabel}°）
            </text>

            {/* 反射光线（橙色） */}
            <line
              x1={ox}
              y1={oy}
              x2={reflX}
              y2={reflY}
              stroke="#F59E0B"
              strokeWidth={isTIR ? 4.5 : 2.8}
              strokeOpacity={isTIR ? 1 : 0.75}
            />
            <line className="experiment-flow" x1={ox} y1={oy} x2={reflX} y2={reflY} stroke="#FFF7ED" strokeWidth={2} strokeDasharray="7 16" />
            {inc > 0 && (
              <text x={reflX} y={reflY + (fromWater ? 22 : -12)} textAnchor="middle" fill="#B45309" fontSize={12.5} fontWeight="bold">
                反射光 ({incLabel}°)
              </text>
            )}

            {/* 折射光线（翠绿） */}
            {!isTIR && (
              <g>
                <line x1={ox} y1={oy} x2={refrX} y2={refrY} stroke="#059669" strokeWidth={4.5} strokeLinecap="round" />
                <line className="experiment-flow" x1={ox} y1={oy} x2={refrX} y2={refrY} stroke="#D1FAE5" strokeWidth={2.5} strokeDasharray="7 16" />
                <text x={refrX} y={refrY + (fromWater ? -12 : 22)} textAnchor="middle" fill="#047857" fontSize={13} fontWeight="bold">
                  折射光 ({refAngle.toFixed(1)}°)
                </text>
              </g>
            )}

            {/* 与界面夹角警示提示 */}
            {inc > 0 && (
              <text x={175} y={oy - 10} fill="#64748B" fontSize={12} fontWeight="bold">
                与界面夹角 = {(90 - inc).toFixed(0)}°（陷阱诱饵！）
              </text>
            )}
            <circle cx={ox} cy={oy} r={5} fill="#0F172A" />
          </g>
        );
      }

      case 'convex-lens-bench': {
        const f = params.f ?? 10;
        const u = params.u ?? 25;
        const coverHalf = Math.round(params.coverHalf ?? 0) === 1;
        const cx = 360;
        const cy = 225;
        const scale = 7.5; // 1cm = 7.5px
        const fPx = f * scale;
        const uPx = u * scale;
        const objH = 68; // 蜡烛高度 px
        const candleX = cx - uPx;
        const candleTopY = cy - objH;

        const isParallel = Math.abs(u - f) < 0.3;
        const isVirtual = u < f;
        const v = isParallel ? 999 : (u * f) / (u - f); // u<f 时 v 为负，像在左侧 cx - |v|*scale? 注意 v<0 时 cx + v*scale 在左侧！
        const imgX = cx + v * scale;
        const mag = v / u; // u>f 时 v>0, mag>0 倒立(y在cy下方 +mag*objH)；u<f 时 v<0, mag<0 正立(y在cy上方 +mag*objH)
        const imgTipY = cy + mag * objH;

        return (
          <g>
            {/* 主光轴与光具座标尺 */}
            <line x1={30} y1={cy} x2={690} y2={cy} stroke="#334155" strokeWidth={2.5} />
            {[-2, -1, 1, 2].map((mult) => {
              const px = cx + mult * fPx;
              const label = Math.abs(mult) === 1 ? 'F' : '2F';
              return (
                <g key={mult}>
                  <line x1={px} y1={cy - 8} x2={px} y2={cy + 8} stroke="#E11D48" strokeWidth={2.5} />
                  <circle cx={px} cy={cy} r={4} fill="#E11D48" />
                  <text x={px} y={cy + 25} textAnchor="middle" fill="#BE123C" fontSize={13} fontWeight="bold">
                    {label}({Math.abs(mult) * f})
                  </text>
                </g>
              );
            })}

            {/* 凸透镜双凸椭圆 */}
            <ellipse cx={cx} cy={cy} rx={12} ry={125} fill="#BAE6FD" fillOpacity={0.65} stroke="#0284C7" strokeWidth={3} />
            <text x={cx} y={82} textAnchor="middle" fill="#0369A1" fontSize={13.5} fontWeight="bold">
              凸透镜 (f={f}cm)
            </text>

            {/* 黑纸遮住上半部分实验 */}
            {coverHalf && (
              <g>
                <rect x={cx - 16} y={cy - 128} width={32} height={128} rx={4} fill="#1E293B" />
                <text x={cx + 24} y={cy - 90} fill="#1E293B" fontSize={12} fontWeight="bold">
                  黑纸挡住上半部
                </text>
              </g>
            )}

            {/* 左侧燃烧的蜡烛（物体） */}
            <g>
              <rect x={candleX - 7} y={cy - objH + 18} width={14} height={objH - 18} rx={3} fill="#E11D48" />
              <ellipse cx={candleX} cy={candleTopY + 9} rx={6} ry={10} fill="#F59E0B" />
              <text x={candleX} y={cy + 44} textAnchor="middle" fill="#BE123C" fontSize={12.5} fontWeight="bold">
                蜡烛 (u={u})
              </text>
            </g>

            {/* 光路追迹（若上半部被黑纸挡住，改画过光心与过左焦点下半部光线，直观展示下半透镜依然能汇聚出完整的像！） */}
            {!isParallel && (
              <g opacity={coverHalf ? 0.55 : 0.9}>
                {!coverHalf && (
                  <>
                    {/* 光线1：平行于主光轴 -> 过右焦点 */}
                    <line x1={candleX} y1={candleTopY} x2={cx} y2={candleTopY} stroke="#F59E0B" strokeWidth={2.2} />
                    <line
                      x1={cx}
                      y1={candleTopY}
                      x2={isVirtual ? cx + fPx * 2.2 : imgX}
                      y2={isVirtual ? candleTopY + ((cy - candleTopY) / fPx) * fPx * 2.2 : imgTipY}
                      stroke="#F59E0B"
                      strokeWidth={2.2}
                    />
                    {isVirtual && (
                      <line x1={cx} y1={candleTopY} x2={imgX} y2={imgTipY} stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 4" />
                    )}
                  </>
                )}

                {/* 光线2：过光心 O 方向不变（即使挡住上半部分，过光心和下半透镜的光线依然畅通无阻！） */}
                <line
                  x1={candleX}
                  y1={candleTopY}
                  x2={isVirtual ? cx + 180 : imgX}
                  y2={isVirtual ? cy + ((cy - candleTopY) / uPx) * 180 : imgTipY}
                  stroke="#059669"
                  strokeWidth={2.4}
                />
                {isVirtual && (
                  <line x1={candleX} y1={candleTopY} x2={imgX} y2={imgTipY} stroke="#059669" strokeWidth={2} strokeDasharray="5 4" />
                )}
              </g>
            )}

            {/* 所成的实像或虚像（挡住半边时透明度变为 0.45 表示亮度变暗，但烛身和火焰100%完整！） */}
            {!isParallel && imgX >= 20 && imgX <= 700 && (
              <g opacity={coverHalf ? 0.42 : 0.95}>
                <line
                  x1={imgX}
                  y1={cy}
                  x2={imgX}
                  y2={imgTipY}
                  stroke={isVirtual ? '#7C3AED' : '#E11D48'}
                  strokeWidth={10}
                  strokeDasharray={isVirtual ? '6 3' : undefined}
                  strokeLinecap="round"
                />
                <circle cx={imgX} cy={imgTipY} r={8} fill="#F59E0B" />
                <text
                  x={imgX}
                  y={isVirtual ? imgTipY - 16 : Math.min(415, imgTipY + 24)}
                  textAnchor="middle"
                  fill={isVirtual ? '#6D28D9' : '#0F172A'}
                  fontSize={12.5}
                  fontWeight="bold"
                >
                  {isVirtual ? '正立虚像' : coverHalf ? '完整实像(仅变暗)' : '倒立实像'}
                </text>
              </g>
            )}
          </g>
        );
      }

      case 'phase-melting-heat': {
        const t = params.time ?? 4;
        const bp = Math.round(params.boilingPoint ?? 100);
        // 坐标系绘制 T-t 折线：x: 0..15min => 270..660, y: -20..120℃ => 355..75
        const tToX = (m: number) => 270 + (m / 15) * 390;
        const tempToY = (c: number) => 355 - ((c + 20) / 140) * 280;

        const getTempAt = (m: number) => {
          if (m <= 3) return -15 + (m / 3) * 15;
          if (m <= 7) return 0;
          if (m <= 11) return ((m - 7) / 4) * bp;
          return bp;
        };

        const curTemp = getTempAt(t);
        const fullPath = `M ${tToX(0)} ${tempToY(-15)} L ${tToX(3)} ${tempToY(0)} L ${tToX(7)} ${tempToY(0)} L ${tToX(11)} ${tempToY(bp)} L ${tToX(15)} ${tempToY(bp)}`;

        return (
          <g>
            {/* 左侧加热烧杯可视化 */}
            <rect x={65} y={145} width={130} height={165} rx={12} fill="#F8FAFC" stroke="#475569" strokeWidth={3} />
            {/* 液态水层 */}
            {t > 3 && (
              <rect
                x={68}
                y={205}
                width={124}
                height={102}
                rx={8}
                fill="#38BDF8"
                fillOpacity={Math.min(0.75, 0.25 + ((t - 3) / 4) * 0.5)}
              />
            )}
            {/* 冰块（在 t < 7 时存在，3..7 逐渐变小） */}
            {t < 7 && (
              <g>
                <rect
                  x={92}
                  y={225}
                  width={Math.max(18, 75 * (t <= 3 ? 1 : 1 - (t - 3) / 4))}
                  height={Math.max(18, 65 * (t <= 3 ? 1 : 1 - (t - 3) / 4))}
                  rx={8}
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth={2}
                />
                <text x={130} y={190} textAnchor="middle" fill="#0369A1" fontSize={13} fontWeight="bold">
                  {t <= 3 ? '纯固态冰' : '0℃ 冰水混合物'}
                </text>
              </g>
            )}
            {/* 沸腾气泡 */}
            {t >= 11 && (
              <g fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.5}>
                <circle cx={105} cy={275} r={5} />
                <circle cx={145} cy={250} r={7} />
                <circle cx={125} cy={222} r={9} />
              </g>
            )}
            {/* 酒精灯火焰 */}
            <rect x={105} y={345} width={50} height={35} rx={6} fill="#94A3B8" />
            <ellipse cx={130} cy={328} rx={12} ry={18} fill="#F97316" />
            <text x={130} y={402} textAnchor="middle" fill="#EA580C" fontSize={12.5} fontWeight="bold">
              持续加热供热中
            </text>

            {/* 右侧 T-t 图像 */}
            <line x1={270} y1={355} x2={675} y2={355} stroke="#334155" strokeWidth={2} />
            <line x1={270} y1={365} x2={270} y2={55} stroke="#334155" strokeWidth={2} />
            <text x={675} y={378} textAnchor="end" fill="#334155" fontSize={12} fontWeight="bold">时间 t/min</text>
            <text x={280} y={65} fill="#334155" fontSize={12} fontWeight="bold">温度 T/℃</text>

            {/* 0℃ 与 沸点水平虚线 */}
            <line x1={270} y1={tempToY(0)} x2={665} y2={tempToY(0)} stroke="#0284C7" strokeDasharray="4 4" />
            <text x={262} y={tempToY(0) + 4} textAnchor="end" fill="#0284C7" fontSize={12} fontWeight="bold">0℃</text>
            <line x1={270} y1={tempToY(bp)} x2={665} y2={tempToY(bp)} stroke="#E11D48" strokeDasharray="4 4" />
            <text x={262} y={tempToY(bp) + 4} textAnchor="end" fill="#E11D48" fontSize={12} fontWeight="bold">{bp}℃</text>

            {/* 背景完整参考折线 */}
            <path d={fullPath} fill="none" stroke="#CBD5E1" strokeWidth={3} />
            {/* 当前时间点亮点 */}
            <circle cx={tToX(t)} cy={tempToY(curTemp)} r={9} fill="#E11D48" stroke="#FFF" strokeWidth={2.5} />
            <text x={490} y={35} textAnchor="middle" fill="#BE123C" fontSize={13.5} fontWeight="bold">
              ({t}min, {curTemp.toFixed(0)}℃)
            </text>
          </g>
        );
      }

      case 'specific-heat-compare': {
        const t = params.heatTime ?? 3;
        const m = params.mass ?? 1;
        const tWater = 20 + (8 * t) / m;
        const tOil = 20 + (16 * t) / m;

        const drawBeaker = (
          bx: number,
          title: string,
          liquidCol: string,
          tempVal: number,
          cText: string
        ) => {
          const barH = Math.min(165, ((tempVal - 20) / 100) * 150 + 20);
          return (
            <g transform={`translate(${bx}, 85)`}>
              <rect x={0} y={70} width={150} height={155} rx={12} fill="#FFF" stroke="#475569" strokeWidth={3} />
              <rect x={4} y={120} width={142} height={101} rx={8} fill={liquidCol} fillOpacity={0.65} />
              {/* 温度计 */}
              <rect x={68} y={0} width={14} height={180} rx={7} fill="#F1F5F9" stroke="#64748B" strokeWidth={2} />
              <rect x={71} y={180 - barH} width={8} height={barH} rx={4} fill="#E11D48" />
              <circle cx={75} cy={182} r={11} fill="#E11D48" />
              <text x={94} y={35} fill="#BE123C" fontSize={19} fontWeight="bold">
                {tempVal.toFixed(0)}℃
              </text>

              {/* 相同规格酒精灯 */}
              <ellipse cx={75} cy={246} rx={11} ry={16} fill="#F97316" />
              <rect x={52} y={260} width={46} height={28} rx={5} fill="#94A3B8" />
              <text x={75} y={312} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight="bold">
                {title} ({m}kg)
              </text>
              <text x={75} y={334} textAnchor="middle" fill="#64748B" fontSize={12} fontWeight="bold">
                {cText}
              </text>
            </g>
          );
        };

        return (
          <g>
            {drawBeaker(135, '甲杯：纯净水', '#38BDF8', tWater, '比热容大 c=4.2×10³')}
            {drawBeaker(435, '乙杯：食用油', '#FACC15', tOil, '比热容小 c=2.1×10³')}
            <rect x={255} y={25} width={210} height={34} rx={10} fill="#ECFDF5" stroke="#10B981" />
            <text x={360} y={47} textAnchor="middle" fill="#047857" fontSize={13} fontWeight="bold">
              相同加热时间 {t}min → 吸热 Q甲 = Q乙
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
