import React, { useState } from 'react';
import {
  buildHeritageSvgDataUri,
  GalleryItem,
  getThemeDefaultImage,
} from '../data/galleryData';
import { assetUrl } from '../utils/assetUrl';

interface HeritageVisualProps {
  theme: GalleryItem['visualTheme'];
  title: string;
  plateNumber?: string;
  caption?: string;
  provenanceNote?: string;
  imageSrc?: string;
  className?: string;
  archFrame?: boolean;
  showOverlayBadge?: boolean;
  onClick?: () => void;
}

export const HeritageVisual: React.FC<HeritageVisualProps> = ({
  theme,
  title,
  plateNumber = 'ARCHIVAL PLATE',
  caption,
  provenanceNote = 'Verified ISKCON Temple & Archival Photograph',
  imageSrc,
  className = '',
  archFrame = false,
  showOverlayBadge = true,
  onClick,
}) => {
  const [imgError, setImgError] = useState(false);

  const fallbackSvgUri = React.useMemo(
    () => buildHeritageSvgDataUri(theme, title, plateNumber),
    [theme, title, plateNumber]
  );

  const primarySrc = assetUrl(imageSrc || getThemeDefaultImage(theme));
  const resolvedSrc = imgError ? fallbackSvgUri : primarySrc;

  return (
    <figure className={`group relative flex flex-col ${className}`}>
      <div
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        className={`relative overflow-hidden border-2 border-[#C6A15B]/65 bg-[#2A1813] shadow-sm ${
          archFrame ? 'mehrob-arch' : 'rounded-sm'
        } ${
          onClick
            ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641E24]'
            : ''
        }`}
      >
        <img
          src={resolvedSrc}
          alt={`${title} – ${provenanceNote}`}
          width={800}
          height={560}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {showOverlayBadge && (
          <div className="absolute top-2.5 left-2.5 bg-[#180D0B]/85 text-[#DFC38A] px-2.5 py-0.5 text-[10px] font-nav uppercase tracking-widest border border-[#C6A15B]/50 rounded-sm">
            {plateNumber}
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-body italic text-[#38271F]/85 leading-relaxed">
          <span className="font-nav not-italic font-semibold uppercase tracking-wider text-[#641E24]">
            {plateNumber}
          </span>
          <span aria-hidden="true"> · </span>
          <span>{caption}</span>
          <span aria-hidden="true"> · </span>
          <span className="not-italic text-[#38271F]/70">[{provenanceNote}]</span>
        </figcaption>
      )}
    </figure>
  );
};
