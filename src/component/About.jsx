import React from "react";

export default function About({
  mode = "dark",
  sectionTitle = "About Me",
  description = "I am a passionate web developer with a strong focus on creating visually appealing and user-friendly websites. I specialize in front-end development, utilizing modern technologies to bring ideas to life.",
  description2 = "I am dedicated to continuous learning and staying up-to-date with the latest industry trends. I thrive in collaborative environments, where I can contribute my skills and learn from others. My goal is to create impactful digital experiences that leave a lasting impression on users.",
}) {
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
      id ="about"
      className={`flex flex-col items-center justify-center text-center w-full py-12 px-4 transition-colors duration-300 ${aboutStyles.section}`}
    >
      <h2 className="text-3xl font-bold mb-6">{sectionTitle}</h2>

      <div className={`${aboutStyles.card} max-w-3xl p-6 sm:p-8 rounded-xl space-y-4`}>
        <p className="text-base sm:text-lg leading-relaxed">
         {description}
        </p>
        <p className={`${aboutStyles.muted} text-base sm:text-lg leading-relaxed`}>
          {description2}
        </p>
      </div>
    </section>
  );
}