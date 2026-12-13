import { useState } from 'react';

/**
 * High-Quality Agricultural Photography & Fallback Assets for AgriNexus AI
 * Curated for Tamil Nadu paddy cultivation, soil intelligence, harvest management, and wholesale mandis.
 */

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

// ---------------------------------------------------------------------------
// 1. HERO PADDY FIELD: Tamil Nadu Paddy Field with Farmer & Golden Sunlight
// ---------------------------------------------------------------------------
export const HERO_PADDY_FIELD_PHOTO =
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80';

export const HERO_PADDY_FIELD_FALLBACK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" width="1200" height="680">
  <defs>
    <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="35%" stop-color="#2563EB"/>
      <stop offset="70%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#FED7AA"/>
    </linearGradient>
    <linearGradient id="sunGlow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="paddyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#15803D"/>
      <stop offset="45%" stop-color="#16A34A"/>
      <stop offset="100%" stop-color="#14532D"/>
    </linearGradient>
    <linearGradient id="waterSheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#E0F2FE" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.4"/>
    </linearGradient>
  </defs>
  <!-- Atmospheric Sky & Morning Sun -->
  <rect width="1200" height="680" fill="url(#heroSky)"/>
  <circle cx="880" cy="240" r="140" fill="url(#sunGlow)"/>
  <circle cx="880" cy="240" r="48" fill="#FEF9C3"/>
  <!-- Distant Delta Coconut Groves & Trees -->
  <path d="M0,360 Q180,335 380,350 T800,340 T1200,345 L1200,680 L0,680 Z" fill="#064E3B" opacity="0.85"/>
  <g fill="#047857" opacity="0.7">
    <path d="M120,340 Q130,280 145,260 Q160,280 170,340 Z"/>
    <path d="M220,345 Q230,270 250,250 Q265,275 275,345 Z"/>
    <path d="M480,342 Q495,265 515,245 Q535,270 545,342 Z"/>
    <path d="M720,340 Q735,270 755,250 Q770,275 780,340 Z"/>
    <path d="M960,345 Q975,275 995,255 Q1015,280 1025,345 Z"/>
  </g>
  <!-- Lush Green Paddy Field Beds & Bunds -->
  <path d="M0,390 Q250,370 550,385 T1200,375 L1200,680 L0,680 Z" fill="url(#paddyGrad)"/>
  <!-- Irrigation Canal with Reflective Water -->
  <path d="M0,520 Q320,490 640,515 T1200,500 L1200,555 Q640,575 0,550 Z" fill="url(#waterSheen)"/>
  <!-- Field Ridges & Bunds -->
  <path d="M0,450 Q300,430 700,445 T1200,435" stroke="#78350F" stroke-width="12" fill="none" opacity="0.75"/>
  <path d="M-50,590 Q350,560 800,580 T1250,565" stroke="#78350F" stroke-width="16" fill="none" opacity="0.85"/>
  <!-- Vibrant Paddy Rice Tillers in Foreground -->
  <g stroke="#22C55E" stroke-width="3" stroke-linecap="round" fill="none">
    <path d="M80,630 C60,540 40,490 25,430 M80,630 C95,530 115,485 130,425 M80,630 L80,410"/>
    <path d="M180,640 C160,550 140,500 125,440 M180,640 C195,540 215,495 230,435 M180,640 L180,420"/>
    <path d="M320,625 C300,535 280,485 265,425 M320,625 C335,525 355,480 370,420 M320,625 L320,405"/>
    <path d="M460,635 C440,545 420,495 405,435 M460,635 C475,535 495,490 510,430 M460,635 L460,415"/>
    <path d="M620,630 C600,540 580,490 565,430 M620,630 C635,530 655,485 670,425 M620,630 L620,410"/>
    <path d="M780,640 C760,550 740,500 725,440 M780,640 C795,540 815,495 830,435 M780,640 L780,420"/>
    <path d="M940,625 C920,535 900,485 885,425 M940,625 C955,525 975,480 990,420 M940,625 L940,405"/>
    <path d="M1080,635 C1060,545 1040,495 1025,435 M1080,635 C1095,535 1115,490 1130,430 M1080,635 L1080,415"/>
  </g>
  <!-- Tamil Nadu Farmer Silhouette in Field inspecting crop panicles -->
  <g transform="translate(640, 360)">
    <!-- Traditional Turban / Headcloth -->
    <ellipse cx="28" cy="18" rx="14" ry="10" fill="#F8FAFC"/>
    <!-- Head -->
    <circle cx="28" cy="25" r="9" fill="#92400E"/>
    <!-- Torso (White cotton shirt / Angavastram) -->
    <path d="M18,34 L38,34 L44,72 L12,72 Z" fill="#F1F5F9"/>
    <!-- Cotton Dhoti / Veshti tied at knees -->
    <path d="M13,72 L43,72 L40,110 L16,110 Z" fill="#F8FAFC"/>
    <!-- Legs in water bed -->
    <path d="M19,110 L19,132 M37,110 L37,132" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Farmer Arm reaching down tenderly to inspect paddy panicle -->
    <path d="M18,44 Q-5,65 -18,85" stroke="#92400E" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="-20" cy="88" r="4" fill="#92400E"/>
  </g>
