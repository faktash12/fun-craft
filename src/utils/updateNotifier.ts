export const CURRENT_APP_VERSION = '2027-01-02-wg-v30';

interface VersionPayload {
  version?: string;
  message?: string;
}

/**
 * Periodically polls ./version.json (with cache-busting query) and shows a clear
 * "Güncelleme geldi!" banner whenever a newer version is published live.
 */
export function startUpdateNotifier(): () => void {
  let bannerEl: HTMLDivElement | null = null;
  let dismissedVersion: string | null = null;
  let stopped = false;

  const showBanner = (version: string, message?: string): void => {
    if (stopped || dismissedVersion === version) return;
    if (bannerEl) {
      const msgEl = bannerEl.querySelector('.app-update-msg');
      if (msgEl) msgEl.textContent = message || 'Yeni özellikler eklendi, yenileyebilirsin!';
      return;
    }

    const el = document.createElement('div');
    el.className = 'app-update-banner';
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <div class="app-update-text">
        <strong class="app-update-title">Güncelleme geldi!</strong>
        <span class="app-update-msg">${message || 'Yeni özellikler hazır!'}</span>
      </div>
      <div class="app-update-actions">
        <button type="button" class="app-update-reload">Yenile</button>
        <button type="button" class="app-update-close">Kapat</button>
      </div>
    `;
    el.querySelector('.app-update-reload')?.addEventListener('click', () => {
      window.location.reload();
    });
    el.querySelector('.app-update-close')?.addEventListener('click', () => {
      dismissedVersion = version;
      el.remove();
      bannerEl = null;
    });
    document.body.appendChild(el);
    bannerEl = el;
  };

  const check = async (): Promise<void> => {
    if (stopped) return;
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as VersionPayload;
      if (data && typeof data.version === 'string' && data.version !== CURRENT_APP_VERSION) {
        showBanner(data.version, data.message);
      }
    } catch {
      // Ignore offline/network hiccups silently
    }
  };

  // Run shortly after boot and every 45 seconds
  const initialTimer = window.setTimeout(() => {
    void check();
  }, 4000);
  const intervalId = window.setInterval(() => {
    void check();
  }, 45000);

  return () => {
    stopped = true;
    window.clearTimeout(initialTimer);
    window.clearInterval(intervalId);
    if (bannerEl) {
      bannerEl.remove();
      bannerEl = null;
    }
  };
}
