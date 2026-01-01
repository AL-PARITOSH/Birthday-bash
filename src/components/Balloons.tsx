const balloonColors = [
  'from-rose to-rose-light',
  'from-gold to-gold-light',
  'from-purple-glow to-secondary',
  'from-accent to-gold-light',
];

const Balloons = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-balloon"
          style={{
            left: `${10 + i * 12}%`,
            bottom: '-20%',
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${4 + i * 0.3}s`,
          }}
        >
          <div className="relative">
            {/* Balloon */}
            <div
              className={`w-16 h-20 md:w-20 md:h-24 rounded-full bg-gradient-to-b ${balloonColors[i % balloonColors.length]} opacity-80`}
              style={{
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              }}
            />
            {/* Knot */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-muted" />
            {/* String */}
            <div className="absolute -bottom-20 left-1/2 w-px h-20 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Balloons;
