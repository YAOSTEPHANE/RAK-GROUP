'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, Trash2, Truck } from 'lucide-react';
import { ProductArt } from '@/components/ProductArt';
import { ProductCard } from '@/components/ProductCard';
import { useMarketplace } from '@/components/MarketplaceContext';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { FREE_SHIPPING_THRESHOLD, calculateTotals, formatFcfa } from '@/lib/pricing';
import type { BrandId, Product } from '@/lib/types';

export function CartClient({ products }: { products: Product[] }) {
  const { cart, updateQty, removeFromCart, notify } = useMarketplace();
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const byId = new Map(products.map((p) => [p.id, p]));
  const totals = calculateTotals(cart, byId, { shipId: 'domicile', promoCode: appliedPromo });
  const brandSet = new Set<BrandId>(totals.brands);
  const missing = BRAND_ORDER.filter((b) => !brandSet.has(b));
  const remain = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.base);
  const suggestions = missing.flatMap((b) => products.filter((p) => p.brand === b).slice(0, 2));

  function handlePromo(e: React.FormEvent) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'BIENVENUE') {
      setAppliedPromo(code);
      notify('Code BIENVENUE appliqué : −3 000 FCFA');
    } else {
      setAppliedPromo(null);
      notify(code ? 'Ce code n’est pas valide.' : 'Code retiré');
    }
  }

  if (!cart.length) {
    return (
      <div className="container">
        <div className="page-title">
          <h1>Mon panier</h1>
        </div>
        <div className="empty" style={{ padding: '70px 20px', marginBottom: 80 }}>
          <h3 style={{ fontSize: 32, color: 'var(--ink)', marginBottom: 8 }}>
            Votre panier est vide
          </h3>
          <p>Un seul panier pour les trois univers. Par où commencer ?</p>
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: 22 }}>
            {BRAND_ORDER.map((b) => (
              <Link key={b} className="btn btn-outline" href={`/marques/${b}`}>
                {BRANDS[b].name}
              </Link>
            ))}
            <Link className="btn btn-dark" href="/look">
              Composer mon look
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="checkout-stepper" aria-label="Étapes de commande">
        <span className="cs-step active">
          <i>1</i> Mon panier
        </span>
        <span className="cs-line" />
        <span className="cs-step">
          <i>2</i> Livraison &amp; paiement
        </span>
        <span className="cs-line" />
        <span className="cs-step">
          <i>3</i> Confirmation
        </span>
      </div>

      <div className="page-title">
        <h1>Mon panier</h1>
        <p className="muted">
          {totals.count} article{totals.count > 1 ? 's' : ''} · {totals.brands.length} marque
          {totals.brands.length > 1 ? 's' : ''} · un seul paiement
        </p>
      </div>

      <div className="cart-layout">
        <div>
          <div className="look-meter">
            <div className="lm-row">
              {BRAND_ORDER.map((b) => {
                const on = brandSet.has(b);
                return (
                  <span
                    key={b}
                    className={`lm ${on ? 'on' : ''}`}
                    style={{ '--c': BRANDS[b].color } as React.CSSProperties}
                  >
                    {BRANDS[b].name}
                  </span>
                );
              })}
            </div>
            <div style={{ fontSize: 13.5 }}>
              {missing.length ? (
                <>
                  Ajoutez un article <b>{missing.map((b) => BRANDS[b].name).join(' et ')}</b> pour
                  débloquer <b>−10 % sur votre look complet</b>.
                </>
              ) : (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={14} color="#B08D57" />
                  <span>
                    <b>Look complet !</b> −10 % appliqués automatiquement sur votre commande.
                  </span>
                </span>
              )}
            </div>
          </div>

          {BRAND_ORDER.filter((b) => brandSet.has(b)).map((b) => {
            const brand = BRANDS[b];
            const items = cart.filter((item) => byId.get(item.id)?.brand === b);
            const brandSub = items.reduce((s, i) => s + i.price * i.qty, 0);
            return (
              <div key={b} className="brand-group">
                <div
                  className="brand-group-head"
                  style={{ background: brand.soft, color: brand.color }}
                >
                  <span>{brand.name}</span>
                  <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                    {formatFcfa(brandSub)}
                  </span>
                </div>
                {items.map((item) => {
                  const p = byId.get(item.id)!;
                  const bg = p.bg ?? brand.bg;
                  return (
                    <div key={item.key} className="line">
                      <Link
                        href={`/produits/${p.id}`}
                        className="line-art"
                        style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                      >
                        <ProductArt product={p} size="72%" />
                      </Link>
                      <div>
                        <Link href={`/produits/${p.id}`}>
                          <h4>{p.name}</h4>
                        </Link>
                        <div className="v">
                          {item.label} · {formatFcfa(item.price)}
                        </div>
                        <div className="line-actions">
                          <div className="qty small">
                            <button type="button" onClick={() => updateQty(item.key, -1)}>
                              −
                            </button>
                            <span>{item.qty}</span>
                            <button type="button" onClick={() => updateQty(item.key, 1)}>
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            className="remove"
                            onClick={() => removeFromCart(item.key)}
                          >
                            <Trash2 size={15} /> Retirer
                          </button>
                        </div>
                      </div>
                      <div style={{ fontWeight: 500, textAlign: 'right' }}>
                        {formatFcfa(item.price * item.qty)}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {suggestions.length > 0 && (
            <div style={{ marginTop: 34 }}>
              <div className="section-head" style={{ marginBottom: 18 }}>
                <h2 style={{ fontSize: 34 }}>
                  Complétez <em style={{ color: 'var(--gold)' }}>votre look</em>
                </h2>
              </div>
              <div className="grid four">
                {suggestions.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="summary">
          <h3>Récapitulatif</h3>
          {(totals.look > 0 || totals.promo > 0) && (
            <div className="savings-banner" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={15} />
              <span>
                Vous économisez <b>{formatFcfa(totals.look + totals.promo)}</b> sur cette commande !
              </span>
            </div>
          )}
          <div style={{ fontSize: 13, padding: '14px 0 4px' }}>
            {remain > 0 ? (
              <>
                Plus que <b>{formatFcfa(remain)}</b> pour la livraison offerte
              </>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Truck size={15} color="#2F6B5E" />
                <span>
                  <b>Livraison offerte</b> sur votre commande
                </span>
              </span>
            )}
            <div className="progress">
              <i style={{ width: `${Math.min(100, (totals.base / FREE_SHIPPING_THRESHOLD) * 100)}%` }} />
            </div>
          </div>

          <div className="sum-row">
            <span>
              Sous-total ({totals.count} article{totals.count > 1 ? 's' : ''})
            </span>
            <span>{formatFcfa(totals.sub)}</span>
          </div>
          {totals.look > 0 && (
            <div className="sum-row disc">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={13} /> Remise look complet (−10 %)
              </span>
              <span>−{formatFcfa(totals.look)}</span>
            </div>
          )}
          {totals.promo > 0 && (
            <div className="sum-row disc">
              <span>Code BIENVENUE</span>
              <span>−{formatFcfa(totals.promo)}</span>
            </div>
          )}
          <div className="sum-row">
            <span>Livraison estimée</span>
            <span>{totals.ship ? formatFcfa(totals.ship) : 'Offerte'}</span>
          </div>
          <div className="sum-row sum-total">
            <span>Total TTC</span>
            <span>{formatFcfa(totals.total)}</span>
          </div>

          <form className="promo" onSubmit={handlePromo}>
            <input
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Code promo ou carte cadeau"
            />
            <button type="submit">OK</button>
          </form>
          <p className="hint">
            Essayez le code <b>BIENVENUE</b> (−3 000 FCFA)
          </p>

          <Link
            href={appliedPromo ? `/commande?promo=${appliedPromo}` : '/commande'}
            className="btn btn-dark btn-block"
            style={{ marginTop: 16 }}
          >
            Passer commande <ArrowRight size={17} />
          </Link>

          <div className="secure">
            <ShieldCheck size={15} /> Paiement unique 100 % sécurisé
          </div>
          <div className="paylogos">
            <span>VISA</span>
            <span>MC</span>
            <span>PAYPAL</span>
            <span>MOBILE MONEY</span>
            <span>3×</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
