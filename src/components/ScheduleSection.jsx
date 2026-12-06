import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Home, Sun } from 'lucide-react';
import { FloralCorner, MandalaWatermark, OrnamentalDivider } from './FloralDecorations';

export default function ScheduleSection({ config }) {
  const { event } = config;

  const scheduleRows = [
    {
      icon: Calendar,
      label: 'दिनांक',
      value: event.dateOnly
    },
    {
      icon: Sun,
      label: 'वार',
      value: event.dayOfWeek
    },
    {
      icon: Clock,
      label: 'वेळ',
      value: event.time
    },
    {
      icon: Home,
      label: 'कार्यक्रम',
      value: event.ceremonyName
    }
  ];

  return (
    <motion.section
      id="schedule"
      className="section-wrapper"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="schedule-heading"
    >
      <div className="invite-card">
        <div className="invite-card__inner-frame" aria-hidden="true" />
        <MandalaWatermark />
        <FloralCorner className="floral-corner--tl" />
        <FloralCorner className="floral-corner--tr" />
        <FloralCorner className="floral-corner--bl" />
        <FloralCorner className="floral-corner--br" />

        <div className="invite-card__content">
          <span className="section-eyebrow">{event.sectionEyebrow}</span>
          <h2 id="schedule-heading" className="section-heading section-heading--gold">
            {event.sectionTitle}
          </h2>

          <OrnamentalDivider />

          <div className="schedule-list">
            {scheduleRows.map((row) => {
              const IconComponent = row.icon;
              return (
                <div key={row.label} className="schedule-item">
                  <div className="schedule-item__icon" aria-hidden="true">
                    <IconComponent size={19} strokeWidth={1.75} />
                  </div>
                  <div className="schedule-item__meta">
                    <span className="schedule-item__label">{row.label}</span>
                    <span className="schedule-item__value">{row.value}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {event.subNote && <p className="schedule-note">{event.subNote}</p>}
        </div>
      </div>
    </motion.section>
  );
}
