/**
 * Reserved future Google AdSense layout container.
 * Unobtrusive, honest placement area — displays NO fake ads and makes NO approval claim.
 */
export function AdSenseSlot({ format = 'horizontal', label = 'Future advertising placement' }) {
  const heightClass = format === 'sidebar' ? 'min-h-[220px]' : 'min-h-[92px]';
  return (
    <aside
      aria-label={label}
      className={`w-full ${heightClass} rounded-lg border border-dashed border-[#D3CFC2] bg-[#F3F1E9]/70 flex flex-col items-center justify-center px-5 py-4 text-center`}
    >
      <span className="text-[11px] font-medium tracking-wide text-[#667A80]">
        Reserved space for future display advertising
      </span>
      <span className="text-[11px] text-[#7D8F94] mt-1 max-w-md">
        No ads are currently served. Placement area prepared for optional future AdSense integration.
      </span>
    </aside>
  );
}
