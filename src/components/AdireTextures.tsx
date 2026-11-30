import React from 'react';

export const AdireBackgroundCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Primary Midnight Indigo to Royal Adire Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(36, 19, 92, 0.55) 0%, rgba(20, 11, 54, 0.78) 42%, #090518 85%)',
        }}
      />

      {/* Ambient Luxury Glow Orbs */}
      <div
        className="absolute -top-32 right-[12%] w-[520px] h-[520px] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #9333EA 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[28%] -left-24 w-[460px] h-[460px] rounded-full opacity-15 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[10%] right-[18%] w-[500px] h-[500px] rounded-full opacity-15 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #E5B869 0%, transparent 70%)' }}
      />

      {/* Traditional Nigerian Adire Eleko Geometric Pattern Tile */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.048]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="adire-eleko-pattern"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer Grid Frame */}
            <rect
              x="2"
              y="2"
              width="156"
              height="156"
              fill="none"
              stroke="#E5B869"
              strokeWidth="0.75"
            />
            <line x1="80" y1="0" x2="80" y2="160" stroke="#E5B869" strokeWidth="0.6" />
            <line x1="0" y1="80" x2="160" y2="80" stroke="#E5B869" strokeWidth="0.6" />

            {/* Quadrant 1: Olokun Concentric Diamonds & Cowrie Motifs */}
            <polygon
              points="40,10 70,40 40,70 10,40"
              fill="none"
              stroke="#E5B869"
              strokeWidth="0.9"
            />
            <polygon
              points="40,22 58,40 40,58 22,40"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="0.7"
            />
            <circle cx="40" cy="40" r="5" fill="none" stroke="#E5B869" strokeWidth="0.9" />
            <circle cx="14" cy="14" r="2.5" fill="#E5B869" />
            <circle cx="66" cy="14" r="2.5" fill="#E5B869" />
            <circle cx="14" cy="66" r="2.5" fill="#E5B869" />
            <circle cx="66" cy="66" r="2.5" fill="#E5B869" />

            {/* Quadrant 2: Ibadandun Cassava-Resist Diagonal Hatching */}
            <path
              d="M90,15 L150,15 M90,28 L150,28 M90,41 L150,41 M90,54 L150,54 M90,67 L150,67"
              stroke="#E5B869"
              strokeWidth="0.65"
              strokeDasharray="6 4"
            />
            <path
              d="M95,12 L145,68 M145,12 L95,68"
              stroke="#A3E635"
              strokeWidth="0.6"
            />

            {/* Quadrant 3: Sunbebe Woven Chevron Zigzag */}
            <polyline
              points="10,98 25,88 40,98 55,88 70,98"
              fill="none"
              stroke="#E5B869"
              strokeWidth="0.85"
            />
            <polyline
              points="10,118 25,108 40,118 55,108 70,118"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="0.85"
            />
            <polyline
              points="10,138 25,128 40,138 55,128 70,138"
              fill="none"
              stroke="#E5B869"
              strokeWidth="0.85"
            />

            {/* Quadrant 4: Royal Star / Talking Drum Hourglass Motif */}
            <polygon
              points="96,94 144,94 120,120 144,146 96,146 120,120"
              fill="none"
              stroke="#E5B869"
              strokeWidth="0.85"
            />
            <circle cx="120" cy="120" r="18" fill="none" stroke="#E5B869" strokeWidth="0.55" strokeDasharray="3 3" />
          </pattern>

          {/* Subtle Woven Aso-Oke Linen Grain Filter */}
          <filter id="aso-oke-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <rect width="100%" height="100%" fill="url(#adire-eleko-pattern)" />
      </svg>

      {/* Tactile Woven Fabric Grain Layer */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.028] mix-blend-overlay">
        <rect width="100%" height="100%" filter="url(#aso-oke-grain)" />
      </svg>
    </div>
  );
};

