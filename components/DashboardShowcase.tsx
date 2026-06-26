export default function DashboardShowcase() {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute left-10 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute right-10 bottom-10 h-96 w-96 rounded-full bg-amber-400/10 blur-[140px]" />

      </div>

      <div className="max-w-7xl mx-auto px-6">

        <p className="uppercase tracking-[0.35em] text-center text-amber-400">
          LIVE PLATFORM
        </p>

        <h2 className="mt-5 text-center text-6xl font-black">
          AI Command Center
        </h2>

        <p className="mt-5 max-w-3xl mx-auto text-center text-lg text-slate-400 leading-8">
          Monitor AI agents, automate workflows, analyse business metrics
          and control everything from one intelligent dashboard.
        </p>

        <div className="mt-20 grid lg:grid-cols-[320px_1fr] gap-8">

          {/* Sidebar */}

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">

            <h3 className="text-xl font-bold">
              AI Modules
            </h3>

            <div className="mt-8 space-y-4">

              {[
                "AI Agents",
                "Workflow Engine",
                "Analytics",
                "Reports",
                "Automation",
                "Integrations"
              ].map(item => (

                <div
                  key={item}
                  className="rounded-2xl border border-white/5 bg-white/5 px-5 py-4 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10"
                >
                  {item}
                </div>

              ))}

            </div>

          </div>

          {/* Dashboard */}

          <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400">
                  AI Dashboard
                </p>

                <h2 className="mt-2 text-4xl font-black">
                  Real-Time Analytics
                </h2>

              </div>

              <div className="rounded-full bg-green-500/20 px-4 py-2 text-green-400">
                ● Live
              </div>

            </div>

            {/* Stats */}

            <div className="mt-10 grid md:grid-cols-4 gap-5">

              {[
                ["Tasks","125K"],
                ["Agents","24"],
                ["Accuracy","98.8%"],
                ["Revenue","$124K"]
              ].map(([a,b])=>(

                <div
                  key={a}
                  className="rounded-2xl border border-white/5 bg-white/5 p-5"
                >
                  <p className="text-slate-400 text-sm">
                    {a}
                  </p>

                  <h3 className="mt-2 text-3xl font-black">
                    {b}
                  </h3>

                </div>

              ))}

            </div>

            {/* Fake Graph */}

            <div className="mt-12 rounded-3xl border border-white/5 bg-white/5 p-8">

              <div className="flex justify-between">

                <span className="text-slate-300">
                  Workflow Activity
                </span>

                <span className="text-blue-400">
                  +32%
                </span>

              </div>

              <div className="mt-8 flex h-56 items-end gap-4">

                {[30,80,45,110,75,130,95,150].map((h,i)=>(

                  <div
                    key={i}
                    style={{height:`${h}px`}}
                    className="flex-1 rounded-full bg-gradient-to-t from-blue-600 to-blue-300"
                  />

                ))}

              </div>

            </div>

            {/* Bottom */}

            <div className="mt-8 grid md:grid-cols-2 gap-6">

              <div className="rounded-3xl border border-white/5 bg-white/5 p-6">

                <p className="text-slate-400">
                  AI Assistant
                </p>

                <div className="mt-5 rounded-2xl bg-blue-600/15 p-4">
                  ✅ Weekly report generated successfully.
                </div>

                <div className="mt-3 rounded-2xl bg-white/5 p-4">
                  🚀 Revenue forecast completed.
                </div>

              </div>

              <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-blue-700 to-indigo-700 p-6">

                <p className="text-white/80">
                  Automation Status
                </p>

                <h2 className="mt-3 text-5xl font-black">
                  Running
                </h2>

                <p className="mt-5 text-white/80">
                  All AI pipelines are healthy and processing requests normally.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}