import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "../data/gallery";

export default function Gallery() {
  const [active, setActive] = useState(null);
  const close = () => setActive(null);
  const move = useCallback((direction) => {
    setActive(
      (current) =>
        (current + direction + galleryImages.length) % galleryImages.length,
    );
  }, []);
  useEffect(() => {
    if (active === null) return;
    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, move]);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="section-heading">
        <p className="eyebrow">OUR MOMENTS, BEAUTIFULLY KEPT</p>
        <h2>Little Pieces of Forever</h2>
        <p>Childhood memories, shared dreams and the magic in between.</p>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <motion.button
            key={image.src}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: (index % 3) * 0.08 }}
            onClick={() => setActive(index)}
            className={`gallery-item ${image.tall ? "gallery-item-tall" : ""}`}
            aria-label={`Open photo: ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span>{image.category}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={close}
          >
            <button
              className="lightbox-close"
              onClick={close}
              aria-label="Close gallery"
            >
              <X />
            </button>
            <button
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              src={galleryImages[active].src}
              alt={galleryImages[active].alt}
              onClick={(event) => event.stopPropagation()}
            />
            <button
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              aria-label="Next photo"
            >
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
