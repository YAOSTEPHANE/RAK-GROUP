import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente (CGV)',
  description: 'Conditions de commande unique, paiement, livraison et retours sur Rak Group.',
};

export default function CgvPage() {
  return (
    <div className="container legal-page">
      <Link href="/" className="link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
        <ArrowLeft size={14} /> Retour à l&apos;accueil
      </Link>
      <div className="legal-card">
        <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <FileText size={12} color="#B08D57" /> Cadre commercial
        </div>
        <h1>Conditions Générales de Vente</h1>

        <section>
          <h2>1. Panier unique &amp; tarification en FCFA</h2>
          <p>
            Les prix affichés sont exprimés en Francs CFA (FCFA) toutes taxes comprises. Lorsqu&apos;un
            panier réunit au moins un produit de chacune des trois maisons (Rak&apos;Essence, Rak
            Hair et Mo Sandale), une remise automatique de 10 % « Look complet » est appliquée sur
            le sous-total éligible.
          </p>
        </section>

        <section>
          <h2>2. Paiement sécurisé en une transaction</h2>
          <p>
            Le règlement s&apos;effectue en ligne en une seule transaction via Mobile Money (Orange
            Money, Wave, MTN MoMo), Carte bancaire (Visa, Mastercard 3-D Secure), PayPal ou en 3×
            sans frais à partir de 60 000 FCFA.
          </p>
        </section>

        <section>
          <h2>3. Livraison &amp; retrait boutique</h2>
          <p>
            La livraison à domicile (2 à 3 jours ouvrés) et en point relais (3 à 4 jours ouvrés) est
            offerte dès 40 000 FCFA d&apos;achat. Une option Express 24 h ainsi que le Click &amp;
            Collect en boutique (prêt en 2 h) sont proposés lors de la commande.
          </p>
        </section>

        <section>
          <h2>4. Retours &amp; échanges de pointure</h2>
          <p>
            Les souliers Mo Sandale bénéficient d&apos;un retour sous 30 jours avec premier échange de
            pointure gratuit. Les produits Rak&apos;Essence et Rak Hair sont repris sous 14 jours sous
            réserve que le flacon ou le scellé d&apos;hygiène soit strictement intact.
          </p>
        </section>
      </div>
    </div>
  );
}
