import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Protection des données personnelles, cookies et droits des clientes Rak Group.',
};

export default function ConfidentialitePage() {
  return (
    <div className="container legal-page">
      <Link href="/" className="link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
        <ArrowLeft size={14} /> Retour à l&apos;accueil
      </Link>
      <div className="legal-card">
        <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Lock size={12} color="#2F6B5E" /> Protection des données
        </div>
        <h1>Politique de confidentialité</h1>

        <section>
          <h2>1. Données collectées</h2>
          <p>
            Rak Group collecte uniquement les informations nécessaires à la gestion de votre compte
            unique, à la préparation et au suivi de vos commandes multi-marques ainsi qu&apos;aux
            préférences de votre profil beauté (famille olfactive, texture capillaire, pointure).
          </p>
        </section>

        <section>
          <h2>2. Sécurité &amp; sessions</h2>
          <p>
            Les mots de passe sont hachés via <code>scrypt</code> avec sel cryptographique unique, et
            les sessions sont protégées par cookies <code>HttpOnly</code> signés par HMAC-SHA256.
            Aucune donnée bancaire en clair n&apos;est conservée par Rak Group.
          </p>
        </section>

        <section>
          <h2>3. Vos droits</h2>
          <p>
            Vous pouvez consulter, rectifier ou demander la suppression de vos données personnelles à
            tout moment depuis votre espace compte ou en écrivant à{' '}
            <b>conciergerie@rakgroup.com</b>.
          </p>
        </section>
      </div>
    </div>
  );
}
