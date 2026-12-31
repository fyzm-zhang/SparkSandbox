import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createGeometryCutCanvas = (...args: Parameters<typeof import('../../engines/GeometryCutCanvas').createGeometryCutCanvas>) =>
  lazyCanvas(() => import('../../engines/GeometryCutCanvas').then((m) => m.createGeometryCutCanvas(...args)));
const createNumberBlockCanvas = (...args: Parameters<typeof import('../../engines/NumberBlockCanvas').createNumberBlockCanvas>) =>
  lazyCanvas(() => import('../../engines/NumberBlockCanvas').then((m) => m.createNumberBlockCanvas(...args)));
const createMeasureSimCanvas = (...args: Parameters<typeof import('../../engines/MeasureSimCanvas').createMeasureSimCanvas>) =>
  lazyCanvas(() => import('../../engines/MeasureSimCanvas').then((m) => m.createMeasureSimCanvas(...args)));

const PerimeterAreaCanvas = createGeometryCutCanvas('perimeter-vs-area');
const FractionPizzaCanvas = createNumberBlockCanvas('fraction-pizza');
const VennCirclesCanvas = createMeasureSimCanvas('venn-circles');
const DecimalZoomCanvas = createNumberBlockCanvas('decimal-zoom');
const DistributiveCanvas = createNumberBlockCanvas('distributive-area');
const TriangleSticksCanvas = createGeometryCutCanvas('triangle-sticks');
const ChickenRabbitCanvas = createMeasureSimCanvas('chicken-rabbit');

