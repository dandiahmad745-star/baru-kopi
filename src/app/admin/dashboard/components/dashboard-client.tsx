'use client';

import { useState } from 'react';
import type { CoffeeItem, Creator } from '@/lib/types';
import { categories } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { PlusCircle, MoreHorizontal, Pencil, Trash2, Users } from 'lucide-react';
import { ItemForm } from './item-form';
import { CreatorForm } from './creator-form';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { deleteItemAction, deleteCreatorAction } from '../../actions';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';

export function DashboardClient({ initialItems, initialCreators }: { initialItems: CoffeeItem[], initialCreators: Creator[] }) {
  const [items, setItems] = useState<CoffeeItem[]>(initialItems);
  const [creators, setCreators] = useState<Creator[]>(initialCreators);
  const [isItemFormOpen, setIsItemFormOpen] = useState(false);
  const [isCreatorFormOpen, setIsCreatorFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CoffeeItem | null>(null);
  const [editingCreator, setEditingCreator] = useState<Creator | null>(null);
  const { toast } = useToast();
  
  const placeholderImage = PlaceHolderImages.find(p => p.id === 'placeholder-item')?.imageUrl || '';

  const handleItemFormSuccess = (updatedItems: CoffeeItem[]) => {
    setItems(updatedItems);
    setIsItemFormOpen(false);
    setEditingItem(null);
  };
  
  const handleCreatorFormSuccess = (updatedCreators: Creator[]) => {
    setCreators(updatedCreators);
    setIsCreatorFormOpen(false);
    setEditingCreator(null);
  };

  const handleDeleteItem = async (id: string) => {
    const result = await deleteItemAction(id);
    if (result.success) {
      setItems(result.items || []);
      toast({
        title: 'Success',
        description: 'Item deleted successfully.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Failed to delete item.',
      });
    }
  };
  
  const handleDeleteCreator = async (id: string) => {
    const result = await deleteCreatorAction(id);
    if (result.success) {
      setCreators(result.creators || []);
      toast({
        title: 'Success',
        description: 'Creator deleted successfully.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Failed to delete creator.',
      });
    }
  };

  return (
    <>
      <Tabs defaultValue="items">
        <div className="flex justify-between items-center mb-4">
            <TabsList>
                <TabsTrigger value="items">Items</TabsTrigger>
                <TabsTrigger value="creators">
                    <Users className="mr-2 h-4 w-4"/>
                    Pencipta
                </TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
                <Dialog open={isItemFormOpen} onOpenChange={(isOpen) => { setIsItemFormOpen(isOpen); if (!isOpen) setEditingItem(null); }}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-1" onClick={() => setEditingItem(null)}>
                      <PlusCircle className="h-4 w-4" />
                      Add Item
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-xl h-[90vh] flex flex-col p-0">
                    <DialogHeader className='p-6 pb-0'>
                      <DialogTitle>{editingItem ? 'Edit Item' : 'Add New Item'}</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="flex-grow">
                        <div className="px-6">
                            <ItemForm
                            item={editingItem}
                            onSuccess={handleItemFormSuccess}
                            onCancel={() => setIsItemFormOpen(false)}
                            />
                        </div>
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
                 <Dialog open={isCreatorFormOpen} onOpenChange={(isOpen) => { setIsCreatorFormOpen(isOpen); if (!isOpen) setEditingCreator(null); }}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-1" onClick={() => setEditingCreator(null)}>
                      <PlusCircle className="h-4 w-4" />
                      Add Creator
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-xl h-[90vh] flex flex-col p-0">
                    <DialogHeader className='p-6 pb-0'>
                      <DialogTitle>{editingCreator ? 'Edit Creator' : 'Add New Creator'}</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="flex-grow">
                        <div className="px-6">
                            <CreatorForm
                                creator={editingCreator}
                                onSuccess={handleCreatorFormSuccess}
                                onCancel={() => setIsCreatorFormOpen(false)}
                            />
                        </div>
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
            </div>
        </div>

        <TabsContent value="items">
            <Tabs defaultValue="coffee-beans">
                <TabsList className="overflow-x-auto h-auto whitespace-nowrap justify-start">
                {categories.map((cat) => (
                    <TabsTrigger key={cat.id} value={cat.id}>{cat.name}</TabsTrigger>
                ))}
                </TabsList>
                {categories.map((cat) => (
                <TabsContent key={cat.id} value={cat.id}>
                    <div className="overflow-x-auto">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Origin</TableHead>
                            <TableHead className="hidden md:table-cell">Description</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.filter(item => item.category === cat.id).map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="hidden sm:table-cell">
                                <Image
                                    alt={item.name}
                                    className="aspect-square rounded-md object-cover"
                                    height="64"
                                    src={item.image || placeholderImage}
                                    width="64"
                                    data-ai-hint="coffee item"
                                />
                                </TableCell>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell>{item.origin}</TableCell>
                                <TableCell className="hidden md:table-cell line-clamp-2">{item.description}</TableCell>
                                <TableCell>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                    </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => {
                                        setEditingItem(item);
                                        setIsItemFormOpen(true);
                                    }}>
                                        <Pencil className="mr-2 h-4 w-4" /> Edit
                                    </DropdownMenuItem>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                            <Trash2 className="mr-2 h-4 w-4 text-destructive" /> 
                                            <span className="text-destructive">Delete</span>
                                            </DropdownMenuItem>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete the item "{item.name}".
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleDeleteItem(item.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                            Delete
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </div>
                    {items.filter(item => item.category === cat.id).length === 0 && (
                        <div className="text-center py-16 text-muted-foreground">
                            No items in this category.
                        </div>
                    )}
                </TabsContent>
                ))}
            </Tabs>
        </TabsContent>

        <TabsContent value="creators">
             <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                    <TableHead>
                        <span className="sr-only">Actions</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {creators.map((creator) => (
                    <TableRow key={creator.id}>
                        <TableCell className="hidden sm:table-cell">
                        <Image
                            alt={creator.name}
                            className="aspect-square rounded-md object-cover"
                            height="64"
                            src={creator.image || placeholderImage}
                            width="64"
                            data-ai-hint="person"
                        />
                        </TableCell>
                        <TableCell className="font-medium">{creator.name}</TableCell>
                        <TableCell>{creator.title}</TableCell>
                        <TableCell className="hidden md:table-cell line-clamp-2">{creator.description}</TableCell>
                        <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => {
                                setEditingCreator(creator);
                                setIsCreatorFormOpen(true);
                            }}>
                                <Pencil className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                    <Trash2 className="mr-2 h-4 w-4 text-destructive" /> 
                                    <span className="text-destructive">Delete</span>
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the creator "{creator.name}".
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteCreator(creator.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                    Delete
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
             </div>
             {creators.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                    No creators found.
                </div>
            )}
        </TabsContent>
      </Tabs>
    </>
  );
}
