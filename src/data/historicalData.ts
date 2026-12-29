export interface HistoricalChapter {
  chapterNumber: string;
  id: string;
  title: string;
  subtitle: string;
  periodLabel: string;
  epistemicStatus: 'Classical & Scriptural Tradition' | 'Documented Historical Record' | 'Institutional Historical Account' | 'Separate Project Record';
  paragraphs: string[];
  keyTakeaway: string;
  visualId: string;
  imageSrc: string;
  visualCaption: string;
}

export interface TimelineEventItem {
  year: string;
  title: string;
  verificationCategory: 'Documented Historical Date' | 'Approximate Historical Period' | 'Institutional Account (Reported)' | 'Present Historical Perspective';
  location: string;
  summary: string;
  expandedNarrative: string[];
  sourceNote: string;
}

export interface PrabhupadaMilestone {
  year: string;
  title: string;
  location: string;
  description: string;
}

export const HISTORICAL_CHAPTERS: HistoricalChapter[] = [
  {
    chapterNumber: 'Chapter I',
    id: 'ancient-roots',
    title: 'Ancient Roots of Krishna Worship in Northern India',
    subtitle: 'From Vedic and Puranic Foundations to the Sacred Geography of Braj-Mandala',
    periodLabel: 'Antiquity – Classical Period',
    epistemicStatus: 'Classical & Scriptural Tradition',
    paragraphs: [
      'The worship of Sri Krishna in northern India rests upon a multi-millennial continuum of scriptural literature, epigraphic monuments, and living devotional geography centered in the Yamuna river basin. Within the canonical corpus of the Mahabharata (specifically the Bhagavad-gita), the Harivamsa, the Vishnupurana, and the Srimad Bhagavatam (Bhagavata Purana), Krishna is revealed not merely as a historical Yadava prince or moral teacher, but as Svayam Bhagavan—the original, all-attractive Supreme Personality of Godhead.',
      'Geographically, the western Uttar Pradesh plains surrounding Ghaziabad, Hastinapura, Indraprastha (ancient Delhi), and Mathura-Vrindavan form the historical heartland associated with these traditions. Hastinapura, located northeast of modern Ghaziabad in the Meerut division, and Indraprastha, immediately across the Yamuna to the west, mark the political and cultural landscapes described in the Mahabharata narratives where Krishna served as divine envoy and speaker of the Bhagavad-gita.',
      'Over centuries, classical Vaishnava Vedanta schools—including those of Ramanujacharya, Madhvacharya, Nimbarkacharya, and Vallabhacharya—systematized the theology of personal devotion (bhakti) over impersonal monism, establishing the philosophical infrastructure upon which later North Indian temple culture flourished.'
    ],
    keyTakeaway: 'Ghaziabad sits directly along the ancient cultural corridor linking Indraprastha (Delhi), Hastinapura, and the sacred Braj-mandala region of Mathura-Vrindavan.',
    visualId: 'ancient-manuscript-plate',
    imageSrc: '/assets/iskcon/gzb-glimpse-4.webp',
    visualCaption: 'Bhagavad-gita As It Is, sacred tulasi japa mala, and traditional brass ghee lamp from the ISKCON Ghaziabad archive—representing the living scriptural continuum of Northern India.'
  },
  {
    chapterNumber: 'Chapter II',
    id: 'gaudiya-vaishnavism',
    title: 'The Development of Gaudiya Vaishnavism',
    subtitle: 'Sri Chaitanya Mahaprabhu, the Six Goswamis of Vrindavan, and the Madan Mohan Legacy',
    periodLabel: '15th – 17th Century CE',
    epistemicStatus: 'Documented Historical Record',
    paragraphs: [
      'In the late fifteenth and early sixteenth centuries, Sri Chaitanya Mahaprabhu (1486–1534 CE) inaugurated the Gaudiya Vaishnava movement in Nadia, Bengal, and Jagannath Puri, Odisha. Emphasizing the congregational chanting of the Holy Names (nama-sankirtana) and the philosophical synthesis of Achintya-Bhedabheda-Tattva (inconceivable simultaneous oneness and difference between the Supreme Lord and His energies), Sri Chaitanya revitalized devotional life across eastern and northern India.',
      'Crucially for the spiritual lineage of ISKCON Ghaziabad, Sri Chaitanya Mahaprabhu commissioned His principal scholarly disciples—the Six Goswamis of Vrindavan (Rupa Goswami, Sanatana Goswami, Jiva Goswami, Raghunatha Bhatta Goswami, Gopala Bhatta Goswami, and Raghunatha Dasa Goswami)—to excavate the lost sacred sites of Vrindavan, compose authoritative Sanskrit treatises on bhakti-rasa, and establish formal temple worship.',
      'Foremost among the deities established in sixteenth-century Vrindavan was Sri Madan Mohan, discovered and worshiped by Srila Sanatana Goswami on Dvadashaditya Hill beside the Yamuna. In Gaudiya Vaishnava theology, Madan Mohan ("He who enchants even Cupid") represents sambandha-jnana: the foundational stage of re-establishing the soul’s forgotten relationship with Krishna, overcoming the pull of material sense attraction. By dedicating the Ghaziabad temple to Sri Sri Radha Madan Mohan, the institution directly links a modern twenty-first-century congregation to Sanatana Goswami’s sixteenth-century Vrindavan sanctuary.'
    ],
    keyTakeaway: 'The presiding Deity name "Sri Sri Radha Madan Mohan" directly honors the primary Vrindavan temple tradition established by Srila Sanatana Goswami in the 16th century.',
    visualId: 'vrindavan-goswami-lineage',
    imageSrc: '/assets/iskcon/wiki-iskcon-vrindavan.jpg',
    visualCaption: 'Verified photograph of ISKCON Sri Krishna-Balarama Mandir in Raman Reti, Vrindavan (Wikimedia Commons), illustrating the carved Rajasthani sandstone heritage of Braj.'
  },
  {
    chapterNumber: 'Chapter III',
    id: 'prabhupada-international-mission',
    title: 'Srila Prabhupada’s International Mission (1966)',
    subtitle: 'From Calcutta and Vrindavan to the Incorporation of ISKCON in New York City',
    periodLabel: '1896 – 1966',
    epistemicStatus: 'Documented Historical Record',
    paragraphs: [
      'During the nineteenth and early twentieth centuries, the Gaudiya Vaishnava intellectual renaissance was spearheaded by Srila Bhaktivinoda Thakura (1838–1914) and his son Srila Bhaktisiddhanta Sarasvati Thakura (1874–1937), founder of the Gaudiya Math. In 1922, at their very first meeting in Calcutta, Srila Bhaktisiddhanta Sarasvati Thakura instructed a young Abhay Charan De—later known to the world as His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada—to broadcast the message of Sri Chaitanya Mahaprabhu in the English language.',
      'After decades of preparation, scriptural translation, and solitary writing at the historic Radha-Damodara Temple in Vrindavan, Srila Prabhupada departed India in August 1965 at the age of sixty-nine aboard the steamship Jaladuta. Arriving in the United States with practically no financial resources—carrying only trunks of his multi-volume English translation and commentary on the First Canto of Srimad Bhagavatam—he legally incorporated the International Society for Krishna Consciousness (ISKCON) in New York City in July 1966.',
      'Within the eleven years between 1966 and his physical departure in November 1977, Srila Prabhupada circled the globe fourteen times, established more than a hundred temples, rural communities, and educational centers worldwide, founded the Bhaktivedanta Book Trust (BBT), and authored over seventy volumes of authoritative translations and commentaries.'
    ],
    keyTakeaway: 'Incorporated in New York in July 1966, ISKCON transformed Gaudiya Vaishnavism into a global spiritual movement while remaining anchored in orthodox Vedic textual authority.',
    visualId: 'jaladuta-1965-voyage',
    imageSrc: '/assets/iskcon/wiki-prabhupada-1967.jpg',
    visualCaption: 'Archival February 1967 photograph of ISKCON Founder-Acharya His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada chanting with kartals beside Lord Jagannath (Wikimedia Commons).'
  },
  {
    chapterNumber: 'Chapter IV',
    id: 'delhi-connection',
    title: 'The Delhi Connection and NCR Expansion Vision',
    subtitle: 'Srila Prabhupada’s Early Printing Labors in Old Delhi and the Growth of the National Capital Region Network',
    periodLabel: '1959 – 1990s',
    epistemicStatus: 'Documented Historical Record',
    paragraphs: [
      'Prior to his historic departure for the West in 1965, Delhi played a pivotal role in Srila Prabhupada’s literary mission. Living in modest quarters at the Chippiwada Radha-Krishna temple in Old Delhi during the early 1960s, he personally wrote, edited, procured paper, oversaw printing presses, and distributed the first three volumes of his English Srimad Bhagavatam—often walking through the streets of the capital in both summer heat and winter chill.',
      'Upon returning to India with his international disciples in the 1970s, Srila Prabhupada emphasized that India’s urban centers—and particularly the National Capital Region—needed vibrant, well-organized temples that could re-inspire educated Indian citizens and youth who were increasingly alienated from their own philosophical heritage. His vision articulated in 1973 and subsequent years called for major cultural and educational complexes in Delhi and its surrounding satellite cities.',
      'As the Delhi-NCR belt underwent rapid demographic and industrial expansion in the late twentieth century, disciples of Srila Prabhupada—most notably His Holiness Gopal Krishna Goswami Maharaj (1944–2024), who served as a Governing Body Commissioner (GBC) and spiritual mentor for northern India—oversaw the systematic development of temples across the capital region, including the landmark East of Kailash temple (inaugurated in 1998) and the growing outreach centers in Noida, Faridabad, Gurugram, and Ghaziabad.'
    ],
    keyTakeaway: 'Delhi-NCR served first as the crucible where Srila Prabhupada printed his original Srimad Bhagavatam volumes in the early 1960s, and later as a primary hub for institutional temple development.',
    visualId: 'delhi-ncr-heritage-map',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-exterior.jpg',
    visualCaption: 'Verified photograph of ISKCON Sri Sri Radha Parthasarathi Mandir, New Delhi (Wikimedia Commons), representing the flagship Delhi-NCR temple network.'
  },
  {
    chapterNumber: 'Chapter V',
    id: 'ghaziabad-congregation',
    title: 'Development of the Ghaziabad Congregation (Pre-2007)',
    subtitle: 'Householder Satsangs, Nama-Hatta Gatherings, and Grassroots Devotional Community',
    periodLabel: 'Pre-2007 Period (Approximate)',
    epistemicStatus: 'Institutional Historical Account',
    paragraphs: [
      'Before the physical sandstone spires of Sri Sri Radha Madan Mohan Mandir rose in Sector 11, Raj Nagar, the presence of ISKCON in Ghaziabad began organically as a congregational community. Situated immediately east of Delhi across the Hindon River, Ghaziabad grew rapidly as an industrial, residential, and educational municipality whose families sought authentic spiritual association without having to travel deep into South or Central Delhi for every festival or Sunday program.',
      'During the years preceding 2007, local devotees and visiting preachers organized regular Nama-Hatta programs (home-based congregational chanting, Bhagavad-gita study circles, and prasadam fellowship) in residential neighborhoods across Ghaziabad. These weekly gatherings nurtured a dedicated nucleus of householder (grihastha) families, youth participants, and life patrons.',
      'As attendance at home satsangs and public Janmashtami programs steadily outgrew temporary venues, the local congregation and senior ISKCON Delhi-NCR leadership recognized the necessity of establishing a permanent, architecturally traditional temple in the heart of Ghaziabad—specifically within the accessible, well-planned residential enclave of Raj Nagar.'
    ],
    keyTakeaway: 'The Raj Nagar temple did not emerge in isolation; it crystallized out of years of grassroots congregational Nama-Hatta satsangs and Bhagavad-gita study circles in Ghaziabad.',
    visualId: 'congregational-kirtan-study',
    imageSrc: '/assets/iskcon/gzb-prabhupada-pbt17.webp',
    visualCaption: 'Photograph of ISKCON Ghaziabad devotees and brahmacharis engaged in congregational japa meditation and spiritual fellowship (Official ISKCON Ghaziabad Archive).'
  },
  {
    chapterNumber: 'Chapter VI',
    id: 'land-donation',
    title: 'The Arora Family Land Contribution',
    subtitle: 'Transnational Devotional Philanthropy Linking London and Raj Nagar, Ghaziabad',
    periodLabel: 'Early 2000s (Reported Institutional Account)',
    epistemicStatus: 'Institutional Historical Account',
    paragraphs: [
      'A decisive turning point in the institutional history of ISKCON Ghaziabad occurred through a remarkable act of devotional philanthropy documented in the temple’s official historical account. According to the published records of ISKCON Ghaziabad, the land for the permanent temple at R-11/35, Sector 11, Raj Nagar was contributed by the pious Arora family based in London.',
      'This transnational contribution exemplifies a recurring historical pattern within the modern Gaudiya Vaishnava movement: members of the global Indian diaspora, having been deeply touched by Srila Prabhupada’s mission abroad in centers such as London, dedicating ancestral or family resources in India toward the permanent establishment of Deity worship and spiritual education in their homeland.',
      'Located in Sector 11 of Raj Nagar—one of Ghaziabad’s most peaceful, tree-lined, and centrally connected residential sectors—the donated plot provided an ideal setting for a multi-storey urban temple capable of accommodating an altar hall, lecture spaces, kitchens, and a residential guesthouse.'
    ],
    keyTakeaway: 'According to the temple’s official historical account, the land in Raj Nagar was donated by the Arora family from London, enabling the transition from a mobile congregation to a permanent sanctuary.',
    visualId: 'bhoomi-dedication-scroll',
    imageSrc: '/assets/iskcon/gzb-altar-darshan.webp',
    visualCaption: 'Documentary exterior photograph of ISKCON Sri Sri Radha Madan Mohan Mandir at R-11/35, Sector 11, Raj Nagar, Ghaziabad, built on the land contributed by the Arora family from London.'
  },
  {
    chapterNumber: 'Chapter VII',
    id: 'temple-construction',
    title: 'Three Years of Temple Construction & Architectural Craftsmanship',
    subtitle: 'Integrating Traditional Pink Jaipur Stone, Italian Marble, and Carved Wooden Altars',
    periodLabel: 'c. 2004 – 2007 (Reported Three-Year Period)',
    epistemicStatus: 'Institutional Historical Account',
    paragraphs: [
      'Following the acquisition and consecration of the Raj Nagar site, construction of the Sri Sri Radha Madan Mohan Mandir proceeded over a reported period of approximately three years. Rather than erecting a utilitarian modern hall, the project leadership envisioned a structure that would evoke the sacred architectural heritage of Rajasthan and Braj while efficiently utilizing a multi-storey urban footprint.',
      'Rising across four storeys, the exterior of the building was clad in traditional Pink Jaipur stone, carved with classical ornamental motifs, jharokha-inspired window frames, and lotus borders. Inside, artisans installed expansive Italian marble flooring to create a luminous, cool, and serene main darshan hall, crowned by gold-leaf ceiling motifs and decorative crystal chandeliers.',
      'For the sanctum sanctorum (garbhagriha), master woodworkers crafted three ornate wooden altars to house the presiding Deities. Additional architectural provisions included a distinctive spiral staircase and an integrated fifteen-room guesthouse designed to host visiting sannyasis, scholars, and pilgrims.'
    ],
    keyTakeaway: 'Constructed over a reported three-year period, the four-storey sanctuary synthesizes Pink Jaipur sandstone masonry, Italian marble, and hand-carved wooden altars.',
    visualId: 'jaipur-sandstone-elevation',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-2026.jpg',
    visualCaption: 'Verified ISKCON sanctuary interior photograph showing ornate golden-carved wooden altar (simhasana) craftsmanship and white marble lattice work.'
  },
  {
    chapterNumber: 'Chapter VIII',
    id: 'inauguration-2007',
    title: 'The Historic Inauguration of 2007 on Nityananda Trayodashi',
    subtitle: 'Prana-Pratishtha Ceremonies Under the Leadership of H.H. Gopal Krishna Goswami Maharaj',
    periodLabel: '2007 (Nityananda Trayodashi)',
    epistemicStatus: 'Institutional Historical Account',
    paragraphs: [
      'The culmination of the three-year construction effort took place in 2007 on the auspicious Vaishnava festival of Nityananda Trayodashi—the appearance day of Lord Nityananda Prabhu, the eternal associate of Sri Chaitanya Mahaprabhu and the embodiment of unconditional spiritual mercy (adi-guru). Choosing Nityananda Trayodashi for the installation (prana-pratishtha) carried profound theological significance, as Gaudiya Vaishnavas hold that devotion to Radha and Krishna becomes accessible only through the grace of Sri Nityananda.',
      'The grand inauguration ceremonies were presided over and guided by His Holiness Gopal Krishna Goswami Maharaj, senior disciple of Srila Prabhupada and Governing Body Commissioner, alongside senior Vaishnava acharyas, brahmanas, and temple leaders. Over multiple days of Vedic fire sacrifices (yajna), abhisheka bathing ceremonies, and continuous sankirtana, the presiding Deities—Sri Sri Radha Madan Mohan, Sri Jagannath, Baladeva and Subhadra, and Sri Sri Gaura-Nitai—were formally installed upon Their carved wooden altars.',
      'According to the temple’s published historical account, approximately 8,000 devotees, citizens, and dignitaries participated in the inauguration festivities, establishing ISKCON Sri Sri Radha Madan Mohan Mandir immediately as one of the foremost spiritual and cultural landmarks of Ghaziabad.'
    ],
    keyTakeaway: 'Inaugurated in 2007 on the auspicious day of Nityananda Trayodashi under the leadership of H.H. Gopal Krishna Goswami Maharaj, the ceremony drew a reported participation of approximately 8,000 people.',
    visualId: 'inauguration-2007-commemoration',
    imageSrc: '/assets/iskcon/wiki-gopal-krishna-goswami.jpg',
    visualCaption: 'Verified photograph of His Holiness Gopal Krishna Goswami Maharaj (1944–2024), under whose guiding leadership ISKCON Ghaziabad was inaugurated in 2007.'
  },
  {
    chapterNumber: 'Chapter IX',
    id: 'post-2007-development',
    title: 'Institutional Maturation After Inauguration (2007–Present)',
    subtitle: 'Daily Worship, Festival Culture, Youth Education, and Community Service in Ghaziabad',
    periodLabel: '2007 – Present',
    epistemicStatus: 'Documented Historical Record',
    paragraphs: [
      'In the nearly two decades since its 2007 inauguration, Sri Sri Radha Madan Mohan Mandir in Raj Nagar has maintained an unbroken daily cycle of eight liturgical worship intervals—from the 4:30 AM Mangala Aarti through the 8:30 PM Shayan Aarti—alongside twice-daily scriptural discourses on Srimad Bhagavatam and Bhagavad-gita.',
      'Beyond altar liturgy, the temple evolved into a multi-faceted educational and cultural institution for the Ghaziabad municipality. Systematic Bhagavad-gita study courses, youth character-building forums, children’s Sunday school classes, distribution of Vedic literature published by the Bhaktivedanta Book Trust, and sanctified prasadam distribution became integral pillars of temple life.',
      'Major annual festivals—especially Sri Krishna Janmashtami, the civic Ratha Yatra procession through Ghaziabad’s thoroughfares, Gaura Purnima, Radhashtami, Govardhan Puja, and the temple’s anniversary on Nityananda Trayodashi—draw large public participation, integrating classical Vaishnava performing arts, devotional music, and community service into the civic fabric of the city.'
    ],
    keyTakeaway: 'Since 2007, the Raj Nagar temple has functioned simultaneously as a house of uninterrupted daily worship, an academy of Vedic education, and a center of community service.',
    visualId: 'temple-interior-mandapa',
    imageSrc: '/assets/iskcon/gzb-deities-main.webp',
    visualCaption: 'Official darshan photograph of the presiding Deities of ISKCON Ghaziabad, Sri Sri Radha Madan Mohan, worshiped daily since the 2007 consecration.'
  },
  {
    chapterNumber: 'Chapter X',
    id: 'wave-city-expansion',
    title: 'The Wave City Temple Development Project',
    subtitle: 'A Separate Larger Cultural & Spiritual Complex Vision Along the NH-24 Corridor',
    periodLabel: '2012 – Present (Ongoing Project)',
    epistemicStatus: 'Separate Project Record',
    paragraphs: [
      'As Ghaziabad’s population and urban boundaries expanded rapidly eastward along National Highway 24 (now NH-9), ISKCON leadership initiated a separate, larger-scale temple and cultural center development project within the Wave City township in Ghaziabad. From a historical and institutional standpoint, it is essential to distinguish clearly between the established, fully operational Sri Sri Radha Madan Mohan Mandir in Sector 11, Raj Nagar (inaugurated in 2007) and the separate Wave City development project.',
      'According to institutional project reports, land acquisition for the Wave City project was reported in 2012, followed by the ceremonial Bhoomi Pujan (groundbreaking consecration) reported in 2013. Construction activity at the site was reported to have commenced in 2020, envisioning a grand cultural, educational, and devotional complex designed to serve the broader eastern NCR corridor.',
      'In keeping with strict historical documentation standards, while the Raj Nagar temple continues to serve as the vibrant, active headquarters of devotional worship in Ghaziabad, the Wave City project represents an ongoing long-term architectural and institutional expansion whose completion timelines remain subject to official project updates.'
    ],
    keyTakeaway: 'The Wave City Temple Project (land reported 2012, Bhoomi Pujan 2013, construction reported 2020) is a separate expansion initiative distinct from the active 2007 Raj Nagar temple.',
    visualId: 'wave-city-conceptual-study',
    imageSrc: '/assets/iskcon/gzb-temple-view-10.webp',
    visualCaption: 'Official 3D architectural rendering of the separate ISKCON Wave City temple complex along the NH-24 corridor in Ghaziabad.'
  }
];

