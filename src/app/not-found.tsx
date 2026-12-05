import Link from 'next/link';
import { ArrowLeft, Compass, Home, Search, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container status-page">
      <div className="status-card">
        <span className="eyebrow" style={{ color: 'var(--gold)' }}>
          Page introuvable · 404
        </span>
        <h1>Cette page n&apos;existe pas ou a été déplacée</h1>
        <p className="muted">
          Poursuivez votre visite au sein des trois univers Rak Group : Rak&apos;Essence, Rak Hair et
          Mo Sandale.
        </p>
        <div className="status-actions">
          <Link href="/" className="btn btn-dark">
            <Home size={16} /> Retour à l&apos;accueil
          </Link>
          <Link href="/categories" className="btn btn-outline">
            <Compass size={16} /> Toutes les catégories
          </Link>
          <Link href="/look" className="btn btn-gold">
            <Sparkles size={16} /> Composer mon look
          </Link>
          <Link href="/recherche" className="btn btn-outline">
            <Search size={16} /> Rechercher
          </Link>
        </div>
        <Link href="/" className="link" style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ArrowLeft size={14} /> Revenir à la vitrine
        </Link>
      </div>
    </div>
  );
}
