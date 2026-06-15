import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

// Two jobs in one config:
// - `vite` (dev) serves index.html -> src/demo, so you can see the component in a browser.
// - `vite build` bundles ONLY src/lib into dist/ (the published artifact) + .d.ts types.
export default defineConfig({
  plugins: [
    react(),
    // Emit type declarations, rolled up into a single dist/index.d.ts.
    dts({ include: ['src/lib'], rollupTypes: true }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/lib/index.ts'),
      name: 'TrialComponent',
      fileName: 'trial-component',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      // Don't bundle React; the consuming app provides it (peerDependencies).
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: { react: 'React', 'react-dom': 'ReactDOM' },
      },
    },
  },
})
