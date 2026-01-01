import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import GiftBox from '@/components/GiftBox';
import MemoriesGift from '@/components/gifts/MemoriesGift';
import LetterGift from '@/components/gifts/LetterGift';
import FunFactsGift from '@/components/gifts/FunFactsGift';
import Sparkles from '@/components/Sparkles';

type GiftType = 'memories' | 'letter' | 'funfacts' | null;

const Gifts = () => {
  const [openedGifts, setOpenedGifts] = useState<string[]>([]);
  const [currentGift, setCurrentGift] = useState<GiftType>(null);

  const handleOpenGift = (giftId: string, giftType: GiftType) => {
    if (!openedGifts.includes(giftId)) {
      setOpenedGifts([...openedGifts, giftId]);
    }
    setCurrentGift(giftType);
  };

  const handleCloseGift = () => {
    setCurrentGift(null);
  };

  const isGiftUnlocked = (giftIndex: number) => {
    if (giftIndex === 0) return true;
    return openedGifts.length >= giftIndex;
  };

  const gifts = [
    { id: 'memories', emoji: '📸', title: 'Precious Memories', color: 'gold' as const, type: 'memories' as GiftType },
    { id: 'letter', emoji: '💌', title: 'A Letter For You', color: 'rose' as const, type: 'letter' as GiftType },
    { id: 'funfacts', emoji: '⭐', title: 'Why You Shine', color: 'accent' as const, type: 'funfacts' as GiftType },
  ];

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <Sparkles />
      
      {/* Background gradient */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(270 50% 12%) 0%, hsl(270 50% 5%) 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4 md:p-6">
          <Link to="/">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl md:text-6xl text-gradient mb-4">
              Your Birthday Surprises
            </h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Click on each gift to unwrap your special surprises! 
              <span className="block text-sm mt-2 text-gold">
                ✨ Open them one at a time ✨
              </span>
            </p>
          </motion.div>

          {/* Gift boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 max-w-4xl w-full px-4">
            {gifts.map((gift, index) => (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <GiftBox
                  emoji={gift.emoji}
                  title={gift.title}
                  color={gift.color}
                  isLocked={!isGiftUnlocked(index)}
                  onClick={() => handleOpenGift(gift.id, gift.type)}
                />
                {openedGifts.includes(gift.id) && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-sm text-green-400 mt-10"
                  >
                    ✓ Opened
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Progress indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground">
              Gifts opened: <span className="text-gold font-semibold">{openedGifts.length}</span> / {gifts.length}
            </p>
            {openedGifts.length === gifts.length && (
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-rose font-script text-2xl mt-4"
              >
                🎉 You've unwrapped all your gifts! 🎉
              </motion.p>
            )}
          </motion.div>
        </main>
      </div>

      {/* Gift content modals */}
      <AnimatePresence>
        {currentGift === 'memories' && <MemoriesGift onClose={handleCloseGift} />}
        {currentGift === 'letter' && <LetterGift onClose={handleCloseGift} />}
        {currentGift === 'funfacts' && <FunFactsGift onClose={handleCloseGift} />}
      </AnimatePresence>
    </div>
  );
};

export default Gifts;
