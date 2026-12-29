import React from 'react';
import { Link } from 'react-router-dom';
import { Info, CheckCircle2, Clock } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const WaveCityProject: React.FC = () => {
  const milestones = [
    {
      year: '2012',
      title: 'Land Acquisition in Wave City (Reported)',
      status: 'Reported Project Milestone',
      description:
        'According to institutional project reports, land was acquired in 2012 within the developing Wave City township along the NH-24 (NH-9) corridor in Ghaziabad to accommodate a larger future temple and cultural complex.'
    },
    {
      year: '2013',
      title: 'Bhoomi Pujan Consecration Ceremony (Reported)',
      status: 'Reported Project Milestone',
      description:
        'Following the reported 2012 land acquisition, traditional Vedic Bhoomi Pujan (groundbreaking and land sanctification) rites were reported in 2013.'
    },
    {
      year: '2020',
      title: 'Commencement of Construction Activity (Reported)',
      status: 'Reported Project Milestone',
      description:
        'Institutional project updates report that construction activity at the Wave City site commenced in 2020.'
    },
    {
      year: 'Present (2026)',
      title: 'Ongoing Long-Term Development Horizon',
      status: 'Ongoing / Future Projection',
      description:
        'The Wave City Temple Project remains an ongoing architectural and institutional development. Completion timelines and final phase schedules remain subject to official project updates.'
    }
  ];

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="SEPARATE INSTITUTIONAL EXPANSION · NH-24 WAVE CITY CORRIDOR"
        title="Expanding the Vision: ISKCON Wave City Temple"
        subtitle="An institutional and historical overview of the separate ISKCON Wave City temple development project in Ghaziabad—tracing its reported milestones from 2012 to the present while clearly distinguishing it from the established 2007 Raj Nagar sanctuary."
        metadataItems={[
          'Land Reported: 2012',
          'Bhoomi Pujan Reported: 2013',
          'Construction Reported: 2020 (Ongoing)',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* MANDATORY DISTINCTION BANNER: RAJ NAGAR VS WAVE CITY */}
        <section className="bg-[#641E24] text-[#FFF9EF] border-2 border-[#C6A15B] p-6 sm:p-8 rounded-sm">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-[#DFC38A] shrink-0 mt-1" />
            <div className="space-y-2">
              <div className="text-xs font-nav uppercase tracking-widest text-[#DFC38A] font-semibold">
                Essential Institutional &amp; Geographical Distinction
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#FFF9EF]">
                Two Distinct Sites: The Established Raj Nagar Temple (2007) vs. The Ongoing Wave City Project
              </h2>
              <p className="text-sm sm:text-base font-body text-[#E8D8BD] leading-relaxed">
                Visitors, researchers, and pilgrims should note that the <strong>ISKCON Wave City Temple Project</strong> is a separate, ongoing large-scale expansion development along the NH-24 corridor and is distinct from the established, fully operational <strong>Sri Sri Radha Madan Mohan Mandir at R-11/35, Sector 11, Raj Nagar, Ghaziabad</strong> (inaugurated in 2007). All regular daily darshan, eightfold aartis, and public lectures described on this portal take place at the established Raj Nagar sanctuary.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECT BACKGROUND, SPIRITUAL VISION & CONCEPTUAL VISUALIZATION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              01 · Project Background &amp; Spiritual Vision
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              Envisioning a Larger Cultural &amp; Educational Complex for Eastern NCR
            </h2>
            <p className="font-body text-base text-[#38271F] leading-relaxed drop-cap">
              Following the historic 2007 inauguration of Sri Sri Radha Madan Mohan Mandir in Sector 11, Raj Nagar, public participation in festivals such as Sri Krishna Janmashtami, Radhashtami, and Sunday congregational feasts grew steadily. While the four-storey Raj Nagar building serves admirably as an intimate urban sanctuary in the heart of the city, its residential plot size naturally places physical limits on hosting massive multi-thousand-seat auditorium events, expansive Vedic exhibition galleries, and large-scale community training campuses.
            </p>
            <p className="font-body text-base text-[#38271F] leading-relaxed">
              Simultaneously, the urban geography of Ghaziabad expanded rapidly eastward along National Highway 24 (NH-9), anchored by integrated townships such as Wave City. In response to this demographic growth, ISKCON leadership conceived a separate, larger-scale temple and cultural center project in Wave City to complement the spiritual work of the Raj Nagar temple.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <HeritageVisual
              theme="wave-city-masterplan"
              imageSrc="/assets/iskcon/gzb-temple-view-10.webp"
              plateNumber="WAVE CITY RENDER PLATE I"
              title="Official 3D Architectural Rendering: ISKCON Wave City Temple"
              caption="Official 3D architectural rendering of the separate ISKCON Wave City temple complex along the NH-24 corridor in Ghaziabad, featuring sandstone shikharas and portico with ISKCON insignia."
              provenanceNote="Official ISKCON Ghaziabad / Wave City Project Render"
            />
            <HeritageVisual
              theme="wave-city-masterplan"
              imageSrc="/assets/iskcon/wavecity-construction.png"
              plateNumber="WAVE CITY SITE PLATE II"
              title="Ongoing Structural Construction at Wave City Site"
              caption="Documentary photograph of structural construction activity at the ISKCON Wave City temple project site in Ghaziabad (construction reported commenced in 2020)."
              provenanceNote="Official ISKCON Wave City Project Portal"
            />
          </div>
        </section>

        {/* REPORTED PROJECT MILESTONES (2012, 2013, 2020) */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-8">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              02 · Documented &amp; Reported Project Chronology
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Reported Milestones of the Wave City Development
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 rounded-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-nav text-[#A85C42] uppercase tracking-wider">
                    {m.status}
                  </div>
                  <div className="font-heading text-2xl font-bold text-[#641E24] tabular-nums">
                    {m.year}
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#38271F]">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-body text-[#38271F]/85 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ARCHITECTURAL ASPIRATIONS, EDUCATIONAL & COMMUNITY OBJECTIVES */}
        <section className="border-t border-[#C6A15B]/45 pt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#F6EFE2] border border-[#C6A15B]/55 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
              03 · Architectural Aspirations
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              Traditional Temple Shikhara &amp; Sanctuary Hall
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              The project aspires to blend classical Indian temple shikhara geometry with modern visitor circulation systems capable of welcoming large festival crowds along the NH-24 highway corridor.
            </p>
          </div>

          <div className="bg-[#F6EFE2] border border-[#C6A15B]/55 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
              04 · Proposed Educational Activities
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              Vedic Learning &amp; Youth Training Facilities
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              Proposed institutional objectives include dedicated seminar halls for systematic study of the <em>Bhagavad-gita</em> and <em>Srimad Bhagavatam</em>, youth character-education spaces, and a Vedic reference library.
            </p>
          </div>

          <div className="bg-[#F6EFE2] border border-[#C6A15B]/55 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
              05 · Cultural &amp; Community Objectives
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              Community Hall &amp; Prasadam Infrastructure
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              Expanded culinary and dining facilities are envisioned to support community prasadam distribution, cultural festivals, and family spiritual retreats.
            </p>
          </div>
        </section>

        {/* SIDE-BY-SIDE COMPARISON TABLE: RAJ NAGAR VS WAVE CITY */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-6">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Institutional Reference Matrix
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Comparison: Established Raj Nagar Temple vs. Wave City Project
            </h2>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#38271F] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                  <th className="py-3.5 px-4">Attribute</th>
                  <th className="py-3.5 px-4">Sri Sri Radha Madan Mohan Mandir (Raj Nagar)</th>
                  <th className="py-3.5 px-4">ISKCON Wave City Temple Project</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/30 text-xs sm:text-sm font-body">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Operational Status</td>
                  <td className="py-3.5 px-4">
                    <strong>Fully Established &amp; Operational</strong> (Inaugurated in 2007 on Nityananda Trayodashi).
                  </td>
                  <td className="py-3.5 px-4">
                    <strong>Ongoing Development Project</strong> (Construction reported commenced in 2020; not claimed as completed).
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Location</td>
                  <td className="py-3.5 px-4">R-11/35, Sector 11, Raj Nagar, Ghaziabad, UP 201002.</td>
                  <td className="py-3.5 px-4">Wave City Township, NH-24 (NH-9) Corridor, Ghaziabad.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Historical Origins</td>
                  <td className="py-3.5 px-4">Land reported donated by the Arora family from London; 3-year construction; inaugurated 2007.</td>
                  <td className="py-3.5 px-4">Land acquisition reported 2012; Bhoomi Pujan reported 2013; construction reported 2020.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Daily Public Darshan</td>
                  <td className="py-3.5 px-4">Daily 4:30 AM – 1:00 PM &amp; 4:30 PM – 8:30 PM (8 daily worship services).</td>
                  <td className="py-3.5 px-4">Future projected complex; visitors seeking daily darshan should visit the Raj Nagar temple.</td>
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
