import { useEffect, useState } from "react";

import { useParams, useLocation, Link } from "react-router-dom";

import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BookDetails() {

  const { id } = useParams();

  const location = useLocation();

  const selectedBook = location.state?.book;

  const [book, setBook] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    const fetchBookDetails = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          `https://openlibrary.org/works/${id}.json`
        );

        if (!response.ok) {
          throw new Error("Book not found");
        }

        const data = await response.json();

        setBook(data);

      } catch (error) {

        setError("Unable to load book details.");

      } finally {

        setLoading(false);

      }

    };

    fetchBookDetails();

  }, [id]);

  const description =
    typeof book?.description === "string"
      ? book.description
      : book?.description?.value || "Description is not available.";

  const coverId =
    selectedBook?.cover_i || book?.covers?.[0];

  return (

    <div className="min-h-screen bg-[#fffaf0]">

      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-12">

        <Link
          to="/"
          className="flex items-center gap-2 text-[#17452d] font-semibold mb-10 hover:text-orange-600"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        {loading ? (

          <div className="flex justify-center py-24">

            <p className="text-[#17452d] text-xl">
              Loading book details...
            </p>

          </div>

        ) : error ? (

          <div className="text-center py-24 text-red-500">
            {error}
          </div>

        ) : (

          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* BOOK COVER */}
            <div className="bg-[#f3e8d0] rounded-3xl p-10 flex justify-center">

              {coverId ? (

                <img
                  src={`https://covers.openlibrary.org/b/id/${coverId}-L.jpg`}
                  alt={book.title}
                  className="max-h-[500px] object-contain rounded-lg shadow-xl"
                />

              ) : (

                <BookOpen
                  size={180}
                  className="text-[#17452d]"
                />

              )}

            </div>

            {/* BOOK INFORMATION */}
            <div>

              <p className="text-orange-600 font-bold tracking-widest">
                BOOK DETAILS
              </p>

              <h1 className="text-4xl md:text-5xl font-bold text-[#17452d] mt-4">
                {book.title}
              </h1>

              <p className="text-gray-600 text-lg mt-5">
                By {selectedBook?.author_name?.join(", ") || "Unknown Author"}
              </p>

              <div className="flex items-center gap-3 text-gray-600 mt-7">

                <CalendarDays size={20} />

                First Published:

                {selectedBook?.first_publish_year || "Not available"}

              </div>

              <div className="mt-10">

                <h2 className="text-2xl font-bold text-[#17452d] mb-4">
                  About This Book
                </h2>

                <p className="text-gray-600 leading-8">
                  {description}
                </p>

              </div>

              <a
                href={`https://openlibrary.org/works/${id}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-8 bg-[#17452d] text-white px-8 py-4 rounded-xl hover:bg-green-800 transition"
              >
                Explore on Open Library
              </a>

            </div>

          </div>

        )}

      </div>

      <Footer />

    </div>

  );

}

export default BookDetails;