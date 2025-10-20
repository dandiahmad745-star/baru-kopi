export type Category = 'coffee-beans' | 'tools-equipment' | 'brewing-recipes' | 'barista-learning' | 'cafe-management' | 'bahan-pelengkap';

export const categories: { id: Category; name: string; description: string }[] = [
  { id: 'coffee-beans', name: 'Biji Kopi', description: 'Jelajahi dunia biji kopi single-origin dan campuran.' },
  { id: 'tools-equipment', name: 'Alat & Perlengkapan', description: 'Temukan peralatan terbaik untuk perjalanan menyeduh Anda.' },
  { id: 'brewing-recipes', name: 'Resep Penyeduhan', description: 'Kuasai berbagai metode penyeduhan dengan panduan langkah demi langkah kami.' },
  { id: 'barista-learning', name: 'Belajar Barista', description: 'Asah keterampilan Anda dari seni latte hingga teori kopi.' },
  { id: 'cafe-management', name: 'Manajemen Kafe', description: 'Pelajari sisi bisnis dalam menjalankan kafe yang sukses.' },
  { id: 'bahan-pelengkap', name: 'Bahan Pelengkap', description: 'Temukan berbagai sirup, krimer, dan bahan lain untuk minuman Anda.' },
];

export interface FlavorProfile {
  acidity: number;
  sweetness: number;
  body: number;
  bitterness: number;
}

export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  origin: string;
  image: string;
  category: Category;
  // Fields for coffee beans
  tastingNotes?: string[];
  altitude?: string;
  process?: string;
  flavorProfile?: FlavorProfile;
  // Fields for recipes
  tools?: string[];
  coffeeDose?: string;
  waterRatio?: string;
  waterTemp?: string;
  brewingSteps?: string[];
}

export interface Creator {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
}
