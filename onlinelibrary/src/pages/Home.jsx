import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BookCard from "../components/BookCard";
import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

import { LoaderCircle } from "lucide-react";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("popular books");
  const [activeCategory, setActiveCategory] = useState("All Books");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // FETCH BOOKS FROM API
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");

      let query = search;

      if (activeCategory !== "All Books") {
        query = `subject:${activeCategory.toLowerCase()}`;
      }

      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&page=${page}&limit=18`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }

      const data = await response.json();

      setBooks(data.docs || []);

      if (!data.docs || data.docs.length === 0) {
        setError("No books found. Try another search.");
      }
    } catch (error) {
      setError("Unable to load books. Please try again.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // USE EFFECT
  useEffect(() => {
    fetchBooks();
  }, [search, activeCategory, page]);

  // SEARCH FUNCTION
  const handleSearch = (value) => {
    if (!value.trim()) return;

    setSearch(value.trim());
    setActiveCategory("All Books");
    setPage(1);
  };

  // CATEGORY FUNCTION
  const handleCategory = (category) => {
    setActiveCategory(category);
    setPage(1);

    if (category === "All Books") {
      setSearch("popular books");
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf0]">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <Hero onSearch={handleSearch} />

      <main
        id="explore"
        className="max-w-[1400px] mx-auto px-6 md:px-12 py-5"
      >

        {/* CATEGORIES */}
        <Categories
          activeCategory={activeCategory}
          onCategoryChange={handleCategory}
        />

        {/* BOOK HEADING */}
        <div className="mt-7 mb-5">
          <h2 className="text-2xl font-bold text-[#17452d]">
            {activeCategory === "All Books"
              ? "Discover Amazing Books"
              : `${activeCategory} Books`}
          </h2>

          <p className="text-gray-500 mt-1">
            Find your favourite books from our collection.
          </p>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <LoaderCircle
              size={45}
              className="animate-spin text-[#17452d]"
            />

            <p className="text-gray-600 mt-4">
              Loading books...
            </p>
          </div>
        ) : error ? (
          /* ERROR */
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">
              {error}
            </p>

            <button
              onClick={fetchBooks}
              className="mt-5 bg-[#17452d] text-white px-6 py-3 rounded-full"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* BOOK GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
              {books.map((book) => (
                <BookCard
                  key={book.key}
                  book={book}
                />
              ))}
            </div>

            {/* PAGINATION */}
            <Pagination
              page={page}
              setPage={setPage}
              loading={loading}
              hasBooks={books.length > 0}
            />
          </>
        )}

      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Home;