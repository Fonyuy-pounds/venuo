'use client';

import { useEffect, type ReactNode } from 'react';

interface PublicLayoutShellProps {
    children: ReactNode;
    defaultTheme?: 'light' | 'dark';
}

export function PublicLayoutShell({
    children,
    defaultTheme = 'dark',
}: PublicLayoutShellProps) {
    useEffect(() => {
        const root = document.documentElement;

        if (defaultTheme === 'dark') {
            root.classList.add('dark');
            root.setAttribute('data-theme', 'dark');
        } else {
            root.classList.remove('dark');
            root.setAttribute('data-theme', 'light');
        }
    }, [defaultTheme]);

    return (
        <div className="flex min-h-[100dvh] flex-col bg-background text-foreground">
            {children}
        </div>
    );
}