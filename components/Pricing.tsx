"use client";

import { useState } from "react";

import BillingToggle from "./pricing/BillingToggle";
import CurrencySwitcher from "./pricing/CurrencySwitcher";
import PriceCard from "./pricing/PriceCard";

import { pricingMatrix } from "@/lib/pricingMatrix";

type Currency = "USD" | "EUR" | "INR";

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState<Currency>("USD");

  return (
    <section className="relative overflow-hidden py-32">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 top-24 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-amber-400/10 blur-[160px]" />

      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm font-semibold tracking-[0.25em] text-amber-400">
            PRICING
          </span>

          <h2 className="mt-6 text-6xl font-black tracking-tight text-white">
            Simple Pricing
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Flexible pricing built for startups, teams, and enterprises.
            Scale as your AI workflows grow.
          </p>

        </div>

        {/* Controls */}

        <div className="mt-14 flex justify-center">

          <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-white/10 bg-[#111827]/70 p-5 backdrop-blur-xl">

            <BillingToggle
              annual={annual}
              setAnnual={setAnnual}
            />

            <CurrencySwitcher
              currency={currency}
              setCurrency={setCurrency}
            />

          </div>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {Object.values(pricingMatrix).map((plan) => (

            <PriceCard
              key={plan.name}
              name={plan.name}
              base={plan.base}
              currency={currency}
              annual={annual}
            />

          ))}

        </div>

      </div>

    </section>
  );
}