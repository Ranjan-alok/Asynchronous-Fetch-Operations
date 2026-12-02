import { Suspense, lazy } from 'react';

const Dashboard = lazy(() => import('@/pages/Dashboard'));

export default function App() {
  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">VITE STARTER PROJECT</p>
        <h1>Environment & Build Configuration</h1>
        <p>
          A starter setup for environment variables, absolute imports, build
          optimization, and asset processing.
        </p>
      </header>

      <Suspense fallback={<p className="loading">Loading dashboard…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
