import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ParticleProps {
  delay: number;
  x: number;
  color: string;
}

function Particle({ delay, x, color }: ParticleProps) {
  return (
    <motion.div
      className="absolute w-3 h-3 rounded-full"
      style={{ left: `${x}%`, top: '-10px', backgroundColor: color }}
      initial={{ y: -20, opacity: 1, rotate: 0 }}
      animate={{
        y: '110vh',
        opacity: [1, 1, 0],
        rotate: [0, 360, 720],
        x: [0, Math.sin(delay) * 50, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay,
        repeat: Infinity,
        repeatDelay: 2,
      }}
    />
  );
}

interface RevealScreenProps {
  photo: string;
  percentage: number;
  onPlayAgain: () => void;
}

export default function RevealScreen({ photo, percentage, onPlayAgain }: RevealScreenProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (percentage >= 50) {
        setShowConfetti(true);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [percentage]);

  const confettiColors = ['#e91e63', '#ff6f00', '#00bcd4', '#4caf50', '#9c27b0', '#ffeb3b', '#f44336'];

  return (
    <div className="min-h-screen flex flex-col">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <Particle
              key={i}
              delay={Math.random() * 2}
              x={Math.random() * 100}
              color={confettiColors[i % confettiColors.length]}
            />
          ))}
        </div>
      )}

      <div className="flex-1 relative flex items-center justify-center px-4 py-8">
        <motion.img
          src={photo}
          alt="Destino"
          className="w-full max-w-lg rounded-2xl object-cover shadow-2xl"
          style={{ maxHeight: '70vh' }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="flex flex-col items-center pb-8 px-4 gap-4">
        <motion.button
          onClick={onPlayAgain}
          className="w-full max-w-md py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Jugar de nuevo ✨
        </motion.button>
      </div>
    </div>
  );
}
