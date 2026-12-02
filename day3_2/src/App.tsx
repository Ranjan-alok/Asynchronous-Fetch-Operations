import { useState } from 'react';

type Feature = {
  number: string;
  title: string;
  description: string;
  detail: string;
};

const features: Feature[] = [
  {
    number: '01',
    title: 'Mobile first',
    description: 'Start with a clear, single-column layout for smaller screens.',
    detail: 'The base CSS is designed for phones before larger breakpoints are added.',
  },
  {
    number: '02',
    title: 'Tablet ready',
    description: 'Use available space more efficiently on medium-sized screens.',
    detail: 'At 768px, the cards become a two-column grid and desktop navigation appears.',
  },
  {
    number: '03',
    title: 'Desktop friendly',
    description: 'Show a wider three-column layout on larger displays.',
    detail: 'At 1024px, the cards use three columns and the content gets a maximum width.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell" id="home">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="ResponsiveUI home">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>ResponsiveUI</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>

        <nav
          className={`nav-links${menuOpen ? ' nav-links--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">DAY 4 · RESPONSIVE DESIGN</p>
            <h1 id="hero-title">One layout.<br />Every screen.</h1>
            <p className="hero-description">
              Build interfaces that adapt naturally to mobile phones, tablets,
              and desktop screens with mobile-first CSS and touch-friendly controls.
            </p>
            <a className="primary-button" href="#features">Explore features</a>
          </div>
          <div className="hero-preview" aria-label="Responsive layout preview">
            <div className="preview-window">
              <div className="preview-topbar"><i /><i /><i /></div>
              <div className="preview-content">
                <div className="preview-line preview-line--wide" />
                <div className="preview-line" />
                <div className="preview-grid"><i /><i /><i /></div>
              </div>
            </div>
            <span className="preview-label">Responsive by design</span>
          </div>
        </section>

        <section className="features-section" id="features" aria-labelledby="features-title">
          <div className="section-heading">
            <p className="eyebrow">BUILT TO ADAPT</p>
            <h2 id="features-title">Responsive at every breakpoint</h2>
            <p>Resize the browser to see the layout change as the screen gets wider.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <p className="feature-detail">{feature.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div>
            <p className="eyebrow">BETTER INTERACTIONS</p>
            <h2>Designed for touch and pointer devices</h2>
          </div>
          <p>
            Hover effects are enabled only when the device supports accurate hovering.
            Touch users get comfortable tap targets and visible active feedback instead.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 ResponsiveUI</span>
        <span>Mobile Breakpoint Layouts · Day 4</span>
      </footer>
    </div>
  );
}

export default App;
