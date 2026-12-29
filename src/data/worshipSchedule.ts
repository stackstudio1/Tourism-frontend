export interface WorshipProgramme {
  id: string;
  name: string;
  sanskritTerm: string;
  time: string;
  period: 'Morning' | 'Midday' | 'Afternoon' | 'Evening';
  durationApprox: string;
  category: 'Aarti Ceremony' | 'Scriptural Discourse';
  shortSummary: string;
  detailedDescription: string;
  liturgicalSignificance: string;
  visitorGuidance: string;
}

export const DAILY_WORSHIP_SCHEDULE: WorshipProgramme[] = [
  {
    id: 'mangala-aarti',
    name: 'Mangala Aarti',
    sanskritTerm: 'मङ्गल आरती (Maṅgala Āratī)',
    time: '4:30 AM',
    period: 'Morning',
    durationApprox: '4:30 AM – 5:00 AM',
    category: 'Aarti Ceremony',
    shortSummary: 'The auspicious pre-dawn awakening ceremony greeting the Deities during the sacred Brahma-muhurta hour.',
    detailedDescription:
      'Mangala Aarti marks the formal commencement of the temple’s liturgical day at 4:30 AM, roughly an hour and a half before sunrise during the spiritually potent Brahma-muhurta interval. After the pujaris (ordained altar priests) gently awaken the Deities from Their night rest and offer early morning sweets (balya-bhoga), the sanctuary curtains open to the resonant sound of conch shells (shankha). Devotees assemble in the marble temple hall to sing the traditional Sanskrit prayers "Sri Gurvashtakam" composed by Srila Vishvanatha Chakravarti Thakura, glorifying the spiritual master who connects the soul with Sri Sri Radha Madan Mohan.',
    liturgicalSignificance:
      'In Gaudiya Vaishnava sadhana (spiritual practice), attending Mangala Aarti is regarded as the cornerstone of daily devotion. The word "mangala" signifies auspiciousness; beginning one’s consciousness before worldly activity awakens sets a contemplative, sattvic rhythm for the entire day. Following the offering of incense, ghee lamps, water in a conch shell, cloth, flowers, and peacock fans, devotees chant the Nrsimha Pranam prayers and engage in focused japa meditation on tulasi beads.',
    visitorGuidance:
      'Visitors attending Mangala Aarti should arrive by 4:25 AM. The atmosphere is deeply serene and meditative; modest traditional attire and quiet entry are requested.'
  },
  {
    id: 'darshan-aarti',
    name: 'Darshan Aarti (Shringara Aarti)',
    sanskritTerm: 'दर्शन / शृङ्गार आरती (Darśana Āratī)',
    time: '7:15 AM',
    period: 'Morning',
    durationApprox: '7:15 AM – 7:55 AM',
    category: 'Aarti Ceremony',
    shortSummary: 'Unveiling of the Deities in Their fresh floral garlands, silk vestments, and jewel ornaments, accompanied by Guru Puja.',
    detailedDescription:
      'Between 5:00 AM and 7:15 AM, the main altar doors remain closed while the pujaris perform abhisheka (ceremonial bathing of small metal salagrama and govardhana-shila forms), dress Sri Sri Radha Madan Mohan, Sri Jagannath-Baladeva-Subhadra, and Sri Sri Gaura-Nitai in newly tailored silk garments, and adorn Them with fragrant flower garlands and ornaments. At 7:15 AM, the curtains part for Darshan Aarti (also known in Vaishnava liturgy as Shringara Aarti) as the classic verse "govindam adi-purusham tam aham bhajami" from the Brahma-samhita plays across the temple hall.',
    liturgicalSignificance:
      'Darshan means "sacred beholding"—both seeing the Lord in His archa-vigraha (worshipable deity form) and being seen by Him with an attitude of humility. Immediately following the greeting of the Deities, the congregation performs Guru Puja to His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada, offering flower petals at his vyasasana while singing "Jaya Radha-Madhava" and the Hare Krishna Mahamantra in joyous congregational kirtan.',
    visitorGuidance:
      'This is one of the most visually vibrant ceremonies of the morning and is ideal for families, first-time visitors, and pilgrims seeking morning darshan before beginning their workday.'
  },
  {
    id: 'bhagavatam-lecture',
    name: 'Srimad Bhagavatam Lecture',
    sanskritTerm: 'श्रीमद्भागवतम् कथा (Śrīmad-Bhāgavatam Kathā)',
    time: '8:00 AM',
    period: 'Morning',
    durationApprox: '8:00 AM – 9:00 AM',
    category: 'Scriptural Discourse',
    shortSummary: 'Daily morning philosophical discourse and verse-by-verse study of the Srimad Bhagavatam (Bhagavata Purana).',
    detailedDescription:
      'Following Srila Prabhupada’s directive that every ISKCON temple must function as an educational academy of spiritual science, the 8:00 AM session is dedicated to systematic study of the Srimad Bhagavatam (Amala Purana). The speaker reads the original Sanskrit verse in Devanagari, leads responsive word-for-word recitation, reads Srila Prabhupada’s English or Hindi translation and purport, and expounds upon its philosophical and practical application.',
    liturgicalSignificance:
      'The Srimad Bhagavatam itself states (1.2.17–18): "nasta-prayesv abhadresu nityam bhagavata-sevaya"—by regular attendance in classes on the Bhagavatam and by rendering service to the pure devotee, all that is troublesome to the heart is almost completely destroyed, and loving service unto the Personality of Godhead, who is praised with transcendental songs, is established as an irrevocable fact.',
    visitorGuidance:
      'Open to all visitors and students. Questions and philosophical reflections are customarily welcomed at the conclusion of the discourse.'
  },
  {
    id: 'bhoga-aarti',
    name: 'Raj Bhoga Aarti',
    sanskritTerm: 'राजभोग आरती (Rāja-bhoga Āratī)',
    time: '12:30 PM',
    period: 'Midday',
    durationApprox: '12:30 PM – 1:00 PM',
    category: 'Aarti Ceremony',
    shortSummary: 'The midday royal feast offering ceremony preceding the afternoon rest period of the Deities.',
    detailedDescription:
      'At midday, the temple kitchen prepares the most elaborate culinary offering of the day—Raj Bhoga (the royal midday meal)—consisting of grains, dals, sabzis, savories, chutneys, and milk sweets cooked strictly without onion, garlic, or non-vegetarian ingredients in accordance with sattvic Vaishnava standards. After the meal is offered to the Deities through mantra meditation, Raj Bhoga Aarti is performed at 12:30 PM accompanied by the singing of Bhaktivinoda Thakura’s bhajan "Yasomati-nandana".',
    liturgicalSignificance:
      'Raj Bhoga Aarti honours Sri Krishna’s midday pastimes and reinforces the principle of "yajna-sistasinah santah" (Bhagavad-gita 3.13)—that spiritually conscious persons partake only of food first offered in sacrifice to the Supreme. At 1:00 PM, following the completion of the ceremony, the altar curtains close and the temple enters its afternoon rest interval (1:00 PM to 4:30 PM).',
    visitorGuidance:
      'Please note that morning darshan concludes promptly at 1:00 PM after Raj Bhoga Aarti. The temple hall reopens for visitors at 4:30 PM.'
  },
  {
    id: 'utthaan-aarti',
    name: 'Utthaan Aarti (Dhupa Aarti)',
    sanskritTerm: 'उत्थान / धूप आरती (Utthāna Āratī)',
    time: '4:15 PM',
    period: 'Afternoon',
    durationApprox: '4:15 PM – 4:35 PM',
    category: 'Aarti Ceremony',
    shortSummary: 'The afternoon awakening ceremony marking the conclusion of the midday rest and the reopening of the sanctuary.',
    detailedDescription:
      'As the afternoon heat subsides, the pujaris awaken the Deities from Their midday rest, offer fresh seasonal fruits and afternoon refreshments (vaikalika-bhoga), and perform Utthaan Aarti (also referred to as Dhupa Aarti because incense, ghee lamp, water, and flower offerings are presented in a concise liturgy). Public evening visiting hours commence at 4:30 PM.',
    liturgicalSignificance:
      'In the traditional eightfold daily cycle (ashta-kaliya-lila) of Vrindavan devotion, the late afternoon corresponds to the time when Krishna and His cowherd companions begin returning from the pastures toward Nandagrama and Vrindavan. The ceremony renews the sacred atmosphere of the temple for afternoon and evening pilgrims.',
    visitorGuidance:
      'Public evening darshan hours officially run from 4:30 PM to 8:30 PM. Afternoon hours between 4:30 PM and 6:30 PM offer a quiet, unhurried environment for personal prayer and architectural appreciation.'
  },
  {
    id: 'gaura-aarti',
    name: 'Sandhya / Gaura Aarti',
    sanskritTerm: 'सन्ध्या / गौर आरती (Gaura Āratī)',
    time: '7:00 PM',
    period: 'Evening',
    durationApprox: '7:00 PM – 7:30 PM',
    category: 'Aarti Ceremony',
    shortSummary: 'The grand evening twilight congregation ceremony celebrating Sri Chaitanya Mahaprabhu with vibrant kirtan.',
    detailedDescription:
      'At sunset (sandhya), the temple chandeliers illuminate the carved wooden altars and Italian marble hall for Gaura Aarti at 7:00 PM. Devotees and neighbourhood families from across Raj Nagar and Ghaziabad gather to sing Srila Bhaktivinoda Thakura’s famous Bengali hymn "Kiba Jaya Jaya Gorachander Aratiko Shobha" (Gaura Aarti), meditating on the transcendental beauty of Sri Chaitanya Mahaprabhu and Nityananda Prabhu seated on a jeweled throne surrounded by Their associates.',
    liturgicalSignificance:
      'Gaura Aarti is the most heavily attended daily service for the local householder (grihastha) congregation. Through rhythmic mridanga drumbeats, kartals (hand cymbals), and collective chanting of the Hare Krishna Mahamantra, the ceremony embodies Sri Chaitanya Mahaprabhu’s sankirtana movement—communal glorification of the Divine Name.',
    visitorGuidance:
      'Visitors wishing to experience the full vibrancy of Vaishnava kirtan are strongly encouraged to attend the 7:00 PM Gaura Aarti.'
  },
  {
    id: 'gita-lecture',
    name: 'Bhagavad Gita Lecture',
    sanskritTerm: 'भगवद्गीता प्रवचन (Bhagavad-gītā Pravacana)',
    time: '7:30 PM',
    period: 'Evening',
    durationApprox: '7:30 PM – 8:15 PM',
    category: 'Scriptural Discourse',
    shortSummary: 'Evening discourse on the timeless wisdom of the Bhagavad Gita As It Is for community members and visitors.',
    detailedDescription:
      'Immediately following the conclusion of Gaura Aarti, the 7:30 PM session presents an accessible philosophical lecture based on the Bhagavad Gita As It Is, translated and commented upon by His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada. Speakers elucidate core themes including the distinction between the physical body and eternal soul (atma), karma-yoga, jnana, and pure bhakti-yoga.',
    liturgicalSignificance:
      'Positioned in the evening so working professionals, students, and families can attend regularly, the evening Gita class bridges ancient Vedic theology with ethical decision-making, stress resilience, and purposeful living in contemporary society.',
    visitorGuidance:
      'Seating is provided on the marble temple floor (chairs are available along the perimeter for senior citizens and visitors with mobility needs).'
  },
  {
    id: 'shayan-aarti',
    name: 'Shayan Aarti',
    sanskritTerm: 'शयन आरती (Śayana Āratī)',
    time: '8:30 PM',
    period: 'Evening',
    durationApprox: '8:30 PM – 8:45 PM',
    category: 'Aarti Ceremony',
    shortSummary: 'The final night ceremony offering warm milk sweets and soothing prayers before the Deities retire for rest.',
    detailedDescription:
      'Shayan Aarti at 8:30 PM concludes the public liturgical day at Sri Sri Radha Madan Mohan Mandir. After a night offering of warm milk preparations and light delicacies, the pujaris offer incense, lamps, and fans while the congregation sings gentle evening melodies. Following the final darshan, the pujaris dress the Deities in soft night garments and place Them onto Their resting beds before closing the sanctuary doors for the night.',
    liturgicalSignificance:
      'Shayan Aarti leaves devotees with a lasting contemplative impression (smaranam) of the Lord’s lotus feet to carry into the night’s rest, completing the full diurnal cycle of devotional remembrance that began at 4:30 AM.',
    visitorGuidance:
      'The temple complex closes to general visitors following the completion of Shayan Aarti around 8:30 PM – 8:45 PM.'
  }
];

export const VISITING_HOURS_SUMMARY = {
  morningSession: '4:30 AM – 1:00 PM',
  afternoonClosure: '1:00 PM – 4:30 PM (Deity Rest Interval – Altar Closed)',
  eveningSession: '4:30 PM – 8:30 PM',
  festivalNotice:
    'Important Notice: Published daily aarti and darshan timings are subject to adjustment during major Vaishnava festivals (such as Sri Krishna Janmashtami, Radhashtami, Gaura Purnima, and Nityananda Trayodashi), lunar Ekadashi observances, and seasonal transitions. Visitors travelling from outside Ghaziabad on festival days are advised to confirm special schedules with the temple reception.'
};
