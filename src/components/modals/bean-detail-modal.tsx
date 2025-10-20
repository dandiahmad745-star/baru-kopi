'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { CoffeeItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mountain, Droplets, Download, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import jsPDF from 'jspdf';
import { FlavorProfileChart } from '@/components/charts/flavor-profile-chart';

type BeanDetailModalProps = {
  isOpen: boolean;
  onClose: () => void;
  item: CoffeeItem;
};

export function BeanDetailModal({ isOpen, onClose, item }: BeanDetailModalProps) {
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
      let y = 15;

      // Title
      pdf.setFontSize(22);
      pdf.setFont('helvetica', 'bold');
      const titleLines = pdf.splitTextToSize(item.name, 180);
      pdf.text(titleLines, 15, y);
      y += (titleLines.length * 8) + 10;

      // Origin
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.setFillColor(240, 240, 240);
      const originWidth = pdf.getStringUnitWidth(item.origin) * 12 / pdf.internal.scaleFactor + 10;
      pdf.roundedRect(14, y - 4, originWidth, 7, 3, 3, 'F');
      pdf.text(item.origin, 17, y);
      y += 12;

      // Description
      pdf.setFontSize(11);
      const descriptionLines = pdf.splitTextToSize(item.description, 180);
      pdf.text(descriptionLines, 15, y);
      y += (descriptionLines.length * 5) + 10;

      if (y > pageHeight - 20) {
        pdf.addPage();
        y = 15;
      }
      
      // Details Grid
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      if (item.altitude) {
        pdf.text('Ketinggian', 15, y);
        pdf.setFont('helvetica', 'normal');
        pdf.text(item.altitude, 60, y);
        y += 7;
      }
      if (item.process) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Proses', 15, y);
        pdf.setFont('helvetica', 'normal');
        pdf.text(item.process, 60, y);
        y += 10;
      }

      if (y > pageHeight - 20) {
        pdf.addPage();
        y = 15;
      }

      // Tasting Notes
      if (item.tastingNotes && item.tastingNotes.length > 0) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Catatan Rasa', 15, y);
        y += 8;
        
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        let x = 15;
        item.tastingNotes.forEach(note => {
          const noteWidth = pdf.getStringUnitWidth(note) * 10 / pdf.internal.scaleFactor + 10;
          if (x + noteWidth > pdf.internal.pageSize.width - 15) {
            x = 15;
            y += 8;
          }
          pdf.setFillColor(245, 245, 245);
          pdf.setDrawColor(229, 229, 229);
          pdf.roundedRect(x - 1, y - 5, noteWidth, 7, 3, 3, 'FD');
          pdf.text(note, x + 4, y);
          x += noteWidth + 5;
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
                data-ai-hint="coffee beans"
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

                        {item.flavorProfile && (
                        <div>
                            <h4 className="font-semibold mb-2">Profil Rasa</h4>
                            <div className="w-full h-64">
                            <FlavorProfileChart flavorProfile={item.flavorProfile} />
                            </div>
                        </div>
                        )}
                        
                        {item.tastingNotes && item.tastingNotes.length > 0 && (
                            <div>
                            <h4 className="font-semibold mb-2">Catatan Rasa</h4>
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
        </div>
      </DialogContent>
    </Dialog>
  );
}
