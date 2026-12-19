/**
 * Hand-crafted SVG & Canvas icon helpers (Fun-Hay style) so Fun-Day apps
 * use crisp custom vector artwork instead of Unicode emojis.
 */

export function iconStar(size = 14): string {
  return `<svg class="fd-svg-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><polygon points="12,2.2 15,8.6 22,9.5 16.9,14.3 18.2,21.2 12,17.8 5.8,21.2 7.1,14.3 2,9.5 9,8.6" fill="#facc15" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

export function iconStarEmpty(size = 14): string {
  return `<svg class="fd-svg-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><polygon points="12,2.2 15,8.6 22,9.5 16.9,14.3 18.2,21.2 12,17.8 5.8,21.2 7.1,14.3 2,9.5 9,8.6" fill="rgba(148,163,184,0.28)" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

export function iconHeart(size = 15, filled = true): string {
  const fill = filled ? '#ef4444' : 'rgba(226,232,240,0.24)';
  const stroke = filled ? '#7f1d1d' : '#94a3b8';
  return `<svg class="fd-svg-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M12 20.5 C12 20.5 3.5 15 3.5 8.8 C3.5 5.6 6 3.5 8.8 3.5 C10.5 3.5 11.6 4.4 12 5.4 C12.4 4.4 13.5 3.5 15.2 3.5 C18 3.5 20.5 5.6 20.5 8.8 C20.5 15 12 20.5 12 20.5 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

export function renderHeartsHtml(current: number, max: number, size = 15): string {
  const clamped = Math.max(0, Math.min(max, current));
  let out = '';
  for (let i = 0; i < max; i++) {
    out += iconHeart(size, i < clamped);
  }
  return out;
}

export function renderStarsRowHtml(filled: number, total = 3, size = 14): string {
  const clamped = Math.max(0, Math.min(total, filled));
  let out = '';
  for (let i = 0; i < total; i++) {
    out += i < clamped ? iconStar(size) : iconStarEmpty(size);
  }
  return out;
}

export function iconLock(size = 13): string {
  return `<svg class="fd-svg-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M7.5 10 V7.5 C7.5 5 9.5 3.5 12 3.5 C14.5 3.5 16.5 5 16.5 7.5 V10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="5" y="10" width="14" height="10.5" rx="2.5" fill="currentColor"/></svg>`;
}

export function iconCrown(size = 22): string {
  return `<svg class="fd-svg-ico" viewBox="0 0 28 24" width="${size}" height="${Math.round(size * 0.86)}" aria-hidden="true"><path d="M3 19 L1.5 6.5 L9.2 12.6 L14 3.5 L18.8 12.6 L26.5 6.5 L25 19 Z" fill="#facc15" stroke="#92400e" stroke-width="1.9" stroke-linejoin="round"/><rect x="4" y="19" width="20" height="3.2" rx="1.4" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/><circle cx="14" cy="14.5" r="2" fill="#fffbeb" opacity="0.85"/></svg>`;
}

export function ballSkinSvg(id: string, size = 34): string {
  switch (id) {
    case 'soccer':
      return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4"/>
        <polygon points="20,13 25,16.6 23.1,22.4 16.9,22.4 15,16.6" fill="#0f172a"/>
        <line x1="20" y1="13" x2="20" y2="4" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="25" y1="16.6" x2="34" y2="12.5" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="15" y1="16.6" x2="6" y2="12.5" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="23.1" y1="22.4" x2="29" y2="32" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="16.9" y1="22.4" x2="11" y2="32" stroke="#0f172a" stroke-width="1.8"/>
      </svg>`;
    case 'basketball':
      return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="#f97316" stroke="#431407" stroke-width="2.4"/>
        <line x1="3" y1="20" x2="37" y2="20" stroke="#431407" stroke-width="2"/>
        <line x1="20" y1="3" x2="20" y2="37" stroke="#431407" stroke-width="2"/>
        <path d="M9 7 Q19 20 9 33" fill="none" stroke="#431407" stroke-width="2"/>
        <path d="M31 7 Q21 20 31 33" fill="none" stroke="#431407" stroke-width="2"/>
      </svg>`;
    case 'dollar':
      return `<svg viewBox="0 0 44 32" width="${Math.round(size * 1.15)}" height="${Math.round(size * 0.85)}" aria-hidden="true">
        <rect x="2" y="3" width="40" height="26" rx="5" fill="#22c55e" stroke="#14532d" stroke-width="2.4"/>
        <rect x="6" y="7" width="32" height="18" rx="3" fill="none" stroke="#dcfce7" stroke-width="1.6"/>
        <text x="22" y="21" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#052e16">$</text>
      </svg>`;
    default:
      return '';
  }
}

export function ballHatSvg(id: string, size = 32): string {
  switch (id) {
    case 'goldCrown':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <path d="M5 25 L4 11 L12 18 L18 7 L24 18 L32 11 L31 25 Z" fill="#facc15" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="18" cy="21" r="2.2" fill="#ef4444"/>
      </svg>`;
    case 'diamondCrown':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <path d="M5 25 L4 11 L12 18 L18 7 L24 18 L32 11 L31 25 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="18" cy="21" r="2.2" fill="#f43f5e"/>
      </svg>`;
    case 'halo':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="18" cy="18" rx="13" ry="5.5" fill="none" stroke="#fde047" stroke-width="4"/>
        <ellipse cx="18" cy="18" rx="13" ry="5.5" fill="none" stroke="#a16207" stroke-width="1"/>
      </svg>`;
    case 'partyHat':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <polygon points="18,6 30,29 6,29" fill="#ec4899" stroke="#831843" stroke-width="2" stroke-linejoin="round"/>
        <line x1="11" y1="21" x2="25" y2="21" stroke="#fef08a" stroke-width="3"/>
        <circle cx="18" cy="5.5" r="3" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
      </svg>`;
    case 'ninjaBand':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <rect x="4" y="14" width="28" height="8" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
        <rect x="13" y="15.5" width="10" height="5" rx="1.2" fill="#cbd5e1" stroke="#334155" stroke-width="1.2"/>
        <path d="M5 18 L1 12 L4 22 Z" fill="#ef4444"/>
      </svg>`;
    default:
      return '';
  }
}

export function rocketWeaponSvg(id: string, size = 30): string {
  switch (id) {
    case 'laser':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <rect x="13" y="4" width="6" height="24" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      </svg>`;
    case 'twin':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <rect x="8" y="5" width="5.5" height="22" rx="2.5" fill="#cffafe" stroke="#0e7490" stroke-width="1.8"/>
        <rect x="18.5" y="5" width="5.5" height="22" rx="2.5" fill="#cffafe" stroke="#0e7490" stroke-width="1.8"/>
      </svg>`;
    case 'plasma':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="16" cy="16" r="10" fill="#c084fc" stroke="#4c1d95" stroke-width="2"/>
        <circle cx="16" cy="16" r="4.8" fill="#fdf4ff"/>
      </svg>`;
    case 'spread':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <line x1="16" y1="26" x2="16" y2="5" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="14" y1="25" x2="6" y2="9" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
        <line x1="18" y1="25" x2="26" y2="9" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'rocket':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <path d="M16 4 L23 20 H9 Z" fill="#f97316" stroke="#7c2d12" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="16" cy="24" r="4" fill="#fef08a"/>
      </svg>`;
    case 'hyper':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <polygon points="16,4 19,12 28,12 21,17 23.5,26 16,21 8.5,26 11,17 4,12 13,12" fill="#fde047" stroke="#1e3a8a" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
    case 'adminMissile':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <path d="M16 3 L24 21 H8 Z" fill="#facc15" stroke="#991b1b" stroke-width="2" stroke-linejoin="round"/>
        <path d="M16 3 L20 13 H12 Z" fill="#f43f5e"/>
        <circle cx="16" cy="25" r="4" fill="#38bdf8"/>
      </svg>`;
    case 'hackerMissile':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <path d="M16 4 L23 20 H9 Z" fill="#22c55e" stroke="#052e16" stroke-width="2" stroke-linejoin="round"/>
        <rect x="14.5" y="10" width="3" height="8" rx="1" fill="#dcfce7"/>
        <circle cx="16" cy="24.5" r="3.8" fill="#86efac"/>
      </svg>`;
    case 'bonusMissile':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <polygon points="16,3 19.8,11.2 29,12.2 22,18.4 24,27.5 16,23 8,27.5 10,18.4 3,12.2 12.2,11.2" fill="#fde047" stroke="#c2410c" stroke-width="1.9" stroke-linejoin="round"/>
      </svg>`;
    default:
      return '';
  }
}

export function rocketDecoSvg(id: string, size = 30): string {
  switch (id) {
    case 'crown':
      return ballHatSvg('goldCrown', size);
    case 'stickers':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <polygon points="18,3 7,18 15,18 13,29 25,14 17,14" fill="#facc15" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
    case 'wings':
      return `<svg viewBox="0 0 36 32" width="${size}" height="${size}" aria-hidden="true">
        <path d="M18 22 L4 10 L10 18 L5 24 Z" fill="#f97316" stroke="#7c2d12" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M18 22 L32 10 L26 18 L31 24 Z" fill="#f97316" stroke="#7c2d12" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="18" cy="18" r="4" fill="#fef08a"/>
      </svg>`;
    case 'stars':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="12" ry="7" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="3 2"/>
        <circle cx="5" cy="14" r="3" fill="#facc15"/>
        <circle cx="27" cy="18" r="3" fill="#facc15"/>
        <circle cx="16" cy="9" r="3" fill="#fef08a"/>
      </svg>`;
    case 'rainbowTrail':
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="3.5" height="20" rx="1.5" fill="#ef4444"/>
        <rect x="10" y="4" width="3.5" height="24" rx="1.5" fill="#facc15"/>
        <rect x="14" y="6" width="3.5" height="22" rx="1.5" fill="#22c55e"/>
        <rect x="18" y="4" width="3.5" height="24" rx="1.5" fill="#38bdf8"/>
        <rect x="22" y="6" width="3.5" height="20" rx="1.5" fill="#a855f7"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="16" cy="16" r="10" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="4 3"/>
      </svg>`;
  }
}

export function appTileSvg(id: string, size = 34): string {
  switch (id) {
    case 'paint':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <path d="M18 5 C10 5 5 11 5 18 C5 25 10 30 16 30 C18.5 30 19.5 28 19.5 26 C19.5 24.5 20.5 23 22 23 H26 C29.5 23 31 20.5 31 17 C31 10 25 5 18 5 Z" fill="#fffbeb" stroke="#7c2d12" stroke-width="2"/>
        <circle cx="12" cy="15" r="2.6" fill="#ef4444"/>
        <circle cx="17" cy="11" r="2.6" fill="#facc15"/>
        <circle cx="23" cy="12" r="2.6" fill="#22c55e"/>
        <circle cx="25" cy="17.5" r="2.6" fill="#3b82f6"/>
      </svg>`;
    case 'piano':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <rect x="4" y="7" width="28" height="22" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <line x1="11" y1="7" x2="11" y2="29" stroke="#334155" stroke-width="1.4"/>
        <line x1="18" y1="7" x2="18" y2="29" stroke="#334155" stroke-width="1.4"/>
        <line x1="25" y1="7" x2="25" y2="29" stroke="#334155" stroke-width="1.4"/>
        <rect x="8.5" y="7" width="5" height="13" rx="1" fill="#0f172a"/>
        <rect x="15.5" y="7" width="5" height="13" rx="1" fill="#0f172a"/>
        <rect x="22.5" y="7" width="5" height="13" rx="1" fill="#0f172a"/>
      </svg>`;
    case 'snake':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <path d="M8 25 H22 C26 25 26 18 20 18 H14 C9 18 9 11 16 11 H26" fill="none" stroke="#dcfce7" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="26" cy="11" r="4" fill="#bbf7d0" stroke="#14532d" stroke-width="1.6"/>
        <circle cx="27.2" cy="10" r="1.2" fill="#0f172a"/>
      </svg>`;
    case 'notes':
      return `<svg viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
        <rect x="7" y="4" width="22" height="28" rx="3" fill="#fef9c3" stroke="#854d0e" stroke-width="2"/>
        <line x1="11" y1="11" x2="25" y2="11" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
        <line x1="11" y1="17" x2="25" y2="17" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
        <line x1="11" y1="23" x2="20" y2="23" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    default:
      return '';
  }
}
