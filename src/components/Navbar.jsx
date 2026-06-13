import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../data/site";
import Button from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition ${scrolled ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur" : "border-transparent bg-white"}`}>
      <nav className="container-site flex h-20 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-accent"><Zap size={22} fill="currentColor" /></span>
          <span className="leading-tight"><strong className="block text-base text-primary sm:text-lg">Velocity</strong><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Car Zone Demo</span></span>
        </NavLink>
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm font-bold transition hover:text-amber-600 ${isActive ? "text-amber-600" : "text-slate-600"}`}>{link.label}</NavLink>)}
          <Button to="/inventory">Browse cars</Button>
        </div>
        <button className="rounded-lg p-2 text-primary lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
          <div className="container-site flex flex-col gap-1 py-4">{navLinks.map((link) => <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-4 py-3 font-bold ${isActive ? "bg-amber-50 text-amber-700" : "text-slate-700"}`}>{link.label}</NavLink>)}</div>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
