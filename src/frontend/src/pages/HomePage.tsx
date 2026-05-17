import AppointmentSection from "@/components/AppointmentSection";
import CTASection from "@/components/CTASection";
import CelebritySection from "@/components/CelebritySection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MapSection from "@/components/MapSection";
import ReviewsSection from "@/components/ReviewsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <CelebritySection />
      <ReviewsSection />
      <FAQSection />
      <MapSection />
      <AppointmentSection />
      <CTASection />
      <Footer />
    </>
  );
}
