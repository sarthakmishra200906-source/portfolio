import React from "react";
import { Link } from "react-router-dom";

export default function HeroSection({ mode, name, education, description, btnText, btnText2 }) {
  let heroSectionClasses = "";
  let btnStyles = {};
  mode = mode || "dark"; 
  name = name || "SarthakMishra";
  education = education || "B.Tech in Computer Science";
  description = description || "I am a passionate web developer with a strong focus on creating visually appealing and user-friendly websites. I specialize in front-end development, utilizing modern technologies to bring ideas to life.";
  btnText = btnText || "View Projects";
  btnText2 = btnText2 || "Contact Me";

  if (mode === "dark") {
    btnStyles = {
      primary: "bg-amber-400 text-black hover:bg-amber-300",
      secondary: "border border-stone-600 text-white hover:bg-stone-800",
    };
  } else {
    btnStyles = {
      primary: "bg-amber-600 text-white hover:bg-amber-700",
      secondary: "border border-stone-300 text-stone-900 hover:bg-stone-100",
    };
  }
  if (mode === "dark") {
    heroSectionClasses = "bg-black text-white";
  } else {
    heroSectionClasses = "bg-white text-black";
  }
  return (
    <div
     id = "hero" className=  {`flex flex-col items-center justify-center text-center w-full h-fit ${heroSectionClasses}`}
    >
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mt-10 mb-4 px-4">
         {name}
      </h1>
      <p className="text-2xl mt-10">
        {education}
      </p>
      <p className="text-lg mb-5">
        {description}
      </p>
      <div>
        <button className={`${btnStyles.primary} px-4 py-2 rounded m-2`}>
          <a href="#projects">{btnText}</a>
        </button>
        <button className={`${btnStyles.secondary} px-4 py-2 rounded m-2`}>
          <Link to = "/contact">{btnText2}</Link>
        </button>
      </div>
    </div>
  );
}
