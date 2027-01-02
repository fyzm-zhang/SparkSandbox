import type { TopicModule } from '../../types/sandbox';
import { lazyCanvas } from '../../utils/lazyCanvas';
const createPhysicsOpticsThermalCanvas = (...args: Parameters<typeof import('../../engines/PhysicsOpticsThermalCanvas').createPhysicsOpticsThermalCanvas>) =>
  lazyCanvas(() => import('../../engines/PhysicsOpticsThermalCanvas').then((m) => m.createPhysicsOpticsThermalCanvas(...args)));
const createPhysicsMechanicsCanvas = (...args: Parameters<typeof import('../../engines/PhysicsMechanicsCanvas').createPhysicsMechanicsCanvas>) =>
  lazyCanvas(() => import('../../engines/PhysicsMechanicsCanvas').then((m) => m.createPhysicsMechanicsCanvas(...args)));

const RefractionLaserCanvas = createPhysicsOpticsThermalCanvas('refraction-laser');
const ConvexLensCanvas = createPhysicsOpticsThermalCanvas('convex-lens-bench');
const PhaseMeltingCanvas = createPhysicsOpticsThermalCanvas('phase-melting-heat');
const FrictionBlockCanvas = createPhysicsMechanicsCanvas('friction-block');
const LiquidPressureCanvas = createPhysicsMechanicsCanvas('liquid-pressure-vessel');
const BuoyancyTankCanvas = createPhysicsMechanicsCanvas('buoyancy-tank');
const LeverArmCanvas = createPhysicsMechanicsCanvas('lever-force-arm');

