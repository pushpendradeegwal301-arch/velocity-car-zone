import { motion } from "framer-motion";

export default function PageBanner({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white sm:py-24">
      <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="container-site relative">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.24em] text-amber-400">{eyebrow}</p>
          <h1 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}
