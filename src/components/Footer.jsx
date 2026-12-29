import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

export default function Footer() {
  return (
    <footer
      className="closing-section"
      style={{
        backgroundImage: `linear-gradient(rgba(55,20,28,.72),rgba(55,20,28,.84)),url(${weddingConfig.closingImage})`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="closing-content"
      >
        <p className="closing-quote">
          “From seven years of shared rides to a lifetime of shared dreams.”
        </p>
        <p className="with-love">With love,</p>
        <h2>{weddingConfig.couple}</h2>
        <p className="closing-end">Can’t wait to celebrate with you!</p>
      </motion.div>
      <p className="footer-credit">MEANT FOR ALWAYS · 2027</p>
    </footer>
  );
}
