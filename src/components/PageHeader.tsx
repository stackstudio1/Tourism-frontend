import React from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  sanskritEpigraph?: string;
  epigraphTranslation?: string;
  metadataItems?: string[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  subtitle,
  sanskritEpigraph,
  epigraphTranslation,
  metadataItems,
}) => {
  return (
    <section className="relative bg-[#641E24] text-[#FFF9EF] border-b-2 border-[#C6A15B] overflow-hidden">
      {/* Subtle architectural geometric pattern overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, #C6A15B 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-nav uppercase tracking-[0.2em] text-[#DFC38A] mb-3">
            {kicker}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9EF] leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg font-body text-[#E8D8BD] leading-relaxed">
            {subtitle}
          </p>

          {sanskritEpigraph && (
            <div className="mt-6 pt-5 border-t border-[#C6A15B]/35">
              <p className="font-sanskrit text-base sm:text-lg text-[#DFC38A]">
                {sanskritEpigraph}
              </p>
              {epigraphTranslation && (
                <p className="mt-1 text-xs font-body italic text-[#E8D8BD]/85">
                  {epigraphTranslation}
                </p>
              )}
            </div>
          )}

          {metadataItems && metadataItems.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-nav text-[#DFC38A]">
              {metadataItems.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
