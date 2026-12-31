import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createGeometryCutCanvas = (...args: Parameters<typeof import('../../engines/GeometryCutCanvas').createGeometryCutCanvas>) =>
  lazyCanvas(() => import('../../engines/GeometryCutCanvas').then((m) => m.createGeometryCutCanvas(...args)));
const createNumberBlockCanvas = (...args: Parameters<typeof import('../../engines/NumberBlockCanvas').createNumberBlockCanvas>) =>
  lazyCanvas(() => import('../../engines/NumberBlockCanvas').then((m) => m.createNumberBlockCanvas(...args)));
const createBalanceMotionCanvas = (...args: Parameters<typeof import('../../engines/BalanceMotionCanvas').createBalanceMotionCanvas>) =>
  lazyCanvas(() => import('../../engines/BalanceMotionCanvas').then((m) => m.createBalanceMotionCanvas(...args)));

const PolygonCutCanvas = createGeometryCutCanvas('polygon-cut-double');
const LcmFractionCanvas = createNumberBlockCanvas('lcm-fraction-grid');
const EquationBalanceCanvas = createBalanceMotionCanvas('equation-balance');
const TreePlantingCanvas = createBalanceMotionCanvas('tree-planting');
const CircleUnrollCanvas = createGeometryCutCanvas('circle-unroll-slice');
const CylinderConeCanvas = createGeometryCutCanvas('cylinder-cone-water');
const TrainEncounterCanvas = createBalanceMotionCanvas('train-encounter');