export const MonogramEmblem: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="SHOBOWALE Oluwakemi Monogram"
  >
    <defs>
      <linearGradient id="gold-emblem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF1DC" />
        <stop offset="48%" stopColor="#F2B94B" />
        <stop offset="100%" stopColor="#FF6B1A" />
      </linearGradient>
    </defs>
    {/* Outer Gele Crown Halo */}
    <path
      d="M6 27C6 14.8497 14.0589 6 24 6C33.9411 6 42 14.8497 42 27"
      stroke="url(#gold-emblem-grad)"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M10 26C10 16.6112 16.268 10 24 10C31.732 10 38 16.6112 38 26"
      stroke="#FF6B1A"
      strokeOpacity="0.72"
      strokeWidth="1"
      strokeDasharray="2 2"
    />
    {/* Central Diamond Shield */}
    <polygon
      points="24,12 36,26 24,42 12,26"
      fill="rgba(26, 11, 46, 0.94)"
      stroke="url(#gold-emblem-grad)"
      strokeWidth="1.5"
    />
    {/* Interlocking Double 'A' Monogram */}
    <path
      d="M18.5 32L24 17.5L29.5 32M20.2 27.5H27.8"
      stroke="#FAF6F2"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="14" r="1.6" fill="#FF6B1A" />
    <circle cx="24" cy="36.5" r="1.5" fill="#F2B94B" />
  </svg>
);

export const AfricanTextileStrip: React.FC = () => (
  <div className="group relative flex flex-col items-center rounded-2xl p-2 glass-badge-illuminated border border-[#FF6B1A]/30 shadow-2xl overflow-hidden transition-transform duration-500 hover:scale-105">
    <div className="w-14 sm:w-16 h-40 sm:h-48 rounded-xl overflow-hidden relative border border-white/15">
      <svg
        viewBox="0 0 80 240"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0" y="0" width="80" height="60" fill="#1C0B33" />
        <polygon points="40,4 74,30 40,56 6,30" fill="#FF6B1A" />
        <polygon points="40,14 60,30 40,46 20,30" fill="#120720" />
        <circle cx="40" cy="30" r="6" fill="#F2B94B" />
        <rect x="0" y="58" width="80" height="6" fill="#F2B94B" />
        <rect x="0" y="64" width="80" height="58" fill="#4C1D95" />
        <polyline points="0,82 20,68 40,82 60,68 80,82" fill="none" stroke="#FF6B1A" strokeWidth="5" />
        <polyline points="0,102 20,88 40,102 60,88 80,102" fill="none" stroke="#FAF6F2" strokeWidth="4" />
        <polyline points="0,118 20,104 40,118 60,104 80,118" fill="none" stroke="#F2B94B" strokeWidth="4" />
        <rect x="0" y="122" width="40" height="56" fill="#FF6B1A" />
        <rect x="40" y="122" width="40" height="56" fill="#3B1670" />
        <circle cx="20" cy="150" r="11" fill="#120720" />
        <circle cx="20" cy="150" r="5" fill="#F2B94B" />
        <polygon points="60,132 74,150 60,168 46,150" fill="#FAF6F2" />
        <rect x="0" y="178" width="80" height="62" fill="#120720" />
        <polygon points="12,184 68,184 40,210 68,236 12,236 40,210" fill="#FF6B1A" opacity="0.9" />
        <line x1="0" y1="210" x2="80" y2="210" stroke="#F2B94B" strokeWidth="3" />
        <circle cx="40" cy="210" r="5" fill="#FAF6F2" />
      </svg>
    </div>
  </div>
);

export const AdireWatermark: React.FC<{ variant: 'drum' | 'oriki' | 'bridge' }> = ({
  variant,
}) => {
  if (variant === 'drum') {
    return (
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="w-64 h-64 opacity-[0.08] pointer-events-none select-none"
      >
        <polygon
          points="55,30 185,30 120,120 185,210 55,210 120,120"
          stroke="#F2B94B"
          strokeWidth="2"
        />
        <circle cx="120" cy="120" r="88" stroke="#FF6B1A" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="120" cy="120" r="14" stroke="#FF6B1A" strokeWidth="2" />
      </svg>
    );
  }

  if (variant === 'oriki') {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="w-52 h-52 opacity-[0.09] pointer-events-none select-none"
      >
        <circle cx="110" cy="110" r="85" stroke="#FF6B1A" strokeWidth="1.5" />
        <circle cx="110" cy="110" r="60" stroke="#F2B94B" strokeWidth="1.5" strokeDasharray="5 5" />
        <polygon points="110,20 190,110 110,200 30,110" stroke="#F2B94B" strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className="w-52 h-52 opacity-[0.09] pointer-events-none select-none"
    >
      <circle cx="85" cy="110" r="58" stroke="#FF6B1A" strokeWidth="2" />
      <circle cx="135" cy="110" r="58" stroke="#F2B94B" strokeWidth="2" />
      <polygon points="110,45 155,110 110,175 65,110" stroke="#FF6B1A" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="10" fill="#F2B94B" />
    </svg>
  );
};

