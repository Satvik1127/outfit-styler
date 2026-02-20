import { useState } from "react";
import { occasions, weatherOptions, getOutfit, OutfitSuggestion } from "@/data/outfits";
import MoodBoard from "@/components/MoodBoard";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [occasion, setOccasion] = useState("");
  const [weather, setWeather] = useState("");
  const [outfit, setOutfit] = useState<OutfitSuggestion | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = () => {
    if (!occasion || !weather) return;
    const result = getOutfit(occasion, weather);
    setOutfit(result);
    setHasGenerated(true);
  };

  const canGenerate = occasion !== "" && weather !== "";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="pt-16 pb-8 px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-body font-medium tracking-[0.3em] uppercase text-muted-foreground mb-4"
        >
          Virtual Stylist
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight"
        >
          Your Outfit,
          <br />
          <span className="text-primary italic">Curated</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 text-muted-foreground font-body text-lg max-w-md mx-auto"
        >
          Tell us the occasion and weather — we'll style a complete look for you.
        </motion.p>
      </header>

      {/* Controls */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="max-w-2xl mx-auto px-6 pb-12"
      >
        {/* Occasion */}
        <div className="mb-6">
          <label className="block text-xs font-body font-medium tracking-[0.2em] uppercase text-muted-foreground mb-3">
            Occasion
          </label>
          <div className="flex flex-wrap gap-2">
            {occasions.map((o) => (
              <button
                key={o}
                onClick={() => setOccasion(o)}
                className={`px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-200 border ${
                  occasion === o
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-border hover:border-foreground/40"
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>

        {/* Weather */}
        <div className="mb-8">
          <label className="block text-xs font-body font-medium tracking-[0.2em] uppercase text-muted-foreground mb-3">
            Weather
          </label>
          <div className="flex flex-wrap gap-2">
            {weatherOptions.map((w) => (
              <button
                key={w.label}
                onClick={() => setWeather(w.label)}
                className={`px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-200 border ${
                  weather === w.label
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-border hover:border-foreground/40"
                }`}
              >
                <span className="mr-1.5">{w.emoji}</span>
                {w.label}
              </button>
            ))}
          </div>
        </div>

        {/* Generate */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className={`w-full py-4 rounded-lg font-body font-semibold text-base tracking-wide transition-all duration-300 flex items-center justify-center gap-2 ${
            canGenerate
              ? "bg-primary text-primary-foreground hover:opacity-90 shadow-md"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          <Sparkles className="w-5 h-5" />
          Style My Look
        </button>
      </motion.section>

      {/* Mood Board */}
      <AnimatePresence mode="wait">
        {hasGenerated && (
          <motion.section
            key={outfit?.title ?? "empty"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-6 pb-20"
          >
            {outfit ? (
              <MoodBoard outfit={outfit} />
            ) : (
              <div className="text-center py-16">
                <p className="font-display text-2xl text-muted-foreground">
                  No outfit found for that combination — try another!
                </p>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
