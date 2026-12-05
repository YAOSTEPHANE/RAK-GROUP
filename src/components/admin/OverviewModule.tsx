'use client';

import React, { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Download,
  Headphones,
  Package,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { computeAnalytics, downloadCsv, toCsv } from '@/lib/admin-helpers';
import { formatFcfa } from '@/lib/pricing';
import type { AdminContextProps } from './AdminShell';

export function OverviewModule({ db, brandScope, navigateTo, notify }: AdminContextProps) {
  const analytics = useMemo(() => computeAnalytics(db, brandScope), [db, brandScope]);
  const maxMonthTotal = Math.max(1, ...analytics.monthlySeries.map((m) => m.total));
  const visibleBrands = brandScope === 'all' ? BRAND_ORDER : [brandScope];

  function exportAccountingCsv() {
    const headers = ['Marque', 'CA Brut (FCFA)', 'Remises proratisées (FCFA)', 'CA Net ventilé (FCFA)', 'Part (%)'];
    const rows = visibleBrands.map((b) => {
      const pct =
        analytics.totalBrandNet > 0
          ? Math.round((analytics.brandNet[b] / analytics.totalBrandNet) * 100)
          : 0;
      return [
        BRANDS[b].name,
        analytics.brandGross[b],
        analytics.brandDiscount[b],
        analytics.brandNet[b],
        `${pct} %`,
      ];
    });
    downloadCsv('rak-group-ventilation-comptable.csv', toCsv(headers, rows));
    notify('Export comptable téléchargé.');
  }

  return (
    <>
      <div className="bo-kpi-grid">
        <div className="bo-kpi">
          <div className="bo-kpi-top">
            <span className="eyebrow">CA TTC (périmètre)</span>
            <TrendingUp size={16} color="#B08D57" />
          </div>
          <b>{formatFcfa(analytics.totalRevenue)}</b>
          <div className="bo-kpi-sub">
            <span>{analytics.totalOrders} commande(s) active(s)</span>
          </div>
        </div>

        <div className="bo-kpi">
          <div className="bo-kpi-top">
            <span className="eyebrow">Panier moyen</span>
          </div>
          <b>{formatFcfa(analytics.averageOrderValue)}</b>
          <div className="bo-kpi-sub">
            <span className="bo-target-tag good">Cible PRD : +25 %</span>
          </div>
        </div>

        <div className="bo-kpi">
          <div className="bo-kpi-top">
            <span className="eyebrow">Commandes multi-marques</span>
          </div>
          <b>{analytics.multiBrandRate} %</b>
          <div className="bo-kpi-sub">
            <span className={`bo-target-tag ${analytics.multiBrandRate >= 20 ? 'good' : 'warn'}`}>
              Cible ≥ 20 % ({analytics.multiBrandOrders}/{analytics.totalOrders})
            </span>
          </div>
        </div>

        <div className="bo-kpi">
          <div className="bo-kpi-top">
            <span className="eyebrow">Retour taille Mo Sandale</span>
          </div>
          <b>{analytics.sandaleSizeReturnRate} %</b>
          <div className="bo-kpi-sub">
            <span className={`bo-target-tag ${analytics.sandaleSizeReturnRate < 8 ? 'good' : 'warn'}`}>
              Garde-fou &lt; 8 %
            </span>
          </div>
        </div>

        <div className="bo-kpi">
          <div className="bo-kpi-top">
            <span className="eyebrow">SAV &amp; Conseils ouverts</span>
          </div>
          <b>{analytics.openSavCount + analytics.pendingAdviceCount}</b>
          <div className="bo-kpi-sub">
            <span>
              {analytics.openSavCount} SAV · {analytics.pendingAdviceCount} Rak Hair
            </span>
          </div>
        </div>

        <div className="bo-kpi">
          <div className="bo-kpi-top">
            <span className="eyebrow">Valeur stock</span>
          </div>
          <b>{formatFcfa(analytics.stockValue)}</b>
          <div className="bo-kpi-sub">
            <span>
              {analytics.outOfStockCount} rupture · {analytics.lowStockCount} alerte(s)
            </span>
          </div>
        </div>
      </div>

      {/* Ventilation comptable multi-marques */}
      <div className="bo-card">
        <div className="bo-card-head">
          <div>
            <div className="eyebrow">Ventilation comptable automatique</div>
            <h3>Chiffre d&apos;affaires net par univers</h3>
          </div>
          <button type="button" className="bo-btn bo-btn-sm" onClick={exportAccountingCsv}>
            <Download size={14} /> Export CSV comptable
          </button>
        </div>

        <div
          className="bo-grid-3"
          style={{
            marginBottom: 18,
            gridTemplateColumns:
              visibleBrands.length === 1 ? '1fr' : undefined,
          }}
        >
          {visibleBrands.map((b) => {
            const brand = BRANDS[b];
            const pct =
              analytics.totalBrandNet > 0
                ? Math.round((analytics.brandNet[b] / analytics.totalBrandNet) * 100)
                : 0;
            return (
              <div
                key={b}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 14,
                  padding: '16px 18px',
                  borderLeft: `4px solid ${brand.color}`,
                  background: 'var(--ivory)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <b style={{ color: brand.color, fontSize: 15 }}>{brand.name}</b>
                  <span className="bo-pill">{pct} %</span>
                </div>
                <div style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif', fontSize: 28, fontWeight: 600, margin: '6px 0' }}>
                  {formatFcfa(analytics.brandNet[b])}
                </div>
                <div className="muted" style={{ fontSize: 12 }}>
                  Brut : {formatFcfa(analytics.brandGross[b])} · Remises : −{formatFcfa(analytics.brandDiscount[b])}
                </div>
              </div>
            );
          })}
        </div>

        <div className="admin-rev-bar" style={{ margin: '8px 0 10px' }}>
          {visibleBrands.map((b) => {
            const pct =
              brandScope !== 'all'
                ? 100
                : analytics.totalBrandNet > 0
                  ? (analytics.brandNet[b] / analytics.totalBrandNet) * 100
                  : 33.3;
            return (
              <div
                key={b}
                style={{ width: `${pct}%`, background: BRANDS[b].color }}
                title={`${BRANDS[b].name} : ${Math.round(pct)} %`}
              />
            );
          })}
        </div>
        <div className="admin-rev-legend">
          {visibleBrands.map((b) => {
            const pct =
              analytics.totalBrandNet > 0
                ? Math.round((analytics.brandNet[b] / analytics.totalBrandNet) * 100)
                : 0;
            return (
              <span key={b} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <i className="ux-dot" style={{ background: BRANDS[b].color }} />
                <b>{BRANDS[b].name}</b> · {pct} % ({formatFcfa(analytics.brandNet[b])})
              </span>
            );
          })}
        </div>
      </div>

      {/* Graphique mensuel + Centre d'actions */}
      <div className="bo-grid-2">
        <div className="bo-card">
          <div className="bo-card-head">
            <div>
              <div className="eyebrow">Tendance mensuelle</div>
              <h3>Évolution du CA ventilé (FCFA)</h3>
            </div>
          </div>

          {analytics.monthlySeries.length === 0 ? (
            <p className="muted">Aucune commande sur la période.</p>
          ) : (
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <svg
                viewBox={`0 0 ${Math.max(420, analytics.monthlySeries.length * 105)} 220`}
                style={{ width: '100%', height: 220, display: 'block' }}
                role="img"
                aria-label="Graphique évolution mensuelle du CA par marque"
              >
                {[0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = 180 - ratio * 145;
                  return (
                    <line
                      key={ratio}
                      x1={20}
                      x2={Math.max(400, analytics.monthlySeries.length * 105 - 15)}
                      y1={y}
                      y2={y}
                      stroke="#E6DBCF"
                      strokeDasharray="3 4"
                    />
                  );
                })}
                {analytics.monthlySeries.map((pt, idx) => {
                  const x = 42 + idx * 96;
                  const barW = 46;
                  const hEssence = (pt.essence / maxMonthTotal) * 145;
                  const hHair = (pt.hair / maxMonthTotal) * 145;
                  const hSandale = (pt.sandale / maxMonthTotal) * 145;
                  const ySandale = 180 - hSandale;
                  const yHair = ySandale - hHair;
                  const yEssence = yHair - hEssence;
                  return (
                    <g key={pt.monthKey}>
                      <rect x={x} y={ySandale} width={barW} height={hSandale} rx={4} fill={BRANDS.sandale.color}>
                        <title>{`Mo Sandale : ${formatFcfa(pt.sandale)}`}</title>
                      </rect>
                      <rect x={x} y={yHair} width={barW} height={hHair} rx={4} fill={BRANDS.hair.color}>
                        <title>{`Rak Hair : ${formatFcfa(pt.hair)}`}</title>
                      </rect>
                      <rect x={x} y={yEssence} width={barW} height={hEssence} rx={4} fill={BRANDS.essence.color}>
                        <title>{`Rak'Essence : ${formatFcfa(pt.essence)}`}</title>
                      </rect>
                      <text x={x + barW / 2} y={Math.max(16, yEssence - 6)} textAnchor="middle" fontSize="10" fill="#3A322C" fontWeight="600">
                        {Math.round(pt.total / 1000)}k
                      </text>
                      <text x={x + barW / 2} y={202} textAnchor="middle" fontSize="11" fill="#7A6F66">
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        <div className="bo-card">
          <div className="bo-card-head">
            <div>
              <div className="eyebrow">Priorités du jour</div>
              <h3>Centre d&apos;actions rapides</h3>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <button
              type="button"
              className="bo-search-hit"
              style={{ background: 'var(--ivory)', border: '1px solid var(--line)' }}
              onClick={() => navigateTo('orders')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShoppingBag size={18} color="#B08D57" />
                <div>
                  <b>{analytics.ordersToPrepareCount} commande(s) à préparer / expédier</b>
                  <div className="muted" style={{ fontSize: 12 }}>
                    Générer les bons de préparation multi-marques
                  </div>
                </div>
              </div>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="bo-search-hit"
              style={{ background: 'var(--ivory)', border: '1px solid var(--line)' }}
              onClick={() => navigateTo('inventory')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Package size={18} color="#8A5A2B" />
                <div>
                  <b>
                    {analytics.lowStockCount + analytics.outOfStockCount} alerte(s) stock ·{' '}
                    {analytics.pendingAlertsCount} cliente(s) en attente
                  </b>
                  <div className="muted" style={{ fontSize: 12 }}>
                    Pointures Mo Sandale et séries limitées
                  </div>
                </div>
              </div>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="bo-search-hit"
              style={{ background: 'var(--ivory)', border: '1px solid var(--line)' }}
              onClick={() => navigateTo('sav')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Headphones size={18} color="#7A3E5C" />
                <div>
                  <b>
                    {analytics.openSavCount} ticket(s) SAV · {analytics.pendingAdviceCount} conseil(s) Rak Hair
                  </b>
                  <div className="muted" style={{ fontSize: 12 }}>
                    Échanges pointure &amp; SLA réponse 24 h
                  </div>
                </div>
              </div>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="bo-search-hit"
              style={{ background: 'var(--ivory)', border: '1px solid var(--line)' }}
              onClick={() => navigateTo('content')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Sparkles size={18} color="#2F6B5E" />
                <div>
                  <b>
                    {db.reviews.filter((r) => r.status === 'En attente').length} avis à modérer ·{' '}
                    {db.looks.filter((l) => l.active).length} looks actifs
                  </b>
                  <div className="muted" style={{ fontSize: 12 }}>
                    Modération &amp; merchandising « Composer mon look »
                  </div>
                </div>
              </div>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Payment mix & Top Products */}
      <div className="bo-grid-2">
        <div className="bo-card">
          <div className="bo-card-head">
            <div>
              <div className="eyebrow">Top ventes</div>
              <h3>Produits les plus performants</h3>
            </div>
          </div>
          {analytics.topProducts.length === 0 ? (
            <p className="muted">Aucune vente enregistrée.</p>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {analytics.topProducts.map((tp) => (
                <div
                  key={tp.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--ivory)',
                  }}
                >
                  <div>
                    <b style={{ fontSize: 14 }}>{tp.name}</b>
                    <div className="muted" style={{ fontSize: 12 }}>
                      <span style={{ color: BRANDS[tp.brand].color, fontWeight: 600 }}>
                        {BRANDS[tp.brand].name}
                      </span>{' '}
                      · {tp.units} unité(s)
                    </div>
                  </div>
                  <b style={{ fontVariantNumeric: 'tabular-nums' }}>{formatFcfa(tp.revenue)}</b>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bo-card">
          <div className="bo-card-head">
            <div>
              <div className="eyebrow">Encaissement unique</div>
              <h3>Répartition des moyens de paiement</h3>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 14 }}>
            {analytics.paymentMix.map((pm) => (
              <div key={pm.method}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 5 }}>
                  <b>
                    {pm.method} <small className="muted">({pm.count} cmd)</small>
                  </b>
                  <span>
                    {pm.pct} % · <b>{formatFcfa(pm.revenue)}</b>
                  </span>
                </div>
                <div className="progress" style={{ margin: 0 }}>
                  <i style={{ width: `${pm.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          {db.staffUsers.some((u) => !u.twoFactorEnabled && u.active) && (
            <div
              style={{
                marginTop: 18,
                padding: '10px 12px',
                borderRadius: 12,
                background: '#fbf1d6',
                color: '#7c4d12',
                fontSize: 12.5,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <AlertTriangle size={15} />
              <span>
                Sécurité : {db.staffUsers.filter((u) => !u.twoFactorEnabled && u.active).length} compte(s) équipe sans 2FA activée.
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
