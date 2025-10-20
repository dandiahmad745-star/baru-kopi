import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { CoffeeItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ItemCardProps = {
  item: CoffeeItem;
  onClick?: () => void;
};

export default function ItemCard({ item, onClick }: ItemCardProps) {
  const placeholderImage = PlaceHolderImages.find(p => p.id === 'placeholder-item');
  const imageUrl = item.image || placeholderImage?.imageUrl || "https://picsum.photos/seed/default/600/400";
  
  const WrapperComponent = onClick ? 'button' : 'div';
  
  return (
    <WrapperComponent
      onClick={onClick}
      className={`w-full text-left ${onClick ? 'cursor-pointer' : ''}`}
    >
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0 border-b">
          <div className="relative aspect-video w-full">
            <Image
              src={imageUrl}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint="coffee item"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-semibold mb-2">{item.name}</CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {item.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Badge variant="secondary" className="font-normal">{item.origin}</Badge>
        </CardFooter>
      </Card>
    </WrapperComponent>
  );
}
