import Link from "next/link";
import { ArrowRight, ArrowUpRight, Leaf, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-24">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-3.5 py-2 text-xs font-semibold tracking-wide text-primary shadow-sm">
            <Leaf aria-hidden="true" size={15} />
            THE GOOD THINGS MARKETPLACE
          </div>
          <h1 className="mt-7 max-w-[650px] text-[clamp(3.35rem,7.3vw,6.1rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-foreground">
            Pass it on.
            <br />
            <span className="font-serif font-medium italic text-primary">Love it again.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Find thoughtful pre-loved pieces, give your good things a new home, and make
            everyday shopping a little kinder.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register?role=seller"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Start selling <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="/browse"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore listings <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <div className="mt-9 flex items-center gap-3 text-sm text-muted-foreground">
            <span className="grid size-9 place-items-center rounded-full bg-[#e6ede5] text-primary">
              <Sparkles aria-hidden="true" size={17} />
            </span>
            <span>
              <strong className="font-semibold text-foreground">Thoughtful finds.</strong>{" "}
              Closer to home.
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] pb-5 pl-3 sm:pb-7 sm:pl-5">
          <div className="absolute -left-2 top-10 size-24 rounded-full border border-[#d6a17d]/50 sm:-left-5 sm:size-32" />
          <div className="absolute -right-2 top-2 size-14 rounded-full bg-[#e6b07f] sm:-right-1 sm:size-[4.5rem]" />
          <div
            role="img"
            aria-label="A calm, sunlit living room with a comfortable armchair and plants"
            className="relative aspect-[0.92] overflow-hidden rounded-[2rem] bg-[#d8d2c2] bg-cover bg-center shadow-[0_24px_70px_-35px_rgba(27,52,39,0.5)] sm:rounded-[2.5rem]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, transparent 56%, rgba(19, 38, 28, .52) 100%), url('https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=90')",
            }}
          >
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  A second life
                </p>
                <p className="mt-1 text-xl font-medium tracking-tight sm:text-2xl">
                  A first choice.
                </p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 bg-white/15 backdrop-blur-sm">
                <ArrowUpRight aria-hidden="true" size={20} />
              </span>
            </div>
          </div>

          <div className="absolute -left-1 top-[18%] w-[45%] rounded-2xl border border-white/70 bg-white p-2.5 shadow-xl sm:-left-3 sm:p-3">
            <div
              role="img"
              aria-label="A vintage film camera ready for a new owner"
              className="aspect-[1.25] rounded-xl bg-[#ded6c9] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=85')",
              }}
            />
            <div className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-2.5">
              <span className="truncate text-xs font-semibold text-foreground sm:text-sm">
                Made for more memories
              </span>
              <span className="size-2 shrink-0 rounded-full bg-[#d7835f]" />
            </div>
          </div>

          <div className="absolute -bottom-1 right-0 flex items-center gap-3 rounded-2xl border border-border/70 bg-white px-4 py-3 shadow-lg sm:right-2 sm:px-5 sm:py-4">
            <span className="grid size-10 place-items-center rounded-full bg-[#f4e8dd] text-[#a95132]">
              <Leaf aria-hidden="true" size={19} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Keep good things going</p>
              <p className="mt-0.5 text-xs text-muted-foreground">One find at a time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
