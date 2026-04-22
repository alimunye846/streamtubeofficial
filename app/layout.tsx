import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { AppProvider } from '@/components/AppProvider';

export const metadata: Metadata = {
  title: 'StreamTube Pro',
  description: 'A deployable video platform starter built with Next.js App Router.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
