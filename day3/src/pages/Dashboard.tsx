export default function Dashboard() {
  return (
    <section className="panel" aria-labelledby="environment-heading">
      <h2 id="environment-heading">Active environment</h2>
      <dl className="details">
        <div>
          <dt>Application</dt>
          <dd>{import.meta.env.VITE_APP_NAME || 'Vite App'}</dd>
        </div>
        <div>
          <dt>Mode</dt>
          <dd>{import.meta.env.MODE}</dd>
        </div>
        <div>
          <dt>Base URL</dt>
          <dd>{import.meta.env.BASE_URL}</dd>
        </div>
        <div>
          <dt>Build</dt>
          <dd>{import.meta.env.DEV ? 'Development' : 'Production'}</dd>
        </div>
      </dl>
      <p className="note">
        Try <code>npm run build:staging</code> to create a staging build.
      </p>
    </section>
  );
}
