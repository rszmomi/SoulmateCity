// Function to convert SVG string to Base64 Data URI
const svgToDataUri = (svgString: string) => {
  const base64 = btoa(unescape(encodeURIComponent(svgString)));
  return `data:image/svg+xml;base64,${base64}`;
};

// --- SVG Templates & Components ---

const createBaseSVG = (defs: string, content: string) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  ${defs}
  ${content}
</svg>`;

// Updated Gradients: Bright, Light, "Dopamine" Colors
const Gradients = {
  // Was blueNight -> Now "Morning Sky"
  blueBright: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#e0f2fe;stop-opacity:1" /><stop offset="100%" style="stop-color:#bae6fd;stop-opacity:1" /></linearGradient>`,
  // Was redImperial -> Now "Sakura Pink"
  redLight: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#fff1f2;stop-opacity:1" /><stop offset="100%" style="stop-color:#fecaca;stop-opacity:1" /></linearGradient>`,
  // Was greenNature -> Now "Fresh Mint"
  greenLight: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#ecfdf5;stop-opacity:1" /><stop offset="100%" style="stop-color:#a7f3d0;stop-opacity:1" /></linearGradient>`,
  // Was goldSunrise -> Now "Warm Sunshine"
  goldLight: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#fffbeb;stop-opacity:1" /><stop offset="100%" style="stop-color:#fde68a;stop-opacity:1" /></linearGradient>`,
  // Was cyanLake -> Now "Crystal Water"
  cyanLight: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#ecfeff;stop-opacity:1" /><stop offset="100%" style="stop-color:#cffafe;stop-opacity:1" /></linearGradient>`,
  // Was purpleModern -> Now "Lavender Dream"
  purpleLight: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#f5f3ff;stop-opacity:1" /><stop offset="100%" style="stop-color:#ddd6fe;stop-opacity:1" /></linearGradient>`,
  // Was oceanBlue -> Now "Breezy Bay"
  oceanLight: `<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#eff6ff;stop-opacity:1" /><stop offset="100%" style="stop-color:#bfdbfe;stop-opacity:1" /></linearGradient>`,
};

// --- City Specific Landmarks (Colors updated to match lighter themes) ---

// Beijing: Forbidden City style roofs
const beijingContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <path d="M100 600 L150 450 L650 450 L700 600 Z" fill="#fca5a5"/> <!-- Light Red -->
  <rect x="200" y="450" width="400" height="150" fill="#ef4444" opacity="0.6"/>
  <path d="M150 450 L400 300 L650 450" fill="#fcd34d"/> <!-- Roof Gold -->
  <path d="M250 300 L400 200 L550 300" fill="#fbbf24"/> <!-- Top Roof -->
  <circle cx="150" cy="150" r="40" fill="#fef3c7" opacity="0.8"/> <!-- Sun -->
`;

// Shanghai: Skyline (Pearl Tower)
const shanghaiContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <circle cx="650" cy="100" r="30" fill="#fcd34d" opacity="0.6"/>
  <path d="M100 600 V 400 H 200 V 600 Z" fill="#818cf8" opacity="0.5"/>
  <path d="M600 600 V 350 H 700 V 600 Z" fill="#6366f1" opacity="0.5"/>
  <!-- Pearl Tower -->
  <line x1="400" y1="600" x2="400" y2="250" stroke="#d8b4fe" stroke-width="12"/>
  <circle cx="400" cy="450" r="35" fill="#e9d5ff"/>
  <circle cx="400" cy="250" r="25" fill="#e9d5ff"/>
  <line x1="400" y1="250" x2="400" y2="150" stroke="#d8b4fe" stroke-width="5"/>
`;

// Guangzhou: Canton Tower (Hourglass)
const guangzhouContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <path d="M0 600 L800 600 L800 500 Q 400 450 0 500 Z" fill="#7dd3fc" opacity="0.4"/>
  <!-- Tower -->
  <path d="M350 600 Q 380 400 360 200 L 440 200 Q 420 400 450 600" fill="none" stroke="#f0abfc" stroke-width="8"/>
  <line x1="360" y1="200" x2="360" y2="150" stroke="#f0abfc" stroke-width="3"/>
  <ellipse cx="400" cy="350" rx="30" ry="100" fill="none" stroke="#e879f9" stroke-width="2" opacity="0.3"/>
  <circle cx="600" cy="150" r="40" fill="#fef3c7" opacity="0.8"/>
