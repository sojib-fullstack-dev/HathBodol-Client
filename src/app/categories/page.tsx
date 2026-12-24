import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CategoryDirectory from "@/features/listings/components/category-directory";

export default function CategoriesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <CategoryDirectory />
      </main>
      <Footer />
    </>
  );
}
