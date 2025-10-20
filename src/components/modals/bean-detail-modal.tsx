'use client';

import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { CoffeeItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Leaf, Mountain, Droplets, Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

type BeanDetailModalProps = {
  isOpen: boolean;
  onClose: () => void;
  item: CoffeeItem;
};

export function BeanDetailModal({ isOpen, onClose, item }: BeanDetailModalProps) {
  const placeholderImage = PlaceHolderImages.find(p => p.id === 'placeholder-item');
  const imageUrl = item.image || placeholderImage?.imageUrl || "https://picsum.photos/seed/default/800/600";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[90vw] h-[90vh] flex flex-col p-0 rounded-lg">
         <DialogClose asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-50 bg-black/50 hover:bg-black/75 text-white hover:text-white">
            <X className="w-5 h-5"/>
            <span className="sr-only">Close</span>
          </Button>
        </DialogClose>
        <div className="relative w-full h-1/3 md:h-full md:w-1/2 flex-shrink-0">
          <Image
            src={imageUrl}
            alt={item.name}
            fill
            className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint="coffee beans"
          />
        </div>
        <div className="w-full flex flex-col flex-grow overflow-hidden">
          <ScrollArea className="flex-grow">
            <div className="p-6 space-y-6">
              <DialogHeader className="p-0 text-left">
                <DialogTitle className="text-3xl font-bold">{item.name}</DialogTitle>
              </DialogHeader>

              <div>
                <Badge variant="secondary" className="font-normal mb-2">{item.origin}</Badge>
                <p className="text-muted-foreground">{item.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-secondary rounded-full"><Mountain className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h4 className="font-semibold">Ketinggian</h4>
                    <p className="text-sm text-muted-foreground">{item.altitude || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="p-2 bg-secondary rounded-full"><Droplets className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h4 className="font-semibold">Proses</h4>
                    <p className="text-sm text-muted-foreground">{item.process || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {item.tastingNotes && item.tastingNotes.length > 0 && (
                <div>
                  <h4 className="font-semibold flex items-center mb-2"><Leaf className="w-5 h-5 mr-2 text-primary" /> Profil Rasa</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.tastingNotes.map(note => (
                       <Badge key={note} variant="outline">{note}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