export const GRADES_5_TO_6_MODULES: TopicModule[] = [
  // ==================== 五年级 ====================
  {
    id: 'g5-polygon-area',
    gradeId: 'G5',
    subject: '小学数学',
    grade: '五年级',
    chapter: '上册 · 多边形的面积',
    title: '三角形与梯形面积 · 旋转倍拼工作台',
    subtitle: '求三角形和梯形面积为什么老忘“除以 2”？亲手复制旋转 180° 拼成平行四边形，看一眼记一辈子',
    params: [
      { key: 'topBase', symbol: '上', label: '上底长度（0=三角形）', description: '设为 0 就是三角形，大于 0 就是梯形', min: 0, max: 5, step: 1, defaultValue: 0, color: '#059669' },
      { key: 'base', symbol: '下', label: '下底长度', description: '底边长度', min: 3, max: 7, step: 1, defaultValue: 6, color: '#0284c7' },
      { key: 'height', symbol: '高', label: '垂直高度 h', description: '上下底之间的垂直距离（不是斜腰长！）', min: 2, max: 5, step: 1, defaultValue: 4, color: '#e11d48' },
      { key: 'cloneRotate', symbol: '拼', label: '复制旋转 180° 拼合', description: '拉到 1 用两个相同图形拼成平行四边形', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#d97706' },
    ],
    presets: [
      { id: 'pg-tri', label: '两个三角形拼平行四边形', emoji: '📐', values: { topBase: 0, base: 6, height: 4, cloneRotate: 1 }, note: '两个完全一样的三角形拼成了底 6、高 4 的平行四边形（面积24），所以 1 个三角形面积必须 ÷ 2 = 12！' },
      { id: 'pg-trap', label: '两个梯形拼大平行四边形', emoji: '▱', values: { topBase: 2, base: 6, height: 4, cloneRotate: 1 }, note: '拼成的大平行四边形底刚好是 (上底2 + 下底6) = 8，高是 4，所以 1 个梯形面积 = (2+6)×4÷2 = 16！' },
    ],
    quests: [
      {
        id: 'g5-pg-q1',
        level: 1,
        title: '亲手推导梯形面积公式',
        story: '为什么梯形面积要先“上底加下底”再“除以 2”？调出一个上底 3、下底 5、高 4 的梯形并把它旋转拼合！',
        goalHint: '设置上底=3，下底=5，高=4，并将「复制旋转拼合」拉满到 1.0',
        initialParams: { topBase: 0, base: 6, height: 4, cloneRotate: 0 },
        checkSuccess: ({ topBase, base, height, cloneRotate }) =>
          topBase === 3 && base === 5 && height === 4 && cloneRotate >= 0.95,
        liveProgressHint: () => '依次设置上底=3、下底=5、高=4，再把最下面的橙色拼合滑块拉到 1.0！',
        encouragement: '豁然开朗！倒过来的梯形上底刚好接在下底旁边，拼成底为 (3+5)=8 的平行四边形！',
        plainExplanation: '你看，当上底慢慢缩小到 0 时，梯形就变成了三角形：(0 + 底)×高÷2 = 底×高÷2！原来三角形和梯形根本就是同一套倍拼公式！',
      },
    ],
    pitfalls: [
      {
        id: 'g5-pg-pf1',
        tag: '高频陷阱',
        title: '已知三角形【面积】反求底或高时，忘了先把面积“乘 2”！',
        wrongHabit: '“三角形面积是 24 cm²，底是 6 cm，求高”，张口就来 24 ÷ 6 = 4 cm！',
        rightUnderstanding: '如果高是 4，底 6 × 高 4 ÷ 2 = 12 cm² 才对！反求高必须先还原成平行四边形面积：24 × 2 ÷ 6 = 8 cm！',
        exampleCase: '保命检查法：求出高之后，顺手代回 底×高÷2 算一下等不等于原面积！',
      },
      {
        id: 'g5-pg-pf2',
        tag: '易错点',
        title: '平行四边形给两条底和两条高（或给了斜边长），不找对应垂直关系乱乘！',
        wrongHabit: '平行四边形底边 10cm，斜邻边 6cm，底边上的垂直高 5cm，错算成 10 × 6 = 60！',
        rightUnderstanding: '求面积必须找互相垂直（带直角符号 ∟）的那一对“底和高”：10 × 5 = 50 cm²，斜边 6cm 是出题人放的烟雾弹！',
        exampleCase: '拉动长方形木框变成扁平行四边形：四条边长没变（周长不变），但高度变矮了，所以面积变小了！',
      },
    ],
    traps: [
      {
        id: 'g5-pg-tr1',
        title: '反求三角形高的“忘乘 2”头号陷阱',
        question: '一块三角形红领巾的面积是 30 平方分米，已知底边长 10 分米，这条底边对应的高是多少分米？',
        demoParams: { topBase: 0, base: 5, height: 3, cloneRotate: 1 },
        options: [
          {
            id: 'A',
            label: '30 ÷ 10 = 3 分米',
            isCorrect: false,
            trapTag: '逆运算忘记先乘2陷阱',
            diagnosis: '五年级期末一半同学都栽在这道题！你验算一下：底 10 × 高 3 ÷ 2 = 15，面积少了一半！反求高一定要先 30 × 2 还原成平行四边形面积！',
          },
          {
            id: 'B',
            label: '30 × 2 ÷ 10 = 6 分米',
            isCorrect: true,
            diagnosis: '极其扎实！先乘 2 还原成平行四边形面积 60，再除以底 10 得高 6 分米（验算 10×6÷2=30 满分）！',
          },
          {
            id: 'C',
            label: '30 ÷ 2 ÷ 10 = 1.5 分米',
            isCorrect: false,
            trapTag: '顺向公式记反连除2陷阱',
            diagnosis: '把正求面积的“除以2”记串到反求高上啦！你代回去验算：10×1.5÷2=7.5，面积差了4倍！可以在左侧画布把复制旋转拉到1，先30×2拼回平行四边形再除以底！',
          },
        ],
        shieldTip: '三角形/梯形正求面积要 ÷2，已知面积反求底高必须先 ×2！',
      },
      {
        id: 'g5-pg-tr2',
        title: '拉动长方形木框变形陷阱',
        question: '把一个用木条钉成的长方形框架，轻轻拉歪变成一个平行四边形，它的周长和面积怎么变化？',
        options: [
          {
            id: 'A',
            label: '周长不变，面积也不变',
            isCorrect: false,
            trapTag: '误以为边长不变面积就不变陷阱',
            diagnosis: '掉坑啦！四根木条长度确实没变（周长不变），但你把它拉歪压扁后，底没变，【垂直高度 h 变矮了】，所以里面的面积越压越小！',
          },
          {
            id: 'B',
            label: '周长不变，面积变小',
            isCorrect: true,
            diagnosis: '完全正确！木条总长不变所以周长不变，越拉越扁高越矮，面积越来越小！',
          },
          {
            id: 'C',
            label: '周长变小，面积也变小',
            isCorrect: false,
            trapTag: '把图形变矮误当木条缩短陷阱',
            diagnosis: '框子看着变扁了，但钉框架的那4根木条一根也没锯短呀！四条边的总长度一点没变，所以周长是不变的，只有垂直高度h变矮导致面积变小！',
          },
        ],
        shieldTip: '剪拼平行四边形（面积不变周长变）；拉歪木框（周长不变面积变小）！',
      },
    ],
    summaryPoints: [
      '三角形面积 = 底×高÷2（反求：高 = 面积×2÷底）；梯形面积 = (上底+下底)×高÷2。',
      '底和高必须是一对互相垂直（带直角标）的搭档，斜边长度不能直接当高乘。',
      '等底等高的所有三角形，不论形状怎么歪斜，面积永远相等；且等于等底等高平行四边形面积的一半。',
    ],
    CanvasComponent: PolygonCutCanvas,
  },

  {
    id: 'g5-lcm-fraction',
    gradeId: 'G5',
    subject: '小学数学',
    grade: '五年级',
    chapter: '下册 · 分数的意义和加减法',
    title: '异分母分数通分 · 透明胶片网格叠合台',
    subtitle: '为什么 1/2 + 1/3 不能等于 2/5？把竖切与横切透明胶片叠在一起，亲眼看见公分母诞生',
    params: [
      { key: 'd1', symbol: '母A', label: '左胶片竖切份数', description: '表示分数 1/母A', min: 2, max: 6, step: 1, defaultValue: 2, color: '#0284c7' },
      { key: 'd2', symbol: '母B', label: '右胶片横切份数', description: '表示分数 1/母B', min: 2, max: 6, step: 1, defaultValue: 3, color: '#d97706' },
      { key: 'overlap', symbol: '叠', label: '透明胶片叠合通分', description: '向右拉到 1 把横竖切割线叠在同一张图上', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'lf-2-3', label: '1/2 + 1/3 叠出 6 格', emoji: '🪟', values: { d1: 2, d2: 3, overlap: 1 }, note: '竖切 2 份和横切 3 份叠在一起自动切成 6 小格：1/2 占 3 小格(3/6)，1/3 占 2 小格(2/6)，合起来是 5/6！' },
    ],
    quests: [
      {
        id: 'g5-lf-q1',
        level: 1,
        title: '叠合通分计算 1/3 + 1/4',
        story: '1/3 的长条和 1/4 的长条大小不一样没法直接加，快把两张胶片分别调成 3 份和 4 份，再叠在一起找出公共小方格！',
        goalHint: '令左分母=3、右分母=4，并将「叠合通分」滑块拉满到 1.0',
        initialParams: { d1: 2, d2: 3, overlap: 0 },
        checkSuccess: ({ d1, d2, overlap }) =>
          ((d1 === 3 && d2 === 4) || (d1 === 4 && d2 === 3)) && overlap >= 0.95,
        liveProgressHint: () => '调出 3 和 4，再把绿色叠合滑块推到最右边 1.0！',
        encouragement: '太直观了！3×4 = 12 个一样大的小方格：4/12 + 3/12 = 7/12！',
        plainExplanation: '通分不是死板的数字游戏，而是“把大块切碎成同样尺寸的小块”——单位尺寸统一了，分子才能相加减！',
      },
    ],
    pitfalls: [
      {
        id: 'g5-lf-pf1',
        tag: '高频陷阱',
        title: '带单位的“具体长度（3/5 米）” vs 不带单位的“分率（占全长的 3/5）”彻底搞混！',
        wrongHabit: '“把 3 米长的绳子平均剪成 5 段，每段占全长的（3/5），每段长（1/5）米”——全填反了！',
        rightUnderstanding: '① 问“每段占全长的几分之几”（没单位）：把整根绳子看作单位“1”，平均分 5 段每段永远是 1/5！② 问“每段长多少米”（有单位）：用真实总米数 3 米 ÷ 5 = 3/5 米！',
        exampleCase: '秒杀口诀：没单位拿 1 除（1÷段数）；有单位拿真实总长除（总长÷段数）！',
      },
    ],
    traps: [
      {
        id: 'g5-lf-tr1',
        title: '五年级第一杀手：分绳子带不带单位陷阱',
        question: '把一根 4 米长的木料平均锯成 5 段，每段占全长的几分之几？每段长多少米？',
        options: [
          {
            id: 'A',
            label: '每段占全长的 4/5，每段长 1/5 米',
            isCorrect: false,
            trapTag: '分率与具体数量颠倒陷阱',
            diagnosis: '这题堪称五年级期末错题王！如果每段占全长的 4/5，那 5 段加起来岂不是全长的 4 倍了？没单位问的是“5份占1份”，应该用 1÷5 = 1/5！',
          },
          {
            id: 'B',
            label: '每段占全长的 1/5，每段长 4/5 米',
            isCorrect: true,
            diagnosis: '功底超强！不带单位看份数（1÷5 = 1/5），带“米”字算真长度（4米÷5 = 4/5米），稳稳拿满分！',
          },
          {
            id: 'C',
            label: '每段占全长的 1/5，每段长 1/5 米',
            isCorrect: false,
            trapTag: '把具体总长也误当单位“1”陷阱',
            diagnosis: '前半问全对，后半问掉坑啦！如果每段只有1/5米，5段拼回去才1米，原本4米长的木料凭空少了3米！带单位“米”算真实长度要用总长4米÷5=4/5米！',
          },
        ],
        shieldTip: '分绳子两连问：没单位用“1 ÷ 段数”，有单位用“真实总长 ÷ 段数”！',
      },
    ],
    summaryPoints: [
      '异分母分数加减法：先通分（找分母的最小公倍数统一分数单位），再把分子相加减，分母不变。',
      '结果必须化为最简分数（分子分母约去最大公因数）。',
      '严密区分“分率（无单位，把整体看作1）”与“具体数量（带米/千克等单位）”。',
    ],
    CanvasComponent: LcmFractionCanvas,
  },

  {
    id: 'g5-equation-balance',
    gradeId: 'G5',
    subject: '小学数学',
    grade: '五年级',
    chapter: '上册 · 简易方程',
    title: '简易方程 · 双盘物理平衡天平',
    subtitle: '移项为什么一定要变号？在天平上亲手拿砝码，只拿一边天平立刻歪斜报警！',
    params: [
      { key: 'takeLeft', symbol: '左减', label: '左盘拿走砝码 (g)', description: '从左盘 2x + 4g 中拿走几克散装砝码', min: 0, max: 4, step: 1, defaultValue: 0, color: '#0284c7' },
      { key: 'takeRight', symbol: '右减', label: '右盘拿走砝码 (g)', description: '从右盘 14g 中同步拿走几克砝码', min: 0, max: 10, step: 1, defaultValue: 0, color: '#059669' },
      { key: 'divBoth', symbol: '平分', label: '两边同时平分份数', description: '1=不平分，2=左右两盘物品都平均分成2半', min: 1, max: 2, step: 1, defaultValue: 1, color: '#d97706' },
    ],
    presets: [
      { id: 'eq-step1', label: '第一步：两边同减4g', emoji: '⚖️', values: { takeLeft: 4, takeRight: 4, divBoth: 1 }, note: '左右同时拿走 4g 砝码，天平保持水平：2x = 14 - 4 = 10g！' },
      { id: 'eq-step2', label: '第二步：两边同除以2', emoji: '🎁', values: { takeLeft: 4, takeRight: 4, divBoth: 2 }, note: '2 个礼盒重 10g，左右同时取一半（除以2），1 个礼盒 x = 5g！' },
    ],
    quests: [
      {
        id: 'g5-eq-q1',
        level: 1,
        title: '保持天平平衡解出 2x + 4 = 14',
        story: '左盘有 2 个神秘礼盒 x 和 4g 砝码，右盘有 14g 砝码。请通过“两边同减砝码”再“两边同时平分”，让左盘只剩 1 个礼盒且天平完全水平！',
        goalHint: '左减=4，右减=4，两边平分=2，让天平水平测出 x=5',
        initialParams: { takeLeft: 0, takeRight: 0, divBoth: 1 },
        checkSuccess: ({ takeLeft, takeRight, divBoth }) =>
          takeLeft === 4 && takeRight === 4 && divBoth === 2,
        liveProgressHint: ({ takeLeft, takeRight }) =>
          takeLeft !== 4 || takeRight !== 4
            ? '先把左盘那 4g 零头砝码拿走，同时右盘也拿走 4g，让天平恢复水平！'
            : '漂亮，现在 2x = 10g！再把「两边同时平分份数」拉到 2！',
        encouragement: '天平稳稳居中！1 个礼盒 x 正好等于 5g！',
        plainExplanation: '你看：左边的 +4 消失，右边就变成了 14 - 4，表面看像“+4 跨过等号变成 -4（移项变号）”，骨子里其实是天平左右同时减去了 4！',
      },
    ],
    pitfalls: [
      {
        id: 'g5-eq-pf1',
        tag: '高频陷阱',
        title: '未知数在减数位置（如 20 - x = 12），误算成 x = 20 + 12 = 32！',
        wrongHabit: '看见减号移过去变加号，直接把减号跟在 20 头上，写成 x = 20 + 12！',
        rightUnderstanding: '减号是跟着 x 的（-x）！两边同时加上 x 变成 20 = 12 + x，再两边同减 12 得 x = 20 - 12 = 8（或者用“减数 = 被减数 - 差”）！',
        exampleCase: '同理：未知数在除数位置 24 ÷ x = 6，x = 24 ÷ 6 = 4（绝不是 24 × 6）！',
      },
    ],
    traps: [
      {
        id: 'g5-eq-tr1',
        title: '未知数当减数的移项陷阱',
        question: '解方程 30 - x = 18，x 等于多少？',
        options: [
          {
            id: 'A',
            label: 'x = 30 + 18 = 48',
            isCorrect: false,
            trapTag: '盲目把减号变加号陷阱',
            diagnosis: '中计啦！你把 x=48 代回去试试：30 - 48 根本不等于 18！减号属于 x 不属于 30，减数 = 被减数 - 差！',
          },
          {
            id: 'B',
            label: 'x = 30 - 18 = 12',
            isCorrect: true,
            diagnosis: '稳如泰山！30 减去 12 刚好等于 18，解方程代回原式心算 2 秒检验就永远不会错！',
          },
          {
            id: 'C',
            label: 'x = 18 - 30（不够减无解）',
            isCorrect: false,
            trapTag: '盲目用右边减左边顺序颠倒陷阱',
            diagnosis: '被减数和差的位置摆反啦！在左侧天平上30=18+x，左右同时拿走18，剩下x=30-18=12，把12代回原式30-12=18稳稳成立！',
          },
        ],
        shieldTip: '遇到 a - x = b 或 a ÷ x = b 要警觉，算完把 x 代回左边验算一遍！',
      },
    ],
    summaryPoints: [
      '等式性质 1：天平两边同时加上或减去同一个数，左右依然平衡。',
      '等式性质 2：天平两边同时乘或除以同一个不为 0 的数，左右依然平衡。',
      '万能防错习惯：解出 x 后花 3 秒钟代回原方程左边算一下看等不等于右边。',
    ],
    CanvasComponent: EquationBalanceCanvas,
  },

  {
    id: 'g5-tree-planting',
    gradeId: 'G5',
    subject: '小学数学',
    grade: '五年级',
    chapter: '上册 · 数学广角——植树问题',
    title: '植树与锯木头爬楼梯 · 间隔段数沙盒',
    subtitle: '到底加 1、减 1 还是不加不减？切换两端大楼障碍，看清“段数”与“点数”的真相',
    params: [
      { key: 'roadLen', symbol: '长', label: '小路总长度 (m)', description: '整条小路全长', min: 10, max: 30, step: 5, defaultValue: 20, color: '#0284c7' },
      { key: 'gap', symbol: '距', label: '相邻两棵树间距 (m)', description: '每隔几米种一棵', min: 5, max: 10, step: 5, defaultValue: 5, color: '#d97706' },
      { key: 'mode', symbol: '型', label: '端点栽种模式', description: '+1:两端都栽 ｜ 0:只栽一端/环形 ｜ -1:两端有楼不栽', min: -1, max: 1, step: 1, defaultValue: 1, color: '#059669' },
    ],
    presets: [
      { id: 'tp-both', label: '两端都栽（棵数=段+1）', emoji: '🌲', values: { roadLen: 20, gap: 5, mode: 1 }, note: '20米每隔5米分4段，头尾都种树，一共 4 + 1 = 5 棵树！' },
      { id: 'tp-none', label: '两楼之间 / 锯木头（段-1）', emoji: '🪵', values: { roadLen: 20, gap: 5, mode: -1 }, note: '两栋楼之间两端不能种树（就像把木头锯成 4 段只需在中间锯 3 刀）：4 - 1 = 3！' },
    ],
    quests: [
      {
        id: 'g5-tp-q1',
        level: 1,
        title: '两栋教学楼之间种几棵树？',
        story: '两栋教学楼相距 30 米，每隔 5 米种一棵桂花树（紧贴墙根的两端不能种），亲手切到“两端有楼不栽”模式数一数！',
        goalHint: '设置路长=30m，间距=5m，模式=-1（两端有楼不栽）',
        initialParams: { roadLen: 20, gap: 5, mode: 1 },
        checkSuccess: ({ roadLen, gap, mode }) => roadLen === 30 && gap === 5 && mode === -1,
        liveProgressHint: () => '把路长拉到 30、间距 5，再把绿色模式滑块往左拉到 -1！',
        encouragement: '清清楚楚！30÷5 = 6 段间隔，两头被楼挡住不种，中间正好种 6 - 1 = 5 棵树！',
        plainExplanation: '伸出你的 5 根手指看指缝：5 根手指夹着 4 个指缝（两端都栽：点比段多 1）；而把一根香肠切 4 段只要在中间切 3 刀（两端不切：刀数比段数少 1）！',
      },
    ],
    pitfalls: [
      {
        id: 'g5-tp-pf1',
        tag: '高频陷阱',
        title: '爬楼梯 / 敲钟 / 锯木头问题，直接用除法忘记“减 1”！',
        wrongHabit: '“从 1 楼爬到 3 楼用了 12 秒，照这样从 1 楼爬到 6 楼要几秒？”——错算成 12÷3×6 = 24 秒！',
        rightUnderstanding: '1 楼不用爬！从 1 楼到 3 楼其实只爬了 3 - 1 = 2 层楼梯（每层 6 秒）；从 1 楼到 6 楼要爬 6 - 1 = 5 层楼梯，需 5×6 = 30 秒！',
        exampleCase: '同理：大钟敲 4 下用了 6 秒（4 下之间只有 3 个时间间隔，每间隔 2 秒）；锯成 5 段只需锯 4 次！',
      },
      {
        id: 'g5-tp-pf2',
        tag: '易错点',
        title: '马路**两旁**都植树，算完一边的棵数忘了最后“乘 2”！',
        wrongHabit: '题目写“在 100 米街道【两旁】每隔 5 米安装路灯（两端都装）”，算完 100÷5+1=21 盏就收工了！',
        rightUnderstanding: '街道“两旁 / 两侧”代表左边一排、右边还有一排，最后一步必须 21 × 2 = 42 盏！',
        exampleCase: '看到植树/路灯题立刻圈出是“一侧”还是“两侧/两旁”！',
      },
    ],
    traps: [
      {
        id: 'g5-tp-tr1',
        title: '爬楼梯与锯木头经典必考陷阱',
        question: '木工师傅把一根长木头锯成 3 段用了 6 分钟。如果按同样速度把另一根同样的木头锯成 6 段，需要几分钟？',
        demoParams: { roadLen: 15, gap: 5, mode: -1 },
        options: [
          {
            id: 'A',
            label: '6 ÷ 3 × 6 = 12 分钟',
            isCorrect: false,
            trapTag: '把段数当锯的次数陷阱',
            diagnosis: '经典大坑！锯成 3 段其实只在中间锯了 3 - 1 = 2 刀（每锯一刀 3 分钟）；锯成 6 段要锯 6 - 1 = 5 刀，不是两倍关系哦！',
          },
          {
            id: 'B',
            label: '6 ÷ (3 - 1) × (6 - 1) = 3 × 5 = 15 分钟',
            isCorrect: true,
            diagnosis: '神探级洞察力！锯 3 段是 2 刀（每刀 3 分钟），锯 6 段要锯 5 刀，3 × 5 = 15 分钟，滴水不漏！',
          },
          {
            id: 'C',
            label: '6 ÷ (3 - 1) × 6 = 18 分钟',
            isCorrect: false,
            trapTag: '前半步减1后半步忘减1半途陷阱',
            diagnosis: '好可惜，只差最后一步！你已经算对每锯1刀要6÷2=3分钟，但锯成6段只需要锯6-1=5刀（第5刀锯下去最后两段同时分开），不用锯6刀，是3×5=15分钟！',
          },
        ],
        shieldTip: '锯木头看“刀数 = 段数 - 1”；爬楼梯看“层数 = 终楼 - 起楼”；敲钟看“间隔 = 一下数 - 1”！',
      },
    ],
    summaryPoints: [
      '第一步永远先求间隔段数：段数 = 总长 ÷ 间距。',
      '三种模式：两端都栽（棵=段+1）；环形封闭或只栽一端（棵=段）；两楼之间或锯木头刀数（点=段-1）。',
      '审题必圈关键词：“一旁”还是“两旁”（两旁最后要 ×2）。',
    ],
    CanvasComponent: TreePlantingCanvas,
  },

  // ==================== 六年级 ====================
  {
    id: 'g6-circle-pi',
    gradeId: 'G6',
    subject: '小学数学',
    grade: '六年级',
    chapter: '上册 · 圆的周长与面积',
    title: '圆的化曲为直 · 扇形咬合变长方形',
    subtitle: '把圆切成 32 份上下交错插拢，亲眼看着弯弯的圆变成“长 πr、宽 r”的长方形',
    params: [
      { key: 'r', symbol: 'r', label: '圆的半径', description: '圆心到圆周的距离', min: 1.5, max: 3.0, step: 0.5, defaultValue: 2.0, color: '#e11d48' },
      { key: 'slices', symbol: '份', label: '切分扇形等份数', description: '份数越多，拼成的图形越接近标准长方形', min: 4, max: 32, step: 4, defaultValue: 8, color: '#0284c7' },
    ],
    presets: [
      { id: 'cir-32', label: '切32份逼近长方形', emoji: '🥧', values: { r: 2.0, slices: 32 }, note: '切成 32 份后，上下弧线几乎拉直成水平线！长方形的长是圆周长的一半 πr，宽是 r，面积就是 πr×r = πr²！' },
    ],
    quests: [
      {
        id: 'g6-ci-q1',
        level: 1,
        title: '把半径为 2.5 的圆无限逼近长方形',
        story: '把圆的半径调到 2.5，再把切分份数推到最高 32 份，仔细观察拼成的长方形比原来的圆多出了哪两条边！',
        goalHint: '设置半径 r = 2.5，切分份数 = 32',
        initialParams: { r: 1.5, slices: 4 },
        checkSuccess: ({ r, slices }) => Math.abs(r - 2.5) < 0.05 && slices === 32,
        liveProgressHint: () => '将红色半径拉到 2.5，蓝色切分份数拉到最右端 32！',
        encouragement: '洞察入微！拼成长方形后，面积和圆一模一样，但【周长】比圆多出了左右两条半径（2r）！',
        plainExplanation: '这正是六年级常考压轴小题：“把圆剪拼成近似长方形，周长增加了 6cm，求圆面积”——增加的 6cm 就是左右两条宽 2r，立刻推出半径 r = 3cm！',
      },
    ],
    pitfalls: [
      {
        id: 'g6-ci-pf1',
        tag: '高频陷阱',
        title: '求【半圆的周长】时，算完圆周长的一半 πr，忘了加上底下封口的直径 2r！',
        wrongHabit: '“半径 4cm 的半圆纸片，周长是多少？”——直接写 3.14×4 = 12.56 cm！',
        rightUnderstanding: '12.56 cm 只是上面那半圈弯弧（圆周长的一半）！半圆纸片底下还有一条笔直的直径封口呢：半圆周长 = πr + 2r = 12.56 + 8 = 20.56 cm！',
        exampleCase: '记忆公式：半圆面积直接 ÷2（πr²÷2），但半圆周长必须“半弧 + 直径”（5.14r）！',
      },
      {
        id: 'g6-ci-pf2',
        tag: '易错点',
        title: '把 r²（r × r）粗心算成 r × 2！',
        wrongHabit: '半径 r = 3，算 πr² 时顺口背成 3×2=6，写成 6π！',
        rightUnderstanding: '3² 是两个 3 相乘（3 × 3 = 9），面积是 9π = 28.26，绝对不是 3×2！',
        exampleCase: '半径扩大到原来的 3 倍：周长扩大 3 倍，但面积扩大 3² = 9 倍！',
      },
    ],
    traps: [
      {
        id: 'g6-ci-tr1',
        title: '半圆周长“忘加直径”必考陷阱',
        question: '把一个半径为 2 厘米的圆剪成两个半圆，其中一个半圆的周长是多少厘米？（π 取 3.14）',
        options: [
          {
            id: 'A',
            label: '2 × 3.14 × 2 ÷ 2 = 6.28 厘米',
            isCorrect: false,
            trapTag: '把半圆弧长当半圆周长陷阱',
            diagnosis: '六年级第一高频错题！6.28 厘米只是弯弯的半圆弧，半圆是个封闭图形，剪开处新露出了一条长 4 厘米的直径没加进去呢！',
          },
          {
            id: 'B',
            label: '6.28 + 2 × 2 = 10.28 厘米',
            isCorrect: true,
            diagnosis: '满分防坑！半圆周长 = 圆周长一半(6.28) + 一条直径(4) = 10.28 厘米！',
          },
          {
            id: 'C',
            label: '6.28 + 2 = 8.28 厘米',
            isCorrect: false,
            trapTag: '半圆封口只加一条半径忘乘2陷阱',
            diagnosis: '已经想起来要加直边封口，但少加了一半！半圆底部那条直边是一整条【直径2r=4厘米】，不是一条半径2厘米，所以是6.28+4=10.28厘米！',
          },
        ],
        shieldTip: '看到“半圆的周长”立刻敲警钟：弯弧 πr 加直边 2r，一条直径不能丢！',
      },
      {
        id: 'g6-ci-tr2',
        title: '圆剪拼成长方形周长变化陷阱',
        question: '把一个半径为 r 的圆平均剪成若干份拼成一个近似长方形，拼成后面积和周长怎么变？',
        demoParams: { r: 2.0, slices: 32 },
        options: [
          {
            id: 'A',
            label: '面积不变，周长也不变',
            isCorrect: false,
            trapTag: '漏看左右两条半径宽陷阱',
            diagnosis: '快看左侧画布右边的长方形！它的上下两条长合起来等于圆周长 2πr，但左右两边还多出了两条竖直的宽（r + r = 2r）！',
          },
          {
            id: 'B',
            label: '面积不变，周长比原来增加了 2r（一条直径的长）',
            isCorrect: true,
            diagnosis: '观察太细致了！上下长=圆周长，左右多出两条半径 2r，面积守恒而周长增加 2r！',
          },
          {
            id: 'C',
            label: '面积变大，周长比原来增加了 r',
            isCorrect: false,
            trapTag: '拼图误判面积且只算单侧半径陷阱',
            diagnosis: '两处小误会：扇形只是换个位置咬合，没多一块也没少一块，面积绝对不变；而长方形左右两侧各多出1条半径当宽，合起来增加了2r而不是1个r！',
          },
        ],
        shieldTip: '圆拼近似长方形：面积不变，周长多出 2 条半径（2r）！',
      },
    ],
    summaryPoints: [
      '圆周长 C = πd = 2πr；圆面积 S = πr²（切记 r² = r×r，不是 r×2）。',
      '半圆周长 = πr + 2r ≈ 5.14r（绝不等于圆周长的一半）。',
      '半径扩大 k 倍，直径和周长扩大 k 倍，面积扩大 k² 倍。',
    ],
    CanvasComponent: CircleUnrollCanvas,
  },

  {
    id: 'g6-cylinder-cone',
    gradeId: 'G6',
    subject: '小学数学',
    grade: '六年级',
    chapter: '下册 · 圆柱与圆锥',
    title: '圆柱与圆锥 · 等底等高 1:3 倒水实验室',
    subtitle: '为什么圆锥体积要乘 1/3？拿起圆锥量杯往等底等高圆柱缸里倒水，刚好 3 杯平齐缸口！',
    params: [
      { key: 'r', symbol: 'r', label: '共同底面半径', description: '圆锥与圆柱底面圆的半径相同', min: 2, max: 4, step: 1, defaultValue: 3, color: '#0284c7' },
      { key: 'h', symbol: 'h', label: '共同高度', description: '圆锥与圆柱一样高', min: 3, max: 6, step: 1, defaultValue: 5, color: '#059669' },
      { key: 'pours', symbol: '杯', label: '倒入圆锥水的杯数', description: '往右边圆柱缸里倒几满杯圆锥水', min: 0, max: 3, step: 1, defaultValue: 1, color: '#d97706' },
    ],
    presets: [
      { id: 'cc-full', label: '倒满 3 杯刚好齐口', emoji: '🫗', values: { r: 3, h: 5, pours: 3 }, note: '第 3 杯圆锥水倒进去，水位正好升到 3/3 满缸！所以 V圆锥 = 1/3 V圆柱（削去部分占 2/3）！' },
    ],
    quests: [
      {
        id: 'g6-cc-q1',
        level: 1,
        title: '完成 3 杯倒水实验',
        story: '把左边的圆锥杯装满水连续倒 3 次进右边的等底等高圆柱缸，观察每次水位停在几分之几刻度！',
        goalHint: '将「倒入圆锥水的杯数」从 1 逐步拉到 3 灌满圆柱缸',
        initialParams: { r: 3, h: 5, pours: 1 },
        checkSuccess: ({ pours }) => pours === 3,
        liveProgressHint: ({ pours }) => `已倒入 ${pours} 杯（水位在 ${pours}/3），继续拉到 3 杯！`,
        encouragement: '严丝合缝满缸！圆柱占 3 份，圆锥占 1 份，如果把圆柱木料削成最大圆锥，削掉的木屑就占 2 份！',
        plainExplanation: '把圆柱看成“3 份”，等底等高的圆锥就是“1 份”，两者相差“2 份”——掌握这个 3 : 1 : 2 的份数关系，所有削木头、熔铸变形题都能口算秒杀！',
      },
    ],
    pitfalls: [
      {
        id: 'g6-cc-pf1',
        tag: '高频陷阱',
        title: '体积相等且底面积也相等时，误以为“圆锥的高也是圆柱高的 1/3”！',
        wrongHabit: '“圆柱和圆锥等体积等底，圆柱高 6cm，圆锥高多少？”——顺手写 6 × 1/3 = 2 cm！',
        rightUnderstanding: '圆锥天生瘦尖吃亏（要打三折 ×1/3），想和圆柱体积一样大、底还一样大，圆锥必须长得【高出 3 倍】才能追平！所以圆锥高 = 6 × 3 = 18 cm！',
        exampleCase: '反比补偿原则：等底等体积时，圆锥的高是圆柱高的 3 倍（h锥 = 3h柱）！',
      },
      {
        id: 'g6-cc-pf2',
        tag: '易错点',
        title: '算烟囱、通风管、压路机滚筒表面积时，多算了上下两个底面圆！',
        wrongHabit: '看到圆柱表面积就无脑套 2πrh + 2πr²！',
        rightUnderstanding: '烟囱和通风管两头要是封死了还怎么通烟通风？它们【只有侧面积 2πrh】；无盖水桶只有【1 个底面 + 侧面】！',
        exampleCase: '做圆柱表面积先问自己：这东西有几个盖？（无盖管=0底，水桶笔筒=1底，油桶罐头=2底）。',
      },
    ],
    traps: [
      {
        id: 'g6-cc-tr1',
        title: '等体积等底“谁是3倍”反转陷阱',
        question: '一个圆柱和一个圆锥的【底面积相等，体积也相等】。已知圆柱的高是 4 厘米，那么圆锥的高是多少厘米？',
        options: [
          {
            id: 'A',
            label: '4 ÷ 3 = 4/3 厘米',
            isCorrect: false,
            trapTag: '盲目看见圆锥就乘1/3陷阱',
            diagnosis: '掉进六年级经典反转坑啦！如果圆锥高只有 4/3 厘米，它又矮又尖，体积只有圆柱的 1/9 了！要和圆柱体积相等，圆锥必须长到 3 倍高才行！',
          },
          {
            id: 'B',
            label: '4 × 3 = 12 厘米',
            isCorrect: true,
            diagnosis: '逻辑满分！V锥 = 1/3 × S × 12 = 4S，V柱 = S × 4 = 4S，圆锥长高 3 倍正好补回 1/3 的折扣！',
          },
          {
            id: 'C',
            label: '4 厘米（和圆柱一样高）',
            isCorrect: false,
            trapTag: '漏看圆锥体积公式1/3系数陷阱',
            diagnosis: '去左侧画布倒水试试就知道啦：如果圆锥和圆柱一样高（都是4厘米），等底等高的圆锥体积只有圆柱的1/3！圆锥必须长到4×3=12厘米高才能和圆柱体积相等！',
          },
        ],
        shieldTip: '等底等高比体积：柱3锥1；等底等体积比高：锥必须长高3倍（锥3柱1）！',
      },
      {
        id: 'g6-cc-tr2',
        title: '削木头“削去多少”份数陷阱',
        question: '把一段体积为 24 立方分米的圆柱形木料，削成一个最大的圆锥，被【削去】的木屑体积是多少？',
        demoParams: { r: 3, h: 5, pours: 1 },
        options: [
          {
            id: 'A',
            label: '24 × 1/3 = 8 立方分米',
            isCorrect: false,
            trapTag: '把留下的圆锥当成削去部分陷阱',
            diagnosis: '审题大意啦！8 立方分米是留下来的那个圆锥（1份），题目问的是被刀【削掉的木屑】（3 - 1 = 2份）哦！',
          },
          {
            id: 'B',
            label: '24 × 2/3 = 16 立方分米',
            isCorrect: true,
            diagnosis: '审题极其仔细！圆柱3份，留下最大圆锥1份(8)，削掉2份(16)，一分不差！',
          },
          {
            id: 'C',
            label: '24 ÷ 2 = 12 立方分米',
            isCorrect: false,
            trapTag: '误以为削成尖顶刚好去一半陷阱',
            diagnosis: '侧面看圆锥斜着削下去很像去了一半，但立体空间里圆锥越往上收缩越快！左侧画布倒水实验证明等底等高圆锥只占1/3（8立方分米），所以被削掉的是2/3，即16立方分米！',
          },
        ],
        shieldTip: '圆柱削最大圆锥“3-1-2模型”：圆柱3份，圆锥1份，削去2份！',
      },
    ],
    summaryPoints: [
      '只有“等底等高”时，圆锥体积才是圆柱体积的 1/3（V锥 = 1/3 Sh）。',
      '圆柱 3 份、圆锥 1 份、差值（削去部分）2 份。',
      '等体积等底时，圆锥的高是圆柱的 3 倍；做表面积题先判断有几个底面（通风管0个、水桶1个、罐头2个）。',
    ],
    CanvasComponent: CylinderConeCanvas,
  },

  {
    id: 'g6-motion-problems',
    gradeId: 'G6',
    subject: '小学数学',
    grade: '六年级',
    chapter: '综合专题 · 行程问题（火车过桥与相遇追及）',
    title: '火车过桥慢动作 · 动态时间轴实验室',
    subtitle: '火车完全通过大桥为什么不是只走“桥长”？拖动时间轴看车头到车尾多走出的那截车身！',
    params: [
      { key: 'bridgeLen', symbol: '桥', label: '大桥长度 (m)', description: '大桥本身的长度', min: 200, max: 400, step: 50, defaultValue: 300, color: '#0284c7' },
      { key: 'trainLen', symbol: '车', label: '火车车身长 (m)', description: '火车头到火车尾的长度', min: 60, max: 160, step: 20, defaultValue: 100, color: '#e11d48' },
      { key: 'speed', symbol: '速', label: '火车速度 (m/s)', description: '每秒前进多少米', min: 10, max: 40, step: 10, defaultValue: 20, color: '#d97706' },
      { key: 'time', symbol: 't', label: '行驶时间 (秒)', description: '拖动时间轴慢动作观察过桥全过程', min: 0, max: 25, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'tr-bridge-only', label: 't=15秒：车头到桥尾（未过完！）', emoji: '⚠️', values: { bridgeLen: 300, trainLen: 100, speed: 20, time: 15 }, note: '看！15 秒走了 300m（桥长），此时只是车头刚到桥尾，整个 100m 车身还全压在桥上没出去呢！' },
      { id: 'tr-full-pass', label: 't=20秒：车尾离桥（完全通过！）', emoji: '🚄', values: { bridgeLen: 300, trainLen: 100, speed: 20, time: 20 }, note: '20 秒走了 300+100=400m，车尾终于刚好离开桥面，这才叫“完全通过大桥”！' },
    ],
    quests: [
      {
        id: 'g6-mp-q1',
        level: 1,
        title: '精准定格“车尾刚离开大桥”的时刻',
        story: '大桥长 300 米，高铁长 100 米，速度 20 米/秒。请拖动时间 t，让高铁车尾不多不少正好离开大桥右端！',
        goalHint: '保持桥长300、车身100、速度20，调节时间 t 停在完全过桥的那一秒',
        initialParams: { bridgeLen: 300, trainLen: 100, speed: 20, time: 10 },
        checkSuccess: ({ bridgeLen, trainLen, speed, time }) =>
          bridgeLen === 300 && trainLen === 100 && speed === 20 && time === 20,
        liveProgressHint: ({ time }) =>
          time === 15
            ? '15 秒时车头刚到桥头，但整个红车身还在桥上呢！继续往右拉时间 t！'
            : `当前 t = ${time} 秒，车头走了 ${20 * time} 米，盯紧红色车尾什么时候刚出蓝色桥面！`,
        encouragement: '精准卡点 20 秒！车头足足走了 300(桥) + 100(车) = 400 米！',
        plainExplanation: '盯住“车头黄色小旗”就能一秒看穿所有火车题：① 完全过桥（车头上桥→车尾离桥）：路程 = 桥长 + 车长；② 整列火车完全在桥上（车尾上桥→车头到桥尾）：路程 = 桥长 - 车长！',
      },
    ],
    pitfalls: [
      {
        id: 'g6-mp-pf1',
        tag: '高频陷阱',
        title: '火车过桥求时间，直接用“桥长 ÷ 速度”，彻底忘加火车自己的车身长！',
        wrongHabit: '“车长 120m，过 480m 大桥，速度 20m/s，要几秒？”——直接 480 ÷ 20 = 24 秒！',
        rightUnderstanding: '人过桥身体宽度可忽略，火车有上百米长！必须等车尾也出桥才算过完：(480 + 120) ÷ 20 = 30 秒！',
        exampleCase: '特殊对比：火车经过路边“一根电线杆/一个行人”（没有桥长，宽度为0），走过的路程正好就是 1 个火车车身长！',
      },
      {
        id: 'g6-mp-pf2',
        tag: '易混淆',
        title: '“完全通过隧道（桥长 + 车长）” vs “整列火车完全在隧道内（桥长 - 车长）”',
        wrongHabit: '看到隧道和火车就无脑把两个长度加起来！',
        rightUnderstanding: '题目若写“整列火车完全隐没在隧道内部的时间”，是从车尾全部进洞才开始计时，到车头刚露头就停止计时，路程反而少了 1 个车身：隧道长 - 车长！',
        exampleCase: '经典联考题：1000m 隧道，车长 200m，速度 20m/s → 完全通过需 (1000+200)÷20 = 60秒；完全在洞内仅 (1000-200)÷20 = 40秒！',
      },
    ],
    traps: [
      {
        id: 'g6-mp-tr1',
        title: '“整列火车都在隧道里”反向陷阱',
        question: '一条隧道长 800 米，一列长 200 米的火车以 25 米/秒的速度穿过隧道。请问【整列火车完全在隧道里面】的时间是多少秒？',
        options: [
          {
            id: 'A',
            label: '(800 + 200) ÷ 25 = 40 秒',
            isCorrect: false,
            trapTag: '未区分“完全通过”与“完全在洞内”陷阱',
            diagnosis: '审题中计啦！40 秒是“从车头进洞到车尾出洞（完全通过）”，但前几秒车尾还在洞外、后几秒车头已经出洞了，不算“整列都在洞里”哦！',
          },
          {
            id: 'B',
            label: '800 ÷ 25 = 32 秒',
            isCorrect: false,
            trapTag: '忽略车身长度陷阱',
            diagnosis: '忽略了 200 米长的车身哦！等车尾全进洞时，车头已经在洞里走了 200 米了。',
          },
          {
            id: 'C',
            label: '(800 - 200) ÷ 25 = 24 秒',
            isCorrect: true,
            diagnosis: '顶级审题高手！车尾全进洞开始计时，车头刚到洞口停止计时，路程 = 隧道长 - 车长 = 600 米，600÷25 = 24 秒！',
          },
        ],
        shieldTip: '火车过洞两兄弟：完全通过“桥 + 车”，完全在洞内“桥 - 车”！',
      },
    ],
    summaryPoints: [
      '相遇问题：总路程 = 速度和 × 相遇时间；追及问题：路程差 = 速度差 × 追及时间。',
      '火车完全过桥：总路程 = 桥长 + 车身长；火车过电线杆：路程 = 车身长。',
      '整列火车完全在隧道内：有效路程 = 隧道长 - 车身长。',
    ],
    CanvasComponent: TrainEncounterCanvas,
  },
];
