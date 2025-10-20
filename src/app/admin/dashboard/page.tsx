import { getItems, getCreators } from '@/lib/data';
import { protectPage } from '@/lib/auth';
import { DashboardClient } from './components/dashboard-client';
import { LogoutButton } from '@/components/logout-button';
import { Coffee } from 'lucide-react';

export const metadata = {
  title: 'Admin Dashboard | CoffeLearning',
};

export default async function DashboardPage() {
  const user = await protectPage();
  const allItems = await getItems();
  const allCreators = await getCreators();

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
        <div className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-primary"/>
            <h1 className="text-xl font-headline font-semibold">Admin Dashboard</h1>
        </div>
        <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
            <LogoutButton />
        </div>
      </header>
      <main className="p-4 sm:px-6 sm:py-0">
        <DashboardClient initialItems={allItems} initialCreators={allCreators} />
      </main>
    </div>
  );
}
