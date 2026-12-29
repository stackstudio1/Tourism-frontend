import React, { useState } from 'react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { FESTIVAL_ARCHIVE, FestivalRecord } from '../data/festivalData';
import { GalleryItem } from '../data/galleryData';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const Festivals: React.FC = () => {
  const [seasonFilter, setSeasonFilter] = useState<'All' | FestivalRecord['seasonCategory']>('All');

  const filteredFestivals = React.useMemo(() => {
    if (seasonFilter === 'All') return FESTIVAL_ARCHIVE;
    return FESTIVAL_ARCHIVE.filter((f) => f.seasonCategory === seasonFilter);
  }, [seasonFilter]);

  const mapFestivalTheme = (id: string): GalleryItem['visualTheme'] => {
    if (id.includes('janmashtami')) return 'janmashtami-abhisheka';
    if (id.includes('ratha')) return 'ratha-chariot';
    if (id.includes('gaura') || id.includes('nityananda')) return 'gaura-purnima-moon';
    if (id.includes('radha')) return 'radha-madan-mohan';
    return 'kirtan-ararti';
  };

  const mapFestivalImage = (id: string): string => {
    if (id.includes('janmashtami')) return '/assets/iskcon/gzb-festival-decoration.webp';
    if (id.includes('ratha')) return '/assets/iskcon/wiki-iskcon-ratha-yatra.jpg';
    if (id.includes('gaura')) return '/assets/iskcon/gzb-chaitanya-harinam.webp';
    if (id.includes('radha')) return '/assets/iskcon/gzb-cloud-banner-2.webp';
    if (id.includes('govardhan')) return '/assets/iskcon/gzb-goshala-cows.webp';
    if (id.includes('nityananda')) return '/assets/iskcon/wiki-iskcon-delhi-gaura-nitai.jpg';
    if (id.includes('ram-navami')) return '/assets/iskcon/wiki-iskcon-vrindavan.jpg';
    if (id.includes('gita')) return '/assets/iskcon/gzb-glimpse-4.webp';
    return '/assets/iskcon/gzb-deities-main.webp';
  };

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="VAISHNAVA LITURGICAL CALENDAR & SACRED OBSERVANCES"
        title="Celebrating the Eternal Traditions of Krishna Bhakti"
        subtitle="A comprehensive liturgical and historical archive of the major festivals celebrated at ISKCON Sri Sri Radha Madan Mohan Mandir, Ghaziabad—including Sri Krishna Janmashtami, Ratha Yatra, Gaura Purnima, Radhashtami, Govardhan Puja, and Nityananda Trayodashi."
        metadataItems={[
          'Gaurabda Lunar-Solar Calendar',
          '8 Major Festival Profiles',
          'Nityananda Trayodashi (2007 Temple Anniversary)',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* LITURGICAL CALENDAR & SEASON FILTER BAR */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Annual Liturgical Cycle · Utsava-Vidhi
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
                Vaishnava Festival Archive &amp; Seasonal Filter
              </h2>
              <p className="text-sm font-body text-[#38271F]/85 mt-1 max-w-2xl">
                Filter festivals by traditional Indian liturgical season or jump directly to any festival monograph below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-[#F6EFE2] p-1.5 border border-[#C6A15B]/45 rounded-sm">
              {(
                [
                  'All',
                  'Spring (Vasanta)',
                  'Summer / Monsoon (Grishma-Varsha)',
                  'Autumn (Sharad-Kartik)',
                  'Winter (Shishira)',
                ] as const
              ).map((season) => (
                <button
                  key={season}
                  type="button"
                  onClick={() => setSeasonFilter(season)}
                  className={`px-3 py-1.5 text-xs font-nav font-medium rounded-sm transition-colors cursor-pointer ${
                    seasonFilter === season
                      ? 'bg-[#641E24] text-[#FFF9EF]'
                      : 'text-[#38271F] hover:bg-[#FFF9EF]'
                  }`}
                >
                  {season === 'All' ? 'All Festivals (8)' : season}
                </button>
              ))}
            </div>
          </div>

          {/* Liturgical Tithi Calendar Overview Table */}
          <div className="bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#38271F] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                  <th className="py-3 px-4">Festival Name</th>
                  <th className="py-3 px-4 hidden md:table-cell">Vedic Lunar Tithi</th>
                  <th className="py-3 px-4">Solar Month (Approx.)</th>
                  <th className="py-3 px-4 hidden sm:table-cell">Presiding Deities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/30 text-xs sm:text-sm font-body">
                {FESTIVAL_ARCHIVE.map((fest) => (
                  <tr key={fest.id} className="hover:bg-[#F6EFE2]/60">
                    <td className="py-3 px-4 font-heading font-bold text-[#641E24]">
                      <a href={`#${fest.id}`} className="hover:underline">
                        {fest.name}
                      </a>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell text-[#38271F]/85">
                      {fest.lunarTiming}
                    </td>
                    <td className="py-3 px-4 font-nav text-xs text-[#A85C42] font-medium">
                      {fest.solarApproximateMonth}
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell text-[#38271F]/85">
                      {fest.associatedDeities}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* DETAILED FESTIVAL MONOGRAPHS */}
        <section className="space-y-16">
          {filteredFestivals.map((fest, idx) => (
            <article
              key={fest.id}
              id={fest.id}
              className="scroll-mt-24 bg-[#FFF9EF] border-2 border-[#C6A15B]/70 rounded-sm p-6 sm:p-10 space-y-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#C6A15B]/40 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-nav text-[#A85C42]">
                    <span className="font-semibold uppercase tracking-widest text-[#641E24]">
                      Festival Archive 0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{fest.seasonCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fest.solarApproximateMonth}</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
                    {fest.name}
                  </h2>
                  <p className="font-sanskrit text-sm sm:text-base text-[#38271F]/80 mt-0.5">
                    {fest.sanskritName}
                  </p>
                </div>

                <div className="bg-[#F6EFE2] border border-[#C6A15B]/50 px-4 py-2.5 rounded-sm text-xs font-body text-[#38271F] max-w-xs">
                  <strong className="font-nav text-[#641E24] block">Associated Deities:</strong>
                  {fest.associatedDeities}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-7 space-y-5 font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#641E24]">
                      1. Historical Origin &amp; Scriptural Background
                    </h3>
                    <p className="mt-1">{fest.historicalOrigin}</p>
                    <p className="mt-2">{fest.scripturalBackground}</p>
                  </div>

                  <div>
                    <h3 className="font-heading text-base font-bold text-[#641E24]">
                      2. Religious &amp; Theological Significance
                    </h3>
                    <p className="mt-1">{fest.religiousSignificance}</p>
                  </div>

                  <div>
                    <h3 className="font-heading text-base font-bold text-[#641E24]">
                      3. Traditional Celebrations &amp; Observance at ISKCON Ghaziabad
                    </h3>
                    <p className="mt-1">{fest.traditionalCelebrations}</p>
                    <p className="mt-2">{fest.iskconGhaziabadObservance}</p>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <HeritageVisual
                    theme={mapFestivalTheme(fest.id)}
                    imageSrc={mapFestivalImage(fest.id)}
                    plateNumber={`FESTIVAL PLATE 0${idx + 1}`}
                    title={fest.name}
                    caption={fest.visualCaption}
                    provenanceNote="Verified ISKCON Festival & Temple Archive"
                  />

                  <div className="bg-[#F6EFE2] border border-[#C6A15B]/50 p-5 rounded-sm space-y-3">
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#641E24]">
                      Main Liturgical Rituals
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm font-body text-[#38271F]">
                      {fest.mainRituals.map((ritual, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="font-nav font-bold text-[#641E24] shrink-0">
                            &bull;
                          </span>
                          <span>{ritual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        <SourcesCitationBlock
          additionalNote="Because Vaishnava festival dates depend upon local sunrise tithi calculations (Gaurabda Panchanga) for Ghaziabad coordinates, unverified future Gregorian dates are not published as fixed schedules."
        />
      </div>
    </div>
  );
};
