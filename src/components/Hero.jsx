export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT: Text Content */}
        <div>
          <span className="inline-flex items-center gap-2 mb-6 text-sm font-medium text-indigo-600">
            <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
            AI-powered focus for modern teams
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Work with clarity.
            <br />
            <span className="text-indigo-600">Let AI handle the noise.</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            FocusAI quietly analyzes work patterns, highlights friction, and
            helps teams stay focused — without adding another tool to manage.
          </p>

          <div className="mt-10 flex gap-4">
            <a href="#pricing">
              <button
                className="
                px-7 py-3 rounded-xl
                bg-indigo-600 text-white font-semibold
                transition-all duration-300
                hover:bg-indigo-700
                hover:-translate-y-1 hover:shadow-xl
              "
                aria-label="Start free trial"
              >
                Start Free Trial
              </button>
            </a>

            <a href="#features">
              <button
                className="
                px-7 py-3 rounded-xl
                border border-gray-300
                text-gray-800 font-medium
                transition-all duration-300
                hover:border-gray-900
                hover:-translate-y-1
              "
              >
                See how it works
              </button>
            </a>
          </div>
        </div>

        {/* RIGHT: Stats */}
        <div className="relative hidden md:block">
          <div className="absolute inset-0 bg-indigo-100/40 blur-3xl rounded-full"></div>

          <div className="relative space-y-4 text-sm text-gray-700 bg-white/70 backdrop-blur-xl p-6 rounded-2xl border shadow-lg">
            <p className="text-gray-500 text-xs mb-2">AI activity snapshot</p>

            <p>▸ Identified frequent context switching between 10:30–12:00</p>
            <p>▸ Suggested batching meetings after deep work sessions</p>
            <p>
              ▸ Focus score increased by{" "}
              <span className="font-semibold text-indigo-600">18%</span> this
              week
            </p>
            <p className="text-gray-400 text-xs mt-4">
              Insights generated from usage patterns
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
