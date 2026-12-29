import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, AlertCircle } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { DAILY_WORSHIP_SCHEDULE, VISITING_HOURS_SUMMARY, WorshipProgramme } from '../data/worshipSchedule';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const DailyWorship: React.FC = () => {
  const [periodFilter, setPeriodFilter] = useState<'All' | WorshipProgramme['period']>('All');

  const filteredSchedule = React.useMemo(() => {
    if (periodFilter === 'All') return DAILY_WORSHIP_SCHEDULE;
    return DAILY_WORSHIP_SCHEDULE.filter((item) => item.period === periodFilter);
  }, [periodFilter]);

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="ASHTA-KALIYA LITURGICAL SCHEDULE & PANCHA-RATRIKA VIDHI"
        title="The Daily Rhythm of Divine Worship"
        subtitle="An in-depth liturgical guide to the published daily worship timetable at ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar—spanning six daily aarti ceremonies and two scriptural discourses from 4:30 AM to 8:30 PM."
        metadataItems={[
          'Morning Open: 4:30 AM – 1:00 PM',
          'Afternoon Rest: 1:00 PM – 4:30 PM',
          'Evening Open: 4:30 PM – 8:30 PM',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* FESTIVAL & SPECIAL OCCASION NOTICE BANNER */}
        <section className="bg-[#F6EFE2] border-2 border-[#C6A15B] p-6 rounded-sm flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-[#641E24] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-heading text-base font-bold text-[#641E24]">
              Liturgical Advisory Regarding Festival &amp; Special Occasion Timings
            </h2>
            <p className="text-xs sm:text-sm font-body text-[#38271F] leading-relaxed">
              {VISITING_HOURS_SUMMARY.festivalNotice}
            </p>
          </div>
        </section>

        {/* OFFICIAL PUBLISHED TIMETABLE */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Official Sanctuary Schedule · Raj Nagar Temple
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
                Published Daily Aarti &amp; Discourse Timetable
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-[#F6EFE2] p-1.5 border border-[#C6A15B]/45 rounded-sm">
              {(['All', 'Morning', 'Midday', 'Afternoon', 'Evening'] as const).map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setPeriodFilter(period)}
                  className={`px-3 py-1.5 text-xs font-nav font-medium rounded-sm transition-colors cursor-pointer ${
                    periodFilter === period
                      ? 'bg-[#641E24] text-[#FFF9EF]'
                      : 'text-[#38271F] hover:bg-[#FFF9EF]'
                  }`}
                >
                  {period === 'All' ? 'All 8 Programmes' : period}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FFF9EF] border-2 border-[#C6A15B] rounded-sm overflow-hidden shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#641E24] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                  <th className="py-3.5 px-5">Programme</th>
                  <th className="py-3.5 px-5 hidden md:table-cell">Sanskrit Title</th>
                  <th className="py-3.5 px-5 hidden sm:table-cell">Liturgical Category</th>
                  <th className="py-3.5 px-5 text-right">Published Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/35 text-sm font-body">
                {filteredSchedule.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F6EFE2]/70 transition-colors">
                    <td className="py-4 px-5">
                      <a
                        href={`#${item.id}`}
                        className="font-heading text-base font-bold text-[#641E24] hover:underline"
                      >
                        {item.name}
                      </a>
                      <p className="text-xs text-[#38271F]/80 mt-0.5">{item.shortSummary}</p>
                    </td>
                    <td className="py-4 px-5 font-sanskrit text-xs text-[#38271F] hidden md:table-cell">
                      {item.sanskritTerm}
                    </td>
                    <td className="py-4 px-5 text-xs font-nav text-[#A85C42] hidden sm:table-cell">
                      {item.category} · {item.period}
                    </td>
                    <td className="py-4 px-5 text-right font-heading text-base font-bold text-[#641E24] tabular-nums whitespace-nowrap">
                      {item.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* THEOLOGICAL EXPLANATION OF DARSHAN, DEITY WORSHIP & PRASADAM */}
        <section className="border-t border-[#C6A15B]/45 pt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#A85C42] font-semibold">
              Sacred Beholding
            </div>
            <h3 className="font-heading text-xl font-bold text-[#641E24]">
              The Meaning of Darshan
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              Derived from the Sanskrit root <em>dṛś</em> (&ldquo;to see&rdquo;), <em>darshan</em> in Vaishnava theology is a reciprocal spiritual encounter. When a pilgrim stands before the altar of Sri Sri Radha Madan Mohan with folded palms, the devotee does not merely view a sculpture; rather, the devotee presents themselves before the compassionate gaze of the Lord, receiving inner peace and spiritual purification.
            </p>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#A85C42] font-semibold">
              Pancharatrika Vidhi
            </div>
            <h3 className="font-heading text-xl font-bold text-[#641E24]">
              The Science of Deity Worship (Archana)
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              During each aarti ceremony, the officiating <em>pujari</em> offers articles representing the five subtle and gross elements of creation back to their Divine Source: incense (earth/fragrance), a blazing camphor or ghee lamp (fire/form), water in a conch shell (water/taste), a clean cloth and flowers (air/touch), and yak-tail whisk (<em>chamara</em>) and peacock fan (ether/reverence), accompanied by the ringing of a bell and congregational kirtan.
            </p>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-3">
            <div className="text-xs font-nav uppercase tracking-wider text-[#A85C42] font-semibold">
              Sanctified Grace
            </div>
            <h3 className="font-heading text-xl font-bold text-[#641E24]">
              Bhoga Offering &amp; Prasadam
            </h3>
            <p className="text-sm font-body text-[#38271F] leading-relaxed">
              Six times daily, pure vegetarian food (<em>bhoga</em>) prepared in the temple kitchen without onion, garlic, or caffeine is offered to the Deities on silver and brass plates with tulasi leaves. Once offered to Sri Sri Radha Madan Mohan, the food is spiritually transformed into <em>prasadam</em> (&ldquo;the mercy of the Lord&rdquo;) and distributed to visitors.
            </p>
          </div>
        </section>

        {/* VERIFIED ISKCON LITURGICAL VISUAL SHOWCASE */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <HeritageVisual
            theme="radha-madan-mohan"
            imageSrc="/assets/iskcon/gzb-deities-main.webp"
            plateNumber="LITURGY PLATE I · DARSHAN AARTI"
            title="Morning Shringar Darshan of Sri Sri Radha Madan Mohan"
            caption="Official darshan of the presiding Deities of ISKCON Ghaziabad during the morning liturgy."
            provenanceNote="Official ISKCON Ghaziabad Deity Archive"
          />
          <HeritageVisual
            theme="kirtan-ararti"
            imageSrc="/assets/iskcon/gzb-prabhupada-pbt17.webp"
            plateNumber="LITURGY PLATE II · JAPA & SATSANG"
            title="Morning Japa Meditation & Congregational Devotion"
            caption="ISKCON Ghaziabad brahmacharis and devotees chanting on tulasi japa beads in the temple hall."
            provenanceNote="Official ISKCON Ghaziabad Archive"
          />
          <HeritageVisual
            theme="kirtan-ararti"
            imageSrc="/assets/iskcon/gzb-kirtan-instruments.webp"
            plateNumber="LITURGY PLATE III · SANKIRTANA"
            title="Mridanga Drums, Kartal Cymbals & Vedic Texts"
            caption="Traditional Vaishnava musical instruments accompanying all six daily aartis."
            provenanceNote="Official ISKCON Ghaziabad Archive"
          />
        </section>

        {/* DETAILED DESCRIPTIONS OF ALL 8 DAILY PROGRAMMES */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-8">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Complete Liturgical Commentary
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              Detailed Study of the Eight Daily Services
            </h2>
          </div>

          <div className="space-y-8">
            {DAILY_WORSHIP_SCHEDULE.map((prog, index) => (
              <article
                key={prog.id}
                id={prog.id}
                className="scroll-mt-24 bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#C6A15B]/35 pb-4">
                  <div>
                    <div className="text-xs font-nav text-[#A85C42] uppercase tracking-wider">
                      Service 0{index + 1} · {prog.period} ({prog.durationApprox})
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#641E24] mt-0.5">
                      {prog.name}{' '}
                      <span className="font-sanskrit text-base font-normal text-[#38271F]/80">
                        — {prog.sanskritTerm}
                      </span>
                    </h3>
                  </div>
                  <div className="font-heading text-xl font-bold text-[#641E24] bg-[#F6EFE2] px-4 py-2 border border-[#C6A15B]/50 rounded-sm tabular-nums self-start">
                    {prog.time}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                  <div className="lg:col-span-7 space-y-3">
                    <h4 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Ceremonial Procedure &amp; Description
                    </h4>
                    <p className="text-sm sm:text-base font-body text-[#38271F] leading-relaxed">
                      {prog.detailedDescription}
                    </p>
                  </div>
                  <div className="lg:col-span-5 bg-[#F6EFE2] p-5 rounded-sm border border-[#C6A15B]/40 space-y-3">
                    <div>
                      <h4 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                        Theological &amp; Sadhana Significance
                      </h4>
                      <p className="text-xs sm:text-sm font-body text-[#38271F] leading-relaxed mt-1">
                        {prog.liturgicalSignificance}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#C6A15B]/30">
                      <h4 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#A85C42]">
                        Pilgrim Guidance
                      </h4>
                      <p className="text-xs font-body text-[#38271F]/85 mt-0.5">
                        {prog.visitorGuidance}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