`;

// Shenzhen: Spring Bamboo / Tech
const shenzhenContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <!-- Buildings -->
  <path d="M100 600 L150 300 L200 600" fill="#7dd3fc" opacity="0.6"/>
  <path d="M600 600 L650 350 L700 600" fill="#38bdf8" opacity="0.6"/>
  <!-- Spring Bamboo -->
  <path d="M350 600 Q 380 300 400 100 Q 420 300 450 600" fill="#e0f2fe" opacity="0.9"/>
  <path d="M350 600 Q 380 300 400 100" fill="none" stroke="#0ea5e9" stroke-width="2" opacity="0.3"/>
`;

// Chengdu: Panda & Bamboo
const chengduContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect x="50" y="200" width="10" height="400" fill="#bef264"/>
  <rect x="100" y="150" width="15" height="450" fill="#a3e635"/>
  <rect x="700" y="250" width="12" height="350" fill="#bef264"/>
  <!-- Panda Face -->
  <circle cx="400" cy="350" r="120" fill="white" stroke="#f3f4f6" stroke-width="4"/>
  <circle cx="350" cy="320" r="35" fill="#374151"/> <!-- Eye L -->
  <circle cx="450" cy="320" r="35" fill="#374151"/> <!-- Eye R -->
  <ellipse cx="400" cy="380" rx="40" ry="30" fill="#374151"/> <!-- Nose -->
  <circle cx="320" cy="250" r="40" fill="#374151"/> <!-- Ear L -->
  <circle cx="480" cy="250" r="40" fill="#374151"/> <!-- Ear R -->
`;

// Hangzhou: West Lake & Pagoda
const hangzhouContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <path d="M0 400 Q 400 300 800 400 V 600 H 0 Z" fill="#6ee7b7" opacity="0.4"/>
  <rect y="500" width="800" height="100" fill="#34d399" opacity="0.5"/>
  <!-- Leifeng Pagoda style -->
  <path d="M380 400 L420 400 L400 320 Z" fill="#d97706" opacity="0.7"/>
  <path d="M370 400 L430 400 L400 350 Z" fill="#f59e0b" opacity="0.7"/>
  <path d="M360 400 L440 400 L400 380 Z" fill="#fbbf24" opacity="0.7"/>
  <circle cx="600" cy="150" r="30" fill="#fef3c7" opacity="0.8"/>
`;

// Chongqing: Mountains & Stilt Houses/Bridges
const chongqingContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <!-- Mountains -->
  <path d="M0 600 L 200 300 L 400 600" fill="#94a3b8" opacity="0.6"/>
  <path d="M300 600 L 500 200 L 700 600" fill="#cbd5e1" opacity="0.6"/>
  <!-- Bridge/Rail -->
  <path d="M0 450 Q 400 550 800 400" fill="none" stroke="#fbbf24" stroke-width="8"/>
  <rect x="380" y="480" width="40" height="120" fill="#64748b"/>
`;

// Wuhan: Yellow Crane Tower
const wuhanContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect y="500" width="800" height="100" fill="#7dd3fc" opacity="0.6"/> <!-- Yangtze River -->
  <!-- Tower -->
  <path d="M300 500 L500 500 L400 200 Z" fill="#fcd34d"/>
  <path d="M320 400 H 480" stroke="#d97706" stroke-width="5"/>
  <path d="M350 300 H 450" stroke="#d97706" stroke-width="5"/>
  <path d="M300 500 Q 250 480 300 450" fill="none" stroke="#fbbf24" stroke-width="5"/> <!-- Eaves -->
  <path d="M500 500 Q 550 480 500 450" fill="none" stroke="#fbbf24" stroke-width="5"/>
`;

// Xi'an: Bell Tower / Wall
const xianContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <!-- City Wall -->
  <rect x="0" y="500" width="800" height="100" fill="#a8a29e"/>
  <rect x="50" y="500" width="20" height="20" fill="#78716c"/>
  <rect x="150" y="500" width="20" height="20" fill="#78716c"/>
  <rect x="250" y="500" width="20" height="20" fill="#78716c"/>
  <!-- Bell Tower -->
  <rect x="300" y="400" width="200" height="100" fill="#b45309" opacity="0.8"/>
  <path d="M280 400 L520 400 L400 300 Z" fill="#4ade80" opacity="0.6"/> <!-- Roof Green -->
  <path d="M350 300 L450 300 L400 250 Z" fill="#fcd34d"/> <!-- Gold Top -->
