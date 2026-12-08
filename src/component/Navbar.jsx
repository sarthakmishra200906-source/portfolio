export default function Navbar() {
  return (
    <nav className="bg-stone-900/85 backdrop-blur-md border-b border-stone-800 text-white px-4 lg:px-10 h-16 w-full flex items-center justify-between">
      <ul className="flex items-center gap-5 md:gap-10 lg:gap-20">
        <li>
          <a href="#home" className="hover:text-amber-300">
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="hover:text-amber-300">
            About
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-amber-300">
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-amber-300">
            Contact
          </a>
        </li>
        <li>
          <a href="#skills" className="hover:text-amber-300">
            Skills
          </a>
        </li>
      </ul>
    </nav>
  );
}
