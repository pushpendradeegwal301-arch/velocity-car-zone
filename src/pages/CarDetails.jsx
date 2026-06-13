import { ArrowLeft, BadgeCheck, Check, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import CarCard from "../components/CarCard";
import ImageGallery from "../components/ImageGallery";
import VehicleActions from "../components/VehicleActions";
import VehicleSpecs from "../components/VehicleSpecs";
import { cars, formatPrice } from "../data/cars";
import NotFound from "./NotFound";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((item) => item.id === id);

  if (!car) return <NotFound />;

  const similarCars = cars
    .filter((item) => item.id !== car.id && (item.brand === car.brand || item.bodyType === car.bodyType))
    .slice(0, 3);

  const pageTitle = `${car.year} ${car.brand} ${car.name} | Velocity Car Zone Demo`;
  const pageDescription = `View details for the ${car.year} ${car.brand} ${car.name}. Price: ${formatPrice(car.price)}. Verified pre-owned vehicle in Jaipur.`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    "name": `${car.year} ${car.brand} ${car.name}`,
    "brand": { "@type": "Brand", "name": car.brand },
    "modelDate": car.year,
    "fuelType": car.fuelType,
    "bodyType": car.bodyType,
    "mileageFromOdometer": { "@type": "QuantitativeValue", "value": car.kmDriven, "unitCode": "KMT" },
    "offers": {
      "@type": "Offer",
      "price": car.price,
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "AutoDealer",
        "name": "Velocity Car Zone Demo",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Ajmer Road",
          "addressLocality": "Jaipur",
          "addressRegion": "Rajasthan",
          "postalCode": "302006",
          "addressCountry": "IN"
        }
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <section className="border-b border-slate-100 bg-white py-6">
        <div className="container-site">
          <Link
            to="/inventory"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-amber-700"
          >
            <ArrowLeft size={17} /> Back to Inventory
          </Link>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container-site">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
                    {car.bodyType}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800">
                    Verified Vehicle
                  </span>
                </div>
                <h1 className="text-4xl font-black sm:text-5xl">{car.year} {car.brand} {car.name}</h1>
                <p className="mt-3 text-slate-500">Vehicle ID: {car.id.toUpperCase()}</p>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                <BadgeCheck className="text-amber-500" /> Quality inspected by Velocity Car Zone
              </div>
            </div>

            <div className="grid gap-9 lg:grid-cols-[1.45fr_0.55fr]">
              <ImageGallery key={car.id} images={car.images} vehicleName={`${car.brand} ${car.name}`} />
              <VehicleActions car={car} />
            </div>
          </motion.div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.45fr_0.55fr]">
            <div className="space-y-8">
              <section className="card p-6 sm:p-8">
                <div className="mb-6">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">At a glance</p>
                  <h2 className="mt-2 text-2xl font-black">Vehicle Specifications</h2>
                </div>
                <VehicleSpecs car={car} />
              </section>

              <section className="card p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <Sparkles className="text-amber-500" />
                  <h2 className="text-2xl font-black">Features</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {car.features.map((feature) => (
                    <p key={feature} className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 font-semibold text-primary">
                      <Check className="shrink-0 text-emerald-500" size={19} /> {feature}
                    </p>
                  ))}
                </div>
              </section>
            </div>

            <section className="card self-start p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <ShieldCheck className="text-amber-500" />
                <h2 className="text-2xl font-black">Vehicle Highlights</h2>
              </div>
              <div className="grid gap-4">
                {car.highlights.map((highlight) => (
                  <div key={highlight} className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    <p className="leading-6 text-slate-600">{highlight}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7 rounded-2xl bg-primary p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">About this car</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{car.description}</p>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="mb-9 flex items-end justify-between gap-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">More to explore</p>
              <h2 className="mt-2 text-3xl font-black">Similar Vehicles</h2>
            </div>
            <Link to="/inventory" className="hidden text-sm font-black text-amber-700 sm:block">View all inventory</Link>
          </div>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {similarCars.map((item) => <CarCard key={item.id} car={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
