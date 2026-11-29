/**
 * All World League — Game Zone (Capacitor iOS Bootloader)
 * Direct Target: https://allworldleague.org/game-zone
 */
(function () {
  'use strict';

  const GAME_ZONE_URL = 'https://allworldleague.org/game-zone';
  const ALLOWED_HOSTS = new Set([
    'allworldleague.org',
    'www.allworldleague.org',
    'allworldleague.com',
    'www.allworldleague.com',
  ]);

  // Apple iOS App Store Unity Ads IDs
  window.__AWL_UNITY_ADS__ = {
    ios: {
      gameId: '800459300',
      rewardedPlacementId: 'BP_Rewarded_iOS',
      interstitialPlacementId: 'BP_Interstitial_iOS',
      bannerPlacementId: 'BP_Banner_iOS',
      testMode: false,
    },
    android: null,
    activePlatform: 'ios',
  };

  const splashScreen = document.getElementById('splash-screen');
  const offlineScreen = document.getElementById('offline-screen');
  const loaderFill = document.getElementById('loader-fill');
  const loaderStatus = document.getElementById('loader-status');
  const retryBtn = document.getElementById('retry-btn');
  const retryLabel = document.getElementById('retry-label');

  const Cap = window.Capacitor || null;
  const Plugins = Cap && Cap.Plugins ? Cap.Plugins : {};

  function setProgress(pct, text) {
    if (loaderFill) loaderFill.style.width = `${pct}%`;
    if (loaderStatus && text) loaderStatus.textContent = text;
  }

  function showSplash() {
    if (offlineScreen) {
      offlineScreen.classList.remove('active');
      offlineScreen.setAttribute('aria-hidden', 'true');
    }
    if (splashScreen) {
      splashScreen.classList.add('active');
      splashScreen.removeAttribute('aria-hidden');
    }
  }

  function showOffline() {
    if (splashScreen) {
      splashScreen.classList.remove('active');
      splashScreen.setAttribute('aria-hidden', 'true');
    }
    if (offlineScreen) {
      offlineScreen.classList.add('active');
      offlineScreen.removeAttribute('aria-hidden');
    }
  }

  async function initIOSGamingPlugins() {
    try {
      if (Plugins.KeepAwake && typeof Plugins.KeepAwake.keepAwake === 'function') {
        await Plugins.KeepAwake.keepAwake();
      }
      if (Plugins.StatusBar && typeof Plugins.StatusBar.hide === 'function') {
        await Plugins.StatusBar.hide();
      }
      if (Plugins.SplashScreen && typeof Plugins.SplashScreen.hide === 'function') {
        await Plugins.SplashScreen.hide();
      }
    } catch {
      // ignore optional plugin errors
    }
  }

  async function checkInternetConnectivity() {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return false;
    }
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 5500);
      await fetch(GAME_ZONE_URL, {
        method: 'HEAD',
        mode: 'no-cors',
        cache: 'no-store',
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);
      return true;
    } catch {
      return false;
    }
  }

  async function launchGameZone() {
    showSplash();
    setProgress(35, 'Initializing iOS 60FPS Arena...');
    await initIOSGamingPlugins();

    setProgress(68, 'Connecting to All World League Game Zone...');
    const isOnline = await checkInternetConnectivity();

    if (!isOnline) {
      showOffline();
      return;
    }

    setProgress(100, 'Entering Arena...');
    window.setTimeout(() => {
      window.location.replace(GAME_ZONE_URL);
    }, 350);
  }

  document.addEventListener('click', (event) => {
    const anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor) return;
    try {
      const targetUrl = new URL(anchor.href);
      if (!ALLOWED_HOSTS.has(targetUrl.hostname.toLowerCase())) {
        event.preventDefault();
        if (Plugins.Browser && typeof Plugins.Browser.open === 'function') {
          Plugins.Browser.open({ url: targetUrl.href });
        } else {
          window.location.href = targetUrl.href;
        }
      }
    } catch {
      // ignore invalid URLs
    }
  });

  window.addEventListener('online', () => {
    if (offlineScreen && offlineScreen.classList.contains('active')) {
      launchGameZone();
    }
  });

  if (retryBtn) {
    retryBtn.addEventListener('click', async () => {
      retryBtn.disabled = true;
      if (retryLabel) retryLabel.textContent = 'Checking Signal...';
      const ok = await checkInternetConnectivity();
      retryBtn.disabled = false;
      if (retryLabel) retryLabel.textContent = 'Retry Connection';
      if (ok) launchGameZone();
    });
  }

  launchGameZone();
})();
