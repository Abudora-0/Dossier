<div dir="rtl">

# Dossier

[English](../../README.md) · [Español](README.es.md) · [Français](README.fr.md) · [简体中文](README.zh-CN.md) · **اردو**

نوکری کی درخواستوں کے لیے Kanban ٹریکر۔ ہر درخواست کو خواہش کی فہرست سے آفر تک کھینچ کر لے جائیں، آخری تاریخوں پر نظر رکھیں اور دیکھیں کہ معاملہ کہاں پہنچا ہے۔ [لائیو آزمائیں](https://dosssier.vercel.app/)۔

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-PolyForm_Noncommercial-c9a26b.svg)](../../LICENSE)

## ڈیزائن

کاغذی فائلوں والی میز۔ ہلکا کریم پس منظر، ٹیب والے فولڈر بطور کالم، درخواستیں لکیر دار کارڈز پر، ترجیح ترچھی ربڑ کی مہر کی صورت میں، Courier Prime ٹائپ رائٹر لیبل، اور آفر ملنے پر فوری تار کی شکل میں جشن۔

## خصوصیات

- پانچ فولڈر: خواہش، درخواست دی، انٹرویو، آفر اور مسترد، اور ان کے درمیان ڈریگ اینڈ ڈراپ
- کارڈ کو اگلے مرحلے پر بھیجنے کا بٹن
- ہر کارڈ پر کمپنی، عہدہ، مقام، تنخواہ، آخری تاریخ، ترجیح، نوٹس اور درخواست کی تاریخ
- اونچی، درمیانی اور کم ترجیح کی مہریں
- گزری ہوئی آخری تاریخیں سرخ ہو جاتی ہیں
- کمپنی، عہدے یا ترجیح سے تلاش اور فلٹر
- ہر مرحلے کی گنتی والا شماریات کا صفحہ
- آفر کے مرحلے پر پہنچنے پر کاغذی پھول
- ڈیمو کے لیے ایک کلک میں نمونہ ڈیٹا
- GitHub سے سائن ان، تاکہ آپ کا بورڈ نجی رہے

## کس سے بنا ہے

Next.js 14 (App Router)، TypeScript، Tailwind CSS 3، NextAuth.js 4، Supabase پر PostgreSQL، Prisma 5، dnd-kit، Recharts، date-fns اور Lucide آئیکنز۔

## خود چلائیں

آپ کو Node.js 18 یا نیا ورژن، ایک PostgreSQL ڈیٹا بیس ([Supabase](https://supabase.com/) کا مفت پلان کافی ہے) اور ایک [GitHub OAuth ایپ](https://github.com/settings/developers) چاہیے۔

</div>

```bash
git clone https://github.com/Abudora-0/Dossier.git
cd Dossier
npm install
```

<div dir="rtl">

`.env.local` بنائیں:

</div>

```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your_random_secret
NEXTAUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

<div dir="rtl">

</div>

```bash
npx prisma migrate dev
npm run dev
```

<div dir="rtl">

http://localhost:3000 کھولیں۔

## پروجیکٹ کی ساخت

</div>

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

<div dir="rtl">

## لائسنس

[PolyForm Noncommercial 1.0.0](../../LICENSE)۔ آپ غیر تجارتی مقاصد کے لیے یہ کوڈ پڑھ، چلا، سیکھ اور تبدیل کر سکتے ہیں۔ اسے بیچنے یا کسی کمائی والے کام میں استعمال کرنے کے لیے تحریری اجازت ضروری ہے: abudora.dev@gmail.com

مزید دیکھیں: [نوٹس](../../NOTICE.md)، [سیکیورٹی پالیسی](../../SECURITY.md)، [تعاون کی گائیڈ](../../CONTRIBUTING.md) اور [ضابطہ اخلاق](../../CODE_OF_CONDUCT.md)۔ یہ دستاویزات انگریزی میں ہیں۔

</div>
