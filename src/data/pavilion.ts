import type { ComponentMeta, TreeNode, DisassemblySequence, DynastyConfig, QuizQuestion, CameraPreset, CameraPresetConfig } from '@/types';

export const componentMetas: Record<string, ComponentMeta> = {
  'eaves-column-fl': {
    id: 'eaves-column-fl',
    name: '前左檐柱',
    category: 'column',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 30, width: 30, height: 240 },
    description: '檐柱是木结构建筑中最外一列柱子，承托屋檐重量。宋代檐柱高约为开间的1/10。',
    position: [-150, 120, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-350, 120, -100],
    mortiseTenon: { type: '卯口-管脚榫', connectedTo: ['base-fl', 'main-beam'] }
  },
  'eaves-column-fr': {
    id: 'eaves-column-fr',
    name: '前右檐柱',
    category: 'column',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 30, width: 30, height: 240 },
    description: '檐柱是木结构建筑中最外一列柱子，承托屋檐重量。',
    position: [150, 120, -100],
    rotation: [0, 0, 0],
    disassembleTo: [350, 120, -100],
    mortiseTenon: { type: '卯口-管脚榫', connectedTo: ['base-fr', 'main-beam'] }
  },
  'eaves-column-bl': {
    id: 'eaves-column-bl',
    name: '后左檐柱',
    category: 'column',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 30, width: 30, height: 240 },
    description: '后檐柱，与前檐柱对称布置。',
    position: [-150, 120, 100],
    rotation: [0, 0, 0],
    disassembleTo: [-350, 120, 100],
    mortiseTenon: { type: '卯口-管脚榫', connectedTo: ['base-bl', 'main-beam'] }
  },
  'eaves-column-br': {
    id: 'eaves-column-br',
    name: '后右檐柱',
    category: 'column',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 30, width: 30, height: 240 },
    description: '后檐柱，与前檐柱对称布置。',
    position: [150, 120, 100],
    rotation: [0, 0, 0],
    disassembleTo: [350, 120, 100],
    mortiseTenon: { type: '卯口-管脚榫', connectedTo: ['base-br', 'main-beam'] }
  },
  'base-fl': {
    id: 'base-fl',
    name: '前左柱础',
    category: 'base',
    dynasty: 'song',
    material: '青石',
    dimensions: { length: 50, width: 50, height: 15 },
    description: '柱础是柱子底部的石质基座，防潮并分散柱体压力于地基。',
    position: [-150, 7.5, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-350, 7.5, -280]
  },
  'base-fr': {
    id: 'base-fr',
    name: '前右柱础',
    category: 'base',
    dynasty: 'song',
    material: '青石',
    dimensions: { length: 50, width: 50, height: 15 },
    description: '柱础承托柱身，传递荷载至地基。',
    position: [150, 7.5, -100],
    rotation: [0, 0, 0],
    disassembleTo: [350, 7.5, -280]
  },
  'base-bl': {
    id: 'base-bl',
    name: '后左柱础',
    category: 'base',
    dynasty: 'song',
    material: '青石',
    dimensions: { length: 50, width: 50, height: 15 },
    description: '柱础承托柱身，传递荷载至地基。',
    position: [-150, 7.5, 100],
    rotation: [0, 0, 0],
    disassembleTo: [-350, 7.5, 280]
  },
  'base-br': {
    id: 'base-br',
    name: '后右柱础',
    category: 'base',
    dynasty: 'song',
    material: '青石',
    dimensions: { length: 50, width: 50, height: 15 },
    description: '柱础承托柱身，传递荷载至地基。',
    position: [150, 7.5, 100],
    rotation: [0, 0, 0],
    disassembleTo: [350, 7.5, 280]
  },
  'main-beam-f': {
    id: 'main-beam-f',
    name: '前檐大梁（栿）',
    category: 'beam',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 340, width: 35, height: 45 },
    description: '大梁（栿）是架于柱顶的主要梁架，承受其上屋顶全部重量。宋式建筑中梁的断面高宽比约为3:2。',
    position: [0, 265, -100],
    rotation: [0, 0, 0],
    disassembleTo: [0, 465, -100],
    mortiseTenon: { type: '馒头榫', connectedTo: ['eaves-column-fl', 'eaves-column-fr'] }
  },
  'main-beam-b': {
    id: 'main-beam-b',
    name: '后檐大梁（栿）',
    category: 'beam',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 340, width: 35, height: 45 },
    description: '后檐大梁，与前檐大梁对称。',
    position: [0, 265, 100],
    rotation: [0, 0, 0],
    disassembleTo: [0, 465, 100],
    mortiseTenon: { type: '馒头榫', connectedTo: ['eaves-column-bl', 'eaves-column-br'] }
  },
  'jin-fang-l': {
    id: 'jin-fang-l',
    name: '左金枋',
    category: 'fang',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 200, width: 18, height: 22 },
    description: '金枋是位于金柱之间或金柱与檐柱之间的联系构件，起稳定梁架作用。',
    position: [-150, 265, 0],
    rotation: [0, 0, 0],
    disassembleTo: [-350, 400, 0],
    mortiseTenon: { type: '燕尾榫', connectedTo: ['main-beam-f', 'main-beam-b'] }
  },
  'jin-fang-r': {
    id: 'jin-fang-r',
    name: '右金枋',
    category: 'fang',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 200, width: 18, height: 22 },
    description: '金枋连接前后大梁，增强整体刚度。',
    position: [150, 265, 0],
    rotation: [0, 0, 0],
    disassembleTo: [350, 400, 0],
    mortiseTenon: { type: '燕尾榫', connectedTo: ['main-beam-f', 'main-beam-b'] }
  },
  'lu-dou-fl': {
    id: 'lu-dou-fl',
    name: '前左栌斗',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 36, width: 36, height: 18 },
    description: '栌斗是斗拱最下层的大斗，承托整个斗拱并将荷载传至柱头。',
    position: [-150, 252, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-150, 380, -280],
    mortiseTenon: { type: '斗口', connectedTo: ['hua-gong-fl'] }
  },
  'lu-dou-fr': {
    id: 'lu-dou-fr',
    name: '前右栌斗',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 36, width: 36, height: 18 },
    description: '栌斗是斗拱最下层的大斗。',
    position: [150, 252, -100],
    rotation: [0, 0, 0],
    disassembleTo: [150, 380, -280]
  },
  'hua-gong-fl': {
    id: 'hua-gong-fl',
    name: '前左华拱',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 72, width: 14, height: 20 },
    description: '华拱是斗拱中向外出跳的水平构件，宋代称"抄"，每出一跳称"一抄"。',
    position: [-150, 275, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-150, 430, -200],
    mortiseTenon: { type: '嵌榫', connectedTo: ['lu-dou-fl', 'man-gong-fl'] }
  },
  'hua-gong-fr': {
    id: 'hua-gong-fr',
    name: '前右华拱',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 72, width: 14, height: 20 },
    description: '华拱向外出跳，承托撩檐枋。',
    position: [150, 275, -100],
    rotation: [0, 0, 0],
    disassembleTo: [150, 430, -200]
  },
  'man-gong-fl': {
    id: 'man-gong-fl',
    name: '前左慢拱',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 92, width: 14, height: 20 },
    description: '慢拱是斗拱中最长的横向拱，位于瓜子拱之上，起拉结和承托作用。',
    position: [-150, 295, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-280, 430, -100],
    mortiseTenon: { type: '嵌榫', connectedTo: ['hua-gong-fl'] }
  },
  'man-gong-fr': {
    id: 'man-gong-fr',
    name: '前右慢拱',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 92, width: 14, height: 20 },
    description: '慢拱横向拉结斗拱各层。',
    position: [150, 295, -100],
    rotation: [0, 0, 0],
    disassembleTo: [280, 430, -100]
  },
  'ling-gong-fl': {
    id: 'ling-gong-fl',
    name: '前左令拱',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 72, width: 14, height: 20 },
    description: '令拱是斗拱最外跳或最上跳的横拱，承托撩檐枋或橑风榑。',
    position: [-150, 315, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-150, 480, -100],
    mortiseTenon: { type: '嵌榫', connectedTo: ['man-gong-fl', 'shua-tou-fl'] }
  },
  'ling-gong-fr': {
    id: 'ling-gong-fr',
    name: '前右令拱',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 72, width: 14, height: 20 },
    description: '令拱位于斗拱最上层，承托檐部。',
    position: [150, 315, -100],
    rotation: [0, 0, 0],
    disassembleTo: [150, 480, -100]
  },
  'shua-tou-fl': {
    id: 'shua-tou-fl',
    name: '前左耍头',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 60, width: 14, height: 20 },
    description: '耍头是斗拱最上层向前伸出的构件，前端多雕作麻叶头或龙头，兼具装饰与承重功能。',
    position: [-150, 335, -100],
    rotation: [0, 0, 0],
    disassembleTo: [-150, 500, -50],
    mortiseTenon: { type: '嵌榫', connectedTo: ['ling-gong-fl'] }
  },
  'shua-tou-fr': {
    id: 'shua-tou-fr',
    name: '前右耍头',
    category: 'dougong',
    dynasty: 'song',
    material: '楠木',
    dimensions: { length: 60, width: 14, height: 20 },
    description: '耍头前端雕刻，兼具装饰与结构作用。',
    position: [150, 335, -100],
    rotation: [0, 0, 0],
    disassembleTo: [150, 500, -50]
  },
  'purlin-f': {
    id: 'purlin-f',
    name: '前檐檩',
    category: 'purlin',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 380, width: 24, height: 24 },
    description: '檩条（榑）是直接承托椽子的横向圆木构件，按位置分檐檩、金檩、脊檩。',
    position: [0, 345, -100],
    rotation: [0, 0, 0],
    disassembleTo: [0, 560, -100]
  },
  'purlin-b': {
    id: 'purlin-b',
    name: '后檐檩',
    category: 'purlin',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 380, width: 24, height: 24 },
    description: '后檐檩条，承托后坡椽子。',
    position: [0, 345, 100],
    rotation: [0, 0, 0],
    disassembleTo: [0, 560, 100]
  },
  'purlin-ridge': {
    id: 'purlin-ridge',
    name: '脊檩',
    category: 'purlin',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 380, width: 26, height: 26 },
    description: '脊檩位于屋顶最高处，是正脊下方的主要承重构件。',
    position: [0, 420, 0],
    rotation: [0, 0, 0],
    disassembleTo: [0, 660, 0]
  },
  'rafter-f': {
    id: 'rafter-f',
    name: '前坡椽子',
    category: 'rafter',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 150, width: 10, height: 14 },
    description: '椽子是密集排列于檩条上的细木，承托望板与屋面瓦件。',
    position: [0, 382, -50],
    rotation: [-0.55, 0, 0],
    disassembleTo: [0, 550, -250]
  },
  'rafter-b': {
    id: 'rafter-b',
    name: '后坡椽子',
    category: 'rafter',
    dynasty: 'song',
    material: '杉木',
    dimensions: { length: 150, width: 10, height: 14 },
    description: '后坡椽子，与前坡对称。',
    position: [0, 382, 50],
    rotation: [0.55, 0, 0],
    disassembleTo: [0, 550, 250]
  },
  'roof-deck': {
    id: 'roof-deck',
    name: '望板（屋面）',
    category: 'roof',
    dynasty: 'song',
    material: '杉木薄板',
    dimensions: { length: 360, width: 280, height: 3 },
    description: '望板是铺钉于椽子之上的木板，承托苫背层与瓦件。',
    position: [0, 400, 0],
    rotation: [0, 0, 0],
    disassembleTo: [0, 700, 0]
  }
};

