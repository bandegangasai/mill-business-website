export interface PacketVariant {
  label: string;
  weightGrams: number;
  priceINR: number;
}

export interface BulkVariant {
  minKg: number;
  pricePerKgINR: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  packetVariants: PacketVariant[];
  bulkVariants: BulkVariant[];
  stockKg: number;
  isActive: boolean;
}

const STORAGE_KEY = "mill_products";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "papad-1",
    name: "Urad Dal Papad",
    category: "Papad",
    description:
      "Crispy and light urad dal papads made fresh daily using our traditional papad-making machine. Perfect as a snack or accompaniment to meals. Made from hand-selected black gram lentils grown by local farmers. No artificial preservatives or additives.",
    imageUrl: "/assets/generated/papad-product.dim_800x600.jpg",
    packetVariants: [
      { label: "200g Pack", weightGrams: 200, priceINR: 45 },
      { label: "500g Pack", weightGrams: 500, priceINR: 105 },
      { label: "1kg Pack", weightGrams: 1000, priceINR: 195 },
    ],
    bulkVariants: [
      { minKg: 5, pricePerKgINR: 185 },
      { minKg: 10, pricePerKgINR: 175 },
      { minKg: 25, pricePerKgINR: 160 },
    ],
    stockKg: 120,
    isActive: true,
  },
  {
    id: "sewai-1",
    name: "Gehun Sewai (Vermicelli)",
    category: "Sewai",
    description:
      "Fine golden wheat vermicelli made from fresh chakki-ground whole wheat flour. Our sewai machine produces perfectly uniform thin noodles that cook evenly. Ideal for sewai kheer, upma, and namkeen preparations. Pure wheat, no maida.",
    imageUrl: "/assets/generated/sewai-product.dim_800x600.jpg",
    packetVariants: [
      { label: "200g Pack", weightGrams: 200, priceINR: 35 },
      { label: "500g Pack", weightGrams: 500, priceINR: 80 },
      { label: "1kg Pack", weightGrams: 1000, priceINR: 150 },
    ],
    bulkVariants: [
      { minKg: 5, pricePerKgINR: 140 },
      { minKg: 10, pricePerKgINR: 130 },
      { minKg: 25, pricePerKgINR: 120 },
    ],
    stockKg: 200,
    isActive: true,
  },
  {
    id: "masala-1",
    name: "Garam Masala Blend",
    category: "Masala",
    description:
      "Aromatic whole-spice garam masala ground fresh in our masala machine. A secret family blend of 12 spices including cardamom, cloves, cinnamon, black pepper, and star anise. No artificial preservatives or fillers. Freshness sealed at the mill.",
    imageUrl: "/assets/generated/masala-product.dim_800x600.jpg",
    packetVariants: [
      { label: "100g Pack", weightGrams: 100, priceINR: 85 },
      { label: "250g Pack", weightGrams: 250, priceINR: 200 },
      { label: "500g Pack", weightGrams: 500, priceINR: 380 },
    ],
    bulkVariants: [
      { minKg: 2, pricePerKgINR: 720 },
      { minKg: 5, pricePerKgINR: 680 },
      { minKg: 10, pricePerKgINR: 640 },
    ],
    stockKg: 50,
    isActive: true,
  },
  {
    id: "atta-1",
    name: "Shudh Gehun Atta",
    category: "Flour",
    description:
      "Stone-ground whole wheat flour from premium Sharbati wheat. Our slow-grinding chakki process preserves the natural bran and germ, giving you full nutrition and authentic flavor. Soft doughs and perfectly puffed rotis guaranteed. Single-origin wheat.",
    imageUrl: "/assets/generated/atta-product.dim_800x600.jpg",
    packetVariants: [
      { label: "1kg Pack", weightGrams: 1000, priceINR: 55 },
      { label: "5kg Pack", weightGrams: 5000, priceINR: 265 },
      { label: "10kg Pack", weightGrams: 10000, priceINR: 520 },
    ],
    bulkVariants: [
      { minKg: 25, pricePerKgINR: 48 },
      { minKg: 50, pricePerKgINR: 45 },
      { minKg: 100, pricePerKgINR: 42 },
    ],
    stockKg: 500,
    isActive: true,
  },
  {
    id: "turmeric-1",
    name: "Lakadong Haldi Powder",
    category: "Turmeric",
    description:
      "Premium Lakadong turmeric powder with high curcumin content (5-7%), ground fresh in our turmeric machine. Intensely aromatic with a deep golden color. Sourced directly from organic turmeric farmers in Meghalaya. No added color or chemicals.",
    imageUrl: "/assets/generated/turmeric-product.dim_800x600.jpg",
    packetVariants: [
      { label: "100g Pack", weightGrams: 100, priceINR: 65 },
      { label: "250g Pack", weightGrams: 250, priceINR: 155 },
      { label: "500g Pack", weightGrams: 500, priceINR: 295 },
    ],
    bulkVariants: [
      { minKg: 2, pricePerKgINR: 560 },
      { minKg: 5, pricePerKgINR: 520 },
      { minKg: 10, pricePerKgINR: 490 },
    ],
    stockKg: 80,
    isActive: true,
  },
];

export function getProducts(): Product[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}
