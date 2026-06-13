export default function SectionTitle({ eyebrow, title, description, align = "center" }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-600">{eyebrow}</p>}
      <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>}
    </div>
  );
}
