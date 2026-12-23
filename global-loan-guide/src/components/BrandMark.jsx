export function BrandMark({ light = false }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="5"
        stroke={light ? '#D6AC62' : '#102D35'}
        strokeWidth="1.6"
        fill={light ? '#163B45' : '#102D35'}
      />
      <circle cx="14" cy="14" r="7.5" stroke="#D6AC62" strokeWidth="1.4" />
      <path d="M6.5 14H21.5" stroke="#2D8C83" strokeWidth="1.4" />
      <path
        d="M14 6.5C16.2 8.7 17.2 11.3 17.2 14C17.2 16.7 16.2 19.3 14 21.5C11.8 19.3 10.8 16.7 10.8 14C10.8 11.3 11.8 8.7 14 6.5Z"
        stroke="#F7F6F1"
        strokeWidth="1.2"
      />
    </svg>
  );
}
