import type {
  ParamControl,
  PitfallItem,
  PresetItem,
  QuestChallenge,
  TrapQuestion,
} from '../../types/sandbox';

export const QUADRATIC_PARAMS: ParamControl[] = [
  {
    key: 'a',
    symbol: 'a',
    label: '开口方向与胖瘦',
    description: '正数朝上笑，负数朝下像拱桥；绝对值越大越窄',
    min: -2.0,
    max: 2.0,
    step: 0.1,
    defaultValue: 0.8,
    color: '#0284c7',
  },
  {
    key: 'h',
    symbol: 'h',
    label: '左右平移位置',
    description: '控制抛物线对称轴与顶点的左右横坐标',
    min: -4.0,
    max: 4.0,
    step: 0.5,
    defaultValue: 0.0,
    color: '#d97706',
  },
  {
    key: 'k',
    symbol: 'k',
    label: '上下升降高度',
    description: '控制抛物线顶点的上下纵坐标高度',
    min: -3.0,
    max: 5.0,
    step: 0.5,
    defaultValue: -1.5,
    color: '#059669',
  },
];

export const QUADRATIC_PRESETS: PresetItem[] = [
  {
    id: 'rainbow-arch',
    label: '标准彩虹拱桥',
    emoji: '🌈',
    values: { a: -0.5, h: 0, k: 4 },
    note: 'a 是负数 (-0.5)，曲线就像一座稳稳跨在原点的彩虹拱桥！',
  },
  {
    id: 'narrow-fountain',
    label: '冲天窄水柱',
    emoji: '⛲',
    values: { a: -1.8, h: 1.5, k: 5 },
    note: '把 |a| 调大到 1.8，喷泉水柱一下子收得又高又急！',
  },
  {
    id: 'smile-valley',
    label: '阳光微笑山谷',
    emoji: '😊',
    values: { a: 0.8, h: -1, k: -2 },
    note: 'a 变成正数 (+0.8)，开口朝上，顶点变成了整条曲线的最低谷底！',
  },
  {
    id: 'zero-a-easter-egg',
    label: '当 a=0 会怎样？',
    emoji: '✨',
    values: { a: 0, h: 1, k: 2 },
    note: '惊喜发现：当 a = 0 时弯弯的平方项消失了，抛物线变成了一条笔直的水平线！所以课本才规定二次函数必须 a ≠ 0。',
  },
];

