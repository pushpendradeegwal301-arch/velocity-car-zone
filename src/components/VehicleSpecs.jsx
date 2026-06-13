import {
  CalendarDays,
  Car,
  Fuel,
  Gauge,
  KeyRound,
  MapPin,
  Palette,
  Settings2,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export default function VehicleSpecs({ car }) {
  const specs = [
    { icon: CalendarDays, label: "Model Year", value: car.year },
    { icon: Gauge, label: "KM Driven", value: `${car.kmDriven.toLocaleString("en-IN")} km` },
    { icon: Fuel, label: "Fuel Type", value: car.fuelType },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: Wrench, label: "Engine", value: car.engine },
    { icon: KeyRound, label: "Ownership", value: car.ownership },
    { icon: Car, label: "Body Type", value: car.bodyType },
    { icon: Palette, label: "Colour", value: car.color },
    { icon: MapPin, label: "Registration", value: car.registration },
    { icon: ShieldCheck, label: "Insurance", value: car.insurance },
  ];

  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 xl:grid-cols-3">
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-4 bg-white p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700">
            <Icon size={20} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
            <p className="mt-1 font-bold text-primary">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
