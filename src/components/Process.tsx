const steps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand your idea, users and goals — then define a scope that fits your budget and timeline.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes and clean UI designs so you see exactly what we're building before a line of code is written.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Short iterations with regular demos. You watch the product take shape week by week, not at the very end.",
  },
  {
    step: "04",
    title: "Ship & support",
    description:
      "We deploy to production, monitor, fix and improve. Launch is the start of the journey, not the finish line.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-y border-line/60 bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium text-accent-soft">How we work</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          A simple process, no surprises
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step} className="relative">
              <span className="text-sm font-semibold text-accent-soft">{item.step}</span>
              <h3 className="mt-3 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
