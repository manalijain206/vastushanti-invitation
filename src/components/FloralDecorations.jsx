import React from 'react';

/**
 * कार्डच्या कोपऱ्यांसाठी नाजूक सेज ग्रीन आणि सुवर्ण वनस्पती-फुलांची सजावट
 */
export function FloralCorner({ className = '' }) {
  return (
    <svg
      className={`floral-corner ${className}`}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 146 C 24 96, 56 46, 134 18"
        stroke="#6B806C"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M22 108 C 44 82, 72 68, 108 56"
        stroke="#7D937E"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M54 64 C 46 38, 54 20, 74 10"
        stroke="#7D937E"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.58"
      />

      <path
        d="M26 122 C 8 110, 6 88, 22 76 C 36 90, 38 108, 26 122 Z"
        fill="#768D77"
        opacity="0.75"
      />
      <path
        d="M42 92 C 20 82, 18 62, 34 50 C 48 62, 50 78, 42 92 Z"
        fill="#89A08A"
        opacity="0.78"
      />
      <path
        d="M62 68 C 44 52, 46 32, 64 24 C 76 38, 76 54, 62 68 Z"
        fill="#667B67"
        opacity="0.72"
      />
      <path
        d="M90 42 C 78 22, 88 8, 108 10 C 114 26, 106 38, 90 42 Z"
        fill="#889E89"
        opacity="0.76"
      />
      <path
        d="M116 28 C 116 12, 132 4, 148 12 C 144 26, 130 32, 116 28 Z"
        fill="#6F8570"
        opacity="0.72"
      />
      <path
        d="M44 108 C 62 96, 80 100, 90 112 C 74 122, 56 120, 44 108 Z"
        fill="#8FA590"
        opacity="0.68"
      />
      <path
        d="M72 78 C 90 68, 108 74, 116 86 C 100 96, 82 92, 72 78 Z"
        fill="#748A75"
        opacity="0.7"
      />
      <path
        d="M16 142 C 4 138, 2 124, 14 116 C 22 124, 22 134, 16 142 Z"
        fill="#96AB97"
        opacity="0.65"
      />

      <circle cx="96" cy="58" r="3" fill="#C9A255" opacity="0.82" />
      <circle cx="122" cy="40" r="2.5" fill="#D8B671" opacity="0.78" />
      <circle cx="38" cy="126" r="2.6" fill="#C9A255" opacity="0.75" />
      <circle cx="72" cy="18" r="2.2" fill="#D8B671" opacity="0.72" />

      <g transform="translate(52, 48)">
        <circle cx="0" cy="-8" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="8" cy="-2" r="6" fill="#FAF3E4" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="5" cy="7" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="-5" cy="7" r="6" fill="#FAF3E4" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="-8" cy="-2" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="4.2" fill="#CFA654" />
        <circle cx="0" cy="0" r="2" fill="#F4DFB0" />
      </g>

      <g transform="translate(26, 86) scale(0.76)">
        <circle cx="0" cy="-8" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="8" cy="-2" r="6" fill="#FAF3E4" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="5" cy="7" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="-5" cy="7" r="6" fill="#FAF3E4" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="-8" cy="-2" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="4" fill="#CFA654" />
      </g>

      <g transform="translate(96, 26) scale(0.68)">
        <circle cx="0" cy="-8" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="8" cy="-2" r="6" fill="#FAF3E4" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="5" cy="7" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="-5" cy="7" r="6" fill="#FAF3E4" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="-8" cy="-2" r="6" fill="#FFFDF8" stroke="#D2B06B" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="4" fill="#CFA654" />
      </g>
    </svg>
  );
}

/**
 * व्हिडिओमधील प्रवेशद्वाराप्रमाणे वरून झुलणारी विस्टेरिया व पांढऱ्या फुलांची माळ
 */
