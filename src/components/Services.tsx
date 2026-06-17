const services = [
  {
    title: "Web Applications",
    description:
      "Modern, SEO-friendly web apps built with Next.js, React and TypeScript — fast to load, easy to maintain.",
    icon: (
      <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm5 16h8m-4-4v4" />
    ),
  },
  {
    title: "Mobile Apps",
    description:
      "Cross-platform iOS and Android apps with React Native — one codebase, native feel, push notifications and offline support.",
    icon: (
      <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2" />
    ),
  },
  {
    title: "Backend & APIs",
    description:
      "Robust REST APIs with Laravel and MySQL — authentication, payments, file storage and everything your product needs behind the scenes.",
    icon: (
      <path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    ),
  },
  {
    title: "Cloud & Deployment",
    description:
      "AWS, Cloudflare and Firebase — we set up hosting, storage, CI/CD and monitoring so your app scales without surprises.",
    icon: (
      <path d="M7 18a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18.2 9.7 4 4 0 0 1 17 17.5L7 18Z" />
    ),
  },
  {
    title: "UI / UX Design",
    description:
      "Clean, intuitive interfaces designed with real users in mind — from wireframes to polished, responsive screens.",
    icon: (
      <path d="m12 19 7-7a4.95 4.95 0 1 0-7-7l-7 7v7h7Zm-7-7 7 7M9 5l10 10" />
    ),
  },
  {
    title: "AI Integration",
    description:
      "Practical AI features powered by Claude and modern LLMs — search, assistants and automation built into your product.",
    icon: (
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M7 7l2 2m6 6 2 2m0-10-2 2m-6 6-2 2M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium text-accent-soft">What we do</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Everything you need to launch a digital product
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-soft transition-colors group-hover:bg-accent/20">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {service.icon}
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
