import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Check,
  CreditCard,
  Flame,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { HeroBgCarousel } from '@/components/HeroBgCarousel';
import { HomeInteractiveShowcase } from '@/components/HomeInteractiveShowcase';
import { ProductArt } from '@/components/ProductArt';
import { RatingStars } from '@/components/RatingStars';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const db = readDb();
  const byId = new Map(db.products.map((p) => [p.id, p]));
  const lookPct = Math.round(db.storeSettings.lookDiscountRate * 100);
  const activeLooks = db.looks.filter((l) => l.active);
  const activeFlash = db.flashSales.find((f) => f.active);
  const publishedPosts = db.blogPosts.filter((p) => p.status === 'Publié').slice(0, 3);
  const publicPromos = db.promotions
    .filter((p) => p.active && !p.code.startsWith('AVOIR-') && !p.code.startsWith('SAV-'))
    .slice(0, 3);

  const stackItems = [
    { brand: BRANDS.hair, product: byId.get('h1')! },
    { brand: BRANDS.essence, product: byId.get('e1')! },
    { brand: BRANDS.sandale, product: byId.get('s1')! },
  ];

  const marqueeItems = [
    "Rak'Essence · Signature olfactive",
    'Rak Hair · Longueur & densité certifiées',
    'Mo Sandale · Séries limitées numérotées',
    '−10 % sur votre look complet',
    'Livraison offerte dès 40 000 FCFA',
    'Un compte · Un panier · Un paiement',
  ];

  return (
    <div>
      <HeroBgCarousel stackItems={stackItems} banners={db.brandBanners} />

      <div className="ux-marquee" aria-hidden="true">
        <div className="ux-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span key={idx} className="ux-marquee-item">
              <Sparkles size={11} color="#B08D57" />
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>

      <section className="container">
        <div className="promises">
          <div className="promise">
            <div className="ic">
              <UserCheck size={22} />
            </div>
            <h4>Un compte unique</h4>
            <p>Vos commandes, favoris et profil beauté pour les trois marques.</p>
          </div>
          <div className="promise">
            <div className="ic">
              <ShoppingBag size={22} />
            </div>
            <h4>Un seul panier</h4>
            <p>Parfum, perruque et sandales réunis dans la même commande.</p>
          </div>
          <div className="promise">
            <div className="ic">
              <CreditCard size={22} />
            </div>
            <h4>Un seul paiement</h4>
            <p>Mobile Money, Carte, PayPal ou 3× sans frais. Une transaction.</p>
          </div>
          <div className="promise">
            <div className="ic">
              <MessageCircle size={22} />
            </div>
            <h4>Un service attentif</h4>
            <p>Conseils personnalisés, suivi et après-vente simplifié.</p>
          </div>
        </div>
      </section>

      <section className="section" id="universes">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Nos marques</div>
              <h2>
                Trois univers, <em>une même exigence</em>
              </h2>
            </div>
            <p className="muted" style={{ maxWidth: 420 }}>
              Chaque marque a son univers et son savoir-faire. Toutes partagent des produits choisis
              avec soin et des informations claires.
            </p>
          </div>
          <div className="universe-cards">
            {BRAND_ORDER.map((b) => {
              const brand = BRANDS[b];
              return (
                <Link
                  key={b}
                  href={`/marques/${b}`}
                  className="ucard"
                  style={{ background: brand.dark }}
                >
                  <img
                    src={`/images/brands/${b}.png`}
                    alt={brand.name}
                    className="ucard-img"
                  />
                  <div className="ucard-scrim" />
                  <span className="zone">{brand.verb}</span>
                  <h3>{brand.name}</h3>
                  <p>{brand.desc.split('.')[0]}.</p>
                  <span className="go">
                    Entrer dans l&apos;univers <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="look-banner">
          <div>
            <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={12} /> Composer mon look
            </div>
            <h2>
              Votre look complet, <em>en une commande.</em>
            </h2>
            <p>
              Choisissez votre coiffure, votre parfum et vos chaussures. Dès qu&apos;un article de
              chaque marque est dans votre panier, profitez de{' '}
              <b style={{ color: '#fff' }}>−{lookPct} % automatiquement</b>.
            </p>
            <Link className="btn btn-gold" href="/look">
              Je compose mon look <ArrowRight size={17} />
            </Link>
            <div className="look-presets-bar">
              {activeLooks.map((look) => (
                <Link key={look.id} href={`/look?preset=${look.slug}`}>
                  Look {look.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="look-visual">
            {[
              { p: byId.get('h1')!, z: 'La tête' },
              { p: byId.get('e2')!, z: 'Le sillage' },
              { p: byId.get('s5')!, z: 'Les pieds' },
            ].map(({ p, z }) => {
              const bg = p.bg ?? BRANDS[p.brand].bg;
              return (
                <div
                  key={p.id}
                  className="lv"
                  style={{ background: `linear-gradient(180deg, ${bg[0]}, ${bg[1]})` }}
                >
                  <ProductArt product={p} />
                  <span className="lv-caption">{z}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <HomeInteractiveShowcase products={db.products} />

      {(activeFlash || publicPromos.length > 0) && (
        <section className="container" style={{ marginBottom: 48 }}>
          <div className="home-offers-panel">
            <div>
              <span className="eyebrow" style={{ color: 'var(--gold2)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Flame size={13} /> Privilèges &amp; Ventes Flash
              </span>
              <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', margin: '8px 0 8px' }}>
                {activeFlash ? activeFlash.name : 'Offres & codes de la Maison'}
              </h2>
              <p style={{ opacity: 0.82, fontSize: 14, maxWidth: 480 }}>
                Profitez de nos codes privilèges cumulables ou dédiés à chaque univers ainsi que des
                séries limitées Mo Sandale.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
                {publicPromos.map((pr) => (
                  <span key={pr.id} className="home-promo-pill">
                    <b>{pr.code}</b> · {pr.name}
                  </span>
                ))}
              </div>
            </div>
            <Link href="/offres" className="btn btn-gold">
              Voir toutes les offres <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      )}

      <section className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Pour chaque moment</div>
            <h2>
              Offrir, essayer, <em>se distinguer</em>
            </h2>
          </div>
        </div>
        <div className="tiles">
          {[
            { id: 'e5', title: 'Coffrets à offrir', sub: "Rak'Essence" },
            { id: 'e6', title: 'Packs découverte', sub: 'Essayez 6 signatures' },
            { id: 's5', title: 'Séries limitées', sub: 'Mo Sandale · numérotées' },
            { id: 'h5', title: 'Soins capillaires', sub: 'Rak Hair · au quotidien' },
          ].map((tile) => {
            const p = byId.get(tile.id)!;
            const bg = p.bg ?? BRANDS[p.brand].bg;
            return (
              <Link key={tile.id} href={`/produits/${tile.id}`} className="tile">
                <div
                  className="ta"
                  style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                >
                  <ProductArt product={p} />
                </div>
                <div>
                  <b>{tile.title}</b>
                  <small>{tile.sub}</small>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Avis vérifiés</div>
              <h2>
                Elles ont composé <em>leur allure</em>
              </h2>
            </div>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <RatingStars rating={5} /> 4,8/5 · 2 140 avis
            </span>
          </div>
          <div className="testis">
            <div className="testi">
              <div className="testi-head">
                <span className="testi-avatar">MK</span>
                <div>
                  <RatingStars rating={5} />
                  <div style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }} className="muted">
                    <Check size={12} color="#2F6B5E" /> Achat vérifié · Look Mariage
                  </div>
                </div>
              </div>
              <q>
                Perruque, parfum et sandales pour mon mariage, tout en une commande et livré à temps.
                Un vrai soulagement.
              </q>
              <div className="who">
                <b>Mireille K.</b> · Abidjan
              </div>
            </div>
            <div className="testi">
              <div className="testi-head">
                <span className="testi-avatar">GA</span>
                <div>
                  <RatingStars rating={5} />
                  <div style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }} className="muted">
                    <Check size={12} color="#2F6B5E" /> Achat vérifié · Rak Hair
                  </div>
                </div>
              </div>
              <q>
                Les fiches sont très claires : longueur, densité, texture… J’ai reçu exactement ce
                que j’imaginais.
              </q>
              <div className="who">
                <b>Grâce A.</b> · Dakar
              </div>
            </div>
            <div className="testi">
              <div className="testi-head">
                <span className="testi-avatar">NL</span>
                <div>
                  <RatingStars rating={5} />
                  <div style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }} className="muted">
                    <Check size={12} color="#2F6B5E" /> Achat vérifié · Rak&apos;Essence
                  </div>
                </div>
              </div>
              <q>
                Le pack découverte puis le coffret pour ma mère : emballage magnifique, message
                personnalisé inclus.
              </q>
              <div className="who">
                <b>Nadia L.</b> · Paris
              </div>
            </div>
          </div>
        </div>
      </section>

      {publishedPosts.length > 0 && (
        <section className="container" style={{ paddingBottom: 60 }}>
          <div className="section-head">
            <div>
              <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <BookOpen size={12} /> Le Journal Rak Group
              </div>
              <h2>
                Conseils, rituels &amp; <em>savoir-faire</em>
              </h2>
            </div>
            <Link href="/blog" className="link">
              Lire tout le journal →
            </Link>
          </div>
          <div className="blog-grid">
            {publishedPosts.map((post) => {
              const b = post.brand === 'all' ? null : BRANDS[post.brand];
              return (
                <Link key={post.id} href="/blog" className="blog-card">
                  <div className="blog-card-top">
                    <span
                      className="pill"
                      style={b ? { background: b.soft, color: b.color } : undefined}
                    >
                      {b ? b.name : 'Maison Rak'} · {post.category}
                    </span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="muted">{post.excerpt}</p>
                  <div className="blog-card-foot">
                    <small className="muted">{post.author}</small>
                    <span className="link">Lire →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
