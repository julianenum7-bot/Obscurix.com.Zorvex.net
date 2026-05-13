/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Gamepad2, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b-4 border-white bg-[#050505] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white flex items-center justify-center brutalist-shadow-green cursor-pointer"
          >
            <Gamepad2 className="text-black w-8 h-8" />
          </motion.div>
          <h1 className="font-display text-4xl tracking-tighter uppercase leading-none">
            Nexus <span className="text-[#00FF00]">Games</span>
          </h1>
        </div>

        <div className="hidden md:flex flex-1 mx-12">
          <div className="w-full relative">
            <motion.input 
              whileFocus={{ scale: 1.01, boxShadow: "4px 4px 0px #00FF00" }}
              type="text" 
              placeholder="SEARCH UNBLOCKED GAMES..."
              className="w-full bg-[#111] border-2 border-white px-6 py-2 font-mono text-sm focus:outline-none focus:border-[#00FF00] transition-all"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-xs uppercase tracking-widest hidden lg:block text-white/60">
            v1.0.4-stable
          </span>
          <motion.button 
            whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: "8px 8px 0px white" }}
            whileTap={{ scale: 0.95, x: 0, y: 0, boxShadow: "0px 0px 0px white" }}
            className="brutalist-border px-6 py-2 font-display uppercase tracking-widest hover:bg-white hover:text-black transition-colors brutalist-shadow text-sm"
          >
            Login
          </motion.button>
        </div>
      </div>
      
      <div className="bg-[#00F0FF] text-black font-mono text-xs py-1 overflow-hidden whitespace-nowrap">
        <div className="marquee-content inline-block">
          NEW GAMES ADDED DAILY // UNBLOCKED AT SCHOOL // HIGH PERFORMANCE IFRAME RENDERING // 60FPS STABLE // NO PROXY NEEDED // GITHUB HOSTED //
        </div>
      </div>
    </header>
  );
}
