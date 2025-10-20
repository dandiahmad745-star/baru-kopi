import fs from 'fs/promises';
import path from 'path';
import type { CoffeeItem, Category, Creator } from './types';

// Define paths to our JSON data files
const itemsPath = path.join(process.cwd(), 'src', 'data', 'items.json');
const creatorsPath = path.join(process.cwd(), 'src', 'data', 'creators.json');

// Helper function to read data from a JSON file
async function readData<T>(filePath: string): Promise<T[]> {
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    // If the file doesn't exist, return an empty array
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    console.error(`Error reading data from ${filePath}:`, error);
    throw error;
  }
}

// Helper function to write data to a JSON file
async function writeData<T>(filePath: string, data: T[]): Promise<void> {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing data to ${filePath}:`, error);
    throw error;
  }
}

// --- Item Data Management ---

export async function getItems(category?: Category): Promise<CoffeeItem[]> {
  const items = await readData<CoffeeItem>(itemsPath);
  if (category) {
    return items.filter(item => item.category === category);
  }
  return items;
}

export async function getItemById(id: string): Promise<CoffeeItem | undefined> {
  const items = await readData<CoffeeItem>(itemsPath);
  return items.find(item => item.id === id);
}

export async function addItem(itemData: Omit<CoffeeItem, 'id'>): Promise<CoffeeItem> {
  const items = await readData<CoffeeItem>(itemsPath);
  const newItem: CoffeeItem = {
    ...itemData,
    id: new Date().getTime().toString(), // Simple unique ID generation
  };
  items.push(newItem);
  await writeData(itemsPath, items);
  return newItem;
}

export async function updateItem(updatedItem: CoffeeItem): Promise<CoffeeItem | null> {
  let items = await readData<CoffeeItem>(itemsPath);
  const itemIndex = items.findIndex(item => item.id === updatedItem.id);

  if (itemIndex === -1) {
    return null; // Item not found
  }

  items[itemIndex] = { ...items[itemIndex], ...updatedItem };
  await writeData(itemsPath, items);
  return items[itemIndex];
}

export async function deleteItem(id: string): Promise<{ success: boolean }> {
  let items = await readData<CoffeeItem>(itemsPath);
  const initialLength = items.length;
  items = items.filter(item => item.id !== id);

  if (items.length === initialLength) {
    return { success: false }; // Item not found
  }

  await writeData(itemsPath, items);
  return { success: true };
}

// --- Creator Data Management ---

export async function getCreators(): Promise<Creator[]> {
  return await readData<Creator>(creatorsPath);
}

export async function addCreator(creatorData: Omit<Creator, 'id'>): Promise<Creator> {
  const creators = await readData<Creator>(creatorsPath);
  const newCreator: Creator = {
    ...creatorData,
    id: new Date().getTime().toString(), // Simple unique ID generation
  };
  creators.push(newCreator);
  await writeData(creatorsPath, creators);
  return newCreator;
}

export async function updateCreator(updatedCreator: Creator): Promise<Creator | null> {
  let creators = await readData<Creator>(creatorsPath);
  const creatorIndex = creators.findIndex(c => c.id === updatedCreator.id);

  if (creatorIndex === -1) {
    return null;
  }

  creators[creatorIndex] = { ...creators[creatorIndex], ...updatedCreator };
  await writeData(creatorsPath, creators);
  return creators[creatorIndex];
}

export async function deleteCreator(id: string): Promise<{ success: boolean }> {
  let creators = await readData<Creator>(creatorsPath);
  const initialLength = creators.length;
  creators = creators.filter(c => c.id !== id);

  if (creators.length === initialLength) {
    return { success: false };
  }

  await writeData(creatorsPath, creators);
  return { success: true };
}
