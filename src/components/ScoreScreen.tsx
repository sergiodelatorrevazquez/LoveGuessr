import { motion } from 'framer-motion';

interface ScoreScreenProps {
  percentage: number;
  distance: number;
  onNext: () => void;
  isLastRound: boolean;
  onSeeResults: () => void;
  onPerfectScore: () => void;
}

function getScoreMessage(percentage: number): string {
  if (percentage === 100) return '¡Dios, has dado en el clavo! 🎯';
  if (percentage >= 90) return '¡Increíble! ¡Casi lo clavaste! 🎯';
  if (percentage >= 75) return '¡Muy bien! ¡Estuviste muy cerca! 🔥';
  if (percentage >= 50) return '¡Nada mal! ¡Buen intento! 👏';
  if (percentage >= 25) return 'Hmm... podría estar mejor 😅';
  return '¡Ups! Ese sitio no es ni de lejos 😂';
}

export default function ScoreScreen({
  percentage,
  distance,
  onNext,
  isLastRound,
  onSeeResults,
  onPerfectScore,
}: ScoreScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <motion.div
          className="bg-card/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.4, duration: 0.6 }}
        >
          <motion.div
            className="text-center mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-text">Resultado</h2>
          </motion.div>

          <motion.div
            className="flex justify-center mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', bounce: 0.5 }}
          >
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#1a2744"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - percentage / 100) }}
                  transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e91e63" />
                    <stop offset="100%" stopColor="#ff6f00" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                  className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {percentage}%
                </motion.span>
                <motion.span
                  className="text-sm text-text-muted"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  a {distance < 100 ? `${Math.round(distance * 10) / 10} km` : `${Math.round(distance)} km`}
                </motion.span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-lg font-semibold text-text">
              {getScoreMessage(percentage)}
            </p>
          </motion.div>

          <motion.div
            className="space-y-3"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {percentage === 100 ? (
              <motion.button
                onClick={onPerfectScore}
                className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-accent to-secondary animate-pulse hover:shadow-lg hover:shadow-accent/30 transition-all hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ¡Descubrir destino! 🎉
              </motion.button>
            ) : isLastRound ? (
              <motion.button
                onClick={onSeeResults}
                className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-accent to-blue-600 hover:shadow-lg hover:shadow-accent/30 transition-all hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continuar 🏆
              </motion.button>
            ) : (
              <motion.button
                onClick={onNext}
                className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Siguiente foto →
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
