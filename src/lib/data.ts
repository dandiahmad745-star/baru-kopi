import type { CoffeeItem, Category, Creator } from './types';
import { PlaceHolderImages } from './placeholder-images';

let items: CoffeeItem[] = [
  {
    id: '1',
    name: 'Arabika Gayo',
    description: 'Kopi premium dari dataran tinggi Aceh, dikenal dengan profil rasa yang kompleks dan keasaman rendah.',
    origin: 'Aceh, Indonesia',
    image: PlaceHolderImages.find(img => img.id === 'coffee-beans-1')?.imageUrl || '',
    category: 'coffee-beans',
    tastingNotes: ['Floral', 'Fruity', 'Bright Acidity', 'Clean Finish'],
    altitude: '1200-1500 mdpl',
    process: 'Giling Basah (Semi-Washed)',
    flavorProfile: { acidity: 4, sweetness: 3, body: 3, bitterness: 2 },
  },
  {
    id: '2',
    name: 'Robusta Lampung',
    description: 'Kopi yang kuat dan tebal dengan rasa earthy klasik, sempurna untuk espresso shot yang bertenaga.',
    origin: 'Lampung, Indonesia',
    image: PlaceHolderImages.find(img => img.id === 'coffee-beans-2')?.imageUrl || '',
    category: 'coffee-beans',
    tastingNotes: ['Dark Chocolate', 'Earthy', 'Bold', 'Low Acidity'],
    altitude: '400-800 mdpl',
    process: 'Natural',
    flavorProfile: { acidity: 1, sweetness: 2, body: 5, bitterness: 4 },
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
    name: 'Panduan V60',
    description: 'Pelajari teknik penyeduhan pour-over untuk mendapatkan secangkir kopi yang bersih dan kaya rasa.',
    origin: 'Resep',
    image: PlaceHolderImages.find(img => img.id === 'recipe-1')?.imageUrl || '',
    category: 'brewing-recipes',
    tastingNotes: ['Floral', 'Fruity', 'Bright Acidity', 'Clean Finish'],
    tools: ['V60 Dripper', 'Paper Filter', 'Server', 'Grinder', 'Scale', 'Kettle'],
    coffeeDose: '15 gram',
    waterRatio: '1:15 (225g air)',
    waterTemp: '92°C - 96°C',
    brewingSteps: [
        'Giling biji kopi dengan tingkat kehalusan medium-fine.',
        'Letakkan filter di V60, basahi dengan air panas, lalu buang airnya.',
        'Masukkan bubuk kopi ke dalam V60, ratakan permukaannya.',
        'Mulai timer, tuang 30g air untuk blooming selama 30-45 detik.',
        'Tuang air secara perlahan dengan gerakan melingkar hingga mencapai 225g.',
        'Biarkan semua air menetes. Total waktu seduh idealnya 2:30 - 3:00 menit.',
        'Sajikan dan nikmati kopi Anda!',
    ]
  },
  {
    id: '6',
    name: 'Dasar-dasar Latte Art',
    description: 'Panduan pemula untuk steaming susu dan menuang desain latte art dasar seperti hati dan rosetta.',
    origin: 'Tutorial',
    image: PlaceHolderImages.find(img => img.id === 'barista-1')?.imageUrl || '',
    category: 'barista-learning',
    brewingSteps: [
      'Siapkan espresso shot di cangkir.',
      'Tuang susu dingin ke dalam milk jug, sekitar sepertiga penuh.',
      'Steam susu hingga mencapai suhu 65-70°C dan tekstur microfoam yang halus.',
      'Goyangkan milk jug untuk mencampur busa dan menghilangkan gelembung besar.',
      'Miringkan cangkir, mulai tuang susu dari ketinggian untuk mencampur dengan espresso.',
      'Dekatkan jug ke permukaan saat cangkir hampir penuh, lalu mulai buat pola (misal: hati).',
      'Selesaikan pola dan tegakkan cangkir.'
    ]
  },
  {
    id: '7',
    name: 'Rencana Bisnis Kafe',
    description: 'Templat komprehensif untuk merencanakan kedai kopi Anda sendiri, dari konsep hingga proyeksi keuangan.',
    origin: 'Panduan',
    image: PlaceHolderImages.find(img => img.id === 'cafe-1')?.imageUrl || '',
    category: 'cafe-management',
  },
  {
    id: '8',
    name: 'Frappe Base Powder',
    description: 'Bubuk dasar untuk membuat minuman frappe yang lembut dan stabil.',
    origin: 'Bahan',
    image: PlaceHolderImages.find(img => img.id === 'syrup-1')?.imageUrl || '',
    category: 'bahan-pelengkap',
  },
  {
    id: '9',
    name: 'Sirup Karamel',
    description: 'Sirup rasa karamel klasik untuk menambah rasa manis dan aroma pada kopi, latte, atau frappe.',
    origin: 'Bahan',
    image: PlaceHolderImages.find(img => img.id === 'syrup-2')?.imageUrl || '',
    category: 'bahan-pelengkap',
  }
];

let creators: Creator[] = [
    {
        id: 'creator-1',
        name: 'Ahmad Sutejo',
        title: 'Pengembang Utama',
        description: 'Ahmad adalah seorang pengembang perangkat lunak dengan hasrat untuk kopi dan teknologi. Dia memimpin pengembangan teknis CoffeLearning, memastikan platform berjalan lancar dan selalu menggunakan teknologi terbaru untuk memberikan pengalaman belajar terbaik bagi para penggemar kopi.',
        image: 'https://picsum.photos/seed/person1/512/512'
    },
    {
        id: 'creator-2',
        name: 'Siti Nurhaliza',
        title: 'Ahli Konten & Barista',
        description: 'Siti adalah seorang barista profesional dengan pengalaman lebih dari satu dekade di industri kopi. Keahliannya dalam menyeduh dan pengetahuannya yang mendalam tentang biji kopi menjadi landasan utama untuk semua konten edukasi yang ada di CoffeLearning. Dia berdedikasi untuk berbagi cintanya pada kopi.',
        image: 'https://picsum.photos/seed/person2/512/512'
    }
]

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
    id: `item-${Date.now()}`,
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

// Creator data management
export async function getCreators(): Promise<Creator[]> {
    return creators;
}

export async function addCreator(creatorData: Omit<Creator, 'id'>): Promise<Creator> {
    const newCreator: Creator = {
      id: `creator-${Date.now()}`,
      ...creatorData,
    };
    creators.push(newCreator);
    return newCreator;
}

export async function updateCreator(updatedCreator: Creator): Promise<Creator | null> {
    const creatorIndex = creators.findIndex(creator => creator.id === updatedCreator.id);
    if (creatorIndex > -1) {
        creators[creatorIndex] = updatedCreator;
        return updatedCreator;
    }
    return null;
}

export async function deleteCreator(id: string): Promise<{ success: boolean }> {
    const initialLength = creators.length;
    creators = creators.filter(creator => creator.id !== id);
    return { success: creators.length < initialLength };
}
