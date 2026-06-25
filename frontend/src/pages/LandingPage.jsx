import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      <HeroSection />

      <section className="features">

        <FeatureCard
          title="Career Guidance"
          description="Personalized career recommendations."
        />

        <FeatureCard
          title="Practice Tests"
          description="Improve your coding and aptitude skills."
        />

        <FeatureCard
          title="Expert Mentors"
          description="Learn from industry professionals."
        />

      </section>

      <TestimonialSection />

      <CTABanner />

      <Footer />
    </>
  );
}

export default LandingPage;