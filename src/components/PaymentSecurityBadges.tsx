import { Lock, ShieldCheck } from 'lucide-react';

export function PaymentSecurityBadges({
  variant = 'light',
  showHeader = true,
  showTrustRow = false,
}: {
  variant?: 'light' | 'dark' | 'compact';
  showHeader?: boolean;
  showTrustRow?: boolean;
}) {
  const modeClass =
    variant === 'dark' ? 'is-dark' : variant === 'compact' ? 'is-compact' : 'is-light';

  return (
    <div className={`pay-sec-box ${modeClass}`}>
      {showHeader && (
        <div className="pay-sec-head">
          <span className="pay-sec-title">
            <ShieldCheck size={15} className="pay-sec-shield" />
            <span>Paiement unique 100 % sécurisé</span>
          </span>
          <span className="pay-sec-ssl">
            <Lock size={11} /> SSL 256-bit
          </span>
        </div>
      )}

      <div className="pay-badges-grid" aria-label="Moyens de paiement acceptés">
        <span className="pay-badge" title="Carte Visa · 3-D Secure">
          <svg className="pay-badge-ic" viewBox="0 0 36 22" width="26" height="16" aria-hidden="true">
            <rect width="36" height="22" rx="4" fill="#1A1F71" />
            <path d="M0 17h36v2.5a2.5 2.5 0 0 1-2.5 2.5h-31A2.5 2.5 0 0 1 0 19.5V17Z" fill="#F7B600" />
            <text
              x="18"
              y="13.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.6"
            >
              VISA
            </text>
          </svg>
          <span>Visa</span>
        </span>

        <span className="pay-badge" title="Mastercard · 3-D Secure">
          <svg className="pay-badge-ic" viewBox="0 0 34 22" width="24" height="16" aria-hidden="true">
            <rect width="34" height="22" rx="4" fill="#1B1613" />
            <circle cx="13.5" cy="11" r="6" fill="#EB001B" />
            <circle cx="20.5" cy="11" r="6" fill="#F79E1B" fillOpacity="0.9" />
          </svg>
          <span>Mastercard</span>
        </span>

        <span className="pay-badge" title="Apple Pay">
          <svg className="pay-badge-ic" viewBox="0 0 24 22" width="18" height="16" aria-hidden="true">
            <rect width="24" height="22" rx="4" fill="#111111" />
            <path
              d="M14.3 6.6c.4-.5.7-1.2.6-1.9-.6 0-1.4.4-1.8.9-.4.4-.7 1.1-.6 1.8.7.1 1.4-.3 1.8-.8Zm1.9 4.5c0-1.4 1.1-2.1 1.2-2.2-.7-1-1.7-1.1-2.1-1.1-.9-.1-1.7.5-2.2.5-.5 0-1.2-.5-1.9-.5-1 0-1.9.6-2.4 1.5-1 1.8-.3 4.4.7 5.9.5.7 1.1 1.5 1.9 1.5.7 0 1-.5 1.9-.5.9 0 1.2.5 2 .5.8 0 1.3-.7 1.8-1.4.6-.8.8-1.6.8-1.7-.1-.1-1.7-.7-1.7-2.5Z"
              fill="#FFFFFF"
            />
          </svg>
          <span>Apple Pay</span>
        </span>

        <span className="pay-badge" title="Wave Mobile Money">
          <svg className="pay-badge-ic" viewBox="0 0 24 22" width="18" height="16" aria-hidden="true">
            <rect width="24" height="22" rx="5" fill="#1DC4FF" />
            <path
              d="M4.5 12.2c2-3.2 4-3.2 5.6 0 1.4 2.8 3.2 2.8 4.8 0 1.4-2.5 3-2.5 4.6-.2"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle cx="17.8" cy="6.8" r="1.7" fill="#111111" />
          </svg>
          <span>Wave</span>
        </span>

        <span className="pay-badge" title="Orange Money">
          <svg className="pay-badge-ic" viewBox="0 0 24 22" width="18" height="16" aria-hidden="true">
            <rect width="24" height="22" rx="4" fill="#FF6600" />
            <path d="M6.5 8.5h8.2l-2-2.2M17.5 13.5H9.3l2 2.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <span>Orange Money</span>
        </span>

        <span className="pay-badge" title="MTN Mobile Money">
          <svg className="pay-badge-ic" viewBox="0 0 28 22" width="21" height="16" aria-hidden="true">
            <rect width="28" height="22" rx="4" fill="#FFCC00" />
            <ellipse cx="14" cy="11" rx="9.5" ry="6" fill="none" stroke="#004F71" strokeWidth="1.5" />
            <text
              x="14"
              y="13.5"
              textAnchor="middle"
              fill="#004F71"
              fontSize="6.5"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              MoMo
            </text>
          </svg>
          <span>MTN MoMo</span>
        </span>

        <span className="pay-badge" title="PayPal">
          <svg className="pay-badge-ic" viewBox="0 0 24 22" width="18" height="16" aria-hidden="true">
            <rect width="24" height="22" rx="4" fill="#EFF6FF" stroke="#BFDBFE" />
            <path d="M8 16.5 9.8 5.8h4c2 0 3.2 1 2.9 2.9-.3 2.1-1.9 3.2-4 3.2h-1.8l-.6 4.6H8Z" fill="#003087" />
            <path d="M10.4 17.5 11.9 8.3h3.2c1.6 0 2.6.8 2.4 2.4-.3 1.7-1.6 2.7-3.3 2.7h-1.5l-.5 4.1h-1.8Z" fill="#0079C1" fillOpacity="0.85" />
          </svg>
          <span>PayPal</span>
        </span>

        <span className="pay-badge pay-badge-gold" title="Paiement en 3 fois sans frais dès 60 000 FCFA">
          <svg className="pay-badge-ic" viewBox="0 0 24 22" width="18" height="16" aria-hidden="true">
            <rect width="24" height="22" rx="4" fill="#1B1613" />
            <rect x="3.5" y="13.5" width="4.5" height="4.5" rx="1" fill="#C9A56A" />
            <rect x="9.75" y="9.5" width="4.5" height="8.5" rx="1" fill="#C9A56A" />
            <rect x="16" y="5" width="4.5" height="13" rx="1" fill="#C9A56A" />
          </svg>
          <span>3× sans frais</span>
        </span>
      </div>

      {showTrustRow && (
        <div className="pay-sec-trust">
          <span>
            <Lock size={11} /> Données chiffrées
          </span>
          <span>•</span>
          <span>3-D Secure</span>
          <span>•</span>
          <span>1 seul règlement multi-marques</span>
        </div>
      )}
    </div>
  );
}
