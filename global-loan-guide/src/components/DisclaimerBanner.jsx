import { AlertCircle } from 'lucide-react';

export function DisclaimerBanner({ compact = false, onNavigate }) {
  return (
    <div
      role="note"
      aria-label="Educational estimate disclaimer"
      className={`rounded-lg border border-[#DFDCD0] bg-[#FAF9F5] ${
        compact ? 'px-4 py-3 text-xs' : 'px-5 py-4 text-sm'
      } text-[#3D5258] flex flex-col sm:flex-row sm:items-center gap-3`}
    >
      <div className="flex items-start gap-2.5 flex-1">
        <AlertCircle className="w-4 h-4 text-[#B58B42] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#102D35]">Educational estimates only:</strong>{' '}
          Global Loan Guide is an independent educational resource, not a lender, broker, or financial advisor.
          Calculator outputs do not constitute loan quotes, approval guarantees, or legal advice.
        </p>
      </div>
      {onNavigate && (
        <a
          href="/disclaimer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/disclaimer');
          }}
          className="text-xs font-semibold text-[#236F68] hover:text-[#102D35] underline underline-offset-4 whitespace-nowrap shrink-0 sm:pl-2"
        >
          Read full disclaimer
        </a>
      )}
    </div>
  );
}
