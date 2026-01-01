interface WishCardProps {
  wish: string;
  emoji: string;
  delay: string;
}

const WishCard = ({ wish, emoji, delay }: WishCardProps) => {
  return (
    <div
      className={`group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-gold/20 
                  hover:border-gold/50 transition-all duration-500 hover:scale-105 hover:glow-gold
                  opacity-0 animate-fade-in-up ${delay}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-rose/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">
        <span className="text-4xl mb-4 block">{emoji}</span>
        <p className="text-foreground/90 font-light leading-relaxed">{wish}</p>
      </div>
    </div>
  );
};

export default WishCard;