export function WisteriaCorner({ className = '' }) {
  return (
    <svg
      className={`wisteria-corner ${className}`}
      viewBox="0 0 210 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* हिरव्या फांद्या व पाने */}
      <path d="M0 10 C 60 8, 120 26, 178 4" stroke="#5A725B" strokeWidth="2.2" opacity="0.75" />
      <path d="M8 22 C 42 46, 60 82, 54 128" stroke="#688069" strokeWidth="1.5" opacity="0.65" />

      <path d="M18 28 C 4 24, 4 6, 20 6 C 30 14, 28 24, 18 28 Z" fill="#6B856C" opacity="0.85" />
      <path d="M48 22 C 38 10, 48 -2, 66 4 C 66 16, 58 24, 48 22 Z" fill="#7D967E" opacity="0.82" />
      <path d="M84 20 C 78 6, 92 -2, 108 6 C 106 18, 96 24, 84 20 Z" fill="#637C64" opacity="0.78" />
      <path d="M122 16 C 122 4, 138 0, 152 8 C 146 18, 134 20, 122 16 Z" fill="#7C967D" opacity="0.76" />
      <path d="M36 52 C 18 46, 18 30, 34 28 C 44 36, 44 46, 36 52 Z" fill="#768E77" opacity="0.82" />

      {/* झुलणारा विस्टेरिया फुलांचा गुच्छ १ */}
      {[
        { cx: 22, cy: 48, r: 7, fill: '#D5C3E6' },
        { cx: 14, cy: 60, r: 6.5, fill: '#E4D8F0' },
        { cx: 28, cy: 64, r: 6.5, fill: '#C8B2DE' },
        { cx: 18, cy: 76, r: 6, fill: '#E9DFF3' },
        { cx: 26, cy: 86, r: 5.5, fill: '#D2BEE4' },
        { cx: 18, cy: 98, r: 5, fill: '#DFD0EE' },
        { cx: 22, cy: 110, r: 4.2, fill: '#C6AFDC' },
        { cx: 20, cy: 121, r: 3.4, fill: '#EFE7F6' }
      ].map((b, i) => (
        <circle key={`w1-${i}`} cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} opacity="0.92" />
      ))}

      {/* झुलणारा विस्टेरिया फुलांचा गुच्छ २ */}
      {[
        { cx: 58, cy: 36, r: 6.5, fill: '#DFD0EE' },
        { cx: 52, cy: 48, r: 6, fill: '#CBB6E0' },
        { cx: 64, cy: 52, r: 6, fill: '#EAE1F4' },
        { cx: 56, cy: 64, r: 5.5, fill: '#D3C0E5' },
        { cx: 62, cy: 76, r: 4.8, fill: '#E2D4F0' },
        { cx: 58, cy: 88, r: 4, fill: '#C8B2DE' },
        { cx: 60, cy: 99, r: 3.2, fill: '#F1EAF8' }
      ].map((b, i) => (
        <circle key={`w2-${i}`} cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} opacity="0.88" />
      ))}

      {/* आयव्हरी कमानीवरील नाजूक पांढरी व सुवर्ण फुले */}
      {[
        { x: 96, y: 26, s: 0.85 },
        { x: 132, y: 22, s: 0.72 },
        { x: 164, y: 16, s: 0.62 }
      ].map((f, idx) => (
        <g key={`fl-${idx}`} transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}>
          <circle cx="0" cy="-7" r="5.5" fill="#FFFDF8" stroke="#D9BC7B" strokeWidth="0.7" />
          <circle cx="7" cy="-2" r="5.5" fill="#FAF2E3" stroke="#D9BC7B" strokeWidth="0.7" />
          <circle cx="4.5" cy="6" r="5.5" fill="#FFFDF8" stroke="#D9BC7B" strokeWidth="0.7" />
          <circle cx="-4.5" cy="6" r="5.5" fill="#FAF2E3" stroke="#D9BC7B" strokeWidth="0.7" />
          <circle cx="-7" cy="-2" r="5.5" fill="#FFFDF8" stroke="#D9BC7B" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="3.6" fill="#D4AA55" />
        </g>
      ))}
    </svg>
  );
}

/**
 * वरून लटकणारे सुंदर पितळी दिवे / घंटिका (Hanging Brass Lamps from video)
 */
export function HangingBrassLamps() {
  return (
    <svg
      className="hanging-lamps"
      viewBox="0 0 110 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* उंच टांगलेला दिवा */}
      <line x1="36" y1="0" x2="36" y2="74" stroke="#B68F43" strokeWidth="1.2" />
      <circle cx="36" cy="77" r="3" fill="#D5AE5D" />
      <path d="M24 90 C28 81, 44 81, 48 90 Z" fill="#C99E49" />
      <path d="M22 90 L50 90 L44 100 L28 100 Z" fill="#A98134" />
      <ellipse cx="36" cy="87" rx="4" ry="5" fill="#FFE8A3" opacity="0.9" />

      {/* खालच्या पातळीवरचा दिवा */}
      <line x1="76" y1="0" x2="76" y2="98" stroke="#B68F43" strokeWidth="1.2" />
      <circle cx="76" cy="101" r="3" fill="#D5AE5D" />
      <path d="M62 116 C66 105, 86 105, 90 116 Z" fill="#C99E49" />
      <path d="M60 116 L92 116 L85 127 L67 127 Z" fill="#A98134" />
      <ellipse cx="76" cy="112" rx="4.5" ry="5.5" fill="#FFE8A3" opacity="0.92" />
    </svg>
  );
}

