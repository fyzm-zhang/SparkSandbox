import type { QuestChallenge, TrapQuestion, TopicModule } from '../types/sandbox';

function quest(
  id: string, level: number, title: string, story: string,
  start: Record<string, number>, target: Record<string, number>,
  hint: string, explanation: string
): QuestChallenge {
  return {
    id, level, title, story, goalHint: hint, initialParams: start,
    checkSuccess: (p) => Object.entries(target).every(([key, value]) => p[key] === value),
    liveProgressHint: () => hint,
    encouragement: '完成了！' + explanation,
    plainExplanation: explanation,
  };
}

type Choice = [label: string, diagnosis: string];
function question(
  id: string, title: string, prompt: string, choices: Choice[], correct: number,
  tip: string, retry?: { question: string; choices: Choice[]; correct: number }
): TrapQuestion {
  const options = (items: Choice[], answer: number) => items.map(([label, diagnosis], i) => ({
    id: String.fromCharCode(65 + i), label, diagnosis, isCorrect: i === answer,
    ...(i === answer ? {} : { trapTag: '解题思路需要再检查' }),
  }));
  return {
    id, title, question: prompt, options: options(choices, correct), shieldTip: tip,
    ...(retry ? { retryVariant: {
      question: retry.question, options: options(retry.choices, retry.correct), shieldTip: tip,
    } } : {}),
  };
}

const extraQuests: Record<string, QuestChallenge[]> = {
  'g3-fraction-intro': [
    quest('g3-fp-q2', 2, '同样切法，谁吃得多？',
      '两张一样大的披萨都切成 5 份。左边取 3 份，请把右边调成 4 份。',
      { d1: 5, n1: 3, d2: 5, n2: 2 }, { d1: 5, n1: 3, d2: 5, n2: 4 },
      '保持两边分母为 5，把右边分子调成 4。', '分母相同，取的份数越多，分数越大。'),
    quest('g3-fp-q3', 3, '分得越细，每份越小',
      '左边披萨取 2/6，右边也取 2 份。把右边改成平均分成 4 份，比较大小。',
      { d1: 6, n1: 2, d2: 5, n2: 2 }, { d1: 6, n1: 2, d2: 4, n2: 2 },
      '保持左边 2/6，右边分母改成 4，分子保持 2。', '同样取 2 份，分母越大，每份越小。'),
  ],
  'g7-linear-system': [
    quest('g7-ls-q2', 2, '让两条直线重合',
      '蓝线是 y=x+1。保持蓝线不变，把红线调成同一条直线，观察解的个数。',
      { k1: 1, b1: 1, k2: -1, b2: 3 }, { k1: 1, b1: 1, k2: 1, b2: 1 },
      '把红线斜率和截距都调成 1。', '两条直线重合时，每个线上点都满足两个方程，有无数个解。'),
    quest('g7-ls-q3', 3, '找回交点 (1, 2)',
      '蓝线保持 y=x+1，红线斜率保持 -1。调节红线截距，让两线交于 (1, 2)。',
      { k1: 1, b1: 1, k2: -1, b2: 2 }, { k1: 1, b1: 1, k2: -1, b2: 3 },
      '保持其他参数不变，把红线截距调成 3。', '交点同时满足两个方程，代入 x=1 可得 y=2。'),
  ],
  'phy8-lever-pulley': [
    quest('phy8-lv-q2', 2, '挂远一点，拉力小多少？',
      '保持竖直拉动，把右侧挂点从第 4 格移到第 6 格，观察拉力。',
      { dRight: 4, angleDeg: 90 }, { dRight: 6, angleDeg: 90 },
      '保持 90°，将右侧挂点调到第 6 格。', '力臂为 6 格时，平衡所需拉力为 24÷6=4 N。'),
    quest('phy8-lv-q3', 3, '短力臂斜拉挑战',
      '右侧挂点固定在第 3 格，将拉力角度调到 30°，观察真实力臂。',
      { dRight: 3, angleDeg: 90 }, { dRight: 3, angleDeg: 30 },
      '保持挂点为 3 格，把角度调到 30°。', '真实力臂为 3×sin30°=1.5 格，所需拉力为 16 N。'),
  ],
};

