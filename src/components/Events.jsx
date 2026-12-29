import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, ExternalLink } from "lucide-react";
import { events } from "../data/events";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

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
          <Card
            key={event.name}
            asChild
            className={`event-card rounded-none border-0 ${event.image ? "" : "event-card-decorative"}`}
          >
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (index % 2) * 0.1 }}
            >
              {event.image && <img src={event.image} alt="" loading="lazy" />}
              <div className="event-card-overlay" />
              <CardContent className="event-card-content p-0">
                <p className="event-index">0{index + 1}</p>
                <h3>{event.name}</h3>
                <p className="event-description">{event.description}</p>
                <div className="event-meta">
                  <Badge variant="outline" className="event-meta-item">
                    <CalendarDays size={15} />
                    {event.date}
                  </Badge>
                  <Badge variant="outline" className="event-meta-item">
                    <Clock3 size={15} />
                    {event.time}
                  </Badge>
                  <Badge variant="outline" className="event-meta-item">
                    <MapPin size={15} />
                    {event.venue}
                  </Badge>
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
              </CardContent>
            </motion.article>
          </Card>
        ))}
      </div>
    </section>
  );
}
