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
    if (!item) return;
    setIsDownloading(true);

    try {
        const pdf = new jsPDF();
        const pageHeight = pdf.internal.pageSize.height;
        const pageWidth = pdf.internal.pageSize.width;
        let y = 15;

        // Title
        pdf.setFontSize(22);
        pdf.setFont('helvetica', 'bold');
        const titleLines = pdf.splitTextToSize(item.name, 180);
        pdf.text(titleLines, 15, y);
        y += (titleLines.length * 8) + 10;

        // Description
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'normal');
        const descriptionLines = pdf.splitTextToSize(item.description, 180);
        pdf.text(descriptionLines, 15, y);
        y += (descriptionLines.length * 5) + 10;

        if (y > pageHeight - 30) { pdf.addPage(); y = 15; }

        // Parameters Grid
        pdf.setFontSize(12);
        const col1 = 15;
        const col2 = 110;
        
        if (item.tools && item.tools.length > 0) {
            pdf.setFont('helvetica', 'bold');
            pdf.text('Alat:', col1, y);
            pdf.setFont('helvetica', 'normal');
            const tools = pdf.splitTextToSize(item.tools.join(', '), pageWidth - col1 - 45);
            pdf.text(tools, col1 + 20, y);
            y += (tools.length * 5) + 5;
        }
        if (y > pageHeight - 30) { pdf.addPage(); y = 15; }

        if (item.coffeeDose) {
            pdf.setFont('helvetica', 'bold');
            pdf.text('Dosis Kopi:', col1, y);
            pdf.setFont('helvetica', 'normal');
            pdf.text(item.coffeeDose, col1 + 30, y);
        }
        if (item.waterRatio) {
            pdf.setFont('helvetica', 'bold');
            pdf.text('Rasio Air:', col2, y);
            pdf.setFont('helvetica', 'normal');
            pdf.text(item.waterRatio, col2 + 25, y);
        }
        y += 7;

        if (y > pageHeight - 30) { pdf.addPage(); y = 15; }
        
        if (item.waterTemp) {
            pdf.setFont('helvetica', 'bold');
            pdf.text('Suhu:', col1, y);
            pdf.setFont('helvetica', 'normal');
            pdf.text(item.waterTemp, col1 + 30, y);
        }
        y += 10;

        if (y > pageHeight - 30) { pdf.addPage(); y = 15; }

        // Brewing Steps
        if (item.brewingSteps && item.brewingSteps.length > 0) {
            pdf.setFontSize(14);
            pdf.setFont('helvetica', 'bold');
            pdf.text('Langkah Penyeduhan', 15, y);
            y += 8;

            pdf.setFontSize(11);
            pdf.setFont('helvetica', 'normal');
            item.brewingSteps.forEach((step, index) => {
                if (y > pageHeight - 20) {
                    pdf.addPage();
                    y = 15;
                }
                const stepLines = pdf.splitTextToSize(`${index + 1}. ${step}`, pageWidth - 35);
                pdf.text(stepLines, 20, y);
                y += (stepLines.length * 5) + 3;
            });
        }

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
         <DialogClose asChild>
          <Button variant="ghost" size="icon" className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/75 text-white hover:text-white rounded-full">
            <X className="w-5 h-5"/>
            <span className="sr-only">Close</span>
          </Button>
        </DialogClose>
        <div id="pdf-content-wrapper" className="flex flex-col md:flex-row bg-background w-full h-full overflow-hidden">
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
                <div ref={contentRef} id="pdf-content" className="p-6 space-y-6">
                 <DialogHeader className="p-0 text-left flex-row justify-between items-start">
                    <DialogTitle className="text-3xl font-bold">{item.name}</DialogTitle>
                    <Button variant="outline" size="sm" onClick={handleDownloadPdf} disabled={isDownloading} className='mt-1'>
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
