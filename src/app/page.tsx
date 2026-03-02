"use client";
import Header from "@/components/sections/header";
import HeroSlider from "@/components/sections/hero-slider";
import MobilePackageHighlights from "@/components/sections/mobile-package-highlights";
import PopularPackages from "@/components/sections/popular-packages";
import BookingForm from "@/components/sections/booking-form";
import Testimonials from "@/components/sections/testimonials";
import WhyChooseUs from "@/components/sections/why-choose-us";
import Accreditations from "@/components/sections/accreditations";
import PresenceMap from "@/components/sections/presence-map";
import LabVideo from "@/components/sections/lab-video";
import FeaturedIn from "@/components/sections/featured-in";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSlider />
      <MobilePackageHighlights />
      <PopularPackages />
      <BookingForm />
      <Testimonials />
      <WhyChooseUs />
      <Accreditations />
      <PresenceMap />
      <LabVideo />
      <FeaturedIn />
      <Footer />
    </main>
  );
}
