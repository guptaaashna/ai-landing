"use client";

import { useEffect, useState } from "react";

const featureData = [
  {
    title: "AI Workflow Engine",
    desc: "Automate repetitive tasks with intelligent workflows that learn and improve over time.",
    icon: "⚡",
  },
  {
    title: "Predictive Analytics",
    desc: "Generate real-time forecasts using enterprise-grade machine learning.",
    icon: "📈",
  },
  {
    title: "Enterprise Security",
    desc: "Role-based access, encryption, compliance and continuous monitoring.",
    icon: "🛡️",
  },
  {
    title: "100+ Integrations",
    desc: "Connect your CRM, ERP, cloud apps and internal APIs in minutes.",
    icon: "🔗",
  },
];

export default function Features() {
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 768);
    resize();

    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  if (mobile) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-24">

        <p className="text-amber-400 uppercase tracking-[0.35em] text-center">
          FEATURES
        </p>

        <h2 className="mt-4 text-center text-5xl font-black">
          Built for Modern Teams
        </h2>

        <p className="mt-4 text-center text-slate-400">
          Everything needed to automate your business.
        </p>

        <div className="mt-12 space-y-4">

          {featureData.map((item, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827]"
            >

              <button
                className="flex w-full items-center justify-between px-6 py-5"
                onClick={() => setActive(index)}
              >

                <div className="flex items-center gap-4">

                  <span className="text-2xl">{item.icon}</span>

                  <span className="font-semibold text-white">
                    {item.title}
                  </span>

                </div>

                <span className="text-blue-400 text-xl">
                  {active === index ? "−" : "+"}
                </span>

              </button>

              {active === index && (
                <div className="px-6 pb-6 text-slate-400">
                  {item.desc}
                </div>
              )}

            </div>

          ))}

        </div>

      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-32">

      <p className="text-center uppercase tracking-[0.35em] text-amber-400">
        FEATURES
      </p>

      <h2 className="mt-4 text-center text-6xl font-black">
        Built for Modern Teams
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-slate-400">
        Powerful AI automation tools designed for enterprises and growing businesses.
      </p>

      <div className="mt-20 grid grid-cols-4 gap-6">

        {/* Large Card */}

        <div
          onMouseEnter={() => setActive(0)}
          className={`col-span-2 row-span-2 rounded-[28px] border p-10 transition-all duration-300 cursor-pointer ${
            active === 0
              ? "border-blue-500 bg-gradient-to-br from-blue-900/40 to-[#111827] shadow-2xl shadow-blue-600/20 -translate-y-2"
              : "border-white/10 bg-[#111827]"
          }`}
        >

          <div className="text-5xl">{featureData[0].icon}</div>

          <h3 className="mt-8 text-4xl font-black">
            {featureData[0].title}
          </h3>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            {featureData[0].desc}
          </p>

        </div>

        {/* Small Card */}

        {featureData.slice(1).map((item, index) => (

          <div
            key={item.title}
            onMouseEnter={() => setActive(index + 1)}
            className={`rounded-[28px] border p-8 transition-all duration-300 cursor-pointer ${
              active === index + 1
                ? "border-blue-500 bg-gradient-to-br from-blue-900/30 to-[#111827] shadow-xl shadow-blue-600/20 -translate-y-2"
                : "border-white/10 bg-[#111827]"
            }`}
          >

            <div className="text-4xl">{item.icon}</div>

            <h3 className="mt-6 text-2xl font-bold">
              {item.title}
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              {item.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}