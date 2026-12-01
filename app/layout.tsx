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
      <body>
        {children}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "5dd75f804ca84bac809cc644c421b1f3"}'
        />
      </body>
    </html>
  );
}
