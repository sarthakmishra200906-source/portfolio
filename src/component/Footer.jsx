import React from "react";

export default function Footer({ mode }) {
  let footerClasses = "";

  if (mode === "dark") {
    footerClasses = "bg-stone-950 text-white border-t border-stone-800";
  } else {
    footerClasses = "bg-stone-50 text-stone-900 border-t border-stone-200";
  }

  return (
    <footer className={footerClasses}>
      <div className="h-60 w-full flex flex-col">
        <div className="flex md:flex-col justify-around items-center h-full gap-5">
          <div className="w-1/2 p-4 rounded-lg flex justify-center md:w-full lg:w-full">
            <ul className="w-full md:grid md:grid-cols-3 md:gap-8 text-center">
              <li>
                <a href="#" className="hover:text-amber-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500">
                  Projects
                </a>
              </li>
            </ul>
          </div>
          <div className="w-1/2 flex justify-center p-4 rounded-lg md:w-full lg:w-full">
            <ul className="w-full md:grid md:grid-cols-3 md:gap-8 text-center">
              <li>
                <a href="#" className="hover:text-amber-500">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-center text-xl p-2 text-red-500 rounded-lg">
          <p>&copy; 2023 My Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}