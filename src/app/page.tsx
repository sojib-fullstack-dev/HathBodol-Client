
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CategoriesSection from "@/features/home/components/categories-section";
import FeaturedListings from "@/features/home/components/featured-listings";
import FinalCta from "@/features/home/components/final-cta";
import HeroSection from "@/features/home/components/hero-section";
import HowItWorks from "@/features/home/components/how-it-works";
import TestimonialsSection from "@/features/home/components/testimonials-section";
import WhyChooseUs from "@/features/home/components/why-choose-us";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <FeaturedListings />
        <HowItWorks />
        <WhyChooseUs />
        <TestimonialsSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}