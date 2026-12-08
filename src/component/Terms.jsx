import React from "react";
import { Link } from "react-router-dom";

export default function Terms({ mode }) {
  let pageStyles = "";

  if (mode === "dark") {
    pageStyles = "bg-stone-950 text-stone-100";
  } else {
    pageStyles = "bg-white text-stone-900";
  }

  return (
    <section className={`min-h-screen w-full px-6 py-12 transition-colors duration-300 ${pageStyles}`}>
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          to="/"
          className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          ← Back to Home
        </Link>

        <h1 className="text-3xl font-bold">Terms of Service</h1>
        <p className="text-sm opacity-75">Last updated: December 2026</p>

        <div className="space-y-4 leading-relaxed">
          <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
          <p>
            By accessing and browsing this portfolio website, you agree to use it for lawful, personal, or professional evaluation purposes.
          </p>

          <h2 className="text-xl font-semibold">2. Intellectual Property</h2>
          <p>
            All code samples, project descriptions, UI designs, and written content displayed on this portfolio belong to Sarthak Mishra unless otherwise credited.
          </p>

          <h2 className="text-xl font-semibold">3. External Links</h2>
          <p>
            Project cards and footer links may direct you to external platforms such as GitHub or live project demos. We are not responsible for the content or policies of third-party sites.
          </p>
        </div>
      </div>
    </section>
  );
}