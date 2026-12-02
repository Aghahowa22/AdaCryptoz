import Converter from "./Converter.jsx";

export default function Hero() {
  return (
    <section id="currency_converter">
      <div className="bg-[linear-gradient(109.68deg,#2752e7_0%,#0b2271_87.47%)] px-6 pb-20 pt-32 md:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          {/* text */}
          <div className="text-[#f2f2f2]">
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              Your all-in-one platform to buy, sell, trade and earn
              cryptocurrencies
            </h1>
            <p className="py-4 text-sm md:text-2xl">
              Open a free account in minutes right from your mobile phone and
              make your money go further
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                name="email"
                required
                placeholder="Email Address...."
                className="w-full rounded-xl bg-white p-4 text-neutral-900 outline-none sm:w-[70%]"
              />
              <a
                href="#"
                className="rounded-xl bg-brand px-6 py-4 text-center hover:opacity-80"
              >
                Get Started
              </a>
            </div>
          </div>

          {/* converter + decorative images */}
          <div className="relative flex items-center justify-center">
            <img
              src="/Images/Cam1.png"
              alt=""
              className="pointer-events-none absolute -top-24 right-0 hidden w-40 xl:block"
            />
            <Converter />
            <img
              src="/Images/Cam2.png"
              alt=""
              className="pointer-events-none absolute -bottom-16 -right-6 hidden w-32 xl:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