/**
 * Blended Traditional Nigerian Yoruba Aso-Oke Weaving SVG Layer
 * Harmonized with the Deep Royal Purple & Bright Orange palette behind the Hero subject.
 * Features authentic narrow-strip loom columns (Awe), silk warp stripes,
 * Eleya openwork lattice eyelets, chevron weft inlays, and Oni-Ona stepped diamond brocade.
 */
export const AsoOkeHeroWeaveLayer: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <defs>
      {/* Authentic Yoruba Narrow-Strip Aso-Oke Loom Tile (120px strip width x 180px repeat) */}
      <pattern
        id="aso-oke-royal-purple-weave"
        width="120"
        height="180"
        patternUnits="userSpaceOnUse"
      >
        {/* Strip Seam Stitch Lines (Narrow-Strip Hand-Loomed Awe Joins) */}
        <line
          x1="0.5"
          y1="0"
          x2="0.5"
          y2="180"
          stroke="#C4A6EB"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="60"
          y1="0"
          x2="60"
          y2="180"
          stroke="#7E59B5"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />

        {/* Continuous Vertical Silk Warp Pinstripes */}
        <line x1="10" y1="0" x2="10" y2="180" stroke="#9D7CC9" strokeOpacity="0.22" strokeWidth="0.8" />
        <line x1="15" y1="0" x2="15" y2="180" stroke="#FF6B1A" strokeOpacity="0.24" strokeWidth="0.65" />
        <line x1="45" y1="0" x2="45" y2="180" stroke="#F2B94B" strokeOpacity="0.2" strokeWidth="0.6" />
        <line x1="50" y1="0" x2="50" y2="180" stroke="#9D7CC9" strokeOpacity="0.22" strokeWidth="0.8" />
        <line x1="70" y1="0" x2="70" y2="180" stroke="#9D7CC9" strokeOpacity="0.2" strokeWidth="0.8" />
        <line x1="110" y1="0" x2="110" y2="180" stroke="#FF6B1A" strokeOpacity="0.2" strokeWidth="0.7" />

        {/* Fine Horizontal Loom Weft Ribbing */}
        <path
          d="M0 12H120 M0 24H120 M0 36H120 M0 48H120 M0 72H120 M0 84H120 M0 96H120 M0 108H120 M0 132H120 M0 144H120 M0 156H120 M0 168H120"
          stroke="#B594DE"
          strokeOpacity="0.11"
          strokeWidth="0.65"
        />

        {/* Band 1 (Left Strip): Oni-Ona Stepped Diamond Brocade Medallion */}
        <polygon
          points="30,14 48,40 30,66 12,40"
          fill="#4C1D95"
          fillOpacity="0.28"
          stroke="#FF853D"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <polygon
          points="30,24 41,40 30,56 19,40"
          fill="none"
          stroke="#F2B94B"
          strokeOpacity="0.4"
          strokeWidth="0.9"
        />
        <rect
          x="27.5"
          y="37.5"
          width="5"
          height="5"
          transform="rotate(45 30 40)"
          fill="#FF6B1A"
          fillOpacity="0.55"
        />

        {/* Band 2 (Left Strip): Traditional Yoruba Woven Chevron Weft Bars */}
        <polyline
          points="6,96 18,86 30,96 42,86 54,96"
          stroke="#D4B8F2"
          strokeOpacity="0.38"
          strokeWidth="1.2"
          strokeLinecap="square"
        />
        <polyline
          points="6,106 18,96 30,106 42,96 54,106"
          stroke="#FF6B1A"
          strokeOpacity="0.36"
          strokeWidth="0.95"
          strokeLinecap="square"
        />

        {/* Band 3 (Left Strip): Eleya Openwork Perforated Loom Vents */}
        <rect x="14" y="132" width="6" height="14" stroke="#B794E6" strokeOpacity="0.35" strokeWidth="0.9" />
        <rect x="27" y="132" width="6" height="14" stroke="#FF6B1A" strokeOpacity="0.42" strokeWidth="0.9" />
        <rect x="40" y="132" width="6" height="14" stroke="#B794E6" strokeOpacity="0.35" strokeWidth="0.9" />
        <line x1="8" y1="125" x2="52" y2="125" stroke="#9B77CE" strokeOpacity="0.3" strokeWidth="0.8" />
        <line x1="8" y1="153" x2="52" y2="153" stroke="#9B77CE" strokeOpacity="0.3" strokeWidth="0.8" />

        {/* Alternating Offset Strip (Right Strip): Staggered Brocade + Eleya Rhythm */}
        <rect x="74" y="28" width="6" height="14" stroke="#B794E6" strokeOpacity="0.32" strokeWidth="0.9" />
        <rect x="87" y="28" width="6" height="14" stroke="#F2B94B" strokeOpacity="0.4" strokeWidth="0.9" />
        <rect x="100" y="28" width="6" height="14" stroke="#B794E6" strokeOpacity="0.32" strokeWidth="0.9" />

        <polygon
          points="90,82 108,108 90,134 72,108"
          fill="#3B136B"
          fillOpacity="0.3"
          stroke="#F2B94B"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <polygon
          points="90,92 101,108 90,124 79,108"
          fill="none"
          stroke="#FF6B1A"
          strokeOpacity="0.4"
          strokeWidth="0.85"
        />
        <circle cx="90" cy="108" r="2.6" fill="#FF6B1A" fillOpacity="0.52" />

        <polyline
          points="66,162 78,152 90,162 102,152 114,162"
          stroke="#D4B8F2"
          strokeOpacity="0.35"
          strokeWidth="1.15"
          strokeLinecap="square"
        />
      </pattern>

      {/* Secondary High-Relief Loom Brocade Medallion Strip Focused Behind the Subject */}
      <pattern
        id="aso-oke-focal-brocade"
        width="64"
        height="64"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M32 4 L60 32 L32 60 L4 32 Z"
          stroke="#FF6B1A"
          strokeOpacity="0.42"
          strokeWidth="0.85"
        />
        <path
          d="M32 14 L50 32 L32 50 L14 32 Z"
          stroke="#F2B94B"
          strokeOpacity="0.34"
          strokeWidth="0.7"
          strokeDasharray="2 2"
        />
        <line x1="0" y1="32" x2="64" y2="32" stroke="#A682D8" strokeOpacity="0.22" strokeWidth="0.6" />
        <line x1="32" y1="0" x2="32" y2="64" stroke="#A682D8" strokeOpacity="0.22" strokeWidth="0.6" />
      </pattern>

      {/* Smooth Radial Feathered Mask Centered Behind the Subject Silhouette */}
      <radialGradient id="aso-oke-hero-fade" cx="50%" cy="56%" r="48%" fx="50%" fy="52%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
        <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.78" />
        <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>

      {/* Tighter Tapestry Aura Mask Directly Behind Subject Shoulders & Crown */}
      <radialGradient id="aso-oke-subject-aura" cx="50%" cy="58%" r="32%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>

      {/* Deep Royal Violet + Subtle Warm Amber Backlit Halo Tint */}
      <radialGradient id="aso-oke-royal-glow" cx="50%" cy="56%" r="36%">
        <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.34" />
        <stop offset="52%" stopColor="#3B1266" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#120720" stopOpacity="0" />
      </radialGradient>

      <mask id="aso-oke-stage-mask">
        <rect width="1440" height="900" fill="url(#aso-oke-hero-fade)" />
      </mask>

      <mask id="aso-oke-focal-mask">
        <rect width="1440" height="900" fill="url(#aso-oke-subject-aura)" />
      </mask>
    </defs>

    {/* Royal Purple Backlight Grounding the Subject Silhouette */}
    <rect width="1440" height="900" fill="url(#aso-oke-royal-glow)" />

    {/* Layer 1: Full-Stage Feathered Narrow-Strip Aso-Oke Loom Weave */}
    <rect
      width="1440"
      height="900"
      fill="url(#aso-oke-royal-purple-weave)"
      mask="url(#aso-oke-stage-mask)"
    />

    {/* Layer 2: Sculptural Center Brocade Columns Rising Behind Subject Image */}
    <g mask="url(#aso-oke-focal-mask)">
      <rect
        x="420"
        y="90"
        width="600"
        height="810"
        fill="url(#aso-oke-focal-brocade)"
        opacity="0.52"
      />
      <line x1="510" y1="120" x2="510" y2="880" stroke="#FF6B1A" strokeOpacity="0.32" strokeWidth="1" />
      <line x1="516" y1="120" x2="516" y2="880" stroke="#F2B94B" strokeOpacity="0.2" strokeWidth="0.6" strokeDasharray="4 4" />
      <line x1="930" y1="120" x2="930" y2="880" stroke="#FF6B1A" strokeOpacity="0.32" strokeWidth="1" />
      <line x1="924" y1="120" x2="924" y2="880" stroke="#F2B94B" strokeOpacity="0.2" strokeWidth="0.6" strokeDasharray="4 4" />
    </g>
  </svg>
);