export const QUADRATIC_QUESTS: QuestChallenge[] = [
  {
    id: 'quest-1-arch-star',
    level: 1,
    title: '唤醒彩虹拱门',
    story: '现在的曲线像个碗一样开口朝上躺在地上。空中有颗金色星星正挂在坐标 (0, 4) 处等你摘取！',
    goalHint: '让抛物线变成“开口朝下”的拱桥，并且让拱桥最高点刚好顶到 (0, 4) 的金色星星 ⭐',
    initialParams: { a: 0.8, h: 0, k: -1.5 },
    checkSuccess: ({ a, h, k }) =>
      a <= -0.2 && Math.abs(h - 0) < 0.08 && Math.abs(k - 4) < 0.08,
    liveProgressHint: ({ a, h, k }) => {
      if (Math.abs(a) < 0.08) {
        return '咦，a = 0 时它变成平平的直线啦！继续把 a 往左拉成负数就能弯成拱桥～';
      }
      if (a > 0) {
        return '第一步提示：现在 a 是正数，开口朝上；试着把蓝色滑块 a 往左拉到负数区域看看？';
      }
      if (Math.abs(h) >= 0.08) {
        return `开口已经朝下啦！不过最高点偏到了横坐标 ${h}，把橙色滑块 h 调回 0 对准正中央吧～`;
      }
      return `方向完全正确！目前拱桥最高点在高度 ${k}，拖动绿色滑块 k（或直接在画布上往上拖顶点）升到 4 就能摘到星星！`;
    },
    encouragement: '你亲手造出了第一座彩虹拱桥，成功摘到星星！',
    plainExplanation:
      '你刚刚自己试出了二次函数最核心的两个秘密：① a 的正负就像“心情开关”，正数笑哈哈开口朝上，负数像彩虹桥开口朝下；② k 就是电梯，直接把整条曲线往上抬高或往下降低！',
  },
  {
    id: 'quest-2-water-flower',
    level: 2,
    title: '精准浇灌向日葵',
    story: '花园右边地面 (3, 0) 处有一盆口渴的向日葵 🌻！请把喷泉水柱的最高点架在空中 (1, 4) 的云朵环处，再调节水柱胖瘦去浇灌它。',
    goalHint: '最高点对准 (1, 4) 的云朵框，且右侧水柱刚好落入 (3, 0) 的向日葵花盆',
    initialParams: { a: -0.4, h: -2.0, k: 3.0 },
    checkSuccess: ({ a, h, k }) => {
      const vertexOk = Math.abs(h - 1) < 0.08 && Math.abs(k - 4) < 0.08;
      const yAtFlower = a * Math.pow(3 - h, 2) + k;
      return vertexOk && a < 0 && Math.abs(yAtFlower - 0) <= 0.18;
    },
    liveProgressHint: ({ a, h, k }) => {
      if (Math.abs(h - 1) >= 0.08 || Math.abs(k - 4) >= 0.08) {
        return `先把拱桥最高点移到空中的云朵环 (1, 4) 处吧（目前最高点在 (${h}, ${k})，可以直接在画布上拖顶点圆球哦）～`;
      }
      if (a >= 0) {
        return '最高点就位啦！但水往天上飞了，快把蓝色滑块 a 调成负数让水落下来～';
      }
      const yAt3 = a * Math.pow(3 - h, 2) + k;
      if (yAt3 > 0.18) {
        return '最高点对准 (1, 4) 啦！不过现在水柱太宽，从花盆头顶飞过去了——把蓝色滑块 a 往左调得更负一点（收窄开口）试试！';
      }
      return '只差一点点！现在水柱太窄，还没够到 (3, 0) 就提前落地了——把 a 往右轻轻调大一点点！';
    },
    encouragement: '神准园丁！水柱分毫不差浇开了向日葵！',
    plainExplanation:
      '快看画布右上角的算式 y = -(x - 1)² + 4：明明拱桥往右移到了 +1，为什么括号里却是“减 1”？因为只有当 x 跑到 +1 时，括号里的 (1 - 1) 才能抵消归零到达最高点！这就是课本里“左加右减”真正的道理！',
  },
  {
    id: 'quest-3-over-wall',
    level: 3,
    title: '越过矮墙命中靶心',
    story: '终极挑战来啦！横坐标 x = 1 处立起了一堵高 2.5 米的红色挡墙，而终点靶心 🎯 在右侧 (4, 1) 处。这次没有固定顶点，由你自由设计轨迹！',
    goalHint: '在 x = 1 处水柱高度必须超过 2.8 米（安全越过红墙），并精准击中 (4, 1) 的靶心 🎯',
    initialParams: { a: -0.5, h: 0.0, k: 2.0 },
    checkSuccess: ({ a, h, k }) => {
      if (a >= -0.05) return false;
      const yAtWall = a * Math.pow(1 - h, 2) + k;
      const yAtTarget = a * Math.pow(4 - h, 2) + k;
      return yAtWall >= 2.8 && Math.abs(yAtTarget - 1) <= 0.22;
    },
    liveProgressHint: ({ a, h, k }) => {
      if (a >= -0.05) {
        return '想让能量球翻过矮墙再落向右侧靶心，需要一座开口朝下（a < 0）的抛物线拱桥哦！';
      }
      const yAtWall = a * Math.pow(1 - h, 2) + k;
      const yAtTarget = a * Math.pow(4 - h, 2) + k;
      if (yAtWall < 2.8) {
        return `小心撞墙！目前在 x = 1 红墙处的高度只有 ${yAtWall.toFixed(1)} 米（需要 ≥ 2.8 米），试着把最高点移到 x = 1~2 附近并抬高 k！`;
      }
      const diff = yAtTarget - 1;
      if (diff > 0.22) {
        return `漂亮，已经安全越过红墙啦！但在 x = 4 处高度是 ${yAtTarget.toFixed(1)}（比靶心 1 高了些），试着收窄开口 a 或微调顶点试试！`;
      }
      return `已经安全越过红墙！但在 x = 4 处高度是 ${yAtTarget.toFixed(1)}（还没够到靶心高度 1），试着撑宽一点开口 a 或往右挪一点 h！`;
    },
    encouragement: '满分轨迹设计师！能量球完美翻越障碍正中靶心！',
    plainExplanation:
      '生活里篮球投篮避开防守盖帽、喷泉跨过步道，本质上都是在做你刚刚完成的“二次函数轨迹规划”！',
  },
];

