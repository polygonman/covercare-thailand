const steps = [
  {
    n: "01", est: "Step 1",
    title: "Tell Me Your Situation",
    desc: "Fill in the quick form or WhatsApp me directly. I'll ask a few questions to understand your needs, visa type, and budget.",
  },
  {
    n: "02", est: "Step 2",
    title: "Get Your Personalised Plan",
    desc: "I compare relevant Allianz Ayudhya options and present the best fit with a clear breakdown — no insurance jargon.",
  },
  {
    n: "03", est: "Step 3",
    title: "Sign & Stay Supported",
    desc: "You apply, and Allianz Ayudhya reviews your health answers. Once you're covered, we help with hospital visits, direct billing and claims.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <header className="text-center mb-14">
          <span className="eyebrow">How it works</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4" style={{ color: "var(--navy-950)", letterSpacing: "-0.025em" }}>
            Three steps. <span className="gradient-text">One advisor.</span>
          </h2>
          <p className="text-lg" style={{ color: "var(--ink-600)" }}>Simple process, personal service.</p>
        </header>

        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-3xl p-7 flex flex-col gap-4 transition-[color,background-color,border-color,box-shadow,opacity] duration-200"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "var(--blur-md)",
                WebkitBackdropFilter: "var(--blur-md)",
                border: "1px solid var(--glass-border)",
                boxShadow: "var(--glass-shadow)",
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-0.5">
                  <span
                    className="text-4xl font-bold"
                    style={{ fontFamily: "var(--font-geist-mono)", color: "var(--navy-700)", letterSpacing: "-0.04em" }}
                  >
                    {s.n}
                  </span>
                  <span className="eyebrow">Step {s.n}</span>
                </div>
              </div>
              <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-600)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
