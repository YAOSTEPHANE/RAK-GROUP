'use client';

import Link from 'next/link';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container status-page">
      <div className="status-card">
        <div className="status-icon">
          <AlertTriangle size={24} color="#B08D57" />
        </div>
        <span className="eyebrow">Incident temporaire</span>
        <h1>Une erreur inattendue est survenue</h1>
        <p className="muted">
          Votre panier et vos favoris restent sauvegardés. Vous pouvez recharger la page ou revenir à
          l&apos;accueil.
        </p>
        <div className="status-actions">
          <button type="button" className="btn btn-dark" onClick={reset}>
            <RotateCcw size={16} /> Réessayer
          </button>
          <Link href="/" className="btn btn-outline">
            <Home size={16} /> Accueil Rak Group
          </Link>
        </div>
      </div>
    </div>
  );
}
