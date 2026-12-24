import { AlertCircle, ExternalLink } from 'lucide-react';
import { COUNTRY_GUIDES } from '../data/countriesData';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function CountryGuidesPage({ onCurrencyChange, onOpenCalculator, onNavigate }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">International Reference</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          Country Borrowing Guides
        </h1>
        <p className="text-base leading-relaxed text-[#4C6268]">
          Consumer credit disclosures, typical mortgage structures, and official regulators across major English-speaking jurisdictions. Selecting a country&apos;s currency button updates calculator formatting symbols only—it does not perform currency conversion.
        </p>
      </div>

      <div role="note" className="rounded-lg border border-[#E5D3A8] bg-[#FAF4E6] px-5 py-4 text-sm text-[#5B451B] flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-[#B58B42] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Verification notice:</strong> Lending regulations, statutory disclosure formulas, and loan-to-value limits change frequently. Always verify current country-specific rules directly with the official regulator linked below before publishing reliance or signing a credit contract.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {COUNTRY_GUIDES.map((country) => (
          <article key={country.code} className="glass-panel hover-lift-3d rounded-xl p-6 sm:p-7 flex flex-col space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE8E0]">
              <div>
                <h2 className="font-serif-display text-2xl font-semibold text-[#102D35]">
                  {country.name}
                </h2>
                <p className="text-xs font-medium text-[#236F68] mt-1">{country.disclosureMetric}</p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#4C6268] bg-[#F1EFE7] px-2.5 py-1 rounded">
                {country.currency}
              </span>
            </div>

            <div className="space-y-3 text-sm text-[#3D5258] flex-1">
              <p className="leading-relaxed">
                <strong className="text-[#102D35]">Mortgage conventions:</strong> {country.mortgageStructure}
              </p>
              <ul className="space-y-2 list-disc pl-5 text-[13px] leading-relaxed text-[#4C6268]">
                {country.keyNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#EAE8E0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-2">
                <a
                  href={country.regulatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102D35] hover:text-[#236F68] underline underline-offset-4"
                >
                  <span>{country.regulator} homepage</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={country.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#236F68] hover:text-[#102D35] underline underline-offset-4"
                >
                  <span>{country.sourceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  onCurrencyChange(country.currencyCode);
                  onOpenCalculator('monthly');
                }}
                className="rounded-md border border-[#CFCBC0] bg-[#FAF9F5] px-3 py-1.5 text-xs font-semibold text-[#102D35] hover:bg-[#ECEAE0] transition-colors cursor-pointer"
              >
                Format calculators in {country.currencyCode}
              </button>
            </div>
          </article>
        ))}
      </div>

      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}
