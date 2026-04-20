import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrendingListings } from "@/components/TrendingListings";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Destinations } from "@/components/Destinations";
import { RecommendedTours } from "@/components/RecommendedTours";
import { Statistics } from "@/components/Statistics";
import { FeaturedGuides } from "@/components/FeaturedGuides";
import { Testimonials } from "@/components/Testimonials";
import { Blog } from "@/components/Blog";
import { ClientLogos } from "@/components/ClientLogos";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrendingListings />
        <WhyChooseUs />
        <Destinations />
        <RecommendedTours />
        <Statistics />
        <FeaturedGuides />
        <Testimonials />
        <Blog />
        <ClientLogos />
      </main>
      <Footer />
    </>
  );
}
