import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FunFactsGiftProps {
  onClose: () => void;
}

const funFacts = [
  {
    emoji: '✨',
    title: 'Absolutely Charming',
    description: "There's something magical about your presence. You light up every room you walk into with your natural charm and grace. People are drawn to your positive energy like moths to a flame!",
  },
  {
    emoji: '💛',
    title: 'Heart of Gold',
    description: "Your kindness knows no bounds. You're always there for others, offering a helping hand, a listening ear, or just a warm smile. Your goodness inspires everyone around you.",
  },
  {
    emoji: '🤝',
    title: 'The Best Friend',
    description: "Making friends comes naturally to you. Your friendly nature and genuine interest in others make people feel valued and appreciated. You're the friend everyone wishes they had!",
  },
  {
    emoji: '🎭',
    title: 'Multi-Talented Star',
    description: "Whether it's dancing in flashmobs or taking on new challenges, you embrace everything with enthusiasm. Your talents are as diverse as they are impressive!",
  },
  {
    emoji: '🌟',
    title: 'Natural Leader',
    description: "You have this incredible ability to bring people together and inspire them. Your confidence and warmth make others want to follow your lead.",
  },
  {
    emoji: '😊',
    title: 'Contagious Smile',
    description: "Your smile is literally contagious! It's impossible to be in a bad mood when you're around. You spread happiness wherever you go!",
  },
  {
    emoji: '🦋',
    title: 'Born on a Special Day',
    description: "December 31st - the universe made you the grand finale of the year! As the world celebrates, they're also celebrating you. How special is that?",
  },
  {
    emoji: '💪',
    title: 'Incredibly Strong',
    description: "Behind that sweet smile is a fierce warrior. You face challenges with courage and grace, inspiring everyone with your resilience and determination.",
  },
];

const FunFactsGift = ({ onClose }: FunFactsGiftProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([0]);

  const nextFact = () => {
    if (currentIndex < funFacts.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      if (!revealed.includes(next)) {
        setRevealed([...revealed, next]);
      }
    }
  };

  const goToFact = (index: number) => {
    if (revealed.includes(index)) {
      setCurrentIndex(index);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md"
    >
      <div className="relative w-full max-w-2xl">
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute -top-12 right-0 text-foreground/70 hover:text-foreground z-10"
        >
          <X className="w-6 h-6" />
        </Button>

        {/* Title */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-3xl md:text-4xl text-accent flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8" />
            Fun Facts About Sushree
            <Sparkles className="w-8 h-8" />
          </h2>
          <p className="text-muted-foreground mt-2">
            Discover what makes you absolutely amazing!
          </p>
        </motion.div>

        {/* Fact card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-br from-accent/20 to-gold/10 rounded-3xl border-2 border-accent/30 p-8 md:p-12 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-6xl md:text-7xl block mb-6"
            >
              {funFacts[currentIndex].emoji}
            </motion.span>

            <h3 className="font-display text-2xl md:text-3xl text-gold mb-4">
              {funFacts[currentIndex].title}
            </h3>

            <p className="text-foreground/80 text-lg leading-relaxed">
              {funFacts[currentIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          {/* Dots */}
          <div className="flex gap-2">
            {funFacts.map((_, index) => (
              <button
                key={index}
                onClick={() => goToFact(index)}
                disabled={!revealed.includes(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-accent scale-125'
                    : revealed.includes(index)
                    ? 'bg-muted-foreground/50 hover:bg-muted-foreground/70'
                    : 'bg-muted-foreground/20'
                }`}
              />
            ))}
          </div>

          {/* Next button */}
          {currentIndex < funFacts.length - 1 ? (
            <Button
              onClick={nextFact}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Next Fact
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-accent font-script text-xl"
            >
              You're simply amazing! 💫
            </motion.p>
          )}
        </div>

        {/* Counter */}
        <p className="text-center text-muted-foreground text-sm mt-4">
          Fact {currentIndex + 1} of {funFacts.length}
        </p>
      </div>
    </motion.div>
  );
};

export default FunFactsGift;
