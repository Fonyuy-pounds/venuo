'use client';

import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@venuo/ui';

export function ShareBar({
  url,
  title,
  copyLabel,
  copiedLabel,
}: {
  url: string;
  title: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
        {copied ? (
          <Check className="h-4 w-4 text-success" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{copied ? copiedLabel : copyLabel}</span>
      </Button>
      <Button variant="outline" size="sm" asChild>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </Button>
      <Button variant="outline" size="sm" asChild>
        <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>Facebook</span>
        </a>
      </Button>
    </div>
  );
}
