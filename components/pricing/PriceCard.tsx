import { calculatePrice } from "@/lib/calculatePrice";

type Currency = "USD" | "EUR" | "INR";

type Props = {
  name: string;
  base: number;
  currency: Currency;
  annual: boolean;
};

const symbols = {
  USD: "$",
  EUR: "€",
  INR: "₹",
};

export default function PriceCard({
  name,
  base,
  currency,
  annual,
}: Props) {
  const featured = name === "Professional";

  return (
    <div
      className={`relative overflow-hidden rounded-[32px] border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
        featured
          ? "border-blue-500 bg-gradient-to-b from-blue-900/40 to-[#111827] shadow-blue-600/20 scale-105"
          : "border-white/10 bg-[#111827]"
      }`}
    >
      {featured && (
        <div className="absolute right-6 top-6 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold uppercase tracking-wider text-black">
          Most Popular
        </div>
      )}

      <h3 className="text-3xl font-black text-white">{name}</h3>

      <div className="mt-8 flex items-end gap-1">
        <span className="text-2xl text-blue-400">
          {symbols[currency]}
        </span>

        <span className="text-6xl font-black text-white">
          {calculatePrice(base, currency, annual)}
        </span>
      </div>

      <p className="mt-2 text-slate-400">
        {annual ? "per year" : "per month"}
      </p>

      <div className="my-8 h-px bg-white/10"></div>

      <ul className="space-y-4">

        <li className="flex items-center gap-3">
          <span className="text-amber-400">✓</span>
          <span>Unlimited AI Workflows</span>
        </li>

        <li className="flex items-center gap-3">
          <span className="text-amber-400">✓</span>
          <span>API Integrations</span>
        </li>

        <li className="flex items-center gap-3">
          <span className="text-amber-400">✓</span>
          <span>Analytics Dashboard</span>
        </li>

        <li className="flex items-center gap-3">
          <span className="text-amber-400">✓</span>
          <span>24×7 Support</span>
        </li>

      </ul>

      <button
        className={`mt-10 w-full rounded-xl py-4 text-lg font-bold transition-all duration-300 ${
          featured
            ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg hover:shadow-blue-600/40"
            : "border border-blue-500 bg-transparent text-blue-400 hover:bg-blue-600 hover:text-white"
        }`}
      >
        Get Started
      </button>
    </div>
  );
}