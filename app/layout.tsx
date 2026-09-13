import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lydia (Jiarui) Cao | Economics PhD Candidate',
  description:
    'Personal website for Lydia (Jiarui) Cao, Economics PhD candidate and job market candidate.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
