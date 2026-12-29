import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, Clock } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { HISTORICAL_CHAPTERS, HISTORICAL_TIMELINE_EVENTS, TimelineEventItem } from '../data/historicalData';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const History: React.FC = () => {
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({
    '1966': true,
    '2007': true,
  });
  const [timelineFilter, setTimelineFilter] = useState<string>('All');

  const toggleTimelineEvent = (year: string) => {
    setExpandedYears((prev) => ({
      ...prev,
      [year]: !prev[year],
    }));
  };

  const filteredTimeline = React.useMemo(() => {
    if (timelineFilter === 'All') return HISTORICAL_TIMELINE_EVENTS;
    return HISTORICAL_TIMELINE_EVENTS.filter(
      (ev) => ev.verificationCategory === timelineFilter
    );
  }, [timelineFilter]);

  const mapVisualTheme = (visualId: string) => {
    if (visualId.includes('sandstone')) return 'sandstone-facade';
    if (visualId.includes('interior')) return 'marble-interior';
    if (visualId.includes('wave-city')) return 'wave-city-masterplan';
    if (visualId.includes('kirtan')) return 'kirtan-ararti';
    return 'historical-archive';
  };

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="ARCHIVAL CHRONICLE & TEN-CHAPTER HISTORICAL NARRATIVE"
        title="The Historical Journey of ISKCON Ghaziabad"
        subtitle="A comprehensive historical monograph tracing the roots of Krishna devotion in Northern India, the rise of Gaudiya Vaishnavism, Srila Prabhupada’s 1966 international mission, the Old Delhi connection, the Arora family land contribution, the three-year Raj Nagar construction, and the historic 2007 inauguration on Nityananda Trayodashi."
        metadataItems={[
          '10 Historical Chapters',
          'Interactive Expandable Timeline (1966–2026)',
          'Source-Verified Institutional Record',
        ]}
      />

      {/* Sticky Chapter Jump Navigation Bar */}
      <div className="sticky top-16 z-30 bg-[#F6EFE2] border-b border-[#C6A15B]/45 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 overflow-x-auto text-xs font-nav">
          <span className="font-semibold text-[#641E24] whitespace-nowrap shrink-0 mr-2">
            Jump to Section:
          </span>
          {HISTORICAL_CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="px-2.5 py-1 bg-[#FFF9EF] border border-[#C6A15B]/40 rounded-sm text-[#38271F] hover:bg-[#641E24] hover:text-[#FFF9EF] transition-colors whitespace-nowrap shrink-0"
            >
              {ch.chapterNumber}
            </a>
          ))}
          <a
            href="#interactive-timeline"
            className="px-3 py-1 bg-[#641E24] text-[#FFF9EF] rounded-sm font-medium whitespace-nowrap shrink-0"
          >
            Interactive Timeline (1966–2026)
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* Epistemic Methodology Notice */}
        <section className="bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C6A15B]/30 pb-4">
            <div>
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Curatorial Methodology &amp; Epistemic Standards
              </div>
              <h2 className="font-heading text-xl font-bold text-[#641E24] mt-0.5">
                Distinguishing Documented Fact, Institutional Account, and Project Projections
              </h2>
            </div>
            <div className="text-xs font-nav text-[#38271F]/75">
              10 Chapters · Verified Primary Sources
            </div>
          </div>
          <p className="mt-4 text-sm font-body text-[#38271F] leading-relaxed">
            In keeping with rigorous historical scholarship, each chapter and timeline entry below explicitly indicates its evidentiary category: (1) <strong>Classical &amp; Scriptural Tradition</strong>, (2) <strong>Documented Historical Record</strong> (such as the 1966 incorporation of ISKCON and the 2007 Raj Nagar inauguration), (3) <strong>Institutional Historical Account</strong> (such as the reported land contribution by the Arora family from London, the reported three-year construction period, and the reported participation of approximately 8,000 attendees at the 2007 inauguration), and (4) <strong>Separate Project Record</strong> (distinguishing the Wave City development from the established Raj Nagar sanctuary).
          </p>
        </section>

        {/* 10 HISTORICAL CHAPTERS */}
        <div className="space-y-16">
          {HISTORICAL_CHAPTERS.map((chapter, index) => (
            <article
              key={chapter.id}
              id={chapter.id}
              className="scroll-mt-32 border-b border-[#C6A15B]/40 pb-14 last:border-b-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Main Chapter Prose (8 cols) */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-nav text-[#A85C42]">
                    <span className="font-semibold uppercase tracking-widest text-[#641E24]">
                      {chapter.chapterNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.periodLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#38271F]/75">{chapter.epistemicStatus}</span>
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
                    {chapter.title}
                  </h2>
                  <p className="font-editorial italic text-base text-[#38271F]/85">
                    {chapter.subtitle}
                  </p>

                  <div className="space-y-4 pt-2">
                    {chapter.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className={`font-body text-base text-[#38271F] leading-relaxed ${
                          pIdx === 0 && index === 0 ? 'drop-cap' : ''
                        }`}
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-[#F6EFE2] border border-[#C6A15B]/50 rounded-sm">
                    <div className="text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24]">
                      Historical Synthesis
                    </div>
                    <p className="text-sm font-body text-[#38271F] mt-1">
                      {chapter.keyTakeaway}
                    </p>
                  </div>
                </div>

                {/* Archival Plate & Margin Notes (4 cols) */}
                <div className="lg:col-span-4 space-y-4">
                  <HeritageVisual
                    theme={mapVisualTheme(chapter.visualId)}
                    imageSrc={chapter.imageSrc}
                    plateNumber={`ARCHIVE ${chapter.chapterNumber.toUpperCase()}`}
                    title={chapter.title}
                    caption={chapter.visualCaption}
                    provenanceNote="Verified ISKCON Historical & Temple Archive"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* INTERACTIVE EXPANDABLE HISTORICAL TIMELINE */}
        <section id="interactive-timeline" className="scroll-mt-28 pt-8 border-t-2 border-[#C6A15B]">
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                  Chronological Apparatus (1966 – 2026)
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
                  Interactive Historical Timeline
                </h2>
                <p className="text-sm font-body text-[#38271F]/85 mt-1 max-w-2xl">
                  Click any milestone below to expand its archival commentary and source documentation. Use the filter controls to inspect documented dates, approximate periods, or reported project milestones.
                </p>
              </div>

              {/* Interactive Filter Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 bg-[#F6EFE2] p-1.5 border border-[#C6A15B]/45 rounded-sm">
                {(
                  [
                    'All',
                    'Documented Historical Date',
                    'Approximate Historical Period',
                    'Institutional Account (Reported)',
                    'Present Historical Perspective',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setTimelineFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-nav font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      timelineFilter === cat
                        ? 'bg-[#641E24] text-[#FFF9EF]'
                        : 'text-[#38271F] hover:bg-[#FFF9EF]'
                    }`}
                  >
                    {cat === 'All' ? 'All Milestones (8)' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Expand/Collapse All Controls */}
            <div className="flex items-center gap-4 text-xs font-nav">
              <button
                type="button"
                onClick={() => {
                  const allOpen: Record<string, boolean> = {};
                  HISTORICAL_TIMELINE_EVENTS.forEach((e) => {
                    allOpen[e.year] = true;
                  });
                  setExpandedYears(allOpen);
                }}
                className="text-[#641E24] hover:underline font-medium cursor-pointer"
              >
                Expand All Entries
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setExpandedYears({})}
                className="text-[#38271F]/75 hover:underline cursor-pointer"
              >
                Collapse All Entries
              </button>
            </div>

            {/* Vertical Timeline Rail */}
            <div className="relative pl-6 sm:pl-10 border-l-2 border-[#C6A15B] space-y-6">
              {filteredTimeline.map((item: TimelineEventItem) => {
                const isOpen = !!expandedYears[item.year];
                return (
                  <div
                    key={item.year}
                    className="relative bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm shadow-xs overflow-hidden"
                  >
                    {/* Timeline Node Marker */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[31px] sm:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#641E24] border-2 border-[#C6A15B]"
                    />

                    <button
                      type="button"
                      onClick={() => toggleTimelineEvent(item.year)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[#F6EFE2]/60 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-nav">
                          <span className="font-heading text-lg sm:text-xl font-bold text-[#641E24] tabular-nums">
                            {item.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#A85C42] font-medium">
                            {item.verificationCategory}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#38271F]/70">{item.location}</span>
                        </div>
                        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#38271F]">
                          {item.title}
                        </h3>
                        <p className="text-sm font-body text-[#38271F]/85">
                          {item.summary}
                        </p>
                      </div>

                      <div className="shrink-0 mt-1 p-1.5 text-[#641E24] border border-[#C6A15B]/40 rounded-sm">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[#C6A15B]/30 bg-[#F6EFE2]/45 space-y-3">
                        {item.expandedNarrative.map((para, i) => (
                          <p
                            key={i}
                            className="text-sm font-body text-[#38271F] leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                        <div className="pt-2 text-xs font-nav text-[#641E24]">
                          <strong>Archival Source Note:</strong> {item.sourceNote}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <SourcesCitationBlock
          additionalNote="All dates and institutional claims on this page distinguish verified historical events (1966 ISKCON incorporation, 2007 Raj Nagar temple inauguration) from approximate congregational development periods and separate Wave City project milestones."
        />
      </div>
    </div>
  );
};
