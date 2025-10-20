'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { login, logout } from '@/lib/auth';
import { getItems, addItem, updateItem, deleteItem } from '@/lib/data';
import type { CoffeeItem } from '@/lib/types';

type ActionResponse = {
  success: boolean;
  error?: string;
  items?: CoffeeItem[];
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

const itemSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  origin: z.string().min(2),
  image: z.string().url().optional().or(z.literal('')),
  category: z.enum(['coffee-beans', 'tools-equipment', 'brewing-recipes', 'barista-learning', 'cafe-management']),
});

const updateItemSchema = itemSchema.extend({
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
