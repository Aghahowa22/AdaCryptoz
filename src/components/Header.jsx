import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-white py-4 shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5">
        {/* logo */}
        <a href="#" className="flex items-center gap-3">
          <img
            src="/Images/nexo-(nexo).png"
            alt=""
            className="h-6 w-6 rounded bg-black md:h-8 md:w-8"
          />
          <h4 className="text-base font-semibold md:text-xl">
            Crypto<b className="text-brand">Z</b>
          </h4>
        </a>

        {/* mobile menu button */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="text-2xl md:hidden"
        >
          <i className="bx bx-menu" />
        </button>

        {/* links: inline on desktop, slide-in panel on mobile */}
        <ul
          className={`fixed inset-y-0 right-0 z-50 flex w-[65%] flex-col bg-brand px-4 pt-28 transition-transform duration-300 ease-out
            md:static md:w-auto md:translate-x-0 md:flex-row md:items-center md:bg-transparent md:p-0
            ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute right-6 top-6 text-3xl text-white md:hidden"
          >
            <i className="bx bx-x" />
          </button>

          <li className="px-2.5 py-3">
            <a
              href="#"
              className="flex items-center gap-1 text-white hover:opacity-80 md:text-neutral-700 md:hover:text-black"
            >
              <i className="bx bx-log-in" />
              <span className="text-sm font-bold">Sign In</span>
            </a>
          </li>

          <li className="px-2.5 py-3">
            <a
              href="#"
              className="inline-flex items-center gap-1 rounded-md bg-white/20 px-4 py-2.5 text-sm text-white hover:opacity-80 md:bg-brand"
            >
              <i className="bx bxs-user" />
              <span>Get Started</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
