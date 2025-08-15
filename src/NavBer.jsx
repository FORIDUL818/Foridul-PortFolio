import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[rgba(0,0,0,0.6)] backdrop-blur-md shadow-lg">
      <div className="mx-auto max-w-7xl flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-extrabold text-teal-300 hover:text-white transition-colors">
          <a href="#home">Foridul</a>
        </div>

        {/* Menu Links */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-white/80">
          {[
            ["Home", "home"],
            ["About", "about"],
            ["Services", "service"],
            ["Blog", "blog"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="relative px-2 py-1 text-white/80 hover:text-teal-300 transition-colors"
            >
              {label}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-300 transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="hidden md:flex items-center gap-4 text-white/80">
          <a href="https://www.linkedin.com/in/foridulislam22/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors text-lg">
            <FaLinkedin />
          </a>
          <a href="https://github.com/FORIDUL818" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors text-lg">
            <FaGithub />
          </a>
          <a href="https://www.facebook.com/Foridul.islamftr" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors text-lg">
            <FaFacebook />
          </a>
        </div>

        {/* Mobile Menu Button (optional) */}
        <div className="md:hidden">
          {/* Add hamburger menu icon & functionality here if needed */}
        </div>
      </div>
    </nav>
  );
}
