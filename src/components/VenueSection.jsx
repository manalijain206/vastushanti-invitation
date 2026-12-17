import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { FloralCorner, MandalaWatermark, OrnamentalDivider } from './FloralDecorations';

export default function VenueSection({ config, onNotify }) {
  const { venue } = config;
  const [copied, setCopied] = useState(false);

  const hasVerifiedCoords =
    venue.coordinates &&
    typeof venue.coordinates.lat === 'number' &&
    typeof venue.coordinates.lng === 'number';

  const resolvedMapEmbedUrl = hasVerifiedCoords
    ? `https://maps.google.com/maps?q=${venue.coordinates.lat},${venue.coordinates.lng}&t=h&z=17&ie=UTF8&iwloc=B&output=embed`
    : venue.mapEmbedUrl;

  const resolvedSearchUrl =
    venue.searchUrl ||
    (hasVerifiedCoords
      ? `https://www.google.com/maps/search/?api=1&query=${venue.coordinates.lat},${venue.coordinates.lng}`
      : venue.directionsUrl);

  const resolvedDirectionsUrl = hasVerifiedCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${venue.coordinates.lat},${venue.coordinates.lng}`
    : venue.directionsUrl;

  const handleCopyAddress = async () => {
    const textToCopy = venue.fullAddress;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const temp = document.createElement('textarea');
        temp.value = textToCopy;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      onNotify(venue.copySuccessMessage);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify('पत्ता कॉपी करता आला नाही, कृपया मॅन्युअली निवडा.');
    }
  };

  return (
    <motion.section
      id="venue"
      className="section-wrapper"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="venue-heading"
    >
      <div className="invite-card">
        <div className="invite-card__inner-frame" aria-hidden="true" />
        <MandalaWatermark />
        <FloralCorner className="floral-corner--tl" />
        <FloralCorner className="floral-corner--tr" />
        <FloralCorner className="floral-corner--bl" />
        <FloralCorner className="floral-corner--br" />

        <div className="invite-card__content">
          <div className="venue-pin-badge" aria-hidden="true">
            <MapPin size={22} strokeWidth={1.8} />
          </div>

          <h2 id="venue-heading" className="section-heading">
            <span aria-hidden="true">📍 </span>
            {venue.sectionTitle}
          </h2>

          <OrnamentalDivider />

          <h3 className="venue-name">{venue.name}</h3>
          <p className="venue-address">{venue.fullAddress}</p>

          {/* परस्परसंवादी गुगल मॅप प्रिव्ह्यू */}
          <div className="map-preview-frame">
            <iframe
              title="स्वर्णसुख, परभणी — कार्यक्रम स्थळाचा नकाशा"
              src={resolvedMapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={resolvedSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="map-open-pill"
              aria-label={venue.openMapLabel}
            >
              <ExternalLink size={13} />
              <span>{venue.openMapLabel}</span>
            </a>
          </div>

          <div className="venue-actions">
            <a
              href={resolvedDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--sage"
            >
              <Navigation size={16} />
              <span>{venue.directionsButtonLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="btn-pill btn-pill--beige"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'कॉपी झाले' : venue.copyButtonLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
