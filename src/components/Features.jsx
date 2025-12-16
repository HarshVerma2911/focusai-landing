export default function Features() {
  return (
    <section id="features" className="py-24 bg-indigo-600 reveal">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white">
          Built for High-Performance Teams
        </h2>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Smart Automation",
              desc: "Automate repetitive tasks and focus on meaningful work."
            },
            {
              title: "AI Insights",
              desc: "Get real-time productivity insights powered by AI."
            },
            {
              title: "Team Sync",
              desc: "Align teams and projects with intelligent recommendations."
            }
          ].map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-white text-gray-800 hover:-translate-y-1 hover:shadow-xl transition-all"
            >
              <h3 className="text-xl font-semibold text-indigo-600">
                {item.title}
              </h3>
              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
