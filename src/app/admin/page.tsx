import Image from 'next/image';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LoginForm } from './components/login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Coffee } from 'lucide-react';

export default async function AdminLoginPage() {
  const user = await getSession();
  if (user) {
    redirect('/admin/dashboard');
  }

  const bgImage = PlaceHolderImages.find(img => img.id === 'admin-bg');

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover -z-10"
          data-ai-hint={bgImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/70 -z-10" />

      <Card className="w-full max-w-sm bg-background/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Coffee className="w-10 h-10 text-primary"/>
          </div>
          <CardTitle className="font-headline text-2xl">Admin Access</CardTitle>
          <CardDescription>Enter your credentials to manage content.</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
