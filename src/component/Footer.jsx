import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="h-60 w-full  text-white flex flex-col bg-stone-950 border-t border-stone-800 ">
        <div className="flex  md:flex-col justify-around items-center h-full  gap-5">
          <div className="w-1/2  text-white p-4 rounded-lg flex  justify-center  md:w-full lg:w-full">
            <ul className="w-full md:grid md:grid-cols-3 md:gap-8 text-center ">
              <li>
                <a href="#" className=" hover:text-amber-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-amber-200">
                  About
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-amber-200">
                  Projects
                </a>
              </li>
            </ul>
          </div>
          <div className=" w-1/2 flex justify-center  p-4 rounded-lg  md:w-full lg:w-full ">
            <ul className="w-full md:grid md:grid-cols-3 md:gap-8 text-center ">
              <li>
                <a href="#" className=" hover:text-amber-200">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-amber-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-amber-200">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="  flex align-center justify-center text-xl p-2 text-red-500 rounded-lg">
          <p>&copy; 2023 My Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
