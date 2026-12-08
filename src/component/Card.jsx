import React from "react";

export default function Card({ mode }) {
  let cardStyles = {};

  if (mode === "dark") {
    cardStyles = {
      box: "bg-stone-900 border border-stone-800 hover:border-amber-400/50 hover:shadow-amber-500/15",
      text: "text-stone-300",
      btn: "bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold",
    };
  } else {
    cardStyles = {
      box: "bg-white border border-stone-200 hover:border-amber-500/50 hover:shadow-amber-500/15",
      text: "text-stone-600",
      btn: "bg-amber-500 hover:bg-amber-600 text-white font-semibold",
    };
  }

  return (
    <div
      className={`${cardStyles.box} rounded-xl w-full flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
    >
      <div className="w-full h-48">
        <img
          src="https://via.placeholder.com/300"
          alt="Card Image"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col items-center p-4 pb-6 gap-4">
        <p className={`${cardStyles.text} text-center text-sm`}>
          This is a card component. You can add any content here, such as text, images, or other components....
        </p>
        <a
          href="#projects"
          className={`inline-block ${cardStyles.btn} px-4 py-2 rounded-lg transition-colors`}
        >
          View Projects
        </a>
      </div>
    </div>
  );
}