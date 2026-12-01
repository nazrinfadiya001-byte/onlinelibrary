import { CalendarDays, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

function BookCard({ book }) {

  const bookId = book.key?.split("/").pop();

  return (
    <Link
      to={`/book/${bookId}`}
      state={{ book }}
      className="group bg-[#fffdf5] rounded-2xl shadow-md border border-[#eee8d9] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300"
    >

      {/* Book Cover */}
      <div className="h-[220px] md:h-[215px] bg-[#faf7ee] flex justify-center items-center p-4">

        {book.cover_i ? (

          <img
            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
            alt={book.title}
            className="h-full max-w-full object-contain shadow-md rounded-sm group-hover:scale-105 transition duration-300"
          />

        ) : (

          <div className="w-36 h-48 bg-[#17452d] flex flex-col items-center justify-center text-white p-3 text-center">
            <BookOpen size={40} />
            <p className="mt-3 font-bold text-sm">{book.title}</p>
          </div>

        )}

      </div>

      {/* Book Information */}
      <div className="px-3 pb-4 pt-2 text-center">

        <h3 className="font-bold text-[#242424] text-base line-clamp-1">
          {book.title}
        </h3>

        <p className="text-gray-500 text-sm mt-1 line-clamp-1">
          {book.author_name?.join(", ") || "Unknown Author"}
        </p>

        <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mt-3">
          <CalendarDays size={16} />

          {book.first_publish_year || "Year unavailable"}
        </div>

      </div>

    </Link>
  );
}

export default BookCard;