import type { ParamControl, TopicModule, TrapQuestion } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
import { GEOGRAPHY_CATALOG, type GeographyId } from './catalog';

type Values = Record<string, number>;
type Choice = [string, string];
type Question = { title: string; prompt: string; choices: Choice[]; correct: number; tip: string };
type Lesson = {
  subtitle: string; controls: ParamControl[]; target: Values; challenge: string; hint: string;
  principle: string; mistake: string; correction: string; example: string; questions: [Question, Question];
};
const colors = ['#0f766e', '#0284c7', '#d97706', '#7c3aed'];
function c(key: string, label: string, min: number, max: number, step: number, value: number,
  description: string, index = 0, motion: ParamControl['motion'] = 'continuous'): ParamControl {
  return { key, symbol: String(index + 1), label, min, max, step, defaultValue: value,
    description, color: colors[index % colors.length], motion };
}
function q(title: string, prompt: string, choices: Choice[], correct: number, tip: string): Question {
  return { title, prompt, choices, correct, tip };
}
const lessons: Record<GeographyId, Lesson> = {
  'geo-coordinates': {
    subtitle: '调整经度和纬度，在简化经纬网中定位地点。',
    controls: [c('lon', '经度（东为正）', -180, 180, 10, 110, '正值为东经，负值为西经'),
      c('lat', '纬度（北为正）', -90, 90, 10, 30, '正值为北纬，负值为南纬', 1)],
    target: { lon: 120, lat: 40 }, challenge: '定位东经 120°、北纬 40°', hint: '把经度调到 120，纬度调到 40。',
    principle: '经线连接南北两极，纬线与赤道平行。经纬度可以共同确定地球上的位置。',
    mistake: '把东经当作纬度，把北纬当作经度。', correction: '东经和西经表示经度，北纬和南纬表示纬度。',
    example: '东经 120°、北纬 40° 表示该点位于本初子午线以东、赤道以北。',
    questions: [
      q('纬度范围', '纬度的取值范围是多少？', [['0°～90°','纬度从赤道的 0° 到南北两极的 90°。'], ['0°～180°','180° 是经度常用范围的边界。'], ['0°～360°','纬度按南北半球标记，不使用这一范围。']], 0, '从赤道向两极观察纬度。'),
      q('经纬判断', '西经 30°、南纬 20° 的点位于哪里？', [['西半球与南半球','该点在本初子午线以西、赤道以南。'], ['东半球与北半球','经度和纬度的方向都读反了。'], ['东半球与南半球','西经 30° 位于西半球范围内。']], 0, '先分别判断经度和纬度方向。'),
    ],
  },
  'geo-daynight': {
    subtitle: '改变地点经度和太阳直射点经度，观察昼夜与地方太阳时。',
    controls: [c('lon', '地点经度', -180, 180, 15, 90, '东经为正，西经为负'),
      c('sunLon', '太阳直射点经度', -180, 180, 15, 0, '用简化模型表示太阳所在方向', 1)],
    target: { lon: 90, sunLon: 0 }, challenge: '观察日落附近', hint: '将地点经度调到 90，直射点经度调到 0。',
    principle: '地球自西向东自转。地球不同经度的地方太阳时不同，约每相差 15° 经度相差 1 小时。',
    mistake: '认为所有地方同时日出。', correction: '不同经度的地点随自转先后经过昼夜交界，实际日出时刻还受纬度和季节影响。',
    example: '在理想模型中，太阳直射点以东 30° 的地方太阳时约为 14 时（直射点为 12 时）。',
    questions: [
      q('自转方向', '地球自转的方向通常怎样描述？', [['自西向东','地球绕地轴自西向东自转。'], ['自东向西','太阳东升西落与地球自西向东自转有关。'], ['自北向南','自转是绕地轴旋转，不能用南北描述。']], 0, '以地轴为旋转中心判断。'),
      q('地方时差', '两地经度相差 30°，地方太阳时约相差多久？', [['2 小时','地球约每小时转过 15°，30° 对应 2 小时。'], ['30 小时','经度角度不能直接当成小时数。'], ['半小时','半小时对应的经度差约为 7.5°。']], 0, '用经度差除以每小时约 15°。'),
    ],
  },
  'geo-seasons': {
    subtitle: '切换二分二至位置与纬度，观察太阳直射纬度和昼长。',
    controls: [c('season', '北半球季节位置', 0, 3, 1, 0, '0 春分，1 夏至，2 秋分，3 冬至', 0, 'discrete'),
      c('lat', '观察纬度', -60, 60, 5, 40, '北纬为正，南纬为负', 1)],
    target: { season: 1, lat: 40 }, challenge: '观察北纬 40° 的夏至', hint: '季节调到 1，纬度调到 40。',
    principle: '地轴相对公转轨道面倾斜，地球公转时地轴方向近似保持不变，形成太阳直射点的南北移动。',
    mistake: '认为四季主要由地球离太阳远近决定。', correction: '地轴倾斜和公转改变各地的太阳高度与昼长，是季节变化的主要原因。',
    example: '北半球夏至时，太阳直射北回归线，北半球大部分地区昼长夜短。',
    questions: [
      q('夏至直射', '北半球夏至时太阳直射哪里附近？', [['北回归线','夏至太阳直射点到达北回归线附近。'], ['赤道','太阳直射赤道大致发生在春分和秋分。'], ['南回归线','太阳直射南回归线大致发生在北半球冬至。']], 0, '比较二分二至的直射纬度。'),
      q('南北半球', '北半球夏季时，南半球通常是什么季节？', [['冬季','南北半球受到的季节性太阳辐射变化相反。'], ['夏季','两半球的季节大致相反。'], ['春季','北半球夏季大致对应南半球冬季。']], 0, '观察两半球朝向太阳的差异。'),
    ],
  },
  'geo-sun': {
    subtitle: '改变纬度和太阳直射纬度，计算当地正午太阳高度。',
    controls: [c('lat', '观察地点纬度', -60, 60, 5, 40, '北纬为正，南纬为负'),
      c('season', '太阳直射位置', 0, 3, 1, 1, '0 春分，1 夏至，2 秋分，3 冬至', 1, 'discrete')],
    target: { lat: 40, season: 3 }, challenge: '比较北纬 40° 的冬至', hint: '将纬度调到 40，直射位置调到 3。',
    principle: '正午太阳高度随观察地纬度和太阳直射纬度变化。简化计算为 90° 减去两者纬度差的绝对值。',
    mistake: '认为正午太阳总在头顶。', correction: '太阳直射该地时正午太阳高度才为 90°，其他时候会更小。',
    example: '赤道在春分附近的正午太阳高度接近 90°。',
    questions: [
      q('太阳高度', '太阳在地平线正上方时，高度角是多少？', [['90°','太阳在天顶时与地平面的夹角为 90°。'], ['0°','0° 表示太阳位于地平线附近。'], ['180°','太阳高度角不使用 180° 表示天顶。']], 0, '太阳高度角从地平面起算。'),
      q('纬度差', '直射赤道时，北纬 30° 的正午太阳高度约为多少？', [['60°','90° 减去 30° 得到 60°。'], ['30°','30° 是两地纬度差，需用 90° 减去它。'], ['90°','此时北纬 30° 并非太阳直射点。']], 0, '使用纬度差的绝对值。'),
    ],
  },
  'geo-scale': {
    subtitle: '调整比例尺和图上距离，换算实际水平距离。',
    controls: [c('denominator', '比例尺分母', 10000, 100000, 10000, 50000, '比例尺写作 1∶分母', 0, 'discrete'),
      c('mapCm', '图上距离（厘米）', 1, 10, 0.5, 4, '沿图上直线测量的距离', 1)],
    target: { denominator: 50000, mapCm: 6 }, challenge: '换算图上 6 厘米', hint: '分母调到 50000，图上距离调到 6。',
    principle: '比例尺是图上距离与实地对应距离之比。计算时要先统一长度单位。',
    mistake: '认为比例尺分母越大，地图比例尺越大。', correction: '分子同为 1 时，分母越大，比例尺越小。',
    example: '比例尺 1∶50000 的地图上 1 厘米对应实地 500 米。',
    questions: [
      q('单位换算', '比例尺 1∶10000，图上 2 厘米对应实地多少米？', [['200 米','2×10000 厘米等于 200 米。'], ['20 米','20000 厘米换算为米需要除以 100。'], ['2000 米','2×10000 厘米只有 200 米。']], 0, '先乘分母，再统一单位。'),
      q('比例尺大小', '哪一个比例尺更大？', [['1∶10000','分母较小，分数值较大。'], ['1∶100000','分母更大时比例尺的数值更小。'], ['两者相同','两个分母不同，比例尺大小不同。']], 0, '把比例尺看作分数。'),
    ],
  },
  'geo-contour': {
    subtitle: '改变山地高度与等高线间距，观察坡度的变化。',
    controls: [c('height', '示意山体高度（米）', 100, 400, 50, 250, '以基准面为 0 米'),
      c('spacing', '相邻线水平间距（档）', 1, 4, 1, 2, '每档为 0.5 千米，等高距为 50 米', 1, 'discrete')],
    target: { height: 300, spacing: 1 }, challenge: '观察较陡的山坡', hint: '高度调到 300，间距调到 1。',
    principle: '等高线连接同一海拔的点。等高距相同时，等高线越密集，坡度通常越陡。',
    mistake: '认为等高线密集代表海拔一定更高。', correction: '线的疏密反映坡度，海拔需看等高线标注的高度。',
    example: '相邻等高线高差均为 50 米时，水平距离越短，坡越陡。',
    questions: [
      q('坡度判断', '等高距相同的两处，等高线更密集的一处通常怎样？', [['坡更陡','相同高差集中在更短的水平距离内。'], ['坡更缓','坡缓的地方等高线通常更稀疏。'], ['一定更高','线间距不能单独决定绝对海拔。']], 0, '同时比较高差和水平距离。'),
      q('等高线', '同一条等高线上的各点具有什么特点？', [['海拔相同','等高线连接海拔相同的点。'], ['坡度相同','同一高度的不同位置可以有不同坡度。'], ['距离相同','等高线上的点与其他点距离可以不同。']], 0, '从名称理解等高线。'),
    ],
  },
  'geo-profile': {
    subtitle: '改变剖面两端与中部高度，观察地势起伏。',
    controls: [c('west', '西端海拔（米）', 0, 300, 50, 100, '剖面西端的高度'),
      c('east', '东端海拔（米）', 0, 300, 50, 150, '剖面东端的高度', 1),
      c('rise', '中部增加高度（米）', 0, 200, 50, 100, '中部高度为两端较高值加此数值', 2)],
    target: { west: 100, east: 200, rise: 150 }, challenge: '形成中部高地', hint: '将西端调到 100，东端调到 200，中部增加高度调到 150。',
    principle: '地形剖面图展示沿指定剖面线的地表高度变化。纵横比例会影响图中坡度的视觉效果。',
    mistake: '把剖面图的高度当成水平距离。', correction: '剖面图横轴表示沿线距离，纵轴表示海拔。',
    example: '剖面中部海拔高于两端时，可见中部隆起的地形。',
    questions: [
      q('剖面横轴', '地形剖面图的横轴通常表示什么？', [['沿线距离','横轴表示沿剖面线的位置或距离。'], ['海拔','海拔通常由纵轴表示，横轴表示沿线位置。'], ['气温','气温不用于表示基本地形剖面横轴。']], 0, '先看坐标轴的单位。'),
      q('视觉坡度', '纵向比例放大后，地形在图中通常怎样？', [['显得更陡','纵向夸大使图上的高差看起来更大。'], ['实际变高','绘图比例变化不会改变真实海拔。'], ['显得更平','纵向放大通常会使图上的坡更陡。']], 0, '区分图形比例和真实地形。'),
    ],
  },
  'geo-river': {
    subtitle: '调节分水岭两侧降水，观察简化流域的径流量。',
    controls: [c('westRain', '西侧降水量（毫米）', 0, 100, 10, 50, '西侧流域面积假设为 1 平方千米'),
      c('eastRain', '东侧降水量（毫米）', 0, 100, 10, 70, '东侧流域面积也为 1 平方千米', 1)],
    target: { westRain: 80, eastRain: 30 }, challenge: '比较西侧较多降水', hint: '将西侧调到 80，东侧调到 30。',
    principle: '分水岭把不同流域分开，地表径流沿地势汇入河道。径流量还受下渗、蒸发等因素影响。',
    mistake: '认为分水岭两侧的雨水一定流入同一条河。', correction: '分水岭两侧的地表径流通常汇入不同流域。',
    example: '在模型中，两侧面积和径流系数相同，降水较多的一侧径流量较大。',
    questions: [
      q('分水岭', '分水岭的主要作用是什么？', [['分隔相邻流域','分水岭通常将地表径流导向不同流域。'], ['增加降水','分水岭本身不直接决定降水量。'], ['阻止所有径流','径流仍可沿分水岭两侧向下流动。']], 0, '观察地势高处两侧的流向。'),
      q('径流影响', '其他条件相同，降水增加时模型中的径流量怎样？', [['增加','在固定径流系数下，降水增加使径流量增加。'], ['减少','模型中径流量与降水量成正比。'], ['不变','固定径流系数时，降水量会影响径流量。']], 0, '比较相同面积的两个流域。'),
    ],
  },
  'geo-water': {
    subtitle: '调整蒸发、降水和径流，观察简化水循环的收支。',
    controls: [c('evap', '海洋蒸发量（份）', 0, 10, 1, 6, '各箭头使用相同的示意水量单位'),
      c('rain', '陆地降水量（份）', 0, 10, 1, 5, '示意从大气到陆地的水量', 1),
      c('runoff', '陆地径流量（份）', 0, 10, 1, 4, '示意从陆地返回海洋的水量', 2)],
    target: { evap: 6, rain: 6, runoff: 6 }, challenge: '观察收支平衡', hint: '将三项水量都调到 6。',
    principle: '水在海洋、陆地和大气之间不断交换。某一部分的储水变化等于流入减去流出。',
    mistake: '认为每一时刻蒸发量都必须等于降水量。', correction: '水可以暂时储存在大气、陆地或海洋，各部分收支可随时间变化。',
    example: '本模型中大气储水变化为蒸发量减去陆地降水量。',
    questions: [
      q('水循环动力', '水循环的重要能量来源是什么？', [['太阳辐射','太阳辐射为蒸发提供重要能量。'], ['地震','地震不是水循环的主要能量来源。'], ['月光','月光不是蒸发的主要能量来源。']], 0, '联系蒸发所需的能量。'),
      q('地表径流', '雨水沿地表流入河流属于什么环节？', [['地表径流','地表水沿地势汇入河道属于地表径流。'], ['凝结','凝结是水汽转变为液态水。'], ['蒸发','蒸发是液态水转变为水汽。']], 0, '根据水的状态和移动路径判断。'),
    ],
  },
  'geo-climate': {
    subtitle: '切换示意气候类型和月份，观察气温与降水的年变化。',
    controls: [c('type', '示意气候类型', 0, 3, 1, 1, '0 热带湿润，1 温带季风，2 地中海型，3 温带大陆性', 0, 'discrete'),
      c('month', '观察月份', 1, 12, 1, 7, '示意数据按北半球季节排列', 1, 'discrete')],
    target: { type: 2, month: 1 }, challenge: '观察冬雨型气候', hint: '气候类型调到 2，月份调到 1。',
    principle: '气候描述较长时期的天气特征。气温和降水的季节分配是判断气候类型的重要依据。',
    mistake: '用某一天的天气直接判断当地气候。', correction: '气候需要较长时期的统计资料，单日天气只能反映当时状况。',
    example: '地中海型气候在典型情况下夏季较干、冬季较湿。图中数值为教学示意。',
    questions: [
      q('天气与气候', '哪项描述更接近气候特征？', [['多年夏季炎热多雨','多年统计特征可以用于描述气候。'], ['今天下午有雷雨','一天下午的状况属于天气。'], ['明早有雾','短期预报描述的是天气。']], 0, '区分时间尺度。'),
      q('降水季节', '典型地中海型气候的降水主要偏向哪个季节？', [['冬季','典型地中海型气候冬季较湿，夏季较干。'], ['夏季','夏季通常较干，不是主要雨季。'], ['全年完全相同','其降水具有明显的季节差异。']], 0, '比较气温曲线与降水柱的月份。'),
    ],
  },
  'geo-monsoon': {
    subtitle: '调整海陆温差，观察东亚季风的简化近地面风向示意。',
    controls: [c('difference', '陆地比海洋温度高（°C）', -20, 20, 2, 12, '负值表示陆地比海洋冷')],
    target: { difference: -12 }, challenge: '观察冬季型海陆温差', hint: '把海陆温差调到 -12。',
    principle: '海陆热力性质不同，季节性温差有助于形成季风。近地面风向还受到地转偏向和地形等影响。',
    mistake: '认为夏季和冬季的季风方向完全相同。', correction: '海陆热力差异随季节改变，东亚季风的盛行方向通常有明显季节变化。',
    example: '东亚夏季常有来自海洋的暖湿气流，冬季常有来自大陆的冷空气。图中箭头为概念示意。',
    questions: [
      q('夏季海陆', '东亚夏季来自海洋的气流通常具有怎样的特点？', [['较暖湿','海洋气流通常带来较多水汽。'], ['一定干冷','来自海洋的夏季气流通常含较多水汽。'], ['完全无水汽','空气中通常含有一定水汽。']], 0, '联系海洋对空气湿度的影响。'),
      q('季风成因', '哪项因素对东亚季风形成有重要影响？', [['海陆热力差异','海陆增温降温速度不同，有助于形成季风。'], ['地球停止自转','季风形成时地球仍在自转。'], ['海洋没有蒸发','海洋蒸发是水汽的重要来源。']], 0, '观察海陆温差改变时的示意。'),
    ],
  },
  'geo-population': {
    subtitle: '调整两个地区的人口与面积，比较人口密度。',
    controls: [c('popA', '甲地人口（万人）', 10, 100, 10, 60, '人口单位为万人', 0, 'discrete'),
      c('areaA', '甲地面积（平方千米）', 100, 1000, 100, 400, '面积单位为平方千米', 1, 'discrete'),
      c('popB', '乙地人口（万人）', 10, 100, 10, 40, '人口单位为万人', 2, 'discrete'),
      c('areaB', '乙地面积（平方千米）', 100, 1000, 100, 200, '面积单位为平方千米', 3, 'discrete')],
    target: { popA: 80, areaA: 400, popB: 40, areaB: 200 }, challenge: '比较相同人口密度', hint: '甲地调到 80 万人、400 平方千米，乙地调到 40 万人、200 平方千米。',
    principle: '人口密度是一定地区人口数量与面积的比值，常用人每平方千米表示。',
    mistake: '认为人口总数多的地区人口密度一定更大。', correction: '人口密度同时取决于人口数量和面积。',
    example: '80 万人分布在 400 平方千米，密度为每平方千米 2000 人。',
    questions: [
      q('密度计算', '某地有 10 万人，面积 100 平方千米，人口密度是多少？', [['1000 人/平方千米','10 万除以 100 得到每平方千米 1000 人。'], ['100 人/平方千米','计算时需把 10 万换算成 100000 人。'], ['10000 人/平方千米','100000 除以 100 的结果是 1000。']], 0, '先统一人口和面积单位。'),
      q('面积变化', '人口不变而面积增加一倍时，人口密度怎样变化？', [['变为原来一半','分母加倍时，人口密度减半。'], ['变为原来两倍','人口不变时，面积增大会使密度降低。'], ['保持不变','面积是人口密度计算中的分母。']], 0, '比较人口与面积的比值。'),
    ],
  },
};

