'use client';

import { useForm } from 'react-hook-form';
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
import { addCreatorAction, updateCreatorAction } from '../../actions';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2, Files, Copy, ClipboardPaste } from 'lucide-react';
import type { Creator } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  image: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
});

const jsonTemplate = {
  name: "Nama Pencipta",
  title: "Jabatan Pencipta",
  description: "Deskripsi singkat tentang pencipta, minimal 10 karakter.",
  image: "https://url-gambar-anda.com/foto.jpg"
};

type CreatorFormProps = {
  creator: Creator | null;
  onSuccess: (updatedCreators: Creator[]) => void;
  onCancel: () => void;
};

export function CreatorForm({ creator, onSuccess, onCancel }: CreatorFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [jsonInput, setJsonInput] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: creator?.name || '',
      title: creator?.title || '',
      description: creator?.description || '',
      image: creator?.image || '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const action = creator ? updateCreatorAction : addCreatorAction;
    
    const payload = creator ? { id: creator.id, ...values } : values;
    
    // @ts-ignore
    const result = await action(payload);
    
    setIsSubmitting(false);

    if (result.success && result.creators) {
      onSuccess(result.creators);
      toast({
        title: 'Success',
        description: `Creator ${creator ? 'updated' : 'added'} successfully.`,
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
          form.setValue(key as any, parsedJson[key]);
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
                    <p className="text-xs text-muted-foreground">Salin dan modifikasi format JSON di bawah ini:</p>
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
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl><Input placeholder="e.g. Lead Developer" {...field} /></FormControl>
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
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image URL</FormLabel>
              <FormControl><Input placeholder="https://..." {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2 mt-4">
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {creator ? 'Save Changes' : 'Add Creator'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