export const componentTree: TreeNode[] = [
  {
    id: 'pavilion',
    name: '宋式亭子',
    isGroup: true,
    children: [
      {
        id: 'roof-group',
        name: '屋顶层',
        isGroup: true,
        children: [
          { id: 'roof-deck', name: '望板（屋面）' },
          { id: 'rafter-f', name: '前坡椽子' },
          { id: 'rafter-b', name: '后坡椽子' },
          { id: 'purlin-ridge', name: '脊檩' },
          { id: 'purlin-f', name: '前檐檩' },
          { id: 'purlin-b', name: '后檐檩' }
        ]
      },
      {
        id: 'dougong-group',
        name: '斗拱层（柱头铺作）',
        isGroup: true,
        children: [
          { id: 'shua-tou-fl', name: '前左耍头' },
          { id: 'shua-tou-fr', name: '前右耍头' },
          { id: 'ling-gong-fl', name: '前左令拱' },
          { id: 'ling-gong-fr', name: '前右令拱' },
          { id: 'man-gong-fl', name: '前左慢拱' },
          { id: 'man-gong-fr', name: '前右慢拱' },
          { id: 'hua-gong-fl', name: '前左华拱' },
          { id: 'hua-gong-fr', name: '前右华拱' },
          { id: 'lu-dou-fl', name: '前左栌斗' },
          { id: 'lu-dou-fr', name: '前右栌斗' }
        ]
      },
      {
        id: 'beam-group',
        name: '梁架层',
        isGroup: true,
        children: [
          { id: 'main-beam-f', name: '前檐大梁（栿）' },
          { id: 'main-beam-b', name: '后檐大梁（栿）' },
          { id: 'jin-fang-l', name: '左金枋' },
          { id: 'jin-fang-r', name: '右金枋' }
        ]
      },
      {
        id: 'column-group',
        name: '柱层',
        isGroup: true,
        children: [
          { id: 'eaves-column-fl', name: '前左檐柱' },
          { id: 'eaves-column-fr', name: '前右檐柱' },
          { id: 'eaves-column-bl', name: '后左檐柱' },
          { id: 'eaves-column-br', name: '后右檐柱' },
          { id: 'base-fl', name: '前左柱础' },
          { id: 'base-fr', name: '前右柱础' },
          { id: 'base-bl', name: '后左柱础' },
          { id: 'base-br', name: '后右柱础' }
        ]
      }
    ]
  }
];

