import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Clock3, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Button from "../components/Button";
import PageBanner from "../components/PageBanner";
import { cars } from "../data/cars";

const phoneNumber = "+91 98765 43210";
const vehicleOptions = ["Not sure yet", ...cars.slice(0, 15).map((car) => `${car.brand} ${car.name}`)];
const hours = [
  "Monday to Saturday: 9:30 AM to 7:30 PM",
  "Sunday: 11:00 AM to 5:00 PM",
  "Finance Desk: 10:00 AM to 6:30 PM",
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  interestedVehicle: "Not sure yet",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = useMemo(() => {
    const message = encodeURIComponent("Hello Velocity Car Zone, I would like to know more about your available vehicles.");
    return `https://wa.me/919876543210?text=${message}`;
  }, []);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(form.phone.trim())) nextErrors.phone = "Enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim() || form.message.trim().length < 10) nextErrors.message = "Message should be at least 10 characters.";

    return nextErrors;
  };

  const handleChange = (key) => (event) => {
    const value = event.target.value;
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Velocity Car Zone Demo</title>
        <meta name="description" content="Get in touch with Velocity Car Zone Demo in Jaipur. Call, email, or visit our showroom for used car inquiries and test drives." />
        <meta property="og:title" content="Contact Us | Velocity Car Zone Demo" />
        <meta property="og:description" content="Get in touch with Velocity Car Zone Demo in Jaipur. Call, email, or visit our showroom for used car inquiries and test drives." />
        <meta property="og:type" content="website" />
      </Helmet>
      <PageBanner
        eyebrow="Contact Velocity Car Zone"
        title="We are here to help you move from inquiry to keys"
        description="Reach the showroom, send an inquiry, or connect on WhatsApp for quick help with vehicles, finance, and test drives."
      />

      <section className="section-pad bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            {[
              [MapPin, "Visit the showroom", "Ajmer Road, Jaipur, Rajasthan 302006"],
              [Phone, "Call us", phoneNumber],
              [Mail, "Email us", "hello@velocitycarzone.demo"],
            ].map(([Icon, title, text], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="card flex gap-4 p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700">
                  <Icon size={22} />
                </span>
                <div>
                  <p className="font-black text-primary">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </motion.article>
            ))}

            <article className="card overflow-hidden">
              <div className="bg-primary p-6 text-white">
                <div className="flex items-center gap-3">
                  <MessageCircle className="text-accent" />
                  <h2 className="text-xl font-black text-white">WhatsApp Contact</h2>
                </div>
                <p className="mt-3 leading-7 text-slate-300">
                  Send us a quick message for vehicle availability, test-drive scheduling, or finance questions.
                </p>
              </div>
              <div className="p-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-white transition hover:bg-emerald-600"
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
              </div>
            </article>
          </div>

          <form className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8" onSubmit={handleSubmit} noValidate>
            <Field
              label="Name"
              value={form.name}
              onChange={handleChange("name")}
              error={errors.name}
              placeholder="Your full name"
            />
            <Field
              label="Phone"
              value={form.phone}
              onChange={handleChange("phone")}
              error={errors.phone}
              placeholder="+91 98765 43210"
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              error={errors.email}
              placeholder="you@example.com"
            />
            <label>
              <span className="mb-2 block text-sm font-bold text-primary">Interested Vehicle</span>
              <select className="input" value={form.interestedVehicle} onChange={handleChange("interestedVehicle")}>
                {vehicleOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="mb-2 block text-sm font-bold text-primary">Message</span>
              <textarea
                className={`input min-h-36 resize-y ${errors.message ? "border-red-400 focus:border-red-400" : ""}`}
                value={form.message}
                onChange={handleChange("message")}
                placeholder="Tell us what you are looking for, your preferred car, or any finance questions."
              />
              {errors.message ? <p className="mt-2 text-sm font-semibold text-red-600">{errors.message}</p> : null}
            </label>
            <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit">
                Send Inquiry <Send size={17} />
              </Button>
              <a
                href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-primary transition hover:border-amber-500 hover:text-amber-700"
              >
                <Phone size={17} /> Quick Call
              </a>
            </div>
            {submitted ? <p className="sm:col-span-2 text-sm font-bold text-emerald-700">Your inquiry has been recorded for this demo. Our team will follow up soon.</p> : null}
          </form>
        </div>
      </section>

      <section className="container-site pb-20">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Velocity Car Zone showroom map"
              src="https://www.google.com/maps?q=Ajmer%20Road%20Jaipur&z=13&output=embed"
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="space-y-6">
            <article className="card p-6">
              <div className="mb-4 flex items-center gap-3">
                <Clock3 className="text-amber-500" />
                <h2 className="text-2xl font-black">Business Hours</h2>
              </div>
              <div className="space-y-3">
                {hours.map((line) => <p key={line} className="text-sm leading-7 text-slate-600">{line}</p>)}
              </div>
            </article>

            <article className="card p-6">
              <h2 className="text-2xl font-black">Quick Contact</h2>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800"
                >
                  <Phone size={18} /> Call Now
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-white transition hover:bg-emerald-600"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
                <a
                  href="mailto:hello@velocitycarzone.demo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-primary transition hover:border-amber-500 hover:text-amber-700"
                >
                  <Mail size={18} /> Email Us
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, ...props }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-bold text-primary">{label}</span>
      <input
        className={`input ${error ? "border-red-400 focus:border-red-400" : ""}`}
        {...props}
      />
      {error ? <p className="mt-2 text-sm font-semibold text-red-600">{error}</p> : null}
    </label>
  );
}
