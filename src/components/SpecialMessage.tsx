const SpecialMessage = () => {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
          <span className="text-3xl">✨</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
        </div>
        
        {/* Main message */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-rose/5 to-gold/5 blur-3xl" />
          <div className="relative bg-card/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gold/20">
            <h3 className="font-display text-3xl md:text-4xl text-foreground mb-6 italic">
              "To the most amazing sister"
            </h3>
            <p className="text-lg md:text-xl text-foreground/80 font-light leading-relaxed mb-8">
              On this beautiful day, as the world prepares to welcome a new year, 
              we celebrate the most wonderful gift — <span className="text-gold font-medium">you</span>!
              <br /><br />
              Your smile lights up every room, your kindness touches every heart, 
              and your spirit inspires everyone around you.
              <br /><br />
              May this birthday bring you as much happiness as you bring to others.
            </p>
            <div className="flex justify-center gap-4 text-4xl">
              <span className="animate-float" style={{ animationDelay: '0s' }}>🎈</span>
              <span className="animate-float" style={{ animationDelay: '0.2s' }}>💝</span>
              <span className="animate-float" style={{ animationDelay: '0.4s' }}>🎈</span>
            </div>
          </div>
        </div>
        
        {/* Signature */}
        <div className="mt-12">
          <p className="font-script text-2xl md:text-3xl text-rose">
            With so much of love and care
          </p>
          <p className="text-muted-foreground mt-2">
            ❤️ Your Bro ❤️
          </p>
        </div>
      </div>
    </section>
  );
};

export default SpecialMessage;
