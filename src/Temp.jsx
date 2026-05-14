import "./App.css";

const institutions = [
  ["Paris Lending Fintech", "France", "SME credit platform"],
  ["Lyon Payments EMI", "France", "Payments institution"],
  ["Bordeaux WealthTech", "France", "Digital wealth platform"],
  ["Berlin Compliance Fintech", "Germany", "Regulated fintech"],
  ["Amsterdam Credit Union", "Netherlands", "Member-owned finance"],
  ["Milan InsurTech MGA", "Italy", "Insurance operations"],
];

function App() {
  return (
    <div className="page">
      <nav className="nav">
        <div className="brand">
          <img src="/REGADAPT_logo.png" alt="REGADAPT" />
        </div>

        <div className="links">
          <a href="#product">Product</a>
          <a href="#validation">Validation</a>
          <a href="#market">Market</a>
          <a href="#about">About</a>
          <a className="demo" href="#demo">Request a Demo</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="product">
          <div className="heroText">
            <span className="eyebrow">Evidence intelligence for TPRM operations</span>

            <h1>
              Operational clarity.
              <br />
              Regulatory <span>confidence.</span>
            </h1>

            <p>
              REGADAPT transforms fragmented vendor evidence into validated,
              audit-ready regulatory intelligence for third-party risk teams.
            </p>

            <div className="pillRow">
              <div>Evidence backed</div>
              <div>DORA aligned</div>
              <div>Traceable remediation</div>
              <div>SharePoint native</div>
            </div>

            <div className="actions">
              <a href="#demo" className="primary">Request a Demo</a>
              <a href="#about" className="secondary">About Platform</a>
            </div>
          </div>

          <div className="visualStack">
            <div className="screen large">
              <div className="screenTop">Result Dashboard <span>Record #76</span></div>
              <img src="/result_dashboard5.JPG" alt="REGADAPT validation dashboard" />
            </div>

            <div className="screen evidence">
              <div className="screenTop">Evidence</div>
              <img src="/result_dashboard3.JPG" alt="REGADAPT evidence screen" />
            </div>

            <div className="screen mapping">
              <img src="/result_dashboard6.JPG" alt="REGADAPT mapping and downloads" />
            </div>
          </div>
        </section>

        <section className="carousel">
          <p>Built for mid-sized regulated financial institutions and fintechs across Europe.</p>
          <div className="cards">
            {institutions.map((item) => (
              <article className="institution" key={item[0]}>
                <h4>{item[0]}</h4>
                <span>{item[1]}</span>
                <small>{item[2]}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="validationGrid" id="validation">
          <article className="card practitioner">
            <h2>Third-Party Risk Practitioner</h2>
            <p>Operationalize TPRM with confidence.</p>

            <div className="list">
              <div><b>Single source of truth</b><span>Maintain Master Vendor Lists and ownership in one place.</span></div>
              <div><b>Control at onboarding</b><span>Standardized intake with built-in review steps.</span></div>
              <div><b>Traceable audit trail</b><span>Evidence linked to vendor records, contracts, and assessments.</span></div>
              <div><b>Scaling complexity</b><span>Move beyond spreadsheets and manual SharePoint workflows.</span></div>
            </div>
          </article>

          <article className="card specialist">
            <h2>Specialist: Validating the Market</h2>
            <p>Testing what matters. Proving what works.</p>

            <div className="list">
              <div><b>Execution gaps</b><span>Remediation breaks when evidence is scattered.</span></div>
              <div><b>Manual reconstruction</b><span>Teams repeatedly rebuild regulatory state from documents.</span></div>
              <div><b>Workflow fragmentation</b><span>Parallel assessments create duplicate effort and inconsistency.</span></div>
              <div><b>Evidence contradictions</b><span>Weak language and conflicts need reviewer-ready visibility.</span></div>
            </div>

            <blockquote>
              “This is the execution gap practitioners repeatedly described.”
            </blockquote>
          </article>

          <article className="card about" id="about">
            <h2>About REGADAPT</h2>
            <p>
              REGADAPT helps regulated organizations manage vendor evidence,
              validation, exception handling, and remediation with audit-ready
              governance.
            </p>

            <ul>
              <li>SharePoint-native operating model</li>
              <li>Built for mid-sized regulated firms</li>
              <li>DORA and TPRM workflow alignment</li>
              <li>Evidence-backed decision records</li>
            </ul>

            <a href="#about" className="secondary">Learn More About Us</a>
          </article>
        </section>

        <section className="proof">
          <div>
            <strong>Document-backed</strong>
            <span>Evidence you can trust</span>
          </div>
          <div>
            <strong>Audit-ready</strong>
            <span>Traceable and verifiable</span>
          </div>
          <div>
            <strong>DORA aligned</strong>
            <span>Requirements mapped</span>
          </div>
          <div>
            <strong>Enterprise grade</strong>
            <span>Secure. Scalable. Reliable.</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;