"use client";

import { useState } from "react";

const exchangeRates = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110.0,
  AUD: 1.35,
  CAD: 1.25,
  CHF: 0.92,
  CNY: 6.45,
  INR: 74.0,
  NZD: 1.40,
};

export default function ForexCalculator() {
  const [amount, setAmount] = useState<string>("100");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("EUR");
  const [result, setResult] = useState<string>("");

  const calculateExchange = () => {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setResult("Please enter a valid amount");
      return;
    }

    const fromRate = exchangeRates[fromCurrency as keyof typeof exchangeRates];
    const toRate = exchangeRates[toCurrency as keyof typeof exchangeRates];
    
    const usdAmount = amountNum / fromRate;
    const convertedAmount = usdAmount * toRate;
    
    setResult(convertedAmount.toFixed(2));
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult("");
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
      <main className="w-full max-w-2xl bg-white dark:bg-black rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-black dark:text-zinc-50">
          Forex Calculator
        </h1>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
              Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
              placeholder="Enter amount"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                From
              </label>
              <select
                value={fromCurrency}
                onChange={(e) => {
                  setFromCurrency(e.target.value);
                  setResult("");
                }}
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
              >
                {Object.keys(exchangeRates).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-center">
              <button
                onClick={swapCurrencies}
                className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                aria-label="Swap currencies"
              >
                <svg className="w-5 h-5 text-zinc-600 dark:text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                To
              </label>
              <select
                value={toCurrency}
                onChange={(e) => {
                  setToCurrency(e.target.value);
                  setResult("");
                }}
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
              >
                {Object.keys(exchangeRates).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={calculateExchange}
            className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Convert
          </button>

          {result && (
            <div className="mt-6 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
              <p className="text-center text-lg">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                  {amount} {fromCurrency}
                </span>{" "}
                ={" "}
                <span className="font-bold text-xl text-blue-600 dark:text-blue-400">
                  {result} {toCurrency}
                </span>
              </p>
            </div>
          )}

          <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400 text-center">
            <p>Exchange rates are for demonstration purposes only.</p>
            <p>Rates may not reflect current market values.</p>
            <p className="mt-2">
              Powered by{" "}
              <a
                href="https://computerdurbar.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                ComputerDurbar
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
