export type GalleryCategory =
  | 'All Categories'
  | 'Temple Exterior'
  | 'Temple Interior'
  | 'Radha Madan Mohan'
  | 'Jagannath, Baladeva and Subhadra'
  | 'Gaura-Nitai'
  | 'Janmashtami'
  | 'Ratha Yatra'
  | 'Gaura Purnima'
  | 'Devotional Activities'
  | 'Community Service'
  | 'Historical Photographs'
  | 'Wave City Project';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Categories',
  'Temple Exterior',
  'Temple Interior',
  'Radha Madan Mohan',
  'Jagannath, Baladeva and Subhadra',
  'Gaura-Nitai',
  'Janmashtami',
  'Ratha Yatra',
  'Gaura Purnima',
  'Devotional Activities',
  'Community Service',
  'Historical Photographs',
  'Wave City Project',
];

export interface GalleryItem {
  id: string;
  plateNumber: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Categories'>;
  visualTheme:
    | 'sandstone-facade'
    | 'temple-entrance'
    | 'marble-interior'
    | 'carved-altar'
    | 'gold-ceiling'
    | 'radha-madan-mohan'
    | 'jagannath-triad'
    | 'gaura-nitai'
    | 'janmashtami-abhisheka'
    | 'ratha-chariot'
    | 'gaura-purnima-moon'
    | 'kirtan-ararti'
    | 'prasadam-seva'
    | 'historical-archive'
    | 'wave-city-masterplan';
  imageSrc: string;
  caption: string;
  historicalContext: string;
  provenanceLabel: string;
  aspectRatio: '16:9' | '4:3' | '3:4';
}

/**
 * Maps each visual theme to a verified local ISKCON temple photograph in /assets/iskcon/
 */
export function getThemeDefaultImage(theme: GalleryItem['visualTheme']): string {
  switch (theme) {
    case 'sandstone-facade':
      return '/assets/iskcon/gzb-altar-darshan.webp';
    case 'temple-entrance':
      return '/assets/iskcon/wiki-iskcon-vrindavan.jpg';
    case 'marble-interior':
      return '/assets/iskcon/wiki-iskcon-delhi-2026.jpg';
    case 'carved-altar':
      return '/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg';
    case 'gold-ceiling':
      return '/assets/iskcon/gzb-glimpse-3.webp';
    case 'radha-madan-mohan':
      return '/assets/iskcon/gzb-deities-main.webp';
    case 'jagannath-triad':
      return '/assets/iskcon/wiki-iskcon-jagannath.jpg';
    case 'gaura-nitai':
      return '/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg';
    case 'janmashtami-abhisheka':
      return '/assets/iskcon/gzb-festival-decoration.webp';
    case 'ratha-chariot':
      return '/assets/iskcon/wiki-iskcon-ratha-yatra.jpg';
    case 'gaura-purnima-moon':
      return '/assets/iskcon/gzb-chaitanya-harinam.webp';
    case 'kirtan-ararti':
      return '/assets/iskcon/wiki-iskcon-kirtan.jpg';
    case 'prasadam-seva':
      return '/assets/iskcon/gzb-cloud-banner-1.webp';
    case 'historical-archive':
      return '/assets/iskcon/wiki-prabhupada-1967.jpg';
    case 'wave-city-masterplan':
      return '/assets/iskcon/gzb-temple-view-10.webp';
    default:
      return '/assets/iskcon/gzb-altar-darshan.webp';
  }
}

/**
 * Generates a high-resolution SVG Data URI fallback in case a local photograph fails to load.
 */
