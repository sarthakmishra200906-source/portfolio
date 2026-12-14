import React from "react";
import { Link } from "react-router-dom";

const defaultSections = [
  {
    heading: "1. Acceptance of Terms",
    content:
      "By accessing and browsing this portfolio website, you agree to use it for lawful, personal, or professional evaluation purposes.",
  },
  {
    heading: "2. Intellectual Property",
    content:
      "All code samples, project descriptions, UI designs, and written content displayed on this portfolio belong to Sarthak Mishra unless otherwise credited.",
  },
  {
    heading: "3. External Links",
    content:
      "Project cards and footer links may direct you to external platforms such as GitHub or live project demos. We are not responsible for the content or policies of third-party sites.",
  },
];

export default function Terms({
  mode = "dark",
  title = "Terms of Service",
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
    <section id = "terms" className={`min-h-screen w-full px-6 py-12 transition-colors duration-300 ${pageStyles}`}>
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