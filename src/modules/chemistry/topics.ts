import type { ParamControl, TopicModule, TrapQuestion } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
import { CHEMISTRY_CATALOG, type ChemistryId } from './catalog';

type Values = Record<string, number>;
type Choice = [string, string];
type Question = { title: string; prompt: string; choices: Choice[]; correct: number; tip: string };
type Lesson = {
  subtitle: string; controls: ParamControl[]; target: Values; challenge: string; hint: string;
  principle: string; mistake: string; correction: string; example: string; questions: [Question, Question];
};
const colors = ['#7c3aed', '#0284c7', '#d97706'];
function c(key: string, label: string, min: number, max: number, step: number, value: number,
  description: string, index = 0, motion: ParamControl['motion'] = 'discrete'): ParamControl {
  return { key, symbol: String(index + 1), label, min, max, step, defaultValue: value,
    description, color: colors[index % colors.length], motion };
}
function q(title: string, prompt: string, choices: Choice[], correct: number, tip: string): Question {
  return { title, prompt, choices, correct, tip };
}
const lessons: Record<ChemistryId, Lesson> = {
  'chem-atom': {
    subtitle: '切换元素与中子数，观察原子核组成和质量数。',
    controls: [c('element', '元素编号', 0, 5, 1, 2, '0 氢，1 氦，2 碳，3 氮，4 氧，5 氖'),
      c('extra', '示意增加的中子数', 0, 2, 1, 0, '在参考原子核基础上增加中子', 1)],
    target: { element: 4, extra: 1 }, challenge: '观察氧的不同原子核', hint: '把元素编号调到 4，中子增加数调到 1。',
    principle: '元素种类由质子数决定。质量数等于质子数与中子数之和。',
    mistake: '认为中子数改变就会变成另一种元素。', correction: '质子数相同而中子数不同的原子互为同位素。',
    example: '碳-12 和碳-13 都有 6 个质子，中子数不同。',
    questions: [
      q('元素的判断', '决定元素种类的是哪个数量？', [['质子数','元素种类由原子核内的质子数决定。'], ['中子数','中子数可以在同一元素的同位素间变化。'], ['质量数','不同元素的质量数可能相同，不能单独据此判断。']], 0, '先比较原子核中的质子数。'),
      q('质量数', '一个原子核有 8 个质子和 9 个中子，质量数是多少？', [['8','8 仅是这个原子核的质子数。'], ['17','质量数是质子数与中子数之和。'], ['9','9 仅是这个原子核的中子数。']], 1, '质量数等于核内两类粒子的数量之和。'),
    ],
  },
  'chem-ion': {
    subtitle: '改变电子数，观察原子或离子的电荷如何变化。',
    controls: [c('element', '元素', 0, 3, 1, 0, '0 钠，1 镁，2 氯，3 氧'),
      c('charge', '示意电荷数', -2, 2, 1, 0, '正值表示失去电子，负值表示得到电子', 1)],
    target: { element: 1, charge: 2 }, challenge: '观察镁离子的电荷', hint: '将元素调到 1，电荷数调到 +2。',
    principle: '质子带正电，电子带负电。原子失去电子形成阳离子，得到电子形成阴离子。',
    mistake: '认为形成阳离子时质子数增加。', correction: '通常的离子形成过程中原子核不变，变化的是电子数。',
    example: '钠原子失去一个电子后形成带一个单位正电荷的钠离子。',
    questions: [
      q('电荷来源', '一个粒子有 11 个质子和 10 个电子，带什么电？', [['一个单位正电荷','质子比电子多一个，所以净电荷为正。'], ['一个单位负电荷','电子比质子少一个，净电荷应为正。'], ['不带电','质子与电子数不相等，因此净电荷不为零。']], 0, '用质子数减去电子数。'),
      q('形成阴离子', '原子形成阴离子时通常发生什么？', [['得到电子','增加电子使粒子带负电荷。'], ['失去质子','失去质子会改变元素种类。'], ['失去电子','失去电子通常形成阳离子。']], 0, '区分电子的得到和失去。'),
    ],
  },
  'chem-molecule': {
    subtitle: '切换常见分子，观察化学式中各元素的原子个数。',
    controls: [c('molecule', '分子种类', 0, 3, 1, 0, '0 水，1 二氧化碳，2 氧气，3 氨')],
    target: { molecule: 1 }, challenge: '观察二氧化碳组成', hint: '将分子种类调到 1。',
    principle: '分子由原子构成。化学式右下角的数字表示该元素在一个分子中的原子个数，省略的 1 不写。',
    mistake: '把化学式右下角的数字当作分子个数。', correction: '右下角数字对应前面元素的原子个数，式前系数才表示分子个数。',
    example: '一个水分子 H₂O 含两个氢原子和一个氧原子。',
    questions: [
      q('分子组成', '一个 CO₂ 分子含多少个氧原子？', [['2 个','下标 2 表示每个二氧化碳分子有两个氧原子。'], ['1 个','氧元素符号右下角标有数字 2。'], ['3 个','3 是该分子中所有原子的总数。']], 0, '留意氧元素符号的下标。'),
      q('式前系数', '2H₂O 表示多少个氢原子？', [['2 个','2 是每个水分子中的氢原子数。'], ['4 个','两个水分子共含四个氢原子。'], ['6 个','6 是两个水分子中的全部原子数。']], 1, '式前系数乘以下标。'),
    ],
  },
  'chem-periodic': {
    subtitle: '选择前 20 号元素，观察其在周期表中的位置。',
    controls: [c('atomicNumber', '原子序数', 1, 20, 1, 8, '在简化周期表中定位元素')],
    target: { atomicNumber: 11 }, challenge: '定位钠元素', hint: '将原子序数调到 11。',
    principle: '元素周期表按原子序数递增排列。横行称为周期，纵列称为族。',
    mistake: '认为同一周期的元素具有完全相同的性质。', correction: '同一周期的元素处于同一横行，性质会随原子序数发生变化。',
    example: '钠和镁都在第三周期，分别位于第 1 族和第 2 族。',
    questions: [
      q('周期方向', '周期表中的一个周期对应哪个方向？', [['横行','周期是周期表中从左到右的横行。'], ['纵列','周期表的纵列称为族，横行称为周期。'], ['对角线','周期表中对角线不用于定义周期。']], 0, '横行是周期，纵列是族。'),
      q('原子序数', '中性原子的原子序数等于什么？', [['质子数','原子序数等于原子核中的质子数。'], ['中子数','中子数会随同位素而变化。'], ['质量数','质量数还包含原子核中的中子。']], 0, '原子序数与核电荷数相对应。'),
    ],
  },
  'chem-balance': {
    subtitle: '调整式前系数，比较反应前后每种原子的数量。',
    controls: [c('reaction', '示意反应', 0, 2, 1, 0, '0 水生成，1 二氧化碳生成，2 氧化镁生成'),
      c('left', '第一种反应物系数', 1, 4, 1, 1, '只改变式前系数', 1),
      c('oxygen', '氧气系数', 1, 3, 1, 1, '比较氧原子数量', 2),
      c('product', '生成物系数', 1, 4, 1, 1, '所有元素的原子数都应相等', 0)],
    target: { reaction: 0, left: 2, oxygen: 1, product: 2 }, challenge: '配平水的生成式', hint: '选择反应 0，把第一种反应物和生成物系数都调到 2。',
    principle: '配平化学方程式时调整化学式前的系数，使反应前后各元素原子数相等。',
    mistake: '通过改变化学式的下标来配平。', correction: '改变下标会改变物质组成。配平时只能调整式前系数。',
    example: '2H₂ + O₂ → 2H₂O 中，反应前后各有 4 个氢原子和 2 个氧原子。',
    questions: [
      q('配平方法', '配平化学方程式可以调整什么？', [['式前系数','式前系数改变参与计数的物质份数。'], ['化学式下标','改下标会改变物质组成。'], ['元素符号','改元素符号会改变物质种类。']], 0, '保持各物质的化学式不变。'),
      q('原子计数', '2H₂O 中氧原子的总数是多少？', [['1','1 是一个水分子中的氧原子数。'], ['2','两个水分子各有一个氧原子。'], ['4','4 是这两个水分子中的氢原子数。']], 1, '没有写下标的氧原子数为 1。'),
    ],
  },
  'chem-conservation': {
    subtitle: '调节封闭系统中两部分物质的质量，比较反应前后的总质量。',
    controls: [c('massA', '反应物 A 质量', 10, 100, 10, 40, '单位为克', 0, 'continuous'),
      c('massB', '反应物 B 质量', 10, 100, 10, 30, '单位为克', 1, 'continuous')],
    target: { massA: 60, massB: 40 }, challenge: '观察总质量 100 克', hint: '将 A 调到 60 克，B 调到 40 克。',
    principle: '在物质不进出系统的条件下，化学反应前后总质量守恒。',
    mistake: '认为产生气体时总质量必然减少。', correction: '气体也有质量。开放容器中气体逸出可能使称量值减少。',
    example: '封闭系统中两部分质量为 40 克和 30 克，总质量为 70 克。',
    questions: [
      q('封闭系统', '封闭系统内反应前总质量为 70 克，反应后总质量为多少？', [['70 克','封闭系统中反应前后总质量保持不变。'], ['35 克','质量不会因为发生反应而自动减半。'], ['0 克','反应物转化为其他物质，质量仍然存在。']], 0, '计算时计入系统内所有物质。'),
      q('气体逸出', '开放容器产生气体后称量值减小，可能是什么原因？', [['气体离开容器','气体带走了一部分质量。'], ['质量守恒失效','若把逸出气体计入，总质量仍守恒。'], ['原子消失','化学反应中原子重新组合。']], 0, '注意称量系统的边界。'),
    ],
  },
  'chem-formula': {
    subtitle: '选择化学式，拆分各元素对相对质量的贡献。',
    controls: [c('formula', '化学式', 0, 3, 1, 0, '0 H₂O，1 CO₂，2 NaCl，3 CaCO₃')],
    target: { formula: 3 }, challenge: '计算碳酸钙的相对式量', hint: '将化学式调到 3。',
    principle: '相对质量可用各元素相对原子质量乘以相应原子个数后求和。由分子构成的物质可称相对分子质量。',
    mistake: '计算时忽略化学式下标。', correction: '每种元素的相对原子质量需要乘以对应的原子个数。',
    example: '采用 H=1、O=16 时，H₂O 的相对分子质量为 2×1+16=18。',
    questions: [
      q('水的相对分子质量', '已知 H=1、O=16，H₂O 的相对分子质量为多少？', [['18','两个氢和一个氧的相对质量之和为 18。'], ['17','17 忽略了第二个氢原子的贡献。'], ['32','32 把氧原子的相对质量乘了两次。']], 0, '按每种元素的原子个数累加。'),
      q('二氧化碳', '已知 C=12、O=16，CO₂ 中氧的质量贡献是多少？', [['16','一个氧的相对原子质量为 16。'], ['32','两个氧的相对质量贡献为 2×16。'], ['44','44 是整个二氧化碳分子的相对质量。']], 1, '区分元素贡献与总和。'),
    ],
  },
  'chem-concentration': {
    subtitle: '改变溶质和水的质量，观察溶质质量分数。',
    controls: [c('solute', '已溶解溶质质量', 0, 50, 5, 20, '单位为克，假设全部溶解', 0, 'continuous'),
      c('water', '水的质量', 50, 250, 10, 100, '单位为克', 1, 'continuous')],
    target: { solute: 25, water: 100 }, challenge: '得到 20% 的质量分数', hint: '将溶质调到 25 克，水调到 100 克。',
    principle: '溶质质量分数等于溶质质量除以溶液质量，再乘以 100%。溶液质量等于溶质与溶剂质量之和。',
    mistake: '用溶质质量除以水的质量。', correction: '分母应为溶液总质量，需要把溶质和溶剂相加。',
    example: '25 克溶质完全溶于 100 克水，质量分数为 25/125=20%。',
    questions: [
      q('分母是什么', '10 克溶质完全溶于 90 克水，质量分数是多少？', [['10%','溶液总质量为 100 克，溶质占 10%。'], ['11.1%','用 90 克水作分母会得到约 11.1%。'], ['90%','90% 是水在该溶液中的质量占比。']], 0, '先求溶液的总质量。'),
      q('加水变化', '只增加水的质量，溶质质量不变，质量分数怎样变化？', [['减小','溶液总质量增加，溶质所占比例减小。'], ['增大','分母增大时该质量分数不会增大。'], ['不变','水增加会改变溶质在溶液中的比例。']], 0, '比较溶质与溶液总质量的比值。'),
    ],
  },
  'chem-solubility': {
    subtitle: '改变给定溶解度、水量和加入的溶质质量，观察饱和与剩余固体。',
    controls: [c('solubility', '给定溶解度', 10, 60, 5, 30, '每 100 克水最多溶解的克数'),
      c('water', '水的质量', 50, 200, 10, 100, '单位为克', 1, 'continuous'),
      c('added', '加入溶质质量', 0, 100, 5, 40, '单位为克，假设已达到平衡', 2, 'continuous')],
    target: { solubility: 40, water: 100, added: 40 }, challenge: '恰好达到饱和', hint: '将溶解度调到 40，水调到 100 克，加入量调到 40 克。',
    principle: '一定温度下，给定质量的水能溶解的溶质有上限。本模型按给定溶解度计算这一上限。',
    mistake: '认为加入的溶质一定全部溶解。', correction: '达到饱和后，继续加入的溶质可能以固体形式留下。',
    example: '若溶解度为每 100 克水 30 克，加入 40 克时最多溶解 30 克。',
    questions: [
      q('饱和上限', '溶解度为每 100 克水 30 克，50 克水最多溶解多少克？', [['15 克','水量减半，最多溶解的溶质质量也减半。'], ['30 克','30 克对应的是 100 克水。'], ['60 克','50 克水比参考水量少，溶解上限也更小。']], 0, '按水的质量比例计算上限。'),
      q('剩余固体', '最多能溶解 30 克时加入 40 克，达到平衡后剩余多少固体？', [['10 克','加入量超过溶解上限 10 克。'], ['30 克','30 克是最多能溶解的质量。'], ['40 克','在该条件下仍有 30 克可以溶解。']], 0, '剩余质量等于加入量减去溶解量。'),
    ],
  },
  'chem-ph': {
    subtitle: '调节 pH，观察酸碱性区间和氢离子浓度的数量级。',
    controls: [c('ph', 'pH', 0, 14, 0.5, 5, '以 25°C 的常见稀水溶液为例', 0, 'continuous')],
    target: { ph: 7 }, challenge: '定位中性点', hint: '将 pH 调到 7。',
    principle: '在 25°C 的常见稀水溶液中，pH 小于 7 表示酸性，等于 7 表示中性，大于 7 表示碱性。',
    mistake: '认为 pH 相差 1 时氢离子浓度只相差一倍。', correction: 'pH 是对数标度，pH 相差 1 对应氢离子活度约相差 10 倍。',
    example: '在近似条件下，pH 3 的氢离子浓度约为 pH 5 的 100 倍。',
    questions: [
      q('酸碱判断', '在 25°C 的常见稀水溶液中，pH 4 表示什么？', [['酸性','pH 4 小于中性点 7。'], ['中性','在这一条件下中性点为 pH 7。'], ['碱性','在这一条件下碱性溶液的 pH 大于 7。']], 0, '将 pH 与该温度的中性点比较。'),
      q('对数标度', '近似条件下，pH 4 的氢离子浓度是 pH 5 的多少倍？', [['10 倍','pH 减少 1 时氢离子浓度约增加 10 倍。'], ['2 倍','pH 使用对数标度，不按简单差值倍增。'], ['十分之一','较低 pH 对应较高的氢离子浓度。']], 0, '每相差 1 个 pH 单位约相差 10 倍。'),
    ],
  },
  'chem-neutral': {
    subtitle: '比较氢离子和氢氧根离子的示意数量，观察中和后的剩余量。',
    controls: [c('hydrogen', '氢离子份数', 1, 10, 1, 6, '用相同大小的份数表示数量', 0, 'continuous'),
      c('hydroxide', '氢氧根离子份数', 1, 10, 1, 4, '每一份氢离子与一份氢氧根离子结合', 1, 'continuous')],
    target: { hydrogen: 6, hydroxide: 6 }, challenge: '观察等量中和', hint: '将两种离子份数都调到 6。',
    principle: '酸和碱中和时，氢离子与氢氧根离子结合生成水。数量相等时，两者按一比一消耗。',
    mistake: '认为酸与碱无论用量多少混合都呈中性。', correction: '酸碱相对用量不同可能留下过量离子，最终酸碱性还与具体物质有关。',
    example: '在简化的一比一模型中，6 份氢离子和 4 份氢氧根离子反应后剩 2 份氢离子。',
    questions: [
      q('中和生成物', '氢离子与氢氧根离子结合主要生成什么？', [['水','氢离子与氢氧根离子结合生成水。'], ['氧气','这一离子结合过程的主要产物不是氧气。'], ['氢气','氢气不是该中和离子反应的产物。']], 0, '观察一比一结合的两种离子。'),
      q('剩余数量', '简化模型中 7 份氢离子与 5 份氢氧根离子结合后，剩余什么？', [['2 份氢离子','每份氢氧根离子消耗一份氢离子。'], ['2 份氢氧根离子','氢氧根离子数量较少，会先耗尽。'], ['两者都剩 2 份','两种离子按相同份数消耗。']], 0, '用两种离子的数量相减。'),
    ],
  },
  'chem-rate': {
    subtitle: '调整温度与相对浓度，观察有效碰撞频率的定性示意。',
    controls: [c('temperature', '相对温度', 0, 10, 1, 5, '数值仅表示模型中的相对温度', 0, 'continuous'),
      c('concentration', '相对浓度', 0, 10, 1, 5, '其他条件保持相同', 1, 'continuous')],
    target: { temperature: 8, concentration: 8 }, challenge: '比较较高温度与浓度', hint: '将相对温度和浓度都调到 8。',
    principle: '在其他条件相同时，升高温度或提高反应物浓度通常会提高反应速率。模型用相对值示意这一趋势。',
    mistake: '认为升温只会增加粒子数量。', correction: '温度升高通常使粒子运动更快，并使达到反应所需能量的碰撞比例增加。',
    example: '在同一简化模型中，浓度相同时较高温度对应较高的速率示意值。',
    questions: [
      q('温度影响', '其他条件相同，升高温度通常怎样影响反应速率？', [['加快','温度升高通常增加有效碰撞的频率。'], ['减慢','多数常见反应在升温后通常会加快。'], ['完全无影响','温度通常会影响有效碰撞的比例。']], 0, '关注有效碰撞而不只是粒子数量。'),
      q('浓度影响', '其他条件相同，提高反应物浓度通常会怎样？', [['增加碰撞机会','单位体积内粒子更多，碰撞机会通常增加。'], ['使粒子全部停止','浓度变化不会使粒子全部停止运动。'], ['改变元素种类','浓度不决定元素的种类。']], 0, '比较相同体积内的粒子数量。'),
    ],
  },
};

