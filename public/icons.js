(function (global) {
  const ICONS = {
    gnss: `
      <svg viewBox="0 0 180 120" width="140" height="94" aria-hidden="true">
        <line x1="90" y1="62" x2="90" y2="112" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <circle cx="90" cy="48" r="24" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
        <path d="M68 42 C68 25, 112 25, 112 42 Z" fill="#f59e0b"/>
        <circle cx="90" cy="54" r="4" fill="#06b6d4"/>
        <path d="M52 24 A44 44 0 0 1 128 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M40 16 A58 58 0 0 1 140 16" fill="none" stroke="#334155" stroke-width="1.5"/>
      </svg>`,
    total_station: `
      <svg viewBox="0 0 180 120" width="140" height="94" aria-hidden="true">
        <line x1="90" y1="78" x2="64" y2="114" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <line x1="90" y1="78" x2="116" y2="114" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <line x1="90" y1="78" x2="90" y2="116" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <rect x="68" y="68" width="44" height="14" rx="3" fill="#f59e0b"/>
        <rect x="72" y="24" width="36" height="44" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="90" cy="46" r="10" fill="#0b1117" stroke="#06b6d4" stroke-width="2.5"/>
        <circle cx="90" cy="46" r="3.5" fill="#06b6d4"/>
        <line x1="100" y1="46" x2="164" y2="34" stroke="#06b6d4" stroke-width="2" stroke-dasharray="4 3"/>
      </svg>`,
    compass: `
      <svg viewBox="0 0 180 120" width="140" height="94" aria-hidden="true">
        <circle cx="72" cy="60" r="36" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="72" cy="60" r="26" fill="#0b1117" stroke="#475569" stroke-width="1"/>
        <polygon points="72,34 78,60 72,56 66,60" fill="#ef4444"/>
        <polygon points="72,86 78,60 72,64 66,60" fill="#e2e8f0"/>
        <rect x="130" y="34" width="8" height="58" rx="3" fill="#f59e0b"/>
        <path d="M114 28 L154 28 L160 35 L150 38 L114 38 Z" fill="#cbd5e1"/>
      </svg>`,
    drone: `
      <svg viewBox="0 0 180 120" width="140" height="94" aria-hidden="true">
        <line x1="42" y1="36" x2="138" y2="74" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <line x1="138" y1="36" x2="42" y2="74" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="42" cy="36" rx="18" ry="4" fill="#06b6d4" opacity="0.8"/>
        <ellipse cx="138" cy="36" rx="18" ry="4" fill="#06b6d4" opacity="0.8"/>
        <ellipse cx="42" cy="74" rx="18" ry="4" fill="#06b6d4" opacity="0.8"/>
        <ellipse cx="138" cy="74" rx="18" ry="4" fill="#06b6d4" opacity="0.8"/>
        <rect x="74" y="42" width="32" height="24" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="90" cy="68" r="8" fill="#0b1117" stroke="#06b6d4" stroke-width="2"/>
        <polygon points="90,76 62,110 118,110" fill="#06b6d4" opacity="0.18"/>
      </svg>`,
    radar: `
      <svg viewBox="0 0 180 120" width="140" height="94" aria-hidden="true">
        <rect x="48" y="34" width="84" height="44" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="62" cy="88" r="10" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="118" cy="88" r="10" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
        <path d="M56 102 Q 90 114, 124 102" fill="none" stroke="#06b6d4" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M42 110 Q 90 124, 138 110" fill="none" stroke="#06b6d4" stroke-width="1.5" opacity="0.6"/>
        <rect x="64" y="44" width="52" height="20" rx="3" fill="#0b1117"/>
        <polyline points="68,58 78,48 88,60 100,47 112,56" fill="none" stroke="#06b6d4" stroke-width="2"/>
      </svg>`,
    level: `
      <svg viewBox="0 0 180 120" width="140" height="94" aria-hidden="true">
        <line x1="90" y1="74" x2="66" y2="112" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <line x1="90" y1="74" x2="114" y2="112" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <rect x="52" y="44" width="76" height="26" rx="6" fill="#f59e0b"/>
        <rect x="122" y="47" width="12" height="20" rx="3" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
        <circle cx="80" cy="57" r="6" fill="#0b1117"/>
        <line x1="136" y1="57" x2="170" y2="57" stroke="#06b6d4" stroke-width="2" stroke-dasharray="4 3"/>
      </svg>`
  };

  global.getEquipmentSvg = function (iconKey) {
    return ICONS[iconKey] || ICONS.gnss;
  };
})(window);
