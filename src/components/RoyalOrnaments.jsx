import React from 'react';

/**
 * Ornate S&S Couple Monogram rendered in crisp luxury SVG
 */
export function CoupleMonogram({ className = 'w-14 h-14', color = '#641D2B', accent = '#D4AF65' }) {
  return (
    <svg
      viewBox="0 0 120 88"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sharvil and Sayli Monogram S and S"
    >
      <path
        d="M18 44c0-18 14-32 32-32h20c18 0 32 14 32 32s-14 32-32 32H50C32 76 18 62 18 44z"
        stroke={accent}
        strokeWidth="1"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
      />
      <path
        d="M60 6c3 5 6 7 11 7-5 2-8 5-11 9-3-4-6-7-11-9 5 0 8-2 11-7z"
        fill={accent}
      />
      <text
        x="34"
        y="57"
        fontFamily="Cinzel, Cormorant Garamond, serif"
        fontSize="44"
        fontWeight="600"
        fill={color}
        textAnchor="middle"
      >
        S
      </text>
      <text
        x="60"
        y="51"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontSize="24"
        fontWeight="600"
        fill={accent}
        textAnchor="middle"
      >
        &amp;
      </text>
      <text
        x="86"
        y="57"
        fontFamily="Cinzel, Cormorant Garamond, serif"
        fontSize="44"
        fontWeight="600"
        fill={color}
        textAnchor="middle"
      >
        S
      </text>
      <path
        d="M34 68c10 4 18 5 26 2 8 3 16 2 26-2"
        stroke={accent}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Traditional Brass Maharashtrian Samai Lamp with gentle glowing flame
 */
export function BrassSamai({ className = 'w-20 h-44' }) {
  return (
    <svg
      viewBox="0 0 90 190"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8E6822" />
          <stop offset="35%" stopColor="#F2D99B" />
          <stop offset="65%" stopColor="#D4AF65" />
          <stop offset="100%" stopColor="#7C591D" />
        </linearGradient>
        <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6C4" stopOpacity="1" />
          <stop offset="45%" stopColor="#FFB83B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF8800" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Flame Glow */}
      <circle cx="45" cy="36" r="24" fill="url(#flameGlow)" className="animate-diya-glow" />
      <circle cx="24" cy="48" r="14" fill="url(#flameGlow)" className="animate-diya-glow" />
      <circle cx="66" cy="48" r="14" fill="url(#flameGlow)" className="animate-diya-glow" />

      {/* Flames */}
      <path d="M45 20c5 8 7 15 0 21-7-6-5-13 0-21z" fill="#FFCB47" />
      <path d="M45 27c2.4 4 3.4 7.5 0 11-3.4-3.5-2.4-7 0-11z" fill="#FFF9DB" />
      <path d="M24 38c3 5 4 9 0 13-4-4-3-8 0-13z" fill="#FFBF3F" />
      <path d="M66 38c3 5 4 9 0 13-4-4-3-8 0-13z" fill="#FFBF3F" />

      {/* Top kalash finial */}
      <path d="M45 40l4 8h-8l4-8z" fill="url(#brassGrad)" />
      {/* Oil bowl (panati) */}
      <path
        d="M16 53h58c-2 9-12 15-29 15S18 62 16 53z"
        fill="url(#brassGrad)"
        stroke="#7C591D"
        strokeWidth="0.8"
      />
      <ellipse cx="45" cy="53" rx="29" ry="4" fill="#9E7328" />

      {/* Central ornamental stem */}
      <rect x="41.5" y="68" width="7" height="76" rx="2" fill="url(#brassGrad)" />
      <ellipse cx="45" cy="84" rx="10" ry="4" fill="url(#brassGrad)" />
      <circle cx="45" cy="100" r="8" fill="url(#brassGrad)" />
      <ellipse cx="45" cy="116" rx="11" ry="4" fill="url(#brassGrad)" />
      <ellipse cx="45" cy="134" rx="14" ry="5" fill="url(#brassGrad)" />

      {/* Stepped royal base */}
      <path
        d="M27 146h36l7 16H20l7-16z"
        fill="url(#brassGrad)"
        stroke="#7C591D"
        strokeWidth="0.8"
      />
      <rect x="16" y="162" width="58" height="7" rx="3" fill="url(#brassGrad)" />

      {/* Marigold petals at base */}
      <circle cx="20" cy="171" r="6" fill="#E68A1E" />
      <circle cx="30" cy="174" r="5" fill="#F4B433" />
      <circle cx="62" cy="174" r="5" fill="#E68A1E" />
      <circle cx="71" cy="170" r="5.5" fill="#F4B433" />
    </svg>
  );
}

/**
 * Festive Mango Leaf & Marigold Toran Garment Border
 */
export function MarigoldToran({ className = 'w-full h-12' }) {
  const count = 14;
  return (
    <svg
      viewBox="0 0 1120 72"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 10 Q 560 18 1120 10"
        stroke="#B08B42"
        strokeWidth="2.5"
      />
      {Array.from({ length: count }).map((_, i) => {
        const x = i * 80 + 40;
        return (
          <g key={i} transform={`translate(${x}, 10)`}>
            {/* Mango leaf */}
            <path
              d="M0 2 C-14 22, -16 40, 0 58 C16 40, 14 22, 0 2 Z"
              fill={i % 2 === 0 ? '#1F4D34' : '#265E40'}
              stroke="#143323"
              strokeWidth="0.8"
            />
            <path d="M0 6 L0 52" stroke="#D4AF65" strokeOpacity="0.45" strokeWidth="0.9" />
            {/* Marigold rosette */}
            <circle cx="-40" cy="10" r="11" fill="#E37C1E" />
            <circle cx="-40" cy="10" r="7.5" fill="#F5A623" />
            <circle cx="-40" cy="10" r="3.5" fill="#FFD166" />
            {/* Small bell drop */}
            <circle cx="0" cy="60" r="3" fill="#D4AF65" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Gold Ornamental Divider with Lotus Diamond Center
 */
export function GoldDivider({ className = 'w-48 h-6', tone = 'gold' }) {
  const stroke = tone === 'light' ? '#E8CC8C' : '#B08B42';
  const fill = tone === 'light' ? '#F1D899' : '#D4AF65';
  return (
    <svg
      viewBox="0 0 220 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M6 12 H88" stroke={stroke} strokeWidth="1" strokeOpacity="0.7" />
      <path d="M132 12 H214" stroke={stroke} strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="94" cy="12" r="2.2" fill={fill} />
      <circle cx="126" cy="12" r="2.2" fill={fill} />
      <path
        d="M110 3 L119 12 L110 21 L101 12 Z"
        fill={fill}
        fillOpacity="0.22"
        stroke={fill}
        strokeWidth="1.2"
      />
      <circle cx="110" cy="12" r="2.6" fill={fill} />
    </svg>
  );
}

/**
 * Subtle Corner Filigree Ornament
 */
export function CornerFiligree({ className = 'w-16 h-16', color = '#D4AF65', flip = '' }) {
  const transforms = {
    '': '',
    'x': 'scale(-1,1)',
    'y': 'scale(1,-1)',
    'xy': 'scale(-1,-1)',
  };
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: transforms[flip] } : undefined}
      aria-hidden="true"
    >
      <path
        d="M4 76 V20 C4 11 11 4 20 4 H76"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.75"
      />
      <path
        d="M10 62 V24 C10 16 16 10 24 10 H62"
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity="0.5"
      />
      <path
        d="M12 12 C22 12 28 18 28 28 C18 28 12 22 12 12 Z"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="1"
      />
      <circle cx="38" cy="10" r="2" fill={color} />
      <circle cx="10" cy="38" r="2" fill={color} />
    </svg>
  );
}

/**
 * Delicate Antique-Gold Temple Pavilion Line Art (for Ceremony Card background)
 */
export function TempleLineArt({ className = 'w-44 h-52', color = '#D4AF65' }) {
  return (
    <svg
      viewBox="0 0 180 220"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.15"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Flag */}
      <path d="M90 12 V34" />
      <path d="M90 14 L112 20 L90 26" />
      {/* Kalash */}
      <circle cx="90" cy="40" r="5" />
      <path d="M82 48 H98" />
      {/* Dome */}
      <path d="M54 90 C54 64, 70 50, 90 50 C110 50, 126 64, 126 90" />
      <path d="M68 90 C68 68, 78 54, 90 52 C102 54, 112 68, 112 90" />
      <path d="M44 90 H136" />
      <path d="M40 98 H140" />
      {/* Pillars & Arch */}
      <path d="M48 98 V186" />
      <path d="M62 98 V186" />
      <path d="M118 98 V186" />
      <path d="M132 98 V186" />
      {/* Scalloped Peshwai Arch */}
      <path d="M62 140 C66 124, 76 118, 82 122 C85 112, 95 112, 98 122 C104 118, 114 124, 118 140" />
      {/* Side minarets */}
      <path d="M24 124 V186 M36 124 V186 M22 124 H38 L30 108 Z" />
      <path d="M144 124 V186 M156 124 V186 M142 124 H158 L150 108 Z" />
      {/* Base */}
      <path d="M14 186 H166" />
      <path d="M10 198 H170" />
    </svg>
  );
}

/**
 * Sahyadri Maharashtrian Fort Silhouette (for RSVP & Heritage Accents)
 */
export function FortIllustration({ className = 'w-72 h-36', fill = '#641D2B', accent = '#D4AF65' }) {
  return (
    <svg
      viewBox="0 0 360 170"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Distant hills */}
      <path
        d="M0 165 L52 108 L108 130 L176 74 L245 104 L305 68 L360 112 L360 170 L0 170 Z"
        fill={accent}
        fillOpacity="0.16"
      />
      {/* Fort rampart */}
      <path
        d="M78 165 L92 102 L110 102 L110 88 L120 88 L120 96 L132 96 L132 88 L144 88 L144 96 L158 96 L158 80 L174 80 L174 70 L204 70 L204 80 L224 80 L224 96 L246 96 L246 86 L264 86 L264 102 L286 102 L308 165 Z"
        fill={fill}
        fillOpacity="0.22"
        stroke={accent}
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      {/* Gateway arch */}
      <path
        d="M174 165 V132 C174 118, 206 118, 206 132 V165"
        fill="#FFF4DF"
        fillOpacity="0.45"
        stroke={accent}
        strokeWidth="1.2"
      />
      {/* Fluttering Bhagwa Flag */}
      <path d="M189 70 V26" stroke={fill} strokeWidth="2" strokeOpacity="0.7" />
      <path
        d="M189 28 C206 24, 218 33, 232 29 L220 39 L232 48 C218 44, 205 51, 189 45 Z"
        fill="#C9591E"
        fillOpacity="0.82"
      />
      {/* Battlement details */}
      <path d="M116 118 H134 M236 118 H254" stroke={accent} strokeWidth="1" strokeOpacity="0.6" />
    </svg>
  );
}

/**
 * Peacock Paisley Gold Line Flourish (inspired by reference Traditions banner)
 */
export function PeacockFlourish({ className = 'w-56 h-56', color = '#D4AF65' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="150" r="88" strokeOpacity="0.28" strokeDasharray="4 4" />
      <circle cx="150" cy="150" r="68" strokeOpacity="0.38" />
      <circle cx="150" cy="150" r="46" strokeOpacity="0.35" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 150 + Math.cos(angle) * 46;
        const y1 = 150 + Math.sin(angle) * 46;
        const cx = 150 + Math.cos(angle + 0.25) * 90;
        const cy = 150 + Math.sin(angle + 0.25) * 90;
        const x2 = 150 + Math.cos(angle) * 106;
        const y2 = 150 + Math.sin(angle) * 106;
        return (
          <path
            key={i}
            d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
            strokeOpacity="0.45"
          />
        );
      })}
      {/* Graceful peacock eye */}
      <path
        d="M90 124 C78 96, 98 72, 122 86 C140 96, 134 128, 108 140 Z"
        fill={color}
        fillOpacity="0.08"
        strokeOpacity="0.7"
      />
      <circle cx="110" cy="108" r="10" strokeOpacity="0.7" />
      <circle cx="110" cy="108" r="4.5" fill={color} fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Auspicious Brass Kalash with Coconut & Mango Leaves (for RSVP corner accent)
 */
export function RoyalKalash({ className = 'w-24 h-28' }) {
  return (
    <svg
      viewBox="0 0 110 130"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kalashGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1D899" />
          <stop offset="50%" stopColor="#C9963B" />
          <stop offset="100%" stopColor="#7C541A" />
        </linearGradient>
      </defs>
      {/* Mango Leaves */}
      <path d="M55 48 C34 26, 18 22, 14 38 C28 42, 42 48, 55 54 Z" fill="#1E4D33" />
      <path d="M55 48 C76 26, 92 22, 96 38 C82 42, 68 48, 55 54 Z" fill="#266141" />
      <path d="M55 46 C38 18, 28 8, 34 6 C46 16, 52 32, 55 48 Z" fill="#2F724D" />
      <path d="M55 46 C72 18, 82 8, 76 6 C64 16, 58 32, 55 48 Z" fill="#1A422B" />
      {/* Sacred Coconut */}
      <ellipse cx="55" cy="40" rx="14" ry="18" fill="#8B5A2B" stroke="#5A3718" strokeWidth="1" />
      <path d="M55 22 L53 32" stroke="#D4AF65" strokeWidth="1.2" />
      {/* Red/Gold Sacred Thread */}
      <path d="M37 56 Q55 62 73 56" stroke="#8C1D2C" strokeWidth="3.5" />
      {/* Engraved Kalash Pot */}
      <path
        d="M35 55 H75 C73 61 70 64 74 68 C89 79 88 106 67 116 H43 C22 106 21 79 36 68 C40 64 37 61 35 55 Z"
        fill="url(#kalashGrad)"
        stroke="#7C541A"
        strokeWidth="1"
      />
      {/* Auspicious Swastika/Kumkum dot motif */}
      <circle cx="55" cy="91" r="6" fill="#641D2B" />
      <circle cx="55" cy="91" r="2.2" fill="#FFF4DF" />
      {/* Gold base plate */}
      <ellipse cx="55" cy="118" rx="34" ry="6" fill="#B08B42" fillOpacity="0.6" />
    </svg>
  );
}
