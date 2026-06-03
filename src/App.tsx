import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Login from './components/Login';
import Rules from './components/Rules';
import Game from './components/Game';
import ScoreScreen from './components/ScoreScreen';
import RevealScreen from './components/RevealScreen';
import FinalResults from './components/FinalResults';
import { locations } from './data/locations';
import { Location } from './types';
import 'leaflet/dist/leaflet.css';

const TARGET_LAT = 32.65111;
const TARGET_LNG = -16.909722;

interface RoundResult {
  photo: string;
  percentage: number;
  distance: number;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

type Phase = 'login' | 'rules' | 'playing' | 'score' | 'reveal' | 'results';

export default function App() {
  const [phase, setPhase] = useState<Phase>('login');
  const [currentRound, setCurrentRound] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [shuffledLocations, setShuffledLocations] = useState<Location[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const MAX_ROUNDS = Math.min(5, locations.length);

  const startGame = useCallback(() => {
    const shuffled = [...locations].sort(() => Math.random() - 0.5).slice(0, MAX_ROUNDS);
    setShuffledLocations(shuffled);
    setCurrentRound(0);
    setResults([]);
    setPhase('playing');
  }, []);

  const handleGuess = useCallback((lat: number, lng: number) => {
    const distance = calculateDistance(lat, lng, TARGET_LAT, TARGET_LNG);
    const percentage = Math.max(0, Math.round((1 - distance / 5000) * 100));
    const photo = shuffledLocations[currentRound].photo;

    setResults((prev) => [
      ...prev,
      {
        photo,
        percentage,
        distance,
      },
    ]);
    setPhase('score');
  }, [shuffledLocations, currentRound]);

  const nextRound = useCallback(() => {
    if (currentRound + 1 >= shuffledLocations.length) {
      setPhase('reveal');
    } else {
      setCurrentRound((prev) => prev + 1);
      setPhase('playing');
    }
  }, [currentRound, shuffledLocations.length]);

  const goToResults = useCallback(() => {
    setShowConfetti(false);
    setPhase('results');
  }, []);

  const goToRules = useCallback(() => {
    setPhase('rules');
  }, []);

  const goToFinalReveal = useCallback(() => {
    setShowConfetti(true);
    setPhase('results');
  }, []);

  const playAgain = useCallback(() => {
    setPhase('login');
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-darker">
      <AnimatePresence mode="wait">
        {phase === 'login' && (
          <Login key="login" onLogin={goToRules} />
        )}

        {phase === 'rules' && (
          <Rules key="rules" onStart={startGame} />
        )}

        {phase === 'playing' && shuffledLocations[currentRound] && (
          <Game
            key={`game-${currentRound}`}
            photo={shuffledLocations[currentRound].photo}
            roundNumber={currentRound + 1}
            totalRounds={shuffledLocations.length}
            onGuess={handleGuess}
          />
        )}

        {phase === 'score' && results.length > 0 && (
          <ScoreScreen
            key={`score-${currentRound}`}
            percentage={results[results.length - 1].percentage}
            distance={results[results.length - 1].distance}
            onNext={nextRound}
            isLastRound={currentRound + 1 >= shuffledLocations.length}
            onSeeResults={goToResults}
            onPerfectScore={goToFinalReveal}
          />
        )}

        {phase === 'reveal' && results.length > 0 && (
          <RevealScreen
            key={`reveal-${results.length - 1}`}
            photo={results[results.length - 1].photo}
            percentage={results[results.length - 1].percentage}
            onPlayAgain={playAgain}
          />
        )}

        {phase === 'results' && (
          <FinalResults
            key="results"
            results={results}
            allPhotos={shuffledLocations.map(l => l.photo)}
            confetti={showConfetti}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
