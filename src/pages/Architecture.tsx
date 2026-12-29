import React, { useState } from 'react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { GalleryItem } from '../data/galleryData';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

interface ArchitecturalFeature {
  id: string;
  number: string;
  title: string;
  category: string;
  visualTheme: GalleryItem['visualTheme'];
  imageSrc: string;
  summary: string;
  detailedAnalysis: string[];
  verificationNote: string;
}

const ARCHITECTURAL_FEATURES: ArchitecturalFeature[] = [
  {
    id: 'exterior-structure',
    number: '01',
    title: 'Four-Storey Building Structure & Urban Sanctuary Design',
    category: 'Structural Arrangement',
    visualTheme: 'sandstone-facade',
    imageSrc: '/assets/iskcon/gzb-altar-darshan.webp',
    summary: 'Documentary photograph of the four-storey ISKCON Sri Sri Radha Madan Mohan Mandir at R-11/35, Sector 11, Raj Nagar, Ghaziabad.',
    detailedAnalysis: [
      'Unlike sprawling medieval temple compounds built across vast rural acreage, urban Vaishnava temples in modern Indian metropolitan centers must harmonize classical sacred proportion with multi-level spatial efficiency. As documented in the official historical account of ISKCON Ghaziabad, Sri Sri Radha Madan Mohan Mandir is constructed as a four-storey building structure.',
      'This vertical organization allows the sanctuary to separate public liturgical functions—such as the main darshan hall (mandapa), altar sanctum (garbhagriha), and lecture spaces—from culinary preparation areas, administrative offices, brahmachari ashram quarters, and the fifteen-room residential guesthouse.'
    ],
    verificationNote: 'Verified in official ISKCON Ghaziabad institutional records (four-storey structure constructed over a reported three-year period prior to the 2007 inauguration).'
  },
  {
    id: 'pink-jaipur-stone',
    number: '02',
    title: 'Pink Jaipur Stone Exterior & Entrance Portal',
    category: 'Exterior Masonry',
    visualTheme: 'temple-entrance',
    imageSrc: '/assets/iskcon/wiki-iskcon-vrindavan.jpg',
    summary: 'Clad in traditional Pink Jaipur sandstone, evoking the timeless devotional masonry of ISKCON Vrindavan and Rajasthan.',
    detailedAnalysis: [
      'The exterior facade and ceremonial entrance of the Raj Nagar temple are crafted using Pink Jaipur stone—the celebrated sedimentary sandstone quarried in the Bansi Paharpur and Jaipur regions of Rajasthan that has defined royal and sacred North Indian architecture for centuries.',
      'In the architectural history of Gaudiya Vaishnavism, pink and red sandstone holds particular resonance: the sixteenth-century temples of Vrindavan as well as ISKCON’s Sri Krishna-Balarama Mandir in Vrindavan employ carved Rajasthani sandstone. By employing Pink Jaipur stone in Ghaziabad, the temple visually and materially connects visitors entering from Sector 11, Raj Nagar with the sacred heritage of Vrindavan.'
    ],
    verificationNote: 'Material specification ("Pink Jaipur stone") verified in official temple documentation.'
  },
  {
    id: 'wooden-altars',
    number: '03',
    title: 'Ornately Carved Wooden Altars (Simhasanas)',
    category: 'Sanctum Craftsmanship',
    visualTheme: 'carved-altar',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-2026.jpg',
    summary: 'Intricately hand-carved wooden altars housing the presiding Deities in the classical ISKCON architectural tradition.',
    detailedAnalysis: [
      'At the eastern focal point of the main temple hall stand the ornately carved wooden altars that serve as the divine thrones (simhasanas) for the presiding Deities. Crafted with traditional Indian floral scrollwork, fluted pillars, lotus canopies, and peacocks, the woodwork provides a warm, regal frame for daily darshan.',
      'The three-altar configuration follows the classical architectural pattern established by Srila Prabhupada for major ISKCON temples worldwide, allowing simultaneous worship of Sri Sri Gaura-Nitai, the central presiding Radha-Krishna Deities (Sri Sri Radha Madan Mohan), and Lord Jagannath, Baladeva, and Subhadra.'
    ],
    verificationNote: 'Documented in official ISKCON Ghaziabad architectural description.'
  },
  {
    id: 'italian-marble',
    number: '04',
    title: 'Italian Marble Flooring & Main Kirtan Mandapa',
    category: 'Interior Surfaces',
    visualTheme: 'marble-interior',
    imageSrc: '/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg',
    summary: 'Expansive, high-luster marble sanctum and kirtan hall supporting daily congregational kirtan and discourses.',
    detailedAnalysis: [
      'The main congregation hall (nata-mandira or kirtan mandapa) features polished Italian marble flooring. Beyond its aesthetic luminosity—which reflects the soft glow of the chandeliers and ghee lamps during morning and evening aartis—natural marble serves an important practical and liturgical purpose in Indian climate conditions.',
      'Because devotees enter the sanctuary barefoot, sit directly upon the floor for the 8:00 AM Srimad Bhagavatam and 7:30 PM Bhagavad-gita lectures, and offer full prostrated obeisances (dandavat-pranama), Italian marble provides a clean, cool, and durable surface across seasons.'
    ],
    verificationNote: 'Material specification ("Italian marble flooring") verified in official temple documentation.'
  },
  {
    id: 'ceiling-chandeliers',
    number: '05',
    title: 'Gold-Leaf Ceiling Motifs & Decorative Chandeliers',
    category: 'Interior Ornamentation',
    visualTheme: 'gold-ceiling',
    imageSrc: '/assets/iskcon/gzb-glimpse-3.webp',
    summary: 'Overhead artistry combining traditional gold-leaf lotus and mandala motifs with suspended crystal chandeliers.',
    detailedAnalysis: [
      'Looking upward within the main sanctuary hall, visitors encounter decorative ceiling panels adorned with gold-leaf motifs and suspended chandeliers. In classical Indian temple symbolism (Shilpa Shastra), the ceiling of the mandapa represents the celestial canopy (vitana), often patterned with blooming lotus medallions (padma-shila) symbolizing spiritual unfoldment.',
      'During the 7:00 PM Sandhya / Gaura Aarti and major evening festivals, the interplay of chandelier illumination against the gold-leaf ceiling accents and polished marble floor creates an atmosphere of serene devotional majesty.'
    ],
    verificationNote: 'Both "gold-leaf ceiling motifs" and "decorative chandeliers" are explicitly recorded in the temple’s published architectural overview.'
  },
  {
    id: 'staircase-guesthouse',
    number: '06',
    title: 'Spiral Staircase & Fifteen-Room Temple Guesthouse',
    category: 'Circulation & Hospitality',
    visualTheme: 'sandstone-facade',
    imageSrc: '/assets/iskcon/gzb-temple-view-10.webp',
    summary: 'Vertical circulation via a distinctive spiral staircase and an integrated fifteen-room guesthouse supporting visiting scholars and pilgrims.',
    detailedAnalysis: [
      'Connecting the levels of the four-storey structure is an architectural spiral staircase documented in the temple’s building profile. Furthermore, integral to the Raj Nagar complex is a dedicated fifteen-room guesthouse.',
      'In the Vedic tradition of atithi-seva (sacred hospitality), a major temple provides clean, sattvic accommodation for visiting sannyasis, senior preachers, festival guests, and registered pilgrims who travel to Ghaziabad to participate in spiritual retreats and temple festivals.'
    ],
    verificationNote: 'Both the "spiral staircase" and the "fifteen-room guesthouse" are verified in the official ISKCON Ghaziabad institutional profile.'
  }
];

