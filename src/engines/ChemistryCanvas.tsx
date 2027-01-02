import React from 'react';
import type { TopicCanvasProps } from '../types/sandbox';
import type { ChemistryId } from '../modules/chemistry/catalog';

type Values = Record<string, number>;
type Scene = { art: React.ReactNode; readout: string; note: string };
const purple = '#7c3aed', blue = '#0284c7', red = '#e11d48', green = '#059669', amber = '#d97706';
const ink = '#334155', pale = '#e2e8f0';
const val = (p: Values, k: string, d: number) => p[k] ?? d;
const round = (p: Values, k: string, d: number) => Math.round(val(p, k, d));
const elements = [
  ['H', '氢', 1, 0, 1, 1], ['He', '氦', 2, 2, 1, 18],
  ['Li', '锂', 3, 4, 2, 1], ['Be', '铍', 4, 5, 2, 2], ['B', '硼', 5, 6, 2, 13],
  ['C', '碳', 6, 6, 2, 14], ['N', '氮', 7, 7, 2, 15], ['O', '氧', 8, 8, 2, 16],
  ['F', '氟', 9, 10, 2, 17], ['Ne', '氖', 10, 10, 2, 18],
  ['Na', '钠', 11, 12, 3, 1], ['Mg', '镁', 12, 12, 3, 2], ['Al', '铝', 13, 14, 3, 13],
  ['Si', '硅', 14, 14, 3, 14], ['P', '磷', 15, 16, 3, 15], ['S', '硫', 16, 16, 3, 16],
  ['Cl', '氯', 17, 18, 3, 17], ['Ar', '氩', 18, 22, 3, 18],
  ['K', '钾', 19, 20, 4, 1], ['Ca', '钙', 20, 20, 4, 2],
] as const;

