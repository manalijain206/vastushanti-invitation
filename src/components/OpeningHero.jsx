import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import TirthankarScene from './TirthankarScene';

export default function OpeningHero({
  config,
  doorPhase,
  onOpenDoor,
  onProceedToInvitation
}) {
  const { spiritual } = config;
  const isOpeningOrLater = doorPhase !== 'closed';
  const isInsideTerrace = doorPhase === 'murti' || doorPhase === 'revealed';
  const isMessageShown = doorPhase === 'revealed';

  return (
    <section id="top" className="hero-section" aria-label="शुभारंभ — श्री मल्लिनाथ दर्शन">
      <div className="archway-viewport">
        {/* थर १: आतील अंगण, फुलांचे आसन, ३डी तीर्थंकर मूर्ती (प्रथम दर्शन) व नंतर मराठी मजकूर */}
        <div className="terrace-reveal-stage">
          <img
            src="/assets/sanctuary_terrace.png"
            alt="फुलांनी सजवलेले शांत अंगण"
            className="terrace-bg-img"
            draggable="false"
          />

          {/* संदर्भ फोटोप्रमाणे वरच्या मोकळ्या आयव्हरी भागात मध्यभागी ओळीनुसार प्रकट होणारा मराठी संदेश */}
          <div
            className="terrace-header-copy"
            style={{ pointerEvents: isMessageShown ? 'auto' : 'none' }}
          >
            <motion.p
              className="terrace-mantra"
              initial={false}
              animate={isMessageShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: isMessageShown ? 0 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {spiritual.mantra}
            </motion.p>

            <motion.p
              className="terrace-family-lead"
              initial={false}
              animate={isMessageShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: isMessageShown ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {spiritual.familyLead}
            </motion.p>

            <motion.h1
              className="terrace-title"
              initial={false}
              animate={isMessageShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: isMessageShown ? 0.42 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {spiritual.openingTitle}
            </motion.h1>

            <motion.div
              className="terrace-tiny-divider"
              aria-hidden="true"
              initial={false}
              animate={isMessageShown ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.4 }}
              transition={{ duration: 0.5, delay: isMessageShown ? 0.62 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              <span />
              <i>✦</i>
              <span />
            </motion.div>

            <motion.p
              className="terrace-invite-line"
              initial={false}
              animate={isMessageShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: isMessageShown ? 0.78 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {spiritual.openingInviteLine}
            </motion.p>
          </div>

          {/* फुलांच्या गोलाकार आसनावर विराजमान ३डी जैन तीर्थंकर मूर्ती */}
          <div className="terrace-murti-slot">
            <div className="hero-aura-glow" aria-hidden="true" />
            <TirthankarScene />
          </div>

          {/* तळाशी आमंत्रण पाहण्यासाठी बटण */}
          {isMessageShown && (
            <motion.div
              className="terrace-bottom-cta"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="btn-enter"
                onClick={onProceedToInvitation}
                aria-label={spiritual.enterButtonLabel}
              >
                <Sparkles size={14} strokeWidth={1.8} />
                <span>{spiritual.enterButtonLabel}</span>
                <ChevronDown size={14} />
              </button>
            </motion.div>
          )}
        </div>

        {/* थर २: बाहेरील कमानीदार प्रवेशद्वार व आतल्या दिशेने उघडणारा सेज-ग्रीन लाकडी दरवाजा */}
        <div
          className={`door-layer-overlay ${
            isInsideTerrace
              ? 'door-layer-overlay--gone'
              : isOpeningOrLater
                ? 'door-layer-overlay--zooming'
                : ''
          }`}
        >
          <div className="archway-frame-box">
            {/* आतल्या दिशेने झुकणारा ३डी सेज-ग्रीन दरवाजा */}
            <div className="door-opening-slot door-perspective">
              <button
                type="button"
                className={`sage-door-btn ${isOpeningOrLater ? 'sage-door-btn--open' : ''}`}
                onClick={onOpenDoor}
                disabled={isOpeningOrLater}
                aria-label={`${spiritual.tapToOpen} — ${spiritual.enterButtonLabel}`}
              >
                <img
                  src="/assets/sage_door.png"
                  alt="सेज ग्रीन कमानीदार प्रवेशद्वार"
                  className="sage-door-img"
                  draggable="false"
                />

                {/* पितळी कडीभोवती चमकणारे वलय व मराठी स्पर्श सूचना */}
                <div
                  className={`door-knocker-overlay ${
                    isOpeningOrLater ? 'door-knocker-overlay--hidden' : ''
                  }`}
                  aria-hidden="true"
                >
                  <span className="door-pulse-ring" />
                  <span className="door-pulse-ring door-pulse-ring--outer" />
                  <span className="door-tap-pill">{spiritual.tapToOpen}</span>
                </div>
              </button>
            </div>

            {/* विस्टेरिया, फुलांची कमान, लटकणारे दिवे, कुंभ व रांगोळी उंबरठा */}
            <img
              src="/assets/doorway_frame.png"
              alt=""
              className="doorway-foreground-frame"
              aria-hidden="true"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