`;

// Suzhou: Gardens / Gate of Orient
const suzhouContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <!-- Gate of Orient -->
  <path d="M300 600 L300 200 Q 400 150 500 200 L 500 600 L 450 600 L 450 400 Q 400 350 350 400 L 350 600 Z" fill="#94a3b8" opacity="0.5"/>
  <!-- Water -->
  <path d="M0 550 Q 200 500 400 550 T 800 550" fill="none" stroke="#bae6fd" stroke-width="2"/>
  <!-- Bridge -->
  <path d="M100 600 Q 200 550 300 600" fill="none" stroke="#cbd5e1" stroke-width="5"/>
`;

// Changsha: Orange Isle Head
const changshaContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect y="400" width="800" height="200" fill="#fdba74" opacity="0.3"/>
  <!-- Mao Statue Abstract -->
  <path d="M300 600 Q 300 400 400 350 Q 500 400 500 600" fill="#fca5a5" opacity="0.8"/>
  <circle cx="400" cy="350" r="50" fill="#fca5a5" opacity="0.9"/>
  <!-- Fireworks -->
  <circle cx="200" cy="150" r="5" fill="#fda4af"/>
  <circle cx="600" cy="200" r="5" fill="#fda4af"/>
`;

// Coastal City (Qingdao, Xiamen, Zhuhai, Dalian, Ningbo)
const coastalContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect y="400" width="800" height="200" fill="#7dd3fc" opacity="0.5"/>
  <path d="M0 400 Q 200 380 400 400 T 800 400" fill="#e0f2fe" opacity="0.7"/>
  <!-- Sailboat -->
  <path d="M500 380 L500 200 L600 350 Z" fill="white"/>
  <path d="M480 400 L620 400 Q 550 450 480 400 Z" fill="#f1f5f9"/>
`;

// General Modern City (Nanjing, Tianjin, Zhengzhou, Hefei, Foshan, Dongguan, Wuxi, Changzhou)
const modernCityContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <path d="M100 600 V 300 H 200 V 600 Z" fill="#cbd5e1" opacity="0.6"/>
  <path d="M250 600 V 200 H 350 V 600 Z" fill="#94a3b8" opacity="0.5"/>
  <path d="M400 600 V 400 H 500 V 600 Z" fill="#64748b" opacity="0.4"/>
  <path d="M600 600 V 250 H 700 V 600 Z" fill="#94a3b8" opacity="0.6"/>
  <circle cx="100" cy="100" r="50" fill="white" opacity="0.3"/>
`;

// Historical/Cultural City (Luoyang, Jinan, Taiyuan, Shijiazhuang)
const historicalContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <!-- Mountain Background -->
  <path d="M0 600 L 300 300 L 600 600" fill="#d6d3d1" opacity="0.5"/>
  <!-- Pavilion -->
  <rect x="300" y="450" width="200" height="150" fill="#d97706" opacity="0.8"/>
  <path d="M250 450 L 550 450 L 400 350 Z" fill="#f59e0b" opacity="0.9"/>
`;

// Nature/Chill City (Dali, Kunming, Guiyang, Nanning)
const natureContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <path d="M0 600 Q 400 400 800 600" fill="#86efac" opacity="0.5"/>
  <circle cx="600" cy="150" r="40" fill="#fef3c7" opacity="0.9"/>
  <!-- Trees -->
  <path d="M100 600 L120 500 L140 600" fill="#4ade80"/>
  <circle cx="120" cy="500" r="30" fill="#86efac"/>
  <path d="M700 600 L720 500 L740 600" fill="#4ade80"/>
  <circle cx="720" cy="500" r="30" fill="#86efac"/>
`;

// Snow City (Harbin, Changchun, Shenyang)
const snowContent = `
  <rect width="800" height="600" fill="url(#bg)"/>
  <!-- Snow Ground -->
  <rect y="500" width="800" height="100" fill="white"/>
  <!-- Onion Dome (Russian Style) -->
  <rect x="350" y="400" width="100" height="200" fill="#7dd3fc"/>
  <path d="M350 400 Q 330 300 400 250 Q 470 300 450 400" fill="#38bdf8"/>
  <line x1="400" y1="250" x2="400" y2="200" stroke="#fcd34d" stroke-width="5"/>
  <!-- Snowflakes -->
  <circle cx="100" cy="100" r="5" fill="white"/>
  <circle cx="300" cy="50" r="5" fill="white"/>
  <circle cx="600" cy="150" r="5" fill="white"/>
