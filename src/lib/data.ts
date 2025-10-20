import type { CoffeeItem, Category, Creator } from './types';
import { supabase } from './supabase-client';

// The in-memory data has been commented out, as we are now attempting to use Supabase.
/*
let items: CoffeeItem[] = [ ... ];
let creators: Creator[] = [ ... ];
*/

// --- Supabase Data Management ---
// NOTE: This code is experimental and likely non-functional.
// It assumes a Supabase setup with tables 'items' and 'creators'
// that perfectly match the 'CoffeeItem' and 'Creator' types.

export async function getItems(category?: Category): Promise<CoffeeItem[]> {
  let query = supabase.from('items').select('*');
  
  if (category) {
    query = query.eq('category', category);
  }

  const { data, error } = await query;
  
  if (error) {
    console.error('Error fetching items from Supabase:', error);
    return [];
  }
  
  // Assuming the data from Supabase matches the CoffeeItem type structure.
  // This is a major assumption that might not hold true.
  return data as CoffeeItem[];
}

export async function getItemById(id: string): Promise<CoffeeItem | undefined> {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching item by id from Supabase:', error);
    return undefined;
  }
  
  return data as CoffeeItem;
}

export async function addItem(itemData: Omit<CoffeeItem, 'id'>): Promise<CoffeeItem> {
  const { data, error } = await supabase
    .from('items')
    .insert([itemData])
    .select()
    .single();

  if (error) {
    console.error('Error adding item to Supabase:', error);
    throw new Error('Failed to add item.');
  }

  return data as CoffeeItem;
}

export async function updateItem(updatedItem: CoffeeItem): Promise<CoffeeItem | null> {
  const { data, error } = await supabase
    .from('items')
    .update(updatedItem)
    .eq('id', updatedItem.id)
    .select()
    .single();
    
  if (error) {
    console.error('Error updating item in Supabase:', error);
    return null;
  }

  return data as CoffeeItem;
}

export async function deleteItem(id: string): Promise<{ success: boolean }> {
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting item from Supabase:', error);
    return { success: false };
  }

  return { success: true };
}

// Creator data management
export async function getCreators(): Promise<Creator[]> {
    const { data, error } = await supabase.from('creators').select('*');
    if (error) {
        console.error('Error fetching creators from Supabase:', error);
        return [];
    }
    return data as Creator[];
}

export async function addCreator(creatorData: Omit<Creator, 'id'>): Promise<Creator> {
    const { data, error } = await supabase
        .from('creators')
        .insert([creatorData])
        .select()
        .single();
    
    if (error) {
        console.error('Error adding creator to Supabase:', error);
        throw new Error('Failed to add creator.');
    }
    return data as Creator;
}

export async function updateCreator(updatedCreator: Creator): Promise<Creator | null> {
    const { data, error } = await supabase
        .from('creators')
        .update(updatedCreator)
        .eq('id', updatedCreator.id)
        .select()
        .single();

    if (error) {
        console.error('Error updating creator in Supabase:', error);
        return null;
    }
    return data as Creator;
}

export async function deleteCreator(id: string): Promise<{ success: boolean }> {
    const { error } = await supabase
        .from('creators')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting creator from Supabase:', error);
        return { success: false };
    }
    return { success: true };
}
