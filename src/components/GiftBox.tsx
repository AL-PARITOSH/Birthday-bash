import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GiftBoxProps {
  emoji: string;
  title: string;
  color: 'gold' | 'rose' | 'accent';
  isLocked?: boolean;
  onClick: () => void;
}

const GiftBox = ({ emoji, title, color, isLocked = false, onClick }: GiftBoxProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const colorClasses = {
    gold: 'from-gold/20 to-gold/5 border-gold/40 shadow-[0_0_30px_hsl(var(--gold)/0.3)]',
    rose: 'from-rose/20 to-rose/5 border-rose/40 shadow-[0_0_30px_hsl(var(--rose)/0.3)]',
    accent: 'from-accent/20 to-accent/5 border-accent/40 shadow-[0_0_30px_hsl(var(--accent)/0.3)]',
  };

  const ribbonColors = {
    gold: 'bg-gold',
    rose: 'bg-rose',
    accent: 'bg-accent',
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={isLocked}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`relative w-full aspect-square max-w-[280px] mx-auto rounded-2xl 
        bg-gradient-to-br ${colorClasses[color]} border-2 backdrop-blur-sm
        transition-all duration-300 cursor-pointer
        ${isLocked ? 'opacity-40 cursor-not-allowed grayscale' : 'hover:scale-105'}
        disabled:hover:scale-100`}
      whileHover={!isLocked ? { y: -10 } : {}}
      whileTap={!isLocked ? { scale: 0.95 } : {}}
    >
      {/* Ribbon horizontal */}
      <div className={`absolute top-1/2 left-0 right-0 h-4 ${ribbonColors[color]} -translate-y-1/2 opacity-80`} />
      
      {/* Ribbon vertical */}
      <div className={`absolute left-1/2 top-0 bottom-0 w-4 ${ribbonColors[color]} -translate-x-1/2 opacity-80`} />
      
      {/* Bow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <motion.div
          animate={isHovered && !isLocked ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5 }}
          className="text-6xl"
        >
          🎀
        </motion.div>
      </div>

      {/* Gift icon */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <span className="text-4xl">{emoji}</span>
      </div>

      {/* Title */}
      <div className="absolute -bottom-8 left-0 right-0 text-center">
        <span className="text-foreground/90 font-display text-lg">{title}</span>
      </div>

      {/* Lock overlay */}
      {isLocked && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-background/50">
          <span className="text-4xl">🔒</span>
        </div>
      )}

      {/* Sparkle effect on hover */}
      <AnimatePresence>
        {isHovered && !isLocked && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ delay: i * 0.05 }}
                className="absolute text-xl"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
              >
                ✨
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default GiftBox;
