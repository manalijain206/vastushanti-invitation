import React from 'react';
import { motion } from 'framer-motion';
import {
  AuspiciousLotusIcon,
  FloralCorner,
  MandalaWatermark,
  OrnamentalDivider
} from './FloralDecorations';

export default function InvitationCard({ config }) {
  const { spiritual, invitation } = config;

  return (
    <motion.section
      id="invitation"
      className="section-wrapper"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="invitation-heading"
    >
      <div className="invite-card">
        <div className="invite-card__inner-frame" aria-hidden="true" />
        <MandalaWatermark />
        <FloralCorner className="floral-corner--tl" />
        <FloralCorner className="floral-corner--tr" />
        <FloralCorner className="floral-corner--bl" />
        <FloralCorner className="floral-corner--br" />

        <div className="invite-card__content">
          <div className="kalash-badge" aria-hidden="true">
            <AuspiciousLotusIcon />
          </div>

          <p className="mantra-line">{spiritual.mantra}</p>
          <span className="section-eyebrow">{invitation.badge}</span>

          <h2 id="invitation-heading" className="section-heading section-heading--gold">
            {invitation.title}
          </h2>

          <OrnamentalDivider />

          <div className="invitation-body">
            {invitation.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className={
                  idx === invitation.paragraphs.length - 1
                    ? 'invitation-paragraph invitation-paragraph--highlight'
                    : 'invitation-paragraph'
                }
              >
                {text}
              </p>
            ))}
          </div>

          {invitation.hosts && invitation.hosts.length > 0 && (
            <div className="invitation-hosts">
              <p className="invitation-hosts__label">{invitation.hostsHeading}</p>
              <ul className="invitation-hosts__list">
                {invitation.hosts.map((name, idx) => (
                  <li key={idx} className="invitation-hosts__name">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
