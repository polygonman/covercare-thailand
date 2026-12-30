const segments = [
  {
    title: "Corporate Expats",
    desc: "Work permit holders and people relocating for a job. I find personal cover that fits alongside any company plan, and help with claims and hospital visits.",
    tags: ["Work Permit", "Relocation", "Top-up Cover"],
  },
  {
    title: "Digital Nomads & Freelancers",
    desc: "Personal plans for people living in Thailand on a valid visa, whether you work remotely or freelance. Tell me your visa and I'll check what you can apply for.",
    tags: ["Long Stay", "Visa Check", "Personal Plans"],
  },
  {
    title: "Tech Startup Employees",
    desc: "Personal cover on top of what your employer provides, so you're still covered if you change jobs.",
    tags: ["Personal Plans", "Top-up Cover", "Job Changes"],
  },
  {
    title: "Retirees in Thailand",
    desc: "Plans that can meet retirement visa insurance rules, with in-patient cover and optional out-patient cover. Join up to age 70.",
    tags: ["Retirement Visa", "Senior Plans", "Comprehensive Care"],
  },
]

// Records as an index: one ruled row per kind of person, heading on the left.
export default function WhoWeHelp() {
  return (
    <section id="segments" className="py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-x-14 gap-y-10">
        <div>
          <h2 className="text-3xl md:text-[2.75rem] mb-4" style={{ color: "var(--navy-950)" }}>Who I help</h2>
          <p className="text-lg max-w-sm" style={{ color: "var(--ink-600)" }}>
            Whether you just landed or call Thailand home, I find the right Allianz plan for your situation, whatever your visa or length of stay.
          </p>
        </div>
        <ul>
          {segments.map(({ title, desc, tags }) => (
            <li key={title} className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-8 gap-y-2 py-6" style={{ borderTop: "1px solid var(--rule-warm)" }}>
              <div>
                <h3 className="text-lg mb-1" style={{ color: "var(--navy-900)" }}>{title}</h3>
                <p className="text-[13px]" style={{ color: "var(--ink-500)" }}>{tags.join(", ")}</p>
              </div>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-700)" }}>{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
