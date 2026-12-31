import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createJuniorGeometryCanvas = (...args: Parameters<typeof import('../../engines/JuniorGeometryCanvas').createJuniorGeometryCanvas>) =>
  lazyCanvas(() => import('../../engines/JuniorGeometryCanvas').then((m) => m.createJuniorGeometryCanvas(...args)));
const createJuniorAlgebraCanvas = (...args: Parameters<typeof import('../../engines/JuniorAlgebraCoordCanvas').createJuniorAlgebraCanvas>) =>
  lazyCanvas(() => import('../../engines/JuniorAlgebraCoordCanvas').then((m) => m.createJuniorAlgebraCanvas(...args)));

const SsaPendulumCanvas = createJuniorGeometryCanvas('ssa-pendulum');
const DrinkHorseCanvas = createJuniorGeometryCanvas('general-drink-horse');
const CompleteSquareCanvas = createJuniorAlgebraCanvas('complete-square-area');
const PythagorasCanvas = createJuniorGeometryCanvas('pythagoras-quad');
const PrimaryFunctionCanvas = createJuniorAlgebraCanvas('primary-function');

export const GRADE_8_MODULES: TopicModule[] = [
  {
    id: 'g8-congruent-ssa',
    gradeId: 'G8',
    subject: '初中数学',
    grade: '八年级',
    chapter: '上册 · 全等三角形判定',
    title: '全等三角形判定 · SSA 钟摆致命反例台',
    subtitle: '为什么 SAS 能证全等，SSA（边边角）却绝对不行？拨一下圆弧钟摆，亲眼见证一锐一钝两个解！',
    params: [
      { key: 'swing', symbol: '摆', label: '对边 BC 钟摆位置切换', description: '0 = 右侧锐角 △ABC₁ ｜ 1 = 左侧钝角 △ABC₂', min: 0, max: 1, step: 1, defaultValue: 0, color: '#e11d48' },
    ],
    presets: [
      { id: 'ssa-acute', label: '形态① 锐角三角形', emoji: '📐', values: { swing: 0 }, note: '∠A=35°, AB=6, 对边 BC=4.2，落在右侧交点 C₁ 时是一个大锐角三角形！' },
      { id: 'ssa-obtuse', label: '形态② 钝角三角形（反例！）', emoji: '💥', values: { swing: 1 }, note: 'AB 没动、∠A 还是 35°、BC 半径还是 4.2，摆到左侧交点 C₂ 却变成了一个瘦小的钝角三角形！' },
    ],
    quests: [
      {
        id: 'g8-ssa-q1',
        level: 1,
        title: '亲手摆出 SSA 的反例形态',
        story: '很多同学做证明题时看到“两边和一角分别相等”就直接写全等！快把钟摆切换到形态②，揪出 SSA 不全等的铁证！',
        goalHint: '将「对边 BC 钟摆位置切换」拉到 1，对比虚线原三角形与当前红三角形',
        initialParams: { swing: 0 },
        checkSuccess: ({ swing }) => swing === 1,
        liveProgressHint: () => '把红色滑块拉到 1 即可观察反例！',
        encouragement: '铁证如山！除非那个角是 90° 直角（此时圆弧只切于或交于唯一对称点，即 HL 定理），否则 SSA 绝对不能判全等！',
        plainExplanation: 'SAS 之所以稳如泰山，是因为角夹在两条已知边中间，把两条边的张口死死焊住了，第三边只有唯一连法；而 SSA 的角不在中间，对边就像钟摆一样能左右晃出两个位置！',
      },
    ],
    pitfalls: [
      {
        id: 'g8-ssa-pf1',
        tag: '高频陷阱',
        title: '写全等符号“△ABC ≌ △DEF”时，没按对应顶点顺序排字母！',
        wrongHabit: '明明点 A 对应点 E，写结论时随手按字母表顺写成 △ABC ≌ △DEF！',
        rightUnderstanding: '数学规定用“≌”连接时，对应顶点的字母位置必须严格一一对齐！如果题目写了“△ABC ≌ △DEF”，就默认锁死 AB=DE, ∠A=∠D；但如果题目写的是汉字“△ABC 与 △DEF 全等”（没用≌符号），对应关系不确定，必须分类讨论！',
        exampleCase: '审题神细节：用“≌”符号对应唯一；用汉字“全等”要分类讨论多解！',
      },
    ],
    traps: [
      {
        id: 'g8-ssa-tr1',
        title: 'SAS 夹角 vs SSA 对角伪装陷阱',
        question: '在 △ABC 和 △DEF 中，已知 AB = DE，BC = EF，再补充下面哪一个条件【不能】保证这两个三角形一定全等？',
        demoParams: { swing: 1 },
        options: [
          {
            id: 'A',
            label: '∠B = ∠E',
            isCorrect: false,
            trapTag: '误判合法SAS',
            diagnosis: '画个小草图：AB 和 BC 交于点 B，所以 ∠B 正好是这两条边的【夹角】（SAS），是完全可以证明全等的哦！',
          },
          {
            id: 'B',
            label: 'AC = DF',
            isCorrect: false,
            trapTag: '误判合法SSS',
            diagnosis: '三边分别相等（SSS）是全等最硬核的判定定理，一定全等！',
          },
          {
            id: 'C',
            label: '∠A = ∠D',
            isCorrect: true,
            diagnosis: '一眼揪出伪装者！已知边是 AB 和 BC（夹角是 ∠B），给 ∠A = ∠D 就变成了“边边角（SSA）”，正如左侧画布钟摆所示，不能证全等！',
          },
        ],
        shieldTip: '已知两边找全等：要么找第三边(SSS)，要么找【夹角】(SAS)，千万别找对角(SSA)！',
      },
    ],
    summaryPoints: [
      '全等三角形五大合法通行证：SSS、SAS（必须是夹角）、ASA、AAS、HL（仅限直角三角形斜边与一直角边）。',
      '两大禁区：SSA（边边角）和 AAA（角角角，只相似不全等）绝不能判定全等。',
      '注意符号“≌”隐含字母位置一一对应，汉字“全等”无顺序约束需分类讨论。',
    ],
    CanvasComponent: SsaPendulumCanvas,
  },

  {
    id: 'g8-shortest-path',
    gradeId: 'G8',
    subject: '初中数学',
    grade: '八年级',
    chapter: '上册 · 轴对称与最短路径',
    title: '将军饮马模型 · 河岸镜像折线拉直台',
    subtitle: '八年级压轴常客 PA+PB 最短路径怎么找？把马棚对称翻到河对岸，折线拉成直线瞬间破局！',
    params: [
      { key: 'mirror', symbol: '镜', label: '河岸镜像对称翻转', description: '把定点 B 沿河岸对称翻折到对岸 B\'', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#d97706' },
      { key: 'px', symbol: 'P', label: '河岸饮马点 P 横坐标', description: '沿河岸左右拖动点 P 寻找最短总路程', min: 0.5, max: 5.5, step: 0.1, defaultValue: 1.5, color: '#e11d48' },
    ],
    presets: [
      { id: 'dh-solve', label: '镜像翻折 + 对准 P=3.4 拉直', emoji: '🐎', values: { mirror: 1, px: 3.4 }, note: '因为河岸垂直平分 BB\'，所以 PB = PB\'；当 A-P-B\' 三点共线（x=3.4）时，两点之间线段最短，PA+PB 达到全局最小值 6.40！' },
    ],
    quests: [
      {
        id: 'g8-dh-q1',
        level: 1,
        title: '帮将军找到河边最短饮马点',
        story: '将军从营地 A(1,3) 出发去河边饮马点 P，再回马棚 B(5,2)。请先开启河岸镜像翻转，再把点 P 移到能让折线拉成笔直绿线的位置！',
        goalHint: '将镜像滑块拉满到 1.0，并拖动点 P 到直线 AB\' 与河岸的交点附近（3.3 ~ 3.5）',
        initialParams: { mirror: 0, px: 1.5 },
        checkSuccess: ({ mirror, px }) => mirror >= 0.95 && Math.abs(px - 3.4) <= 0.15,
        liveProgressHint: ({ mirror }) =>
          mirror < 0.95
            ? '第一步：先把橙色「河岸镜像对称翻转」滑块拉到 1.0，造出对称点 B\'！'
            : '第二步：看着绿色虚线 AB\' 与河岸的交点，把红点 P 拖过去对准它！',
        encouragement: '三点共线亮起绿光！“化同侧为异侧，化折线为直线”——初中几何最美转化思想到手！',
        plainExplanation: '做一切将军饮马变式（在三角形、菱形、正方形、抛物线对称轴上找动点 P 使 PA+PB 最小）永远记住铁口诀：【做定点的对称点，绝不做动点的对称点】！',
      },
    ],
    pitfalls: [
      {
        id: 'g8-dh-pf1',
        tag: '高频陷阱',
        title: '等腰三角形已知一个角求底角，没说它是顶角还是底角，漏了分类讨论或踩了钝角不能当底角的坑！',
        wrongHabit: '① “等腰三角形一角为 70°，求底角”只答 70°（漏了 70° 当顶角时底角为 55°）；② “一角为 100°，求底角”居然答 100° 或 40°！',
        rightUnderstanding: '锐角（如70°）既可当顶角也可当底角（有两解）；但直角或钝角（≥90°，如100°）在三角形里最多只能有 1 个，所以 100° 只能当顶角，底角唯一只能是 (180°-100°)÷2 = 40°！',
        exampleCase: '秒判口诀：给锐角常有双解（本身等边60°除外），给直角/钝角必为顶角只有单解！',
      },
    ],
    traps: [
      {
        id: 'g8-dh-tr1',
        title: '等腰三角形 110° 假双解陷阱',
        question: '已知等腰三角形的一个内角为 110°，则这个等腰三角形的底角是多少度？',
        options: [
          {
            id: 'A',
            label: '110° 或 35°',
            isCorrect: false,
            trapTag: '钝角误当底角超180°陷阱',
            diagnosis: '掉进分类讨论用力过猛陷阱啦！如果底角是 110°，两个底角加起来就已经 220° 超过内角和 180° 了！钝角永远只能当唯一的顶角！',
          },
          {
            id: 'B',
            label: '只能是 35°',
            isCorrect: true,
            diagnosis: '头脑极其清醒！110° 必为顶角，底角 = (180° - 110°) ÷ 2 = 35° 唯一正解！',
          },
          {
            id: 'C',
            label: '只能是 70°',
            isCorrect: false,
            trapTag: '算出两底角之和忘除以2陷阱',
            diagnosis: '已经成功避开110°当底角的大坑，却在最后一步忘除以2啦！180°-110°=70°是【两个相等底角的总和】，每个底角只有70°÷2=35°！',
          },
        ],
        shieldTip: '等腰给角看大小：小于 90° 分顶底两类算，大于等于 90° 锁死当顶角！',
      },
    ],
    summaryPoints: [
      '将军饮马核心八字诀：“对称定点，连线拉直”（利用垂直平分线性质转化相等线段 + 两点之间线段最短）。',
      '等腰三角形“三线合一”只适用于【顶角平分线、底边上的中线、底边上的高】，腰上的高不合二为一。',
      '等腰三角形求角、求边长务必检验“内角和 180°”与“三边关系”。',
    ],
    CanvasComponent: DrinkHorseCanvas,
  },

  {
    id: 'g8-algebra-square',
    gradeId: 'G8',
    subject: '初中数学',
    grade: '八年级',
    chapter: '上册 · 乘法公式、因式分解与分式',
    title: '完全平方拼图与分式“除零增根”警报',
    subtitle: '为什么 (a+b)² 绝不等于 a²+b²？拉开正方形四块拼图，看清那两块怎么也绕不过去的橙色 2ab！',
    params: [
      { key: 'a', symbol: 'a', label: '边长第一段 a', description: '左上蓝色正方形的边长', min: 2, max: 5, step: 1, defaultValue: 4, color: '#0284c7' },
      { key: 'b', symbol: 'b', label: '边长第二段 b', description: '右下绿色小正方形的边长', min: 1, max: 4, step: 1, defaultValue: 2, color: '#059669' },
      { key: 'split', symbol: '拆', label: '拆开四块面积拼图', description: '向右拉把 (a+b)² 拆成 4 块独立图形观察', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#d97706' },
    ],
    presets: [
      { id: 'cs-split', label: '拆开看清 4 块组成', emoji: '🟧', values: { a: 4, b: 2, split: 1 }, note: '(4+2)² = 36，而 4² + 2² 只有 16+4=20，差的 16 正是右上和左下两块 4×2=8 的橙色长方形！' },
    ],
    quests: [
      {
        id: 'g8-cs-q1',
        level: 1,
        title: '拆解边长为 (3 + 2) 的完全平方拼图',
        story: '设置 a=3, b=2，并将拆开滑块拉满到 1.0，数一数两块橙色长方形合起来面积是多少！',
        goalHint: '令 a=3, b=2，且拆开滑块 split=1.0',
        initialParams: { a: 4, b: 1, split: 0 },
        checkSuccess: ({ a, b, split }) => a === 3 && b === 2 && split >= 0.95,
        liveProgressHint: () => '把 a 调为 3，b 调为 2，再把橙色拆开滑块推到 1.0！',
        encouragement: '3²(9) + 2×3×2(12) + 2²(4) = 25 = 5²！视觉记忆锁死中间项 2ab！',
        plainExplanation: '首平方，尾平方，积的 2 倍放中央！以后逆用它配完全平方式 x² + kx + 9 时，注意中间可能是加 2ab 也可能是减 2ab，所以 k = ±6 有正负两解哦！',
      },
    ],
    pitfalls: [
      {
        id: 'g8-cs-pf1',
        tag: '高频陷阱',
        title: '分式的值为 0，只算“分子 = 0”，忘了把“令分母 = 0”的那个禁忌根踢出去！',
        wrongHabit: '“若分式 (x² - 9)/(x - 3) 的值为 0，求 x”，算出 x²=9 得 x = ±3 全写上！',
        rightUnderstanding: '当 x = 3 时，分母 x - 3 = 0，0 不能做除数（分式直接无意义爆炸）！必须踢掉 x=3，唯一答案是 x = -3！',
        exampleCase: '同样地：解分式方程去分母算完后，【必须检验】分母是否为0，若分母为0则是增根，原方程无解！',
      },
      {
        id: 'g8-cs-pf2',
        tag: '易错点',
        title: '已知 x² + mx + 16 是完全平方式，求 m 时漏掉负号解！',
        wrongHabit: '只想到 (x + 4)² = x² + 8x + 16，填 m = 8！',
        rightUnderstanding: '别忘了还有 (x - 4)² = x² - 8x + 16 也是完全平方式！所以中间一次项系数 m = ±8！',
        exampleCase: '求首尾项系数只能是正数，求中间项系数永远有 ± 两解！',
      },
    ],
    traps: [
      {
        id: 'g8-cs-tr1',
        title: '分式值为零“分母爆炸”必考陷阱',
        question: '若分式 (x² - 4) / (x + 2) 的值等于 0，则 x 的值为？',
        options: [
          {
            id: 'A',
            label: 'x = 2 或 x = -2',
            isCorrect: false,
            trapTag: '忘记剔除令分母为0的禁忌值陷阱',
            diagnosis: '八年级期末逢考必出的第一大坑！把 x = -2 代进分母看看：-2 + 2 = 0，分母为 0 分式根本无意义！',
          },
          {
            id: 'B',
            label: 'x = 2',
            isCorrect: true,
            diagnosis: '满分警觉！分子 x²-4=0 解出 ±2，再用分母 x+2≠0 果断封杀 -2，只留 x = 2！',
          },
          {
            id: 'C',
            label: 'x = -2',
            isCorrect: false,
            trapTag: '只盯分母方程反把增根当答案陷阱',
            diagnosis: '刚好留反啦！x=-2会让分母x+2=(-2)+2=0，除数为0分式直接无意义！必须保留让分子x²-4=0且分母不为0的x=2！',
          },
        ],
        shieldTip: '分式值为零双保险：分子等于 0，且分母绝不等于 0！',
      },
      {
        id: 'g8-cs-tr2',
        title: '完全平方式中间项漏负解陷阱',
        question: '若二次三项式 x² + kx + 25 是一个完全平方式，则常数 k 的值是？',
        options: [
          {
            id: 'A',
            label: '10',
            isCorrect: false,
            trapTag: '漏掉和平方与差平方双形态陷阱',
            diagnosis: '漏掉一半分数啦！(x + 5)² 展开中间是 +10x，那 (x - 5)² 展开中间是 -10x，它也是正宗的完全平方式呀！',
          },
          {
            id: 'B',
            label: '±10（10 或 -10）',
            isCorrect: true,
            diagnosis: '滴水不漏！(x ± 5)² = x² ± 10x + 25，中间项含参永远记得正负双解！',
          },
          {
            id: 'C',
            label: '±5（5 或 -5）',
            isCorrect: false,
            trapTag: '漏乘完全平方2ab中的2倍系数陷阱',
            diagnosis: '正负双解意识很棒，但漏掉了完全平方公式里的“2倍”！25=5²，展开(x±5)²=x²±2·x·5+25=x²±10x+25，去左侧面积拼图数一数，旁边有两块ab长方形，k是±10！',
          },
        ],
        shieldTip: '完全平方式中间项求参，正负号“±”成双配对！',
      },
    ],
    summaryPoints: [
      '平方差公式：(a+b)(a-b) = a² - b²；完全平方公式：(a±b)² = a² ± 2ab + b²（切忌漏掉 2ab）。',
      '因式分解四步口诀：一提（公因式）、二套（公式）、三十字、四检查（必须分解到不能再分解为止）。',
      '分式值为0需“分子=0且分母≠0”；分式方程解完必须验根防增根。',
    ],
    CanvasComponent: CompleteSquareCanvas,
  },

  {
    id: 'g8-pythagoras-quad',
    gradeId: 'G8',
    subject: '初中数学',
    grade: '八年级',
    chapter: '下册 · 勾股定理与特殊四边形',
    title: '勾股定理正方形面积与分类讨论台',
    subtitle: '“直角三角形两边 3 和 4，第三边一定是 5 吗？”看外接正方形面积守恒，破除惯性口诀陷阱',
    params: [
      { key: 'a', symbol: 'a', label: '第一条直角边 a', description: '下方蓝色正方形边长', min: 2, max: 6, step: 1, defaultValue: 3, color: '#0284c7' },
      { key: 'b', symbol: 'b', label: '第二条直角边 b', description: '左侧绿色正方形边长', min: 2, max: 6, step: 1, defaultValue: 4, color: '#059669' },
    ],
    presets: [
      { id: 'py-345', label: '勾三股四弦五 (3,4,5)', emoji: '📐', values: { a: 3, b: 4 }, note: '当 3 和 4 都是直角边时：3²(9) + 4²(16) = 25 = 5²，斜边 c = 5！' },
      { id: 'py-5-12', label: '5² + 3² = 34 示例', emoji: '🟦', values: { a: 5, b: 3 }, note: '两直角边外接正方形面积之和（25 + 9 = 34），永远等于斜边外接大正方形的面积！' },
    ],
    quests: [
      {
        id: 'g8-py-q1',
        level: 1,
        title: '拼出斜边面积恰好为 52 的直角三角形',
        story: '请调节两条直角边 a 和 b（均为整数），使右侧红色斜边大正方形的面积 c² 刚好等于 52！',
        goalHint: '调节整数直角边 a, b 使 a² + b² = 52（提示：16 + 36 = 52）',
        initialParams: { a: 3, b: 4 },
        checkSuccess: ({ a, b }) => a * a + b * b === 52,
        liveProgressHint: ({ a, b }) => `当前 a² + b² = ${a * a + b * b}（目标是 52，试试 4 和 6）～`,
        encouragement: '4² + 6² = 16 + 36 = 52！斜边上的正方形面积直接由两个直角边正方形相加得出，有时根本不用开根号算边长！',
        plainExplanation: '中考常考勾股树面积题：不管向外长出多少层直角三角形和正方形，每一层小正方形的面积总和，都等于最底下那一个主斜边大正方形的面积！',
      },
    ],
    pitfalls: [
      {
        id: 'g8-py-pf1',
        tag: '高频陷阱',
        title: '题目只说“直角三角形两边长为 3 和 4”，没说谁是斜边，90% 同学受“勾三股四弦五”催眠只填 5！',
        wrongHabit: '一看到 3 和 4 大脑自动播放“5”，完全没想到 4 也可以当斜边！',
        rightUnderstanding: '① 若 3 和 4 都是直角边，斜边 = √(3²+4²) = 5；② 若较长的 4 本身就是斜边，则另一直角边 = √(4²-3²) = √7！',
        exampleCase: '无图几何题只要没指名谁是斜边、谁是直角，一律分两类讨论！',
      },
      {
        id: 'g8-py-pf2',
        tag: '易混淆',
        title: '特殊四边形判定缺前提：误以为“对角线互相垂直的四边形是菱形”或“对角线相等的四边形是矩形”',
        wrongHabit: '背熟了“对角线垂直是菱形”，忽略了必须建立在【平行四边形】的基础上！',
        rightUnderstanding: '天上的风筝（筝形）两条支架对角线也互相垂直，但它不是菱形！等腰梯形两条对角线也相等，但它不是矩形！必须写“对角线互相垂直的【平行四边形】是菱形”（或对角线互相垂直【且平分】的四边形）！',
        exampleCase: '唯一特例：顺次连接任意四边形各边中点所得的“中点四边形”必是平行四边形（原对角线相等则中点四边形为菱形，原对角线垂直则中点四边形为矩形）！',
      },
    ],
    traps: [
      {
        id: 'g8-py-tr1',
        title: '“勾三股四”肌肉记忆催眠陷阱',
        question: '已知一个直角三角形的两条边长分别为 3 和 4，则第三条边的长为？',
        options: [
          {
            id: 'A',
            label: '5',
            isCorrect: false,
            trapTag: '默认较长已知边不是斜边陷阱',
            diagnosis: '被“勾3股4弦5”催眠啦！题目只说“两条边为3和4”，没说“两条直角边为3和4”！如果 4 是斜边呢？那第三边就是 √(16 - 9) = √7 呀！',
          },
          {
            id: 'B',
            label: '5 或 √7',
            isCorrect: true,
            diagnosis: '顶级反催眠大师！4 当直角边得 5，4 当斜边得 √7，双解一分不丢！',
          },
          {
            id: 'C',
            label: '5 或 7',
            isCorrect: false,
            trapTag: '算出平方差7后忘记开算术平方根陷阱',
            diagnosis: '已经机智地想到了4当斜边第二种情况，但最后忘戴根号啦！4²-3²=16-9=7是第三边【正方形的面积c²】，边长本身还得开根号，是√7而不是7（3、4、7连三角形都拼不拢哦）！',
          },
        ],
        shieldTip: '勾股求边没指明斜边：较长数“既当直角边算一次，又当斜边算一次”！',
      },
      {
        id: 'g8-py-tr2',
        title: '风筝伪装菱形概念陷阱',
        question: '判断真假：“对角线互相垂直的四边形一定是菱形。”',
        options: [
          {
            id: 'A',
            label: '真命题（对角线垂直就是菱形判定定理）',
            isCorrect: false,
            trapTag: '丢失“平行四边形/互相平分”前提陷阱',
            diagnosis: '想想咱们放的传统菱形风筝（上面短下面长）：横竖两根竹篾互相垂直，但它上下不对称不平行，根本不是菱形！必须对角线互相垂直【且平分】才是菱形！',
          },
          {
            id: 'B',
            label: '假命题（还需满足是平行四边形或对角线互相平分）',
            isCorrect: true,
            diagnosis: '概念严密！从一般四边形一步升菱形，对角线必须同时满足“互相平分 + 互相垂直”！',
          },
          {
            id: 'C',
            label: '假命题（对角线互相垂直的四边形一定是正方形）',
            isCorrect: false,
            trapTag: '把正方形更苛刻条件误套一般四边形陷阱',
            diagnosis: '正方形比菱形的要求还要苛刻（对角线必须互相平分、互相垂直且长度相等）！传统风筝的两根竹篾也互相垂直，它既不是菱形更不是正方形！',
          },
        ],
        shieldTip: '特殊四边形看起点：起点是“四边形”还是“平行四边形”，差两个字天地之别！',
      },
    ],
    summaryPoints: [
      '熟记常用勾股数组：(3,4,5)、(5,12,13)、(6,8,10)、(7,24,25)、(8,15,17)。',
      '勾股无图求第三边必分“已知长边为直角边”与“已知长边为斜边”两类讨论。',
      '平行四边形 → 加“一角直角/对角线相等”变矩形；加“邻边相等/对角线垂直”变菱形；两者兼具变正方形。',
    ],
    CanvasComponent: PythagorasCanvas,
  },

  {
    id: 'g8-primary-function',
    gradeId: 'G8',
    subject: '初中数学',
    grade: '八年级',
    chapter: '下册 · 一次函数图像与性质',
    title: '一次函数 y = kx + b · 象限与零点导航仪',
    subtitle: 'k 和 b 的正负怎么决定直线穿过哪几个象限？拨动斜率截距，一眼打通函数、方程与不等式',
    params: [
      { key: 'k', symbol: 'k', label: '斜率 k（升降与陡峭度）', description: 'k>0 从左向右上升，k<0 从左向右下降', min: -2.5, max: 2.5, step: 0.5, defaultValue: 1.5, color: '#0284c7' },
      { key: 'b', symbol: 'b', label: 'y轴截距 b（上下平移）', description: '直线与 y 轴交点的纵坐标 (0, b)', min: -3, max: 3, step: 0.5, defaultValue: 2, color: '#059669' },
    ],
    presets: [
      { id: 'pf-124', label: 'k<0, b>0 过一二四象限', emoji: '📉', values: { k: -1, b: 2 }, note: 'k=-1 右下坡，b=+2 交 y 轴正半轴，直线稳稳穿过第一、二、四象限（不经过第三象限）！' },
      { id: 'pf-origin', label: 'k<0, b=0 过原点二四象限', emoji: '🎯', values: { k: -1, b: 0 }, note: '最易漏临界情况：当 b=0 过原点时，只经过第二、四象限，它【同样不经过第三象限】！' },
    ],
    quests: [
      {
        id: 'g8-pf-q1',
        level: 1,
        title: '调出一条经过“一、三、四”象限且零点为 (2, 0) 的直线',
        story: '请调节斜率 k 和截距 b，让直线从左下往右上爬（穿过一、三、四象限），并且与 x 轴刚好交在 (2, 0)！',
        goalHint: '令 k > 0, b < 0，且 -b/k = 2（例如 k=1, b=-2 或 k=1.5, b=-3）',
        initialParams: { k: -1, b: 2 },
        checkSuccess: ({ k, b }) => k > 0.1 && b < -0.1 && Math.abs(-b / k - 2) < 0.08,
        liveProgressHint: ({ k, b }) =>
          k <= 0
            ? '过一、三象限需要直线向右上方爬坡，先把 k 调为正数！'
            : `目前与 x 轴交在 (${(-b / k).toFixed(1)}, 0)，微调 b（负数）让它对准 (2, 0)！`,
        encouragement: '数形结合达人！当直线 y = x - 2 过 (2, 0) 时，方程 x - 2 = 0 的解就是 x = 2，不等式 x - 2 > 0 的解集就是 x > 2！',
        plainExplanation: '记象限根本不用背 4 套表格！脑子里两秒钟画个十字：① 先看 k 定手势（k>0 右手斜向上 /，k<0 斜向下 \\）；② 再看 b 把这根棍子往 y 轴上方（b>0）或下方（b<0）一摆，穿过哪几个象限一目了然！',
      },
    ],
    pitfalls: [
      {
        id: 'g8-pf-pf1',
        tag: '高频陷阱',
        title: '“一次函数 y = kx + b 的图像不经过第三象限”，求 b 的范围只写 b > 0，漏掉了 b = 0！',
        wrongHabit: '一想“不经过第三象限”那就是过一、二、四象限，所以 k < 0, b > 0！',
        rightUnderstanding: '当 k < 0 且 b = 0 时（正比例函数 y = kx 也是特殊的一次函数！），直线穿过原点只经过第二、四象限，它【也没有经过第三象限】！所以正确范围是 k < 0 且 b ≥ 0！',
        exampleCase: '点击投射看画布里 k=-1, b=0 的样子：原点不属于任何象限，第三象限干干净净没有线！',
        demoParams: { k: -1, b: 0 },
        demoNote: '看！b = 0 过原点时只过二、四象限，同样不经过第三象限，千万别漏掉 b = 0！',
      },
    ],
    traps: [
      {
        id: 'g8-pf-tr1',
        title: '“不经过第三象限”漏 b=0 必考陷阱',
        question: '已知一次函数 y = -2x + m 的图像【不经过第三象限】，则常数 m 的取值范围是？',
        demoParams: { k: -2, b: 0 },
        options: [
          {
            id: 'A',
            label: 'm > 0',
            isCorrect: false,
            trapTag: '遗漏过原点特殊一次函数陷阱',
            diagnosis: '八年级一次函数压轴选择头号刺客！当 m = 0 时，y = -2x 是一次函数吗？是的！它过第三象限吗？它只过二、四象限和原点（原点不属于第三象限），完全符合“不经过第三象限”！',
          },
          {
            id: 'B',
            label: 'm ≥ 0',
            isCorrect: true,
            diagnosis: '无懈可击！m > 0 过一二四象限，m = 0 过二四象限，两者都不经过第三象限，所以 m ≥ 0！',
          },
          {
            id: 'C',
            label: 'm ≤ 0',
            isCorrect: false,
            trapTag: '截距正负与上下平移方向记反陷阱',
            diagnosis: '平移方向反啦！去左侧画布把截距b拉成负数（如-2）看一眼：直线往下移，直接斜穿二、三、四象限，正好闯进第三象限！只有m≥0才不会经过第三象限！',
          },
        ],
        shieldTip: '题目说“经过一二四象限”则 b>0；若说“不经过第三象限”必须带上过原点 b≥0！',
      },
    ],
    summaryPoints: [
      '一次函数 y = kx + b 必须满足 k ≠ 0；当 b = 0 时是正比例函数（正比例函数属于特殊的一次函数）。',
      '增减性只看 k：k > 0 时 y 随 x 增大而增大；k < 0 时 y 随 x 增大而减小。',
      '“不经过某象限”问题，务必检验过原点（b = 0）是否也符合条件！',
    ],
    CanvasComponent: PrimaryFunctionCanvas,
  },
];
