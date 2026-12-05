'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CreditCard, Gift, MapPin, RefreshCw, ShieldCheck, Smartphone, Store, Truck, Zap } from 'lucide-react';
import { ProductArt } from '@/components/ProductArt';
import { useMarketplace } from '@/components/MarketplaceContext';
import { BRANDS } from '@/data/seed';
import { PAYMENT_OPTIONS, SHIPPING_OPTIONS, calculateTotals, formatEuro } from '@/lib/pricing';
import type { PaymentId, Product, ShippingId } from '@/lib/types';

export function CheckoutClient({ products }: { products: Product[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const promoCode = searchParams.get('promo');
  const { cart, clearCart, notify } = useMarketplace();

  const [shipId, setShipId] = useState<ShippingId>('domicile');
  const [payId, setPayId] = useState<PaymentId>('card');
  const [submitting, setSubmitting] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [form, setForm] = useState({
    email: 'mireille.k@email.com',
    phone: '+33 6 12 34 56 78',
    firstName: 'Mireille',
    lastName: 'Kouassi',
    address: '12 rue des Lilas',
    zip: '75011',
    city: 'Paris',
    country: 'France',
  });

  const byId = new Map(products.map((p) => [p.id, p]));
  const totals = calculateTotals(cart, byId, { shipId, promoCode });

  if (!cart.length) {
    return (
      <div className="container" style={{ padding: '70px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 42 }}>Votre panier est vide</h1>
        <p className="muted" style={{ marginTop: 10 }}>
          Ajoutez des articles avant de passer commande.
        </p>
        <Link href="/" className="btn btn-dark" style={{ marginTop: 22 }}>
          Retour à l&apos;accueil
        </Link>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          shipId,
          payId,
          promoCode,
          customerName: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: `${form.zip} ${form.city}`.trim(),
          country: form.country,
          giftWrap,
          giftMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || 'Erreur lors du paiement.');
        return;
      }
      clearCart();
      router.push(`/confirmation/${data.order.no}`);
    } finally {
      setSubmitting(false);
    }
  }

  const shipIcon = (id: ShippingId) => {
    if (id === 'domicile') return <Truck size={18} />;
    if (id === 'express') return <Zap size={18} />;
    if (id === 'relais') return <MapPin size={18} />;
    return <Store size={18} />;
  };

  const payIcon = (id: PaymentId) => {
    if (id === 'card') return <CreditCard size={18} />;
    if (id === 'paypal') return <ShieldCheck size={18} />;
    if (id === 'momo') return <Smartphone size={18} />;
    return <RefreshCw size={18} />;
  };

  return (
    <div className="container">
      <div className="page-title">
        <div className="eyebrow">Commande sécurisée · 1 seul paiement</div>
        <h1>Finaliser ma commande</h1>
      </div>

      <div className="cart-layout">
        <form id="chkForm" onSubmit={handleSubmit}>
          <div className="form-card">
            <h3>
              <span className="num">1</span>Coordonnées
            </h3>
            <div className="fields">
              <div className="field">
                <label>E-mail</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Téléphone (suivi SMS)</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>
            <p className="hint">
              Déjà cliente ? <Link className="link" href="/compte">Connectez-vous</Link> ou
              commandez en invitée.
            </p>
          </div>

          <div className="form-card">
            <h3>
              <span className="num">2</span>Adresse de livraison
            </h3>
            <div className="fields">
              <div className="field">
                <label>Prénom</label>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Nom</label>
                <input
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                />
              </div>
              <div className="field full">
                <label>Adresse</label>
                <input
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Code postal</label>
                <input
                  required
                  value={form.zip}
                  onChange={(e) => setForm({ ...form, zip: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Ville</label>
                <input
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="field full">
                <label>Pays</label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                >
                  <option>France</option>
                  <option>Belgique</option>
                  <option>Côte d&apos;Ivoire</option>
                  <option>Sénégal</option>
                  <option>Cameroun</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-card">
            <h3>
              <span className="num">3</span>Mode de livraison
            </h3>
            {SHIPPING_OPTIONS.map((opt) => {
              const cost = (opt.free && totals.base >= 60) || opt.price === 0 ? 0 : opt.price;
              return (
                <label
                  key={opt.id}
                  className={`radio-card ${shipId === opt.id ? 'active' : ''}`}
                >
                  <input
                    type="radio"
                    name="ship"
                    checked={shipId === opt.id}
                    onChange={() => setShipId(opt.id)}
                  />
                  <span className="rc-ic">{shipIcon(opt.id)}</span>
                  <div>
                    <b style={{ display: 'block', fontSize: 14.5 }}>{opt.t}</b>
                    <small className="muted">{opt.d}</small>
                  </div>
                  <span className="rc-price">{cost === 0 ? 'Offerte' : formatEuro(cost)}</span>
                </label>
              );
            })}
            <p className="hint">Une seule expédition regroupe vos articles des trois marques.</p>
          </div>

          <div className="form-card">
            <h3>
              <span className="num">4</span>Paiement unique
            </h3>
            {PAYMENT_OPTIONS.map((opt) => (
              <div key={opt.id}>
                <label className={`radio-card ${payId === opt.id ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="pay"
                    checked={payId === opt.id}
                    onChange={() => setPayId(opt.id)}
                  />
                  <span className="rc-ic">{payIcon(opt.id)}</span>
                  <div>
                    <b style={{ display: 'block', fontSize: 14.5 }}>{opt.t}</b>
                    <small className="muted">{opt.d}</small>
                  </div>
                </label>
                {payId === opt.id && (
                  <div style={{ padding: '10px 4px 14px' }}>
                    {opt.id === 'card' && (
                      <div className="fields">
                        <div className="field full">
                          <label>Numéro de carte</label>
                          <input defaultValue="4242 4242 4242 4242" />
                        </div>
                        <div className="field">
                          <label>Expiration</label>
                          <input defaultValue="09 / 28" />
                        </div>
                        <div className="field">
                          <label>CVC</label>
                          <input defaultValue="123" />
                        </div>
                      </div>
                    )}
                    {opt.id === 'paypal' && (
                      <p className="hint">
                        Redirection sécurisée vers PayPal à la validation de la commande.
                      </p>
                    )}
                    {opt.id === 'momo' && (
                      <div className="fields">
                        <div className="field">
                          <label>Opérateur</label>
                          <select>
                            <option>Orange Money</option>
                            <option>Wave</option>
                            <option>MTN MoMo</option>
                            <option>Moov Money</option>
                          </select>
                        </div>
                        <div className="field">
                          <label>Numéro mobile</label>
                          <input defaultValue="+225 07 00 00 00 00" />
                        </div>
                      </div>
                    )}
                    {opt.id === 'x3' && (
                      <p className="hint">
                        3 mensualités sans frais de <b>{formatEuro(totals.total / 3)}</b>.
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}

            <label className="check" style={{ marginTop: 14 }}>
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
              />
              <Gift size={17} /> Emballage cadeau offert et message personnalisé
            </label>
            {giftWrap && (
              <div className="field" style={{ marginTop: 8 }}>
                <textarea
                  rows={3}
                  maxLength={250}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Votre message (250 caractères max.) — les prix seront masqués."
                />
              </div>
            )}

            <label className="check" style={{ marginTop: 8 }}>
              <input type="checkbox" required /> J&apos;accepte les conditions générales de vente
            </label>
          </div>
        </form>

        <aside className="summary">
          <h3>Votre commande</h3>
          <div className="mini-items">
            {cart.map((item) => {
              const p = byId.get(item.id);
              if (!p) return null;
              const brand = BRANDS[p.brand];
              const bg = p.bg ?? brand.bg;
              return (
                <div key={item.key} className="mini">
                  <div
                    className="ma"
                    style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                  >
                    <ProductArt product={p} size="74%" />
                    <em>{item.qty}</em>
                  </div>
                  <div>
                    <b style={{ display: 'block', fontWeight: 500 }}>{p.name}</b>
                    <small style={{ color: brand.color }}>{brand.name}</small>{' '}
                    <small className="muted">· {item.label}</small>
                  </div>
                  <span>{formatEuro(item.price * item.qty)}</span>
                </div>
              );
            })}
          </div>

          <div className="sum-row">
            <span>Sous-total ({totals.count})</span>
            <span>{formatEuro(totals.sub)}</span>
          </div>
          {totals.look > 0 && (
            <div className="sum-row disc">
              <span>✦ Remise look complet (−10 %)</span>
              <span>−{formatEuro(totals.look)}</span>
            </div>
          )}
          {totals.promo > 0 && (
            <div className="sum-row disc">
              <span>Code BIENVENUE</span>
              <span>−{formatEuro(totals.promo)}</span>
            </div>
          )}
          <div className="sum-row">
            <span>Livraison</span>
            <span>{totals.ship ? formatEuro(totals.ship) : 'Offerte'}</span>
          </div>
          <div className="sum-row sum-total">
            <span>Total TTC</span>
            <span>{formatEuro(totals.total)}</span>
          </div>

          <button
            type="submit"
            form="chkForm"
            disabled={submitting}
            className="btn btn-dark btn-block"
            style={{ marginTop: 18 }}
          >
            <ShieldCheck size={17} />
            {submitting ? 'Traitement…' : `Payer ${formatEuro(totals.total)}`}
          </button>
          <div className="secure">
            Un seul paiement pour {totals.brands.length} marque
            {totals.brands.length > 1 ? 's' : ''} · SSL · 3-D Secure
          </div>
        </aside>
      </div>
    </div>
  );
}
