import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@venuo/ui';

const meta: Meta = {
  title: 'Base UI/Sheet',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function BottomSheetDemo() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Filtrer</Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="sr-only">Filtrer</SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Filtrer les événements</SheetTitle>
            <SheetDescription>Ville, date et catégorie.</SheetDescription>
          </SheetHeader>
          <div className="mt-4 flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              (Contenu du filtre — ville, date, catégorie, fourchette de prix)
            </p>
          </div>
          <Button className="mt-6 w-full" onClick={() => setOpen(false)}>
            Afficher 24 événements
          </Button>
        </SheetContent>
      </Sheet>
    </>
  );
}

function SideDrawerDemo() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Ouvrir le menu</Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="sr-only">Menu</SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Navigation principale</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
}

export const BottomSheet: Story = {
  render: () => <BottomSheetDemo />,
};

export const SideDrawer: Story = {
  render: () => <SideDrawerDemo />,
};
