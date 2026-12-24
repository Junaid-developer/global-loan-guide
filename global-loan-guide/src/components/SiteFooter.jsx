import { BrandMark } from './BrandMark';

export function SiteFooter({ onNavigate }) {
  const link = (path, label) => (
    <li>
      <a
        href={path}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(path);
        }}
        className="text-sm text-[#CFDADD] hover:text-[#FF8300] transition-colors"
      >
        {label}
      </a>
    </li>
  );

  return (
    <footer className="bg-[#002345] text-[#FFFFFF] mt-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#143660]">
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-[#FFFFFF]"
            >
              <BrandMark light />
              <span className="font-serif-display text-xl font-semibold tracking-tight">
                Global Loan Guide
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#DFE6EC] max-w-sm">
              An independent financial education platform helping borrowers worldwide understand loan mathematics,
              compare hypothetical offers transparently, and prepare informed questions before speaking with lenders.
            </p>
            <p className="text-xs text-[#DFE6EC] leading-relaxed max-w-sm">
              Not a lender, credit broker, or financial advisor. All calculators execute locally in your browser.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#FF8300] mb-4">Tools</h2>
            <ul className="space-y-2.5">
              {link('/calculators', 'All Calculators')}
              {link('/compare-loans', 'Compare Loans')}
              {link('/guides', 'Educational Guides')}
              {link('/country-guides', 'Country Guides')}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#FF8300] mb-4">Loan Categories</h2>
            <ul className="space-y-2.5">
              {link('/personal-loans', 'Personal Loans')}
              {link('/business-loans', 'Business Loans')}
              {link('/mortgage-loans', 'Mortgage Loans')}
              {link('/student-loans', 'Student Loans')}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#FF8300] mb-4">Trust &amp; Governance</h2>
            <ul className="space-y-2.5">
              {link('/about-us', 'About Us')}
              {link('/editorial-policy', 'Editorial Policy')}
              {link('/privacy-policy', 'Privacy Policy')}
              {link('/disclaimer', 'Disclaimer')}
              {link('/affiliate-disclosure', 'Affiliate Disclosure')}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#DFE6EC]">
          <p>&copy; {new Date().getFullYear()} Global Loan Guide. Educational content only.</p>
          <p className="leading-relaxed">
            Figures shown are hypothetical estimates, never lender quotes. Verify local rules with official national regulators.
          </p>
        </div>
      </div>
    </footer>
  );
}
