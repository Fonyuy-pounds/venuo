'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Button,
  Card,
  CardContent,
  Combobox,
  ConfirmDialog,
  FormField,
  Input,
  Stepper,
  Textarea,
} from '@venuo/ui';
import { Caption, Heading } from '@/components/venuo/typography';

interface DraftCategory {
  id: string;
  name: string;
  priceXaf: string;
  quantity: string;
}

const CATEGORY_OPTIONS = [
  { value: 'music', label: 'Music' },
  { value: 'festival', label: 'Festival' },
  { value: 'comedy', label: 'Comedy' },
  { value: 'theatre', label: 'Theatre' },
  { value: 'cultural', label: 'Cultural night' },
];

let draftIdCounter = 0;
function nextDraftId() {
  draftIdCounter += 1;
  return `draft-${draftIdCounter}`;
}

export function CreateEventWizard() {
  const t = useTranslations('createEvent');
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [doorsOpen, setDoorsOpen] = useState('');
  const [startsAt, setStartsAt] = useState('');
  const [venue, setVenue] = useState('');
  const [categories, setCategories] = useState<DraftCategory[]>([
    { id: nextDraftId(), name: '', priceXaf: '', quantity: '' },
  ]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [published, setPublished] = useState(false);

  const steps = [
    { label: t('stepBasics') },
    { label: t('stepSchedule') },
    { label: t('stepTickets') },
    { label: t('stepReview') },
  ];

  const goNext = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const updateCategory = (id: string, patch: Partial<DraftCategory>) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  if (published) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <Heading as="h2">{t('publishConfirmTitle')}</Heading>
          <Caption className="mt-2 block">{title}</Caption>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1">{t('wizardTitle')}</Heading>
      <Stepper
        steps={steps}
        currentStep={step}
        stepLabel={`${steps[step]!.label} (${step + 1}/${steps.length})`}
      />

      {step === 0 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <FormField id="event-title" label={t('titleLabel')} required>
              <Input id="event-title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </FormField>
            <FormField id="event-category" label={t('categoryLabel')}>
              <Combobox
                id="event-category"
                options={CATEGORY_OPTIONS}
                value={category}
                onChange={setCategory}
                placeholder={t('categoryPlaceholder')}
                noResultsLabel={t('categoryNoResults')}
              />
            </FormField>
            <FormField id="event-description" label={t('descriptionLabel')}>
              <Textarea id="event-description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </FormField>
            <Button className="mt-2 w-full" onClick={goNext} disabled={!title}>
              {t('nextAction')}
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <Caption>{t('timezoneNote')}</Caption>
            <FormField id="event-date" label={t('dateLabel')} required>
              <Input id="event-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </FormField>
            <FormField id="event-doors" label={t('doorsOpenLabel')}>
              <Input id="event-doors" type="time" value={doorsOpen} onChange={(e) => setDoorsOpen(e.target.value)} />
            </FormField>
            <FormField id="event-starts" label={t('startsAtLabel')} required>
              <Input id="event-starts" type="time" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} required />
            </FormField>
            <FormField id="event-venue" label={t('venueLabel')} required>
              <Input id="event-venue" value={venue} onChange={(e) => setVenue(e.target.value)} required />
            </FormField>
            <div className="mt-2 flex gap-2">
              <Button variant="secondary" onClick={goBack}>
                {t('backAction')}
              </Button>
              <Button className="flex-1" onClick={goNext} disabled={!date || !startsAt || !venue}>
                {t('nextAction')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <Heading as="h3">{t('ticketCategoriesHeading')}</Heading>
            {categories.map((cat) => (
              <div key={cat.id} className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-border p-3 sm:flex-row sm:items-end sm:gap-3">
                <FormField id={`cat-name-${cat.id}`} label={t('categoryNameLabel')} className="flex-1">
                  <Input
                    id={`cat-name-${cat.id}`}
                    value={cat.name}
                    onChange={(e) => updateCategory(cat.id, { name: e.target.value })}
                  />
                </FormField>
                <FormField id={`cat-price-${cat.id}`} label={t('categoryPriceLabel')}>
                  <Input
                    id={`cat-price-${cat.id}`}
                    type="number"
                    inputMode="numeric"
                    value={cat.priceXaf}
                    onChange={(e) => updateCategory(cat.id, { priceXaf: e.target.value })}
                  />
                </FormField>
                <FormField id={`cat-qty-${cat.id}`} label={t('categoryQuantityLabel')}>
                  <Input
                    id={`cat-qty-${cat.id}`}
                    type="number"
                    inputMode="numeric"
                    value={cat.quantity}
                    onChange={(e) => updateCategory(cat.id, { quantity: e.target.value })}
                  />
                </FormField>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={t('removeCategoryLabel', { category: cat.name || cat.id })}
                  disabled={categories.length <= 1}
                  onClick={() => setCategories((prev) => prev.filter((c) => c.id !== cat.id))}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => setCategories((prev) => [...prev, { id: nextDraftId(), name: '', priceXaf: '', quantity: '' }])}
            >
              {t('addCategoryAction')}
            </Button>
            <div className="mt-2 flex gap-2">
              <Button variant="secondary" onClick={goBack}>
                {t('backAction')}
              </Button>
              <Button className="flex-1" onClick={goNext}>
                {t('nextAction')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <Heading as="h3">{t('reviewHeading')}</Heading>
            <div className="flex flex-col gap-1 text-sm text-foreground">
              <p className="font-semibold">{title}</p>
              <Caption>{venue} · {date} {startsAt}</Caption>
            </div>
            <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
              {categories
                .filter((c) => c.name)
                .map((cat) => (
                  <li key={cat.id}>
                    {cat.name} — {cat.priceXaf || 0} XAF × {cat.quantity || 0}
                  </li>
                ))}
            </ul>
            <Caption>{t('mediaPendingNote')}</Caption>
            <div className="mt-2 flex gap-2">
              <Button variant="secondary" onClick={goBack}>
                {t('backAction')}
              </Button>
              <Button className="flex-1" onClick={() => setConfirmOpen(true)}>
                {t('publishAction')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t('publishConfirmTitle')}
        description={t('publishConfirmDescription')}
        confirmLabel={t('publishAction')}
        cancelLabel={t('backAction')}
        onConfirm={() => {
          setConfirmOpen(false);
          setPublished(true);
        }}
      />
    </div>
  );
}
