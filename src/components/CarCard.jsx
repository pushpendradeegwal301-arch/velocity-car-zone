import { motion } from "framer-motion";
import { Fuel, Gauge, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../data/cars";

export default function CarCard({ car }) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.2 }} className="card group overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
        <img src={car.image} alt={`${car.year} ${car.brand} ${car.name}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">{car.body}</span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-sm font-semibold text-slate-500">{car.year} · {car.ownership}</p><h3 className="text-xl font-black">{car.brand} {car.name}</h3></div>
          <p className="text-lg font-black text-amber-600">{formatPrice(car.price)}</p>
        </div>
        <div className="my-5 flex items-center gap-5 border-y border-slate-100 py-4 text-sm text-slate-600">
          <span className="flex items-center gap-2"><Gauge size={17} className="text-amber-500" />{car.mileage.toLocaleString("en-IN")} km</span>
          <span className="flex items-center gap-2"><Fuel size={17} className="text-amber-500" />{car.fuel}</span>
        </div>
        <ButtonLink to={`/inventory/${car.id}`}>View Details <MoveRight size={17} /></ButtonLink>
      </div>
    </motion.article>
  );
}

function ButtonLink({ to, children }) {
  return <Link to={to} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-extrabold text-white transition hover:bg-amber-500 hover:text-primary">{children}</Link>;
}
