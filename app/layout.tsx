import type { Metadata } from 'next';
import Script from 'next/script';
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
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-H0PKM9XN8F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-H0PKM9XN8F', {
              allow_google_signals: false,
              allow_ad_personalization_signals: false
            });
          `}
        </Script>
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "5dd75f804ca84bac809cc644c421b1f3"}'
        />
      </body>
    </html>
  );
}