export const disassemblySequence: DisassemblySequence = {
  buildingId: 'pavilion',
  order: [
    { componentId: 'roof-deck', delay: 0, duration: 800, easing: 'easeInOutCubic' },
    { componentId: 'rafter-f', delay: 150, duration: 800, easing: 'easeInOutCubic' },
    { componentId: 'rafter-b', delay: 150, duration: 800, easing: 'easeInOutCubic' },
    { componentId: 'purlin-ridge', delay: 200, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'purlin-f', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'purlin-b', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'shua-tou-fl', delay: 200, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'shua-tou-fr', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'ling-gong-fl', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'ling-gong-fr', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'man-gong-fl', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'man-gong-fr', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'hua-gong-fl', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'hua-gong-fr', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'lu-dou-fl', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'lu-dou-fr', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'main-beam-f', delay: 250, duration: 800, easing: 'easeInOutCubic' },
    { componentId: 'main-beam-b', delay: 0, duration: 800, easing: 'easeInOutCubic' },
    { componentId: 'jin-fang-l', delay: 150, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'jin-fang-r', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'eaves-column-fl', delay: 250, duration: 900, easing: 'easeInOutCubic' },
    { componentId: 'eaves-column-fr', delay: 0, duration: 900, easing: 'easeInOutCubic' },
    { componentId: 'eaves-column-bl', delay: 0, duration: 900, easing: 'easeInOutCubic' },
    { componentId: 'eaves-column-br', delay: 0, duration: 900, easing: 'easeInOutCubic' },
    { componentId: 'base-fl', delay: 200, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'base-fr', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'base-bl', delay: 0, duration: 700, easing: 'easeInOutCubic' },
    { componentId: 'base-br', delay: 0, duration: 700, easing: 'easeInOutCubic' }
  ]
};