export const GRADES_3_TO_4_MODULES: TopicModule[] = [
  // ==================== 三年级 ====================
  {
    id: 'g3-perimeter-area',
    gradeId: 'G3',
    subject: '小学数学',
    grade: '三年级',
    chapter: '上/下册 · 周长与面积综合辨析',
    title: '周长与面积大辨析 · 剪角平移实验室',
    subtitle: '长方形角上剪掉一块，面积变小了，周长也变小了吗？推一下凹边瞬间顿悟！',
    params: [
      { key: 'w', symbol: '长', label: '长方形的长 (cm)', description: '横向铺几列草坪砖', min: 4, max: 8, step: 1, defaultValue: 6, color: '#0284c7' },
      { key: 'h', symbol: '宽', label: '长方形的宽 (cm)', description: '纵向铺几行草坪砖', min: 3, max: 6, step: 1, defaultValue: 4, color: '#059669' },
      { key: 'cut', symbol: '剪', label: '右上角剪去边长', description: '在角上挖掉一个小正方形', min: 0, max: 2, step: 1, defaultValue: 0, color: '#e11d48' },
      { key: 'pushOut', symbol: '推', label: '平移凹边复原开关', description: '把凹进去的边往外推齐比周长', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#d97706' },
    ],
    presets: [
      { id: 'pa-cut-corner', label: '角上剪掉一块比周长', emoji: '✂️', values: { w: 6, h: 4, cut: 2, pushOut: 1 }, note: '神奇吧！右上角剪掉 2×2 后，绿草砖少了 4 块（面积变小），但凹进去的边往外一推刚好等于原来的周长 20cm！' },
      { id: 'pa-4x4', label: '边长 4 的正方形陷阱', emoji: '🔲', values: { w: 4, h: 4, cut: 0, pushOut: 0 }, note: '边长 4cm 的正方形：周长是 16 厘米（长度），面积是 16 平方厘米（面大小），单位不同绝不能说“周长和面积相等”！' },
    ],
    quests: [
      {
        id: 'g3-pa-q1',
        level: 1,
        title: '亲手揭秘“剪去一角周长变不变”',
        story: '一块 6×4 的长方形木板，在右上角锯掉一块边长 2 的小正方形后，试试把凹边推出来验证周长！',
        goalHint: '保持长=6、宽=4，把「剪去边长」调到 2，再把「平移凹边复原」拉满到 1.0',
        initialParams: { w: 6, h: 4, cut: 0, pushOut: 0 },
        checkSuccess: ({ w, h, cut, pushOut }) => w === 6 && h === 4 && cut === 2 && pushOut >= 0.95,
        liveProgressHint: ({ cut }) =>
          cut < 2 ? '先把红色滑块「右上角剪去边长」拉到 2！' : '再把橙色滑块「平移凹边复原」拉到最右边 1.0 观察边框！',
        encouragement: '真相大白！橙色竖边往右推、蓝色横边往上推，严丝合缝变回原来的大长方形外框！',
        plainExplanation: '在角上挖正方形：丢掉了外面的两条短边，却新露出了里面一模一样长的两条凹边，一失一得刚好抵消，所以面积减小、周长不变！',
      },
    ],
    pitfalls: [
      {
        id: 'g3-pa-pf1',
        tag: '高频陷阱',
        title: '“边长 4 厘米的正方形，它的周长和面积相等”——90% 孩子判对！',
        wrongHabit: '算出来周长 4×4=16，面积 4×4=16，都是 16，就以为它们相等！',
        rightUnderstanding: '16 厘米是“一圈绳子的长度”，16 平方厘米是“16 块小方砖的大小”，就像“身高 130 厘米和体重 130 斤”单位完全不同，根本无法比较相等！',
        exampleCase: '正确表述只能说：“周长和面积的【数值】都是 16”，说“周长和面积相等”一律判错（×）！',
        demoParams: { w: 4, h: 4, cut: 0, pushOut: 0 },
      },
      {
        id: 'g3-pa-pf2',
        tag: '易混淆',
        title: '“角上剪掉一块（周长不变）” vs “边中间挖掉一块（周长反而变长！）”',
        wrongHabit: '背熟了“剪角周长不变”，结果题目改成“在长边正中间往里挖个口子”，也填周长不变！',
        rightUnderstanding: '如果在边中间像凹字形“凹”进去，上下两条长没少，左右还多露出了两条竖壁，周长反而增加了 2 条竖边！',
        exampleCase: '对比口诀：角上挖口“一换一，周长平”；边中挖槽“多两壁，周长增”！',
      },
    ],
    traps: [
      {
        id: 'g3-pa-tr1',
        title: '边长 4cm 正方形文字陷阱',
        question: '判断对错：“一个边长为 4 厘米的正方形，它的周长和面积相等。”这句话对吗？',
        demoParams: { w: 4, h: 4, cut: 0, pushOut: 0 },
        options: [
          {
            id: 'A',
            label: '对！因为 4×4 = 16，两边算出来都是 16',
            isCorrect: false,
            trapTag: '忽略单位本质混淆陷阱',
            diagnosis: '踩中三年级期末必考第一大陷阱啦！周长是“16 厘米（线）”，面积是“16 平方厘米（面）”，线和面不是同一种量，绝对不能说相等！',
          },
          {
            id: 'B',
            label: '错！周长是长度单位，面积是面积单位，不能比较大小或相等',
            isCorrect: true,
            diagnosis: '太清醒啦！数字碰巧都是 16，但一个是绳子长，一个是方砖面，性质不同不能画等号！',
          },
          {
            id: 'C',
            label: '错！面积是16平方厘米，单位更大，所以面积比周长大',
            isCorrect: false,
            trapTag: '周长面积硬比大小陷阱',
            diagnosis: '看出了不能相等，却又掉进“比大小”的坑啦！周长和面积不是同一种量，既不能说相等，也不能比大小。在左侧画布看看：一个是围一圈的线，一个是铺满的面，根本没法放在一起比哦！',
          },
        ],
        shieldTip: '周长（厘米）和面积（平方厘米）永远不能比大小、不能说相等！',
      },
      {
        id: 'g3-pa-tr2',
        title: '角上剪方块的直觉陷阱',
        question: '从一张长 8 厘米、宽 5 厘米的长方形卡纸的一角，剪去一个边长 2 厘米的小正方形，剩下图形的周长和面积怎么变？',
        demoParams: { w: 8, h: 5, cut: 2, pushOut: 1 },
        options: [
          {
            id: 'A',
            label: '面积变小，周长也变小',
            isCorrect: false,
            trapTag: '面积带动周长错觉陷阱',
            diagnosis: '直觉骗了你哦！纸确实少了一块（面积变小），但角上凹进去的两条 2cm 边往外一平移，正好补齐剪掉的角，周长一厘米都没少！',
          },
          {
            id: 'B',
            label: '面积变小，但周长不变（仍是 26 厘米）',
            isCorrect: true,
            diagnosis: '平移法掌握得炉火纯青！面积减少 4 平方厘米，外圈篱笆总长依然是 (8+5)×2 = 26 厘米！',
          },
          {
            id: 'C',
            label: '面积变小，周长变大（多出了两条2厘米的边）',
            isCorrect: false,
            trapTag: '只加新边不减旧边陷阱',
            diagnosis: '只看到凹进去多出的两条2厘米边，却忘了剪掉的角上原本也有两条2厘米边被拿走了，一进一出正好抵消。在左侧画布把凹进去的边往外平移，周长还是26厘米哦！',
          },
        ],
        shieldTip: '不规则台阶求周长，善用“平移补齐法”化归成大长方形！',
      },
    ],
    summaryPoints: [
      '周长是“围图形一圈边线的总长”，面积是“图形内部占了多少个单位方格”。',
      '长方形周长 = (长 + 宽) × 2（别漏乘 2）；长方形面积 = 长 × 宽。',
      '角上挖正方形：面积变小，周长不变；边中间挖凹槽：面积变小，周长反而变长。',
    ],
    CanvasComponent: PerimeterAreaCanvas,
  },

  {
    id: 'g3-fraction-intro',
    gradeId: 'G3',
    subject: '小学数学',
    grade: '三年级',
    chapter: '上册 · 分数的初步认识',
    title: '分数切披萨 · 分子分母比大小',
    subtitle: '为什么 1/4 反而比 1/3 小？亲手切两个一样大的披萨，打破整数大小错觉',
    params: [
      { key: 'd1', symbol: '母1', label: '左披萨平分份数（分母）', description: '把左披萨平均切成几块', min: 2, max: 8, step: 1, defaultValue: 4, color: '#0284c7' },
      { key: 'n1', symbol: '子1', label: '左披萨涂色份数（分子）', description: '吃掉其中的几块', min: 1, max: 8, step: 1, defaultValue: 1, color: '#38bdf8' },
      { key: 'd2', symbol: '母2', label: '右披萨平分份数（分母）', description: '把右披萨平均切成几块', min: 2, max: 8, step: 1, defaultValue: 3, color: '#ea580c' },
      { key: 'n2', symbol: '子2', label: '右披萨涂色份数（分子）', description: '吃掉其中的几块', min: 1, max: 8, step: 1, defaultValue: 1, color: '#fb923c' },
    ],
    presets: [
      { id: 'fp-14-13', label: '1/4 对比 1/3', emoji: '🍕', values: { d1: 4, n1: 1, d2: 3, n2: 1 }, note: '同样一个披萨，4 个人分每人拿到的 1/4，肯定比 3 个人分每人拿到的 1/3 更小！' },
      { id: 'fp-half', label: '神奇等价：1/2 = 2/4', emoji: '⚖️', values: { d1: 2, n1: 1, d2: 4, n2: 2 }, note: '虽然切法不同，但 1/2 和 2/4 涂色的都刚好是整整半张披萨！' },
    ],
    quests: [
      {
        id: 'g3-fp-q1',
        level: 1,
        title: '找出和 1/2 一样大的四分之几',
        story: '左边披萨切 2 份拿 1 份（1/2），右边披萨切成了 4 份，拿几份才能和左边吃得一样多？',
        goalHint: '设置左披萨为 1/2，右披萨分母=4，调节右分子让中间出现“=”号',
        initialParams: { d1: 2, n1: 1, d2: 4, n2: 1 },
        checkSuccess: ({ d1, n1, d2, n2 }) => d1 === 2 && n1 === 1 && d2 === 4 && n2 === 2,
        liveProgressHint: () => '把最下面「右披萨涂色份数」调到 2 看看两张披萨和底部色条！',
        encouragement: '严丝合缝！切得细了一倍，拿的块数也翻一倍，1/2 就等于 2/4！',
        plainExplanation: '这也提前为你揭开了五年级“分数基本性质”的秘密：分子和分母同时扩大相同倍数，吃到肚子里的披萨总量不变！',
      },
    ],
    pitfalls: [
      {
        id: 'g3-fp-pf1',
        tag: '高频陷阱',
        title: '漏掉“平均分”三个字，随便切几块就写成几分之一',
        wrongHabit: '判断题：“把一个西瓜切成 4 块，每块是它的 1/4”——顺手打 √！',
        rightUnderstanding: '如果一块切得巨大、三块切得极小，根本不能用 1/4 表示！分数存在的前提必须是【平均分】！',
        exampleCase: '只要题目没写“平均分”或“等分”，一律判错（×）！',
      },
      {
        id: 'g3-fp-pf2',
        tag: '易错点',
        title: '同分子分数比大小时，受整数习惯影响以为 1/8 > 1/5',
        wrongHabit: '看到 8 比 5 大，就直接填 1/8 > 1/5！',
        rightUnderstanding: '分母是“几个人分一张饼”，8 个人分当然比 5 个人分每人分得少，所以分子相同时，分母越大分数反而越小！',
        exampleCase: '对比：1/8 < 1/5（同分子看分母反着比）；3/8 > 2/8（同分母看分子顺着比）。',
        demoParams: { d1: 8, n1: 1, d2: 5, n2: 1 },
      },
    ],
    traps: [
      {
        id: 'g3-fp-tr1',
        title: '“平均分”隐身文字陷阱',
        question: '判断对错：“把一根彩带剪成 5 段，每段一定是这根彩带的 1/5。”',
        options: [
          {
            id: 'A',
            label: '对，剪成 5 段每段就是五分之一',
            isCorrect: false,
            trapTag: '漏看“平均”二字陷阱',
            diagnosis: '被出题老师套路啦！题目只说“剪成 5 段”，没说“平均剪成 5 段”！万一剪成 4 段很短、1 段超长，就不是 1/5 啦！',
          },
          {
            id: 'B',
            label: '错，没有说“平均”剪成 5 段',
            isCorrect: true,
            diagnosis: '火眼金睛！做分数判断题第一件事就是找有没有“平均”两个字，没它坚决打叉！',
          },
          {
            id: 'C',
            label: '错，剪成5段只剪了4刀，所以每段是1/4',
            isCorrect: false,
            trapTag: '刀数段数混淆陷阱',
            diagnosis: '把剪的刀数和分成的段数搞混啦！就算平均剪，剪4刀得到5段，每段也是1/5，不是1/4。这句话真正的问题是没说“平均”，在左侧画布剪一剪，段长不一样就不是几分之一啦！',
          },
        ],
        shieldTip: '分数定义命根子：不见“平均”不打勾！',
      },
    ],
    summaryPoints: [
      '只有“平均分”才能用分数表示：分母是平均分的总份数，分子是取出的份数。',
      '分母相同比分子：拿的块数越多越大（3/5 > 2/5）。',
      '分子相同比分母：分的人越多每份越小（1/8 < 1/4）。',
    ],
    CanvasComponent: FractionPizzaCanvas,
  },

  {
    id: 'g3-venn-overlap',
    gradeId: 'G3',
    subject: '小学数学',
    grade: '三年级',
    chapter: '上册 · 数学广角——集合',
    title: '集合重叠问题 · 双呼啦圈点名台',
    subtitle: '美术组 7 人、音乐组 6 人，为什么全班不是 13 人？看穿中间“双料达人”被点名两次的秘密',
    params: [
      { key: 'groupA', symbol: 'A', label: '报美术组人数', description: '左蓝色圈里一共有几人', min: 4, max: 10, step: 1, defaultValue: 7, color: '#0284c7' },
      { key: 'groupB', symbol: 'B', label: '报音乐组人数', description: '右橙色圈里一共有几人', min: 4, max: 10, step: 1, defaultValue: 6, color: '#d97706' },
      { key: 'both', symbol: '重', label: '两项都报的人数', description: '站在中间重叠绿区的人数', min: 0, max: 5, step: 1, defaultValue: 3, color: '#059669' },
    ],
    presets: [
      { id: 'vn-classic', label: '7+6-3=10人经典例', emoji: '⭕', values: { groupA: 7, groupB: 6, both: 3 }, note: '只报美术 4 人 + 两项都报 3 人 + 只报音乐 3 人 = 一共 10 个真实小朋友！' },
    ],
    quests: [
      {
        id: 'g3-vn-q1',
        level: 1,
        title: '凑出实际总人数 9 人',
        story: '报美术组有 7 人，报音乐组有 6 人，可是班里一共只有 9 名同学参加了这两个组！请问有几个人两项都报了？',
        goalHint: '保持 A=7, B=6，调节「两项都报的人数」使全班实际人数等于 9 人',
        initialParams: { groupA: 7, groupB: 6, both: 1 },
        checkSuccess: ({ groupA, groupB, both }) => groupA === 7 && groupB === 6 && both === 4,
        liveProgressHint: ({ both }) => `当前重叠 ${both} 人，总人数是 ${7 + 6 - both} 人（目标是 9 人）～`,
        encouragement: '破案成功！7 + 6 = 13 人次，比实际 9 人多出来的 4 次点名，正是那 4 个两项都报的同学！',
        plainExplanation: '不管是两根木条钉在一起求总长（重叠处钉子那段算了两次），还是报名统计，记住“总数 = 左 + 右 - 重叠”！',
      },
    ],
    pitfalls: [
      {
        id: 'g3-vn-pf1',
        tag: '易混淆',
        title: '分不清题目给的是“报 A 组共 7 人”还是“只报 A 组有 7 人”',
        wrongHabit: '题目写“只喜欢苹果的 5 人，只喜欢香蕉的 4 人，两种都喜欢的 2 人”，还去用 5 + 4 - 2 = 7！',
        rightUnderstanding: '带了“只”字说明已经把重叠的人剔除干净了！直接三块相加 5 + 4 + 2 = 11 人即可，绝不能再减！',
        exampleCase: '审题抓字眼：没“只”字（包含重叠）要减重叠；有“只”字（互不重叠）直接加重叠！',
      },
    ],
    traps: [
      {
        id: 'g3-vn-tr1',
        title: '两块木板钉一起重叠陷阱',
        question: '把两块各长 10 厘米的木条钉成一根长木条，中间重叠钉在一起的部分长 2 厘米。钉好后的长木条总长多少厘米？',
        demoParams: { groupA: 10, groupB: 10, both: 2 },
        options: [
          {
            id: 'A',
            label: '10 + 10 = 20 厘米',
            isCorrect: false,
            trapTag: '无视重叠直接相加陷阱',
            diagnosis: '如果头尾相接不重叠才是 20 厘米，重叠叠在一起 2 厘米后总长肯定变短啦！',
          },
          {
            id: 'B',
            label: '10 + 10 - 2 - 2 = 16 厘米',
            isCorrect: false,
            trapTag: '多减一次重叠陷阱',
            diagnosis: '减过头啦！重叠的那 2 厘米虽然两块木板都有，但钉好后它还是占了 2 厘米长的，只用减掉多算的 1 次（20 - 2 = 18）！',
          },
          {
            id: 'C',
            label: '10 + 10 - 2 = 18 厘米',
            isCorrect: true,
            diagnosis: '完全正确！和集合圈一模一样：左长 + 右长 - 1次重叠长 = 18 厘米！',
          },
        ],
        shieldTip: '重叠部分被算了 2 次，减掉 1 次刚好保留它真实的 1 次！',
      },
    ],
    summaryPoints: [
      '容斥核心公式：实际总数 = A 圈人数 + B 圈人数 - 两项都参加人数。',
      '逆向求重叠：两项都参加人数 = (A 圈 + B 圈) - 实际总人数。',
      '看清“只”字：只属于 A + 只属于 B + 都属于 = 实际总数。',
    ],
    CanvasComponent: VennCirclesCanvas,
  },

  // ==================== 四年级 ====================
  {
    id: 'g4-decimal-shift',
    gradeId: 'G4',
    subject: '小学数学',
    grade: '四年级',
    chapter: '下册 · 小数的意义和性质',
    title: '小数点移动规律 · 十进制缩放显微镜',
    subtitle: '小数点往左往右跳一位，数值到底怎么变？看能量条十倍百倍伸缩',
    params: [
      { key: 'digit', symbol: '数', label: '起始十分位数字', description: '起始小数 0.X', min: 1, max: 9, step: 1, defaultValue: 3, color: '#0284c7' },
      { key: 'shift', symbol: '移', label: '小数点移动位数', description: '负数向左移（缩小），正数向右移（扩大）', min: -2, max: 2, step: 1, defaultValue: 0, color: '#d97706' },
    ],
    presets: [
      { id: 'dec-r2', label: '0.3 右移两位变 30', emoji: '🚀', values: { digit: 3, shift: 2 }, note: '小数点向右跳 2 位，位数不够补 0，0.3 扩大到原来的 100 倍变成 30！' },
      { id: 'dec-l1', label: '0.3 左移一位变 0.03', emoji: '🔬', values: { digit: 3, shift: -1 }, note: '小数点向左跳 1 位，缩小到原来的 1/10，变成 0.03！' },
    ],
    quests: [
      {
        id: 'g4-dc-q1',
        level: 1,
        title: '把 0.5 扩大到原来的 100 倍',
        story: '请先选定起始小数 0.5，再移动小数点把它放大 100 倍变成 50！',
        goalHint: '令起始数字=5，调节移动位数使显示屏数值变为 50',
        initialParams: { digit: 5, shift: 0 },
        checkSuccess: ({ digit, shift }) => digit === 5 && shift === 2,
        liveProgressHint: () => '把起始数字调到 5，再把「小数点移动位数」向右拉到 +2！',
        encouragement: '成功放大 100 倍！右移一位 ×10，右移两位 ×100！',
        plainExplanation: '记住方向顺口溜：“左小右大”——数轴左边小、右边大，所以小数点往左搬家数变小，往右搬家数变大！',
      },
    ],
    pitfalls: [
      {
        id: 'g4-dc-pf1',
        tag: '高频陷阱',
        title: '误以为“小数位数越多，小数就越大”（如以为 0.35 > 0.4）',
        wrongHabit: '看到 35 比 4 大，就毫不犹豫写 0.35 > 0.4！',
        rightUnderstanding: '比小数先看最高位！0.4 是 4 个十分之一（相当于 0.40，即 40 个百分之一），比 0.35（35 个百分之一）大！',
        exampleCase: '实例：0.4 = 0.40 > 0.399（哪怕后面跟九百九十九位，十分位 3 还是打不过 4）！',
      },
      {
        id: 'g4-dc-pf2',
        tag: '易错点',
        title: '单位换算进率不是 100 却乱移两位（如吨与千克、平方米与公顷）',
        wrongHabit: '把 0.5 吨换算成千克，顺手移两位写成 50 千克！',
        rightUnderstanding: '1 吨 = 1000 千克（进率 1000，右移 3 位得 500 千克）；1 小时 = 60 分（进率 60，0.5 小时是 30 分，绝对不是 50 分！）',
        exampleCase: '高频必背特殊进率：1公顷 = 10000平方米（4个0）；1小时 = 60分钟（乘60，不能移小数点！）。',
      },
    ],
    traps: [
      {
        id: 'g4-dc-tr1',
        title: '小数比大小“位数多欺负位数少”陷阱',
        question: '下面三个小数中，哪一个是最大的？',
        options: [
          {
            id: 'A',
            label: '0.599',
            isCorrect: false,
            trapTag: '把小数部分当整数比大小陷阱',
            diagnosis: '中招啦！599 虽然看着数字多，但它的十分位是 5（不到 6 个 0.1），不能把小数点后面的数字当成整数五百九十九来比哦！',
          },
          {
            id: 'B',
            label: '0.6',
            isCorrect: true,
            diagnosis: '稳准狠！0.6 补齐位数就是 0.600，600 个千分之一稳压 0.599 和 0.58！',
          },
          {
            id: 'C',
            label: '0.58',
            isCorrect: false,
            trapTag: '顺位比较失误',
            diagnosis: '十分位 5 比 0.6 的十分位 6 小，所以 0.58 比 0.6 小哦。',
          },
        ],
        shieldTip: '小数比大小，从高位一位一位往下比，位数长短说了不算！',
      },
    ],
    summaryPoints: [
      '小数点移动口诀：左移缩小（1位÷10，2位÷100），右移扩大（1位×10，2位×100）。',
      '小数的性质：小数末尾添上 0 或去掉 0，大小不变（0.6 = 0.600），但中间的 0 不能去！',
      '时间单位换算警告：0.5 小时 = 30 分钟（×60），千万别移小数点写成 50 分钟！',
    ],
    CanvasComponent: DecimalZoomCanvas,
  },

  {
    id: 'g4-distributive-law',
    gradeId: 'G4',
    subject: '小学数学',
    grade: '四年级',
    chapter: '下册 · 运算律（乘法分配律）',
    title: '乘法分配律 · 两块菜地合拼沙盒',
    subtitle: '四年级简便计算头号杀手 a×(b+c)=ab+ac，推拢两块菜地一眼看穿为什么绝不能漏乘',
    params: [
      { key: 'a', symbol: 'a', label: '菜地共同的宽', description: '括号外面的公共乘数', min: 2, max: 5, step: 1, defaultValue: 3, color: '#059669' },
      { key: 'b', symbol: 'b', label: '左蓝菜地的长', description: '括号里的第一个数', min: 2, max: 6, step: 1, defaultValue: 4, color: '#0284c7' },
      { key: 'c', symbol: 'c', label: '右黄菜地的长', description: '括号里的第二个数', min: 1, max: 5, step: 1, defaultValue: 2, color: '#d97706' },
      { key: 'join', symbol: '拼', label: '推拢合拼进度', description: '0=分开算两块地，1=合拼成一块大地', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#7c3aed' },
    ],
    presets: [
      { id: 'dl-merge', label: '推拢合拼看分配律', emoji: '🧩', values: { a: 3, b: 4, c: 2, join: 1 }, note: '蓝地 3×4 和黄地 3×2 宽都是 3，拼在一起正好是宽 3、总长 (4+2)=6 的大长方形！' },
    ],
    quests: [
      {
        id: 'g4-dl-q1',
        level: 1,
        title: '亲手把两块总面积 28 的菜地拼拢',
        story: '左菜地宽 4 长 5，右菜地宽 4 长 2，请调出这两块菜地并把它们完全推拢合拼！',
        goalHint: '设置 a=4, b=5, c=2，并将「推拢合拼进度」拉满到 1.0',
        initialParams: { a: 3, b: 4, c: 2, join: 0 },
        checkSuccess: ({ a, b, c, join }) => a === 4 && b === 5 && c === 2 && join >= 0.95,
        liveProgressHint: () => '依次将 a=4, b=5, c=2 调好，再把紫色合拼滑块拉到最右端 1.0！',
        encouragement: '合拼完美！4×5 + 4×2 = 4×(5+2) = 28，看到黄色那块地了吗？要是漏乘 4，整块黄菜地就丢啦！',
        plainExplanation: '乘法分配律就像“发礼物”：括号外面的 a 是老师，括号里的 b 和 c 是两个小朋友，老师进门必须给每个人发一份 a，偏心漏发给 c 就错啦！',
      },
    ],
    pitfalls: [
      {
        id: 'g4-dl-pf1',
        tag: '高频陷阱',
        title: '拆括号时只乘第一个数，后面那个数忘乘（如 25×(4+8) = 25×4 + 8）',
        wrongHabit: '一心只想凑 25×4=100，后面顺手抄个 +8 得 108！',
        rightUnderstanding: '4 和 8 都在括号房间里，25 必须分别乘 4 和乘 8：25×4 + 25×8 = 100 + 200 = 300！',
        exampleCase: '经典隐身 1 题型：99×36 + 36 = 99×36 + 1×36 = (99+1)×36 = 3600（很多孩子把单独的 +36 当空气漏了+1）。',
      },
      {
        id: 'g4-dl-pf2',
        tag: '易混淆',
        title: '把“乘法结合律 25×(4×8)”和“乘法分配律 25×(4+8)”彻底搞混！',
        wrongHabit: '遇到连乘 25 × (4 × 8)，居然按分配律拆成 (25×4) × (25×8) 多乘了一个 25！',
        rightUnderstanding: '括号里是【加减号 + / -】才能用分配律分别乘；括号里本身就是【乘号 ×】时只是一家人排队，用结合律 (25×4)×8 = 800 即可！',
        exampleCase: '生死对比：125×(8+4) = 125×8 + 125×4 = 1500；而 125×(8×4) = (125×8)×4 = 4000！',
      },
    ],
    traps: [
      {
        id: 'g4-dl-tr1',
        title: '结合律 vs 分配律世纪大混淆陷阱',
        question: '简便计算 25 × 32 时，把 32 写成 4 × 8，下面哪种算法是正确的？',
        options: [
          {
            id: 'A',
            label: '25 × (4 × 8) = (25 × 4) × (25 × 8) = 20000',
            isCorrect: false,
            trapTag: '连乘误套分配律陷阱',
            diagnosis: '踩中四年级最惨烈的混淆陷阱啦！括号里是 4【乘】8 不是 4【加】8！如果拆成两个 25 相乘，就凭空多乘了 25 倍！',
          },
          {
            id: 'B',
            label: '25 × (4 × 8) = (25 × 4) × 8 = 100 × 8 = 800',
            isCorrect: true,
            diagnosis: '火眼金睛！连乘用乘法结合律先算 25×4=100 再乘 8；如果你把 32 拆成 30+2 才是用分配律 25×30+25×2=800，结果完全一致！',
          },
          {
            id: 'C',
            label: '25 × (4 × 8) = 25 × 4 + 25 × 8 = 300',
            isCorrect: false,
            trapTag: '连乘误拆成加法陷阱',
            diagnosis: '把乘法结合律当成乘法分配律啦！4×8是两个数相乘，不能拆成25×4加25×8。验算一下25×32=800，300差得远呢，连乘只要先把25和4凑成100再乘8就行！',
          },
        ],
        shieldTip: '括号里面是加减，分配进门人人乘；括号里面是乘号，结合牵手只乘一次！',
      },
      {
        id: 'g4-dl-tr2',
        title: '孤单乘数“隐身 1”陷阱',
        question: '用简便方法计算 78 × 99 + 78，正确变形是哪一个？',
        options: [
          {
            id: 'A',
            label: '78 × (99 + 0) = 7722',
            isCorrect: false,
            trapTag: '落单数漏记1份陷阱',
            diagnosis: '后面单独加的那个 78 代表“1 个 78”（78 × 1），不是 0 个 78 哦！',
          },
          {
            id: 'B',
            label: '78 × (99 + 1) = 78 × 100 = 7800',
            isCorrect: true,
            diagnosis: '满分破局！99 个 78 再加上 1 个 78，合起来正好是 100 个 78 = 7800！',
          },
          {
            id: 'C',
            label: '78 × (99 + 78) = 13806',
            isCorrect: false,
            trapTag: '把单独乘数塞进括号陷阱',
            diagnosis: '把后面那个78整个塞进括号里啦！78×99+78是“99个78再加1个78”，括号里要写的是个数99+1，不是99+78哦。在左侧画布数一数，一共就是100个78！',
          },
        ],
        shieldTip: '看到单独加原数，马上给它补上“× 1”！',
      },
    ],
    summaryPoints: [
      '乘法分配律双向公式：a×(b+c) = a×b + a×c（逆用提公因数更常考）。',
      '防漏乘检查：拆开括号后，项数不能少，每一项都必须乘过括号外的数。',
      '严防与乘法结合律 a×(b×c) = (a×b)×c 混淆，先看清括号里是加号还是乘号！',
    ],
    CanvasComponent: DistributiveCanvas,
  },

  {
    id: 'g4-triangle-sticks',
    gradeId: 'G4',
    subject: '小学数学',
    grade: '四年级',
    chapter: '下册 · 三角形的特性与内角和',
    title: '三角形三边关系 · 木棒搭桥实验室',
    subtitle: '为什么 3cm、4cm、8cm 拼不出三角形？拉动木棒看“两边之和”够不着与趴平的临界瞬间',
    params: [
      { key: 'a', symbol: 'a', label: '左红木棒长度', description: '第一条边长度', min: 2, max: 8, step: 1, defaultValue: 3, color: '#e11d48' },
      { key: 'b', symbol: 'b', label: '右绿木棒长度', description: '第二条边长度', min: 2, max: 8, step: 1, defaultValue: 3, color: '#059669' },
      { key: 'c', symbol: 'c', label: '底蓝木棒长度', description: '底边长度', min: 3, max: 10, step: 1, defaultValue: 7, color: '#2563eb' },
    ],
    presets: [
      { id: 'tri-fail', label: '2 + 3 < 7 够不着', emoji: '💔', values: { a: 2, b: 3, c: 7 }, note: '两根短棒加起来才 5，底边有 7，中间永远隔着 2 厘米空气合不拢！' },
      { id: 'tri-flat', label: '3 + 4 = 7 刚好趴平陷阱', emoji: '➖', values: { a: 3, b: 4, c: 7 }, note: '最易错临界点：3 + 4 等于 7 时，两根短棒彻底趴平贴死在底边上，压扁成一条线段，搭不出三角形！' },
      { id: 'tri-345', label: '3, 4, 5 完美直角三角形', emoji: '📐', values: { a: 3, b: 4, c: 5 }, note: '3 + 4 > 5，稳稳拱起成一个直角三角形，内角和 180°！' },
    ],
    quests: [
      {
        id: 'g4-ts-q1',
        level: 1,
        title: '挽救塌掉的木棒桥',
        story: '现在三根木棒是 3、3、7，短棒够不着！保持红=3、绿=3 不变，把底边蓝木棒缩短到能搭成等腰三角形的最大整数长度！',
        goalHint: '保持 a=3, b=3，调节底边 c 使其为能拼成三角形的【最大整数】',
        initialParams: { a: 3, b: 3, c: 7 },
        checkSuccess: ({ a, b, c }) => a === 3 && b === 3 && c === 5,
        liveProgressHint: ({ c }) =>
          c === 6 ? '当 c = 6 时，3 + 3 = 6 刚好趴平压扁啦！再缩短 1 试试！' : `当前底边 c = ${c}，找找小于 3+3 的最大整数！`,
        encouragement: '太精准啦！3 + 3 = 6 不行，所以第三边最大整数只能是 5！',
        plainExplanation: '检验三条边能不能拼成三角形最快秘诀：不用算三次，只要挑出【最短的两根】加起来，看它是不是严格大于【最长的那根】就行啦！',
      },
    ],
    pitfalls: [
      {
        id: 'g4-ts-pf1',
        tag: '高频陷阱',
        title: '等腰三角形已知两边求周长，忘记排除“不满足三边关系”的假解！',
        wrongHabit: '“等腰三角形两边长 3cm 和 7cm，求周长”，大笔一挥写“3+3+7=13 或 7+7+3=17 两种答案”！',
        rightUnderstanding: '如果腰是 3，三边 3、3、7 中 3+3 < 7 根本拼不起来！只有腰是 7（7、7、3）唯一一种可能，周长只能是 17cm！',
        exampleCase: '做等腰三角形分类讨论题，算出三边后必须过一遍“两短之和 > 最长”安检门！',
        demoParams: { a: 3, b: 3, c: 7 },
      },
      {
        id: 'g4-ts-pf2',
        tag: '易错点',
        title: '误以为“大三角形的内角和比小三角形大”或“把大三角形剪成两个小三角形，每个内角和变成 90°”',
        wrongHabit: '大三角形 180° 一刀剪成两半，就以为每半个三角形内角和是 180°÷2 = 90°！',
        rightUnderstanding: '剪开后虽然原来的顶角分了，但在剪刀落下的地方新多出了两个直角（或邻补角 180°）！只要是三角形，无论大小胖瘦内角和永远是 180°！',
        exampleCase: '反过来：两个小三角形拼成一个大三角形，中间贴合的两个角消失变成了平角边，大三角形内角和依然是 180°，不是 360°！',
      },
    ],
    traps: [
      {
        id: 'g4-ts-tr1',
        title: '等腰三角形双解必杀陷阱',
        question: '一个等腰三角形的两条边分别是 4 厘米和 9 厘米，它的周长是多少厘米？',
        demoParams: { a: 4, b: 4, c: 9 },
        options: [
          {
            id: 'A',
            label: '17 厘米 或 22 厘米',
            isCorrect: false,
            trapTag: '未验三边关系假双解陷阱',
            diagnosis: '这题专抓不验算的同学！你看如果选 17 厘米，三边就是 4、4、9，两根短棒 4 + 4 = 8 < 9，在画布上根本合不拢呀！',
          },
          {
            id: 'B',
            label: '只能是 22 厘米',
            isCorrect: true,
            diagnosis: '满分老江湖！果断淘汰 4、4、9 这个假三角形，只留 9 + 9 + 4 = 22 厘米唯一正解！',
          },
          {
            id: 'C',
            label: '只能是 17 厘米',
            isCorrect: false,
            trapTag: '短边当腰合不拢陷阱',
            diagnosis: '4、4、9 两短边之和小于 9，木棒够不着搭不成三角形哦！',
          },
        ],
        shieldTip: '等腰三角形算周长，写完立刻验“两短加起来大不大于最长”！',
      },
      {
        id: 'g4-ts-tr2',
        title: '一刀两断内角和陷阱',
        question: '把一个大三角形沿高剪开，分成两个小直角三角形，每个小直角三角形的内角和是多少度？',
        options: [
          {
            id: 'A',
            label: '90°（180° 的一半）',
            isCorrect: false,
            trapTag: '内角和随面积平分陷阱',
            diagnosis: '又中招啦！如果小三角形三个角加起来才 90°，它自己本身就有一个 90° 直角，那另外两个角岂不是 0° 了？',
          },
          {
            id: 'B',
            label: '仍然是 180°',
            isCorrect: true,
            diagnosis: '太棒了！不管是宇宙级大三角形还是芝麻小三角形，只要是平面三角形，内角和永远是 180°！',
          },
          {
            id: 'C',
            label: '360°（剪开后多出两个90°直角）',
            isCorrect: false,
            trapTag: '把两个三角形内角和合算陷阱',
            diagnosis: '多出来的两个直角分给了两个小三角形，每个只分到一个！360°是两个小三角形内角和加起来的总数。在左侧画布量一量其中一个小三角形，三个角加起来还是180°！',
          },
        ],
        shieldTip: '只要名字叫三角形，不管怎么剪怎么拼，它的内角和永远是 180°！',
      },
    ],
    summaryPoints: [
      '三角形三边铁律：任意两边之和大于第三边（快速检验：最短两边之和 > 最长边；严格大于，等于也不行！）。',
      '第三边取值范围：两边之差 < 第三边 < 两边之和。',
      '任意三角形内角和恒等于 180°；四边形可分成 2 个三角形，内角和 360°。',
    ],
    CanvasComponent: TriangleSticksCanvas,
  },

  {
    id: 'g4-chicken-rabbit',
    gradeId: 'G4',
    subject: '小学数学',
    grade: '四年级',
    chapter: '下册 · 数学广角——鸡兔同笼',
    title: '鸡兔同笼 · 吹哨抬腿仿真剧场',
    subtitle: '不用死背假设法除谁减谁，吹声哨子让所有动物抬起 2 条腿，一眼数出有几只兔子！',
    params: [
      { key: 'heads', symbol: '头', label: '笼中总头数', description: '鸡和兔一共多少只', min: 5, max: 12, step: 1, defaultValue: 8, color: '#0284c7' },
      { key: 'rabbits', symbol: '兔', label: '其中兔子只数', description: '每只兔子 4 条腿，其余是 2 条腿的鸡', min: 1, max: 8, step: 1, defaultValue: 3, color: '#e11d48' },
      { key: 'liftLegs', symbol: '抬', label: '吹哨抬起几条腿', description: '0=全站着，2=每只动物都抬起2条腿！', min: 0, max: 2, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'cr-8-22', label: '8头22腿·吹哨抬2腿', emoji: '🎺', values: { heads: 8, rabbits: 3, liftLegs: 2 }, note: '8 只动物每只抬 2 条腿，共抬起 16 条腿！22 - 16 = 地上剩 6 条红腿，全是兔子的后腿，6÷2 = 3 只兔！' },
    ],
    quests: [
      {
        id: 'g4-cr-q1',
        level: 1,
        title: '破解“10 个头、28 条腿”',
        story: '笼子里鸡兔共 10 个头，数一数一共有 28 条腿！快调节兔子只数凑出 28 条腿，再吹哨抬起 2 条腿验证！',
        goalHint: '设置总头数=10，找到使原本总腿数为 28 的兔子只数，并将「吹哨抬腿」拉到 2',
        initialParams: { heads: 10, rabbits: 2, liftLegs: 0 },
        checkSuccess: ({ heads, rabbits, liftLegs }) => heads === 10 && rabbits === 4 && liftLegs === 2,
        liveProgressHint: ({ heads, rabbits }) => {
          const legs = (heads - rabbits) * 2 + rabbits * 4;
          return `当前 ${heads} 头、总腿数是 ${legs} 条（目标 28 条），调对后再把绿色抬腿滑块拉到 2！`;
        },
        encouragement: '神速破案！4 只兔子 6 只鸡！每换进 1 只兔子替换 1 只鸡，总腿数就增加 2 条！',
        plainExplanation: '“吹哨抬 2 条腿”其实和课本的“假设全是鸡”是一模一样的：假设 10 只全是 2 条腿的鸡只有 20 条腿，多出来的 28-20=8 条腿全是兔子多长的，8÷2=4 只兔！',
      },
    ],
    pitfalls: [
      {
        id: 'g4-cr-pf1',
        tag: '高频陷阱',
        title: '“假设全是鸡”最后算出来的得数，误写成是“鸡的只数”！',
        wrongHabit: '假设全是鸡，算出 (28 - 20) ÷ (4 - 2) = 4，高兴地答：“有 4 只鸡”！',
        rightUnderstanding: '假设全是鸡，少算的腿全是因为把【兔子】委屈当成了鸡！所以除出来的一定是【另一方：兔子】的只数！',
        exampleCase: '铁律口诀：假设全是鸡，先算出的是兔；假设全是兔，先算出的是鸡！',
      },
      {
        id: 'g4-cr-pf2',
        tag: '易错点',
        title: '倒扣分竞赛题（答对得 10 分，答错倒扣 5 分），把每错一题的差距算成 10 - 5 = 5 分！',
        wrongHabit: '10 道题满分 100，得了 70 分，以为错一题少 5 分，算成 (100-70)÷5 = 错 6 题！',
        rightUnderstanding: '错一题不仅【拿不到原本的 +10 分】，还要【再倒扣 5 分】，里外里一题差了 10 + 5 = 15 分！(100-70)÷15 = 错 2 题！',
        exampleCase: '验算：对 8 题得 80 分，错 2 题扣 10 分，80 - 10 = 70 分，严丝合缝！',
      },
    ],
    traps: [
      {
        id: 'g4-cr-tr1',
        title: '假设法“张冠李戴”陷阱',
        question: '自行车（2轮）和三轮车（3轮）共 10 辆，总共有 26 个轮子。小明列式：(26 - 10×2) ÷ (3 - 2) = 6（辆）。请问这 6 辆是什么车？',
        options: [
          {
            id: 'A',
            label: '6 辆自行车（因为式子里乘的是 2）',
            isCorrect: false,
            trapTag: '假设谁就以为算出谁陷阱',
            diagnosis: '最经典的张冠李戴！10×2 是假设 10 辆全是自行车只有 20 个轮子，多出来的 6 个轮子是三轮车贡献的，所以算出的 6 辆是三轮车！',
          },
          {
            id: 'B',
            label: '6 辆三轮车',
            isCorrect: true,
            diagnosis: '脑子超清醒！假设全是 2 轮车，算出来的就是 3 轮车的数量（6辆三轮车 + 4辆自行车 = 18+8 = 26轮）！',
          },
          {
            id: 'C',
            label: '4辆三轮车（10 - 6 = 4）',
            isCorrect: false,
            trapTag: '多余一步求成另一种车陷阱',
            diagnosis: '10-6=4算出来的是自行车的数量哦！假设全是自行车，多出的6个轮子是每辆三轮车各多贡献1个，所以6辆是三轮车，剩下4辆才是自行车。在左侧画布数轮子：6×3+4×2=26，正好对上！',
          },
        ],
        shieldTip: '假设全是 A，第一步求出来的一定是 B！最后务必代回去验算总腿数！',
      },
      {
        id: 'g4-cr-tr2',
        title: '答错倒扣分差距陷阱',
        question: '知识抢答共 10 题，答对 1 题加 10 分，答错 1 题倒扣 4 分。小红答完 10 题得了 72 分，她答错了几题？',
        options: [
          {
            id: 'A',
            label: '(100 - 72) ÷ (10 - 4) = 28 ÷ 6（除不尽？蒙 4 题）',
            isCorrect: false,
            trapTag: '倒扣分误用减法求差陷阱',
            diagnosis: '哈哈，除不尽就说明掉进“倒扣分陷阱”啦！答错一题丢了 10 分还得倒赔 4 分，和答对一题相差 10 + 4 = 14 分，不是 10 - 4 哦！',
          },
          {
            id: 'B',
            label: '(100 - 72) ÷ (10 + 4) = 28 ÷ 14 = 2 题',
            isCorrect: true,
            diagnosis: '太厉害了！对 8 题 80 分，错 2 题倒扣 8 分，80 - 8 = 72 分，完美识破倒扣陷阱！',
          },
          {
            id: 'C',
            label: '(100 - 72) ÷ 10 = 2.8，约3题',
            isCorrect: false,
            trapTag: '漏算倒扣只算少得分陷阱',
            diagnosis: '只算了答错少得的10分，忘了还要再倒扣4分！答错1题实际比答对少14分。验算一下：错3题是70-12=58分，不是72分哦！',
          },
        ],
        shieldTip: '鸡兔同笼变式之“倒扣分/打碎玻璃赔钱”：单题差额 = 得分 + 倒扣分！',
      },
    ],
    summaryPoints: [
      '抬腿法直觉：全部抬起 2 条腿，剩下的腿全是兔子的，除以 2 秒得兔数。',
      '假设法铁律：假设全是甲，求出来的是乙；写完答句前花 5 秒算一遍总腿数验算，100% 不丢分。',
      '倒扣分问题：错一题损失的是“应得分 + 倒扣分”（用加法求单差）。',
    ],
    CanvasComponent: ChickenRabbitCanvas,
  },
];