export const GRADE_8_PHYSICS_MODULES: TopicModule[] = [
  // ==================== 八年级上册 ====================
  {
    id: 'phy8-reflection-refraction',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八上 · 光的反射与折射',
    title: '光的反射与折射 · 激光入水偏折台',
    subtitle: '光线与镜面成30°角，入射角也是30°吗？转动激光笔看清“法线夹角”与全反射奇迹',
    params: [
      { key: 'incDeg', symbol: 'i', label: '入射角（与法线夹角 °）', description: '0°表示垂直射入水面，角度越大越倾斜', min: 0, max: 75, step: 5, defaultValue: 45, color: '#e11d48', motion: 'continuous' },
      { key: 'nIndex', symbol: 'n', label: '下方介质折射率', description: '1.33=水 ｜ 1.50=玻璃（越大偏折越厉害）', min: 1.2, max: 1.6, step: 0.1, defaultValue: 1.3, color: '#0284c7', motion: 'continuous' },
      { key: 'fromWater', symbol: '逆', label: '光源位置切换', description: '0=从空气射入水中 ｜ 1=从水底射向空气', min: 0, max: 1, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'rf-vertical', label: '垂直入射（三角全为0°!）', emoji: '⬇️', values: { incDeg: 0, nIndex: 1.3, fromWater: 0 }, note: '垂直射入水面时，光线与竖直法线重合，入射角=反射角=折射角=0°（千万别答90°）！' },
      { id: 'rf-tir', label: '水底大角度全反射彩蛋', emoji: '⚡', values: { incDeg: 60, nIndex: 1.3, fromWater: 1 }, note: '从水底以60°大角射向空气，折射光线彻底消失，全部反射回水里（光纤通信就是靠这个全反射原理）！' },
    ],
    quests: [
      {
        id: 'phy8-rf-q1',
        level: 1,
        title: '验证“垂直入射时入射角是0°不是90°”',
        story: '很多同学以为光线垂直照向镜面时入射角是90°！快把激光笔调到垂直射向水面，看看入射角和折射角到底是多少度！',
        goalHint: '将「入射角 i」拉到 0°，且保持从空气射入水中（fromWater=0）',
        initialParams: { incDeg: 45, nIndex: 1.3, fromWater: 0 },
        checkSuccess: ({ incDeg, fromWater }) => incDeg === 0 && fromWater === 0,
        liveProgressHint: () => '把红色滑块「入射角」拉到最左边的 0° 观察光线与法线！',
        encouragement: '三线合一！垂直界面入射时，光线与法线夹角为0°，传播方向不偏折！',
        plainExplanation: '光学里所有角（入射角、反射角、折射角）都是和【竖直虚线法线】量出来的！记住顺口溜：“空气里的角永远是大哥（空气角最大，水里次之，玻璃最小）”！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-rf-pf1',
        tag: '高频陷阱',
        title: '题目给的是“入射光线与镜面（水面）夹角30°”，直接把入射角当成30°！',
        wrongHabit: '看到30°就直接写“反射角等于30°”！',
        rightUnderstanding: '法线与镜面垂直成90°！光线与镜面夹角30°，那么它与法线的夹角（真正的入射角）是 90° - 30° = 60°，反射角也是60°！',
        exampleCase: '点击投射看画布里入射角60°时，左下角标着的“与界面夹角=30°”正是考题挖的诱饵！',
        demoParams: { incDeg: 60, nIndex: 1.3, fromWater: 0 },
      },
      {
        id: 'phy8-rf-pf2',
        tag: '易混淆',
        title: '用鱼叉叉鱼 vs 用激光笔照鱼，到底瞄准哪儿？',
        wrongHabit: '背了“看到的鱼是变浅的虚像，真鱼在下方”，结果拿激光笔照鱼也往看到的鱼下方照！',
        rightUnderstanding: '① 钢叉走直线不会折射，必须瞄准看到的虚像鱼【正下方】才能叉中真鱼；② 激光本身也会在水面发生同样折射（光路可逆！），所以激光笔直接瞄准【看到的虚像鱼】就能百发百中照到真鱼！',
        exampleCase: '口诀：鱼叉叉下方，手电激光直瞄像！',
      },
    ],
    traps: [
      {
        id: 'phy8-rf-tr1',
        title: '“与镜面夹角”文字偷换陷阱',
        question: '一束激光射到平面镜上，已知入射光线与平面镜镜面的夹角为25°，则反射光线与入射光线的夹角是多少度？',
        demoParams: { incDeg: 65, nIndex: 1.3, fromWater: 0 },
        options: [
          {
            id: 'A',
            label: '25° + 25° = 50°',
            isCorrect: false,
            trapTag: '把与镜面夹角误当入射角陷阱',
            diagnosis: '初二光学头号杀手！25°是光线和镜面的夹角，真正的入射角是和法线的夹角：90° - 25° = 65°！',
          },
          {
            id: 'B',
            label: '65°',
            isCorrect: false,
            trapTag: '只算了反射角漏看两光线总夹角陷阱',
            diagnosis: '成功算出反射角65°避开了第一坑，但题目最后问的是【反射光线与入射光线】的总夹角，要乘以2哦！',
          },
          {
            id: 'C',
            label: '65° × 2 = 130°',
            isCorrect: true,
            diagnosis: '连过两道关卡！先用 90°-25°=65° 求出入射角，再算入射光与反射光总夹角 65°+65°=130°，满分！',
          },
        ],
        shieldTip: '光学求角两步审题：① 给的是跟法线还是跟镜面的角；② 问的是反射角还是两光线夹角！',
      },
      {
        id: 'phy8-rf-tr2',
        title: '激光笔射鱼“聪明反被聪明误”陷阱',
        question: '小明站在岸边看到清澈湖水里有一条鱼，他想用手中的激光笔照亮这条鱼，激光束应该瞄准哪里发射？',
        options: [
          {
            id: 'A',
            label: '瞄准看到的“鱼”的正下方（因为真鱼在虚像下方）',
            isCorrect: false,
            trapTag: '把激光误当不折射的钢叉陷阱',
            diagnosis: '聪明反被聪明误啦！如果是扔鱼叉确实要瞄下方，但你射出去的是激光！激光进水也会向下弯折，如果你瞄下方，激光进水再往下一折就射到鱼肚子底下泥巴里去啦！',
          },
          {
            id: 'B',
            label: '直接正对看到的“鱼”（虚像）发射',
            isCorrect: true,
            diagnosis: '物理悟性满分！在折射中光路是可逆的——鱼反射的光怎么折进你眼睛，你的激光原路射回去就怎么折中真鱼！',
          },
          {
            id: 'C',
            label: '瞄准看到的“鱼”的正上方发射',
            isCorrect: false,
            trapTag: '把空气斜射入水的偏折方向记反陷阱',
            diagnosis: '方向偏啦！激光从空气斜射入水是向法线靠拢（往下偏折），如果你往看到的鱼上方瞄，激光进水后只会从真鱼头顶上方擦过去！利用光路可逆直接瞄准看到的虚像即可一击必中！',
          },
        ],
        shieldTip: '叉鱼瞄下方（直线运动），激光照鱼直瞄像（光路可逆）！',
      },
    ],
    summaryPoints: [
      '反射定律与折射规律中：所有角均指光线与【法线】的夹角；垂直入射时三线合一，入射角=反射角=折射角=0°。',
      '在光的反射和折射现象中，光路都是可逆的；且不论谁射向谁，总是【空气中的角更大】。',
      '平面镜所成的像是正立、等大的虚像（人远离镜子时，镜中像的大小绝不会变小！只是视角变小了）。',
    ],
    CanvasComponent: RefractionLaserCanvas,
  },

  {
    id: 'phy8-convex-lens',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八上 · 凸透镜成像规律',
    title: '凸透镜成像 · 光具座动态追迹台',
    subtitle: '照相机、投影仪、放大镜分不清？拖动蜡烛穿过 2F 和 F，再拿黑纸挡住半边镜片看真相！',
    params: [
      { key: 'f', symbol: 'f', label: '凸透镜焦距 f (cm)', description: '焦点到光心的距离', min: 8, max: 12, step: 2, defaultValue: 10, color: '#0284c7' },
      { key: 'u', symbol: 'u', label: '蜡烛物距 u (cm)', description: '蜡烛到凸透镜的距离', min: 5, max: 30, step: 1, defaultValue: 25, color: '#e11d48' },
      { key: 'coverHalf', symbol: '挡', label: '黑纸挡住上半透镜', description: '0=无遮挡 ｜ 1=用黑纸遮死上半边镜片', min: 0, max: 1, step: 1, defaultValue: 0, color: '#475569' },
    ],
    presets: [
      { id: 'cl-cam', label: '照相机 (u>2f 倒立缩小)', emoji: '📷', values: { f: 10, u: 25, coverHalf: 0 }, note: '物距25 > 2f(20)，在右侧 f~2f 之间成倒立、缩小的实像（照相机原理）！' },
      { id: 'cl-proj', label: '投影仪 (f<u<2f 倒立放大)', emoji: '📽️', values: { f: 10, u: 15, coverHalf: 0 }, note: '物距15在 f~2f 之间，像跑到 2f 外成倒立、放大的实像（投影仪/幻灯机原理）！' },
      { id: 'cl-mag', label: '放大镜 (u<f 同侧正立虚像)', emoji: '🔍', values: { f: 10, u: 6, coverHalf: 0 }, note: '物距6 < f(10)，右侧光线发散光屏接不到，人眼从右侧往左看，看到同侧正立、放大的紫色虚像！' },
    ],
    quests: [
      {
        id: 'phy8-cl-q1',
        level: 1,
        title: '揭秘“用黑纸挡住半边凸透镜，像会不会少一半”',
        story: '保持 f=10cm，把蜡烛调到等大实像点 u=20cm（2f处），然后打开「黑纸挡住上半透镜」开关观察右侧的像！',
        goalHint: '设置 f=10, u=20，并将遮挡开关 coverHalf 拉到 1',
        initialParams: { f: 10, u: 25, coverHalf: 0 },
        checkSuccess: ({ f, u, coverHalf }) => f === 10 && u === 20 && coverHalf === 1,
        liveProgressHint: () => '将蜡烛物距 u 调为 20，再把灰色遮挡滑块拉到 1！',
        encouragement: '亲眼破除直觉谎言！烛焰发出的光射向整块镜片，下半块透镜依然把全身各点的光汇聚成像——像100%完整，只是变暗了一半！',
        plainExplanation: '同理：考试时若有一只小飞虫停在凸透镜镜片正中央，光屏上【绝对不会出现小飞虫的像】（因为飞虫 u≈0 < f 成不了实像），光屏上的蜡烛像依然完整，仅仅稍微暗一丁点！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-cl-pf1',
        tag: '高频陷阱',
        title: '用纸挡住凸透镜上半部（或透镜碎掉一小块），误以为光屏上的像也只剩一半！',
        wrongHabit: '直觉以为上半镜片负责成烛焰的像、下半镜片负责成烛身的像，挡上半就缺头！',
        rightUnderstanding: '烛焰向四面八方发光，每一小块凸透镜都能独立成出整支蜡烛完整的像！挡住一半只是通过的光能量少了一半，所以【像依然完整，只是变暗】！',
        exampleCase: '拍照时手指不小心挡住了手机镜头一角，拍出来的照片不会缺一角，只是画面边缘变暗发虚。',
        demoParams: { f: 10, u: 16, coverHalf: 1 },
      },
      {
        id: 'phy8-cl-pf2',
        tag: '易错点',
        title: '实验做久了蜡烛越烧越短，不知道光屏上的像往哪边偏、该怎么调回中央！',
        wrongHabit: '蜡烛变矮往下缩，以为光屏上的像也往下跑！',
        rightUnderstanding: '连接“烛焰 → 光心 O → 像”是一条穿过光心的直线（跷跷板）！左边烛焰往下矮，右边光屏上的实像一定【往上跑】！要把像调回光屏中心：要么把蜡烛往上垫高，要么把光屏往上移，要么把凸透镜往下移！',
        exampleCase: '跷跷板记忆法：物、光心、实像三点永远共线！',
      },
    ],
    traps: [
      {
        id: 'phy8-cl-tr1',
        title: '遮挡半边透镜必考陷阱',
        question: '在探究凸透镜成像实验中，光屏上已经呈现清晰的烛焰实像。若用不透明黑纸遮住凸透镜的上半部分，光屏上的像会怎样？',
        demoParams: { f: 10, u: 24, coverHalf: 1 },
        options: [
          {
            id: 'A',
            label: '只剩下烛焰的下半部分',
            isCorrect: false,
            trapTag: '把透镜遮挡当成光屏遮挡陷阱',
            diagnosis: '中计啦！只有直接拿纸去挡光屏（或挡蜡烛本身）才会缺一半；挡住凸透镜上半部分，下半部分镜片照样能把烛焰和烛身的光汇聚成完整的像！',
          },
          {
            id: 'B',
            label: '只剩下烛焰的上半部分（因为成倒立像）',
            isCorrect: false,
            trapTag: '考虑了倒立却误解汇聚原理陷阱',
            diagnosis: '想得很深入，但还是掉坑啦！哪怕只有指甲盖大小的一块凸透镜碎片，也能成出整支蜡烛完整的像！',
          },
          {
            id: 'C',
            label: '像依然完整，只是亮度变暗了',
            isCorrect: true,
            diagnosis: '光学满分！下半部透镜依然接收蜡烛全身光线汇聚成像，通光量减半故仅亮度变暗！',
          },
        ],
        shieldTip: '凸透镜遮一半、碎一角、停只苍蝇：光屏上的像永远完整，只是变暗！',
      },
    ],
    summaryPoints: [
      '核心口诀：一倍焦距分虚实（u=f不成像，u<f成正立虚像，u>f成倒立实像）；二倍焦距分大小（u=2f等大，u>2f缩小，f<u<2f放大）。',
      '动态口诀：成实像时“物近像远像变大”；成虚像时“物近像近像变小”（像总追着物体同向跑）。',
      '近视眼晶状体太厚聚光太早，戴【凹透镜】发散；远视眼聚光太晚，戴【凸透镜】会聚。',
    ],
    CanvasComponent: ConvexLensCanvas,
  },

  {
    id: 'phy8-density-phase',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八上 · 物态变化与质量密度',
    title: '晶体熔化与水沸腾 · 双平台加热实验室',
    subtitle: '到了0℃冰就一定会化吗？到了100℃水就一定会沸腾吗？看水平温度平台揭开“温差吸热”条件！',
    params: [
      { key: 'time', symbol: 't', label: '酒精灯加热时间 (min)', description: '3~7min为0℃熔化平台，11~15min为沸腾平台', min: 0, max: 15, step: 1, defaultValue: 5, color: '#e11d48' },
      { key: 'boilingPoint', symbol: '沸', label: '当前气压下水的沸点(℃)', description: '高山气压低沸点90℃ ｜ 高压锅气压高沸点110℃', min: 90, max: 110, step: 10, defaultValue: 100, color: '#0284c7' },
    ],
    presets: [
      { id: 'pm-melt', label: 't=5min 0℃固液共存熔化期', emoji: '🧊', values: { time: 5, boilingPoint: 100 }, note: '第3到7分钟，火焰持续供热，但烧杯里冰水共存温度死死卡在0℃不变（内能其实在增大）！' },
      { id: 'pm-boil', label: '高压锅沸点升至110℃易熟', emoji: '🍲', values: { time: 13, boilingPoint: 110 }, note: '气压越高沸点越高，高压锅内水到110℃才沸腾锁温，所以炖肉熟得飞快！' },
    ],
    quests: [
      {
        id: 'phy8-pm-q1',
        level: 1,
        title: '模拟高原高山上煮水沸腾（90℃就开了！）',
        story: '登山队员在海拔很高的雪山上烧水，气压变低导致水的沸点降到了90℃。请调出90℃沸点并将时间推入沸腾平台！',
        goalHint: '设置沸点=90℃，且加热时间 time ≥ 12 min',
        initialParams: { time: 4, boilingPoint: 100 },
        checkSuccess: ({ time, boilingPoint }) => boilingPoint === 90 && time >= 12,
        liveProgressHint: () => '把蓝色沸点滑块拉到 90℃，再把红色时间拉到 12 分钟以后！',
        encouragement: '看明白为什么高原上普通锅煮不熟米饭了吧！水到90℃就沸腾锁死不再升温了，必须靠高压锅加压提沸点！',
        plainExplanation: '晶体熔化和液体沸腾都有“双门槛”：① 温度达到熔点（或沸点）；② 【必须能继续从外界吸热（外界温度必须高于它）】！缺第二条就卡住不动！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-pm-pf1',
        tag: '高频陷阱',
        title: '“大锅水煮小碗水（隔水炖）”——以为大锅水沸腾了，小碗里的水也能跟着沸腾！',
        wrongHabit: '大锅水100℃沸腾，把小碗里的水也热到100℃，达到沸点了所以小碗水也沸腾！',
        rightUnderstanding: '小碗水确实能升到100℃，但一旦它到了100°，和外面100℃的大锅沸水【没有温度差了，无法继续吸热】！所以小碗水达到沸点却永远沸腾不起来！',
        exampleCase: '一模一样的双胞胎题：把装0℃碎冰的试管放进0℃冰水混合物中，试管里的冰因无温差无法吸热，一块也不会熔化！',
      },
      {
        id: 'phy8-pm-pf2',
        tag: '易混淆',
        title: '冬天口吐“白气”、冰棒冒“白气”，误以为白气是“水蒸气”！',
        wrongHabit: '看到雾蒙蒙的白气就填“汽化成了水蒸气”！',
        rightUnderstanding: '真正的水蒸气是无色透明完全看不见的气体！凡是肉眼能看见的“白气/白雾”，全都是水蒸气遇冷【液化】形成的小水滴！',
        exampleCase: '冰棒冒白气是空气中的水蒸气遇冷冰棒液化（往下飘）；水壶冒白气是壶里喷出的热蒸气遇外面冷空气液化！',
      },
    ],
    traps: [
      {
        id: 'phy8-pm-tr1',
        title: '“大锅水煮小碗水”隔水炖必考陷阱',
        question: '在标准大气压下，大烧杯里装水在酒精灯上加热至沸腾（100℃），大烧杯水中漂着一只装有水的小试管（不接触杯底）。继续加热，小试管里的水会怎样？',
        demoParams: { time: 13, boilingPoint: 100 },
        options: [
          {
            id: 'A',
            label: '能达到100℃，并且也会沸腾',
            isCorrect: false,
            trapTag: '忽略持续吸热需要温度差陷阱',
            diagnosis: '八上期末十考九错的王牌陷阱！当试管里的水升到100℃后，外面的大烧杯沸水也是100°C——两边同为100°C没有温差，热传递停止！试管水吸不到热，绝对沸腾不起来！',
          },
          {
            id: 'B',
            label: '能达到100℃，但不会沸腾',
            isCorrect: true,
            diagnosis: '满分破局！达沸点（100℃达成）+ 继续吸热（内外均100℃无温差失败）→ 达100℃但不沸腾！',
          },
          {
            id: 'C',
            label: '温度低于100℃，不会沸腾',
            isCorrect: false,
            trapTag: '误判热传递终点陷阱',
            diagnosis: '只要低于100℃，外面100℃的沸水就会一直传热给它，直到追平到100℃为止哦！',
          },
        ],
        shieldTip: '熔化与沸腾双证齐全：一查到没到点，二查外面温度是不是比它更高（能不能继续吸热）！',
      },
    ],
    summaryPoints: [
      '晶体熔化与液体沸腾共同特征：持续吸热，温度保持不变（内能增大）。',
      '凡是眼睛看得见的“白气/白雾/露珠”，一律是水蒸气遇冷【液化】（放热）成的小水滴。',
      '密度 ρ=m/V 是物质自身属性，固体切半密度不变；但钢瓶氧气用掉一半时体积不变质量减半，密度减半！',
    ],
    CanvasComponent: PhaseMeltingCanvas,
  },

  // ==================== 八年级下册（力学四大金刚） ====================
  {
    id: 'phy8-friction-inertia',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八下 · 运动和力（二力平衡与摩擦力）',
    title: '二力平衡与静/滑动摩擦力 · 拉木块实验台',
    subtitle: '“用50N推箱子没推动，摩擦力大于50N吗？”“拉力加大加速滑行，滑动摩擦力变大吗？”一拉便知！',
    params: [
      { key: 'pull', symbol: 'F拉', label: '水平向右拉力 F (N)', description: '从0慢慢拉大，观察静止阶段与滑动阶段摩擦力变化', min: 0, max: 12, step: 1, defaultValue: 3, color: '#0284c7' },
      { key: 'normal', symbol: 'F压', label: '木块对桌面压力 (N)', description: '叠放砝码改变正压力', min: 10, max: 20, step: 5, defaultValue: 10, color: '#d97706' },
      { key: 'mu', symbol: 'μ', label: '接触面粗糙程度', description: '0.2=光滑冰面 ｜ 0.4=木板 ｜ 0.6=粗糙毛巾', min: 0.2, max: 0.6, step: 0.2, defaultValue: 0.4, color: '#475569' },
    ],
    presets: [
      { id: 'fr-static', label: '静止推不动（静摩擦=拉力3N）', emoji: '🧱', values: { pull: 3, normal: 10, mu: 0.4 }, note: '没拉动处于静止平衡状态！此时静摩擦力绝对不等于最大摩擦，而是你拉3N它就回敬3N（二力平衡）！' },
      { id: 'fr-accel', label: '拉力猛增至10N加速（f锁死4N!）', emoji: '🚀', values: { pull: 10, normal: 10, mu: 0.4 }, note: '高能重点：拉力从5N猛增到10N，木块向右加速飞奔，但压力(10N)和粗糙度(0.4)没变，滑动摩擦力死死钉在4N一牛顿都没涨！' },
    ],
    quests: [
      {
        id: 'phy8-fr-q1',
        level: 1,
        title: '见证“加速狂奔但滑动摩擦力纹丝不动”',
        story: '保持压力10N、木板粗糙度0.4（此时滑动摩擦力为4N），请把水平拉力猛推到10N以上让木块加速运动，看红色摩擦力箭头涨不涨！',
        goalHint: '保持 F压=10N, μ=0.4，将拉力 pull 调至 ≥ 10N',
        initialParams: { pull: 3, normal: 10, mu: 0.4 },
        checkSuccess: ({ pull, normal, mu }) => normal === 10 && Math.abs(mu - 0.4) < 0.05 && pull >= 10,
        liveProgressHint: () => '直接把蓝色拉力滑块推到10N~12N看看红色摩擦力数值！',
        encouragement: '看穿中考力学最大障眼法！只要已经滑起来了，滑动摩擦力只听“压力”和“粗糙程度”的话，跟拉力多大、速度多快半毛钱关系都没有！',
        plainExplanation: '做一切摩擦力题第一步永远先圈出物体状态：① 若【静止或匀速直线】，直接用二力平衡 f = F拉；② 若【加速或减速滑动】，千万别看当前的拉力，去找它之前匀速滑动时测出的那个滑动摩擦力（只看压力和粗糙度变没变）！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-fr-pf1',
        tag: '高频陷阱',
        title: '“用力推大箱子没推动”，误以为是因为“推力小于摩擦力”！',
        wrongHabit: '生活错觉：箱子纹丝不动肯定是被更大的摩擦力死死压制住了，选“推力 < 摩擦力”！',
        rightUnderstanding: '如果摩擦力比推力还大，箱子岂不是要倒着往后退了？！没推动就是【静止状态（平衡态）】，水平方向推力与静摩擦力是一对平衡力，必然【大小严格相等】！',
        exampleCase: '用30N推没动，f=30N；加大到50N还没动，f就跟着涨到50N！',
        demoParams: { pull: 4, normal: 10, mu: 0.4 },
      },
      {
        id: 'phy8-fr-pf2',
        tag: '易混淆',
        title: '“平衡力”与“相互作用力”傻傻分不清，以及误说“受到惯性的作用”',
        wrongHabit: '把“书对桌面的压力”和“桌面对书的支持力”当成一对平衡力；写简答题写“汽车由于受到惯性继续前进”！',
        rightUnderstanding: '① 平衡力必须作用在【同一个物体】上（如书受的重力和桌面对书的支持力）；作用在两个物体上的是相互作用力！② 惯性是性质不是力，只能说【具有惯性 / 由于惯性】，写“受到惯性 / 惯性力 / 惯性大于阻力”一律零分！',
        exampleCase: '惯性大小【只与质量有关】，高铁开到350km/h惯性也不会变大一分一毫！',
      },
    ],
    traps: [
      {
        id: 'phy8-fr-tr1',
        title: '匀速变加速“滑动摩擦力变不变”中考必杀题',
        question: '木块在水平桌面上受 4N 水平拉力时恰好做匀速直线运动。现将水平拉力突然增大到 9N，此时木块受到的摩擦力大小是？',
        demoParams: { pull: 9, normal: 10, mu: 0.4 },
        options: [
          {
            id: 'A',
            label: '9N（因为拉力变成了9N）',
            isCorrect: false,
            trapTag: '加速非平衡态误套二力平衡陷阱',
            diagnosis: '中考力学错题榜第一名！9N拉它时木块在做【加速运动】（不是匀速平衡态，拉力≠摩擦力）！压力和桌面粗糙度都没变，滑动摩擦力还是刚才匀速测出来的 4N！',
          },
          {
            id: 'B',
            label: '4N（木块加速运动，合力为5N）',
            isCorrect: true,
            diagnosis: '物理思维无敌！4N匀速说明滑动摩擦力就是4N；拉力变9N时压力与粗糙度未变，滑动摩擦力仍为4N！',
          },
          {
            id: 'C',
            label: '5N（9N减去4N的差值）',
            isCorrect: false,
            trapTag: '把加速合力误当滑动摩擦力陷阱',
            diagnosis: '你算出来的9N-4N=5N其实是推着木块加速前进的【合力】，不是摩擦力哦！去左侧画布把拉力拉到9N观察：只要压力和粗糙度不变，滑动摩擦力始终稳稳锁在4N！',
          },
        ],
        shieldTip: '做摩擦力题先判状态：静止匀速看拉力（平衡），加速减速看压力与粗糙度（定值）！',
      },
      {
        id: 'phy8-fr-tr2',
        title: '推箱子没推动直觉陷阱',
        question: '小华用 60N 的水平推力推讲台桌，讲台桌纹丝不动。此时讲台桌受到的地面摩擦力为？',
        demoParams: { pull: 4, normal: 15, mu: 0.4 },
        options: [
          {
            id: 'A',
            label: '大于 60N（否则怎么会推不动）',
            isCorrect: false,
            trapTag: '推不动即阻力更大生活错觉陷阱',
            diagnosis: '要是地面给它向左 80N 的摩擦力，你向右才推 60N，讲台桌自己就倒车撞你怀里啦！纹丝不动说明合力为 0，摩擦力精准等于 60N！',
          },
          {
            id: 'B',
            label: '等于 60N',
            isCorrect: true,
            diagnosis: '完全正确！静止即平衡态，静摩擦力严格等于水平推力 60N！',
          },
          {
            id: 'C',
            label: '等于 0N（因为讲台桌根本没移动）',
            isCorrect: false,
            trapTag: '误以为必须动起来才有摩擦力陷阱',
            diagnosis: '没动不代表没有摩擦力！你已经用了60N往右推它，讲台桌对地面有向右滑动的【相对运动趋势】，地面正是靠产生向左60N的静摩擦力才把它稳稳抵消住的！',
          },
        ],
        shieldTip: '只要看到“没推动、握在空中静止、匀速爬杆”，二话不说二力平衡相等！',
      },
    ],
    summaryPoints: [
      '牛顿第一定律：力不是维持物体运动的原因，而是改变物体运动状态的原因；惯性大小只看质量，与速度无关，绝不能说“受到惯性”。',
      '二力平衡四字诀：同体、等大、反向、共线（“同体”区分相互作用力）。',
      '滑动摩擦力大小只取决于【接触面所受压力】和【接触面粗糙程度】，与接触面积大小、运动速度无关。',
    ],
    CanvasComponent: FrictionBlockCanvas,
  },

  {
    id: 'phy8-liquid-pressure',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八下 · 固体压强与液体压强',
    title: '液体压强帕斯卡桶 · 三种异形杯对比台',
    subtitle: '水很少的缩口杯，杯底受到的水压力居然比自身水重还要大？对比三只杯子打通固液压强计算顺序！',
    params: [
      { key: 'depth', symbol: 'h', label: '三杯共同液面深度 (cm)', description: '从自由液面竖直往下的深度 h', min: 5, max: 14, step: 1, defaultValue: 10, color: '#0284c7' },
      { key: 'rho', symbol: 'ρ', label: '液体密度 (g/cm³)', description: '0.8=酒精 ｜ 1.0=清水 ｜ 1.2=浓盐水', min: 0.8, max: 1.2, step: 0.2, defaultValue: 1.0, color: '#059669' },
    ],
    presets: [
      { id: 'lp-water', label: '10cm深清水（三杯底压强全1000Pa）', emoji: '🥛', values: { depth: 10, rho: 1.0 }, note: '敞口杯水最多、缩口杯水最少，但因为水深 h=10cm 且底面积相同，三个杯底受到的水压强(1000Pa)和水压力(10N)完全相等！' },
      { id: 'lp-salt', label: '换1.2浓盐水压强飙升', emoji: '🧪', values: { depth: 10, rho: 1.2 }, note: '同样10cm深，换成盐水密度变大，杯底压强同步涨到 1200Pa！' },
    ],
    quests: [
      {
        id: 'phy8-lp-q1',
        level: 1,
        title: '用浓盐水调出 1440 Pa 的杯底压强',
        story: '请将杯中液体换成密度 1.2 g/cm³ 的浓盐水，并调节水深 h 使三只异形杯底受到的压强恰好达到 1440 Pa！',
        goalHint: '令密度 ρ = 1.2，调节深度 depth 使底压强为 1440 Pa',
        initialParams: { depth: 8, rho: 1.0 },
        checkSuccess: ({ depth, rho }) => Math.abs(rho - 1.2) < 0.05 && depth === 12,
        liveProgressHint: () => '把绿色密度拉到 1.2，再调节蓝色深度 h 到 12cm 试试！',
        encouragement: '精准命中！p = ρgh = 1200 × 10 × 0.12 = 1440 Pa，与杯子胖瘦和装水总重无关！',
        plainExplanation: '中考压强压轴大题黄金破题法则：① 问【液体对容器底】的压力和压强 → 必须先用 p=ρgh 算压强，再用 F=pS 算压力；② 问【容器对桌面（固体）】的压力和压强 → 必须先用 F=G杯+G水 算总压力，再用 p=F/S 算压强！顺序千万不能串！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-lp-pf1',
        tag: '高频陷阱',
        title: '求异形杯里“水对杯底的压力”时，无脑写成等于“水的重力 G水”！',
        wrongHabit: '“杯里装了 5N 重的水，所以水对杯底的压力就是 5N”！',
        rightUnderstanding: '看画布：②敞口杯斜壁托住了一部分水重，所以 F水 < G水；③缩口杯斜壁往下压水，水对杯底压力 F水 > G水！只有①上下一样粗的直柱形容器 F水 = G水！',
        exampleCase: '而求三个杯子对【水平桌面】的压力时，把杯子和水打包看成整体固体，此时一定是 F桌 = G杯 + G水（敞口杯对桌面压力最大）！',
      },
      {
        id: 'phy8-lp-pf2',
        tag: '易错点',
        title: '深度 h 的起点找错：从水底往上量了“离底高度”，而不是从自由液面往下量！',
        wrongHabit: '容器水深 20cm，求离容器底 5cm 处 A 点的水压强，直接把 h=5cm 代进 ρgh！',
        rightUnderstanding: 'p=ρgh 中的 h 是【深度】（该点到上方与大气接触的自由液面的竖直距离）！离底 5cm，说明离水面深度 h = 20 - 5 = 15cm！',
        exampleCase: '审题看到“距底部 X 厘米”，立刻先用“总水深 - X”换算成真深度 h！',
      },
    ],
    traps: [
      {
        id: 'phy8-lp-tr1',
        title: '倒置矿泉水瓶（上宽下窄变上窄下宽）双压强必考题',
        question: '一个未装满水的密闭圆台形矿泉水瓶，先正立放在桌面上（底大口小），再倒立放在桌面上（底小口大，液面变高了）。倒立后，【水对瓶盖的压强 p水】和【瓶子对桌面的压力 F桌】分别怎么变？',
        options: [
          {
            id: 'A',
            label: 'p水 不变，F桌 变大',
            isCorrect: false,
            trapTag: '混淆压力与压强变化陷阱',
            diagnosis: '瓶子没有打开，总重 G总 一分没变，所以对桌面的固体压力 F桌 = G总 是不变的（桌面压强因接触面积变小而变大）；同时倒过来下部变窄，水面深度 h 升高了，所以 p水=ρgh 变大！',
          },
          {
            id: 'B',
            label: 'p水 变大，F桌 不变',
            isCorrect: true,
            diagnosis: '中考热门压轴选择一击必杀！倒过来下部窄导致水深 h 变大 ⇒ p水=ρgh 变大；整体总重力不变 ⇒ 对桌面压力 F桌=G总 不变！',
          },
          {
            id: 'C',
            label: 'p水 变大，F桌 变大（因为瓶盖接触面积更小）',
            isCorrect: false,
            trapTag: '把桌面压强变大误当桌面压力变大陷阱',
            diagnosis: '前半句p水变大答对啦，后半句把“桌面压强”和“桌面压力”看串了！倒立后接触面积S变小，变大的是桌面的【压强】，而水平桌面受到的【压力F桌】始终等于整瓶水的总重G总，保持不变！',
          },
        ],
        shieldTip: '固体桌面先找总重 F=G总 再除 S；液体杯底先盯水深 p=ρgh 再乘 S！',
      },
    ],
    summaryPoints: [
      '固体压强 p = F/S（增大压强：磨刀减小S或增大F；减小压强：书包宽带铁轨枕木增大S）。',
      '液体压强 p = ρgh 只与液体密度和【离自由液面的竖直深度 h】有关，与容器形状、水量多少无关。',
      '流体流速与压强关系：气体或液体流速越大的位置压强越小（机翼上凸下平上方流速快压强小产生升力）。',
    ],
    CanvasComponent: LiquidPressureCanvas,
  },

  {
    id: 'phy8-buoyancy-archimedes',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八下 · 浮力与阿基米德原理',
    title: '阿基米德浮力与潜深真相 · 弹簧秤浸水台',
    subtitle: '石头潜得越深浮力越大吗？轮船从长江开进大海浮力变大吗？拖动浸入深度亲眼看弹簧秤何时锁死！',
    params: [
      { key: 'depth', symbol: 'd', label: '物块底部下探水深 (cm)', description: '0~10cm逐渐浸入，10~20cm完全浸没后继续下潜', min: 0, max: 20, step: 2, defaultValue: 6, color: '#0284c7' },
      { key: 'rhoLiq', symbol: 'ρ液', label: '液体密度 (g/cm³)', description: '1.0=清水 ｜ 1.2=浓盐水', min: 1.0, max: 1.2, step: 0.2, defaultValue: 1.0, color: '#059669' },
    ],
    presets: [
      { id: 'by-just', label: 'd=10cm 刚好完全淹没(F浮=10N)', emoji: '🌊', values: { depth: 10, rhoLiq: 1.0 }, note: '物块高10cm，底部下探10cm时刚好完全浸没，浮力达到10N，弹簧秤示数降为 15-10=5N！' },
      { id: 'by-deep', label: 'd=20cm 潜入深水（浮力仍锁死10N!）', emoji: '⚓', values: { depth: 20, rhoLiq: 1.0 }, note: '从10cm继续潜到20cm深处：排开水的体积 V排 还是物块体积不再增加，浮力死死停在10N一分不涨！' },
    ],
    quests: [
      {
        id: 'phy8-by-q1',
        level: 1,
        title: '验证“完全浸没后，浮力与深度无关”并换浓盐水测最大浮力',
        story: '请将液体切换为密度 1.2 的浓盐水，并把物块潜入完全浸没的深水区（d ≥ 14cm），观察此时的恒定浮力！',
        goalHint: '设置 ρ液 = 1.2，且下探水深 depth ≥ 14 cm',
        initialParams: { depth: 4, rhoLiq: 1.0 },
        checkSuccess: ({ depth, rhoLiq }) => Math.abs(rhoLiq - 1.2) < 0.05 && depth >= 14,
        liveProgressHint: () => '把绿色液体密度拉到 1.2，再把蓝色水深拉到 14~20cm 观察读数！',
        encouragement: '完全浸没在浓盐水中浮力锁死 12N（弹簧秤 3N），不管你在14cm还是20cm深处都一模一样！',
        plainExplanation: '解浮力比大小题永远用“双刀流”：① 如果物体【漂浮或悬浮】，根本不用管液体密度怎么变，直接用平衡法【F浮 = G物】（只要船自身重力没变，浮力就绝对不变！）；② 如果体积相同比不同浸没状态，才用阿基米德【F浮 = ρ液gV排】！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-by-pf1',
        tag: '高频陷阱',
        title: '“轮船从长江驶入大海（海水密度变大）”，90% 同学被 ρ液 变大带沟里选“轮船受的浮力变大”！',
        wrongHabit: '一看见“海水密度比江水大”，脑子直接套 F浮=ρ液gV排 以为浮力变大！',
        rightUnderstanding: '轮船在长江和大海里都是【漂浮状态】！只要漂浮，浮力永远等于轮船重力（F浮 = G船）！船重没变，所以【浮力绝对不变】！海水密度 ρ液 变大后，根据 V排 = F浮/(ρ液g)，排开水体积变小，所以船身会【往上浮起一些（吃水变浅）】！',
        exampleCase: '同理：同一支密度计放入不同液体中均漂浮，它受到的浮力在任何液体里都完全相等！',
      },
      {
        id: 'phy8-by-pf2',
        tag: '易混淆',
        title: '“同体积”三球入水 vs “同质量”三球入水，把两种题型彻底做混！',
        wrongHabit: '不分题目给的是“体积相等”还是“质量相等”，乱用 V排 比大小！',
        rightUnderstanding: '① 若给【体积相同】的木球（漂）和铁球（沉）：铁球全部浸没 V排大 ⇒ 用阿基米德知铁球浮力大！② 若给【质量相同（重力相同）】的木球（漂）和铁球（沉）：木球漂浮 F浮=G，铁球沉底 F浮<G ⇒ 用沉浮条件知木球浮力大！',
        exampleCase: '做双球浮力题第一秒先用红笔圈出：题目给的是“同体积”还是“同质量”！',
      },
    ],
    traps: [
      {
        id: 'phy8-by-tr1',
        title: '千古第一浮力陷阱：轮船江入海',
        question: '一艘满载货物的轮船从长江驶入大海（ρ海水 > ρ江水），轮船受到的浮力 F浮 以及船身在水下的吃水体积 V排 如何变化？',
        options: [
          {
            id: 'A',
            label: 'F浮 变大，船身上浮一些（V排 变小）',
            isCorrect: false,
            trapTag: '漂浮物忽略二力平衡盲套液体密度陷阱',
            diagnosis: '这题堪称初中物理浮力第一杀手！如果大海给轮船的浮力大于船的重力，轮船岂不是要飞离海面升空了？！无论在江里还是海里轮船都漂浮，F浮 永远等于船总重 G，浮力一牛顿都没变！',
          },
          {
            id: 'B',
            label: 'F浮 不变，船身上浮一些（V排 变小）',
            isCorrect: true,
            diagnosis: '大彻大悟！始终漂浮故 F浮 = G船 不变；又因 F浮 = ρ液gV排，海水 ρ液 变大故 V排 变小，船身上浮一些！',
          },
          {
            id: 'C',
            label: 'F浮 不变，吃水体积 V排 也不变',
            isCorrect: false,
            trapTag: '混淆船身总体积与水下排开体积陷阱',
            diagnosis: '前半句F浮不变全对！但如果水下V排也不变，根据F浮=ρ液gV排，海水密度ρ液变大了，乘出来的浮力岂不就变大失衡了？所以船身一定会往上浮起一点让V排变小！',
          },
        ],
        shieldTip: '漂浮悬浮是一家，浮力永远等于它自己的重力 G（轮船、密度计换液体浮力永不变）！',
      },
    ],
    summaryPoints: [
      '求浮力四大武器：① 称重法 F浮 = G - F拉；② 阿基米德 F浮 = G排 = ρ液gV排；③ 漂浮/悬浮平衡法 F浮 = G物；④ 压力差法 F浮 = F向上 - F向下（桥墩深埋河底无下表面向上水压，故不受浮力！）。',
      '沉浮条件（浸没松手）：ρ物 < ρ液 上浮至漂浮；ρ物 = ρ液 悬浮；ρ物 > ρ液 下沉至沉底（F浮 < G物）。',
    ],
    CanvasComponent: BuoyancyTankCanvas,
  },

  {
    id: 'phy8-lever-pulley',
    gradeId: 'G8',
    subject: '初中物理',
    grade: '八年级',
    chapter: '八下 · 杠杆力臂与简单机械效率',
    title: '杠杆平衡与斜拉力臂 · 弹簧秤倾斜实验台',
    subtitle: '弹簧测力计从竖直拉变成斜着拉，杠杆保持水平，拉力变不变？看红色垂直力臂缩水真相！',
    params: [
      { key: 'dRight', symbol: 'd', label: '右侧挂点距支点格数', description: '挂钩离支点 O 的水平格数（左端固定 6N×4格=24）', min: 3, max: 6, step: 1, defaultValue: 4, color: '#0284c7' },
      { key: 'angleDeg', symbol: 'α', label: '弹簧测力计拉力夹角 (°)', description: '90°=竖直向下拉（力臂最长最省力）｜ 30°=大幅斜拉', min: 30, max: 90, step: 15, defaultValue: 90, color: '#e11d48', motion: 'continuous' },
    ],
    presets: [
      { id: 'lv-90', label: '竖直向下拉 (90°, 拉力6N)', emoji: '⬇️', values: { dRight: 4, angleDeg: 90 }, note: '竖直拉时力臂正好沿着杠杆尺等于4格，两边对称，只需 6.0N 拉力！' },
      { id: 'lv-30', label: '斜拉30°（力臂缩半，拉力暴增至12N!）', emoji: '↘️', values: { dRight: 4, angleDeg: 30 }, note: '挂点还在第4格没动，但斜成30°后，从支点O到力作用线的红色垂直力臂缩短成 2.0 格，拉力翻倍飙升到 12.0N！' },
    ],
    quests: [
      {
        id: 'phy8-lv-q1',
        level: 1,
        title: '亲手体验“斜拉测力计导致力臂减半、拉力翻倍”',
        story: '保持右侧挂在第 4 格不变，把弹簧测力计从竖直 90° 慢慢斜拉到 30°，看红色真实力臂 L₁ 和测力计读数的变化！',
        goalHint: '保持 dRight = 4 格，将测力计夹角 angleDeg 调至 30°',
        initialParams: { dRight: 4, angleDeg: 90 },
        checkSuccess: ({ dRight, angleDeg }) => dRight === 4 && angleDeg === 30,
        liveProgressHint: () => '把红色夹角滑块往左拉到 30° 观察红色垂直线段！',
        encouragement: '一眼看透力臂本质！力臂绝不是“支点到作用点的距离”，而是“支点到【力的作用线】的垂直距离”！',
        plainExplanation: '这也解释了“在杠杆上某点求最小动力”的作图神技：连接【支点 O 与该作用点 P】直接作为最长力臂，过 P 点作垂直于 OP 的力，力臂最长所以最省力！',
      },
    ],
    pitfalls: [
      {
        id: 'phy8-lv-pf1',
        tag: '高频陷阱',
        title: '把“功率大（做功快）”、“省力”和“机械效率高（有用功占比高）”彻底混为一谈！',
        wrongHabit: '判断题：“越省力的机械，机械效率就越高”或“功率越大的机器，机械效率越高”——顺手打 √！',
        rightUnderstanding: '① 功率 P=W/t 只管快慢；② 省力只管力小（往往更费距离，不省功！使用任何机械都【不省功】）；③ 机械效率 η = W有/W总 只看“少做额外冤枉功”（比如使用动滑轮虽然省了一半力，但不得不额外提起动滑轮自身重力做额外功，机械效率反而比直接用手提更低！）。',
        exampleCase: '提高滑轮组机械效率的真正办法：① 增加被提升重物的重力 G（分母分子一起涨，有用占比变大！）；② 减轻动滑轮自重与绳摩擦！（注意：改变绕绳段数 n 或提升高度 h、提升速度 v，机械效率完全不变！）',
      },
    ],
    traps: [
      {
        id: 'phy8-lv-tr1',
        title: '提高滑轮组机械效率伪方法陷阱',
        question: '用同一个滑轮组（不计绳重和摩擦，动滑轮重不可忽略）提升重物，采取下列哪种措施【可以提高】该滑轮组的机械效率？',
        options: [
          {
            id: 'A',
            label: '把物体提升得更高一些，或者拉绳子的速度更快一些',
            isCorrect: false,
            trapTag: '误以为高度h和速度v影响效率陷阱',
            diagnosis: '套公式看看：η = Gh / [(G + G动)h] = G / (G + G动)，上下高度 h 直接约掉了！提多高、拉多快对机械效率一点影响都没有！',
          },
          {
            id: 'B',
            label: '改变滑轮组的绕绳方式，让承担物重的绳子段数 n 更多更省力',
            isCorrect: false,
            trapTag: '误以为越省力机械效率越高陷阱',
            diagnosis: '绕绳越省力只是拉力小了、拉绳距离长了，但动滑轮还是那个动滑轮，η = G / (G + G动) 一点没变！省力不省功也不提效！',
          },
          {
            id: 'C',
            label: '增加每次所提升重物的重力 G',
            isCorrect: true,
            diagnosis: '一针见血！动滑轮自重不变（额外负担固定），挂的货物 G 越重，“有用功占比 G/(G+G动)”就越大，机械效率稳步升高！',
          },
        ],
        shieldTip: '同一滑轮组提效率：重物越重效率越高（η = G / (G + G动)），与高度、速度、绕法无关！',
      },
    ],
    summaryPoints: [
      '杠杆平衡条件：动力 × 动力臂 = 阻力 × 阻力臂（F₁L₁ = F₂L₂）；力臂是支点到【力的作用线】的垂线段。',
      '省力杠杆（L₁>L₂ 省力费距离：羊角锤、钢丝钳）；费力杠杆（L₁<L₂ 费力省距离：筷子、镊子、钓鱼竿）；等臂杠杆（天平、定滑轮）。',
      '功的原理：使用任何机械都不省功；机械效率 η = W有/W总 永远小于 100%，与功率大小和是否省力无必然关系。',
    ],
    CanvasComponent: LeverArmCanvas,
  },
];
