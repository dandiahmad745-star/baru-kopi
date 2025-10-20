'use client';

import { usePathname } from 'next/navigation';
import { Coffee } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Coffee className="h-5 w-5" />
          <p className="text-sm font-headline">
            &copy; {new Date().getFullYear()} CoffeLearning. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
