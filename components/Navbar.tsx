"use client";

export default function Navbar() {
  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-6">
      <nav className="w-full max-w-7xl">

        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-8 py-4 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.35)]">

          {/* Logo */}
          <h1 className="cursor-pointer text-3xl font-black tracking-tight">
            <span className="text-white">AI</span>
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              Flow
            </span>
          </h1>

          {/* Navigation */}
          <ul className="hidden md:flex items-center gap-10 text-[15px] font-medium text-slate-300">

            {["Features", "Pricing", "Testimonials", "Contact"].map((item) => (
              <li
                key={item}
                className="relative cursor-pointer transition duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </li>
            ))}

          </ul>

          {/* CTA */}
          <button className="rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 px-6 py-3 font-semibold text-white shadow-[0_10px_35px_rgba(59,130,246,.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_45px_rgba(59,130,246,.55)]">
            Get Started
          </button>

        </div>

      </nav>
    </header>
  );
}