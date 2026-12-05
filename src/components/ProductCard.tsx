'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';
import { BRANDS } from '@/data/seed';
import {
  defaultSelection,
  formatEuro,
  hasPriceRange,
  priceFrom,
  unitPrice,
  variantLabel,
} from '@/lib/pricing';
import type { Product } from '@/lib/types';
import { useMarketplace } from './MarketplaceContext';
import { ProductArt } from './ProductArt';

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { favs, toggleFav, addToCart, notify } = useMarketplace();
  const brand = BRANDS[product.brand];
  const bg = product.bg ?? brand.bg;
  const isFav = favs.includes(product.id);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (product.sizes) {
      router.push(`/produits/${product.id}`);
      notify('Choisissez votre pointure pour ajouter ce modèle.');
      return;
    }
    const sel = defaultSelection(product);
    const label = variantLabel(product, sel);
    addToCart({
      key: `${product.id}|${label}`,
      id: product.id,
      label,
      price: unitPrice(product, sel),
      qty: 1,
    });
  }

  function metaLine(): string {
    if (product.brand === 'essence') return `${product.sub} · ${product.family ?? ''}`;
    if (product.lengths && product.opt2) {
      return `${product.texture} · ${product.lengths[0]}"–${product.lengths[product.lengths.length - 1]}"`;
    }
    if (product.brand === 'hair') return product.sub;
    return `${product.sub} · ${product.sizes?.[0]}–${product.sizes?.[product.sizes.length - 1]}`;
  }

  const stars = '★★★★★'.slice(0, Math.round(product.rating)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(product.rating));

  return (
    <Link href={`/produits/${product.id}`} className="card">
      <div
        className="card-art"
        style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
      >
        {product.badge && (
          <span className={`tag ${product.limited ? 'limited' : ''}`}>{product.badge}</span>
        )}
        <button
          type="button"
          className={`fav ${isFav ? 'on' : ''}`}
          aria-label="Ajouter aux favoris"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFav(product.id);
          }}
        >
          <Heart size={17} fill={isFav ? 'currentColor' : 'none'} />
        </button>
        <ProductArt product={product} />
      </div>

      <div className="card-body">
        <span className="card-brand" style={{ color: brand.color }}>
          {brand.name}
        </span>
        <h3 className="card-name">{product.name}</h3>
        <span className="card-meta">{metaLine()}</span>
        <span className="card-meta">
          <span className="stars">{stars}</span> {product.rating.toString().replace('.', ',')} ({product.reviews})
        </span>
        <div className="card-foot">
          <span className="price">
            {hasPriceRange(product) && <small>dès </small>}
            {formatEuro(priceFrom(product))}
            {product.old && <s>{formatEuro(product.old)}</s>}
          </span>
          <button
            type="button"
            className="add-mini"
            aria-label="Ajouter au panier"
            onClick={handleQuickAdd}
          >
            +
          </button>
        </div>
      </div>
    </Link>
  );
}