export const QUADRATIC_PITFALLS: PitfallItem[] = [
  {
    id: 'qf-pf1',
    tag: '高频陷阱',
    title: '二次项系数含参时，忘了限制“二次项系数 a ≠ 0”！',
    wrongHabit: '“若 y = (m-2)x^(m²-2) 是二次函数，求 m”，算出 m²-2=2 得 m = ±2 就全写上去！',
    rightUnderstanding: '当 m = 2 时，前面的系数 (m - 2) = 0，整项归零退化成直线了！必须舍去 m=2，只留 m = -2！',
    exampleCase: '点击投射看画布里 a = 0 退化成水平直线的瞬间，永远记住二次函数第一铁律 a ≠ 0！',
    demoParams: { a: 0, h: 1, k: 2 },
    demoNote: '当 a = 0 时，抛物线瞬间塌成水平直线 y = 2，不再是二次函数！',
  },
  {
    id: 'qf-pf2',
    tag: '易混淆',
    title: '左右平移“左加右减”把符号写反，或把顶点 (h, k) 的横坐标符号读反',
    wrongHabit: '看到 y = 2(x + 3)² - 1，以为括号里是 +3，就把顶点写成 (3, -1)！',
    rightUnderstanding: '令括号 x + 3 = 0 解出的 x = -3 才是真正的顶点横坐标！所以顶点在 (-3, -1)，是向左平移了 3 个单位！',
    exampleCase: '将抛物线 y = x² 向右平移 2 个单位、向上平移 3 个单位 → 正确解析式为 y = (x - 2)² + 3。',
    demoParams: { a: 1, h: -3, k: -1 },
  },
];

export const QUADRATIC_TRAPS: TrapQuestion[] = [
  {
    id: 'qf-tr1',
    title: '平移符号“左加右减”反转陷阱',
    question: '把抛物线 y = -2x² 先向右平移 3 个单位，再向下平移 1 个单位，得到的新解析式是？',
    demoParams: { a: -2, h: 3, k: -1 },
    options: [
      {
        id: 'A',
        label: 'y = -2(x + 3)² - 1',
        isCorrect: false,
        trapTag: '向右平移误写加号陷阱',
        diagnosis: '中招啦！如果写成 (x + 3)²，需要 x = -3 才能让括号归零，顶点反而跑到左边的 -3 去啦！向右移 3 括号里要写 (x - 3)²！',
      },
      {
        id: 'B',
        label: 'y = -2(x - 3)² - 1',
        isCorrect: true,
        diagnosis: '完全正确！括号内左加右减（右移3写-3），括号外上加下减（下移1写-1），新顶点稳稳落在 (3, -1)！',
      },
      {
        id: 'C',
        label: 'y = -2x² - 3 - 1',
        isCorrect: false,
        trapTag: '左右平移加到常数项陷阱',
        diagnosis: '如果在整个式子末尾减 3，那是把抛物线往下拽了 3 个单位，左右平移必须写在平方括号里的 x 旁边哦！',
      },
    ],
    shieldTip: '顶点横坐标看“谁能让括号等于 0”：右移 h 写 (x - h)²，左移 h 写 (x + h)²！',
  },
  {
    id: 'qf-tr2',
    title: '含参二次函数“a = 0 退化”陷阱',
    question: '已知函数 y = (k - 1)x^(k² + 1) + 3x 是关于 x 的二次函数，则常数 k 的值为？',
    options: [
      {
        id: 'A',
        label: 'k = 1 或 k = -1',
        isCorrect: false,
        trapTag: '未检验二次项系数不为0陷阱',
        diagnosis: '中考选择填空头号杀手！虽然 k = 1 时指数 k²+1 = 2，但系数 (k - 1) 变成了 0，二次项直接消失变成一次函数 y = 3x 啦！',
      },
      {
        id: 'B',
        label: '仅 k = -1',
        isCorrect: true,
        diagnosis: '滴水不漏！指数 k²+1=2 解得 k=±1，同时严守二次项系数 k-1 ≠ 0 排除 k=1，只留 k = -1！',
      },
      {
        id: 'C',
        label: '仅 k = 1',
        isCorrect: false,
        trapTag: '平方开根漏负解且未验二次项系数归零陷阱',
        diagnosis: '双重踩坑啦！一来k²=1有±1两个解不能漏掉-1；二来把k=1代回系数(k-1)刚好等于0，二次项直接消失退化成一次函数y=3x了！去左侧画布把a滑到0看看抛物线塌成直线的瞬间吧！',
      },
    ],
    shieldTip: '求二次函数参数，算出答案后第一件事：代回二次项系数检查等不等于 0！',
  },
];

export const QUADRATIC_SUMMARY: string[] = [
  '系数 a 决定开口方向与宽窄：a > 0 开口向上有最低点，a < 0 开口向下有最高点，|a| 越大开口越窄（且必须满足 a ≠ 0）。',
  '顶点式 y = a(x - h)² + k 的顶点为 (h, k)，对称轴为直线 x = h（括号内符号与顶点横坐标相反）。',
  '平移规律：括号内 x 左加右减，括号外整体上加下减，平移过程中开口参数 a 始终不变。',
];
