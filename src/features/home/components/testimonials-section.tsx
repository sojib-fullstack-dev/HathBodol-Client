import { Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { homeTestimonials } from "../data/home-data";

export default function TestimonialsSection() {
  return (
    <section className="bg-[#f0eee6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#a35f42]">GOOD WORDS TRAVEL</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
                A little love from the community
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Small stories about finding, sharing, and making room for what comes next.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3">
          {homeTestimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08} className="h-full">
              <figure
                className="flex h-full flex-col rounded-2xl border border-black/5 bg-background p-5 sm:p-6"
              >
              <div
                role="img"
                aria-label="5 out of 5 stars"
                className="flex gap-1 text-[#ba704c]"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} aria-hidden="true" size={15} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-7 text-foreground">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-[#e6ede5] text-xs font-bold text-primary"
                >
                  {testimonial.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{testimonial.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {testimonial.detail}
                  </span>
                </span>
              </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Community stories shown here are sample content for the initial design.
        </p>
      </div>
    </section>
  );
}
