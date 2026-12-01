import React from 'react';

interface TechnicalGarmentPlateProps {
  type: 'cargo' | 'cap' | 'tee' | 'hoodie' | 'jacket';
  sku: string;
  specLabel: string;
  compact?: boolean;
}

export const TechnicalGarmentPlate: React.FC<TechnicalGarmentPlateProps> = ({
  type,
  sku,
  specLabel,
  compact = false,
}) => {
  return (
    <div className="relative w-full h-full bg-[#111111] overflow-hidden flex items-center justify-center select-none">
      {/* Subtle architectural engineering grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${sku}-${compact ? 'c' : 'f'}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F5F5F5" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${sku}-${compact ? 'c' : 'f'})`} />
      </svg>

      {/* Corner calibration hairlines */}
      <div className="absolute top-3 left-3 text-[11px] font-mono tracking-wider text-[#A1A1A1] tabular-nums">
        {sku}
      </div>
      <div className="absolute bottom-3 right-3 text-[11px] font-mono tracking-wider text-[#A1A1A1]">
        {specLabel}
      </div>

      {/* Bespoke flat-drawing SVG blueprint */}
      {type === 'cargo' && (
        <svg
          viewBox="0 0 260 200"
          className="relative z-10 w-[72%] h-[78%] drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Paddock Articulated Cargo Pant technical blueprint"
        >
          {/* Waistband */}
          <path d="M84 22 H176 L180 38 H80 Z" fill="#181818" stroke="#F5F5F5" strokeWidth="1.5" />
          <line x1="130" y1="22" x2="130" y2="38" stroke="#FF2323" strokeWidth="1.5" />
          {/* Left & Right Legs */}
          <path
            d="M80 38 L70 112 L75 182 H113 L126 95 L134 95 L147 182 H185 L190 112 L180 38 Z"
            fill="#141414"
            stroke="#F5F5F5"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Articulated Knee Darts */}
          <path d="M74 114 Q94 120 116 114" stroke="#A1A1A1" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M144 114 Q166 120 186 114" stroke="#A1A1A1" strokeWidth="1" strokeDasharray="3 3" />
          {/* Bellows Cargo Pockets */}
          <rect x="66" y="74" width="22" height="34" fill="#1A1A1A" stroke="#FF2323" strokeWidth="1.3" />
          <rect x="172" y="74" width="22" height="34" fill="#1A1A1A" stroke="#FF2323" strokeWidth="1.3" />
          <line x1="66" y1="84" x2="88" y2="84" stroke="#F5F5F5" strokeWidth="1" />
          <line x1="172" y1="84" x2="194" y2="84" stroke="#F5F5F5" strokeWidth="1" />
          {/* Drawcord Hem Markers */}
          <line x1="75" y1="175" x2="113" y2="175" stroke="#FF2323" strokeWidth="1.2" />
          <line x1="147" y1="175" x2="185" y2="175" stroke="#FF2323" strokeWidth="1.2" />
          {/* Dimension Guide Line */}
          <line x1="212" y1="24" x2="212" y2="182" stroke="#A1A1A1" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="208" y1="24" x2="216" y2="24" stroke="#A1A1A1" strokeWidth="0.8" />
          <line x1="208" y1="182" x2="216" y2="182" stroke="#A1A1A1" strokeWidth="0.8" />
        </svg>
      )}

      {type === 'cap' && (
        <svg
          viewBox="0 0 260 200"
          className="relative z-10 w-[72%] h-[78%] drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Telemetry 6-Panel Pit Cap technical blueprint"
        >
          {/* Crown */}
          <path
            d="M64 114 C64 62 100 44 134 44 C172 44 198 68 198 114 Z"
            fill="#161616"
            stroke="#F5F5F5"
            strokeWidth="1.6"
          />
          {/* Panel Seam Lines */}
          <path d="M134 44 C122 68 118 90 118 114" stroke="#A1A1A1" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M134 44 C150 68 158 90 158 114" stroke="#A1A1A1" strokeWidth="1" strokeDasharray="3 3" />
          {/* Top Button */}
          <rect x="129" y="39" width="10" height="5" rx="2" fill="#FF2323" />
          {/* Curved Visor */}
          <path
            d="M52 118 C82 106 138 106 198 114 C162 128 96 134 52 118 Z"
            fill="#1D1D1D"
            stroke="#F5F5F5"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Crimson Chain-Stitch Emblem Box */}
          <path d="M104 76 L116 70 L128 76 L124 90 L108 90 Z" stroke="#FF2323" strokeWidth="1.6" fill="none" />
          <line x1="109" y1="81" x2="123" y2="81" stroke="#F5F5F5" strokeWidth="1.2" />
          {/* Visor Stitch Arc */}
          <path d="M68 118 C100 112 138 112 174 116" stroke="#FF2323" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      )}

      {(type === 'tee' || type === 'hoodie' || type === 'jacket') && (
        <svg
          viewBox="0 0 260 200"
          className="relative z-10 w-[72%] h-[78%]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Garment cut architecture schematic"
        >
          {/* Drop-Shoulder Silhouette Blueprint */}
          <path
            d="M94 30 L52 50 L36 86 L64 98 L74 78 L74 172 H186 V78 L196 98 L224 86 L208 50 L166 30 Q130 46 94 30 Z"
            fill="#151515"
            stroke="#F5F5F5"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Rib Collar */}
          <path d="M94 30 Q130 52 166 30" stroke="#FF2323" strokeWidth="1.5" />
          {/* Chest Measurement Callout */}
          <line x1="76" y1="92" x2="184" y2="92" stroke="#FF2323" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="76" y1="87" x2="76" y2="97" stroke="#FF2323" strokeWidth="1" />
          <line x1="184" y1="87" x2="184" y2="97" stroke="#FF2323" strokeWidth="1" />
          {/* Center Length Callout */}
          <line x1="130" y1="42" x2="130" y2="172" stroke="#A1A1A1" strokeWidth="0.9" strokeDasharray="2 3" />
        </svg>
      )}
    </div>
  );
};
