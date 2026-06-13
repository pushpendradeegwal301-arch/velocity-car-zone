import { Quote, Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="card relative h-full p-7 transition-shadow hover:shadow-xl hover:shadow-slate-200/70">
      <Quote className="absolute right-6 top-6 text-amber-100" size={44} fill="currentColor" />
      <div className="mb-5 flex gap-1 text-amber-500">
        {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}
      </div>
      <p className="relative leading-7 text-slate-600">"{testimonial.quote}"</p>
      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="font-bold text-primary">{testimonial.name}</p>
        <p className="text-sm text-slate-500">{testimonial.role}</p>
      </div>
    </article>
  );
}