export const HISTORICAL_TIMELINE_EVENTS: TimelineEventItem[] = [
  {
    year: '1966',
    title: 'Establishment of ISKCON in New York City',
    verificationCategory: 'Documented Historical Date',
    location: 'New York City, USA',
    summary: 'His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada legally incorporates the International Society for Krishna Consciousness (ISKCON) in July 1966.',
    expandedNarrative: [
      'Following his 1965 voyage from Calcutta aboard the steamship Jaladuta, Srila Prabhupada incorporated ISKCON in New York in July 1966, formulating its Seven Purposes centered on systematic propagation of spiritual knowledge, consciousness of Krishna as revealed in the Bhagavad-gita and Srimad Bhagavatam, and the congregational chanting of the Holy Names.',
      'This foundational legal and spiritual charter serves as the parent institutional framework under which ISKCON Ghaziabad operates.'
    ],
    sourceNote: 'Verified historical record; ISKCON Articles of Incorporation (July 1966).'
  },
  {
    year: '1973',
    title: 'Srila Prabhupada’s Vision for Expanding Temple Activities in the Delhi Region',
    verificationCategory: 'Documented Historical Date',
    location: 'New Delhi, India',
    summary: 'During his visits and correspondence in Delhi in 1973 and the early 1970s, Srila Prabhupada articulates the strategic importance of establishing prominent temples and educational centers in India’s capital region.',
    expandedNarrative: [
      'Having earlier printed his first three volumes of Srimad Bhagavatam in Old Delhi before 1965, Srila Prabhupada repeatedly stressed in 1973 that the National Capital Region required strong temples to preserve Vedic culture and share Bhagavad-gita wisdom with urban citizens, students, and civic leaders.',
      'This directive catalyzed the multi-decade expansion of ISKCON centers across Delhi and its neighboring NCR municipalities, including Ghaziabad.'
    ],
    sourceNote: 'Documented in Srila Prabhupada’s archival correspondence and biographies regarding the Delhi preaching mission.'
  },
  {
    year: 'Pre-2007',
    title: 'Development of the Ghaziabad Congregation & Construction Phase',
    verificationCategory: 'Approximate Historical Period',
    location: 'Ghaziabad, Uttar Pradesh',
    summary: 'Local devotees cultivate householder Nama-Hatta gatherings; the Arora family from London contributes land in Raj Nagar, followed by a reported three-year construction period.',
    expandedNarrative: [
      'Prior to 2007, devotional activities in Ghaziabad developed through grassroots congregational preaching, Bhagavad-gita study circles, and festival gatherings.',
      'As reported in the temple’s official historical account, the Arora family from London contributed the land in Sector 11, Raj Nagar, initiating an approximate three-year construction phase to build the four-storey Pink Jaipur sandstone and Italian marble sanctuary.'
    ],
    sourceNote: 'Reported in the official ISKCON Ghaziabad institutional history (iskconghaziabad.com/about/).'
  },
  {
    year: '2007',
    title: 'Inauguration of Sri Sri Radha Madan Mohan Mandir, Raj Nagar',
    verificationCategory: 'Documented Historical Date',
    location: 'R-11/35, Sector 11, Raj Nagar, Ghaziabad',
    summary: 'The Raj Nagar temple is formally inaugurated on the auspicious occasion of Nityananda Trayodashi under the leadership of H.H. Gopal Krishna Goswami Maharaj, with a reported attendance of approximately 8,000 people.',
    expandedNarrative: [
      'Coinciding with Nityananda Trayodashi in 2007, the presiding Deities—Sri Sri Radha Madan Mohan, Sri Jagannath, Baladeva and Subhadra, and Sri Sri Gaura-Nitai—were installed with full Vedic prana-pratishtha rites.',
      'Led by His Holiness Gopal Krishna Goswami Maharaj, the ceremony was attended by approximately 8,000 participants according to temple records, inaugurating the permanent Raj Nagar sanctuary.'
    ],
    sourceNote: 'Primary institutional record: ISKCON Ghaziabad Official Website (iskconghaziabad.com/about/).'
  },
  {
    year: '2012',
    title: 'Wave City Project Land Acquisition (Reported)',
    verificationCategory: 'Institutional Account (Reported)',
    location: 'Wave City, NH-24 Corridor, Ghaziabad',
    summary: 'Land acquisition is reported in 2012 for a separate, larger-scale ISKCON cultural and spiritual complex in Wave City, Ghaziabad.',
    expandedNarrative: [
      'To serve the expanding eastern NCR corridor and accommodate larger cultural, educational, and festival facilities beyond the urban footprint of Sector 11 Raj Nagar, project records report the acquisition of land in Wave City in 2012.',
      'This project is organizationally distinct from the active 2007 Raj Nagar temple.'
    ],
    sourceNote: 'Reported institutional project milestone (ISKCON Wave City project documentation).'
  },
  {
    year: '2013',
    title: 'Wave City Bhoomi Pujan Ceremony (Reported)',
    verificationCategory: 'Institutional Account (Reported)',
    location: 'Wave City, Ghaziabad',
    summary: 'The ceremonial groundbreaking and land consecration (Bhoomi Pujan) for the Wave City temple project is reported in 2013.',
    expandedNarrative: [
      'Following the reported 2012 land acquisition, traditional Vedic Bhoomi Pujan rites were reported in 2013 to sanctify the site for the proposed cultural and devotional complex in Wave City.'
    ],
    sourceNote: 'Reported institutional project milestone.'
  },
  {
    year: '2020',
    title: 'Reported Commencement of Construction Activity at Wave City',
    verificationCategory: 'Institutional Account (Reported)',
    location: 'Wave City, Ghaziabad',
    summary: 'Project updates report the beginning of construction activity at the separate Wave City temple development site in 2020.',
    expandedNarrative: [
      'According to institutional reports, physical construction activity at the Wave City site commenced in 2020. The development remains an ongoing long-term project, and prospective visitors should note that regular daily darshan and temple activities continue at the established Raj Nagar temple.'
    ],
    sourceNote: 'Reported institutional project milestone; completion remains a future projection.'
  },
  {
    year: '2026',
    title: 'Present Historical Perspective & Digital Heritage Documentation',
    verificationCategory: 'Present Historical Perspective',
    location: 'Raj Nagar & Wave City, Ghaziabad',
    summary: 'Nearly two decades after its 2007 inauguration, Sri Sri Radha Madan Mohan Mandir stands as an established pillar of Gaudiya Vaishnava worship, Vedic education, and community service in Ghaziabad.',
    expandedNarrative: [
      'From the vantage point of 2026, ISKCON Ghaziabad encompasses both a mature, thriving heritage sanctuary in Sector 11, Raj Nagar—with its uninterrupted eightfold daily worship schedule, vibrant festival calendar, and educational outreach—and an ongoing architectural vision at Wave City.',
      'This digital archive preserves and presents the verified institutional record while distinguishing documented history from ongoing architectural projections.'
    ],
    sourceNote: 'Present curatorial synthesis (2026).'
  }
];

