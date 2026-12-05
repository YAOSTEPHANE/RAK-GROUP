'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Crown,
  Gift,
  Heart,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { BRANDS, BRAND_ORDER, LOOK_PRESETS } from '@/data/seed';
import {
  FREE_SHIPPING_THRESHOLD,
  calculateTotals,
  formatFcfa,
  hasPriceRange,
  priceFrom,
} from '@/lib/pricing';
import type { BrandId, Product } from '@/lib/types';
import { useMarketplace } from './MarketplaceContext';
import { ProductArt } from './ProductArt';

type MegaKey = BrandId | 'look' | 'maison' | null;

const FEATURED_BY_BRAND: Record<BrandId, string[]> = {
  essence: ['e1', 'e5'],
  hair: ['h1', 'h2'],
  sandale: ['s5', 's1'],
};

const TRENDING_QUERIES = ['Ambre Sacré', 'Body Wave', 'Soirée Dorée', 'Coffret', 'Pack Découverte'];

function formatBadgeCount(n: number): string {
  return n > 99 ? '99+' : String(n);
}

function normalize(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function PublicHeader({
  products,
  announcementBar,
}: {
  products: Product[];
  announcementBar?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cart,
    favs,
    cartOpen,
    openCartDrawer,
    closeCartDrawer,
    updateQty,
    removeFromCart,
    openSizeGuide,
    openAdviceModal,
  } = useMarketplace();

  const [scrolled, setScrolled] = useState(false);
  const [tickerIdx, setTickerIdx] = useState(0);
  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBrand, setMobileBrand] = useState<BrandId | null>('essence');
  const [query, setQuery] = useState('');

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const prevPathnameRef = useRef(pathname);

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const totals = useMemo(
    () => calculateTotals(cart, byId, { shipId: 'domicile' }),
    [cart, byId]
  );

  const brandCounts = useMemo(
    () => ({
      essence: products.filter((p) => p.brand === 'essence').length,
      hair: products.filter((p) => p.brand === 'hair').length,
      sandale: products.filter((p) => p.brand === 'sandale').length,
    }),
    [products]
  );

  const tickerMessages = useMemo(() => {
    const base = [
      'Livraison offerte dès 40 000 FCFA · −10 % sur votre look complet (3 univers)',
      'Paiement unique · Mobile Money, Carte bancaire, PayPal & 3× sans frais',
      'Échange de pointure Mo Sandale offert · Conseil Rak Hair sous 24 h',
    ];
    if (announcementBar && announcementBar.trim()) {
      return [announcementBar.trim(), ...base.slice(1)];
    }
    return base;
  }, [announcementBar]);

  useEffect(() => {
    const id = setInterval(() => {
      setTickerIdx((i) => (i + 1) % tickerMessages.length);
    }, 5200);
    return () => clearInterval(id);
  }, [tickerMessages.length]);

  // Close overlays only when pathname actually changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setActiveMega(null);
      setSearchOpen(false);
      closeCartDrawer();
      setMobileOpen(false);
    }
  }, [pathname, closeCartDrawer]);

  // Scroll glassmorphism state + zero-rerender scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard shortcuts: Esc closes overlays, Ctrl/Cmd+K opens search spotlight
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setSearchOpen(false);
        closeCartDrawer();
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveMega(null);
        closeCartDrawer();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeCartDrawer]);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  const openMega = (key: MegaKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMega(key);
  };

  const scheduleCloseMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveMega(null), 150);
  };

  const searchResults = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    return products
      .filter((p) =>
        normalize(
          [
            p.name,
            p.sub,
            p.cat,
            BRANDS[p.brand].name,
            p.family ?? '',
            p.texture ?? '',
            p.material ?? '',
          ].join(' ')
        ).includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/recherche?q=${encodeURIComponent(trimmed)}` : '/recherche');
  }

  const missingBrands = BRAND_ORDER.filter((b) => !totals.brands.includes(b));
  const freeShipRemain = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.base);

  return (
    <>
      {/* Tier 1 : Editorial announcement bar with animated ticker */}
      <div className="ux-topbar">
        <div className="container ux-topbar-inner">
          <span className="ux-topbar-left">
            <Sparkles size={13} color="#C9A56A" />
            <span key={tickerIdx} className="ux-ticker-msg">
              {tickerMessages[tickerIdx]}
            </span>
          </span>
          <div className="ux-topbar-links">
            <button type="button" onClick={openSizeGuide}>
              <Ruler size={12} /> Guide pointures
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => openAdviceModal()}>
              <MessageCircle size={12} /> Conseil Rak Hair
            </button>
            <span aria-hidden="true">·</span>
            <Link href="/aide">Aide &amp; SAV</Link>
            <span aria-hidden="true">·</span>
            <Link href="/admin">Back-office</Link>
          </div>
        </div>
      </div>

      {/* Tier 2 : Ultra-Premium Sticky Header */}
      <header
        className={`ux-header ${scrolled ? 'is-scrolled' : ''} ${activeMega ? 'mega-open' : ''}`}
        onMouseLeave={scheduleCloseMega}
      >
        <div className="ux-scroll-progress" aria-hidden="true">
          <span ref={progressRef} className="ux-scroll-progress-bar" />
        </div>
        <div className="container ux-header-inner">
          {/* Zone 1 : Identité */}
          <div className="ux-header-left">
            <button
              type="button"
              className="ux-burger"
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>

            <Link href="/" className="ux-logo" onClick={() => setActiveMega(null)}>
              <span className="ux-logo-mark">
                <Crown size={13} />
              </span>
              <div>
                <b>RAK GROUP</b>
                <span>De la tête aux pieds</span>
              </div>
            </Link>
          </div>

          {/* Zone 2 : Navigation ordonnée */}
          <nav className="ux-nav" aria-label="Menu principal">
            {BRAND_ORDER.map((b) => {
              const brand = BRANDS[b];
              const isCurrent = pathname.startsWith(`/marques/${b}`);
              const isOpen = activeMega === b;
              return (
                <div
                  key={b}
                  className="ux-nav-item"
                  onMouseEnter={() => openMega(b)}
                >
                  <Link
                    href={`/marques/${b}`}
                    className={`ux-nav-link ${isCurrent ? 'is-active' : ''} ${isOpen ? 'is-open' : ''}`}
                    style={{ '--brand-accent': brand.color } as React.CSSProperties}
                    aria-expanded={isOpen}
                    onFocus={() => openMega(b)}
                  >
                    <i className="ux-dot" style={{ background: brand.color }} />
                    <span>{brand.name}</span>
                    <ChevronDown size={13} className="ux-chev" />
                  </Link>
                </div>
              );
            })}

            <span className="ux-nav-sep" aria-hidden="true" />

            <div className="ux-nav-item" onMouseEnter={() => openMega('look')}>
              <Link
                href="/look"
                className={`ux-nav-pill ${pathname === '/look' ? 'is-active' : ''}`}
                aria-label="Composer mon look (−10 %)"
                aria-expanded={activeMega === 'look'}
                onFocus={() => openMega('look')}
              >
                <Sparkles size={13} />
                <span>Look</span>
                <em className="ux-promo-tag">−10 %</em>
              </Link>
            </div>

            <div className="ux-nav-item" onMouseEnter={() => openMega(null)}>
              <Link
                href="/offres"
                className={`ux-nav-link ${pathname === '/offres' ? 'is-active' : ''}`}
              >
                <span>Offres</span>
              </Link>
            </div>

            <div className="ux-nav-item" onMouseEnter={() => openMega('maison')}>
              <button
                type="button"
                className={`ux-nav-link ${activeMega === 'maison' ? 'is-open' : ''}`}
                aria-expanded={activeMega === 'maison'}
                onClick={() => setActiveMega(activeMega === 'maison' ? null : 'maison')}
              >
                <span>La Maison</span>
                <ChevronDown size={13} className="ux-chev" />
              </button>
            </div>
          </nav>

          {/* Zone 3 : Outils & Panier (ordre logique : Recherche -> Favoris -> Compte -> Panier) */}
          <div className="ux-actions">
            <button
              type="button"
              className="ux-search-trigger"
              onClick={() => {
                setActiveMega(null);
                setSearchOpen(true);
              }}
              aria-label="Rechercher un produit"
              title="Rechercher (⌘K)"
            >
              <Search size={16} />
              <span className="ux-search-label">Rechercher…</span>
              <kbd>⌘K</kbd>
            </button>

            <Link
              href="/compte?tab=favs"
              className="ux-icon-btn"
              aria-label={favs.length > 0 ? `Mes favoris (${favs.length})` : 'Mes favoris'}
              title="Mes favoris"
            >
              <Heart size={19} />
              {favs.length > 0 && (
                <span
                  key={favs.length}
                  className="ux-float-badge ux-float-badge-accent"
                  aria-hidden="true"
                >
                  {formatBadgeCount(favs.length)}
                </span>
              )}
            </Link>

            <Link
              href="/compte"
              className="ux-icon-btn"
              aria-label="Mon compte unique"
              title="Mon compte"
            >
              <User size={19} />
              <span className="ux-user-dot" title="Compte connecté" />
            </Link>

            <button
              type="button"
              className="ux-cart-btn"
              onClick={() => {
                setActiveMega(null);
                openCartDrawer();
              }}
              aria-label={`Ouvrir mon panier (${totals.count} article${totals.count > 1 ? 's' : ''})`}
              title="Mon panier"
            >
              <ShoppingBag size={19} />
              <span
                key={totals.count}
                className={`ux-float-badge ux-float-badge-cart${totals.count > 0 ? ' is-active' : ' is-empty'}`}
                aria-hidden="true"
              >
                {formatBadgeCount(totals.count)}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu Panel */}
        {activeMega && (
          <div
            className="ux-mega"
            onMouseEnter={() => openMega(activeMega)}
            onMouseLeave={scheduleCloseMega}
          >
            <div className="container ux-mega-inner">
              {(activeMega === 'essence' || activeMega === 'hair' || activeMega === 'sandale') && (
                <BrandMegaContent
                  brandId={activeMega}
                  byId={byId}
                  onClose={() => setActiveMega(null)}
                  onOpenSizeGuide={() => {
                    setActiveMega(null);
                    openSizeGuide();
                  }}
                  onOpenAdvice={() => {
                    setActiveMega(null);
                    openAdviceModal();
                  }}
                />
              )}

              {activeMega === 'look' && (
                <div className="ux-mega-look">
                  <div className="ux-mega-col">
                    <span className="eyebrow" style={{ color: 'var(--gold)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Sparkles size={12} /> Parcours guidé en 3 étapes
                    </span>
                    <h3 className="ux-mega-title">Votre allure, de la tête aux pieds</h3>
                    <p className="muted" style={{ fontSize: 14, marginBottom: 18 }}>
                      Associez une coiffure Rak Hair, un sillage Rak&apos;Essence et une paire Mo
                      Sandale : <b>−10 % automatiques</b> dans votre panier unique.
                    </p>
                    <Link
                      href="/look"
                      className="btn btn-dark"
                      onClick={() => setActiveMega(null)}
                    >
                      Créer mon look sur mesure <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="ux-mega-presets">
                    <span className="ux-mega-subhead">Looks prêts à porter</span>
                    <div className="ux-preset-grid">
                      {(Object.keys(LOOK_PRESETS) as Array<keyof typeof LOOK_PRESETS>).map((key) => {
                        const preset = LOOK_PRESETS[key];
                        const pHair = byId.get(preset.hair);
                        const pEssence = byId.get(preset.essence);
                        const pSandale = byId.get(preset.sandale);
                        return (
                          <Link
                            key={key}
                            href={`/look?preset=${key}`}
                            className="ux-preset-card"
                            onClick={() => setActiveMega(null)}
                          >
                            <div className="ux-preset-info">
                              <b>{preset.name}</b>
                              <span>
                                {pHair?.name} · {pEssence?.name}
                              </span>
                            </div>
                            <div className="ux-preset-thumbs" aria-hidden="true">
                              {[pHair, pEssence, pSandale].map(
                                (prod, idx) =>
                                  prod && (
                                    <span key={`${prod.id}-${idx}`} className="ux-preset-thumb">
                                      <ProductArt product={prod} />
                                    </span>
                                  )
                              )}
                            </div>
                            <ChevronRight size={15} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeMega === 'maison' && (
                <div className="ux-mega-maison">
                  <div>
                    <span className="ux-mega-subhead">La Maison Rak Group</span>
                    <div className="ux-maison-links">
                      <Link href="/maison" onClick={() => setActiveMega(null)}>
                        <b>Découvrir la Maison</b>
                        <span>Histoire, promesse &amp; nos 3 boutiques</span>
                      </Link>
                      <Link href="/offres" onClick={() => setActiveMega(null)}>
                        <b>Offres &amp; ventes privées</b>
                        <span>Codes privilèges, ventes flash &amp; coffrets</span>
                      </Link>
                      <Link href="/blog" onClick={() => setActiveMega(null)}>
                        <b>Le Journal &amp; conseils</b>
                        <span>Rituels beauté, guides capillaires &amp; entretien</span>
                      </Link>
                      <Link href="/aide" onClick={() => setActiveMega(null)}>
                        <b>Centre d&apos;aide &amp; FAQ</b>
                        <span>Retours, échanges pointure &amp; contact</span>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <span className="ux-mega-subhead">À découvrir</span>
                    <div className="ux-maison-links">
                      <Link href="/produits/e5" onClick={() => setActiveMega(null)}>
                        <b>Coffrets à offrir</b>
                        <span>Emballage cadeau &amp; message inclus</span>
                      </Link>
                      <Link href="/produits/e6" onClick={() => setActiveMega(null)}>
                        <b>Packs découverte</b>
                        <span>6 échantillons remboursés en bon d&apos;achat</span>
                      </Link>
                      <Link href="/produits/s5" onClick={() => setActiveMega(null)}>
                        <b>Séries limitées numérotées</b>
                        <span>Petites éditions exclusives Mo Sandale</span>
                      </Link>
                    </div>
                  </div>
                  <div className="ux-maison-card">
                    <Crown size={22} color="#C9A56A" />
                    <h4>Un compte, un panier, un paiement</h4>
                    <p>
                      Commandez dans les trois maisons en une seule transaction, avec suivi
                      centralisé et points fidélité partagés.
                    </p>
                    <Link href="/compte" className="link" onClick={() => setActiveMega(null)}>
                      Accéder à mon espace →
                    </Link>
                  </div>
                </div>
              )}

              <div className="ux-mega-foot">
                <span>
                  <Truck size={13} color="#B08D57" /> Livraison 24–72 h (offerte dès 40 000 FCFA)
                </span>
                <span>
                  <ShieldCheck size={13} color="#2F6B5E" /> Paiement unique sécurisé
                </span>
                <span>
                  <Sparkles size={13} color="#7A3E5C" /> Look complet 3 univers : −10 % automatiques
                </span>
              </div>
            </div>
          </div>
        )}
      </header>

      {activeMega && (
        <div className="ux-backdrop" onClick={() => setActiveMega(null)} aria-hidden="true" />
      )}

      {/* Predictive Search Spotlight Overlay */}
      {searchOpen && (
        <div className="ux-spotlight-backdrop" onClick={() => setSearchOpen(false)}>
          <div
            className="ux-spotlight"
            role="dialog"
            aria-modal="true"
            aria-label="Recherche globale"
            onClick={(e) => e.stopPropagation()}
          >
            <form className="ux-spotlight-form" onSubmit={submitSearch}>
              <Search size={20} color="#7A6F66" />
              <input
                ref={searchInputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un parfum, une perruque, une sandale…"
              />
              {query && (
                <button
                  type="button"
                  className="ux-clear-btn"
                  onClick={() => setQuery('')}
                  aria-label="Effacer"
                >
                  Effacer
                </button>
              )}
              <button
                type="button"
                className="ux-icon-btn"
                onClick={() => setSearchOpen(false)}
                aria-label="Fermer la recherche"
              >
                <X size={20} />
              </button>
            </form>

            <div className="ux-spotlight-body">
              {!query.trim() ? (
                <>
                  <span className="ux-mega-subhead">Recherches populaires</span>
                  <div className="ux-trending">
                    {TRENDING_QUERIES.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                      >
                        <Sparkles size={13} color="#B08D57" />
                        {tag}
                      </button>
                    ))}
                  </div>
                </>
              ) : searchResults.length > 0 ? (
                <>
                  <div className="ux-spotlight-head">
                    <span className="ux-mega-subhead">Suggestions instantanées</span>
                    <button
                      type="button"
                      className="link"
                      onClick={() => {
                        setSearchOpen(false);
                        router.push(`/recherche?q=${encodeURIComponent(query.trim())}`);
                      }}
                    >
                      Voir tous les résultats →
                    </button>
                  </div>
                  <div className="ux-spotlight-grid">
                    {searchResults.map((p) => {
                      const brand = BRANDS[p.brand];
                      const bg = p.bg ?? brand.bg;
                      return (
                        <Link
                          key={p.id}
                          href={`/produits/${p.id}`}
                          className="ux-spotlight-item"
                          onClick={() => setSearchOpen(false)}
                        >
                          <div
                            className="ux-spotlight-art"
                            style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                          >
                            <ProductArt product={p} size="76%" />
                          </div>
                          <div>
                            <small style={{ color: brand.color }}>{brand.name}</small>
                            <b>{p.name}</b>
                            <span>
                              {hasPriceRange(p) ? 'dès ' : ''}
                              {formatFcfa(priceFrom(p))}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </>
              ) : (
                <p className="muted" style={{ padding: '16px 0' }}>
                  Aucun produit trouvé pour « {query} ». Essayez « ambre », « body wave » ou « sandale ».
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Mini-Cart Drawer */}
      {cartOpen && (
        <div className="ux-drawer-backdrop" onClick={closeCartDrawer}>
          <aside
            className="ux-drawer ux-drawer-right"
            role="dialog"
            aria-modal="true"
            aria-label="Aperçu du panier"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ux-drawer-head">
              <div>
                <span className="eyebrow">Panier unique · {totals.brands.length}/3 univers</span>
                <h3>Mon panier ({totals.count})</h3>
              </div>
              <button
                type="button"
                className="ux-icon-btn"
                onClick={closeCartDrawer}
                aria-label="Fermer le panier"
              >
                <X size={20} />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="ux-drawer-meter">
                <div className="lm-row" style={{ marginBottom: 8 }}>
                  {BRAND_ORDER.map((b) => (
                    <span
                      key={b}
                      className={`lm ${totals.brands.includes(b) ? 'on' : ''}`}
                      style={{ '--c': BRANDS[b].color, fontSize: 11.5, padding: '5px 11px' } as React.CSSProperties}
                    >
                      {BRANDS[b].name}
                    </span>
                  ))}
                </div>
                <p style={{ fontSize: 12.5 }}>
                  {missingBrands.length ? (
                    <>
                      Ajoutez <b>{missingBrands.map((b) => BRANDS[b].name).join(' et ')}</b> pour{' '}
                      <b>−10 % sur tout votre look</b>.
                    </>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Sparkles size={13} color="#B08D57" /> Look complet débloqué : −10 % appliqués !
                    </span>
                  )}
                </p>
                <div style={{ marginTop: 10, fontSize: 12 }}>
                  {freeShipRemain > 0 ? (
                    `Plus que ${formatFcfa(freeShipRemain)} pour la livraison offerte`
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Truck size={13} color="#2F6B5E" /> Livraison offerte débloquée
                    </span>
                  )}
                  <div className="progress" style={{ marginBottom: 0 }}>
                    <i
                      style={{
                        width: `${Math.min(100, (totals.base / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="ux-drawer-body">
              {!cart.length ? (
                <div className="ux-drawer-empty">
                  <ShoppingBag size={32} color="#B08D57" />
                  <h4>Votre panier est vide</h4>
                  <p className="muted">
                    Parfum, coiffure et sandales : composez votre allure en une seule commande.
                  </p>
                  <Link
                    href="/look"
                    className="btn btn-dark"
                    onClick={closeCartDrawer}
                  >
                    Composer mon look
                  </Link>
                </div>
              ) : (
                cart.map((item) => {
                  const p = byId.get(item.id);
                  if (!p) return null;
                  const brand = BRANDS[p.brand];
                  const bg = p.bg ?? brand.bg;
                  return (
                    <div key={item.key} className="ux-drawer-item">
                      <Link
                        href={`/produits/${p.id}`}
                        className="ux-drawer-thumb"
                        style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                        onClick={closeCartDrawer}
                      >
                        <ProductArt product={p} size="76%" />
                      </Link>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <small style={{ color: brand.color, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                          {brand.name}
                        </small>
                        <b style={{ display: 'block', fontSize: 15, fontWeight: 500 }}>{p.name}</b>
                        <span className="muted" style={{ fontSize: 12.5 }}>
                          {item.label}
                        </span>
                        <div className="ux-drawer-item-foot">
                          <div className="ux-mini-qty">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              aria-label="Diminuer"
                            >
                              <Minus size={12} />
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              aria-label="Augmenter"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <b>{formatFcfa(item.price * item.qty)}</b>
                          <button
                            type="button"
                            className="muted"
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Retirer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="ux-drawer-foot">
                <div className="sum-row">
                  <span>Sous-total</span>
                  <span>{formatFcfa(totals.sub)}</span>
                </div>
                {totals.look > 0 && (
                  <div className="sum-row disc">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Sparkles size={12} /> Remise look complet (−10 %)
                    </span>
                    <span>−{formatFcfa(totals.look)}</span>
                  </div>
                )}
                <div className="sum-row sum-total" style={{ marginTop: 6, paddingTop: 10 }}>
                  <span>Total estimé</span>
                  <span>{formatFcfa(totals.total)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
                  <Link
                    href="/panier"
                    className="btn btn-outline"
                    onClick={closeCartDrawer}
                  >
                    Voir le panier
                  </Link>
                  <Link
                    href="/commande"
                    className="btn btn-dark"
                    onClick={closeCartDrawer}
                  >
                    Payer
                  </Link>
                </div>
                <div className="secure" style={{ marginTop: 10 }}>
                  <ShieldCheck size={14} /> Paiement unique sécurisé
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Mobile Luxury Drawer */}
      {mobileOpen && (
        <div className="ux-drawer-backdrop" onClick={() => setMobileOpen(false)}>
          <aside
            className="ux-drawer ux-drawer-left"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation mobile"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ux-drawer-head">
              <div className="ux-logo">
                <div>
                  <b>RAK GROUP</b>
                  <span>De la tête aux pieds</span>
                </div>
              </div>
              <button
                type="button"
                className="ux-icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ux-drawer-body">
              <button
                type="button"
                className="ux-mobile-search"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
              >
                <Search size={16} />
                <span>Rechercher un parfum, perruque, sandale…</span>
              </button>

              <Link
                href="/look"
                className="ux-mobile-look"
                onClick={() => setMobileOpen(false)}
              >
                <div>
                  <span>EXPÉRIENCE SIGNATURE</span>
                  <b>Composer mon look (−10 %)</b>
                </div>
                <ArrowRight size={18} />
              </Link>

              {cart.length > 0 && (
                <div className="ux-mobile-look-progress">
                  <div className="ux-mobile-look-top">
                    <span>Avancement look complet</span>
                    <b>{totals.brands.length} / 3 univers</b>
                  </div>
                  <div className="progress" style={{ margin: '6px 0 0' }}>
                    <i style={{ width: `${(totals.brands.length / 3) * 100}%` }} />
                  </div>
                </div>
              )}

              {BRAND_ORDER.map((b) => {
                const brand = BRANDS[b];
                const open = mobileBrand === b;
                return (
                  <div key={b} className="ux-mobile-brand">
                    <button
                      type="button"
                      className="ux-mobile-brand-btn"
                      onClick={() => setMobileBrand(open ? null : b)}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img
                          src={`/images/brands/${b}.png`}
                          alt=""
                          className="ux-mobile-brand-thumb"
                        />
                        <span style={{ textAlign: 'left' }}>
                          <b style={{ display: 'block', lineHeight: 1.15 }}>{brand.name}</b>
                          <small className="muted" style={{ fontSize: 11.5 }}>
                            {brand.verb}
                          </small>
                        </span>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span className="ux-mobile-count">{brandCounts[b]}</span>
                        <ChevronDown
                          size={16}
                          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: '0.2s' }}
                        />
                      </span>
                    </button>
                    {open && (
                      <div className="ux-mobile-cats">
                        <Link href={`/marques/${b}`} onClick={() => setMobileOpen(false)}>
                          Tout l&apos;univers {brand.name} →
                        </Link>
                        {brand.cats.map((cat) => (
                          <Link
                            key={cat}
                            href={`/marques/${b}?cat=${encodeURIComponent(cat)}`}
                            onClick={() => setMobileOpen(false)}
                          >
                            {cat}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="ux-mobile-quick-grid">
                <Link href="/offres" onClick={() => setMobileOpen(false)}>
                  <Gift size={15} color="#7A3E5C" />
                  <span>Offres privées</span>
                </Link>
                <Link href="/blog" onClick={() => setMobileOpen(false)}>
                  <Sparkles size={15} color="#8A5A2B" />
                  <span>Le Journal</span>
                </Link>
                <Link href="/maison" onClick={() => setMobileOpen(false)}>
                  <Crown size={15} color="#B08D57" />
                  <span>La Maison</span>
                </Link>
                <Link href="/aide" onClick={() => setMobileOpen(false)}>
                  <MessageCircle size={15} color="#2F6B5E" />
                  <span>Aide &amp; SAV</span>
                </Link>
              </div>

              <div className="ux-mobile-utils">
                <Link href="/compte" onClick={() => setMobileOpen(false)}>
                  <User size={16} /> Mon compte &amp; commandes
                </Link>
                <Link href="/compte?tab=favs" onClick={() => setMobileOpen(false)}>
                  <Heart size={16} /> Mes favoris ({favs.length})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openSizeGuide();
                  }}
                >
                  <Ruler size={16} /> Guide des pointures
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAdviceModal();
                  }}
                >
                  <MessageCircle size={16} /> Conseil Rak Hair gratuit
                </button>
                <Link href="/admin" onClick={() => setMobileOpen(false)}>
                  <Crown size={16} /> Back-office administration
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function BrandMegaContent({
  brandId,
  byId,
  onClose,
  onOpenSizeGuide,
  onOpenAdvice,
}: {
  brandId: BrandId;
  byId: Map<string, Product>;
  onClose: () => void;
  onOpenSizeGuide: () => void;
  onOpenAdvice: () => void;
}) {
  const brand = BRANDS[brandId];
  const featured = FEATURED_BY_BRAND[brandId]
    .map((id) => byId.get(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="ux-mega-brand">
      <div className="ux-mega-col">
        <span className="ux-brand-chip" style={{ background: brand.soft, color: brand.color }}>
          {brand.zone} · {brand.verb}
        </span>
        <h3 className="ux-mega-title">{brand.name}</h3>
        <p className="muted" style={{ fontSize: 13.5, marginBottom: 16 }}>
          {brand.tagline}
        </p>
        <div className="ux-mega-catlist">
          {brand.cats.map((cat) => (
            <Link
              key={cat}
              href={`/marques/${brandId}?cat=${encodeURIComponent(cat)}`}
              onClick={onClose}
            >
              <span>{cat}</span>
              <ChevronRight size={14} />
            </Link>
          ))}
        </div>
        <Link
          href={`/marques/${brandId}`}
          className="link"
          style={{ display: 'inline-block', marginTop: 14, color: brand.color, fontWeight: 500 }}
          onClick={onClose}
        >
          Explorer tout {brand.name} →
        </Link>
      </div>

      <div className="ux-mega-col">
        <span className="ux-mega-subhead">Savoir-faire &amp; services</span>
        <div className="ux-mega-services">
          {brandId === 'essence' && (
            <>
              <Link href="/produits/e6" onClick={onClose}>
                <Sparkles size={16} color={brand.color} />
                <div>
                  <b>Packs découverte</b>
                  <span>6 échantillons remboursés en bon d&apos;achat</span>
                </div>
              </Link>
              <Link href="/produits/e5" onClick={onClose}>
                <Gift size={16} color={brand.color} />
                <div>
                  <b>Coffrets à offrir</b>
                  <span>Écrin et message personnalisé inclus</span>
                </div>
              </Link>
            </>
          )}
          {brandId === 'hair' && (
            <>
              <button type="button" onClick={onOpenAdvice}>
                <MessageCircle size={16} color={brand.color} />
                <div>
                  <b>Conseil personnalisé gratuit</b>
                  <span>WhatsApp, visio ou e-mail sous 24 h</span>
                </div>
              </button>
              <Link href="/produits/h6" onClick={onClose}>
                <Sparkles size={16} color={brand.color} />
                <div>
                  <b>Guide longueur × densité</b>
                  <span>150 %, 180 %, 250 % — clarté sur chaque fiche</span>
                </div>
              </Link>
            </>
          )}
          {brandId === 'sandale' && (
            <>
              <button type="button" onClick={onOpenSizeGuide}>
                <Ruler size={16} color={brand.color} />
                <div>
                  <b>Calculateur de pointure (cm)</b>
                  <span>Équivalences EU / UK / US instantanées</span>
                </div>
              </button>
              <Link href="/produits/s5" onClick={onClose}>
                <Crown size={16} color={brand.color} />
                <div>
                  <b>Séries limitées numérotées</b>
                  <span>Éditions exclusives en petites quantités</span>
                </div>
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="ux-mega-col">
        <span className="ux-mega-subhead">Pièces signatures</span>
        <div className="ux-mega-featured">
          {featured.map((p) => {
            const bg = p.bg ?? brand.bg;
            return (
              <Link
                key={p.id}
                href={`/produits/${p.id}`}
                className="ux-mega-card"
                onClick={onClose}
              >
                <div
                  className="ux-mega-card-art"
                  style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                >
                  <ProductArt product={p} size="76%" />
                </div>
                <div className="ux-mega-card-info">
                  <b>{p.name}</b>
                  <small className="muted">{p.sub}</small>
                  <span>
                    {hasPriceRange(p) ? 'dès ' : ''}
                    {formatFcfa(priceFrom(p))}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
