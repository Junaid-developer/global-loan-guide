export function CalculatorInput({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  type = 'number',
  min,
  max,
  step = 'any',
  hint,
  error,
  disabled = false,
  placeholder,
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#102D35]">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-sm font-medium text-[#667A80]"
          >
            {prefix}
          </span>
        )}
        <input
          id={id}
          type={type}
          inputMode={type === 'number' ? 'decimal' : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`h-11 w-full rounded-md border bg-white text-sm font-mono tabular-nums text-[#102D35] transition-colors focus:outline-none focus:ring-2 disabled:bg-[#F1EFE7] disabled:text-[#667A80] ${
            prefix ? 'pl-9' : 'pl-3.5'
          } ${suffix ? 'pr-12' : 'pr-3.5'} ${
            error
              ? 'border-[#A13D2D] focus:border-[#A13D2D] focus:ring-[#A13D2D]/15'
              : 'border-[#CFCBC0] focus:border-[#2D8C83] focus:ring-[#2D8C83]/20'
          }`}
        />
        {suffix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 text-xs font-medium text-[#667A80]"
          >
            {suffix}
          </span>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[#9A3324]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-[#667A80]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
