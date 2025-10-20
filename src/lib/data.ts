import type { CoffeeItem, Category } from './types';
import { PlaceHolderImages } from './placeholder-images';

let items: CoffeeItem[] = [
  {
    id: '1',
    name: 'Arabika Gayo',
    description: 'Kopi premium dari dataran tinggi Aceh, dikenal dengan profil rasa yang kompleks dan keasaman rendah.',
    origin: 'Aceh, Indonesia',
    image: PlaceHolderImages.find(img => img.id === 'coffee-beans-1')?.imageUrl || '',
    category: 'coffee-beans',
  },
  {
    id: '2',
    name: 'Robusta Lampung',
    description: 'Kopi yang kuat dan tebal dengan rasa earthy klasik, sempurna untuk espresso shot yang bertenaga.',
    origin: 'Lampung, Indonesia',
    image: PlaceHolderImages.find(img => img.id === 'coffee-beans-2')?.imageUrl || '',
    category: 'coffee-beans',
  },
  {
    id: '3',
    name: 'V60 Dripper',
    description: 'Penyeduh pour-over klasik yang memungkinkan kontrol hebat atas variabel penyeduhan Anda.',
    origin: 'Jepang',
    image: PlaceHolderImages.find(img => img.id === 'tools-1')?.imageUrl || '',
    category: 'tools-equipment',
  },
  {
    id: '4',
    name: 'Aeropress',
    description: 'Pembuat kopi serbaguna dan portabel yang terkenal dengan hasil seduhan yang bersih dan cepat.',
    origin: 'USA',
    image: PlaceHolderImages.find(img => img.id === 'tools-2')?.imageUrl || '',
    category: 'tools-equipment',
  },
  {
    id: '5',
    name: 'Panduan French Press Klasik',
    description: 'Pelajari teknik penyeduhan imersi untuk mendapatkan secangkir kopi yang kaya rasa dan bertubuh penuh.',
    origin: 'Resep',
    image: PlaceHolderImages.find(img => img.id === 'recipe-1')?.imageUrl || '',
    category: 'brewing-recipes',
  },
  {
    id: '6',
    name: 'Dasar-dasar Latte Art',
    description: 'Panduan pemula untuk steaming susu dan menuang desain latte art dasar seperti hati dan rosetta.',
    origin: 'Tutorial',
    image: PlaceHolderImages.find(img => img.id === 'barista-1')?.imageUrl || '',
    category: 'barista-learning',
  },
  {
    id: '7',
    name: 'Rencana Bisnis Kafe',
    description: 'Templat komprehensif untuk merencanakan kedai kopi Anda sendiri, dari konsep hingga proyeksi keuangan.',
    origin: 'Panduan',
    image: PlaceHolderImages.find(img => img.id === 'cafe-1')?.imageUrl || '',
    category: 'cafe-management',
  }
];

// In-memory data management. Resets on server restart.
export async function getItems(category?: Category): Promise<CoffeeItem[]> {
  if (category) {
    return items.filter(item => item.category === category);
  }
  return items;
}

export async function getItemById(id: string): Promise<CoffeeItem | undefined> {
  return items.find(item => item.id === id);
}

export async function addItem(itemData: Omit<CoffeeItem, 'id'>): Promise<CoffeeItem> {
  const newItem: CoffeeItem = {
    id: (Math.max(...items.map(i => parseInt(i.id))) + 1).toString(),
    ...itemData,
  };
  items.push(newItem);
  return newItem;
}

export async function updateItem(updatedItem: CoffeeItem): Promise<CoffeeItem | null> {
  const itemIndex = items.findIndex(item => item.id === updatedItem.id);
  if (itemIndex > -1) {
    items[itemIndex] = updatedItem;
    return updatedItem;
  }
  return null;
}

export async function deleteItem(id: string): Promise<{ success: boolean }> {
  const initialLength = items.length;
  items = items.filter(item => item.id !== id);
  return { success: items.length < initialLength };
}
