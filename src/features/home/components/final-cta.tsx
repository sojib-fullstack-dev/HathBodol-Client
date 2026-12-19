import Link from "next/link";
import { ArrowRight, CreditCard, PackageCheck, ShieldCheck, Sparkles, Tag } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const ctaHighlights = [
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    description: "Every seller & listing is reviewed before going live.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Protected checkout with instant payment receipts.",
  },
  {
    icon: PackageCheck,
    title: "Tracked Orders",
    description: "Clear shipping updates from order to delivery.",
  },
  {
    icon: Tag,
    title: "Fair Pre-Loved Deals",
    description: "Quality second-hand finds across every category.",
  },
];

export default function FinalCta() {
  return (
    <section className="bg-background px-5 py-14 sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-16">
        <span
          aria-hidden="true"
          className="absolute -right-10 -top-20 size-64 rounded-full border border-white/10 sm:right-12 sm:size-80"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-32 right-20 size-64 rounded-full border border-white/10"
        />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85">
              <Sparkles aria-hidden="true" size={14} /> Your next good thing is out there
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
              Give a good thing a new story.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Find something useful, pass along something loved, and make your next move a
              little more thoughtful.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/browse"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f4e9d8] px-5 py-3 text-sm font-semibold text-primary transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore listings <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link
                href="/register?role=seller"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start selling
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {ctaHighlights.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div
                  className="h-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition hover:bg-white/15"
                >
                  <span className="inline-grid size-9 place-items-center rounded-xl bg-[#f4e9d8]/15 text-[#ffc17f]">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/75">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
