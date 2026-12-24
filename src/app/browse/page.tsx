import { Suspense } from "react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import BrowseListingsView from "@/features/listings/components/browse-listings-view";

export default function BrowsePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-5 py-14 text-sm text-muted-foreground sm:px-6">
              Loading listings...
            </div>
          }
        >
          <BrowseListingsView />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
