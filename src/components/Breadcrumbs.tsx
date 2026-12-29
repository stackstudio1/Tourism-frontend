import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../data/navigationData';

export const Breadcrumbs: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname === '/') return null;

  const currentItem = NAVIGATION_ITEMS.find((item) => item.path === pathname);

  return (
    <div className="bg-[#F6EFE2] border-b border-[#C6A15B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs font-nav text-[#38271F]/80">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2">
          <Link
            to="/"
            className="hover:text-[#641E24] transition-colors underline-offset-4 hover:underline"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-[#C6A15B]">/</span>
          {currentItem ? (
            <>
              <span className="text-[#38271F]/65">{currentItem.category}</span>
              <span aria-hidden="true" className="text-[#C6A15B]">/</span>
              <span className="font-medium text-[#641E24]" aria-current="page">
                {currentItem.label}
              </span>
            </>
          ) : (
            <span className="font-medium text-[#641E24]" aria-current="page">
              Archive Page
            </span>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2 text-[#38271F]/70">
          <span>Raj Nagar Sanctuary Hours: 4:30 AM – 1:00 PM &amp; 4:30 PM – 8:30 PM</span>
          <span aria-hidden="true">·</span>
          <Link to="/daily-worship" className="text-[#641E24] hover:underline font-medium">
            Daily Aarti Timetable
          </Link>
        </div>
      </div>
    </div>
  );
};
