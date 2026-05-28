import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logoVideo from "../assets/logoVideo.mp4";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 bg-white/90 backdrop-blur-xl z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Left Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/works"
            className="text-sm font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Works
          </Link>

          <Link
            to="/about"
            className="text-sm font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            About
          </Link>
        </div>

        {/* Logo Video */}
        <div className="flex justify-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
          <Link
            to="/"
            aria-label="Home"
            className="block w-28 h-16 overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-0.5"
          >
            <video
              src={logoVideo}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
            <span className="sr-only">PPP logo animation</span>
          </Link>
        </div>

        {/* Right Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/blogs"
            className="text-sm font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Blogs
          </Link>

          <Link
            to="/lifeatppp"
            className="text-sm font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Life at PPP
          </Link>

          <Link
            to="/contactus"
            className="text-sm font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden ml-auto">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-full border border-slate-200 bg-white/90 transition hover:bg-slate-50"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X size={24} className="text-slate-800" />
            ) : (
              <Menu size={24} className="text-slate-800" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 py-6" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 pb-4">

          <Link
            to="/works"
            onClick={() => setMenuOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Works
          </Link>

          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            About
          </Link>

          <Link
            to="/blogs"
            onClick={() => setMenuOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Blogs
          </Link>

          <Link
            to="/lifeatppp"
            onClick={() => setMenuOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Life at PPP
          </Link>

          <Link
            to="/contactus"
            onClick={() => setMenuOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-[#b11226] transition-colors duration-300"
          >
            Contact Us
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;