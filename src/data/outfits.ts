export interface OutfitItem {
  name: string;
  category: "top" | "bottom" | "shoes" | "outerwear" | "accessory" | "bag";
  color: string;
  description: string;
  emoji: string;
}

export interface OutfitSuggestion {
  title: string;
  vibe: string;
  items: OutfitItem[];
}

type OutfitKey = string;

const outfitDatabase: Record<OutfitKey, OutfitSuggestion[]> = {
  "job interview|sunny": [
    {
      title: "Polished Professional",
      vibe: "Confident & put-together",
      items: [
        { name: "Tailored Navy Blazer", category: "outerwear", color: "#2C3E6B", description: "Structured shoulders, single-breasted", emoji: "🧥" },
        { name: "Crisp White Blouse", category: "top", color: "#FAF9F6", description: "Silk-blend, subtle sheen", emoji: "👔" },
        { name: "Charcoal Slim Trousers", category: "bottom", color: "#36454F", description: "High-waisted, ankle-length", emoji: "👖" },
        { name: "Nude Leather Pumps", category: "shoes", color: "#D2B48C", description: "Pointed toe, 3-inch heel", emoji: "👠" },
        { name: "Minimalist Watch", category: "accessory", color: "#C0A062", description: "Gold-tone, thin bezel", emoji: "⌚" },
        { name: "Structured Leather Tote", category: "bag", color: "#8B4513", description: "Cognac, internal organizer", emoji: "👜" },
      ],
    },
  ],
  "job interview|rainy": [
    {
      title: "Rainy Day Power Look",
      vibe: "Sleek & weather-ready",
      items: [
        { name: "Camel Trench Coat", category: "outerwear", color: "#C19A6B", description: "Water-resistant, belted waist", emoji: "🧥" },
        { name: "Black Turtleneck", category: "top", color: "#1A1A1A", description: "Fine merino wool knit", emoji: "🧶" },
        { name: "Dark Straight-Leg Pants", category: "bottom", color: "#2D2D2D", description: "Wrinkle-resistant fabric", emoji: "👖" },
        { name: "Black Chelsea Boots", category: "shoes", color: "#0D0D0D", description: "Waterproof leather, low heel", emoji: "🥾" },
        { name: "Classic Umbrella", category: "accessory", color: "#1A1A1A", description: "Compact, wind-resistant", emoji: "☂️" },
        { name: "Crossbody Bag", category: "bag", color: "#1A1A1A", description: "Hands-free, water-resistant", emoji: "👜" },
      ],
    },
  ],
  "job interview|cold": [
    {
      title: "Winter Executive",
      vibe: "Warm yet authoritative",
      items: [
        { name: "Wool Overcoat", category: "outerwear", color: "#3C3C3C", description: "Charcoal, knee-length", emoji: "🧥" },
        { name: "Cashmere V-Neck Sweater", category: "top", color: "#6B7B8D", description: "Slate blue, fine-gauge knit", emoji: "🧶" },
        { name: "Pressed Wool Trousers", category: "bottom", color: "#2D2D2D", description: "Lined, tailored fit", emoji: "👖" },
        { name: "Leather Oxford Shoes", category: "shoes", color: "#3C2415", description: "Burnished brown, cap-toe", emoji: "👞" },
        { name: "Cashmere Scarf", category: "accessory", color: "#B8860B", description: "Dark gold, fringed ends", emoji: "🧣" },
        { name: "Leather Briefcase", category: "bag", color: "#5C4033", description: "Classic brown, brass hardware", emoji: "💼" },
      ],
    },
  ],
  "date night|sunny": [
    {
      title: "Golden Hour Romance",
      vibe: "Effortlessly chic",
      items: [
        { name: "Flowy Midi Dress", category: "top", color: "#E8C4A0", description: "Champagne satin, wrap style", emoji: "👗" },
        { name: "Strappy Heeled Sandals", category: "shoes", color: "#C0A062", description: "Gold metallic, 2-inch heel", emoji: "👡" },
        { name: "Delicate Layered Necklace", category: "accessory", color: "#FFD700", description: "Fine gold chain, pendant detail", emoji: "📿" },
        { name: "Envelope Clutch", category: "bag", color: "#D4AF37", description: "Champagne, satin finish", emoji: "👛" },
        { name: "Drop Earrings", category: "accessory", color: "#FFD700", description: "Gold, subtle sparkle", emoji: "✨" },
        { name: "Light Perfume", category: "accessory", color: "#FFE4E1", description: "Floral & citrus notes", emoji: "🌸" },
      ],
    },
  ],
  "date night|rainy": [
    {
      title: "Moody Elegance",
      vibe: "Mysterious & alluring",
      items: [
        { name: "Leather Jacket", category: "outerwear", color: "#1A1A1A", description: "Fitted, matte black", emoji: "🧥" },
        { name: "Silk Camisole", category: "top", color: "#800020", description: "Burgundy, lace trim", emoji: "👚" },
        { name: "Black Skinny Jeans", category: "bottom", color: "#0D0D0D", description: "High-rise, stretch denim", emoji: "👖" },
        { name: "Ankle Boots", category: "shoes", color: "#1A1A1A", description: "Pointed toe, block heel", emoji: "🥾" },
        { name: "Statement Ring", category: "accessory", color: "#C0C0C0", description: "Silver, geometric design", emoji: "💍" },
        { name: "Mini Bag", category: "bag", color: "#800020", description: "Chain strap, quilted", emoji: "👜" },
      ],
    },
  ],
  "date night|cold": [
    {
      title: "Cozy Glamour",
      vibe: "Warm & captivating",
      items: [
        { name: "Faux Fur Stole", category: "outerwear", color: "#F5F5DC", description: "Cream, draped shoulders", emoji: "🧥" },
        { name: "Velvet Bodysuit", category: "top", color: "#191970", description: "Midnight blue, long sleeve", emoji: "👚" },
        { name: "Tailored Wide-Leg Pants", category: "bottom", color: "#1A1A1A", description: "High-waisted, flowing drape", emoji: "👖" },
        { name: "Suede Knee-High Boots", category: "shoes", color: "#3C2415", description: "Warm brown, stacked heel", emoji: "👢" },
        { name: "Cocktail Ring", category: "accessory", color: "#4169E1", description: "Deep sapphire, vintage setting", emoji: "💍" },
        { name: "Velvet Evening Bag", category: "bag", color: "#191970", description: "Navy, jeweled clasp", emoji: "👛" },
      ],
    },
  ],
  "casual outing|sunny": [
    {
      title: "Sun-Kissed Ease",
      vibe: "Relaxed & radiant",
      items: [
        { name: "Linen Button-Up", category: "top", color: "#E6D5B8", description: "Oversized, rolled sleeves", emoji: "👕" },
        { name: "High-Waist Shorts", category: "bottom", color: "#F5F5DC", description: "Cream, relaxed fit", emoji: "🩳" },
        { name: "White Sneakers", category: "shoes", color: "#FAFAFA", description: "Clean leather, minimal", emoji: "👟" },
        { name: "Straw Tote", category: "bag", color: "#DEB887", description: "Woven, leather handles", emoji: "👜" },
        { name: "Sunglasses", category: "accessory", color: "#8B4513", description: "Tortoiseshell, cat-eye", emoji: "🕶️" },
        { name: "Woven Belt", category: "accessory", color: "#D2691E", description: "Tan leather, brass buckle", emoji: "👔" },
      ],
    },
  ],
  "casual outing|rainy": [
    {
      title: "Puddle-Ready Chic",
      vibe: "Playful & practical",
      items: [
        { name: "Rain Jacket", category: "outerwear", color: "#F0C040", description: "Mustard yellow, lightweight", emoji: "🧥" },
        { name: "Striped Breton Top", category: "top", color: "#1A1A2E", description: "Navy & white, cotton", emoji: "👕" },
        { name: "Cropped Chinos", category: "bottom", color: "#5F6B4E", description: "Olive green, tapered", emoji: "👖" },
        { name: "Rain Boots", category: "shoes", color: "#1A1A1A", description: "Matte black, mid-calf", emoji: "🥾" },
        { name: "Beanie", category: "accessory", color: "#1A1A2E", description: "Navy wool, ribbed knit", emoji: "🧢" },
        { name: "Waterproof Backpack", category: "bag", color: "#2F4F4F", description: "Dark teal, roll-top", emoji: "🎒" },
      ],
    },
  ],
  "casual outing|cold": [
    {
      title: "Winter Wander",
      vibe: "Bundled up & stylish",
      items: [
        { name: "Puffer Jacket", category: "outerwear", color: "#704214", description: "Chocolate brown, quilted", emoji: "🧥" },
        { name: "Cable-Knit Sweater", category: "top", color: "#FFFDD0", description: "Cream, chunky knit", emoji: "🧶" },
        { name: "Fleece-Lined Jeans", category: "bottom", color: "#4B5D67", description: "Dark wash, straight leg", emoji: "👖" },
        { name: "Sherpa-Lined Boots", category: "shoes", color: "#D2B48C", description: "Tan suede, warm lining", emoji: "🥾" },
        { name: "Knit Beanie & Gloves", category: "accessory", color: "#FFFDD0", description: "Matching cream set", emoji: "🧤" },
        { name: "Canvas Messenger Bag", category: "bag", color: "#556B2F", description: "Olive, waxed cotton", emoji: "👜" },
      ],
    },
  ],
  "wedding|sunny": [
    {
      title: "Garden Party Elegance",
      vibe: "Refined & festive",
      items: [
        { name: "Floral Maxi Dress", category: "top", color: "#FFB6C1", description: "Blush pink, botanical print", emoji: "👗" },
        { name: "Block Heel Sandals", category: "shoes", color: "#D4AF37", description: "Gold, comfortable height", emoji: "👡" },
        { name: "Wide-Brim Hat", category: "accessory", color: "#F5F5DC", description: "Natural straw, ribbon trim", emoji: "👒" },
        { name: "Pearl Earrings", category: "accessory", color: "#FFFDD0", description: "Classic drop, timeless", emoji: "✨" },
        { name: "Satin Clutch", category: "bag", color: "#FFB6C1", description: "Blush, pearl clasp", emoji: "👛" },
        { name: "Pashmina Wrap", category: "accessory", color: "#FFFDD0", description: "Ivory, lightweight silk", emoji: "🧣" },
      ],
    },
  ],
  "wedding|rainy": [
    {
      title: "Rainy Ceremony Glam",
      vibe: "Polished despite the weather",
      items: [
        { name: "Tailored Jumpsuit", category: "top", color: "#2F4F4F", description: "Dark teal, wide-leg", emoji: "👗" },
        { name: "Waterproof Heels", category: "shoes", color: "#1A1A1A", description: "Patent black, pointed toe", emoji: "👠" },
        { name: "Elegant Umbrella", category: "accessory", color: "#1A1A1A", description: "Pagoda style, lace edge", emoji: "☂️" },
        { name: "Statement Bracelet", category: "accessory", color: "#FFD700", description: "Gold chain, bold links", emoji: "📿" },
        { name: "Structured Box Clutch", category: "bag", color: "#C0A062", description: "Gold, hard case", emoji: "👛" },
        { name: "Silk Wrap", category: "accessory", color: "#2F4F4F", description: "Matching teal, fringed", emoji: "🧣" },
      ],
    },
  ],
  "wedding|cold": [
    {
      title: "Winter Wedding Sophistication",
      vibe: "Luxurious & warm",
      items: [
        { name: "Velvet Midi Dress", category: "top", color: "#722F37", description: "Deep wine, A-line silhouette", emoji: "👗" },
        { name: "Faux Fur Bolero", category: "outerwear", color: "#FFFDD0", description: "Ivory, cropped", emoji: "🧥" },
        { name: "Satin Stilettos", category: "shoes", color: "#722F37", description: "Matching wine, ankle strap", emoji: "👠" },
        { name: "Crystal Drop Earrings", category: "accessory", color: "#E0E0E0", description: "Champagne crystals, chandelier", emoji: "✨" },
        { name: "Beaded Evening Bag", category: "bag", color: "#FFD700", description: "Gold, intricate beading", emoji: "👛" },
        { name: "Cashmere Shawl", category: "accessory", color: "#FFFDD0", description: "Ivory, delicate weave", emoji: "🧣" },
      ],
    },
  ],
};

export const occasions = [
  "Job Interview",
  "Date Night",
  "Casual Outing",
  "Wedding",
] as const;

export const weatherOptions = [
  { label: "Sunny", emoji: "☀️" },
  { label: "Rainy", emoji: "🌧️" },
  { label: "Cold", emoji: "❄️" },
] as const;

export function getOutfit(occasion: string, weather: string): OutfitSuggestion | null {
  const key = `${occasion.toLowerCase()}|${weather.toLowerCase()}`;
  const suggestions = outfitDatabase[key];
  if (!suggestions || suggestions.length === 0) return null;
  return suggestions[0];
}
