import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { Button } from "./ui/Button";

export default function Hero() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 900], [0, 180]);

  return (
    <section id="home" className="hero-section">
      <motion.div
        className="hero-image"
        style={{
          backgroundImage: `url(${weddingConfig.heroImage})`,
          y: backgroundY,
        }}
      />
      <div className="hero-overlay" />
      <div className="petal petal-one" />
      <div className="petal petal-two" />
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.25 }}
        className="hero-content"
      >
        <p className="eyebrow text-gold">THE WEDDING OF</p>
        <h1 className="hero-title">{weddingConfig.couple}</h1>
        <p className="hero-tagline">{weddingConfig.tagline}</p>
        <div className="hero-divider">
          <span />
          <i>∞</i>
          <span />
        </div>
        <p className="hero-story">
          Two little passengers.
          <br />
          Seven years in the same auto.
          <br />
          Sixteen years later, a lifetime together.
        </p>
        <p className="mt-5 text-xs tracking-[0.32em] text-white/85">
          {weddingConfig.weddingDateLabel}
        </p>
        <Button asChild variant="gold" className="mt-8">
          <a href="#our-story">
            Explore Our Story <ArrowDown size={16} />
          </a>
        </Button>
      </motion.div>
      <a
        href="#our-story"
        className="scroll-cue"
        aria-label="Scroll to our story"
      >
        <span />
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
