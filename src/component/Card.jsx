import React from "react";
import { Link } from "react-router-dom";

export default function Card({
  mode = "dark",
  title = "",
  image = "https://via.placeholder.com/300",
  imageAlt = "Card Image",
  description = "This is a card component. You can add any content here, such as text, images, or other components....",
  buttonText = "View Projects",
  to = "/detailed-project",
}) {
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
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col items-center p-4 pb-6 gap-4">
        {title && (
          <h3 className={`${cardStyles.text} text-lg font-semibold`}>{title}</h3>
        )}
        <p className={`${cardStyles.text} text-center text-sm`}>
          {description}
        </p>
       <Link to={to} className={`inline-block ${cardStyles.btn} px-4 py-2 rounded-lg transition-colors`}>
         {buttonText}
       </Link>
      </div>
    </div>
  );
}