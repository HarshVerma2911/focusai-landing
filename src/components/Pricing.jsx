export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white reveal">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Simple pricing that scales with you
        </h2>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {/* Starter */}
          <div className="rounded-2xl border p-8 hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-gray-900">Starter</h3>
            <p className="mt-2 text-gray-600">For individuals</p>
            <p className="mt-6 text-4xl font-bold">$0</p>

            <ul className="mt-6 space-y-3 text-gray-600 text-sm">
              <li>✓ Task insights</li>
              <li>✓ Focus tracking</li>
              <li>✓ Basic AI suggestions</li>
            </ul>

            <a href="#pricing">
              <button className="mt-8 w-full px-6 py-3 rounded-xl border font-medium hover:bg-gray-50 transition">
                Get Started
              </button>
            </a>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border-2 border-indigo-600 p-8 shadow-xl scale-[1.03]">
            <h3 className="text-lg font-semibold text-indigo-600">Pro</h3>
            <p className="mt-2 text-gray-600">For growing teams</p>
            <p className="mt-6 text-4xl font-bold">$29</p>

            <ul className="mt-6 space-y-3 text-gray-600 text-sm">
              <li>✓ Everything in Starter</li>
              <li>✓ Team analytics</li>
              <li>✓ Advanced AI insights</li>
            </ul>

            <a href="#contact">
              <button className="mt-8 w-full px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all hover:-translate-y-1">
                Start Free Trial
              </button>
            </a>
          </div>

          {/* Enterprise */}
          <div className="rounded-2xl border p-8 hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-gray-900">Enterprise</h3>
            <p className="mt-2 text-gray-600">Custom solutions</p>
            <p className="mt-6 text-4xl font-bold">Custom</p>

            <ul className="mt-6 space-y-3 text-gray-600 text-sm">
              <li>✓ Dedicated support</li>
              <li>✓ Custom integrations</li>
              <li>✓ Security & compliance</li>
            </ul>

            <a href="#contact">
              <button className="mt-8 w-full px-6 py-3 rounded-xl border font-medium hover:bg-gray-50 transition">
                Contact Sales
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
