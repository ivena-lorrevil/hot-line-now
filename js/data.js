const HOTLINE_ITEMS = [
  {
    id: "hl-01",
    title: "CYBER DOLL // CONCEPT TEASER",
    category: "Concept Art",
    era: "5th Gen Glossy Cyber",
    date: "DEC 2026",
    image: "images/hero-chrome.jpg",
    summary: "Dual-character 3D chrome portrait direction inspired by futuristic K-pop mini-album photobooks.",
    details: "Art direction exploring high-contrast obsidian lighting, metallic cross jewelry, and bleached-leopard bob silhouettes for digital comeback teasers and lenticular photocards."
  },
  {
    id: "hl-02",
    title: "STARDUST BODY // STAGE STYLING",
    category: "Editorial",
    era: "Y2K Glitter & Metal",
    date: "NOV 2026",
    image: "images/glitter-silver.jpg",
    summary: "Liquid silver glitter textures paired with structured matte rose pieces for music show stages.",
    details: "Costume and visual texture breakdown analyzing how reflective silver-flake finishes and muted blush tones read under concert spotlights and 4K fancam lenses."
  },
  {
    id: "hl-03",
    title: "SELFISH // PEARL TYPOGRAPHY",
    category: "Typography",
    era: "Pearl & Starburst",
    date: "OCT 2026",
    image: "images/pearl-type.jpg",
    summary: "Custom beaded-pearl script lettering with four-point lens flares for single cover artwork.",
    details: "Title-track logo exploration combining tactile 3D pearl clusters with soft-focus analog film grain and VHS-inspired credit layouts."
  },
  {
    id: "hl-04",
    title: "ROCKSTAR VINTAGE // TOUR EMBLEM",
    category: "Brand Identity",
    era: "Pink Chrome Revival",
    date: "SEP 2026",
    image: "images/rockstar-emblem.jpg",
    summary: "Embossed bubblegum-pink and liquid-chrome oval badge designed for VIP tour merch and lightstick decals.",
    details: "Merchandise capsule emblem merging classic pin-up silhouettes with Y2K tribal chrome filigree and high-gloss 3D beveling."
  },
  {
    id: "hl-05",
    title: "NSN CHARM // Y2K JEWELRY DETAIL",
    category: "Brand Identity",
    era: "2000s Pop-Star Hardware",
    date: "DEC 2026",
    image: "images/nsn-charm.jpg",
    summary: "Crystal-encrusted pink acrylic charm suspended from a chrome star stud for physical album inclusions.",
    details: "Close-up macro art direction modeled after early-2000s magazine covers, designed for custom lightstick accessories, keychain merch, and CD jewel-case stickers."
  },
  {
    id: "hl-06",
    title: "SERPENT BELT // DENIM & SCALES",
    category: "Editorial",
    era: "Venom & Acid-Wash",
    date: "DEC 2026",
    image: "images/serpent-belt.jpg",
    summary: "Rose-patterned serpent wrapped over acid-wash zippered denim against a soft lavender backdrop.",
    details: "Styling study pairing edgy distressed hardware and jade bangles with organic reptile textures for a fierce concept photobook spread."
  },
  {
    id: "hl-07",
    title: "AFTERBURN // CINEMATIC MV STILL",
    category: "Concept Art",
    era: "High-Octane Glam",
    date: "NOV 2026",
    image: "images/burning-porsche.jpg",
    summary: "Faux-fur white bandeau and liquid-silver mini styled in front of a blazing sports car on a mountain road.",
    details: "Music video keyframe direction contrasting icy winter snowbanks and metallic couture against explosive pyrotechnic warmth."
  },
  {
    id: "hl-08",
    title: "NEON HALO // PINK OVEREXPOSURE",
    category: "Concept Art",
    era: "Cyber-Fairycore Dream",
    date: "NOV 2026",
    image: "images/pink-aura.jpg",
    summary: "Soft-focus magenta bloom silhouette with high-shine vinyl outerwear and wind-swept platinum hair.",
    details: "Lighting and post-processing test using heavy halation glow and glossy PVC reflections for pre-release mood films."
  },
  {
    id: "hl-09",
    title: "STATIC ANGEL // MONOCHROME FILM",
    category: "Editorial",
    era: "90s Analog Grunge",
    date: "OCT 2026",
    image: "images/halo-grain.jpg",
    summary: "High-grain black-and-white portrait with glowing overexposed hair and sheer layered mesh.",
    details: "35mm film emulation series capturing raw, intimate B-side track visuals with distressed dust overlays and stark chiaroscuro contrast."
  },
  {
    id: "hl-10",
    title: "WIDOW WEB // DARK FANTASY",
    category: "Concept Art",
    era: "Noir Cyber-Goth",
    date: "OCT 2026",
    image: "images/spider-web.jpg",
    summary: "Platinum-and-jet-black mullet silhouette framed by dew-drop spiderwebs and crimson lash accents.",
    details: "Halloween or dark-concept comeback direction blending dramatic editorial makeup, oversized chrome hoops, and macro arachnid motifs."
  },
  {
    id: "hl-11",
    title: "NOCTURNE BLOOM // SURREAL GOWN",
    category: "Avant-Garde Couture",
    era: "Ethereal Ballroom",
    date: "SEP 2026",
    image: "images/blue-butterfly.jpg",
    summary: "Sculpted ice-blue floral gown inside a shadowed architectural room with glowing cobalt butterflies.",
    details: "Stage-intro and ballad performance visual concept uniting classical opera-glove drapery with surreal botanical set design."
  },
  {
    id: "hl-12",
    title: "IMPERIAL FAN // COUTURE ARCHIVE",
    category: "Avant-Garde Couture",
    era: "Neo-Traditional Fusion",
    date: "SEP 2026",
    image: "images/sora-fan.jpg",
    summary: "Architectural pleated fan halo paired with a crystal-studded sheer bodice and silk-taffeta skirt.",
    details: "Award-show red carpet and year-end stage styling referencing traditional Korean motifs reimagined through modern haute couture."
  },
  {
    id: "hl-13",
    title: "CHRYSALIS // TRANSLUCENT LATEX",
    category: "Avant-Garde Couture",
    era: "Bio-Digital Flora",
    date: "AUG 2026",
    image: "images/iridescent-moss.jpg",
    summary: "Iridescent sunset-to-cobalt translucent vinyl gown draped over a mossy sculptural perch.",
    details: "Album cover art direction merging liquid-plastic couture with organic woodland textures and braided sculptural hair."
  }
];

