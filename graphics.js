/* ==========================================================================
   RUHAN'S CRICKET ADVENTURE — CUSTOM MIXED PLAYER & SHOT SVG GRAPHICS
   100% offline crisp vector illustrations for iPhone, iPad & Mac
   ========================================================================== */

const PLAYER_SCENES = [
  {
    id: "power-batter",
    title: "Lofted Sixer!",
    caption: "Power Hitter",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cricket batter hitting a six">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#009270"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky1)"/>
        <ellipse cx="130" cy="172" rx="125" ry="34" fill="#22c55e" opacity="0.88"/>
        <circle cx="215" cy="40" r="24" fill="#fde047" opacity="0.25"/>
        <!-- Stumps -->
        <g stroke="#fff" stroke-width="4" stroke-linecap="round">
          <line x1="62" y1="108" x2="62" y2="162"/>
          <line x1="72" y1="108" x2="72" y2="162"/>
          <line x1="82" y1="108" x2="82" y2="162"/>
        </g>
        <line x1="60" y1="106" x2="84" y2="106" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
        <!-- Batter in Blue/Gold Kit -->
        <circle cx="122" cy="64" r="16" fill="#f59e0b"/>
        <path d="M106 58 Q122 42 138 58 L142 64 L106 64 Z" fill="#1d4ed8"/>
        <rect x="136" y="61" width="12" height="4" rx="2" fill="#e2e8f0"/>
        <path d="M107 82 Q122 76 138 82 L144 122 L102 122 Z" fill="#2563eb"/>
        <path d="M108 122 L100 162 L114 162 L120 128 L128 162 L142 162 L138 122 Z" fill="#1e3a8a"/>
        <!-- Pads -->
        <rect x="98" y="136" width="15" height="26" rx="6" fill="#ffffff"/>
        <rect x="128" y="136" width="15" height="26" rx="6" fill="#ffffff"/>
        <!-- Swinging Bat -->
        <g transform="rotate(-48 156 80)">
          <rect x="152" y="42" width="8" height="24" rx="4" fill="#0f172a"/>
          <rect x="145" y="64" width="22" height="58" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
        </g>
        <!-- Flying Ball + Trail -->
        <path d="M168 62 Q195 36 226 28" fill="none" stroke="#fef08a" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round"/>
        <circle cx="228" cy="28" r="11" fill="#dc2626" stroke="#fff" stroke-width="2"/>
        <text x="196" y="96" fill="#fde047" font-family="Trebuchet MS, sans-serif" font-size="22" font-weight="900">BOOM!</text>
      </svg>`
  },
  {
    id: "fast-bowler",
    title: "Express Pace!",
    caption: "Fast Bowler",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fast bowler delivering a cricket ball">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#db2777"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky2)"/>
        <ellipse cx="130" cy="174" rx="125" ry="32" fill="#16a34a"/>
        <!-- Speed Lines -->
        <g stroke="rgba(255,255,255,0.45)" stroke-width="3" stroke-linecap="round">
          <line x1="22" y1="54" x2="68" y2="54"/>
          <line x1="14" y1="76" x2="54" y2="76"/>
          <line x1="28" y1="98" x2="66" y2="98"/>
        </g>
        <!-- Bowler in Yellow/Green Kit -->
        <circle cx="118" cy="58" r="15" fill="#d97706"/>
        <path d="M104 52 Q118 39 133 50" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
        <path d="M102 76 L134 76 L140 116 L98 116 Z" fill="#facc15"/>
        <!-- Bowling Arm High -->
        <path d="M104 82 L78 44" stroke="#d97706" stroke-width="9" stroke-linecap="round"/>
        <path d="M132 82 L158 100" stroke="#facc15" stroke-width="9" stroke-linecap="round"/>
        <!-- Legs in Stride -->
        <path d="M106 116 L84 158" stroke="#15803d" stroke-width="13" stroke-linecap="round"/>
        <path d="M130 116 L154 156" stroke="#15803d" stroke-width="13" stroke-linecap="round"/>
        <!-- Blazing Ball -->
        <path d="M168 62 L218 82" stroke="#fef08a" stroke-width="4" stroke-dasharray="6 5"/>
        <circle cx="222" cy="84" r="12" fill="#ef4444" stroke="#fff" stroke-width="2.5"/>
        <text x="166" y="42" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="900">150 KM/H ⚡</text>
      </svg>`
  },
  {
    id: "spin-wizard",
    title: "Spin Magic!",
    caption: "Leg Spinner",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spin bowler tossing a spinning cricket ball">
        <defs>
          <linearGradient id="sky3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6d28d9"/><stop offset="100%" stop-color="#0ea5e9"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky3)"/>
        <ellipse cx="130" cy="174" rx="125" ry="30" fill="#22c55e"/>
        <!-- Spinner in Teal/Navy -->
        <circle cx="94" cy="64" r="15" fill="#c28e60"/>
        <path d="M79 62 Q94 45 109 62" fill="#0f172a"/>
        <path d="M78 82 L110 82 L114 122 L74 122 Z" fill="#14b8a6"/>
        <path d="M80 122 L74 160 L88 160 L94 128 L102 160 L116 160 L108 122 Z" fill="#0f172a"/>
        <path d="M108 86 L142 62" stroke="#14b8a6" stroke-width="9" stroke-linecap="round"/>
        <!-- Curved Spin Flight -->
        <path d="M148 58 Q188 24 214 96" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="6 5"/>
        <circle cx="215" cy="100" r="12" fill="#dc2626" stroke="#fff" stroke-width="2"/>
        <!-- Spin Swirl -->
        <path d="M196 126 Q216 116 232 130" fill="none" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/>
        <text x="152" y="152" fill="#fef08a" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="900">GOOGLY! 🌀</text>
      </svg>`
  },
  {
    id: "super-keeper",
    title: "Lightning Keeper!",
    caption: "Wicketkeeper",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wicketkeeper diving to catch the ball">
        <defs>
          <linearGradient id="sky4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eab308"/><stop offset="100%" stop-color="#059669"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky4)"/>
        <ellipse cx="130" cy="174" rx="125" ry="30" fill="#16a34a"/>
        <!-- Stumps -->
        <g stroke="#fff" stroke-width="4" stroke-linecap="round">
          <line x1="48" y1="104" x2="48" y2="158"/>
          <line x1="58" y1="104" x2="58" y2="158"/>
          <line x1="68" y1="104" x2="68" y2="158"/>
        </g>
        <line x1="46" y1="102" x2="70" y2="102" stroke="#fde047" stroke-width="4"/>
        <!-- Diving Keeper -->
        <g transform="rotate(-14 145 110)">
          <circle cx="170" cy="86" r="14" fill="#d97706"/>
          <path d="M156 80 Q170 68 184 80 Z" fill="#0f172a"/>
          <rect x="116" y="92" width="48" height="26" rx="10" fill="#facc15"/>
          <path d="M116 98 L82 118" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
          <path d="M118 112 L88 134" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
          <path d="M164 98 L196 86" stroke="#facc15" stroke-width="9" stroke-linecap="round"/>
          <!-- Big Keeper Gloves -->
          <circle cx="204" cy="84" r="12" fill="#ef4444" stroke="#fff" stroke-width="2.5"/>
          <circle cx="212" cy="78" r="8" fill="#dc2626" stroke="#fff" stroke-width="2"/>
        </g>
        <text x="112" y="42" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="900">SUPER CATCH! 🧤</text>
      </svg>`
  },
  {
    id: "women-star",
    title: "Champion Striker!",
    caption: "Cover Drive",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Woman cricketer playing a classic cover drive">
        <defs>
          <linearGradient id="sky5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ec4899"/><stop offset="100%" stop-color="#2563eb"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky5)"/>
        <ellipse cx="130" cy="174" rx="125" ry="30" fill="#22c55e"/>
        <!-- Batter -->
        <circle cx="114" cy="60" r="15" fill="#d97706"/>
        <path d="M98 56 Q114 40 130 56 Z" fill="#1d4ed8"/>
        <path d="M98 58 Q90 72 95 82" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M99 78 L129 78 L134 118 L94 118 Z" fill="#38bdf8"/>
        <path d="M98 118 L88 158 L102 158 L112 126 L124 158 L138 158 L130 118 Z" fill="#1d4ed8"/>
        <rect x="86" y="134" width="14" height="24" rx="5" fill="#fff"/>
        <rect x="122" y="134" width="14" height="24" rx="5" fill="#fff"/>
        <!-- Cover Drive Bat -->
        <g transform="rotate(34 136 105)">
          <rect x="132" y="74" width="7" height="22" rx="3" fill="#0f172a"/>
          <rect x="126" y="94" width="19" height="52" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        </g>
        <path d="M162 138 L226 144" stroke="#fef08a" stroke-width="3.5" stroke-dasharray="6 4"/>
        <circle cx="228" cy="144" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <text x="148" y="44" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="900">CLASSY 4! ✨</text>
      </svg>`
  },
  {
    id: "trophy-captain",
    title: "World Champions!",
    caption: "Trophy Winner",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cricket captain lifting a golden World Cup trophy">
        <defs>
          <linearGradient id="sky6" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#009270"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky6)"/>
        <!-- Fireworks -->
        <g fill="#fde047">
          <circle cx="42" cy="40" r="4"/><circle cx="218" cy="44" r="5"/><circle cx="194" cy="28" r="3"/><circle cx="64" cy="28" r="3"/>
        </g>
        <ellipse cx="130" cy="176" rx="125" ry="26" fill="#16a34a"/>
        <!-- Captain -->
        <circle cx="130" cy="84" r="15" fill="#d97706"/>
        <path d="M114 78 Q130 66 146 78 Z" fill="#1d4ed8"/>
        <path d="M112 102 L148 102 L152 152 L108 152 Z" fill="#2563eb"/>
        <path d="M114 106 L98 62" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
        <path d="M146 106 L162 62" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
        <!-- Golden Trophy -->
        <path d="M106 24 L154 24 L146 56 Q130 66 114 56 Z" fill="#facc15" stroke="#fef08a" stroke-width="2"/>
        <rect x="125" y="58" width="10" height="12" fill="#eab308"/>
        <rect x="116" y="68" width="28" height="7" rx="3" fill="#fde047"/>
        <text x="130" y="172" text-anchor="middle" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="15" font-weight="900">CHAMPIONS! 🏆</text>
      </svg>`
  },
  {
    id: "stadium-lights",
    title: "Stadium Night!",
    caption: "Floodlit Ground",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cricket stadium under bright floodlights">
        <defs>
          <linearGradient id="sky7" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a"/><stop offset="65%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#009270"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky7)"/>
        <!-- Floodlight Towers -->
        <line x1="48" y1="28" x2="48" y2="112" stroke="#cbd5e1" stroke-width="5"/>
        <rect x="32" y="20" width="32" height="14" rx="4" fill="#fef08a"/>
        <line x1="212" y1="28" x2="212" y2="112" stroke="#cbd5e1" stroke-width="5"/>
        <rect x="196" y="20" width="32" height="14" rx="4" fill="#fef08a"/>
        <!-- Light Beams -->
        <polygon points="48,34 140,150 90,150" fill="rgba(254,240,138,0.12)"/>
        <polygon points="212,34 170,150 120,150" fill="rgba(254,240,138,0.12)"/>
        <!-- Stadium Bowl & Pitch -->
        <ellipse cx="130" cy="148" rx="112" ry="34" fill="#15803d" stroke="#facc15" stroke-width="3"/>
        <ellipse cx="130" cy="148" rx="92" ry="26" fill="#22c55e"/>
        <rect x="108" y="138" width="44" height="20" rx="4" fill="#fde68a"/>
        <text x="130" y="62" text-anchor="middle" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="900">MATCH NIGHT 🏟️</text>
      </svg>`
  },
  {
    id: "boundary-catch",
    title: "Flying Catch!",
    caption: "Super Fielder",
    svg: `
      <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fielder diving in mid-air for a catch">
        <defs>
          <linearGradient id="sky8" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#10b981"/>
          </linearGradient>
        </defs>
        <rect width="260" height="190" rx="22" fill="url(#sky8)"/>
        <ellipse cx="130" cy="174" rx="125" ry="30" fill="#16a34a"/>
        <!-- Flying Fielder -->
        <g transform="rotate(-12 125 95)">
          <circle cx="174" cy="76" r="14" fill="#d97706"/>
          <path d="M160 72 Q174 60 188 72 Z" fill="#dc2626"/>
          <rect x="112" y="76" width="52" height="24" rx="10" fill="#dc2626"/>
          <path d="M114 82 L76 96" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
          <path d="M114 94 L82 114" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
          <path d="M164 82 L202 68" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>
          <circle cx="209" cy="65" r="9" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
        </g>
        <text x="86" y="42" fill="#ffffff" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="900">WHAT A CATCH! 🌟</text>
      </svg>`
  }
];

function getShotGraphicSvg(attempts) {
  if (attempts === 1) {
    return `
      <svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SIXER! 6 Runs on First Attempt">
        <defs>
          <linearGradient id="sixBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f59e0b"/><stop offset="55%" stop-color="#ef4444"/><stop offset="100%" stop-color="#7c3aed"/>
          </linearGradient>
        </defs>
        <rect width="360" height="175" rx="24" fill="url(#sixBg)"/>
        <circle cx="52" cy="36" r="18" fill="rgba(255,255,255,0.16)"/>
        <circle cx="312" cy="138" r="28" fill="rgba(255,255,255,0.14)"/>
        <!-- Stars & Fireworks -->
        <g fill="#fef08a">
          <polygon points="48,96 53,108 66,108 56,116 60,128 48,121 36,128 40,116 30,108 43,108"/>
          <polygon points="310,36 314,46 325,46 316,53 320,64 310,57 300,64 304,53 295,46 306,46"/>
        </g>
        <!-- Blazing Bat & Ball Arc -->
        <path d="M40 144 Q145 20 265 48" fill="none" stroke="#fef08a" stroke-width="5" stroke-dasharray="8 6" stroke-linecap="round"/>
        <circle cx="272" cy="50" r="16" fill="#ffffff" stroke="#fde047" stroke-width="4"/>
        <circle cx="272" cy="50" r="10" fill="#dc2626"/>
        <!-- Big 6 Circle -->
        <circle cx="114" cy="88" r="54" fill="#fde047" stroke="#ffffff" stroke-width="6"/>
        <text x="114" y="109" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="66" font-weight="900" fill="#991b1b">6</text>
        <text x="242" y="106" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="34" font-weight="900" fill="#ffffff">SIXER!</text>
        <text x="242" y="135" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="800" fill="#fef08a">1st Try Power Hit! 💥</text>
      </svg>`;
  }
  if (attempts === 2) {
    return `
      <svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FOUR! 4 Runs on Second Attempt">
        <defs>
          <linearGradient id="fourBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#009270"/>
          </linearGradient>
        </defs>
        <rect width="360" height="175" rx="24" fill="url(#fourBg)"/>
        <rect x="0" y="128" width="360" height="47" rx="0" fill="#16a34a" opacity="0.85"/>
        <line x1="20" y1="138" x2="340" y2="138" stroke="#fde047" stroke-width="5" stroke-dasharray="12 6"/>
        <path d="M52 146 L296 146" stroke="#ffffff" stroke-width="4" stroke-dasharray="8 6"/>
        <circle cx="304" cy="144" r="13" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>
        <circle cx="114" cy="80" r="50" fill="#ffffff" stroke="#fde047" stroke-width="6"/>
        <text x="114" y="100" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="60" font-weight="900" fill="#0369a1">4</text>
        <text x="242" y="80" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="34" font-weight="900" fill="#ffffff">FOUR!</text>
        <text x="242" y="108" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="800" fill="#bae6fd">2nd Try Boundary! 🏏</text>
      </svg>`;
  }
  if (attempts === 3) {
    return `
      <svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1 Run! Quick Single on Third Attempt">
        <defs>
          <linearGradient id="oneBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#0d9488"/>
          </linearGradient>
        </defs>
        <rect width="360" height="175" rx="24" fill="url(#oneBg)"/>
        <!-- Pitch Strip -->
        <rect x="44" y="128" width="272" height="22" rx="8" fill="#fde68a"/>
        <line x1="68" y1="106" x2="68" y2="146" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <line x1="292" y1="106" x2="292" y2="146" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <path d="M90 139 L264 139" stroke="#0f766e" stroke-width="4" stroke-dasharray="7 5"/>
        <circle cx="114" cy="74" r="46" fill="#fef08a" stroke="#ffffff" stroke-width="5"/>
        <text x="114" y="93" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="56" font-weight="900" fill="#065f46">1</text>
        <text x="242" y="76" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="30" font-weight="900" fill="#ffffff">1 RUN!</text>
        <text x="242" y="104" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="15" font-weight="800" fill="#d1fae5">3rd Try Quick Single! 🏃</text>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="0 Runs! Safe at the Crease">
      <defs>
        <linearGradient id="zeroBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <rect width="360" height="175" rx="24" fill="url(#zeroBg)"/>
      <circle cx="114" cy="86" r="48" fill="#e0e7ff" stroke="#ffffff" stroke-width="5"/>
      <text x="114" y="105" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="56" font-weight="900" fill="#3730a3">0</text>
      <text x="242" y="78" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="26" font-weight="900" fill="#ffffff">0 RUNS</text>
      <text x="242" y="106" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="16" font-weight="800" fill="#fde047">Safe Defense! 🛡️ Not Out!</text>
      <text x="242" y="132" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="13" font-weight="700" fill="#e0e7ff">Every ball teaches you something new!</text>
    </svg>`;
}
