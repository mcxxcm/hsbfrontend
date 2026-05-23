# AGENTS.md

## 项目概览

CampusNavigator - AI 驱动的大学生成长机会导航平台，包含**学生端**和**发布端**两个门户。

- **学生端**：帮助学生通过 AI 智能匹配发现成长机会，管理成长档案
- **发布端**：帮助老师、实验室负责人、企业招聘方等发布和管理校园机会

## 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **Icons**: lucide-react

## 目录结构

```
├── public/                 # 静态资源
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 全局布局（AuthProvider + RouteGuard + AppShell）
│   │   ├── page.tsx            # 发布端 Dashboard 首页
│   │   ├── globals.css         # 全局样式与自定义主题
│   │   ├── login/
│   │   │   └── page.tsx        # 登录/注册页面（含角色选择：学生端/发布端）
│   │   ├── student/
│   │   │   ├── page.tsx        # 学生端首页 / 机会广场
│   │   │   ├── profile/
│   │   │   │   └── page.tsx    # 学生画像页（AI分析输入）
│   │   │   ├── recommendations/
│   │   │   │   └── page.tsx    # AI智能推荐结果页
│   │   │   ├── match-report/
│   │   │   │   └── page.tsx    # 匹配报告页
│   │   │   ├── materials/
│   │   │   │   └── page.tsx    # 材料生成页
│   │   │   └── growth/
│   │   │       └── page.tsx    # 成长资产页（Timeline）
│   │   ├── publish/
│   │   │   └── page.tsx        # 发布机会页面（4步表单）
│   │   ├── published/
│   │   │   ├── page.tsx        # 已发布机会管理
│   │   │   └── [id]/
│   │   │       └── page.tsx    # 机会详情页
│   │   ├── applications/
│   │   │   └── page.tsx        # 报名情况
│   │   ├── statistics/
│   │   │   └── page.tsx        # 数据统计
│   │   ├── settings/
│   │   │   └── page.tsx        # 设置
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── login/route.ts    # 登录API（支持学生端/发布端）
│   │       │   └── register/route.ts # 注册API
│   │       └── skills/route.ts       # 技能标签库API
│   ├── components/
│   │   ├── app-shell.tsx          # 应用外壳（根据路由切换学生端/发布端布局）
│   │   ├── auth-provider.tsx      # 认证上下文（含portal字段）
│   │   ├── route-guard.tsx        # 路由守卫（支持双端路由控制）
│   │   ├── student-top-nav.tsx    # 学生端顶部导航栏
│   │   ├── sidebar.tsx            # 发布端左侧导航栏
│   │   ├── top-nav.tsx            # 发布端顶部导航栏
│   │   └── ui/                    # shadcn/ui 组件库
│   ├── hooks/
│   └── lib/
│       └── utils.ts
├── DESIGN.md               # 设计规范
└── package.json
```

## 构建和测试命令

- 安装依赖：`pnpm install`
- 开发运行：`pnpm dev`（端口 5000）
- 类型检查：`pnpm ts-check`
- Lint 检查：`pnpm lint`
- 构建：`pnpm build`
- 生产运行：`pnpm start`

## API 接口

- `POST /api/auth/login` — 登录（参数：email, password；返回含 portal 字段）
- `POST /api/auth/register` — 注册（参数：name, email, password, organization, role, portal）
- `GET /api/skills` — 获取技能标签库（支持 ?q=搜索 & ?category=分类筛选）

### 测试账号

**学生端：**
- li@csu.edu.cn / 123456（李明，中南大学）
- chen@csu.edu.cn / 123456（陈思雨，中南大学）

**发布端：**
- zhang@csu.edu.cn / 123456（张教授，计算机学院）
- wang@company.com / 123456（王经理，字节跳动）

## 代码风格指南

- 使用 TypeScript strict 模式，禁止隐式 any
- 所有函数参数和返回值必须有明确类型
- 客户端组件必须标记 'use client'
- 使用 shadcn/ui 组件，遵循其 API 规范
- 样式使用 Tailwind CSS 4，自定义颜色通过 CSS 变量（navy-*, teal-*）
- 学生端使用内联 style 设置品牌色（#2F80ED, #27C6A8）
- 图标统一使用 lucide-react
- 导航选中逻辑：使用 `isActiveNav(pathname, href, exact)` 函数

## 双端架构

- 登录页面支持角色选择（学生端/发布端），登录后自动跳转对应门户
- `AppShell` 根据路由前缀切换布局：`/student/*` 使用学生端顶部导航布局，其余使用发布端侧边栏布局
- `RouteGuard` 防止跨端访问：学生端用户不能访问发布端页面，反之亦然
- `AuthProvider` 的 user 对象包含 `portal` 字段（'student' | 'publisher'）

## 关键设计决策

- **学生端**：顶部导航（现代风格），蓝绿配色(#2F80ED + #27C6A8)，大圆角卡片，AI智能感
- **发布端**：左侧边栏（专业风格），深蓝+青绿配色(navy + teal)，信息密度较高
- 登录页独立布局（无侧边栏/顶部导航），左右分栏设计
- 技能标签：支持从后端标签库选择 + 自由输入
- 学生端核心流程：机会广场 → 画像输入 → AI推荐 → 匹配报告 → 材料生成 → 成长档案
