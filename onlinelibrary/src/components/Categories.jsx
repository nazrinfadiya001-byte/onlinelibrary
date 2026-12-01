const categories = [
  "All Books",
  "Fiction",
  "Science",
  "History",
  "Romance",
  "Technology",
];

function Categories({ activeCategory, onCategoryChange }) {

  return (
    <section id="categories" className="mt-8">

      <h2 className="text-3xl md:text-4xl font-bold text-[#17452d] mb-5">
        <span className="text-orange-600 mr-2">|</span>
        Explore the collection
      </h2>

      <div className="flex flex-wrap gap-3">

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-2.5 rounded-full border shadow-sm font-semibold transition ${
              activeCategory === category
                ? "bg-[#17452d] text-white border-[#17452d]"
                : "bg-[#fffdf5] text-gray-800 border-[#d9d2bd] hover:bg-green-100"
            }`}
          >
            {category}
          </button>

        ))}

      </div>

    </section>
  );
}

export default Categories;