import Link from 'next/link';
import { ArrowRight, CreditCard, MessageCircle, ShoppingBag, UserCheck } from 'lucide-react';
import { ProductArt } from '@/components/ProductArt';
import { ProductCard } from '@/components/ProductCard';
import { BRANDS, BRAND_ORDER } from '@/data/seed';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const db = readDb();
  const byId = new Map(db.products.map((p) => [p.id, p]));
  const best = ['h1', 'e1', 's1', 'e5', 'h3', 's5', 'e6', 's4']
    .map((id) => byId.get(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const stackItems = [
    { brand: BRANDS.hair, product: byId.get('h1')! },
    { brand: BRANDS.essence, product: byId.get('e1')! },
    { brand: BRANDS.sandale, product: byId.get('s1')! },
  ];

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Une seule maison · Trois univers</div>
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
                <Link key={brand.id} href={`/marques/${brand.id}`} className="stack-item">
                  <div
                    className="stack-art"
                    style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                  >
                    <ProductArt product={product} size="88%" />
                  </div>
                  <div>
                    <span className="zone" style={{ color: brand.color }}>
                      {brand.zone} · {brand.verb}
                    </span>
                    <h3>{brand.name}</h3>
                    <p>{brand.tagline}</p>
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
            <p>Carte, PayPal, Mobile Money ou 3× sans frais. Une transaction.</p>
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
              const featured = byId.get(b === 'essence' ? 'e5' : b === 'hair' ? 'h1' : 's5')!;
              return (
                <Link
                  key={b}
                  href={`/marques/${b}`}
                  className="ucard"
                  style={{ background: `linear-gradient(165deg, ${brand.color}, ${brand.dark})` }}
                >
                  <div className="uart">
                    <ProductArt product={featured} size="220px" />
                  </div>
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
            <div className="eyebrow">✦ Composer mon look</div>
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
                  <ProductArt product={p} size="80%" />
                  <span>{z}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Les favoris de nos clientes</div>
              <h2>
                Best-sellers <em>de la maison</em>
              </h2>
            </div>
            <Link className="link" href="/recherche">
              Voir tout le catalogue
            </Link>
          </div>
          <div className="grid four">
            {best.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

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
                  <ProductArt product={p} size="78%" />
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
            <span className="muted">
              <span className="stars">★★★★★</span> 4,8/5 · 2 140 avis
            </span>
          </div>
          <div className="testis">
            <div className="testi">
              <span className="stars">★★★★★</span>
              <q>
                Perruque, parfum et sandales pour mon mariage, tout en une commande et livré à temps.
                Un vrai soulagement.
              </q>
              <div className="who">
                <b>Mireille K.</b> · Look Mariage
              </div>
            </div>
            <div className="testi">
              <span className="stars">★★★★★</span>
              <q>
                Les fiches sont très claires : longueur, densité, texture… J’ai reçu exactement ce
                que j’imaginais.
              </q>
              <div className="who">
                <b>Grâce A.</b> · Rak Hair
              </div>
            </div>
            <div className="testi">
              <span className="stars">★★★★★</span>
              <q>
                Le pack découverte puis le coffret pour ma mère : emballage magnifique, message
                personnalisé inclus.
              </q>
              <div className="who">
                <b>Nadia L.</b> · Rak&apos;Essence
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
