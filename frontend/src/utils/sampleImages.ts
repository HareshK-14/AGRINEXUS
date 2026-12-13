/**
 * Sample Agricultural Visualizations for AgriNexus AI
 * Encoded safely as valid W3C SVG Data URLs using encodeURIComponent
 * Guaranteed to render across all modern browsers without XML parse errors.
 */

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const SAMPLE_FIELD_IMAGE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#07131D"/>
      <stop offset="40%" stop-color="#10242F"/>
      <stop offset="100%" stop-color="#1A3845"/>
    </linearGradient>
    <linearGradient id="deltaSoil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A2C1D"/>
      <stop offset="60%" stop-color="#261C12"/>
      <stop offset="100%" stop-color="#160F0A"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#skyGrad)"/>
  <!-- Distant Delta Horizon & Coconut Palms -->
  <path d="M0,210 Q120,195 250,205 T600,198 L600,400 L0,400 Z" fill="#0A2521" opacity="0.8"/>
  <g stroke="#0AA779" stroke-width="1.5" opacity="0.6">
    <line x1="50" y1="205" x2="50" y2="175"/>
    <circle cx="50" cy="172" r="8" fill="#0AA779" opacity="0.5"/>
    <line x1="180" y1="202" x2="180" y2="170"/>
    <circle cx="180" cy="168" r="9" fill="#0AA779" opacity="0.5"/>
    <line x1="420" y1="204" x2="420" y2="174"/>
    <circle cx="420" cy="171" r="8" fill="#0AA779" opacity="0.5"/>
    <line x1="520" y1="200" x2="520" y2="168"/>
    <circle cx="520" cy="165" r="9" fill="#0AA779" opacity="0.5"/>
  </g>
  <!-- Plowed Alluvial Delta Soil Bed -->
  <path d="M0,235 Q180,215 360,230 T600,220 L600,400 L0,400 Z" fill="url(#deltaSoil)"/>
  <!-- Field Ridges & Furrows -->
  <path d="M-20,270 Q160,240 380,265 T620,250" stroke="#1D150E" stroke-width="8" fill="none"/>
  <path d="M-20,310 Q200,275 420,305 T620,290" stroke="#1D150E" stroke-width="10" fill="none"/>
  <path d="M-20,360 Q220,320 460,355 T620,340" stroke="#150E09" stroke-width="14" fill="none"/>
  <!-- Water Moisture Sheen -->
  <ellipse cx="210" cy="285" rx="110" ry="16" fill="#35D4E8" opacity="0.18"/>
  <ellipse cx="430" cy="330" rx="140" ry="20" fill="#35D4E8" opacity="0.15"/>
  <!-- Young Emergent Tillers -->
  <g stroke="#39DDB0" stroke-width="2.5" stroke-linecap="round">
    <path d="M80,265 L80,245 M80,265 L72,248 M80,265 L88,249"/>
    <path d="M150,255 L150,235 M150,255 L142,238 M150,255 L158,239"/>
    <path d="M280,260 L280,240 M280,260 L272,243 M280,260 L288,244"/>
    <path d="M370,250 L370,230 M370,250 L362,233 M370,250 L378,234"/>
    <path d="M490,265 L490,245 M490,265 L482,248 M490,265 L498,249"/>
    <path d="M120,315 L120,290 M120,315 L110,294 M120,315 L130,295"/>
    <path d="M320,320 L320,292 M320,320 L310,296 M320,320 L330,297"/>
    <path d="M510,310 L510,285 M510,310 L500,289 M510,310 L520,290"/>
  </g>
  <!-- Information Label Overlay -->
  <rect x="24" y="24" width="370" height="62" rx="12" fill="#07131D" fill-opacity="0.88" stroke="#0AA779" stroke-width="1.5"/>
  <text x="40" y="48" fill="#39DDB0" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" letter-spacing="0.5">AGRIVISION AI • CAUVERY DELTA ALLUVIUM</text>
  <text x="40" y="70" fill="#A7B8C7" font-family="system-ui, sans-serif" font-size="11">Residual Moisture: 58.5% | Organic Darkness: 71 | Stubble: 22.4%</text>
