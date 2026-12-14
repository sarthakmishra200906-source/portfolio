import React from "react";
import { Link } from "react-router-dom";
const defaultNavigationLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Project", to: "/projects" },
];

const defaultLegalLinks = [
  { label: "Contact", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
];

export default function Footer({
  mode = "dark",
  navigationLinks = defaultNavigationLinks,
  legalLinks = defaultLegalLinks,
  copyrightText = "© 2023 My Portfolio. All rights reserved.",
}) {
  let footerClasses = "";

  if (mode === "dark") {
    footerClasses = "bg-stone-950 text-white border-t border-stone-800";
  } else {
    footerClasses = "bg-stone-50 text-stone-900 border-t border-stone-200";
  }

  return (
    <footer className={footerClasses}>
      <div className="h-60 w-full flex flex-col">
        <div className="flex md:flex-col justify-around items-center h-full gap-5">
          <div className="w-1/2 p-4 rounded-lg flex justify-center md:w-full lg:w-full">
            <ul className="w-full md:grid md:grid-cols-3 md:gap-8 text-center">
              {navigationLinks.map(({ label, to }) => (
                <li key={`${to}-${label}`}>
                  <Link to={to} className="hover:text-amber-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-1/2 flex justify-center p-4 rounded-lg md:w-full lg:w-full">
            <ul className="w-full md:grid md:grid-cols-3 md:gap-8 text-center">
              {legalLinks.map(({ label, to }) => (
                <li key={`${to}-${label}`}>
                  <Link to={to} className="hover:text-amber-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-center text-xl p-2 text-red-500 rounded-lg">
          <p>{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}