'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Check,
  Cloud,
  Download,
  Gift,
  HardDrive,
  Percent,
  RefreshCw,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { DEFAULT_STORE_SETTINGS } from '@/data/seed';
import { formatFcfa } from '@/lib/pricing';
import type { StoreSettings } from '@/lib/types';
import type { AdminContextProps } from './AdminShell';

type SettingsSectionId = 'all' | 'identity' | 'shipping' | 'commercial' | 'governance' | 'system';

interface HealthStatus {
  status: string;
  service: string;
  timestamp: string;
  blobConfigured: boolean;
  environment: string;
  counts: {
    products: number;
    categories: number;
    orders: number;
    looks: number;
  };
}

export function SettingsModule({
  db,
  adminFetch,
  refreshDb,
  notify,
}: AdminContextProps) {
  const [form, setForm] = useState<StoreSettings>({
    ...DEFAULT_STORE_SETTINGS,
    ...db.storeSettings,
  });
  const [section, setSection] = useState<SettingsSectionId>('all');
  const [saving, setSaving] = useState(false);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  useEffect(() => {
    setForm({ ...DEFAULT_STORE_SETTINGS, ...db.storeSettings });
  }, [db.storeSettings]);

  const checkSystemHealth = useCallback(async (silent = false) => {
    setCheckingHealth(true);
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as HealthStatus;
        setHealth(data);
        if (!silent) notify('Diagnostic système actualisé.');
      }
    } finally {
      setCheckingHealth(false);
    }
  }, [notify]);

  useEffect(() => {
    void checkSystemHealth(true);
  }, [checkSystemHealth]);

  const isDirty = useMemo(() => {
    const baseline = { ...DEFAULT_STORE_SETTINGS, ...db.storeSettings };
    return JSON.stringify(form) !== JSON.stringify(baseline);
  }, [form, db.storeSettings]);

  async function handleSave(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const res = await adminFetch('/api/settings', {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      if (res.ok) {
        await refreshDb();
        notify('Paramètres enregistrés et synchronisés avec la boutique.');
      } else {
        notify('Impossible d’enregistrer les paramètres.');
      }
    } finally {
      setSaving(false);
    }
  }

  function handleResetDefaults() {
    if (!window.confirm('Rétablir tous les paramètres aux valeurs par défaut de la Maison ?')) {
      return;
    }
    setForm({ ...DEFAULT_STORE_SETTINGS });
    notify('Valeurs par défaut chargées. Cliquez sur Enregistrer pour appliquer.');
  }

  function handleExportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      service: 'rak-group-marketplace',
      storeSettings: form,
      counts: {
        products: db.products.length,
        categories: db.categories.length,
        orders: db.orders.length,
        customers: db.customers.length,
        promotions: db.promotions.length,
        looks: db.looks.length,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rak-group-settings-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Configuration exportée au format JSON.');
  }

  const showSection = (id: Exclude<SettingsSectionId, 'all'>) =>
    section === 'all' || section === id;

  return (
    <form className="bo-settings-shell" onSubmit={handleSave}>
      {/* Sticky Summary / Action Bar */}
      <div className="bo-card bo-settings-header-card">
        <div className="bo-card-head" style={{ marginBottom: 14 }}>
          <div>
            <div className="eyebrow">Administration centrale</div>
            <h3>
              <Settings size={19} style={{ verticalAlign: 'middle', marginRight: 7 }} />
              Paramètres de la Maison Rak Group
            </h3>
            <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>
              Pilotez l&apos;identité, les tarifs de livraison FCFA, la remise Look complet, les
              seuils de stock et la santé technique.
            </p>
          </div>
          <div className="bo-settings-actions">
            {isDirty && (
              <span className="bo-pill warn">Modifications non enregistrées</span>
            )}
            <button
              type="button"
              className="bo-btn bo-btn-sm"
              onClick={handleResetDefaults}
            >
              <RotateCcw size={14} /> Par défaut
            </button>
            <button
              type="submit"
              className="bo-btn bo-btn-primary"
              disabled={saving}
            >
              {saving ? <RefreshCw size={15} className="spin" /> : <Save size={15} />}
              {saving ? 'Enregistrement…' : 'Enregistrer les paramètres'}
            </button>
          </div>
        </div>

        <div className="bo-settings-tabs" role="tablist" aria-label="Catégories de paramètres">
          {(
            [
              ['all', 'Vue complète'],
              ['identity', 'Identité & Contact'],
              ['shipping', 'Livraison & Tarifs'],
              ['commercial', 'Look & Fidélité'],
              ['governance', 'Stocks & Vitrine'],
              ['system', 'Stockage & Santé'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={section === id}
              className={`bo-subtab${section === id ? ' active' : ''}`}
              onClick={() => setSection(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {form.maintenanceMode && (
        <div className="bo-security-note" style={{ marginTop: 0, background: '#fde8e6', color: '#b3261e' }}>
          <AlertTriangle size={16} />
          <span>
            <b>Mode maintenance activé :</b> n&apos;oubliez pas de le désactiver dès la fin de votre
            intervention.
          </span>
        </div>
      )}

      <div className="bo-settings-grid">
        {/* 1. Identité & Conciergerie */}
        {showSection('identity') && (
          <section className="bo-card">
            <div className="bo-card-head">
              <div>
                <div className="eyebrow">Identité &amp; Conciergerie</div>
                <h3>
                  <Store size={17} style={{ verticalAlign: 'middle', marginRight: 7 }} />
                  Coordonnées &amp; bandeau boutique
                </h3>
              </div>
            </div>

            <div className="bo-form-grid">
              <div className="bo-field full">
                <label>Nom officiel de la boutique</label>
                <input
                  required
                  value={form.storeName}
                  onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                />
              </div>
              <div className="bo-field">
                <label>Email conciergerie</label>
                <input
                  type="email"
                  required
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                />
              </div>
              <div className="bo-field">
                <label>Téléphone boutique</label>
                <input
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                />
              </div>
              <div className="bo-field">
                <label>WhatsApp Conciergerie</label>
                <input
                  value={form.whatsappNumber}
                  onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                />
              </div>
              <div className="bo-field">
                <label>Horaires du service client</label>
                <input
                  value={form.supportHours}
                  onChange={(e) => setForm({ ...form, supportHours: e.target.value })}
                />
              </div>
              <div className="bo-field full">
                <label>Bandeau d&apos;annonce global</label>
                <input
                  value={form.announcementBar}
                  onChange={(e) => setForm({ ...form, announcementBar: e.target.value })}
                  placeholder="Ex. Livraison offerte dès 40 000 FCFA…"
                />
              </div>
            </div>

            <div className="bo-announce-preview">
              <small>Aperçu en-tête vitrine</small>
              <div>{form.announcementBar || 'Aucun message défini'}</div>
            </div>
          </section>
        )}

        {/* 2. Livraison & Tarifs FCFA */}
        {showSection('shipping') && (
          <section className="bo-card">
            <div className="bo-card-head">
              <div>
                <div className="eyebrow">Logistique &amp; Tarification</div>
                <h3>
                  <Truck size={17} style={{ verticalAlign: 'middle', marginRight: 7 }} />
                  Livraison &amp; options FCFA
                </h3>
              </div>
            </div>

            <div className="bo-form-grid">
              <div className="bo-field full">
                <label>Seuil de livraison offerte (FCFA)</label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={form.freeShippingThreshold}
                  onChange={(e) =>
                    setForm({ ...form, freeShippingThreshold: Number(e.target.value) })
                  }
                />
                <small className="muted" style={{ fontSize: 11.5 }}>
                  Actuellement offerte à partir de {formatFcfa(form.freeShippingThreshold)}.
                </small>
              </div>
              <div className="bo-field">
                <label>Livraison Standard (FCFA)</label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={form.standardShippingFee}
                  onChange={(e) =>
                    setForm({ ...form, standardShippingFee: Number(e.target.value) })
                  }
                />
              </div>
              <div className="bo-field">
                <label>Livraison Express 24 h (FCFA)</label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={form.expressShippingFee}
                  onChange={(e) =>
                    setForm({ ...form, expressShippingFee: Number(e.target.value) })
                  }
                />
              </div>
              <div className="bo-field">
                <label>Point Relais (FCFA)</label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={form.relayShippingFee}
                  onChange={(e) =>
                    setForm({ ...form, relayShippingFee: Number(e.target.value) })
                  }
                />
              </div>
              <div className="bo-field">
                <label>Écrin cadeau &amp; carte (FCFA)</label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={form.giftWrapFee}
                  onChange={(e) => setForm({ ...form, giftWrapFee: Number(e.target.value) })}
                />
                <small className="muted" style={{ fontSize: 11.5 }}>
                  {form.giftWrapFee === 0 ? 'Écrin offert à toutes les commandes' : formatFcfa(form.giftWrapFee)}
                </small>
              </div>
            </div>
          </section>
        )}

        {/* 3. Règles Look Complet & Fidélité */}
        {showSection('commercial') && (
          <section className="bo-card">
            <div className="bo-card-head">
              <div>
                <div className="eyebrow">Avantages multi-marques</div>
                <h3>
                  <Percent size={17} style={{ verticalAlign: 'middle', marginRight: 7 }} />
                  Remise Look complet &amp; Fidélité
                </h3>
              </div>
            </div>

            <div className="bo-form-grid">
              <div className="bo-field">
                <label>Taux de remise Look complet (%)</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={Math.round(form.lookDiscountRate * 100)}
                  onChange={(e) =>
                    setForm({ ...form, lookDiscountRate: Number(e.target.value) / 100 })
                  }
                />
              </div>
              <div className="bo-field">
                <label>Barème fidélité (FCFA = 1 point)</label>
                <input
                  type="number"
                  min={10}
                  step={10}
                  value={form.loyaltyFcfaPerPoint}
                  onChange={(e) =>
                    setForm({ ...form, loyaltyFcfaPerPoint: Number(e.target.value) })
                  }
                />
                <small className="muted" style={{ fontSize: 11.5 }}>
                  1 000 FCFA dépensés = {Math.round(1000 / Math.max(10, form.loyaltyFcfaPerPoint))} pts
                </small>
              </div>
            </div>

            <div className="bo-toggle-list">
              <label className="bo-toggle-row">
                <div>
                  <b>Activer la remise Look complet</b>
                  <small className="muted">
                    Appliquée automatiquement dès que les 3 univers sont réunis au panier
                  </small>
                </div>
                <span className="bo-toggle-switch">
                  <input
                    type="checkbox"
                    checked={form.lookDiscountEnabled}
                    onChange={(e) =>
                      setForm({ ...form, lookDiscountEnabled: e.target.checked })
                    }
                  />
                  <span className="bo-toggle-slider" />
                </span>
              </label>

              <label className="bo-toggle-row">
                <div>
                  <b>Cumul avec les codes promo en %</b>
                  <small className="muted">
                    Autoriser l&apos;addition d&apos;un code en pourcentage avec la remise Look
                  </small>
                </div>
                <span className="bo-toggle-switch">
                  <input
                    type="checkbox"
                    checked={form.lookStackableWithPercentPromo}
                    onChange={(e) =>
                      setForm({ ...form, lookStackableWithPercentPromo: e.target.checked })
                    }
                  />
                  <span className="bo-toggle-slider" />
                </span>
              </label>
            </div>
          </section>
        )}

        {/* 4. Stocks, Séries limitées & Vitrine */}
        {showSection('governance') && (
          <section className="bo-card">
            <div className="bo-card-head">
              <div>
                <div className="eyebrow">Gouvernance &amp; Contrôles</div>
                <h3>
                  <ShieldCheck size={17} style={{ verticalAlign: 'middle', marginRight: 7 }} />
                  Stocks, Séries limitées &amp; Vitrine
                </h3>
              </div>
            </div>

            <div className="bo-form-grid">
              <div className="bo-field">
                <label>Max paires / cliente (série limitée)</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={form.limitedMaxQtyPerCustomer}
                  onChange={(e) =>
                    setForm({ ...form, limitedMaxQtyPerCustomer: Number(e.target.value) })
                  }
                />
              </div>
              <div className="bo-field">
                <label>Seuil d&apos;alerte stock faible</label>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={form.defaultLowStockThreshold}
                  onChange={(e) =>
                    setForm({ ...form, defaultLowStockThreshold: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="bo-toggle-list">
              <label className="bo-toggle-row">
                <div>
                  <b>Autoriser la commande invité</b>
                  <small className="muted">
                    Permettre le paiement sans création de compte préalable
                  </small>
                </div>
                <span className="bo-toggle-switch">
                  <input
                    type="checkbox"
                    checked={form.allowGuestCheckout}
                    onChange={(e) =>
                      setForm({ ...form, allowGuestCheckout: e.target.checked })
                    }
                  />
                  <span className="bo-toggle-slider" />
                </span>
              </label>

              <label className="bo-toggle-row">
                <div>
                  <b>Approbation auto des avis vérifiés</b>
                  <small className="muted">
                    Publier directement les avis issus d&apos;une commande livrée
                  </small>
                </div>
                <span className="bo-toggle-switch">
                  <input
                    type="checkbox"
                    checked={form.autoApproveReviews}
                    onChange={(e) =>
                      setForm({ ...form, autoApproveReviews: e.target.checked })
                    }
                  />
                  <span className="bo-toggle-slider" />
                </span>
              </label>

              <label className="bo-toggle-row">
                <div>
                  <b>Mode maintenance vitrine</b>
                  <small className="muted">
                    Signale une opération technique en cours sur l&apos;environnement
                  </small>
                </div>
                <span className="bo-toggle-switch">
                  <input
                    type="checkbox"
                    checked={form.maintenanceMode}
                    onChange={(e) =>
                      setForm({ ...form, maintenanceMode: e.target.checked })
                    }
                  />
                  <span className="bo-toggle-slider" />
                </span>
              </label>
            </div>
          </section>
        )}

        {/* 5. Stockage Médias & Santé Système */}
        {showSection('system') && (
          <section className="bo-card bo-settings-full">
            <div className="bo-card-head">
              <div>
                <div className="eyebrow">Infrastructure &amp; Médias</div>
                <h3>
                  <Activity size={17} style={{ verticalAlign: 'middle', marginRight: 7 }} />
                  Stockage Vercel Blob, Santé API &amp; Sauvegarde
                </h3>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="bo-btn bo-btn-sm"
                  onClick={() => void checkSystemHealth(false)}
                  disabled={checkingHealth}
                >
                  <RefreshCw size={13} className={checkingHealth ? 'spin' : ''} /> Vérifier la santé
                </button>
                <button
                  type="button"
                  className="bo-btn bo-btn-sm"
                  onClick={handleExportJson}
                >
                  <Download size={13} /> Exporter la config (JSON)
                </button>
              </div>
            </div>

            <div className="bo-health-grid">
              <div className="bo-health-tile">
                <div className="bo-health-tile-head">
                  <span>Statut API</span>
                  <span className={`bo-pill ${health?.status === 'ok' ? 'ok' : 'warn'}`}>
                    <Check size={12} /> {health?.status === 'ok' ? 'Opérationnel' : 'Vérification…'}
                  </span>
                </div>
                <b>{health?.environment === 'vercel' ? 'Cloud Vercel' : 'Serveur Local'}</b>
                <small className="muted">
                  Dernier contrôle :{' '}
                  {health ? new Date(health.timestamp).toLocaleTimeString('fr-FR') : '—'}
                </small>
              </div>

              <div className="bo-health-tile">
                <div className="bo-health-tile-head">
                  <span>Stockage images produits</span>
                  {health?.blobConfigured ? (
                    <span className="bo-pill ok">
                      <Cloud size={12} /> Vercel Blob
                    </span>
                  ) : (
                    <span className="bo-pill info">
                      <HardDrive size={12} /> Local
                    </span>
                  )}
                </div>
                <b>{health?.blobConfigured ? 'Blob CDN actif' : 'Dossier local /uploads'}</b>
                <small className="muted">
                  {health?.blobConfigured
                    ? 'BLOB_READ_WRITE_TOKEN détecté et actif'
                    : 'Ajoutez BLOB_READ_WRITE_TOKEN pour basculer sur Vercel Blob'}
                </small>
              </div>

              <div className="bo-health-tile">
                <div className="bo-health-tile-head">
                  <span>Base de données</span>
                  <span className="bo-pill ok">
                    <Gift size={12} /> Synchronisée
                  </span>
                </div>
                <b>
                  {db.products.length} produits · {db.categories.length} catégories
                </b>
                <small className="muted">
                  {db.orders.length} commandes · {db.customers.length} clientes · {db.authUsers.length}{' '}
                  comptes auth
                </small>
              </div>
            </div>
          </section>
        )}
      </div>
    </form>
  );
}
