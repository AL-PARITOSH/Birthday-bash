const BirthdayCake = () => {
  return (
    <div className="relative animate-float">
      <div className="text-8xl md:text-9xl">🎂</div>
      {/* Candle glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-gold rounded-full blur-xl animate-pulse-glow" />
    </div>
  );
};

export default BirthdayCake;
