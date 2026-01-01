import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  shape: 'circle' | 'square' | 'star';
}

const colors = [
  'hsl(45, 100%, 60%)',   // gold
  'hsl(340, 80%, 65%)',   // rose
  'hsl(30, 100%, 70%)',   // accent
  'hsl(280, 100%, 70%)',  // purple glow
  'hsl(45, 100%, 75%)',   // gold light
  'hsl(340, 70%, 80%)',   // rose light
];

const Confetti = () => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const generatePieces = () => {
      const newPieces: ConfettiPiece[] = [];
      for (let i = 0; i < 50; i++) {
        newPieces.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 3 + Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 8 + Math.random() * 12,
          shape: ['circle', 'square', 'star'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'star',
        });
      }
      setPieces(newPieces);
    };

    generatePieces();
  }, []);

  const renderShape = (piece: ConfettiPiece) => {
    const baseStyle = {
      backgroundColor: piece.color,
      width: piece.size,
      height: piece.size,
    };

    if (piece.shape === 'circle') {
      return <div style={{ ...baseStyle, borderRadius: '50%' }} />;
    }
    if (piece.shape === 'square') {
      return <div style={{ ...baseStyle, borderRadius: '2px' }} />;
    }
    // Star shape
    return (
      <div
        style={{
          width: piece.size,
          height: piece.size,
          color: piece.color,
          fontSize: piece.size,
          lineHeight: 1,
        }}
      >
        ✦
      </div>
    );
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          {renderShape(piece)}
        </div>
      ))}
    </div>
  );
};

export default Confetti;