`;


const SVGs: Record<string, string> = {
  // Tier 1
  "北京": createBaseSVG(Gradients.redLight, beijingContent),
  "上海": createBaseSVG(Gradients.purpleLight, shanghaiContent),
  "广州": createBaseSVG(Gradients.blueBright, guangzhouContent),
  "深圳": createBaseSVG(Gradients.oceanLight, shenzhenContent),
  // New Tier 1
  "成都": createBaseSVG(Gradients.greenLight, chengduContent),
  "杭州": createBaseSVG(Gradients.greenLight, hangzhouContent),
  "重庆": createBaseSVG(Gradients.blueBright, chongqingContent),
  "武汉": createBaseSVG(Gradients.goldLight, wuhanContent),
  "西安": createBaseSVG(Gradients.goldLight, xianContent),
  "苏州": createBaseSVG(Gradients.greenLight, suzhouContent),
  "南京": createBaseSVG(Gradients.redLight, modernCityContent), // Capital vibe
  "长沙": createBaseSVG(Gradients.redLight, changshaContent),
  "郑州": createBaseSVG(Gradients.goldLight, modernCityContent),
  "天津": createBaseSVG(Gradients.blueBright, modernCityContent), // Port/Modern
  "青岛": createBaseSVG(Gradients.oceanLight, coastalContent),
  "宁波": createBaseSVG(Gradients.oceanLight, coastalContent),
  "佛山": createBaseSVG(Gradients.goldLight, modernCityContent), // Industry
  "东莞": createBaseSVG(Gradients.purpleLight, modernCityContent), // Tech/Factory
  "合肥": createBaseSVG(Gradients.blueBright, modernCityContent), // Tech
  // Tier 2 - Coastal/Water
  "珠海": createBaseSVG(Gradients.cyanLight, coastalContent),
  "大连": createBaseSVG(Gradients.oceanLight, coastalContent),
  "厦门": createBaseSVG(Gradients.cyanLight, coastalContent),
  "泉州": createBaseSVG(Gradients.goldLight, coastalContent),
  "烟台": createBaseSVG(Gradients.oceanLight, coastalContent),
  "威海": createBaseSVG(Gradients.oceanLight, coastalContent), 
  "温州": createBaseSVG(Gradients.goldLight, modernCityContent),
  "福州": createBaseSVG(Gradients.greenLight, modernCityContent),
  "海口": createBaseSVG(Gradients.cyanLight, coastalContent),
  // Tier 2 - North/Cold
  "哈尔滨": createBaseSVG(Gradients.blueBright, snowContent),
  "长春": createBaseSVG(Gradients.blueBright, snowContent),
  "沈阳": createBaseSVG(Gradients.redLight, snowContent),
  // Tier 2 - Nature/West
  "昆明": createBaseSVG(Gradients.greenLight, natureContent),
  "大理": createBaseSVG(Gradients.cyanLight, natureContent),
  "贵阳": createBaseSVG(Gradients.greenLight, natureContent),
  "南宁": createBaseSVG(Gradients.greenLight, natureContent),
  // Tier 2 - Central/East
  "济南": createBaseSVG(Gradients.goldLight, historicalContent),
  "洛阳": createBaseSVG(Gradients.redLight, historicalContent),
  "太原": createBaseSVG(Gradients.goldLight, historicalContent),
  "石家庄": createBaseSVG(Gradients.goldLight, modernCityContent),
  "南昌": createBaseSVG(Gradients.redLight, modernCityContent),
  "无锡": createBaseSVG(Gradients.greenLight, suzhouContent), // Similar to Suzhou
  "常州": createBaseSVG(Gradients.blueBright, modernCityContent),
  "南通": createBaseSVG(Gradients.oceanLight, modernCityContent),
  "嘉兴": createBaseSVG(Gradients.greenLight, suzhouContent),
  "绍兴": createBaseSVG(Gradients.greenLight, suzhouContent),
  "金华": createBaseSVG(Gradients.goldLight, modernCityContent),
  "台州": createBaseSVG(Gradients.oceanLight, coastalContent),
  "潍坊": createBaseSVG(Gradients.blueBright, modernCityContent),
  "临沂": createBaseSVG(Gradients.goldLight, modernCityContent),
  "保定": createBaseSVG(Gradients.goldLight, modernCityContent),
  "徐州": createBaseSVG(Gradients.redLight, historicalContent),
  "惠州": createBaseSVG(Gradients.greenLight, coastalContent),
};

export const CITY_IMAGES: Record<string, string> = Object.entries(SVGs).reduce((acc, [name, svg]) => {
  acc[name] = svgToDataUri(svg);
  return acc;
}, {} as Record<string, string>);
