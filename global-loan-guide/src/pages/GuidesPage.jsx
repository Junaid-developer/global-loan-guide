import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EDUCATIONAL_GUIDES } from '../data/guidesData';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSenseSlot } from '../components/AdSenseSlot';

const CATEGORIES = ['All', ...Array.from(new Set(EDUCATIONAL_GUIDES.map((g) => g.category)))];

export function GuidesPage({ onNavigate, onOpenCalculator, initialGuideId }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeGuideId, setActiveGuideId] = useState(initialGuideId || EDUCATIONAL_GUIDES[0].id);

  useEffect(() => {
    setActiveGuideId(initialGuideId || EDUCATIONAL_GUIDES[0].id);
  }, [initialGuideId]);

  const filtered =
    selectedCategory === 'All'
      ? EDUCATIONAL_GUIDES
      : EDUCATIONAL_GUIDES.filter((g) => g.category === selectedCategory);

  const activeGuide =
    EDUCATIONAL_GUIDES.find((g) => g.id === activeGuideId) || filtered[0] || EDUCATIONAL_GUIDES[0];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">Financial Literacy Library</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          {initialGuideId ? activeGuide.title : 'Educational Borrowing Guides'}
        </h1>
        <p className="text-base leading-relaxed text-[#4C6268]">
          {initialGuideId ? activeGuide.summary : 'Clear, jargon-free articles explaining amortization math, effective interest rates, upfront fee structures, and practical steps for evaluating credit offers worldwide.'}
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter guides by topic">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setSelectedCategory(cat);
              const nextList =
                cat === 'All'
                  ? EDUCATIONAL_GUIDES
                  : EDUCATIONAL_GUIDES.filter((g) => g.category === cat);
              if (nextList.length > 0 && !nextList.some((g) => g.id === activeGuideId)) {
                setActiveGuideId(nextList[0].id);
              }
            }}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#102D35] text-[#F7F6F1]'
                : 'border border-[#DFDCD0] bg-white text-[#4C6268] hover:text-[#102D35] hover:bg-[#ECEAE0]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Master-Detail Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((guide) => {
            const isSelected = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => {
                  setActiveGuideId(guide.id);
                  onNavigate(`/guides/${guide.id}`, { scrollTop: false });
                }}
                className={`w-full text-left rounded-lg p-5 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#102D35] shadow-sm'
                    : 'bg-[#FAF9F5] border-[#DFDCD0] hover:bg-white'
                }`}
              >
                <div className="text-xs text-[#667A80] flex items-center gap-2 mb-1.5">
                  <span>{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="font-serif-display text-lg font-semibold text-[#102D35] leading-snug">
                  <a href={`/guides/${guide.id}`} onClick={(event) => { event.preventDefault(); setActiveGuideId(guide.id); onNavigate(`/guides/${guide.id}`, { scrollTop: false }); }} className="hover:underline underline-offset-4">{guide.title}</a>
                </h2>
                <p className="mt-2 text-xs text-[#4C6268] leading-relaxed">{guide.summary}</p>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-7 card-elevated rounded-xl p-6 sm:p-9 bg-white space-y-6">
          <div className="space-y-2 pb-5 border-b border-[#EAE8E0]">
            <div className="text-xs text-[#667A80] flex flex-wrap items-center gap-2">
              <span className="font-medium text-[#236F68]">{activeGuide.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeGuide.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{activeGuide.published}</span>
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#102D35] leading-tight">
              {activeGuide.title}
            </h2>
          </div>

          <div className="rounded-lg bg-[#FAF9F5] border border-[#E5E2D8] p-5 space-y-2.5">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#102D35]">
              Key takeaways
            </h3>
            <ul className="space-y-2 text-sm text-[#3D5258] leading-relaxed list-disc pl-5">
              {activeGuide.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {activeGuide.paragraphs.map((para, i) => (
              <p key={i} className="text-[15px] leading-[1.8] text-[#2F454B]">
                {para}
              </p>
            ))}
          </div>

          {activeGuide.sources?.length > 0 && (
            <section className="pt-5 border-t border-[#EAE8E0] space-y-3" aria-labelledby="guide-sources-heading">
              <h3 id="guide-sources-heading" className="text-sm font-semibold text-[#002345]">Official sources and further reading</h3>
              <ul className="space-y-2 text-sm">
                {activeGuide.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[#143660] underline underline-offset-4 hover:text-[#FF8300]">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-[#526477]">Sources are provided for general education. Rules, fees and lender practices vary by jurisdiction and product; check the current terms and official guidance that apply to your situation.</p>
            </section>
          )}

          <div className="pt-5 border-t border-[#EAE8E0] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onOpenCalculator(activeGuide.relatedCalculator)}
              className="inline-flex items-center gap-2 rounded-md bg-[#102D35] px-5 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors cursor-pointer"
            >
              Try the related calculator
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="/editorial-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/editorial-policy');
              }}
              className="text-xs font-medium text-[#667A80] hover:text-[#102D35] underline underline-offset-4"
            >
              View our editorial standards
            </a>
          </div>

          <section className="pt-5 border-t border-[#EAE8E0] space-y-3" aria-labelledby="related-guides-heading">
            <h3 id="related-guides-heading" className="text-sm font-semibold text-[#102D35]">
              Related articles
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EDUCATIONAL_GUIDES
                .filter((guide) => guide.id !== activeGuide.id)
                .sort((a, b) => Number(b.category === activeGuide.category) - Number(a.category === activeGuide.category))
                .slice(0, 3)
                .map((guide) => (
                  <li key={guide.id} className="rounded-lg border border-[#DFDCD0] bg-[#FAF9F5] p-3">
                    <a
                      href={`/guides/${guide.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveGuideId(guide.id);
                        onNavigate(`/guides/${guide.id}`);
                      }}
                      className="text-sm font-semibold text-[#143660] underline underline-offset-4 hover:text-[#236F68]"
                    >
                      {guide.title}
                    </a>
                    <p className="mt-1 text-xs text-[#667A80]">{guide.category} · {guide.readTime}</p>
                  </li>
                ))}
            </ul>
          </section>
        </article>
      </div>

      <AdSenseSlot label="Guides page reserved display advertising area" />
      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}
