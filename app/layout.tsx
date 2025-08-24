import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShortifyPro.ai - Créez des vidéos courtes automatiquement',
  description: 'Générez automatiquement des vidéos courtes pour TikTok, Instagram et YouTube avec notre IA avancée. Plus de 25 agents spécialisés pour tous vos besoins.',
  keywords: 'vidéo courte, TikTok, Instagram, YouTube, IA, génération automatique, contenu viral',
  authors: [{ name: 'ShortifyPro.ai Team' }],
  creator: 'ShortifyPro.ai',
  publisher: 'ShortifyPro.ai',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://shortifypro.ai',
    siteName: 'ShortifyPro.ai',
    title: 'ShortifyPro.ai - Créez des vidéos courtes automatiquement',
    description: 'Générez automatiquement des vidéos courtes pour TikTok, Instagram et YouTube avec notre IA avancée.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShortifyPro.ai - Créez des vidéos courtes automatiquement',
    description: 'Générez automatiquement des vidéos courtes pour TikTok, Instagram et YouTube avec notre IA avancée.',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://shortifypro.ai/#organization',
                  name: 'ShortifyPro.ai',
                  url: 'https://shortifypro.ai',
                  logo: 'https://shortifypro.ai/logo.svg',
                  contactPoint: {
                    '@type': 'ContactPoint',
                    email: 'contact@shortifypro.ai',
                    contactType: 'customer support',
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://shortifypro.ai/#website',
                  url: 'https://shortifypro.ai',
                  name: 'ShortifyPro.ai',
                  publisher: { '@id': 'https://shortifypro.ai/#organization' },
                },
                {
                  '@type': 'SoftwareApplication',
                  '@id': 'https://shortifypro.ai/#software',
                  name: 'ShortifyPro.ai',
                  applicationCategory: 'Video Creation Software',
                  operatingSystem: 'Web',
                  offers: {
                    '@type': 'Offer',
                    price: '29',
                    priceCurrency: 'EUR',
                    priceValidUntil: '2025-12-31',
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}