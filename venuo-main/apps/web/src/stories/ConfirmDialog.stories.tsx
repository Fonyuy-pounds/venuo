import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, ConfirmDialog } from '@venuo/ui';

const meta: Meta = {
  title: 'Base UI/ConfirmDialog',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function DestructiveDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" className="border-destructive text-destructive" onClick={() => setOpen(true)}>
        Annuler la commande
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Annuler cette commande ?"
        description="Les 3 billets de VNU-2026-849201 seront annulés et le remboursement sera lancé automatiquement. Cette action est irréversible."
        confirmLabel="Annuler la commande"
        cancelLabel="Retour"
        onConfirm={() => setOpen(false)}
        destructive
      />
    </>
  );
}

function StandardDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Publier l&apos;événement</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Publier Fonyuy Live — Bamenda Night 1 ?"
        description="L'événement sera visible publiquement et les ventes de billets commenceront immédiatement."
        confirmLabel="Publier l'événement"
        cancelLabel="Retour"
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

export const Destructive: Story = {
  render: () => <DestructiveDemo />,
};

export const Standard: Story = {
  render: () => <StandardDemo />,
};
