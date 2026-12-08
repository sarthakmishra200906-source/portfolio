import React from "react";

export default function HeroSection() {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full h-fit">
      <h1 className="text-6xl font-bold m-10 ">Hi, I'm Sarthak Mishra</h1>
      <p className="text-2xl mt-10">
        Computer Science Student at NIST Berhampur
      </p>
      <p className="text-lg mb-5">
        Focused on MERN Development, DSA, Open Source and building real-world
        web applications.
      </p>
      <div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded mr-4">
          <a href="#projects">View Projects</a>
        </button>
        <button className="bg-gray-500 text-white px-4 py-2 rounded">
          <a href="#contact">Contact Me</a>
        </button>
      </div>
    </div>
  );
}