export const PRABHUPADA_BIOGRAPHY_SECTIONS = [
  {
    number: '01',
    title: 'Early Life in Calcutta & Birth on 1 September 1896',
    period: '1896 – 1915',
    content: [
      'His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada appeared in this world on 1 September 1896—the day after Sri Krishna Janmashtami, on the auspicious occasion of Nandotsava—in the Tollygunge suburb of Calcutta (now Kolkata). Named Abhay Charan ("one who is fearless, having taken shelter at Lord Krishna’s lotus feet") by his father, Gour Mohan De, and mother, Rajani De, he was raised in an atmosphere steeped in pure Vaishnava devotion.',
      'Gour Mohan De was a devout cloth merchant belonging to the aristocratic Suvarna-vanik community who maintained daily worship of the family Deity, Sri Sri Radha-Govinda, at their home on Harrison Road (now Mahatma Gandhi Road). From early childhood, young Abhay regularly visited the nearby Radha-Govinda temple of the Mullick family, learned to play the mridanga drum, and organized his own childhood Ratha Yatra chariot festival modeled on the sacred tradition of Jagannath Puri.'
    ]
  },
  {
    number: '02',
    title: 'Family, Cultural Background & Collegiate Education',
    period: '1916 – 1921',
    content: [
      'Growing up in early twentieth-century Calcutta—then the intellectual and administrative capital of British India—Abhay Charan De received a rigorous classical and modern education at the prestigious Scottish Church College. There he studied English literature, philosophy, Sanskrit, and economics alongside peers who were deeply engaged in India’s cultural and independence movements.',
      'After completing his B.A. examination in 1920, Abhay declined to accept his formal diploma in solidarity with the Gandhian non-cooperation call for national self-reliance. Shortly thereafter, Dr. Kartick Chandra Bose appointed him as a department manager at Bose’s Chemical Laboratory in Calcutta, beginning a career in pharmaceutical chemistry that supported his young family in Allahabad (Prayagraj) and Calcutta.'
    ]
  },
  {
    number: '03',
    title: 'The Historic Meeting with Srila Bhaktisiddhanta Sarasvati Thakura (1922)',
    period: '1922',
    content: [
      'In 1922, a friend persuaded Abhay to visit the headquarters of the Gaudiya Math at Ultadanga Junction in Calcutta to meet Srila Bhaktisiddhanta Sarasvati Thakura—a towering Vaishnava scholar, sannyasi, and son of Srila Bhaktivinoda Thakura. Before Abhay and his friend had scarcely seated themselves after offering respectful obeisances, Srila Bhaktisiddhanta Sarasvati Thakura addressed them with an extraordinary visionary instruction: "You are educated young men. Why don’t you preach Lord Chaitanya’s message throughout the whole world?"',
      'When Abhay politely inquired whether India did not first require political independence before its spiritual philosophy would be taken seriously abroad, Srila Bhaktisiddhanta Sarasvati Thakura replied that Krishna consciousness was an eternal spiritual truth needed urgently by all humanity regardless of temporary political changes. Deeply impressed by the acharya’s spiritual brilliance and scholarly conviction, Abhay later remarked that in his heart he accepted Srila Bhaktisiddhanta Sarasvati Thakura as his spiritual master that very evening in 1922.'
    ]
  },
  {
    number: '04',
    title: 'Spiritual Initiation in Allahabad & Early Preaching Mission',
    period: '1932 – 1943',
    content: [
      'Having relocated to Allahabad (Prayagraj) to establish Prayag Pharmacy, Abhay assisted the local Gaudiya Math branch and in November 1932 received formal harinama and diksha initiation from Srila Bhaktisiddhanta Sarasvati Thakura, receiving the initiated name Abhay Charanaravinda.',
      'In 1935, on the occasion of the sixty-second appearance day (Vyasa-puja) of his spiritual master in Bombay, Abhay composed a celebrated poetic homage and philosophical essay that delighted Srila Bhaktisiddhanta Sarasvati Thakura, who showed the composition to guests and remarked on Abhay’s literary skill. In December 1936, just weeks before departing this world, Srila Bhaktisiddhanta Sarasvati Thakura wrote a final letter to Abhay reiterating his 1922 mandate: "I am fully confident that you can explain in English our thoughts and arguments to the people who are not conversant with the languages of Bengal and Hindi... This will do much good to yourself as well as your audience."'
    ]
  },
  {
    number: '05',
    title: 'Founding of Back to Godhead & Recognition as "Bhaktivedanta"',
    period: '1944 – 1953',
    content: [
      'Amid the global turmoil of World War II and the 1943 Bengal crisis, Abhay Charanaravinda launched a fortnightly English periodical titled Back to Godhead in February 1944 from Calcutta. Writing every article, typing the manuscripts himself, overcoming wartime paper rationing, and distributing copies personally, he demonstrated that Vedic theology could address the deepest moral, social, and existential crises of modern civilization.',
      'In 1947, recognizing his profound scriptural erudition and unalloyed devotion, the Gaudiya Vaishnava Society honored him with the title "Bhaktivedanta"—signifying one in whom devotional service (bhakti) and the ultimate conclusion of Vedic philosophy (vedanta) are harmonized. In 1953, in Jhansi, he initiated his first organizational endeavor, the League of Devotees, as a precursor to his later worldwide mission.'
    ]
  },
  {
    number: '06',
    title: 'Renunciation (Sannyasa), Vrindavan & the Delhi Connection',
    period: '1954 – 1965',
    content: [
      'Retiring from household life (vanaprastha) in the mid-1950s and accepting the renounced order of life (sannyasa) in September 1959 in Mathura from his godbrother Srila Bhakti Prajnana Keshava Goswami Maharaj, he became known as A. C. Bhaktivedanta Swami. Establishing his scholarly base in two humble rooms at the sixteenth-century Sri Sri Radha-Damodara Temple in Seva-kunja, Vrindavan—where Srila Jiva Goswami and Srila Rupa Goswami had once resided—he embarked upon his magnum opus: the multi-volume English translation and commentary on the 18,000-verse Srimad Bhagavatam.',
      'During this crucial decade, Delhi became his operational publishing workshop. Residing intermittently in a modest room at the Chippiwada temple in Old Delhi, Srila Prabhupada wrote tirelessly into the night, personally purchased printing paper in Chawri Bazar, supervised local presses to publish the first three volumes of Srimad Bhagavatam (First Canto) between 1962 and 1965, and presented copies to Prime Minister Lal Bahadur Shastri and national libraries.'
    ]
  },
  {
    number: '07',
    title: 'The 1965 Voyage Aboard the Steamship Jaladuta',
    period: 'August – September 1965',
    content: [
      'Having secured a complimentary passenger cabin from Smt. Sumati Morarjee of the Scindia Steam Navigation Company and carrying a passport, forty Indian rupees, and steel trunks filled with two hundred three-volume sets of his Srimad Bhagavatam, the sixty-nine-year-old sannyasi boarded the cargo freighter Jaladuta at Calcutta port on 13 August 1965.',
      'The thirty-five-day transoceanic voyage tested his physical endurance severely; aboard ship he suffered two intense heart attacks over two consecutive days. Meditating upon Lord Krishna steering the chariot of Arjuna, he survived the crisis and composed two deeply moving Bengali and Sanskrit prayers in his diary upon arriving at Boston’s Commonwealth Pier on 17 September 1965—including "Markine Bhagavata-dharma" ("Teaching the Science of Devotion in America"), in which he prayed strictly to remain an instrument of his spiritual master’s compassion.'
    ]
  },
  {
    number: '08',
    title: 'Establishment of ISKCON (1966) & Worldwide Expansion',
    period: '1966 – 1977',
    content: [
      'After spending a harsh winter in Butler, Pennsylvania, and Manhattan, Srila Prabhupada rented a small storefront and apartment at 26 Second Avenue in New York’s Lower East Side in mid-1966. Conducting thrice-weekly evening Bhagavad-gita lectures, leading public kirtans in Tompkins Square Park, and cooking and serving prasadam himself, he attracted sincere seekers and incorporated the International Society for Krishna Consciousness (ISKCON) on 13 July 1966.',
      'From that single storefront, the movement expanded rapidly to San Francisco (1967), Montreal, London (where he met the Beatles and installed Sri Sri Radha-Londonisvara in 1969), Paris, Germany, Kenya, Australia, and back to India—establishing major heritage temples in Mayapur, Vrindavan (Krishna-Balarama Mandir, 1975), Mumbai (Juhu), and New Delhi.'
    ]
  },
  {
    number: '09',
    title: 'Monumental Literary Legacy & The Bhaktivedanta Book Trust',
    period: '1966 – 1977',
    content: [
      'Even while administering a global society of over a hundred centers, Srila Prabhupada slept only a few hours each night, rising around 1:00 AM to dictate translations and commentaries into a dictaphone during the quiet pre-dawn hours. In 1972, he established the Bhaktivedanta Book Trust (BBT), now the world’s largest publisher of classic Vaishnava and Vedic philosophical texts.',
      'His major published works include Bhagavad-gita As It Is (originally published by Macmillan in 1968 and in its complete unabridged edition in 1972), the multi-volume Srimad Bhagavatam (Cantos 1 through 10, Chapter 13), the seventeen-volume Sri Chaitanya-charitamrita, The Nectar of Devotion (a summary study of Rupa Goswami’s Bhakti-rasamrita-sindhu), Sri Isopanisad, and The Nectar of Instruction (Upadesamrta). Scholars at major universities worldwide have commended these works for their fidelity to the original Sanskrit and Bengali texts as well as their philosophical clarity.'
    ]
  },
  {
    number: '10',
    title: 'Why Srila Prabhupada Matters to ISKCON Ghaziabad',
    period: 'Enduring Spiritual Foundation',
    content: [
      'Within ISKCON Sri Sri Radha Madan Mohan Mandir, Ghaziabad, Srila Prabhupada is revered not merely as a historical founder, but as the living Founder-Acharya and preeminent shiksha-guru (instructing spiritual master) of every devotee and visitor who enters the temple. Every morning at 7:15 AM during Darshan Aarti, the congregation gathers before his vyasasana (exalted seat of the acharya) to offer Guru Puja.',
      'Every daily lecture delivered at 8:00 AM (Srimad Bhagavatam) and 7:30 PM (Bhagavad-gita) in the Raj Nagar temple hall is anchored directly in Srila Prabhupada’s translations and purports. Moreover, the very existence of ISKCON Ghaziabad—initiated by his dedicated disciple His Holiness Gopal Krishna Goswami Maharaj and supported by the London-based Arora family—is a direct fruit of Srila Prabhupada’s lifelong sacrifice to bridge East and West through Krishna consciousness.'
    ]
  }
];