const extraTraps: Record<string, TrapQuestion[]> = {
  'g3-fraction-intro': [
    question('g3-fp-tr2', '同分母比较', '同样大的两张饼，3/8 和 5/8 哪个更大？', [
      ['3/8', '每份一样大，5 份比 3 份多。'], ['5/8', '分母相同，5 大于 3。'],
      ['一样大', '分母一样，每份一样大，每份大小相同，但两边取的份数不同。'],
    ], 1, '同分母时比分子。', {
      question: '同样大的饼，2/7 和 4/7 哪个更大？',
      choices: [['4/7', '同样大小的饼，4 份比 2 份多。'], ['2/7', '分母相同，要比较两个分子的大小。'], ['一样大', '每份大小相同，但两边取的份数不同。']], correct: 0,
    }),
    question('g3-fp-tr3', '同分子比较', '同样大的饼，1/6 和 1/4 哪个更大？', [
      ['1/6', '同样大的饼分得越多，每份就越小。'], ['一样大', '虽然都取一份，每份大小不同。'],
      ['1/4', '平均分成 4 份时，每份比 6 份时大。'],
    ], 2, '同分子时，分母越大，每份越小。', {
      question: '同样大的饼，2/5 和 2/7 哪个更大？',
      choices: [['2/5', '分成 5 份时每份较大。'], ['2/7', '分成 7 份时每份较小。'], ['一样大', '分母不同，每份大小不同。']], correct: 0,
    }),
  ],
  'g7-linear-system': [
    question('g7-ls-tr2', '平行线与方程组', '方程组 y=2x+1，y=2x-3 有几个解？', [
      ['无数个', '斜率相同但截距不同，两线不重合。'], ['没有解', '两条直线平行，没有交点。'],
      ['一个', '斜率相同且截距不同，直线不会相交。'],
    ], 1, '斜率相同、截距不同的两条直线平行。', {
      question: 'y=-x+2 与 y=-x+2 对应的方程组有几个解？',
      choices: [['一个', '两条线完全重合，所以有无数个公共点。'], ['无数个', '线上每个点都满足两个方程。'], ['没有解', '重合的直线上有无数个公共点。']], correct: 1,
    }),
    question('g7-ls-tr3', '交点坐标', '直线 y=x+1 与 y=-x+3 的交点是？', [
      ['(2, 1)', '代入第一式不能得到 y=1。'], ['(0, 3)', '这个点只在第二条线上。'],
      ['(1, 2)', '令 x+1=-x+3，得到 x=1，y=2。'],
    ], 2, '交点坐标要同时满足两个方程。', {
      question: 'y=x 与 y=-x+4 的交点是？',
      choices: [['(2, 2)', '令 x=-x+4，得 x=2。'], ['(4, 0)', '这个点不在 y=x 上。'], ['(0, 4)', '这个点不在 y=x 上。']], correct: 0,
    }),
  ],
  'phy8-lever-pulley': [
    question('phy8-lv-tr2', '力臂的定义', '支点到拉力作用点的距离为 4 格，拉力与杠杆夹角为 30°，力臂是多少？', [
      ['4 格', '4 格是支点到作用点的距离，斜拉时要取垂直距离。'],
      ['2 格', '力臂为 4×sin30°=2 格。'], ['8 格', '垂直距离不会超过支点到作用点的距离。'],
    ], 1, '力臂是支点到力的作用线的垂直距离。', {
      question: '作用点距支点 6 格，拉力与杠杆垂直，力臂是多少？',
      choices: [['3 格', '垂直拉动时力臂等于距离。'], ['6 格', '垂直拉动时力臂为 6 格。'], ['12 格', '力臂不会超过作用点距离。']], correct: 1,
    }),
    question('phy8-lv-tr3', '平衡时的拉力', '左侧阻力 6 N，力臂 4 格。右侧力臂 3 格，平衡时动力多大？', [
      ['8 N', '由 6×4=F×3，得到 F=8 N。'], ['4.5 N', '应当用阻力矩除以动力臂。'],
      ['6 N', '两侧力臂不同，拉力也不同。'],
    ], 0, '动力×动力臂=阻力×阻力臂。', {
      question: '阻力 10 N、阻力臂 2 格，动力臂 4 格，动力多大？',
      choices: [['20 N', '应计算 10×2÷4。'], ['5 N', '10×2÷4=5 N。'], ['8 N', '平衡时应先计算力矩，力臂不能直接相减。']], correct: 1,
    }),
  ],
  'quadratic-fountain': [
    question('qf-tr3', '读出顶点', '抛物线 y=-3(x+2)²+5 的顶点是？', [
      ['(2, 5)', '括号为零时 x=-2。'], ['(-2, 5)', '令 x+2=0，得到顶点 (-2, 5)。'],
      ['(-2, -5)', '括号外的 +5 表示向上平移。'],
    ], 1, '顶点式 y=a(x-h)²+k 的顶点是 (h,k)。', {
      question: 'y=2(x-4)²-3 的顶点是？',
      choices: [['(-4, -3)', '令 x-4=0 得 x=4。'], ['(4, 3)', '括号外的常数是 -3，顶点纵坐标为 -3。'], ['(4, -3)', '令括号为零得到 x=4，顶点横坐标为 4。']], correct: 2,
    }),
  ],
};

