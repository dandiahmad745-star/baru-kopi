'use client';

import { useState, useEffect } from 'react';
import { getItems } from '@/lib/data';
import { categories, type CoffeeItem } from '@/lib/types';
import ItemCard from '@/components/item-card';
import { RecipeDetailModal } from '@/components/modals/recipe-detail-modal';
import { BeanDetailModal } from '@/components/modals/bean-detail-modal';
import { notFound } from 'next/navigation';

export function CategoryClientPage({ category }: { category: string }) {
  const [items, setItems] = useState<CoffeeItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<CoffeeItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryInfo = categories.find(c => c.id === category);

  useEffect(() => {
    if (categoryInfo) {
      getItems(categoryInfo.id).then(setItems);
    }
  }, [categoryInfo]);

  if (!categoryInfo) {
    notFound();
  }

  const handleItemClick = (item: CoffeeItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };
  
  const renderModal = () => {
    if (!selectedItem) return null;

    if (selectedItem.category === 'coffee-beans') {
      return (
        <BeanDetailModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          item={selectedItem}
        />
      );
    }
    
    if (selectedItem.category === 'brewing-recipes' || selectedItem.category === 'barista-learning') {
        return (
            <RecipeDetailModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                item={selectedItem}
            />
        )
    }

    // Potentially more modal types for other categories in the future
    // For now, we can decide if we want a default modal or none for other categories.
    // Let's not open a modal for other categories for now.
    return null;
  };

  const onItemClick = (item: CoffeeItem) => {
    if (item.category === 'coffee-beans' || item.category === 'brewing-recipes' || item.category === 'barista-learning') {
        handleItemClick(item);
    }
    // For other categories, clicking does nothing for now.
  }

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">{categoryInfo.name}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{categoryInfo.description}</p>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map(item => (
            <ItemCard key={item.id} item={item} onClick={() => onItemClick(item)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">Belum ada item yang ditemukan di kategori ini.</p>
        </div>
      )}

      {renderModal()}
    </div>
  );
}
