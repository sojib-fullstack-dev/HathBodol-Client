import Link from "next/link";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="grid min-h-[60vh] place-items-center px-5 py-16 text-center">
        <div className="max-w-lg">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a35f42]">
            404 · Not found
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
            This page has moved on.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            The link may be outdated, or the page may no longer be available.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
