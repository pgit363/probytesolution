import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Logo />
          <p className="text-xs text-slate-500">
            Web · Mobile · Cloud — software that ships.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#product" className="hover:text-white">Tourkokan</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </div>

      <div className="border-t border-line/60 py-5 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} ProByte Solution. All rights reserved.
      </div>
    </footer>
  );
}
