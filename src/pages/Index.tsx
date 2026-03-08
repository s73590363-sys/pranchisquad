import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import MemoriesGrid from "@/components/MemoriesGrid";
import MemberShowcase from "@/components/MemberShowcase";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <MemoriesGrid />
      <MemberShowcase />
      <Footer />
    </div>
  );
};

export default Index;
