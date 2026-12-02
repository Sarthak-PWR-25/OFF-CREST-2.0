import React, { useId } from 'react';

interface Garment3DSVGProps {
  productId: string;
  className?: string;
}

/**
 * High-detail 3D-shaded floating garment SVG sculptures crafted for the OFF CREST
 * concrete ring stage. Every gradient/filter uses a scoped React ID so multiple
 * silhouettes render cleanly without ID collisions.
 */
export const Garment3DSVG: React.FC<Garment3DSVGProps> = ({ productId, className = '' }) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  if (productId === 'paddock-cargo-pant') {
    return (
      <svg
        viewBox="0 0 360 460"
        className={`w-full h-full overflow-visible ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-legL`} x1="15%" y1="0%" x2="88%" y2="0%">
            <stop offset="0%" stopColor="#141416" />
            <stop offset="32%" stopColor="#2D2D31" />
            <stop offset="72%" stopColor="#161618" />
            <stop offset="100%" stopColor="#09090A" />
          </linearGradient>
          <linearGradient id={`${uid}-legR`} x1="12%" y1="0%" x2="88%" y2="0%">
            <stop offset="0%" stopColor="#0C0C0E" />
            <stop offset="38%" stopColor="#2A2A2E" />
            <stop offset="78%" stopColor="#17171A" />
            <stop offset="100%" stopColor="#0A0A0B" />
          </linearGradient>
          <linearGradient id={`${uid}-waist`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#19191B" />
            <stop offset="50%" stopColor="#35353A" />
            <stop offset="100%" stopColor="#141416" />
          </linearGradient>
          <linearGradient id={`${uid}-pocket`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#343439" />
            <stop offset="100%" stopColor="#121214" />
          </linearGradient>
        </defs>

        {/* Ground ambient contact shadow */}
        <ellipse cx="180" cy="436" rx="108" ry="16" fill="rgba(0,0,0,0.72)" />

        {/* Left & Right Articulated Wide Cargo Legs */}
        <path
          d="M 108 58 L 182 58 L 178 164 L 154 416 C 128 424 88 422 66 410 C 70 302 82 178 96 64 Z"
          fill={`url(#${uid}-legL)`}
        />
        <path
          d="M 180 58 L 254 58 L 266 66 C 282 182 290 304 294 410 C 272 422 232 424 206 416 L 182 164 Z"
          fill={`url(#${uid}-legR)`}
        />

        {/* Inseam 3D Shadow Fold */}
        <path
          d="M 176 154 C 178 182 182 182 184 154 L 186 174 C 182 192 178 192 174 174 Z"
          fill="#060607"
        />

        {/* Sculpted Waistband & Interior Rim */}
        <ellipse cx="180" cy="42" rx="76" ry="13" fill="#0A0A0B" stroke="#3F3F44" strokeWidth="1.5" />
        <path
          d="M 104 42 C 118 55 242 55 256 42 L 258 68 C 236 80 124 80 102 68 Z"
          fill={`url(#${uid}-waist)`}
        />
        {/* Alloy Belt Loops & Center Snap */}
        <rect x="128" y="47" width="8" height="24" rx="1" fill="#2A2A2E" stroke="#52525B" strokeWidth="0.8" />
        <rect x="224" y="47" width="8" height="24" rx="1" fill="#2A2A2E" stroke="#52525B" strokeWidth="0.8" />
        <circle cx="180" cy="60" r="4" fill="#71717A" stroke="#18181B" strokeWidth="1" />
        <path d="M 180 74 L 180 158" stroke="#09090B" strokeWidth="2.5" />
        <path d="M 183 74 L 183 152" stroke="#3F3F46" strokeWidth="0.8" strokeDasharray="3 3" />

        {/* 3D Bellows Cargo Pockets (Left & Right) */}
        <g>
          <path d="M 76 196 L 128 190 L 124 274 L 70 278 Z" fill={`url(#${uid}-pocket)`} stroke="#2E2E32" strokeWidth="1" />
          <path d="M 74 196 L 130 190 L 128 214 L 72 220 Z" fill="#252529" stroke="#3F3F46" strokeWidth="0.8" />
          <rect x="92" y="218" width="16" height="4" fill="#FF2323" />
        </g>
        <g>
          <path d="M 232 190 L 284 196 L 290 278 L 236 274 Z" fill={`url(#${uid}-pocket)`} stroke="#2E2E32" strokeWidth="1" />
          <path d="M 230 190 L 286 196 L 288 220 L 232 214 Z" fill="#252529" stroke="#3F3F46" strokeWidth="0.8" />
          <rect x="252" y="218" width="16" height="4" fill="#FF2323" />
        </g>

        {/* Articulated Knee Darts & Drape Lines */}
        <path d="M 88 292 Q 118 302 156 290" fill="none" stroke="#44444A" strokeWidth="1.2" opacity="0.65" />
        <path d="M 204 290 Q 242 302 272 292" fill="none" stroke="#44444A" strokeWidth="1.2" opacity="0.65" />
        <path d="M 118 112 C 110 212 104 318 106 408" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
        <path d="M 244 112 C 252 212 258 318 254 408" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="6" strokeLinecap="round" />

        {/* Toggle Cinch Hems */}
        <path d="M 66 406 C 88 416 128 418 154 410" fill="none" stroke="#3F3F46" strokeWidth="2" />
        <path d="M 206 410 C 232 418 272 416 294 406" fill="none" stroke="#3F3F46" strokeWidth="2" />
      </svg>
    );
  }

  if (productId === 'pitlane-460-hoodie') {
    return (
      <svg
        viewBox="0 0 360 440"
        className={`w-full h-full overflow-visible ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-body`} x1="12%" y1="0%" x2="88%" y2="0%">
            <stop offset="0%" stopColor="#101012" />
            <stop offset="28%" stopColor="#262629" />
            <stop offset="56%" stopColor="#1B1B1E" />
            <stop offset="86%" stopColor="#232326" />
            <stop offset="100%" stopColor="#0A0A0B" />
          </linearGradient>
          <linearGradient id={`${uid}-hood`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2D2D32" />
            <stop offset="55%" stopColor="#17171A" />
            <stop offset="100%" stopColor="#080809" />
          </linearGradient>
          <linearGradient id={`${uid}-sleeveL`} x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#151517" />
            <stop offset="50%" stopColor="#2A2A2E" />
            <stop offset="100%" stopColor="#0D0D0F" />
          </linearGradient>
          <linearGradient id={`${uid}-sleeveR`} x1="100%" y1="0%" x2="0%" y2="80%">
            <stop offset="0%" stopColor="#121214" />
            <stop offset="50%" stopColor="#28282C" />
            <stop offset="100%" stopColor="#0B0B0C" />
          </linearGradient>
        </defs>

        <ellipse cx="180" cy="414" rx="112" ry="15" fill="rgba(0,0,0,0.72)" />

        {/* Left & Right Boxy Dropped Sleeves */}
        <path
          d="M 96 106 C 58 118 40 166 28 242 C 24 276 22 308 28 332 L 72 338 C 78 292 88 228 102 184 Z"
          fill={`url(#${uid}-sleeveL)`}
        />
        <path
          d="M 264 106 C 302 118 320 166 332 242 C 336 276 338 308 332 332 L 288 338 C 282 292 272 228 258 184 Z"
          fill={`url(#${uid}-sleeveR)`}
        />
        {/* Rib Cuffs */}
        <path d="M 28 328 L 72 334 L 68 358 L 28 352 Z" fill="#18181B" stroke="#323237" strokeWidth="1" />
        <path d="M 332 328 L 288 334 L 292 358 L 332 352 Z" fill="#18181B" stroke="#323237" strokeWidth="1" />

        {/* Structured Heavyweight Fleece Torso */}
        <path
          d="M 96 106 L 136 92 L 224 92 L 264 106 C 272 180 274 280 268 368 C 228 378 132 378 92 368 C 86 280 88 180 96 106 Z"
          fill={`url(#${uid}-body)`}
        />

        {/* Heavy 2x2 Ribbed Waistband */}
        <path
          d="M 93 358 C 134 368 226 368 267 358 L 265 390 C 224 400 136 400 95 390 Z"
          fill="#151518"
          stroke="#2E2E33"
          strokeWidth="1"
        />

        {/* Double-Layered 3D Hood */}
        <path
          d="M 122 104 C 118 52 142 26 180 26 C 218 26 242 52 238 104 C 216 126 144 126 122 104 Z"
          fill={`url(#${uid}-hood)`}
          stroke="#34343A"
          strokeWidth="1"
        />
        <path
          d="M 140 100 C 138 64 156 44 180 44 C 204 44 222 64 220 100 C 202 114 158 114 140 100 Z"
          fill="#060607"
        />
        <path d="M 146 108 C 166 126 194 126 214 108" fill="none" stroke="#3A3A40" strokeWidth="2" />

        {/* Contoured Kangaroo Pocket */}
        <path
          d="M 124 268 L 236 268 L 250 342 C 214 352 146 352 110 342 Z"
          fill="#1B1B1F"
          stroke="#323238"
          strokeWidth="1.2"
        />
        <path d="M 124 268 L 110 342" stroke="#08080A" strokeWidth="3" />
        <path d="M 236 268 L 250 342" stroke="#08080A" strokeWidth="3" />

        {/* Crimson Satin-Stitch Crest Emblem */}
        <g transform="translate(206, 152)">
          <polygon points="0,0 24,0 18,16 -6,16" fill="#FF2323" />
          <line x1="-8" y1="22" x2="22" y2="22" stroke="#F5F5F5" strokeWidth="2" />
        </g>

        {/* Subtle Vertical Fabric Highlight */}
        <path d="M 144 134 C 142 186 140 226 142 256" stroke="rgba(255,255,255,0.08)" strokeWidth="10" strokeLinecap="round" />
      </svg>
    );
  }

  if (productId === 'gridline-pit-jacket') {
    return (
      <svg
        viewBox="0 0 360 440"
        className={`w-full h-full overflow-visible ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-canvas`} x1="10%" y1="0%" x2="90%" y2="0%">
            <stop offset="0%" stopColor="#121214" />
            <stop offset="30%" stopColor="#2B2B30" />
            <stop offset="50%" stopColor="#1F1F23" />
            <stop offset="76%" stopColor="#28282D" />
            <stop offset="100%" stopColor="#0D0D0F" />
          </linearGradient>
        </defs>

        <ellipse cx="180" cy="414" rx="116" ry="15" fill="rgba(0,0,0,0.72)" />

        {/* Sleeves with Articulated Workwear Folds */}
        <path
          d="M 88 94 C 52 108 38 158 26 244 L 22 332 L 66 336 L 86 226 L 94 176 Z"
          fill="#1B1B1E"
          stroke="#323238"
          strokeWidth="1"
        />
        <path
          d="M 272 94 C 308 108 322 158 334 244 L 338 332 L 294 336 L 274 226 L 266 176 Z"
          fill="#18181B"
          stroke="#323238"
          strokeWidth="1"
        />

        {/* Main 14 oz Duck Canvas Body */}
        <path
          d="M 88 94 L 140 72 L 220 72 L 272 94 L 266 376 C 228 386 132 386 94 376 Z"
          fill={`url(#${uid}-canvas)`}
        />

        {/* Stand Collar */}
        <path
          d="M 136 74 C 138 46 222 46 224 74 L 216 96 C 192 104 168 104 144 96 Z"
          fill="#101012"
          stroke="#424248"
          strokeWidth="1.2"
        />
        <path d="M 142 56 C 168 62 192 62 218 56" fill="none" stroke="#52525B" strokeWidth="1" />

        {/* Contrast Chalk Triple-Stitch Seams */}
        <path d="M 118 86 L 116 376" fill="none" stroke="rgba(245,245,245,0.42)" strokeWidth="1.2" strokeDasharray="4 3" />
        <path d="M 242 86 L 244 376" fill="none" stroke="rgba(245,245,245,0.42)" strokeWidth="1.2" strokeDasharray="4 3" />
        <path d="M 94 152 L 266 152" fill="none" stroke="rgba(245,245,245,0.35)" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Center Two-Way YKK Zipper Placket */}
        <rect x="176" y="88" width="8" height="292" fill="#0B0B0C" />
        <line x1="180" y1="88" x2="180" y2="380" stroke="#71717A" strokeWidth="2" strokeDasharray="2 2" />
        <rect x="176" y="102" width="8" height="14" rx="1" fill="#A1A1AA" />

        {/* Dual Zipped Chest Bays */}
        <rect x="114" y="168" width="46" height="58" fill="#1E1E22" stroke="rgba(245,245,245,0.4)" strokeWidth="1" />
        <line x1="114" y1="182" x2="160" y2="182" stroke="#71717A" strokeWidth="2" />
        <rect x="200" y="168" width="46" height="58" fill="#1E1E22" stroke="rgba(245,245,245,0.4)" strokeWidth="1" />
        <line x1="200" y1="182" x2="246" y2="182" stroke="#71717A" strokeWidth="2" />

        {/* Crimson Woven Paddock Tab */}
        <rect x="206" y="198" width="20" height="7" fill="#FF2323" />
        <path d="M 94 366 C 132 376 228 376 266 366" fill="none" stroke="rgba(245,245,245,0.4)" strokeWidth="1.5" />
      </svg>
    );
  }

  if (productId === 'telemetry-pit-cap') {
    return (
      <svg
        viewBox="0 0 360 380"
        className={`w-full h-full overflow-visible ${className}`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-crown`} cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#35353B" />
            <stop offset="52%" stopColor="#1A1A1E" />
            <stop offset="100%" stopColor="#0B0B0D" />
          </radialGradient>
          <linearGradient id={`${uid}-visor`} x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#28282D" />
            <stop offset="55%" stopColor="#141417" />
            <stop offset="100%" stopColor="#08080A" />
          </linearGradient>
        </defs>

        <ellipse cx="182" cy="316" rx="110" ry="16" fill="rgba(0,0,0,0.72)" />

        {/* 6-Panel Crown Dome */}
        <path
          d="M 74 208 C 72 126 118 76 184 76 C 250 76 294 126 290 208 C 244 226 120 226 74 208 Z"
          fill={`url(#${uid}-crown)`}
          stroke="#2E2E34"
          strokeWidth="1.2"
        />

        {/* Panel Seam Ribs */}
        <path d="M 184 78 C 176 124 166 172 162 216" fill="none" stroke="#111113" strokeWidth="2.5" />
        <path d="M 184 78 C 142 114 114 158 106 212" fill="none" stroke="#111113" strokeWidth="2" />
        <path d="M 184 78 C 228 114 256 158 262 212" fill="none" stroke="#111113" strokeWidth="2" />

        {/* Top Crown Button */}
        <ellipse cx="184" cy="77" rx="9" ry="4.5" fill="#2A2A2F" stroke="#52525B" strokeWidth="1" />

        {/* Curved Visor / Brim */}
        <path
          d="M 86 206 C 56 232 48 264 68 278 C 118 296 208 294 258 268 C 266 254 252 228 232 214 C 188 226 130 222 86 206 Z"
          fill={`url(#${uid}-visor)`}
          stroke="#34343B"
          strokeWidth="1.2"
        />
        <path
          d="M 68 264 C 118 282 204 280 250 256"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Crimson 3D Chain-Stitch Crest */}
        <g transform="translate(152, 148) rotate(-6)">
          <path d="M 0 18 L 10 0 L 28 0 L 18 18 Z" fill="#FF2323" />
          <path d="M 28 18 L 38 0 L 54 0 L 44 18 Z" fill="#F5F5F5" />
          <rect x="-2" y="23" width="52" height="3" fill="#FF2323" />
        </g>
      </svg>
    );
  }

  // Heavyweight Tees: apex-88-tee & drift-panel-tee
  const isMineralWash = productId === 'drift-panel-tee';

  return (
    <svg
      viewBox="0 0 360 440"
      className={`w-full h-full overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-teeBody`} x1="12%" y1="0%" x2="88%" y2="0%">
          <stop offset="0%" stopColor={isMineralWash ? '#222226' : '#0E0E10'} />
          <stop offset="30%" stopColor={isMineralWash ? '#3B3B42' : '#252529'} />
          <stop offset="56%" stopColor={isMineralWash ? '#2B2B31' : '#18181B'} />
          <stop offset="84%" stopColor={isMineralWash ? '#34343A' : '#202024'} />
          <stop offset="100%" stopColor={isMineralWash ? '#17171A' : '#0A0A0B'} />
        </linearGradient>
        <linearGradient id={`${uid}-sleeveL`} x1="0%" y1="0%" x2="100%" y2="75%">
          <stop offset="0%" stopColor={isMineralWash ? '#26262B' : '#121214'} />
          <stop offset="60%" stopColor={isMineralWash ? '#3A3A40' : '#242428'} />
          <stop offset="100%" stopColor="#0C0C0E" />
        </linearGradient>
        <linearGradient id={`${uid}-sleeveR`} x1="100%" y1="0%" x2="0%" y2="75%">
          <stop offset="0%" stopColor={isMineralWash ? '#222227' : '#101012'} />
          <stop offset="60%" stopColor={isMineralWash ? '#36363C' : '#222226'} />
          <stop offset="100%" stopColor="#0A0A0B" />
        </linearGradient>
      </defs>

      <ellipse cx="180" cy="408" rx="112" ry="15" fill="rgba(0,0,0,0.72)" />

      {/* Dropped Boxy Short Sleeves */}
      <path
        d="M 96 76 C 58 88 30 124 14 198 L 62 216 L 96 154 Z"
        fill={`url(#${uid}-sleeveL)`}
      />
      <path
        d="M 264 76 C 302 88 330 124 346 198 L 298 216 L 264 154 Z"
        fill={`url(#${uid}-sleeveR)`}
      />

      {/* Heavy 280 GSM Torso */}
      <path
        d="M 96 76 L 140 58 C 162 66 198 66 220 58 L 264 76 L 268 378 C 228 388 132 388 92 378 Z"
        fill={`url(#${uid}-teeBody)`}
      />

      {/* Thick 2.6cm Ribbed Crew Collar */}
      <path
        d="M 136 58 C 154 78 206 78 224 58 C 216 48 144 48 136 58 Z"
        fill="#08080A"
        stroke="#3A3A42"
        strokeWidth="2.5"
      />
      <path
        d="M 132 62 C 156 86 204 86 228 62"
        fill="none"
        stroke={isMineralWash ? '#4B4B53' : '#2E2E34'}
        strokeWidth="5"
      />

      {/* Graphic Print Layer */}
      {isMineralWash ? (
        <g transform="translate(120, 128)">
          {/* 3-Panel Comic Storyboard Back Print */}
          <rect x="0" y="0" width="120" height="44" fill="#141416" stroke="#E5E5E5" strokeWidth="1.5" />
          <polygon points="8,36 48,14 112,26 96,38" fill="#FF2323" opacity="0.9" />
          <rect x="0" y="52" width="56" height="62" fill="#141416" stroke="#E5E5E5" strokeWidth="1.5" />
          <line x1="8" y1="68" x2="48" y2="68" stroke="#FF2323" strokeWidth="3" />
          <line x1="8" y1="82" x2="42" y2="82" stroke="#E5E5E5" strokeWidth="2" />
          <rect x="64" y="52" width="56" height="62" fill="#141416" stroke="#FF2323" strokeWidth="1.5" />
          <circle cx="92" cy="83" r="14" fill="none" stroke="#E5E5E5" strokeWidth="2" />
          <text
            x="60"
            y="136"
            textAnchor="middle"
            fill="#F5F5F5"
            fontSize="11"
            fontWeight="700"
            letterSpacing="3"
          >
            OFF CREST
          </text>
        </g>
      ) : (
        <g transform="translate(114, 124)">
          {/* Apex 88 Halftone Graphic */}
          <circle cx="66" cy="64" r="52" fill="none" stroke="#FF2323" strokeWidth="3" strokeDasharray="8 4" />
          <text
            x="66"
            y="82"
            textAnchor="middle"
            fill="#F5F5F5"
            fontSize="54"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-2"
          >
            88
          </text>
          <rect x="14" y="128" width="104" height="8" fill="#FF2323" />
          <text
            x="66"
            y="152"
            textAnchor="middle"
            fill="#D4D4D8"
            fontSize="10"
            fontWeight="600"
            letterSpacing="3"
          >
            APEX SYNDICATE
          </text>
        </g>
      )}

      {/* Subtle Bottom Hem Stitch & Vertical Fold */}
      <path d="M 94 370 C 134 380 226 380 266 370" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
      <path d="M 122 140 C 118 220 116 294 118 364" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
};
