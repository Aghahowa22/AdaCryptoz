import { useState } from "react";
import { listCountries, flagUrl } from "../data/countries.js";
import { useExchangeRates } from "../hooks/useExchangeRates.js";
import { useNow } from "../hooks/useNow.js";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

function CurrencySelect({ value, onChange }) {
  return (
    <>
      <img
        src={flagUrl(value)}
        alt="flag"
        className="ml-2.5 h-5 w-auto self-center rounded-[20px]"
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="ml-2.5 cursor-pointer bg-[#f2f2f2] outline-none"
      >
        {Object.keys(listCountries).map((code) => (
          <option key={code} value={code} className="text-black">
            {code}
          </option>
        ))}
      </select>
    </>
  );
}

export default function Converter() {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("GBP");
  const [amount, setAmount] = useState("1");

  const { rates, loading, error } = useExchangeRates(from);
  const now = useNow();

  let result;
  if (error) result = "Something went wrong......";
  else if (loading || !rates) result = "Please wait.....";
  else result = (Number(amount || 0) * rates[to]).toFixed(2);

  const hours = now.getHours();
  const time = `${hours % 12 || 12} : ${String(now.getMinutes()).padStart(2, "0")} ${
    hours >= 12 ? "PM" : "AM"
  }`;
  const date = `${MONTHS[now.getMonth()]} - ${now.getDate()} - ${now.getFullYear()}`;

  return (
    <div className="w-full max-w-md rounded-xl bg-white/20 p-8 md:p-12">
      <h2 className="mb-10 text-center font-display text-xl font-bold text-[#f2f2f2]">
        Currency Converter
      </h2>

      {/* amount */}
      <div className="mb-8">
        <p className="text-[#f2f2f2]">Amount</p>
        <div className="flex rounded-md bg-[#f2f2f2] p-1.5">
          <CurrencySelect value={from} onChange={setFrom} />
          <input
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full min-w-0 rounded-md bg-[#f2f2f2] px-4 py-2.5 outline-none"
          />
        </div>
      </div>

      {/* converted to */}
      <div className="mb-8">
        <p className="text-[#f2f2f2]">converted to</p>
        <div className="flex rounded-md bg-[#f2f2f2] p-1.5">
          <CurrencySelect value={to} onChange={setTo} />
          <div className="flex w-full items-center rounded-md bg-[#f2f2f2] px-4 py-2.5 text-sm text-neutral-500">
            {result}
          </div>
        </div>
      </div>

      {/* date / time */}
      <div>
        <p className="text-[#f2f2f2]">Date/Time</p>
        <div className="flex flex-wrap items-center gap-2.5 rounded-md bg-[#f2f2f2] p-4 text-sm text-neutral-700">
          <i className="bx bxs-calendar" />
          <p>{DAYS[now.getDay()]}</p>
          <p>{date}</p>
          <i className="bx bx-time" />
          <p>{time}</p>
        </div>
      </div>

      <p className="p-2.5 pt-4 text-[#f2f2f2]">USD GBP BTC</p>
    </div>
  );
}
