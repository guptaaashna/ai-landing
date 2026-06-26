export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.18),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(251,191,36,0.12),transparent_30%)]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-28 grid lg:grid-cols-2 gap-20 items-center">
        {/* Left */}
        <div>
          <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
            ✨ AI Powered Automation Platform
          </span>

          <h1 className="mt-8 text-6xl md:text-7xl font-black leading-[0.95] tracking-tight">
            Automate
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-amber-400 bg-clip-text text-transparent">
              Everything.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
            Transform repetitive workflows into intelligent AI pipelines.
            Increase productivity, reduce operational costs, and automate
            everything from analytics to customer support.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:scale-105 hover:shadow-blue-500/50">
              Start Free →
            </button>

            <button className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition hover:border-blue-400 hover:bg-white/10">
              Watch Demo
            </button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-8">
            <div>
              <h3 className="text-5xl font-black text-white">120K+</h3>
              <p className="mt-2 text-slate-400">AI Tasks</p>
            </div>

            <div>
              <h3 className="text-5xl font-black text-white">98%</h3>
              <p className="mt-2 text-slate-400">Automation</p>
            </div>

            <div>
              <h3 className="text-5xl font-black text-white">24/7</h3>
              <p className="mt-2 text-slate-400">Uptime</p>
            </div>
          </div>
        </div>

        {/* Right Dashboard */}
        <div className="relative flex justify-center">
          <div className="absolute h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

          <div className="relative w-[520px] rounded-3xl border border-white/10 bg-[#131C2F]/80 p-8 backdrop-blur-2xl shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">AI Dashboard</p>
                <h2 className="text-5xl font-bold">Live Analytics</h2>
              </div>

              <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                ● Online
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                ["Revenue", "$124K"],
                ["Users", "18.2K"],
                ["AI Tasks", "96%"],
              ].map(([title, value]) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white/5 p-4 border border-white/5"
                >
                  <p className="text-sm text-slate-400">{title}</p>
                  <h3 className="mt-2 text-4xl font-bold">{value}</h3>
                </div>
              ))}
            </div>

            <h4 className="mt-8 mb-5 text-slate-300">Workflow Performance</h4>

            <div className="flex h-44 items-end justify-between gap-4">
              {[
                "h-16",
                "h-28",
                "h-12",
                "h-32",
                "h-24",
                "h-36",
              ].map((h, i) => (
                <div
                  key={i}
                  className={`w-full ${h} rounded-full ${
                    i === 4
                      ? "bg-gradient-to-b from-violet-500 to-fuchsia-500"
                      : "bg-gradient-to-b from-blue-500 to-cyan-400"
                  }`}
                />
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-5 border border-white/5">
                <p className="text-slate-400">Active Agents</p>
                <h2 className="mt-2 text-5xl font-bold">24</h2>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-violet-500 p-5">
                <p className="text-sm text-white/80">Automation</p>
                <h2 className="mt-2 text-4xl font-bold">
                  Running Smoothly
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}