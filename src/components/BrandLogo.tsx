import { useState } from 'react';

interface BrandLogoProps {
  inverted?: boolean;
}

const LOGO_SRC = './assets/images/logo-nexora-byte.png';

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {!imgError ? (
        <span
          className={`inline-flex items-center justify-center shrink-0 ${
            inverted ? 'rounded-lg bg-white px-1.5 py-1' : ''
          }`}
        >
          <span className="block h-[39px] w-[64px] overflow-hidden">
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`block h-auto w-[64px] max-w-none select-none ${
                inverted ? '' : 'mix-blend-multiply'
              }`}
            />
          </span>
        </span>
      ) : (
        <svg
          width="36"
          height="36"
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
          <path
            d="M7.5 25V11H10.5L15.6 19.6V11H18.3V25H15.5L10.2 16V25H7.5Z"
            fill="#3A55A4"
          />
          <path
            d="M20.4 25V11H25.7C27.9 11 29.2 12.1 29.2 14.1C29.2 15.5 28.4 16.6 27.1 17.1C28.7 17.6 29.7 18.8 29.7 20.6C29.7 23.3 27.9 25 25.1 25H20.4Z"
            fill="#FFFFFF"
          />
        </svg>
      )}
      <span
        className={`font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] sm:text-base ${
          inverted ? 'text-white' : 'text-[#1B2B44]'
        }`}
      >
        NEXORA BYTE
      </span>
    </span>
  );
}
