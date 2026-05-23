# DESIGN.md

## 气质与意象

晨光中的大学图书馆：深色木质书架与浅灰石材墙面，透光落地窗洒下青绿色光影，空气中有知识流动的清冷感。信息架构如图书馆索引系统——精准、可导航、一目了然。

## 配色方案

- 主色（Deep Navy）：`#1e3a5f` — 深蓝，深夜图书馆的沉稳底色
- 主色亮（Teal Accent）：`#0d9488` — 青绿，晨光透过玻璃的生机
- 主色浅（Teal Light）：`#14b8a6` — 青绿亮色，用于 Hover / CTA
- 辅助色（Slate 50）：`#f8fafc` — 浅灰白，页面底色
- 辅助色（Slate 100）：`#f1f5f9` — 卡片背景 / 侧边栏底色
- 文字主色：`#0f172a` — 深色标题
- 文字次要：`#64748b` — 次要信息 / 描述
- 边框色：`#e2e8f0` — 卡片/分割线
- 成功色：`#10b981`
- 警告色：`#f59e0b`
- 危险色：`#ef4444`

## 字体排版

- 中文优先：PingFang SC / Microsoft YaHei（系统字体栈已内置）
- 标题：font-semibold / text-2xl~text-lg，紧凑行高
- 正文：font-normal / text-sm / text-base，行高 1.6
- 数据数字：tabular-nums / font-bold / text-3xl

## 视觉策略

- 卡片圆角：rounded-xl (12px)，大卡片用 rounded-2xl (16px)
- 阴影：subtle shadow（shadow-sm），hover 时 shadow-md
- 侧边栏：深蓝底色 + 白色文字，选中项用青绿色高亮
- 顶部导航：白底 + 细边框底部，logo 区深蓝色

## 动效与交互

- 过渡：transition-all duration-200，ease-out
- 卡片 Hover：轻微上移 translate-y-[-2px] + shadow-md
- 按钮 Hover：背景色加深 10%
- 页面切换：无动画，保持即时响应感

## 页面结构

- 左侧栏宽：w-64，深蓝底色
- 顶部栏高：h-16，白底
- 内容区：p-6，浅灰白底
- 卡片间距：gap-6
- Dashboard：2行统计卡片 + 即将截止 + 最近记录

## 设计禁忌

- 禁止渐变背景
- 禁止大量圆角（>20px）
- 禁止卡通/可爱风格插图
- 禁止纯黑 (#000) 或纯白 (#fff) 大面积色块
- 禁止彩色阴影
