// Mock data for the LumaScan app

export const mockProducts = [
  {
    id: 1,
    name: 'Hydrating Serum',
    brand: 'GlowLab',
    category: 'Serum',
    ingredients: ['Hyaluronic Acid', 'Vitamin B5', 'Glycerin'],
    addedDate: '2024-01-15',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Vitamin C Brightening Cream',
    brand: 'RadiantSkin',
    category: 'Moisturizer',
    ingredients: ['Vitamin C', 'Niacinamide', 'Shea Butter'],
    addedDate: '2024-02-10',
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Gentle Cleanser',
    brand: 'PureTouch',
    category: 'Cleanser',
    ingredients: ['Aloe Vera', 'Chamomile Extract', 'Glycerin'],
    addedDate: '2024-03-05',
    rating: 4.2,
  },
];

export const mockSkinLog = [
  {
    id: 1,
    date: '2024-12-01',
    hydration: 65,
    oiliness: 45,
    redness: 20,
    clarity: 70,
    notes: 'Skin feeling good today',
  },
  {
    id: 2,
    date: '2024-12-05',
    hydration: 70,
    oiliness: 40,
    redness: 15,
    clarity: 75,
    notes: 'New serum working well',
  },
  {
    id: 3,
    date: '2024-12-10',
    hydration: 68,
    oiliness: 38,
    redness: 18,
    clarity: 73,
    notes: 'Consistent improvement',
  },
  {
    id: 4,
    date: '2024-12-15',
    hydration: 72,
    oiliness: 35,
    redness: 12,
    clarity: 78,
    notes: 'Best results so far',
  },
];

export const mockSpectralData = [
  { wavelength: 400, intensity: 45 },
  { wavelength: 420, intensity: 52 },
  { wavelength: 440, intensity: 58 },
  { wavelength: 460, intensity: 63 },
  { wavelength: 480, intensity: 68 },
  { wavelength: 500, intensity: 72 },
  { wavelength: 520, intensity: 75 },
  { wavelength: 540, intensity: 78 },
  { wavelength: 560, intensity: 80 },
  { wavelength: 580, intensity: 82 },
  { wavelength: 600, intensity: 83 },
  { wavelength: 620, intensity: 81 },
  { wavelength: 640, intensity: 78 },
  { wavelength: 660, intensity: 74 },
  { wavelength: 680, intensity: 69 },
  { wavelength: 700, intensity: 64 },
];

export const mockIngredientDatabase = {
  'Hyaluronic Acid': {
    benefits: ['Hydration', 'Plumping', 'Anti-aging'],
    concerns: [],
    safetyRating: 'Safe',
  },
  'Vitamin C': {
    benefits: ['Brightening', 'Antioxidant', 'Collagen production'],
    concerns: ['Can be irritating for sensitive skin'],
    safetyRating: 'Generally Safe',
  },
  'Niacinamide': {
    benefits: ['Pore minimizing', 'Oil control', 'Brightening'],
    concerns: [],
    safetyRating: 'Safe',
  },
  'Retinol': {
    benefits: ['Anti-aging', 'Cell turnover', 'Acne treatment'],
    concerns: ['Sun sensitivity', 'Potential irritation'],
    safetyRating: 'Use with caution',
  },
};
