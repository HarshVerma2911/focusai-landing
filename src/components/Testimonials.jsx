export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-indigo-50 reveal"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-gray-900 text-center">
          What professionals are saying
        </h2>

        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Early feedback and insights gathered from product discussions,
          startup forums, and AI-assisted research.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-10">

          {[
            {
              quote:
                "Tools like this are most valuable when they stay out of the way. FocusAI feels designed to support focus rather than distract from it.",
              name: "Product Manager",
              role: "SaaS Industry Discussion"
            },
            {
              quote:
                "What stands out is the emphasis on insight over dashboards. That approach aligns well with how modern teams prefer to work.",
              name: "Engineering Lead",
              role: "Startup Community Feedback"
            },
            {
              quote:
                "The idea of AI assisting without constant notifications is something many teams have been asking for.",
              name: "Founder",
              role: "AI & Productivity Forum"
            }
          ].map((item, index) => (
            <div
              key={index}
              className="
                rounded-2xl bg-white p-8
                border
                hover:-translate-y-1 hover:shadow-xl
                transition-all
              "
            >
              <p className="text-gray-700 leading-relaxed">
                “{item.quote}”
              </p>

              <div className="mt-6">
                <p className="font-semibold text-gray-900">
                  {item.name}
                </p>
                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
