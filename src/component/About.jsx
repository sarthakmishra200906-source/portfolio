import React from 'react'
export default function About() {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full px-4 py-10 bg-linear-to-b from-black via-stone-900 to-stone-950">
      <h1 className="text-3xl font-bold mb-6">About</h1>   
      <div className="flex flex-col items-center justify-center text-center max-w-3xl w-full bg-emerald-950 border border-emerald-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-500/20 p-6 rounded-lg">
        <p className="text-lg mb-5">
          I am a passionate Computer Science student at NIST Berhampur, with a strong focus on MERN Development, Data Structures and Algorithms (DSA), Open Source contributions, and building real-world web applications. I am constantly seeking opportunities to enhance my skills and contribute to innovative projects.
        </p>
        <p className="text-lg">
          My goal is to create impactful solutions through technology and collaborate with like-minded individuals in the tech community. I am eager to learn, grow, and make a positive impact in the world of software development.
        </p>
      </div>
    </div>
  )
}