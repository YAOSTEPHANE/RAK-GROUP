import type { Product } from '@/lib/types';

export function ProductArt({
  product,
  transform,
  size = '74%',
}: {
  product: Pick<Product, 'shape' | 'c'>;
  transform?: string;
  size?: string;
}) {
  const c = product.c;
  const d = '#1B1613';
  const g = '#C9A56A';
  const sole =
    'M0-80C24-80 32-50 30-10 28 30 24 58 20 70 16 82-16 82-20 70-24 58-28 30-30-10-32-50-24-80 0-80Z';

  const renderLabel = (y: number) => (
    <>
      <rect x="70" y={y} width="60" height="22" rx="2" fill="#fff" opacity=".92" />
      <text
        x="100"
        y={y + 15}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="11"
        letterSpacing="2.5"
        fill={d}
      >
        RAK
      </text>
    </>
  );

  const renderShoe = (tx: number, rot: number, mir: boolean, straps: React.ReactNode) => (
    <g transform={`translate(${tx} 102) rotate(${rot}) scale(${mir ? -0.82 : 0.82} .82)`}>
      <path d={sole} fill="#7A5236" />
      <path d={sole} transform="scale(.87)" fill="#EBD8C2" />
      {straps}
    </g>
  );

  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ width: size, height: size, transform, transition: '0.5s' }}
    >
      {product.shape === 'bottle' && (
        <>
          <ellipse cx="100" cy="178" rx="52" ry="6" fill="#000" opacity=".08" />
          <rect x="88" y="30" width="24" height="22" rx="3" fill={d} />
          <rect x="93" y="52" width="14" height="10" fill={g} />
          <rect
            x="56"
            y="62"
            width="88"
            height="112"
            rx="18"
            fill="#fff"
            fillOpacity=".5"
            stroke="#fff"
            strokeWidth="2"
          />
          <rect x="62" y="112" width="76" height="56" rx="12" fill={c} opacity=".78" />
          {renderLabel(82)}
        </>
      )}
      {product.shape === 'mist' && (
        <>
          <ellipse cx="100" cy="180" rx="40" ry="5" fill="#000" opacity=".08" />
          <rect x="91" y="22" width="18" height="10" rx="2" fill={d} />
          <rect x="84" y="32" width="32" height="20" rx="5" fill="#fff" opacity=".9" />
          <rect x="70" y="52" width="60" height="124" rx="14" fill={c} opacity=".88" />
          <rect x="74" y="58" width="9" height="110" rx="4.5" fill="#fff" opacity=".28" />
          {renderLabel(98)}
        </>
      )}
      {product.shape === 'oil' && (
        <>
          <ellipse cx="100" cy="180" rx="44" ry="5" fill="#000" opacity=".08" />
          <rect x="93" y="18" width="14" height="30" rx="7" fill={d} />
          <rect x="85" y="46" width="30" height="18" rx="3" fill={g} />
          <rect x="64" y="64" width="72" height="112" rx="16" fill={c} opacity=".88" />
          <rect x="70" y="70" width="10" height="96" rx="5" fill="#fff" opacity=".3" />
          {renderLabel(106)}
        </>
      )}
      {product.shape === 'box' && (
        <>
          <ellipse cx="100" cy="178" rx="66" ry="6" fill="#000" opacity=".08" />
          <path d="M100 64c-14-26-44-22-30 0zM100 64c14-26 44-22 30 0z" fill={g} />
          <rect x="40" y="84" width="120" height="90" rx="4" fill={c} />
          <rect x="34" y="64" width="132" height="26" rx="3" fill={c} />
          <rect x="34" y="64" width="132" height="26" rx="3" fill="#000" opacity=".15" />
          <rect x="94" y="64" width="12" height="110" fill={g} />
          <text
            x="67"
            y="136"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="11"
            letterSpacing="2"
            fill="#fff"
          >
            RAK
          </text>
        </>
      )}
      {product.shape === 'minis' && (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 37 + i * 22;
            return (
              <g key={i}>
                <rect x={x + 3} y="58" width="10" height="12" rx="2" fill={d} />
                <rect
                  x={x}
                  y="70"
                  width="16"
                  height="84"
                  rx="6"
                  fill={c}
                  opacity={Number((0.45 + i * 0.1).toFixed(2))}
                />
              </g>
            );
          })}
          <rect x="28" y="136" width="144" height="40" rx="6" fill="#fff" opacity=".95" />
          <text
            x="100"
            y="161"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="12"
            letterSpacing="3"
            fill={d}
          >
            DÉCOUVERTE
          </text>
        </>
      )}
      {product.shape === 'wig' && (
        <>
          <path
            d="M100 28C58 28 40 64 42 102c2 36-8 62-18 80h44c-6-22-4-42 0-54 9 12 20 18 32 18s23-6 32-18c4 12 6 32 0 54h44c-10-18-20-44-18-80 2-38-16-74-58-74z"
            fill={c}
          />
          <rect x="89" y="126" width="22" height="36" fill="#D6B597" />
          <ellipse cx="100" cy="100" rx="29" ry="37" fill="#E5C8AE" />
          <path
            d="M100 30c-32 0-44 26-40 58 10-18 24-30 40-34 16 4 30 16 40 34 4-32-8-58-40-58z"
            fill={c}
          />
          <g fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2">
            <path d="M54 100q10 14 0 28t0 28" />
            <path d="M146 100q-10 14 0 28t0 28" />
          </g>
        </>
      )}
      {product.shape === 'bob' && (
        <>
          <path
            d="M100 28C56 28 40 66 42 104l-2 46h120l-2-46c2-38-14-76-58-76z"
            fill={c}
          />
          <rect x="89" y="126" width="22" height="40" fill="#D6B597" />
          <ellipse cx="100" cy="100" rx="29" ry="37" fill="#E5C8AE" />
          <path
            d="M100 30c-34 0-46 28-42 64 12-16 26-26 42-28 16 2 30 12 42 28 4-36-8-64-42-64z"
            fill={c}
          />
          <path d="M58 104v44M142 104v44" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />
        </>
      )}
      {product.shape === 'weave' && (
        <>
          <rect x="40" y="28" width="120" height="16" rx="4" fill={g} />
          {[0, 1, 2].map((i) => {
            const x = 64 + i * 36;
            return (
              <g key={i}>
                <path
                  d={`M${x} 44q12 16 0 32t0 32 0 32 0 32`}
                  stroke={c}
                  strokeWidth="26"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M${x} 44q12 16 0 32t0 32 0 32 0 32`}
                  stroke="#fff"
                  strokeOpacity=".2"
                  strokeWidth="3"
                  fill="none"
                />
              </g>
            );
          })}
        </>
      )}
      {product.shape === 'closure' && (
        <>
          <path
            d="M40 64h120v64q-10 14 0 28t0 22H40q10-8 0-22t0-28z"
            fill={c}
          />
          <rect x="52" y="40" width="96" height="48" rx="8" fill="#EAD2C0" />
          <path d="M100 40v48" stroke={c} strokeWidth="2" />
        </>
      )}
      {product.shape === 'serum' && (
        <>
          <ellipse cx="100" cy="180" rx="42" ry="5" fill="#000" opacity=".08" />
          <rect x="96" y="24" width="34" height="8" rx="3" fill={d} />
          <rect x="96" y="32" width="9" height="20" fill={d} />
          <rect x="84" y="50" width="32" height="14" rx="3" fill={g} />
          <rect x="68" y="64" width="64" height="112" rx="16" fill={c} />
          <rect x="74" y="70" width="10" height="96" rx="5" fill="#fff" opacity=".3" />
          {renderLabel(108)}
        </>
      )}
      {product.shape === 'sandal' && (
        <>
          {renderShoe(
            70,
            -8,
            false,
            <>
              <path
                d="M-28-34Q0-54 28-34"
                stroke={c}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-27 6Q0-12 27 6"
                stroke={c}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path d="M0-64v20" stroke={c} strokeWidth="7" strokeLinecap="round" />
            </>
          )}
          {renderShoe(
            130,
            8,
            true,
            <>
              <path
                d="M-28-34Q0-54 28-34"
                stroke={c}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-27 6Q0-12 27 6"
                stroke={c}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path d="M0-64v20" stroke={c} strokeWidth="7" strokeLinecap="round" />
            </>
          )}
        </>
      )}
      {product.shape === 'mule' && (
        <>
          {renderShoe(
            70,
            -8,
            false,
            <path d="M-31-48Q0-70 31-48L30-4Q0-22-30-4Z" fill={c} />
          )}
          {renderShoe(
            130,
            8,
            true,
            <path d="M-31-48Q0-70 31-48L30-4Q0-22-30-4Z" fill={c} />
          )}
        </>
      )}
      {product.shape === 'heel' && (
        <>
          <ellipse cx="100" cy="176" rx="76" ry="5" fill="#000" opacity=".08" />
          <path
            d="M26 160q0-10 12-10l52-4q30-6 50-36l26-8q8 0 7 8l-2 8-12 4-4 50h-9l-1-46q-24 26-56 34l-52 6q-11 0-11-6z"
            fill={d}
          />
          <path d="M48 150q16-36 42-8" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M74 147q12-30 34-14" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M140 110q16-52 30-4" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="163" cy="84" r="4" fill={c} />
        </>
      )}
      {product.shape === 'sneaker' && (
        <>
          <ellipse cx="100" cy="172" rx="84" ry="5" fill="#000" opacity=".08" />
          <path
            d="M22 140q0-26 26-32l40-10q14-22 36-18l28 8q26 8 26 40v16H22z"
            fill="#fff"
            stroke={d}
            strokeOpacity=".12"
          />
          <path
            d="M20 144h160v10q0 12-12 12H32q-12 0-12-12z"
            fill={c}
          />
          <path d="M58 130q42-4 72-32" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="160" cy="124" r="5" fill={g} />
        </>
      )}
    </svg>
  );
}
