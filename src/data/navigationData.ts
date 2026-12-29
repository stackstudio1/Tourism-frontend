export interface NavItem {
  id: string;
  label: string;
  shortLabel: string;
  path: string;
  category: 'Heritage & History' | 'Sacred Tradition' | 'Community & Future' | 'Visitor Services';
  seoTitle: string;
  seoDescription: string;
  heroKicker: string;
  searchKeywords: string[];
  summary: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    shortLabel: 'Home',
    path: '/',
    category: 'Heritage & History',
    seoTitle: 'ISKCON Ghaziabad – Sri Sri Radha Madan Mohan Mandir | Official Heritage Archive',
    seoDescription: 'Discover the history, Gaudiya Vaishnava philosophy, Jaipur sandstone architecture, daily aarti timings, and festivals of ISKCON Sri Sri Radha Madan Mohan Temple, Raj Nagar, Ghaziabad.',
    heroKicker: 'SRI SRI RADHA MADAN MOHAN MANDIR · RAJ NAGAR, GHAZIABAD',
    searchKeywords: ['home', 'iskcon ghaziabad', 'radha madan mohan', 'raj nagar', '2007', 'welcome', 'darshan'],
    summary: 'Institutional portal and digital heritage museum for ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad.'
  },
  {
    id: 'about',
    label: 'About the Temple',
    shortLabel: 'About',
    path: '/about',
    category: 'Heritage & History',
    seoTitle: 'About Sri Sri Radha Madan Mohan Mandir – ISKCON Temple Ghaziabad',
    seoDescription: 'Learn about the institutional history, Gaudiya Vaishnava lineage, cultural mission, and spiritual role of ISKCON Sri Sri Radha Madan Mohan Mandir in Raj Nagar, Ghaziabad.',
    heroKicker: 'INSTITUTIONAL MONOGRAPH & SPIRITUAL CHARTER',
    searchKeywords: ['about', 'iskcon meaning', 'international society for krishna consciousness', 'from devotion to institution', 'delhi ncr', 'mission'],
    summary: 'In-depth institutional introduction covering the meaning of ISKCON, Gaudiya Vaishnava lineage, and the transition from a local congregation to a permanent temple.'
  },
  {
    id: 'history',
    label: 'History & Timeline',
    shortLabel: 'History',
    path: '/history',
    category: 'Heritage & History',
    seoTitle: 'The Historical Journey of ISKCON Ghaziabad – 1966 to Present Timeline',
    seoDescription: 'Explore the 10-chapter historical narrative and interactive timeline of ISKCON Ghaziabad, from ancient Krishna devotion and Srila Prabhupada’s 1966 mission to the 2007 Raj Nagar inauguration.',
    heroKicker: 'ARCHIVAL CHRONICLE & TEN-CHAPTER HISTORICAL NARRATIVE',
    searchKeywords: ['history', 'timeline', 'arora family london', '2007 inauguration', 'gopal krishna goswami', 'nityananda trayodashi', '8000 people', 'three year construction'],
    summary: 'Comprehensive ten-chapter historical narrative and expandable chronological archive documenting the roots and establishment of ISKCON Ghaziabad.'
  },
  {
    id: 'srila-prabhupada',
    label: 'Srila Prabhupada',
    shortLabel: 'Srila Prabhupada',
    path: '/srila-prabhupada',
    category: 'Heritage & History',
    seoTitle: 'His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada – Founder-Acharya',
    seoDescription: 'Historical biography of His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada (1896–1977), Founder-Acharya of ISKCON, his literary legacy, Delhi connection, and influence on ISKCON Ghaziabad.',
    heroKicker: 'FOUNDER-ACHARYA OF THE INTERNATIONAL SOCIETY FOR KRISHNA CONSCIOUSNESS',
    searchKeywords: ['srila prabhupada', '1 september 1896', 'calcutta', 'bhaktisiddhanta sarasvati', 'jaladuta', '1965', 'bhagavad gita as it is', 'bhaktivedanta book trust', 'delhi'],
    summary: 'Dedicated biographical archive examining Srila Prabhupada’s early life in Calcutta, 1965 Jaladuta voyage, literary works, Delhi mission, and enduring legacy.'
  },
  {
    id: 'architecture',
    label: 'Temple Architecture',
    shortLabel: 'Architecture',
    path: '/architecture',
    category: 'Heritage & History',
    seoTitle: 'Architectural Heritage of Sri Sri Radha Madan Mohan Mandir – ISKCON Ghaziabad',
    seoDescription: 'Museum-grade architectural presentation of ISKCON Ghaziabad’s four-storey structure, Pink Jaipur stone facade, carved wooden altars, Italian marble flooring, gold-leaf ceiling motifs, and guesthouse.',
    heroKicker: 'SACRED GEOMETRY, PINK JAIPUR SANDSTONE & DEVOTIONAL CRAFTSMANSHIP',
    searchKeywords: ['architecture', 'four storey', 'pink jaipur stone', 'wooden altars', 'italian marble', 'gold leaf ceiling', 'chandeliers', 'spiral staircase', 'fifteen room guesthouse'],
    summary: 'Architectural monograph detailing the four-storey Raj Nagar sanctuary, Pink Jaipur sandstone masonry, carved wooden altars, Italian marble, and 15-room guesthouse.'
  },
  {
    id: 'deities',
    label: 'Presiding Deities',
    shortLabel: 'Deities',
    path: '/deities',
    category: 'Sacred Tradition',
    seoTitle: 'The Divine Presences of ISKCON Ghaziabad – Radha Madan Mohan, Jagannath & Gaura-Nitai',
    seoDescription: 'Discover the theology, historical iconography, and devotional traditions of the presiding deities at ISKCON Ghaziabad: Sri Sri Radha Madan Mohan, Sri Jagannath Baladeva Subhadra, and Sri Sri Gaura-Nitai.',
    heroKicker: 'ARCHA-VIGRAHA THEOLOGY & SACRED ICONOGRAPHY',
    searchKeywords: ['deities', 'sri sri radha madan mohan', 'sanatana goswami', 'jagannath baladeva subhadra', 'puri', 'sri sri gaura nitai', 'chaitanya mahaprabhu', 'nityananda prabhu'],
    summary: 'Devotional and theological study of the three altars at ISKCON Ghaziabad: Sri Sri Radha Madan Mohan, Lord Jagannath, Baladeva and Subhadra, and Sri Sri Gaura-Nitai.'
  },
  {
    id: 'philosophy',
    label: 'Spiritual Philosophy',
    shortLabel: 'Philosophy',
    path: '/philosophy',
    category: 'Sacred Tradition',
    seoTitle: 'Understanding the Philosophy of Krishna Consciousness – Gaudiya Vaishnavism',
    seoDescription: 'Educational guide to Gaudiya Vaishnava philosophy, Achintya-Bhedabheda-Tattva, Bhakti Yoga, the nine processes of devotional service (Navadha Bhakti), and the Hare Krishna Mahamantra.',
    heroKicker: 'GAUDIYA VAISHNAVA VEDANTA & NAVADHA BHAKTI',
    searchKeywords: ['philosophy', 'bhakti yoga', 'navadha bhakti', 'shravanam', 'kirtanam', 'hare krishna mahamantra', 'bhagavad gita', 'srimad bhagavatam', 'karma', 'dharma', 'soul'],
    summary: 'Comprehensive philosophical treatise on Gaudiya Vaishnavism, the eternal nature of the soul, the nine processes of Bhakti, and scriptural references from Bhagavad-gita.'
  },
  {
    id: 'daily-worship',
    label: 'Daily Worship',
    shortLabel: 'Daily Worship',
    path: '/daily-worship',
    category: 'Sacred Tradition',
    seoTitle: 'The Daily Rhythm of Divine Worship – ISKCON Ghaziabad Aarti Schedule & Timings',
    seoDescription: 'Complete daily worship and aarti schedule at ISKCON Ghaziabad from 4:30 AM Mangala Aarti to 8:30 PM Shayan Aarti, including Srimad Bhagavatam and Bhagavad Gita lectures.',
    heroKicker: 'ASHTA-KALIYA LITURGICAL SCHEDULE & PANCHA-RATRIKA VIDHI',
    searchKeywords: ['daily worship', 'timings', 'schedule', 'mangala aarti 4:30 am', 'darshan aarti 7:15 am', 'bhoga aarti 12:30 pm', 'gaura aarti 7:00 pm', 'shayan aarti 8:30 pm'],
    summary: 'Published timetable and liturgical explanation of the eight daily temple ceremonies, scriptural discourses, darshan etiquette, and prasadam tradition.'
  },
  {
    id: 'festivals',
    label: 'Festivals',
    shortLabel: 'Festivals',
    path: '/festivals',
    category: 'Sacred Tradition',
    seoTitle: 'Celebrating the Eternal Traditions of Krishna Bhakti – ISKCON Ghaziabad Festivals',
    seoDescription: 'Explore the scriptural origins, rituals, and celebrations of major Vaishnava festivals at ISKCON Ghaziabad: Janmashtami, Ratha Yatra, Gaura Purnima, Radhashtami, Govardhan Puja, and Nityananda Trayodashi.',
    heroKicker: 'VAISHNAVA LITURGICAL CALENDAR & SACRED OBSERVANCES',
    searchKeywords: ['festivals', 'janmashtami', 'ratha yatra', 'gaura purnima', 'radhashtami', 'govardhan puja', 'nityananda trayodashi', 'holi', 'calendar'],
    summary: 'Cultural and liturgical archive of the major annual festivals celebrated at ISKCON Ghaziabad, including historical origins, rituals, and Vaishnava calendar context.'
  },
  {
    id: 'social-contributions',
    label: 'Social Contributions',
    shortLabel: 'Social Service',
    path: '/social-contributions',
    category: 'Community & Future',
    seoTitle: 'Serving Society Through Spiritual Values – Social & Educational Outreach',
    seoDescription: 'Discover how ISKCON Ghaziabad serves society through Bhagavad Gita education, youth engagement, prasadam distribution, spiritual literature, and community seva.',
    heroKicker: 'COMPASSIONATE SEVA, VEDIC EDUCATION & COMMUNITY WELFARE',
    searchKeywords: ['social contributions', 'seva', 'food for life', 'prasadam distribution', 'youth engagement', 'bhagavad gita education', 'book distribution', 'volunteer'],
    summary: 'Documentation of educational, youth, cultural, and food distribution initiatives, distinguishing global ISKCON programs from local Ghaziabad activities.'
  },
  {
    id: 'wave-city-project',
    label: 'Wave City Project',
    shortLabel: 'Wave City',
    path: '/wave-city-project',
    category: 'Community & Future',
    seoTitle: 'Expanding the Vision: ISKCON Wave City Temple Project, Ghaziabad',
    seoDescription: 'Historical and institutional overview of the separate ISKCON Wave City Temple development project in Ghaziabad, including reported 2012 land acquisition, 2013 Bhoomi Pujan, and 2020 construction updates.',
    heroKicker: 'SEPARATE INSTITUTIONAL EXPANSION · NH-24 WAVE CITY CORRIDOR',
    searchKeywords: ['wave city project', '2012 land acquisition', '2013 bhoomi pujan', '2020 construction', 'cultural complex', 'expansion'],
    summary: 'Clear institutional documentation of the separate ISKCON Wave City Temple project, tracing reported milestones from 2012 to the present without conflating it with Raj Nagar.'
  },
  {
    id: 'gallery',
    label: 'Gallery',
    shortLabel: 'Gallery',
    path: '/gallery',
    category: 'Community & Future',
    seoTitle: 'Explore the Visual Heritage of ISKCON Ghaziabad – Archival & Architectural Gallery',
    seoDescription: 'Browse 12 curated categories of architectural studies, presiding deity iconography, festival traditions, and historical plates of ISKCON Sri Sri Radha Madan Mohan Mandir, Ghaziabad.',
    heroKicker: 'CURATED VISUAL ARCHIVE & ARCHITECTURAL PLATES',
    searchKeywords: ['gallery', 'photographs', 'plates', 'lightbox', 'exterior', 'interior', 'deities', 'festivals'],
    summary: 'Categorized visual archive across 12 thematic collections with full-screen lightbox inspection, curatorial provenance notes, and transparent labeling.'
  },
  {
    id: 'visit',
    label: 'Visit the Temple',
    shortLabel: 'Visit',
    path: '/visit',
    category: 'Visitor Services',
    seoTitle: 'Plan Your Spiritual Visit to ISKCON Ghaziabad – Address, Timings & Directions',
    seoDescription: 'Visitor guide to ISKCON Sri Sri Radha Madan Mohan Mandir at R-11/35, Sector 11, Raj Nagar, Ghaziabad. View morning (4:30 AM–1:00 PM) and evening (4:30 PM–8:30 PM) hours, directions, and etiquette.',
    heroKicker: 'PILGRIM & VISITOR HANDBOOK · SECTOR 11, RAJ NAGAR',
    searchKeywords: ['visit', 'address', 'r-11/35 sector 11 raj nagar', 'directions', 'visiting hours', 'etiquette', 'dress code', 'guesthouse', 'map'],
    summary: 'Practical pilgrim and visitor guide with verified Raj Nagar postal address, morning and evening darshan hours, transport routes, temple etiquette, and interactive map.'
  },
  {
    id: 'contact',
    label: 'Contact Us',
    shortLabel: 'Contact',
    path: '/contact',
    category: 'Visitor Services',
    seoTitle: 'Connect With ISKCON Ghaziabad – Official Address, Phone & Enquiry Desk',
    seoDescription: 'Contact ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad (+91 92176 40062). Submit general, visit, festival, or volunteering enquiries to the temple secretariat.',
    heroKicker: 'TEMPLE SECRETARIAT & PUBLIC ENQUIRY REGISTRY',
    searchKeywords: ['contact', 'phone', '92176 40062', 'enquiry form', 'volunteer', 'address', 'secretariat'],
    summary: 'Verified institutional contact directory, departmental enquiry guidance, and genuine backend-connected secretariat correspondence form.'
  }
];

