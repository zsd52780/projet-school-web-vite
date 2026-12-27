export const avatars = [
  { id: 'orchid', label: '兰紫', color: '#EDD8F4', initials: 'T' },
  { id: 'sage', label: '鼠尾草绿', color: '#DDEBDD', initials: 'T' },
  { id: 'peach', label: '暖杏', color: '#F4DDCB', initials: 'T' },
  { id: 'sky', label: '晴蓝', color: '#DCE6F3', initials: 'T' },
]

export const features = [
  { id: 'json', name: 'JSON 格式化', description: '把复杂的数据结构变得清晰，让每一层嵌套一目了然。', category: '开发工具', status: '待开放', icon: 'code', tags: ['JSON', '格式整理'], mockUserCount: 128, details: '规划支持 JSON 格式化、缩进展示与复制。当前为功能目录的示例条目，尚未提供真实解析或格式化能力。' },
  { id: 'text', name: '文本统计', description: '快速了解文本的字符数、非空白字符数与非空行数。', category: '文本处理', status: '待开放', icon: 'file', tags: ['文本', '统计'], mockUserCount: 86, details: '规划提供字符统计与非空行统计。当前仅展示功能说明，输入与计算能力将在后续确认后开放。' },
  { id: 'color', name: '颜色转换', description: '在 HEX 与 RGB 之间转换，为设计与开发找到相同的颜色。', category: '设计辅助', status: '待开放', icon: 'palette', tags: ['HEX', 'RGB'], mockUserCount: 54, details: '规划支持六位 HEX 与 RGB 数值转换及颜色预览。当前为占位数据，不提供真实转换结果。' },
]

export const products = [
  { id: 'portfolio', name: '个人作品集网页模板', description: '清晰呈现个人介绍、项目经历和技术积累。', category: '网页模板', price: 29, mockSales: 42, mockRating: 4.8, mockReviewCount: 16, coverClass: 'cover-portfolio', symbol: '</>', format: '示例 HTML / CSS', audience: '希望搭建个人页面的前端初学者', contents: ['个人介绍版式示例', '项目展示区域示例', '响应式排版说明'], details: '一份用于展示作品集内容结构的模板商品示例。商品信息和价格均为假数据，不提供实际文件交付。' },
  { id: 'vue-notes', name: 'Vue 入门学习笔记', description: '从组件与响应式出发，整理你的前端学习路线。', category: '学习资料', price: 19, mockSales: 68, mockRating: 4.7, mockReviewCount: 24, coverClass: 'cover-notes', symbol: 'V', format: '示例 PDF 文档', audience: '正在学习 Vue 的同学', contents: ['组件基础章节示例', '响应式数据章节示例', '学习清单示例'], details: '以 Vue 学习笔记为主题的演示商品，用于验证列表、详情和订单展示。当前没有真实付费文档。' },
  { id: 'dashboard', name: '轻量数据面板模板', description: '为数据展示准备一套简洁、有序的界面结构。', category: '网页模板', price: 49, mockSales: 25, mockRating: 4.6, mockReviewCount: 9, coverClass: 'cover-dashboard', symbol: '▤', format: '示例 Vue 页面', audience: '想练习页面布局与组件拆分的同学', contents: ['面板布局示例', '数据模块示例', '交互说明示例'], details: '数据面板模板的演示条目，包含模拟封面、说明与价格，不包含可下载的项目文件。' },
  { id: 'frontend-guide', name: '前端知识整理手册', description: '把 HTML、CSS 与 JavaScript 的知识串成体系。', category: '学习资料', price: 15, mockSales: 91, mockRating: 4.9, mockReviewCount: 31, coverClass: 'cover-guide', symbol: '{ }', format: '示例 PDF 文档', audience: '需要整理前端基础知识的同学', contents: ['HTML 语义化提纲', 'CSS 布局提纲', 'JavaScript 基础提纲'], details: '用于商城页面展示的知识手册示例。章节内容是结构占位，不代表已经完成的真实资料。' },
  { id: 'task-project', name: '任务清单项目示例', description: '从一份清单开始，理解状态与交互的组织方式。', category: '项目示例', price: 39, mockSales: 37, mockRating: 4.5, mockReviewCount: 12, coverClass: 'cover-task', symbol: '✓', format: '示例 Vue 工程', audience: '准备练习完整小项目的同学', contents: ['任务列表结构说明', '状态管理示意', '组件划分说明'], details: '任务清单项目的示例商品，仅用于模拟购买流程；暂不提供真实源码或下载链接。' },
  { id: 'component-project', name: '界面组件练习集', description: '用表单、卡片和弹窗，练习可复用的界面设计。', category: '项目示例', price: 35, mockSales: 53, mockRating: 4.7, mockReviewCount: 20, coverClass: 'cover-components', symbol: '◫', format: '示例 Vue 组件', audience: '学习可复用组件的前端开发者', contents: ['表单组件说明', '卡片组件说明', '弹窗组件说明'], details: '组件练习集的假数据条目。此页面只展示资源的概念与构成，模拟购买不会交付文件。' },
]

export const profile = {
  nickname: '站长', title: '个人资料待完善', location: '待补充',
  bio: '这里将记录我的学习、实践与思考。个人简介及真实项目资料准备好后，会在这里逐步补充。',
  skills: [
    { group: '前端方向 · 示例', items: ['HTML', 'CSS', 'JavaScript', 'Vue'] },
    { group: '工程实践 · 示例', items: ['Git', '响应式布局', '组件设计'] },
  ],
  experience: [{ period: '时间待补充', title: '学习与实践经历', description: '在这里补充真实的学习阶段、实践内容和收获。' }],
  projects: [
    { id: 'project-one', name: '项目名称待补充', description: '在这里介绍项目解决的问题、负责的部分和实现过程。', technologies: ['技术栈待补充'], coverClass: 'project-one' },
    { id: 'project-two', name: '更多实践待整理', description: '后续补充真实项目截图、代码仓库和可访问的演示地址。', technologies: ['项目资料待补充'], coverClass: 'project-two' },
  ], contacts: [],
}
