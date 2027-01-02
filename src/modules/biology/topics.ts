import type { ParamControl, TopicModule, TrapQuestion } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
import { BIOLOGY_CATALOG, type BiologyId } from './catalog';

type Values = Record<string, number>;
type Choice = [string, string];
type Question = { title: string; prompt: string; choices: Choice[]; correct: number; tip: string };
type Lesson = {
  subtitle: string; controls: ParamControl[]; start: Values; target: Values;
  scenario: string; challenge: string; hint: string; principle: string;
  mistake: string; correction: string; example: string; questions: [Question, Question];
};

const colors = ['#059669', '#0284c7', '#d97706'];
function control(key: string, label: string, min: number, max: number, step: number, value: number,
  description: string, index = 0, motion?: ParamControl['motion']): ParamControl {
  return { key, symbol: String(index + 1), label, min, max, step, defaultValue: value,
    description, color: colors[index % colors.length], motion };
}
function q(title: string, prompt: string, choices: Choice[], correct: number, tip: string): Question {
  return { title, prompt, choices, correct, tip };
}

const lessons: Record<BiologyId, Lesson> = {
  'bio-cell': {
    subtitle: '切换动物细胞和植物细胞，观察共有结构与植物细胞的特点。',
    controls: [control('plant', '细胞类型', 0, 1, 1, 0, '0 为动物细胞，1 为植物细胞', 0, 'discrete'),
      control('focus', '观察部位', 0, 2, 1, 0, '0 细胞膜，1 细胞核，2 细胞质', 1, 'discrete')],
    start: { plant: 0, focus: 0 }, target: { plant: 1, focus: 1 }, scenario: '动物细胞', challenge: '植物细胞核',
    hint: '把细胞类型调到 1，观察部位调到 1。', principle: '细胞膜控制物质进出，细胞核通常含有遗传物质。植物细胞还有细胞壁，绿色组织细胞常有叶绿体。',
    mistake: '认为所有细胞都有叶绿体。', correction: '动物细胞没有叶绿体，植物的许多细胞也没有叶绿体。', example: '叶片的绿色细胞常有叶绿体，根部细胞通常没有。',
    questions: [q('共有结构', '动物细胞和典型植物细胞都具有哪种结构？', [['细胞壁', '动物细胞没有细胞壁，外侧由细胞膜包围。'], ['细胞膜', '两类细胞都具有细胞膜。'], ['叶绿体', '动物细胞没有叶绿体，不能通过叶绿体进行光合作用。']], 1, '比较两类细胞的共有结构。'),
      q('叶绿体的分布', '根部细胞通常为什么不进行光合作用？', [['通常没有叶绿体', '根部细胞通常缺少叶绿体。'], ['没有细胞膜', '根部细胞也有细胞膜，缺少叶绿体才是这里的主要原因。'], ['没有细胞核', '多数根部细胞有细胞核。']], 0, '叶绿体常见于绿色组织。')],
  },
  'bio-osmosis': {
    subtitle: '改变细胞外溶液浓度，观察简化模型中水的净移动方向。',
    controls: [control('outside', '细胞外相对溶质浓度', 0, 10, 1, 3, '细胞内初始相对浓度固定为 5'),
      control('time', '观察进度', 0, 10, 1, 5, '表示示意过程的进度，并非真实时间', 1, 'continuous')],
    start: { outside: 3, time: 5 }, target: { outside: 8, time: 10 }, scenario: '外液较稀', challenge: '外液较浓',
    hint: '将外液浓度调到 8，观察进度调到 10。', principle: '在此简化模型中，水可通过选择透过性膜，净移动方向与两侧水势差有关。',
    mistake: '认为水总是从浓溶液流向稀溶液。', correction: '在只比较溶质浓度且其他条件相同的模型中，水净移向溶质浓度较高的一侧。', example: '细胞置于较浓外液时，水可能从细胞净移出。',
    questions: [q('水往哪里走', '其他条件相同，细胞外溶质浓度较高时，水的净移动方向通常是？', [['进入细胞', '较浓外液使水净移出细胞。'], ['离开细胞', '其他条件相同时，水净移向溶质浓度较高的一侧。'], ['完全不移动', '水分子仍在双向运动，只是净移动可能接近零。']], 1, '区分分子运动和净移动。'),
      q('浓度相同', '简化模型中两侧溶质浓度相同，水分子会怎样？', [['仍双向运动，净移动约为零', '两侧条件相同时，双向移动可达到平衡。'], ['只向内移动', '没有单向净移动的条件。'], ['停止运动', '即使两侧浓度相同，水分子也仍在运动。']], 0, '平衡是动态的。')],
  },
  'bio-photosynthesis': {
    subtitle: '调节光照与二氧化碳，观察限制因素如何影响示意的光合速率。',
    controls: [control('light', '相对光照', 0, 10, 1, 6, '数值越大表示光照越强'),
      control('co2', '相对二氧化碳供应', 0, 10, 1, 4, '其他条件保持相同', 1)],
    start: { light: 6, co2: 4 }, target: { light: 8, co2: 8 }, scenario: '二氧化碳供应较少', challenge: '同时增加供应',
    hint: '把光照和二氧化碳都调到 8。', principle: '光合作用利用光能，将二氧化碳和水转化为有机物并释放氧气。实际速率还受温度等因素影响。',
    mistake: '认为光越强，光合作用就会一直加快。', correction: '当其他因素成为限制时，继续增强光照未必提高速率。', example: '二氧化碳供应不足时，仅增加光照可能收效很小。',
    questions: [q('限制因素', '光照充足而二氧化碳供应不足时，哪种情况可能提高光合速率？', [['增加二氧化碳供应', '缓解当前限制可能提高速率。'], ['只增加光照', '光照已经充足，此时主要限制来自二氧化碳供应。'], ['停止光照', '缺少光能会限制光合作用。']], 0, '比较当前限制因素。'),
      q('光合产物', '光合作用把哪种能量主要储存在有机物中？', [['光能转化的化学能', '光能可转化为有机物中的化学能。'], ['直接储存热量', '有机物主要以化学能形式储能。'], ['声音的能量', '声音不是光合作用的能量来源。']], 0, '光能转化为化学能。')],
  },
  'bio-plant-transport': {
    subtitle: '改变光照和空气湿度，观察水从根到叶的示意运输。',
    controls: [control('light', '相对光照', 0, 10, 1, 5, '示意光照对气孔活动的影响'),
      control('humidity', '相对空气湿度', 0, 10, 1, 5, '越大表示空气越潮湿', 1)],
    start: { light: 5, humidity: 5 }, target: { light: 8, humidity: 2 }, scenario: '中等光照与湿度', challenge: '光照强、空气干燥',
    hint: '将光照调到 8，湿度调到 2。', principle: '蒸腾作用使水分从叶片散失，并有助于植物体内水分向上运输。实际过程还受温度、风和气孔状态影响。',
    mistake: '认为植物吸收的水都用于光合作用。', correction: '植物吸收的水有很大一部分通过蒸腾作用散失。', example: '在其他条件相近时，空气较干燥常有利于叶片水分散失。',
    questions: [q('空气湿度', '其他条件相同，空气更潮湿时蒸腾通常怎样变化？', [['减弱', '叶片与空气的水汽差通常变小。'], ['必然增强', '水汽差变小通常会减弱蒸腾。'], ['完全不受影响', '空气湿度会影响水汽扩散。']], 0, '关注叶片与空气的水汽差。'),
      q('水分路线', '植物体内水分向叶片运输主要经过什么组织？', [['导管', '导管是木质部的重要输水结构。'], ['筛管', '筛管主要运输有机物，向上输水主要经过导管。'], ['表皮', '表皮主要起保护作用，水分主要通过木质部运输。']], 0, '导管主要输送水和无机盐。')],
  },
  'bio-respiration': {
    subtitle: '比较氧气供应与能量需求，理解有氧呼吸需要氧气。',
    controls: [control('oxygen', '相对氧气供应', 0, 10, 1, 5, '仅表示示意的供应水平'),
      control('demand', '相对能量需求', 1, 10, 1, 7, '比较需求与有氧过程可提供的部分', 1)],
    start: { oxygen: 5, demand: 7 }, target: { oxygen: 9, demand: 7 }, scenario: '氧气供应受限', challenge: '提高氧气供应',
    hint: '保持需求为 7，将氧气供应调到 9。', principle: '有氧呼吸利用氧气分解有机物并释放能量。细胞在缺氧时的能量供应方式因生物和组织而异。',
    mistake: '认为植物只进行光合作用，不进行呼吸。', correction: '植物的活细胞也进行细胞呼吸。', example: '植物在白天和夜间都需要通过呼吸释放能量。',
    questions: [q('植物呼吸', '植物什么时候进行细胞呼吸？', [['仅夜间', '植物的活细胞白天也进行呼吸并释放能量。'], ['仅白天', '植物在夜间也需要通过呼吸作用释放能量。'], ['白天和夜间', '细胞呼吸持续为生命活动提供能量。']], 2, '光合作用与呼吸作用是不同过程。'),
      q('有氧呼吸', '有氧呼吸需要哪种物质参与？', [['氧气', '氧气参与有氧呼吸，帮助细胞从有机物中释放能量。'], ['阳光直接参与', '有氧呼吸不要求直接照光。'], ['叶绿素', '叶绿素主要参与光合作用。']], 0, '有氧呼吸利用氧气和有机物。')],
  },
  'bio-breathing': {
    subtitle: '调节膈肌运动进度，观察胸腔容积与空气进出的关系。',
    controls: [control('inhalation', '吸气运动进度', 0, 10, 1, 0, '0 为呼气末，10 为吸气末', 0, 'continuous')],
    start: { inhalation: 0 }, target: { inhalation: 10 }, scenario: '呼气末', challenge: '吸气末',
    hint: '将吸气运动进度调到 10。', principle: '吸气时膈肌收缩下降，胸腔容积增大，肺内气压短暂降低，空气进入肺。',
    mistake: '认为膈肌下降时胸腔容积变小。', correction: '膈肌收缩下降使胸腔容积增大。', example: '吸气时膈肌变平，呼气时膈肌舒张并向上拱起。',
    questions: [q('吸气时', '平静吸气时膈肌通常怎样变化？', [['收缩下降', '平静吸气时膈肌收缩并下降，胸腔容积增大。'], ['舒张上升', '膈肌舒张并向上拱起通常对应呼气过程。'], ['不运动', '膈肌参与呼吸运动，吸气时会收缩并下降。']], 0, '吸气时胸腔扩大。'),
      q('空气进入', '吸气过程中空气进入肺的直接原因是什么？', [['肺内气压短暂低于外界', '气体从较高压处流向较低压处。'], ['肺内气压高于外界', '肺内气压高于外界时，气体通常会向外流动。'], ['肺内完全没有气体', '肺内一直有气体，吸气由内外气压差推动。']], 0, '气压差推动气流。')],
  },
  'bio-circulation': {
    subtitle: '按路线观察血液经过心脏、肺和身体的循环过程。',
    controls: [control('stage', '观察路线阶段', 0, 3, 1, 0, '0 肺动脉，1 肺静脉，2 主动脉，3 体静脉', 0, 'discrete')],
    start: { stage: 0 }, target: { stage: 2 }, scenario: '心脏到肺', challenge: '心脏到身体',
    hint: '把路线阶段调到 2，观察体循环的起点。', principle: '肺循环连接心脏和肺，体循环连接心脏和身体各处。两条路线在心脏处相连。',
    mistake: '认为所有动脉都运输富含氧气的血液。', correction: '动脉把血液从心脏送出，肺动脉中的血液含氧相对较少。', example: '肺静脉把含氧相对较多的血液送回左心。',
    questions: [q('肺动脉', '肺动脉把血液送往哪里？', [['肺', '肺动脉从右心室通向肺。'], ['全身各处', '主要由体循环动脉输送。'], ['左心房', '肺静脉将血液从肺送回左心房。']], 0, '按血流方向区分动脉和静脉。'),
      q('肺静脉', '肺静脉中的血液流入哪里？', [['左心房', '肺静脉将含氧较多的血液送回左心房。'], ['右心室', '右心室将血液泵入肺动脉，流向肺部。'], ['主动脉', '主动脉接收左心室射出的血液。']], 0, '肺静脉连接肺与左心房。')],
  },
  'bio-reflex': {
    subtitle: '切换反射弧各阶段，观察刺激如何经过神经通路引起反应。',
    controls: [control('stage', '信号传递阶段', 0, 4, 1, 0, '依次查看感受器、传入、神经中枢、传出、效应器', 0, 'discrete')],
    start: { stage: 0 }, target: { stage: 4 }, scenario: '感受刺激', challenge: '产生反应',
    hint: '把信号传递阶段调到 4。', principle: '反射通过反射弧完成，典型脊髓反射包含感受器、传入神经、神经中枢、传出神经和效应器。',
    mistake: '认为所有反射都必须先由大脑有意识地下令。', correction: '部分反射可由脊髓等神经中枢参与完成，大脑也可接收相关信息。', example: '手遇到烫的物体时，缩手反射可先于有意识的感受发生。',
    questions: [q('反射弧顺序', '典型缩手反射中，信号从感受器之后首先传向哪里？', [['传入神经', '传入神经将信号送向神经中枢。'], ['效应器', '效应器接受传出神经的信号并产生反应。'], ['肌肉先收缩', '肌肉反应在传出信号之后。']], 0, '从感受器到传入神经，再到中枢。'),
      q('效应器', '缩手反射中，使手缩回的效应器主要是什么？', [['相关肌肉', '相关肌肉作为效应器，收缩后产生缩手动作。'], ['皮肤感受器', '皮肤感受器负责接收刺激，肌肉负责执行动作。'], ['传入神经', '传入神经负责传递信号。']], 0, '效应器执行反应。')],
  },
  'bio-genetics': {
    subtitle: '选择亲代基因型，查看单基因完全显性模型下的子代组合概率。',
    controls: [control('parentA', '亲代一基因型', 0, 2, 1, 1, '0 为 AA，1 为 Aa，2 为 aa', 0, 'discrete'),
      control('parentB', '亲代二基因型', 0, 2, 1, 1, '0 为 AA，1 为 Aa，2 为 aa', 1, 'discrete')],
    start: { parentA: 1, parentB: 1 }, target: { parentA: 1, parentB: 2 }, scenario: 'Aa 与 Aa', challenge: 'Aa 与 aa',
    hint: '保持亲代一为 1，把亲代二调到 2。', principle: '在单基因完全显性模型中，每个子代从双亲各获得一个等位基因。格子表示可能组合及其概率。',
    mistake: '认为 Aa 与 Aa 的四个子代一定恰好有一个 aa。', correction: '每次组合独立，1/4 是概率，不保证四个子代的实际比例。', example: 'Aa 与 Aa 组合时，AA、Aa、aa 的理论概率分别为 1/4、1/2、1/4。',
    questions: [q('隐性基因型', 'Aa 与 Aa 组合，子代为 aa 的理论概率是多少？', [['1/4', '四种等可能组合中有一种 aa。'], ['1/2', '两种杂合组合是 Aa。'], ['一定出现', '理论概率描述可能性，不能保证每组子代的实际结果。']], 0, '用组合格逐一计数。'),
      q('显性性状', '完全显性条件下，Aa 表现为哪种性状？', [['显性性状', '一个显性等位基因即可表现显性性状。'], ['隐性性状', '隐性性状通常需 aa。'], ['两者必然混合', '本模型假定完全显性，杂合个体表现为显性性状。']], 0, '先确认题目是否为完全显性。')],
  },
  'bio-food-chain': {
    subtitle: '调整初始能量和传递比例，比较食物链各营养级的能量。',
    controls: [control('energy', '生产者能量（示意单位）', 100, 1000, 100, 600, '仅用于演示能量逐级传递'),
      control('transfer', '各级传递比例（%）', 5, 20, 5, 10, '本模型假设每级比例相同', 1)],
    start: { energy: 600, transfer: 10 }, target: { energy: 800, transfer: 15 }, scenario: '初始能量链', challenge: '改变传递比例',
    hint: '将生产者能量调到 800，传递比例调到 15%。', principle: '能量沿食物链传递时逐级减少。传递效率会随生态系统和营养级而变化。',
    mistake: '认为能量在食物链中循环使用。', correction: '能量沿营养级单向流动并以热等形式散失，物质可以循环。', example: '草的能量只有一部分传递给草食动物。',
    questions: [q('能量传递', '生产者有 500 单位能量，按 10% 传给下一营养级，下一营养级有多少？', [['50', '500×10%=50。'], ['450', '450 是未传给下一营养级的部分。'], ['5000', '传递比例小于 1，下一营养级获得的能量会减少。']], 0, '用上一级能量乘传递比例。'),
      q('能量与物质', '生态系统中，哪项描述正确？', [['能量单向流动，物质可循环', '能量逐级散失，物质可反复利用。'], ['能量完全循环', '能量会以热等形式散失。'], ['物质不能循环', '物质可在生物与环境间循环。']], 0, '区分能量流动和物质循环。')],
  },
  'bio-population': {
    subtitle: '改变初始数量、环境容纳量与时间，观察简化的种群增长曲线。',
    controls: [control('initial', '初始种群数量', 20, 100, 20, 40, '模型假定初始数量不超过容纳量'),
      control('capacity', '环境容纳量 K', 100, 500, 50, 300, '资源条件允许的长期数量水平', 1),
      control('year', '观察时间（模型年）', 0, 20, 1, 8, '模型采用固定增长率', 2, 'continuous')],
    start: { initial: 40, capacity: 300, year: 8 }, target: { initial: 40, capacity: 300, year: 20 }, scenario: '增长过程', challenge: '观察长期变化',
    hint: '保持其他参数不变，将观察时间调到 20。', principle: '在简化的逻辑斯蒂模型中，种群接近环境容纳量时增长变慢。真实种群还会受多种因素影响。',
    mistake: '认为种群在有限资源下总是指数增长。', correction: '资源和空间有限时，增长通常受到限制。', example: '模型中的曲线随时间接近 K，增长速度逐渐降低。',
    questions: [q('容纳量', '模型中的 K 表示什么？', [['环境容纳量', 'K 表示模型环境可长期维持的数量水平。'], ['初始数量', '初始数量由另一个参数给出。'], ['每年增加数量', '增长量会随种群数量变化。']], 0, 'K 与环境条件有关。'),
      q('接近 K', '在该模型中，种群接近 K 时增长速度怎样？', [['趋于减慢', '接近环境容纳量时，资源限制使种群增长趋缓。'], ['无限加快', '模型中的增长会受到限制。'], ['必然立刻灭绝', '接近 K 不意味着灭绝。']], 0, '观察曲线末端的斜率。')],
  },
  'bio-selection': {
    subtitle: '改变两种可遗传变异的初始比例与存活比例，观察下一阶段的组成。',
    controls: [control('variant', '变异 A 初始比例（%）', 0, 100, 10, 50, '其余个体为变异 B'),
      control('surviveA', 'A 的示意存活比例（%）', 0, 100, 10, 80, '固定环境下的假设值', 1),
      control('surviveB', 'B 的示意存活比例（%）', 0, 100, 10, 40, '模型假设存活者繁殖贡献相同', 2)],
    start: { variant: 50, surviveA: 80, surviveB: 40 }, target: { variant: 50, surviveA: 40, surviveB: 80 }, scenario: 'A 存活比例较高', challenge: '改变环境条件',
    hint: '将 A 的存活比例调到 40%，B 调到 80%。', principle: '自然选择可使有利于特定环境的可遗传变异在种群中变得更常见。结果取决于环境和繁殖等条件。',
    mistake: '认为个体为了适应环境会主动产生需要的遗传变异。', correction: '变异先存在，环境影响不同变异个体的生存和繁殖。', example: '环境改变后，原本较有利的变异也可能不再有利。',
    questions: [q('自然选择', '自然选择作用后，什么可能发生变化？', [['种群中可遗传变异的比例', '差异生存和繁殖可改变变异比例。'], ['每个个体主动改变基因', '个体不会因为需要而定向改变基因。'], ['所有变异立即消失', '自然选择不保证所有变异消失。']], 0, '观察种群组成的变化。'),
      q('环境变化', '一种变异在不同环境中一定同样有利吗？', [['不一定', '变异的相对优势取决于环境。'], ['一定', '环境改变可能改变相对优势。'], ['无法遗传才有利', '遗传性与相对优势是不同问题。']], 0, '有利与否取决于具体环境。')],
  },
};

