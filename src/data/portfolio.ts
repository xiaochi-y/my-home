export const skills = [
  "JavaScript 核心：原型链、闭包、事件循环、this 指向，能讲清代码为什么这样运行",
  "React 与 TypeScript：Hooks、组件设计、状态管理，理解 Fiber 与 Diff 的大致原理",
  "工程化：Vite 构建、模块化、ESLint 规范与基础性能优化",
  "浏览器与网络：渲染流程、重排重绘、HTTP 缓存、跨域与 HTTPS 握手",
];

export const projects = [
  {
    title: "轻食记 · 饮食记录 App",
    description: [
      "记录每日三餐与热量摄入",
      "支持按周统计图表和热量目标提醒",
      "数据保存在本地 IndexedDB，离线可用",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand", "ECharts"],
    date: "2026-11-18",
    imageUrl: "https://picsum.photos/seed/mealkeeper/800/500",
  },
  {
    title: "个人博客系统",
    description: [
      "基于 Markdown 的文章管理与标签分类",
      "支持代码高亮、目录大纲和深浅色主题切换",
      "部署在 GitHub Pages，自动构建发布",
    ],
    technologies: ["React", "React Router", "MDX", "Vite"],
    date: "2026-09-05",
    imageUrl: "https://picsum.photos/seed/myblog/800/500",
  },
  {
    title: "在线协作白板",
    description: [
      "支持自由绘制、便签、图形和文字工具",
      "多人实时同步画布内容与光标位置",
      "提供撤销重做和画布导出 PNG",
    ],
    technologies: ["React", "Canvas", "WebSocket", "Node.js"],
    date: "2026-07-22",
    imageUrl: "https://picsum.photos/seed/whiteboard/800/500",
  },
  {
    title: "电商后台管理系统",
    description: [
      "商品、订单、用户模块的增删改查与权限控制",
      "订单趋势与销售数据可视化看板",
      "封装通用表格、表单和弹窗业务组件",
    ],
    technologies: ["React", "Ant Design", "ECharts", "Axios"],
    date: "2026-05-10",
    imageUrl: "https://picsum.photos/seed/adminpanel/800/500",
  },
  {
    title: "桌面音乐播放器",
    description: [
      "搜索歌曲、创建歌单与播放队列管理",
      "基于 Web Audio API 实现频谱可视化和歌词滚动",
      "使用 Electron 打包为 Windows 桌面应用",
    ],
    technologies: ["React", "Web Audio API", "Electron", "Vite"],
    date: "2026-03-14",
    imageUrl: "https://picsum.photos/seed/musicplayer/800/500",
  },
  {
    title: "Morandi UI 组件库",
    description: [
      "一套莫兰迪色系的轻量 React 组件库",
      "涵盖按钮、表单、弹窗、气泡提示等 20 余个组件",
      "使用 Storybook 编写组件文档与交互示例",
    ],
    technologies: ["React", "TypeScript", "Storybook", "Rollup"],
    date: "2026-01-20",
    imageUrl: "https://picsum.photos/seed/morandiu/800/500",
  },
];
