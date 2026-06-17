const highlights = [
  "Discover tourist sites, events and local food",
  "Bus routes and travel planning between cities",
  "Web, Android and iOS apps from one platform",
  "Multi-language support with secure OTP login",
];

const stack = ["Next.js", "React Native", "Laravel", "MySQL", "AWS", "Firebase"];

export default function Product() {
  return (
    <section id="product" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium text-accent-soft">Our product</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Tourkokan — built and run by ProByte Solution
        </h2>

        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-card to-surface">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-glow/30 bg-glow/10 px-3 py-1 text-xs font-medium text-glow">
                <span className="h-1.5 w-1.5 rounded-full bg-glow" />
                Flagship product · Live
              </span>

              <h3 className="mt-6 text-2xl font-semibold text-white">Tourkokan</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                A tourism discovery and booking platform that helps travellers
                explore destinations, events and routes — designed, developed
                and operated entirely by our team.
              </p>

              <ul className="mt-8 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m3 8.5 3.5 3.5L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-ink px-3 py-1 text-xs text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center border-t border-line p-8 sm:p-12 lg:border-t-0 lg:border-l">
              <img
                src="/images/map.jpg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
                loading="lazy"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ink/70 to-accent/10"
              />
              <div className="relative w-full max-w-sm rounded-2xl border border-line bg-ink p-6 shadow-2xl shadow-black/40">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="mt-5 space-y-3">
                  <div className="relative h-28 overflow-hidden rounded-xl">
                    <img
                      src="/images/travel.jpg"
                      alt="Travel destination featured in Tourkokan"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                    <p className="absolute bottom-2 left-3 text-[10px] font-medium text-white">
                      Discover destinations
                    </p>
                  </div>
                  <div className="h-3 w-3/4 rounded bg-line" />
                  <div className="h-3 w-1/2 rounded bg-line" />
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="h-14 rounded-lg bg-card" />
                    <div className="h-14 rounded-lg bg-card" />
                    <div className="h-14 rounded-lg bg-card" />
                  </div>
                  <div className="mt-2 h-8 w-32 rounded-full bg-gradient-to-r from-accent to-accent-soft" />
                </div>
                <p className="mt-5 text-center text-xs text-slate-500">
                  tourkokan · explore, plan, travel
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
