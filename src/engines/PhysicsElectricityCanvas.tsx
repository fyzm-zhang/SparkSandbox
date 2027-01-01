import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type PhysicsElectricityVariant =
  | 'dynamic-rheostat-circuit'
  | 'bulb-brightness-power'
  | 'home-circuit-safety'
  | 'electromagnet-motor-gen';

interface PhysicsElectricityCanvasProps extends TopicCanvasProps {
  variant: PhysicsElectricityVariant;
}

export function createPhysicsElectricityCanvas(
  variant: PhysicsElectricityVariant
): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <PhysicsElectricityCanvas {...props} variant={variant} />
  );
  Comp.displayName = `PhysicsElectricityCanvas(${variant})`;
  return Comp;
}

export const PhysicsElectricityCanvas: React.FC<PhysicsElectricityCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'dynamic-rheostat-circuit': {
        const u = params.u ?? 12;
        const r1 = params.r1 ?? 10;
        const r2 = params.r2 ?? 10;
        const cur = u / (r1 + r2);
        const u1 = cur * r1;
        const u2 = cur * r2;
        return `电源 U=${u}V ｜ 定值 R₁=${r1}Ω + 变阻器 R₂=${r2}Ω → 电流 I = ${cur.toFixed(2)}A ｜ V₁(测R₁)=${u1.toFixed(1)}V，V₂(测R₂)=${u2.toFixed(1)}V`;
      }
      case 'bulb-brightness-power': {
        // 甲灯 "6V 3W" => R甲 = 12Ω；乙灯 "6V 6W" => R乙 = 6Ω
        const mode = Math.round(params.connMode ?? 1); // 1: 并联(6V), 0: 串联(6V)
        const u = params.u ?? 6;
        const rA = 12;
        const rB = 6;
        if (mode === 1) {
          const pA = (u * u) / rA;
          const pB = (u * u) / rB;
          return `【并联接 ${u}V】电压相等看 P=U²/R → 甲灯(标3W,12Ω)实功 ${pA.toFixed(2)}W ＜ 乙灯(标6W,6Ω)实功 ${pB.toFixed(2)}W（乙灯更亮！）`;
        }
        const iSer = u / (rA + rB);
        const pA = iSer * iSer * rA;
        const pB = iSer * iSer * rB;
        return `【串联接 ${u}V】电流相等看 P=I²R → 甲灯(标3W,12Ω)实功 ${pA.toFixed(2)}W ＞ 乙灯(标6W,6Ω)实功 ${pB.toFixed(2)}W（反转：标3W的甲灯反而亮一倍！）`;
      }
      case 'home-circuit-safety': {
        const sw = Math.round(params.switchOn ?? 1) === 1;
        const brokenNeutral = Math.round(params.brokenNeutral ?? 0) === 1;
        const probePos = Math.round(params.probe ?? 0); // 0:测火线孔, 1:测零线孔
        const neonGlow =
          probePos === 0 ? true : sw && brokenNeutral ? true : false;
        return `开关:${sw ? '闭合' : '断开'} ｜ 进户零线:${brokenNeutral ? '❌断路故障!' : '✅正常'} ｜ 测电笔插【${probePos === 0 ? '右火线孔' : '左零线孔'}】→ 氖管${neonGlow ? '🔴发光（带220V电！）' : '⚪不发光（0V安全）'}`;
      }
      case 'electromagnet-motor-gen': {
        const mode = Math.round(params.deviceMode ?? 0); // 0:电磁铁安培定则, 1:电动机(有电源), 2:发电机(无电源切割磁感线)
        const cur = params.current ?? 2;
        const turns = params.turns ?? 20;
        if (mode === 0) {
          const nails = cur === 0 ? 0 : Math.round(Math.abs(cur) * (turns / 10) * 3);
          return `【电磁铁实验】电流 I=${cur}A，匝数 N=${turns}匝 → 磁性吸起 ${nails} 枚铁钉（${cur >= 0 ? '左N极 右S极' : '电流反向：左S极 右N极！'}）`;
        }
        if (mode === 1) {
          return `【电动机原理图】外电路【有电源电池】！通电导体在磁场中受力转动（电能 → 机械能）`;
        }
        return `【发电机原理图】外电路【无电源，只有灵敏电流计G】！闭合导体切割磁感线生电（机械能 → 电能）`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'dynamic-rheostat-circuit':
        return '💡 串联分压顺口溜：变阻器 R₂ 调大 → 总电阻变大 → 电流 I 变小 → 定值电阻分压 V₁=IR₁ 变小 → 变阻器自己抢到的电压 V₂=U-V₁ 反而变大！';
      case 'bulb-brightness-power':
        return '💡 切换「并联 / 串联」开关见证奇迹：灯泡亮不亮绝不看铭牌额定功率，只看【实际电功率】！串联时电阻大的“3W暗灯”反而比“6W亮灯”更亮！';
      case 'home-circuit-safety':
        return '💡 中考故障神题：把「进户零线断路」打开并闭合开关，拿测电笔测【左零线孔】——电灯不亮，但零线通过灯丝连到了火线上，测电笔居然亮红灯！';
      case 'electromagnet-motor-gen':
        return '💡 一秒区分电动机与发电机原理图：别管磁铁长啥样，只找外电路【有没有电源电池】！有电源=电动机，没电源只有电流表=发电机！';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'dynamic-rheostat-circuit': {
        const u = params.u ?? 12;
        const r1 = params.r1 ?? 10;
        const r2 = params.r2 ?? 10;
        const cur = u / (r1 + r2);
        const u1 = cur * r1;
        const u2 = cur * r2;
        const sliderX = 395 + (r2 / 30) * 145;

        return (
          <g>
            {/* 主串联矩形回路 */}
            <rect x={115} y={135} width={490} height={195} rx={8} fill="none" stroke="#1E293B" strokeWidth={3.5} />

            {/* 底部电源符号 */}
            <rect x={335} y={315} width={50} height={30} fill="#FCFBF8" />
            <line x1={352} y1={310} x2={352} y2={350} stroke="#E11D48" strokeWidth={4} />
            <line x1={368} y1={318} x2={368} y2={342} stroke="#1E293B" strokeWidth={4} />
            <text x={360} y={372} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight="bold">
              电源 U = {u}V
            </text>

            {/* 左侧电流表 A */}
            <circle cx={115} cy={232} r={26} fill="#EFF6FF" stroke="#0284C7" strokeWidth={3} />
            <text x={115} y={230} textAnchor="middle" fill="#0284C7" fontSize={14} fontWeight="bold">A</text>
            <text x={115} y={247} textAnchor="middle" fill="#0369A1" fontSize={12} fontWeight="bold">
              {cur.toFixed(2)}A
            </text>

            {/* 左上定值电阻 R1 与并联电压表 V1 */}
            <rect x={195} y={117} width={110} height={36} rx={6} fill="#DBEAFE" stroke="#2563EB" strokeWidth={2.5} />
            <text x={250} y={140} textAnchor="middle" fill="#1E40AF" fontSize={14} fontWeight="bold">
              R₁ = {r1}Ω
            </text>
            <polyline points="180,135 180,62 320,62 320,135" fill="none" stroke="#059669" strokeWidth={2} />
            <circle cx={250} cy={62} r={24} fill="#ECFDF5" stroke="#059669" strokeWidth={2.5} />
            <text x={250} y={67} textAnchor="middle" fill="#047857" fontSize={13} fontWeight="bold">
              V₁:{u1.toFixed(1)}V
            </text>

            {/* 右上滑动变阻器 R2 与并联电压表 V2 */}
            <rect x={395} y={117} width={145} height={36} rx={6} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
            <text x={467} y={140} textAnchor="middle" fill="#92400E" fontSize={14} fontWeight="bold">
              变阻器 R₂ = {r2}Ω
            </text>
            {/* 滑片箭头 P */}
            <line x1={sliderX} y1={95} x2={sliderX} y2={117} stroke="#E11D48" strokeWidth={3.5} />
            <polygon points={`${sliderX},119 ${sliderX - 6},108 ${sliderX + 6},108`} fill="#E11D48" />
            <text x={sliderX} y={90} textAnchor="middle" fill="#BE123C" fontSize={12} fontWeight="bold">P</text>

            <polyline points="380,135 380,62 555,62 555,135" fill="none" stroke="#D97706" strokeWidth={2} />
            <circle cx={467} cy={62} r={24} fill="#FFFBEB" stroke="#D97706" strokeWidth={2.5} />
            <text x={467} y={67} textAnchor="middle" fill="#B45309" fontSize={13} fontWeight="bold">
              V₂:{u2.toFixed(1)}V
            </text>
          </g>
        );
      }

      case 'bulb-brightness-power': {
        const mode = Math.round(params.connMode ?? 1);
        const u = params.u ?? 6;
        const rA = 12;
        const rB = 6;
        const pA = mode === 1 ? (u * u) / rA : Math.pow(u / (rA + rB), 2) * rA;
        const pB = mode === 1 ? (u * u) / rB : Math.pow(u / (rA + rB), 2) * rB;

        const drawBulb = (cx: number, cy: number, title: string, spec: string, pReal: number) => {
          const glowR = Math.min(72, 24 + pReal * 9);
          return (
            <g transform={`translate(${cx}, ${cy})`}>
              <circle r={glowR} fill="#FACC15" fillOpacity={Math.min(0.65, 0.12 + pReal * 0.1)} />
              <circle r={34} fill="#FEF9C3" stroke="#CA8A04" strokeWidth={3} />
              <path d="M -12 18 L -6 -6 L 0 6 L 6 -6 L 12 18" fill="none" stroke="#EA580C" strokeWidth={2.5} />
              {/* 浅色衬底：避开光晕，并保证深色背景下也看得清 */}
              <rect x={-120} y={80} width={240} height={74} rx={10} fill="#FFFFFF" />
              <text x={0} y={100} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight="bold">
                {title}
              </text>
              <text x={0} y={120} textAnchor="middle" fill="#475569" fontSize={12.5} fontWeight="bold">
                铭牌：{spec}
              </text>
              <text x={0} y={143} textAnchor="middle" fill="#E11D48" fontSize={15.5} fontWeight="bold">
                实际功率 P实 = {pReal.toFixed(2)} W
              </text>
            </g>
          );
        };

        return (
          <g>
            <rect x={215} y={24} width={290} height={36} rx={12} fill="#EFF6FF" stroke="#38BDF8" />
            <text x={360} y={47} textAnchor="middle" fill="#0369A1" fontSize={14.5} fontWeight="bold">
              当前电路：{mode === 1 ? `并联在 ${u}V 电源上（各享 ${u}V）` : `串联在 ${u}V 电源上（同流分压）`}
            </text>
            {drawBulb(220, 195, '甲灯（细丝高阻 12Ω）', '6V  3W', pA)}
            {drawBulb(500, 195, '乙灯（粗丝低阻 6Ω）', '6V  6W', pB)}
            <text x={360} y={375} textAnchor="middle" fill="#059669" fontSize={16} fontWeight="bold">
              {pA > pB
                ? '🔥 串联大反转：标“3W”的甲灯电阻大，分压更多（4V vs 2V），比标“6W”的乙灯亮一倍！'
                : '✨ 并联正常态：电压相同，标“6W”的乙灯电阻小电流大，比“3W”的甲灯亮一倍！'}
            </text>
          </g>
        );
      }

      case 'home-circuit-safety': {
        const sw = Math.round(params.switchOn ?? 1) === 1;
        const brokenNeutral = Math.round(params.brokenNeutral ?? 0) === 1;
        const probePos = Math.round(params.probe ?? 0); // 0: 右火线, 1: 左零线
        const lampLit = sw && !brokenNeutral;
        const neonGlow = probePos === 0 ? true : sw && brokenNeutral;

        return (
          <g>
            {/* 顶部火线与零线干路 */}
            <line x1={60} y1={75} x2={660} y2={75} stroke="#E11D48" strokeWidth={4} />
            <text x={70} y={62} fill="#E11D48" fontSize={14} fontWeight="bold">火线 L (220V)</text>

            {/* 零线（支持模拟进户断路缺口） */}
            {brokenNeutral ? (
              <>
                <line x1={60} y1={135} x2={145} y2={135} stroke="#0284C7" strokeWidth={4} />
                <line x1={195} y1={135} x2={660} y2={135} stroke={sw ? '#E11D48' : '#0284C7'} strokeWidth={4} />
                <text x={170} y={125} textAnchor="middle" fill="#BE123C" fontSize={13} fontWeight="bold">
                  ❌进户零线断路
                </text>
              </>
            ) : (
              <line x1={60} y1={135} x2={660} y2={135} stroke="#0284C7" strokeWidth={4} />
            )}
            <text x={70} y={156} fill="#0284C7" fontSize={14} fontWeight="bold">零线 N (0V)</text>

            {/* 支路1：开关必须接在火线上，再进灯泡回零线 */}
            <line x1={275} y1={75} x2={275} y2={195} stroke="#E11D48" strokeWidth={3} />
            {/* 开关 */}
            <line
              x1={275}
              y1={195}
              x2={sw ? 275 : 252}
              y2={235}
              stroke="#E11D48"
              strokeWidth={4}
            />
            <text x={318} y={220} fill="#334155" fontSize={12.5} fontWeight="bold">
              开关(接火线!)
            </text>
            <line x1={275} y1={235} x2={275} y2={275} stroke={sw ? '#E11D48' : '#94A3B8'} strokeWidth={3} />
            {/* 电灯 */}
            <circle cx={275} cy={300} r={25} fill={lampLit ? '#FEF08A' : '#F1F5F9'} stroke="#475569" strokeWidth={2.5} />
            <text x={275} y={305} textAnchor="middle" fill="#0F172A" fontSize={13} fontWeight="bold">
              {lampLit ? '💡亮' : '熄灭'}
            </text>
            {/* 灯泡回零线 */}
            <polyline
              points={`275,325 275,355 230,355 230,135`}
              fill="none"
              stroke={sw && brokenNeutral ? '#E11D48' : '#0284C7'}
              strokeWidth={3}
            />

            {/* 支路2：插座（左零右火） */}
            <rect x={445} y={225} width={140} height={90} rx={16} fill="#F8FAFC" stroke="#475569" strokeWidth={2.5} />
            <text x={515} y={252} textAnchor="middle" fill="#334155" fontSize={13} fontWeight="bold">插座(左零右火)</text>
            {/* 左零孔 */}
            <line x1={485} y1={135} x2={485} y2={275} stroke={sw && brokenNeutral ? '#E11D48' : '#0284C7'} strokeWidth={3} />
            <rect x={479} y={275} width={12} height={22} rx={3} fill="#1E293B" />
            {/* 右火孔 */}
            <line x1={545} y1={75} x2={545} y2={275} stroke="#E11D48" strokeWidth={3} />
            <rect x={539} y={275} width={12} height={22} rx={3} fill="#1E293B" />

            {/* 测电笔探测 */}
            <g transform={`translate(${probePos === 0 ? 545 : 485}, 305)`}>
              <rect x={-14} y={10} width={28} height={66} rx={6} fill="#334155" />
              <line x1={0} y1={-8} x2={0} y2={10} stroke="#94A3B8" strokeWidth={4} />
              <circle cx={0} cy={42} r={10} fill={neonGlow ? '#EF4444' : '#64748B'} />
              <text x={0} y={96} textAnchor="middle" fill={neonGlow ? '#BE123C' : '#475569'} fontSize={13} fontWeight="bold">
                {neonGlow ? '🔴测电笔亮!' : '测电笔不亮'}
              </text>
            </g>
          </g>
        );
      }

      case 'electromagnet-motor-gen': {
        const mode = Math.round(params.deviceMode ?? 0);
        const cur = params.current ?? 2;
        const turns = params.turns ?? 20;

        if (mode === 0) {
          const nails = cur === 0 ? 0 : Math.min(12, Math.round(Math.abs(cur) * (turns / 10) * 2));
          return (
            <g>
              {/* 铁芯螺线管 */}
              <rect x={210} y={165} width={300} height={54} rx={12} fill="#94A3B8" stroke="#475569" strokeWidth={2.5} />
              {Array.from({ length: Math.round(turns / 2) }, (_, i) => {
                const x = 230 + i * (260 / Math.max(1, turns / 2));
                return (
                  <line key={i} x1={x} y1={160} x2={x + 8} y2={224} stroke="#D97706" strokeWidth={4} strokeLinecap="round" />
                );
              })}
              {cur !== 0 && (
                <>
                  <text x={165} y={200} textAnchor="middle" fill="#E11D48" fontSize={26} fontWeight="bold">
                    {cur > 0 ? 'N极' : 'S极'}
                  </text>
                  <text x={555} y={200} textAnchor="middle" fill="#0284C7" fontSize={26} fontWeight="bold">
                    {cur > 0 ? 'S极' : 'N极'}
                  </text>
                </>
              )}
              {/* 吸引的大头针 */}
              {Array.from({ length: nails }, (_, idx) => (
                <rect
                  key={idx}
                  x={195 + (idx % 2) * 315}
                  y={226 + Math.floor(idx / 2) * 22}
                  width={16}
                  height={18}
                  rx={3}
                  fill="#0284C7"
                />
              ))}
              <text x={360} y={375} textAnchor="middle" fill="#0F172A" fontSize={15.5} fontWeight="bold">
                电流越大、线圈匝数越多 → 磁性越强；电流方向改变 → N/S 磁极对调！
              </text>
            </g>
          );
        }

        const isMotor = mode === 1;
        return (
          <g>
            {/* U形磁铁 N / S */}
            <rect x={160} y={120} width={75} height={175} rx={10} fill="#EF4444" />
            <text x={197} y={215} textAnchor="middle" fill="#FFF" fontSize={26} fontWeight="bold">N</text>
            <rect x={485} y={120} width={75} height={175} rx={10} fill="#3B82F6" />
            <text x={522} y={215} textAnchor="middle" fill="#FFF" fontSize={26} fontWeight="bold">S</text>

            {/* 磁场中的导体棒 ab */}
            <line x1={295} y1={165} x2={425} y2={245} stroke="#D97706" strokeWidth={9} strokeLinecap="round" />
            <text x={360} y={190} textAnchor="middle" fill="#78350F" fontSize={15} fontWeight="bold">导体棒 ab</text>

            {/* 外接电路核心辨析区 */}
            <polyline points="295,165 295,350 425,350 425,245" fill="none" stroke="#1E293B" strokeWidth={3} />
            {isMotor ? (
              <g transform="translate(360, 350)">
                <rect x={-55} y={-24} width={110} height={48} rx={12} fill="#FEF2F2" stroke="#E11D48" strokeWidth={3} />
                <text x={0} y={6} textAnchor="middle" fill="#BE123C" fontSize={15} fontWeight="bold">
                  🔋 有电源电池
                </text>
              </g>
            ) : (
              <g transform="translate(360, 350)">
                <circle r={28} fill="#ECFDF5" stroke="#059669" strokeWidth={3} />
                <text x={0} y={6} textAnchor="middle" fill="#047857" fontSize={15} fontWeight="bold">
                  电流计G
                </text>
              </g>
            )}
            <text x={360} y={68} textAnchor="middle" fill={isMotor ? '#BE123C' : '#047857'} fontSize={18} fontWeight="bold">
              {isMotor
                ? '⚡ 电动机模型：先通电后运动（外电路必有电源！）'
                : '🧲 发电机模型（电磁感应）：先切割磁感线后生电（外电路无电源！）'}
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
