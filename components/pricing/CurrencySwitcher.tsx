type Props = {
  currency: "USD" | "EUR" | "INR";
  setCurrency: (value: "USD" | "EUR" | "INR") => void;
};

export default function CurrencySwitcher({
  currency,
  setCurrency,
}: Props) {
  return (
    <select
      value={currency}
      onChange={(e) =>
        setCurrency(e.target.value as "USD" | "EUR" | "INR")
      }
      className="rounded-2xl border border-white/10 bg-white/10 px-6 py-3 text-white backdrop-blur-xl outline-none"
    >
      <option value="USD">USD ($)</option>
      <option value="EUR">EUR (€)</option>
      <option value="INR">INR (₹)</option>
    </select>
  );
}