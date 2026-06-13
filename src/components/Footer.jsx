import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div><div className="mb-5 flex items-center gap-3 text-white"><span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-primary"><Zap size={21} fill="currentColor" /></span><strong className="text-lg">Velocity Car Zone</strong></div><p className="max-w-xs leading-7 text-slate-400">A modern dealership experience built around exceptional vehicles and straightforward guidance.</p></div>
        <div><h3 className="mb-5 font-bold text-white">Quick links</h3><div className="grid gap-3">{navLinks.map((link) => <Link className="text-sm transition hover:text-amber-400" key={link.to} to={link.to}>{link.label}</Link>)}</div></div>
        <div><h3 className="mb-5 font-bold text-white">Contact</h3><div className="grid gap-4 text-sm"><p className="flex gap-3"><MapPin size={18} className="shrink-0 text-amber-400" />Ajmer Road, Jaipur<br />Rajasthan 302006</p><a className="flex gap-3 hover:text-white" href="tel:+919876543210"><Phone size={18} className="text-amber-400" />+91 98765 43210</a><a className="flex gap-3 hover:text-white" href="mailto:hello@velocitycarzone.demo"><Mail size={18} className="text-amber-400" />hello@velocitycarzone.demo</a></div></div>
        <div><h3 className="mb-5 font-bold text-white">Stay connected</h3><p className="mb-5 text-sm text-slate-400">Follow new arrivals, buying guides, and dealership updates.</p><div className="flex gap-3">{[Facebook, Instagram, Linkedin].map((Icon, i) => <a key={i} href="#social" aria-label="Social media" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 transition hover:bg-accent hover:text-primary"><Icon size={18} /></a>)}</div></div>
      </div>
      <div className="border-t border-white/10"><div className="container-site flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} Velocity Car Zone Demo. All rights reserved.</p><p>Demo website created for presentation purposes only. This is not the official website of Velocity Car Zone.</p></div></div>
    </footer>
  );
}
