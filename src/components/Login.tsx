import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SECRET_WORD } from '../data/locations';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === SECRET_WORD) {
      onLogin();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
      >
        <div className="bg-card/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10">
          <motion.div
            className="text-center mb-8"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="text-6xl mb-4">✈️</div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              LoveGuessr
            </h1>
            <p className="text-text-muted mt-2">¿Dónde será nuestro próximo destino?</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="secret" className="block text-sm font-medium text-text-muted mb-2">
                Introduce la palabra secreta
              </label>
              <input
                id="secret"
                type="password"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError(false);
                }}
                className={`w-full px-4 py-3 rounded-xl bg-card-light border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 text-text placeholder-text-muted ${
                  error ? 'border-red-500' : 'border-white/10 focus:border-primary'
                }`}
                placeholder="🔒 Palabra secreta..."
                autoComplete="off"
              />
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-2 text-red-400 text-sm"
                  >
                    Esa no es la palabra correcta... Inténtalo de nuevo 💫
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="submit"
              className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 ${
                shake ? '' : 'hover:scale-105 active:scale-95'
              } bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:shadow-primary/30`}
              animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: shake ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Entrar al juego ✨
            </motion.button>
          </form>

          <motion.p
            className="mt-6 text-center text-xs text-text-muted/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Solo para personas especiales... 💕
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
