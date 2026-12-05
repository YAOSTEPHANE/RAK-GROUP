import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { MarketplaceProvider } from '@/components/MarketplaceContext';
import { readDb } from '@/lib/store';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rakgroup.com';

export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#FAF6F1',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rak'ne — Belle Allure | Parfumerie, Coiffure, Sandales & Épices 100% BIO",
    template: "%s | Rak'ne — Belle Allure",
  },
  description:
    "Rak'ne — Belle Allure réunit Rak'Essence, Rak'hair, Mô Sandales et Vos Épices 100% BIO : un compte unique, un seul panier et un seul paiement.",
  keywords: [
    "Rak'ne",
    'Belle Allure',
    'Rak Group',
    "Rak'Essence",
    "Rak'hair",
    'Mô Sandales',
    'Vos Épices 100% BIO',
    'parfum',
    'perruques Remy',
    'sandales cuir',
    'épices bio',
    'marketplace FCFA',
  ],
  openGraph: {
    title: "Rak'ne — Belle Allure | Quatre univers d'exception",
    description:
      "Rak'Essence, Rak'hair, Mô Sandales et Vos Épices 100% BIO réunis dans un seul panier (−10 % dès 3 marques).",
    type: 'website',
    locale: 'fr_FR',
    siteName: "Rak'ne — Belle Allure",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Rak'ne — Belle Allure",
    description:
      "Un compte unique, un seul panier, un seul paiement pour Rak'Essence, Rak'hair, Mô Sandales et Vos Épices 100% BIO.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const db = readDb();
  return (
    <html lang="fr" className={jakarta.variable}>
      <body>
        <MarketplaceProvider
          products={db.products}
          announcementBar={db.storeSettings.announcementBar}
        >
          {children}
        </MarketplaceProvider>
      </body>
    </html>
  );
}
