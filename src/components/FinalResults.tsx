import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RoundResult {
  photo: string;
  percentage: number;
  distance: number;
}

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

interface FinalResultsProps {
  results: RoundResult[];
  allPhotos?: string[];
  confetti?: boolean;
}

const confettiColors = ['#e91e63', '#ff6f00', '#00bcd4', '#4caf50', '#9c27b0', '#ffeb3b', '#f44336'];

export default function FinalResults({ results, allPhotos, confetti }: FinalResultsProps) {
  const photos = allPhotos || results.map(r => r.photo);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <>
      {confetti && (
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
    <div className="h-screen flex flex-col gap-3 p-3">
      <motion.div
        className="flex-[0_0_auto]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="bg-card/80 backdrop-blur-xl rounded-3xl p-4 shadow-2xl border border-white/10"
          initial={{ scale: 0.8, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', bounce: 0.4 }}
        >
          <div className="text-center">
            <motion.div
              className="text-6xl mb-2"
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              🧳
            </motion.div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-1">
              Nos vamos a... ¡Madeira!
            </h1>
            <p className="text-lg text-text">Prepara la maleta que nos vamos!</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="flex-1 min-h-0"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="bg-card/60 backdrop-blur-lg rounded-2xl border border-white/10 h-full overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="w-full h-full"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.25 }}
            >
              <img
                src={photos[currentIndex]}
                alt={`Foto ${currentIndex + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {photos.length > 1 && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                ←
              </button>
              <button
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                →
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex ? 'bg-primary w-6' : 'bg-white/30 w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
    </>
  );
}
