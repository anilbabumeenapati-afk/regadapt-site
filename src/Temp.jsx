import "./App.css";

const logos = [
  "blank.png",
  "memo-bank.png",
  "qonto.png",
  "shine.png",
  "swan.png",
];

export default function App() {
  return (
    <div className="site">
      <nav className="nav">
        <img src="/REGADAPT_logo.png" alt="REGADAPT" className="logo" />

        <div className="navLinks">
          <a href="#platform">Platform</a>
          <a href="#validation">Validation</a>
          <a href="#about">About</a>
          <a href="#demo" className="navCta">Request Demo</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="heroText">
            <p className="eyebrow">Evidence intelligence for regulated operations</p>

            <h1>Operational clarity for third-party risk remediation.</h1>

            <p className="heroSub">
              REGADAPT transforms fragmented vendor evidence into validated,
              traceable, audit-ready regulatory intelligence.
            </p>

            <div className="heroActions">
              <a href="#demo" className="btn primary">Request Demo</a>
              <a href="#about" className="btn secondary">About REGADAPT</a>
            </div>
          </div>

          <div className="heroVisual">
            <div className="mockup mainShot">
              <div className="mockupTop">
                <span></span><span></span><span></span>
                <p>Result Dashboard</p>
              </div>
              <img src="/result_dashboard5.JPG" alt="REGADAPT dashboard" />
            </div>

            <div className="mockup sideShot">
              <div className="mockupTop">
                <span></span><span></span><span></span>
                <p>Evidence Validation</p>
              </div>
              <img src="/result_dashboard3.JPG" alt="REGADAPT evidence validation" />
            </div>
          </div>
        </section>

        <section className="section" id="platform">
          <div className="sectionIntro">
            <p className="label">Platform</p>
            <h2>From scattered vendor evidence to reviewer-ready regulatory decisions.</h2>
            <p>
              Built for regulated organizations managing third-party risk,
              remediation workflows, evidence validation, and DORA-aligned governance.
            </p>
          </div>

          <div className="featureGrid">
            <article>
              <h3>Document-backed evidence</h3>
              <p>Every extracted value is linked to source files, pages, confidence scores, and audit references.</p>
            </article>

            <article>
              <h3>Exception detection</h3>
              <p>Detect contradictions, weak language, missing values, and remediation gaps clearly.</p>
            </article>

            <article>
              <h3>DORA-aligned workflows</h3>
              <p>Operational evidence mapped into structured validation and regulatory review processes.</p>
            </article>
          </div>
        </section>

        <section className="dashboardSection">
          <div className="wideMockup">
            <div className="mockupTop">
              <span></span><span></span><span></span>
              <p>DPM Mapping & Downloads</p>
            </div>
            <img src="/result_dashboard6.JPG" alt="REGADAPT DPM mapping" />
          </div>
        </section>

        <section className="splitSection" id="validation">
          <article className="panel">
            <p className="label">Third-Party Risk Practitioner</p>
            <h2>Built around real operational TPRM workflows.</h2>

            <ul>
              <li>Single source of truth for vendor governance</li>
              <li>Traceable audit trail across evidence and remediation</li>
              <li>Structured workflows beyond spreadsheets and SharePoint</li>
              <li>Reduced manual reconstruction of regulatory state</li>
            </ul>
          </article>

          <article className="panel accentPanel">
            <p className="label">Specialist Validation</p>
            <h2>Focused on operational execution gaps.</h2>

            <ul>
              <li>Repeated workflow breakdowns across remediation processes</li>
              <li>Weak language and evidence contradictions surfaced clearly</li>
              <li>Parallel assessments creating duplicate operational effort</li>
              <li>Scalable governance for mid-sized regulated organizations</li>
            </ul>

            <blockquote>
              “This is where practitioners repeatedly described the pain.”
            </blockquote>
          </article>
        </section>

        <section className="aboutSection" id="about">
          <div className="aboutContent">
            <p className="label">About REGADAPT</p>
            <h2>A cleaner operating layer for regulatory evidence workflows.</h2>
            <p>
              REGADAPT helps compliance and risk teams move beyond fragmented
              spreadsheets and disconnected workflows by centralizing evidence,
              validation, remediation, and governance operations.
            </p>
          </div>
        </section>

        <section className="logoMarqueeSection">
          <div className="marqueeHeader">
            <p className="label">Ecosystem Fit</p>
            <h2>Designed for regulated fintech and financial operations across Europe.</h2>
          </div>

          <div className="marquee">
            <div className="marqueeTrack">
              {[...logos, ...logos, ...logos].map((logo, index) => (
                <div className="logoTile" key={`${logo}-${index}`}>
                  <img src={`/logos/${logo}`} alt="Fintech logo" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}