export function buildHeritageSvgDataUri(
  theme: GalleryItem['visualTheme'],
  title: string,
  plateNumber: string
): string {
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safePlate = plateNumber.replace(/&/g, '&amp;');

  const bgStart = '#49171B';
  const bgEnd = '#23130F';
  const accentColor = '#C6A15B';
  const secondaryAccent = '#E8D8BD';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgStart}" />
        <stop offset="100%" stop-color="${bgEnd}" />
      </linearGradient>
    </defs>
    <rect width="800" height="560" fill="url(#bg)" />
    <rect x="24" y="24" width="752" height="512" fill="none" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.65" />
    <text x="400" y="62" text-anchor="middle" fill="${secondaryAccent}" font-family="Georgia, serif" font-size="11" letter-spacing="3" opacity="0.85">
      ${safePlate} · ISKCON HERITAGE ARCHIVE
    </text>
    <rect x="35" y="472" width="730" height="53" fill="#180D0B" fill-opacity="0.78" />
    <text x="400" y="496" text-anchor="middle" fill="#FFF9EF" font-family="Georgia, serif" font-size="15" font-weight="bold">
      ${safeTitle}
    </text>
    <text x="400" y="515" text-anchor="middle" fill="${accentColor}" font-family="sans-serif" font-size="10.5" letter-spacing="1.5">
      SRI SRI RADHA MADAN MOHAN MANDIR ARCHIVE · RAJ NAGAR, GHAZIABAD
    </text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-ext-1',
    plateNumber: 'PLATE I-A',
    title: 'ISKCON Sri Sri Radha Madan Mohan Mandir, Sector 11, Raj Nagar, Ghaziabad',
    category: 'Temple Exterior',
    visualTheme: 'sandstone-facade',
    imageSrc: '/assets/iskcon/gzb-altar-darshan.webp',
    caption:
      'Documentary exterior photograph of ISKCON Sri Sri Radha Madan Mohan Mandir at R-11/35, Sector 11, Raj Nagar, Ghaziabad, showing its four-storey Pink Jaipur sandstone facade, carved Founder-Acharya lintel inscription, Seven Purposes of ISKCON pillar plaque, and Youth Forum entrance.',
    historicalContext:
      'Constructed over a reported three-year period on land contributed by the Arora family from London and inaugurated in 2007 on Nityananda Trayodashi under H.H. Gopal Krishna Goswami Maharaj.',
    provenanceLabel: 'Official ISKCON Ghaziabad Archival Photograph (Raj Nagar Sanctuary)',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-ext-2',
    plateNumber: 'PLATE I-B',
    title: 'ISKCON Sri Krishna-Balarama Mandir Sandstone Entrance Portal (Vrindavan Lineage)',
    category: 'Temple Exterior',
    visualTheme: 'temple-entrance',
    imageSrc: '/assets/iskcon/wiki-iskcon-vrindavan.jpg',
    caption:
      'Carved Rajasthani sandstone entrance gate and jharokha architecture of ISKCON Sri Krishna-Balarama Mandir in Raman Reti, Vrindavan—the architectural and spiritual mother-sanctuary of Braj that inspired ISKCON Ghaziabad’s sandstone masonry.',
    historicalContext:
      'Personally inaugurated by His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada in 1975 on Ram Navami.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Vrindavan Architectural Photograph',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-ext-3',
    plateNumber: 'PLATE I-C',
    title: 'ISKCON Sri Sri Radha Parthasarathi Mandir (East of Kailash, New Delhi)',
    category: 'Temple Exterior',
    visualTheme: 'sandstone-facade',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-exterior.jpg',
    caption:
      'Exterior view of ISKCON Temple New Delhi (Sri Sri Radha Parthasarathi Mandir) showing the shikharas with ISKCON insignia and the Temple Book Shop & Life Membership Office—representing the flagship Delhi-NCR temple network.',
    historicalContext:
      'Inaugurated in 1998 in New Delhi under the guidance of H.H. Gopal Krishna Goswami Maharaj, who subsequently guided the 2007 Ghaziabad inauguration.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Delhi-NCR Archival Photograph',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-int-1',
    plateNumber: 'PLATE II-A',
    title: 'Ornate Carved Wooden Altar (Simhasana) & Marble Jali Craftsmanship',
    category: 'Temple Interior',
    visualTheme: 'marble-interior',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-2026.jpg',
    caption:
      'Interior sanctuary view displaying an intricately carved golden-finished wooden altar (simhasana) with traditional lotus domes, peacock motifs, and white marble jali lattice screens in the Delhi-NCR ISKCON architectural tradition.',
    historicalContext:
      'Illustrates the classical carved wooden altar and marble interior craftsmanship characteristic of ISKCON sanctuaries in the National Capital Region.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Sanctuary Interior Photograph',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-int-2',
    plateNumber: 'PLATE II-B',
    title: 'Sanctuary Kirtan Mandapa & Illuminated Altar Hall',
    category: 'Temple Interior',
    visualTheme: 'gold-ceiling',
    imageSrc: '/assets/iskcon/gzb-glimpse-3.webp',
    caption:
      'Interior kirtan hall illuminated by suspended chandeliers during congregational sankirtana with mridanga drums and kartals before the presiding Radha-Krishna altar.',
    historicalContext:
      'The main darshan mandapa hosts six daily aartis and twice-daily scriptural discourses on Srimad Bhagavatam and Bhagavad-gita.',
    provenanceLabel: 'Official ISKCON Ghaziabad Portal Visual Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-rmm-1',
    plateNumber: 'PLATE III-A',
    title: 'Sri Sri Radha Madan Mohan — Presiding Deities of ISKCON Ghaziabad',
    category: 'Radha Madan Mohan',
    visualTheme: 'radha-madan-mohan',
    imageSrc: '/assets/iskcon/gzb-deities-main.webp',
    caption:
      'Official darshan photograph of the presiding Deities of ISKCON Ghaziabad, Sri Sri Radha Madan Mohan, adorned in vibrant floral garlands, jeweled ornaments, and peacock-feather crown.',
    historicalContext:
      'Installed in 2007 on Nityananda Trayodashi at Sector 11, Raj Nagar, Ghaziabad, honoring the Sambandha-jnana Deity lineage of Srila Sanatana Goswami.',
    provenanceLabel: 'Official ISKCON Ghaziabad Deity Archive (iskconghaziabad.com)',
    aspectRatio: '3:4',
  },
  {
    id: 'gal-rmm-2',
    plateNumber: 'PLATE III-B',
    title: 'Festive Shringar Darshan of Sri Sri Radha Madan Mohan (ISKCON Ghaziabad)',
    category: 'Radha Madan Mohan',
    visualTheme: 'radha-madan-mohan',
    imageSrc: '/assets/iskcon/gzb-cloud-banner-2.webp',
    caption:
      'Close-up festival darshan of Sri Sri Radha Madan Mohan at ISKCON Ghaziabad following the morning Shringar (ornamentation and flower-dressing) service.',
    historicalContext:
      'Each morning at 7:15 AM during Darshan Aarti, the altar curtains open to reveal Sri Sri Radha Madan Mohan in fresh garments and fragrant flower garlands.',
    provenanceLabel: 'Official ISKCON Ghaziabad Deity Archive (iskconghaziabad.com)',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-jag-1',
    plateNumber: 'PLATE IV-A',
    title: 'Lord Jagannath, Lord Baladeva & Devi Subhadra on Carved Wooden ISKCON Altar',
    category: 'Jagannath, Baladeva and Subhadra',
    visualTheme: 'jagannath-triad',
    imageSrc: '/assets/iskcon/wiki-iskcon-jagannath.jpg',
    caption:
      'Darshan of Lord Jagannath, His elder brother Lord Baladeva, and sister Devi Subhadra enthroned upon an ornate carved wooden ISKCON altar (ISKCON Bhubaneswar), accompanied by sets of Srila Prabhupada’s Bhaktivedanta Book Trust volumes placed at Their lotus feet.',
    historicalContext:
      'Represents the Purushottama-kshetra worship tradition enshrined on the second altar of ISKCON Ghaziabad.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Jagannath Altar Photograph',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-gn-1',
    plateNumber: 'PLATE V-A',
    title: 'Sri Sri Gaura-Nitai Altar & Pujari Chamara Seva (ISKCON Delhi-NCR)',
    category: 'Gaura-Nitai',
    visualTheme: 'gaura-nitai',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg',
    caption:
      'Ornate golden-carved altar of Sri Sri Gaura-Nitai (Sri Chaitanya Mahaprabhu and Nityananda Prabhu) flanked by murtis of Srila Prabhupada and Srila Bhaktisiddhanta Sarasvati Thakura during ceremonial chamara service at ISKCON New Delhi.',
    historicalContext:
      'ISKCON Ghaziabad was inaugurated in 2007 on Nityananda Trayodashi, the auspicious appearance day of Lord Nityananda Prabhu.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Gaura-Nitai Altar Photograph',
    aspectRatio: '3:4',
  },
  {
    id: 'gal-jan-1',
    plateNumber: 'PLATE VI-A',
    title: 'Sri Krishna Janmashtami Floral Mandapa & Festival Garlands',
    category: 'Janmashtami',
    visualTheme: 'janmashtami-abhisheka',
    imageSrc: '/assets/iskcon/gzb-festival-decoration.webp',
    caption:
      'Traditional marigold, jasmine, and rose floral mandapa ornamentation and brass temple bells prepared for major Vaishnava appearance day festivals.',
    historicalContext:
      'During Sri Krishna Janmashtami, the Raj Nagar sanctuary is adorned with thousands of fresh flower garlands for the midnight Maha-Abhisheka and Chappan Bhoga offering.',
    provenanceLabel: 'Official ISKCON Ghaziabad Festival Visual Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-ry-1',
    plateNumber: 'PLATE VII-A',
    title: 'ISKCON Sri Jagannath Ratha Yatra Festival Chariot Procession',
    category: 'Ratha Yatra',
    visualTheme: 'ratha-chariot',
    imageSrc: '/assets/iskcon/wiki-iskcon-ratha-yatra.jpg',
    caption:
      'Documentary photograph of a traditional red-and-gold canopied ISKCON Ratha Yatra chariot surrounded by chanting devotees in front of an ISKCON temple portal.',
    historicalContext:
      'Continues the global Ratha Yatra festival tradition inaugurated by Srila Prabhupada in 1967 and celebrated annually in Ghaziabad.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Ratha Yatra Photograph',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-gp-1',
    plateNumber: 'PLATE VIII-A',
    title: 'Sri Chaitanya Mahaprabhu & Nityananda Prabhu Leading Harinama Sankirtana',
    category: 'Gaura Purnima',
    visualTheme: 'gaura-purnima-moon',
    imageSrc: '/assets/iskcon/gzb-chaitanya-harinam.webp',
    caption:
      'Devotional artwork from the ISKCON Ghaziabad archive depicting Sri Chaitanya Mahaprabhu and Nityananda Prabhu dancing in ecstatic congregational sankirtana accompanied by mridangas and kartals.',
    historicalContext:
      'Gaura Purnima celebrates the 1486 CE appearance of Sri Chaitanya Mahaprabhu on the Phalguna full moon, observed at ISKCON Ghaziabad with fasting until moonrise and Maha-Abhisheka.',
    provenanceLabel: 'Official ISKCON Ghaziabad / BBT Devotional Art Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-dev-1',
    plateNumber: 'PLATE IX-A',
    title: 'ISKCON Ghaziabad Brahmacharis & Devotees in Japa Meditation',
    category: 'Devotional Activities',
    visualTheme: 'kirtan-ararti',
    imageSrc: '/assets/iskcon/gzb-prabhupada-pbt17.webp',
    caption:
      'Resident brahmacharis and congregational devotees of ISKCON Ghaziabad attired in traditional saffron and yellow dhotis/kurtas with Vaishnava tilak and japa bead bags.',
    historicalContext:
      'Every morning following the 4:30 AM Mangala Aarti, devotees gather in the Raj Nagar temple hall for attentive japa meditation on 108 tulasi beads.',
    provenanceLabel: 'Official ISKCON Ghaziabad Devotional Archive (iskconghaziabad.com)',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-dev-2',
    plateNumber: 'PLATE IX-B',
    title: 'Traditional Mridanga Drums, Kartal Cymbals & Vedic Scriptures',
    category: 'Devotional Activities',
    visualTheme: 'kirtan-ararti',
    imageSrc: '/assets/iskcon/gzb-kirtan-instruments.webp',
    caption:
      'Sacred instruments of Gaudiya Vaishnava kirtan—terracotta mridanga drums, brass kartal hand cymbals, sacred tulasi leaves, and palm-leaf/bound Vedic texts.',
    historicalContext:
      'Accompanies all six daily aartis (Mangala, Darshan, Raj Bhoga, Utthapana, Sandhya/Gaura, and Shayan Aarti) at ISKCON Ghaziabad.',
    provenanceLabel: 'Official ISKCON Ghaziabad Liturgical Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-dev-3',
    plateNumber: 'PLATE IX-C',
    title: 'ISKCON Harinama Sankirtana Party at Sri Mayapur Campus',
    category: 'Devotional Activities',
    visualTheme: 'kirtan-ararti',
    imageSrc: '/assets/iskcon/wiki-iskcon-kirtan.jpg',
    caption:
      'ISKCON devotees performing outdoor Harinama Sankirtana with harmonium, mridanga drum, and a traveling altar of Sri Sri Gaura-Nitai.',
    historicalContext:
      'Reflects the Fourth Purpose of ISKCON: "To teach and encourage the sankirtana movement, congregational chanting of the holy name of God."',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Sankirtana Photograph',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-dev-4',
    plateNumber: 'PLATE IX-D',
    title: 'Daily Bhagavad-gita As It Is Study & Scriptural Discourse',
    category: 'Devotional Activities',
    visualTheme: 'kirtan-ararti',
    imageSrc: '/assets/iskcon/gzb-glimpse-2.webp',
    caption:
      'Devotional study of Srila Prabhupada’s Bhagavad-gita As It Is before the Radha-Krishna altar.',
    historicalContext:
      'Public Srimad Bhagavatam classes convene daily at 8:00 AM and Bhagavad-gita classes at 7:30 PM at ISKCON Ghaziabad.',
    provenanceLabel: 'Official ISKCON Ghaziabad Educational Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-soc-1',
    plateNumber: 'PLATE X-A',
    title: 'ISKCON Prasadam Hall — Sanctified Meal Distribution to Children',
    category: 'Community Service',
    visualTheme: 'prasadam-seva',
    imageSrc: '/assets/iskcon/gzb-cloud-banner-1.webp',
    caption:
      'ISKCON devotees serving freshly cooked sanctified vegetarian prasadam on traditional banana leaves outside the ISKCON Prasadam Hall with the Radha-Krishna altar visible within.',
    historicalContext:
      'Embodies Srila Prabhupada’s 1974 mandate that no one within the vicinity of an ISKCON temple should go hungry.',
    provenanceLabel: 'Official ISKCON Ghaziabad Seva Archive (iskconghaziabad.com)',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-soc-2',
    plateNumber: 'PLATE X-B',
    title: 'ISKCON Food Relief (Anna-Daan) Community Outreach',
    category: 'Community Service',
    visualTheme: 'prasadam-seva',
    imageSrc: '/assets/iskcon/gzb-annadaan-distribution.webp',
    caption:
      'ISKCON devotees distributing hot khichdi and sanctified vegetarian meals under the ISKCON Food Relief banner.',
    historicalContext:
      'Anna-daan (the gift of sanctified food) is a central pillar of ISKCON Ghaziabad’s community welfare outreach.',
    provenanceLabel: 'Official ISKCON Ghaziabad Food Relief Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-soc-3',
    plateNumber: 'PLATE X-C',
    title: 'Vaishnava Seva & Congregational Prasadam Fellowship (ISKCON Ghaziabad)',
    category: 'Community Service',
    visualTheme: 'prasadam-seva',
    imageSrc: '/assets/iskcon/wavecity-why-2.png',
    caption:
      'Documentary photograph of ISKCON Ghaziabad / Wave City brahmacharis and devotees seated in rows honoring sanctified temple prasadam.',
    historicalContext:
      'Honoring prasadam together in rows (pankti-bhojana) cultivates spiritual equality, humility, and community fellowship.',
    provenanceLabel: 'Official ISKCON Wave City / Ghaziabad Temple Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-soc-4',
    plateNumber: 'PLATE X-D',
    title: 'Go-Seva (Cow Protection) at ISKCON Goshala',
    category: 'Community Service',
    visualTheme: 'prasadam-seva',
    imageSrc: '/assets/iskcon/gzb-goshala-cows.webp',
    caption:
      'ISKCON devotees feeding fresh green fodder to indigenous cows and calves at the ISKCON Goshala.',
    historicalContext:
      'Cow protection (go-raksha) and simple, natural living represent core principles taught by Srila Prabhupada across ISKCON centers.',
    provenanceLabel: 'Official ISKCON Ghaziabad Goshala Archive',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-hist-1',
    plateNumber: 'PLATE XI-A',
    title: 'His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada (February 1967)',
    category: 'Historical Photographs',
    visualTheme: 'historical-archive',
    imageSrc: '/assets/iskcon/wiki-prabhupada-1967.jpg',
    caption:
      'Archival documentary photograph of ISKCON Founder-Acharya His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada chanting with kartal hand cymbals beside a large figure of Lord Jagannath in Golden Gate Park, San Francisco (February 1967).',
    historicalContext:
      'Taken seven months after Srila Prabhupada incorporated ISKCON in July 1966, during the formative years of the worldwide Hare Krishna movement.',
    provenanceLabel: 'Wikimedia Commons · Verified Historical Photograph (February 1967)',
    aspectRatio: '3:4',
  },
  {
    id: 'gal-hist-2',
    plateNumber: 'PLATE XI-B',
    title: 'His Holiness Gopal Krishna Goswami Maharaj (Guiding Acharya of the 2007 Inauguration)',
    category: 'Historical Photographs',
    visualTheme: 'historical-archive',
    imageSrc: '/assets/iskcon/wiki-gopal-krishna-goswami.jpg',
    caption:
      'Documentary photograph of His Holiness Gopal Krishna Goswami Maharaj (1944–2024), senior disciple of Srila Prabhupada and Governing Body Commissioner, under whose leadership ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad was inaugurated in 2007.',
    historicalContext:
      'H.H. Gopal Krishna Goswami Maharaj spearheaded the expansion of ISKCON temples across Delhi-NCR, including the 2007 Ghaziabad consecration on Nityananda Trayodashi.',
    provenanceLabel: 'Wikimedia Commons · Verified Historical Portrait',
    aspectRatio: '3:4',
  },
  {
    id: 'gal-hist-3',
    plateNumber: 'PLATE XI-C',
    title: 'Srila Prabhupada Pushpa Samadhi Mandir (ISKCON World Headquarters, Mayapur)',
    category: 'Historical Photographs',
    visualTheme: 'historical-archive',
    imageSrc: '/assets/iskcon/wiki-iskcon-mayapur-samadhi.jpg',
    caption:
      'Exterior photograph of the marble-domed Pushpa Samadhi Mandir of His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada at ISKCON Sri Mayapur Chandrodaya Mandir in Nadia, West Bengal.',
    historicalContext:
      'Honors the lifelong literary and missionary contributions of ISKCON’s Founder-Acharya at the birthplace of Sri Chaitanya Mahaprabhu.',
    provenanceLabel: 'Wikimedia Commons · Verified ISKCON Mayapur Archival Photograph',
    aspectRatio: '4:3',
  },
  {
    id: 'gal-wc-1',
    plateNumber: 'PLATE XII-A',
    title: 'Official 3D Architectural Rendering: ISKCON Wave City Temple Complex, Ghaziabad',
    category: 'Wave City Project',
    visualTheme: 'wave-city-masterplan',
    imageSrc: '/assets/iskcon/gzb-temple-view-10.webp',
    caption:
      'Official architectural 3D rendering of the separate ISKCON Wave City temple complex along the NH-24 corridor in Ghaziabad, featuring carved sandstone shikharas, multi-tiered jharokha galleries, and ceremonial portico with ISKCON insignia.',
    historicalContext:
      'Land acquisition reported in 2012, Bhoomi Pujan reported in 2013, and construction commencement reported in 2020. Clearly distinguished from the established 2007 Raj Nagar temple.',
    provenanceLabel: 'Official ISKCON Ghaziabad / Wave City Project Architectural Render',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-wc-2',
    plateNumber: 'PLATE XII-B',
    title: 'Evening Illumination Elevation Render: ISKCON Wave City Expansion Project',
    category: 'Wave City Project',
    visualTheme: 'wave-city-masterplan',
    imageSrc: '/assets/iskcon/gzb-cloud-banner-3.webp',
    caption:
      'Full architectural elevation rendering of the proposed ISKCON Wave City cultural and educational complex in Ghaziabad, illustrating the main temple shikhara and multi-storey guest and seminar wing.',
    historicalContext:
      'Represents the long-term architectural vision for the separate Wave City expansion project.',
    provenanceLabel: 'Official ISKCON Ghaziabad / Wave City Project Architectural Render',
    aspectRatio: '16:9',
  },
  {
    id: 'gal-wc-3',
    plateNumber: 'PLATE XII-C',
    title: 'Documentary Construction Site Photograph: ISKCON Wave City Temple Project',
    category: 'Wave City Project',
    visualTheme: 'wave-city-masterplan',
    imageSrc: '/assets/iskcon/wavecity-construction.png',
    caption:
      'Documentary photograph of ongoing structural construction activity at the separate ISKCON Wave City temple project site along the NH-24 corridor in Ghaziabad.',
    historicalContext:
      'Institutional project records report that physical construction activity at the Wave City site commenced in 2020 and remains ongoing.',
    provenanceLabel: 'Official ISKCON Wave City Project Portal (iskconwavecitytemple.org)',
    aspectRatio: '16:9',
  },
];
