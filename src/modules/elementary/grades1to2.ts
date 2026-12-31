import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createNumberBlockCanvas = (...args: Parameters<typeof import('../../engines/NumberBlockCanvas').createNumberBlockCanvas>) =>
  lazyCanvas(() => import('../../engines/NumberBlockCanvas').then((m) => m.createNumberBlockCanvas(...args)));
const createMeasureSimCanvas = (...args: Parameters<typeof import('../../engines/MeasureSimCanvas').createMeasureSimCanvas>) =>
  lazyCanvas(() => import('../../engines/MeasureSimCanvas').then((m) => m.createMeasureSimCanvas(...args)));

const MakeTenCanvas = createNumberBlockCanvas('make-ten');
const PlaceValueCanvas = createNumberBlockCanvas('place-value');
const ClockGearCanvas = createMeasureSimCanvas('clock-gear');
const ArrayRemainderCanvas = createNumberBlockCanvas('array-remainder');
const BrokenRulerCanvas = createMeasureSimCanvas('broken-ruler');
const AngleMagnifierCanvas = createMeasureSimCanvas('angle-magnifier');

export const GRADES_1_TO_2_MODULES: TopicModule[] = [
  // ==================== 一年级 ====================
  {
    id: 'g1-make-ten',
    gradeId: 'G1',
    subject: '小学数学',
    grade: '一年级',
    chapter: '上册 · 20以内的进位加法',
    title: '凑十法与破十法 · 能量蛋盒实验室',
    subtitle: '告别掰手指硬算，亲手把 10 格蛋盒装满封箱，一眼看懂“拆小数、凑成十”',
    params: [
      { key: 'a', symbol: 'a', label: '盒内原有蛋数', description: '左边 10 格盒里原本有几颗蛋', min: 5, max: 9, step: 1, defaultValue: 8, color: '#0284c7' },
      { key: 'b', symbol: 'b', label: '盒外散放蛋数', description: '右边盘子里有几颗蛋要加进来', min: 2, max: 9, step: 1, defaultValue: 5, color: '#d97706' },
      { key: 'pack', symbol: '凑', label: '凑十装盒开关', description: '0=保持散放，1=自动借蛋填满10格盒', min: 0, max: 1, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'p-8-5', label: '8 + 5 凑十', emoji: '🥚', values: { a: 8, b: 5, pack: 1 }, note: '看到 8 想到 2：把 5 拆成 2 和 3，8+2 封箱成 10，再加 3 得 13！' },
      { id: 'p-7-6', label: '7 + 6 凑十', emoji: '🌟', values: { a: 7, b: 6, pack: 1 }, note: '看到 7 想到 3：把 6 拆成 3 和 3，7+3 封箱成 10，再加 3 得 13！' },
    ],
    quests: [
      {
        id: 'g1-mt-q1',
        level: 1,
        title: '填满 8 + 5 的十格盒',
        story: '盒子里已经有 8 颗蓝蛋，外面有 5 颗橙蛋。怎样不用一根根数就看出总数？',
        goalHint: '保持 a=8, b=5，把「凑十装盒开关」拉到 1，让蛋盒凑满 10 颗封箱！',
        initialParams: { a: 8, b: 5, pack: 0 },
        checkSuccess: ({ a, b, pack }) => a === 8 && b === 5 && pack === 1,
        liveProgressHint: () => '拖动绿色滑块「凑十装盒开关」到 1，看看几颗橙蛋会飞进左边的空格里！',
        encouragement: '叮！2 颗橙蛋飞进去刚好装满 1 箱（10 颗），外面剩 3 颗，一眼看出是 13！',
        plainExplanation: '为什么叫“看大数，分小数，凑成十”？因为大数离 10 最近，缺几个空位就从小数里拿几个过来塞满一整箱，十加几最好算！',
      },
      {
        id: 'g1-mt-q2',
        level: 2,
        title: '亲手摆出 7 + 5 = 12',
        story: '妈妈买了两袋苹果，一袋 7 个，一袋 5 个，快用十格盒凑出来看看！',
        goalHint: '把盒内调到 7、盒外调到 5，并开启凑十装盒（开关=1）',
        initialParams: { a: 6, b: 4, pack: 0 },
        checkSuccess: ({ a, b, pack }) => a === 7 && b === 5 && pack === 1,
        liveProgressHint: ({ a, b }) => `当前是 ${a} + ${b}，请先调到 7 + 5 并把凑十开关拉到 1 哦～`,
        encouragement: '太熟练啦！7 缺 3 个满箱，从 5 里借走 3 个还剩 2 个，合起来就是 12！',
        plainExplanation: '只要记住好朋友配对（9和1、8和2、7和3、6和4、5和5），所有进位加法都能一秒变“10 加几”！',
      },
    ],
    pitfalls: [
      {
        id: 'g1-mt-pf1',
        tag: '易错点',
        title: '借走了几颗去凑十，却忘了从后面的数里减掉！',
        wrongHabit: '算 8 + 5 时，知道 8 + 2 = 10，结果后面还拿 10 + 5 = 15（把 2 凭空变出来了）！',
        rightUnderstanding: '那 2 颗是从 5 里面搬过去的，5 搬走 2 只剩 3 了，所以是 10 + 3 = 13。',
        exampleCase: '对比例子：8 + 6，6 借给 8 两颗后自己只剩 4 颗，得数是 14 而不是 16。',
        demoParams: { a: 8, b: 6, pack: 1 },
        demoNote: '看！6 颗橙蛋飞走 2 颗进左盒后，右边盘子里清清楚楚只剩 4 颗啦！',
      },
      {
        id: 'g1-mt-pf2',
        tag: '易混淆',
        title: '减法“破十法”与“平十法”最后一步加减混淆',
        wrongHabit: '算 15 - 8 时，先用 10 - 8 = 2，接着糊涂地写成 5 - 2 = 3！',
        rightUnderstanding: '15 是“一整箱 10 颗 + 外面 5 颗”。拿整箱 10 颗扣掉 8 颗还剩 2 颗，这 2 颗要和外面原本没动的 5 颗合起来：2 + 5 = 7！',
        exampleCase: '口诀辨析：破十法是“先减后加”（10 - 8 + 5 = 7），因为盒里剩下的和盒外剩下的都是你的！',
      },
    ],
    traps: [
      {
        id: 'g1-mt-tr1',
        title: '凭空多蛋陷阱',
        question: '小迷糊用凑十法计算 7 + 6：他想“7 和 3 凑成 10”，接下来他应该用 10 加几？',
        demoParams: { a: 7, b: 6, pack: 1 },
        options: [
          {
            id: 'A',
            label: '10 + 6 = 16',
            isCorrect: false,
            trapTag: '忘记扣减已借出部分陷阱',
            diagnosis: '哎呀掉进小陷阱啦！凑成 10 的那 3 颗蛋正是从 6 里面拿走的呀，6 被拿走 3 颗后已经不是 6 啦，快看左边画布右盘还剩几颗？',
          },
          {
            id: 'B',
            label: '10 + 3 = 13',
            isCorrect: true,
            diagnosis: '火眼金睛！6 拆成 3 和 3，借走 3 颗去喂饱 7，自己盘里还剩 3 颗，10 + 3 = 13 完全正确！',
          },
          {
            id: 'C',
            label: '10 + 4 = 14',
            isCorrect: false,
            trapTag: '凑十好朋友配错陷阱',
            diagnosis: '差一点点哦！7 离 10 差 3 颗（不是差 2 颗），所以要从 6 里拿走 3 颗，剩下的是 6 - 3 = 3 颗，不是 4 颗～',
          },
        ],
        shieldTip: '借走几颗去凑十，原数一定要减去几！',
      },
      {
        id: 'g1-mt-tr2',
        title: '破十法加减反转陷阱',
        question: '篮子里有 1 箱（10 个）零 4 个桃子共 14 个，吃掉 9 个。小猴直接打开箱子吃掉 9 个剩 1 个，现在还剩几个桃子？',
        options: [
          {
            id: 'A',
            label: '4 - 1 = 3 个',
            isCorrect: false,
            trapTag: '破十法尾步误减陷阱',
            diagnosis: '中计啦！箱子里吃剩的 1 个桃子没被吃掉，箱子外面的 4 个桃子也没动过，它们都是剩下的好桃子，应该合起来相加才对！',
          },
          {
            id: 'B',
            label: '1 + 4 = 5 个',
            isCorrect: true,
            diagnosis: '完全正确！箱内剩 1 个 + 箱外原有的 4 个 = 5 个，这就是破十法 14 - 9 = 10 - 9 + 4 = 5 的真正道理！',
          },
          {
            id: 'C',
            label: '1个（只算箱子里剩下的）',
            isCorrect: false,
            trapTag: '破十法漏加箱外零头陷阱',
            diagnosis: '只数了箱子里剩的1个，箱子外面原封不动的4个桃子被忘掉啦！在左侧画布数一数，箱外那4个一直都在盘子里，要合起来1+4=5个哦！',
          },
        ],
        shieldTip: '破十法：整十减完有剩余，要和外面的零头加在一起！',
      },
    ],
    summaryPoints: [
      '凑十好朋友：1和9、2和8、3和7、4和6、5和5，两数相加刚好满10。',
      '凑十法三步走：看大数 → 拆小数补满10 → 10加剩下的零头。',
      '破十法防坑：整十箱减完剩下的数，一定要和外面的个位数相加，绝不能相减。',
    ],
    CanvasComponent: MakeTenCanvas,
  },

  {
    id: 'g1-place-value',
    gradeId: 'G1',
    subject: '小学数学',
    grade: '一年级',
    chapter: '下册 · 100以内的加法和减法',
    title: '位值制与竖式进退位 · 十进制积木银行',
    subtitle: '把抽象的“满十进一、借一当十”变成肉眼可见的十连条合体与拆解',
    params: [
      { key: 'numA', symbol: 'A', label: '起始两位数', description: '竖式第一行的数字', min: 15, max: 55, step: 1, defaultValue: 28, color: '#0284c7' },
      { key: 'numB', symbol: 'B', label: '加数 / 减数', description: '正数表示加，负数表示减', min: -19, max: 35, step: 1, defaultValue: 15, color: '#d97706' },
    ],
    presets: [
      { id: 'pv-carry', label: '28 + 15 满十进一', emoji: '⬆️', values: { numA: 28, numB: 15 }, note: '个位 8+5=13 满 10 颗啦！自动捆成 1 根十连条送进十位区，十位变成 2+1+1=4！' },
      { id: 'pv-borrow', label: '32 - 17 退一当十', emoji: '⬇️', values: { numA: 32, numB: -17 }, note: '个位 2 颗不够减 7 颗！从十位拆开 1 根十连条变成 12 颗，12-7=5，十位剩 3-1-1=1！' },
    ],
    quests: [
      {
        id: 'g1-pv-q1',
        level: 1,
        title: '触发一次“满十进一”',
        story: '把起始数设为 26，试着调节第二个滑块加上一个两位数，让结果刚好等于 43！',
        goalHint: '令 A = 26，调节 B 让竖式得数等于 43，观察进位标记',
        initialParams: { numA: 26, numB: 10 },
        checkSuccess: ({ numA, numB }) => numA === 26 && numB === 17,
        liveProgressHint: ({ numA, numB }) => `当前算式是 ${numA} + ${numB} = ${numA + numB}，离目标 43 还差 ${43 - (numA + numB)} 哦～`,
        encouragement: '成功啦！个位 6 + 7 = 13，10 颗小方块合体成 1 根蓝条进到十位，所以十位不是 3 而是 4！',
        plainExplanation: '竖式右下角那个小小的“进位 1”，代表的是个位满 10 颗新捆出来的 1 根十连条，千万不能漏加！',
      },
      {
        id: 'g1-pv-q2',
        level: 2,
        title: '体验退位减法 42 - 15',
        story: '42 颗积木要拿走 15 颗，个位只有 2 颗不够拿走 5 颗怎么办？',
        goalHint: '把 A 调到 42，把 B 往左拉到 -15，观察十位顶上的小红点（退位点）',
        initialParams: { numA: 42, numB: -10 },
        checkSuccess: ({ numA, numB }) => numA === 42 && numB === -15,
        liveProgressHint: () => '把 A 调到 42，再把橙色滑块 B 往左滑到 -15 看看竖式变化！',
        encouragement: '看清那个红点啦！十位拆掉 1 根变成 10 颗救场，十位自己就少 1 根，4 - 1 - 1 = 2，得数 27！',
        plainExplanation: '退位点就像一张“借条”，提醒你十位已经被借走 1 根十连条了，算十位时一定要记得先扣掉 1！',
      },
    ],
    pitfalls: [
      {
        id: 'g1-pv-pf1',
        tag: '易错点',
        title: '退位减法算十位时，忘了十位已经被借走 1',
        wrongHabit: '算 53 - 28 时：个位 13 - 8 = 5 算对了，十位直接算 5 - 2 = 3，写成 35！',
        rightUnderstanding: '十位的 5 已经拆了 1 根给个位，只剩 4 根十连条了，4 - 2 = 2，正确答案是 25。',
        exampleCase: '实例：40 - 16，个位 0 向十位借 1 当 10，10 - 6 = 4；十位 4 借走 1 剩 3，3 - 1 = 2，得 24（最易错写成 34）。',
        demoParams: { numA: 40, numB: -16 },
        demoNote: '看画布：40 减 16 后，蓝色十位区只剩 2 根十连条（24），绝不是 34！',
      },
      {
        id: 'g1-pv-pf2',
        tag: '易混淆',
        title: '两位数加一位数时，把一位数对到“十位”上去加',
        wrongHabit: '列竖式算 35 + 4 时，把 4 写在 3 下面，算成 75！',
        rightUnderstanding: '4 代表 4 颗单块，3 代表 3 根十连条（30）。单块只能和个位的 5 颗单块对齐相加得 39！',
        exampleCase: '对比：35 + 4 = 39（加在个位），而 35 + 40 = 75（加在十位）。',
        demoParams: { numA: 35, numB: 4 },
      },
    ],
    traps: [
      {
        id: 'g1-pv-tr1',
        title: '隐身借条陷阱',
        question: '列竖式计算 50 - 18 时，个位 0 不够减 8，向十位借 1 后个位得 2。请问最终结果是多少？',
        demoParams: { numA: 50, numB: -18 },
        options: [
          {
            id: 'A',
            label: '42',
            isCorrect: false,
            trapTag: '忘记扣减退位点陷阱',
            diagnosis: '中招啦！你算十位时是不是直接用 5 - 1 = 4 了？别忘了 5 根十连条刚才拆了 1 根救济个位，只剩 4 根啦，4 - 1 = 3！',
          },
          {
            id: 'B',
            label: '32',
            isCorrect: true,
            diagnosis: '太稳了！个位借 1 当 10 减 8 得 2，十位 5 减掉借走的 1 再减 1 得 3，结果就是 32！',
          },
          {
            id: 'C',
            label: '38',
            isCorrect: false,
            trapTag: '个位倒减陷阱',
            diagnosis: '小心哦！0 减 8 不够减，不能倒过来用 8 - 0 = 8 呀！借 1 当 10 后是 10 - 8 = 2。',
          },
        ],
        shieldTip: '头顶戴了退位点，十位先减 1 再往下算！',
      },
    ],
    summaryPoints: [
      '相同数位要对齐：单块找单块（个位），十连条找十连条（十位）。',
      '个位相加满 10 就要向十位进 1，算十位时别忘加上进上来的小 1。',
      '个位不够减向十位借 1 当 10，十位头顶打个点，算十位时先扣 1。',
    ],
    CanvasComponent: PlaceValueCanvas,
  },

  {
    id: 'g1-clock-gear',
    gradeId: 'G1',
    subject: '小学数学',
    grade: '一年级',
    chapter: '上/下册 · 认识钟表与时间',
    title: '认识钟表 · 时分 1:12 齿轮联动台',
    subtitle: '亲手拨动分针看时针如何悄悄跟着走，彻底治愈把“8:55”看成“9:55”的老毛病',
    params: [
      { key: 'hourBase', symbol: '时', label: '起始整点数', description: '当前是几点过几分的基准小时', min: 1, max: 11, step: 1, defaultValue: 8, color: '#e11d48' },
      { key: 'minutes', symbol: '分', label: '走过的分钟数', description: '分针走一圈60分，时针只走1大格', min: 0, max: 60, step: 5, defaultValue: 55, color: '#0284c7' },
    ],
    presets: [
      { id: 'clk-855', label: '最易错的 8:55', emoji: '⏰', values: { hourBase: 8, minutes: 55 }, note: '仔细看红色短时针：虽然它已经贴近 9 了，但分针还没到 12，所以现在仍然是 8 点 55 分，不是 9 点 55 分！' },
      { id: 'clk-630', label: '半点 6:30 时针位置', emoji: '🕡', values: { hourBase: 6, minutes: 30 }, note: '6 点半时，红色时针不会指在 6 上，而是正好走到 6 和 7 的正中间！' },
    ],
    quests: [
      {
        id: 'g1-ck-q1',
        level: 1,
        title: '拨出半点时刻 3:30',
        story: '下午 3 点半到了放学活动时间，快在钟面上拨出 3:30，观察红色时针指在哪里！',
        goalHint: '调出 3:30（起始整点=3，分钟=30）',
        initialParams: { hourBase: 2, minutes: 0 },
        checkSuccess: ({ hourBase, minutes }) => hourBase === 3 && minutes === 30,
        liveProgressHint: () => '把红色「起始整点数」调到 3，蓝色「分钟数」调到 30 即可～',
        encouragement: '拨对啦！你看分针走半圈（30分），红色时针也刚好走到 3 和 4 的正中间！',
        plainExplanation: '时针和分针是齿轮连在一起的：分针跑得快，时针一直在慢慢走，不会傻等在整点数字上跳过去哦！',
      },
      {
        id: 'g1-ck-q2',
        level: 2,
        title: '见证 8:55 到 9:00 的跨越',
        story: '现在表盘上是 8:55，再过 5 分钟就到 9 点整啦！亲手把分针推到 60 分看看！',
        goalHint: '保持起始整点=8，把分钟数从 55 推到 60，看时刻跳变为 9:00',
        initialParams: { hourBase: 8, minutes: 55 },
        checkSuccess: ({ hourBase, minutes }) => hourBase === 8 && minutes === 60,
        liveProgressHint: () => '把蓝色分钟滑块推到最右边 60 试试！',
        encouragement: '叮咚 9:00 整！只有分针真正指到 12（60分），时针才真正踏上 9！',
        plainExplanation: '读“几时几分”有个铁口诀：时针夹在两个数中间时，看它顺时针“刚走过谁”就是几时（夹在 8 和 9 之间就是 8 时）！',
      },
    ],
    pitfalls: [
      {
        id: 'g1-ck-pf1',
        tag: '高频陷阱',
        title: '快到整点时（如 8:55），把时针看成下一个整点（读成 9:55）',
        wrongHabit: '看到时针几乎指着 9、分针指着 11，脱口而出“9 点 55 分”！',
        rightUnderstanding: '如果是 9 点 55 分，时针应该快指到 10 了！时针快指到 9 但分针在 11，说明差 5 分钟才到 9 点，是 8:55！',
        exampleCase: '实例：分针指着 10（50分），时针靠近 5（在 4 和 5 之间），正确读法是 4:50，绝不是 5:50。',
        demoParams: { hourBase: 4, minutes: 50 },
      },
      {
        id: 'g1-ck-pf2',
        tag: '易混淆',
        title: '分针指着数字几，就直接读成“几分”（忘了乘 5）',
        wrongHabit: '时针过 7，分针指着 3，错写成 7:03！',
        rightUnderstanding: '钟面上的大数字 1~12 是给时针看的；分针每走一大格是 5 分钟，指着 3 是 3×5 = 15 分，即 7:15！',
        exampleCase: '对比：7:05 分针指着大数字 1（走 5 小格），不是指着 5。',
        demoParams: { hourBase: 7, minutes: 15 },
      },
    ],
    traps: [
      {
        id: 'g1-ck-tr1',
        title: '真假 9 点 55 陷阱',
        question: '钟面上长长的分针指着 11，短短的时针非常靠近数字 9（在 8 和 9 之间）。请问现在是几点几分？',
        demoParams: { hourBase: 8, minutes: 55 },
        options: [
          {
            id: 'A',
            label: '9:55',
            isCorrect: false,
            trapTag: '时针贴近误读陷阱',
            diagnosis: '这可是全年级一半同学都会踩的头号大坑！因为过了 55 分钟，时针从 8 出发快要走到 9 了，但还差 5 分钟才到 9 点整呢！',
          },
          {
            id: 'B',
            label: '8:55',
            isCorrect: true,
            diagnosis: '太厉害了，完全没被贴近 9 的时针骗到！差 5 分钟到 9 点，所以现在是 8 点 55 分！',
          },
          {
            id: 'C',
            label: '8:11',
            isCorrect: false,
            trapTag: '大格当小格陷阱',
            diagnosis: '分针指着大数字 11，每一大格有 5 小格，11 × 5 = 55 分，不是 11 分哦！',
          },
        ],
        shieldTip: '分针在左半圈（35~59分）时，千万留神时针只是“快到”下一个数，要读前一个数！',
      },
    ],
    summaryPoints: [
      '短粗是时针（看大数字），细长是分针（一大格 5 分，一小格 1 分）。',
      '分针走一圈（60分），时针刚好走一大格（1小时 = 60分钟）。',
      '遇到 50 分、55 分最要小心：时针贴近几，其实是“快到几时”，小时数要减 1 读前一个数字。',
    ],
    CanvasComponent: ClockGearCanvas,
  },

  // ==================== 二年级 ====================
  {
    id: 'g2-multiply-remainder',
    gradeId: 'G2',
    subject: '小学数学',
    grade: '二年级',
    chapter: '下册 · 表内除法与有余数的除法',
    title: '乘除点阵与有余数的除法 · 分草莓果盘',
    subtitle: '为什么余数必须比除数小？亲手装果盘，看余数一旦够数如何自动变出新一盘',
    params: [
      { key: 'total', symbol: 'N', label: '草莓总颗数', description: '一共摘了多少颗草莓', min: 5, max: 30, step: 1, defaultValue: 14, color: '#e11d48' },
      { key: 'perPlate', symbol: 'd', label: '每盘装几颗（除数）', description: '规定每个盘子必须装满几颗', min: 2, max: 7, step: 1, defaultValue: 4, color: '#059669' },
    ],
    presets: [
      { id: 'ar-14-4', label: '14 ÷ 4 余 2', emoji: '🍓', values: { total: 14, perPlate: 4 }, note: '装满 3 盘用掉 12 颗，右边托盘还剩 2 颗不够再装满一盘，余数 2 < 除数 4！' },
      { id: 'ar-max-rem', label: '除以 5 最大余几？', emoji: '🏆', values: { total: 19, perPlate: 5 }, note: '19÷5=3……4，再多 1 颗变成 20 就会凑成第 4 盘余 0，所以除以 5 余数最大只能是 4！' },
    ],
    quests: [
      {
        id: 'g2-ar-q1',
        level: 1,
        title: '找出“除以 5”的最大余数',
        story: '如果规定每盘装 5 颗草莓（除数 d = 5），试着调节草莓总数 N，让右边余数托盘里的草莓尽可能多！',
        goalHint: '固定每盘 d = 5，调出一个余数等于 4 的状态（如 14、19 或 24 颗）',
        initialParams: { total: 16, perPlate: 5 },
        checkSuccess: ({ total, perPlate }) => perPlate === 5 && total % 5 === 4,
        liveProgressHint: ({ total, perPlate }) =>
          perPlate !== 5
            ? '先把绿色滑块「每盘装几颗」设为 5 哦～'
            : `当前余数是 ${total % 5} 颗，继续调节总数 N 试试能不能让余数达到 4 颗（再试着 +1 看看能不能余 5 颗）！`,
        encouragement: '找到了！余数最大只能到 4 颗——因为一旦再加 1 颗到 5 颗，瞬间就被装进新果盘变成余 0 啦！',
        plainExplanation: '这就是中考和期末必考铁律“余数一定小于除数（最大余数 = 除数 - 1）”的本质：如果余数还够装一盘，说明你还没分完呢！',
      },
    ],
    pitfalls: [
      {
        id: 'g2-ar-pf1',
        tag: '易错点',
        title: '商调小了，导致算出来的余数比除数还要大',
        wrongHabit: '算 19 ÷ 5 时写成：19 ÷ 5 = 2（盘）…… 9（颗）！',
        rightUnderstanding: '剩下的 9 颗里还能再装满 1 盘（5颗）！商必须调大为 3 盘，最后只余 4 颗。',
        exampleCase: '填空高频题：□ ÷ 6 = 4 …… △，△ 最大是（5），此时 □ = 4×6 + 5 = 29（很多孩子把最大余数填成 6 或 7）。',
        demoParams: { total: 29, perPlate: 6 },
      },
      {
        id: 'g2-ar-pf2',
        tag: '高频陷阱',
        title: '进一法（租船装油） vs 去尾法（做衣服买东西）搞反',
        wrongHabit: '22 人坐船，每船坐 4 人，算完 22÷4=5(条)……2(人)，直接答租 5 条船！',
        rightUnderstanding: '剩下的 2 个同学不能扔在水里呀，还得再租 1 条船，共 5+1=6 条（进一法）；但 22 米布每 4 米做一件衣服，剩 2 米不够做一件就只能做 5 件（去尾法）！',
        exampleCase: '口诀：装人装货一个不能落（商+1）；买书做衣不够就不凑（只取商）。',
        demoParams: { total: 22, perPlate: 4 },
      },
    ],
    traps: [
      {
        id: 'g2-ar-tr1',
        title: '最大余数诱饵陷阱',
        question: '在算式 ☆ ÷ 7 = 5 …… △ 中，余数 △ 最大可能是几？这时被除数 ☆ 是多少？',
        demoParams: { total: 20, perPlate: 7 },
        options: [
          {
            id: 'A',
            label: '△ 最大是 7，☆ = 42',
            isCorrect: false,
            trapTag: '余数等于除数陷阱',
            diagnosis: '掉坑啦！如果还剩 7 颗草莓，正好又可以装满 1 盘（商变成 6 盘余 0），余数绝对不可能等于除数 7 哦！',
          },
          {
            id: 'B',
            label: '△ 最大是 8，☆ = 43',
            isCorrect: false,
            trapTag: '把除数加1当余数陷阱',
            diagnosis: '记反啦！是“余数比除数小”，不是比除数大！如果除数是 7，余数最大只能是 7 - 1 = 6。',
          },
          {
            id: 'C',
            label: '△ 最大是 6，☆ = 41',
            isCorrect: true,
            diagnosis: '满分识破！除数是 7，余数最大是 6；再用 商×除数+余数 = 5×7 + 6 = 41，一步到位！',
          },
        ],
        shieldTip: '看到除数想减一：最大余数 = 除数 - 1；最小除数 = 余数 + 1！',
      },
      {
        id: 'g2-ar-tr2',
        title: '租船 vs 做衣服生活陷阱',
        question: '妈妈有 17 米丝带，每 3 米可以扎一个大礼盒，最多能扎几个这样的大礼盒？',
        demoParams: { total: 17, perPlate: 3 },
        options: [
          {
            id: 'A',
            label: '5 + 1 = 6 个',
            isCorrect: false,
            trapTag: '盲目套用租船加1陷阱',
            diagnosis: '哎呀，把“扎礼盒”当成“坐船”啦！17÷3 = 5(个)……2(米)，剩下的 2 米丝带不够扎第 6 个大礼盒，不能硬加 1 哦！',
          },
          {
            id: 'B',
            label: '5 个',
            isCorrect: true,
            diagnosis: '非常清醒！材料不够做完一整件时必须用“去尾法”，剩 2 米不够 3 米，所以最多扎 5 个！',
          },
          {
            id: 'C',
            label: '2个（17÷3余下的2）',
            isCorrect: false,
            trapTag: '把余数当成商陷阱',
            diagnosis: '把余数当成答案啦！17÷3=5（个）……2（米），商5才是扎好的礼盒个数，余数2是剩下不够用的2米丝带。在左侧画布数一数，扎好的礼盒是5个哦！',
          },
        ],
        shieldTip: '租船装车要加 1（进一法），裁衣扎盒余料舍去不加 1（去尾法）！',
      },
    ],
    summaryPoints: [
      '余数铁律：余数永远小于除数（余数 < 除数）。',
      '还原公式：被除数 = 商 × 除数 + 余数。',
      '实际应用看情境：坐船装油商加 1，做衣买书直接取商。',
    ],
    CanvasComponent: ArrayRemainderCanvas,
  },

  {
    id: 'g2-broken-ruler',
    gradeId: 'G2',
    subject: '小学数学',
    grade: '二年级',
    chapter: '上册 · 长度单位与测量',
    title: '断尺量长度 · 刻度差测量实验室',
    subtitle: '尺子没有从 0 开始怎么办？拖动铅笔数跳格，一眼破除“尾巴指几就是几厘米”的错觉',
    params: [
      { key: 'startMark', symbol: '起', label: '左端对齐刻度 (cm)', description: '铅笔头对准断尺上的数字几', min: 1, max: 5, step: 1, defaultValue: 2, color: '#0284c7' },
      { key: 'endMark', symbol: '终', label: '右端对齐刻度 (cm)', description: '铅笔尖对准断尺上的数字几', min: 4, max: 12, step: 1, defaultValue: 7, color: '#d97706' },
    ],
    presets: [
      { id: 'br-2-7', label: '经典考题：刻度2到7', emoji: '✏️', values: { startMark: 2, endMark: 7 }, note: '从刻度 2 到刻度 7，中间跨过了 5 个 1cm 大格，所以长度是 7 - 2 = 5 厘米，不是 7 厘米！' },
      { id: 'br-3-11', label: '刻度 3 到刻度 11', emoji: '📏', values: { startMark: 3, endMark: 11 }, note: '终点 11 减去起点 3，铅笔真实长度是 8 厘米！' },
    ],
    quests: [
      {
        id: 'g2-br-q1',
        level: 1,
        title: '用断尺量出 6 厘米长的铅笔',
        story: '这把木尺摔掉了 0 刻度头，现在铅笔左端对准了刻度 3，右端应该对准刻度几才是 6 厘米长？',
        goalHint: '固定左端起点 = 3 cm，调节右端终点刻度使铅笔真实长度为 6 cm',
        initialParams: { startMark: 3, endMark: 6 },
        checkSuccess: ({ startMark, endMark }) => startMark === 3 && endMark === 9,
        liveProgressHint: ({ startMark, endMark }) => `目前起点 ${startMark}、终点 ${endMark}，长度是 ${endMark - startMark} cm（目标 6 cm）～`,
        encouragement: '太准啦！从 3 往后跳 6 格到了刻度 9（9 - 3 = 6 厘米）！',
        plainExplanation: '尺子上的数字只是“路标”，真正的长度是两个路标中间夹着几段 1 厘米的路，用“终点刻度 - 起点刻度”最稳！',
      },
    ],
    pitfalls: [
      {
        id: 'g2-br-pf1',
        tag: '高频陷阱',
        title: '不看左端是不是 0，直接把右端刻度当成物体长度',
        wrongHabit: '铅笔从刻度 2 量到刻度 8，看一眼笔尖指着 8 就填“8 厘米”！',
        rightUnderstanding: '0 到 2 那 2 厘米根本没有铅笔！必须扣掉前面的空段：8 - 2 = 6 厘米。',
        exampleCase: '变形题：一把磨损的尺子只有 2、5、9 三个刻度清楚，能一次直接量出几种长度？（5-2=3cm，9-5=4cm，9-2=7cm，共3种！）',
        demoParams: { startMark: 2, endMark: 9 },
      },
      {
        id: 'g2-br-pf2',
        tag: '易错点',
        title: '不数“格子”去数“刻度竖线”，结果多算 1 厘米',
        wrongHabit: '从刻度 2 到刻度 7，手指点着 2、3、4、5、6、7 数了 6 条线，填“6 厘米”！',
        rightUnderstanding: '2 条竖线之间才夹着 1 厘米（像植树间隔一样）！6 条刻度线中间只有 5 个间隔大格，长 5 厘米。',
        exampleCase: '看画布上绿色的 +1cm 跳跃弧线，数弧线有几拱就绝不会多 1！',
        demoParams: { startMark: 2, endMark: 7 },
      },
    ],
    traps: [
      {
        id: 'g2-br-tr1',
        title: '双重大坑：不看起点 + 数竖线',
        question: '小亮用断尺量橡皮，橡皮左端对齐刻度 3，右端对齐刻度 8。这块橡皮长几厘米？',
        demoParams: { startMark: 3, endMark: 8 },
        options: [
          {
            id: 'A',
            label: '8 厘米',
            isCorrect: false,
            trapTag: '盲读终点刻度陷阱',
            diagnosis: '掉进一号坑啦！橡皮左头对的是 3 不是 0，前面 3 厘米是空气呀！',
          },
          {
            id: 'B',
            label: '6 厘米（因为有 3,4,5,6,7,8 共六个数字）',
            isCorrect: false,
            trapTag: '数刻度点忘数间隔陷阱',
            diagnosis: '掉进二号坑啦！数字是“点”，长度是“格子间隔”，6 个点中间只有 5 个格子（8 - 3 = 5）哦！',
          },
          {
            id: 'C',
            label: '5 厘米',
            isCorrect: true,
            diagnosis: '漂亮避开双重陷阱！终点 8 减去起点 3 等于 5 厘米，快准狠！',
          },
        ],
        shieldTip: '量长度先瞄左端是不是 0；不是 0 就用“终点数字 - 起点数字”！',
      },
    ],
    summaryPoints: [
      '标准量法左端对齐 0 刻度；若没对 0，真实长度 = 终点刻度 - 起点刻度。',
      '1 厘米指的是两个相邻数字之间的“一大格区间”，千万别数刻度竖线的根数。',
    ],
    CanvasComponent: BrokenRulerCanvas,
  },

  {
    id: 'g2-angles-shapes',
    gradeId: 'G2',
    subject: '小学数学',
    grade: '二年级',
    chapter: '上册 · 角的初步认识',
    title: '角的大小之谜 · 放大镜防骗实验室',
    subtitle: '把角的两条边拉长、或者拿 3 倍放大镜照着看，角会变大吗？动手拉拉看！',
    params: [
      { key: 'deg', symbol: '∠', label: '两边张开度数 (°)', description: '像剪刀张开嘴巴的大小', min: 15, max: 140, step: 5, defaultValue: 30, color: '#e11d48' },
      { key: 'armLen', symbol: 'L', label: '两条边的长短倍数', description: '把角的两条边画得更长或更短', min: 0.8, max: 2.2, step: 0.2, defaultValue: 1.0, color: '#0284c7' },
      { key: 'zoom', symbol: '镜', label: '放大镜倍数', description: '用放大镜观察这个角', min: 1.0, max: 2.5, step: 0.5, defaultValue: 1.0, color: '#059669' },
    ],
    presets: [
      { id: 'ang-mag', label: '2.5倍放大镜看30°角', emoji: '🔍', values: { deg: 30, armLen: 1.2, zoom: 2.5 }, note: '看！线条变粗了、圆弧变大了，但两条边张开的夹角依然是死死的 30°，一度都没变！' },
      { id: 'ang-right', label: '标准 90° 直角', emoji: '📐', values: { deg: 90, armLen: 1.4, zoom: 1.0 }, note: '等于 90° 是直角，比 90° 小是锐角，比 90° 大是钝角！' },
    ],
    quests: [
      {
        id: 'g2-ag-q1',
        level: 1,
        title: '亲手验证“放大镜能不能放大角”',
        story: '保持张开度数 30°，把「两条边长短」拉到最长 2.2，再把「放大镜倍数」开到最大 2.5 倍！',
        goalHint: '令度数=30°，边长=2.2，放大镜=2.5，观察画布上的角度读数',
        initialParams: { deg: 30, armLen: 1.0, zoom: 1.0 },
        checkSuccess: ({ deg, armLen, zoom }) => deg === 30 && armLen >= 2.1 && zoom >= 2.4,
        liveProgressHint: () => '保持红色度数 30° 不动，把下面蓝色边长和绿色放大镜两个滑块都拉到最右边！',
        encouragement: '亲眼验证成功！不管边画多长、放大镜照多大，30° 永远还是 30°！',
        plainExplanation: '角的大小只看两条边“张开嘴巴的幅度”，就像剪刀手柄再长，刀口没张开角度就不会变；放大镜把边同比例放大，张开方向丝毫没变！',
      },
    ],
    pitfalls: [
      {
        id: 'g2-ag-pf1',
        tag: '高频陷阱',
        title: '误以为“黑板上的直角比三角尺上的直角大”或“放大镜能放大度数”',
        wrongHabit: '判断题：“用 5 倍放大镜看一个 20° 的角，看到的角是 100°”——很多孩子打 √！',
        rightUnderstanding: '所有的直角都是 90°，黑板大只是边画得长；5 倍放大镜下看到的依然是 20° 的角！',
        exampleCase: '实例：大钟表 3 点整时针分针夹角（90°）与小手表 3 点整夹角（90°）是一样大的。',
        demoParams: { deg: 90, armLen: 2.0, zoom: 2.0 },
      },
    ],
    traps: [
      {
        id: 'g2-ag-tr1',
        title: '十倍放大镜必考陷阱',
        question: '奇奇拿一个 10 倍的放大镜去看纸上画的一个 15° 的锐角，他在放大镜里看到的角是多少度？',
        demoParams: { deg: 15, armLen: 1.0, zoom: 2.5 },
        options: [
          {
            id: 'A',
            label: '150° 的钝角',
            isCorrect: false,
            trapTag: '度数随放大镜倍增陷阱',
            diagnosis: '哈哈，掉进二年级最著名的“放大镜陷阱”啦！如果 15° 放大成 150°，原本尖尖的锐角岂不是在镜子里劈叉变成钝角了？生活中用放大镜看书本直角，书角还是方的直角呀！',
          },
          {
            id: 'B',
            label: '仍然是 15° 的锐角',
            isCorrect: true,
            diagnosis: '防骗大师！放大镜只能把线条变粗变长，两条边张开的角度永远是 15°！',
          },
          {
            id: 'C',
            label: '比15°大一些的锐角（边变长了角就变大）',
            isCorrect: false,
            trapTag: '边越长角越大错觉陷阱',
            diagnosis: '把边的长短当成角的大小啦！放大镜让两条边看起来更长更粗，但两条边张开的口子一点没变。在左侧画布把角的边拉长试试，度数还是15°！',
          },
        ],
        shieldTip: '角的大小只看“张口大小”，与边的长短无关，放大镜也变不了度数！',
      },
    ],
    summaryPoints: [
      '一个角有 1 个顶点和 2 条直直的边。',
      '角的大小只和两边张开的大小有关，和边的长短、放大镜倍数完全无关。',
      '所有的直角都一样大（90°）：锐角 < 直角 < 钝角。',
    ],
    CanvasComponent: AngleMagnifierCanvas,
  },
];
