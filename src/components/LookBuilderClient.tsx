'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Ruler, ShoppingBag, Sparkles } from 'lucide-react';
import { ProductArt } from '@/components/ProductArt';
import { useMarketplace } from '@/components/MarketplaceContext';
import { BRANDS, LOOK_PRESETS } from '@/data/seed';
import {
  defaultSelection,
  formatEuro,
  hasPriceRange,
  priceFrom,
  unitPrice,
  variantLabel,
} from '@/lib/pricing';
import type { BrandId, Product } from '@/lib/types';

export function LookBuilderClient({ products }: { products: Product[] }) {
  const router = useRouter();
  const { addToCart, notify, openSizeGuide } = useMarketplace();
  const [selected, setSelected] = useState<Record<BrandId, string | null>>({
    hair: null,
    essence: null,
    sandale: null,
  });
  const [size, setSize] = useState(38);

  const byId = new Map(products.map((p) => [p.id, p]));
  const steps: Array<{ b: BrandId; title: string }> = [
    { b: 'hair', title: 'Votre coiffure' },
    { b: 'essence', title: 'Votre parfum' },
    { b: 'sandale', title: 'Vos chaussures' },
  ];

  const pickedProducts = steps.map((s) => (selected[s.b] ? byId.get(selected[s.b]!) : null)).filter((p): p is Product => Boolean(p));

  const subTotal = pickedProducts.reduce((sum, p) => {
    const sel = defaultSelection(p, size);
    return sum + unitPrice(p, sel);
  }, 0);
  const discount = pickedProducts.length === 3 ? Math.round(subTotal * 10) / 100 : 0;

  function applyPreset(key: keyof typeof LOOK_PRESETS) {
    const preset = LOOK_PRESETS[key];
    setSelected({
      hair: preset.hair,
      essence: preset.essence,
      sandale: preset.sandale,
    });
    const shoe = byId.get(preset.sandale);
    if (shoe?.out?.includes(size)) {
      const avail = shoe.sizes?.find((z) => !shoe.out?.includes(z));
      if (avail) setSize(avail);
    }
    notify(`Look ${preset.name} sélectionné ✦`);
  }

  function handleAddLook() {
    if (!pickedProducts.length) return;
    for (const p of pickedProducts) {
      const sel = defaultSelection(p, size);
      const label = variantLabel(p, sel);
      addToCart(
        {
          key: `${p.id}|${label}`,
          id: p.id,
          label,
          price: unitPrice(p, sel),
          qty: 1,
        },
        true
      );
    }
    notify(
      pickedProducts.length === 3
        ? '✦ Look complet ajouté : −10 % appliqués'
        : 'Look ajouté au panier'
    );
    router.push('/panier');
  }

  const chosenShoe = selected.sandale ? byId.get(selected.sandale) : null;

  return (
    <div className="container">
      <div className="page-title">
        <div className="eyebrow">✦ De la tête aux pieds</div>
        <h1>Composer mon look</h1>
        <p className="muted" style={{ marginTop: 8 }}>
          Choisissez une pièce dans chaque univers. Votre look complet bénéficie de −10 % et part en
          une seule commande.
        </p>
      </div>

      <div className="presets">
        <span className="muted" style={{ alignSelf: 'center', fontSize: 13, marginRight: 4 }}>
          Looks prêts à porter :
        </span>
        {(Object.keys(LOOK_PRESETS) as Array<keyof typeof LOOK_PRESETS>).map((key) => (
          <button key={key} type="button" className="preset" onClick={() => applyPreset(key)}>
            <Sparkles size={15} color="#B08D57" />
            {LOOK_PRESETS[key].name}
          </button>
        ))}
      </div>

      <div className="look-layout">
        <div>
          {steps.map((st, idx) => {
            const brand = BRANDS[st.b];
            const list = products.filter((p) => p.brand === st.b);
            return (
              <div key={st.b} className="look-step">
                <div className="look-step-head">
                  <span className="num" style={{ background: brand.color }}>
                    {idx + 1}
                  </span>
                  <h3>{st.title}</h3>
                  <span className="zone" style={{ color: brand.color }}>
                    {brand.zone} · {brand.name}
                  </span>
                </div>

                <div className="look-options">
                  {list.map((p) => {
                    const bg = p.bg ?? brand.bg;
                    const active = selected[st.b] === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        className={`look-opt ${active ? 'active' : ''}`}
                        onClick={() =>
                          setSelected((prev) => ({
                            ...prev,
                            [st.b]: prev[st.b] === p.id ? null : p.id,
                          }))
                        }
                      >
                        <div
                          className="a"
                          style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}
                        >
                          <ProductArt product={p} size="62%" />
                        </div>
                        <div className="b">
                          <b>{p.name}</b>
                          {hasPriceRange(p) ? 'dès ' : ''}
                          {formatEuro(priceFrom(p))}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {st.b === 'sandale' && chosenShoe?.sizes && (
                  <>
                    <div className="opt-label">
                      <span>
                        Votre pointure : <b>{size}</b>
                      </span>
                      <button type="button" className="link" onClick={openSizeGuide}>
                        <Ruler size={15} /> Guide des pointures
                      </button>
                    </div>
                    <div className="opts">
                      {chosenShoe.sizes.map((z) => {
                        const out = chosenShoe.out?.includes(z);
                        return (
                          <button
                            key={z}
                            type="button"
                            disabled={out}
                            className={`opt ${size === z ? 'active' : ''} ${out ? 'disabled' : ''}`}
                            onClick={() => setSize(z)}
                          >
                            {z}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <aside className="summary">
          <h3>Votre look</h3>
          {steps.map((st) => {
            const brand = BRANDS[st.b];
            const p = selected[st.b] ? byId.get(selected[st.b]!) : null;
            const bg = p ? p.bg ?? brand.bg : null;
            const sel = p ? defaultSelection(p, size) : null;
            return (
              <div key={st.b} className="slot">
                <div
                  className="sa"
                  style={
                    bg
                      ? { background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})`, border: 'none' }
                      : undefined
                  }
                >
                  {p && <ProductArt product={p} size="76%" />}
                </div>
                <div>
                  <span className="zone" style={{ color: brand.color }}>
                    {brand.zone}
                  </span>
                  {p && sel ? (
                    <>
                      <b style={{ display: 'block', fontSize: 14 }}>{p.name}</b>
                      <small className="muted">{variantLabel(p, sel)}</small>
                    </>
                  ) : (
                    <>
                      <b className="muted" style={{ display: 'block', fontSize: 14 }}>
                        À choisir
                      </b>
                      <small className="muted">{brand.name}</small>
                    </>
                  )}
                </div>
                <span>{p && sel ? formatEuro(unitPrice(p, sel)) : '—'}</span>
              </div>
            );
          })}

          <div style={{ marginTop: 14 }}>
            <div className="sum-row">
              <span>Sous-total</span>
              <span>{formatEuro(subTotal)}</span>
            </div>
            <div className="sum-row disc">
              <span>✦ Remise look complet</span>
              <span>
                {discount
                  ? `−${formatEuro(discount)}`
                  : `${3 - pickedProducts.length} pièce${3 - pickedProducts.length > 1 ? 's' : ''} manquante${3 - pickedProducts.length > 1 ? 's' : ''}`}
              </span>
            </div>
            <div className="sum-row sum-total">
              <span>Total du look</span>
              <span>{formatEuro(subTotal - discount)}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-dark btn-block"
            style={{ marginTop: 16 }}
            disabled={pickedProducts.length === 0}
            onClick={handleAddLook}
          >
            <ShoppingBag size={17} /> Ajouter le look au panier
          </button>
          <p className="hint" style={{ textAlign: 'center' }}>
            Vous pourrez ajuster les quantités dans le panier.
          </p>
        </aside>
      </div>
    </div>
  );
}