const HOTLINE_EVENTS = [
  {
    id: "ev-01",
    date: "DEC 14, 2026",
    type: "Teaser Drop",
    title: "CYBER DOLL // 3D Chrome Concept Photo Set 02",
    venue: "HOT LINE Digital Archive",
    status: "Upcoming"
  },
  {
    id: "ev-02",
    date: "DEC 20, 2026",
    type: "Merch Capsule",
    title: "ROCKSTAR VINTAGE // Pink Chrome Charm & Lanyard Drop",
    venue: "Online Capsule Storefront",
    status: "Upcoming"
  },
  {
    id: "ev-03",
    date: "JAN 08, 2027",
    type: "Showcase",
    title: "IMPERIAL FAN // Year-End Stage Styling Lookbook",
    venue: "Seoul / Digital Screening",
    status: "Scheduled"
  },
  {
    id: "ev-04",
    date: "NOV 28, 2026",
    type: "Editorial",
    title: "STARDUST BODY // Fancam Lighting & Glitter Notes",
    venue: "HOT LINE Journal",
    status: "Published"
  }
];

const HOTLINE_VIDEOS = [
  {
    id: 1,
    mood: "Glossy & Y2K",
    title: "SCREENING 01 // CHROME & COSMIC PULSE",
    track: "Supernova / Armageddon",
    artist: "aespa",
    image: "images/screening-01.jpg",
    embeds: [
      { label: "MV 01 // Supernova", url: "https://www.youtube.com/embed/nFYwcndNuOY" },
      { label: "MV 02 // Armageddon", url: "https://www.youtube.com/embed/k5BTQUkn1Ak" }
    ],
    notes: "High-gloss electro-pop bass and metallic styling paired with twin 3D chrome teasers and sunrise-to-neon pacing."
  },
  {
    id: 2,
    mood: "Glossy & Y2K",
    title: "SCREENING 02 // GOLDEN HOUR & STARDUST",
    track: "Sun Kiss / Spark",
    artist: "TUIDE & Chungha",
    image: "images/screening-02.jpg",
    embeds: [
      { label: "MV 01 // Sun Kiss", url: "https://www.youtube.com/embed/46h0LvDHgIs" },
      { label: "MV 02 // Sparkling", url: "https://www.youtube.com/embed/lDV5cM9YE4g" }
    ],
    notes: "Bright, groove-driven hooks and radiant pop momentum matched with silver glitter textures and spotlight cutdowns."
  },
  {
    id: 3,
    mood: "Dark & Dramatic",
    title: "SCREENING 03 // NOCTURNE & SHADOW WEB",
    track: "Halazia / Stay Tonight",
    artist: "ATEEZ & Chungha",
    image: "images/screening-03.jpg",
    embeds: [
      { label: "MV 01 // Halazia", url: "https://www.youtube.com/embed/SszP3hlQ55Y" },
      { label: "MV 02 // Stay Tonight", url: "https://www.youtube.com/embed/YPFIh0dfYfw" }
    ],
    notes: "Cinematic dark-pop tension and sharp alt-R&B percussion aligned with obsidian lighting, spiderweb motifs, and bold contrast."
  }
];