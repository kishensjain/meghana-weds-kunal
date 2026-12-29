import { motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { Button } from "./ui/Button";

export default function RSVP() {
  const configured = !weddingConfig.googleFormUrl.includes("[");
  return (
    <section id="rsvp" className="section rsvp-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rsvp-content"
      >
        <Heart size={28} fill="currentColor" />
        <p className="eyebrow">PLEASE JOIN OUR CELEBRATION</p>
        <h2>We Would Love to Celebrate With You!</h2>
        <p>
          Your presence would make our special day even more memorable. Please
          let us know if you can join us.
        </p>
        {configured ? (
          <Button asChild className="mt-8">
            <a
              href={weddingConfig.googleFormUrl}
              target="_blank"
              rel="noreferrer"
            >
              Confirm Your Presence <ArrowUpRight size={17} />
            </a>
          </Button>
        ) : (
          <Button className="mt-8" disabled>
            Confirm Your Presence <ArrowUpRight size={17} />
          </Button>
        )}
        <p className="rsvp-note">
          {configured
            ? "The RSVP form collects all guest details securely."
            : "RSVP form link will be available soon."}
        </p>
      </motion.div>
    </section>
  );
}
