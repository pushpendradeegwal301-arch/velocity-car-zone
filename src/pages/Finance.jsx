import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  BadgePercent,
  Banknote,
  Calculator,
  CalendarClock,
  CircleCheckBig,
  FileText,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import { formatPrice } from "../data/cars";

const benefits = [
  {
    icon: Landmark,
    title: "Banking Partners",
    text: "We work with leading lenders to help you compare practical car-loan options in one place.",
  },
  {
    icon: BadgePercent,
    title: "Competitive Rates",
    text: "Clear interest guidance and transparent discussions around tenure, down payment, and EMI comfort.",
  },
  {
    icon: ShieldCheck,
    title: "Documentation Support",
    text: "From KYC to income proofs, our team helps keep the application process organized and fast.",
  },
];

const processSteps = [
  {
    icon: FileText,
    title: "Share your requirements",
    text: "Tell us the vehicle, budget, and preferred monthly EMI range you are targeting.",
  },
  {
    icon: CircleCheckBig,
    title: "Review loan eligibility",
    text: "We help you compare lender options based on profile, tenure, and estimated interest rate.",
  },
  {
    icon: CalendarClock,
    title: "Complete documents",
    text: "Submit the required paperwork and let us coordinate the process with the finance partner.",
  },
  {
    icon: Banknote,
    title: "Drive away confidently",
    text: "Once approved, we help close the deal cleanly so your delivery remains smooth and predictable.",
  },
];

const defaultValues = {
  vehiclePrice: 1475000,
  downPayment: 300000,
  interestRate: 9.5,
  loanTenure: 60,
};

export default function Finance() {
  const [inputs, setInputs] = useState(defaultValues);

  const financeAmount = Math.max(inputs.vehiclePrice - inputs.downPayment, 0);
  const calculation = useMemo(() => {
    const monthlyRate = inputs.interestRate / 12 / 100;
    const months = inputs.loanTenure;

    if (!financeAmount || !months) {
      return { emi: 0, totalInterest: 0, totalAmount: 0 };
    }

    if (!monthlyRate) {
      const zeroRateEmi = financeAmount / months;
      return {
        emi: zeroRateEmi,
        totalInterest: 0,
        totalAmount: financeAmount,
      };
    }

    const emi =
      (financeAmount * monthlyRate * ((1 + monthlyRate) ** months)) /
      (((1 + monthlyRate) ** months) - 1);
    const totalAmount = emi * months;
    const totalInterest = totalAmount - financeAmount;

    return { emi, totalInterest, totalAmount };
  }, [financeAmount, inputs.interestRate, inputs.loanTenure]);

  const updateInput = (key) => (event) => {
    const numericValue = Number(event.target.value);
    setInputs((current) => ({ ...current, [key]: Number.isNaN(numericValue) ? 0 : numericValue }));
  };

  return (
    <>
      <Helmet>
        <title>Finance | Velocity Car Zone Demo</title>
        <meta name="description" content="Calculate your EMI and get transparent financing options for your next used car at Velocity Car Zone Demo in Jaipur." />
        <meta property="og:title" content="Finance | Velocity Car Zone Demo" />
        <meta property="og:description" content="Calculate your EMI and get transparent financing options for your next used car at Velocity Car Zone Demo in Jaipur." />
        <meta property="og:type" content="website" />
      </Helmet>
      <PageBanner
        eyebrow="Finance made clear"
        title="Funding support that keeps your next purchase comfortable"
        description="Estimate your EMI, understand your loan structure, and move forward with guidance designed around clarity rather than pressure."
      />

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionTitle
            eyebrow="Finance benefits"
            title="Why buyers finance with Velocity Car Zone"
            description="We keep financing practical, well-explained, and aligned with what actually works for your budget."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -8 }}
                className="card p-7"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-700">
                  <Icon size={25} />
                </span>
                <h3 className="mt-6 text-2xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              align="left"
              eyebrow="Loan process"
              title="A simple path from inquiry to approval"
              description="Each step is designed to reduce surprises and keep you informed about timelines, paperwork, and repayment comfort."
            />
          </div>
          <div className="space-y-5">
            {processSteps.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                className="card relative p-6 pl-20"
              >
                <span className="absolute left-6 top-6 grid h-11 w-11 place-items-center rounded-2xl bg-primary text-accent">
                  <Icon size={20} />
                </span>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">Step 0{index + 1}</p>
                <h3 className="mt-2 text-xl font-black">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionTitle
              align="left"
              eyebrow="EMI calculator"
              title="Estimate your monthly outflow"
              description="Adjust the numbers to get a fast working estimate for EMI, interest cost, and total repayment."
            />
            <div className="mt-8 rounded-3xl bg-primary p-7 text-white">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-accent">
                  <Calculator size={24} />
                </span>
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-300">Estimated loan amount</p>
                  <p className="mt-1 text-3xl font-black text-white">{formatPrice(financeAmount)}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-300">
                This is a planning tool for demo purposes. Actual lender terms, fees, and approval conditions may differ.
              </p>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="grid gap-6 border-b border-slate-100 p-6 sm:grid-cols-2 sm:p-8">
              <RangeField
                label="Vehicle Price"
                value={inputs.vehiclePrice}
                min={300000}
                max={3000000}
                step={25000}
                display={formatPrice(inputs.vehiclePrice)}
                onChange={updateInput("vehiclePrice")}
              />
              <RangeField
                label="Down Payment"
                value={inputs.downPayment}
                min={0}
                max={inputs.vehiclePrice}
                step={10000}
                display={formatPrice(inputs.downPayment)}
                onChange={updateInput("downPayment")}
              />
              <RangeField
                label="Interest Rate"
                value={inputs.interestRate}
                min={6}
                max={18}
                step={0.1}
                display={`${inputs.interestRate.toFixed(1)}%`}
                onChange={updateInput("interestRate")}
              />
              <RangeField
                label="Loan Tenure"
                value={inputs.loanTenure}
                min={12}
                max={84}
                step={12}
                display={`${inputs.loanTenure} months`}
                onChange={updateInput("loanTenure")}
              />
            </div>

            <div className="grid gap-px bg-slate-200 sm:grid-cols-3">
              <ResultCard label="Estimated EMI" value={formatPrice(Math.round(calculation.emi))} accent />
              <ResultCard label="Total Interest" value={formatPrice(Math.round(calculation.totalInterest))} />
              <ResultCard label="Total Amount Payable" value={formatPrice(Math.round(calculation.totalAmount))} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function RangeField({ label, display, ...props }) {
  return (
    <label>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-primary">{label}</span>
        <span className="text-sm font-black text-amber-700">{display}</span>
      </div>
      <input className="w-full accent-amber-500" type="range" {...props} />
    </label>
  );
}

function ResultCard({ label, value, accent = false }) {
  return (
    <div className={`${accent ? "bg-primary text-white" : "bg-slate-50"} p-6`}>
      <p className={`text-xs font-black uppercase tracking-[0.18em] ${accent ? "text-amber-300" : "text-slate-400"}`}>{label}</p>
      <p className={`mt-3 text-2xl font-black ${accent ? "text-white" : "text-primary"}`}>{value}</p>
    </div>
  );
}