export const PRIMARY_SOURCES = [
  {
    id: 'src-1',
    title: 'Official ISKCON Ghaziabad Institutional Portal',
    url: 'https://iskconghaziabad.com/',
    type: 'Primary Institutional Record',
    note: 'Source for published temple name (Sri Sri Radha Madan Mohan Mandir), postal address (R-11/35, Sector 11, Raj Nagar, Ghaziabad 201002), published contact number (+91 92176 40062), and daily worship schedule.'
  },
  {
    id: 'src-2',
    title: 'ISKCON Ghaziabad Official Historical Overview ("About Us")',
    url: 'https://iskconghaziabad.com/about/',
    type: 'Institutional Historical Account',
    note: 'Source for the temple’s 2007 inauguration on Nityananda Trayodashi, land contribution by the Arora family of London, three-year construction period, architectural features (four storeys, Pink Jaipur stone, Italian marble, wooden altars, 15-room guesthouse), and Wave City project milestones.'
  },
  {
    id: 'src-3',
    title: 'ISKCON News – Official News Agency of the International Society for Krishna Consciousness',
    url: 'https://iskconnews.org/',
    type: 'Institutional News Archive',
    note: 'Reference archive for broader ISKCON NCR developments, leadership of His Holiness Gopal Krishna Goswami Maharaj, and regional Vaishnava festival documentation.'
  },
  {
    id: 'src-4',
    title: 'ISKCON Desire Tree – Directory of ISKCON Centers (Ghaziabad Entry, 2011)',
    url: 'https://centers.iskcondesiretree.com/2011/06/03/ghaziabad/',
    type: 'Archival Directory Record',
    note: 'Corroborating directory documentation for the Raj Nagar temple’s early post-2007 congregation and deity installations.'
  }
];
