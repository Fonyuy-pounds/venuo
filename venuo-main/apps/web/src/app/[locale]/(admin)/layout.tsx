import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Isolated Admin layout (Decision D2): never shares navigation or chrome with the public site.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div data-theme="light" className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-surface px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="font-display text-lg font-bold">VENUO Internal Admin</span>
          <span className="rounded-[var(--radius-control)] bg-status-invalid-bg px-2.5 py-1 text-xs font-semibold text-status-invalid">
            Restricted Portal
          </span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-6">{children}</main>
    </div>
  );
}
