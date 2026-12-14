import React from "react";
import { Link } from "react-router-dom";

const defaultSections = [
  {
    heading: "1. Information We Collect",
    content:
      "When you visit this portfolio or reach out via the contact section, we may collect basic details you voluntarily share such as your name, email address, and message content.",
  },
  {
    heading: "2. How We Use Information",
    content:
      "Any information you share is used solely to respond to your inquiries, discuss potential collaborations, and improve this website. We never sell or share your personal details with third parties.",
  },
  {
    heading: "3. Theme Preferences",
    content:
      "This site stores your dark or light mode preference locally in your browser using localStorage so your visual experience stays consistent across visits.",
  },
];

export default function PrivacyPolicy({
  mode = "dark",
  title = "Privacy Policy",
  lastUpdated = "December 2026",
  backLink = "/",
  backLinkText = "← Back to Home",
  sections = defaultSections,
}) {
  let pageStyles = "";

  if (mode === "dark") {
    pageStyles = "bg-stone-950 text-stone-100";
  } else {
    pageStyles = "bg-white text-stone-900";
  }

  return (
    <section  id = "privacy" className={`min-h-screen w-full px-6 py-12 transition-colors duration-300 ${pageStyles}`}>
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          to={backLink}
          className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          {backLinkText}
        </Link>

        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-sm opacity-75">Last updated: {lastUpdated}</p>

        <div className="space-y-4 leading-relaxed">
          {sections.map(({ heading, content }, index) => (
            <section key={`${heading}-${index}`}>
              <h2 className="text-xl font-semibold">{heading}</h2>
              <p>{content}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}