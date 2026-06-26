export default function TrustedBy() {
  const companies = [
    "Google",
    "Microsoft",
    "OpenAI",
    "NVIDIA",
    "Amazon",
    "Stripe",
  ];

  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center uppercase tracking-[0.35em] text-slate-500 text-sm">
          TRUSTED BY INNOVATIVE COMPANIES
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {companies.map((company) => (

            <div
              key={company}
              className="rounded-2xl border border-white/5 bg-slate-900/60 py-6 text-center text-lg font-bold text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:text-white hover:shadow-[0_10px_40px_rgba(37,99,235,.18)]"
            >
              {company}
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}