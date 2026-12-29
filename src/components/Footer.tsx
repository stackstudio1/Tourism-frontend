import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MapPin, Phone, Clock, Globe } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/navigationData';
import { assetUrl } from '../utils/assetUrl';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#38271F] text-[#E8D8BD] border-t-2 border-[#C6A15B]">
      {/* Ornamental Gold Top Accent Strip */}
      <div className="bg-[#641E24] border-b border-[#C6A15B]/35 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sanskrit text-sm sm:text-base text-[#DFC38A] tracking-wide text-center sm:text-left">
            हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे · हरे राम हरे राम राम राम हरे हरे
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-nav font-medium bg-[#471318] text-[#FFF9EF] border border-[#C6A15B]/50 rounded-sm hover:border-[#C6A15B] transition-colors cursor-pointer shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C6A15B]" />
          </button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Institutional Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#C6A15B]">
              International Society for Krishna Consciousness
            </div>
            <h2 className="font-heading text-xl font-bold text-[#FFF9EF] leading-snug">
              ISKCON Sri Sri Radha Madan Mohan Mandir, Ghaziabad
            </h2>
            <p className="text-xs font-nav text-[#DFC38A]">
              Founder-Acharya: His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada
            </p>
            <p className="text-sm font-body text-[#E8D8BD]/85 leading-relaxed">
              Inaugurated in 2007 in Sector 11, Raj Nagar, ISKCON Ghaziabad stands as a center of Gaudiya Vaishnava heritage, traditional Pink Jaipur sandstone architecture, daily Pancharatrika deity worship, Vedic education, and compassionate community service.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/visit"
                className="px-4 py-2 text-xs font-nav font-semibold bg-[#C6A15B] text-[#38271F] rounded-sm hover:bg-[#DFC38A] transition-colors"
              >
                Plan Your Visit
              </Link>
              <Link
                to="/daily-worship"
                className="px-4 py-2 text-xs font-nav font-medium border border-[#C6A15B]/60 text-[#FFF9EF] rounded-sm hover:bg-[#641E24] transition-colors"
              >
                Daily Aarti Timings
              </Link>
            </div>
          </div>

          {/* Column 2: Heritage & Sacred Tradition Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B] border-b border-[#C6A15B]/30 pb-2">
              Heritage &amp; Sacred Tradition
            </h3>
            <ul className="space-y-2 text-xs font-nav">
              {NAVIGATION_ITEMS.slice(0, 7).map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-[#E8D8BD]/90 hover:text-[#FFF9EF] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Liturgy, Outreach & Visitor Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B] border-b border-[#C6A15B]/30 pb-2">
              Worship &amp; Outreach
            </h3>
            <ul className="space-y-2 text-xs font-nav">
              {NAVIGATION_ITEMS.slice(7).map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-[#E8D8BD]/90 hover:text-[#FFF9EF] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Temple Address & Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C6A15B] border-b border-[#C6A15B]/30 pb-2">
              Verified Sanctuary Details
            </h3>
            <div className="space-y-3 text-xs font-body text-[#E8D8BD]/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-nav text-[#FFF9EF] block">Raj Nagar Temple Address:</strong>
                  R-11/35, Sector 11, Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-nav text-[#FFF9EF] block">Published Visiting Hours:</strong>
                  Morning: 4:30 AM – 1:00 PM
                  <br />
                  Evening: 4:30 PM – 8:30 PM
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-nav text-[#FFF9EF] block">Published Contact Number:</strong>
                  <a href="tel:+919217640062" className="hover:text-[#C6A15B] underline">
                    +91 92176 40062
                  </a>{' '}
                  <span className="text-[11px] text-[#E8D8BD]/70">(Subject to current verification)</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-nav text-[#FFF9EF] block">Official Institutional Website:</strong>
                  <a
                    href="https://iskconghaziabad.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DFC38A] hover:underline"
                  >
                    https://iskconghaziabad.com/
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Sitemap & Legal Bar */}
        <div className="mt-12 pt-6 border-t border-[#C6A15B]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-nav text-[#E8D8BD]/75">
          <div>
            &copy; {new Date().getFullYear()} ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad. Historical &amp; Cultural Heritage Portal.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#FFF9EF] underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#FFF9EF] underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Historical Standards
            </button>
            <span aria-hidden="true">·</span>
            <a
              href={assetUrl('/sitemap.xml')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFF9EF] underline underline-offset-4"
            >
              XML Sitemap
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Policy & Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="bg-[#FFF9EF] text-[#38271F] border-2 border-[#C6A15B] rounded-sm max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#C6A15B]/40 pb-3">
              <h3 className="font-heading text-lg font-bold text-[#641E24]">
                {legalModal === 'privacy'
                  ? 'Privacy Policy & Visitor Correspondence Protection'
                  : 'Terms of Use & Historical Documentation Standards'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-3 py-1 text-xs font-nav bg-[#641E24] text-[#FFF9EF] rounded-sm cursor-pointer"
              >
                Close
              </button>
            </div>
            {legalModal === 'privacy' ? (
              <div className="space-y-3 text-sm font-body leading-relaxed">
                <p>
                  Enquiries submitted through the Contact Us desk register are used strictly for responding to visitor, festival, educational, or volunteering questions directed to ISKCON Ghaziabad.
                </p>
                <p>
                  Personal contact details (full name, email address, and optional telephone number) are never sold, rented, or disclosed to commercial third parties. Automated spam submissions are filtered via server-side validation.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm font-body leading-relaxed">
                <p>
                  This website serves as an educational, architectural, and historical heritage archive dedicated to ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad.
                </p>
                <p>
                  All historical narratives distinguish documented institutional dates (such as the 2007 Raj Nagar inauguration) from approximate periods and ongoing separate project projections (such as the Wave City development). Illustrative architectural and iconographic plates are explicitly labeled for curatorial transparency.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