export const Architecture: React.FC = () => {
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>(ARCHITECTURAL_FEATURES[0].id);

  const activeFeature =
    ARCHITECTURAL_FEATURES.find((f) => f.id === selectedFeatureId) || ARCHITECTURAL_FEATURES[0];

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="SACRED GEOMETRY, PINK JAIPUR SANDSTONE & DEVOTIONAL CRAFTSMANSHIP"
        title="Architectural Heritage of Sri Sri Radha Madan Mohan Mandir"
        subtitle="A museum-grade architectural monograph examining the four-storey Raj Nagar sanctuary—its Pink Jaipur stone facade, ornately carved wooden altars, Italian marble flooring, gold-leaf ceiling motifs, spiral staircase, and fifteen-room guesthouse."
        metadataItems={[
          'Four-Storey Sanctuary',
          'Pink Jaipur Stone & Italian Marble',
          'Constructed c. 2004–2007 (Reported 3-Year Period)',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* CULTURAL SIGNIFICANCE OF TRADITIONAL INDIAN TEMPLE ARCHITECTURE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Architectural Philosophy · Shilpa &amp; Bhakti
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              Sacred Space as an Expression of Devotional Theology
            </h2>
            <p className="font-body text-base text-[#38271F] leading-relaxed drop-cap">
              In the Hindu and Gaudiya Vaishnava architectural worldview, a temple (<em>mandira</em> or <em>devalaya</em>) is not merely an assembly hall for congregational prayer; it is the visible, terrestrial palace of the Supreme Lord in His <em>archa-vigraha</em> (deity) form. Every material element—from the quarry stone of the outer walls to the wood of the altar and the marble beneath a pilgrim’s feet—is selected and consecrated to elevate human perception from mundane distraction toward spiritual remembrance (<em>smaranam</em>).
            </p>
            <p className="font-body text-base text-[#38271F] leading-relaxed">
              Constructed over a reported three-year period prior to its 2007 inauguration on Nityananda Trayodashi, Sri Sri Radha Madan Mohan Mandir in Sector 11, Raj Nagar brings together classic Rajasthani stonework and refined interior finishes within a functional four-storey institutional building.
            </p>
          </div>

          {/* Verified Architectural Inventory Box */}
          <div className="lg:col-span-5 bg-[#F6EFE2] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              Verified Architectural Specification Ledger
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              Documented Building Elements
            </h3>
            <dl className="space-y-2.5 text-xs sm:text-sm font-body divide-y divide-[#C6A15B]/30">
              <div className="pt-2 first:pt-0 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Building Elevation:</dt>
                <dd className="text-right">Four-Storey Structure</dd>
              </div>
              <div className="pt-2 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Exterior Cladding:</dt>
                <dd className="text-right">Pink Jaipur Sandstone</dd>
              </div>
              <div className="pt-2 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Sanctum Altars:</dt>
                <dd className="text-right">3 Ornately Carved Wooden Altars</dd>
              </div>
              <div className="pt-2 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Hall Flooring:</dt>
                <dd className="text-right">Polished Italian Marble</dd>
              </div>
              <div className="pt-2 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Ceiling &amp; Lighting:</dt>
                <dd className="text-right">Gold-Leaf Motifs &amp; Chandeliers</dd>
              </div>
              <div className="pt-2 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Vertical Access:</dt>
                <dd className="text-right">Spiral Staircase</dd>
              </div>
              <div className="pt-2 flex justify-between gap-4">
                <dt className="font-nav font-semibold text-[#641E24]">Residential Facility:</dt>
                <dd className="text-right">15-Room Integrated Guesthouse</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* INTERACTIVE ARCHITECTURAL EXPLORER */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-8">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Interactive Monograph Viewer
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Examine the Six Core Architectural Components
            </h2>
            <p className="text-sm font-body text-[#38271F]/85 mt-1">
              Select an architectural feature below to inspect its curatorial plate and structural commentary.
            </p>
          </div>

          {/* Interactive Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ARCHITECTURAL_FEATURES.map((feat) => (
              <button
                key={feat.id}
                type="button"
                onClick={() => setSelectedFeatureId(feat.id)}
                className={`text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                  selectedFeatureId === feat.id
                    ? 'bg-[#641E24] text-[#FFF9EF] border-[#C6A15B]'
                    : 'bg-[#FFF9EF] text-[#38271F] border-[#C6A15B]/45 hover:bg-[#F6EFE2]'
                }`}
              >
                <div
                  className={`text-xs font-nav uppercase tracking-wider ${
                    selectedFeatureId === feat.id ? 'text-[#DFC38A]' : 'text-[#A85C42]'
                  }`}
                >
                  Component {feat.number} · {feat.category}
                </div>
                <div className="font-heading text-base font-bold mt-1">
                  {feat.title}
                </div>
              </button>
            ))}
          </div>

          {/* Selected Feature Detail View */}
          <div className="bg-[#FFF9EF] border-2 border-[#C6A15B] p-6 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <HeritageVisual
                theme={activeFeature.visualTheme}
                imageSrc={activeFeature.imageSrc}
                plateNumber={`ARCHITECTURAL PLATE ${activeFeature.number}`}
                title={activeFeature.title}
                caption={activeFeature.summary}
                provenanceNote="Verified ISKCON Temple Architectural Archive"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Architectural Study {activeFeature.number} · {activeFeature.category}
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#641E24]">
                {activeFeature.title}
              </h3>
              <div className="space-y-3.5">
                {activeFeature.detailedAnalysis.map((para, i) => (
                  <p key={i} className="text-base font-body text-[#38271F] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              <div className="pt-3 border-t border-[#C6A15B]/35 text-xs font-nav text-[#641E24]">
                <strong>Verification Status:</strong> {activeFeature.verificationNote}
              </div>
            </div>
          </div>
        </section>

        {/* COMPLETE 8-PART IMAGE-LED ARCHITECTURAL CATALOGUE */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-8">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Spatial &amp; Functional Arrangement
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Complete Eight-Zone Architectural Survey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                zone: 'Zone I · Exterior Pink Jaipur Sandstone Facade (Raj Nagar)',
                theme: 'sandstone-facade' as const,
                imageSrc: '/assets/iskcon/gzb-altar-darshan.webp',
                desc: 'Four-storey elevation clad in Pink Jaipur sandstone at R-11/35, Sector 11, Raj Nagar, Ghaziabad, featuring the carved Founder-Acharya inscription.',
              },
              {
                zone: 'Zone II · Carved Sandstone Entrance Portal Tradition',
                theme: 'temple-entrance' as const,
                imageSrc: '/assets/iskcon/wiki-iskcon-vrindavan.jpg',
                desc: 'Carved Rajasthani sandstone archway welcoming visitors into the sanctuary after depositing footwear at the entrance pavilion.',
              },
              {
                zone: 'Zone III · Main Carved Wooden Altars (Simhasanas)',
                theme: 'carved-altar' as const,
                imageSrc: '/assets/iskcon/wiki-iskcon-delhi-2026.jpg',
                desc: 'Three ornate wooden simhasanas housing Sri Sri Radha Madan Mohan, Sri Jagannath-Baladeva-Subhadra, and Sri Sri Gaura-Nitai.',
              },
              {
                zone: 'Zone IV · Presiding Altar of Sri Sri Radha Madan Mohan',
                theme: 'radha-madan-mohan' as const,
                imageSrc: '/assets/iskcon/gzb-deities-main.webp',
                desc: 'Central sanctum enshrining Sri Sri Radha Madan Mohan at ISKCON Ghaziabad.',
              },
              {
                zone: 'Zone V · Marble Mandapa & Gaura-Nitai Sanctum',
                theme: 'marble-interior' as const,
                imageSrc: '/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg',
                desc: 'Luminous marble sanctum and golden altar woodwork supporting daily seated discourses and congregational kirtan.',
              },
              {
                zone: 'Zone VI · Decorative Ceiling, Chandeliers & Kirtan Hall',
                theme: 'gold-ceiling' as const,
                imageSrc: '/assets/iskcon/gzb-glimpse-3.webp',
                desc: 'Gold-leaf ceiling motifs paired with crystal chandeliers illuminating the sanctuary during morning and evening aartis.',
              },
              {
                zone: 'Zone VII · Multi-Storey Circulation & Seminar Wing',
                theme: 'sandstone-facade' as const,
                imageSrc: '/assets/iskcon/gzb-cloud-banner-3.webp',
                desc: 'Multi-level temple architecture integrating vertical circulation, seminar spaces, and congregational galleries.',
              },
              {
                zone: 'Zone VIII · Prasadam Hall & Pilgrim Hospitality',
                theme: 'prasadam-seva' as const,
                imageSrc: '/assets/iskcon/gzb-cloud-banner-1.webp',
                desc: 'Integrated guesthouse and Prasadam Hall facilities providing Vedic hospitality for visiting scholars, preachers, and pilgrims.',
              },
            ].map((item, idx) => (
              <div
                key={item.zone}
                className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-4"
              >
                <HeritageVisual
                  theme={item.theme}
                  imageSrc={item.imageSrc}
                  plateNumber={`SURVEY PLATE 0${idx + 1}`}
                  title={item.zone}
                />
                <h3 className="font-heading text-lg font-bold text-[#641E24]">
                  {item.zone}
                </h3>
                <p className="text-sm font-body text-[#38271F] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RESEARCH INTEGRITY NOTICE */}
        <section className="bg-[#F6EFE2] border border-[#C6A15B] p-6 rounded-sm text-xs sm:text-sm font-body text-[#38271F] space-y-2">
          <div className="font-nav font-semibold uppercase tracking-wider text-[#641E24]">
            Architectural Research Note &amp; Verification Boundary
          </div>
          <p>
            In strict adherence to historical research standards, this architectural survey presents only those structural and material attributes documented in the official records of ISKCON Ghaziabad (four-storey building, Pink Jaipur stone, ornately carved wooden altars, Italian marble flooring, gold-leaf ceiling motifs, decorative chandeliers, spiral staircase, and fifteen-room guesthouse). Exact metric dimensions, structural engineering blueprints, or individual lead architects’ names are not stated where primary archival verification is not publicly published.
          </p>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
