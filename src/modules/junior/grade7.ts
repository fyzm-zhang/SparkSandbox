import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createJuniorAlgebraCanvas = (...args: Parameters<typeof import('../../engines/JuniorAlgebraCoordCanvas').createJuniorAlgebraCanvas>) =>
  lazyCanvas(() => import('../../engines/JuniorAlgebraCoordCanvas').then((m) => m.createJuniorAlgebraCanvas(...args)));
const createJuniorGeometryCanvas = (...args: Parameters<typeof import('../../engines/JuniorGeometryCanvas').createJuniorGeometryCanvas>) =>
  lazyCanvas(() => import('../../engines/JuniorGeometryCanvas').then((m) => m.createJuniorGeometryCanvas(...args)));

const AbsDistanceCanvas = createJuniorAlgebraCanvas('abs-distance');
const LinearIntersectionCanvas = createJuniorAlgebraCanvas('linear-intersection');
const ParallelPigfootCanvas = createJuniorGeometryCanvas('parallel-pigfoot');
const InequalityIntervalCanvas = createJuniorAlgebraCanvas('inequality-interval');

export const GRADE_7_MODULES: TopicModule[] = [
  {
    id: 'g7-numberline-abs',
    gradeId: 'G7',
    subject: '初中数学',
    grade: '七年级',
    chapter: '上册 · 有理数与绝对值几何最值',
    title: '数轴动点与绝对值距离和 |x-a|+|x-b|',
    subtitle: '初一期中压轴题不用零点分段死算！拖动点 P 拉橡皮筋，一眼看穿站在 A、B 之间总长最短',
    params: [
      { key: 'a', symbol: 'a', label: '左定点 A 坐标', description: '代表 |x - a| 中的定点 a', min: -5, max: 1, step: 1, defaultValue: -2, color: '#0284c7' },
      { key: 'b', symbol: 'b', label: '右定点 B 坐标', description: '代表 |x - b| 中的定点 b', min: 1, max: 5, step: 1, defaultValue: 3, color: '#d97706' },
      { key: 'x', symbol: 'x', label: '动点 P 的当前坐标', description: '左右滑动观察两条橡皮筋总长度变化', min: -6, max: 6, step: 0.5, defaultValue: -4.5, color: '#e11d48' },
    ],
    presets: [
      { id: 'abs-inside', label: '站在 [-2, 3] 内部锁死最小值5', emoji: '🧲', values: { a: -2, b: 3, x: 1 }, note: '只要 x 在 -2 和 3 之间，蓝绳变长多少、橙绳就缩短多少，总长死死锁在最小值 3 - (-2) = 5！' },
      { id: 'abs-outside', label: '跑出区间外总长暴涨', emoji: '📈', values: { a: -2, b: 3, x: 5 }, note: '当 x=5 跑出 B(3) 右边 2 格时，不仅要走完 AB 全程 5，还要多走一个来回 2×2=4，总长变成 9！' },
    ],
    quests: [
      {
        id: 'g7-abs-q1',
        level: 1,
        title: '寻找 |x + 2| + |x - 3| 的最小值落点',
        story: '|x + 2| 其实就是 |x - (-2)|（到 -2 的距离）！现在动点 P 在 -4.5 处，总距离高达 10，快把 P 拖进黄金区间拿到最小值 5！',
        goalHint: '保持 a=-2, b=3，拖动动点 x 使两条橡皮筋总长度降到最小值 5.0',
        initialParams: { a: -2, b: 3, x: -4.5 },
        checkSuccess: ({ a, b, x }) => a === -2 && b === 3 && x >= -2 && x <= 3,
        liveProgressHint: ({ x }) => `当前 x = ${x} 还在区间 [-2, 3] 外面，继续往中间拖！`,
        encouragement: '秒杀初一压轴题！在 [-2, 3] 之间随便怎么站，总距离全都是最小值 5！',
        plainExplanation: '推广到奇数个点（如 |x+2|+|x-1|+|x-4|）：只要站在【最中间那个点 x=1】上，两边对称配对取最小，中间那段变成 0，这就是著名的“奇点偶段法”！',
      },
    ],
    pitfalls: [
      {
        id: 'g7-abs-pf1',
        tag: '高频陷阱',
        title: '已知 |a| = -a，脱口而出“a 是负数（a < 0）”，把 0 给漏掉了！',
        wrongHabit: '看见 -a 带负号就以为是负数，填 a < 0！',
        rightUnderstanding: '当 a = 0 时，|0| = 0，-0 也是 0，完全成立！所以 |a| = -a 等价于 a ≤ 0（非正数），漏掉等号必扣分！',
        exampleCase: '同理：若 |a| = a，则 a ≥ 0（非负数），绝不能只写 a > 0！',
      },
      {
        id: 'g7-abs-pf2',
        tag: '易混淆',
        title: '把 |x + 3| 误读成“x 到 +3 的距离”',
        wrongHabit: '看到加号就直接找 +3，结果定点位置全标反！',
        rightUnderstanding: '距离公式标准长相必须是【减号】|x - 定点|！所以 |x + 3| = |x - (-3)|，它表示数轴上 x 到【-3】的距离！',
        exampleCase: '求 |x + 3| + |x - 1| 的最小值：两个定点是 -3 和 1，最小距离就是 1 - (-3) = 4！',
        demoParams: { a: -3, b: 1, x: -1 },
      },
    ],
    traps: [
      {
        id: 'g7-abs-tr1',
        title: '初一期中第一杀手：|a| = -a 漏零陷阱',
        question: '若有理数 a 满足 |a - 2| = 2 - a，则 a 的取值范围是？',
        options: [
          {
            id: 'A',
            label: 'a < 2',
            isCorrect: false,
            trapTag: '忽略0的相反数也是0陷阱',
            diagnosis: '初一期中十考九中招！你把 a = 2 代进去看看：左边 |2-2|=0，右边 2-2=0，0=0 完全成立呀！千万别把 a=2 漏掉！',
          },
          {
            id: 'B',
            label: 'a ≤ 2',
            isCorrect: true,
            diagnosis: '满分老道！绝对值等于它的相反数，说明里面的整体 (a - 2) ≤ 0，即 a ≤ 2，滴水不漏！',
          },
          {
            id: 'C',
            label: 'a ≥ 2',
            isCorrect: false,
            trapTag: '相反数符号看反陷阱',
            diagnosis: '2 - a 是 (a - 2) 的相反数哦，例如 a=3 时 |3-2|=1，右边 2-3=-1 不相等！',
          },
        ],
        shieldTip: '绝对值等于自身（≥0），绝对值等于相反数（≤0），永远带等号！',
      },
      {
        id: 'g7-abs-tr2',
        title: '加号伪装定点坐标陷阱',
        question: '代数式 |x + 4| + |x - 2| 的最小值是多少？',
        demoParams: { a: -4, b: 2, x: 0 },
        options: [
          {
            id: 'A',
            label: '4 - 2 = 2（以为是到 4 和 2 的距离）',
            isCorrect: false,
            trapTag: '把|x+4|误当到+4的距离陷阱',
            diagnosis: '掉进加号伪装坑啦！|x + 4| = |x - (-4)|，定点在左边的 -4，不在 +4！-4 到 +2 相距 6 个单位呢！',
          },
          {
            id: 'B',
            label: '2 - (-4) = 6',
            isCorrect: true,
            diagnosis: '一眼识破伪装！x 到 -4 和 +2 的距离之和，当 -4 ≤ x ≤ 2 时恒取最小值 6！',
          },
          {
            id: 'C',
            label: '0（因为绝对值最小能取0）',
            isCorrect: false,
            trapTag: '两绝对值零点不同却误取同时为0陷阱',
            diagnosis: '单个绝对值最小确实是0，但这里有两个不同定点！x=-4时第二项是6，x=2时第一项是6，它们不可能同时为0！在左侧数轴拉动点x看看，两根橡皮筋总长最短只能到6！',
          },
        ],
        shieldTip: '看到 |x + m| 先改写成 |x - (-m)| 再标数轴定点！',
      },
    ],
    summaryPoints: [
      '绝对值几何意义：|x - a| 表示数轴上 x 到 a 的距离；|x + a| 表示 x 到 -a 的距离。',
      '双绝对值和 |x - a| + |x - b|（设 a < b）：当 a ≤ x ≤ b 时取最小值 b - a。',
      '去绝对值铁律：|A| = A ⇔ A ≥ 0；|A| = -A ⇔ A ≤ 0（两处等号缺一不可）。',
    ],
    CanvasComponent: AbsDistanceCanvas,
  },

  {
    id: 'g7-linear-system',
    gradeId: 'G7',
    subject: '初中数学',
    grade: '七年级',
    chapter: '上/下册 · 一元一次方程与二元一次方程组',
    title: '二元一次方程组 · 直线交点与消元台',
    subtitle: '为什么方程组有时唯一解、有时无解？调节两条直线斜率，看交点如何锁定公共解',
    params: [
      { key: 'k1', symbol: 'k₁', label: '蓝线斜率 k₁', description: '第一条直线 y = k₁x + b₁ 的倾斜度', min: -2, max: 2, step: 0.5, defaultValue: 1, color: '#0284c7' },
      { key: 'b1', symbol: 'b₁', label: '蓝线截距 b₁', description: '第一条直线与 y 轴交点', min: -3, max: 4, step: 1, defaultValue: 1, color: '#38bdf8' },
      { key: 'k2', symbol: 'k₂', label: '红线斜率 k₂', description: '第二条直线 y = k₂x + b₂ 的倾斜度', min: -2, max: 2, step: 0.5, defaultValue: -1, color: '#e11d48' },
      { key: 'b2', symbol: 'b₂', label: '红线截距 b₂', description: '第二条直线与 y 轴交点', min: -3, max: 4, step: 1, defaultValue: 3, color: '#fb7185' },
    ],
    presets: [
      { id: 'ls-unique', label: '相交于唯一解 (1, 2)', emoji: '🎯', values: { k1: 1, b1: 1, k2: -1, b2: 3 }, note: 'y=x+1 与 y=-x+3 相交于 (1, 2)，所以 x=1, y=2 同时满足两个方程！' },
      { id: 'ls-parallel', label: '斜率相等平行无解', emoji: '⏸️', values: { k1: 1, b1: 1, k2: 1, b2: -2 }, note: 'y=x+1 与 y=x-2 倾斜度一样但上下错开，永远追不上对方，方程组无解！' },
    ],
    quests: [
      {
        id: 'g7-ls-q1',
        level: 1,
        title: '制造一组“平行无解”的方程组',
        story: '现在蓝线是 y = x + 1，红线与它交于 (1, 2)。请调节红线斜率 k₂，让两条直线平行从而使方程组无解！',
        goalHint: '保持 b₁ ≠ b₂，调节 k₂ 使其等于 k₁',
        initialParams: { k1: 1, b1: 1, k2: -1, b2: 3 },
        checkSuccess: ({ k1, b1, k2, b2 }) => Math.abs(k1 - k2) < 0.05 && Math.abs(b1 - b2) > 0.1,
        liveProgressHint: ({ k1, k2 }) => `目前蓝线斜率 k₁=${k1}，红线斜率 k₂=${k2}，把它们调成相等试试！`,
        encouragement: '两条直线彻底平行！x - y = -1 和 x - y = -3 不可能同时成立，方程组无解！',
        plainExplanation: '这也提前帮你打通了八年级一次函数与方程组的桥梁：方程组解的个数 = 对应两条直线交点的个数（1个交点、0个平行、无数个重合）！',
      },
    ],
    pitfalls: [
      {
        id: 'g7-ls-pf1',
        tag: '高频陷阱',
        title: '解含分母的一元一次方程去分母时，单独的“常数项 1”忘了乘最小公倍数！',
        wrongHabit: '解 (x+1)/2 - 1 = (x-1)/3，两边乘 6 写成：3(x+1) - 1 = 2(x-1)（中间的 -1 没乘 6！）',
        rightUnderstanding: '等式两边【每一项】都要乘 6，没有分母的 -1 更要乘 6：正确写法是 3(x+1) - 6 = 2(x-1)！',
        exampleCase: '同时注意分数线自带隐形括号：-(x-1)/3 乘 6 后是 -2(x-1) = -2x + 2（不是 -2x - 2）！',
      },
    ],
    traps: [
      {
        id: 'g7-ls-tr1',
        title: '去分母“漏乘常数项 + 忘加括号”双杀陷阱',
        question: '解方程 (2x - 1)/3 - 1 = (x + 2)/2，两边同时乘 6 去分母，下列变形正确的是？',
        options: [
          {
            id: 'A',
            label: '2(2x - 1) - 1 = 3(x + 2)',
            isCorrect: false,
            trapTag: '常数项漏乘公分母陷阱',
            diagnosis: '全国初一计算第一高频错！中间单独站着的“- 1”也是等式里堂堂正正的一项，乘 6 时怎么能跳过它不乘呢？应该是 - 6！',
          },
          {
            id: 'B',
            label: '4x - 1 - 6 = 3x + 2',
            isCorrect: false,
            trapTag: '分子多项式漏加括号陷阱',
            diagnosis: '常数项乘 6 对了，但分数线自带隐形括号！2 要乘整个分子 (2x - 1) 得 4x - 2，你漏乘了后面的 -1 和 +2！',
          },
          {
            id: 'C',
            label: '2(2x - 1) - 6 = 3(x + 2)',
            isCorrect: true,
            diagnosis: '计算基本功满分！常数项乘了 6，分子也稳稳套上了括号，接下来拆括号绝不出错！',
          },
        ],
        shieldTip: '去分母两铁律：① 不带分母的常数项必须乘；② 分子是多项式先套括号再乘！',
      },
    ],
    summaryPoints: [
      '解一元一次方程五步防坑：去分母（勿漏乘常数、分子加括号）→ 去括号（括号前负号全变号）→ 移项（跨等号变号）→ 合并 → 系数化1。',
      '二元一次方程组消元思想：代入消元或加减消元，把“二元”降维成“一元”。',
      '方程组的唯一解对应平面直角坐标系中两条直线的交点坐标。',
    ],
    CanvasComponent: LinearIntersectionCanvas,
  },

  {
    id: 'g7-parallel-angles',
    gradeId: 'G7',
    subject: '初中数学',
    grade: '七年级',
    chapter: '下册 · 相交线与平行线',
    title: '平行线拐点“猪蹄模型” · 辅助线发射台',
    subtitle: '两平行线间折出一个拐角 ∠P 不会求？发射一条过拐点的平行辅助线，一秒劈成两个内错角！',
    params: [
      { key: 'angA', symbol: '∠A', label: '上方内错角 ∠A (°)', description: '折线上半段与 AB 的夹角', min: 20, max: 65, step: 5, defaultValue: 35, color: '#0284c7' },
      { key: 'angC', symbol: '∠C', label: '下方内错角 ∠C (°)', description: '折线下半段与 CD 的夹角', min: 20, max: 65, step: 5, defaultValue: 45, color: '#d97706' },
      { key: 'aux', symbol: '辅', label: '发射过点 P 平行辅助线', description: '0=隐藏辅助线，1=过拐点作 PE // AB', min: 0, max: 1, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'pf-open', label: '一键射出平行辅助线', emoji: '⚡', values: { angA: 35, angC: 45, aux: 1 }, note: '绿色虚线 PE // AB // CD 把拐角 ∠P 一刀分成上下两半：上半=35°，下半=45°，总和 80°！' },
    ],
    quests: [
      {
        id: 'g7-pa-q1',
        level: 1,
        title: '用平行辅助线凑出 90° 直角拐角',
        story: '已知上方 ∠A = 40°，请调节下方 ∠C 使中间拐点 ∠P 恰好成为 90° 直角，并打开平行辅助线开关看清推理过程！',
        goalHint: '令 ∠A=40°，调节 ∠C 使 ∠P=90°，并开启辅助线（aux=1）',
        initialParams: { angA: 40, angC: 30, aux: 0 },
        checkSuccess: ({ angA, angC, aux }) => angA === 40 && angC === 50 && aux === 1,
        liveProgressHint: () => '40° 加多少度等于 90°？调好 ∠C 后别忘了把绿色辅助线滑块拉到 1！',
        encouragement: '辅助线大师！“逢拐点，作平行”是解决整个初中平行线折线求角题的万能钥匙！',
        plainExplanation: '不管是往里凹的“猪蹄模型（∠P = ∠A + ∠C）”，还是往外凸的“铅笔模型（∠A + ∠P + ∠C = 360°）”，只要过每个拐点画一条平行线，再复杂的折线都会碎成最简单的内错角和同旁内角！',
      },
    ],
    pitfalls: [
      {
        id: 'g7-pa-pf1',
        tag: '高频陷阱',
        title: '没说“两直线平行”就直接判“同位角相等、内错角相等”为正确！',
        wrongHabit: '判断题：“同位角相等。”——顺手打 √！',
        rightUnderstanding: '任意两条不平行的相交直线被第三条线截，也有 4 对同位角，但它们根本不相等！必须有前缀【两直线平行】，同位角才相等！',
        exampleCase: '文字辨析：“对顶角相等”（永远正确 √，不需要平行前提）；“同位角相等”（必错 ×，缺两直线平行前提）！',
      },
      {
        id: 'g7-pa-pf2',
        tag: '易错点',
        title: '漏掉“在同一平面内”，误以为“垂直于同一条直线的两条直线一定平行”',
        wrongHabit: '只想着纸面上的三条线，忘了三维空间里墙角的长宽高三条棱！',
        rightUnderstanding: '看你房间墙角：横踢脚线和竖墙缝都垂直于另一条踢脚线，但它们互相垂直或异面，并不平行！必须加上【在同一平面内】！',
        exampleCase: '相反，“平行于同一条直线的两条直线互相平行”（平行公理推论）在三维空间也成立，不需要加同一平面前提！',
      },
    ],
    traps: [
      {
        id: 'g7-pa-tr1',
        title: '“同位角相等”缺前提必杀陷阱',
        question: '下列四个几何命题中，哪一个是真命题（永远正确）？',
        options: [
          {
            id: 'A',
            label: '同位角相等，内错角相等',
            isCorrect: false,
            trapTag: '漏掉“两直线平行”前提陷阱',
            diagnosis: '初一几何概念第一大坑！没有“两直线平行”这个大前提，随便画两条歪斜直线截出来的同位角根本不相等！',
          },
          {
            id: 'B',
            label: '垂直于同一条直线的两条直线互相平行',
            isCorrect: false,
            trapTag: '漏掉“在同一平面内”空间陷阱',
            diagnosis: '差了最关键的五个字“在同一平面内”！正方体相邻的棱垂直于同一条棱，但它们互相垂直不平行哦！',
          },
          {
            id: 'C',
            label: '对顶角相等',
            isCorrect: true,
            diagnosis: '概念功底超扎实！两条直线只要相交形成对顶角，因同角的补角相等，无需任何额外前提永远相等！',
          },
        ],
        shieldTip: '看到同位角/内错角相等先找“两直线平行”；看到双垂直推平行先找“同一平面内”！',
      },
    ],
    summaryPoints: [
      '三线八角骨架口诀：同位角找“F”型，内错角找“Z”型，同旁内角找“U”型。',
      '平行线折线拐点通法：过拐点作已知平行线的平行线，猪蹄模型 ∠P = ∠A + ∠C，铅笔模型三角和 360°。',
      '概念题严查两大前提：“两直线平行”和“在同一平面内”。',
    ],
    CanvasComponent: ParallelPigfootCanvas,
  },

  {
    id: 'g7-inequality-range',
    gradeId: 'G7',
    subject: '初中数学',
    grade: '七年级',
    chapter: '下册 · 一元一次不等式组含参压轴',
    title: '含参不等式组 · 空心与实心临界滑块',
    subtitle: '“不等式组恰有 3 个整数解，求 m 取值范围”端点的等号到底取不取？滑到临界点亲眼检验！',
    params: [
      { key: 'm', symbol: 'm', label: '右边界参数 m 的值', description: '移动红色射线端点 m，观察绿圈整数解个数', min: 1, max: 7, step: 0.5, defaultValue: 5, color: '#e11d48' },
      { key: 'strict', symbol: '型', label: '右端点空心/实心切换', description: '0 = 实心(x ≤ m 包含m) ｜ 1 = 空心(x < m 不含m)', min: 0, max: 1, step: 1, defaultValue: 0, color: '#0284c7' },
    ],
    presets: [
      { id: 'iq-m5-solid', label: 'x≤m 当 m=5 时(恰有3,4,5)', emoji: '🎯', values: { m: 5, strict: 0 }, note: 'x > 2 且 x ≤ 5（实心）：正好圈住 3、4、5 三个整数解！所以 m=5 可以取等号！' },
      { id: 'iq-m6-solid', label: 'x≤m 当 m=6 时(多出6变4个!)', emoji: '💥', values: { m: 6, strict: 0 }, note: '一旦实心 m 走到 6，整数 6 就被吃进来了（变成 3,4,5,6 四个整数解）！所以恰有3个整数解时 5 ≤ m < 6！' },
    ],
    quests: [
      {
        id: 'g7-iq-q1',
        level: 1,
        title: '验证“空心 x < m 恰有 3 个整数解”的右临界点',
        story: '把右端点切换为【空心 x < m（strict=1）】，然后把 m 推到整数 6，看看此时绿圈里有几个整数解！',
        goalHint: '设置空心模式（strict=1）且 m = 6，观察整数解是否仍为 3, 4, 5 三个',
        initialParams: { m: 4.5, strict: 0 },
        checkSuccess: ({ m, strict }) => strict === 1 && Math.abs(m - 6) < 0.05,
        liveProgressHint: () => '把蓝色滑块「空心/实心」拉到 1（空心 <），再把红色 m 拉到 6！',
        encouragement: '破除千古难题！因为 x < 6 是空心不含 6，哪怕 m 踩在 6 上，整数解依然只有 3、4、5 三个（此时范围变成 5 < m ≤ 6）！',
        plainExplanation: '做含参不等式压轴题再也不用瞎猜等号了，只需两步：① 先把 m 夹在两个相邻整数之间（如 5 和 6 之间）；② 单独把 m=5 和 m=6 代进去验一下符不符合题意，符合就添等号，不符合就不添！',
      },
    ],
    pitfalls: [
      {
        id: 'g7-iq-pf1',
        tag: '高频陷阱',
        title: '不等式两边同时乘或除以一个【负数】时，忘记把不等号方向调转过来！',
        wrongHabit: '解 -2x > 6，顺手照搬方程习惯写成 x > -3！',
        rightUnderstanding: '不等式性质 3：乘或除以负数，原本大的反而变小，不等号必须反向：-2x > 6 ⇒ x < -3！',
        exampleCase: '更隐蔽的含参陷阱：解 ax > a，不能直接写 x > 1！若 a < 0，两边除以负数 a 得 x < 1！',
      },
    ],
    traps: [
      {
        id: 'g7-iq-tr1',
        title: '含参不等式组“无解”临界等号陷阱',
        question: '若关于 x 的不等式组 { x > 2 ， x ≤ m } 无解，则参数 m 的取值范围是？',
        demoParams: { m: 2, strict: 0 },
        options: [
          {
            id: 'A',
            label: 'm < 2',
            isCorrect: false,
            trapTag: '临界点空心遇实心漏等号陷阱',
            diagnosis: '快把左侧画布的 m 拉到 2（实心）看一看！当 m = 2 时，不等式组变成“x > 2 且 x ≤ 2”——一个不含 2，一个含 2，还是没有任何公共数字，依然无解！所以 m = 2 也能取！',
          },
          {
            id: 'B',
            label: 'm ≤ 2',
            isCorrect: true,
            diagnosis: '满分临界直觉！代入 m = 2 检验：{x > 2 且 x ≤ 2} 交集为空无解，符合题意，果断带上等号 m ≤ 2！',
          },
          {
            id: 'C',
            label: 'm ≥ 2',
            isCorrect: false,
            trapTag: '把“无解”与“有解”开口方向搞反陷阱',
            diagnosis: '方向反啦！如果m>2（比如取m=5），x>2和x≤5在数轴2到5之间有一大片公共解！要让两条射线背道而驰没有公共部分，m必须在2或2的左边（m≤2），去左侧画布拉拉看！',
          },
        ],
        shieldTip: '含参不等式定等号唯一神技：把临界数字直接代回原不等式组单独检验！',
      },
      {
        id: 'g7-iq-tr2',
        title: '除以负数忘变向陷阱',
        question: '不等式 4 - 2x ≥ 0 的解集是？',
        options: [
          {
            id: 'A',
            label: 'x ≥ 2',
            isCorrect: false,
            trapTag: '除以负系数未改变不等号方向陷阱',
            diagnosis: '中招啦！移项得 -2x ≥ -4，下一步两边要除以【-2】（负数！），不等号必须翻转成 ≤！你代 x=3 进去算算 4-6=-2 根本不 ≥0！',
          },
          {
            id: 'B',
            label: 'x ≤ 2',
            isCorrect: true,
            diagnosis: '非常稳健！两边同除以 -2 立刻翻转不等号得 x ≤ 2！',
          },
          {
            id: 'C',
            label: 'x ≤ -2',
            isCorrect: false,
            trapTag: '移项变号后除负数漏消负号陷阱',
            diagnosis: '不等号方向翻对了，但数字正负号算错啦！4移到右边变成-4（即-2x≥-4），两边同除以-2时负负得正：(-4)÷(-2)=+2，所以解集是x≤2！',
          },
        ],
        shieldTip: '系数化 1 看正负：除以负数，不等号立刻掉头！',
      },
    ],
    summaryPoints: [
      '不等式两边乘或除以同一个负数，不等号方向必须改变（加减负数不改变方向！）。',
      '口诀：同大取大，同小取小，大小小大中间找，大大小小无处找（无解）。',
      '含参压轴题两步法：① 画数轴框出大致左右整数边界；② 逐个代入端点检验定“=”号。',
    ],
    CanvasComponent: InequalityIntervalCanvas,
  },
];
