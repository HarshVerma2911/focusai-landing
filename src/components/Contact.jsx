import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      id="contact"
      className="py-24 bg-gray-50 reveal"
    >
      <div className="max-w-xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold text-gray-900">
          Get early access
        </h2>

        <p className="mt-4 text-gray-600">
          Leave your email and we’ll notify you when FocusAI is ready.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mail@domain.com"
              className="
                w-full px-4 py-3 rounded-xl
                border border-gray-300
                focus:outline-none
                focus:ring-2 focus:ring-indigo-600
              "
            />

            <button
              type="submit"
              className="
                w-full px-6 py-3 rounded-xl
                bg-indigo-600 text-white font-semibold
                transition-all duration-300
                hover:bg-indigo-700
                hover:-translate-y-1 hover:shadow-lg
              "
            >
              Request Access
            </button>
          </form>
        ) : (
          <div className="mt-10 p-6 rounded-xl bg-white border shadow-sm">
            <p className="text-lg font-semibold text-gray-900">
              Thanks for your interest 👋
            </p>
            <p className="mt-2 text-gray-600">
              We’ve noted your request and will be in touch soon.
            </p>
          </div>
        )}

        <p className="mt-4 text-sm text-gray-500">
          No spam. You can opt out anytime.
        </p>
      </div>
    </section>
  );
}