</svg>
`);

export const SAMPLE_BASELINE_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#081824"/>
      <stop offset="50%" stop-color="#10242F"/>
      <stop offset="100%" stop-color="#142B35"/>
    </linearGradient>
    <linearGradient id="soilB" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#342517"/>
      <stop offset="60%" stop-color="#23170E"/>
      <stop offset="100%" stop-color="#140D08"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#skyB)"/>
  <!-- Field Horizon -->
  <path d="M0,215 Q150,195 300,210 T600,200 L600,400 L0,400 Z" fill="url(#soilB)"/>
  <path d="M0,250 Q200,230 400,245 T600,235 L600,400 L0,400 Z" fill="#1C120B" opacity="0.75"/>
  <!-- Standing Water Sheen for SRI transplanting -->
  <ellipse cx="190" cy="280" rx="100" ry="16" fill="#35D4E8" opacity="0.22"/>
  <ellipse cx="440" cy="300" rx="120" ry="18" fill="#35D4E8" opacity="0.20"/>
  <!-- Young Seedling Hills (Day 12) -->
  <g stroke="#39DDB0" stroke-width="2.5" stroke-linecap="round">
    <path d="M80,260 Q75,235 65,220 M80,260 Q85,235 95,222 M80,260 L80,210"/>
    <path d="M160,250 Q155,225 145,210 M160,250 Q165,225 175,212 M160,250 L160,200"/>
    <path d="M250,265 Q245,240 235,225 M250,265 Q255,240 265,227 M250,265 L250,215"/>
    <path d="M340,255 Q335,230 325,215 M340,255 Q345,230 355,217 M340,255 L340,205"/>
    <path d="M440,270 Q435,245 425,230 M440,270 Q445,245 455,232 M440,270 L440,220"/>
    <path d="M520,250 Q515,225 505,210 M520,250 Q525,225 535,212 M520,250 L520,200"/>
  </g>
  <!-- Foreground Seedling Row -->
  <g stroke="#0AA779" stroke-width="3.5" stroke-linecap="round">
    <path d="M120,335 Q110,298 95,280 M120,335 Q130,298 145,282 M120,335 L120,270"/>
    <path d="M290,345 Q280,308 265,290 M290,345 Q300,308 315,292 M290,345 L290,280"/>
    <path d="M480,340 Q470,303 455,285 M480,340 Q490,303 505,287 M480,340 L480,275"/>
  </g>
  <!-- Overlay Badge -->
  <rect x="24" y="24" width="360" height="62" rx="12" fill="#07131D" fill-opacity="0.90" stroke="#39DDB0" stroke-width="1.5"/>
  <text x="40" y="48" fill="#39DDB0" font-family="system-ui, sans-serif" font-size="13" font-weight="bold">STAGE A • DAY 12 SEEDLING ESTABLISHMENT</text>
  <text x="40" y="70" fill="#A7B8C7" font-family="system-ui, sans-serif" font-size="11">Canopy Coverage: 18.5% | Plant Vigor: Baseline Normal</text>
</svg>
`);

export const SAMPLE_CURRENT_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#061A1D"/>
      <stop offset="50%" stop-color="#0A2521"/>
      <stop offset="100%" stop-color="#0E332D"/>
    </linearGradient>
    <linearGradient id="soilC" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#24382A"/>
      <stop offset="50%" stop-color="#1A2D20"/>
      <stop offset="100%" stop-color="#121F17"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#skyC)"/>
  <!-- Dense Vegetative Field Horizon -->
  <path d="M0,195 Q140,180 280,190 T600,185 L600,400 L0,400 Z" fill="url(#soilC)"/>
  <!-- Dense Multi-Tiller Clumps (Day 45 Active Tillering) -->
  <g stroke="#0AA779" stroke-width="3" stroke-linecap="round" fill="none">
    <!-- Hill 1 -->
    <path d="M90,320 C70,240 50,200 40,165 M90,320 C110,230 130,195 145,160 M90,320 C85,220 90,175 92,145"/>
    <path d="M90,320 C60,250 45,215 30,190 M90,320 C120,245 140,210 155,185"/>
    <!-- Hill 2 -->
    <path d="M230,310 C210,230 190,190 180,155 M230,310 C250,225 270,185 285,150 M230,310 C225,215 230,170 232,140"/>
    <path d="M230,310 C200,240 185,205 170,180 M230,310 C260,235 280,200 295,175"/>
    <!-- Hill 3 -->
    <path d="M380,320 C360,240 340,195 330,160 M380,320 C400,230 420,190 435,155 M380,320 C375,220 380,175 382,145"/>
    <path d="M380,320 C350,245 335,210 320,185 M380,320 C410,240 430,205 445,180"/>
    <!-- Hill 4 -->
    <path d="M510,315 C490,235 470,195 460,160 M510,315 C530,225 550,185 565,155 M510,315 C505,215 510,170 512,140"/>
    <path d="M510,315 C480,240 465,205 450,180 M510,315 C540,235 560,200 575,175"/>
  </g>
  <!-- Foreground Vibrant Tillers -->
  <g stroke="#39DDB0" stroke-width="3.5" stroke-linecap="round" fill="none">
    <path d="M160,370 C130,280 100,230 85,185 M160,370 C190,270 220,220 240,180 M160,370 C155,255 160,200 162,165"/>
    <path d="M330,380 C300,290 270,240 255,195 M330,380 C360,280 390,230 410,190 M330,380 C325,265 330,210 332,175"/>
    <path d="M470,375 C440,285 410,235 395,190 M470,375 C500,275 530,225 550,185 M470,375 C465,260 470,205 472,170"/>
  </g>
  <!-- Overlay Badge -->
  <rect x="24" y="24" width="370" height="62" rx="12" fill="#07131D" fill-opacity="0.90" stroke="#0AA779" stroke-width="1.5"/>
  <text x="40" y="48" fill="#39DDB0" font-family="system-ui, sans-serif" font-size="13" font-weight="bold">STAGE B • DAY 45 ACTIVE TILLERING (DAS)</text>
  <text x="40" y="70" fill="#A7B8C7" font-family="system-ui, sans-serif" font-size="11">Canopy Coverage: 68.2% | Growth Delta: +49.7% Expansion</text>
