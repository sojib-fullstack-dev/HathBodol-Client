import { Reveal } from "@/components/motion/reveal";
import { howItWorksSteps } from "../data/home-data";

export default function HowItWorks() {
  return (
    <section className="bg-[#f0eee6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-[#a35f42]">GOOD DEALS, MADE SIMPLE</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
              Good things happen in four steps
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              From first hello to a happy new owner, we keep the journey clear.
            </p>
          </div>
        </Reveal>

        <ol className="mt-10 grid gap-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {howItWorksSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="relative">
                <Reveal delay={index * 0.08}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                    </span>
                    <span className="text-xs font-bold tracking-[0.14em] text-[#a35f42]">
                      STEP {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </Reveal>
                {step.number !== "04" && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-6 hidden h-px w-10 border-t border-dashed border-primary/30 lg:block xl:w-16"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
