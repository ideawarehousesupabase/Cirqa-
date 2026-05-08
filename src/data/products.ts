import signetRing from "@/assets/product-signet-ring.png";
import rainEarrings from "@/assets/product-rain-earrings.png";
import linkChain from "@/assets/product-link-chain.png";
import goldChoker from "@/assets/product-gold-choker.png";
import tbarBracelet from "@/assets/product-tbar-bracelet.png";
import initialsPendant from "@/assets/product-initials-pendant.png";
import diamondSignet from "@/assets/product-diamond-signet.png";
import knuckleRing from "@/assets/product-knuckle-ring.png";

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  buyback: number;
  image: string;
  material: string;
  weight: string;
  origin: string;
};

export const products: Product[] = [
  {
    id: "CIRQ-001",
    slug: "textured-signet-ring",
    name: "Textured Signet Ring",
    tagline: "A bold sculpted signet with a raw, textured surface finish.",
    price: 95,
    buyback: 48,
    image: signetRing,
    material: "925 Sterling Silver",
    weight: "5.5 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-002",
    slug: "rain-drop-earrings",
    name: "Rain Drop Earrings",
    tagline: "Delicate hoop earrings with cascading chain and teardrop charms.",
    price: 85,
    buyback: 42,
    image: rainEarrings,
    material: "925 Sterling Silver",
    weight: "4 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-003",
    slug: "link-chain-necklace",
    name: "Link Chain Necklace",
    tagline: "A sleek paperclip link chain with a signature gold accent link.",
    price: 160,
    buyback: 80,
    image: linkChain,
    material: "925 Sterling Silver & 18k Gold Vermeil",
    weight: "18 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-004",
    slug: "gold-choker",
    name: "Gold Choker",
    tagline: "A polished gold-tone rigid choker with a pavé ball pendant.",
    price: 220,
    buyback: 110,
    image: goldChoker,
    material: "18k Gold Vermeil",
    weight: "22 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-005",
    slug: "tbar-chain-bracelet",
    name: "T-Bar Chain Bracelet",
    tagline: "A structured paperclip link bracelet with a T-bar toggle closure.",
    price: 120,
    buyback: 60,
    image: tbarBracelet,
    material: "925 Sterling Silver",
    weight: "12 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-006",
    slug: "initials-custom-pendant",
    name: "Initials Custom Pendant",
    tagline: "A personalised rope chain with dual disc charms — initial and zodiac.",
    price: 140,
    buyback: 70,
    image: initialsPendant,
    material: "925 Sterling Silver & Rose Gold Vermeil",
    weight: "7 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-007",
    slug: "diamond-signet-ring",
    name: "Diamond Signet Ring",
    tagline: "A polished dome signet ring scattered with pavé diamond clusters.",
    price: 280,
    buyback: 140,
    image: diamondSignet,
    material: "925 Sterling Silver & CZ Diamonds",
    weight: "6 g",
    origin: "Jaipur, India",
  },
  {
    id: "CIRQ-008",
    slug: "knuckle-ring",
    name: "Knuckle Ring",
    tagline: "A bold stacked multi-band knuckle ring with an interlocking clasp.",
    price: 110,
    buyback: 55,
    image: knuckleRing,
    material: "925 Sterling Silver",
    weight: "8 g",
    origin: "Jaipur, India",
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);