# Dossier

[English](../../README.md) · **Español** · [Français](README.fr.md) · [简体中文](README.zh-CN.md) · [اردو](README.ur.md)

Un tablero Kanban para tus solicitudes de empleo. Arrastra cada una desde la lista de deseos hasta la oferta, vigila las fechas límite y mira en qué punto está todo. [Pruébalo en vivo](https://dosssier.vercel.app/).

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-PolyForm_Noncommercial-c9a26b.svg)](../../LICENSE)

## Diseño

Un escritorio de expedientes de papel. Fondo color crema, columnas como carpetas manila con sus pestañas, solicitudes en fichas rayadas, prioridades como sellos de goma inclinados, etiquetas de máquina de escribir en Courier Prime y una celebración de oferta con forma de telegrama urgente.

## Funciones

- Cinco carpetas: deseos, enviada, entrevista, oferta y rechazada, con arrastrar y soltar entre ellas
- Un botón que mueve la ficha a la siguiente etapa
- Empresa, puesto, ubicación, salario, fecha límite, prioridad, notas y fecha de envío en cada ficha
- Sellos de prioridad alta, media y baja
- Las fechas límite vencidas se ponen en rojo
- Búsqueda y filtro por empresa, puesto o prioridad
- Una vista de estadísticas con el recuento por etapa
- Confeti cuando una solicitud llega a oferta
- Datos de ejemplo con un clic
- Inicio de sesión con GitHub para que tu tablero sea privado

## Tecnologías

Next.js 14 (App Router), TypeScript, Tailwind CSS 3, NextAuth.js 4, PostgreSQL en Supabase, Prisma 5, dnd-kit, Recharts, date-fns e iconos Lucide.

## Ejecútalo tú mismo

Necesitas Node.js 18 o superior, una base de datos PostgreSQL (sirve el plan gratuito de [Supabase](https://supabase.com/)) y una [aplicación OAuth de GitHub](https://github.com/settings/developers).

```bash
git clone https://github.com/Abudora-0/Dossier.git
cd Dossier
npm install
```

Crea `.env.local`:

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

Abre http://localhost:3000.

## Estructura del proyecto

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

## Licencia

[PolyForm Noncommercial 1.0.0](../../LICENSE). Puedes leer, ejecutar, estudiar y modificar este código con fines no comerciales. Para venderlo, o usarlo en algo que genere dinero, necesitas permiso por escrito: abudora.dev@gmail.com.

Consulta también los [avisos](../../NOTICE.md), la [política de seguridad](../../SECURITY.md), la [guía para contribuir](../../CONTRIBUTING.md) y el [código de conducta](../../CODE_OF_CONDUCT.md). Estos documentos están en inglés.
