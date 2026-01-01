# Zenvor Monorepo

B2B SaaS product monorepo.

## Structure

- `apps/backend`: NestJS application (Port 4000)
- `apps/frontend`: Next.js application (Port 3000)
- `packages/config`: Shared configuration

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Environment Setup:
   - Copy `.env.example` to `.env` in root.
   - Copy `.env.example` to `.env` in `apps/backend`.
   - Copy `.env.example` to `.env.local` in `apps/frontend`.

3. Run Development:
   ```bash
   pnpm dev
   ```

4. Build:
   ```bash
   pnpm build
   ```