/**
 * पायथ्याशी कोपऱ्यातील फुलांचा कुंभ (Classical Floral Urn)
 */
export function FloralUrnDecor({ className = '' }) {
  return (
    <svg
      className={`floral-urn ${className}`}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* पाने व फुले */}
      <path d="M60 54 C42 36, 36 16, 48 8 C 60 18, 64 36, 60 54 Z" fill="#6F8870" />
      <path d="M62 56 C76 34, 92 20, 102 26 C 96 42, 80 52, 62 56 Z" fill="#829B83" />
      <path d="M56 58 C34 46, 18 42, 14 52 C 26 62, 42 64, 56 58 Z" fill="#779078" />
      <circle cx="46" cy="34" r="9" fill="#FFFDF8" stroke="#D5B46C" strokeWidth="0.9" />
      <circle cx="46" cy="34" r="3.5" fill="#D4AA55" />
      <circle cx="74" cy="36" r="8.5" fill="#FAF2E2" stroke="#D5B46C" strokeWidth="0.9" />
      <circle cx="74" cy="36" r="3.2" fill="#D4AA55" />
      <circle cx="60" cy="48" r="9.5" fill="#FFFDF8" stroke="#D5B46C" strokeWidth="0.9" />
      <circle cx="60" cy="48" r="3.8" fill="#CFA24B" />
      {/* कुंभ */}
      <path
        d="M36 62 L84 62 C88 76, 80 96, 68 106 L52 106 C40 96, 32 76, 36 62 Z"
        fill="url(#urnGrad)"
        stroke="#C5A362"
        strokeWidth="1.1"
      />
      <rect x="44" y="106" width="32" height="10" rx="2" fill="#DFD1B8" stroke="#C5A362" strokeWidth="0.9" />
      <rect x="38" y="116" width="44" height="14" rx="3" fill="#EFE5D4" stroke="#C5A362" strokeWidth="1" />
      <defs>
        <linearGradient id="urnGrad" x1="36" y1="62" x2="84" y2="106" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#DFD0B7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * सुवर्ण नक्षीदार विभाजक (Golden Ornamental Divider)
 */
export function OrnamentalDivider() {
  return (
    <div className="ornamental-divider" aria-hidden="true">
      <span className="ornamental-divider__line" />
      <span className="ornamental-divider__gem">
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
          <path
            d="M14 1.5 C16.2 4.6, 19.5 6.4, 24 8 C19.5 9.6, 16.2 11.4, 14 14.5 C11.8 11.4, 8.5 9.6, 4 8 C8.5 6.4, 11.8 4.6, 14 1.5 Z"
            fill="currentColor"
            opacity="0.88"
          />
          <circle cx="2" cy="8" r="1.4" fill="currentColor" opacity="0.65" />
          <circle cx="26" cy="8" r="1.4" fill="currentColor" opacity="0.65" />
        </svg>
      </span>
      <span className="ornamental-divider__line" />
    </div>
  );
}

/**
 * सूक्ष्म पारंपारिक कमल-मंडला वॉटरमार्क
 */
export function MandalaWatermark() {
  return (
    <svg
      className="mandala-watermark"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="0.9" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          <path
            d="M100 16 C 110 38, 110 58, 100 76 C 90 58, 90 38, 100 16 Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle cx="100" cy="10" r="2.2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * मंगल कलश व स्वस्तिक-कमल प्रतीक
 */
export function AuspiciousLotusIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 4 C19 10, 21 15, 16 21 C11 15, 13 10, 16 4 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="rgba(198,159,84,0.16)"
      />
      <path
        d="M16 21 C10 18, 6 13, 6 8 C11 10, 14 14, 16 21 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        fill="rgba(198,159,84,0.12)"
      />
      <path
        d="M16 21 C22 18, 26 13, 26 8 C21 10, 18 14, 16 21 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        fill="rgba(198,159,84,0.12)"
      />
      <path d="M8 24 C12 22.5, 20 22.5, 24 24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M11 27 C14 26, 18 26, 21 27" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
