export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f9fc] text-[#0a2540]">
      <section className="relative px-6 pt-8 pb-28">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#635bff] via-[#00d4ff] to-[#f6f9fc] opacity-20" />

        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">REGADAPT</div>
          <a
            href="mailto:your-email@example.com"
            className="rounded-full bg-[#0a2540] px-5 py-2 text-sm font-semibold text-white shadow-lg"
          >
            Request Pilot
          </a>
        </nav>

        <div className="mx-auto mt-24 grid max-w-6xl items-center gap-16 md:grid-cols-2">
          <div>
            <p className="mb-4 font-semibold text-[#635bff]">
              DORA Vendor Compliance Infrastructure
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Structured regulatory data from compliance evidence.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              REGADAPT helps financial institutions transform unstructured vendor
              evidence into auditable, machine-readable regulatory data for DORA
              third-party risk workflows.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="mailto:your-email@example.com"
                className="rounded-full bg-[#635bff] px-6 py-3 font-semibold text-white shadow-xl"
              >
                Request Pilot
              </a>
              <a
                href="#product"
                className="rounded-full bg-white px-6 py-3 font-semibold text-[#0a2540] shadow"
              >
                See Product
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-2xl">
            <div className="rounded-2xl bg-[#0a2540] p-5 text-white">
              <div className="mb-4 text-sm text-slate-300">
                Vendor Evidence Review
              </div>

              {[
                ["Service Provider", "Cloud Infrastructure Vendor", "Verified"],
                ["DORA Field", "ICT Third-Party Register", "Mapped"],
                ["Conflict Status", "2 inconsistent values found", "Review"],
                ["Export", "Structured regulatory object", "Ready"],
              ].map(([label, value, status]) => (
                <div
                  key={label}
                  className="mb-3 rounded-xl bg-white/10 p-4 backdrop-blur"
                >
                  <div className="text-xs text-slate-300">{label}</div>
                  <div className="mt-1 font-semibold">{value}</div>
                  <div className="mt-2 text-xs text-[#00d4ff]">{status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Problem",
              text: "Vendor compliance evidence is scattered across PDFs, spreadsheets, SharePoint, and email.",
            },
            {
              title: "Solution",
              text: "REGADAPT converts unstructured evidence into structured, audit-ready regulatory objects.",
            },
            {
              title: "Output",
              text: "Reviewer-approved data for DORA register workflows, reporting support, and audit preparation.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8 shadow-xl">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="product" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-[#635bff]">How REGADAPT works</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            From documents to structured regulatory data.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {[
              "Upload evidence",
              "Extract fields",
              "Detect conflicts",
              "Reviewer approves",
              "Export structured data",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-slate-200 bg-[#f6f9fc] p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#635bff] font-bold text-white">
                  {index + 1}
                </div>
                <p className="font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-[2rem] bg-[#0a2540] p-10 text-white shadow-2xl md:p-16">
          <h2 className="text-4xl font-bold">
            Seeking financial institutions for DORA-focused pilot validation.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            REGADAPT is currently validating its vendor register workflow with
            compliance, vendor risk, and third-party risk professionals.
          </p>
          <a
            href="mailto:your-email@example.com"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#0a2540]"
          >
            Contact REGADAPT
          </a>
        </div>
      </section>
    </main>
  );
}