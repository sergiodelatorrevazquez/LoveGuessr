import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const customIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapClickHandlerProps {
  onMapClick: (lat: number, lng: number) => void;
  guess: [number, number] | null;
}

function MapClickHandler({ onMapClick, guess }: MapClickHandlerProps) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });

  return guess ? <Marker position={guess} icon={customIcon} /> : null;
}

interface GameProps {
  photo: string;
  roundNumber: number;
  totalRounds: number;
  onGuess: (lat: number, lng: number) => void;
}

export default function Game({ photo, roundNumber, totalRounds, onGuess }: GameProps) {
  const [guess, setGuess] = useState<[number, number] | null>(null);
  const [isMapExpanded, setIsMapExpanded] = useState(false);

  useEffect(() => {
    setGuess(null);
    setIsMapExpanded(false);
  }, [photo]);

  const handleMapClick = (lat: number, lng: number) => {
    setGuess([lat, lng]);
  };

  const handleConfirm = () => {
    if (guess) {
      onGuess(guess[0], guess[1]);
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src={photo}
          alt="Pista"
          className="w-full h-full object-cover"
        />

      </motion.div>

      <div className="absolute top-0 left-0 right-0 z-20 p-4">
        <motion.div
          className="inline-block bg-card/80 backdrop-blur-md rounded-xl px-4 py-2 border border-white/10"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-primary font-bold">Ronda {roundNumber}</span>
          <span className="text-text-muted"> / {totalRounds}</span>
        </motion.div>
      </div>

      <div
        className="absolute bottom-6 right-6 z-20 cursor-pointer"
        onClick={() => setIsMapExpanded(true)}
      >
        <motion.div
          className="rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-card/90 backdrop-blur-xl w-80 aspect-video"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.4 }}
        >
          <MapContainer
            center={[20, 0]}
            zoom={0}
            minZoom={0}
            maxZoom={10}
            maxBounds={[[-85, -180], [85, 180]]}
            maxBoundsViscosity={1.0}
            style={{ height: '100%', width: '100%' }}
            zoomControl={false}
            scrollWheelZoom={false}
            dragging={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
          </MapContainer>
        </motion.div>
        <p className="text-center text-xs text-white/50 mt-1">Toca para ampliar</p>
      </div>

      <AnimatePresence>
        {isMapExpanded && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col items-center justify-center bg-darker/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMapExpanded(false)}
          >
            <motion.div
              className="w-full max-w-4xl mx-4 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl aspect-video max-h-[85vh]"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              transition={{ type: 'spring', bounce: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <MapContainer
                center={[20, 0]}
                zoom={2}
                minZoom={2}
                maxZoom={10}
                maxBounds={[[-85, -180], [85, 180]]}
                maxBoundsViscosity={1.0}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <MapClickHandler onMapClick={handleMapClick} guess={guess} />
              </MapContainer>
            </motion.div>

            <motion.div
              className="flex gap-4 mt-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ delay: 0.1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsMapExpanded(false)}
                className="px-8 py-3 rounded-xl font-semibold text-sm bg-card-light text-text border border-white/10 hover:bg-card transition-all hover:scale-105"
              >
                Volver a la foto
              </button>
              <button
                onClick={handleConfirm}
                disabled={!guess}
                className={`px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  guess
                    ? 'bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-lg hover:shadow-primary/30 hover:scale-105 cursor-pointer'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                Confirmar 🎯
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
