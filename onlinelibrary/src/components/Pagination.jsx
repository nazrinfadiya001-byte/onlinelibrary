import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ page, setPage, loading, hasBooks }) {
  const previousPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const nextPage = () => {
    setPage(page + 1);
  };

  return (
    <div className="flex justify-center items-center gap-3 mt-7 mb-2">

      {/* PREVIOUS BUTTON */}
      <button
        onClick={previousPage}
        disabled={page === 1 || loading}
        className="w-10 h-10 rounded-full bg-[#f0eee3] text-[#17452d] flex items-center justify-center disabled:opacity-40 hover:bg-green-100"
      >
        <ChevronLeft size={20} />
      </button>

      {/* PAGE NUMBERS */}
      {[1, 2, 3].map((number) => (
        <button
          key={number}
          onClick={() => setPage(number)}
          disabled={loading}
          className={`w-10 h-10 rounded-xl font-bold transition ${
            page === number
              ? "bg-[#17452d] text-white"
              : "bg-[#f0eee3] text-gray-800 hover:bg-green-100"
          }`}
        >
          {number}
        </button>
      ))}

      {/* NEXT BUTTON */}
      <button
        onClick={nextPage}
        disabled={loading || !hasBooks}
        className="w-10 h-10 rounded-full bg-[#f0eee3] text-[#17452d] flex items-center justify-center disabled:opacity-40 hover:bg-green-100"
      >
        <ChevronRight size={20} />
      </button>

    </div>
  );
}

export default Pagination;