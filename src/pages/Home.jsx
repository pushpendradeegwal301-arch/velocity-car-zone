import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CarFront,
  Handshake,
  Landmark,
  ShieldCheck,
  Smile,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Button from "../components/Button";
import CarCard from "../components/CarCard";
import SectionTitle from "../components/SectionTitle";
import TestimonialCard from "../components/TestimonialCard";
import { cars } from "../data/cars";
import { testimonials } from "../data/site";
import heroImage from "../assets/velocity-hero.png";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const benefits = [
  {
    icon: BadgeCheck,
    title: "Certified Vehicles",
    text: "Every car passes a detailed multi-point inspection and document verification.",
  },
  {
    icon: Banknote,
    title: "Best Pricing",
    text: "Fair, market-backed prices with complete transparency and no hidden surprises.",
  },
  {
    icon: Landmark,
    title: "Loan Assistance",
    text: "Simple finance support with flexible options from trusted banking partners.",
  },
  {
    icon: Handshake,
    title: "Trusted Dealer",
    text: "A people-first Jaipur dealership built on honest advice and lasting relationships.",
  },
];

const stats = [
  { icon: CarFront, value: "1,500+", label: "Cars Sold" },
  { icon: Smile, value: "1,200+", label: "Happy Customers" },
  { icon: Sparkles, value: "10+", label: "Years Experience" },
  { icon: TrendingUp, value: "850+", label: "Finance Approvals" },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": "Velocity Car Zone Demo",
    "description": "Trusted used car dealer in Jaipur. Quality pre-owned vehicles with verified history.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ajmer Road",
      "addressLocality": "Jaipur",
      "addressRegion": "Rajasthan",
      "postalCode": "302006",
      "addressCountry": "IN"
    },
    "telephone": "+919876543210",
    "url": "https://velocitycarzone.demo",
    "priceRange": "₹₹"
  };

  return (
    <>
      <Helmet>
        <title>Velocity Car Zone Demo | Trusted Used Car Dealer in Jaipur</title>
        <meta name="description" content="Trusted used car dealer in Jaipur. Quality pre-owned vehicles with verified history, transparent financing, and exceptional service." />
        <meta property="og:title" content="Velocity Car Zone Demo | Trusted Used Car Dealer in Jaipur" />
        <meta property="og:description" content="Trusted used car dealer in Jaipur. Quality pre-owned vehicles with verified history, transparent financing, and exceptional service." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <section className="relative min-h-[720px] overflow-hidden bg-primary text-white">
        <motion.img
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          src={heroImage}
          alt="Premium luxury car at the Velocity Car Zone showroom"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

        <div className="container-site relative flex min-h-[720px] items-center py-24">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.55 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-sm"
            >
              <ShieldCheck size={16} /> Jaipur's dependable pre-owned car destination
            </motion.p>
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="max-w-3xl text-5xl font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl"
            >
              Trusted Used Car Dealer in Jaipur
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-6 max-w-xl text-lg leading-8 text-slate-200 sm:text-xl"
            >
              Quality Pre-Owned Cars with Verified History
            </motion.p>
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button to="/inventory">
                Browse Inventory <ArrowRight size={18} />
              </Button>
              <Button
                to="/contact"
                variant="outline"
                className="border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-primary"
              >
                Contact Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionTitle
            eyebrow="Why choose us"
            title="A better way to buy a used car"
            description="From verified history to finance support, we make every step clear, comfortable, and dependable."
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {benefits.map(({ icon: Icon, title, text }) => (
              <motion.article
                key={title}
                variants={fadeUp}
                transition={{ duration: 0.45 }}
                whileHover={{ y: -8 }}
                className="card group p-7 transition-shadow hover:shadow-xl hover:shadow-slate-200/70"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-700 transition group-hover:bg-accent group-hover:text-primary">
                  <Icon size={26} />
                </span>
                <h3 className="mt-6 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <SectionTitle
            eyebrow="Featured cars"
            title="Popular cars at our showroom"
            description="Explore six quality-checked vehicles selected for value, reliability, and everyday comfort."
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {cars.slice(0, 6).map((car) => (
              <motion.div key={car.id} variants={fadeUp} transition={{ duration: 0.45 }}>
                <CarCard car={car} />
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-11 text-center">
            <Button to="/inventory" variant="outline">
              View All Cars <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary py-16 text-white sm:py-20">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="container-site relative grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="text-center"
            >
              <Icon className="mx-auto mb-4 text-amber-400" size={28} />
              <p className="text-3xl font-black text-white sm:text-4xl">{value}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 sm:text-sm">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionTitle
            eyebrow="Customer stories"
            title="Trusted by drivers across Jaipur"
            description="Real experiences from customers who found the right car with our team."
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="mt-12 grid gap-6 md:grid-cols-3"
          >
            {testimonials.map((item) => (
              <motion.div
                key={item.name}
                variants={fadeUp}
                transition={{ duration: 0.45 }}
                whileHover={{ y: -6 }}
              >
                <TestimonialCard testimonial={item} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-accent py-16">
        <div className="absolute -right-16 -top-28 h-72 w-72 rounded-full border-[45px] border-white/15" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="container-site relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
        >
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-amber-900">Visit Velocity Car Zone</p>
            <h2 className="mt-2 text-4xl font-black sm:text-5xl">Looking for Your Next Car?</h2>
            <p className="mt-3 max-w-xl text-amber-950/75">
              See our latest arrivals, speak with a car expert, and take your favourite model for a test drive.
            </p>
          </div>
          <Button to="/contact" variant="dark" className="shrink-0 px-7 py-4">
            Schedule a Visit <ArrowRight size={18} />
          </Button>
        </motion.div>
      </section>
    </>
  );
}
