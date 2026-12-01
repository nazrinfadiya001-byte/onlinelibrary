import { BookOpen, UserRound, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#fffdf5] px-6 md:px-14 py-3 flex items-center justify-between border-b border-[#e9e1d0] sticky top-0 z-50">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-3">
        <BookOpen size={42} className="text-[#17452d]" strokeWidth={2.2} />

        <h1 className="text-2xl md:text-3xl font-bold text-[#17452d]">
          Online Library
        </h1>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-12 text-[17px] font-semibold text-gray-800">

        <Link to="/" className="text-[#17452d] border-b-2 border-[#17452d] pb-2">
          Home
        </Link>

        <a href="/#explore" className="hover:text-[#17452d]">
          Explore
        </a>

        <a href="/#categories" className="hover:text-[#17452d]">
          Categories
        </a>

        <a href="/#about" className="hover:text-[#17452d]">
          About
        </a>

      </div>

      {/* Sign In */}
      <button className="hidden md:flex items-center gap-2 bg-[#17452d] text-white px-6 py-3 rounded-full hover:bg-[#28613e] transition">
        <UserRound size={18} />
        Sign In
      </button>

      {/* Mobile Menu */}
      <button
        className="md:hidden text-[#17452d]"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#fffdf5] shadow-lg p-6 flex flex-col gap-5 md:hidden">

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

          <a href="/#explore" onClick={() => setMenuOpen(false)}>Explore</a>

          <a href="/#categories" onClick={() => setMenuOpen(false)}>Categories</a>

          <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>

        </div>
      )}

    </nav>
  );
}

export default Navbar;