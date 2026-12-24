import { ArrowRight, Check } from 'lucide-react';
import { LOAN_CATEGORIES } from '../data/loanCategoriesData';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSenseSlot } from '../components/AdSenseSlot';

export function LoanCategoryPage({ categoryId, onNavigate, onOpenCalculator }) {
  const category = LOAN_CATEGORIES.find((c) => c.id === categoryId) || LOAN_CATEGORIES[0];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Sub-navigation between loan categories */}
      <nav aria-label="Loan categories" className="flex flex-wrap gap-2 pb-4 border-b border-[#DFDCD0]">
        {LOAN_CATEGORIES.map((item) => (
          <a
            key={item.id}
            href={item.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.path);
            }}
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
              item.id === category.id
                ? 'bg-[#102D35] text-[#F7F6F1]'
                : 'text-[#4C6268] hover:bg-[#ECEAE0] hover:text-[#102D35]'
            }`}
          >
            {item.title}
          </a>
        ))}
      </nav>

      {/* Split Editorial Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#236F68]">{category.kicker}</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
            {category.title}
          </h1>
          <p className="text-base leading-relaxed text-[#4C6268] max-w-xl">
            {category.summary}
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenCalculator(category.calculatorTab)}
              className="inline-flex items-center gap-2 rounded-md bg-[#102D35] px-5 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors cursor-pointer"
            >
              Launch matching calculator
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="/compare-loans"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/compare-loans');
              }}
              className="inline-flex items-center gap-2 rounded-md border border-[#CFCBC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#102D35] hover:bg-[#ECEAE0]/70 transition-colors"
            >
              Compare two offers
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#DFDCD0] bg-[#ECEAE0] min-h-[260px]">
          <img
            src={category.image}
            alt={category.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Key Structure Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {category.keyMetrics.map((m) => (
          <div key={m.label} className="metric-tile-3d rounded-xl p-5">
            <div className="text-xs text-[#667A80]">{m.label}</div>
            <div className="mt-1.5 text-sm font-semibold text-[#102D35] leading-snug">{m.value}</div>
          </div>
        ))}
      </div>

      {/* Reading Body & Checklist Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-8">
          {category.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-serif-display text-2xl font-semibold text-[#102D35]">
                {section.heading}
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#3D5258]">{section.body}</p>
            </section>
          ))}

          {category.sources?.length > 0 && (
            <section className="rounded-xl border border-[#DFE6EC] bg-white p-6 space-y-3" aria-labelledby="category-sources-heading">
              <h2 id="category-sources-heading" className="text-base font-semibold text-[#002345]">Official resources and further reading</h2>
              <ul className="space-y-2 text-sm">
                {category.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[#143660] underline underline-offset-4 hover:text-[#FF8300]">{source.label}</a>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-[#526477]">These links are jurisdiction-specific examples, not a complete statement of global law. Rules and eligibility vary; check the regulator and lender terms for your country.</p>
            </section>
          )}

          <section className="rounded-lg border border-[#E5D3A8] bg-[#FAF4E6] p-6 space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">
              Key risks &amp; watch-outs
            </h2>
            <ul className="space-y-2 text-sm text-[#4B3A19] leading-relaxed">
              {category.cautions.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-[#B58B42] font-bold">–</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-xl p-6 space-y-4">
            <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">
              Borrower checklist
            </h2>
            <ul className="space-y-3">
              {category.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#3D5258] leading-relaxed">
                  <Check className="w-4 h-4 text-[#2D8C83] shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <AdSenseSlot format="sidebar" label={`${category.title} reserved display advertising area`} />
        </aside>
      </div>

      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}