export const dynasties: DynastyConfig[] = [
  {
    id: 'tang',
    name: '唐代',
    period: '公元618—907年',
    characteristics: '斗拱硕大、出檐深远、梁枋粗壮、整体雄浑大气。斗拱承重功能为主，装饰为辅。',
    componentIds: Object.keys(componentMetas),
    highlightDiffIds: ['lu-dou-fl', 'hua-gong-fl', 'main-beam-f', 'eaves-column-fl']
  },
  {
    id: 'song',
    name: '宋代',
    period: '公元960—1279年',
    characteristics: '斗拱比例缩小、出檐较浅、构件精巧秀丽。《营造法式》对建筑形制有详细规定。',
    componentIds: Object.keys(componentMetas),
    highlightDiffIds: ['ling-gong-fl', 'man-gong-fl', 'shua-tou-fl', 'jin-fang-l']
  },
  {
    id: 'qing',
    name: '清代',
    period: '公元1644—1911年',
    characteristics: '斗拱进一步缩小，趋于装饰化；梁枋断面增大，建筑整体庄重华丽。',
    componentIds: Object.keys(componentMetas),
    highlightDiffIds: ['shua-tou-fl', 'main-beam-f', 'purlin-ridge', 'roof-deck']
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'match',
    question: '请将构件名称与其对应功能进行匹配',
    options: [
      { id: 'opt1', label: '栌斗 — 斗拱最上层横拱' },
      { id: 'opt2', label: '栌斗 — 斗拱最下层大斗' },
      { id: 'opt3', label: '令拱 — 斗拱最下层大斗' },
      { id: 'opt4', label: '令拱 — 斗拱最上层横拱' }
    ],
    answer: ['opt2', 'opt4'],
    explanation: '栌斗是斗拱最下层的大斗，承托整个斗拱；令拱位于斗拱最上层，承托檐部檩条。'
  },
  {
    id: 'q2',
    type: 'order',
    question: '请按自上而下的顺序排列古建筑构件的拆解顺序',
    options: [
      { id: 'rafter', label: '椽子' },
      { id: 'purlin', label: '檩条' },
      { id: 'dougong', label: '斗拱' },
      { id: 'beam', label: '大梁' },
      { id: 'column', label: '柱子' }
    ],
    answer: ['rafter', 'purlin', 'dougong', 'beam', 'column'],
    explanation: '古建筑拆解遵循"自上而下、由外而内"的原则：先拆屋面椽子，再拆檩条、斗拱、梁架，最后拆柱子。'
  },
  {
    id: 'q3',
    type: 'match',
    question: '请识别榫卯类型与适用构件',
    options: [
      { id: 'opt1', label: '燕尾榫 — 枋类连接' },
      { id: 'opt2', label: '燕尾榫 — 柱础连接' },
      { id: 'opt3', label: '管脚榫 — 柱与柱础' },
      { id: 'opt4', label: '管脚榫 — 梁与柱' }
    ],
    answer: ['opt1', 'opt3'],
    explanation: '燕尾榫具有防拔脱功能，常用于枋类水平构件连接；管脚榫用于柱底插入柱础，防止柱脚移位。'
  }
];

export const cameraPresets: Record<CameraPreset, CameraPresetConfig> = {
  front: { position: [0, 300, 900], target: [0, 280, 0] },
  side: { position: [900, 300, 0], target: [0, 280, 0] },
  top: { position: [0, 900, 1], target: [0, 280, 0] },
  axonometric: { position: [600, 500, 600], target: [0, 280, 0] }
};
