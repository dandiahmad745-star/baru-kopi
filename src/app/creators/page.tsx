import Image from 'next/image';
import { getCreators } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata = {
  title: 'Tim Pencipta | CoffeLearning',
  description: 'Mengenal tim di balik CoffeLearning.',
};

export default async function CreatorsPage() {
  const creators = await getCreators();

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Tim Kami</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Bertemu dengan para individu penuh semangat di balik CoffeLearning.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {creators.map((creator) => (
          <div key={creator.id} className="flex flex-col items-center text-center">
            <div className="relative w-40 h-40 mb-4">
              <Image
                src={creator.image || 'https://picsum.photos/seed/default-person/512/512'}
                alt={`Foto ${creator.name}`}
                fill
                className="rounded-full object-cover border-4 border-secondary"
                sizes="160px"
                data-ai-hint="person portrait"
              />
            </div>
            <h2 className="text-2xl font-semibold">{creator.name}</h2>
            <p className="text-primary font-medium mb-3">{creator.title}</p>
            <p className="text-muted-foreground">{creator.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
