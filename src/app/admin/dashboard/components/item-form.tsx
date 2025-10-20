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
import { useState, useEffect } from 'react';
import { Loader2, Files, Copy, ClipboardPaste } from 'lucide-react';
import type { CoffeeItem, Category } from '@/lib/types';
import { categories } from '@/lib/types';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
  tastingNotes: z.array(z.string()).optional(),
  altitude: z.string().optional(),
  process: z.string().optional(),
  tools: z.array(z.string()).optional(),
  coffeeDose: z.string().optional(),
  waterRatio: z.string().optional(),
  waterTemp: z.string().optional(),
  brewingSteps: z.array(z.string()).optional(),
});

const generateJsonTemplate = (category: Category) => {
    const baseTemplate = {
        name: "Nama Item",
        description: "Deskripsi item minimal 10 karakter.",
        origin: "Asal / Tipe Item",
        image: "https://url-gambar.com/gambar.jpg",
        category: category,
    };

    if (category === 'coffee-beans') {
        return {
            ...baseTemplate,
            tastingNotes: ["Fruity", "Floral"],
            altitude: "1200-1500 mdpl",
            process: "Natural",
            flavorProfile: { acidity: 4, sweetness: 3, body: 3, bitterness: 2 },
        };
    }

    if (category === 'brewing-recipes' || category === 'barista-learning') {
        return {
            ...baseTemplate,
            tastingNotes: ["Sweet", "Balanced"],
            tools: ["V60 Dripper", "Grinder"],
            coffeeDose: "15 gram",
            waterRatio: "1:15",
            waterTemp: "92°C",
            brewingSteps: ["Langkah 1:...", "Langkah 2:...", "Langkah 3:..."]
        };
    }
    
    return baseTemplate;
};


type ItemFormProps = {
  item: CoffeeItem | null;
  onSuccess: (updatedItems: CoffeeItem[]) => void;
  onCancel: () => void;
};

