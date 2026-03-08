# fyb design system monorepo

This repository is a pnpm + Turborepo workspace with:

- `apps/web`: local sandbox app for iterating on the design system
- `packages/ui`: publishable React UI package

## Local development

From the repo root:

```bash
pnpm install
pnpm dev
```

## Build the UI package

```bash
pnpm --filter @workspace/ui build
```

## Publish the UI package

The UI package is configured for npm publish from `packages/ui`.

```bash
pnpm --filter @workspace/ui build
pnpm --filter @workspace/ui publish --access public
```

Before your first publish, set a package name you own in `packages/ui/package.json`.

## Consume from another app

Install in another frontend package:

```bash
pnpm add @workspace/ui
```

Then import components and styles:

```tsx
import "@workspace/ui/globals.css"
import { Button } from "@workspace/ui/components/button"
```
