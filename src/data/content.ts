export type Section = {
  id: string;
  title: string;
  paragraphs: string[];
  points?: { title: string; text: string }[];
};

export type Practice = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publicationStatus: 'draft' | 'published';
  sections: Section[];
};

export const profile = {
  name: '个人空间',
  role: 'UED 设计师',
  shortBio: 'UED 设计师，关注跨境 ERP 与 B 端体验，探索 AI 和设计工具。',
  bio: '我是一个 UED 设计师，关注跨境 ERP 与 B 端体验。正在向产品方向拓展，也用 AI 探索设计与开发的协作方式。',
};

export const principles = [
  { title: '理解任务', description: '先看用户要完成什么，理解业务、流程与真正的问题。', type: 'task' },
  { title: '沿用规范', description: '让改动融入现有系统，把零散的方法沉淀为可复用的规则。', type: 'system' },
  { title: '落地验证', description: '考虑实现，也关注反馈，在设计与开发之间持续迭代。', type: 'build' },
] as const;

const practices: Practice[] = [
  {
    slug: 'self-shipping',
    title: '自发货订单体验优化',
    summary: '结合用户调研，梳理跨境 ERP 自发货场景中的订单筛选、列表信息与异常处理，让复杂的履约任务更清晰。',
    category: '用户体验 · 跨境 ERP',
    publicationStatus: 'draft',
    sections: [
      { id: 'context', title: '从用户的任务出发', paragraphs: ['订单页面需要同时承载查找、判断与处理。设计的起点，是弄清用户在什么场景下寻找订单、依赖哪些信息作出判断，以及遇到异常后如何继续。', '这份实践记录整理了自发货场景中的体验思路，目前仍在补充具体方案和验证资料。'] },
      { id: 'questions', title: '需要理清的三个问题', paragraphs: ['将复杂页面拆成连续的任务，能帮助我们判断哪些信息需要优先呈现。'], points: [ { title: '找到订单', text: '筛选条件是否符合用户的业务语言？常用条件能否快速组合，筛选结果是否容易理解？' }, { title: '判断状态', text: '列表能否帮助用户识别订单进度、物流信息和待处理事项？关键字段是否需要反复查看详情？' }, { title: '处理异常', text: '操作结果是否明确？失败原因是否可理解，能否找到下一步处理入口？' } ] },
      { id: 'approach', title: '让信息顺着任务展开', paragraphs: ['筛选区域围绕查找意图组织，列表优先呈现决策所需信息，异常反馈则需要指向可执行的后续动作。', '批量操作还需要说明适用范围、不可操作的原因，以及部分成功时的具体结果。这些状态应与单条操作遵循同一套业务规则。'] },
      { id: 'validation', title: '验证与下一步', paragraphs: ['接下来需要用真实任务走查筛选、列表判断和异常恢复，观察用户是否能独立完成流程。', '当前没有可公开的前后对比截图与成果数据，因此这份记录只呈现问题与设计判断，后续再补充证据。'] },
    ],
  },
  {
    slug: 'ad-time-distribution',
    title: '广告时间分布',
    summary: '探索超预算与曝光时间的对比展示，让时间分布更易读，帮助用户理解不同指标在一天中的关系。',
    category: '数据展示 · 交互探索',
    publicationStatus: 'draft',
    sections: [
      { id: 'context', title: '让分布关系一眼可读', paragraphs: ['这次探索关注广告场景中的时间分布：当超预算与曝光在不同时间发生，用户需要看见差异，也需要理解两者之间的关系。', '如果只展示独立数字，时间上的重叠、错位与持续时长都容易被忽略。'] },
      { id: 'comparison', title: '围绕同一条时间轴比较', paragraphs: ['比较应建立在一致的时间刻度上。先保证指标定义、时间范围与单位清楚，再决定使用哪一种图形。'], points: [ { title: '统一刻度', text: '相同时间位置表示相同时间段，避免用户在两张图之间反复换算。' }, { title: '区分指标', text: '用清晰的文字、图例和图形表达差别，让识别不只依赖颜色。' }, { title: '解释空值', text: '没有发生、没有数据与尚未统计是不同状态，需要分别表达。' } ] },
      { id: 'interaction', title: '从概览进入具体时段', paragraphs: ['概览负责显示整体分布，查看具体时段时再补充对应指标。悬停信息应能通过键盘或触摸访问，不能成为唯一的信息入口。', '跨天、时区和数据延迟同样影响理解，应在与任务有关的位置给出说明。'] },
      { id: 'validation', title: '继续验证可读性', paragraphs: ['后续需要用真实数据验证：用户是否能快速找到关键时段，能否准确区分两个指标，以及在小屏幕上是否仍然可读。', '目前记录的是展示方向，未据此声明业务改善或已上线结果。'] },
    ],
  },
  {
    slug: 'ai-design-guidelines',
    title: 'B 端 AI 设计规范',
    summary: '整理组件与交互规则，支持开发和 AI 沿用现有设计规范，让页面生成与后续修改有一致的依据。',
    category: '设计规范 · AI 协作',
    publicationStatus: 'draft',
    sections: [
      { id: 'context', title: '让设计规则被准确理解', paragraphs: ['B 端页面依赖大量可复用的组件和业务约定。让 AI 参与实现时，仅有一张截图往往不足以传达组件的使用边界、状态变化和交互规则。', '这份整理尝试把设计意图转化为开发与 AI 都能沿用的明确约束。'] },
      { id: 'foundation', title: '从现有系统建立基础', paragraphs: ['先识别系统已有的组件、颜色、字号与间距，再补充页面组合和交互说明。规则应有清楚的来源和适用范围。'], points: [ { title: '视觉变量', text: '用语义化变量表达文字、背景、边框和状态，减少页面之间的自由发挥。' }, { title: '组件用法', text: '说明选择条件、变体和组合方式，也说明什么情况下应该使用其他组件。' }, { title: '状态与反馈', text: '补齐加载、空、错误、权限不足和部分成功，避免只定义理想状态。' } ] },
      { id: 'workflow', title: '把规范放进协作流程', paragraphs: ['规范需要贴近真实交付：设计时复用，开发时查阅，AI 实现时作为上下文，验收时作为检查依据。', '当规则与真实页面出现分歧，应回到使用场景判断，再同步更新规范。文档的价值来自持续被使用。'] },
      { id: 'next', title: '在实际页面中迭代', paragraphs: ['下一步是选择具体页面验证规范是否充分，观察 AI 容易误解的地方，再补充例子与边界条件。', '这是一项持续整理的实践，尚未提供可以公开验证的效率或质量提升数据。'] },
    ],
  },
];

