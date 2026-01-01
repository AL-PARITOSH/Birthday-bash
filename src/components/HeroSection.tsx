import { Link } from 'react-router-dom';
import { Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BirthdayCake from './BirthdayCake';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(270 50% 15%) 0%, hsl(270 50% 5%) 70%)',
        }}
      />
      
      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto">
        {/* Pre-title */}
        <p className="text-gold font-script text-2xl md:text-3xl mb-4 opacity-0 animate-fade-in-up">
          ✨ Happy Birthday ✨
        </p>
        
        {/* Main name */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6 opacity-0 animate-fade-in-up delay-200">
          <span className="text-gradient">Sushree</span>
        </h1>
        
        {/* Cake */}
        <div className="my-8 opacity-0 animate-scale-in delay-400">
          <BirthdayCake />
        </div>
        
        {/* Date badge */}
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card/50 backdrop-blur-sm border border-gold/30 mb-8 opacity-0 animate-fade-in-up delay-500">
          <span className="text-2xl">🎉</span>
          <span className="text-lg text-foreground/90 font-light">December 31st, 2025</span>
          <span className="text-2xl">🎊</span>
        </div>
        
        {/* Message */}
        <p className="text-xl md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up delay-600">
          Wishing you a day as <span className="text-gold font-medium">magical</span> and{' '}
          <span className="text-rose font-medium">special</span> as you are!
        </p>
        
        {/* New Year connection */}
        <div className="mt-12 opacity-0 animate-fade-in-up delay-700">
          <p className="font-script text-xl md:text-2xl text-gold-light">
            Born on the last day of the year — 
            <br className="md:hidden" />
            <span className="text-rose-light"> the universe saved the best for last! </span>
            🌟
          </p>
        </div>

        {/* Open Gifts CTA */}
        <div className="mt-12 opacity-0 animate-scale-in delay-800">
          <Link to="/gifts">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-gold via-rose to-accent text-primary-foreground font-semibold text-lg px-8 py-6 rounded-full shadow-[0_0_40px_hsl(var(--gold)/0.4)] hover:shadow-[0_0_60px_hsl(var(--gold)/0.6)] transition-all duration-300 hover:scale-105"
            >
              <Gift className="w-5 h-5 mr-2" />
              Open Your Gifts
              <span className="ml-2">🎁</span>
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in-up delay-800">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-sm">Scroll for wishes</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-gold rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
