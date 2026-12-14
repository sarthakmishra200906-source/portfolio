import React from "react";
import { Link } from "react-router-dom";
export default function Contact({
  mode = "dark",
  heading = "CONTACT ME",
  description = "Feel free to reach out to me for any inquiries or collaborations. I'm always open to discussing new projects and opportunities.",
  email = "mailto:sarthakmishra200906@gmail.com",
  emailButtonText = "Email Me",
  backLink = "/",
  backLinkText = "← Back to Home",
}) {
  let contactStyles = {};

  if (mode === "dark") {
    contactStyles = {
      section: "bg-stone-950 text-stone-100",
      heading: "text-stone-100",
      subtext: "text-stone-300",
    };
  } else {
    contactStyles = {
      section: "bg-stone-50 text-stone-900",
      heading: "text-stone-900",
      subtext: "text-stone-600",
    };
  }

  return (
    <section
      id="contact"
      className={`flex flex-col items-center justify-center text-center w-full py-12 px-4 transition-colors duration-300 ${contactStyles.section}`}
    >
      <div className="max-w-2xl">
        <h2 className={`text-3xl font-bold mb-6 ${contactStyles.heading}`}>
          {heading}
        </h2>
        <p className={`text-base sm:text-lg mb-6 ${contactStyles.subtext}`}>
          {description}
        </p>
        <div className="flex  sm:flex-row gap-4 justify-center items-center">
          <a
            href={email}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors"
          >
            {emailButtonText}
          </a>
           <Link
                to={backLink}
                className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                {backLinkText}
              </Link>
        </div>
      </div>
    </section>
  );
}