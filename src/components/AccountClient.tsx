'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Box, Crown, Heart, MapPin, MessageCircle, RefreshCw, Sparkles } from 'lucide-react';
import { ProductArt } from '@/components/ProductArt';
import { ProductCard } from '@/components/ProductCard';
import { useMarketplace } from '@/components/MarketplaceContext';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { formatFcfa } from '@/lib/pricing';
import type {
  BeautyProfile,
  CustomerAddress,
  Order,
  Product,
  SavTicket,
} from '@/lib/types';

export function AccountClient({
  products,
  initialOrders,
  initialTickets,
  initialProfile,
  initialAddresses,
  loyaltyPoints,
}: {
  products: Product[];
  initialOrders: Order[];
  initialTickets: SavTicket[];
  initialProfile: BeautyProfile;
  initialAddresses: CustomerAddress[];
  loyaltyPoints: number;
}) {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'orders' | 'profile' | 'favs' | 'returns' | 'addresses') || 'orders';

  const { favs, addToCart, notify } = useMarketplace();
  const [tab, setTab] = useState(initialTab);
  const [profile, setProfile] = useState<BeautyProfile>(initialProfile);
  const [tickets, setTickets] = useState<SavTicket[]>(initialTickets);
  const [savForm, setSavForm] = useState({
    orderNo: initialOrders[0]?.no ?? '',
    itemName: initialOrders[0]?.items[0]?.name ?? 'Mule Ayo',
    type: 'Échange de pointure (gratuit)',
    reason: 'Taille trop petite',
    comment: '',
  });

  const byId = new Map(products.map((p) => [p.id, p]));
  const favProducts = favs.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));

  function togglePref(field: keyof BeautyProfile, val: string) {
    setProfile((prev) => ({
      ...prev,
      [field]: prev[field].includes(val)
        ? prev[field].filter((x) => x !== val)
        : [...prev[field], val],
    }));
  }

  async function saveProfile() {
    const res = await fetch('/api/account', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ beautyProfile: profile }),
    });
    if (res.ok) notify('Profil beauté enregistré.');
  }

  async function createTicket(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/sav', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(savForm),
    });
    if (res.ok) {
      const data = await res.json();
      setTickets((prev) => [data.ticket, ...prev]);
      setSavForm((prev) => ({ ...prev, comment: '' }));
      notify(`Demande ${data.ticket.id} créée.`);
    }
  }

  function reorder(order: Order) {
    for (const item of order.items) {
      addToCart(
        {
          key: `${item.id}|${item.label}`,
          id: item.id,
          label: item.label,
          price: item.price,
          qty: item.qty,
        },
        true
      );
    }
    notify('Articles ajoutés au panier', true);
  }

  const navTabs = [
    { id: 'orders', label: 'Mes commandes', icon: <Box size={18} /> },
    { id: 'profile', label: 'Profil beauté', icon: <Sparkles size={18} /> },
    { id: 'favs', label: `Mes favoris (${favProducts.length})`, icon: <Heart size={18} /> },
    { id: 'returns', label: 'Retours & SAV', icon: <RefreshCw size={18} /> },
    { id: 'addresses', label: 'Mes adresses', icon: <MapPin size={18} /> },
  ] as const;

  return (
    <div className="container">
      <div className="page-title">
        <div className="eyebrow">Espace cliente · un compte pour les trois marques</div>
        <h1>Mon compte</h1>
      </div>

      <div className="account">
        <aside className="acc-side">
          <div className="acc-user">
            <div className="avatar">MK</div>
            <b style={{ fontSize: 22, display: 'block' }}>Bonjour Mireille</b>
            <small style={{ color: 'var(--gold2)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Crown size={12} /> Membre Or · {loyaltyPoints} points
            </small>
          </div>
          <nav className="acc-nav">
            {navTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                className={tab === t.id ? 'active' : ''}
                onClick={() => setTab(t.id)}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </nav>
        </aside>

        <div>
          {tab === 'orders' && (
            <>
              <h2 style={{ fontSize: 38, marginBottom: 18 }}>Mes commandes</h2>
              <div className="loyalty">
                <div>
                  <div className="pts">{loyaltyPoints}</div>
                  <span style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.7 }}>
                    points fidélité
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <b>Membre Or</b> · 1 000 FCFA dépensés = 10 points sur les trois marques
                  <div className="progress" style={{ background: 'rgba(255,255,255,0.15)' }}>
                    <i
                      style={{
                        width: `${Math.min(100, (loyaltyPoints / 1500) * 100)}%`,
                        background: 'var(--gold2)',
                      }}
                    />
                  </div>
                </div>
              </div>

              {initialOrders.map((o) => (
                <div key={o.no} className="order-card">
                  <div className="order-head">
                    <div>
                      <b>{o.no}</b>{' '}
                      <span className="muted" style={{ fontSize: 13 }}>
                        · {o.date} · {o.ship}
                      </span>
                    </div>
                    <span className={`pill ${o.status === 4 ? 'green' : ''}`}>
                      {['', 'Payée', 'En préparation', 'Expédiée', 'Livrée', 'Remboursée / Annulée'][o.status]}
                    </span>
                  </div>

                  <div className="order-items">
                    {o.items.map((item, idx) => {
                      const p = byId.get(item.id);
                      if (!p) return null;
                      const bg = p.bg ?? BRANDS[p.brand].bg;
                      return (
                        <div
                          key={`${item.id}-${idx}`}
                          className="oi"
                          title={`${item.name} · ${item.label}`}
                          style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                        >
                          <ProductArt product={p} size="74%" />
                        </div>
                      );
                    })}
                    <div style={{ marginLeft: 'auto', textAlign: 'right', alignSelf: 'center' }}>
                      <span className="muted" style={{ fontSize: 12 }}>
                        Total payé en 1 fois
                      </span>
                      <br />
                      <b style={{ fontSize: 18, fontWeight: 500 }}>{formatFcfa(o.total)}</b>
                    </div>
                  </div>

                  {o.status === 5 ? (
                    <div className="muted" style={{ fontSize: 13, padding: '8px 0' }}>
                      Commande remboursée / annulée{o.refundReason ? ` · ${o.refundReason}` : ''}.
                    </div>
                  ) : (
                    <div className="timeline">
                      {['Payée', 'En préparation', 'Expédiée', 'Livrée'].map((label, i) => (
                        <div key={label} className={`tl-step ${i < o.status ? 'done' : ''}`}>
                          <i />
                          {label}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="order-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => notify(`Facture ${o.no}.pdf prête.`)}
                    >
                      Facture PDF
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setTab('returns')}
                    >
                      Retour / échange
                    </button>
                    <button type="button" className="btn btn-dark" onClick={() => reorder(o)}>
                      Commander à nouveau
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === 'profile' && (
            <>
              <h2 style={{ fontSize: 38, marginBottom: 8 }}>Mon profil beauté</h2>
              <p className="muted" style={{ marginBottom: 20 }}>
                Utilisé pour personnaliser vos recommandations dans les trois univers.
              </p>
              <div className="form-card">
                {(
                  [
                    [
                      'olfactoryFamilies',
                      "Familles olfactives préférées (Rak'Essence)",
                      ['Orientale', 'Florale', 'Gourmande', 'Boisée', 'Fraîche'],
                    ],
                    [
                      'hairTexture',
                      'Texture de cheveux (Rak Hair)',
                      ['Lisse', 'Ondulés', 'Bouclés', 'Crépus'],
                    ],
                    [
                      'hairLength',
                      'Longueur souhaitée',
                      ['Court (8–12")', 'Mi-long (14–18")', 'Long (20–24")', 'Très long (26"+)'],
                    ],
                    [
                      'shoeSize',
                      'Pointure habituelle (Mo Sandale)',
                      ['36', '37', '38', '39', '40', '41', '42'],
                    ],
                    [
                      'occasions',
                      'Occasions à venir',
                      ['Mariage', 'Soirée', 'Vacances', 'Quotidien', 'Cadeau'],
                    ],
                  ] as const
                ).map(([field, title, values]) => (
                  <div key={field} style={{ marginBottom: 22 }}>
                    <h4
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: 12,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        marginBottom: 10,
                      }}
                    >
                      {title}
                    </h4>
                    <div className="opts">
                      {values.map((v) => (
                        <button
                          key={v}
                          type="button"
                          className={`opt ${profile[field].includes(v) ? 'active' : ''}`}
                          style={{ borderRadius: 999 }}
                          onClick={() => togglePref(field, v)}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <button type="button" className="btn btn-dark" onClick={saveProfile}>
                  Enregistrer mon profil
                </button>
              </div>
            </>
          )}

          {tab === 'favs' && (
            <>
              <h2 style={{ fontSize: 38, marginBottom: 18 }}>Mes favoris</h2>
              {favProducts.length > 0 ? (
                <div className="grid">
                  {favProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="empty">Aucun favori pour le moment.</div>
              )}
            </>
          )}

          {tab === 'returns' && (
            <>
              <h2 style={{ fontSize: 38, marginBottom: 18 }}>Retours &amp; service client</h2>
              <div className="policy">
                {BRAND_ORDER.map((b) => (
                  <div key={b} style={{ background: BRANDS[b].color }}>
                    <b>{BRANDS[b].name}</b>
                    {BRANDS[b].returns}
                  </div>
                ))}
              </div>

              <form className="form-card" onSubmit={createTicket}>
                <h3>Nouvelle demande</h3>
                <div className="fields">
                  <div className="field">
                    <label>Commande</label>
                    <select
                      value={savForm.orderNo}
                      onChange={(e) => setSavForm({ ...savForm, orderNo: e.target.value })}
                    >
                      {initialOrders.map((o) => (
                        <option key={o.no} value={o.no}>
                          {o.no} · {o.date}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Article</label>
                    <input
                      required
                      value={savForm.itemName}
                      onChange={(e) => setSavForm({ ...savForm, itemName: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Type de demande</label>
                    <select
                      value={savForm.type}
                      onChange={(e) => setSavForm({ ...savForm, type: e.target.value })}
                    >
                      <option>Échange de pointure (gratuit)</option>
                      <option>Retour et remboursement</option>
                      <option>Produit défectueux</option>
                      <option>Question sur ma commande</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Motif</label>
                    <select
                      value={savForm.reason}
                      onChange={(e) => setSavForm({ ...savForm, reason: e.target.value })}
                    >
                      <option>Taille trop petite</option>
                      <option>Taille trop grande</option>
                      <option>Ne me convient pas</option>
                      <option>Article endommagé</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label>Commentaire</label>
                    <textarea
                      rows={3}
                      value={savForm.comment}
                      onChange={(e) => setSavForm({ ...savForm, comment: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-dark" style={{ marginTop: 16 }}>
                  Valider la demande
                </button>
              </form>

              {tickets.map((t) => (
                <div key={t.id} className="order-card">
                  <div className="order-head">
                    <div>
                      <b>{t.id}</b>{' '}
                      <span className="muted" style={{ fontSize: 13 }}>
                        · {t.type} · {t.itemName} ({t.orderNo})
                      </span>
                    </div>
                    <span className="pill">{t.status}</span>
                  </div>
                </div>
              ))}

              <div className="advice" style={{ background: 'var(--cream)' }}>
                <span className="ic">
                  <MessageCircle size={20} />
                </span>
                <div>
                  <b>Une question ?</b>
                  <p>Notre équipe répond 7j/7 de 9 h à 20 h par chat, WhatsApp ou e-mail.</p>
                </div>
              </div>
            </>
          )}

          {tab === 'addresses' && (
            <>
              <h2 style={{ fontSize: 38, marginBottom: 18 }}>Mes adresses</h2>
              <div className="addr-grid">
                {initialAddresses.map((addr) => (
                  <div key={addr.id} className="addr">
                    <span className={`pill ${addr.isDefault ? 'green' : ''}`}>
                      {addr.isDefault ? 'Par défaut' : addr.label}
                    </span>
                    <p style={{ marginTop: 12 }}>
                      <b>{addr.fullName}</b>
                      <br />
                      {addr.street}
                      <br />
                      {addr.zip} {addr.city}, {addr.country}
                      <br />
                      {addr.phone}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
