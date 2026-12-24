import { useRef, useEffect } from 'react';
import { HERO_3D_SCULPTURE } from '../data/loanCategoriesData';
import { computeMonthlyPayment } from '../utils/loanMath';
import { formatMoney } from '../utils/currency';

/**
 * Lightweight CSS 3D Hero Stage featuring the bespoke abstract 3D fintech sculpture
 * and subtle floating frosted-glass financial preview cards grounded in real formulas.
 */
export function Hero3DStage({ currency = 'USD' }) {
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const motionAllowedRef = useRef(false);

  // Real sample estimates calculated directly from standard amortization formula
  const sampleMortgagePayment = computeMonthlyPayment(300000, 6.5, 360);
  const sampleOfferA = computeMonthlyPayment(50000, 7.4, 60);
  const sampleOfferB = computeMonthlyPayment(50000, 6.6, 60);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    motionAllowedRef.current = finePointer && !reduced;
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function handlePointerMove(e) {
    if (!motionAllowedRef.current || !stageRef.current) return;
    const el = stageRef.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1200px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
    });
  }

  function handlePointerLeave() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (stageRef.current) {
      stageRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    }
  }

  return (
    <div
      className="relative perspective-stage pt-4 pb-8 sm:px-4 sm:py-6 lg:px-6"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Subtle architectural offset backing plane for layered Z-depth */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-x-10 inset-y-8 rounded-2xl border border-[#D6AC62]/35 bg-gradient-to-br from-[#2D8C83]/12 via-transparent to-[#D6AC62]/14 translate-x-3 translate-y-3 pointer-events-none"
      />

      <div
        ref={stageRef}
        className="relative preserve-3d transition-transform duration-300 ease-out"
      >
        {/* Main 3D Sculpture Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-[#1E444F]/70 bg-[#0D252C] shadow-[0_32px_64px_-24px_rgba(11,31,37,0.45)] aspect-[4/3]">
          <img
            src={HERO_3D_SCULPTURE}
            alt="Abstract 3D architectural sculpture of frosted glass prisms, deep navy slate blocks, teal planes, and brushed gold rings"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1F25]/70 via-transparent to-[#102D35]/15 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 pointer-events-none"
          />
        </div>

        {/* Floating Frosted Glass Card 1: Top-left Illustrative Amortization Preview */}
        <div
          className="hidden sm:block glass-float-light rounded-xl px-4 py-3.5 w-[212px] absolute -top-2 -left-2 lg:-left-6 animate-float-slow pointer-events-none"
        >
          <div className="flex items-center justify-between text-[11px] text-[#4C6268]">
            <span>Sample mortgage</span>
            <span className="font-mono tabular-nums text-[#236F68]">6.5% · 30y</span>
          </div>
          <div className="mt-1 font-mono tabular-nums text-xl font-semibold text-[#102D35]">
            {formatMoney(sampleMortgagePayment, currency, { decimals: 0 })}
            <span className="text-xs font-sans font-normal text-[#667A80]"> / mo</span>
          </div>
          <div className="mt-2.5 h-2 w-full rounded-full overflow-hidden flex bar-3d-track">
            <div className="bar-3d-navy h-full" style={{ width: '44%' }} />
            <div className="bar-3d-teal h-full" style={{ width: '53%' }} />
            <div className="bar-3d-gold h-full" style={{ width: '3%' }} />
          </div>
        </div>

        {/* Floating Dark Glass Card 2: Bottom-right Equal-Term Comparison Preview */}
        <div
          className="hidden sm:block glass-float-dark rounded-xl px-4 py-3.5 w-[236px] absolute -bottom-3 -right-2 lg:-right-5 animate-float-delayed text-[#F7F6F1] pointer-events-none"
        >
          <div className="flex items-center justify-between text-[11px] text-[#D6AC62]">
            <span>Equal 5-yr comparison</span>
            <span className="font-mono tabular-nums">50k</span>
          </div>
          <div className="mt-2 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[#C2D1D5]">7.4% · Low fee</span>
              <span className="font-mono tabular-nums font-medium">{formatMoney(sampleOfferA, currency, { decimals: 0 })}/mo</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#C2D1D5]">6.6% · High fee</span>
              <span className="font-mono tabular-nums font-medium text-[#EBD095]">{formatMoney(sampleOfferB, currency, { decimals: 0 })}/mo</span>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-white/10 text-[10px] text-[#9AB0B6]">
            Illustrative formula preview · Not a quote
          </div>
        </div>
      </div>

      {/* Compact mobile summary strip below the 3D artwork (prevents clipping on 390px screens) */}
      <div className="sm:hidden mt-3 grid grid-cols-2 gap-2.5">
        <div className="glass-panel rounded-lg px-3.5 py-2.5">
          <div className="text-[11px] text-[#667A80]">Sample 6.5% · 30y</div>
          <div className="font-mono tabular-nums text-sm font-semibold text-[#102D35] mt-0.5">
            {formatMoney(sampleMortgagePayment, currency, { decimals: 0 })}/mo
          </div>
        </div>
        <div className="glass-navy rounded-lg px-3.5 py-2.5 text-[#F7F6F1]">
          <div className="text-[11px] text-[#D6AC62]">Equal-term math</div>
          <div className="font-mono tabular-nums text-sm font-semibold mt-0.5">
            Fee + Rate
          </div>
        </div>
      </div>
    </div>
  );
}
