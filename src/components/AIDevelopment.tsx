const tools = [
  {
    name: "Claude",
    by: "Anthropic",
    role: "Architecture, complex coding and agentic workflows",
    logo: "/logos/claude.svg",
  },
  {
    name: "GitHub Copilot",
    by: "GitHub",
    role: "In-editor pair programming and code completion",
    logo: "/logos/githubcopilot.svg",
  },
  {
    name: "Kiro",
    by: "AWS",
    role: "Spec-driven agentic development",
    logo: "/logos/kiro.svg",
  },
  {
    name: "Cursor",
    by: "Anysphere",
    role: "AI-native editor for rapid refactoring",
    logo: "/logos/cursor.svg",
  },
  {
    name: "GPT",
    by: "OpenAI",
    role: "Research, content and prototyping",
    logo: "/logos/openai.svg",
  },
  {
    name: "Gemini",
    by: "Google",
    role: "Multimodal analysis and cross-checks",
    logo: "/logos/googlegemini.svg",
  },
];

const benefits = [
  {
    title: "Weeks, not months",
    description:
      "AI handles the repetitive 80% — boilerplate, tests, docs — while our engineers focus on the 20% that makes your product yours.",
  },
  {
    title: "AI writes, humans decide",
    description:
      "Every AI-generated line is reviewed by an engineer. You get the speed of machines with the judgement of people who ship to production.",
  },
  {
    title: "Quality goes up, not down",
    description:
      "AI-assisted code review, automated testing and continuous checks catch issues before they reach your users — on every single commit.",
  },
];

export default function AIDevelopment() {
  return (
    <section id="ai" className="scroll-mt-20 border-y border-line/60 bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-medium text-accent-soft">AI-first development</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              We deliver so fast,{" "}
              <span className="bg-gradient-to-r from-accent-soft to-glow bg-clip-text text-transparent">
                you&apos;ll think we started before you asked.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              ProByte Solution is an AI-first company. Every stage of our
              workflow — planning, coding, testing, review and deployment —
              runs with the best AI models working alongside our engineers.
              That&apos;s how a small team delivers what used to take an
              entire agency.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-line">
            <img
              src="/images/code.jpg"
              alt="Engineer writing code with AI assistance"
              className="h-64 w-full object-cover sm:h-80"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            <p className="absolute bottom-4 left-5 text-xs text-slate-300">
              Human craft, machine speed — on every commit.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-line bg-card p-6"
            >
              <h3 className="text-base font-semibold text-white">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-widest text-slate-500 uppercase">
              The AI stack we work with
            </p>
            <p className="hidden text-xs text-slate-600 sm:block">Scroll →</p>
          </div>

          <div className="relative mt-5">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent"
            />

            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 py-1">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex w-72 shrink-0 snap-start items-center gap-4 rounded-xl border border-line bg-card px-5 py-4 transition-colors hover:border-accent/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/5 p-2.5 ring-1 ring-line">
                    <img
                      src={tool.logo}
                      alt={`${tool.name} logo`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {tool.name}{" "}
                      <span className="font-normal text-slate-500">· {tool.by}</span>
                    </p>
                    <p className="text-xs leading-snug text-slate-400">{tool.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm text-slate-500">
          AI multiplies our speed — it never replaces our responsibility. Your
          code is reviewed, tested and owned by humans, every time.
        </p>
      </div>
    </section>
  );
}
