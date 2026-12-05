'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, MessageCircle, RefreshCw, Ruler, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { ProductArt } from '@/components/ProductArt';
import { ProductCard } from '@/components/ProductCard';
import { useMarketplace } from '@/components/MarketplaceContext';
import { BRANDS, REVIEWS_BY_BRAND } from '@/data/seed';
import { formatEuro, unitPrice, variantLabel } from '@/lib/pricing';
import type { Product, VariantSelection } from '@/lib/types';

export function ProductDetailClient({
  product,
  complements,
}: {
  product: Product;
  complements: Product[];
}) {
  const brand = BRANDS[product.brand];
  const { favs, toggleFav, addToCart, notify, openSizeGuide, openAdviceModal } = useMarketplace();

  const [sel, setSel] = useState<VariantSelection>({
    v: 0,
    len: 0,
    o2: 0,
    size: null,
  });
  const [qty, setQty] = useState(1);
  const [thumb, setThumb] = useState(0);
  const [tab, setTab] = useState<'desc' | 'specs' | 'ship' | 'reviews'>('desc');
  const [sizeError, setSizeError] = useState('');

  const bg = product.bg ?? brand.bg;
  const transforms = [
    'none',
    'scale(1.18) rotate(-6deg)',
    'scale(.88) rotate(5deg)',
    'scale(1.35) translateY(8%)',
  ];
  const angles = [160, 200, 120, 240];
  const currentPrice = unitPrice(product, sel);
  const isFav = favs.includes(product.id);
  const stars =
    '★★★★★'.slice(0, Math.round(product.rating)) +
    '☆☆☆☆☆'.slice(0, 5 - Math.round(product.rating));

  function handleAdd() {
    if (product.sizes && !sel.size) {
      setSizeError('Veuillez choisir votre pointure avant d’ajouter au panier.');
      return;
    }
    setSizeError('');
    const label = variantLabel(product, sel);
    addToCart({
      key: `${product.id}|${label}`,
      id: product.id,
      label,
      price: currentPrice,
      qty,
    });
  }

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link href="/">Accueil</Link> / <Link href={`/marques/${product.brand}`}>{brand.name}</Link> /{' '}
        {product.cat} / <span style={{ color: 'var(--ink)' }}>{product.name}</span>
      </div>

      <div className="pdp">
        <div className="gallery">
          <div
            className="gallery-main"
            style={{ background: `linear-gradient(${angles[thumb]}deg, ${bg[0]}, ${bg[1]})` }}
          >
            {product.badge && (
              <span className={`tag ${product.limited ? 'limited' : ''}`}>{product.badge}</span>
            )}
            <ProductArt product={product} size="66%" transform={transforms[thumb]} />
          </div>
          <div className="thumbs">
            {transforms.map((tf, i) => (
              <button
                key={i}
                type="button"
                className={`thumb ${thumb === i ? 'active' : ''}`}
                style={{ background: `linear-gradient(${angles[i]}deg, ${bg[0]}, ${bg[1]})` }}
                onClick={() => setThumb(i)}
                aria-label={`Vue ${i + 1}`}
              >
                <ProductArt product={product} size="62%" transform={tf} />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <Link
            href={`/marques/${product.brand}`}
            className="brand-pill"
            style={{ background: brand.soft, color: brand.color }}
          >
            {brand.name} · {product.cat}
          </Link>
          <h1>{product.name}</h1>
          <div className="pdp-sub">{product.sub}</div>

          <div className="rating-row">
            <span className="stars">{stars}</span>
            <span>
              {product.rating.toString().replace('.', ',')} ·{' '}
              <button type="button" className="link" onClick={() => setTab('reviews')}>
                {product.reviews} avis vérifiés
              </button>
            </span>
          </div>

          <div className="pdp-price">
            {formatEuro(currentPrice)}
            {product.old && <s>{formatEuro(product.old)}</s>}
          </div>
          <div className="tax">TTC · Livraison offerte dès 60 € · Stock : {product.stock} unités</div>

          {product.brand === 'essence' && product.notes && product.variants && (
            <>
              <div className="specs">
                <div className="spec">
                  <span>Famille</span>
                  <b>{product.family}</b>
                </div>
                <div className="spec">
                  <span>Tenue</span>
                  <b>{product.tenue}</b>
                </div>
                <div className="spec">
                  <span>Sillage</span>
                  <b>{product.sillage}</b>
                </div>
              </div>
              <div className="pyramid">
                <div className="tier" style={{ background: brand.soft }}>
                  <span style={{ color: brand.color }}>Tête</span>
                  {product.notes.top}
                </div>
                <div className="tier" style={{ background: brand.soft }}>
                  <span style={{ color: brand.color }}>Cœur</span>
                  {product.notes.heart}
                </div>
                <div className="tier" style={{ background: brand.soft }}>
                  <span style={{ color: brand.color }}>Fond</span>
                  {product.notes.base}
                </div>
              </div>
              <div className="opt-label">
                <span>{product.variants.length > 1 ? 'Contenance' : 'Format'}</span>
                <span className="muted">{product.variants[sel.v].l}</span>
              </div>
              <div className="opts">
                {product.variants.map((v, i) => (
                  <button
                    key={v.l}
                    type="button"
                    className={`opt ${sel.v === i ? 'active' : ''}`}
                    onClick={() => setSel((prev) => ({ ...prev, v: i }))}
                  >
                    {v.l}
                    <small>{formatEuro(v.p)}</small>
                  </button>
                ))}
              </div>
            </>
          )}

          {product.brand === 'hair' && (
            <>
              {product.lengths && product.opt2 ? (
                <>
                  <div className="specs two">
                    <div className="spec">
                      <span>Texture</span>
                      <b>{product.texture}</b>
                    </div>
                    <div className="spec">
                      <span>Type de cheveux</span>
                      <b>{product.hairType}</b>
                    </div>
                    <div className="spec">
                      <span>Lace</span>
                      <b>{product.lace}</b>
                    </div>
                    <div className="spec">
                      <span>Couleur</span>
                      <b>{product.color}</b>
                    </div>
                  </div>
                  <div className="opt-label">
                    <span>Longueur</span>
                    <span className="muted">
                      {product.lengths[sel.len]}&quot; · {Math.round(product.lengths[sel.len] * 2.54)} cm
                    </span>
                  </div>
                  <div className="opts">
                    {product.lengths.map((l, i) => (
                      <button
                        key={l}
                        type="button"
                        className={`opt ${sel.len === i ? 'active' : ''}`}
                        onClick={() => setSel((prev) => ({ ...prev, len: i }))}
                      >
                        {l}&quot;
                        <small>{Math.round(l * 2.54)} cm</small>
                      </button>
                    ))}
                  </div>
                  <div className="opt-label">
                    <span>{product.opt2.label}</span>
                    <span className="muted">{product.opt2.values[sel.o2]}</span>
                  </div>
                  <div className="opts">
                    {product.opt2.values.map((val, i) => (
                      <button
                        key={val}
                        type="button"
                        className={`opt ${sel.o2 === i ? 'active' : ''}`}
                        onClick={() => setSel((prev) => ({ ...prev, o2: i }))}
                      >
                        {val}
                        <small>{i ? `+${formatEuro(i * (product.di ?? 0))}` : 'inclus'}</small>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                product.variants && (
                  <>
                    <div className="specs two">
                      <div className="spec">
                        <span>Pour</span>
                        <b>{product.hairType}</b>
                      </div>
                      <div className="spec">
                        <span>Texture</span>
                        <b>{product.texture}</b>
                      </div>
                    </div>
                    <div className="opt-label">
                      <span>Format</span>
                      <span className="muted">{product.variants[sel.v].l}</span>
                    </div>
                    <div className="opts">
                      {product.variants.map((v, i) => (
                        <button
                          key={v.l}
                          type="button"
                          className={`opt ${sel.v === i ? 'active' : ''}`}
                          onClick={() => setSel((prev) => ({ ...prev, v: i }))}
                        >
                          {v.l}
                          <small>{formatEuro(v.p)}</small>
                        </button>
                      ))}
                    </div>
                  </>
                )
              )}

              <div className="advice" style={{ background: brand.soft }}>
                <span className="ic" style={{ color: brand.color }}>
                  <MessageCircle size={20} />
                </span>
                <div>
                  <b>Besoin d&apos;aide pour choisir ?</b>
                  <p>Nos expertes vous conseillent gratuitement, réponse sous 24 h.</p>
                </div>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => openAdviceModal(product.name)}
                >
                  Conseil personnalisé
                </button>
              </div>
            </>
          )}

          {product.brand === 'sandale' && product.sizes && (
            <>
              <div className="specs">
                <div className="spec">
                  <span>Matière</span>
                  <b>{product.material}</b>
                </div>
                <div className="spec">
                  <span>Semelle</span>
                  <b>{product.sole}</b>
                </div>
                <div className="spec">
                  <span>Talon</span>
                  <b>{product.heel}</b>
                </div>
              </div>

              {product.limited && (
                <div className="limited-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                    <span>
                      Série limitée · Paire n° <b>{product.limited.no}/{product.limited.total}</b>
                    </span>
                    <span>
                      Plus que <b>{product.limited.left} paires</b>
                    </span>
                  </div>
                  <div className="progress">
                    <i style={{ width: `${(product.limited.left / product.limited.total) * 100}%` }} />
                  </div>
                  <span style={{ fontSize: 12, opacity: 0.7 }}>2 paires maximum par cliente</span>
                </div>
              )}

              <div className="opt-label">
                <span>Pointure (EU) {sel.size ? `· ${sel.size}` : ''}</span>
                <button type="button" className="link" onClick={openSizeGuide}>
                  <Ruler size={15} /> Guide des pointures
                </button>
              </div>
              <div className="opts">
                {product.sizes.map((z) => {
                  const isOut = product.out?.includes(z);
                  return (
                    <button
                      key={z}
                      type="button"
                      className={`opt ${sel.size === z ? 'active' : ''} ${isOut ? 'disabled' : ''}`}
                      onClick={() => {
                        if (isOut) {
                          notify(`Pointure ${z} épuisée : alerte de retour en stock activée.`);
                          return;
                        }
                        setSizeError('');
                        setSel((prev) => ({ ...prev, size: z }));
                      }}
                    >
                      {z}
                    </button>
                  );
                })}
              </div>
              <p className="hint">📏 {product.fit}. Pointure barrée = épuisée.</p>
            </>
          )}

          {sizeError && <div className="err">{sizeError}</div>}

          <div className="add-row">
            <div className="qty">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>
            <button type="button" className="btn btn-dark" onClick={handleAdd}>
              <ShoppingBag size={17} /> Ajouter · {formatEuro(currentPrice * qty)}
            </button>
            <button
              type="button"
              className={`icon-square ${isFav ? 'on' : ''}`}
              onClick={() => toggleFav(product.id)}
              aria-label="Favori"
            >
              <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="assurances">
            <div>
              <Truck size={19} color="#B08D57" />
              <span>Livraison offerte dès 60 €, même en mélangeant les trois marques</span>
            </div>
            <div>
              <RefreshCw size={19} color="#B08D57" />
              <span>{brand.returns}</span>
            </div>
            <div>
              <ShieldCheck size={19} color="#B08D57" />
              <span>Paiement unique et sécurisé : carte, PayPal, Mobile Money, 3× sans frais</span>
            </div>
          </div>

          <div className="tabs">
            {(
              [
                ['desc', 'Description'],
                ['specs', 'Caractéristiques'],
                ['ship', 'Livraison & retours'],
                ['reviews', `Avis (${product.reviews})`],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={`tab ${tab === k ? 'active' : ''}`}
                onClick={() => setTab(k)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="tab-panel">
            {tab === 'desc' && <p>{product.desc}</p>}
            {tab === 'specs' && (
              <table>
                <tbody>
                  <tr>
                    <td>Marque</td>
                    <td>{brand.name}</td>
                  </tr>
                  <tr>
                    <td>Catégorie</td>
                    <td>{product.cat}</td>
                  </tr>
                  {product.family && (
                    <tr>
                      <td>Famille olfactive</td>
                      <td>{product.family}</td>
                    </tr>
                  )}
                  {product.texture && (
                    <tr>
                      <td>Texture</td>
                      <td>{product.texture}</td>
                    </tr>
                  )}
                  {product.hairType && (
                    <tr>
                      <td>Type de cheveux</td>
                      <td>{product.hairType}</td>
                    </tr>
                  )}
                  {product.material && (
                    <tr>
                      <td>Matière</td>
                      <td>{product.material}</td>
                    </tr>
                  )}
                  {product.fit && (
                    <tr>
                      <td>Chaussant</td>
                      <td>{product.fit}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
            {tab === 'ship' && (
              <table>
                <tbody>
                  <tr>
                    <td>Domicile</td>
                    <td>2 à 3 jours ouvrés · 4,90 € (offerte dès 60 €)</td>
                  </tr>
                  <tr>
                    <td>Express 24 h</td>
                    <td>9,90 €</td>
                  </tr>
                  <tr>
                    <td>Point relais</td>
                    <td>3 à 4 jours ouvrés · 3,90 € (offert dès 60 €)</td>
                  </tr>
                  <tr>
                    <td>Retrait en boutique</td>
                    <td>Gratuit, prêt en 2 h</td>
                  </tr>
                  <tr>
                    <td>Retours {brand.name}</td>
                    <td>{brand.returns}</td>
                  </tr>
                </tbody>
              </table>
            )}
            {tab === 'reviews' &&
              REVIEWS_BY_BRAND[product.brand].map((r) => (
                <div key={r.n} className="review">
                  <span className="stars">{'★★★★★'.slice(0, r.r)}</span> <b>{r.n}</b>
                  <span className="verified">✓ Achat vérifié</span>
                  <p>{r.t}</p>
                </div>
              ))}
          </div>
        </div>
      </div>

      <section style={{ paddingBottom: 80 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">✦ De la tête aux pieds</div>
            <h2 style={{ fontSize: 42 }}>
              Complétez <em style={{ color: 'var(--gold)' }}>le look</em>
            </h2>
          </div>
          <span className="muted">−10 % automatiquement avec un article de chaque marque</span>
        </div>
        <div className="grid four">
          {complements.map((c) => (
            <ProductCard key={c.id} product={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
