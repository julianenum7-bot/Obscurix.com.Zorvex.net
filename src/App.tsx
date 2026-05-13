/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from "react";
import Header from "./components/Header";
import GameCard from "./components/GameCard";
import GameViewer from "./components/GameViewer";
import gamesData from "./games.json";
import { Game } from "./types";
import { Grid2X2, SortAsc, Zap, Filter, Clock } from "lucide-react";
import { motion } from "motion/react";
import { getHistory, addToHistory, getRatings } from "./lib/storage";

export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [history, setHistory] = useState<Game[]>([]);
  const [ratings, setRatings] = useState<Record<string, number>>({});

  useEffect(() => {
    setHistory(getHistory());
    setRatings(getRatings());

    const handleUpdate = () => {
      setRatings(getRatings());
    };

    window.addEventListener("nexus_rating_updated", handleUpdate);
    return () => window.removeEventListener("nexus_rating_updated", handleUpdate);
  }, []);

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    addToHistory(game);
    setHistory(getHistory());
  };

  const categories = useMemo(() => {
    return ["All", ...new Set(gamesData.map(g => g.category))];
  }, []);

  const filteredGames = useMemo(() => {
    if (activeCategory === "All") return gamesData;
    return gamesData.filter(g => g.category === activeCategory);
  }, [activeCategory]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-[#00FF00] selection:text-black">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Intro Section */}
        <section className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <div className="flex items-center gap-2 text-[#00FF00] font-mono text-sm mb-4">
              <Zap className="w-4 h-4" />
              <span className="tracking-widest uppercase">Direct Transmission // Sector 7</span>
            </div>
            <h2 className="font-display text-7xl md:text-8xl uppercase tracking-tighter leading-[0.8] mb-8">
              Play <br /> Without <br /> <span className="text-[#00F0FF]">Limits.</span>
            </h2>
          </div>
          
          <div className="brutalist-border p-8 bg-[#111] brutalist-shadow-cyan relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 font-mono text-[10px] opacity-20">01001101</div>
            <p className="font-mono text-sm text-white/80 leading-relaxed mb-6">
              Nexus Unblocked provides high-performance access to the web's most legendary games. 
              Our infrastructure is optimized for school environments, bypassing restrictions 
              without compromising on speed or quality.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col">
                <span className="font-display text-2xl text-[#00FF00]">{gamesData.length}</span>
                <span className="font-mono text-[10px] uppercase opacity-50">Active Modules</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl text-[#00F0FF]">60FPS</span>
                <span className="font-mono text-[10px] uppercase opacity-50">Target Perf</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl text-white">0.02ms</span>
                <span className="font-mono text-[10px] uppercase opacity-50">Lat. Buffer</span>
              </div>
            </div>
          </div>
        </section>

        {/* Recently Played Section */}
        {history.length > 0 && (
          <section className="mb-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#FF00E5] flex items-center justify-center brutalist-shadow">
                <Clock className="text-black w-6 h-6" />
              </div>
              <h2 className="font-display text-4xl uppercase tracking-tighter">Recently Played</h2>
            </div>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {history.map((game) => (
                <GameCard 
                  key={`history-${game.id}`} 
                  game={game} 
                  rating={ratings[game.id]}
                  onClick={handleGameSelect} 
                />
              ))}
            </motion.div>
          </section>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12 py-4 border-y-2 border-white/10">
            <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`font-display text-xl uppercase tracking-wider transition-all relative ${
                  activeCategory === cat ? "text-[#00FF00]" : "text-white/40 hover:text-white"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="underline"
                    className="absolute -bottom-4 left-0 right-0 h-1 bg-[#00FF00]" 
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase opacity-40">
              <Filter className="w-3 h-3" />
              <span>Filter By Module</span>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, x: -2, y: -2, boxShadow: "4px 4px 0px #00FF00" }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-6 bg-white flex items-center justify-center brutalist-shadow-green cursor-pointer"
            >
              <Grid2X2 className="text-black w-4 h-4" />
            </motion.div>
          </div>
        </div>

        {/* Games Grid */}
        <motion.div 
          key={activeCategory} // Reset animation when category changes
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {filteredGames.map((game: any) => (
            <GameCard 
              key={game.id} 
              game={game as Game} 
              rating={ratings[game.id]}
              onClick={handleGameSelect} 
            />
          ))}
        </motion.div>

        {/* Call to Action */}
        <section className="mt-24 p-12 brutalist-border bg-white text-black flex flex-col items-center text-center brutalist-shadow">
          <div className="w-16 h-16 bg-black flex items-center justify-center mb-6">
            <Zap className="text-white w-10 h-10" />
          </div>
          <h3 className="font-display text-5xl uppercase tracking-tighter mb-4">Request a Game</h3>
          <p className="font-mono text-sm max-w-lg mb-8">
            Missing your favorite title? Submit a request to the Nexus maintainers 
            and we'll attempt to unblock and integrate it within 72 hours.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05, x: -8, y: -8, boxShadow: "12px 12px 0px #00FF00" }}
            whileTap={{ scale: 0.98, x: 0, y: 0, boxShadow: "0px 0px 0px #00FF00" }}
            className="bg-black text-white px-10 py-3 font-display uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-colors"
          >
            ACCESS REQUEST TERMINAL
          </motion.button>
        </section>
      </main>

      <footer className="border-t-4 border-white mt-24 py-12 bg-[#111]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-baseline gap-3 mb-6">
              <h4 className="font-display text-2xl uppercase">Nexus Unblocked</h4>
              <span className="font-mono text-xs text-[#00FF00] uppercase tracking-widest opacity-70">Made By Jayden E</span>
            </div>
            <p className="font-mono text-xs text-white/50 leading-relaxed">
              &copy; 2026 NEXUS SYSTEMS INC. <br />
              ALL RIGHTS RESERVED. <br />
              AUTHORIZED ACCESS ONLY.
            </p>
          </div>
          <div>
            <h4 className="font-display text-2xl uppercase mb-6">Navigation</h4>
            <ul className="font-mono text-xs gap-3 flex flex-col text-[#00F0FF]">
              <li><a href="#" className="hover:underline">// HOME_ROOT</a></li>
              <li><a href="#" className="hover:underline">// REPOSITORY</a></li>
              <li><a href="#" className="hover:underline">// DOCS_MANUAL</a></li>
              <li><a href="#" className="hover:underline">// DEV_LOGS</a></li>
            </ul>
          </div>
          <div className="flex flex-col items-end justify-end">
            <div className="font-mono text-[10px] text-right opacity-30 mb-2">
              HOSTED ON REMOTE SECTOR // CLOUD RUN <br />
              CONTAINER_ID: AIS-PROD-9902
            </div>
            <div className="flex gap-2">
              <div className="w-8 h-8 bg-white" />
              <div className="w-8 h-8 bg-[#00FF00]" />
              <div className="w-8 h-8 bg-[#00F0FF]" />
            </div>
          </div>
        </div>
      </footer>

      <GameViewer 
        game={selectedGame} 
        onClose={() => setSelectedGame(null)} 
      />
    </div>
  );
}