const createCanvas = (id: BiologyId) => lazyCanvas(() => import('../../engines/BiologyCanvas')
  .then((m) => m.createBiologyCanvas(id)));

function makeTrap(id: string, question: Question): TrapQuestion {
  return { id, title: question.title, question: question.prompt, shieldTip: question.tip,
    options: question.choices.map(([label, diagnosis], index) => ({ id: String.fromCharCode(65 + index),
      label, diagnosis, isCorrect: index === question.correct,
      ...(index === question.correct ? {} : { trapTag: question.title }), })) };
}

export const BIOLOGY_MODULES: TopicModule[] = BIOLOGY_CATALOG.map((meta) => {
  const lesson = lessons[meta.id];
  return {
    ...meta, subtitle: lesson.subtitle, params: lesson.controls,
    presets: [
      { id: meta.id + '-start', label: lesson.scenario, emoji: '🌿', values: lesson.start, note: lesson.principle },
      { id: meta.id + '-target', label: lesson.challenge, emoji: '🔎', values: lesson.target, note: lesson.principle },
    ],
    quests: [{ id: meta.id + '-q1', level: 1, title: lesson.challenge, story: lesson.subtitle,
      goalHint: lesson.hint, initialParams: lesson.start,
      checkSuccess: (p: Values) => Object.entries(lesson.target).every(([key, value]) => p[key] === value),
      liveProgressHint: () => lesson.hint, encouragement: '完成观察！' + lesson.principle, plainExplanation: lesson.principle }],
    pitfalls: [{ id: meta.id + '-p1', tag: '易混淆', title: '常见认识误区', wrongHabit: lesson.mistake,
      rightUnderstanding: lesson.correction, exampleCase: lesson.example, demoParams: lesson.target }],
    traps: lesson.questions.map((question, index) => makeTrap(meta.id + '-t' + (index + 1), question)),
    summaryPoints: [lesson.principle, lesson.correction, lesson.example],
    CanvasComponent: createCanvas(meta.id),
  };
});
