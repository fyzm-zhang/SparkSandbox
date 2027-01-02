import React from 'react';
import type { TopicCanvasProps } from '../types/sandbox';
import type { GeographyId } from '../modules/geography/catalog';

type Values = Record<string, number>;
type Scene = { art: React.ReactNode; readout: string; note: string };
const teal = '#0f766e', blue = '#0284c7', amber = '#d97706', red = '#e11d48', ink = '#334155', pale = '#e2e8f0';
const v = (p: Values, key: string, fallback: number) => p[key] ?? fallback;
const int = (p: Values, key: string, fallback: number) => Math.round(v(p, key, fallback));
const rad = (n: number) => n * Math.PI / 180;
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
const declinations = [0, 23.44, 0, -23.44];
const seasons = ['春分', '夏至', '秋分', '冬至'];
function coord(n: number, positive: string, negative: string) {
  return n === 0 ? '0°' : (n > 0 ? positive : negative) + Math.abs(n) + '°';
}
function T({ x, y, children, color = ink, size = 16, anchor = 'middle' }: {
  x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end';
}) {
  return <text x={x} y={y} fill={color} fontSize={size} fontWeight="600" textAnchor={anchor}>{children}</text>;
}
function Arrow({ x1, y1, x2, y2, color = blue, width = 4 }: {
  x1: number; y1: number; x2: number; y2: number; color?: string; width?: number;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 12 * Math.cos(a), by = y2 - 12 * Math.sin(a);
  return <g><line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
    <polygon points={x2 + ',' + y2 + ' ' + (bx + 6 * Math.sin(a)) + ',' + (by - 6 * Math.cos(a)) + ' ' + (bx - 6 * Math.sin(a)) + ',' + (by + 6 * Math.cos(a))} fill={color} />
    <line className="experiment-flow" x1={x1} y1={y1} x2={bx} y2={by} stroke="#fff" strokeWidth={1.5} strokeDasharray="5 12" />
  </g>;
}
function Bar({ x, y, width, fraction, color }: { x: number; y: number; width: number; fraction: number; color: string }) {
  const f = clamp(fraction, 0, 1);
  return <g><rect x={x} y={y} width={width} height={22} rx={5} fill={pale} />
    {f > 0 && <rect x={x} y={y} width={width * f} height={22} rx={Math.min(5, width * f / 2)} fill={color} />}</g>;
}
// 大陆轮廓仅作经纬网定位背景，省略国界。
const land: number[][][] = [
  [[-168,66],[-143,70],[-126,58],[-125,49],[-116,32],[-105,25],[-96,17],[-84,9],[-78,18],[-82,26],[-80,33],[-66,45],[-59,54],[-80,63],[-105,73],[-137,72]],
  [[-81,12],[-70,11],[-60,7],[-50,0],[-35,-7],[-43,-23],[-54,-34],[-68,-55],[-75,-43],[-71,-20],[-81,-4]],
  [[-53,60],[-43,62],[-22,75],[-30,83],[-51,82],[-63,72]],
  [[-17,36],[0,37],[11,33],[32,31],[43,13],[51,11],[42,-12],[32,-29],[18,-35],[11,-18],[8,0],[-5,5],[-17,15]],
  [[-10,36],[-10,44],[0,50],[10,55],[20,70],[40,68],[55,72],[90,76],[120,73],[146,70],[179,65],[163,55],[141,48],[130,40],[121,30],[109,20],[105,10],[101,2],[96,6],[88,22],[78,8],[68,23],[57,26],[49,32],[40,36],[30,41],[24,35],[16,42],[8,44],[0,38]],
  [[112,-11],[129,-12],[142,-10],[153,-25],[146,-39],[132,-34],[115,-34],[112,-22]],
  [[47,-13],[50,-16],[48,-26],[43,-24]],
  [[-180,-75],[-120,-72],[-60,-68],[0,-74],[60,-68],[120,-72],[180,-75],[180,-90],[-180,-90]],
];
function coordinates(p: Values): Scene {
  const lon = v(p, 'lon', 110), lat = v(p, 'lat', 30);
  const x = (l: number) => 60 + (l + 180) / 360 * 600;
  const y = (l: number) => 44 + (90 - l) / 180 * 300;
  const outline = (points: number[][]) => points.map(([a,b],i) => (i ? 'L' : 'M') + x(a) + ' ' + y(b)).join(' ') + ' Z';
  return {
    readout: coord(lon, '东经', '西经') + ' · ' + coord(lat, '北纬', '南纬'),
    note: '底图采用简化经纬网投影，大陆轮廓仅供定位示意。两端的 180° 经线相接。',
    art: <g>
      <rect x={60} y={44} width={600} height={300} fill="#dbeafe" />
      {land.map((points,i) => <path key={i} d={outline(points)} fill="#a7d6aa" stroke="#6d9e78" strokeWidth={1} />)}
      {[-180,-120,-60,0,60,120,180].map(n => <g key={n} data-diagram-fixed="">
        <line x1={x(n)} x2={x(n)} y1={44} y2={344} stroke={n === 0 ? teal : '#94a3b8'} strokeWidth={n === 0 ? 2 : 1} />
        <T x={x(n)} y={367} size={12}>{n > 0 ? 'E' : n < 0 ? 'W' : ''}{Math.abs(n)}°</T></g>)}
      {[-90,-60,-30,0,30,60,90].map(n => <g key={n} data-diagram-fixed="">
        <line x1={60} x2={660} y1={y(n)} y2={y(n)} stroke={n === 0 ? teal : '#94a3b8'} strokeWidth={n === 0 ? 2 : 1} />
        <T x={50} y={y(n) + 4} anchor="end" size={11}>{n > 0 ? 'N' : n < 0 ? 'S' : ''}{Math.abs(n)}°</T></g>)}
      <circle cx={x(lon)} cy={y(lat)} r={8} fill={red} stroke="#fff" strokeWidth={3} />
      <T x={360} y={404} color={red}>红点为所选坐标 · 横轴经度，纵轴纬度</T>
    </g>,
  };
}
function daynight(p: Values): Scene {
  const lon = v(p, 'lon', 90), sun = v(p, 'sunLon', 0);
  const delta = ((lon - sun + 540) % 360) - 180;
  const time = ((12 + delta / 15) % 24 + 24) % 24;
  const angle = rad(delta), cx = 302, cy = 205, r = 125;
  const x = cx + r * Math.cos(angle), y = cy - r * Math.sin(angle);
  const minutes = Math.round(time * 60) % 1440;
  const h = Math.floor(minutes / 60), m = minutes % 60;
  const state = Math.abs(delta) === 90 ? '晨昏线附近' : Math.abs(delta) < 90 ? '白昼' : '黑夜';
  return {
    readout: '地方太阳时约 ' + String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ' · ' + state,
    note: '从北极上空俯视赤道平面，忽略季节与时间修正。图中位置按赤道上的经度示意。',
    art: <g>
      <defs><clipPath id="geo-day-disk"><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
      <circle cx={cx} cy={cy} r={r} fill="#334155" stroke="#64748b" strokeWidth={2} />
      <rect x={cx} y={cy-r} width={r} height={2*r} fill="#fde68a" clipPath="url(#geo-day-disk)" />
      <line x1={cx} x2={cx} y1={cy-r} y2={cy+r} stroke="#64748b" strokeWidth={2} strokeDasharray="5 4" />
      <circle cx={x} cy={y} r={9} fill={red} stroke="#fff" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={4} fill="#fff" />
      <T x={cx-64} y={cy+6} color="#fff">夜</T><T x={cx+64} y={cy+6} color={amber}>昼</T>
      <circle cx={602} cy={205} r={29} fill="#fbbf24" stroke={amber} strokeWidth={2} />
      {[145,205,265].map(y => <Arrow key={y} x1={560} y1={y} x2={465} y2={y} color={amber} width={3} />)}
      <T x={602} y={260} color={amber}>太阳</T>
      <T x={302} y={377} color={teal}>经度差 {Math.abs(delta)}° · 每 15° 约 1 小时</T>
    </g>,
  };
}
function solar(p: Values, mode: 'seasons' | 'sun'): Scene {
  const season = int(p, 'season', 0), lat = v(p, 'lat', 40), dec = declinations[season] ?? 0;
  const h = 90 - Math.abs(lat - dec);
  const day = 24 * Math.acos(clamp(-Math.tan(rad(lat)) * Math.tan(rad(dec)), -1, 1)) / Math.PI;
  const sx = 230 + 146 * Math.cos(rad(h)), sy = 298 - 146 * Math.sin(rad(h));
  return {
    readout: mode === 'seasons' ? seasons[season] + ' · 直射纬度 ' + coord(dec,'北纬','南纬') + ' · 昼长约 ' + day.toFixed(1) + ' 小时'
      : '正午太阳高度约 ' + h.toFixed(1) + '° · 纬度差 ' + Math.abs(lat - dec).toFixed(1) + '°',
    note: mode === 'seasons' ? '以北半球二分二至为代表，轨道和地轴为示意。昼长忽略大气折射等影响。'
      : '以二分二至的太阳直射纬度计算。高度角从当地地平面起算，图为简化的垂直剖面。',
    art: mode === 'seasons' ? <g>
      <ellipse cx={300} cy={180} rx={150} ry={94} fill="none" stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 5" />
      <circle cx={300} cy={180} r={25} fill="#fbbf24" stroke={amber} strokeWidth={2} />
      {seasons.map((s,i) => {
        const positions = [[300,86],[450,180],[300,274],[150,180]];
        const [x,y] = positions[i];
        return <g key={s}><circle cx={x} cy={y} r={i === season ? 19 : 12} fill={i === season ? teal : '#cbd5e1'} stroke="#64748b" />
          <line x1={x+10} y1={y+22} x2={x-10} y2={y-22} stroke="#475569" strokeWidth={2} />
          <T x={x + (i === 1 ? 42 : i === 3 ? -42 : 0)} y={y + (i === 0 ? -32 : i === 2 ? 39 : 5)} color={i === season ? teal : ink} size={14}>{s}</T></g>;
      })}
      <T x={360} y={321} color={teal}>太阳直射纬度 {coord(dec,'北纬','南纬')} · {coord(lat,'北纬','南纬')}</T>
      <rect x={100} y={341} width={520} height={22} rx={5} fill="#334155" />
      <rect x={100} y={341} width={520 * day / 24} height={22} rx={5} fill="#fbbf24" />
      <T x={360} y={394} color={amber}>昼 {day.toFixed(1)} 小时 · 夜 {(24-day).toFixed(1)} 小时</T>
    </g> : <g>
      <line x1={70} y1={298} x2={650} y2={298} stroke={teal} strokeWidth={4} />
      <line x1={230} y1={298} x2={230} y2={94} stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={230} y1={298} x2={sx} y2={sy} stroke={amber} strokeWidth={5} strokeLinecap="round" />
      <circle cx={sx} cy={sy} r={18} fill="#fbbf24" stroke={amber} strokeWidth={2} />
      <path d={'M 280 298 A 50 50 0 0 0 ' + (230 + 50 * Math.cos(rad(h))) + ' ' + (298 - 50 * Math.sin(rad(h)))} fill="none" stroke={red} strokeWidth={3} />
      <T x={308} y={277} color={red}>{h.toFixed(1)}°</T>
      <circle cx={230} cy={298} r={6} fill={ink} />
      <T x={230} y={329}>观察点</T><T x={596} y={329} color={teal}>地平线</T>
      <T x={230} y={74} color="#64748b">天顶</T>
      <T x={360} y={394} color={teal}>90° − | {lat}° − ({dec.toFixed(1)}°) | = {h.toFixed(1)}°</T>
    </g>,
  };
}
function scale(p: Values): Scene {
  const d = v(p, 'denominator', 50000), cm = v(p, 'mapCm', 4), meters = cm * d / 100;
  return {
    readout: '1∶' + d + ' · 图上 ' + cm.toFixed(1) + ' cm · 实地 ' + meters.toFixed(0) + ' m',
    note: '图上横线为示意长度，实际距离由图上厘米数乘比例尺分母后换算得到。',
    art: <g>
      <T x={360} y={47} color={teal} size={22}>比例尺 1∶{d}</T>
      <T x={80} y={111} anchor="start" color={blue}>图上距离</T>
      <line x1={80} y1={142} x2={80 + cm * 54} y2={142} stroke={blue} strokeWidth={8} strokeLinecap="round" />
      {Array.from({length:11},(_,i) => <g key={i}><line x1={80 + i*54} x2={80+i*54} y1={151} y2={160} stroke={ink} />
        <T x={80+i*54} y={177} size={11}>{i}</T></g>)}
      <T x={80} y={238} anchor="start" color={teal}>实地水平距离</T>
      <Bar x={80} y={257} width={540} fraction={cm/10} color={teal} />
      <T x={360} y={326} color={teal} size={22}>{meters.toFixed(0)} 米</T>
      <T x={360} y={391} size={15}>图上厘米数 × {d} ÷ 100 = 实地米数</T>
    </g>,
  };
}
function contour(p: Values): Scene {
  const height = v(p, 'height', 250), spacing = int(p, 'spacing', 2), n = Math.round(height / 50);
  const gap = 10 + 4 * spacing;
  return {
    readout: '山体示意高度 ' + height.toFixed(0) + ' m · 坡度约 ' + (10 / spacing).toFixed(1) + '%',
    note: '俯视简化圆形山体。相邻等高线高差 50 米，水平间距为每档 0.5 千米。',
    art: <g>
      <rect x={75} y={26} width={570} height={324} rx={12} fill="#ecfdf5" />
      {Array.from({length:n},(_,i) => {
        const r = (n-i)*gap;
        return <ellipse key={i} cx={360} cy={190} rx={r} ry={r*.62} fill={i === n-1 ? '#a7d6aa' : 'none'}
          stroke={teal} strokeWidth={2} />;
      })}
      <circle cx={360} cy={190} r={4} fill={red} />
      <T x={360} y={379} color={teal}>外圈 0 m · 向内每圈升高 50 m</T>
      <T x={360} y={405} color={teal} size={13}>水平间距 {(spacing*.5).toFixed(1)} km · 山顶 {height.toFixed(0)} m</T>
    </g>,
  };
}
function profile(p: Values): Scene {
  const west = v(p,'west',100), east = v(p,'east',150), rise = v(p,'rise',100), middle = Math.max(west,east) + rise;
  const y = (h: number) => 340 - h / 500 * 265;
  const d = 'M80 ' + y(west) + ' L360 ' + y(middle) + ' L640 ' + y(east);
  return {
    readout: '西端 ' + west.toFixed(0) + ' m · 中部 ' + middle.toFixed(0) + ' m · 东端 ' + east.toFixed(0) + ' m',
    note: '沿一条理想化剖面线连接三个高度点，横轴为示意水平距离。',
    art: <g>
      {[0,100,200,300,400,500].map(h => <g key={h} data-diagram-fixed="">
        <line x1={80} x2={640} y1={y(h)} y2={y(h)} stroke={pale} />
        <T x={67} y={y(h)+4} anchor="end" size={12}>{h}</T></g>)}
      <path d={d + ' L640 340 L80 340 Z'} fill="#a7d6aa" opacity={.65} />
      <path d={d} fill="none" stroke={teal} strokeWidth={4} />
      {[[80,west],[360,middle],[640,east]].map(([x,h],i) => <circle key={i} cx={x} cy={y(h)} r={6} fill={red} stroke="#fff" strokeWidth={2} />)}
      <path d="M80 75 V340 H640" fill="none" stroke="#64748b" strokeWidth={2} />
      <T x={80} y={367} size={13}>西端</T><T x={360} y={367} size={13}>中部</T><T x={640} y={367} size={13}>东端</T>
      <T x={360} y={402} color={teal}>纵轴海拔（米） · 横轴沿线位置</T>
    </g>,
  };
}
function river(p: Values): Scene {
  const west = v(p,'westRain',50), east = v(p,'eastRain',70);
  const wr = west * 600, er = east * 600;
  return {
    readout: '西侧径流 ' + wr.toFixed(0) + ' m³ · 东侧径流 ' + er.toFixed(0) + ' m³',
    note: '两侧流域面积各为 1 平方千米，径流系数假设为 0.6。地形和水流方向为概念示意。',
    art: <g>
      <path d="M65 278 Q160 260 248 185 L360 90 L472 185 Q560 260 655 278 V321 H65 Z" fill="#bbdfb6" stroke={teal} strokeWidth={3} />
      <path d="M360 90 V320" stroke={amber} strokeWidth={2} strokeDasharray="6 5" />
      <T x={360} y={60} color={amber}>分水岭</T>
      {west > 0 && <Arrow x1={322} y1={145} x2={125} y2={258} color={blue} width={2+west/20} />}
      {east > 0 && <Arrow x1={398} y1={145} x2={595} y2={258} color={blue} width={2+east/20} />}
      <T x={165} y={349} color={blue}>西侧 {west.toFixed(0)} mm</T><T x={555} y={349} color={blue}>东侧 {east.toFixed(0)} mm</T>
      <T x={165} y={380} size={14}>径流 {wr.toFixed(0)} m³</T><T x={555} y={380} size={14}>径流 {er.toFixed(0)} m³</T>
    </g>,
  };
}
function water(p: Values): Scene {
  const e = v(p,'evap',6), rain = v(p,'rain',5), r = v(p,'runoff',4);
  const signed = (n: number) => (n > 0 ? '+' : '') + n.toFixed(1);
  return {
    readout: '大气 ' + signed(e-rain) + ' · 陆地 ' + signed(rain-r) + ' · 海洋 ' + signed(r-e) + ' 份',
    note: '简化模型只显示海洋蒸发、陆地降水和径流三个环节。各储水变化为流入减流出。',
    art: <g>
      <rect x={235} y={40} width={250} height={65} rx={22} fill="#e0f2fe" stroke={blue} strokeWidth={2} />
      <T x={360} y={67} color={blue}>大气</T><T x={360} y={91} size={13}>储水变化 {signed(e-rain)}</T>
      <rect x={65} y={260} width={220} height={71} rx={16} fill="#bae6fd" stroke={blue} strokeWidth={2} />
      <T x={175} y={288} color={blue}>海洋</T><T x={175} y={312} size={13}>储水变化 {signed(r-e)}</T>
      <rect x={435} y={260} width={220} height={71} rx={16} fill="#dcfce7" stroke={teal} strokeWidth={2} />
      <T x={545} y={288} color={teal}>陆地</T><T x={545} y={312} size={13}>储水变化 {signed(rain-r)}</T>
      {e > 0 && <Arrow x1={170} y1={245} x2={253} y2={110} color={blue} width={2+e/3} />}
      {rain > 0 && <Arrow x1={465} y1={110} x2={550} y2={245} color={blue} width={2+rain/3} />}
      {r > 0 && <Arrow x1={435} y1={305} x2={285} y2={305} color={teal} width={2+r/3} />}
      <T x={140} y={157} color={blue}>蒸发 {e.toFixed(1)}</T>
      <T x={580} y={157} color={blue}>降水 {rain.toFixed(1)}</T>
      <T x={360} y={280} color={teal} size={14}>径流 {r.toFixed(1)}</T>
      <T x={360} y={395} color={teal}>三部分储水变化之和为 0</T>
    </g>,
  };
}
const climates = [
  { name: '热带湿润', t: [26,26,27,27,27,26,26,26,26,26,26,26], p: [220,180,240,270,280,240,210,230,260,280,260,240] },
  { name: '温带季风', t: [-5,-2,5,13,19,23,26,24,18,11,3,-3], p: [8,12,20,35,55,95,170,145,65,35,18,10] },
  { name: '地中海型', t: [9,10,12,15,19,23,26,26,23,18,13,10], p: [95,80,65,55,35,15,5,8,30,65,90,100] },
  { name: '温带大陆性', t: [-18,-14,-5,6,14,20,23,20,13,4,-7,-15], p: [8,7,10,18,28,40,55,45,30,18,12,9] },
];
function climate(p: Values): Scene {
  const data = climates[int(p,'type',1)] ?? climates[1], month = int(p,'month',7), i = month-1;
  const x = (m: number) => 102 + m * 47, ty = (t: number) => 335 - (t + 20) / 60 * 255, py = (n: number) => 335 - n / 300 * 255;
  const line = data.t.map((t,j) => (j ? 'L' : 'M') + x(j) + ' ' + ty(t)).join(' ');
  return {
    readout: data.name + ' · ' + month + ' 月 ' + data.t[i] + '°C · 降水 ' + data.p[i] + ' mm',
    note: '曲线和柱形使用北半球教学示意数据，展示典型季节变化。实际地点需查询多年气候统计。',
    art: <g>
      {[0,1,2,3,4,5,6].map(j => <g key={j} data-diagram-fixed="">
        <line x1={78} x2={643} y1={80+j*42.5} y2={80+j*42.5} stroke={pale} />
        <T x={66} y={84+j*42.5} anchor="end" size={11}>{40-j*10}</T>
        <T x={655} y={84+j*42.5} anchor="start" size={11}>{300-j*50}</T></g>)}
      {data.p.map((n,j) => <g key={j}><rect x={x(j)-12} y={py(n)} width={24} height={335-py(n)} rx={3} fill={j===i ? teal : '#7dd3fc'} />
        <T x={x(j)} y={357} size={11}>{j+1}</T></g>)}
      <path d={line} fill="none" stroke={red} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={x(i)} cy={ty(data.t[i])} r={6} fill={red} stroke="#fff" strokeWidth={2} />
      <T x={78} y={48} anchor="start" color={red} size={14}>气温 °C</T><T x={643} y={48} anchor="end" color={blue} size={14}>降水 mm</T>
      <T x={360} y={398} color={teal}>月份 · 高亮第 {month} 月</T>
    </g>,
  };
}
function monsoon(p: Values): Scene {
  const d = v(p,'difference',12), summer = d > 0;
  return {
    readout: d === 0 ? '海陆温差为 0 · 热力差异示意较弱' : (summer ? '夏季型 · 海洋吹向陆地' : '冬季型 · 陆地吹向海洋') + ' · 温差 ' + d.toFixed(1) + '°C',
    note: '箭头示意东亚季风的总体海陆方向。实际风向还受地球自转、地形和大尺度环流影响。',
    art: <g>
      <rect x={65} y={152} width={285} height={155} rx={12} fill={summer ? '#fed7aa' : '#dbeafe'} stroke="#94a3b8" />
      <rect x={370} y={152} width={285} height={155} rx={12} fill="#bae6fd" stroke={blue} />
      <path d="M65 230 L130 187 L196 222 L254 197 L350 242 V307 H65 Z" fill="#86b98a" opacity={.8} />
      {[235,253,271].map(y => <path key={y} d={'M390 '+y+' q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0'} fill="none" stroke={blue} strokeWidth={2} />)}
      <T x={207} y={338} color={teal}>陆地</T><T x={513} y={338} color={blue}>海洋</T>
      {d !== 0 && <Arrow x1={summer ? 535 : 185} y1={111} x2={summer ? 185 : 535} y2={111} color={summer ? blue : amber} width={3+Math.abs(d)/5} />}
      <T x={360} y={63} color={teal}>陆地与海洋的温度差 {d.toFixed(1)}°C</T>
      <T x={360} y={391} color={teal}>{d === 0 ? '此模型中不显示热力驱动风向' : summer ? '海洋暖湿气流示意' : '大陆冷空气活动示意'}</T>
    </g>,
  };
}
function population(p: Values): Scene {
  const a = v(p,'popA',60)*10000/v(p,'areaA',400), b = v(p,'popB',40)*10000/v(p,'areaB',200), max = Math.max(a,b);
  return {
    readout: '甲 ' + a.toFixed(0) + ' 人/km² · 乙 ' + b.toFixed(0) + ' 人/km²',
    note: '人口密度等于人口数除以面积。条形按两地中较高的密度缩放。',
    art: <g>
      <T x={360} y={50} color={teal} size={21}>人口密度对比</T>
      {[['甲地',a,teal],['乙地',b,blue]].map(([name,n,color],i) => <g key={name}>
        <T x={80} y={119+i*135} anchor="start" color={String(color)}>{name} · {Number(n).toFixed(0)} 人/km²</T>
        <Bar x={80} y={137+i*135} width={560} fraction={Number(n)/max} color={String(color)} />
      </g>)}
      <T x={360} y={392} color={teal}>密度 = 人口数量 ÷ 面积</T>
    </g>,
  };
}
function sceneFor(id: GeographyId, p: Values): Scene {
  switch (id) {
    case 'geo-coordinates': return coordinates(p);
    case 'geo-daynight': return daynight(p);
    case 'geo-seasons': return solar(p, 'seasons');
    case 'geo-sun': return solar(p, 'sun');
    case 'geo-scale': return scale(p);
    case 'geo-contour': return contour(p);
    case 'geo-profile': return profile(p);
    case 'geo-river': return river(p);
    case 'geo-water': return water(p);
    case 'geo-climate': return climate(p);
    case 'geo-monsoon': return monsoon(p);
    case 'geo-population': return population(p);
  }
}
export function createGeographyCanvas(id: GeographyId): React.FC<TopicCanvasProps> {
  const Canvas: React.FC<TopicCanvasProps> = ({ params, presetNote, isQuestSolved }) => {
    const scene = sceneFor(id, params);
    return <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm sm:text-base font-bold text-amber-300" aria-live="off">
        {scene.readout} {isQuestSolved && <span className="text-emerald-300 text-xs"> · 已达成目标</span>}
      </div>
      <div className="rounded-2xl bg-[#F1F0EB] px-4 py-3 text-sm text-slate-700">
        <p>{scene.note}</p>{presetNote && presetNote !== scene.note && <p className="mt-1">{presetNote}</p>}
      </div>
      <div className="rounded-2xl border border-slate-200 bg-[#F8F9F7] p-2 sm:p-3">
        <svg viewBox="0 0 720 420" className="w-full h-auto block" role="img" aria-label={scene.readout}>{scene.art}</svg>
      </div>
    </div>;
  };
  Canvas.displayName = 'GeographyCanvas(' + id + ')';
  return Canvas;
}
