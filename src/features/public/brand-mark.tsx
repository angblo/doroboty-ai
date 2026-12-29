export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={`size-8 shrink-0 ${className}`}
    >
      <line
        x1="16"
        y1="2.5"
        x2="16"
        y2="7"
        stroke="#EDEAE3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="2.5" r="1.6" fill="#FFC72C" />
      <rect
        x="3.5"
        y="7.5"
        width="25"
        height="20"
        rx="6.5"
        fill="#1C1F24"
        stroke="#EDEAE3"
        strokeWidth="2"
      />
      <rect x="9" y="14" width="5" height="4" rx="1.4" fill="#FFC72C" />
      <rect x="18" y="14" width="5" height="4" rx="1.4" fill="#FFC72C" />
      <line
        x1="12"
        y1="22.5"
        x2="20"
        y2="22.5"
        stroke="#EDEAE3"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** "Do" + yellow "Roboty" + ".ai": text content stays "DoRoboty.ai". */
export function Wordmark() {
  return (
    <span>
      Do<span className="text-[var(--gui-color-1)]">Roboty</span>.ai
    </span>
  );
}
