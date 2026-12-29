import React, { useState } from 'react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const Deities: React.FC = () => {
  const [activeAltar, setActiveAltar] = useState<'radha-madan-mohan' | 'jagannath' | 'gaura-nitai'>('radha-madan-mohan');

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="ARCHA-VIGRAHA THEOLOGY & SACRED ICONOGRAPHY"
        title="The Divine Presences of ISKCON Ghaziabad"
        subtitle="A devotional and historical study of the three presiding altars enshrined at Sri Sri Radha Madan Mohan Mandir, Raj Nagar: Sri Sri Radha Madan Mohan, Sri Jagannath, Baladeva and Devi Subhadra, and Sri Sri Gaura-Nitai."
        sanskritEpigraph="अतः श्रीकृष्णनामादि न भवेद्ग्राह्यमिन्द्रियैः । सेवोन्मुखे हि जिह्वादौ स्वयमेव स्फुरत्यदः ॥"
        epigraphTranslation="No one can understand the transcendental nature of the name, form, quality, and pastimes of Sri Krishna through materially contaminated senses. Only when one becomes spiritually saturated by transcendental service to the Lord are the transcendental name, form, quality, and pastimes of the Lord revealed to him. — Bhakti-rasamrita-sindhu 1.2.234"
        metadataItems={[
          'Installed: 2007 (Nityananda Trayodashi)',
          'Three Carved Wooden Altars',
          'Pancharatrika Worship Standard',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* CLICKABLE DEITY ALTAR CARDS (QUICK NAVIGATION & INTERACTIVE SELECTOR) */}
        <section className="space-y-6">
          <div className="max-w-3xl">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Sanctum Sanctorum · Three Presiding Altars
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Select an Altar to Explore Its Theology &amp; Historical Lineage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => {
                setActiveAltar('radha-madan-mohan');
                document.getElementById('section-radha-madan-mohan')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-left p-6 rounded-sm border-2 transition-all cursor-pointer ${
                activeAltar === 'radha-madan-mohan'
                  ? 'bg-[#641E24] text-[#FFF9EF] border-[#C6A15B] shadow-md'
                  : 'bg-[#FFF9EF] text-[#38271F] border-[#C6A15B]/50 hover:bg-[#F6EFE2]'
              }`}
            >
              <div className={`text-xs font-nav uppercase tracking-wider ${activeAltar === 'radha-madan-mohan' ? 'text-[#DFC38A]' : 'text-[#A85C42]'}`}>
                Presiding Central Deities
              </div>
              <h3 className="font-heading text-xl font-bold mt-1">
                A. Sri Sri Radha Madan Mohan
              </h3>
              <p className={`text-xs font-body mt-2 leading-relaxed ${activeAltar === 'radha-madan-mohan' ? 'text-[#E8D8BD]' : 'text-[#38271F]/80'}`}>
                The Supreme Divine Couple representing Sambandha-jnana and the 16th-century Vrindavan heritage of Srila Sanatana Goswami.
              </p>
              <div className="mt-4 text-xs font-nav font-semibold underline underline-offset-4">
                Jump to Detailed Study &darr;
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveAltar('jagannath');
                document.getElementById('section-jagannath')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-left p-6 rounded-sm border-2 transition-all cursor-pointer ${
                activeAltar === 'jagannath'
                  ? 'bg-[#641E24] text-[#FFF9EF] border-[#C6A15B] shadow-md'
                  : 'bg-[#FFF9EF] text-[#38271F] border-[#C6A15B]/50 hover:bg-[#F6EFE2]'
              }`}
            >
              <div className={`text-xs font-nav uppercase tracking-wider ${activeAltar === 'jagannath' ? 'text-[#DFC38A]' : 'text-[#A85C42]'}`}>
                Purushottama-Kshetra Altar
              </div>
              <h3 className="font-heading text-xl font-bold mt-1">
                B. Lord Jagannath, Baladeva &amp; Subhadra
              </h3>
              <p className={`text-xs font-body mt-2 leading-relaxed ${activeAltar === 'jagannath' ? 'text-[#E8D8BD]' : 'text-[#38271F]/80'}`}>
                The Lord of the Universe accompanied by His elder brother Lord Baladeva and sister Devi Subhadra, central to the Ratha Yatra tradition.
              </p>
              <div className="mt-4 text-xs font-nav font-semibold underline underline-offset-4">
                Jump to Detailed Study &darr;
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveAltar('gaura-nitai');
                document.getElementById('section-gaura-nitai')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-left p-6 rounded-sm border-2 transition-all cursor-pointer ${
                activeAltar === 'gaura-nitai'
                  ? 'bg-[#641E24] text-[#FFF9EF] border-[#C6A15B] shadow-md'
                  : 'bg-[#FFF9EF] text-[#38271F] border-[#C6A15B]/50 hover:bg-[#F6EFE2]'
              }`}
            >
              <div className={`text-xs font-nav uppercase tracking-wider ${activeAltar === 'gaura-nitai' ? 'text-[#DFC38A]' : 'text-[#A85C42]'}`}>
                Sankirtana Lineage Altar
              </div>
              <h3 className="font-heading text-xl font-bold mt-1">
                C. Sri Sri Gaura-Nitai
              </h3>
              <p className={`text-xs font-body mt-2 leading-relaxed ${activeAltar === 'gaura-nitai' ? 'text-[#E8D8BD]' : 'text-[#38271F]/80'}`}>
                Sri Chaitanya Mahaprabhu and Nityananda Prabhu, the golden avatars who inaugurated the congregational chanting of the Holy Names.
              </p>
              <div className="mt-4 text-xs font-nav font-semibold underline underline-offset-4">
                Jump to Detailed Study &darr;
              </div>
            </button>
          </div>
        </section>

        {/* SECTION A: SRI SRI RADHA MADAN MOHAN */}
        <article
          id="section-radha-madan-mohan"
          className="scroll-mt-24 border-t-2 border-[#C6A15B] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-6">
            <HeritageVisual
              theme="radha-madan-mohan"
              imageSrc="/assets/iskcon/gzb-deities-main.webp"
              plateNumber="DEITY ARCHIVE PLATE A-1"
              title="Sri Sri Radha Madan Mohan (ISKCON Ghaziabad)"
              caption="Official darshan photograph of the presiding Deities of ISKCON Ghaziabad, Sri Sri Radha Madan Mohan, enshrined at Sector 11, Raj Nagar."
              provenanceNote="Official ISKCON Ghaziabad Deity Photograph"
              archFrame={true}
            />
            <HeritageVisual
              theme="radha-madan-mohan"
              imageSrc="/assets/iskcon/gzb-cloud-banner-2.webp"
              plateNumber="DEITY ARCHIVE PLATE A-2"
              title="Festive Shringar Darshan of Sri Sri Radha Madan Mohan"
              caption="Close-up festival darshan of Sri Sri Radha Madan Mohan adorned in fresh floral garlands and jeweled ornaments."
              provenanceNote="Official ISKCON Ghaziabad Deity Archive"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Altar I · Presiding Deities of ISKCON Ghaziabad
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#641E24]">
              A. Sri Sri Radha Madan Mohan
            </h2>
            <p className="font-sanskrit text-base text-[#A85C42]">
              जयताम् सुरतौ पङ्गोरमम मन्दमतेर्गतिः । मत्सर्वस्वपदाम्भोजौ राधामदनमोहनौ ॥
            </p>
            <p className="text-xs font-body italic text-[#38271F]/80">
              &ldquo;Glory to the all-merciful Radha and Madana-mohana! I am lame and ill-advised, yet They are my director, and Their lotus feet are everything to me.&rdquo; — Srila Krishnadasa Kaviraja Goswami, Sri Chaitanya-charitamrita (Adi-lila 1.15)
            </p>

            <div className="space-y-4 font-body text-base text-[#38271F] leading-relaxed">
              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                1. Who is Srimati Radharani &amp; Radha-Krishna Theology
              </h3>
              <p>
                In Gaudiya Vaishnava philosophy, the Supreme Absolute Truth is one without a second, yet eternally manifests in two transcendental forms: the energetic source (<em>shaktiman</em>), Lord Sri Krishna, and His supreme internal pleasure potency (<em>hladini-shakti</em>), Srimati Radharani. Sri Radha is not a mythological consort separate from Godhead; She is the complete personification of divine love (<em>mahabhava</em>) and compassionate devotional service. Because even Lord Krishna is enchanted by Her pure devotion, devotees approach Krishna exclusively through the shelter and grace of Srimati Radharani.
              </p>

              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                2. The Meaning of &ldquo;Madan Mohan&rdquo;
              </h3>
              <p>
                In Sanskrit, <em>Madana</em> (or Kamadeva) refers to Cupid—the force of material attraction and desire that binds conditioned souls within the material world—while <em>Mohana</em> means &ldquo;the enchanter&rdquo; or &ldquo;captivator.&rdquo; Thus, <strong>Madan Mohan</strong> means <strong>&ldquo;He whose transcendental beauty enchants even Cupid.&rdquo;</strong> When the soul beholds the all-attractive form of Sri Madan Mohan standing beside Srimati Radharani, attachment to temporary material sense gratification naturally dissolves in the presence of higher spiritual beauty (<em>param dristva nivartate</em>, Bhagavad-gita 2.59).
              </p>

              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                3. Srila Sanatana Goswami &amp; The Sambandha-Jnana Tradition
              </h3>
              <p>
                Historically, the worship of Sri Sri Radha Madan Mohan stands at the very fountainhead of the Gaudiya Vaishnava heritage in Vrindavan. In the sixteenth century, <strong>Srila Sanatana Goswami</strong> (1488–1558 CE), the senior-most disciple among the Six Goswamis instructed by Sri Chaitanya Mahaprabhu, discovered the ancient Deity of Madan Mohan and established the historic Madan Mohan temple atop Dvadashaditya Hill in Vrindavan.
              </p>
              <p>
                Within Gaudiya Vaishnava soteriology, the three principal Deities of Vrindavan preside over the three progressive stages of spiritual realization: <strong>Sri Madan Mohan</strong> presides over <em>sambandha-jnana</em> (re-establishing one’s foundational relationship with God by overcoming material attraction); <strong>Sri Govindadeva</strong> presides over <em>abhidheya</em> (active engagement in devotional service); and <strong>Sri Gopinatha</strong> presides over <em>prayojana</em> (the ultimate goal of pure love of God). By naming the Ghaziabad sanctuary <strong>Sri Sri Radha Madan Mohan Mandir</strong>, the temple serves as the foundational gateway where seekers re-establish their eternal bond with the Supreme.
              </p>
            </div>
          </div>
        </article>

        {/* SECTION B: LORD JAGANNATH, BALADEVA AND SUBHADRA */}
        <article
          id="section-jagannath"
          className="scroll-mt-24 border-t-2 border-[#C6A15B] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Altar II · Purushottama-Kshetra Tradition
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#641E24]">
              B. Lord Jagannath, Lord Baladeva &amp; Devi Subhadra
            </h2>
            <p className="font-sanskrit text-base text-[#A85C42]">
              जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥
            </p>
            <p className="text-xs font-body italic text-[#38271F]/80">
              &ldquo;May Lord Jagannath, the Master of the Universe, be the object of my vision.&rdquo; — Sri Jagannathashtakam
            </p>

            <div className="space-y-4 font-body text-base text-[#38271F] leading-relaxed">
              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                1. Meaning of Jagannath &amp; Relationship with Baladeva and Subhadra
              </h3>
              <p>
                The Sanskrit compound <strong>Jagannatha</strong> (<em>Jagat</em> + <em>Natha</em>) translates as <strong>&ldquo;The Lord of the Universe.&rdquo;</strong> Unlike conventional anthropomorphic sculptures, Lord Jagannath is worshiped in a distinctive, ancient iconographic form carved from sacred neem wood (<em>daru-brahman</em>), characterized by large, circular lotus eyes that never blink—signifying His ceaseless, compassionate watchfulness over all living beings—and outstretched arms ready to embrace His devotees.
              </p>
              <p>
                Lord Jagannath is eternally accompanied on the altar by His elder brother <strong>Lord Baladeva</strong> (Balarama, of radiant white complexion, representing spiritual strength and guru-tattva) and Their younger sister <strong>Devi Subhadra</strong> (of golden-yellow hue, representing auspiciousness and spiritual yoga-maya).
              </p>

              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                2. Association with Jagannath Puri &amp; Sri Chaitanya Mahaprabhu
              </h3>
              <p>
                Historically centered at the ancient Nilachala shrine of Jagannath Puri in Odisha, the worship of Lord Jagannath became inseparably woven into Gaudiya Vaishnavism during the final eighteen years of Sri Chaitanya Mahaprabhu’s life (1516–1534 CE). Residing at the Gambhira in Puri, Mahaprabhu beheld Lord Jagannath every day in the profound mood of Srimati Radharani yearning for Krishna in Vrindavan.
              </p>

              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                3. The Ratha Yatra Tradition &amp; Importance in ISKCON
              </h3>
              <p>
                When Srila Prabhupada brought Krishna consciousness to the West, one of the very first Deities he introduced in 1967 was Lord Jagannath, inaugurating the annual Ratha Yatra (Festival of Chariots) in San Francisco, London, and eventually across hundreds of cities worldwide—including the grand annual Ratha Yatra procession hosted by ISKCON Ghaziabad.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <HeritageVisual
              theme="jagannath-triad"
              imageSrc="/assets/iskcon/wiki-iskcon-jagannath.jpg"
              plateNumber="DEITY ARCHIVE PLATE B"
              title="Sri Jagannath, Lord Baladeva & Devi Subhadra"
              caption="Verified ISKCON altar photograph of Lord Jagannath, Lord Baladeva, and Devi Subhadra on an ornate carved wooden simhasana with Srila Prabhupada’s books."
              provenanceNote="Wikimedia Commons · Verified ISKCON Altar Photograph"
              archFrame={true}
            />
          </div>
        </article>

        {/* SECTION C: SRI SRI GAURA-NITAI */}
        <article
          id="section-gaura-nitai"
          className="scroll-mt-24 border-t-2 border-[#C6A15B] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-6">
            <HeritageVisual
              theme="gaura-nitai"
              imageSrc="/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg"
              plateNumber="DEITY ARCHIVE PLATE C-1"
              title="Sri Sri Gaura-Nitai Altar & Chamara Seva (ISKCON Delhi-NCR)"
              caption="Ornate golden-carved altar of Sri Sri Gaura-Nitai (Sri Chaitanya Mahaprabhu and Nityananda Prabhu) during ceremonial chamara service at ISKCON New Delhi."
              provenanceNote="Wikimedia Commons · Verified ISKCON Altar Photograph"
              archFrame={true}
            />
            <HeritageVisual
              theme="gaura-purnima-moon"
              imageSrc="/assets/iskcon/gzb-chaitanya-harinam.webp"
              plateNumber="DEITY ARCHIVE PLATE C-2"
              title="Sri Chaitanya Mahaprabhu & Nityananda Prabhu Leading Sankirtana"
              caption="Classical devotional depiction of Sri Sri Gaura-Nitai inaugurating the congregational chanting of the Hare Krishna Mahamantra."
              provenanceNote="Official ISKCON Ghaziabad / BBT Archive"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Altar III · Lords of the Sankirtana Movement
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#641E24]">
              C. Sri Sri Gaura-Nitai
            </h2>
            <p className="font-sanskrit text-base text-[#A85C42]">
              वन्दे श्रीकृष्णचैतन्यनित्यानन्दौ सहोदितौ । गौडोदये पुष्पवन्तौ चित्रौ शन्दौ तमोनुदौ ॥
            </p>
            <p className="text-xs font-body italic text-[#38271F]/80">
              &ldquo;I offer my respectful obeisances unto Sri Krishna Chaitanya and Lord Nityananda, who are like the sun and moon. They have arisen simultaneously on the horizon of Gauda to dissipate the darkness of ignorance and thus wonderfully bestow benediction upon all.&rdquo; — Sri Chaitanya-charitamrita (Adi-lila 1.2)
            </p>

            <div className="space-y-4 font-body text-base text-[#38271F] leading-relaxed">
              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                1. Sri Chaitanya Mahaprabhu &amp; Nityananda Prabhu
              </h3>
              <p>
                On the first altar of the sanctuary stand <strong>Sri Sri Gaura-Nitai</strong>—<strong>Sri Chaitanya Mahaprabhu</strong> (also called Gauranga due to His molten-gold complexion) and <strong>Sri Nityananda Prabhu</strong>, with both arms raised in the ecstatic posture of chanting the Hare Krishna Mahamantra. According to Gaudiya Vaishnava scriptural authority, Sri Chaitanya Mahaprabhu is Lord Krishna Himself appearing in the sixteenth century (1486–1534 CE) endowed with the devotional heart and golden radiance of Srimati Radharani, while Nityananda Prabhu is the non-different manifestation of Lord Balarama.
              </p>

              <h3 className="font-heading text-lg font-bold text-[#641E24] pt-2">
                2. The Congregational Chanting Movement &amp; Audarya (Magnanimity)
              </h3>
              <p>
                Whereas the worship of Radha and Krishna in Vrindavan demands strict purity and reverence, Sri Sri Gaura-Nitai are worshiped as the most magnanimous (<em>maha-vadanyaya</em>) manifestations of Godhead because They freely distribute pure love of God (<em>krishna-prema</em>) without considering a person’s prior offenses or disqualifications.
              </p>
              <p>
                As noted in our historical chronicle, the Raj Nagar temple was formally inaugurated in <strong>2007 on Nityananda Trayodashi</strong>—the auspicious appearance day of Lord Nityananda—affirming that the entire spiritual life of ISKCON Ghaziabad rests upon the unconditional mercy of Sri Sri Gaura-Nitai.
              </p>
            </div>
          </div>
        </article>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
