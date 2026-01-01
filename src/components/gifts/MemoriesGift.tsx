import img1 from "../../assets/1.jpeg";
import img2 from "../../assets/2.jpeg";
import img3 from "../../assets/3.jpeg";
import img4 from "../../assets/4.jpeg";
import img5 from "../../assets/5.jpeg";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MemoriesGiftProps {
  onClose: () => void;
}

const memories = [
  {
    image: `${img1}?w=600&h=400&fit=crop`,
    caption: 'Happy Birthday Sushree!!! 🎂💖',
  },
  {
    image: `${img2}?w=600&h=400&fit=crop`,
    caption: 'Happy birthday dear sis!!! 🌸✨',
  },
  {
    image: `${img3}?w=600&h=400&fit=crop`,
    caption: 'To the most beautiful soul — Happy Birthday Sushree 💕',
  },
  {
    image: `${img4}?w=600&h=400&fit=crop`,
    caption: 'Cheers to you and your lovely smile — Happy Birthday 🎉',
  },
  {
    image: `${img5}?w=600&h=400&fit=crop`,
    caption: 'Forever proud of you, my sister — Happy Birthday 💝',
  },
];


const MemoriesGift = ({ onClose }: MemoriesGiftProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md"
    >
      <div className="relative w-full max-w-4xl">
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
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center font-display text-3xl md:text-4xl text-gold mb-8"
        >
          ✨ Birthday Girl ✨
        </motion.h2>

        {/* Image carousel */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-card border-2 border-gold/30">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={memories[currentIndex].image}
              alt={memories[currentIndex].caption}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Navigation arrows */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/50 hover:bg-background/70 text-foreground"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/50 hover:bg-background/70 text-foreground"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Caption */}
          <motion.div
            key={`caption-${currentIndex}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent"
          >
            <p className="text-center text-foreground font-script text-xl md:text-2xl">
              {memories[currentIndex].caption}
            </p>
          </motion.div>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {memories.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-gold scale-125'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Instructions */}
        <p className="text-center text-muted-foreground text-sm mt-4">
          Click arrows or dots to navigate through memories
        </p>
      </div>
    </motion.div>
  );
};

export default MemoriesGift;
