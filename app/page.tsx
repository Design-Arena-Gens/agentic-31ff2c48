import { launchPlaybook, productIdeas } from '@/data/ideas';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="screen-safe hero-content">
          <div>
            <span className="badge">Gamrod Growth Engine</span>
            <h1 className="hero-title">
              Launch digital products that feel like blockbuster game drops.
            </h1>
            <p className="hero-subtitle">
              Tap into campaign-ready ideas, positioning angles, and launch scripts engineered for
              selling digital products on Gamrod. Each concept is designed to convert curious
              scrollers into collectors who keep buying from you.
            </p>
            <div className="cta-row">
              <a className="primary-cta" href="#idea-lab">
                Explore the idea lab →
              </a>
              <a
                className="secondary-cta"
                href="https://gamrod.com/"
                target="_blank"
                rel="noreferrer"
              >
                Visit Gamrod platform
              </a>
            </div>
          </div>
          <div>
            <div className="playbook">
              <div className="playbook-content">
                <div>
                  <span className="badge">Launch Playbook</span>
                  <h2 style={{ fontSize: '1.9rem', lineHeight: 1.15, marginTop: '1.2rem' }}>
                    The four-phase system to turn curious explorers into paying fans.
                  </h2>
                  <p style={{ marginTop: '1rem', color: 'rgba(226,232,240,0.85)', lineHeight: 1.65 }}>
                    Borrow this go-to-market flow to orchestrate anticipation, sell with confidence,
                    and transform each buyer into a beacon for the next drop.
                  </p>
                </div>
                <div className="playbook-steps">
                  {launchPlaybook.map((step, index) => (
                    <article className="playbook-step" key={step.title}>
                      <span className="step-label">
                        <span>{index + 1}</span>
                        {step.label}
                      </span>
                      <h3 className="step-title">{step.title}</h3>
                      <p className="step-body">{step.body}</p>
                      <div className="step-highlights">
                        {step.highlights.map((highlight) => (
                          <span key={highlight}>{highlight}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="idea-lab" style={{ padding: '4rem 0' }}>
        <div className="screen-safe">
          <h2 className="section-title">High-converting digital product concepts for Gamrod.</h2>
          <p className="section-subtitle">
            Borrow an idea, remix the positioning, and layer on your expertise. Every concept pairs a
            standout hook with a monetization angle designed for modern audiences who love feeling
            like they are part of a live game drop.
          </p>
          <div className="idea-grid">
            {productIdeas.map((idea) => (
              <article className="idea-card" key={idea.title}>
                <div className="idea-meta">
                  <span>Launch-ready</span>
                  <span>Digital-first</span>
                </div>
                <div>
                  <h3>{idea.title}</h3>
                  <p style={{ marginTop: '0.75rem' }}>{idea.positioning}</p>
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>Inside the package</strong>
                  <ul>
                    {idea.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>Target buyer</strong>
                  <p style={{ marginTop: '0.5rem' }}>{idea.target}</p>
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>Monetization</strong>
                  <p style={{ marginTop: '0.5rem' }}>{idea.monetization}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '3rem 0 4rem' }}>
        <div className="screen-safe">
          <div
            style={{
              background: 'var(--color-surface)',
              borderRadius: '1.75rem',
              padding: '2.5rem',
              border: '1px solid var(--color-border)',
              display: 'grid',
              gap: '1.5rem'
            }}
          >
            <div>
              <span className="badge">Next Steps</span>
              <h2 style={{ marginTop: '1rem', fontSize: '2rem' }}>Turn your drop into a franchise.</h2>
            </div>
            <div
              style={{
                display: 'grid',
                gap: '1.25rem',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))'
              }}
            >
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <strong>Craft the teaser loop</strong>
                <p style={{ color: 'var(--color-muted)', lineHeight: 1.55 }}>
                  Build a three-part teaser arc: tease the pain, reveal the transformation, invite
                  people to reserve a spot. Schedule across X, TikTok, and your primary newsletter.
                </p>
              </div>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <strong>Bundle your unfair advantage</strong>
                <p style={{ color: 'var(--color-muted)', lineHeight: 1.55 }}>
                  Pair the core product with a live element, private office hours, or custom audit to
                  justify premium tiers and anchor your pricing.
                </p>
              </div>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <strong>Lauch with social proof sparks</strong>
                <p style={{ color: 'var(--color-muted)', lineHeight: 1.55 }}>
                  Seed testimonials by gifting early access to aligned creators. Drop their reactions
                  in real-time during the launch window to keep momentum high.
                </p>
              </div>
            </div>
            <a className="primary-cta" href="https://gamrod.com/" target="_blank" rel="noreferrer">
              Build your Gamrod drop →
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        Crafted for ambitious Gamrod sellers who want their next digital drop to feel legendary.
      </footer>
    </main>
  );
}
