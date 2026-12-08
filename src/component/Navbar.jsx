export default function Navbar({ mode, togglemode }) {
  let themesClases = "";
  let linkHover = "";

  if (mode === "dark") {
    themesClases = "bg-stone-900/85 backdrop-blur-md border-b border-stone-800 text-white";
    linkHover = "hover:text-amber-300";
  } else {
    themesClases = "bg-white/85 backdrop-blur-md border-b border-stone-300 text-black";
    linkHover = "hover:text-amber-600";
  }

  return (
    <nav className={`sticky top-0 z-50 w-full px-4 py-3 flex items-center ${themesClases}`}>
      <ul className="flex items-center gap-4 sm:gap-8 md:gap-12 lg:gap-20">
        <li>
          <a href="#home" className={`${linkHover}`}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" className={`${linkHover}`}>
            About
          </a>
        </li>
        <li>
          <a href="#projects" className={`${linkHover}`}>
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className={`${linkHover}`}>
            Contact
          </a>
        </li>
        <li>
          <a href="#skills" className={`${linkHover}`}>
            Skills
          </a>
        </li>
      </ul>

      <button
        onClick={togglemode}
        className={`${linkHover} px-3 py-1.5 rounded ml-auto text-sm font-medium`}
      >
        {mode === "dark" ? "light" : "dark"} mode
      </button>
    </nav>
  );
}