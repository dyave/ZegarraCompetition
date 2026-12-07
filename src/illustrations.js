// Ilustraciones SVG usadas cuando un vehículo no tiene foto real.

const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

const wheel = (cx, cy, r) => `
  <g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#141416"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="none" stroke="#3a3a40" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="none" stroke="#9aa0a8" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="#c8ccd2"/>
    ${[0, 60, 120].map((a) => `<line x1="${cx}" y1="${cy - r * 0.42}" x2="${cx}" y2="${cy + r * 0.42}" stroke="#9aa0a8" stroke-width="2" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}
  </g>`;

export function motoSVG(color) {
  const dark = shade(color, -60);
  const light = shade(color, 50);
  return `
<svg viewBox="0 0 320 200" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="160" cy="182" rx="130" ry="8" fill="#000" opacity=".25"/>
  ${wheel(78, 145, 37)}
  ${wheel(246, 145, 37)}
  <!-- basculante y escape -->
  <path d="M78 145 L150 128" stroke="#5c6068" stroke-width="7" stroke-linecap="round"/>
  <path d="M118 132 L68 116" stroke="#8c9097" stroke-width="9" stroke-linecap="round"/>
  <!-- horquilla -->
  <path d="M246 145 L218 58" stroke="#b9bdc4" stroke-width="7" stroke-linecap="round"/>
  <!-- motor -->
  <rect x="128" y="104" width="52" height="40" rx="8" fill="#3d4047"/>
  <rect x="136" y="112" width="20" height="24" rx="4" fill="#5b5f68"/>
  <!-- chasis -->
  <path d="M110 96 L210 72 L180 128 L140 130 Z" fill="none" stroke="${dark}" stroke-width="6" stroke-linejoin="round"/>
  <!-- cola -->
  <path d="M60 92 Q80 82 112 86 L118 100 Q90 100 60 92 Z" fill="${color}"/>
  <!-- asiento -->
  <path d="M96 84 Q120 72 156 76 L158 88 Q128 88 100 92 Z" fill="#1b1b1e"/>
  <!-- tanque -->
  <path d="M150 78 Q170 56 208 60 Q222 66 214 88 Q190 96 156 96 Z" fill="${color}"/>
  <path d="M164 70 Q182 62 202 66" stroke="${light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
  <!-- carenado frontal y faro -->
  <path d="M206 60 L232 52 L238 78 L214 88 Z" fill="${dark}"/>
  <circle cx="236" cy="66" r="7" fill="#fff6c8"/>
  <!-- manubrio -->
  <path d="M212 50 L232 42" stroke="#1b1b1e" stroke-width="5" stroke-linecap="round"/>
  <!-- guardabarros delantero -->
  <path d="M222 108 Q246 96 272 110" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round"/>
</svg>`;
}

export function autoSVG(color) {
  const dark = shade(color, -55);
  const light = shade(color, 45);
  return `
<svg viewBox="0 0 320 200" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="160" cy="176" rx="140" ry="9" fill="#000" opacity=".25"/>
  <!-- carrocería -->
  <path d="M28 140 Q24 112 46 104 L86 96 Q110 58 150 54 L206 54 Q232 56 252 92 L284 104 Q298 110 296 140 Z" fill="${color}"/>
  <path d="M28 140 L296 140 L292 152 L32 152 Z" fill="${dark}"/>
  <!-- ventanas -->
  <path d="M98 98 Q118 66 150 64 L172 64 L172 98 Z" fill="#1d2530"/>
  <path d="M182 64 L204 64 Q226 66 240 98 L182 98 Z" fill="#1d2530"/>
  <path d="M104 92 Q120 72 146 70" stroke="#5f7389" stroke-width="3" fill="none" opacity=".7"/>
  <!-- línea lateral -->
  <path d="M44 118 L288 118" stroke="${light}" stroke-width="3" opacity=".6"/>
  <line x1="176" y1="100" x2="176" y2="138" stroke="${dark}" stroke-width="2"/>
  <rect x="148" y="106" width="16" height="4" rx="2" fill="${dark}"/>
  <rect x="200" y="106" width="16" height="4" rx="2" fill="${dark}"/>
  <!-- luces -->
  <path d="M282 106 L296 114 L294 124 L280 120 Z" fill="#fff6c8"/>
  <rect x="26" y="108" width="10" height="14" rx="3" fill="#e0262e"/>
  ${wheel(82, 148, 26)}
  ${wheel(244, 148, 26)}
</svg>`;
}

export const vehicleArt = (v) => (v.type === 'auto' ? autoSVG(v.color) : motoSVG(v.color));
