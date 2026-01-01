const Footer = () => {
  return (
    <footer className="relative py-16 px-4 text-center">
      {/* Divider */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>
      
      {/* Final message */}
      <div className="max-w-2xl mx-auto">
        <p className="font-display text-2xl md:text-3xl text-foreground mb-4">
          Happy Birthday & Happy New Year! 🎉
        </p>
        <p className="text-muted-foreground font-light">
          May 2025 bring you everything your heart desires
        </p>
        
        {/* Decorative emojis */}
        <div className="flex justify-center gap-3 mt-8 text-3xl">
          <span>🎂</span>
          <span>🎁</span>
          <span>🎊</span>
          <span>🌟</span>
          <span>💫</span>
        </div>
      </div>
      
      {/* Made with love */}
      <p className="mt-12 text-sm text-muted-foreground/50">
        Made with 💖 for Sis
      </p>
    </footer>
  );
};

export default Footer;
