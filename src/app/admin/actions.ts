'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { login, logout } from '@/lib/auth';
import { getItems, addItem, updateItem, deleteItem, getCreators, addCreator, updateCreator, deleteCreator } from '@/lib/data';
import type { CoffeeItem, Creator } from '@/lib/types';
import { categories } from '@/lib/types';

type ActionResponse = {
  success: boolean;
  error?: string;
  items?: CoffeeItem[];
  creators?: Creator[];
};

export async function handleLogin(username: string, password: string): Promise<{success: boolean, message: string}> {
  const result = await login(username, password);
  if (result.success) {
    redirect('/admin/dashboard');
  }
  return result;
}

export async function handleLogout() {
  await logout();
}

const flavorProfileSchema = z.object({
  acidity: z.number().min(0).max(5),
  sweetness: z.number().min(0).max(5),
  body: z.number().min(0).max(5),
  bitterness: z.number().min(0).max(5),
});

const itemSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  origin: z.string().min(2),
  image: z.string().url().optional().or(z.literal('')),
  category: z.enum(['coffee-beans', 'tools-equipment', 'brewing-recipes', 'barista-learning', 'cafe-management', 'bahan-pelengkap']),
  flavorProfile: flavorProfileSchema.optional(),
});

const updateItemSchema = itemSchema.extend({
  id: z.string(),
});

const creatorSchema = z.object({
  name: z.string().min(2),
  title: z.string().min(2),
  description: z.string().min(10),
  image: z.string().url().optional().or(z.literal('')),
});

const updateCreatorSchema = creatorSchema.extend({
  id: z.string(),
});


export async function addItemAction(
  payload: z.infer<typeof itemSchema>
): Promise<ActionResponse> {
  const validation = itemSchema.safeParse(payload);
  if (!validation.success) {
    return { success: false, error: validation.error.message };
  }

  try {
    await addItem(validation.data);
    const updatedItems = await getItems();
    revalidatePath('/admin/dashboard');
    categories.forEach(cat => revalidatePath(`/${cat.id}`));
    revalidatePath('/');
    return { success: true, items: updatedItems };
  } catch (e) {
    return { success: false, error: 'Failed to add item.' };
  }
}

export async function updateItemAction(
  payload: z.infer<typeof updateItemSchema>
): Promise<ActionResponse> {
  const validation = updateItemSchema.safeParse(payload);
  if (!validation.success) {
    return { success: false, error: validation.error.message };
  }

  try {
    const result = await updateItem(validation.data);
    if (!result) {
        return { success: false, error: 'Item not found.' };
    }
    const updatedItems = await getItems();
    revalidatePath('/admin/dashboard');
    categories.forEach(cat => revalidatePath(`/${cat.id}`));
    revalidatePath('/');
    return { success: true, items: updatedItems };
  } catch (e) {
    return { success: false, error: 'Failed to update item.' };
  }
}

export async function deleteItemAction(id: string): Promise<ActionResponse> {
  if (!id) {
    return { success: false, error: 'Item ID is required.' };
  }
  
  try {
    const result = await deleteItem(id);
    if (!result.success) {
      return { success: false, error: 'Item not found or already deleted.' };
    }
    const updatedItems = await getItems();
    revalidatePath('/admin/dashboard');
    categories.forEach(cat => revalidatePath(`/${cat.id}`));
    revalidatePath('/');
    return { success: true, items: updatedItems };
  } catch (e) {
    return { success: false, error: 'Failed to delete item.' };
  }
}

export async function addCreatorAction(
  payload: z.infer<typeof creatorSchema>
): Promise<ActionResponse> {
  const validation = creatorSchema.safeParse(payload);
  if (!validation.success) {
    return { success: false, error: validation.error.message };
  }

  try {
    await addCreator(validation.data);
    const updatedCreators = await getCreators();
    revalidatePath('/admin/dashboard');
    revalidatePath('/creators');
    revalidatePath('/');
    return { success: true, creators: updatedCreators };
  } catch (e) {
    return { success: false, error: 'Failed to add creator.' };
  }
}

export async function updateCreatorAction(
  payload: z.infer<typeof updateCreatorSchema>
): Promise<ActionResponse> {
  const validation = updateCreatorSchema.safeParse(payload);
  if (!validation.success) {
    return { success: false, error: validation.error.message };
  }

  try {
    const result = await updateCreator(validation.data);
    if (!result) {
        return { success: false, error: 'Creator not found.' };
    }
    const updatedCreators = await getCreators();
    revalidatePath('/admin/dashboard');
    revalidatePath('/creators');
    revalidatePath('/');
    return { success: true, creators: updatedCreators };
  } catch (e) {
    return { success: false, error: 'Failed to update creator.' };
  }
}

export async function deleteCreatorAction(id: string): Promise<ActionResponse> {
  if (!id) {
    return { success: false, error: 'Creator ID is required.' };
  }
  
  try {
    const result = await deleteCreator(id);
    if (!result.success) {
      return { success: false, error: 'Creator not found or already deleted.' };
    }
    const updatedCreators = await getCreators();
    revalidatePath('/admin/dashboard');
    revalidatePath('/creators');
    revalidatePath('/');
    return { success: true, creators: updatedCreators };
  } catch (e) {
    return { success: false, error: 'Failed to delete creator.' };
  }
}
