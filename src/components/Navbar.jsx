export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
            F
          </div>
          <span className="text-xl font-semibold tracking-tight text-gray-900">
            FocusAI
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10 text-[15px] font-medium text-gray-600">
          <a href="#features" className="hover:text-gray-900 transition">Features</a>
          <a href="#pricing" className="hover:text-gray-900 transition">Pricing</a>
          <a href="#testimonials" className="hover:text-gray-900 transition">Stories</a>
        </div>

        {/* CTA */}
        <a href="#pricing">
        <button className="px-6 py-2.5 rounded-full bg-gray-900 text-white text-sm font-semibold transition-all hover:bg-gray-800 hover:-translate-y-0.5">
          Get Early Access
        </button>
        </a>
      </div>
    </nav>
  );
}
