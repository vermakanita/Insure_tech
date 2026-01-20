import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import InsuranceProducts from "@/components/insurance-products";
import WhyInsureTech from "@/components/why-policybazaar";
import PopularCalculators from "@/components/popular-calculators";
import AlsoBuySection from "@/components/also-buy-section";
import TestimonialCarousel from "@/components/blog-carousel-testimonials";
import OurPartners from "@/components/our-partners";
import PBAdvantageSection from "@/components/advantage-section";
import AppSection from "@/components/app-section";
import SupportCarousel from "@/components/support-carousel";
import QuestionHelpSection from "@/components/question-help-section";
import AboutUsSection from "@/components/about-us-section";
import WhyChooseSection from "@/components/why-choose-section";
import WhyChooseInsuranceSection from "@/components/why-choose-insurance";
import InsuranceQuoteSection from "@/components/insurance-quote-section";
import CustomCursor from "@/components/custom-cursor";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* <CustomCursor /> */}
      <Header />
      <HeroSection />
      {/* <InsuranceProducts /> */}
      <AlsoBuySection />
      <WhyInsureTech />
      <SupportCarousel />
      <PopularCalculators />
      <TestimonialCarousel />

      <AboutUsSection />
      <WhyChooseSection />
      {/* <WhyChooseInsuranceSection /> */}
      <InsuranceQuoteSection />
      <PBAdvantageSection />

      <QuestionHelpSection />
      {/* <AppSection /> */}
      <OurPartners />
      <Footer />
    </main>
  );
}
