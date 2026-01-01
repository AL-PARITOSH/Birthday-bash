import WishCard from './WishCard';

const wishes = [
  {
    wish: "May your new year of life bring endless joy, laughter, and all the happiness your heart can hold!",
    emoji: "💖",
  },
  {
    wish: "Wishing you success in everything you do, and may all your dreams come true this year!",
    emoji: "⭐",
  },
  {
    wish: "May you be surrounded by love, good health, and beautiful moments every single day!",
    emoji: "🌸",
  },
  {
    wish: "Here's to new adventures, amazing memories, and a year filled with blessings!",
    emoji: "🎁",
  },
  {
    wish: "May your birthday mark the beginning of your best chapter yet — you deserve it all!",
    emoji: "📖",
  },
  {
    wish: "Cheers to you on this special day! May happiness follow you wherever you go!",
    emoji: "🥂",
  },
];

const WishesSection = () => {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="font-script text-4xl md:text-5xl text-gold mb-4">
            Birthday Wishes
          </h2>
          <p className="text-muted-foreground text-lg">
            With love and warmth for your special day 💫
          </p>
        </div>
        
        {/* Wishes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishes.map((wish, index) => (
            <WishCard
              key={index}
              wish={wish.wish}
              emoji={wish.emoji}
              delay={`delay-${(index + 1) * 100}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WishesSection;
