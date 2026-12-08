import React from "react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy({ mode }) {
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

        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm opacity-75">Last updated: December 2026</p>

        <div className="space-y-4 leading-relaxed">
          <h2 className="text-xl font-semibold">1. Information We Collect</h2>
          <p>
            When you visit this portfolio or reach out via the contact section, we may collect basic details you voluntarily share such as your name, email address, and message content.
          </p>

          <h2 className="text-xl font-semibold">2. How We Use Information</h2>
          <p>
            Any information you share is used solely to respond to your inquiries, discuss potential collaborations, and improve this website. We never sell or share your personal details with third parties.
          </p>

          <h2 className="text-xl font-semibold">3. Theme Preferences</h2>
          <p>
            This site stores your dark or light mode preference locally in your browser using localStorage so your visual experience stays consistent across visits.
          </p>
        </div>
      </div>
    </section>
  );
}