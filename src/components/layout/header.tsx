'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Coffee, Menu, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import React from 'react';

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  if (pathname.startsWith('/admin')) {
    return null;
  }
  
  const mainNavLinks = [
      ...categories,
      { id: 'creators', name: 'Pencipta', description: 'Tim di balik CoffeLearning' }
  ];

  const navLinks = mainNavLinks.map(link => (
    <Button variant="ghost" asChild key={link.id} className="text-muted-foreground hover:text-foreground transition-colors">
      <Link href={`/${link.id}`}>{link.name}</Link>
    </Button>
  ));

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Coffee className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">
            CoffeLearning
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <Coffee className="h-6 w-6 text-primary" />
                      <span className="font-bold">CoffeLearning</span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col space-y-4 py-8">
                  {mainNavLinks.map(link => (
                    <Link
                      key={link.id}
                      href={`/${link.id}`}
                      className="text-lg font-medium text-muted-foreground hover:text-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
