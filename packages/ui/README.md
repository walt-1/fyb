# @workspace/ui

Reusable React UI components for the fyb design system.

## Build

```bash
pnpm build
```

## Publish

```bash
pnpm publish --access public
```

Make sure `name` in `package.json` is a package name or scope you own before publishing.

## Usage

```tsx
import "@workspace/ui/globals.css"
import { Button } from "@workspace/ui/components/button"
```

You can also import from the root entry point:

```tsx
import { Button } from "@workspace/ui"
```
