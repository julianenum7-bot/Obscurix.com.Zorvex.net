/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Game } from "../types";
import { X, Maximize2, RotateCcw, Share2, Star } from "lucide-react";
import Rating from "./Rating";
import { useEffect, useState } from "react";
import { getRatings, saveRating } from "../lib/storage";

interface GameViewerProps {
  game: Game | null;
  onClose: () => void;
}

export default function GameViewer({ game, onClose }: GameViewerProps) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (game) {
      const allRatings = getRatings();
      setRating(allRatings[game.id] || 0);
    }
  }, [game]);

  const handleRate = (newRating: number) => {
    if (game) {
      saveRating(game.id, newRating);
      setRating(newRating);
      // Optional: Dispatch event to notify App to refresh
      window.dispatchEvent(new Event("nexus_rating_updated"));
    }
  };

  if (!game) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-6xl h-full flex flex-col bg-[#050505] brutalist-border"
        >
          {/* Toolbar */}
          <div className="h-14 border-b-2 border-white flex items-center justify-between px-6 bg-[#111]">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-[#00FF00]">EXEC//GAME_MODE</span>
              <h2 className="font-display text-2xl uppercase tracking-tighter">{game.title}</h2>
              <div className="hidden sm:flex items-center gap-2 ml-4">
                <span className="font-mono text-[10px] text-white/40 uppercase">Your Rating:</span>
                <Rating value={rating} onChange={handleRate} />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                title="Refresh"
                onClick={() => {
                  const iframe = document.getElementById('game-iframe') as HTMLIFrameElement;
                  if (iframe) iframe.src = iframe.src;
                }}
                className="hover:text-[#00FF00] transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button title="Full Screen" className="hover:text-[#00F0FF] transition-colors">
                <Maximize2 className="w-5 h-5" />
              </button>
              <button title="Share" className="hover:text-[#FF00E5] transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <div className="w-[2px] h-6 bg-white/20 mx-2" />
              <button 
                onClick={onClose}
                className="hover:text-red-500 transition-colors flex items-center gap-2 font-display bg-white text-black px-3 h-8 brutalist-shadow"
              >
                <X className="w-5 h-5" />
                <span>CLOSE</span>
              </button>
            </div>
          </div>

          {/* Game Viewport */}
          <div className="flex-1 bg-black relative">
            <iframe 
              id="game-iframe"
              src={game.url}
              className="w-full h-full border-none"
              title={game.title}
              sandbox="allow-scripts allow-same-origin allow-forms"
              allowFullScreen
            />
          </div>

          {/* Footer Info */}
          <div className="h-12 border-t-2 border-white/10 flex items-center justify-between px-6 font-mono text-[10px] text-white/40">
            <div className="flex gap-4">
              <span>SOURCE: {new URL(game.url).hostname}</span>
              <span>ID: {game.id}</span>
            </div>
            <div className="flex items-center gap-2 animate-pulse">
              <div className="w-2 h-2 bg-[#00FF00] rounded-full" />
              <span>LIVE_CONNECTION_ESTABLISHED</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
