export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-medium text-accent-soft">About us</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A small studio with a product mindset
            </h2>
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-line">
              <img
                src="/images/team.jpg"
                alt="The ProByte Solution team collaborating"
                className="h-56 w-full object-cover sm:h-64"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            </div>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-slate-400 sm:text-base">
            <p>
              ProByte Solution started with a simple belief: great software
              doesn&apos;t need a big agency — it needs a focused team that
              cares about the outcome. We build our own products and bring the
              same craft to every client project.
            </p>
            <p>
              Because we run{" "}
              <a href="#product" className="text-accent-soft underline-offset-4 hover:underline">
                Tourkokan
              </a>{" "}
              in production ourselves — the APIs, the apps, the
              infrastructure — we know what it takes to keep real software
              running for real users. That experience shapes everything we
              ship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
