/**
 * ============================================================================
 * KIBLA2LAB — MASTER INVENTORY, VENUES & SITE CONFIGURATION
 * ============================================================================
 * Edit this file to update equipment items, add real product/venue photos,
 * adjust specifications, or change contact information.
 *
 * HOW TO ADD REAL PHOTOS LATER:
 * 1. Place your image files in `public/images/equipment/` or `public/images/venues/`
 *    (e.g., `public/images/equipment/leica-scanner.jpg`).
 * 2. Set the `image` property on any item or venue to `'/images/equipment/leica-scanner.jpg'`
 *    (or any full https:// image URL).
 * 3. When `image` is omitted or empty, a crisp category-coded visual placeholder
 *    renders automatically.
 * ============================================================================
 */

export type Language = 'sl' | 'en';

export interface LocalizedText {
  sl: string;
  en: string;
}

export type CategoryId =
  | '3d-scanning'
  | 'cameras-video'
  | 'displays-projection'
  | 'audio-microphones'
  | 'lighting-production';

export interface EquipmentCategory {
  id: CategoryId;
  code: string;
  name: LocalizedText;
  description: LocalizedText;
}

export interface EquipmentItem {
  /** Unique slug identifier */
  id: string;
  /** Matches one of the CategoryId values above */
  categoryId: CategoryId;
  /** Brand or manufacturer label shown above the item title */
  brand: string;
  /** Bilingual item name */
  name: LocalizedText;
  /** Concise 1-line summary */
  summary: LocalizedText;
  /** 2–3 compact technical specification tags */
  specs: {
    sl: string[];
    en: string[];
  };
  /**
   * Optional path or URL to a real photo (16:9 recommended).
   * Example: '/images/equipment/canon-xa75.jpg'
   */
  image?: string;
  /**
   * Set to `true` for specialized gear that can only be operated
   * together with a KIBLA2LAB technician (shows high-contrast badge).
   */
  requiresTechnician?: boolean;
  /** Optional quantity or availability note (e.g., "Več enot" / "Multiple units") */
  availabilityTag?: LocalizedText;
  /** Extra search terms (models, synonyms) matched in both SL & EN */
  keywords: string[];
}

export interface VenueSpace {
  id: string;
  code: LocalizedText;
  name: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  address: string;
  area: LocalizedText;
  capacity: LocalizedText;
  idealFor: {
    sl: string[];
    en: string[];
  };
  /**
   * Optional path or URL to a real venue photograph.
   * Example: '/images/venues/kibla-portal.jpg'
   */
  image?: string;
  imagePlaceholderLabel: LocalizedText;
}

export const SITE_CONFIG = {
  brandName: 'KIBLA2LAB',
  parentName: 'KID KIBLA',
  parentUrl: 'http://www.kibla.org/',
  labReferenceUrl: 'http://www.kibla.org/lab/',
  /** Replace with official KIBLA2LAB phone & email */
  phoneDisplay: '+386 (0)2 229 40 11',
  phoneHref: 'tel:+38622294011',
  email: 'lab@kibla.org',
  location: {
    sl: 'Maribor, Slovenija — Valvasorjeva ulica 40 & Ulica kneza Koclja 9',
    en: 'Maribor, Slovenia — Valvasorjeva ulica 40 & Ulica kneza Koclja 9',
  },
  coordinates: '46.5547° N, 15.6459° E',
} as const;

