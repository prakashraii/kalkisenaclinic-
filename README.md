This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel (GitHub Actions CI/CD)

This project deploys via GitHub Actions (not Vercel’s built-in Git integration).

| Trigger | Workflow | Result |
| --- | --- | --- |
| Push / PR | `ci.yml` | Lint + build |
| Pull request into `main` | `vercel-preview.yml` | Preview deployment |
| Push to `main` | `vercel-production.yml` | Production deployment |

### One-time setup

1. Install the [Vercel CLI](https://vercel.com/docs/cli) and log in:

```bash
npm i -g vercel
vercel login
```

2. Link this repo to a Vercel project (creates `.vercel/project.json`):

```bash
vercel link
```

3. Create a Vercel token at [vercel.com/account/tokens](https://vercel.com/account/tokens).

4. In the GitHub repo go to **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
| --- | --- |
| `VERCEL_TOKEN` | Token from step 3 |
| `VERCEL_ORG_ID` | `orgId` from `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | `projectId` from `.vercel/project.json` |

5. Push to `main` to deploy production, or open a PR for a preview URL.

`vercel.json` sets `git.deploymentEnabled: false` so Vercel won’t also auto-deploy from Git (avoids duplicate builds).
