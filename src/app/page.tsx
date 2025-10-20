import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { categories } from '@/lib/types';
import { Coffee, Wrench, NotebookText, GraduationCap, Building, Package } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const categoryIcons: { [key: string]: React.ReactNode } = {
  'coffee-beans': <Coffee className="w-8 h-8 text-primary" />,
  'tools-equipment': <Wrench className="w-8 h-8 text-primary" />,
  'brewing-recipes': <NotebookText className="w-8 h-8 text-primary" />,
  'barista-learning': <GraduationCap className="w-8 h-8 text-primary" />,
  'cafe-management': <Building className="w-8 h-8 text-primary" />,
  'bahan-pelengkap': <Package className="w-8 h-8 text-primary" />,
};

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col items-center bg-background text-foreground">
      <section className="w-full text-center py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Selamat Datang di CoffeLearning
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Panduan utama Anda ke dunia kopi. Jelajahi biji, teknik menyeduh, dan seni barista dalam platform yang modern dan intuitif.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/coffee-beans">Mulai Menjelajah <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Selami Dunia Kopi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
             <Link href={`/${category.id}`} key={category.id} className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 border">
                <CardContent className="p-6 flex flex-col items-start h-full">
                  <div className="p-3 rounded-full bg-secondary mb-4">
                     {categoryIcons[category.id]}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground flex-grow mb-4">
                    {category.description}
                  </p>
                  <div className="mt-auto text-sm font-semibold text-primary group-hover:underline flex items-center">
                     Lihat Selengkapnya <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
             </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
