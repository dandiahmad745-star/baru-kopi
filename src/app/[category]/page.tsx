import { getItems } from '@/lib/data';
import { categories } from '@/lib/types';
import { notFound } from 'next/navigation';
import ItemCard from '@/components/item-card';

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({ params }: { params: { category: string } }) {
  const categoryInfo = categories.find(c => c.id === params.category);
  if (!categoryInfo) {
    return {
      title: 'Not Found'
    }
  }
  return {
    title: `${categoryInfo.name} | CoffeLearning`,
    description: categoryInfo.description,
  }
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const categoryInfo = categories.find(c => c.id === params.category);
  
  if (!categoryInfo) {
    notFound();
  }

  const items = await getItems(categoryInfo.id);

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">{categoryInfo.name}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{categoryInfo.description}</p>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">Belum ada item yang ditemukan di kategori ini.</p>
        </div>
      )}
    </div>
  );
}
