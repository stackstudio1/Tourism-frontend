import React from 'react';
import { Link } from 'react-router-dom';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const About: React.FC = () => {
  const sevenPurposes = [
    'To systematically propagate spiritual knowledge to society at large and to educate all people in the techniques of spiritual life in order to check the imbalance of values in life and to achieve real unity and peace in the world.',
    'To propagate a consciousness of Krishna (God), as it is revealed in the great scriptures of India, Bhagavad-gita and Srimad Bhagavatam.',
    'To bring the members of the Society together with each other and nearer to Krishna, the prime entity, thus developing the idea within the members, and humanity at large, that each soul is part and parcel of the quality of Godhead (Krishna).',
    'To teach and encourage the sankirtana movement, congregational chanting of the holy name of God, as revealed in the teachings of Lord Sri Chaitanya Mahaprabhu.',
    'To erect for the members and for society at large a holy place of transcendental pastimes dedicated to the personality of Krishna.',
    'To bring the members closer together for the purpose of teaching a simpler, more natural way of life.',
    'With a view towards achieving the aforementioned purposes, to publish and distribute periodicals, magazines, books and other writings.'
  ];

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="INSTITUTIONAL MONOGRAPH & SPIRITUAL CHARTER"
        title="About Sri Sri Radha Madan Mohan Mandir"
        subtitle="An in-depth institutional introduction to ISKCON Ghaziabad—its Gaudiya Vaishnava philosophical lineage, its 2007 establishment in Raj Nagar, and its enduring religious, educational, and cultural role within the National Capital Region."
        sanskritEpigraph="विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि । शुनि चैव श्वपाके च पण्डिताः समदर्शिनः ॥"
        epigraphTranslation="The humble sages, by virtue of true spiritual knowledge, see with equal vision a learned and gentle brahmana, a cow, an elephant, a dog, and an outcaste. — Bhagavad-gita 5.18"
        metadataItems={[
          'Established: 2007',
          'Sector 11, Raj Nagar, Ghaziabad',
          'Brahma-Madhva-Gaudiya Sampradaya',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* SECTION 1, 2 & 3: INTRODUCTION TO ISKCON GHAZIABAD & MEANING OF ISKCON */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              01 · Institutional Identity &amp; Etymology
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              Introduction to ISKCON Ghaziabad &amp; The Meaning of ISKCON
            </h2>
            <p className="font-body text-base text-[#38271F] leading-relaxed drop-cap">
              Sri Sri Radha Madan Mohan Mandir, situated at R-11/35, Sector 11, Raj Nagar, Ghaziabad, is the established municipal sanctuary of the International Society for Krishna Consciousness (ISKCON) in Ghaziabad, Uttar Pradesh. Far more than a ceremonial place of ritual, the temple was conceived and built as a comprehensive spiritual academy, cultural archive, and community center where the timeless science of Bhakti Yoga is practiced, studied, and shared daily.
            </p>
            <p className="font-body text-base text-[#38271F] leading-relaxed">
              The acronym <strong>ISKCON</strong> stands for the <strong>International Society for Krishna Consciousness</strong>, known colloquially around the world as the Hare Krishna movement. Founded in New York City in July 1966 by His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada, the name reflects three deliberate philosophical principles:
            </p>
            <ul className="space-y-3 text-sm sm:text-base font-body text-[#38271F] pl-4 border-l border-[#C6A15B]">
              <li>
                <strong>International Society:</strong> Spiritual truth transcends geographical borders, nationality, caste, and sectarian ethnicity. A temple in Raj Nagar, Ghaziabad belongs to a global spiritual fraternity uniting hundreds of temples, educational institutes, and rural communities across six continents.
              </li>
              <li>
                <strong>Krishna:</strong> Derived from the Sanskrit root <em>kṛṣ</em> (attraction) and <em>ṇa</em> (spiritual bliss), the name &ldquo;Krishna&rdquo; signifies the all-attractive Supreme Personality of Godhead as revealed in the Vedic literature.
              </li>
              <li>
                <strong>Consciousness:</strong> Rather than advocating a sectarian change of outer labels, ISKCON teaches the awakening of the soul’s original, dormant loving consciousness (<em>cheto-darpana-marjanam</em>) toward God and all living beings.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <HeritageVisual
              theme="sandstone-facade"
              imageSrc="/assets/iskcon/gzb-altar-darshan.webp"
              plateNumber="INSTITUTIONAL PLATE I"
              title="ISKCON Sri Sri Radha Madan Mohan Mandir, Sector 11, Raj Nagar"
              caption="Exterior photograph of the four-storey Pink Jaipur sandstone temple at R-11/35, Sector 11, Raj Nagar, Ghaziabad, showing the carved Founder-Acharya inscription and Seven Purposes of ISKCON pillar plaque."
              provenanceNote="Official ISKCON Ghaziabad Archival Photograph"
            />
            <div className="bg-[#F6EFE2] border border-[#C6A15B]/55 p-5 rounded-sm text-xs font-body text-[#38271F] space-y-2">
              <div className="font-nav font-semibold uppercase tracking-wider text-[#641E24]">
                Institutional Registry Summary
              </div>
              <p><strong>Official Name:</strong> ISKCON Sri Sri Radha Madan Mohan Mandir</p>
              <p><strong>Location:</strong> R-11/35, Sector 11, Raj Nagar, Ghaziabad, UP 201002</p>
              <p><strong>Inaugurated:</strong> 2007 (on Sri Nityananda Trayodashi)</p>
              <p><strong>Parent Movement:</strong> International Society for Krishna Consciousness (Est. 1966, New York)</p>
            </div>
          </div>
        </section>

        {/* SECTION 4 & 5: GAUDIYA VAISHNAVA TRADITION & SEVEN PURPOSES OF ISKCON */}
        <section className="border-t border-[#C6A15B]/45 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              02 · Sampradaya &amp; Disciplic Lineage
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#641E24]">
              Connection with the Gaudiya Vaishnava Tradition
            </h2>
            <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              Although incorporated as a modern legal institution in 1966, ISKCON belongs to one of India’s four classical, scripturally authorized Vaishnava disciplic successions (<em>sampradayas</em>): the <strong>Brahma-Madhva-Gaudiya Sampradaya</strong>.
            </p>
            <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              Tracing its philosophical origins from Lord Krishna to Brahma, Narada Muni, Srila Vyasadeva, and the thirteenth-century Vedanta philosopher Srila Madhvacharya, this lineage flowered in the sixteenth century through <strong>Sri Chaitanya Mahaprabhu</strong> (1486–1534 CE) and the <strong>Six Goswamis of Vrindavan</strong>.
            </p>
            <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              By enshrining <strong>Sri Sri Radha Madan Mohan</strong> as the presiding Deities of the Ghaziabad temple, the sanctuary directly honors the original Madan Mohan temple established in sixteenth-century Vrindavan by Srila Sanatana Goswami, the senior-most of Lord Chaitanya’s Goswami disciples.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              03 · Foundational Charter (1966)
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              The Seven Purposes of ISKCON Formulated by Srila Prabhupada
            </h3>
            <p className="text-xs sm:text-sm font-body text-[#38271F]/85">
              When incorporating ISKCON in 1966, Srila Prabhupada codified seven foundational objectives that govern every ISKCON temple, including Sri Sri Radha Madan Mohan Mandir in Ghaziabad:
            </p>
            <ol className="space-y-2.5 text-xs sm:text-sm font-body text-[#38271F]">
              {sevenPurposes.map((purpose, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-nav font-semibold text-[#641E24] tabular-nums shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{purpose}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FEATURE SECTION: "FROM DEVOTION TO INSTITUTION" */}
        <section className="bg-[#641E24] text-[#FFF9EF] border-2 border-[#C6A15B] p-8 sm:p-12 rounded-sm">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-xs font-nav uppercase tracking-[0.2em] text-[#DFC38A]">
              Special Historical Feature · Institutional Genesis
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#FFF9EF]">
              From Devotion to Institution
            </h2>
            <p className="font-body text-base sm:text-lg text-[#E8D8BD] leading-relaxed">
              How did a local gathering of householder devotees in an industrial satellite city east of Delhi evolve into a permanent four-storey architectural heritage sanctuary?
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#C6A15B]/40 text-sm font-body text-[#E8D8BD]">
              <div className="space-y-2">
                <div className="font-heading text-base font-bold text-[#DFC38A]">
                  Phase I: Congregational Seeds (Pre-2004)
                </div>
                <p className="leading-relaxed">
                  Prior to having a dedicated building, families across Ghaziabad opened their living rooms for weekly <em>Nama-Hatta</em> programs—chanting the Hare Krishna Mahamantra, studying <em>Bhagavad-gita As It Is</em>, and sharing home-cooked <em>prasadam</em>.
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-heading text-base font-bold text-[#DFC38A]">
                  Phase II: Transnational Philanthropy &amp; Construction (c. 2004–2007)
                </div>
                <p className="leading-relaxed">
                  As documented in the temple’s historical account, the Arora family from London contributed the land in Sector 11, Raj Nagar. Over a reported three-year construction period, artisans crafted the Pink Jaipur stone exterior, Italian marble hall, and wooden altars.
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-heading text-base font-bold text-[#DFC38A]">
                  Phase III: Consecration &amp; Permanent Sanctuary (2007–Present)
                </div>
                <p className="leading-relaxed">
                  Inaugurated on Nityananda Trayodashi in 2007 under the leadership of H.H. Gopal Krishna Goswami Maharaj with approximately 8,000 participants reported, the congregation achieved permanent institutional continuity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTIONS 6, 7, 8, 9 & 10: COMMUNITY ROLE, DELHI-NCR NETWORK & FUTURE VISION */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FFF9EF] border border-[#C6A15B]/50 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#A85C42] font-semibold">
              04 · Civic &amp; Cultural Significance
            </div>
            <h3 className="font-heading text-xl font-bold text-[#641E24]">
              Role in the Ghaziabad Community
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              Situated in peaceful Sector 11 of Raj Nagar, the temple serves as a serene spiritual oasis amid a rapidly urbanizing municipality. For residents of Raj Nagar, Kavi Nagar, Nehru Nagar, Indirapuram, Vasundhara, and Govindpuram, it provides daily morning and evening scriptural classes, youth mentorship, value-education workshops, and major civic festivals such as Janmashtami and Ratha Yatra.
            </p>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/50 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#A85C42] font-semibold">
              05 · Regional Network
            </div>
            <h3 className="font-heading text-xl font-bold text-[#641E24]">
              Relationship with the Broader Delhi-NCR ISKCON Network
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              ISKCON Ghaziabad forms a vital eastern pillar of the broader Delhi-NCR ISKCON network—working in spiritual harmony with sister temples in East of Kailash (New Delhi), Punjabi Bagh, Dwarka, Rohini, Noida, Gurugram, and Faridabad. Senior sannyasis, scholars, and kirtaniyas regularly rotate across these centers, enriching Ghaziabad’s congregation with global Vaishnava association.
            </p>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/50 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#A85C42] font-semibold">
              06 · Future Institutional Horizon
            </div>
            <h3 className="font-heading text-xl font-bold text-[#641E24]">
              Mission Objectives &amp; Vision for Future Development
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              While preserving the high standard of eightfold daily Deity worship and educational outreach at the Raj Nagar sanctuary, the wider vision for Ghaziabad includes the separate, ongoing Wave City temple project along the NH-24 corridor—envisioned to expand cultural, educational, and community service infrastructure for future generations.
            </p>
            <div className="pt-2">
              <Link
                to="/wave-city-project"
                className="text-xs font-nav font-semibold text-[#641E24] hover:underline"
              >
                Read About the Wave City Project &rarr;
              </Link>
            </div>
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