export function ItemForm({ item, onSuccess, onCancel }: ItemFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [jsonInput, setJsonInput] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      origin: item?.origin || '',
      image: item?.image || '',
      category: item?.category || 'coffee-beans',
      flavorProfile: item?.flavorProfile || { acidity: 3, sweetness: 3, body: 3, bitterness: 2 },
      tastingNotes: item?.tastingNotes || [],
      altitude: item?.altitude || '',
      process: item?.process || '',
      tools: item?.tools || [],
      coffeeDose: item?.coffeeDose || '',
      waterRatio: item?.waterRatio || '',
      waterTemp: item?.waterTemp || '',
      brewingSteps: item?.brewingSteps || [],
    },
  });

  const watchCategory = form.watch('category');
  const [jsonTemplate, setJsonTemplate] = useState(generateJsonTemplate(form.getValues('category')));

  useEffect(() => {
    setJsonTemplate(generateJsonTemplate(watchCategory));
  }, [watchCategory]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const action = item ? updateItemAction : addItemAction;
    
    const payload = item ? { id: item.id, ...values } : values;
    
    // Clean up fields not relevant to the category
    if (payload.category !== 'coffee-beans') {
      delete payload.flavorProfile;
      delete payload.altitude;
      delete payload.process;
    }
     if (payload.category !== 'brewing-recipes' && payload.category !== 'barista-learning') {
      delete payload.tools;
      delete payload.coffeeDose;
      delete payload.waterRatio;
      delete payload.waterTemp;
      delete payload.brewingSteps;
    }
     if (payload.category !== 'coffee-beans' && payload.category !== 'brewing-recipes' && payload.category !== 'barista-learning') {
        delete payload.tastingNotes;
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

  const handleApplyJson = () => {
    try {
      const parsedJson = JSON.parse(jsonInput);
      for (const key in parsedJson) {
        if (form.getValues(key as keyof z.infer<typeof formSchema>) !== undefined) {
          // Handle specific types if needed, e.g. converting comma-separated strings to array
          if ((key === 'tastingNotes' || key === 'tools' || key === 'brewingSteps') && typeof parsedJson[key] === 'string') {
              form.setValue(key as any, (parsedJson[key] as string).split(',').map(s => s.trim()));
          } else {
              form.setValue(key as any, parsedJson[key]);
          }
        }
      }
      toast({
        title: 'JSON Applied',
        description: 'Form has been populated with data from JSON.',
      });
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Invalid JSON',
        description: 'The provided JSON string is not valid.',
      });
    }
  };

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonTemplate, null, 2));
    toast({
      title: 'Template disalin!',
      description: 'Format JSON telah disalin ke clipboard Anda.',
    });
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setJsonInput(text);
      toast({
        title: 'JSON Ditempel!',
        description: 'Data dari clipboard telah ditempel ke area teks.',
      });
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Gagal menempel',
        description: 'Tidak dapat membaca dari clipboard. Pastikan Anda telah memberikan izin.',
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="json-template">
            <AccordionTrigger>
                <div className="flex items-center gap-2 text-sm">
                    <Files className="h-4 w-4" />
                    <span>Gunakan Template JSON (Opsional)</span>
                </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
               <div className="space-y-2">
                <div className="flex justify-end">
                    <Button type="button" variant="ghost" size="sm" onClick={handlePasteFromClipboard} className="gap-2">
                        <ClipboardPaste className="h-4 w-4" />
                        Tempel
                    </Button>
                </div>
                <Textarea
                    placeholder="Tempelkan data JSON di sini..."
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    className="min-h-[100px] font-mono text-xs"
                />
              </div>
              <Button type="button" variant="secondary" size="sm" onClick={handleApplyJson}>Terapkan JSON</Button>
               <div>
                 <div className="flex justify-between items-center mb-2">
                    <p className="text-xs text-muted-foreground">Format JSON untuk kategori <span className="font-semibold text-foreground">{categories.find(c => c.id === watchCategory)?.name}</span>:</p>
                    <Button type="button" variant="ghost" size="sm" onClick={handleCopyTemplate} className="gap-2">
                        <Copy className="h-4 w-4" />
                        Salin
                    </Button>
                </div>
                <pre className="p-2 bg-muted rounded-md text-xs overflow-x-auto">
                  <code>{JSON.stringify(jsonTemplate, null, 2)}</code>
                </pre>
               </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Separator />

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

        {(watchCategory === 'coffee-beans' || watchCategory === 'brewing-recipes' || watchCategory === 'barista-learning') && (
            <FormField
                control={form.control}
                name="tastingNotes"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Tasting Notes (pisahkan dengan koma)</FormLabel>
                    <FormControl><Input 
                        {...field}
                        value={Array.isArray(field.value) ? field.value.join(', ') : ''} 
                        onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))}
                    /></FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
        )}


        {watchCategory === 'coffee-beans' && (
          <div className="space-y-6 pt-4">
            <Separator />
            <h4 className="text-md font-semibold leading-none">Coffee Bean Details</h4>
            <FormField
              control={form.control}
              name="altitude"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Altitude</FormLabel>
                  <FormControl><Input placeholder="e.g. 1200-1500 mdpl" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="process"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Process</FormLabel>
                  <FormControl><Input placeholder="e.g. Natural, Washed" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <h4 className="text-md font-semibold leading-none">Flavor Profile</h4>
            <Controller
              name="flavorProfile.acidity"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Acidity: {field.value}</FormLabel>
                  <FormControl>
                    <Slider defaultValue={[field.value ?? 0]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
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
                    <Slider defaultValue={[field.value ?? 0]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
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
                    <Slider defaultValue={[field.value ?? 0]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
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
                    <Slider defaultValue={[field.value ?? 0]} min={0} max={5} step={1} onValueChange={(value) => field.onChange(value[0])} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Separator />
          </div>
        )}

        {(watchCategory === 'brewing-recipes' || watchCategory === 'barista-learning') && (
          <div className="space-y-6 pt-4">
            <Separator />
            <h4 className="text-md font-semibold leading-none">Brewing Recipe Details</h4>
             <FormField
              control={form.control}
              name="tools"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tools (pisahkan dengan koma)</FormLabel>
                  <FormControl><Input 
                    {...field}
                    value={Array.isArray(field.value) ? field.value.join(', ') : ''} 
                    onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))}
                   /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="coffeeDose"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Coffee Dose</FormLabel>
                  <FormControl><Input placeholder="e.g. 15 gram" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="waterRatio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Water Ratio</FormLabel>
                  <FormControl><Input placeholder="e.g. 1:15" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="waterTemp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Water Temperature</FormLabel>
                  <FormControl><Input placeholder="e.g. 92°C" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="brewingSteps"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Brewing Steps (1 langkah per baris)</FormLabel>
                  <FormControl><Textarea 
                    {...field}
                    value={Array.isArray(field.value) ? field.value.join('\n') : ''} 
                    onChange={(e) => field.onChange(e.target.value.split('\n'))}
                    rows={5}
                   /></FormControl>
                  <FormMessage />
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

    