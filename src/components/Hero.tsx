export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-130 w-200 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 right-[-10%] h-72 w-72 rounded-full bg-glow/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-xs text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-glow" />
          AI-first software studio · Web, Mobile &amp; Cloud
        </p>

        <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          We build software{" "}
          <span className="bg-gradient-to-r from-accent-soft to-glow bg-clip-text text-transparent">
            that ships.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          ProByte Solution is a software company crafting fast, reliable web
          and mobile applications — from idea to production. Small team, sharp
          focus, products people actually use.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-accent to-accent-soft px-6 py-3 text-sm font-medium text-white shadow-lg shadow-accent/30 transition-opacity hover:opacity-90"
          >
            Start a project
          </a>
          <a
            href="#product"
            className="rounded-full border border-line bg-card px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-accent/50 hover:text-white"
          >
            See our product →
          </a>
        </div>

        <div className="mx-auto mt-20 grid max-w-3xl gap-6 border-t border-line/60 pt-10 sm:grid-cols-3">
          {[
            ["AI-accelerated", "Every project is built with AI in the loop — so we move at a pace that feels unreal."],
            ["End-to-end", "Idea, design, code, deployment and support — one team owns the whole journey."],
            ["Production-grade", "We run our own products live, so we build yours like it has to survive the real world."],
          ].map(([title, text]) => (
            <div key={title} className="text-center sm:text-left">
              <p className="text-base font-semibold text-white">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
