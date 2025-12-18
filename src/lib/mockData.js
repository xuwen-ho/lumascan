// lib/mockData.js

export const USER_PROFILE = {
  id: "user_001",
  name: "Mavis",
  skinType: "Oily",
  concerns: ["Acne", "Hyper-pigmentation"],
};

// User's cabinet - products they've added
export let USER_CABINET = [];

// Add product to cabinet
export const addToCabinet = (product) => {
  if (!USER_CABINET.find(p => p.id === product.id)) {
    USER_CABINET.push({
      ...product,
      addedAt: new Date().toISOString()
    });
  }
};

// All available products for search
export const PRODUCT_DATABASE = [
  {
    id: "lamer_tonic",
    brand: "La Mer",
    name: "The Essential Tonic",
    category: "Toner",
    image: "/products/lamer_essentialtonic.webp",
    suitableFor: ["Dry", "Combination", "Normal"],
    notSuitableFor: ["Oily"], 
    spectralData: [
      { nm: 900, ref: 0.10, scan: 0.12 },
      { nm: 950, ref: 0.40, scan: 0.38 },
      { nm: 1000, ref: 0.65, scan: 0.62 },
      { nm: 1050, ref: 0.80, scan: 0.81 },
      { nm: 1100, ref: 0.85, scan: 0.84 },
      { nm: 1150, ref: 0.60, scan: 0.63 },
      { nm: 1200, ref: 0.40, scan: 0.41 },
      { nm: 1250, ref: 0.20, scan: 0.18 },
      { nm: 1300, ref: 0.10, scan: 0.11 },
    ],
    matchScore: 98,
    isAuthentic: true,
  },
  {
    id: "lamer_cream",
    brand: "La Mer",
    name: "Crème de la Mer",
    category: "Moisturizer",
    image: "/products/lamer_cremedelamer.png",
    suitableFor: ["Dry", "Normal"],
    notSuitableFor: ["Oily"],
    spectralData: [
      { nm: 900, ref: 0.15, scan: 0.14 },
      { nm: 950, ref: 0.45, scan: 0.44 },
      { nm: 1000, ref: 0.70, scan: 0.68 },
      { nm: 1050, ref: 0.85, scan: 0.84 },
      { nm: 1100, ref: 0.90, scan: 0.89 },
      { nm: 1150, ref: 0.65, scan: 0.64 },
      { nm: 1200, ref: 0.45, scan: 0.44 },
      { nm: 1250, ref: 0.25, scan: 0.24 },
      { nm: 1300, ref: 0.12, scan: 0.11 },
    ],
    matchScore: 97,
    isAuthentic: true,
  },
  {
    id: "skii_essence",
    brand: "SK-II",
    name: "Facial Treatment Essence",
    category: "Essence",
    image: "/products/skII_facialtreatmentessence.png",
    suitableFor: ["All"],
    notSuitableFor: [],
    spectralData: [
      { nm: 900, ref: 0.12, scan: 0.11 },
      { nm: 950, ref: 0.35, scan: 0.34 },
      { nm: 1000, ref: 0.55, scan: 0.53 },
      { nm: 1050, ref: 0.75, scan: 0.74 },
      { nm: 1100, ref: 0.80, scan: 0.79 },
      { nm: 1150, ref: 0.55, scan: 0.54 },
      { nm: 1200, ref: 0.35, scan: 0.34 },
      { nm: 1250, ref: 0.18, scan: 0.17 },
      { nm: 1300, ref: 0.08, scan: 0.09 },
    ],
    matchScore: 96,
    isAuthentic: true,
  },
  {
    id: "drunk_elephant",
    brand: "Drunk Elephant",
    name: "C-Firma Fresh Day Serum",
    category: "Serum",
    image: "/products/drunkelephant_vitamincserum.png",
    suitableFor: ["All"],
    notSuitableFor: [],
    spectralData: [
      { nm: 900, ref: 0.11, scan: 0.10 },
      { nm: 950, ref: 0.38, scan: 0.36 },
      { nm: 1000, ref: 0.60, scan: 0.58 },
      { nm: 1050, ref: 0.78, scan: 0.76 },
      { nm: 1100, ref: 0.82, scan: 0.80 },
      { nm: 1150, ref: 0.58, scan: 0.56 },
      { nm: 1200, ref: 0.36, scan: 0.34 },
      { nm: 1250, ref: 0.19, scan: 0.18 },
      { nm: 1300, ref: 0.10, scan: 0.09 },
    ],
    matchScore: 93,
    isAuthentic: true,
  },
  {
    id: "tatcha_dewy",
    brand: "Tatcha",
    name: "The Dewy Skin Cream",
    category: "Moisturizer",
    image: "/products/tatcha_dewyskincream.png",
    suitableFor: ["Dry", "Normal"],
    notSuitableFor: ["Oily"],
    spectralData: [
      { nm: 900, ref: 0.14, scan: 0.13 },
      { nm: 950, ref: 0.44, scan: 0.42 },
      { nm: 1000, ref: 0.66, scan: 0.64 },
      { nm: 1050, ref: 0.84, scan: 0.82 },
      { nm: 1100, ref: 0.88, scan: 0.86 },
      { nm: 1150, ref: 0.64, scan: 0.62 },
      { nm: 1200, ref: 0.42, scan: 0.40 },
      { nm: 1250, ref: 0.24, scan: 0.22 },
      { nm: 1300, ref: 0.12, scan: 0.11 },
    ],
    matchScore: 92,
    isAuthentic: true,
  },
  {
    id: "augustinus_cream",
    brand: "Augustinus Bader",
    name: "The Rich Cream",
    category: "Moisturizer",
    image: "/products/augustinusbader_richcream.png",
    suitableFor: ["Dry", "Normal", "Combination"],
    notSuitableFor: [],
    spectralData: [
      { nm: 900, ref: 0.10, scan: 0.05 },
      { nm: 950, ref: 0.40, scan: 0.05 },
      { nm: 1000, ref: 0.65, scan: 0.06 },
      { nm: 1050, ref: 0.80, scan: 0.05 },
      { nm: 1100, ref: 0.85, scan: 0.05 },
      { nm: 1150, ref: 0.60, scan: 0.06 },
      { nm: 1200, ref: 0.40, scan: 0.05 },
      { nm: 1250, ref: 0.20, scan: 0.05 },
      { nm: 1300, ref: 0.10, scan: 0.05 },
    ],
    matchScore: 12,
    isAuthentic: false,
  }
];

// Keep MOCK_DB for backward compatibility
export const MOCK_DB = PRODUCT_DATABASE;

// Skin Journal Entries
export const JOURNAL_ENTRIES = [
  {
    date: "2025-12-18",
    photoUrl: "/assets/face-scan-01.jpg",
    skinCondition: "Good",
    productsUsed: ["skii_essence", "lamer_cream"]
  },
  {
    date: "2025-12-17",
    photoUrl: "/assets/face-scan-02.jpg",
    skinCondition: "Very Good",
    productsUsed: ["skii_essence", "lamer_cream", "lamer_tonic"]
  },
  {
    date: "2025-12-16",
    photoUrl: "/assets/face-scan-03.jpg",
    skinCondition: "Good",
    productsUsed: ["lamer_tonic", "lamer_cream"]
  },
  {
    date: "2025-12-15",
    photoUrl: "/assets/face-scan-04.jpg",
    skinCondition: "Fair",
    productsUsed: ["skii_essence", "drunk_elephant"]
  },
  {
    date: "2025-12-14",
    photoUrl: "/assets/face-scan-05.jpg",
    skinCondition: "Good",
    productsUsed: ["lamer_tonic", "tatcha_dewy"]
  },
];