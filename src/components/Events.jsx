import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, ExternalLink } from "lucide-react";
import { events } from "../data/events";

export default function Events() {
  return (
    <section id="events" className="section events-section">
      <div className="section-heading">
        <p className="eyebrow">SAVE THE DATES</p>
        <h2>Celebrations to Remember</h2>
        <p>Five beautiful moments, one unforgettable celebration.</p>
      </div>
      <div className="events-grid">
        {events.map((event, index) => (
          <motion.article
            key={event.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: (index % 2) * 0.1 }}
            className={`event-card ${event.image ? "" : "event-card-decorative"}`}
          >
            {event.image && <img src={event.image} alt="" loading="lazy" />}
            <div className="event-card-overlay" />
            <div className="event-card-content">
              <p className="event-index">0{index + 1}</p>
              <h3>{event.name}</h3>
              <p className="event-description">{event.description}</p>
              <div className="event-meta">
                <span>
                  <CalendarDays size={15} />
                  {event.date}
                </span>
                <span>
                  <Clock3 size={15} />
                  {event.time}
                </span>
                <span>
                  <MapPin size={15} />
                  {event.venue}
                </span>
              </div>
              {event.mapUrl && (
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="event-map"
                >
                  View location <ExternalLink size={13} />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