</svg>
`);

// ---------------------------------------------------------------------------
// 2. FEATURE 1: AgriTwin Aerial Cultivated Agricultural Farmland
// ---------------------------------------------------------------------------
export const FEATURE_SIMULATOR_PHOTO =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80';

export const FEATURE_SIMULATOR_FALLBACK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <defs>
    <linearGradient id="aerialBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#aerialBg)"/>
  <!-- Geometric Farmland Plots from Aerial Drone View -->
  <rect x="20" y="20" width="160" height="110" rx="8" fill="#16A34A" fill-opacity="0.85" stroke="#4ADE80" stroke-width="2"/>
  <rect x="195" y="20" width="185" height="110" rx="8" fill="#0D9488" fill-opacity="0.85" stroke="#2DD4BF" stroke-width="2"/>
  <rect x="20" y="145" width="220" height="135" rx="8" fill="#EAB308" fill-opacity="0.85" stroke="#FDE047" stroke-width="2"/>
  <rect x="255" y="145" width="125" height="135" rx="8" fill="#2563EB" fill-opacity="0.75" stroke="#60A5FA" stroke-width="2"/>
  <!-- Contour Rows -->
  <line x1="30" y1="50" x2="170" y2="50" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
  <line x1="30" y1="80" x2="170" y2="80" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
  <line x1="205" y1="60" x2="370" y2="60" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
  <line x1="205" y1="90" x2="370" y2="90" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
  <!-- Digital Simulation Sensor Node -->
  <circle cx="100" cy="75" r="14" fill="#FFFFFF" fill-opacity="0.9"/>
  <circle cx="100" cy="75" r="7" fill="#2563EB"/>
  <circle cx="280" cy="210" r="14" fill="#FFFFFF" fill-opacity="0.9"/>
  <circle cx="280" cy="210" r="7" fill="#0D9488"/>
</svg>
`);

// ---------------------------------------------------------------------------
// 3. FEATURE 2: SoilWise Rich Soil, Roots & Sprouting Seedling
// ---------------------------------------------------------------------------
export const FEATURE_SOIL_PHOTO =
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80';

export const FEATURE_SOIL_FALLBACK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <defs>
    <linearGradient id="soilSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="richEarth" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5C3D2E"/>
      <stop offset="40%" stop-color="#3A2416"/>
      <stop offset="100%" stop-color="#24150D"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#soilSky)"/>
  <!-- Rich Soil Earth Horizon -->
  <path d="M0,140 Q100,130 200,135 T400,130 L400,300 L0,300 Z" fill="url(#richEarth)"/>
  <!-- Organic Soil Granules & Humus -->
  <g fill="#A16207" opacity="0.6">
    <circle cx="60" cy="180" r="5"/><circle cx="140" cy="210" r="6"/><circle cx="280" cy="190" r="7"/>
    <circle cx="340" cy="240" r="5"/><circle cx="190" cy="260" r="8"/><circle cx="90" cy="250" r="6"/>
  </g>
  <!-- Vigorous Plant Roots Spreading through Soil -->
  <g stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.9">
    <path d="M200,135 Q190,175 160,210 Q145,235 120,265"/>
    <path d="M200,135 Q215,180 235,215 Q255,245 285,270"/>
    <path d="M200,135 L200,240 Q195,260 200,285"/>
    <path d="M180,185 Q150,200 135,225"/>
    <path d="M215,190 Q245,205 260,230"/>
  </g>
  <!-- Vibrant Emergent Green Seedling -->
  <path d="M200,135 Q202,90 200,60" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  <!-- Left Cotyledon Leaf -->
  <path d="M200,85 C165,70 150,95 190,105 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
  <!-- Right True Leaf -->
  <path d="M200,70 C240,55 255,80 210,90 Z" fill="#4ADE80" stroke="#16A34A" stroke-width="1.5"/>
  <circle cx="200" cy="58" r="4" fill="#86EFAC"/>
