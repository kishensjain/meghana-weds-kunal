import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

const getRemaining = (target) => {
  const difference = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    Days: Math.floor(difference / 86400000),
    Hours: Math.floor((difference / 3600000) % 24),
    Minutes: Math.floor((difference / 60000) % 60),
    Seconds: Math.floor((difference / 1000) % 60),
  };
};

export default function Countdown() {
  const [remaining, setRemaining] = useState(() =>
    getRemaining(weddingConfig.weddingDate),
  );
  useEffect(() => {
    const timer = setInterval(
      () => setRemaining(getRemaining(weddingConfig.weddingDate)),
      1000,
    );
    return () => clearInterval(timer);
  }, []);
  const units = useMemo(() => Object.entries(remaining), [remaining]);

  return (
    <section className="countdown-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="countdown-inner"
      >
        <p className="eyebrow">COUNTING DOWN TO FOREVER</p>
        <h2>Our Forever Begins In</h2>
        <div className="countdown-grid">
          {units.map(([label, value]) => (
            <div key={label} className="countdown-unit">
              <motion.span
                key={value}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {String(value).padStart(2, "0")}
              </motion.span>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
