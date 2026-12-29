import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/navigationData';
import { assetUrl } from '../utils/assetUrl';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#641E24] text-[#FFF9EF] border-b border-[#C6A15B]/45 shadow-sm">
        {/* Primary Top Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Title */}
          <Link
            to="/"
            className="flex items-center gap-2.5 font-heading text-lg sm:text-xl font-semibold tracking-wide text-[#FFF9EF] hover:text-[#DFC38A] transition-colors whitespace-nowrap shrink-0"
          >
            <img
              src={assetUrl('/assets/iskcon/gzb-logo.webp')}
              alt="ISKCON Ghaziabad Official Lotus Emblem"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full bg-[#FFF9EF] p-0.5 border border-[#C6A15B] object-contain"
            />
            <span>ISKCON Ghaziabad</span>
          </Link>

          {/* Zone 2: Primary Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 text-xs font-nav font-medium text-[#E8D8BD]"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#FFF9EF] border-[#C6A15B]'
                    : 'border-transparent hover:text-[#FFF9EF] hover:border-[#C6A15B]/50'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#FFF9EF] border-[#C6A15B]'
                    : 'border-transparent hover:text-[#FFF9EF] hover:border-[#C6A15B]/50'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/history"
              className={({ isActive }) =>
                `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#FFF9EF] border-[#C6A15B]'
                    : 'border-transparent hover:text-[#FFF9EF] hover:border-[#C6A15B]/50'
                }`
              }
            >
              History
            </NavLink>
            <NavLink
              to="/deities"
              className={({ isActive }) =>
                `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#FFF9EF] border-[#C6A15B]'
                    : 'border-transparent hover:text-[#FFF9EF] hover:border-[#C6A15B]/50'
                }`
              }
            >
              Deities
            </NavLink>
            <NavLink
              to="/daily-worship"
              className={({ isActive }) =>
                `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#FFF9EF] border-[#C6A15B]'
                    : 'border-transparent hover:text-[#FFF9EF] hover:border-[#C6A15B]/50'
                }`
              }
            >
              Daily Worship
            </NavLink>
          </nav>

          {/* Zone 3: Primary Action & Right-Side Dropdown Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">

            <Link
              to="/visit"
              className="px-4 py-2 text-xs font-nav font-semibold bg-[#C6A15B] text-[#38271F] hover:bg-[#DFC38A] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              Plan Your Visit
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-haspopup="true"
                aria-label="Toggle Full 14-Page Heritage Directory Dropdown"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-nav font-medium text-[#FFF9EF] bg-[#471318] border border-[#C6A15B]/55 rounded-sm hover:border-[#C6A15B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4 text-[#C6A15B]" />
                ) : (
                  <Menu className="w-4 h-4 text-[#C6A15B]" />
                )}
                <span className="hidden sm:inline">Pages</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C6A15B] transition-transform duration-200 ${
                    mobileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Right-Aligned Dropdown Menu Located to the Right of the Main Navbar */}
              {mobileMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    aria-hidden="true"
                    onClick={() => setMobileMenuOpen(false)}
                  />
                  <div
                    role="menu"
                    aria-label="Complete 14-Page Heritage & Institutional Directory"
                    className="absolute right-0 top-full mt-2 z-50 w-[min(92vw,42rem)] bg-[#38271F] text-[#FFF9EF] border-2 border-[#C6A15B] rounded-sm shadow-2xl max-h-[82vh] overflow-y-auto"
                  >
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#C6A15B]/30">
                        <div>
                          <p className="text-[10px] font-nav uppercase tracking-widest text-[#C6A15B]">
                            Sri Sri Radha Madan Mohan Mandir · Raj Nagar, Ghaziabad
                          </p>
                          <h2 className="text-sm sm:text-base font-heading font-semibold text-[#FFF9EF] mt-0.5">
                            Complete 14-Page Navigation Directory
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMobileMenuOpen(false)}
                          className="px-2.5 py-1 text-xs font-nav text-[#E8D8BD] border border-[#C6A15B]/40 rounded-sm hover:bg-[#641E24] cursor-pointer"
                        >
                          Close
                        </button>
                      </div>

                      {/* Arranged 14-Page Quick Navigation Links inside the Dropdown */}
                      <div className="mb-4 pb-3.5 border-b border-[#C6A15B]/25 flex flex-wrap items-center gap-1.5">
                        {NAVIGATION_ITEMS.map((item) => (
                          <NavLink
                            key={item.id}
                            to={item.path}
                            end={item.path === '/'}
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) =>
                              `px-2.5 py-1 text-[11px] font-nav whitespace-nowrap rounded-sm transition-colors ${
                                isActive
                                  ? 'bg-[#C6A15B] text-[#38271F] font-semibold'
                                  : 'bg-[#471318] text-[#E8D8BD]/90 hover:text-[#FFF9EF] hover:bg-[#641E24] border border-[#C6A15B]/30'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(
                          [
                            'Heritage & History',
                            'Sacred Tradition',
                            'Community & Future',
                            'Visitor Services',
                          ] as const
                        ).map((cat) => (
                          <div key={cat} className="space-y-1.5">
                            <h3 className="text-[11px] font-nav font-semibold uppercase tracking-wider text-[#C6A15B] border-b border-[#C6A15B]/25 pb-1">
                              {cat}
                            </h3>
                            <ul className="space-y-1">
                              {NAVIGATION_ITEMS.filter((i) => i.category === cat).map((item) => (
                                <li key={item.id}>
                                  <NavLink
                                    to={item.path}
                                    end={item.path === '/'}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                      `block px-2.5 py-1.5 rounded-sm transition-colors ${
                                        isActive
                                          ? 'bg-[#C6A15B] text-[#38271F] font-semibold'
                                          : 'hover:bg-[#641E24] text-[#E8D8BD] hover:text-[#FFF9EF]'
                                      }`
                                    }
                                  >
                                    <div className="text-xs font-nav font-medium">
                                      {item.label}
                                    </div>
                                    <div className="text-[10px] opacity-80 line-clamp-1 mt-0.5">
                                      {item.summary}
                                    </div>
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