function retry(prompt: string, choices: Choice[], correct: number): NonNullable<TrapQuestion['retryVariant']> {
  const q = question('retry', '', prompt, choices, correct, '结合每个选项的解释检查思路。');
  return { question: q.question, options: q.options, shieldTip: q.shieldTip };
}

const originalRetries: Record<string, NonNullable<TrapQuestion['retryVariant']>> = {
  'g3-fp-tr1': retry('把一张纸分成 4 块，哪种情况每块都是整张的 1/4？', [
    ['4 块大小相同', '平均分成 4 份，每份是 1/4。'],
    ['只要剪成 4 块就行', '只有分成大小相同的 4 块，每块才是四分之一。'],
    ['剪 4 刀得到 5 块', '剪 4 刀通常得到 5 段，份数和刀数不同。'],
  ], 0),
  'g7-ls-tr1': retry('把 (x+1)/2 - 1 = x/3 两边乘 6，得到哪一式？', [
    ['3(x+1)-1=2x', '常数 -1 也要乘 6。'],
    ['3(x+1)-6=2x', '等式左右两边的每一项都要乘 6。'],
    ['3x+1-6=2x', '3 要乘括号里的每一项。'],
  ], 1),
  'phy8-lv-tr1': retry('忽略绳重和摩擦，同一动滑轮提升更重的物体，机械效率怎样变化？', [
    ['升高', '动滑轮自重不变，有用功占比增大。'],
    ['降低', '有用功占比随重物增大而增大。'],
    ['不变', '效率与重物和动滑轮的重力比有关。'],
  ], 0),
  'qf-tr1': retry('将 y=3x² 向左平移 2 个单位，再向上平移 1 个单位，得到什么？', [
    ['y=3(x-2)²+1', '向左平移时括号内加 2。'],
    ['y=3(x+2)²+1', '左移写 x+2，上移加 1。'],
    ['y=3x²-2+1', '左右平移要改括号内的 x。'],
  ], 1),
  'qf-tr2': retry('若 y=(m-2)x^(m²-2) 是二次函数，m 是多少？', [
    ['m=2', '当 m=2 时，二次项前面的系数变成零。'],
    ['m=±2', '还要排除让二次项系数为零的值。'],
    ['m=-2', '指数为 2，系数也不为零。'],
  ], 2),
};

export function addCorePractice(mod: TopicModule): TopicModule {
  return {
    ...mod,
    quests: [...mod.quests, ...(extraQuests[mod.id] ?? [])],
    traps: [...mod.traps, ...(extraTraps[mod.id] ?? [])].map((trap) => ({
      ...trap, retryVariant: trap.retryVariant ?? originalRetries[trap.id],
    })),
  };
}
