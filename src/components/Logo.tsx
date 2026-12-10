type LogoMarkProps = { size?: number; className?: string };

/** Tadka Gold brand mark: a rounded tile with a play glyph and an accent. */
export function LogoMark({ size = 36, className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="tg-g" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8590C" />
          <stop offset="0.55" stopColor="#F59F00" />
          <stop offset="1" stopColor="#FFD43B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#tg-g)" />
      <path
        d="M19 14.8c0-1.6 1.7-2.5 3-1.7l13.4 8.4c1.3.8 1.3 2.6 0 3.4L22 33.3c-1.3.8-3-.1-3-1.7V14.8Z"
        fill="#fff"
      />
      <path d="M12 7.5c.6 2.2 3.4 3.6 3.4 6.8a3.4 3.4 0 0 1-6.8 0c0-1.7 1-2.6 1.7-3.4.2 1.1.8 1.7 1.5 1.9-.4-1.8-.4-3.7.2-5.3Z" fill="#fff" opacity=".9" />
    </svg>
  );
}

type LogoProps = { size?: number; className?: string; textClassName?: string };

export function Logo({ size = 34, className = "", textClassName = "text-xl" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span className={`font-semibold tracking-tight leading-none ${textClassName}`}>
        Tadka<span className="brand-text">Gold</span>
      </span>
    </span>
  );
}
