'use client';

import { useState } from 'react';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { formatEuro, priceFrom } from '@/lib/pricing';
import { useMarketplace } from '@/components/MarketplaceContext';
import type { AdviceRequest, BrandId, Order, OrderStatus, Product, SavTicket } from '@/lib/types';

export function AdminClient({
  initialProducts,
  initialOrders,
  initialTickets,
  initialAdvice,
}: {
  initialProducts: Product[];
  initialOrders: Order[];
  initialTickets: SavTicket[];
  initialAdvice: AdviceRequest[];
}) {
  const { notify } = useMarketplace();
  const [tab, setTab] = useState<'orders' | 'catalog' | 'sav'>('orders');
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [tickets, setTickets] = useState<SavTicket[]>(initialTickets);
  const [brandFilter, setBrandFilter] = useState<BrandId | 'all'>('all');
  const [newProd, setNewProd] = useState({
    brand: 'essence' as BrandId,
    name: '',
    cat: 'Parfums',
    price: 49,
    stock: 25,
  });

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const multiBrandCount = orders.filter((o) => o.breakdown.length >= 2).length;
  const brandNet: Record<BrandId, number> = { essence: 0, hair: 0, sandale: 0 };
  for (const order of orders) {
    for (const line of order.breakdown) {
      brandNet[line.brand] += line.net;
    }
  }

  async function updateOrderStatus(no: string, status: OrderStatus) {
    const res = await fetch(`/api/orders/${no}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders((prev) => prev.map((o) => (o.no === no ? data.order : o)));
      notify(`Commande ${no} mise à jour.`);
    }
  }

  async function updateStock(id: string, stock: number) {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === id ? data.product : p)));
      notify('Stock mis à jour.');
    }
  }

  async function createProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!newProd.name.trim()) return;
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProd),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => [data.product, ...prev]);
      setNewProd({ ...newProd, name: '' });
      notify(`Produit « ${data.product.name} » ajouté au catalogue.`);
    }
  }

  async function updateTicketStatus(id: string, status: SavTicket['status']) {
    const res = await fetch('/api/sav', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setTickets((prev) => prev.map((t) => (t.id === id ? data.ticket : t)));
      notify(`Ticket ${id} : ${status}`);
    }
  }

  const visibleProducts =
    brandFilter === 'all' ? products : products.filter((p) => p.brand === brandFilter);

  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <div className="page-title">
        <div className="eyebrow">Back-office · Administration Groupe &amp; Marques</div>
        <h1>Pilotage Rak Group</h1>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="eyebrow">Chiffre d&apos;affaires TTC</span>
          <b>{formatEuro(totalRevenue)}</b>
        </div>
        <div className="kpi-card">
          <span className="eyebrow">Commandes</span>
          <b>{orders.length}</b>
        </div>
        <div className="kpi-card">
          <span className="eyebrow">Commandes multi-marques</span>
          <b>
            {orders.length ? Math.round((multiBrandCount / orders.length) * 100) : 0} %
          </b>
        </div>
        <div className="kpi-card">
          <span className="eyebrow">Tickets SAV ouverts</span>
          <b>{tickets.filter((t) => t.status !== 'Résolu').length}</b>
        </div>
      </div>

      <div className="policy" style={{ marginBottom: 28 }}>
        {BRAND_ORDER.map((b) => (
          <div key={b} style={{ background: BRANDS[b].color }}>
            <b>{BRANDS[b].name}</b>
            CA net ventilé : {formatEuro(brandNet[b])}
          </div>
        ))}
      </div>

      <div className="tabs" style={{ marginTop: 0, marginBottom: 22 }}>
        <button
          type="button"
          className={`tab ${tab === 'orders' ? 'active' : ''}`}
          onClick={() => setTab('orders')}
        >
          Commandes &amp; ventilation ({orders.length})
        </button>
        <button
          type="button"
          className={`tab ${tab === 'catalog' ? 'active' : ''}`}
          onClick={() => setTab('catalog')}
        >
          Catalogue &amp; stocks ({products.length})
        </button>
        <button
          type="button"
          className={`tab ${tab === 'sav' ? 'active' : ''}`}
          onClick={() => setTab('sav')}
        >
          SAV &amp; conseils ({tickets.length + initialAdvice.length})
        </button>
      </div>

      {tab === 'orders' && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Commande</th>
              <th>Cliente</th>
              <th>Articles &amp; marques</th>
              <th>Total</th>
              <th>Statut logistique</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.no}>
                <td>
                  <b>{o.no}</b>
                  <br />
                  <small className="muted">{o.date}</small>
                </td>
                <td>
                  {o.customerName}
                  <br />
                  <small className="muted">{o.pay}</small>
                </td>
                <td>
                  {o.breakdown.map((b) => (
                    <span
                      key={b.brand}
                      className="pill"
                      style={{
                        marginRight: 6,
                        background: BRANDS[b.brand].soft,
                        color: BRANDS[b.brand].color,
                      }}
                    >
                      {BRANDS[b.brand].name} · {formatEuro(b.net)}
                    </span>
                  ))}
                </td>
                <td>
                  <b>{formatEuro(o.total)}</b>
                </td>
                <td>
                  <select
                    className="sort"
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.no, Number(e.target.value) as OrderStatus)}
                  >
                    <option value={1}>1 · Payée</option>
                    <option value={2}>2 · En préparation</option>
                    <option value={3}>3 · Expédiée</option>
                    <option value={4}>4 · Livrée</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === 'catalog' && (
        <div>
          <form className="form-card" onSubmit={createProduct}>
            <h3>Ajouter un produit</h3>
            <div className="fields">
              <div className="field">
                <label>Marque</label>
                <select
                  value={newProd.brand}
                  onChange={(e) => {
                    const b = e.target.value as BrandId;
                    setNewProd({ ...newProd, brand: b, cat: BRANDS[b].cats[0] });
                  }}
                >
                  {BRAND_ORDER.map((b) => (
                    <option key={b} value={b}>
                      {BRANDS[b].name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Catégorie</label>
                <select
                  value={newProd.cat}
                  onChange={(e) => setNewProd({ ...newProd, cat: e.target.value })}
                >
                  {BRANDS[newProd.brand].cats.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Nom du produit</label>
                <input
                  required
                  placeholder="ex. Brume Jasmin d'Or"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Prix de base (€)</label>
                <input
                  type="number"
                  min={1}
                  value={newProd.price}
                  onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-dark" style={{ marginTop: 14 }}>
              Créer le produit
            </button>
          </form>

          <div className="presets" style={{ marginBottom: 16 }}>
            <button
              type="button"
              className="preset"
              onClick={() => setBrandFilter('all')}
              style={brandFilter === 'all' ? { borderColor: 'var(--ink)' } : undefined}
            >
              Toutes les marques
            </button>
            {BRAND_ORDER.map((b) => (
              <button
                key={b}
                type="button"
                className="preset"
                onClick={() => setBrandFilter(b)}
                style={brandFilter === b ? { borderColor: BRANDS[b].color } : undefined}
              >
                {BRANDS[b].name}
              </button>
            ))}
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Produit</th>
                <th>Marque</th>
                <th>Catégorie</th>
                <th>Prix dès</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {visibleProducts.map((p) => (
                <tr key={p.id}>
                  <td>
                    <b>{p.name}</b>
                  </td>
                  <td style={{ color: BRANDS[p.brand].color }}>{BRANDS[p.brand].name}</td>
                  <td>{p.cat}</td>
                  <td>{formatEuro(priceFrom(p))}</td>
                  <td>
                    <div className="qty small" style={{ width: 'fit-content' }}>
                      <button type="button" onClick={() => updateStock(p.id, Math.max(0, p.stock - 1))}>
                        −
                      </button>
                      <span>{p.stock}</span>
                      <button type="button" onClick={() => updateStock(p.id, p.stock + 1)}>
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'sav' && (
        <div style={{ display: 'grid', gap: 20 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Commande / Article</th>
                <th>Demande</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td>
                    <b>{t.id}</b>
                  </td>
                  <td>
                    {t.orderNo} · {t.itemName}
                  </td>
                  <td>
                    {t.type} ({t.reason})
                  </td>
                  <td>
                    <select
                      className="sort"
                      value={t.status}
                      onChange={(e) =>
                        updateTicketStatus(t.id, e.target.value as SavTicket['status'])
                      }
                    >
                      <option value="Ouvert">Ouvert</option>
                      <option value="En cours">En cours</option>
                      <option value="Résolu">Résolu</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {initialAdvice.length > 0 && (
            <div className="order-card">
              <h3 style={{ marginBottom: 12 }}>Demandes de conseil Rak Hair</h3>
              {initialAdvice.map((a) => (
                <div key={a.id} style={{ padding: '8px 0', borderTop: '1px solid var(--line)' }}>
                  <b>{a.firstName}</b> · {a.productName} · {a.occasion} · {a.texture} via{' '}
                  <b>{a.channel}</b>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
