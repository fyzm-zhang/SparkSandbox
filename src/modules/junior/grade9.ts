import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createJuniorAlgebraCanvas = (...args: Parameters<typeof import('../../engines/JuniorAlgebraCoordCanvas').createJuniorAlgebraCanvas>) =>
  lazyCanvas(() => import('../../engines/JuniorAlgebraCoordCanvas').then((m) => m.createJuniorAlgebraCanvas(...args)));
const createJuniorGeometryCanvas = (...args: Parameters<typeof import('../../engines/JuniorGeometryCanvas').createJuniorGeometryCanvas>) =>
  lazyCanvas(() => import('../../engines/JuniorGeometryCanvas').then((m) => m.createJuniorGeometryCanvas(...args)));
import { quadraticFountainModule } from '../quadratic-fountain';

const DiscriminantCanvas = createJuniorAlgebraCanvas('discriminant-roots');
const CircleInscribedCanvas = createJuniorGeometryCanvas('circle-inscribed');
const InverseKAreaCanvas = createJuniorAlgebraCanvas('inverse-k-area');
const ProbabilityTreeCanvas = createJuniorGeometryCanvas('probability-bag-tree');

export const GRADE_9_MODULES: TopicModule[] = [
  {
    id: 'g9-quadratic-eq',
    gradeId: 'G9',
    subject: '初中数学',
    grade: '九年级',
    chapter: '上册 · 一元二次方程判别式与韦达定理',
    title: '根的判别式 Δ 与韦达定理 · 零点升降台',
    subtitle: '为什么用了韦达定理 x₁+x₂=-b/a 还会整题零分？上下拖动抛物线看 Δ<0 悬空无根的真相！',
    params: [
      { key: 'c', symbol: 'c', label: '常数项 c（控制上下升降）', description: '方程 x² - 4x + c = 0 中 Δ = 16 - 4c', min: -1, max: 5, step: 0.5, defaultValue: 3, color: '#0284c7' },
    ],
    presets: [
      { id: 'qe-two', label: 'c=3 (Δ=4>0 两实根1和3)', emoji: '✌️', values: { c: 3 }, note: '抛物线穿过 x 轴两点 x₁=1, x₂=3，此时两根之和 1+3=4，两根之积 1×3=3！' },
      { id: 'qe-one', label: 'c=4 (Δ=0 相切两等根2)', emoji: '🎯', values: { c: 4 }, note: '顶点刚好切在 x 轴 (2, 0) 上，Δ = 0，有两个相等的实数根 x₁ = x₂ = 2！' },
      { id: 'qe-none', label: 'c=5 (Δ=-4<0 悬空无实根!)', emoji: '🎈', values: { c: 5 }, note: '高能预警：c=5 时抛物线整条悬在 x 轴上方，连实数根都不存在，此时硬套 x₁x₂=5 纯属空中楼阁！' },
    ],
    quests: [
      {
        id: 'g9-qe-q1',
        level: 1,
        title: '找到“有两个相等实数根”的相切临界点',
        story: '对于方程 x² - 4x + c = 0，请调节常数项 c，让抛物线顶点不多不少刚好落到 x 轴上（Δ = 0）！',
        goalHint: '调节 c 使判别式 Δ = 16 - 4c 等于 0',
        initialParams: { c: 1 },
        checkSuccess: ({ c }) => Math.abs(c - 4) < 0.05,
        liveProgressHint: ({ c }) => `当前 c = ${c}，Δ = ${16 - 4 * c}（向 c = 4 靠近看看顶点怎么接触 x 轴）～`,
        encouragement: '精准相切！c = 4 是有实根与无实根的生死分界线：只有 c ≤ 4（Δ ≥ 0）方程才有实数根！',
        plainExplanation: '韦达定理（根与系数的关系）隐藏着一个生死前提：必须先有实根（Δ ≥ 0 且 a ≠ 0），才能谈两根之和与两根之积！',
      },
    ],
    pitfalls: [
      {
        id: 'g9-qe-pf1',
        tag: '高频陷阱',
        title: '用韦达定理求出参数 k 的两个值后，忘记代回 Δ ≥ 0 检验，把无实根的假解留在了卷面上！',
        wrongHabit: '已知关于 x 的方程 x² - (2k+1)x + k² + 1 = 0 两实根满足某关系，解出 k=1 或 k=-3 直接写答！',
        rightUnderstanding: '先算 Δ = (2k+1)² - 4(k²+1) = 4k - 3 ≥ 0 ⇒ k ≥ 3/4！所以 k = -3 时方程根本没有实数根，必须舍去，只留 k = 1！',
        exampleCase: '中考阅卷铁律：凡是用韦达定理的题，第一步先写出 a ≠ 0 且 Δ ≥ 0 的范围框定生命线！',
        demoParams: { c: 5 },
      },
      {
        id: 'g9-qe-pf2',
        tag: '易错点',
        title: '解方程 (x - 3)² = 2(x - 3) 时，两边直接同除以 (x - 3)，把根 x = 3 给弄丢了！',
        wrongHabit: '看着两边都有 (x-3) 真顺眼，直接约掉得 x - 3 = 2 ⇒ x = 5！',
        rightUnderstanding: '万一 x - 3 = 0 呢？0 是不能随便约掉做除数的！正确做法是移项提公因式：(x-3)(x-3-2) = 0 ⇒ x₁ = 3, x₂ = 5！',
        exampleCase: '解方程永远严禁两边同除以含未知数的式子，一律移项用因式分解法！',
      },
    ],
    traps: [
      {
        id: 'g9-qe-tr1',
        title: '解方程“同除公因式丢根”陷阱',
        question: '一元二次方程 x(x - 2) = x - 2 的解是？',
        options: [
          {
            id: 'A',
            label: 'x = 1',
            isCorrect: false,
            trapTag: '两边同除以含未知数因式丢根陷阱',
            diagnosis: '经典丢掉一半根！你两边同时除以 (x - 2) 时，默认了 x - 2 ≠ 0，把明明能让左右两边都等于 0 的真根 x = 2 给亲手扔掉啦！',
          },
          {
            id: 'B',
            label: 'x₁ = 1，x₂ = 2',
            isCorrect: true,
            diagnosis: '标准满分操作！移项得 (x - 2)(x - 1) = 0，两根 x₁=1, x₂=2 一个不漏！',
          },
          {
            id: 'C',
            label: 'x₁ = 0，x₂ = 2',
            isCorrect: false,
            trapTag: '未移项就把等号右边误当0因式分解陷阱',
            diagnosis: '把等号右边的(x-2)看成0啦！你把x=0代回原式检验：左边是0×(-2)=0，右边是0-2=-2，左右不相等！必须先把右边移过来提公因式得(x-2)(x-1)=0，两根是1和2！',
          },
        ],
        shieldTip: '两边有相同含 x 括号，绝不约分，一律移到左边提公因式！',
      },
      {
        id: 'g9-qe-tr2',
        title: '“有实数根” vs “一元二次方程有实数根”字眼陷阱',
        question: '若关于 x 的【方程】 kx² - 2x - 1 = 0 有实数根，则实数 k 的取值范围是？',
        options: [
          {
            id: 'A',
            label: 'k ≥ -1 且 k ≠ 0',
            isCorrect: false,
            trapTag: '把“方程”擅自限死为“二次方程”陷阱',
            diagnosis: '注意审题字眼！题目写的是“关于 x 的【方程】有实数根”，没写“一元二次方程”！当 k = 0 时，它变成一次方程 -2x - 1 = 0，解得 x = -1/2，照样有实数根呀！',
          },
          {
            id: 'B',
            label: 'k ≥ -1（包含 k = 0 的一次方程情况）',
            isCorrect: true,
            diagnosis: '宗师级审题！题目只说“方程”则 k=0 有解成立；若题目明确写“一元二次方程有实数根”才需要抠掉 k≠0！',
          },
          {
            id: 'C',
            label: 'k ≤ 1',
            isCorrect: false,
            trapTag: '判别式-4ac漏看常数项负号陷阱',
            diagnosis: '判别式符号算错啦！这里a=k，b=-2，c=-1（注意c自带负号！），所以Δ=(-2)²-4·k·(-1)=4+4k≥0，解出来是k≥-1而不是k≤1！',
          },
        ],
        shieldTip: '审题盯紧头衔：写“一元二次方程”必带 k≠0；只写“方程”则 k=0 也要检验！',
      },
    ],
    summaryPoints: [
      '一元二次方程 ax²+bx+c=0（a≠0）判别式 Δ = b²-4ac：Δ>0 两不等实根，Δ=0 两相等实根，Δ<0 无实根。',
      '韦达定理：x₁ + x₂ = -b/a（注意负号！），x₁·x₂ = c/a，使用前必查 Δ ≥ 0。',
      '因式分解解方程严禁两边直接约去含 x 的式子，防止漏根。',
    ],
    CanvasComponent: DiscriminantCanvas,
  },

  quadraticFountainModule,

  {
    id: 'g9-circle-inscribed',
    gradeId: 'G9',
    subject: '初中数学',
    grade: '九年级',
    chapter: '上册 · 圆周角定理与隐圆模型',
    title: '圆周角与“一弦对两角” · 隐圆探照灯',
    subtitle: '拖动圆周点 C 随便跑，为什么 ∠ACB 读数纹丝不动？看清优弧与劣弧“一弦对互补两角”的秘密',
    params: [
      { key: 'centralDeg', symbol: '心', label: '圆心角 ∠AOB 度数 (°)', description: '设为 180° 时弦 AB 变成直径', min: 60, max: 180, step: 20, defaultValue: 100, color: '#e11d48' },
      { key: 'cPos', symbol: 'C', label: '优弧上动点 C 滑动位置', description: '沿上方圆弧左右拖动点 C 观察顶角', min: 30, max: 150, step: 10, defaultValue: 90, color: '#0284c7' },
    ],
    presets: [
      { id: 'ci-diameter', label: '直径所对圆周角恒为 90°', emoji: '📐', values: { centralDeg: 180, cPos: 65 }, note: '当圆心角=180°（AB 为直径）时，不管点 C 在半圆上滑到哪儿，∠ACB 永远是 90° 直角！' },
      { id: 'ci-chord-r', label: '弦长等于半径（圆心角60°）', emoji: '⚠️', values: { centralDeg: 60, cPos: 90 }, note: '当弦长=半径时 △OAB 是等边三角形(圆心角60°)，这条弦对的圆周角有两个：优弧上 30°，劣弧上 150°！' },
    ],
    quests: [
      {
        id: 'g9-ci-q1',
        level: 1,
        title: '验证“直径所对圆周角是直角”并移动点 C',
        story: '请把圆心角拉到 180°（让弦 AB 成为直径），并把优弧动点 C 滑到偏左或偏右位置（≠90），见证直角恒定不变！',
        goalHint: '令圆心角 = 180°，且动点位置 cPos ≠ 90',
        initialParams: { centralDeg: 100, cPos: 90 },
        checkSuccess: ({ centralDeg, cPos }) => centralDeg === 180 && Math.abs(cPos - 90) >= 20,
        liveProgressHint: () => '把红色圆心角拉满到 180°，再滑动一下蓝色点 C 位置滑块！',
        encouragement: '直角稳如磐石！反过来：在压轴题里只要看到“一条定线段 AB 对着一个 90° 直角动点 C”，点 C 就一定在以 AB 为直径的隐圆上（定弦定角模型）！',
        plainExplanation: '注意看圆最底下的橙色点 D：ABCD 组成圆内接四边形，对角永远互补（∠C + ∠D = 180°），所以“同一条弧”对的圆周角相等，但“同一条弦”对的圆周角有优弧和劣弧两个互补的值！',
      },
    ],
    pitfalls: [
      {
        id: 'g9-ci-pf1',
        tag: '高频陷阱',
        title: '混淆“同弧所对圆周角”与“同【弦】所对圆周角”，无图题永远漏掉劣弧上的钝角解！',
        wrongHabit: '“在 ⊙O 中，弦 AB 的长等于半径，求弦 AB 所对的圆周角度数”，95% 同学只写 30°！',
        rightUnderstanding: '一条弧只朝一个方向，圆周角唯一；但一条【弦】把圆分成优弧和劣弧两段！点在优弧上是 30°，点在劣弧上（如图中点 D）就是 180° - 30° = 150°！',
        exampleCase: '点击投射看画布圆心角 60° 时的蓝点 C(30°) 与橙点 D(150°)，双解一目了然！',
        demoParams: { centralDeg: 60, cPos: 90 },
      },
    ],
    traps: [
      {
        id: 'g9-ci-tr1',
        title: '中考圆第一丢分王：“一弦对两角”无图陷阱',
        question: '已知 ⊙O 的半径为 4，弦 AB 的长为 4√2，则弦 AB 所对的圆周角的度数为？',
        demoParams: { centralDeg: 90, cPos: 90 },
        options: [
          {
            id: 'A',
            label: '45°',
            isCorrect: false,
            trapTag: '漏掉劣弧上互补钝角圆周角陷阱',
            diagnosis: '这题不知坑哭过多少尖子生！OA=OB=4, AB=4√2 满足勾股定理，说明圆心角 ∠AOB=90°；但题目没给图且问的是【弦 AB】所对的圆周角：优弧上是 45°，劣弧上是 180°-45° = 135°！',
          },
          {
            id: 'B',
            label: '45° 或 135°',
            isCorrect: true,
            diagnosis: '王者级防坑意识！无图问“弦”对圆周角，优弧锐角与劣弧钝角互补成双写，一分不丢！',
          },
          {
            id: 'C',
            label: '90°',
            isCorrect: false,
            trapTag: '混淆圆心角与圆周角忘折半陷阱',
            diagnosis: '90°是圆心处的圆心角∠AOB（因为4²+4²=(4√2)²）！题目问的是圆周上的【圆周角】，同弧所对圆周角要折半得45°，再加上劣弧上的互补角135°！',
          },
        ],
        shieldTip: '圆中无图两必分：① 问【弦】对圆周角分互补两解；② 求两平行弦距离分圆心同侧与异侧两解！',
      },
    ],
    summaryPoints: [
      '圆周角定理：同弧或等弧所对的圆周角等于它所对圆心角的一半；直径所对圆周角为 90°。',
      '圆内接四边形对角互补；同一条弦（非直径）所对的圆周角有两个，互为补角。',
      '垂径定理黄金直角三角形：半径² = 弦心距² + (半弦长)²。',
    ],
    CanvasComponent: CircleInscribedCanvas,
  },

  {
    id: 'g9-inverse-similar',
    gradeId: 'G9',
    subject: '初中数学',
    grade: '九年级',
    chapter: '下册 · 反比例函数与相似三角形',
    title: '反比例函数 |k| 面积守恒 · 变形矩形台',
    subtitle: '双曲线 y=k/x 上的点怎么滑，围成的长方形面积居然永远不变？亲手拖动点 P 见证面积魔法',
    params: [
      { key: 'k', symbol: 'k', label: '反比例系数 k', description: 'k>0 在一三象限，k<0 在二四象限', min: -8, max: 8, step: 2, defaultValue: 6, color: '#0284c7' },
      { key: 'xp', symbol: 'xₚ', label: '动点 P 的横坐标', description: '沿双曲线左右滑动观察黄色矩形变形', min: -5, max: 5, step: 0.5, defaultValue: 2, color: '#e11d48' },
    ],
    presets: [
      { id: 'ik-flat', label: 'k=6, x=4 扁长方形(面积仍为6)', emoji: '🟨', values: { k: 6, xp: 4 }, note: 'x=4 时 y=1.5，长方形变扁了，但面积 4 × 1.5 = 6 一点没变！' },
      { id: 'ik-neg', label: 'k=-6 在二四象限(面积是|+6|!)', emoji: '📐', values: { k: -6, xp: -2 }, note: '注意：面积永远是正数 |k| = 6；如果已知二四象限矩形面积为 6 反求 k，k 必须是负数 -6！' },
    ],
    quests: [
      {
        id: 'g9-ik-q1',
        level: 1,
        title: '调出位于“二、四象限”且垂线矩形面积为 8 的双曲线',
        story: '已知反比例函数图像位于第二、四象限，且过图像上一点作两坐标轴垂线围成的矩形面积为 8，请调出对应的系数 k！',
        goalHint: '调节系数 k 使双曲线在二、四象限且矩形面积 |k| = 8',
        initialParams: { k: 6, xp: 2 },
        checkSuccess: ({ k }) => Math.abs(k - -8) < 0.05,
        liveProgressHint: ({ k }) =>
          k > 0 ? '二、四象限说明 k 必须是负数哦！把 k 往左拉到负数区！' : `当前 k = ${k}，面积是 ${Math.abs(k)}（目标是 -8）～`,
        encouragement: '精准避开正负号大坑！面积给 8，图像在二四象限，k 就是 -8（绝不是 +8）！',
        plainExplanation: '记住两兄弟：过双曲线上一点向两坐标轴作垂线，围成的【矩形面积 = |k|】；连接原点与一点一垂足围成的【直角三角形面积 = |k|/2】！',
      },
    ],
    pitfalls: [
      {
        id: 'g9-ik-pf1',
        tag: '高频陷阱',
        title: '判断“反比例函数 y = 6/x 中，y 随 x 的增大而减小”为正确——忘了双曲线是断开的两支！',
        wrongHabit: '看着 k = 6 > 0 曲线往下滑，就以为只要 x₁ < x₂ 就一定有 y₁ > y₂！',
        rightUnderstanding: '如果跨象限取点：x₁ = -1（在第三象限，y₁ = -6），x₂ = +1（在第一象限，y₂ = +6），虽然 x₁ < x₂，但 y₁ < y₂ 反而变大了！必须加上【在每一个象限内】这六个保命字！',
        exampleCase: '反比例比大小最稳法：别背增减性，直接画两支草图把点标上去看高低，跨象限也100%不错！',
      },
      {
        id: 'g9-ik-pf2',
        tag: '易错点',
        title: '相似三角形的【面积比】误当成等于相似比（忘了平方！）',
        wrongHabit: '两相似三角形相似比为 1:3，已知小三角形面积为 4，把大三角形面积算成 4×3 = 12！',
        rightUnderstanding: '周长比、对应高/中线/角平分线之比都等于相似比 k（1:3）；唯有【面积比等于相似比的平方 k²（1:9）】，所以大面积是 4×9 = 36！',
        exampleCase: '地图比例尺 1:1000，图上面积 2cm²，实际面积要乘 1000² 倍！',
      },
    ],
    traps: [
      {
        id: 'g9-ik-tr1',
        title: '跨象限比大小必杀陷阱',
        question: '若点 A(-2, y₁)、B(1, y₂)、C(3, y₃) 都在反比例函数 y = 6/x 的图像上，则 y₁、y₂、y₃ 的大小关系是？',
        demoParams: { k: 6, xp: -2 },
        options: [
          {
            id: 'A',
            label: 'y₁ > y₂ > y₃（因为 k=6>0，x 越小 y 越大）',
            isCorrect: false,
            trapTag: '跨象限套用单调性陷阱',
            diagnosis: '掉进中考必设的跨象限大坑啦！点 A(-2, y₁) 在第三象限，算出来 y₁ = -3 是个负数！而 B(1, 6) 和 C(3, 2) 在第一象限全是正数，负数 y₁ 怎么可能最大呢！',
          },
          {
            id: 'B',
            label: 'y₂ > y₃ > y₁',
            isCorrect: true,
            diagnosis: '实战高手！代值或看象限：y₂=6 > y₃=2 > 0 > y₁=-3，跨象限陷阱对你完全无效！',
          },
          {
            id: 'C',
            label: 'y₃ > y₂ > y₁（以为 k > 0 时 y 随 x 增大而增大）',
            isCorrect: false,
            trapTag: '把反比例k>0增减性与一次函数记反陷阱',
            diagnosis: '把反比例函数和一次函数记混啦！k=6>0时，在同一象限内x越大分母越大，y=6/x反而越小！直接把x=1和x=3代进去口算：y₂=6，y₃=2，显然y₂>y₃>y₁(-3)！',
          },
        ],
        shieldTip: '反比例三点比大小：先分正负象限，同象限内再比快慢（或直接代个具体 k 值秒算）！',
      },
      {
        id: 'g9-ik-tr2',
        title: '由面积反求 k 漏负号陷阱',
        question: '如图，点 P 在反比例函数 y = k/x（x < 0，第二象限）的图像上，过 P 作 x 轴垂线垂足为 A，若 △POA 的面积为 3，则 k 的值为？',
        options: [
          {
            id: 'A',
            label: 'k = 3 或 k = -3',
            isCorrect: false,
            trapTag: '三角形面积忘乘2且未定象限符号陷阱',
            diagnosis: '连踩两坑！① 直角三角形 △POA 的面积是 |k|/2 = 3，所以 |k| = 6 不是 3；② 明确说了在第二象限，k 只能是负数！',
          },
          {
            id: 'B',
            label: 'k = 6',
            isCorrect: false,
            trapTag: '忽略第二象限k<0符号陷阱',
            diagnosis: '|k| = 6 算对啦！但图像在第二象限（x<0, y>0），k = x·y 一定是负数 -6 哦！',
          },
          {
            id: 'C',
            label: 'k = -6',
            isCorrect: true,
            diagnosis: '双关全过！三角形面积 3 推出 |k| = 6，结合第二象限锁定负号得 k = -6，满分！',
          },
        ],
        shieldTip: '反比例面积求 k 两步走：矩形 |k| 三角形 2S 先定绝对值，再看象限定正负号！',
      },
    ],
    summaryPoints: [
      '反比例函数 y = k/x（k≠0）：k>0 在一三象限，【在每个象限内】y 随 x 增大而减小；k<0 在二四象限反之。',
      '|k| 几何意义：一点两垂线矩形面积 = |k|，一点一垂线直角三角形面积 = |k|/2。',
      '相似三角形对应线段比 = 周长比 = 相似比 k；面积比 = 相似比的平方 k²。',
    ],
    CanvasComponent: InverseKAreaCanvas,
  },

  {
    id: 'g9-probability-tree',
    gradeId: 'G9',
    subject: '初中数学',
    grade: '九年级',
    chapter: '上册 · 概率初步（列表法与树状图）',
    title: '放回 vs 不放回摸球 · 等可能列表矩阵',
    subtitle: '“摸出一球不放回再摸一球”为什么分母不是 N²？切换放回开关，看对角线如何全部打叉消失！',
    params: [
      { key: 'red', symbol: '红', label: '袋中红球个数', description: '标号红1、红2…以保证每颗球等可能', min: 1, max: 4, step: 1, defaultValue: 2, color: '#e11d48' },
      { key: 'blue', symbol: '蓝', label: '袋中蓝球个数', description: '标号蓝1、蓝2…', min: 1, max: 3, step: 1, defaultValue: 1, color: '#0284c7' },
      { key: 'replace', symbol: '回', label: '摸出后是否放回开关', description: '0 = 摸出不放回（去掉对角线）｜ 1 = 摸出放回', min: 0, max: 1, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'pr-norep', label: '2红1蓝·不放回(概率2/6=1/3)', emoji: '🚫', values: { red: 2, blue: 1, replace: 0 }, note: '3颗球不放回连摸两次：对角线 3 格自己摸自己不可能发生，总结果 3×2=6 种，两次全红 2 种，概率 2/6 = 1/3！' },
      { id: 'pr-rep', label: '2红1蓝·放回(概率4/9)', emoji: '🔄', values: { red: 2, blue: 1, replace: 1 }, note: '放回重摸时对角线复活：总结果 3×3=9 种，两次全红 4 种，概率变成 4/9！' },
    ],
    quests: [
      {
        id: 'g9-pr-q1',
        level: 1,
        title: '对比“2红2蓝”在不放回模式下两次全红的概率',
        story: '袋中有 2 颗红球、2 颗蓝球，若【摸出第一颗后不放回】再摸第二颗（或一次性同时摸出两颗），请调出该状态看看两次全红占几分之几！',
        goalHint: '设置红球=2，蓝球=2，模式=0（不放回）',
        initialParams: { red: 2, blue: 1, replace: 1 },
        checkSuccess: ({ red, blue, replace }) => red === 2 && blue === 2 && replace === 0,
        liveProgressHint: () => '把红球调为 2、蓝球调为 2，绿色放回开关拉到 0（不放回）！',
        encouragement: '清清楚楚！4×4 去掉 4 个对角线剩 12 种等可能结果，全红只有(红1红2、红2红1)共 2 种，概率是 2/12 = 1/6（绝不是 1/4）！',
        plainExplanation: '中考绝密等价转换：题目如果写“从袋中【一次性同时摸出 2 个球】”，它和“先摸 1 个【不放回】再摸 1 个”的概率完全等价（因为不可能同一颗球分身成两颗被同时抓出来）！',
      },
    ],
    pitfalls: [
      {
        id: 'g9-pr-pf1',
        tag: '高频陷阱',
        title: '红球 2 个蓝球 1 个数量不等时，不给红球编“红1、红2”就直接按“红、蓝”两分支画树状图！',
        wrongHabit: '袋里 2 红 1 蓝，以为每次只有“红”或“蓝”两种结果，把摸到红球概率算成 1/2！',
        rightUnderstanding: '列表法和树状图成立的唯一前提是【每一种结果出现的可能性相等】！2 红 1 蓝必须编号为“红1、红2、蓝”三个等可能个体，不能合并成一个“红”！',
        exampleCase: '同样：同时掷两枚硬币求“一正一反”概率，不能按“两正、两反、一正一反”算成 1/3！等可能结果有(正正、正反、反正、反反)4种，一正一反占 2/4 = 1/2！',
      },
    ],
    traps: [
      {
        id: 'g9-pr-tr1',
        title: '“同时摸两球”伪装放回陷阱',
        question: '不透明袋子中装有 2 个红球和 1 个白球（除颜色外完全相同），从中【随机一次性摸出 2 个球】，摸出的 2 个球都是红球的概率是？',
        demoParams: { red: 2, blue: 1, replace: 0 },
        options: [
          {
            id: 'A',
            label: '4/9（按 3×3 = 9 种结果计算）',
            isCorrect: false,
            trapTag: '把同时摸两球误当成有放回摸球陷阱',
            diagnosis: '中招啦！一次性抓出两颗球，难道能把同一颗“红1号球”同时抓出两次吗？“同时摸两球”等价于【不放回】摸两次，对角线要删掉哦！',
          },
          {
            id: 'B',
            label: '1/2（以为只有“两红”和“一红一白”两种结果）',
            isCorrect: false,
            trapTag: '未编号导致结果不等可能陷阱',
            diagnosis: '“一红一白”包含了(红1白)和(红2白)两种组合，比(红1红2)出现的机会大一倍，不能平分 1/2 概率！',
          },
          {
            id: 'C',
            label: '1/3（共 6 种等可能有序结果，全红占 2 种：2/6 = 1/3）',
            isCorrect: true,
            diagnosis: '中考概率大题标准满分思维！编号红1、红2、白，不放回列表共 3×2=6 种，全红占 2 种，2/6 = 1/3！',
          },
        ],
        shieldTip: '概率大题三铁律：① 同色多球必编号（红1、红2）；② 同时摸多球 = 不放回（删对角线）；③ 最终分数必约分！',
      },
    ],
    summaryPoints: [
      '古典概型公式 P(A) = m/n 的命根子：n 种所有可能结果必须是【等可能】的（球数量不同时必须逐个编号）。',
      '放回摸两次总结果数 = N × N；不放回摸两次（或同时摸两球）总结果数 = N × (N - 1)。',
      '用频率估计概率：试验次数越多，频率越稳定在理论概率附近（但单次试验依然具有随机性）。',
    ],
    CanvasComponent: ProbabilityTreeCanvas,
  },
];
