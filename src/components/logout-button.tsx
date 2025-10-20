'use client';
import { handleLogout } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function LogoutButton({ isMobile = false }: { isMobile?: boolean }) {
  if (isMobile) {
    return (
        <form action={handleLogout}>
            <button type="submit" className="flex items-center text-lg font-medium w-full">
                <LogOut className="mr-2 h-4 w-4" /> Keluar
            </button>
        </form>
    )
  }
  return (
    <form action={handleLogout}>
      <Button variant="ghost" type="submit" size="sm">
        <LogOut className="mr-2 h-4 w-4" />
        Keluar
      </Button>
    </form>
  );
}
