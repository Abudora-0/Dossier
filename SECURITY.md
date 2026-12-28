# Security Policy

## Supported versions

Only the latest code on `main` and the current live deployment get fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Email abudora.dev@gmail.com with the subject "Security: Dossier" and include:

- what you found and why it matters
- steps to reproduce it
- the URL or commit you tested

You should get a reply within 7 days. Please give a fix a reasonable time to ship before sharing details publicly. Test only with your own accounts and data.

## Notes for this project

- Database URL, NextAuth secret and GitHub OAuth secret belong in `.env.local` and never in git.
- Reports about one user reading or changing another user's applications are especially welcome.
