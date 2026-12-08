import React from "react";

export default function HeroSection({ mode }) {
  let heroSectionClasses = "";
  let btnStyles = {};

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
      className={`flex flex-col items-center justify-center text-center w-full h-fit ${heroSectionClasses}`}
    >
      <h1 className="text-6xl font-bold m-10 ">Hi, I'm Sarthak Mishra</h1>
      <p className="text-2xl mt-10">
        Computer Science Student at NIST Berhampur
      </p>
      <p className="text-lg mb-5">
        Focused on MERN Development, DSA, Open Source and building real-world
        web applications.
      </p>
      <div>
        <button className={`${btnStyles.primary} px-4 py-2 rounded m-2`}>
          <a href="#projects">View Projects</a>
        </button>
        <button className={`${btnStyles.secondary} px-4 py-2 rounded m-2`}>
          <a href="#contact">Contact Me</a>
        </button>
      </div>
    </div>
  );
}
