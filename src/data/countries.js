// currency code -> ISO country code (used for the flag images)
export const listCountries = {
  USD: "US",
  EUR: "EU",
  JPY: "JP",
  GBP: "GB",
  AUD: "AU",
  CAD: "CA",
  CHF: "CH",
  CNY: "CN",
  SEK: "SE",
  NZD: "NZ",
  MXN: "MX",
  NGN: "NG",
  SGD: "SG",
  HKD: "HK",
  NOK: "NO",
  KRW: "KR",
  TRY: "TR",
  INR: "IN",
  RUB: "RU",
  BRL: "BR",
  ZAR: "ZA",
  GHS: "GH",
};

export const flagUrl = (code) =>
  `https://flagcdn.com/h20/${listCountries[code].toLowerCase()}.png`;
