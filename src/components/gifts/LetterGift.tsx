import { motion } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LetterGiftProps {
  onClose: () => void;
}

const LetterGift = ({ onClose }: LetterGiftProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl my-8">
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute -top-2 right-0 text-foreground/70 hover:text-foreground z-10"
        >
          <X className="w-6 h-6" />
        </Button>

        {/* Letter container */}
        <motion.div
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative bg-gradient-to-br from-champagne/10 to-rose/5 rounded-3xl border-2 border-rose/30 p-8 md:p-12 shadow-[0_0_60px_hsl(var(--rose)/0.2)]"
        >
          {/* Decorative stamp */}
          <div className="absolute top-4 right-4 md:top-8 md:right-8">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-rose/20 border-2 border-rose/40 flex items-center justify-center rotate-12">
              <Heart className="w-8 h-8 md:w-10 md:h-10 text-rose" />
            </div>
          </div>

          {/* Letter content */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-script text-2xl md:text-3xl text-gold"
            >
              My Dearest Sis,
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-4 text-foreground/90 leading-relaxed"
            >
              <p>
                On this special day, as the world prepares to bid farewell to another year, I want to take a moment to celebrate the most wonderful person I know — <span className="text-rose font-medium">you</span>.
              </p>

              <p>
                You came into this world on the very last day of the year, as if the universe wanted to save its most precious gift for the grand finale. And what a gift you are! ✨
              </p>

              <p>
                Your laughter is like the first melody of a new year — fresh, hopeful, and full of promise. Your kindness touches everyone around you, leaving trails of warmth wherever you go. You have this incredible ability to make ordinary moments feel extraordinary.
              </p>

              <p>
                Remember all those flashmob practices? The late nights, the laughter, the stumbles, and the victories? Those memories are treasures I hold dear. You brought so much joy and energy to every session, making even the tiring practices feel like celebrations.
              </p>

              <p>
                As you step into another beautiful year of your life, I wish you endless happiness, adventures that take your breath away, and dreams that unfold in the most magical ways. May this year bring you everything your heart desires and more.
              </p>

              <p>
                You are loved more than words could ever express. You are cherished, admired, and celebrated — not just today, but every single day.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="pt-6 space-y-2"
            >
              <p className="font-script text-xl text-gold">
                With all my love and warmest wishes,
              </p>
              <p className="font-script text-2xl md:text-3xl text-rose">
                Your loving one 💕
              </p>
            </motion.div>

            {/* Decorative hearts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex justify-center gap-2 pt-4"
            >
              {['💝', '💖', '💗', '💖', '💝'].map((heart, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  className="text-xl"
                >
                  {heart}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LetterGift;
