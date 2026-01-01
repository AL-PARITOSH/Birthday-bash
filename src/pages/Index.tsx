import Confetti from '@/components/Confetti';
import Sparkles from '@/components/Sparkles';
import Balloons from '@/components/Balloons';
import HeroSection from '@/components/HeroSection';
import WishesSection from '@/components/WishesSection';
import SpecialMessage from '@/components/SpecialMessage';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Background effects */}
      <Sparkles />
      <Balloons />
      <Confetti />
      
      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <WishesSection />
        <SpecialMessage />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
