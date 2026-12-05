import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CreditCard,
  Crown,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { HomeInteractiveShowcase } from '@/components/HomeInteractiveShowcase';
import { ProductArt } from '@/components/ProductArt';
import { RatingStars } from '@/components/RatingStars';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { formatFcfa, priceFrom } from '@/lib/pricing';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const db = readDb();
  const byId = new Map(db.products.map((p) => [p.id, p]));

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
      <section className="hero hero-halo">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <Crown size={13} color="#B08D57" />
              <span>Une seule maison · Trois univers</span>
            </div>
            <h1>
              L&apos;allure
              <br />
              de la tête
              <br />
              <em>aux pieds.</em>
            </h1>
            <p className="lead">
              Rak Group réunit trois marques qui accompagnent chaque femme dans son quotidien comme
              dans ses grandes occasions : se parfumer, se coiffer, se chausser.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-dark" href="/look">
                Composer mon look <ArrowRight size={17} />
              </Link>
              <a className="btn btn-outline" href="#universes">
                Découvrir les univers
              </a>
            </div>
            <div className="hero-facts">
              <div>
                <b>1</b>
                <span>Compte unique</span>
              </div>
              <div>
                <b>1</b>
                <span>Seul panier</span>
              </div>
              <div>
                <b>1</b>
                <span>Seul paiement</span>
              </div>
            </div>
          </div>

          <div className="stack">
            {stackItems.map(({ brand, product }) => {
              const bg = product.bg ?? brand.bg;
              return (
                <Link
                  key={brand.id}
                  href={`/marques/${brand.id}`}
                  className="stack-item"
                  style={{ '--stack-accent': brand.color } as React.CSSProperties}
                >
                  <div
                    className="stack-art"
                    style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                  >
                    <ProductArt product={product} />
                  </div>
                  <div>
                    <span className="zone" style={{ color: brand.color }}>
                      {brand.zone} · {brand.verb}
                    </span>
                    <h3>{brand.name}</h3>
                    <p>{brand.tagline}</p>
                    <span className="stack-price">Dès {formatFcfa(priceFrom(product))}</span>
                  </div>
                  <span className="arrow-circle">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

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
              <b style={{ color: '#fff' }}>−10 % automatiquement</b>.
            </p>
            <Link className="btn btn-gold" href="/look">
              Je compose mon look <ArrowRight size={17} />
            </Link>
            <div className="look-presets-bar">
              <Link href="/look?preset=mariage">Look Mariage</Link>
              <Link href="/look?preset=soiree">Look Soirée</Link>
              <Link href="/look?preset=quotidien">Quotidien</Link>
              <Link href="/look?preset=vacances">Vacances</Link>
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
    </div>
  );
}
