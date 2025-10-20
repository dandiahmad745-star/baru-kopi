'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Coffee, LogIn, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories } from '@/lib/types';
import type { User } from '@/lib/auth';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import React from 'react';
import { LogoutButton } from '../logout-button';

export default function Header({ user }: { user: User | null }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  if (pathname.startsWith('/admin')) {
    return null;
  }
  
  const navLinks = categories.map(category => (
    <Button variant="ghost" asChild key={category.id} className="text-muted-foreground hover:text-foreground transition-colors">
      <Link href={`/${category.id}`}>{category.name}</Link>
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
          <div className="hidden md:flex items-center space-x-2">
            {user ? (
              <LogoutButton />
            ) : (
              <Button variant="ghost" asChild>
                <Link href="/admin">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Link>
              </Button>
            )}
          </div>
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
                  {categories.map(category => (
                    <Link
                      key={category.id}
                      href={`/${category.id}`}
                      className="text-lg font-medium text-muted-foreground hover:text-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                  ))}
                  <hr/>
                   {user ? (
                      <LogoutButton isMobile={true} />
                    ) : (
                      <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center text-lg font-medium text-muted-foreground hover:text-foreground">
                        <LogIn className="mr-2 h-4 w-4" />
                        Login Admin
                      </Link>
                    )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
