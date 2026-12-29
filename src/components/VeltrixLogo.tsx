interface VeltrixLogoProps {
  className?: string;
}

export function VeltrixLogo({ className = '' }: VeltrixLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="6"
          fill="#0C0C1A"
          stroke="rgba(139,92,246,0.55)"
          strokeWidth="1.2"
        />
        <path
          d="M8.25 9.25L16 23.25L23.75 9.25"
          stroke="#8B5CF6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.6 9.25L16 15.4L19.4 9.25"
          stroke="#F8FAFC"
          strokeOpacity="0.95"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-[18px] font-semibold tracking-[0.22em] text-[#F8FAFC]">
        VELTRIX
      </span>
    </span>
  );
}
