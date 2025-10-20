'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { addItemAction, updateItemAction } from '../../actions';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { CoffeeItem } from '@/lib/types';
import { categories } from '@/lib/types';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';

const flavorProfileSchema = z.object({
  acidity: z.number().min(0).max(5),
  sweetness: z.number().min(0).max(5),
  body: z.number().min(0).max(5),
  bitterness: z.number().min(0).max(5),
});

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  origin: z.string().min(2, { message: 'Origin is required.' }),
  image: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  category: z.enum(['coffee-beans', 'tools-equipment', 'brewing-recipes', 'barista-learning', 'cafe-management', 'bahan-pelengkap']),
  flavorProfile: flavorProfileSchema.optional(),
});

type ItemFormProps = {
  item: CoffeeItem | null;
  onSuccess: (updatedItems: CoffeeItem[]) => void;
  onCancel: () => void;
};

export function ItemForm({ item, onSuccess, onCancel }: ItemFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      origin: item?.origin || '',
      image: item?.image || '',
      category: item?.category || 'coffee-beans',
      flavorProfile: item?.flavorProfile || { acidity: 3, sweetness: 3, body: 3, bitterness: 2 },
    },
  });

  const watchCategory = form.watch('category');

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const action = item ? updateItemAction : addItemAction;
    
    const payload = item ? { id: item.id, ...values } : values;
    
    if (payload.category !== 'coffee-beans') {
      delete payload.flavorProfile;
    }

    // @ts-ignore
    const result = await action(payload);
    
    setIsSubmitting(false);

    if (result.success && result.items) {
      onSuccess(result.items);
      toast({
        title: 'Success',
        description: `Item ${item ? 'updated' : 'added'} successfully.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Something went wrong.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4 pr-1">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl><Input {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl><Textarea {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="origin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Origin / Type</FormLabel>
              <FormControl><Input placeholder="e.g. Aceh, Indonesia or Guide" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image URL</FormLabel>
              <FormControl><Input placeholder="https://..." {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {watchCategory === 'coffee-beans' && (
          <div className="space-y-6 pt-4">
            <Separator />
            <h4 className="text-md font-semibold leading-none">Flavor Profile</h4>
            <Controller
              name="flavorProfile.acidity"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Acidity: {field.value}</FormLabel>
                  <FormControl>
                    <Slider defaultValue={[field.value]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Controller
              name="flavorProfile.sweetness"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sweetness: {field.value}</FormLabel>
                  <FormControl>
                    <Slider defaultValue={[field.value]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Controller
              name="flavorProfile.body"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Body: {field.value}</FormLabel>
                  <FormControl>
                    <Slider defaultValue={[field.value]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Controller
              name="flavorProfile.bitterness"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bitterness: {field.value}</FormLabel>
                  <FormControl>
                    <Slider defaultValue={[field.value]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Separator />
          </div>
        )}

        <div className="flex justify-end gap-2 mt-4">
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {item ? 'Save Changes' : 'Add Item'}
          </Button>
        </div>
      </form>
    </Form>
  );
}

    