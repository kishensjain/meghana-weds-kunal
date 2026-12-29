import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "The Beginning",
    subtitle: "School Days",
    copy: "Two children travelling in the same school auto for seven years, unaware of what the future had planned for them.",
  },
  {
    number: "02",
    title: "The Unexpected Reunion",
    subtitle: "16 Years Later",
    copy: "After sixteen years, destiny brought them together again. Some journeys are simply too special to end.",
  },
  {
    number: "03",
    title: "The Forever Chapter",
    subtitle: "Now",
    copy: "From sharing the same school auto to sharing a lifetime together, their journey has finally led to forever.",
  },
];

export default function LoveStory() {
  return (
    <section id="our-story" className="section story-section">
      <div className="section-heading">
        <p className="eyebrow">A LOVE STORY WRITTEN IN THE STARS</p>
        <h2>Every Journey Has a Beginning</h2>
        <p>And some beginnings are simply meant to become forever.</p>
      </div>
      <div className="story-layout">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="auto-illustration"
        >
          <div className="auto-glow" />
          <svg
            viewBox="0 0 520 330"
            role="img"
            aria-label="Illustration of an Indian auto-rickshaw"
          >
            <g
              fill="none"
              stroke="#7a2638"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M110 235c10-55 40-95 82-112h142c45 20 70 60 78 112"
                fill="#d0aa68"
              />
              <path d="M192 123l32-67h102l28 67" fill="#f5eadb" />
              <path d="M224 56h102M246 56l-28 67M326 56l28 67" />
              <path d="M112 235h298l-18 39H130z" fill="#7a2638" />
              <circle cx="174" cy="274" r="42" fill="#f5eadb" />
              <circle cx="174" cy="274" r="19" fill="#7a2638" />
              <circle cx="363" cy="274" r="42" fill="#f5eadb" />
              <circle cx="363" cy="274" r="19" fill="#7a2638" />
              <path d="M110 235l-38-22M412 235l40-22M154 180h180M335 180l-25-57" />
              <path d="M72 213h40M452 213h34" />
              <path d="M205 140v95M266 140v95M327 140v95" />
            </g>
            <g fill="#d0aa68">
              <circle cx="118" cy="217" r="8" />
              <circle cx="416" cy="217" r="8" />
            </g>
          </svg>
          <p>Seven years. One little auto. A shared beginning.</p>
        </motion.div>
        <div className="timeline">
          {chapters.map((chapter, index) => (
            <motion.article
              key={chapter.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.12 }}
              className="timeline-item"
            >
              <div className="timeline-marker">
                <Heart size={13} fill="currentColor" />
              </div>
              <p className="chapter-number">{chapter.number}</p>
              <h3>{chapter.title}</h3>
              <p className="chapter-subtitle">{chapter.subtitle}</p>
              <p>{chapter.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
