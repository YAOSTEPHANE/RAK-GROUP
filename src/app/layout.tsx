import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { MarketplaceProvider } from '@/components/MarketplaceContext';
import { readDb } from '@/lib/store';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: "Rak Group — L'allure de la tête aux pieds",
  description:
    "Rak Group réunit Rak'Essence, Rak Hair et Mo Sandale : un compte unique, un seul panier et un seul paiement pour composer votre look complet.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const db = readDb();
  return (
    <html lang="fr" className={`${playfair.variable} ${jakarta.variable}`}>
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
