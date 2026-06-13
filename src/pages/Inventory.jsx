import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { CarFront, SearchX } from "lucide-react";
import { motion } from "framer-motion";
import CarCard from "../components/CarCard";
import InventoryFilters from "../components/InventoryFilters";
import PageBanner from "../components/PageBanner";
import Pagination from "../components/Pagination";
import { cars } from "../data/cars";

const vehiclesPerPage = 6;
const initialFilters = {
  query: "",
  brand: "all",
  fuelType: "all",
  priceRange: "all",
};

export default function Inventory() {
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCars = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    const [minimum, maximum] = filters.priceRange === "all"
      ? [0, Infinity]
      : filters.priceRange.split("-").map(Number);

    return cars
      .filter((car) => {
        const searchable = `${car.brand} ${car.name} ${car.year} ${car.bodyType}`.toLowerCase();
        return (
          (!query || searchable.includes(query))
          && (filters.brand === "all" || car.brand === filters.brand)
          && (filters.fuelType === "all" || car.fuelType === filters.fuelType)
          && car.price >= minimum
          && car.price <= maximum
        );
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        return b.year - a.year || a.kmDriven - b.kmDriven;
      });
  }, [filters, sortBy]);

  const totalPages = Math.ceil(filteredCars.length / vehiclesPerPage);
  const pageStart = (currentPage - 1) * vehiclesPerPage;
  const visibleCars = filteredCars.slice(pageStart, pageStart + vehiclesPerPage);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setSortBy("latest");
    setCurrentPage(1);
  };

  const changePage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 360, behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>Inventory | Velocity Car Zone Demo</title>
        <meta name="description" content="Browse our inventory of quality pre-owned cars in Jaipur. Find verified vehicles with detailed specs and pricing." />
        <meta property="og:title" content="Inventory | Velocity Car Zone Demo" />
        <meta property="og:description" content="Browse our inventory of quality pre-owned cars in Jaipur. Find verified vehicles with detailed specs and pricing." />
        <meta property="og:type" content="website" />
      </Helmet>
      <PageBanner
        eyebrow="15 quality-checked vehicles"
        title="Find a car that fits your life"
        description="Search, compare, and explore verified pre-owned cars available at our Jaipur showroom."
      />

      <section className="section-pad">
        <div className="container-site grid gap-8 lg:grid-cols-[280px_1fr]">
          <InventoryFilters filters={filters} onChange={updateFilter} onReset={resetFilters} />

          <div>
            <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-100 text-amber-700">
                  <CarFront size={20} />
                </span>
                <div>
                  <p className="font-black text-primary">{filteredCars.length} cars available</p>
                  <p className="text-xs text-slate-500">Verified and ready for a test drive</p>
                </div>
              </div>

              <label className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-500">Sort by</span>
                <select
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-primary outline-none focus:border-amber-400"
                >
                  <option value="latest">Latest Model</option>
                  <option value="price-low">Price Low to High</option>
                  <option value="price-high">Price High to Low</option>
                </select>
              </label>
            </div>

            {visibleCars.length > 0 ? (
              <>
                <motion.div
                  key={`${currentPage}-${sortBy}-${JSON.stringify(filters)}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid gap-7 md:grid-cols-2 xl:grid-cols-3"
                >
                  {visibleCars.map((car) => <CarCard key={car.id} car={car} />)}
                </motion.div>
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={changePage} />
              </>
            ) : (
              <div className="card grid min-h-80 place-items-center p-8 text-center">
                <div>
                  <SearchX className="mx-auto text-amber-500" size={42} />
                  <h2 className="mt-5 text-2xl font-black">No matching cars found</h2>
                  <p className="mx-auto mt-2 max-w-md text-slate-500">
                    Try a different brand, fuel type, price range, or search phrase.
                  </p>
                  <button type="button" onClick={resetFilters} className="mt-5 text-sm font-black text-amber-700">
                    Clear all filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
