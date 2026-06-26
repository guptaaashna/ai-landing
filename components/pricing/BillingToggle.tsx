type Props = {
  annual: boolean;
  setAnnual: (value: boolean) => void;
};

export default function BillingToggle({
  annual,
  setAnnual,
}: Props) {
  return (
    <div className="flex rounded-2xl bg-white/10 p-1 backdrop-blur-xl">
      <button
        onClick={() => setAnnual(false)}
        className={`rounded-xl px-6 py-3 font-medium transition-all ${
          !annual
            ? "bg-cyan-500 text-black shadow-lg"
            : "text-white hover:bg-white/10"
        }`}
      >
        Monthly
      </button>

      <button
        onClick={() => setAnnual(true)}
        className={`rounded-xl px-6 py-3 font-medium transition-all ${
          annual
            ? "bg-cyan-500 text-black shadow-lg"
            : "text-white hover:bg-white/10"
        }`}
      >
        Annual
      </button>
    </div>
  );
}