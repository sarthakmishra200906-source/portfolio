import React from "react";

const webSkills = [
  "HTML",
  "CSS",
  "Tailwind CSS",
  "JavaScript",
  "MERN Stack",
  "Responsive Design",
  "Git & GitHub",
  "Basic Hosting using AI",
];

const programmingSkills = ["C", "Python", "Java"];

export default function Skills({
  mode = "dark",
  sectionTitle = "My Skills",
  webDevelopmentTitle = "WEB DEVELOPMENT",
  programmingTitle = "PROGRAMMING",
  webSkills: displayedWebSkills = webSkills,
  programmingSkills: displayedProgrammingSkills = programmingSkills,
}) {
  let skillsStyles = {};
  let sectionClases = "";

  if (mode === "dark") {
    sectionClases = "bg-black text-white";
    skillsStyles = {
      bg: "bg-stone-950",
      text: "text-stone-100",
      card: "bg-emerald-950 border-emerald-500 text-emerald-50",
      pill: "bg-emerald-900/80 border-emerald-700 text-emerald-50",
    };
  } else {
    sectionClases = "bg-stone-50 text-stone-900";
    skillsStyles = {
      bg: "bg-stone-100",
      text: "text-stone-900",
      card: "bg-white border-stone-300 text-stone-900",
      pill: "bg-stone-100 border-stone-300 text-stone-800",
    };
  }

  return (
    <section
      id="skills"
      className={`flex flex-col items-center justify-center w-full px-4 py-12 ${sectionClases}`}
    >
      <h2 className="text-3xl font-bold mb-8 text-center">{sectionTitle}</h2>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full ${skillsStyles.bg} ${skillsStyles.text} p-6 rounded-lg`}
      >
        {/* Web Development Box */}
        <div
          className={`${skillsStyles.card} border border-l-4 border-l-amber-400 rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
        >
          <h3 className="text-xl font-bold text-amber-500 mb-4 tracking-wide">
            {webDevelopmentTitle}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {displayedWebSkills.map((skill) => (
              <span
                key={skill}
                className={`${skillsStyles.pill} border text-sm font-medium px-3.5 py-1.5 rounded-full hover:border-amber-400 transition-colors`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Programming Box */}
        <div
          className={`${skillsStyles.card} border border-l-4 border-l-amber-400 rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
        >
          <h3 className="text-xl font-bold text-amber-500 mb-4 tracking-wide">
            {programmingTitle}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {displayedProgrammingSkills.map((skill) => (
              <span
                key={skill}
                className={`${skillsStyles.pill} border text-sm font-medium px-3.5 py-1.5 rounded-full hover:border-amber-400 transition-colors`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}