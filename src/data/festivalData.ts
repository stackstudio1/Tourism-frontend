export interface FestivalRecord {
  id: string;
  name: string;
  sanskritName: string;
  lunarTiming: string;
  solarApproximateMonth: string;
  associatedDeities: string;
  seasonCategory: 'Spring (Vasanta)' | 'Summer / Monsoon (Grishma-Varsha)' | 'Autumn (Sharad-Kartik)' | 'Winter (Shishira)';
  historicalOrigin: string;
  scripturalBackground: string;
  religiousSignificance: string;
  mainRituals: string[];
  traditionalCelebrations: string;
  iskconGhaziabadObservance: string;
  visualId: string;
  visualCaption: string;
}

export const FESTIVAL_ARCHIVE: FestivalRecord[] = [
  {
    id: 'janmashtami',
    name: 'Sri Krishna Janmashtami',
    sanskritName: 'श्रीकृष्ण जन्माष्टमी (Śrī Kṛṣṇa Janmāṣṭamī)',
    lunarTiming: 'Ashtami (8th lunar day) of the Krishna Paksha (waning moon) in the month of Bhadrapada (or Shravana)',
    solarApproximateMonth: 'August or September (Lunar date varies annually)',
    associatedDeities: 'Sri Sri Radha Madan Mohan (Lord Sri Krishna)',
    seasonCategory: 'Summer / Monsoon (Grishma-Varsha)',
    historicalOrigin:
      'Observed across the Indian subcontinent since antiquity, Sri Krishna Janmashtami commemorates the midnight appearance (avatara) of Lord Sri Krishna in the prison house of Kamsa in Mathura over five thousand years ago at the close of the Dvapara-yuga.',
    scripturalBackground:
      'Described in detail in the Tenth Canto, Chapters 1–3 of the Srimad Bhagavatam, and philosophically explained by Lord Krishna Himself in Bhagavad-gita (4.7–9): "janma karma ca me divyam evam yo vetti tattvatah"—one who understands the transcendental nature of His appearance and activities attains liberation and returns to the spiritual abode.',
    religiousSignificance:
      'For Gaudiya Vaishnavas, Janmashtami is the supreme annual festival celebrating God’s descent out of pure affection for His devotees (bhakta-vatsalya). Fasting until midnight (nirjala or phalahara) purifies the senses and focuses the mind wholly upon remembrance of Krishna’s pastimes.',
    mainRituals: [
      'Continuous day-and-night congregational kirtan of the Hare Krishna Mahamantra from 4:30 AM until past midnight.',
      'Maha-Abhisheka: Ceremonial bathing of the utsava-murtis of Sri Sri Radha Madan Mohan with panchamrita (milk, yogurt, clarified butter, honey, and sweet water), fresh fruit juices, and sacred river waters accompanied by Vedic hymns.',
      'Chappan Bhoga & Midnight Offering: Presentation of 108 or more traditional vegetarian culinary preparations prior to the midnight Maha-Aarti.',
      'Nandotsava & Srila Prabhupada Vyasa-Puja on the following morning.'
    ],
    traditionalCelebrations:
      'Across Braj and northern India, temples are adorned with elaborate floral mandapas, jhankis (devotional dioramas depicting Krishna’s childhood pastimes in Gokula and Vrindavan), and cradle ceremonies.',
    iskconGhaziabadObservance:
      'At Sri Sri Radha Madan Mohan Mandir in Sector 11, Raj Nagar, Janmashtami is the largest annual public gathering. The four-storey sandstone complex is illuminated, special pedestrian queues and security arrangements are coordinated for thousands of Ghaziabad visitors, cultural dramas and Bhagavatam discourses are presented throughout the evening, and Ekadashi-standard maha-prasadam is distributed after the midnight Maha-Aarti.',
    visualId: 'festival-janmashtami-plate',
    visualCaption: 'Illustrative Liturgical Plate: Ceremonial Panchamrita Maha-Abhisheka vessel and floral arch commemorating Sri Krishna Janmashtami.'
  },
  {
    id: 'ratha-yatra',
    name: 'Sri Jagannath Ratha Yatra',
    sanskritName: 'श्रीजगन्नाथ रथयात्रा (Śrī Jagannātha Ratha-yātrā)',
    lunarTiming: 'Traditionally commences on Ashadha Shukla Dvitiya (2nd day of the waxing moon in Ashadha); local civic dates vary by municipal schedule',
    solarApproximateMonth: 'June / July (or scheduled winter civic date in NCR)',
    associatedDeities: 'Lord Jagannath, Lord Baladeva, and Devi Subhadra (with Sudarshana Chakra)',
    seasonCategory: 'Summer / Monsoon (Grishma-Varsha)',
    historicalOrigin:
      'Originating in the ancient coastal sanctuary of Jagannath Puri (Purushottama-kshetra), Odisha, the Ratha Yatra (Festival of Chariots) was personally danced in and ecstaticly glorified by Sri Chaitanya Mahaprabhu during His eighteen years of residence in Puri in the early sixteenth century. In 1967, Srila Prabhupada introduced the festival internationally in San Francisco.',
    scripturalBackground:
      'Referenced in the Skanda Purana (Utkala-khanda), Brahma Purana, and detailed extensively in the Madhya-lila (Chapter 13) of Krishnadasa Kaviraja Goswami’s Sri Chaitanya-charitamrita.',
    religiousSignificance:
      'While in the classical Puri tradition the procession moves from the main temple to the Gundicha Mandir, in Gaudiya Vaishnava esoteric theology (bhava) the devotees pulling the ropes of Lord Jagannath’s chariot meditate upon bringing Krishna back from the royal opulence of Kurukshetra and Dvaraka to the simple, intimate groves of Vrindavan.',
    mainRituals: [
      'Pahandi Vijay: Ceremonial procession carrying the wooden Deities of Jagannath, Baladeva, and Subhadra from the temple altar onto the canopied chariot.',
      'Chhera Pahanra: Symbolic sweeping of the chariot path before the Lord with a golden-handled broom, signifying that all are humble servants before the Lord of the Universe.',
      'Public Ratha Procession: Pulling the chariot ropes through city streets accompanied by resonant mridanga and kartal sankirtana.',
      'Distribution of fresh fruit, sweets, and full meals (maha-prasadam) along the procession route.'
    ],
    traditionalCelebrations:
      'Because Lord Jagannath is exceptionally merciful, He leaves the inner sanctum of the temple to travel out onto public streets so that every citizen—regardless of background—can receive His auspicious darshan.',
    iskconGhaziabadObservance:
      'ISKCON Ghaziabad organizes an annual grand Ratha Yatra procession through prominent sectors of Ghaziabad. The presiding Jagannath, Baladeva, and Subhadra Deities are seated upon a richly decorated hydraulic canopy chariot, accompanied by rangoli artists decorating the roadway, kirtan troupes, book distribution tables, and community prasadam counters.',
    visualId: 'festival-rathayatra-plate',
    visualCaption: 'Illustrative Heritage Study: Traditional canopy chariot (Ratha) elevation honoring the annual Sri Jagannath Ratha Yatra procession.'
  },
  {
    id: 'gaura-purnima',
    name: 'Sri Gaura Purnima',
    sanskritName: 'श्रीगौरपूर्णिमा (Śrī Gaura-pūrṇimā)',
    lunarTiming: 'Phalguna Purnima (Full moon day of the month of Phalguna)',
    solarApproximateMonth: 'March (Lunar date varies annually)',
    associatedDeities: 'Sri Sri Gaura-Nitai (Sri Chaitanya Mahaprabhu & Nityananda Prabhu)',
    seasonCategory: 'Spring (Vasanta)',
    historicalOrigin:
      'Gaura Purnima commemorates the historical appearance of Sri Chaitanya Mahaprabhu on the evening of 18 February 1486 CE (1407 Saka Era) in Sri Mayapur, Nadia, Bengal, during a full lunar eclipse while the entire populace was chanting the Holy Names of Hari.',
    scripturalBackground:
      'Documented in Vrindavana Dasa Thakura’s Sri Chaitanya-bhagavata (Adi-khanda) and Krishnadasa Kaviraja Goswami’s Sri Chaitanya-charitamrita (Adi-lila, Chapter 13), and foretold in Srimad Bhagavatam (11.5.32): "krishna-varnam tvishakrishnam sangopangastra-parshadam / yajnaih sankirtana-prayair yajanti hi su-medhasah."',
    religiousSignificance:
      'Marked as the Vaishnava New Year (commencing the Gaura Era or Gaurabda calendar), Gaura Purnima celebrates the Golden Avatara who appeared in the mood of Srimati Radharani to inaugurate the Yuga-Dharma of Harinama Sankirtana.',
    mainRituals: [
      'Devotional fasting until moonrise (chandrodaya).',
      'Grand Maha-Abhisheka of Sri Sri Gaura-Nitai with sacred waters, milk, honey, and flower petal showers (pushpa-abhisheka).',
      'Recitation of Chaitanya-charitamrita and singing of traditional Bengali bhajans by Narottama Dasa Thakura and Bhaktivinoda Thakura.',
      'Moonrise Maha-Aarti followed by an Ekadashi/festival feast.'
    ],
    traditionalCelebrations:
      'Devotees dedicate the entire day to reading the pastimes of Mahaprabhu, performing extra rounds of japa, and engaging in uninterrupted kirtan.',
    iskconGhaziabadObservance:
      'At ISKCON Ghaziabad, the altar of Sri Sri Gaura-Nitai takes center stage on Gaura Purnima. The evening features a grand abhisheka ceremony in the main marble hall, dramatic recitations of Lord Chaitanya’s pastimes, and community prasadam.',
    visualId: 'festival-gaurapurnima-plate',
    visualCaption: 'Illustrative Devotional Study: Full moon (Phalguna Purnima) and golden lotus mandala celebrating Sri Gaura Purnima.'
  },
  {
    id: 'radhashtami',
    name: 'Sri Radhashtami',
    sanskritName: 'श्रीराधाष्टमी (Śrī Rādhāṣṭamī)',
    lunarTiming: 'Bhadrapada Shukla Ashtami (8th day of the waxing moon in Bhadrapada, exactly fifteen days after Janmashtami)',
    solarApproximateMonth: 'September (Lunar date varies annually)',
    associatedDeities: 'Srimati Radharani (with Sri Madan Mohan)',
    seasonCategory: 'Summer / Monsoon (Grishma-Varsha)',
    historicalOrigin:
      'Celebrated throughout Braj—especially in Barsana and Vrindavan—Radhashtami honors the midday appearance of Srimati Radharani, discovered by King Vrishabhanu upon a golden lotus petal.',
    scripturalBackground:
      'Glorified in the Padma Purana, Brahma-vaivarta Purana, Narada Pancharatra, and the Sanskrit stotras of Srila Rupa Goswami (Stavamala) and Srila Raghunatha Dasa Goswami (Stavavali).',
    religiousSignificance:
      'In Gaudiya Vaishnava theology, Srimati Radharani is the Hladini-shakti—the supreme internal pleasure potency of Lord Krishna and the personification of unalloyed devotional service (mahabhava). Devotees pray to Srimati Radharani to be engaged in the loving service of Madan Mohan, as Krishna Himself is conquered only by Her devotion.',
    mainRituals: [
      'Half-day fasting until midday (12:00 Noon), marking the auspicious hour of Srimati Radharani’s appearance.',
      'Annual Lotus Feet Darshan (Charana-Darshan): The single day of the year on which the lotus feet of Srimati Radharani are left uncovered for devotees to behold.',
      'Midday Maha-Abhisheka, floral adornment, and offering of special sweet delicacies favored by Radharani.',
      'Singing of "Radhe Jaya Jaya Madhava-Dayite" composed by Srila Rupa Goswami.'
    ],
    traditionalCelebrations:
      'Because Srimati Radharani is the presiding Queen of Vrindavan (Vrindavaneshvari), Radhashtami is observed with deep reverence, humility, and floral opulence.',
    iskconGhaziabadObservance:
      'As a temple specifically dedicated to Sri Sri Radha Madan Mohan, Radhashtami holds special prominence at ISKCON Ghaziabad. Devotees gather for the rare annual Charana-Darshan (viewing of Srimati Radharani’s lotus feet), floral arch decorations, and midday celebrations.',
    visualId: 'festival-radhashtami-plate',
    visualCaption: 'Illustrative Iconographic Study: Eight-petaled golden lotus (Ashta-dala Padma) honoring Sri Radhashtami and the Hladini-shakti tradition.'
  },
  {
    id: 'govardhan-puja',
    name: 'Sri Govardhan Puja & Annakuta Mahotsava',
    sanskritName: 'श्रीगोवर्धन पूजा एवं अन्नकूट महोत्सव',
    lunarTiming: 'Kartik Shukla Pratipada (1st day of the waxing moon in the sacred month of Kartik, the day after Diwali)',
    solarApproximateMonth: 'October or November (Lunar date varies annually)',
    associatedDeities: 'Sri Giriraj Govardhan & Sri Sri Radha Madan Mohan',
    seasonCategory: 'Autumn (Sharad-Kartik)',
    historicalOrigin:
      'Commemorates the pastime in which seven-year-old Sri Krishna persuaded Nanda Maharaja and the cowherd residents of Vrindavan to worship Govardhan Hill and the cows rather than performing a formal sacrifice to Indra, and subsequently lifted Govardhan Hill on the little finger of His left hand for seven days to shelter the inhabitants of Braj from torrential rains.',
    scripturalBackground:
      'Narrated in the Tenth Canto, Chapters 24–27 of the Srimad Bhagavatam, culminating in the Govinda-abhisheka performed by Surabhi and Indra.',
    religiousSignificance:
      'Govardhan Hill (Giriraj) is revered in Gaudiya Vaishnavism both as a form of Lord Krishna Himself and as the best of Krishna’s devotees (haridasa-varyo) because it supplies crystal water, soft grass, caves, and fruits for Krishna, Balarama, and the cows.',
    mainRituals: [
      'Annakuta ("Mountain of Food"): Constructing a replica of Govardhan Hill inside the temple hall using hundreds of kilograms of freshly cooked halava, rice, puris, savories, and sweets.',
      'Go-Puja: Reverential worship and feeding of cows.',
      'Govardhan Parikrama: Circumambulating the Annakuta Govardhan replica inside the temple hall while singing the Damodarashtakam and Govardhana-vasa-prarthana-dasakam.',
      'Mass distribution of Annakuta maha-prasadam to all visitors.'
    ],
    traditionalCelebrations:
      'Falling during the sacred month of Kartik (Damodara Masa) immediately after Deepavali, the temple is illuminated with thousands of ghee lamps offered by visiting families.',
    iskconGhaziabadObservance:
      'At ISKCON Ghaziabad, a grand Annakuta hill of sanctified food preparations is artistically sculpted before the main altar of Sri Sri Radha Madan Mohan, followed by lamp offerings (Deep-daan) and community prasadam.',
    visualId: 'festival-govardhan-plate',
    visualCaption: 'Illustrative Liturgical Study: Sacred Giriraj Govardhan Annakuta and Kartik Deep-daan lamp offering motif.'
  },
  {
    id: 'nityananda-trayodashi',
    name: 'Sri Nityananda Trayodashi & Temple Inauguration Anniversary',
    sanskritName: 'श्रीनित्यानन्द त्रयोदशी एवं मन्दिर पाटोत्सव',
    lunarTiming: 'Magha Shukla Trayodashi (13th day of the waxing moon in the month of Magha)',
    solarApproximateMonth: 'January or February (Lunar date varies annually)',
    associatedDeities: 'Sri Nityananda Prabhu (Sri Sri Gaura-Nitai) & All Presiding Deities',
    seasonCategory: 'Winter (Shishira)',
    historicalOrigin:
      'Celebrates the appearance of Lord Nityananda Prabhu in the village of Ekachakra in Birbhum district, Bengal (circa 1474 CE), as the son of Hadai Pandita and Padmavati Devi. Furthermore, at ISKCON Ghaziabad, Nityananda Trayodashi is celebrated as the annual Brahmotsava / Patotsava (temple installation anniversary), commemorating the historic 2007 inauguration.',
    scripturalBackground:
      'Elaborated in Sri Chaitanya-bhagavata and Sri Chaitanya-charitamrita (Adi-lila, Chapter 5), which establishes that Nityananda Prabhu is the original Balarama (Mula-Sankarshana) and the primary distributor of divine love in Kali-yuga.',
    religiousSignificance:
      'As Narottama Dasa Thakura writes in his famous prayer: "heno nitai bine bhai, radha-krishna paite nai"—without the mercy of Nityananda Prabhu, it is impossible for anyone to attain the lotus feet of Sri Sri Radha and Krishna. Thus, Nityananda Trayodashi holds dual significance at Raj Nagar: honoring the Adi-Guru Nityananda Prabhu and celebrating the 2007 installation of Sri Sri Radha Madan Mohan.',
    mainRituals: [
      'Fasting until noon.',
      'Grand Abhisheka of Sri Sri Gaura-Nitai and special annual Patotsava offerings to Sri Sri Radha Madan Mohan.',
      'Commemorative discourses recalling the 2007 inauguration led by H.H. Gopal Krishna Goswami Maharaj.',
      'Special floral outfits for all three altars and a grand community feast.'
    ],
    traditionalCelebrations:
      'Devotees sing the prayers of Vrindavana Dasa Thakura and Narottama Dasa Thakura glorifying the boundless, non-judgmental mercy of Lord Nityananda.',
    iskconGhaziabadObservance:
      'Because ISKCON Ghaziabad was inaugurated on Nityananda Trayodashi in 2007, this festival functions as the temple’s annual Foundation Day (Patotsava), drawing senior preachers and congregational members from across Delhi-NCR.',
    visualId: 'festival-nityananda-plate',
    visualCaption: 'Illustrative Commemorative Study: Dual celebration of Sri Nityananda Trayodashi and the 2007 Raj Nagar Temple Patotsava (Installation Anniversary).'
  },
  {
    id: 'holi-phoolon-ki-holi',
    name: 'Phoolon Ki Holi (Pushpa-Abhisheka & Vasanta Utsava)',
    sanskritName: 'फूलों की होली / पुष्पाभिषेक उत्सव',
    lunarTiming: 'Celebrated in the period surrounding Phalguna Purnima',
    solarApproximateMonth: 'March (Lunar date varies annually)',
    associatedDeities: 'Sri Sri Radha Madan Mohan & Sri Sri Gaura-Nitai',
    seasonCategory: 'Spring (Vasanta)',
    historicalOrigin:
      'Inspired by the classical springtime vasanta-rasa and floral pastimes of Braj (Barsana, Nandagaon, and Vrindavan), devotional Holi in Vaishnava temples emphasizes spiritual purity, fragrant flower petals, and sacred music rather than mundane revelry.',
    scripturalBackground:
      'Rooted in the springtime pastimes described in the Tenth Canto of Srimad Bhagavatam and the poetic works of the Vrindavan Goswamis.',
    religiousSignificance:
      'Signifies coloring one’s heart and consciousness exclusively with the hue of devotion (bhakti-ranga) to Sri Sri Radha Madan Mohan.',
    mainRituals: [
      'Pushpa-Holi: Showering the Deities and congregation with hundreds of kilograms of fresh rose, marigold, and jasmine petals.',
      'Rorous Vaishnava kirtan and springtime ragas.',
      'Offering of seasonal spring delicacies and thandai-prasadam (prepared purely without any intoxicants).'
    ],
    traditionalCelebrations:
      'Provides families in Ghaziabad with a dignified, family-friendly, and spiritually uplifting way to celebrate the spring festival of Holi.',
    iskconGhaziabadObservance:
      'Observed in the marble hall of the Raj Nagar temple with vibrant flower-petal showers (Phoolon Ki Holi), kirtan, and prasadam.',
    visualId: 'festival-holi-plate',
    visualCaption: 'Illustrative Cultural Plate: Fragrant marigold and rose petal Pushpa-Abhisheka (Phoolon Ki Holi) in the temple mandapa.'
  },
  {
    id: 'other-vaishnava-festivals',
    name: 'Other Major Vaishnava Observances (Rama Navami, Jhulan Yatra, Kartik & Gita Jayanti)',
    sanskritName: 'अन्य प्रमुख वैष्णव पर्व (राम नवमी, झूलन यात्रा, कार्तिक एवं गीता जयन्ती)',
    lunarTiming: 'Observed throughout the twelve-month Vaishnava liturgical calendar',
    solarApproximateMonth: 'Year-Round Liturgical Cycle',
    associatedDeities: 'All Presiding Deities & Incarnations of the Lord',
    seasonCategory: 'Autumn (Sharad-Kartik)',
    historicalOrigin:
      'Following the classical Hari-bhakti-vilasa compiled by Srila Sanatana Goswami and Srila Gopala Bhatta Goswami, Gaudiya Vaishnava temples observe a comprehensive cycle of appearance days (avirbhava), disappearance days (tirobhava) of great acharyas, and seasonal yatra festivals.',
    scripturalBackground:
      'Spanning the Valmiki Ramayana, Srimad Bhagavatam, Mahabharata, and Padma Purana.',
    religiousSignificance:
      'Festivals in the Vaishnava tradition are called "bhakti-janani" (the mother of devotion) because collective celebration, hearing scriptural narratives, and honoring prasadam rapidly nourish spiritual consciousness.',
    mainRituals: [
      'Sri Rama Navami (March/April): Fasting until sunset, recitation of Ramayana, and abhisheka celebrating Lord Ramachandra.',
      'Narasimha Chaturdashi (May): Evening appearance celebration of Lord Narasimhadeva, protector of Prahlada Maharaja.',
      'Jhulan Yatra (August): Five-day monsoon swing festival preceding Balarama Purnima, during which the small utsava Deities of Radha-Krishna are gently swung on a floral jhula by visiting devotees.',
      'Balarama Purnima (August): Midday appearance celebration of Lord Balarama.',
      'Kartik Damodara Masa (October–November): Thirty evenings of offering ghee lamps (Deep-daan) while singing the eight verses of Sri Damodarashtakam.',
      'Gita Jayanti (December): Month-long marathon distribution and complete 700-verse recitation of the Bhagavad-gita on Mokshada Ekadashi.'
    ],
    traditionalCelebrations:
      'Together with the twenty-four annual Ekadashi fasts (twelfth lunar day of each waxing and waning moon), these observances ensure that every month of the year offers continuous opportunities for spiritual renewal.',
    iskconGhaziabadObservance:
      'Please Note on Event Dates: Because Vaishnava festivals are calculated according to the traditional Gaurabda lunar-solar astronomical calendar (tithi and nakshatra at sunrise in Ghaziabad), exact Gregorian calendar dates shift each year. In keeping with strict historical and editorial standards, unverified future calendar dates are not listed as fixed schedules; visitors are invited to check the temple notice board or contact the temple secretariat prior to major festivals.',
    visualId: 'festival-calendar-wheel',
    visualCaption: 'Illustrative Liturgical Diagram: The annual twelve-month Vaishnava festival and Ekadashi cycle observed at ISKCON Ghaziabad.'
  }
];
