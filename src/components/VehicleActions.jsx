import { MessageCircle, Phone } from "lucide-react";
import { formatPrice } from "../data/cars";

const phoneNumber = "919876543210";

export default function VehicleActions({ car }) {
  const message = encodeURIComponent(
    `Hello Velocity Car Zone, I am interested in the ${car.year} ${car.brand} ${car.name} listed at ${formatPrice(car.price)}.`,
  );

  return (
    <aside className="card overflow-hidden lg:sticky lg:top-28">
      <div className="border-b border-slate-100 p-7">
        <p className="text-sm font-bold text-slate-500">Drive-away price</p>
        <p className="mt-2 text-4xl font-black text-primary">{formatPrice(car.price)}</p>
        <p className="mt-2 text-sm text-slate-500">Finance and exchange assistance available.</p>
      </div>
      <div className="grid gap-3 p-7">
        <a
          href={`tel:+${phoneNumber}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-black text-white transition hover:bg-slate-800"
        >
          <Phone size={19} /> Call Dealer
        </a>
        <a
          href={`https://wa.me/${phoneNumber}?text=${message}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-black text-white transition hover:bg-emerald-600"
        >
          <MessageCircle size={19} /> WhatsApp
        </a>
        <p className="mt-2 text-center text-xs leading-5 text-slate-400">
          Mention vehicle ID: {car.id.toUpperCase()}
        </p>
      </div>
    </aside>
  );
}
