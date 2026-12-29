import React from 'react';
import { PRIMARY_SOURCES } from '../data/navigationData';

interface SourcesCitationBlockProps {
  additionalNote?: string;
}

export const SourcesCitationBlock: React.FC<SourcesCitationBlockProps> = ({
  additionalNote,
}) => {
  return (
    <section
      aria-label="Historical Sources and Verification Standards"
      className="mt-16 pt-10 border-t border-[#C6A15B]/50"
    >
      <div className="bg-[#F6EFE2] border border-[#C6A15B]/45 p-6 sm:p-8 rounded-sm">
        <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
          Archival Apparatus &amp; Source Hierarchy
        </div>
        <h2 className="font-heading text-xl font-bold text-[#38271F] mt-1">
          Primary Institutional &amp; Historical References
        </h2>
        <p className="mt-2 text-xs sm:text-sm font-body text-[#38271F]/85 leading-relaxed">
          In accordance with historical documentation standards, this page distinguishes verified institutional records, traditional scriptural theology, approximate historical periods, and ongoing project projections. Unverified statistics, architect names, or speculative completion dates are intentionally omitted where primary verification is unavailable.
        </p>
        {additionalNote && (
          <p className="mt-2 text-xs sm:text-sm font-body italic text-[#641E24]">
            {additionalNote}
          </p>
        )}

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRIMARY_SOURCES.map((src, idx) => (
            <div
              key={src.id}
              className="bg-[#FFF9EF] border border-[#C6A15B]/35 p-4 rounded-sm"
            >
              <dt className="text-xs font-nav font-semibold text-[#641E24]">
                [{idx + 1}] {src.title} ({src.type})
              </dt>
              <dd className="mt-1 text-xs font-body text-[#38271F]/85 leading-relaxed">
                {src.note}
              </dd>
              <dd className="mt-2 text-[11px] font-nav">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A85C42] hover:text-[#641E24] underline break-all"
                >
                  {src.url}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
