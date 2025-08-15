import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[linear-gradient(135deg,#0f2027,#2c5364)] text-white py-16 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <h3 className="text-xl font-bold text-teal-300 mb-4">About Me</h3>
          <p className="text-white/80 text-sm">
            I am Foridul Islam, a MERN stack developer passionate about building clean, efficient, and scalable web solutions. I combine traditional work ethics with modern innovation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-teal-300 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><a href="#home" className="hover:text-teal-300 transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-teal-300 transition-colors">About</a></li>
            <li><a href="#service" className="hover:text-teal-300 transition-colors">Services</a></li>
            <li><a href="#blog" className="hover:text-teal-300 transition-colors">Blog</a></li>
            <li><a href="#contact" className="hover:text-teal-300 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-bold text-teal-300 mb-4">Services</h3>
          <ul className="space-y-2 text-white/80 text-sm">
            <li className="hover:text-teal-300 transition-colors">Full-Stack Development</li>
            <li className="hover:text-teal-300 transition-colors">API Development</li>
            <li className="hover:text-teal-300 transition-colors">Database Optimization</li>
            <li className="hover:text-teal-300 transition-colors">AI Integration</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-bold text-teal-300 mb-4">Contact & Social</h3>
          <p className="text-white/80 text-sm mb-4">Email: foridulislamdise880@gmail.com</p>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/foridulislam22/" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white text-2xl transition-colors"><FaLinkedin /></a>
            <a href="https://github.com/FORIDUL818" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white text-2xl transition-colors"><FaGithub /></a>
            <a href="mailto:foridulislamdise880@gmail.com" className="text-teal-300 hover:text-white text-2xl transition-colors"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-white/70 text-sm">
        © {new Date().getFullYear()} Foridul Islam. All Rights Reserved.
      </div>
    </footer>
  );
}
