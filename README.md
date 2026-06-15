# trial-component

Reusable React components, installable straight from git.

## Use it in another project

```bash
npm install git+https://github.com/<you>/trial-component.git
# or pin a version/tag:
npm install git+https://github.com/<you>/trial-component.git#v0.1.0
```

Installing runs the `prepare` script, which builds `dist/` automatically — only the
built component ships, never the demo.

```tsx
import { Button } from 'trial-component'
import 'trial-component/style.css' // once, anywhere in your app

export function Example() {
  return <Button variant="primary">Hello</Button>
}
```

`react` and `react-dom` are peer dependencies — the consuming app provides them.

## Develop here

```bash
npm install
npm run dev        # browser playground at http://localhost:5173 (src/demo)
npm run build      # produce dist/ (what gets published)
npm run typecheck  # type-check everything
```

## Layout

- `src/lib/` — the components. **This is the only thing that gets published.**
- `src/demo/` — local playground for viewing components. Never published.
- `dist/` — build output. Git-ignored; generated on install via `prepare`.

## Add a component

1. Create `src/lib/MyThing.tsx`.
2. Re-export it from `src/lib/index.ts`.
3. Drop it into `src/demo/App.tsx` to see it.
