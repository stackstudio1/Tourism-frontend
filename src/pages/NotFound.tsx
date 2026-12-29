import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { NAVIGATION_ITEMS } from '../data/navigationData';

export const NotFound: React.FC = () => {
  return (
    <div className="manuscript-bg min-h-[70vh] py-16 px-4 sm:px-6 lg:px-8">
      <PageSEO
        title="Page Not Found (404) – ISKCON Ghaziabad Heritage Archive"
        description="The requested archive page could not be found. Browse all 14 official heritage pages of ISKCON Sri Sri Radha Madan Mohan Mandir, Ghaziabad."
      />

      <div className="max-w-4xl mx-auto bg-[#FFF9EF] border-2 border-[#C6A15B] p-8 sm:p-12 rounded-sm text-center space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#641E24] text-[#DFC38A]">
          <Compass className="w-6 h-6" />
        </div>
        <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
          Archive Reference 404 · Page Not Found
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#641E24]">
          The Requested Archival Path Was Not Found
        </h1>
        <p className="text-base font-body text-[#38271F]/85 max-w-xl mx-auto leading-relaxed">
          Please select any of the fourteen dedicated pages of the ISKCON Sri Sri Radha Madan Mohan Mandir digital heritage portal below:
        </p>

        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left">
          {NAVIGATION_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="p-3 bg-[#F6EFE2] border border-[#C6A15B]/50 rounded-sm hover:border-[#641E24] transition-colors"
            >
              <div className="font-heading text-sm font-bold text-[#641E24]">
                {item.label}
              </div>
              <div className="text-[11px] font-nav text-[#38271F]/70 mt-0.5">
                Route: {item.path}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
