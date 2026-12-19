import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BrandMark from "./brand-mark";

function InstagramMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-[17px] fill-none stroke-current"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" className="fill-current stroke-none" />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px] fill-current">
      <path d="M13.45 21v-8.2h2.76l.41-3.2h-3.17V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.3 22.3 0 0 0 14.27 3c-2.45 0-4.12 1.5-4.12 4.26V9.6H7.38v3.2h2.77V21h3.3Z" />
    </svg>
  );
}

function XMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-[17px] fill-current"
    >
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.63L5.37 22H2.24l7.25-8.28L1.8 2h6.4l4.43 6.96L18.9 2Zm-1.1 18h1.73L7.28 3.89H5.42L17.8 20Z" />
    </svg>
  );
}

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Browse listings", href: "/browse" },
  { label: "Categories", href: "/categories" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms & conditions", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-[#173b2d] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-6 md:grid-cols-[1.3fr_0.8fr_1.1fr] md:gap-10 md:py-16">
        <div>
          <BrandMark inverse />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
            A kinder way to find what you need and pass along what you love. Good things go
            further when we share them.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              aria-label="HathBodol on Instagram"
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <InstagramMark />
            </a>
            <a
              href="https://www.facebook.com/"
              aria-label="HathBodol on Facebook"
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <FacebookMark />
            </a>
            <a
              href="https://x.com/"
              aria-label="HathBodol on X"
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <XMark />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Explore</h2>
          <ul className="mt-4 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">A little good in your inbox</h2>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Get occasional notes on thoughtful finds and community stories.
          </p>
          <div className="mt-5 flex rounded-full border border-white/20 bg-white/5 p-1">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address for newsletter
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/45"
            />
            <button
              type="button"
              aria-label="Subscribe to newsletter"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-[#d8875e] text-white transition hover:bg-[#c97650]"
            >
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
          <p className="mt-2 text-xs text-white/45">Newsletter sign-up is a preview for now.</p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/55 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} HathBodol. Good things, shared.</p>
          <p>Made for a more thoughtful way to shop.</p>
        </div>
      </div>
    </footer>
  );
}
