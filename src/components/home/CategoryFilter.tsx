import { Link } from "react-router-dom";
import { useDealership } from "../../context/DealershipContext";

const categories = ["All", "SUV", "Sedan", "Hatchback", "Electric"];

export function CategoryFilter() {
  const { setFilters } = useDealership();
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-semibold text-white">Browse by Category</h2>
      <div className="flex flex-wrap gap-3">
        {categories.map((item) => (
          <Link
            key={item}
            to="/cars"
            onClick={() => setFilters(item === "All" ? {} : { category: item.toLowerCase() })}
            className="rounded-full bg-slate-800 px-5 py-2 text-sm text-slate-200 transition-colors hover:bg-blue-600 hover:text-white"
          >
            {item}
          </Link>
        ))}
      </div>
    </section>
  );
}
