import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Share2 } from 'lucide-react';
import { FloralCorner, MandalaWatermark, OrnamentalDivider } from './FloralDecorations';

export default function ClosingSection({ config, onShare, onScrollTop }) {
  const { family } = config;

  return (
    <motion.section
      id="closing"
      className="section-wrapper"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      aria-label="वारल परिवार निमंत्रण समारोप"
    >
      <div className="invite-card closing-card">
        <div className="invite-card__inner-frame" aria-hidden="true" />
        <MandalaWatermark />
        <FloralCorner className="floral-corner--tl" />
        <FloralCorner className="floral-corner--tr" />
        <FloralCorner className="floral-corner--bl" />
        <FloralCorner className="floral-corner--br" />

        <div className="invite-card__content">
          <p className="closing-message">{family.closingMessage}</p>

          <figure className="home-photo-card">
            <div className="home-photo-frame">
              <img
                src="/assets/swarnsukh_home.jpg"
                alt="स्वर्णसुख — वारल परिवाराचे नवे घर"
                className="home-photo-img"
                loading="lazy"
              />
            </div>
            <figcaption className="home-photo-caption">॥ स्वर्णसुख — आमचे नवे घर ॥</figcaption>
          </figure>

          <OrnamentalDivider />

          <p className="closing-salutation-mr">{family.marathiSalutation}</p>
          <p className="closing-with-love">{family.englishWithLove}</p>
          <h2 className="closing-family-signature">{family.signature}</h2>
          <p className="closing-family-mr">॥ {family.marathiFamilyName} ॥</p>

          <div className="closing-actions">
            <button
              type="button"
              onClick={onShare}
              className="btn-pill btn-pill--beige"
              aria-label={family.shareButtonLabel}
            >
              <Share2 size={16} />
              <span>{family.shareButtonLabel}</span>
            </button>

            <button
              type="button"
              onClick={onScrollTop}
              className="btn-pill btn-pill--sage"
              aria-label={family.backToTopLabel}
            >
              <ArrowUp size={16} />
              <span>{family.backToTopLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
