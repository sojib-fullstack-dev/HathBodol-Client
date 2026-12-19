import { ArrowUpRight, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { homeBenefits } from "../data/home-data";

export default function WhyChooseUs() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="flex flex-col items-start justify-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#e6ede5] text-primary">
            <HeartHandshake aria-hidden="true" size={23} />
          </span>
          <p className="mt-6 text-xs font-bold tracking-[0.18em] text-[#a35f42]">MORE THAN A MARKETPLACE</p>
          <h2 className="mt-3 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.055em] text-foreground sm:text-4xl">
            Good finds feel better when you can trust them.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
            HathBodol is built around real people, useful things, and the confidence to make
            a good deal with your community.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
          >
            Get to know us <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {homeBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Reveal
                key={benefit.title}
                delay={index * 0.06}
                className={index === 4 ? "sm:col-span-2" : ""}
              >
                <article
                  className={`h-full rounded-2xl border border-border p-5 transition hover:border-primary/25 hover:shadow-md ${
                    index === 4 ? "sm:flex sm:items-center sm:gap-5" : ""
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f0eee6] text-primary">
                    <Icon aria-hidden="true" size={19} strokeWidth={1.9} />
                  </span>
                  <div className={index === 4 ? "mt-4 sm:mt-0" : "mt-4"}>
                    <h3 className="font-semibold tracking-tight text-foreground">{benefit.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
