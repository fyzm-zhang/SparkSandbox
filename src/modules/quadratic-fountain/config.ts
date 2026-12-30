import type { ParamControl, PresetItem, QuestChallenge } from '../../types/sandbox';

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
    color: '#0284c7', // 天空蓝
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
    color: '#d97706', // 琥珀橙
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
    color: '#059669', // 翡翠绿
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
    story:
      '现在的曲线像个碗一样开口朝上躺在地上。空中有颗金色星星正挂在坐标 (0, 4) 处等你摘取！',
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
    story:
      '花园右边地面 (3, 0) 处有一盆口渴的向日葵 🌻！请把喷泉水柱的最高点架在空中 (1, 4) 的云朵环处，再调节水柱胖瘦去浇灌它。',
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
      '快看画布右上角的算式 y = -(x - 1)² + 4：明明拱桥往右移到了 +1，为什么括号里却是“减 1”？因为只有当 x 跑到 +1 时，括号里的 (1 - 1) 才能抵消归零到达最高点！这就是课本里“左加右减”真正的道理，看懂一次就再也不会背反啦！',
  },
  {
    id: 'quest-3-over-wall',
    level: 3,
    title: '越过矮墙命中靶心',
    story:
      '终极挑战来啦！横坐标 x = 1 处立起了一堵高 2.5 米的红色挡墙，而终点靶心 🎯 在右侧 (4, 1) 处。这次没有固定顶点，由你自由设计轨迹！',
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
      '这道题没有唯一死答案（比如顶点在 (2, 5)、a = -1 可以过，顶点在 (2, 3.25) 配合其他斜率也能调出来）！生活里篮球投篮避开防守盖帽、喷泉跨过步道，本质上都是在做你刚刚完成的“二次函数轨迹规划”！',
  },
];
