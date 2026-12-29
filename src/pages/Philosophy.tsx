import React, { useState } from 'react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

interface NavadhaProcess {
  number: string;
  sanskrit: string;
  devanagari: string;
  english: string;
  exemplar: string;
  explanation: string;
}

const NAVADHA_BHAKTI: NavadhaProcess[] = [
  {
    number: '01',
    sanskrit: 'Śravaṇam',
    devanagari: 'श्रवणम्',
    english: 'Hearing the Transcendental Name, Form, Qualities, and Pastimes of the Lord',
    exemplar: 'Maharaja Parikshit (who attained perfection by hearing Srimad Bhagavatam from Sukadeva Goswami for seven days)',
    explanation:
      'Shravanam is the foundational gateway of all spiritual life. By submissively hearing the Bhagavad-gita, Srimad Bhagavatam, and the vibration of the Hare Krishna Mahamantra from realized devotees, material misconceptions in the heart are cleansed at their root.'
  },
  {
    number: '02',
    sanskrit: 'Kīrtanam',
    devanagari: 'कीर्तनम्',
    english: 'Chanting and Glorifying the Holy Names and Teachings of the Lord',
    exemplar: 'Srila Sukadeva Goswami (speaker of the Srimad Bhagavatam) & Sri Chaitanya Mahaprabhu',
    explanation:
      'Kirtanam encompasses both congregational singing of the Holy Names (sankirtana), meditative recitation (japa), and philosophical explanation of scriptural truth. In Kali-yuga, kirtanam is declared by the scriptures to be the primary yuga-dharma.'
  },
  {
    number: '03',
    sanskrit: 'Smaraṇam',
    devanagari: 'स्मरणम्',
    english: 'Remembering the Lord Constantly',
    exemplar: 'Prahlada Maharaja (who remained absorbed in remembrance of Lord Narasimhadeva amidst severe trials)',
    explanation:
      'When hearing (shravanam) and chanting (kirtanam) are practiced steadily, natural remembrance (smaranam) of Sri Sri Radha Madan Mohan’s lotus feet, instructions, and pastimes awakens within the purified mind.'
  },
  {
    number: '04',
    sanskrit: 'Pāda-sevanam',
    devanagari: 'पादसेवनम्',
    english: 'Serving the Lotus Feet of the Lord',
    exemplar: 'Goddess Lakshmi (who eternally serves the lotus feet of Lord Narayana)',
    explanation:
      'Includes beholding the Deities’ lotus feet during darshan, visiting and circumambulating sacred temples and holy dhamas such as Vrindavan and Mayapur, and honoring sacred river waters.'
  },
  {
    number: '05',
    sanskrit: 'Arcanam',
    devanagari: 'अर्चनम्',
    english: 'Deity Worship According to Scriptural Regulation',
    exemplar: 'Maharaja Prithu (who engaged all royal resources in the formal worship of the Deity)',
    explanation:
      'Archanam is the regulated Pancharatrika worship of the archa-vigraha form of the Lord in the temple or home—offering incense, ghee lamps, flowers, garments, and pure vegetarian food.'
  },
  {
    number: '06',
    sanskrit: 'Vandanam',
    devanagari: 'वन्दनम्',
    english: 'Offering Prayers and Respectful Obeisances',
    exemplar: 'Akrura (who offered heartfelt prayers while travelling toward Vrindavan to meet Krishna and Balarama)',
    explanation:
      'Reciting classical Sanskrit and Bengali stotras, bowing down before the altar, and cultivating humility before the Supreme Lord and His devotees.'
  },
  {
    number: '07',
    sanskrit: 'Dāsyam',
    devanagari: 'दास्यम्',
    english: 'Rendering Humble Practical Service as an Eternal Servant',
    exemplar: 'Sri Hanuman (the ideal devoted servant of Lord Ramachandra)',
    explanation:
      'Understanding that the constitutional position of the living entity is to be an eternal servant (nitya-krishna-dasa) and engaging one’s practical skills, time, and energy in temple and community seva.'
  },
  {
    number: '08',
    sanskrit: 'Sakhyam',
    devanagari: 'सख्यम्',
    english: 'Cultivating Intimate Benevolent Friendship with the Lord',
    exemplar: 'Arjuna (friend and confidant of Lord Krishna on the chariot at Kurukshetra)',
    explanation:
      'Acting as a sincere well-wisher of the Lord’s mission, trusting unconditionally in Krishna’s protection (kaunteya प्रतिजानीहि न मे भक्तः प्रणश्यति, Bg. 9.31), and sharing spiritual wisdom with others.'
  },
  {
    number: '09',
    sanskrit: 'Ātma-nivedanam',
    devanagari: 'आत्मनिवेदनम्',
    english: 'Complete Self-Surrender of Body, Mind, and Soul',
    exemplar: 'Bali Maharaja (who dedicated his entire kingdom and his very self at the lotus feet of Lord Vamanadeva)',
    explanation:
      'Dedicated alignment of one’s entire existence with the divine will of Krishna, exemplified in the culminating instruction of the Bhagavad-gita (18.66): sarva-dharman parityajya mam ekam sharanam vraja.'
  }
];

