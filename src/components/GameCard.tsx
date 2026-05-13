/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Game } from "../types";
import { Play } from "lucide-react";

import Rating from "./Rating";

interface GameCardProps {
  game: Game;
  onClick: (game: Game) => void;
  rating?: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20
    }
  }
};

const GameCard: React.FC<GameCardProps> = ({ game, onClick, rating }) => {
  return (
    <motion.div 
      variants={cardVariants}
      whileHover={{ 
        y: -10, 
        x: -4, 
        boxShadow: "10px 10px 0px #00FF00",
        borderColor: "#00FF00"
      }}
      whileTap={{ scale: 0.98, x: 0, y: 0, boxShadow: "0px 0px 0px #00FF00" }}
      onClick={() => onClick(game)}
      className="group relative bg-[#111] brutalist-border p-3 cursor-pointer transition-all"
    >
      <div className="relative aspect-square overflow-hidden mb-4 border-2 border-white/10 group-hover:border-white transition-colors">
        <img 
          src={game.thumbnail} 
          alt={game.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#00FF00]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full brutalist-shadow">
            <Play className="text-black fill-black w-8 h-8 ml-1" />
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-display text-xl uppercase tracking-tight group-hover:text-[#00FF00] transition-colors">
          {game.title}
        </h3>
        <span className="font-mono text-[10px] bg-white text-black px-1 uppercase font-bold">
          {game.category}
        </span>
      </div>

      {rating !== undefined && (
        <div className="mb-2">
          <Rating value={rating} readonly />
        </div>
      )}
      
      <p className="text-white/60 text-xs font-mono line-clamp-1">
        {game.description}
      </p>

      {/* Decorative dots */}
      <div className="absolute -bottom-1 -right-1 flex gap-1 opacity-20 group-hover:opacity-100">
        <div className="w-2 h-2 bg-white" />
        <div className="w-2 h-2 bg-white" />
      </div>
    </motion.div>
  );
};

export default GameCard;