function Text({ x, y, children, color = ink, size = 16, anchor = 'middle' }: {
  x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end';
}) {
  return <text x={x} y={y} fill={color} fontSize={size} fontWeight="600" textAnchor={anchor}>{children}</text>;
}
function Dot({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth={1.5} />;
}
function Legend({ x, y, color, children }: { x: number; y: number; color: string; children: React.ReactNode }) {
  return <g><Dot x={x} y={y - 5} r={6} color={color} /><Text x={x + 12} y={y} anchor="start" size={14}>{children}</Text></g>;
}
function Bar({ x, y, width, fraction, color }: { x: number; y: number; width: number; fraction: number; color: string }) {
  return <g><rect x={x} y={y} width={width} height={24} rx={6} fill={pale} />
    {fraction > 0 && <rect x={x} y={y} width={width * Math.min(1, fraction)} height={24} rx={Math.min(6, width * fraction / 2)} fill={color} />}</g>;
}
function atom(p: Values): Scene {
  const ids = [0, 1, 5, 6, 7, 9];
  const [symbol, name, protons, reference] = elements[ids[round(p, 'element', 2)] ?? 5];
  const neutrons = reference + round(p, 'extra', 0), count = protons + neutrons;
  return {
    readout: name + ' · 质子 ' + protons + ' · 中子 ' + neutrons + ' · 质量数 ' + count,
    note: '图中只展示原子核。增加中子用于比较同位素示意，不表示所有组合都稳定。',
    art: <g>
      <Text x={360} y={42} color={purple} size={22}>{name} {symbol} · 原子核</Text>
      <circle cx={360} cy={205} r={104} fill="#ede9fe" stroke="#c4b5fd" strokeWidth={2} />
      {Array.from({ length: count }, (_, i) => {
        const a = i * 2.39996, r = count === 1 ? 0 : 76 * Math.sqrt((i + 0.5) / count);
        const proton = Math.floor((i + 1) * protons / count) > Math.floor(i * protons / count);
        return <Dot key={i} x={360 + r * Math.cos(a)} y={205 + r * Math.sin(a)} r={13} color={proton ? red : blue} />;
      })}
      <Legend x={205} y={354} color={red}>质子 {protons}</Legend>
      <Legend x={385} y={354} color={blue}>中子 {neutrons}</Legend>
      <Text x={360} y={396} color={purple}>质量数 = {protons} + {neutrons} = {count}</Text>
    </g>,
  };
}
function ion(p: Values): Scene {
  const [symbol, name, z] = elements[[10, 11, 16, 7][round(p, 'element', 0)] ?? 10];
  const charge = round(p, 'charge', 0), electrons = z - charge;
  const shells = [Math.min(electrons, 2), Math.min(Math.max(electrons - 2, 0), 8),
    Math.min(Math.max(electrons - 10, 0), 8), Math.max(electrons - 18, 0)].filter(n => n > 0);
  const signed = charge > 0 ? '+' + charge : String(charge);
  return {
    readout: name + ' · 质子 ' + z + ' · 电子 ' + electrons + ' · 电荷 ' + signed,
    note: '圆环按简化电子层模型绘制。可选电荷用于计数练习，并非每种组合都能稳定存在。',
    art: <g>
      <circle cx={310} cy={205} r={31} fill="#fce7f3" stroke={red} strokeWidth={2} />
      <Text x={310} y={211} color={red} size={19}>{symbol}</Text>
      {shells.map((n, s) => <g key={s}>
        <circle cx={310} cy={205} r={60 + 47 * s} fill="none" stroke="#94a3b8" strokeWidth={2} />
        {Array.from({ length: n }, (_, i) => {
          const a = 2 * Math.PI * i / n - Math.PI / 2, r = 60 + 47 * s;
          return <Dot key={i} x={310 + r * Math.cos(a)} y={205 + r * Math.sin(a)} r={7} color={blue} />;
        })}
      </g>)}
      <Text x={530} y={138} color={red}>质子 {z}</Text>
      <Text x={530} y={182} color={blue}>电子 {electrons}</Text>
      <Text x={530} y={226} color={purple}>净电荷 {signed}</Text>
      <Text x={530} y={270} size={14}>{charge === 0 ? '中性原子' : charge > 0 ? '阳离子示意' : '阴离子示意'}</Text>
      <Text x={360} y={400}>电荷数 = 质子数 − 电子数</Text>
    </g>,
  };
}

type Molecule = { formula: string; name: string; atoms: [string, number, number][]; bonds: [number, number][]; count: string };
const molecules: Molecule[] = [
  { formula: 'H₂O', name: '水', atoms: [['O',360,159],['H',286,222],['H',434,222]], bonds: [[0,1],[0,2]], count: '2 个氢 · 1 个氧' },
  { formula: 'CO₂', name: '二氧化碳', atoms: [['C',360,185],['O',259,185],['O',461,185]], bonds: [[0,1],[0,2]], count: '1 个碳 · 2 个氧' },
  { formula: 'O₂', name: '氧气', atoms: [['O',310,185],['O',410,185]], bonds: [[0,1]], count: '2 个氧' },
  { formula: 'NH₃', name: '氨', atoms: [['N',360,155],['H',280,223],['H',360,249],['H',440,223]], bonds: [[0,1],[0,2],[0,3]], count: '1 个氮 · 3 个氢' },
];
const atomColor: Record<string, string> = { H: '#64748b', O: red, C: '#475569', N: blue };
function molecule(p: Values): Scene {
  const m = molecules[round(p, 'molecule', 0)] ?? molecules[0];
  return {
    readout: m.name + ' ' + m.formula + ' · ' + m.count,
    note: '圆球和连线用于表示原子与连接关系，大小和空间结构经过简化。',
    art: <g>
      <Text x={360} y={42} color={purple} size={23}>{m.name} {m.formula}</Text>
      {m.bonds.map(([a,b], i) => <line key={i} x1={m.atoms[a][1]} y1={m.atoms[a][2]} x2={m.atoms[b][1]} y2={m.atoms[b][2]} stroke="#94a3b8" strokeWidth={12} />)}
      {m.atoms.map(([symbol,x,y], i) => <g key={i}>
        <circle cx={x} cy={y} r={symbol === 'H' ? 27 : 36} fill={atomColor[symbol]} stroke="#fff" strokeWidth={3} />
        <Text x={x} y={y + 7} color="#ffffff" size={22}>{symbol}</Text>
      </g>)}
      <Text x={360} y={352} color={green} size={20}>{m.count}</Text>
    </g>,
  };
}
function periodic(p: Values): Scene {
  const z = round(p, 'atomicNumber', 8), e = elements[z - 1] ?? elements[7];
  const x = (group: number) => 30 + (group - 1) * 37;
  const y = (period: number) => 73 + (period - 1) * 66;
  return {
    readout: e[1] + ' ' + e[0] + ' · 第 ' + e[4] + ' 周期 · 第 ' + e[5] + ' 族',
    note: '显示周期表前 20 号元素的位置。横行是周期，纵列是族。',
    art: <g>
      <Text x={360} y={37} color={purple} size={19}>前 20 号元素</Text>
      {elements.map(([symbol, name, n, , period, group]) => <g key={n} data-diagram-fixed="">
        <rect x={x(group)} y={y(period)} width={35} height={59} rx={5}
          fill={n === z ? purple : '#ede9fe'} stroke={n === z ? '#5b21b6' : '#c4b5fd'} />
        <Text x={x(group) + 17.5} y={y(period) + 15} size={11} color={n === z ? '#ffffff' : ink}>{n}</Text>
        <Text x={x(group) + 17.5} y={y(period) + 36} size={15} color={n === z ? '#ffffff' : purple}>{symbol}</Text>
        <Text x={x(group) + 17.5} y={y(period) + 51} size={11} color={n === z ? '#ffffff' : ink}>{name}</Text>
      </g>)}
      <Text x={360} y={391} color={purple} size={20}>当前元素 {e[1]} {e[0]}</Text>
    </g>,
  };
}
const reactions = [
  { formulas: ['H₂','O₂','H₂O'], counts: [{ H: 2, O: 0 },{ H: 0, O: 2 },{ H: 2, O: 1 }], keys: ['H','O'] },
  { formulas: ['C','O₂','CO₂'], counts: [{ C: 1, O: 0 },{ C: 0, O: 2 },{ C: 1, O: 2 }], keys: ['C','O'] },
  { formulas: ['Mg','O₂','MgO'], counts: [{ Mg: 1, O: 0 },{ Mg: 0, O: 2 },{ Mg: 1, O: 1 }], keys: ['Mg','O'] },
] as const;
function balance(p: Values): Scene {
  const r = reactions[round(p, 'reaction', 0)] ?? reactions[0];
  const a = round(p, 'left', 1), b = round(p, 'oxygen', 1), c = round(p, 'product', 1);
  const counts = r.keys.map(key => {
    const n = (i: number) => (r.counts[i] as Record<string, number>)[key] ?? 0;
    return { key, left: a * n(0) + b * n(1), right: c * n(2) };
  });
  const balanced = counts.every(n => n.left === n.right);
  return {
    readout: balanced ? '各元素原子数相等 · 已配平' : '原子数尚未全部相等',
    note: '调整式前系数时，每个化学式中的原子个数保持不变。这里检查原子数，不表示反应条件。',
    art: <g>
      <Text x={360} y={55} color={purple} size={25}>{a}{r.formulas[0]} + {b}{r.formulas[1]} → {c}{r.formulas[2]}</Text>
      <Text x={230} y={116} color={blue}>反应前</Text><Text x={490} y={116} color={green}>反应后</Text>
      {counts.map(({ key, left, right }, i) => <g key={key} data-diagram-fixed="">
        <rect x={93} y={143 + i * 85} width={534} height={67} rx={12} fill={left === right ? '#dcfce7' : '#f1f5f9'} />
        <Text x={143} y={183 + i * 85} color={purple}>{key}</Text>
        <Text x={270} y={183 + i * 85} color={blue} size={22}>{left}</Text>
        <Text x={360} y={183 + i * 85} color={left === right ? green : amber}>{left === right ? '=' : '≠'}</Text>
        <Text x={490} y={183 + i * 85} color={green} size={22}>{right}</Text>
      </g>)}
      <Text x={360} y={385} color={balanced ? green : amber}>{balanced ? '满足原子数守恒' : '继续调整式前系数'}</Text>
    </g>,
  };
}
function conservation(p: Values): Scene {
  const a = val(p, 'massA', 40), b = val(p, 'massB', 30), total = a + b;
  return {
    readout: '反应前 ' + total.toFixed(1) + ' g · 反应后 ' + total.toFixed(1) + ' g',
    note: '假设系统封闭且计入所有物质。反应后的分段只表示总质量，不表示各生成物的质量。',
    art: <g>
      <Text x={85} y={78} anchor="start" color={blue}>反应前 · 两部分物质</Text>
      <rect x={85} y={101} width={550 * a / 200} height={40} rx={5} fill={blue} />
      <rect x={85 + 550 * a / 200} y={101} width={550 * b / 200} height={40} rx={5} fill={amber} />
      <Text x={85} y={171} anchor="start" size={14}>A {a.toFixed(1)} g · B {b.toFixed(1)} g</Text>
      <Text x={85} y={240} anchor="start" color={green}>反应后 · 所有物质</Text>
      <rect x={85} y={260} width={550 * total / 200} height={40} rx={5} fill={green} />
      <Text x={85} y={332} anchor="start" size={14}>总质量 {total.toFixed(1)} g</Text>
      <Text x={360} y={392} color={purple}>封闭系统总质量保持不变</Text>
    </g>,
  };
}
const formulas = [
  { name: 'H₂O', parts: [['H',2,1],['O',1,16]] },
  { name: 'CO₂', parts: [['C',1,12],['O',2,16]] },
  { name: 'NaCl', parts: [['Na',1,23],['Cl',1,35.5]] },
  { name: 'CaCO₃', parts: [['Ca',1,40],['C',1,12],['O',3,16]] },
] as const;
function formula(p: Values): Scene {
  const f = formulas[round(p, 'formula', 0)] ?? formulas[0];
  const total = f.parts.reduce((s, [,n,m]) => s + n * m, 0);
  return {
    readout: f.name + ' · 相对质量 ' + total,
    note: '使用常见的近似相对原子质量。分子物质对应相对分子质量，离子化合物对应相对式量。',
    art: <g>
      <Text x={360} y={45} color={purple} size={24}>{f.name}</Text>
      {f.parts.map(([symbol,n,m], i) => <g key={symbol}>
        <Text x={75} y={111 + i * 79} anchor="start" color={[purple,blue,amber][i]}>{symbol}</Text>
        <Bar x={135} y={92 + i * 79} width={370} fraction={n * m / total} color={[purple,blue,amber][i]} />
        <Text x={535} y={111 + i * 79} anchor="start" size={15}>{n} × {m} = {n * m}</Text>
      </g>)}
      <Text x={360} y={385} color={green} size={21}>各项相加 = {total}</Text>
    </g>,
  };
}
function concentration(p: Values): Scene {
  const solute = val(p, 'solute', 20), water = val(p, 'water', 100), total = solute + water, fraction = solute / total;
  return {
    readout: '溶液 ' + total.toFixed(1) + ' g · 溶质质量分数 ' + (fraction * 100).toFixed(1) + '%',
    note: '假设溶质全部溶解。下方条形按溶液中溶质和水的质量比例绘制。',
    art: <g>
      <Text x={360} y={55} color={purple} size={20}>溶液总质量 {total.toFixed(1)} g</Text>
      <path d="M221 92 V278 Q221 293 241 293 H479 Q499 293 499 278 V92" stroke="#64748b" strokeWidth={4} fill="#f1f5f9" />
      <rect x={229} y={142} width={262} height={141} rx={8} fill="#bae6fd" />
      {Array.from({ length: Math.round(fraction * 100) }, (_, i) => {
        const x = 242 + ((i * 47) % 235), y = 153 + ((i * 31) % 119);
        return <Dot key={i} x={x} y={y} r={4} color={purple} />;
      })}
      <rect x={90} y={330} width={540} height={25} rx={5} fill={blue} />
      {fraction > 0 && <rect x={90} y={330} width={540 * fraction} height={25} rx={4} fill={purple} />}
      <Legend x={140} y={390} color={purple}>溶质 {solute.toFixed(1)} g</Legend>
      <Legend x={407} y={390} color={blue}>水 {water.toFixed(1)} g</Legend>
    </g>,
  };
}
function solubility(p: Values): Scene {
  const s = val(p, 'solubility', 30), water = val(p, 'water', 100), added = val(p, 'added', 40);
  const limit = s * water / 100, dissolved = Math.min(limit, added), remaining = Math.max(0, added - limit);
  const scale = Math.max(120, limit, added);
  return {
    readout: '溶解 ' + dissolved.toFixed(1) + ' g · 剩余固体 ' + remaining.toFixed(1) + ' g',
    note: '模型假设温度固定且已达溶解平衡，给定溶解度以每 100 克水为基准。',
    art: <g>
      <Text x={360} y={42} color={purple}>给定溶解度 {s.toFixed(1)} g / 100 g 水</Text>
      <Text x={85} y={105} anchor="start">最多可溶解 {limit.toFixed(1)} g</Text>
      <Bar x={85} y={119} width={550} fraction={limit / scale} color={blue} />
      <Text x={85} y={213} anchor="start">实际溶解 {dissolved.toFixed(1)} g</Text>
      <Bar x={85} y={227} width={550} fraction={dissolved / scale} color={green} />
      <Text x={85} y={321} anchor="start">剩余固体 {remaining.toFixed(1)} g</Text>
      <Bar x={85} y={335} width={550} fraction={remaining / scale} color={amber} />
      <Text x={635} y={394} anchor="end" color={purple}>{added < limit ? '未达饱和' : '达到饱和'}</Text>
    </g>,
  };
}
function ph(p: Values): Scene {
  const value = val(p, 'ph', 5);
  const colors = ['#dc2626','#ef4444','#f97316','#f59e0b','#eab308','#a3b839','#4d9b47','#16a34a','#0d9488','#0891b2','#0284c7','#2563eb','#4f46e5','#7c3aed','#9333ea','#a21caf'];
  return {
    readout: 'pH ' + value.toFixed(1) + ' · ' + (value < 7 ? '酸性' : value > 7 ? '碱性' : '中性'),
    note: '按 25°C 常见稀水溶液示意。色带仅帮助定位，颜色不代表实际溶液颜色。',
    art: <g>
      <Text x={360} y={65} color={purple} size={24}>pH 标度</Text>
      {colors.map((color, i) => <g key={i}>
        <rect x={52 + i * 41} y={151} width={41} height={48} fill={color} />
        <Text x={72.5 + i * 41} y={224} size={12}>{i}</Text>
      </g>)}
      <path d={'M' + (72.5 + value * 41) + ' 144 l-8 -15 h16 Z'} fill={ink} />
      <Text x={360} y={107} color={purple} size={21}>当前 pH {value.toFixed(1)}</Text>
      <Text x={130} y={270} color={red}>酸性</Text><Text x={360} y={270} color={green}>中性</Text>
      <Text x={588} y={270} color={purple}>碱性</Text>
      <Text x={360} y={355}>氢离子浓度近似值 {Math.pow(10, -value).toExponential(2)} mol/L</Text>
    </g>,
  };
}
function neutral(p: Values): Scene {
  const h = val(p, 'hydrogen', 6), oh = val(p, 'hydroxide', 4), used = Math.min(h, oh);
  const rows = [['氢离子 H⁺', h, h - used, red], ['氢氧根 OH⁻', oh, oh - used, blue]] as const;
  return {
    readout: '结合 ' + used.toFixed(1) + ' 份 · 剩余 H⁺ ' + (h - used).toFixed(1) + ' · OH⁻ ' + (oh - used).toFixed(1),
    note: '每份代表相同数量的离子，按一比一结合生成水。实际溶液的酸碱性还受具体物质影响。',
    art: <g>
      <Text x={360} y={48} color={purple}>H⁺ + OH⁻ → H₂O</Text>
      {rows.map(([name, initial, remaining, color], i) => <g key={name}>
        <Text x={72} y={113 + i * 126} anchor="start" color={color}>{name} · 初始 {initial.toFixed(1)} 份</Text>
        {Array.from({ length: 10 }, (_, j) => <rect key={j} x={72 + j * 58} y={130 + i * 126} width={49} height={34} rx={6}
          fill={j < remaining ? color : j < initial ? '#a7f3d0' : pale} />)}
      </g>)}
      <Legend x={145} y={388} color={green}>绿色为已结合部分</Legend>
      <Text x={575} y={388} color={purple}>结合 {used.toFixed(1)} 份</Text>
    </g>,
  };
}
function rate(p: Values): Scene {
  const t = val(p, 'temperature', 5), c = val(p, 'concentration', 5), count = Math.round(c * 4);
  const index = (t + 1) / 11 * c / 10;
  return {
    readout: '温度示意 ' + t.toFixed(1) + ' · 浓度示意 ' + c.toFixed(1) + ' · 相对趋势 ' + (index * 100).toFixed(0),
    note: '粒子数量和运动速度用于定性示意。趋势值由模型设定，不能用于预测实际反应速率。',
    art: <g>
      <rect x={86} y={66} width={548} height={237} rx={18} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={2} />
      {Array.from({ length: count }, (_, i) => {
        const x = 112 + ((i * 83 + 17) % 495), y = 91 + ((i * 53 + 13) % 185);
        return <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? blue : purple}
          className="chem-particle" style={{ animationDuration: (2.8 - t * 0.19) + 's', animationDelay: (-i * 0.13) + 's',
            '--chem-direction': i % 2 ? '1' : '-1' } as React.CSSProperties} />;
      })}
      <Text x={85} y={344} anchor="start" color={purple}>相对趋势示意</Text>
      <Bar x={85} y={360} width={550} fraction={index} color={purple} />
      <Text x={635} y={407} anchor="end" size={13}>数值越高表示模型中的反应趋势越快</Text>
    </g>,
  };
}
function sceneFor(id: ChemistryId, p: Values): Scene {
  switch (id) {
    case 'chem-atom': return atom(p);
    case 'chem-ion': return ion(p);
    case 'chem-molecule': return molecule(p);
    case 'chem-periodic': return periodic(p);
    case 'chem-balance': return balance(p);
    case 'chem-conservation': return conservation(p);
    case 'chem-formula': return formula(p);
    case 'chem-concentration': return concentration(p);
    case 'chem-solubility': return solubility(p);
    case 'chem-ph': return ph(p);
    case 'chem-neutral': return neutral(p);
    case 'chem-rate': return rate(p);
  }
}
export function createChemistryCanvas(id: ChemistryId): React.FC<TopicCanvasProps> {
  const Canvas: React.FC<TopicCanvasProps> = ({ params, presetNote, isQuestSolved }) => {
    const scene = sceneFor(id, params);
    return <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm sm:text-base font-bold text-amber-300" aria-live="off">
        {scene.readout} {isQuestSolved && <span className="text-emerald-300 text-xs"> · 已达成目标</span>}
      </div>
      <p className="rounded-2xl bg-[#F1F0EB] px-4 py-3 text-sm text-slate-700">{presetNote || scene.note}</p>
      <div className="rounded-2xl border border-slate-200 bg-[#F8F9F7] p-2 sm:p-3">
        <svg viewBox="0 0 720 420" className="w-full h-auto block" role="img" aria-label={scene.readout}>{scene.art}</svg>
      </div>
    </div>;
  };
  Canvas.displayName = 'ChemistryCanvas(' + id + ')';
  return Canvas;
}
