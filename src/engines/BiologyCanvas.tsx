import React from 'react';
import type { TopicCanvasProps } from '../types/sandbox';
import type { BiologyId } from '../modules/biology/catalog';

type Values = Record<string, number>;
type Scene = { art: React.ReactNode; readout: string; note: string };
const green = '#059669';
const blue = '#0284c7';
const amber = '#d97706';
const rose = '#e11d48';
const ink = '#334155';
const pale = '#e2e8f0';
const val = (p: Values, key: string, fallback: number) => p[key] ?? fallback;

function Label({ x, y, children, color = ink, size = 15, anchor = 'middle' }: {
  x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end';
}) {
  return <text x={x} y={y} fill={color} fontSize={size} fontWeight="600" textAnchor={anchor}>{children}</text>;
}

function Arrow({ x1, y1, x2, y2, color = blue, width = 3 }: {
  x1: number; y1: number; x2: number; y2: number; color?: string; width?: number;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const backX = x2 - 11 * Math.cos(angle);
  const backY = y2 - 11 * Math.sin(angle);
  const px = 5 * Math.sin(angle);
  const py = -5 * Math.cos(angle);
  return <g>
    <line x1={x1} y1={y1} x2={backX} y2={backY} stroke={color} strokeWidth={width} strokeLinecap="round" />
    <polygon points={`${x2},${y2} ${backX + px},${backY + py} ${backX - px},${backY - py}`} fill={color} />
    <line className="experiment-flow" x1={x1} y1={y1} x2={backX} y2={backY} stroke="#fff" strokeWidth={1.5} strokeDasharray="5 12" />
  </g>;
}

function Sun({ x, y, intensity }: { x: number; y: number; intensity: number }) {
  return <g opacity={0.35 + intensity * 0.065}>
    {Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      return <line key={i} x1={x + 25 * Math.cos(a)} y1={y + 25 * Math.sin(a)}
        x2={x + 36 * Math.cos(a)} y2={y + 36 * Math.sin(a)} stroke={amber} strokeWidth={3} />;
    })}
    <circle cx={x} cy={y} r={19} fill="#fbbf24" />
  </g>;
}

