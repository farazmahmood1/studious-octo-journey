import BackgroundShapes from "@/components/home/BackgroundShapes";
import Header from "@/components/home/Header";
// Import our new HeroRibbonsSection instead of the regular HeroSection
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import ServicesSection from "@/components/home/ServicesSeciton";
import TrustedInstitutions from "@/components/home/TrustedInstitutions";
import VideoRibbonsSection from "@/components/home/VideoRibbonsSection";
import PricingSection from "@/components/home/PricingSection";
import ROICalculatorSection from "@/components/home/ROICalculatorSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import Footer from "@/components/home/Footer";
import PilotProgramSection from "@/components/home/PilotProgramSection";
import Founder from "@/components/home/Founder";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden">
      {/* Background shapes */}
      <BackgroundShapes />

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Hero Section with Ribbons Effect */}
      <section id="product">
        <VideoRibbonsSection />
      </section>

      {/* Trusted Healthcare Institutions Section */}
      <section id="security">
        <TrustedInstitutions />
      </section>

      {/* How It Works Section */}
      <section id="how-loopiq-works">
        <HowItWorks />
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Pricing Section */}
      {/* <PricingSection /> */}

      <PilotProgramSection />

      {/* ROI Calculator Section */}
      <section id="outcomes">
        <ROICalculatorSection />
      </section>

      {/* Testimonials Section */}

      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      <Founder />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
