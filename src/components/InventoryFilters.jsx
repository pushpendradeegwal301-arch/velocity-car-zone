import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { brands, fuelTypes } from "../data/cars";

const priceRanges = [
  { label: "Any price", value: "all" },
  { label: "Under Rs. 10 lakh", value: "0-1000000" },
  { label: "Rs. 10 - 15 lakh", value: "1000000-1500000" },
  { label: "Rs. 15 - 20 lakh", value: "1500000-2000000" },
  { label: "Above Rs. 20 lakh", value: "2000000-Infinity" },
];

export default function InventoryFilters({ filters, onChange, onReset }) {
  const update = (key) => (event) => onChange(key, event.target.value);

  return (
    <aside className="card p-5 lg:sticky lg:top-28 lg:self-start">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="text-amber-500" size={20} />
          <h2 className="font-black">Filter Cars</h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-amber-700"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="grid gap-5">
        <label>
          <span className="mb-2 block text-sm font-bold text-primary">Search</span>
          <span className="relative block">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              className="input pl-11"
              value={filters.query}
              onChange={update("query")}
              placeholder="Brand, model, year..."
            />
          </span>
        </label>

        <Select label="Brand" value={filters.brand} onChange={update("brand")}>
          <option value="all">All brands</option>
          {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </Select>

        <Select label="Fuel Type" value={filters.fuelType} onChange={update("fuelType")}>
          <option value="all">All fuel types</option>
          {fuelTypes.map((fuel) => <option key={fuel} value={fuel}>{fuel}</option>)}
        </Select>

        <Select label="Price Range" value={filters.priceRange} onChange={update("priceRange")}>
          {priceRanges.map((range) => <option key={range.value} value={range.value}>{range.label}</option>)}
        </Select>
      </div>
    </aside>
  );
}

function Select({ label, children, ...props }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-bold text-primary">{label}</span>
      <select className="input appearance-none" {...props}>{children}</select>
    </label>
  );
}
