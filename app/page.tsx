
'use client'

export default function HomePage(){
  return (
    <main>
      {/* HERO */}
      <section id="why" className="container hero">
        <div className="hero-wrap">
          <div>
            <div className="kicker">Why we do it</div>
            <h1>Referral growth shouldn’t depend on who shows up that week.</h1>
            <p className="para">We help hospice and home health teams build a <strong>repeatable referral engine</strong>—because families deserve timely care and your clinicians deserve a predictable pipeline. The three pains we see most often: <strong>no shared playbook</strong>, <strong>unpredictable referral flow</strong>, and <strong>slow ramp for new liaisons</strong>.</p>
            <p className="para">We fix this with the <strong>FLOW method</strong>—Find the Fit, Listen to Understand, Offer a Solution, Win with Follow‑Up—and with strategic planning that aligns territories, data, and coaching. In‑person <strong>Sales Kickoffs</strong> are available when you’re ready to ignite culture and execution.</p>
            <div className="hero-cta">
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
              <a className="ds-link" href="/contact">Talk to us</a>
            </div>
          </div>

          {/* IGNITE card */}
          <aside className="card">
            <h3>IGNITE — 60‑Minute Zoom</h3>
            <p>Focused assessment with a tangible outcome.</p>
            <ul>
              <li>Performance gap analysis</li>
              <li>Referral map</li>
              <li>Preliminary playbook (immediate use)</li>
            </ul>
            <p className="fine">Options after IGNITE: Playbooks, Route Plans, Personnel Reports, Territory Plans, Referral Analytics — each $500.</p>
            <div style={{marginTop:'10px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE — $500</a>
            </div>
          </aside>
        </div>
      </section>

      {/* OFFERINGS */}
      <section id="offerings" className="container section">
        <h2>Offerings</h2>
        <p className="sub">Start with <strong>IGNITE</strong>, then scale with training or engage us for deeper transformation.</p>

        <div className="ds-grid">
          <article className="ds-card">
            <h3>IGNITE — Assessment & Activation</h3>
            <p>In a 60‑minute Zoom, we analyze your current referral path, surface the bottlenecks, and deliver a preliminary playbook your team can use immediately.</p>
            <div className="options">
              <h4>Available only after IGNITE:</h4>
              <ul>
                <li>Personalized Playbook — <strong>$500</strong></li>
                <li>Custom Route Plan — <strong>$500</strong></li>
                <li>Personnel Report — <strong>$500</strong></li>
                <li>Custom Territory Plan — <strong>$500</strong></li>
                <li>Referral Data Analytics — <strong>$500</strong></li>
              </ul>
            </div>
            <div className="ds-price">$500</div>
            <div style={{marginTop:'8px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
            </div>
          </article>

          <article className="ds-card">
            <h3>Group Training (Monthly)</h3>
            <p>Customized weekly Zooms for your agency, team, and territories. We operationalize FLOW, sharpen field execution, and measure lift in referrals.</p>
            <div className="options">
              <h4>Optional add‑ons:</h4>
              <ul>
                <li>Personnel Report (per individual) — <strong>$500</strong></li>
                <li>3rd‑Party Performance Gap Analysis — <strong>$5,000</strong></li>
              </ul>
            </div>
            <div className="ds-price">$5,000 / month</div>
            <div style={{marginTop:'8px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Discuss training</a>
            </div>
          </article>

          <article className="ds-card">
            <h3>Custom Consulting</h3>
            <p>Strategic planning, sales motion design, data & BI, leadership development, NASW ethics and compliance—tailored to organizational goals.</p>
            <div className="options">
              <h4>Flagship:</h4>
              <ul>
                <li>Sales Kickoff (IGNITE Live) — in‑person, 2 days of training — <strong>$10,000</strong></li>
              </ul>
            </div>
            <p className="ds-small">We align territories, coverage models, dashboards, and coaching so growth becomes system‑driven—not personality‑driven.</p>
            <div style={{marginTop:'8px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Request a scope</a>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container section">
        <h2>About Discovery Science</h2>
        <p className="sub">We combine Sandler‑style field execution with data‑driven planning to raise referrals quickly and sustainably.</p>
        <div className="about">
          <div className="avatar">
            <img src="/monty.jpg" alt="Montgomery Ostrander — Discovery Science" />
          </div>
          <div>
            <h3>Montgomery Ostrander, Founder</h3>
            <p className="ds-small">Sales leader and trainer with deep hospice & home health experience. Former Director of Business Development, Microsoft Partner Business Manager, and GTM lead in health tech. Creator of the FLOW method and The Liaison Method for healthcare sales.</p>
            <p className="ds-small">Monty helps teams replace “hero selling” with a codified motion—so new hires ramp faster, top reps soar higher, and admissions become predictable.</p>
            <div style={{marginTop:'10px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
              <a className="ds-link" href="/contact" style={{marginLeft:'12px'}}>Contact</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