export const CATEGORIES: EquipmentCategory[] = [
  {
    id: '3d-scanning',
    code: '01',
    name: {
      sl: '3D skeniranje in prostor',
      en: '3D Scanning & Spatial',
    },
    description: {
      sl: 'Visokonatančno prostorsko zajemanje, digitalizacija dediščine in 3D modeliranje.',
      en: 'High-precision spatial capture, heritage digitization, and 3D modeling systems.',
    },
  },
  {
    id: 'cameras-video',
    code: '02',
    name: {
      sl: 'Kamere in video',
      en: 'Cameras & Video',
    },
    description: {
      sl: 'Profesionalne 4K video kamere, kinematografski sistemi in stabilizacija.',
      en: 'Professional 4K camcorders, cinema cameras, and fluid-head stabilization.',
    },
  },
  {
    id: 'displays-projection',
    code: '03',
    name: {
      sl: 'Zasloni, TV in projekcija',
      en: 'Displays, TVs & Projection',
    },
    description: {
      sl: 'Galerijski zasloni velikih formatov, komercialni 4K TV-ji in laserski projektorji.',
      en: 'Large-format gallery displays, commercial 4K TVs, and high-lumen laser projection.',
    },
  },
  {
    id: 'audio-microphones',
    code: '04',
    name: {
      sl: 'Zvok in mikrofoni',
      en: 'Audio & Microphones',
    },
    description: {
      sl: 'Brezžični mikrofonski sistemi, usmerjeni mikrofoni, mešalne mize in ozvočenje.',
      en: 'Wireless lavalier systems, shotgun booms, digital mixers, and active PA audio.',
    },
  },
  {
    id: 'lighting-production',
    code: '05',
    name: {
      sl: 'Osvetlitev in dodatki',
      en: 'Lighting & Production Gear',
    },
    description: {
      sl: 'Studijska LED osvetlitev, odrski DMX reflektorji in produkcijska podpora.',
      en: 'Studio bi-color LED panels, DMX stage lighting, and production rigging.',
    },
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  // ── 01. 3D SCANNING & SPATIAL ─────────────────────────────────────────────
  {
    id: 'leica-3d-laser-scanner',
    categoryId: '3d-scanning',
    brand: 'Leica Geosystems',
    name: {
      sl: 'Leica 3D laserski skener',
      en: 'Leica 3D Laser Scanner',
    },
    summary: {
      sl: 'Visokonatančni terestrični LiDAR skener za arhitekturne prostore, razstave in kulturno dediščino.',
      en: 'High-precision terrestrial LiDAR scanner for architectural spaces, exhibitions, and heritage.',
    },
    specs: {
      sl: ['Terestrični LiDAR', 'Milimetrska natančnost', '360° oblak točk'],
      en: ['Terrestrial LiDAR', 'Millimeter accuracy', '360° point cloud'],
    },
    image: '/images/equipment/leica-3d-scanner.jpg',
    requiresTechnician: true,
    keywords: ['leica', 'lidar', '3d', 'laser', 'scanner', 'skener', 'point cloud', 'spatial', 'prostor'],
  },
  {
    id: 'photogrammetry-gaussian-splatting',
    categoryId: '3d-scanning',
    brand: 'KIBLA2LAB / 3D',
    name: {
      sl: 'Fotogrametrija / Gaussian Splatting',
      en: 'Photogrammetry / Gaussian Splatting',
    },
    summary: {
      sl: 'Fotorealistično 3D zajemanje objektov, umetniških del in prostorov s fotogrametrijo in 3D Gaussian Splattingom.',
      en: 'Photorealistic 3D capture of artworks, objects, and spaces using photogrammetry and 3D Gaussian Splatting.',
    },
    specs: {
      sl: ['Fotogrametrija', '3D Gaussian Splatting', 'OBJ / PLY / Splat'],
      en: ['Photogrammetry', '3D Gaussian Splatting', 'OBJ / PLY / Splat'],
    },
    image: '/images/equipment/photogrammetry-gaussian.jpg',
    requiresTechnician: true,
    keywords: [
      'fotogrametrija',
      'photogrammetry',
      'gaussian',
      'splatting',
      '3d',
      'gsplat',
      'nerf',
      'mesh',
      'prostor',
      'tehnik',
    ],
  },

  // ── 02. CAMERAS & VIDEO ───────────────────────────────────────────────────
  {
    id: 'canon-xa75',
    categoryId: 'cameras-video',
    brand: 'Canon',
    name: {
      sl: 'Canon XA75',
      en: 'Canon XA75',
    },
    summary: {
      sl: 'Profesionalna 4K UHD video kamera z 1.0-palčnim CMOS senzorjem za konference, predavanja in produkcijo.',
      en: '4K UHD Pro Camcorder with 1.0-type CMOS sensor ideal for talks, documentation, and live production.',
    },
    specs: {
      sl: ['4K UHD 1.0" CMOS', '15× optični zoom', '3G-SDI & XLR'],
      en: ['4K UHD 1.0" CMOS', '15× optical zoom', '3G-SDI & XLR'],
    },
    image: '/images/equipment/canon-xa75.jpg',
    keywords: ['canon', 'xa75', 'camcorder', 'kamera', '4k', 'video', 'sdi', 'xlr', 'zoom'],
  },
  {
    id: 'sony-fx30-cinema-camera',
    categoryId: 'cameras-video',
    brand: 'Sony',
    name: {
      sl: 'Sony FX30 kinematografska kamera',
      en: 'Sony FX30 Cinema Camera',
    },
    summary: {
      sl: 'Kompaktna Cinema Line kamera z APS-C Super 35 senzorjem za ustvarjalno in dokumentarno snemanje.',
      en: 'Compact Cinema Line Super 35 camera built for artistic documentation, interviews, and film.',
    },
    specs: {
      sl: ['4K 10-bit 4:2:2', 'Super 35 / S-Log3', 'E-mount sistem'],
      en: ['4K 10-bit 4:2:2', 'Super 35 / S-Log3', 'E-mount system'],
    },
    image: '/images/equipment/sony-fx30.jpg',
    keywords: ['sony', 'fx30', 'cinema', 'kamera', 'camera', '4k', 'slog', 'video'],
  },
  {
    id: 'heavy-duty-video-tripod',
    categoryId: 'cameras-video',
    brand: 'Manfrotto / Sachtler',
    name: {
      sl: 'Profesionalni video stativ s fluidno glavo',
      en: 'Heavy-Duty Video Tripod & Fluid Head',
    },
    summary: {
      sl: 'Stabilen video stativ z gladkim premikanjem za studijske in terenske produkcije.',
      en: 'Stable twin-leg video tripod with smooth drag fluid head for studio and event filming.',
    },
    specs: {
      sl: ['Fluidna glava', 'Nosilnost do 10 kg', 'Hitra ploščica'],
      en: ['Fluid drag head', 'Up to 10 kg payload', 'Quick-release plate'],
    },
    image: '/images/equipment/video-tripod.jpg',
    keywords: ['tripod', 'stativ', 'fluid head', 'rig', 'support', 'video'],
  },

  // ── 03. DISPLAYS, TVS & PROJECTION ────────────────────────────────────────
  {
    id: '65-4k-commercial-display',
    categoryId: 'displays-projection',
    brand: 'Pro Display Series',
    name: {
      sl: '65" 4K komercialni zaslon / TV',
      en: '65" 4K Commercial Display / TV',
    },
    summary: {
      sl: 'Velikoformatni 4K UHD zasloni za video instalacije, razstave, predavanja in digitalno signalizacijo.',
      en: 'Large-format 4K UHD displays built for video installations, exhibitions, talks, and signage.',
    },
    specs: {
      sl: ['65" 4K UHD', '24/7 delovanje', 'HDMI / VESA'],
      en: ['65" 4K UHD', '24/7 rated panel', 'HDMI / VESA'],
    },
    image: '/images/equipment/commercial-display-65.jpg',
    availabilityTag: {
      sl: 'Več enot na voljo',
      en: 'Multiple units available',
    },
    keywords: ['65', 'tv', 'display', 'zaslon', 'monitor', '4k', 'exhibition', 'razstava', 'screen'],
  },
  {
    id: '55-gallery-display',
    categoryId: 'displays-projection',
    brand: 'Gallery Display Series',
    name: {
      sl: '55" galerijski zaslon / TV',
      en: '55" Gallery Display / TV',
    },
    summary: {
      sl: 'Zaslon s tankim robom in možnostjo pokončne ali ležeče montaže za galerijske postavitve.',
      en: 'Slim-bezel gallery display supporting both portrait and landscape mounting orientations.',
    },
    specs: {
      sl: ['55" 4K UHD', 'Tanek rob (slim bezel)', 'Pokončna / ležeča montaža'],
      en: ['55" 4K UHD', 'Slim bezel', 'Portrait / landscape mount'],
    },
    image: '/images/equipment/gallery-display-55.jpg',
    availabilityTag: {
      sl: 'Več enot na voljo',
      en: 'Multiple units available',
    },
    keywords: ['55', 'tv', 'display', 'zaslon', 'gallery', 'galerija', 'portrait', 'landscape', '4k'],
  },
  {
    id: '4k-laser-projector-6000',
    categoryId: 'displays-projection',
    brand: 'Epson / Panasonic',
    name: {
      sl: '4K laserski projektor (6000 ANSI lumnov)',
      en: '4K Laser Projector (6000 ANSI Lumens)',
    },
    summary: {
      sl: 'Svetel laserski projektor za filmske projekcije, avdiovizualne nastope in velike razstavne površine.',
      en: 'High-brightness laser projector suited for screenings, AV performances, and large gallery walls.',
    },
    specs: {
      sl: ['6000 ANSI lm', 'Laserski vir', '4K vhod & premik leče'],
      en: ['6000 ANSI lm', 'Laser light source', '4K input & lens shift'],
    },
    image: '/images/equipment/laser-projector-4k.jpg',
    keywords: ['projector', 'projektor', 'laser', '4k', '6000', 'lumens', 'projection', 'projekcija'],
  },
  {
    id: 'portable-projection-screen',
    categoryId: 'displays-projection',
    brand: 'AV Stumpfl / Celexon',
    name: {
      sl: 'Prenosno projekcijsko platno',
      en: 'Portable Projection Screen',
    },
    summary: {
      sl: 'Hitro sestavljivo projekcijsko platno formata 16:9 za predavanja, projekcije in dogodke.',
      en: 'Fast-fold 16:9 projection screen designed for screenings, talks, and temporary setups.',
    },
    specs: {
      sl: ['Format 16:9', 'Mat bela površina', 'Prenosni okvir'],
      en: ['16:9 aspect ratio', 'Matte white gain', 'Portable frame'],
    },
    image: '/images/equipment/projection-screen.jpg',
    keywords: ['screen', 'platno', 'projection', 'projekcija', 'portable', '16:9'],
  },

  // ── 04. AUDIO & MICROPHONES ───────────────────────────────────────────────
  {
    id: 'wireless-lavalier-mic-system',
    categoryId: 'audio-microphones',
    brand: 'Sennheiser EW-DX / Shure',
    name: {
      sl: 'Brezžični kravatni (lavalier) mikrofonski sistem',
      en: 'Wireless Lavalier Microphone System',
    },
    summary: {
      sl: 'Digitalni brezžični sistem z miniaturnim mikrofonom za govorce, intervjuje in okrogle mize.',
      en: 'Digital wireless beltpack and lavalier kit for speakers, interviews, and panel discussions.',
    },
    specs: {
      sl: ['Digitalni UHF', 'Nizka zakasnitev', 'Kravatni mikrofon'],
      en: ['Digital UHF', 'Low latency', 'Clip-on lavalier'],
    },
    image: '/images/equipment/wireless-lavalier.jpg',
    keywords: ['lavalier', 'kravatni', 'wireless', 'brezžični', 'sennheiser', 'shure', 'ew-dx', 'mic', 'mikrofon'],
  },
  {
    id: 'shotgun-boom-microphone',
    categoryId: 'audio-microphones',
    brand: 'Rode NTG / Sennheiser MKH',
    name: {
      sl: 'Usmerjeni (shotgun) boom mikrofon',
      en: 'Shotgun Boom Microphone',
    },
    summary: {
      sl: 'Superkardioidni usmerjeni kondenzatorski mikrofon za čist zajem govora in terensko snemanje.',
      en: 'Super-cardioid directional condenser microphone for crisp dialogue and field production.',
    },
    specs: {
      sl: ['Superkardioidni zajem', '48V Phantom XLR', 'Blimp & boom palica'],
      en: ['Super-cardioid pattern', '48V Phantom XLR', 'Windshield & boom'],
    },
    image: '/images/equipment/shotgun-boom-mic.svg',
    keywords: ['shotgun', 'boom', 'rode', 'ntg', 'sennheiser', 'mkh', 'mic', 'mikrofon', 'audio', 'zvok'],
  },
  {
    id: 'handheld-dynamic-mics-set',
    categoryId: 'audio-microphones',
    brand: 'Shure SM58 / Beta Series',
    name: {
      sl: 'Ročni dinamični mikrofoni (komplet 4 kosov)',
      en: 'Handheld Dynamic Microphones (Set of 4)',
    },
    summary: {
      sl: 'Zanesljivi odrski ročni mikrofoni za panele, moderiranje, vprašanja občinstva in koncerte.',
      en: 'Reliable stage handheld microphones for panels, moderation, audience Q&A, and live vocals.',
    },
    specs: {
      sl: ['4× dinamični mikrofon', 'Kardioidna karakteristika', 'Vključena stojala'],
      en: ['4× dynamic mics', 'Cardioid pattern', 'Stands & XLR included'],
    },
    image: '/images/equipment/handheld-mics-set.svg',
    keywords: ['handheld', 'dynamic', 'shure', 'sm58', 'mic', 'mikrofon', 'panel', 'zvok'],
  },
  {
    id: 'digital-audio-mixer-16ch',
    categoryId: 'audio-microphones',
    brand: 'Allen & Heath / Behringer',
    name: {
      sl: 'Digitalna avdio mešalna miza (16-kanalna)',
      en: 'Digital Audio Mixer (16-Channel)',
    },
    summary: {
      sl: 'Kompaktna 16-kanalna digitalna mešalna miza za dogodke v živo, prenose in večkanalno snemanje.',
      en: 'Compact 16-channel digital console for live events, livestreams, and multitrack recording.',
    },
    specs: {
      sl: ['16 XLR/TRS kanalov', 'USB avdio vmesnik', 'Nadzor prek tablice'],
      en: ['16 XLR/TRS channels', 'USB audio interface', 'Tablet remote control'],
    },
    image: '/images/equipment/digital-mixer-16ch.svg',
    keywords: ['mixer', 'mešalna miza', '16-channel', 'audio', 'zvok', 'console', 'digital'],
  },
  {
    id: 'active-pa-speaker-pair',
    categoryId: 'audio-microphones',
    brand: 'QSC / RCF',
    name: {
      sl: 'Par aktivnih PA zvočnikov',
      en: 'Active PA Speaker Pair',
    },
    summary: {
      sl: 'Zmogljiv par aktivnih zvočnikov na stojalih za čisto ozvočenje predavanj, projekcij in dogodkov.',
      en: 'High-clarity active loudspeaker pair with stands for talks, screenings, and cultural events.',
    },
    specs: {
      sl: ['2× aktivni zvočnik', 'Vgrajen DSP', 'Vključeni stativi'],
      en: ['2× powered speakers', 'Built-in DSP', 'Tripod stands included'],
    },
    image: '/images/equipment/active-pa-speakers.svg',
    keywords: ['pa', 'speaker', 'zvočniki', 'ozvočenje', 'audio', 'zvok', 'qsc', 'rcf'],
  },

  // ── 05. LIGHTING & PRODUCTION GEAR ────────────────────────────────────────
  {
    id: 'bicolor-led-studio-panel-kit',
    categoryId: 'lighting-production',
    brand: 'Aputure / Nanlite',
    name: {
      sl: 'Komplet Bi-Color LED studijskih panelov',
      en: 'Bi-Color LED Studio Panel Kit',
    },
    summary: {
      sl: 'Mehka studijska LED osvetlitev z nastavljivo barvno temperaturo za snemanja in intervjuje.',
      en: 'Soft bi-color LED lighting kit with adjustable color temperature for video and interviews.',
    },
    specs: {
      sl: ['2700K–6500K', 'CRI 96+', 'Stojala & difuzorji'],
      en: ['2700K–6500K', 'CRI 96+', 'Stands & softboxes'],
    },
    image: '/images/equipment/led-studio-panel.jpg',
    keywords: ['led', 'light', 'luč', 'osvetlitev', 'bi-color', 'studio', 'panel', 'aputure', 'nanlite'],
  },
  {
    id: 'dmx-stage-spotlight-set',
    categoryId: 'lighting-production',
    brand: 'Stage / DMX Series',
    name: {
      sl: 'Komplet odrskih DMX reflektorjev',
      en: 'DMX Stage Spotlight Set',
    },
    summary: {
      sl: 'Programabilni RGBW/topli LED reflektorji za scensko osvetlitev razstav, odrov in performansov.',
      en: 'Programmable RGBW and warm-white LED spotlights for exhibitions, stages, and performances.',
    },
    specs: {
      sl: ['DMX512 nadzor', 'RGBW + topla bela', 'Tiho delovanje'],
      en: ['DMX512 control', 'RGBW + warm white', 'Silent fanless mode'],
    },
    image: '/images/equipment/dmx-stage-spotlights.svg',
    keywords: ['dmx', 'stage', 'spotlight', 'reflektor', 'lighting', 'osvetlitev', 'theater', 'oder'],
  },
];

export const VENUES: VenueSpace[] = [
  {
    id: 'mmc-kibla',
    code: {
      sl: 'PROSTOR 01',
      en: 'SPACE 01',
    },
    name: 'KIBLA (MMC KIBLA / KiBela)',
    subtitle: {
      sl: 'Multimedijski center in galerijski prostor v središču Maribora',
      en: 'Intimate multimedia center & contemporary gallery in central Maribor',
    },
    description: {
      sl: 'Prepoznaven galerijski in družabni prostor v mestnem jedru, idealen za razstave sodobne umetnosti, pogovore z umetniki, okrogle mize, delavnice, projekcije in predstavitve.',
      en: 'An established cultural hub and contemporary gallery space in the city center—ideal for exhibitions, artist talks, panel discussions, hands-on workshops, and film screenings.',
    },
    address: 'Ulica kneza Koclja 9, 2000 Maribor',
    area: {
      sl: '~180 m² (galerija + skupni prostor)',
      en: '~180 m² (gallery + foyer)',
    },
    capacity: {
      sl: 'Do 100 obiskovalcev',
      en: 'Up to 100 guests',
    },
    idealFor: {
      sl: ['Razstave', 'Pogovori in okrogle mize', 'Delavnice', 'Projekcije'],
      en: ['Exhibitions', 'Artist talks & panels', 'Workshops', 'Screenings'],
    },
    image: '/images/venues/mmc-kibla.jpg',
    imagePlaceholderLabel: {
      sl: 'Prostor za fotografijo MMC KIBLA / KiBela',
      en: 'Photo slot — MMC KIBLA / KiBela',
    },
  },
  {
    id: 'kibla-portal',
    code: {
      sl: 'PROSTOR 02',
      en: 'SPACE 02',
    },
    name: 'KIBLA PORTAL',
    subtitle: {
      sl: 'Prostorno industrijsko-sodobno prizorišče in dom KIBLA2LAB',
      en: 'Expansive industrial-contemporary venue & home of KIBLA2LAB',
    },
    description: {
      sl: 'Eden največjih razstavno-prireditvenih prostorov v regiji, zasnovan za velike razstave, konference, festivale, performanse, avdiovizualne produkcije in umetniško-tehnološke projekte.',
      en: 'One of the largest contemporary exhibition and event venues in the region—built for large-scale exhibitions, conferences, festivals, live performances, and audiovisual productions.',
    },
    address: 'Valvasorjeva ulica 40, 2000 Maribor',
    area: {
      sl: '~500 m² (glavna hala + lab)',
      en: '~500 m² (main hall + lab)',
    },
    capacity: {
      sl: 'Do 250 obiskovalcev',
      en: 'Up to 250 guests',
    },
    idealFor: {
      sl: ['Velike razstave', 'Konference in festivali', 'Performansi', 'AV produkcije'],
      en: ['Large-scale exhibitions', 'Conferences & festivals', 'Performances', 'AV productions'],
    },
    image: '/images/venues/kibla-portal.jpg',
    imagePlaceholderLabel: {
      sl: 'Prostor za fotografijo KIBLA PORTAL',
      en: 'Photo slot — KIBLA PORTAL',
    },
  },
];
