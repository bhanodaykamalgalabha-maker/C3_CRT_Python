# Audio AI Studio Monorepo

This monorepo contains the web app (Next.js), API (Fastify), shared packages, SDKs, and infra.

- apps/web — Next.js + Tailwind SaaS UI
- apps/api — Fastify API (TypeScript)
- packages/shared — Shared types and utilities
- packages/sdk-js — JavaScript SDK
- infra/terraform — Terraform for AWS (RDS, S3, EKS, etc.)
- .github/workflows — CI/CD

## Getting Started

- pnpm install
- pnpm dev

See `apps/web` and `apps/api` READMEs for app-specific steps.
