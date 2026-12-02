import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-brand-dark/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5"
          aria-label="CryptoZ home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand shadow-lg shadow-blue-950/20">
            <i className="bx bx-transfer-alt text-2xl" />
          </span>
          <span className="text-xl font-bold tracking-tight text-white">
            Crypto<span className="text-blue-300">Z</span>
          </span>
        </a>

        {/* mobile menu button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white md:hidden"
        >
          <i className={`bx ${open ? "bx-x" : "bx-menu"} text-2xl`} />
        </button>

        {/* links: inline on desktop, slide-in panel on mobile */}
        <div
          className={`absolute inset-x-4 top-24 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl transition-all md:static md:flex md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            open
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100"
          }`}
        >
          <a
            href="#currency_converter"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 md:text-white/80 md:hover:bg-white/10 md:hover:text-white"
          >
            Converter
          </a>
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 md:text-white/80 md:hover:bg-white/10 md:hover:text-white"
          >
            About
          </a>
          <a
            href="#currency_converter"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand shadow-lg md:ml-2 md:mt-0 md:w-auto"
          >
            Convert now
            <i className="bx bx-right-arrow-alt text-lg" />
          </a>
        </div>
      </nav>
    </header>
  );
}
