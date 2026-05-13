/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
}

export default function Rating({ value, onChange, readonly }: RatingProps) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          whileHover={!readonly ? { scale: 1.4, rotate: 15 } : {}}
          whileTap={!readonly ? { scale: 1.1 } : {}}
          disabled={readonly}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          onClick={() => onChange?.(star)}
          className={`${readonly ? "cursor-default" : "cursor-pointer"} transition-all p-0.5`}
        >
          <Star
            className={`w-4 h-4 transition-colors ${
              (hovered || value) >= star
                ? "fill-[#00FF00] text-[#00FF00]"
                : "text-white/20"
            }`}
          />
        </motion.button>
      ))}
    </div>
  );
}
