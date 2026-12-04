interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill={inverted ? '#1B365D' : '#0F172A'}
        />
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="7"
          stroke={inverted ? '#06B6D4' : '#1B365D'}
          strokeOpacity="0.45"
        />
        {/* Minimalist geometric NB monogram */}
        <path
          d="M7.5 25V11H10.5L15.6 19.6V11H18.3V25H15.5L10.2 16V25H7.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M20.4 25V11H25.7C27.9 11 29.2 12.1 29.2 14.1C29.2 15.5 28.4 16.6 27.1 17.1C28.7 17.6 29.7 18.8 29.7 20.6C29.7 23.3 27.9 25 25.1 25H20.4ZM23.1 16.4H25C26 16.4 26.6 15.8 26.6 14.8C26.6 13.8 26 13.3 25 13.3H23.1V16.4ZM23.1 22.6H25.2C26.3 22.6 27 21.9 27 20.8C27 19.6 26.3 18.9 25.1 18.9H23.1V22.6Z"
          fill="#06B6D4"
        />
      </svg>
      <span
        className={`font-[family-name:var(--font-display)] text-base font-extrabold tracking-tight sm:text-lg ${
          inverted ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        NEXORA <span className={inverted ? 'text-[#06B6D4]' : 'text-[#0E7490]'}>BYTE</span>
      </span>
    </span>
  );
}