function makeTrap(id: string, question: Question): TrapQuestion {
  return { id, title: question.title, question: question.prompt, shieldTip: question.tip,
    options: question.choices.map(([label, diagnosis], index) => ({ id: String.fromCharCode(65 + index),
      label, diagnosis, isCorrect: index === question.correct,
      ...(index === question.correct ? {} : { trapTag: question.title }) })) };
}

export const CHEMISTRY_MODULES: TopicModule[] = CHEMISTRY_CATALOG.map((meta) => {
  const lesson = lessons[meta.id];
  const start = Object.fromEntries(lesson.controls.map((p) => [p.key, p.defaultValue]));
  return {
    ...meta, subtitle: lesson.subtitle, params: lesson.controls,
    presets: [
      { id: meta.id + '-start', label: '初始示意', emoji: '🔎', values: start, note: lesson.principle },
      { id: meta.id + '-target', label: lesson.challenge, emoji: '🎯', values: lesson.target, note: lesson.principle },
    ],
    quests: [{ id: meta.id + '-q1', level: 1, title: lesson.challenge, story: lesson.subtitle,
      goalHint: lesson.hint, initialParams: start,
      checkSuccess: (p: Values) => Object.entries(lesson.target).every(([key, value]) => p[key] === value),
      liveProgressHint: () => lesson.hint, encouragement: '完成观察！' + lesson.principle, plainExplanation: lesson.principle }],
    pitfalls: [{ id: meta.id + '-p1', tag: '易混淆', title: '常见认识误区', wrongHabit: lesson.mistake,
      rightUnderstanding: lesson.correction, exampleCase: lesson.example, demoParams: lesson.target }],
    traps: lesson.questions.map((question, index) => makeTrap(meta.id + '-t' + (index + 1), question)),
    summaryPoints: [lesson.principle, lesson.correction, lesson.example],
    CanvasComponent: lazyCanvas(() => import('../../engines/ChemistryCanvas').then((m) => m.createChemistryCanvas(meta.id))),
  };
});
