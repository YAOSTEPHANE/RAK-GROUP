import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

function normalize(str: string) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export default async function RecherchePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const db = readDb();
  const nq = normalize(q.trim());

  const results = db.products.filter(
    (p) =>
      !nq ||
      normalize(
        [p.name, p.sub, p.cat, BRANDS[p.brand].name, p.family ?? '', p.texture ?? '', p.material ?? ''].join(' ')
      ).includes(nq)
  );

  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      <div className="page-title">
        <div className="eyebrow">Recherche sur les trois marques</div>
        <h1>{q ? `« ${q} »` : 'Tout le catalogue'}</h1>
        <p className="muted">
          {results.length} résultat{results.length > 1 ? 's' : ''}
        </p>
      </div>

      {results.length > 0 ? (
        BRAND_ORDER.filter((b) => results.some((p) => p.brand === b)).map((b) => (
          <section key={b} style={{ marginBottom: 44 }}>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <h2 style={{ fontSize: 32, color: BRANDS[b].color }}>{BRANDS[b].name}</h2>
              <Link className="link" href={`/marques/${b}`}>
                Voir l&apos;univers
              </Link>
            </div>
            <div className="grid">
              {results
                .filter((p) => p.brand === b)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </section>
        ))
      ) : (
        <div className="empty" style={{ marginBottom: 80 }}>
          Aucun résultat. Essayez « parfum », « perruque », « sandale », « ambre »…
        </div>
      )}
    </div>
  );
}