function makeTrap(id: string, question: Question): TrapQuestion {
  return { id, title: question.title, question: question.prompt, shieldTip: question.tip,
    options: question.choices.map(([label, diagnosis], index) => ({ id: String.fromCharCode(65 + index),
      label, diagnosis, isCorrect: index === question.correct,
      ...(index === question.correct ? {} : { trapTag: question.title }) })) };
}
export const GEOGRAPHY_MODULES: TopicModule[] = GEOGRAPHY_CATALOG.map(meta => {
  const lesson = lessons[meta.id];
  const start = Object.fromEntries(lesson.controls.map(p => [p.key, p.defaultValue]));
  // 部分专题的首个观察目标与默认值相同，调整起点以便主动探索。
  if (Object.entries(lesson.target).every(([key, value]) => start[key] === value)) {
    const first = lesson.controls[0];
    start[first.key] = first.defaultValue === first.min ? first.max : first.min;
  }
  return { ...meta, subtitle: lesson.subtitle, params: lesson.controls,
    presets: [
      { id: meta.id + '-start', label: '初始示意', emoji: '🔎', values: start, note: lesson.principle },
      { id: meta.id + '-target', label: lesson.challenge, emoji: '🎯', values: lesson.target, note: lesson.principle },
    ],
    quests: [{ id: meta.id + '-q1', level: 1, title: lesson.challenge, story: lesson.subtitle,
      goalHint: lesson.hint, initialParams: start,
      checkSuccess: p => Object.entries(lesson.target).every(([key, value]) => p[key] === value),
      liveProgressHint: () => lesson.hint, encouragement: '完成观察！' + lesson.principle, plainExplanation: lesson.principle }],
    pitfalls: [{ id: meta.id + '-p1', tag: '易混淆', title: '常见认识误区', wrongHabit: lesson.mistake,
      rightUnderstanding: lesson.correction, exampleCase: lesson.example, demoParams: lesson.target }],
    traps: lesson.questions.map((question, i) => makeTrap(meta.id + '-t' + (i + 1), question)),
    summaryPoints: [lesson.principle, lesson.correction, lesson.example],
    CanvasComponent: lazyCanvas(() => import('../../engines/GeographyCanvas').then(m => m.createGeographyCanvas(meta.id))),
  };
});
