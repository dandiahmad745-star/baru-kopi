'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { CoffeeItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Utensils, Coffee, Droplet, Thermometer, Leaf, X, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

type RecipeDetailModalProps = {
  isOpen: boolean;
  onClose: () => void;
  item: CoffeeItem;
};

export function RecipeDetailModal({ isOpen, onClose, item }: RecipeDetailModalProps) {
  const placeholderImage = PlaceHolderImages.find(p => p.id === 'placeholder-item');
  const imageUrl = item.image || placeholderImage?.imageUrl || "https://picsum.photos/seed/default/800/600";
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    if (!contentRef.current) return;
    setIsDownloading(true);
    try {
        const canvas = await html2canvas(contentRef.current, { 
            scale: 2,
            useCORS: true, 
            backgroundColor: '#0a0a0a',
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${item.name.replace(/ /g, '_')}.pdf`);
    } catch (error) {
        console.error("Error generating PDF:", error);
    } finally {
        setIsDownloading(false);
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[90vw] h-[90vh] flex flex-col p-0 rounded-lg">
         <DialogClose asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-50 bg-black/50 hover:bg-black/75 text-white hover:text-white">
            <X className="w-5 h-5"/>
            <span className="sr-only">Close</span>
          </Button>
        </DialogClose>
        <div id="pdf-content" ref={contentRef} className="flex flex-col md:flex-row bg-background w-full h-full overflow-hidden">
            <div className="relative w-full h-1/3 md:h-full md:w-1/2 flex-shrink-0">
            <Image
                src={imageUrl}
                alt={item.name}
                fill
                className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint="coffee recipe"
                crossOrigin="anonymous"
            />
            </div>
            <div className="w-full flex flex-col flex-grow overflow-hidden">
            <ScrollArea className="flex-grow">
                <div className="p-6 space-y-6">
                 <DialogHeader className="p-0 text-left flex-row justify-between items-start">
                    <DialogTitle className="text-3xl font-bold">{item.name}</DialogTitle>
                    <Button variant="outline" size="sm" onClick={handleDownloadPdf} disabled={isDownloading}>
                        {isDownloading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                        Unduh PDF
                    </Button>
                 </DialogHeader>

                <div>
                    <Badge variant="secondary" className="font-normal mb-2">{item.origin}</Badge>
                    <p className="text-muted-foreground">{item.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {item.tools && item.tools.length > 0 && (
                        <div className="flex items-start space-x-3">
                        <div className="p-2 bg-secondary rounded-full"><Utensils className="w-5 h-5 text-primary" /></div>
                        <div>
                            <h4 className="font-semibold">Alat</h4>
                            <p className="text-sm text-muted-foreground">{item.tools.join(', ')}</p>
                        </div>
                        </div>
                    )}
                    {item.coffeeDose && (
                        <div className="flex items-start space-x-3">
                        <div className="p-2 bg-secondary rounded-full"><Coffee className="w-5 h-5 text-primary" /></div>
                        <div>
                            <h4 className="font-semibold">Dosis Kopi</h4>
                            <p className="text-sm text-muted-foreground">{item.coffeeDose}</p>
                        </div>
                        </div>
                    )}
                    {item.waterRatio && (
                        <div className="flex items-start space-x-3">
                        <div className="p-2 bg-secondary rounded-full"><Droplet className="w-5 h-5 text-primary" /></div>
                        <div>
                            <h4 className="font-semibold">Rasio Air</h4>
                            <p className="text-sm text-muted-foreground">{item.waterRatio}</p>
                        </div>
                        </div>
                    )}
                    {item.waterTemp && (
                        <div className="flex items-start space-x-3">
                            <div className="p-2 bg-secondary rounded-full"><Thermometer className="w-5 h-5 text-primary" /></div>
                            <div>
                            <h4 className="font-semibold">Suhu</h4>
                            <p className="text-sm text-muted-foreground">{item.waterTemp}</p>
                            </div>
                        </div>
                    )}
                </div>

                {item.tastingNotes && item.tastingNotes.length > 0 && (
                    <div>
                        <h4 className="font-semibold flex items-center mb-2"><Leaf className="w-5 h-5 mr-2 text-primary" /> Perkiraan Rasa</h4>
                        <div className="flex flex-wrap gap-2">
                            {item.tastingNotes.map(note => <Badge key={note} variant="outline">{note}</Badge>)}
                        </div>
                    </div>
                )}
                
                {item.brewingSteps && item.brewingSteps.length > 0 && (
                    <div>
                        <h4 className="font-semibold mb-2">Langkah Penyeduhan</h4>
                        <ol className="list-decimal list-inside space-y-2 text-muted-foreground text-sm">
                            {item.brewingSteps.map((step, index) => <li key={index}>{step}</li>)}
                        </ol>
                    </div>
                )}
                </div>
            </ScrollArea>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
