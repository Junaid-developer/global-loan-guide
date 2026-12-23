import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const LOAN_LINKS = [
  { path: '/personal-loans', label: 'Personal Loans', desc: 'Fixed-term unsecured borrowing' },
  { path: '/business-loans', label: 'Business Loans', desc: 'Working capital & term facilities' },
  { path: '/mortgage-loans', label: 'Mortgage Loans', desc: 'Property financing & closing costs' },
  { path: '/student-loans', label: 'Student Loans', desc: 'Public & private education rules' },
];

export function SiteHeader({ currentPath, onNavigate }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  function go(path) {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  }

  const isLoanPage = LOAN_LINKS.some((l) => l.path === currentPath);

  const linkClass = (active) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-8 decoration-[#2D8C83] ${
      active
        ? 'text-[#102D35] underline decoration-2'
        : 'text-[#4C6268] hover:text-[#102D35] hover:underline hover:decoration-1'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFDCD0]/85 bg-[#F7F6F1]/82 backdrop-blur-md shadow-[0_4px_20px_-14px_rgba(16,45,53,0.18)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="flex items-center gap-2.5 text-[#102D35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
        >
          <BrandMark />
          <span className="font-serif-display text-[1.15rem] font-semibold tracking-tight leading-none">
            Global Loan Guide
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <a
            href="/calculators"
            onClick={(e) => {
              e.preventDefault();
              go('/calculators');
            }}
            className={linkClass(currentPath === '/calculators')}
          >
            Calculators
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((o) => !o)}
              className={`${linkClass(isLoanPage)} flex items-center gap-1 cursor-pointer`}
            >
              <span>Loan Types</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Loan categories"
                className="absolute left-0 top-full mt-3 w-72 rounded-lg border border-[#DFDCD0] bg-white p-2 shadow-lg shadow-[#102D35]/10"
              >
                {LOAN_LINKS.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    role="menuitem"
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.path);
                    }}
                    className={`block rounded-md px-3.5 py-2.5 transition-colors ${
                      currentPath === item.path ? 'bg-[#E8F3F2] text-[#102D35]' : 'hover:bg-[#F7F6F1]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#102D35]">{item.label}</div>
                    <div className="text-xs text-[#667A80] mt-0.5">{item.desc}</div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              go('/guides');
            }}
            className={linkClass(currentPath === '/guides')}
          >
            Guides
          </a>

          <a
            href="/country-guides"
            onClick={(e) => {
              e.preventDefault();
              go('/country-guides');
            }}
            className={linkClass(currentPath === '/country-guides')}
          >
            Countries
          </a>

          <a
            href="/about-us"
            onClick={(e) => {
              e.preventDefault();
              go('/about-us');
            }}
            className={linkClass(currentPath === '/about-us')}
          >
            About
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/compare-loans"
            onClick={(e) => {
              e.preventDefault();
              go('/compare-loans');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#102D35] px-4 py-2 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors whitespace-nowrap shrink-0"
          >
            Compare Loans
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DFDCD0] bg-white text-[#102D35] hover:bg-[#ECEAE0] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#DFDCD0] bg-[#FAF9F5] max-h-[80vh] overflow-y-auto"
        >
          <div className="px-4 py-4 space-y-5">
            <div>
              <a
                href="/compare-loans"
                onClick={(e) => {
                  e.preventDefault();
                  go('/compare-loans');
                }}
                className="flex items-center justify-center w-full rounded-md bg-[#102D35] px-4 py-3 text-sm font-semibold text-[#F7F6F1]"
              >
                Compare Loan Offers
              </a>
            </div>

            <div className="space-y-1">
              {[
                { path: '/', label: 'Home' },
                { path: '/calculators', label: 'Calculators' },
                { path: '/guides', label: 'Guides' },
                { path: '/country-guides', label: 'Country Guides' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.path);
                  }}
                  className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                    currentPath === item.path ? 'bg-[#E8F3F2] text-[#102D35]' : 'text-[#3D5258] hover:bg-[#ECEAE0]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-[#DFDCD0]">
              <p className="px-3 pb-2 text-xs font-semibold text-[#667A80]">Loan Categories</p>
              <div className="space-y-1">
                {LOAN_LINKS.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.path);
                    }}
                    className={`block rounded-md px-3 py-2 text-sm ${
                      currentPath === item.path ? 'bg-[#E8F3F2] font-semibold text-[#102D35]' : 'text-[#3D5258] hover:bg-[#ECEAE0]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#DFDCD0] grid grid-cols-2 gap-1">
              {[
                { path: '/about-us', label: 'About Us' },
                { path: '/contact-us', label: 'Contact Us' },
                { path: '/editorial-policy', label: 'Editorial Policy' },
                { path: '/privacy-policy', label: 'Privacy Policy' },
                { path: '/disclaimer', label: 'Disclaimer' },
                { path: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.path);
                  }}
                  className="rounded-md px-3 py-2 text-xs text-[#4C6268] hover:bg-[#ECEAE0]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
