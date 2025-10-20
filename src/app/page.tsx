import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { categories } from '@/lib/types';
import { Coffee, Wrench, NotebookText, GraduationCap, Building } from 'lucide-react';

const categoryIcons: { [key: string]: React.ReactNode } = {
  'coffee-beans': <Coffee className="w-12 h-12 text-primary" />,
  'tools-equipment': <Wrench className="w-12 h-12 text-primary" />,
  'brewing-recipes': <NotebookText className="w-12 h-12 text-primary" />,
  'barista-learning': <GraduationCap className="w-12 h-12 text-primary" />,
  'cafe-management': <Building className="w-12 h-12 text-primary" />,
};

const categoryImages: { [key: string]: string | undefined } = {
  'coffee-beans': PlaceHolderImages.find(img => img.id === 'category-beans')?.imageUrl,
  'tools-equipment': PlaceHolderImages.find(img => img.id === 'category-tools')?.imageUrl,
  'brewing-recipes': PlaceHolderImages.find(img => img.id === 'category-recipes')?.imageUrl,
  'barista-learning': PlaceHolderImages.find(img => img.id === 'category-barista')?.imageUrl,
  'cafe-management': PlaceHolderImages.find(img => img.id === 'category-cafe')?.imageUrl,
};

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col items-center">
      <section className="relative w-full h-[60vh] text-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg">
            Selamat Datang di CoffeLearning
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl drop-shadow-md">
            Panduan utama Anda ke dunia kopi. Jelajahi biji, teknik menyeduh, dan seni barista.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/coffee-beans">Mulai Menjelajah</Link>
          </Button>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-headline font-bold text-center text-primary mb-12">
          Selami Dunia Kopi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.slice(0, 5).map((category) => (
             <Link href={`/${category.id}`} key={category.id} className="group">
              <Card className="overflow-hidden h-full transform transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="relative h-48 w-full">
                    {categoryImages[category.id] && (
                       <Image
                        src={categoryImages[category.id]!}
                        alt={category.name}
                        fill
                        className="object-cover"
                        data-ai-hint="coffee"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-2xl font-headline font-bold text-white">
                      {category.name}
                    </h3>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <p className="text-muted-foreground flex-grow">
                      Jelajahi koleksi {category.name.toLowerCase()} kami.
                    </p>
                    <Button variant="link" className="p-0 mt-4 self-start text-accent-foreground font-bold">
                       Lihat Selengkapnya →
                    </Button>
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