export const PRABHUPADA_TIMELINE: PrabhupadaMilestone[] = [
  {
    year: '1896',
    title: 'Birth in Calcutta on Nandotsava',
    location: 'Tollygunge, Calcutta (Kolkata)',
    description: 'Born on 1 September 1896 (the day after Janmashtami) to Gour Mohan De and Rajani De as Abhay Charan De.'
  },
  {
    year: '1920',
    title: 'Graduation from Scottish Church College',
    location: 'Calcutta',
    description: 'Completes B.A. studies in English, philosophy, and economics; declines British diploma in support of the national movement.'
  },
  {
    year: '1922',
    title: 'First Meeting with Srila Bhaktisiddhanta Sarasvati Thakura',
    location: 'Ultadanga, Calcutta',
    description: 'Receives the pivotal instruction to broadcast the teachings of Sri Chaitanya Mahaprabhu in the English language.'
  },
  {
    year: '1932',
    title: 'Formal Spiritual Initiation (Diksha)',
    location: 'Allahabad (Prayagraj)',
    description: 'Initiated by Srila Bhaktisiddhanta Sarasvati Thakura as Abhay Charanaravinda Das.'
  },
  {
    year: '1944',
    title: 'Launch of Back to Godhead Magazine',
    location: 'Calcutta',
    description: 'Single-handedly writes, edits, funds, and distributes the first issues of Back to Godhead magazine.'
  },
  {
    year: '1959',
    title: 'Acceptance of Sannyasa & Residence in Vrindavan and Delhi',
    location: 'Mathura, Vrindavan & Old Delhi',
    description: 'Accepts the renounced order of life and writes and prints the first three volumes of Srimad Bhagavatam between Vrindavan and Old Delhi.'
  },
  {
    year: '1965',
    title: 'Transoceanic Voyage Aboard the Steamship Jaladuta',
    location: 'Calcutta to Boston & New York',
    description: 'Departs India on 13 August 1965 at age 69, arriving in Boston on 17 September 1965 with trunks of Srimad Bhagavatam volumes.'
  },
  {
    year: '1966',
    title: 'Incorporation of ISKCON',
    location: '26 Second Avenue, New York City',
    description: 'Legally incorporates the International Society for Krishna Consciousness in July 1966.'
  },
  {
    year: '1972',
    title: 'Establishment of the Bhaktivedanta Book Trust & Unabridged Bhagavad-gita',
    location: 'International / Los Angeles & Mumbai',
    description: 'Establishes the BBT and publishes the complete unabridged edition of Bhagavad-gita As It Is.'
  },
  {
    year: '1973–1977',
    title: 'Expansion Across India, Delhi-NCR Vision & Final Pastimes',
    location: 'Vrindavan, Mayapur, Mumbai & New Delhi',
    description: 'Oversees construction of major temples in India, inspires the Delhi-NCR preaching expansion, and enters eternal lila in Vrindavan on 14 November 1977.'
  }
];
