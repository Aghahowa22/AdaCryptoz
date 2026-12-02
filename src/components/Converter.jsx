import { useState } from "react";
import { listCountries, flagUrl } from "../data/countries.js";
import { useExchangeRates } from "../hooks/useExchangeRates.js";
import { useNow } from "../hooks/useNow.js";

function CurrencySelect({ value, onChange, label }) {
  return (
    <label className="relative flex shrink-0 items-center border-r border-slate-200 pr-3">
      <span className="sr-only">{label}</span>
      <img
        src={flagUrl(value)}
        alt=""
        className="ml-1 h-5 w-7 rounded-sm object-cover shadow-sm"
      />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="cursor-pointer appearance-none bg-transparent py-2 pl-2 pr-6 text-sm font-bold text-slate-900 outline-none"
      >
        {Object.keys(listCountries).map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
      <i className="bx bx-chevron-down pointer-events-none absolute right-2 text-slate-400" />
    </label>
  );
}

export default function Converter() {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("GBP");
  const [amount, setAmount] = useState("100");

  const { rates, loading, error } = useExchangeRates(from);
  const now = useNow();

  const numericAmount = Number(amount || 0);
  const rate = rates?.[to];
  const result = error
    ? "Unavailable"
    : loading || !rates
      ? "Calculating..."
      : (numericAmount * rate).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });

  const unitRate = rate
    ? `1 ${from} = ${rate.toLocaleString(undefined, {
        maximumFractionDigits: 4,
      })} ${to}`
    : "Fetching latest rate";

  const swapCurrencies = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="w-full rounded-3xl border border-white/20 bg-white p-5 shadow-[0_24px_70px_rgba(3,12,56,.28)] sm:p-7">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Exchange
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
            Currency converter
          </h2>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <i className="bx bx-line-chart text-lg" />
        </span>
      </div>

      <div className="space-y-3">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-slate-500">
            You send
          </span>
          <div className="flex h-16 items-center rounded-xl border border-slate-200 bg-slate-50 px-2 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
            <CurrencySelect
              value={from}
              onChange={setFrom}
              label="Source currency"
            />
            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="w-full min-w-0 bg-transparent px-4 text-right text-xl font-bold text-slate-950 outline-none"
            />
          </div>
        </label>

        <div className="relative h-2">
          <button
            type="button"
            onClick={swapCurrencies}
            aria-label="Swap currencies"
            className="absolute left-1/2 top-1/2 z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-brand text-white shadow-md transition hover:scale-105 active:scale-95"
          >
            <i className="bx bx-transfer-alt rotate-90 text-lg" />
          </button>
        </div>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-slate-500">
            You receive
          </span>
          <div className="flex h-16 items-center rounded-xl border border-slate-200 bg-blue-50/70 px-2">
            <CurrencySelect
              value={to}
              onChange={setTo}
              label="Target currency"
            />
            <div
              className="w-full px-4 text-right text-xl font-bold text-slate-950"
              aria-live="polite"
            >
              {result}
            </div>
          </div>
        </label>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
        <span className="flex items-center gap-1.5 font-medium">
          <i className="bx bx-refresh text-base text-blue-600" />
          {unitRate}
        </span>
        <span className="hidden sm:inline">
          {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>

      {error && (
        <p className="mt-3 text-center text-xs font-medium text-red-600">
          Unable to load exchange data. Please check your API configuration.
        </p>
      )}
    </div>
  );
}
