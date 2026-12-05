'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { BRANDS } from '@/data/seed';
import type { BrandId, Product } from '@/lib/types';
import { ProductCard } from './ProductCard';

type ShowcaseTab = 'all' | BrandId | 'special';

export function HomeInteractiveShowcase({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<ShowcaseTab>('all');

  const counts = useMemo(() => {
    const special = products.filter(
      (p) => p.cat === 'Coffrets' || p.cat === 'Séries limitées' || p.cat === 'Packs découverte'
    ).length;
    return {
      all: products.length,
      essence: products.filter((p) => p.brand === 'essence').length,
      hair: products.filter((p) => p.brand === 'hair').length,
      sandale: products.filter((p) => p.brand === 'sandale').length,
      special,
    };
  }, [products]);

  const visible = useMemo(() => {
    let list: Product[];
    if (tab === 'all') {
      const ids = ['h1', 'e1', 's1', 'e5', 'h3', 's5', 'e6', 's4'];
      const byId = new Map(products.map((p) => [p.id, p]));
      list = ids.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));
    } else if (tab === 'special') {
      list = products.filter(
        (p) => p.cat === 'Coffrets' || p.cat === 'Séries limitées' || p.cat === 'Packs découverte'
      );
    } else {
      list = products.filter((p) => p.brand === tab).slice(0, 8);
    }
    return list;
  }, [products, tab]);

  const tabs: Array<{ id: ShowcaseTab; label: string; count: number; dot?: string }> = [
    { id: 'all', label: 'Toute la Maison', count: counts.all },
    { id: 'essence', label: BRANDS.essence.name, count: counts.essence, dot: BRANDS.essence.color },
    { id: 'hair', label: BRANDS.hair.name, count: counts.hair, dot: BRANDS.hair.color },
    { id: 'sandale', label: BRANDS.sandale.name, count: counts.sandale, dot: BRANDS.sandale.color },
    { id: 'special', label: 'Coffrets & Séries limitées', count: counts.special },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Sélection curatée · La Maison Rak</div>
            <h2>
              Best-sellers &amp; <em>coups de cœur</em>
            </h2>
          </div>
          <Link className="link" href="/recherche">
            Explorer tout le catalogue ({products.length}) →
          </Link>
        </div>

        <div className="showcase-tabs" role="tablist" aria-label="Filtrer par univers">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`showcase-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.dot && <i className="ux-dot" style={{ background: t.dot }} />}
              <span>{t.label}</span>
              <small>({t.count})</small>
            </button>
          ))}
        </div>

        <div className="grid four">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
