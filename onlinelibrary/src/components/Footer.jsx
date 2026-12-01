import {
  BookOpen,
  Instagram,
  Github,
  Linkedin,
  Youtube,
} from "lucide-react";

import { Link } from "react-router-dom";

function Footer() {

  return (
    <footer
      id="about"
      className="bg-[#153d29] text-white mt-10 relative overflow-hidden"
    >

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8">

        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">

          {/* Logo */}
          <div className="flex items-center gap-4">

            <BookOpen size={55} strokeWidth={1.8} />

            <div>
              <h2 className="text-2xl font-bold">
                Online Library
              </h2>

              <p className="text-sm text-green-100">
                Books. Ideas. A Better You.
              </p>
            </div>

          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-7 font-medium text-green-100">

            <Link to="/" className="hover:text-orange-300">Home</Link>

            <a href="/#explore" className="hover:text-orange-300">Explore</a>

            <a href="/#categories" className="hover:text-orange-300">Categories</a>

            <a href="/#about" className="hover:text-orange-300">About</a>

          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-end gap-5">

            <a href="https://github.com" aria-label="GitHub">
              <Github size={24} />
            </a>

            <a href="https://instagram.com" aria-label="Instagram">
              <Instagram size={24} />
            </a>

            <a href="https://linkedin.com" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>

            <a href="https://youtube.com" aria-label="YouTube">
              <Youtube size={24} />
            </a>

          </div>

        </div>

        <div className="border-t border-green-700 mt-8 pt-6 text-center text-green-100 text-sm">

          © 2026 Online Library. All rights reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;