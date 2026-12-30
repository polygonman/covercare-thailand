const steps = [
  {
    n: "01",
    title: "Tell Me Your Situation",
    desc: "Fill in the quick form or WhatsApp me directly. I'll ask a few questions to understand your needs, visa type, and budget.",
  },
  {
    n: "02",
    title: "Get Your Personalised Plan",
    desc: "I compare relevant Allianz Ayudhya options and present the best fit with a clear breakdown — no insurance jargon.",
  },
  {
    n: "03",
    title: "Sign & Stay Supported",
    desc: "You apply, and Allianz Ayudhya reviews your health answers. Once you're covered, we help with hospital visits, direct billing and claims.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <header className="mb-12 max-w-2xl">
          <h2 className="text-3xl md:text-[2.75rem] mb-3" style={{ color: "var(--navy-950)" }}>
            Three steps. One advisor.
          </h2>
          <p className="text-lg" style={{ color: "var(--ink-600)" }}>Simple process, personal service.</p>
        </header>

        <ol className="grid md:grid-cols-3 gap-x-10">
          {steps.map((s) => (
            <li key={s.n} className="pt-5 pb-8 flex flex-col gap-3" style={{ borderTop: "2px solid var(--navy-900)" }}>
              <span className="text-sm" style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace", color: "var(--ink-500)" }}>
                Step {s.n}
              </span>
              <h3 className="text-xl" style={{ color: "var(--navy-900)" }}>{s.title}</h3>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-700)" }}>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
