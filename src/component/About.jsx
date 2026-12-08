import React from "react";

export default function About({ mode }) {
  let aboutStyles = {};

  if (mode === "dark") {
    aboutStyles = {
      section: "bg-black text-white",
      card: "bg-stone-950 border border-stone-800 text-stone-200",
      muted: "text-stone-400",
    };
  } else {
    aboutStyles = {
      section: "bg-white text-black",
      card: "bg-stone-50 border border-stone-200 text-stone-800",
      muted: "text-stone-600",
    };
  }

  return (
    <section
      id="about"
      className={`flex flex-col items-center justify-center text-center w-full py-12 px-4 transition-colors duration-300 ${aboutStyles.section}`}
    >
      <h2 className="text-3xl font-bold mb-6">About</h2>

      <div className={`${aboutStyles.card} max-w-3xl p-6 sm:p-8 rounded-xl space-y-4`}>
        <p className="text-base sm:text-lg leading-relaxed">
          I am a passionate Computer Science student at NIST Berhampur, with a strong focus on MERN Development, Data Structures and Algorithms (DSA), Open Source contributions, and building real-world web applications. I am constantly seeking opportunities to enhance my skills and contribute to innovative projects.
        </p>
        <p className={`${aboutStyles.muted} text-base sm:text-lg leading-relaxed`}>
          My goal is to create impactful solutions through technology and collaborate with like-minded individuals in the tech community. I am eager to learn, grow, and make a positive impact in the world of software development.
        </p>
      </div>
    </section>
  );
}