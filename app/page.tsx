const sections = [
  {
    title: "Clarity",
    description:
      "Break complex ideas into approachable stories, visuals, and steps so anyone can follow along.",
    cta: "Read the playbook",
    href: "#clarity"
  },
  {
    title: "Momentum",
    description:
      "Translate curiosity into action with ready-to-use components, checklists, and automation hooks.",
    cta: "Launch boosters",
    href: "#momentum"
  },
  {
    title: "Delight",
    description:
      "Craft experiences that feel polished from pixel to production with responsive, accessible layouts.",
    cta: "See design kit",
    href: "#delight"
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">This is an example</p>
        <h1>Blueprint a memorable product story in minutes.</h1>
        <p className="lede">
          We assemble the foundations—messaging, visuals, and interactions—so you can focus on
          outcomes instead of setup.
        </p>
        <div className="cta-row">
          <a className="button primary" href="#start">
            Start Exploring
          </a>
          <a className="button ghost" href="#learn">Learn More</a>
        </div>
      </header>

      <section id="start" className="grid">
        {sections.map((section) => (
          <article key={section.title} className="card">
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <a className="pill" href={section.href}>
              <span>{section.cta}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 12h14m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </article>
        ))}
      </section>

      <section id="learn" className="timeline">
        <h2>How it works</h2>
        <ol>
          <li>
            <span>1</span>
            <div>
              <h3>Pick your narrative</h3>
              <p>Select from templates that highlight launch stories, product tours, or data deep-dives.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <h3>Shape the experience</h3>
              <p>Customize copy, imagery, and calls-to-action while staying on-brand.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <h3>Publish with confidence</h3>
              <p>Instantly deploy to the web with production-ready accessibility and performance.</p>
            </div>
          </li>
        </ol>
      </section>

      <footer className="footer">
        <p>
          Need a different example? Email <a href="mailto:studio@example.com">studio@example.com</a> and
          we&apos;ll tailor a walkthrough.
        </p>
      </footer>
    </main>
  );
}