</svg>
`);

// ---------------------------------------------------------------------------
// 4. FEATURE 3: HarvestGuard Golden Paddy Harvesting & Rice Grains
// ---------------------------------------------------------------------------
export const FEATURE_HARVEST_PHOTO =
  'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80';

export const FEATURE_HARVEST_FALLBACK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <defs>
    <linearGradient id="harvestWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="50%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#harvestWarm)"/>
  <!-- Golden Paddy Panicle Arches -->
  <g stroke="#B45309" stroke-width="3" stroke-linecap="round" fill="none">
    <path d="M60,300 Q100,180 160,80 Q190,40 220,50"/>
    <path d="M140,300 Q170,170 230,90 Q260,60 280,75"/>
    <path d="M220,300 Q240,190 300,110 Q330,85 350,100"/>
  </g>
  <!-- Ripe Rice Grains hanging from panicles -->
  <g fill="#F59E0B" stroke="#78350F" stroke-width="1">
    <ellipse cx="170" cy="75" rx="8" ry="4" transform="rotate(-30 170 75)"/>
    <ellipse cx="190" cy="55" rx="8" ry="4" transform="rotate(-15 190 55)"/>
    <ellipse cx="210" cy="50" rx="8" ry="4" transform="rotate(10 210 50)"/>
    <ellipse cx="230" cy="85" rx="8" ry="4" transform="rotate(-20 230 85)"/>
    <ellipse cx="255" cy="70" rx="8" ry="4" transform="rotate(5 255 70)"/>
    <ellipse cx="275" cy="75" rx="8" ry="4" transform="rotate(25 275 75)"/>
    <ellipse cx="300" cy="105" rx="8" ry="4" transform="rotate(-10 300 105)"/>
    <ellipse cx="325" cy="95" rx="8" ry="4" transform="rotate(15 325 95)"/>
    <ellipse cx="345" cy="102" rx="8" ry="4" transform="rotate(30 345 102)"/>
  </g>
  <!-- Harvested Golden Grains Heap in Foreground -->
  <path d="M0,230 Q120,190 250,210 T400,200 L400,300 L0,300 Z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
  <ellipse cx="200" cy="270" rx="140" ry="25" fill="#F59E0B" opacity="0.6"/>
</svg>
`);

// ---------------------------------------------------------------------------
// 5. FEATURE 4: MarketMind Agricultural Wholesale Mandi & Fresh Produce
// ---------------------------------------------------------------------------
export const FEATURE_MARKET_PHOTO =
  'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=600&q=80';

export const FEATURE_MARKET_FALLBACK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <defs>
    <linearGradient id="mandiBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#mandiBg)"/>
  <!-- Mandi Covered Shed Roof Structure -->
  <path d="M20,60 L380,60 L350,110 L50,110 Z" fill="#1E40AF" opacity="0.85"/>
  <line x1="70" y1="110" x2="70" y2="280" stroke="#64748B" stroke-width="6"/>
  <line x1="330" y1="110" x2="330" y2="280" stroke="#64748B" stroke-width="6"/>
  <!-- Produce Stacking Crates (Vegetables, Grains, Fruits) -->
  <rect x="60" y="190" width="80" height="55" rx="5" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
  <rect x="150" y="190" width="80" height="55" rx="5" fill="#10B981" stroke="#047857" stroke-width="2"/>
  <rect x="240" y="190" width="80" height="55" rx="5" fill="#F59E0B" stroke="#D97706" stroke-width="2"/>
  <rect x="100" y="140" width="85" height="50" rx="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/>
  <rect x="195" y="140" width="85" height="50" rx="5" fill="#8B5CF6" stroke="#6D28D9" stroke-width="2"/>
  <!-- Live Price Ticker Display Board -->
  <rect x="90" y="75" width="220" height="30" rx="6" fill="#0F172A"/>
  <text x="105" y="95" fill="#38BDF8" font-family="system-ui, monospace" font-size="11" font-weight="bold">THANJAVUR MANDI • ₹2,250/q ▲</text>
</svg>
`);

// ---------------------------------------------------------------------------
// Reusable Resilient Image Component with Automatic Graceful Fallback
// ---------------------------------------------------------------------------
export interface AgriImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function AgriImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy'
}: AgriImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}
