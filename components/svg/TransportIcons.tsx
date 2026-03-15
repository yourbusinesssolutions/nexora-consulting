export function SupplyChainFlow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 120" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Warehouse */}
      <g opacity="0.6">
        <rect x="20" y="40" width="60" height="50" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 40 L50 15 L90 40" stroke="currentColor" strokeWidth="1.5" />
        <rect x="38" y="60" width="24" height="30" rx="2" stroke="currentColor" strokeWidth="1" />
      </g>

      {/* Connecting line 1 */}
      <path d="M100 65 C150 65 150 65 200 65" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
      <circle cx="150" cy="65" r="3" fill="currentColor" opacity="0.4" />

      {/* Truck */}
      <g opacity="0.6" transform="translate(210, 35)">
        <rect x="0" y="10" width="55" height="35" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M55 20 L75 20 L80 35 L80 45 L55 45" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="48" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="65" cy="48" r="6" stroke="currentColor" strokeWidth="1.5" />
      </g>

      {/* Connecting line 2 */}
      <path d="M300 65 C350 65 350 65 400 65" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
      <circle cx="350" cy="65" r="3" fill="currentColor" opacity="0.4" />

      {/* Ship */}
      <g opacity="0.6" transform="translate(410, 30)">
        <path d="M5 50 L15 25 L75 25 L85 50" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 55 Q45 65 90 55" stroke="currentColor" strokeWidth="1.5" />
        <rect x="30" y="10" width="30" height="15" rx="2" stroke="currentColor" strokeWidth="1" />
        <line x1="45" y1="0" x2="45" y2="10" stroke="currentColor" strokeWidth="1" />
      </g>

      {/* Connecting line 3 */}
      <path d="M510 65 C560 65 560 65 610 65" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
      <circle cx="560" cy="65" r="3" fill="currentColor" opacity="0.4" />

      {/* Destination / Building */}
      <g opacity="0.6" transform="translate(620, 20)">
        <rect x="10" y="15" width="50" height="55" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <rect x="70" y="30" width="40" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <rect x="22" y="28" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="0.8" />
        <rect x="38" y="28" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="0.8" />
        <rect x="22" y="44" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="0.8" />
        <rect x="38" y="44" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="0.8" />
        <rect x="80" y="42" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

export function RouteNetwork({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Network nodes */}
      <circle cx="50" cy="50" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="150" cy="30" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <circle cx="200" cy="120" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <circle cx="300" cy="80" r="7" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <circle cx="350" cy="200" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
      <circle cx="100" cy="180" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <circle cx="250" cy="220" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="80" cy="260" r="5" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      <circle cx="320" cy="270" r="7" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <circle cx="180" cy="270" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />

      {/* Curved routes */}
      <path d="M50 50 Q100 20 150 30" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <path d="M150 30 Q180 70 200 120" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <path d="M200 120 Q250 100 300 80" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <path d="M300 80 Q330 140 350 200" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <path d="M50 50 Q70 120 100 180" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <path d="M100 180 Q150 200 200 120" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <path d="M200 120 Q220 170 250 220" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <path d="M250 220 Q300 240 350 200" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <path d="M100 180 Q130 230 80 260" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <path d="M250 220 Q290 250 320 270" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <path d="M80 260 Q130 270 180 270" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <path d="M180 270 Q250 280 320 270" stroke="currentColor" strokeWidth="1" opacity="0.1" />

      {/* Filled hub nodes */}
      <circle cx="200" cy="120" r="4" fill="currentColor" opacity="0.3" />
      <circle cx="350" cy="200" r="3.5" fill="currentColor" opacity="0.25" />
      <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

export function ContainerStack({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Bottom row */}
      <rect x="10" y="120" width="85" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <rect x="105" y="120" width="85" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <line x1="52" y1="125" x2="52" y2="155" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
      <line x1="148" y1="125" x2="148" y2="155" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />

      {/* Middle row */}
      <rect x="10" y="70" width="85" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <rect x="105" y="70" width="85" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="52" y1="75" x2="52" y2="105" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
      <line x1="148" y1="75" x2="148" y2="105" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />

      {/* Top */}
      <rect x="10" y="20" width="85" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <line x1="52" y1="25" x2="52" y2="55" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
    </svg>
  );
}

export function CargoShip({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 150" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Hull */}
      <path d="M20 100 L40 60 L260 60 L280 100" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path d="M10 110 Q150 130 290 110" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />

      {/* Containers on deck */}
      <rect x="60" y="35" width="40" height="25" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <rect x="110" y="35" width="40" height="25" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <rect x="160" y="35" width="40" height="25" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.3" />

      {/* Bridge */}
      <rect x="210" y="15" width="35" height="45" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <rect x="218" y="22" width="18" height="10" rx="1" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />

      {/* Mast */}
      <line x1="227" y1="5" x2="227" y2="15" stroke="currentColor" strokeWidth="1" opacity="0.3" />

      {/* Water lines */}
      <path d="M0 120 Q30 115 60 120 Q90 125 120 120 Q150 115 180 120 Q210 125 240 120 Q270 115 300 120" stroke="currentColor" strokeWidth="0.8" opacity="0.15" />
      <path d="M0 135 Q40 130 80 135 Q120 140 160 135 Q200 130 240 135 Q280 140 300 135" stroke="currentColor" strokeWidth="0.8" opacity="0.1" />
    </svg>
  );
}
