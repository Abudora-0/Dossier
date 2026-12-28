# Dossier

[English](../../README.md) · [Español](README.es.md) · [Français](README.fr.md) · **简体中文** · [اردو](README.ur.md)

一个用看板管理求职申请的工具。把每份申请从心愿单一路拖到录用通知，盯住截止日期，随时掌握进度。[在线体验](https://dosssier.vercel.app/)。

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-PolyForm_Noncommercial-c9a26b.svg)](../../LICENSE)

## 设计

一张纸质档案桌。米色暖底，带标签页的牛皮纸文件夹作为列，申请是划线索引卡，优先级是斜盖的橡皮章，Courier Prime 打字机字体做标签，拿到录用时会弹出一封加急电报。

## 功能

- 五个文件夹：心愿单、已投递、面试、录用、已拒绝，卡片可拖放移动
- 一键把卡片推进到下一阶段
- 每张卡片记录公司、职位、地点、薪资、截止日期、优先级、备注和投递日期
- 高、中、低三种优先级印章
- 过期的截止日期会变红
- 按公司、职位或优先级搜索和筛选
- 统计视图显示各阶段数量
- 申请进入录用阶段时撒彩纸
- 一键填充演示数据
- 使用 GitHub 登录，看板仅自己可见

## 技术栈

Next.js 14（App Router）、TypeScript、Tailwind CSS 3、NextAuth.js 4、Supabase 上的 PostgreSQL、Prisma 5、dnd-kit、Recharts、date-fns 和 Lucide 图标。

## 本地运行

需要 Node.js 18 或更高版本、一个 PostgreSQL 数据库（[Supabase](https://supabase.com/) 免费版即可）和一个 [GitHub OAuth 应用](https://github.com/settings/developers)。

```bash
git clone https://github.com/Abudora-0/Dossier.git
cd Dossier
npm install
```

创建 `.env.local`：

```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your_random_secret
NEXTAUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

```bash
npx prisma migrate dev
npm run dev
```

打开 http://localhost:3000。

## 项目结构

```
app/
  api/auth/       GitHub OAuth
  api/jobs/       create, read, update, delete
  api/seed/       sample data
  dashboard/      the board
components/       board, columns, cards, stats, confetti
lib/              auth and Prisma client
prisma/           schema
```

## 许可证

[PolyForm Noncommercial 1.0.0](../../LICENSE)。你可以出于非商业目的阅读、运行、学习和修改这些代码。如需出售，或用于任何盈利用途，必须事先取得书面许可：abudora.dev@gmail.com。

另见[声明](../../NOTICE.md)、[安全政策](../../SECURITY.md)、[贡献指南](../../CONTRIBUTING.md)和[行为准则](../../CODE_OF_CONDUCT.md)（均为英文）。