</svg>
`);

export const SAMPLE_LEAF_PEST_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="leafBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0B1B27"/>
      <stop offset="100%" stop-color="#07131D"/>
    </linearGradient>
    <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1B4D3E"/>
      <stop offset="50%" stop-color="#2D6A4F"/>
      <stop offset="100%" stop-color="#1B4D3E"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#leafBg)"/>
  <!-- Rice Leaf Blade (Angled macro view) -->
  <path d="M20,240 C120,210 260,190 580,160 C580,210 460,250 20,280 Z" fill="url(#bladeGrad)" stroke="#40916C" stroke-width="3"/>
  <!-- Leaf Central Vein -->
  <path d="M20,260 C120,230 260,210 580,185" stroke="#52B788" stroke-width="3" fill="none"/>
  <!-- Spindle-shaped Blast Lesion 1 (Classic Pyricularia oryzae hallmark) -->
  <g transform="translate(200, 215) rotate(-8)">
    <!-- Outer brown necrotic border -->
    <ellipse cx="0" cy="0" rx="42" ry="14" fill="#6C4A28" stroke="#3A2410" stroke-width="2"/>
    <!-- Yellow chlorotic halo -->
    <ellipse cx="0" cy="0" rx="35" ry="11" fill="#B58941" opacity="0.8"/>
    <!-- Grey sporulating center -->
    <ellipse cx="0" cy="0" rx="22" ry="7" fill="#D3D3D3" stroke="#8C8C8C" stroke-width="1"/>
  </g>
  <!-- Spindle-shaped Blast Lesion 2 -->
  <g transform="translate(370, 195) rotate(-6)">
    <ellipse cx="0" cy="0" rx="50" ry="16" fill="#6C4A28" stroke="#3A2410" stroke-width="2"/>
    <ellipse cx="0" cy="0" rx="42" ry="12" fill="#B58941" opacity="0.85"/>
    <ellipse cx="0" cy="0" rx="26" ry="8" fill="#D3D3D3" stroke="#8C8C8C" stroke-width="1"/>
  </g>
  <!-- Smaller emerging lesion -->
  <g transform="translate(480, 180) rotate(-5)">
    <ellipse cx="0" cy="0" rx="24" ry="9" fill="#6C4A28" stroke="#3A2410" stroke-width="1.5"/>
    <ellipse cx="0" cy="0" rx="14" ry="5" fill="#D3D3D3"/>
  </g>
  <!-- Screening Label -->
  <rect x="24" y="24" width="370" height="62" rx="12" fill="#07131D" fill-opacity="0.92" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="40" y="48" fill="#F59E0B" font-family="system-ui, sans-serif" font-size="13" font-weight="bold">AI SCREENING • SPINDLE BLAST LESIONS</text>
  <text x="40" y="70" fill="#A7B8C7" font-family="system-ui, sans-serif" font-size="11">Confidence: 88.5% | Diagnostic: Pyricularia oryzae</text>
</svg>
`);
