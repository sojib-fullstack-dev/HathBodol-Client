import type { ReactNode } from "react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function PublicInfoPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a35f42]">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            {description}
          </p>
          <div className="mt-10 space-y-8 text-sm leading-7 text-[#526157]">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
