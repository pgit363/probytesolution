export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have an idea? Let&apos;s build it together.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-slate-400 sm:text-base">
              Tell us about your project — we usually reply within a day.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:contact@probytesolution.in"
                className="rounded-full bg-gradient-to-r from-accent to-accent-soft px-6 py-3 text-sm font-medium text-white shadow-lg shadow-accent/30 transition-opacity hover:opacity-90"
              >
                contact@probytesolution.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
