import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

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
        <div className="relative z-10 max-w-2xl">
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
        </div>
      </div>
    </section>
  );
}
