import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createPhysicsOpticsThermalCanvas = (...args: Parameters<typeof import('../../engines/PhysicsOpticsThermalCanvas').createPhysicsOpticsThermalCanvas>) =>
  lazyCanvas(() => import('../../engines/PhysicsOpticsThermalCanvas').then((m) => m.createPhysicsOpticsThermalCanvas(...args)));
const createPhysicsElectricityCanvas = (...args: Parameters<typeof import('../../engines/PhysicsElectricityCanvas').createPhysicsElectricityCanvas>) =>
  lazyCanvas(() => import('../../engines/PhysicsElectricityCanvas').then((m) => m.createPhysicsElectricityCanvas(...args)));

const SpecificHeatCanvas = createPhysicsOpticsThermalCanvas('specific-heat-compare');
const DynamicCircuitCanvas = createPhysicsElectricityCanvas('dynamic-rheostat-circuit');
const BulbPowerCanvas = createPhysicsElectricityCanvas('bulb-brightness-power');
const HomeSafetyCanvas = createPhysicsElectricityCanvas('home-circuit-safety');
const ElectromagnetCanvas = createPhysicsElectricityCanvas('electromagnet-motor-gen');

export const GRADE_9_PHYSICS_MODULES: TopicModule[] = [
  {
    id: 'phy9-heat-engine',
    gradeId: 'G9',
    subject: '初中物理',
    grade: '九年级',
    chapter: '第十三、十四章 · 内能、比热容与热机',
    title: '比热容吸热比赛 · 水与油双烧杯加热台',
    subtitle: '相同酒精灯烧水和烧油3分钟，油更烫，所以油吸收的热量比水多吗？看清“加热时间=吸热多少”！',
    params: [
      { key: 'heatTime', symbol: 't', label: '两盏相同酒精灯加热时间(min)', description: '加热时间相同 = 两杯液体吸收热量 Q 完全相同！', min: 1, max: 5, step: 1, defaultValue: 3, color: '#e11d48' },
      { key: 'mass', symbol: 'm', label: '两杯液体共同质量 (kg)', description: '控制变量：水和食用油的质量必须相等', min: 1, max: 2, step: 0.5, defaultValue: 1, color: '#0284c7' },
    ],
    presets: [
      { id: 'sh-3min', label: '1kg水与油同烧3分钟', emoji: '🔥', values: { heatTime: 3, mass: 1 }, note: '同样烧3分钟（吸热 Q水 = Q油），食用油飙到 68℃，水才到 44℃——水升温慢说明水吸热本领（比热容）更大！' },
    ],
    quests: [
      {
        id: 'phy9-sh-q1',
        level: 1,
        title: '把 1kg 食用油加热到 100℃ 并对比同吸热下的水温',
        story: '保持质量 m = 1kg，拉动加热时间让右侧食用油升到 100℃，看看吸收了完全相同热量的左侧纯净水才多少度！',
        goalHint: '令质量 mass = 1kg，调节加热时间使油温达到 100℃（t=5min）',
        initialParams: { heatTime: 2, mass: 1 },
        checkSuccess: ({ heatTime, mass }) => Math.abs(mass - 1) < 0.05 && heatTime === 5,
        liveProgressHint: () => '把红色加热时间推到 5 分钟观察两支温度计！',
        encouragement: '油已经升了 80℃ 到 100℃，而水吃了同样多的热量只升了 40℃ 到 60℃！这就是为什么汽车发动机和暖气片全用“水”来做冷却/取暖介质！',
        plainExplanation: '中考必考转换法：在这道实验里，我们没法直接拿尺子量热量 Q，而是用【相同的加热器加热时间的长短】来代表吸收热量 Q 的多少——时间一样长，吸热就一定一样多！',
      },
    ],
    pitfalls: [
      {
        id: 'phy9-sh-pf1',
        tag: '高频陷阱',
        title: '温度、内能、热量三大概念混用——看到“物体含有多少热量”没打叉！',
        wrongHabit: '判断题：“100℃的沸水比20℃的冷水含有的热量多”——看着挺顺眼就判对！',
        rightUnderstanding: '① “热量”是热传递过程中转移的能量，是个动词过程量，只能说“吸收/放出热量”，【凡是写“具有热量、含有热量”的句子100%必错】！② 一切物体（包括 -50℃ 的冰块）分子都在动，都具有内能！③ 物体吸热温度不一定升高（如晶体熔化、水沸腾时吸热内能变大但温度不变）！',
        exampleCase: '热机附加必背数字：四冲程汽油机 1 个工作循环 = 4 个冲程 = 活塞往复 2 次 = 曲轴飞轮转 2 圈 = 对外做功 1 次（记“4-2-2-1”口诀）！',
      },
    ],
    traps: [
      {
        id: 'phy9-sh-tr1',
        title: '“温度看吸热多少”实验转换陷阱',
        question: '用两个完全相同的电加热器，分别给质量相等的水和煤油加热相同的时间（均未沸腾），发现煤油升高的温度比水高。在此过程中，谁吸收的热量更多？',
        demoParams: { heatTime: 4, mass: 1 },
        options: [
          {
            id: 'A',
            label: '煤油吸收的热量更多（因为煤油温度升得更高）',
            isCorrect: false,
            trapTag: '把温度升高快慢误当吸热多少陷阱',
            diagnosis: '掉进比热容实验第一大坑啦！两个电加热器一模一样、通电加热时间也一模一样，它们吐出来的热量怎么会偏心呢？吸热多少只看【加热时间】，不看谁更烫！',
          },
          {
            id: 'B',
            label: '水吸收的热量更多（因为水的比热容比煤油大）',
            isCorrect: false,
            trapTag: '忘记温差不同乱套比热容大小陷阱',
            diagnosis: '如果是“把水和煤油升高相同的温度”，确实水要烧更久吸热更多；但本题明确说了【加热相同的时间】，加热器供热相等！',
          },
          {
            id: 'C',
            label: '水和煤油吸收的热量一样多',
            isCorrect: true,
            diagnosis: '实验逻辑满分！相同热源加热相同时间 ⇒ Q水 = Q煤油，煤油更烫恰恰证明煤油比热容更小！',
          },
        ],
        shieldTip: '比热容实验盯紧一个词：只要“相同加热器加热时间相同”，吸收的热量 Q 就绝对相等！',
      },
      {
        id: 'phy9-sh-tr2',
        title: '内能、温度与热量三兄弟文字陷阱',
        question: '关于温度、热量和内能，下列说法中【正确】的是？',
        options: [
          {
            id: 'A',
            label: '温度越高的物体，含有的热量一定越多',
            isCorrect: false,
            trapTag: '“含有热量”病句陷阱',
            diagnosis: '抓到禁词“含有热量”！热量不能“含有/具有”，只能“吸收/放出”！',
          },
          {
            id: 'B',
            label: '物体吸收了热量，它的温度一定会升高',
            isCorrect: false,
            trapTag: '忽略晶体熔化吸热不升温反例陷阱',
            diagnosis: '想想八年级的 0℃ 冰块熔化成 0℃ 水：一直在吸热，内能变大了，但温度一直是 0℃ 没升高哦！',
          },
          {
            id: 'C',
            label: '0℃ 的冰块也有内能，且熔化成 0℃ 的水时内能增大',
            isCorrect: true,
            diagnosis: '滴水不漏！一切物体在任何温度下都有内能，0℃冰吸热化为0℃水，温度不变但吸收了热量，内能增大！',
          },
        ],
        shieldTip: '见“含有热量”秒杀判错；见“吸热必升温”举晶体熔化反例判错！',
      },
    ],
    summaryPoints: [
      '吸放热公式：Q = cmΔt；水比热容最大（4.2×10³ J/(kg·℃)），故沿海昼夜温差小、用水作暖气和冷却液。',
      '改变内能两种方式：做功（能量转化，如压缩冲程机械能→内能）与热传递（能量转移，从高温传向低温，而非从内能多传向内能少！）。',
      '四冲程汽油机飞轮转速若为 1800 r/min = 30 r/s（即每秒转 30 圈），按“2圈做功1次”知每秒对外做功 15 次、完成 60 个冲程！',
    ],
    CanvasComponent: SpecificHeatCanvas,
  },

  {
    id: 'phy9-ohm-circuit',
    gradeId: 'G9',
    subject: '初中物理',
    grade: '九年级',
    chapter: '第十七章 · 欧姆定律与动态电路',
    title: '欧姆定律与滑动变阻器 · 动态分压电路台',
    subtitle: '滑片 P 往右移，电流表变小，为什么电压表 V₂ 反而变大了？亲手拉滑片看清串联抢电压规律',
    params: [
      { key: 'u', symbol: 'U', label: '电源总电压 (V)', description: '电源保持恒定电压', min: 6, max: 18, step: 3, defaultValue: 12, color: '#e11d48' },
      { key: 'r1', symbol: 'R₁', label: '定值电阻 R₁ (Ω)', description: '自身阻值不随电压电流改变', min: 5, max: 20, step: 5, defaultValue: 10, color: '#2563eb' },
      { key: 'r2', symbol: 'R₂', label: '滑动变阻器接入阻值 (Ω)', description: '拖动滑片 P 改变 R₂ 大小，观察三块电表联动', min: 2, max: 30, step: 2, defaultValue: 10, color: '#d97706' },
    ],
    presets: [
      { id: 'oc-equal', label: 'R₁=R₂=10Ω 平分12V(各6V)', emoji: '⚖️', values: { u: 12, r1: 10, r2: 10 }, note: '串联分压与电阻成正比：两电阻都是10Ω，一人分一半 6.0V，电流 0.60A！' },
      { id: 'oc-big', label: '滑片右移 R₂=30Ω(抢走9V!)', emoji: '📈', values: { u: 12, r1: 10, r2: 30 }, note: 'R₂ 调大到 30Ω（是R₁的3倍）：电流降到 0.30A，V₁ 降到 3.0V，而变阻器 V₂ 反而涨到 9.0V（串反并同/大电阻抢大电压）！' },
    ],
    quests: [
      {
        id: 'phy9-oc-q1',
        level: 1,
        title: '调滑片让滑动变阻器分走总电压的 2/3（8V）',
        story: '保持电源 U = 12V、定值电阻 R₁ = 10Ω，请移动滑动变阻器 R₂ 使其两端电压 V₂ 恰好达到 8.0V！',
        goalHint: '保持 U=12V, R₁=10Ω，调节 R₂ 使 V₂ = 8.0V（此时 V₁=4.0V）',
        initialParams: { u: 12, r1: 10, r2: 6 },
        checkSuccess: ({ u, r1, r2 }) => u === 12 && r1 === 10 && r2 === 20,
        liveProgressHint: ({ r2 }) => `V₁ 分 4V、V₂ 分 8V（电压比 1:2），串联分压比等于电阻比，R₁=10Ω 则 R₂ 应调为多少？（当前 ${r2}Ω）`,
        encouragement: '秒懂串联分压法宝！U₁ : U₂ = R₁ : R₂ = 10 : 20 = 1 : 2，口算直接出 4V 和 8V！',
        plainExplanation: '还有一个中考压轴神结论：不管滑片怎么滑，【电压表 V₂ 的变化量 ΔU₂】与【电压表 V₁ 的变化量 ΔU₁】绝对值永远相等（一个少 2V 另一个就多 2V），所以 ΔU₂ / ΔI = ΔU₁ / ΔI = 定值电阻 R₁！',
      },
    ],
    pitfalls: [
      {
        id: 'phy9-oc-pf1',
        tag: '高频陷阱',
        title: '看到变形公式 R = U/I，就误以为“导体的电阻与两端电压成正比，与电流成反比”！',
        wrongHabit: '数学思维惯性：分子越大分式越大，所以电压变大电阻就变大！',
        rightUnderstanding: '电阻 R 是导体本身阻碍电流的性质，只由【材料、长度、横截面积（和温度）】决定！同一根 10Ω 定值电阻，加 10V 电压它是 10Ω，加 20V 它是 10Ω，哪怕断电拔下来（U=0V, I=0A），它躺在盒子里依然是 10Ω！',
        exampleCase: '和密度 ρ=m/V 一模一样：能用 U/I 算电阻，但电阻绝不随 U、I 变化！',
      },
    ],
    traps: [
      {
        id: 'phy9-oc-tr1',
        title: '断电后“电阻变零”经典概念陷阱',
        question: '一段导体两端加 6V 电压时，通过它的电流为 0.3A；若将它两端的电压降为 0V（断开电源），此时该导体的电流和电阻分别是多少？',
        options: [
          {
            id: 'A',
            label: '电流为 0A，电阻也为 0Ω',
            isCorrect: false,
            trapTag: '误以为电阻随电压归零而消失陷阱',
            diagnosis: '全国初三电学第一概念大坑！不通电要是电阻就变成 0Ω，那断电的铜线岂不是全变成超导体了？！电阻是导体固有属性，算出 6V÷0.3A=20Ω 后，断电它依然是 20Ω！',
          },
          {
            id: 'B',
            label: '电流为 0A，电阻仍为 20Ω',
            isCorrect: true,
            diagnosis: '概念稳如磐石！无电压故无电流(0A)，但导体材料长短粗细没变，固有阻值依然是 20Ω！',
          },
          {
            id: 'C',
            label: '电流为 0A，电阻变为无穷大（因为断开了电源）',
            isCorrect: false,
            trapTag: '把开关空气断路电阻误当导体自身电阻陷阱',
            diagnosis: '很容易混淆的细节！断开电源确实让开关空气隙处电阻极大，但题目问的是【那段导体本身】的电阻！那截电阻丝的材料、长度和横截面积都没变，自身阻值依然是6V÷0.3A=20Ω！',
          },
        ],
        shieldTip: '欧姆定律因果严：只能说“电流与电压成正比、与电阻成反比”，绝不能倒过来说“电阻与电压成正比”！',
      },
    ],
    summaryPoints: [
      '欧姆定律 I = U/R（同体性、同时性）；串联总电阻越串越大 R = R₁+R₂，串联分压 U₁:U₂ = R₁:R₂。',
      '并联总电阻越并越小（小于最小的那支电阻！1/R = 1/R₁ + 1/R₂），并联分流 I₁:I₂ = R₂:R₁（反比）。',
      '伏安法探究“电流与电阻关系”时：换用更大定值电阻后，必须把变阻器阻值【同步调大】才能把定值电阻两端电压拉回原来的控制定值！（“换大调大”口诀）。',
    ],
    CanvasComponent: DynamicCircuitCanvas,
  },

  {
    id: 'phy9-electric-power',
    gradeId: 'G9',
    subject: '初中物理',
    grade: '九年级',
    chapter: '第十八章 · 电功率与焦耳定律',
    title: '灯泡明暗大反转 · 串联3W比6W更亮实验室',
    subtitle: '标“6V 3W”的甲灯和标“6V 6W”的乙灯串联起来，谁更亮？切一下串联开关，颠覆你的直觉！',
    params: [
      { key: 'connMode', symbol: '接', label: '两灯连接方式切换', description: '1 = 并联接在电源上 ｜ 0 = 串联接在电源上', min: 0, max: 1, step: 1, defaultValue: 1, color: '#0284c7' },
      { key: 'u', symbol: 'U', label: '电源总电压 (V)', description: '调节电源电压观察两灯实际电功率 P实', min: 3, max: 6, step: 1, defaultValue: 6, color: '#e11d48' },
    ],
    presets: [
      { id: 'bp-par', label: '并联在6V：6W乙灯更亮', emoji: '💡', values: { connMode: 1, u: 6 }, note: '并联电压相等(6V)：甲灯实功 3W，乙灯实功 6W，正常发光乙灯亮一倍！' },
      { id: 'bp-ser', label: '串联在6V：3W甲灯逆袭亮一倍!', emoji: '🔥', values: { connMode: 0, u: 6 }, note: '串联电流相等(I=6/(12+6)=1/3 A)：根据 P=I²R，细丝大电阻的甲灯(12Ω)实功 1.33W，反超粗丝小电阻乙灯(6Ω)的 0.67W 整整一倍！' },
    ],
    quests: [
      {
        id: 'phy9-bp-q1',
        level: 1,
        title: '亲手触发“3W灯在串联电路里逆袭6W灯”',
        story: '现在两灯并联在6V电源上，6W的乙灯更亮。请把连接方式切换到【串联（connMode=0）】，见证谁的实际电功率更大！',
        goalHint: '将连接方式滑块 connMode 切换到 0（串联）',
        initialParams: { connMode: 1, u: 6 },
        checkSuccess: ({ connMode }) => connMode === 0,
        liveProgressHint: () => '把蓝色滑块「两灯连接方式切换」向左拉到 0（串联）！',
        encouragement: '见证逆袭！因为由 R = U额²/P额 算出：3W甲灯电阻 12Ω > 6W乙灯电阻 6Ω；串联同流看 P=I²R，电阻大的甲灯抢走双倍电压双倍功率！',
        plainExplanation: '记住中考灯泡题两步破敌：① 拿到铭牌“6V 3W”第一件事先用 I额=P/U 和 R=U²/P 把【额定电流】和【灯丝电阻】写在草稿纸上；② 比亮暗只比 P实（串联用 I²R 电阻大亮，并联用 U²/R 电阻小亮）！',
      },
    ],
    pitfalls: [
      {
        id: 'phy9-bp-pf1',
        tag: '高频陷阱',
        title: '两只不同规格灯泡【串联】求允许加的最大电源电压，误把两灯额定电压直接相加！',
        wrongHabit: '甲灯“6V 3W”(I额=0.5A, R=12Ω) 与乙灯“6V 6W”(I额=1A, R=6Ω) 串联，以为最大总电压是 6V + 6V = 12V！',
        rightUnderstanding: '如果加 12V，电流 = 12/(12+6) = 0.67A，超过了甲灯能承受的 0.5A，甲灯当场烧断！串联电流处处相等，必须【迁就额定电流较小的弱者（Imax = 0.5A）】，最大总电压 = 0.5A × (12+6)Ω = 9V！',
        exampleCase: '串联迁就小电流，并联迁就小电压（两灯并联最大电压取两额定电压中的较小者）！',
      },
    ],
    traps: [
      {
        id: 'phy9-bp-tr1',
        title: '串联灯泡谁更亮反直觉陷阱',
        question: '将标有“220V 40W”的甲白炽灯和标有“220V 100W”的乙白炽灯【串联】后接在 220V 的家庭电路中（假设灯丝电阻不变），哪只灯更亮？',
        demoParams: { connMode: 0, u: 6 },
        options: [
          {
            id: 'A',
            label: '100W 的乙灯更亮（因为100W瓦数更大）',
            isCorrect: false,
            trapTag: '把额定功率当实际功率且忽略串联分压陷阱',
            diagnosis: '掉进电功率第一大坑啦！100W 只是它在 220V 下单独工作时的额定功率！由 R=U²/P 知 40W 灯丝更细电阻更大(1210Ω vs 484Ω)，串联电流相等看 P=I²R，电阻大的 40W 甲灯分走大部分电压，反而亮得多！',
          },
          {
            id: 'B',
            label: '40W 的甲灯更亮',
            isCorrect: true,
            diagnosis: '电学高手！R甲 > R乙，串联电流相同由 P=I²R 知 P甲实 > P乙实，40W甲灯更亮！',
          },
          {
            id: 'C',
            label: '两只灯一样亮（因为串联电流处处相等）',
            isCorrect: false,
            trapTag: '误以为电流相等实际功率就相等陷阱',
            diagnosis: '串联电流I确实处处相等，但决定灯泡亮度的是【实际电功率P=I²R】，不单看电流！40W甲灯电阻(1210Ω)是100W乙灯(484Ω)的2.5倍，同电流下甲灯实际功率大得多！',
          },
        ],
        shieldTip: '同额定电压两灯：瓦数小的电阻大；并联大瓦亮，串联小瓦亮！',
      },
      {
        id: 'phy9-bp-tr2',
        title: '两灯串联安全最大电压“烧灯泡”陷阱',
        question: '灯 L₁ 标有“6V 3W”（I额₁=0.5A, R₁=12Ω），灯 L₂ 标有“6V 6W”（I额₂=1A, R₂=6Ω）。把它们串联起来，在保证两灯都不损坏的前提下，电源电压最大只能是多少伏？',
        options: [
          {
            id: 'A',
            label: '6V + 6V = 12V',
            isCorrect: false,
            trapTag: '无视额定电流上限直接累加额定电压陷阱',
            diagnosis: '啪！L₁ 烧毁啦！加 12V 时电流达到 12÷18 = 0.67A > 0.5A，脆弱的 L₁ 承受不住 0.67A 电流！',
          },
          {
            id: 'B',
            label: '0.5A × (12Ω + 6Ω) = 9V',
            isCorrect: true,
            diagnosis: '木桶短板思维满分！串联电流取较小额定电流 0.5A，此时 L₁ 满载 6V、L₂ 分 3V，总电压最大 9V 安全无忧！',
          },
          {
            id: 'C',
            label: '1A × (12Ω + 6Ω) = 18V',
            isCorrect: false,
            trapTag: '串联迁就大额定电流烧毁小电流灯泡陷阱',
            diagnosis: '冒烟警报！串联电流处处相等，如果按L₂的1A通电，额定电流只有0.5A的L₁会承受1A×12Ω=12V双倍电压当场烧断！串联保安全必须迁就较小的0.5A！',
          },
        ],
        shieldTip: '串联保安全看“最小额定电流”，并联保安全看“最小额定电压”！',
      },
    ],
    summaryPoints: [
      '电功率定义 P = W/t = UI；纯电阻电路推导式 P = I²R = U²/R（串联比功率首选 I²R，并联首选 U²/R）。',
      '1 度电（1 kW·h）= 3.6×10⁶ J；灯泡明暗只取决于【实际电功率】。',
      '焦耳定律 Q = I²Rt 适用于一切电路（电动机等非纯电阻电路消耗电能 W=UIt 大部分转化为机械能，发热只能用 Q=I²Rt 算，W > Q！）。',
    ],
    CanvasComponent: BulbPowerCanvas,
  },

  {
    id: 'phy9-safe-electricity',
    gradeId: 'G9',
    subject: '初中物理',
    grade: '九年级',
    chapter: '第十九章 · 家庭电路与安全用电',
    title: '家庭电路故障排查 · 测电笔断零线实验室',
    subtitle: '家里电灯突然灭了，拿测电笔测插座的火线和【零线】居然全都发光！亲手模拟进户零线断路现场！',
    params: [
      { key: 'switchOn', symbol: '开', label: '电灯开关状态', description: '1 = 闭合开灯 ｜ 0 = 断开开关', min: 0, max: 1, step: 1, defaultValue: 1, color: '#e11d48' },
      { key: 'brokenNeutral', symbol: '断', label: '进户零线断路故障模拟', description: '0 = 零线正常导通 ｜ 1 = 模拟室外进户零线断路！', min: 0, max: 1, step: 1, defaultValue: 0, color: '#d97706' },
      { key: 'probe', symbol: '笔', label: '测电笔插入哪个插孔', description: '0 = 插右孔（火线）｜ 1 = 插左孔（零线）', min: 0, max: 1, step: 1, defaultValue: 1, color: '#0284c7' },
    ],
    presets: [
      { id: 'hm-normal', label: '正常状态：测左零孔不亮', emoji: '✅', values: { switchOn: 1, brokenNeutral: 0, probe: 1 }, note: '零线完好时，电灯正常发光，测电笔插右火线孔亮、插左零线孔不亮（0V）！' },
      { id: 'hm-fault', label: '进户零线断了：测零线孔也亮红灯!', emoji: '🚨', values: { switchOn: 1, brokenNeutral: 1, probe: 1 }, note: '破案神现场：进户零线断了，电灯无回路熄灭；但火线220V顺着闭合的开关和完好的灯丝一路传遍了整条室内零线（全变红线！），所以测电笔插左零孔也发光！' },
    ],
    quests: [
      {
        id: 'phy9-hm-q1',
        level: 1,
        title: '重现“灯不亮，但测电笔测零线孔却发光”的经典考题现场',
        story: '请保持开关闭合，开启「进户零线断路故障模拟」，并将测电笔插入左边的零线孔观察导线变红路径！',
        goalHint: '令开关=1，进户零线断路=1，测电笔插孔=1（左零孔）',
        initialParams: { switchOn: 1, brokenNeutral: 0, probe: 0 },
        checkSuccess: ({ switchOn, brokenNeutral, probe }) =>
          switchOn === 1 && brokenNeutral === 1 && probe === 1,
        liveProgressHint: () => '把三个滑块全部拉到 1（闭合开关 + 零线断路 + 测左零线孔）！',
        encouragement: '中考家庭电路头号故障推理题彻底攻克！看到整条室内零线被火线经由灯丝染成220V红色了吧！',
        plainExplanation: '家庭电路测电笔破案两句神口诀：① 火线零线【都不亮】⇒ 进户【火线】断了；② 灯不亮但火线零线【全都亮】⇒ 进户【零线】断了（绝对不是短路，要是短路空气开关早就跳闸断电全不亮了）！',
      },
    ],
    pitfalls: [
      {
        id: 'phy9-safe-pf1',
        tag: '高频陷阱',
        title: '把电灯的控制开关接在了“零线和灯泡之间”！',
        wrongHabit: '觉得串联回路里开关放哪边都能控制灯亮灯灭，画图时随手把开关画在零线上！',
        rightUnderstanding: '如果开关接在零线上，断开开关关灯后灯虽然灭了，但灯泡底座依然直接连在 220V 火线上！人换灯泡摸到金属螺旋套就会直接触电！所以铁规矩：【火线先过开关，再进灯泡顶芯，螺旋套只接零线】！',
        exampleCase: '三孔插座接线口诀：“左零右火上接地”（地线接有金属外壳的大功率电器外壳，防止漏电触电）！',
      },
    ],
    traps: [
      {
        id: 'phy9-hm-tr1',
        title: '测电笔“左右两孔全发光”故障判断陷阱',
        question: '小亮闭合家里的电灯开关，发现电灯不亮；他用测电笔分别测试墙上插座的左、右两个插孔，发现测电笔氖管【都发光】。造成这一现象的故障原因是？',
        demoParams: { switchOn: 1, brokenNeutral: 1, probe: 1 },
        options: [
          {
            id: 'A',
            label: '插座内部火线与零线发生了短路',
            isCorrect: false,
            trapTag: '把零线带电误判为短路陷阱',
            diagnosis: '一旦火线零线短路，电流瞬间飙升，家门口的空气开关（或保险丝）啪就跳闸切断火线了，那时左右两孔应该【都不发光】才对！',
          },
          {
            id: 'B',
            label: '电灯的灯丝烧断了',
            isCorrect: false,
            trapTag: '未考虑灯丝断了火线传不过去陷阱',
            diagnosis: '如果灯丝断了且零线完好，插座左边的零线孔连在大地零电位上，测电笔插零线孔是不会发光的哦！',
          },
          {
            id: 'C',
            label: '进户零线发生了断路',
            isCorrect: true,
            diagnosis: '神探级诊断！进户零线断路后，电流回不去故灯不亮，但火线经闭合开关与完好灯丝将室内零线连通带电，故两孔皆亮！',
          },
        ],
        shieldTip: '测电笔破案：两孔都不亮找“火线断”；灯灭两孔都亮秒选“进户零线断”！',
      },
    ],
    summaryPoints: [
      '家庭电路电压 220V（对人体安全电压：不高于 36V）；各用电器与插座之间全部是【并联】。',
      '安全接线铁律：开关接火线，螺口灯泡顶接开关螺旋接零线；三孔插座“左零右火上接地”。',
      '家庭电路电流过大（空气开关跳闸/保险丝熔断）只有两大原因：① 发生短路；② 用电器总功率过大（P总 = UI）。',
    ],
    CanvasComponent: HomeSafetyCanvas,
  },

  {
    id: 'phy9-electromagnetism',
    gradeId: 'G9',
    subject: '初中物理',
    grade: '九年级',
    chapter: '第二十章 · 电与磁（电磁铁、电动机与发电机）',
    title: '电与磁三巨头 · 电磁铁、电动机与发电机辨析台',
    subtitle: '中考必考看图题：两幅长得几乎一样的磁场导体图，谁是电动机、谁是发电机？抓外电路“有无电源”一秒封神！',
    params: [
      { key: 'deviceMode', symbol: '器', label: '三大电磁实验切换', description: '0=电磁铁 ｜ 1=电动机原理(有电源) ｜ 2=发电机原理(无电源)', min: 0, max: 2, step: 1, defaultValue: 0, color: '#0284c7' },
      { key: 'current', symbol: 'I', label: '螺线管电流大小与方向(A)', description: '正负号改变电流方向（观察N/S极翻转）', min: -3, max: 3, step: 1, defaultValue: 2, color: '#e11d48' },
      { key: 'turns', symbol: 'N', label: '电磁铁线圈匝数', description: '匝数越多磁性越强', min: 10, max: 30, step: 10, defaultValue: 20, color: '#d97706' },
    ],
    presets: [
      { id: 'em-coil', label: '电磁铁：电流反向磁极对调', emoji: '🧲', values: { deviceMode: 0, current: -3, turns: 30 }, note: '电流调为 -3A 反向且增至 30 匝：吸起大头针数量拉满，且左右磁极瞬间从“左N右S”翻转为“左S右N”！' },
      { id: 'em-motor', label: '电动机原理图（找电池!）', emoji: '⚙️', values: { deviceMode: 1, current: 2, turns: 20 }, note: '看底部外电路：有【电源电池】！先通电，导体棒在磁场里受力动起来（电能→机械能：电风扇、电动车、扬声器）！' },
      { id: 'em-gen', label: '发电机原理图（无电池只有表!）', emoji: '⚡', values: { deviceMode: 2, current: 2, turns: 20 }, note: '看底部外电路：【没有电源】，只有灵敏电流计G！用手推导体棒切割磁感线产生感应电流（机械能→电能：发电机、动圈式话筒）！' },
    ],
    quests: [
      {
        id: 'phy9-em-q1',
        level: 1,
        title: '切换到法拉第电磁感应（发电机）实验装置',
        story: '1831年法拉第发现了“磁生电”，开启了人类电气化时代！请把装置切换到【发电机原理图】，认清它和电动机图最核心的区别！',
        goalHint: '将「三大电磁实验切换」滑块拉到 2（发电机/电磁感应）',
        initialParams: { deviceMode: 0, current: 2, turns: 20 },
        checkSuccess: ({ deviceMode }) => deviceMode === 2,
        liveProgressHint: () => '把蓝色滑块「三大电磁实验切换」向右拉到 2！',
        encouragement: '一眼锁死考点！外电路干干净净没有电池，只有一个电流计用来检测发出来的电——这就是电磁感应（发电机）！',
        plainExplanation: '中考还爱考“动圈式扬声器（喇叭）”和“动圈式话筒（麦克风）”配对：① 话筒：人对着说话声波震动膜片切割磁感线生电（机械能→电能 = 【发电机】）；② 扬声器：通入音频电流在磁场里受力震动发声（电能→机械能 = 【电动机】）！',
      },
    ],
    pitfalls: [
      {
        id: 'phy9-em-pf1',
        tag: '高频陷阱',
        title: '电磁感应实验中，闭合电路导体在磁场里运动了，就以为“一定产生感应电流”！',
        wrongHabit: '看到导体棒动了就选指针偏转有电流！',
        rightUnderstanding: '产生感应电流有两大死命令：① 电路必须【闭合】（开关断开时只有感应电压无电流）；② 导体做【切割磁感线】运动！如果导体棒顺着磁感线方向上下平行移动（没切着磁感线），一根磁感线都没切断，电流计指针纹丝不动！',
        exampleCase: '把磁感线想象成一片麦子，导体棒像镰刀——顺着麦秆上下滑割不到麦子，横着或斜着挥过去才能割断麦子生电！',
      },
    ],
    traps: [
      {
        id: 'phy9-em-tr1',
        title: '话筒 vs 扬声器（发电机 vs 电动机）生活配对陷阱',
        question: 'KTV唱歌时使用的“动圈式麦克风（话筒）”，人对着它唱歌就能把声音信号转化为变化的电流信号。它的工作原理与下列哪个装置相同？',
        demoParams: { deviceMode: 2, current: 2, turns: 20 },
        options: [
          {
            id: 'A',
            label: '电动机（通电导体在磁场中受力运动）',
            isCorrect: false,
            trapTag: '把话筒和喇叭能量方向搞反陷阱',
            diagnosis: '搞反啦！那是音箱喇叭（扬声器：通电后震动发声，电能变机械能=电动机）！话筒是你先喊话震动它（机械能），它自己发出了电信号（电能），没有外接驱动电源，是磁生电！',
          },
          {
            id: 'B',
            label: '电磁铁（电流的磁效应）',
            isCorrect: false,
            trapTag: '混淆电生磁与磁生电陷阱',
            diagnosis: '电磁铁是奥斯特发现的“电生磁”（如电磁起重机、电铃），话筒是法拉第的“磁生电”哦！',
          },
          {
            id: 'C',
            label: '发电机（电磁感应现象）',
            isCorrect: true,
            diagnosis: '一击命中！话筒把声音振动的机械能转化为电能（磁生电=电磁感应=发电机）；喇叭把电能转化为声音机械能（电动机）！',
          },
        ],
        shieldTip: '电磁四大天王：奥斯特电生磁（电磁铁）；磁场对电流受力（有电源=电动机=扬声器）；法拉第磁生电（无电源=发电机=话筒）！',
      },
    ],
    summaryPoints: [
      '安培定则（右手螺旋定则）：右手四指弯向螺线管电流方向，大拇指所指那端就是螺线管的 N 极（外部磁感线永远从 N 极出发回到 S 极）。',
      '影响电磁铁磁性强弱因素：电流大小、线圈匝数、有无铁芯；磁极方向由电流方向决定。',
      '识图必杀技：磁场中有电源 → 电动机（电生运动）；磁场中无电源有电流表 → 发电机（运动切割磁感线生电）。',
    ],
    CanvasComponent: ElectromagnetCanvas,
  },
];