export const Philosophy: React.FC = () => {
  const [selectedProcess, setSelectedProcess] = useState<NavadhaProcess>(NAVADHA_BHAKTI[0]);

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="GAUDIYA VAISHNAVA VEDANTA & NAVADHA BHAKTI"
        title="Understanding the Philosophy of Krishna Consciousness"
        subtitle="A systematic educational treatise on the philosophical foundations of ISKCON Ghaziabad: Gaudiya Vaishnavism, Bhakti Yoga, the eternal nature of the soul, karma and dharma, the nine processes of devotional service, and the Hare Krishna Mahamantra."
        sanskritEpigraph="सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज । अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥"
        epigraphTranslation="Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear. — Bhagavad-gita 18.66"
        metadataItems={[
          'Achintya-Bhedabheda-Tattva',
          'Navadha Bhakti (Srimad Bhagavatam 7.5.23)',
          'Verified Scriptural Citations',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* ELEVEN CORE PHILOSOPHICAL PILLARS */}
        <section className="space-y-10">
          <div className="max-w-3xl">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Foundational Treatise · 11 Philosophical Pillars
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              The Philosophical System of Gaudiya Vaishnavism
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                num: '01',
                title: 'Introduction to Gaudiya Vaishnavism & Achintya-Bhedabheda-Tattva',
                body: 'Gaudiya Vaishnavism is the monotheistic Vedanta tradition promulgated by Sri Chaitanya Mahaprabhu (1486–1534 CE). Its distinctive philosophical synthesis is Achintya-Bhedabheda-Tattva—inconceivable, simultaneous oneness and difference between the Supreme Lord and His energies. Just as sunshine is simultaneously one with the sun in quality (both are fiery light) yet distinct from the sun globe in quantity, the living souls (jiva-shakti) and cosmic nature (maya-shakti) are eternally one with Krishna in quality yet distinct as individual entities.'
              },
              {
                num: '02',
                title: 'The Concept of Bhakti Yoga',
                body: 'Derived from the Sanskrit root bhaj ("to serve with love and devotion"), Bhakti Yoga is the direct linking of the individual soul with the Supreme Soul through unmotivated, uninterrupted loving service (ahaituki apratihata). In the Sixth Chapter of the Bhagavad-gita (6.47), after analyzing karma-yoga, dhyana-yoga, and jnana-yoga, Lord Krishna declares that the yogi who worships Him with faith and devotion is the most intimately united with Him in yoga.'
              },
              {
                num: '03',
                title: 'Understanding Krishna as Svayam Bhagavan',
                body: 'In the Brahma-samhita (5.1), Lord Brahma proclaims: "isvarah paramah krishnah sac-cid-ananda-vigrahah / anadir adir govindah sarva-karana-karanam"—Krishna, who is known as Govinda, is the Supreme Godhead, possessing an eternal, blissful, spiritual body; He is the origin of all and the prime cause of all causes. Similarly, Srimad Bhagavatam (1.3.28) states "krishnas tu bhagavan svayam": while numerous plenary expansions and incarnations descend across cosmic ages, Sri Krishna is the original Supreme Personality of Godhead.'
              },
              {
                num: '04',
                title: 'The Eternal Relationship Between Radha and Krishna',
                body: 'Radha and Krishna are one Absolute Truth manifesting eternally in two forms for the exchange of transcendental love (rasa). Srimati Radharani is the Hladini-shakti (internal pleasure potency) and the supreme emblem of devotion. In Gaudiya Vaishnava practice, one never separates Krishna from Radha; worship is offered to Sri Sri Radha Madan Mohan together.'
              },
              {
                num: '05',
                title: 'The Eternal Nature of the Soul (Atma-Tattva)',
                body: 'The very first philosophical instruction imparted by Lord Krishna to Arjuna in the Second Chapter of the Bhagavad-gita (2.12–30) is the distinction between the temporary material body (deha) and the eternal conscious soul (dehi or atma). The soul is unborn, undying, indivisible, and eternal (na jayate mriyate va kadachin, Bg. 2.20). Real self-realization begins when a person transcends bodily identifications of nationality, age, and gender to act on the platform of the eternal soul.'
              },
              {
                num: '06',
                title: 'Karma and Reincarnation (Samsara)',
                body: 'As long as the eternal soul identifies with material nature, it transmigrates from one body to another (dehantara-praptih, Bg. 2.13) according to its state of consciousness at the time of death (Bg. 8.6) and the subtle law of action and reaction (karma). However, actions performed as an offering of devotion to Vishnu/Krishna (yajnarthat karmano ’nyatra, Bg. 3.9) are known as akarma—they produce no binding material reaction and liberate the soul from the cycle of birth and death.'
              },
              {
                num: '07',
                title: 'Dharma and Spiritual Responsibility',
                body: 'In Vedic philosophy, dharma means the intrinsic, inseparable characteristic of a being—just as heat and light are the inseparable dharma of fire. While social and ethical duties (varna-ashrama-dharma) maintain harmony in human society, the eternal constitutional function (sanatana-dharma or jaiva-dharma) of every living soul is loving service to the Supreme.'
              },
              {
                num: '08',
                title: 'Devotional Service in Daily Life (Yukta-Vairagya)',
                body: 'Rather than advocating artificial renunciation or escapism from family and civic duty, Gaudiya Vaishnavism teaches Yukta-Vairagya (formulated by Srila Rupa Goswami in Bhakti-rasamrita-sindhu 1.2.255): engaging one’s household life, profession, intellect, and resources harmoniously in the service of Krishna while abstaining from habits that degrade spiritual consciousness.'
              },
              {
                num: '09',
                title: 'The Importance of the Bhagavad-gita',
                body: 'Spoken by Lord Sri Krishna on the battlefield of Kurukshetra and recorded within the Bhishma-parva of the Mahabharata, the 700 verses of the Bhagavad-gita ("Song of God") summarize the essence of all Upanishadic wisdom (sarvopanishado gavo). It systematically explains five fundamental truths: Ishvara (the Supreme Controller), Jiva (the living entity), Prakriti (material nature), Kala (eternal time), and Karma (activity).'
              },
              {
                num: '10',
                title: 'The Importance of Srimad Bhagavatam (Bhagavata Purana)',
                body: 'Compiled by Srila Vyasadeva in his maturity under the guidance of Narada Muni, the 18,000-verse Srimad Bhagavatam is revered as the "spotless Purana" (amalam puranam) and the natural commentary on the Vedanta-sutra. Beginning where the Bhagavad-gita concludes, it expounds pure, unalloyed bhakti free from any tinge of material motive (dharmaः projjhita-kaitavo ’tra, SB 1.1.2).'
              }
            ].map((item) => (
              <div
                key={item.num}
                className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 sm:p-7 rounded-sm space-y-3"
              >
                <div className="text-xs font-nav font-semibold uppercase tracking-widest text-[#A85C42]">
                  Pillar {item.num}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#641E24]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base font-body text-[#38271F] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Pillar 11: Teachings of Sri Chaitanya Mahaprabhu (Siksastakam) */}
          <div className="bg-[#F6EFE2] border border-[#C6A15B] p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav font-semibold uppercase tracking-widest text-[#641E24]">
              Pillar 11 · The Golden Avatara’s Synthesis
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#38271F]">
              The Teachings of Sri Chaitanya Mahaprabhu &amp; Sri Siksastakam
            </h3>
            <p className="text-sm sm:text-base font-body text-[#38271F] leading-relaxed">
              Sri Chaitanya Mahaprabhu left eight foundational Sanskrit verses known as the <em>Sri Siksastakam</em>, in which He distilled the entire philosophy of Gaudiya Vaishnavism: that the living entity is an eternal servant of Krishna; that the highest perfection of human life is unmotivated love of God (<em>prema-pumartho mahan</em>); and that the chanting of the Holy Names should be practiced with humility (<em>trinad api sunichena</em>—humbler than a blade of grass), tolerance (<em>taror api sahishnuna</em>—more tolerant than a tree), and respect for all others without desiring personal prestige (<em>amanina मानदेन कीर्तनीयः सदा हरिः</em>).
            </p>
          </div>
        </section>

        {/* THE NINE PROCESSES OF DEVOTIONAL SERVICE (NAVADHA BHAKTI) */}
        <section className="border-t-2 border-[#C6A15B] pt-14 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Srimad Bhagavatam (7.5.23–24) · Prahlada Maharaja’s Instruction
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              The Nine Processes of Devotional Service (Navadha Bhakti)
            </h2>
            <p className="font-sanskrit text-base sm:text-lg text-[#641E24]">
              श्रवणं कीर्तनं विष्णोः स्मरणं पादसेवनम् । अर्चनं वन्दनं दास्यं सख्यमात्मनिवेदनम् ॥
            </p>
            <p className="text-sm font-body text-[#38271F]/85">
              Select any of the nine classical processes below to inspect its Sanskrit etymology, scriptural exemplar (<em>mahajana</em>), and practical application at ISKCON Ghaziabad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2.5">
            {NAVADHA_BHAKTI.map((proc) => (
              <button
                key={proc.number}
                type="button"
                onClick={() => setSelectedProcess(proc)}
                className={`p-3 rounded-sm border text-left transition-colors cursor-pointer ${
                  selectedProcess.number === proc.number
                    ? 'bg-[#641E24] text-[#FFF9EF] border-[#C6A15B]'
                    : 'bg-[#FFF9EF] text-[#38271F] border-[#C6A15B]/45 hover:bg-[#F6EFE2]'
                }`}
              >
                <div className="text-[11px] font-nav opacity-75 tabular-nums">
                  {proc.number}
                </div>
                <div className="font-sanskrit text-sm font-semibold mt-0.5">
                  {proc.devanagari}
                </div>
                <div className="font-heading text-xs font-bold mt-0.5">
                  {proc.sanskrit}
                </div>
              </button>
            ))}
          </div>

          {/* Active Process Detail Card */}
          <div className="bg-[#FFF9EF] border-2 border-[#C6A15B] p-6 sm:p-8 rounded-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C6A15B]/35 pb-4">
              <div>
                <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                  Process {selectedProcess.number} of 09 · Navadha Bhakti
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                  {selectedProcess.sanskrit} ({selectedProcess.devanagari}) — {selectedProcess.english}
                </h3>
              </div>
            </div>
            <p className="text-base font-body text-[#38271F] leading-relaxed">
              {selectedProcess.explanation}
            </p>
            <div className="p-4 bg-[#F6EFE2] border border-[#C6A15B]/45 rounded-sm text-xs sm:text-sm font-body text-[#38271F]">
              <strong className="font-nav text-[#641E24] uppercase tracking-wider block mb-1">
                Traditional Scriptural Exemplar:
              </strong>
              {selectedProcess.exemplar}
            </div>
          </div>
        </section>

        {/* THE HARE KRISHNA MAHAMANTRA SECTION */}
        <section className="bg-[#641E24] text-[#FFF9EF] border-2 border-[#C6A15B] p-8 sm:p-12 rounded-sm text-center space-y-6">
          <div className="text-xs font-nav uppercase tracking-[0.2em] text-[#DFC38A]">
            Kalisantarana Upanishad · The Great Chant for Deliverance
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFF9EF]">
            The Hare Krishna Mahamantra
          </h2>

          <div className="max-w-2xl mx-auto py-6 px-4 bg-[#471318] border border-[#C6A15B] rounded-sm space-y-4">
            <p className="font-sanskrit text-xl sm:text-2xl text-[#DFC38A] leading-relaxed">
              हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे ।
              <br />
              हरे राम हरे राम राम राम हरे हरे ॥
            </p>
            <p className="font-heading text-xl sm:text-2xl font-bold text-[#FFF9EF] tracking-wide leading-relaxed">
              Hare Krishna Hare Krishna
              <br />
              Krishna Krishna Hare Hare
              <br />
              Hare Rama Hare Rama
              <br />
              Rama Rama Hare Hare
            </p>
          </div>

          <div className="max-w-3xl mx-auto text-left grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-sm font-body text-[#E8D8BD]">
            <div className="space-y-2">
              <h3 className="font-heading text-base font-bold text-[#DFC38A]">
                Meaning of the Three Transcendental Words
              </h3>
              <p className="leading-relaxed">
                Composed exclusively of three Sanskrit vocative names—<strong>Hare</strong> (addressing Srimati Radharani, the supreme internal energy of the Lord), <strong>Krishna</strong> (the all-attractive Supreme Personality), and <strong>Rama</strong> (the reservoir of all spiritual pleasure)—the sixteen-word Mahamantra is a humble prayer: <em>&ldquo;O Energy of the Lord (Hare), O all-attractive Lord (Krishna, Rama), please engage me in Your loving devotional service.&rdquo;</em>
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-base font-bold text-[#DFC38A]">
                Japa Meditation &amp; Congregational Kirtan
              </h3>
              <p className="leading-relaxed">
                The Mahamantra is practiced in two complementary ways: (1) <strong>Japa</strong>—quiet, attentive personal recitation on a mala of 108 tulasi beads, especially during the pre-dawn morning hours; and (2) <strong>Kirtan</strong>—melodious congregational singing accompanied by mridanga and kartals before the temple Deities.
              </p>
            </div>
          </div>
        </section>

        {/* VERIFIED SCRIPTURAL REFERENCE COMPENDIUM */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-6">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Canonical Textual Citations
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Verified Scriptural References from the Bhagavad-gita
            </h2>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#38271F] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                  <th className="py-3 px-4">Citation</th>
                  <th className="py-3 px-4">Philosophical Theme</th>
                  <th className="py-3 px-4">Canonical Sanskrit Opening &amp; Import</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/30 text-sm font-body">
                <tr>
                  <td className="py-3 px-4 font-nav font-semibold text-[#641E24] whitespace-nowrap">
                    Bg. 2.13 &amp; 2.20
                  </td>
                  <td className="py-3 px-4 font-semibold">Eternality of the Soul</td>
                  <td className="py-3 px-4">
                    <em>dehino ’smin yatha dehe... / na jayate mriyate va kadachin</em> — Just as the embodied soul continuously passes from boyhood to youth to old age, so the soul passes into another body at death; the soul is never born and never dies.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-nav font-semibold text-[#641E24] whitespace-nowrap">
                    Bg. 4.7–9
                  </td>
                  <td className="py-3 px-4 font-semibold">Divine Appearance (Avatara)</td>
                  <td className="py-3 px-4">
                    <em>yada yada hi dharmasya... / janma karma ca me divyam</em> — Whenever and wherever there is a decline in religious practice, the Lord manifests Himself; one who understands the transcendental nature of His appearance and activities attains His eternal abode.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-nav font-semibold text-[#641E24] whitespace-nowrap">
                    Bg. 9.26
                  </td>
                  <td className="py-3 px-4 font-semibold">Deity Offering &amp; Prasadam</td>
                  <td className="py-3 px-4">
                    <em>patram pushpam phalam toyam yo me bhaktya prayacchati</em> — If one offers Lord Krishna with love and devotion a leaf, a flower, a fruit, or water, He accepts that devotional offering.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-nav font-semibold text-[#641E24] whitespace-nowrap">
                    Bg. 10.8
                  </td>
                  <td className="py-3 px-4 font-semibold">Chatur-Shloki Gita Essence</td>
                  <td className="py-3 px-4">
                    <em>aham sarvasya prabhavo mattah sarvam pravartate</em> — Krishna is the source of all spiritual and material worlds; everything emanates from Him, and the wise who know this perfectly engage in His devotional service.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-nav font-semibold text-[#641E24] whitespace-nowrap">
                    Bg. 18.65–66
                  </td>
                  <td className="py-3 px-4 font-semibold">Culmination in Pure Bhakti</td>
                  <td className="py-3 px-4">
                    <em>man-mana bhava mad-bhakto mad-yaji mam namaskuru</em> — Always think of Krishna, become His devotee, worship Him, and offer homage unto Him; thus you will come to Him without fail.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