export const tool = {
  slug: 'web-to-figma',
  title: 'Web to Figma',
  summary: '持续迭代网页采集与 Figma 导入体验。',
  category: '工具实践 · 持续迭代',
  publicationStatus: 'draft' as const,
  sections: [
    { id: 'context', title: '连接网页与设计工具', paragraphs: ['围绕已有 Web to Figma 工具继续修改，探索网页采集与 Figma 导入之间的体验。工作重点是理解当前流程，定位问题，并逐步改进。', '这项实践属于对现有工具的持续迭代，不代表全部能力均为独立原创。'] },
    { id: 'flow', title: '关注完整的使用过程', paragraphs: ['从用户选择页面、启动采集，到等待处理、查看结果和进入 Figma，每一步都需要可理解的状态与反馈。'], points: [{ title: '开始之前', text: '让采集范围、操作方式和必要条件清晰可见。' }, { title: '执行过程中', text: '说明当前状态，发生错误时提供明确的恢复方式。' }, { title: '结果之后', text: '让导入结果可以被检查，区分完成、部分完成与失败。' }] },
    { id: 'iteration', title: '用真实页面持续检查', paragraphs: ['不同网页的布局、字体与资源会影响采集结果，需要在真实页面上检查修改效果。', '目前没有确认的公开安装包与版本记录，这里只记录迭代方向。'] },
  ] satisfies Section[],
};

export const previewDrafts = import.meta.env.DEV || import.meta.env.MODE === 'preview';
export const visiblePractices = practices.filter(item => item.publicationStatus === 'published' || previewDrafts);
export const visibleTool = tool.publicationStatus === ('published' as string) || previewDrafts ? tool : undefined;
