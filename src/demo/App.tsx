// Import from the library exactly the way a consumer would (via the entry point).
import { Button } from '../lib'

export function App() {
  return (
    <main className="demo">
      <h1>trial-component</h1>
      <p>Local playground — edit components in <code>src/lib/</code> and they hot-reload here.</p>

      <section>
        <h2>Button</h2>
        <div className="row">
          <Button onClick={() => alert('Clicked!')}>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>
    </main>
  )
}
