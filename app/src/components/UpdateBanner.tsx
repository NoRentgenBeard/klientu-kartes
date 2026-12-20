import { useRegisterSW } from 'virtual:pwa-register/preact';
import { lv } from '../i18n/lv';
import './UpdateBanner.css';

/**
 * Registers the service worker. When a new version has been downloaded, shows
 * "Pieejama jauna versija — Pārlādēt" (SPEC 6.7). `hidden` keeps it out of the way on Kasē and
 * in the add flow; it appears once the user is back on Sākums or in Iestatījumi.
 */
export function UpdateBanner({ hidden = false }: { hidden?: boolean }) {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      // Check for a new version whenever the app comes back to the foreground.
      if (!registration) return;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void registration.update();
      });
    },
  });

  // In dev, `?update-banner` shows it without a real update, for testing the layout.
  const forced = import.meta.env.DEV && new URLSearchParams(location.search).has('update-banner');
  if (!(needRefresh || forced) || hidden) return null;
  return (
    <div class="update-banner" role="status">
      <svg class="update-banner__icon" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <path
          d="M18 11a7 7 0 1 1-2.05-4.95M18 3.5v4h-4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <span class="update-banner__text">{lv.updateAvailable}</span>
      <button class="update-banner__btn" onClick={() => void updateServiceWorker(true)}>
        {lv.reload}
      </button>
    </div>
  );
}
