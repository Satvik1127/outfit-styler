import { OutfitItem } from "@/data/outfits";
import { motion } from "framer-motion";

const categoryLabels: Record<string, string> = {
  top: "Top",
  bottom: "Bottom",
  shoes: "Shoes",
  outerwear: "Outerwear",
  accessory: "Accessory",
  bag: "Bag",
};

interface OutfitCardProps {
  item: OutfitItem;
  index: number;
}

const OutfitCard = ({ item, index }: OutfitCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-lg bg-card border border-border hover:shadow-lg transition-shadow duration-300"
    >
      {/* Color swatch area */}
      <div
        className="h-40 w-full relative overflow-hidden"
        style={{ backgroundColor: item.color }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl drop-shadow-md">{item.emoji}</span>
        </div>
        <div className="absolute top-3 left-3">
          <span className="text-xs font-body font-medium tracking-wider uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded-sm text-foreground">
            {categoryLabels[item.category]}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-foreground leading-tight">
          {item.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground font-body">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};

export default OutfitCard;
