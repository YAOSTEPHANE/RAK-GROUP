import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { MarketplaceProvider } from '@/components/MarketplaceContext';
import { readDb } from '@/lib/store';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
});

export const metadata: Metadata = {
  title: "Rak Group — L'allure de la tête aux pieds",
  description:
    "Rak Group réunit Rak'Essence, Rak Hair et Mo Sandale : un compte unique, un seul panier et un seul paiement pour composer votre look complet.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const db = readDb();
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <MarketplaceProvider products={db.products}>{children}</MarketplaceProvider>
      </body>
    </html>
  );
}
