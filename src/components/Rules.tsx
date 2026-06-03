import { motion } from 'framer-motion';

interface RulesProps {
  onStart: () => void;
}

export default function Rules({ onStart }: RulesProps) {
  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-darker"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-secondary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </motion.div>

      <motion.div
        className="relative z-10 w-full max-w-lg"
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: -30 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
      >
        <div className="bg-card/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-2xl border border-white/10">
          <div className="text-center mb-8">
            <motion.div
              className="text-5xl mb-4"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              🌍
            </motion.div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              ¿Cómo se juega?
            </h2>
          </div>

          <div className="space-y-5 mb-8">
            <motion.div
              className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">📸</span>
              <div>
                <h3 className="font-semibold text-text mb-1">1. Observa la foto</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Te mostraremos una foto de un lugar increíble. Tu misión es descubrir dónde está.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">🗺️</span>
              <div>
                <h3 className="font-semibold text-text mb-1">2. Coloca tu marcador</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Amplía el mapa y pincha en el lugar exacto donde creas que se tomó la foto.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">📊</span>
              <div>
                <h3 className="font-semibold text-text mb-1">3. Puntuación</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Según lo cerca que estés, ganarás más o menos puntos. ¡Acierta y llévate el 100%!
                </p>
              </div>
            </motion.div>
          </div>

          <motion.button
            onClick={onStart}
            className="w-full py-4 px-6 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 active:scale-95"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ¡Empezar a jugar! 🚀
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
