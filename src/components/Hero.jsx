import Converter from "./Converter.jsx";

export default function Hero() {
  return (
    <section
      id="currency_converter"
      className="relative isolate min-h-screen overflow-hidden bg-brand-dark pt-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(96,165,250,.24),transparent_25%),radial-gradient(circle_at_85%_70%,rgba(59,130,246,.18),transparent_28%),linear-gradient(135deg,#1746c7_0%,#0b2271_72%,#07184f_100%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-size-[64px_64px] mask-[linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-start gap-6 px-5 py-8 md:px-8 lg:grid-cols-[1fr_.85fr] lg:items-center lg:gap-16 lg:py-12">
        <div className="max-w-2xl pt-1 text-white lg:pt-0">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur lg:mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            Live exchange rates
          </div>

          <h1 className="max-w-xl font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[54px]">
            Know what your money is worth in other currencies.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100/85 md:text-lg lg:mt-6 lg:text-lg lg:leading-7">
            Convert currencies instantly with clear, up-to-date exchange rates —
            no account required.
          </p>

          <div className="mt-5 hidden flex-wrap gap-x-8 gap-y-3 text-sm text-white/75 sm:flex lg:mt-8">
            {["Real-time rates", "Global currencies", "Free to use"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <i className="bx bx-check-circle text-lg text-blue-300" />
                  {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 -z-10 rounded-4xl bg-blue-400/10 blur-2xl" />
          <Converter />
        </div>
      </div>

      <div id="about" className="absolute bottom-0 right-0 h-px w-px" />
    </section>
  );
}
