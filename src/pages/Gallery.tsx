import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  buildHeritageSvgDataUri,
} from '../data/galleryData';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';
import { assetUrl } from '../utils/assetUrl';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All Categories');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = React.useMemo(() => {
    if (selectedCategory === 'All Categories') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="CURATED VISUAL ARCHIVE & ARCHITECTURAL PLATES"
        title="Explore the Visual Heritage of ISKCON Ghaziabad"
        subtitle="A categorized visual gallery spanning 12 thematic collections—from Pink Jaipur sandstone exterior studies and Italian marble interior plates to presiding Deity iconography, Vaishnava festivals, community service, and the Wave City expansion."
        metadataItems={[
          '12 Curated Categories',
          'Full-Screen Interactive Lightbox',
          'Transparent Provenance Labeling',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* CURATORIAL PROVENANCE & VISUAL INTEGRITY NOTICE */}
        <section className="bg-[#F6EFE2] border border-[#C6A15B]/60 p-5 sm:p-6 rounded-sm text-xs sm:text-sm font-body text-[#38271F] space-y-1.5">
          <div className="font-nav font-semibold uppercase tracking-wider text-[#641E24]">
            Curatorial Standard on Verified ISKCON Temple Photographs &amp; Provenance Labeling
          </div>
          <p>
            Every photograph and architectural rendering in this 12-category archive pertains strictly to ISKCON temples, Deities, festivals, and historical archives. Each plate is explicitly captioned with its exact institutional provenance—distinguishing documentary photographs of ISKCON Sri Sri Radha Madan Mohan Mandir (Sector 11, Raj Nagar, Ghaziabad) and the separate ISKCON Wave City project from sister ISKCON temples (such as ISKCON New Delhi, ISKCON Vrindavan, and ISKCON Mayapur).
          </p>
        </section>

        {/* 12-CATEGORY INTERACTIVE FILTER BAR */}
        <section aria-label="Gallery Category Filter" className="space-y-4">
          <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
            Filter by Archival Collection ({filteredItems.length} Plates Displayed)
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-nav font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-[#641E24] text-[#FFF9EF] border-[#C6A15B]'
                    : 'bg-[#FFF9EF] text-[#38271F] border-[#C6A15B]/45 hover:bg-[#F6EFE2]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* RESPONSIVE GALLERY GRID */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => {
            const fallbackUri = buildHeritageSvgDataUri(
              item.visualTheme,
              item.title,
              item.plateNumber
            );
            return (
              <article
                key={item.id}
                className="bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm overflow-hidden flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setLightboxIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    className="relative overflow-hidden bg-[#2A1813] cursor-pointer"
                  >
                    <img
                      src={assetUrl(item.imageSrc)}
                      alt={`${item.title} – ${item.provenanceLabel}`}
                      width={800}
                      height={560}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = fallbackUri;
                      }}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute top-3 left-3 bg-[#180D0B]/85 text-[#DFC38A] px-2.5 py-0.5 text-[10px] font-nav uppercase tracking-widest border border-[#C6A15B]/50 rounded-sm">
                      {item.plateNumber}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-[#180D0B]/85 text-[#FFF9EF] px-2.5 py-1 text-[11px] font-nav flex items-center gap-1.5 border border-[#C6A15B]/50 rounded-sm">
                      <ZoomIn className="w-3.5 h-3.5 text-[#C6A15B]" />
                      <span>Inspect Photograph</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-nav text-[#A85C42]">
                      <span className="font-semibold text-[#641E24]">{item.plateNumber}</span>
                      <span>{item.category}</span>
                    </div>
                    <h2 className="font-heading text-lg font-bold text-[#38271F] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-body text-[#38271F]/85 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#C6A15B]/25 space-y-2">
                  <p className="text-[11px] font-body italic text-[#38271F]/70">
                    {item.provenanceLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-xs font-nav font-semibold text-[#641E24] hover:underline cursor-pointer"
                  >
                    Open Full-Screen Lightbox &rarr;
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <SourcesCitationBlock />
      </div>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox view: ${activeLightboxItem.title}`}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
        >
          <div className="bg-[#231410] text-[#FFF9EF] border-2 border-[#C6A15B] rounded-sm max-w-5xl w-full overflow-hidden shadow-2xl">
            {/* Lightbox Header */}
            <div className="bg-[#641E24] px-5 py-3.5 flex items-center justify-between border-b border-[#C6A15B]/45">
              <div className="text-xs font-nav text-[#DFC38A]">
                {activeLightboxItem.plateNumber} · {activeLightboxItem.category} ({lightboxIndex + 1} of{' '}
                {filteredItems.length})
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close Lightbox"
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-nav bg-[#471318] text-[#FFF9EF] border border-[#C6A15B]/50 rounded-sm hover:border-[#C6A15B] cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close (ESC)</span>
              </button>
            </div>

            {/* Lightbox Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 bg-[#140B09] flex items-center justify-center p-4 relative">
                <img
                  src={assetUrl(activeLightboxItem.imageSrc)}
                  alt={activeLightboxItem.title}
                  onError={(e) => {
                    e.currentTarget.src = buildHeritageSvgDataUri(
                      activeLightboxItem.visualTheme,
                      activeLightboxItem.title,
                      activeLightboxItem.plateNumber
                    );
                  }}
                  className="max-h-[65vh] w-auto object-contain border border-[#C6A15B]/40"
                />
              </div>

              <div className="lg:col-span-4 p-6 flex flex-col justify-between space-y-6 bg-[#2A1813]">
                <div className="space-y-4">
                  <div className="text-xs font-nav uppercase tracking-widest text-[#C6A15B]">
                    {activeLightboxItem.category}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#FFF9EF]">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-sm font-body text-[#E8D8BD] leading-relaxed">
                    {activeLightboxItem.caption}
                  </p>
                  <div className="pt-3 border-t border-[#C6A15B]/30 space-y-1.5">
                    <div className="text-xs font-nav font-semibold text-[#DFC38A]">
                      Historical Context:
                    </div>
                    <p className="text-xs font-body text-[#E8D8BD]/85 leading-relaxed">
                      {activeLightboxItem.historicalContext}
                    </p>
                  </div>
                  <div className="pt-2 text-[11px] font-body italic text-[#DFC38A]/80">
                    Provenance: {activeLightboxItem.provenanceLabel}
                  </div>
                </div>

                {/* Prev / Next Controls */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#C6A15B]/30">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-nav bg-[#471318] text-[#FFF9EF] border border-[#C6A15B]/50 rounded-sm hover:bg-[#641E24] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Plate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-nav bg-[#C6A15B] text-[#38271F] font-semibold rounded-sm hover:bg-[#DFC38A] cursor-pointer"
                  >
                    <span>Next Plate</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
