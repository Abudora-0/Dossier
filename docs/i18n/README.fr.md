# Dossier

[English](../../README.md) · [Español](README.es.md) · **Français** · [简体中文](README.zh-CN.md) · [اردو](README.ur.md)

Un tableau Kanban pour suivre vos candidatures. Faites glisser chacune de la liste d'envies jusqu'à l'offre, surveillez les échéances et voyez où vous en êtes. [Essayer en ligne](https://dosssier.vercel.app/).

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-PolyForm_Noncommercial-c9a26b.svg)](../../LICENSE)

## Design

Un bureau de dossiers papier. Fond crème, colonnes en chemises cartonnées avec de vrais onglets, candidatures sur fiches lignées, priorités en tampons inclinés, étiquettes de machine à écrire en Courier Prime et une offre fêtée sous forme de télégramme prioritaire.

## Fonctionnalités

- Cinq chemises : envies, envoyée, entretien, offre et refusée, avec glisser-déposer entre elles
- Un bouton qui fait passer une fiche à l'étape suivante
- Entreprise, poste, lieu, salaire, échéance, priorité, notes et date de candidature sur chaque fiche
- Tampons de priorité haute, moyenne et basse
- Les échéances dépassées passent au rouge
- Recherche et filtre par entreprise, poste ou priorité
- Une vue de statistiques avec le nombre par étape
- Des confettis quand une candidature atteint l'offre
- Des données d'exemple en un clic
- Connexion avec GitHub pour garder votre tableau privé

## Technologies

Next.js 14 (App Router), TypeScript, Tailwind CSS 3, NextAuth.js 4, PostgreSQL sur Supabase, Prisma 5, dnd-kit, Recharts, date-fns et les icônes Lucide.

## Lancer le projet

Il faut Node.js 18 ou plus récent, une base PostgreSQL (l'offre gratuite de [Supabase](https://supabase.com/) convient) et une [application OAuth GitHub](https://github.com/settings/developers).

```bash
git clone https://github.com/Abudora-0/Dossier.git
cd Dossier
npm install
```

Créez `.env.local` :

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

Ouvrez http://localhost:3000.

## Organisation du projet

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

## Licence

[PolyForm Noncommercial 1.0.0](../../LICENSE). Vous pouvez lire, exécuter, étudier et modifier ce code à des fins non commerciales. Pour le vendre, ou l'utiliser dans un produit qui rapporte de l'argent, il faut une autorisation écrite : abudora.dev@gmail.com.

Voir aussi les [mentions](../../NOTICE.md), la [politique de sécurité](../../SECURITY.md), le [guide de contribution](../../CONTRIBUTING.md) et le [code de conduite](../../CODE_OF_CONDUCT.md). Ces documents sont en anglais.
