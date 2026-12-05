import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Informations légales et éditoriales de la Maison Rak Group.',
};

export default function MentionsLegalesPage() {
  return (
    <div className="container legal-page">
      <Link href="/" className="link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
        <ArrowLeft size={14} /> Retour à l&apos;accueil
      </Link>
      <div className="legal-card">
        <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Shield size={12} color="#B08D57" /> Informations réglementaires
        </div>
        <h1>Mentions légales</h1>

        <section>
          <h2>1. Éditeur du site</h2>
          <p>
            Le site <b>Rak Group</b> (réunissant les enseignes <b>Rak&apos;Essence</b>,{' '}
            <b>Rak Hair</b> et <b>Mo Sandale</b>) est édité par Rak Group SAS, maison de commerce
            multi-marques spécialisée dans la parfumerie, la coiffure et la chaussure.
          </p>
          <p>
            Siège social : Avenue Chardy, Immeuble Le Sillage, Plateau, Abidjan, Côte d&apos;Ivoire.
            <br />
            Contact : conciergerie@rakgroup.com · Téléphone : +225 07 12 34 56 78.
          </p>
        </section>

        <section>
          <h2>2. Hébergement &amp; Infrastructure</h2>
          <p>
            L&apos;application web et le stockage média sont opérés sur infrastructure cloud Vercel
            (Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis) avec diffusion CDN
            sécurisée HTTPS.
          </p>
        </section>

        <section>
          <h2>3. Propriété intellectuelle</h2>
          <p>
            Tous les textes, photographies, identités visuelles, dénominations de produits et
            éléments graphiques présents sur ce site sont la propriété exclusive de Rak Group. Toute
            reproduction sans autorisation écrite préalable est interdite.
          </p>
        </section>
      </div>
    </div>
  );
}
