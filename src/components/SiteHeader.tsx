import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Originals", href: "/#originals" },
  { label: "Plans", href: "/#plans" },
  { label: "Help Centre", href: "/help" },
  { label: "Contact", href: "/contact" },
];

/** `overlay` floats the header over the home hero; inner pages get a solid bar. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30"
          : "sticky top-0 z-30 border-b border-white/10 bg-[#07070a]/80 backdrop-blur-xl"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10">
        <Link href="/" aria-label="Tadka Gold home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-white/60 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="transition hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/#notify" className="btn-brand rounded-full px-5 py-2.5 text-sm font-semibold">
          Get Notified
        </Link>
      </div>
    </header>
  );
}
