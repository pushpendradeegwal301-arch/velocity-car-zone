import { useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";

export default function ImageGallery({ images, vehicleName }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-3xl bg-slate-200 shadow-sm">
        <motion.img
          key={images[activeIndex]}
          initial={{ opacity: 0.55, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          src={images[activeIndex]}
          alt={`${vehicleName} view ${activeIndex + 1}`}
          className="aspect-[16/10] h-full w-full object-cover"
        />
        <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-slate-950/70 text-white backdrop-blur">
          <Expand size={18} />
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${vehicleName} image ${index + 1}`}
            className={`overflow-hidden rounded-xl border-2 bg-slate-200 transition ${
              activeIndex === index ? "border-amber-500" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <img
              src={image}
              alt=""
              className="aspect-[16/10] h-full w-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
