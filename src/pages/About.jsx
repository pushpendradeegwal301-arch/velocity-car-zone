import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  BadgeCheck,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import Button from "../components/Button";
import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";

const stats = [
  { value: "1,500+", label: "Cars Delivered" },
  { value: "1,200+", label: "Happy Customers" },
  { value: "10+", label: "Years in Business" },
  { value: "150-Point", label: "Inspection Process" },
];

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "Verified Inventory",
    text: "Each listed car is checked for history, documentation, and overall condition before it reaches the showroom floor.",
  },
  {
    icon: Wrench,
    title: "Quality Preparation",
    text: "Our team focuses on mechanical confidence, presentation, and practical readiness for the next owner.",
  },
  {
    icon: HeartHandshake,
    title: "Clear Conversations",
    text: "We explain tradeoffs plainly so buyers can compare options without pressure or confusing jargon.",
  },
  {
    icon: ShieldCheck,
    title: "After-Sale Confidence",
    text: "From finance support to transfer coordination, we stay engaged beyond the initial purchase moment.",
  },
];

const team = [
  {
    name: "Arjun Mehra",
    role: "Founder and Dealer Principal",
    text: "Arjun built Velocity Car Zone around the idea that trust should be the core product in every dealership interaction.",
  },
  {
    name: "Ritika Sharma",
    role: "Customer Experience Lead",
    text: "Ritika helps buyers compare vehicles, coordinates paperwork, and keeps the showroom experience warm and organized.",
  },
  {
    name: "Kabir Sethi",
    role: "Inventory and Inspection Manager",
    text: "Kabir oversees sourcing, verification, and the quality checks that shape the standard of every listed vehicle.",
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Velocity Car Zone Demo</title>
        <meta name="description" content="Learn about Velocity Car Zone Demo, our mission, vision, and the team dedicated to providing trusted used cars in Jaipur." />
        <meta property="og:title" content="About Us | Velocity Car Zone Demo" />
        <meta property="og:description" content="Learn about Velocity Car Zone Demo, our mission, vision, and the team dedicated to providing trusted used cars in Jaipur." />
        <meta property="og:type" content="website" />
      </Helmet>
      <PageBanner
        eyebrow="About Velocity Car Zone"
        title="A dealership built on confidence, clarity, and long-term trust"
        description="We help people buy used cars with better information, better support, and a much more human experience."
      />

      <section className="section-pad bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-white sm:p-12">
            <div className="absolute -right-16 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
            <p className="relative text-sm font-black uppercase tracking-[0.2em] text-amber-300">Our story</p>
            <h2 className="relative mt-6 text-4xl font-black leading-tight text-white sm:text-5xl">
              Started in Jaipur, shaped by repeat trust.
            </h2>
            <p className="relative mt-6 max-w-xl leading-8 text-slate-300">
              Velocity Car Zone began with a simple frustration: too many used-car buyers had to choose between variety and peace of mind.
              We built our showroom to be the place where verified inventory, practical guidance, and respectful service live together.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <SectionTitle
              align="left"
              eyebrow="What drives us"
              title="We want every customer to feel informed before they feel sold to."
              description="That belief shapes how we source vehicles, explain tradeoffs, support financing, and manage the delivery journey."
            />
            <p className="mt-6 leading-8 text-slate-600">
              Over the years, referrals and returning buyers have become the clearest proof that thoughtful service compounds.
              We care about reputation because in this business, it is earned one transparent conversation at a time.
            </p>
            <Button to="/contact" className="mt-8 self-start">Talk to our team</Button>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-700">
              <Target size={26} />
            </span>
            <h3 className="mt-6 text-2xl font-black">Our Mission</h3>
            <p className="mt-3 leading-8 text-slate-600">
              To make used-car buying more trustworthy by combining quality inventory, honest advice, and well-supported ownership transitions.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="card p-8"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-accent">
              <Eye size={26} />
            </span>
            <h3 className="mt-6 text-2xl font-black">Our Vision</h3>
            <p className="mt-3 leading-8 text-slate-600">
              To become the most trusted independent pre-owned car destination in Jaipur by making every interaction feel credible, calm, and customer-first.
            </p>
          </motion.article>
        </div>
      </section>

      <section className="bg-primary py-16 text-white sm:py-20">
        <div className="container-site grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="text-center"
            >
              <p className="text-4xl font-black text-white">{item.value}</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionTitle
            eyebrow="Why customers trust us"
            title="Trust is built through the details"
            description="The strongest dealerships are not just known for selection. They are known for how carefully they handle uncertainty."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -6 }}
                className="card p-6"
              >
                <Icon className="text-amber-500" size={30} />
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <SectionTitle
            eyebrow="Meet the team"
            title="People who care about the handover, not just the handshake"
            description="Our team blends dealership experience, inventory judgment, and customer care into one coordinated process."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="card overflow-hidden"
              >
                <div className="h-52 bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.22),_transparent_35%),linear-gradient(135deg,_#0f172a,_#1e293b)]" />
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-100 text-amber-700">
                      <Users size={20} />
                    </span>
                    <div>
                      <p className="font-black text-primary">{member.name}</p>
                      <p className="text-sm text-slate-500">{member.role}</p>
                    </div>
                  </div>
                  <p className="leading-7 text-slate-600">{member.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
