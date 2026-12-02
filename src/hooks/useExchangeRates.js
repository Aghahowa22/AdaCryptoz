import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_EXCHANGE_API_KEY;

/**
 * Fetches all conversion rates for a base currency from exchangerate-api.
 * Re-fetches only when the base currency changes, so typing an amount
 * doesn't hit the API on every keystroke.
 */
export function useExchangeRates(base) {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${base}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.conversion_rates) throw new Error("No rates returned");
        setRates(data.conversion_rates);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, [base]);

  return { rates, loading, error };
}
