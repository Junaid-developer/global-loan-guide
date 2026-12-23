import { formatMoney } from '../utils/currency';

const TONE_FACES = {
  navy: {
    front: 'linear-gradient(180deg, #1E4955 0%, #102D35 65%, #0A1E24 100%)',
    side: 'linear-gradient(180deg, #0D252C 0%, #071519 100%)',
    top: 'linear-gradient(135deg, #336270 0%, #1E4955 100%)',
  },
  teal: {
    front: 'linear-gradient(180deg, #43A79E 0%, #2D8C83 65%, #1F665F 100%)',
    side: 'linear-gradient(180deg, #216E67 0%, #164944 100%)',
    top: 'linear-gradient(135deg, #6BC0B8 0%, #3E9F96 100%)',
  },
  gold: {
    front: 'linear-gradient(180deg, #E5C480 0%, #D6AC62 65%, #B1863E 100%)',
    side: 'linear-gradient(180deg, #A98039 0%, #7B5C27 100%)',
    top: 'linear-gradient(135deg, #F2DDA8 0%, #DFB871 100%)',
  },
};

/**
 * Lightweight CSS 3D isometric-style vertical column chart.
 * Zero external chart library, pure crisp HTML/CSS geometry with accessible labels.
 */
export function Chart3DColumns({ items = [], currency, maxValue, title, subtitle }) {
  const computedMax = maxValue || Math.max(...items.map((i) => i.value), 1);

  return (
    <div className="space-y-4">
      {(title || subtitle) && (
        <div>
          {title && (
            <h4 className="font-serif-display text-base font-semibold text-[#102D35]">{title}</h4>
          )}
          {subtitle && <p className="text-xs text-[#667A80] mt-0.5">{subtitle}</p>}
        </div>
      )}

      <div
        className="grid gap-5 sm:gap-7 items-end pt-6 pb-2 px-2 sm:px-4 rounded-lg bg-[#FAF9F5]/80 border border-[#EAE8E0]"
        style={{ gridTemplateColumns: `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))` }}
        role="img"
        aria-label={items.map((i) => `${i.label}: ${formatMoney(i.value, currency, { decimals: i.decimals ?? 0 })}`).join(', ')}
      >
        {items.map((item) => {
          const pct = Math.max(8, Math.min(100, (Math.max(0, item.value) / computedMax) * 100));
          const faces = TONE_FACES[item.tone || 'navy'] || TONE_FACES.navy;
          return (
            <div key={item.label} className="flex flex-col items-center">
              <div className="font-mono tabular-nums text-xs font-semibold text-[#102D35] mb-5 text-center">
                {formatMoney(item.value, currency, { decimals: item.decimals ?? 0 })}
              </div>

              <div className="w-full max-w-[82px] h-28 flex items-end justify-center relative pr-2.5">
                {/* Ambient floor contact shadow */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-1 h-2 rounded-full bg-[#102D35]/15 blur-[3px]"
                />
                {/* 3D Extruded Pillar */}
                <div
                  className="relative w-11 sm:w-14 transition-all duration-300"
                  style={{ height: `${pct}%` }}
                >
                  {/* Top face: pinned along bottom edge (0..W), skews right by +10px */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-[10px] left-0 right-0 h-[10px]"
                    style={{
                      background: faces.top,
                      transformOrigin: 'bottom left',
                      transform: 'skewX(-45deg)',
                    }}
                  />
                  {/* Right side face: pinned along left edge (0..H), skews up by -10px */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 -right-[10px] bottom-0 w-[10px]"
                    style={{
                      background: faces.side,
                      transformOrigin: 'top left',
                      transform: 'skewY(-45deg)',
                    }}
                  />
                  {/* Front face */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: faces.front,
                      boxShadow: '0 1px 0 rgba(255,255,255,0.28) inset',
                    }}
                  />
                </div>
              </div>

              <div className="mt-3 text-center">
                <div className="text-xs font-medium text-[#102D35] leading-snug">{item.label}</div>
                {item.sublabel && (
                  <div className="text-[11px] text-[#667A80] mt-0.5">{item.sublabel}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
