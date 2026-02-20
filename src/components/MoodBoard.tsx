import { OutfitSuggestion } from "@/data/outfits";
import OutfitCard from "./OutfitCard";
import { motion } from "framer-motion";

interface MoodBoardProps {
  outfit: OutfitSuggestion;
}

const MoodBoard = ({ outfit }: MoodBoardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl md:text-4xl font-bold text-foreground"
        >
          {outfit.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-2 text-muted-foreground font-body text-lg italic"
        >
          {outfit.vibe}
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {outfit.items.map((item, i) => (
          <OutfitCard key={item.name} item={item} index={i} />
        ))}
      </div>
    </motion.div>
  );
};

export default MoodBoard;