function cell(p: Values): Scene {
  const plant = val(p, 'plant', 0) === 1;
  const focus = Math.round(val(p, 'focus', 0));
  const names = ['细胞膜', '细胞核', '细胞质'];
  return {
    readout: `${plant ? '植物细胞' : '动物细胞'} · 观察${names[focus]}`,
    note: plant ? '典型绿色植物细胞有细胞壁、液泡和叶绿体，具体结构因细胞类型而异。' : '典型动物细胞有细胞膜、细胞质和细胞核，没有细胞壁和叶绿体。',
    art: <g>
      {plant ? <>
        <rect x={174} y={62} width={372} height={286} rx={38} fill="#bbf7d0" stroke="#15803d" strokeWidth={8} />
        <rect x={185} y={73} width={350} height={264} rx={29} fill="#dcfce7" stroke={focus === 0 ? rose : green} strokeWidth={focus === 0 ? 4 : 2} />
        <ellipse cx={402} cy={211} rx={100} ry={82} fill="#e0f2fe" stroke={blue} strokeWidth={2} />
        {[[222,105],[292,103],[462,104],[511,166],[489,302],[310,309]].map(([x,y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(-20)`}>
          <ellipse rx={18} ry={9} fill="#16a34a" stroke="#166534" strokeWidth={1.5} />
          <path d="M-11 0 H11 M-7 -4 H7 M-7 4 H7" stroke="#bbf7d0" strokeWidth={1.5} />
        </g>)}
      </> : <path d="M183 199 C180 97 269 55 369 65 C493 61 550 127 540 225 C534 311 455 355 345 346 C237 350 180 290 183 199Z"
        fill="#dbeafe" stroke={focus === 0 ? rose : blue} strokeWidth={focus === 0 ? 5 : 3} />}
      <ellipse cx={plant ? 257 : 330} cy={199} rx={42} ry={36} fill="#ddd6fe" stroke={focus === 1 ? rose : '#7c3aed'} strokeWidth={focus === 1 ? 4 : 2} />
      <circle cx={plant ? 257 : 330} cy={199} r={12} fill="#a78bfa" />
      {focus === 2 && <ellipse cx={plant ? 328 : 444} cy={plant ? 150 : 225} rx={23} ry={18} fill="none" stroke={rose} strokeWidth={3} strokeDasharray="5 3" />}
      <Label x={35} y={108} anchor="start" color={blue}>细胞膜</Label>
      <path d="M100 111 L170 133" stroke={blue} strokeWidth={1.5} fill="none" />
      <Label x={35} y={199} anchor="start" color="#7c3aed">细胞核</Label>
      <path d={`M100 203 L${plant ? 213 : 286} 203`} stroke="#7c3aed" strokeWidth={1.5} />
      <Label x={360} y={386} color={green}>{plant ? '细胞壁 · 液泡 · 叶绿体' : '细胞质中分布着多种结构'}</Label>
    </g>,
  };
}

function osmosis(p: Values): Scene {
  const outside = val(p, 'outside', 3), time = val(p, 'time', 5);
  const direction = outside === 5 ? 0 : outside < 5 ? 1 : -1;
  const radius = 86 + direction * time * Math.abs(outside - 5) * 0.85;
  return {
    readout: direction === 0 ? '两侧浓度相同 · 净移动约为零' : direction > 0 ? '水净移入细胞 · 细胞体积增大' : '水净移出细胞 · 细胞体积减小',
    note: '蓝色箭头表示水的净移动方向，圆点表示溶质。体积变化仅为示意。',
    art: <g>
      <Label x={360} y={35} color={blue}>外液浓度 {outside.toFixed(1)} · 细胞内初始浓度 5</Label>
      {Array.from({ length: Math.round(outside * 4) }, (_, i) => {
        const a = i * 2.39996, r = 137 + (i % 4) * 21;
        return <circle key={i} cx={360 + r * Math.cos(a)} cy={205 + r * 0.78 * Math.sin(a)} r={3.5} fill={amber} opacity={0.75} />;
      })}
      <circle cx={360} cy={205} r={radius} fill="#e0f2fe" stroke={blue} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = i * 2.39996, r = Math.sqrt((i + 1) / 13) * radius * 0.78;
        return <circle key={i} cx={360 + r * Math.cos(a)} cy={205 + r * Math.sin(a)} r={4} fill={amber} />;
      })}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((a, i) => {
        const inner = radius + 8, outer = radius + 38;
        const from = direction > 0 ? outer : inner, to = direction > 0 ? inner : outer;
        return direction ? <Arrow key={i} x1={360 + from * Math.cos(a)} y1={205 + from * Math.sin(a)}
          x2={360 + to * Math.cos(a)} y2={205 + to * Math.sin(a)} /> : null;
      })}
      <Label x={360} y={394} color={blue}>观察进度 {time.toFixed(1)}</Label>
    </g>,
  };
}

function photosynthesis(p: Values): Scene {
  const light = val(p, 'light', 6), co2 = val(p, 'co2', 4), rate = Math.min(light, co2, 8);
  return {
    readout: `示意光合速率 ${rate.toFixed(1)} / 8`, note: '其他条件固定，模型用光照、二氧化碳和上限中的最小值表示限制。真实速率受更多因素影响。',
    art: <g>
      <Sun x={90} y={81} intensity={light} />
      <Label x={90} y={140} color={amber}>光照 {light.toFixed(1)}</Label>
      {light > 0 && [0, 1, 2].map(i => <Arrow key={i} x1={135} y1={84 + i * 27} x2={237} y2={135 + i * 22} color="#eab308" width={1 + light / 4} />)}
      <path d="M243 263 Q260 98 474 94 Q481 262 243 263Z" fill="#86efac" stroke="#15803d" strokeWidth={3} />
      <path d="M218 289 Q343 199 455 113 M307 224 L300 168 M353 188 L409 185" stroke="#15803d" strokeWidth={3} fill="none" />
      {co2 > 0 && <Arrow x1={574} y1={115} x2={475} y2={150} color={blue} width={1 + co2 / 4} />}
      <Label x={588} y={98} color={blue}>CO₂ {co2.toFixed(1)}</Label>
      {rate > 0 && <Arrow x1={474} y1={220} x2={572} y2={242} color={green} width={1 + rate / 3} />}
      <Label x={598} y={268} color={green}>O₂ {rate.toFixed(1)}</Label>
      <rect x={150} y={336} width={420} height={20} rx={10} fill={pale} />
      <rect x={150} y={336} width={420 * rate / 8} height={20} rx={10} fill={green} />
      <Label x={360} y={390} color={green}>相对速率 {rate.toFixed(1)} / 8</Label>
    </g>,
  };
}

function plantTransport(p: Values): Scene {
  const light = val(p, 'light', 5), humidity = val(p, 'humidity', 5);
  const drive = light * (1 - humidity / 10);
  return {
    readout: `蒸腾驱动示意 ${drive.toFixed(1)} / 10`, note: '模型假设其他条件相同，光照和空气湿度共同影响水分散失。',
    art: <g>
      <rect x={115} y={310} width={490} height={63} rx={12} fill="#e7d4b5" />
      <path d="M360 315 V115" stroke="#15803d" strokeWidth={16} strokeLinecap="round" />
      {[[260,150,-1],[465,112,1],[275,220,-1],[447,192,1]].map(([x,y,dir],i) => <g key={i}>
        <path d={`M360 ${y + 28} Q${x} ${y + 48} ${x} ${y} Q${x + dir * 24} ${y - 33} ${x + dir * 65} ${y - 20} Q${x + dir * 44} ${y + 14} ${x} ${y} L360 ${y + 28}`}
          fill="#86efac" stroke="#15803d" strokeWidth={2.5} />
        {drive > 0 && <Arrow x1={x + dir * 48} y1={y - 20} x2={x + dir * (50 + drive * 3)} y2={y - 43 - drive * 2} color={blue} width={1.5 + drive / 4} />}
      </g>)}
      <path d="M360 310 Q333 337 291 355 M360 310 Q390 343 430 358 M360 315 L359 368 M337 334 L319 367 M388 337 L400 370"
        fill="none" stroke="#92400e" strokeWidth={5} strokeLinecap="round" />
      {drive > 0 && <Arrow x1={360} y1={303} x2={360} y2={126} color="#38bdf8" width={2 + drive / 3} />}
      <Sun x={95} y={74} intensity={light} />
      <Label x={95} y={130} color={amber}>光照 {light.toFixed(1)}</Label>
      <Label x={589} y={76} color={blue}>湿度 {humidity.toFixed(1)}</Label>
      <Label x={360} y={402} color={blue}>根吸水 · 茎向上运输 · 叶片散失水汽</Label>
    </g>,
  };
}

function respiration(p: Values): Scene {
  const oxygen = val(p, 'oxygen', 5), demand = val(p, 'demand', 7), provided = Math.min(oxygen, demand);
  return {
    readout: `有氧供能示意 ${provided.toFixed(1)} · 需求 ${demand.toFixed(1)}`,
    note: '示意条表示有氧过程满足需求的部分，实际供能还受底物等条件影响。',
    art: <g>
      <ellipse cx={360} cy={183} rx={240} ry={125} fill="#e0f2fe" stroke={blue} strokeWidth={3} />
      <path d="M235 176 C225 111 313 98 374 125 C454 101 502 143 489 194 C476 246 392 250 330 226 C264 248 228 217 235 176Z"
        fill="#fed7aa" stroke={amber} strokeWidth={3} />
      <path d="M256 174 Q273 124 291 175 T326 174 T361 174 T396 174 T431 174 T469 170" fill="none" stroke="#c2410c" strokeWidth={4} />
      {Array.from({ length: Math.round(oxygen) }, (_, i) => {
        const a = i * 2.39996;
        return <circle key={i} cx={360 + 185 * Math.cos(a)} cy={183 + 94 * Math.sin(a)} r={5} fill={blue} />;
      })}
      <Label x={360} y={42} color={amber}>线粒体结构示意</Label>
      <rect x={170} y={342} width={380} height={22} rx={11} fill={pale} />
      <rect x={170} y={342} width={380 * provided / 10} height={22} rx={11} fill={green} />
      <line x1={170 + 38 * demand} x2={170 + 38 * demand} y1={334} y2={372} stroke={rose} strokeWidth={3} />
      <Label x={360} y={400} color={green}>绿色为有氧供能，红线为需求</Label>
    </g>,
  };
}

function breathing(p: Values): Scene {
  const progress = val(p, 'inhalation', 0) / 10;
  const bottom = 291 + progress * 49;
  return {
    readout: progress < 0.05 ? '呼气末 · 胸腔相对较小' : progress > 0.95 ? '吸气末 · 胸腔相对增大' : '吸气进度 · 膈肌位置下降',
    note: '图中膈肌运动和肺形变化经过简化。气流由肺内与外界的压力差推动。',
    art: <g>
      <path d={`M220 92 Q170 161 199 ${bottom} Q360 ${bottom + 39} 521 ${bottom} Q550 161 500 92 Q360 49 220 92Z`}
        fill="#f1f5f9" stroke="#94a3b8" strokeWidth={3} />
      <path d="M360 44 V126 M360 115 L310 152 M360 115 L410 152" fill="none" stroke="#64748b" strokeWidth={13} strokeLinecap="round" />
      {[ -1, 1 ].map(dir => <g key={dir} transform={`translate(${360 + dir * (68 + progress * 10)} 199) scale(${dir} 1)`}>
        <path d={`M-20 -66 Q${38 + progress * 12} -87 ${46 + progress * 12} -20 Q${61 + progress * 12} ${48 + progress * 14} 19 ${75 + progress * 16} Q-22 78 -28 16Z`}
          fill="#fda4af" stroke="#be123c" strokeWidth={2.5} />
      </g>)}
      <path d={`M199 ${bottom} Q360 ${bottom - 68 + progress * 58} 521 ${bottom}`} fill="none" stroke={green} strokeWidth={8} strokeLinecap="round" />
      {progress > 0 && <Arrow x1={360} y1={15} x2={360} y2={95} color={blue} width={2 + progress * 3} />}
      <Label x={95} y={177} color="#be123c">肺</Label><path d="M111 173 L247 173" stroke="#be123c" strokeWidth={1.5} />
      <Label x={610} y={bottom + 8} color={green}>膈肌</Label><path d={`M578 ${bottom + 3} L525 ${bottom}`} stroke={green} strokeWidth={1.5} />
      <Label x={360} y={395} color={green}>膈肌位置随吸气进度下降</Label>
    </g>,
  };
}

function circulation(p: Values): Scene {
  const stage = Math.round(val(p, 'stage', 0));
  const names = ['肺动脉 · 右心室到肺', '肺静脉 · 肺到左心房', '主动脉 · 左心室到身体', '体静脉 · 身体到右心房'];
  const routes = ['M255 183 H139 V76 H272', 'M448 76 H582 V183 H465', 'M465 223 H617 V335 H448', 'M272 335 H103 V223 H255'];
  return {
    readout: names[stage], note: '蓝色表示含氧相对较少，红色表示含氧相对较多。路线省略了部分心腔和血管。',
    art: <g>
      {routes.map((d, i) => <path key={i} d={d} fill="none" stroke={i === 0 || i === 3 ? blue : rose}
        strokeWidth={stage === i ? 8 : 4} opacity={stage === i ? 1 : 0.42} strokeLinecap="round" strokeLinejoin="round" />)}
      <Arrow x1={175} y1={76} x2={221} y2={76} color={blue} />
      <Arrow x1={582} y1={109} x2={582} y2={150} color={rose} />
      <Arrow x1={617} y1={262} x2={617} y2={303} color={rose} />
      <Arrow x1={103} y1={300} x2={103} y2={259} color={blue} />
      <rect x={272} y={40} width={176} height={72} rx={20} fill="#fce7f3" stroke="#be185d" strokeWidth={2} />
      <Label x={360} y={83} color="#9d174d">肺</Label>
      <rect x={255} y={154} width={102} height={100} rx={20} fill="#dbeafe" stroke={blue} strokeWidth={2} />
      <rect x={363} y={154} width={102} height={100} rx={20} fill="#ffe4e6" stroke={rose} strokeWidth={2} />
      <Label x={306} y={198} color={blue}>右心</Label><Label x={414} y={198} color={rose}>左心</Label>
      <Label x={306} y={222} size={12}>房 → 室</Label><Label x={414} y={222} size={12}>房 → 室</Label>
      <rect x={272} y={299} width={176} height={72} rx={20} fill="#dcfce7" stroke={green} strokeWidth={2} />
      <Label x={360} y={342} color={green}>身体组织</Label>
      <Label x={360} y={402} color={stage === 0 || stage === 3 ? blue : rose}>{names[stage]}</Label>
    </g>,
  };
}

function reflex(p: Values): Scene {
  const stage = Math.round(val(p, 'stage', 0));
  const names = ['感受器', '传入神经', '神经中枢', '传出神经', '效应器'];
  const descriptions = ['接收刺激', '传向中枢', '整合信号', '传向肌肉', '产生反应'];
  return {
    readout: `第 ${stage + 1} 阶段 · ${names[stage]}${descriptions[stage]}`, note: '这是典型脊髓反射的简化路线，实际神经网络更复杂。',
    art: <g>
      {names.map((name, i) => {
        const x = 14 + i * 141;
        return <g key={name}>
          {i < 4 && <Arrow x1={x + 114} y1={192} x2={x + 140} y2={192} color={i < stage ? green : '#94a3b8'} width={3} />}
          <rect x={x} y={144} width={114} height={96} rx={18} fill={i === stage ? '#bbf7d0' : '#f1f5f9'}
            stroke={i === stage ? green : '#94a3b8'} strokeWidth={i === stage ? 4 : 2} />
          <Label x={x + 57} y={184} color={i === stage ? '#047857' : ink} size={15}>{name}</Label>
          <Label x={x + 57} y={211} size={12}>{descriptions[i]}</Label>
        </g>;
      })}
      <Label x={360} y={86} color={green} size={20}>反射弧信号传递</Label>
      <Label x={360} y={318}>切换阶段，沿箭头观察传递顺序</Label>
    </g>,
  };
}

function genetics(p: Values): Scene {
  const types = ['AA', 'Aa', 'aa'];
  const a = types[Math.round(val(p, 'parentA', 1))], b = types[Math.round(val(p, 'parentB', 1))];
  const combine = (x: string, y: string) => x === y ? x + y : 'Aa';
  const cells = [...a].flatMap(x => [...b].map(y => combine(x, y)));
  const dominant = cells.filter(c => c !== 'aa').length;
  return {
    readout: `显性性状 ${(dominant * 25)}% · 隐性性状 ${(4 - dominant) * 25}%`,
    note: '完全显性模型下的理论概率。每个子代的组合独立，实际数量不一定符合比例。',
    art: <g>
      <Label x={360} y={34} color={green}>亲代一 {a} · 亲代二 {b}</Label>
      {[0,1].map(i => <Label key={i} x={326 + i * 90} y={82} color={blue} size={20}>{b[i]}</Label>)}
      {[0,1].map(i => <Label key={i} x={255} y={144 + i * 90} color={amber} size={20}>{a[i]}</Label>)}
      {cells.map((c, i) => <g key={i}>
        <rect x={281 + (i % 2) * 90} y={94 + Math.floor(i / 2) * 90} width={90} height={90}
          fill={c === 'aa' ? '#fef3c7' : '#d1fae5'} stroke="#fff" strokeWidth={3} />
        <Label x={326 + (i % 2) * 90} y={148 + Math.floor(i / 2) * 90} color={c === 'aa' ? amber : green} size={24}>{c}</Label>
      </g>)}
      <Label x={360} y={319} color={green}>AA {cells.filter(c => c === 'AA').length * 25}% · Aa {cells.filter(c => c === 'Aa').length * 25}% · aa {cells.filter(c => c === 'aa').length * 25}%</Label>
    </g>,
  };
}

function foodChain(p: Values): Scene {
  const energy = val(p, 'energy', 600), transfer = val(p, 'transfer', 10) / 100;
  const names = ['生产者', '初级消费者', '次级消费者', '三级消费者'];
  const amounts = names.map((_, i) => energy * Math.pow(transfer, i));
  return {
    readout: `传递比例 ${(transfer * 100).toFixed(1)}% · 下一级 ${amounts[1].toFixed(1)} 单位`,
    note: '条形按生产者能量的比例绘制。每一级传递比例相同是本模型的简化假设。',
    art: <g>
      {names.map((name, i) => <g key={name}>
        <Label x={26} y={90 + i * 77} anchor="start" size={14}>{name}</Label>
        <rect x={145} y={68 + i * 77} width={410} height={28} rx={7} fill={pale} />
        <rect x={145} y={68 + i * 77} width={410 * amounts[i] / energy} height={28} rx={Math.min(7, 205 * amounts[i] / energy)} fill={[green, blue, amber, rose][i]} />
        <Label x={690} y={90 + i * 77} anchor="end" size={15}>{Number(amounts[i].toFixed(2))}</Label>
      </g>)}
      <Label x={360} y={395} color={green}>能量沿营养级逐级减少</Label>
    </g>,
  };
}

function population(p: Values): Scene {
  const initial = val(p, 'initial', 40), capacity = val(p, 'capacity', 300), year = val(p, 'year', 8);
  const pop = (t: number) => capacity / (1 + (capacity / initial - 1) * Math.exp(-0.25 * t));
  const x = (t: number) => 75 + t / 20 * 570, y = (n: number) => 352 - n / 500 * 288;
  const curve = (end: number) => Array.from({ length: 81 }, (_, i) => {
    const t = end * i / 80;
    return `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(pop(t)).toFixed(1)}`;
  }).join(' ');
  return {
    readout: `第 ${year.toFixed(1)} 年 · 预计数量 ${Math.round(pop(year))} · K = ${Math.round(capacity)}`,
    note: '曲线采用固定增长率的逻辑斯蒂模型，真实种群可能波动。',
    art: <g>
      {[0,100,200,300,400,500].map(n => <g key={n}>
        <line x1={75} x2={645} y1={y(n)} y2={y(n)} stroke={pale} />
        <Label x={62} y={y(n) + 5} anchor="end" size={12}>{n}</Label>
      </g>)}
      <path d="M75 64 V352 H645" fill="none" stroke="#64748b" strokeWidth={2} />
      <line x1={75} x2={645} y1={y(capacity)} y2={y(capacity)} stroke={amber} strokeWidth={2} strokeDasharray="7 5" />
      <path d={curve(20)} fill="none" stroke="#a7f3d0" strokeWidth={4} />
      <path d={curve(year)} fill="none" stroke={green} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x(year)} cy={y(pop(year))} r={7} fill={green} stroke="#fff" strokeWidth={2} />
      {[0,5,10,15,20].map(t => <Label key={t} x={x(t)} y={374} size={12}>{t}</Label>)}
      <Label x={75} y={38} anchor="start" color={green}>种群数量</Label>
      <Label x={645} y={405} anchor="end">时间（模型年）</Label>
    </g>,
  };
}

function selection(p: Values): Scene {
  const variant = val(p, 'variant', 50) / 100, a = val(p, 'surviveA', 80) / 100, b = val(p, 'surviveB', 40) / 100;
  const survivedA = variant * a, survivedB = (1 - variant) * b, total = survivedA + survivedB;
  const next = total ? survivedA / total : 0;
  const bars: [string, number][] = [['初始比例', variant], ['存活者比例', next]];
  return {
    readout: total ? `A 的比例 ${Math.round(variant * 100)}% → ${Math.round(next * 100)}%` : '没有存活者 · 无法计算后续比例',
    note: '假设两类变异可遗传且存活者繁殖贡献相同。比例变化发生在种群层面。',
    art: <g>
      <Label x={360} y={45} color={green}>两种可遗传变异的组成</Label>
      {bars.map(([name, ratio], i) => <g key={name}>
        <Label x={70} y={122 + i * 134} anchor="start">{name}</Label>
        <rect x={70} y={139 + i * 134} width={580} height={32} rx={8} fill={pale} />
        {(i === 0 || total > 0) && <>
          <rect x={70} y={139 + i * 134} width={580 * ratio} height={32} rx={Math.min(8, 290 * ratio)} fill={blue} />
          <rect x={70 + 580 * ratio} y={139 + i * 134} width={580 * (1 - ratio)} height={32}
            rx={Math.min(8, 290 * (1 - ratio))} fill={amber} />
        </>}
        <Label x={70} y={195 + i * 134} anchor="start" size={13} color={blue}>
          {i === 1 && !total ? '无存活者' : `A ${Math.round(ratio * 100)}% · B ${Math.round((1 - ratio) * 100)}%`}
        </Label>
      </g>)}
      <Label x={360} y={389} color={ink}>存活比例 A {Math.round(a * 100)}% · B {Math.round(b * 100)}%</Label>
    </g>,
  };
}

function sceneFor(id: BiologyId, p: Values): Scene {
  switch (id) {
    case 'bio-cell': return cell(p);
    case 'bio-osmosis': return osmosis(p);
    case 'bio-photosynthesis': return photosynthesis(p);
    case 'bio-plant-transport': return plantTransport(p);
    case 'bio-respiration': return respiration(p);
    case 'bio-breathing': return breathing(p);
    case 'bio-circulation': return circulation(p);
    case 'bio-reflex': return reflex(p);
    case 'bio-genetics': return genetics(p);
    case 'bio-food-chain': return foodChain(p);
    case 'bio-population': return population(p);
    case 'bio-selection': return selection(p);
  }
}

export function createBiologyCanvas(id: BiologyId): React.FC<TopicCanvasProps> {
  const Canvas: React.FC<TopicCanvasProps> = ({ params, presetNote, isQuestSolved }) => {
    const scene = sceneFor(id, params);
    return <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm sm:text-base font-bold text-amber-300" aria-live="off">
        {scene.readout} {isQuestSolved && <span className="text-emerald-300 text-xs"> · 已达成目标</span>}
      </div>
      <p className="rounded-2xl bg-[#F1F0EB] px-4 py-3 text-sm text-slate-700">{presetNote || scene.note}</p>
      <div className="rounded-2xl border border-slate-200 bg-[#F8F9F7] p-2 sm:p-3">
        <svg viewBox="0 0 720 420" className="w-full h-auto block" role="img" aria-label={scene.readout}>
          {scene.art}
        </svg>
      </div>
    </div>;
  };
  Canvas.displayName = `BiologyCanvas(${id})`;
  return Canvas;
}
