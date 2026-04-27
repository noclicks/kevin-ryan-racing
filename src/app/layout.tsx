import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kevin Ryan Racing — Hambleton Lodge',
  description: 'Where champions are forged. Hambleton Lodge, North Yorkshire.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
