import { Search, BookOpen } from "lucide-react";
import { useState } from "react";

function Hero({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (search.trim()) {
      onSearch(search.trim());
    }
  };

  return (
    <section className="bg-[#f6e9ce] overflow-hidden relative">

      <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 items-center px-6 md:px-16 py-12 md:py-10">

        {/* Left Content */}
        <div className="z-10">

          <p className="text-orange-600 font-bold tracking-widest mb-4">
            ✦ WELCOME TO ONLINE LIBRARY
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-[#17452d] leading-[1.05]">
            Find your next
            <br />
            great read.
          </h1>

          <div className="w-20 h-1 bg-orange-500 mt-5"></div>

          <p className="text-gray-700 text-lg mt-5 max-w-lg">
            Discover new books, explore different genres,
            and dive into amazing stories.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center bg-white rounded-full shadow-md p-1.5 mt-7 max-w-xl"
          >

            <Search size={23} className="ml-4 text-gray-700 shrink-0" />

            <input
              type="text"
              placeholder="Search for books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-3 outline-none bg-transparent min-w-0"
            />

            <button
              type="submit"
              className="bg-[#17452d] text-white px-7 py-3 rounded-full hover:bg-green-800 transition"
            >
              Search
            </button>

          </form>

        </div>

        {/* Right Book Illustration */}
        <div className="relative flex items-center justify-center min-h-[280px] md:min-h-[340px] mt-10 md:mt-0">

          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#e8d5a8] opacity-50"></div>

          <div className="relative z-10 flex flex-col items-center">

            {/* Decorative Books */}
            <div className="w-64 md:w-80 h-14 bg-[#a75b2c] rounded-md shadow-lg flex items-center justify-center border-b-4 border-[#68391f]">
              <span className="text-[#ffe8ad] text-xl font-bold">✦ STORIES ✦</span>
            </div>

            <div className="w-72 md:w-96 h-14 bg-[#17452d] rounded-md shadow-lg flex items-center justify-center border-b-4 border-[#0e2b1c]">
              <span className="text-[#f5d89e] text-xl font-bold">THE WORLD OF BOOKS</span>
            </div>

            <div className="w-64 md:w-80 h-14 bg-[#d4a45e] rounded-md shadow-lg flex items-center justify-center border-b-4 border-[#9c703c]">
              <span className="text-[#49351d] text-xl font-bold">KNOWLEDGE</span>
            </div>

            <div className="w-72 md:w-96 h-14 bg-[#17452d] rounded-md shadow-lg flex items-center justify-center border-b-4 border-[#0e2b1c]">
              <BookOpen size={34} className="text-[#f5d89e]" />
            </div>

          </div>

          <div className="absolute top-2 right-10 text-7xl text-[#66804c] opacity-60">
            ❧
          </div>

          <div className="absolute bottom-0 left-4 text-6xl text-[#66804c] opacity-60">
            ❧
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;