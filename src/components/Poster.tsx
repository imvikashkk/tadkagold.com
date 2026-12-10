import type { Motif, Title } from "./data";
import { LogoMark } from "./Logo";

function MotifArt({ motif, to }: { motif: Motif; to: string }) {
  switch (motif) {
    case "sun":
      return (
        <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="100" cy="120" r="62" fill={to} opacity=".85" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="0" y={150 + i * 12} width="200" height={5 - i * 0.6} fill="#000" opacity=".55" />
          ))}
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={170 + i * i * 2.4} x2="200" y2={170 + i * i * 2.4} stroke={to} strokeWidth="1" opacity=".6" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${i}`} x1={100} y1="170" x2={-150 + i * 50} y2="300" stroke={to} strokeWidth="1" opacity=".5" />
          ))}
          <rect x="62" y="48" width="76" height="110" rx="4" fill="none" stroke={to} strokeWidth="3" />
        </svg>
      );
    case "rings":
      return (
        <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {[90, 70, 50, 30].map((r, i) => (
            <circle key={r} cx="100" cy="125" r={r} fill="none" stroke={to} strokeWidth={2 + i} opacity={0.25 + i * 0.2} />
          ))}
          <circle cx="100" cy="125" r="10" fill={to} />
        </svg>
      );
    case "bars":
      return (
        <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {[40, 75, 55, 95, 65, 110, 80].map((h, i) => (
            <rect key={i} x={14 + i * 26} y={190 - h} width="18" height={h} fill={to} opacity={0.35 + (i % 3) * 0.2} />
          ))}
        </svg>
      );
    case "diag":
      return (
        <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <path d="M-20 220 L160 -10 L220 -10 L40 220Z" fill={to} opacity=".75" />
          <path d="M60 260 L230 40 L250 40 L80 260Z" fill={to} opacity=".35" />
        </svg>
      );
  }
}

type PosterProps = Title & { className?: string; badge?: string };

export function Poster({ title, genre, from, to, motif, className = "", badge }: PosterProps) {
  return (
    <div
      className={`poster relative aspect-[2/3] overflow-hidden rounded-xl ring-1 ring-white/10 ${className}`}
      style={{ background: `linear-gradient(160deg, ${from} 0%, ${from} 45%, ${to}55 100%)` }}
    >
      <MotifArt motif={motif} to={to} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
        <LogoMark size={14} />
        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/85">Original</span>
      </div>
      {badge && (
        <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">
          {badge}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="font-display text-[1.7em] leading-[0.9] text-white drop-shadow">{title}</p>
        <p className="mt-1 text-[0.72em] text-white/60">{genre}</p>
      </div>
    </div>
  );
}
