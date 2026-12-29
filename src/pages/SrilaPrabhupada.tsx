import React from 'react';
import { Link } from 'react-router-dom';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { PRABHUPADA_BIOGRAPHY_SECTIONS, PRABHUPADA_TIMELINE } from '../data/historicalData';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const SrilaPrabhupada: React.FC = () => {
  const majorLiteraryWorks = [
    {
      title: 'Bhagavad-gita As It Is',
      sanskrit: 'श्रीमद्भगवद्गीता यथारूप',
      details:
        'Complete 700-verse Sanskrit text, Roman transliteration, word-for-word synonyms, translation, and Bhaktivedanta purports presenting Lord Krishna’s teachings in the disciplic succession of Brahma-Madhva-Gaudiya Vaishnavism.',
    },
    {
      title: 'Srimad Bhagavatam (Bhagavata Purana)',
      sanskrit: 'श्रीमद्भागवतम् महापुराण',
      details:
        'Monumental multi-volume translation and commentary begun in Vrindavan and Old Delhi (Cantos 1 through 10, Chapter 13 completed by Srila Prabhupada), studied every morning at 8:00 AM at ISKCON Ghaziabad.',
    },
    {
      title: 'Sri Chaitanya-charitamrita',
      sanskrit: 'श्रीचैतन्यचरितामृत',
      details:
        'Seventeen-volume English edition of Krishnadasa Kaviraja Goswami’s sixteenth-century Bengali biography and philosophical treatise on the life and teachings of Sri Chaitanya Mahaprabhu.',
    },
    {
      title: 'The Nectar of Devotion (Bhakti-rasamrita-sindhu)',
      sanskrit: 'भक्तिरसामृतसिन्धु',
      details:
        'Summary study of Srila Rupa Goswami’s sixteenth-century Sanskrit masterpiece analyzing the science of devotional service and spiritual mellows (rasa).',
    },
    {
      title: 'Sri Isopanisad & The Nectar of Instruction',
      sanskrit: 'श्रीईशोपनिषद् एवं उपदेशामृत',
      details:
        'Foundational philosophical treatises presenting the eighteen mantras of the Shukla Yajurveda Upanishad and the eleven essential verses of Srila Rupa Goswami’s Upadesamrta.',
    },
    {
      title: 'Back to Godhead Magazine (Founded 1944)',
      sanskrit: 'बैक टू गॉडहेड पत्रिका',
      details:
        'Initiated by Srila Prabhupada in Calcutta in February 1944 and continued internationally as the official periodical of the Hare Krishna movement.',
    },
  ];

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="FOUNDER-ACHARYA OF THE INTERNATIONAL SOCIETY FOR KRISHNA CONSCIOUSNESS"
        title="His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada"
        subtitle="A dedicated historical biography examining the life, literary genius, 1965 Jaladuta voyage, Old Delhi publishing legacy, and enduring spiritual influence of the Founder-Acharya of ISKCON (1 September 1896 – 14 November 1977)."
        sanskritEpigraph="नमः ओम् विष्णुपादाय कृष्णप्रेष्ठाय भूतले । श्रीमते भक्तिवेदान्तस्वामिन्निति नामिने ॥"
        epigraphTranslation="I offer my respectful obeisances unto His Divine Grace A. C. Bhaktivedanta Swami Prabhupada, who is very dear to Lord Krishna, having taken shelter at His lotus feet."
        metadataItems={[
          'Born: 1 September 1896 (Calcutta)',
          'ISKCON Incorporated: July 1966 (New York)',
          'Founder of Bhaktivedanta Book Trust (1972)',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* INTRODUCTORY OVERVIEW & ARCHIVAL VISUAL */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Biographical Monograph · 1896 – 1977
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              Ambassador of Gaudiya Vaishnava Vedanta to the Modern World
            </h2>
            <p className="font-body text-base text-[#38271F] leading-relaxed drop-cap">
              In the modern religious and intellectual history of India, few figures have achieved a transformation as far-reaching in as brief a span of years as His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada. Stepping aboard a cargo ship in Calcutta in August 1965 at the age of sixty-nine with forty rupees and steel trunks of his English translations of the <em>Srimad Bhagavatam</em>, he fulfilled the vision of the previous Vaishnava acharyas by establishing the International Society for Krishna Consciousness (ISKCON) in 1966.
            </p>
            <p className="font-body text-base text-[#38271F] leading-relaxed">
              Between 1966 and 1977, Srila Prabhupada circled the globe fourteen times, inspired the opening of over 108 temples and cultural centers, initiated thousands of disciples from diverse nationalities into the Brahma-Madhva-Gaudiya lineage, conversed with leading scholars and civic leaders, and authored more than seventy volumes of authoritative Vedic literature.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <HeritageVisual
              theme="historical-archive"
              imageSrc="/assets/iskcon/wiki-prabhupada-1967.jpg"
              plateNumber="ARCHIVAL PHOTOGRAPH · FEB 1967"
              title="His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada"
              caption="Archival February 1967 photograph of Srila Prabhupada chanting with kartal hand cymbals beside a large figure of Lord Jagannath in Golden Gate Park, San Francisco."
              provenanceNote="Wikimedia Commons · Verified Historical Photograph"
            />
            <HeritageVisual
              theme="historical-archive"
              imageSrc="/assets/iskcon/wiki-iskcon-mayapur-samadhi.jpg"
              plateNumber="MEMORIAL SANCTUARY · MAYAPUR"
              title="Srila Prabhupada Pushpa Samadhi Mandir, ISKCON Mayapur"
              caption="The marble-domed Pushpa Samadhi Mandir honoring His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada at ISKCON World Headquarters, Sri Mayapur Chandrodaya Mandir."
              provenanceNote="Wikimedia Commons · Verified ISKCON Mayapur Photograph"
            />
          </div>
        </section>

        {/* 10 BIOGRAPHICAL CHAPTERS */}
        <section className="space-y-10 border-t border-[#C6A15B]/45 pt-14">
          <div className="max-w-3xl">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Historical Biography in Ten Chapters
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Life, Preparation, Mission &amp; Legacy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRABHUPADA_BIOGRAPHY_SECTIONS.map((sec) => (
              <article
                key={sec.number}
                className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 sm:p-8 rounded-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-nav text-[#A85C42]">
                    <span className="font-semibold uppercase tracking-wider text-[#641E24]">
                      Section {sec.number}
                    </span>
                    <span className="tabular-nums">{sec.period}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#641E24]">
                    {sec.title}
                  </h3>
                  <div className="space-y-3 pt-1">
                    {sec.content.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-sm font-body text-[#38271F] leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* DEDICATED FEATURE SECTION: WHY SRILA PRABHUPADA MATTERS TO ISKCON GHAZIABAD */}
        <section className="bg-[#641E24] text-[#FFF9EF] border-2 border-[#C6A15B] p-8 sm:p-12 rounded-sm space-y-6">
          <div className="max-w-4xl space-y-4">
            <div className="text-xs font-nav uppercase tracking-[0.2em] text-[#DFC38A]">
              Foundational Spiritual Authority
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#FFF9EF]">
              Why Srila Prabhupada Matters to ISKCON Ghaziabad
            </h2>
            <p className="font-body text-base sm:text-lg text-[#E8D8BD] leading-relaxed">
              In the theological and institutional life of Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad, Srila Prabhupada occupies the singular position of <strong>Founder-Acharya</strong>—the spiritual preceptor whose teachings, standards of Deity worship (<em>archana-paddhati</em>), and literary purports guide every aspect of the temple.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#C6A15B]/40 text-sm font-body text-[#E8D8BD]">
            <div className="space-y-2">
              <h3 className="font-heading text-base font-bold text-[#DFC38A]">
                1. Daily Guru Puja &amp; Vyasasana Presence
              </h3>
              <p className="leading-relaxed">
                Every morning at 7:15 AM following Darshan Aarti, the entire Ghaziabad congregation gathers before Srila Prabhupada’s <em>vyasasana</em> in the marble temple hall to offer flower petals, aarti, and prayers of gratitude, acknowledging that access to Sri Sri Radha Madan Mohan flows through the mercy of the spiritual master.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-base font-bold text-[#DFC38A]">
                2. Textual Foundation of Daily Discourses
              </h3>
              <p className="leading-relaxed">
                Both daily lectures—the 8:00 AM <em>Srimad Bhagavatam</em> class and the 7:30 PM <em>Bhagavad-gita</em> discourse—are delivered directly from Srila Prabhupada’s translations and Bhaktivedanta purports, ensuring philosophical consistency and fidelity to the Gaudiya Vaishnava sampradaya.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-base font-bold text-[#DFC38A]">
                3. Direct Disciplic Continuity in Delhi-NCR
              </h3>
              <p className="leading-relaxed">
                The 2007 inauguration of ISKCON Ghaziabad was personally guided by His Holiness Gopal Krishna Goswami Maharaj, one of Srila Prabhupada’s foremost initiated disciples, directly extending Srila Prabhupada’s 1960s and 1970s Delhi mission into Ghaziabad.
              </p>
            </div>
          </div>
        </section>

        {/* CHRONOLOGICAL BIOGRAPHY TIMELINE */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-8">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Chronological Summary (1896 – 1977)
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Biographical Timeline of Srila Prabhupada
            </h2>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#38271F] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                  <th className="py-3.5 px-4">Year</th>
                  <th className="py-3.5 px-4">Historical Milestone</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">Location</th>
                  <th className="py-3.5 px-4">Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/30 text-sm font-body">
                {PRABHUPADA_TIMELINE.map((item) => (
                  <tr key={item.year} className="hover:bg-[#F6EFE2]/60">
                    <td className="py-3.5 px-4 font-heading font-bold text-[#641E24] tabular-nums whitespace-nowrap">
                      {item.year}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#38271F]">
                      {item.title}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-nav text-[#A85C42] hidden sm:table-cell whitespace-nowrap">
                      {item.location}
                    </td>
                    <td className="py-3.5 px-4 text-[#38271F]/85">
                      {item.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* LITERARY ARCHIVE & CANONICAL WORKS */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-6">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Bhaktivedanta Book Trust (BBT) Canon
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Major Literary Contributions Studied at ISKCON Ghaziabad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {majorLiteraryWorks.map((work) => (
              <div
                key={work.title}
                className="bg-[#F6EFE2] border border-[#C6A15B]/50 p-6 rounded-sm space-y-2.5"
              >
                <div className="font-sanskrit text-sm text-[#A85C42]">{work.sanskrit}</div>
                <h3 className="font-heading text-lg font-bold text-[#641E24]">
                  {work.title}
                </h3>
                <p className="text-xs sm:text-sm font-body text-[#38271F]/90 leading-relaxed">
                  {work.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
