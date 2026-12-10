"use client";

import { useEffect, useState } from "react";
import { LAUNCH_DATE } from "./data";

type Parts = { d: number; h: number; m: number; s: number };

function remaining(): Parts {
  const ms = Math.max(0, new Date(LAUNCH_DATE).getTime() - Date.now());
  return {
    d: Math.floor(ms / 86_400_000),
    h: Math.floor(ms / 3_600_000) % 24,
    m: Math.floor(ms / 60_000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  // null until mounted so the server render and first client render match.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(remaining());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const units: [string, number | undefined][] = [
    ["Days", parts?.d],
    ["Hours", parts?.h],
    ["Minutes", parts?.m],
    ["Seconds", parts?.s],
  ];

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3" role="timer" aria-label="Time until launch">
      {units.map(([label, value], i) => (
        <div key={label} className="flex items-center gap-2 sm:gap-3">
          <div className="glass flex w-[68px] flex-col items-center rounded-2xl py-3 sm:w-[86px] sm:py-4">
            <span className="font-display text-4xl tabular-nums leading-none text-white sm:text-5xl">
              {value === undefined ? "--" : pad(value)}
            </span>
            <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">{label}</span>
          </div>
          {i < units.length - 1 && <span className="font-display text-3xl text-white/25">:</span>}
        </div>
      ))}
    </div>
  );
}
