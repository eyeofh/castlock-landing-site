(() => {
  const measurementId = 'G-8B4K1CM1C0';
  const storageKey = 'castlock-consent';
  const disableFlag = 'ga-disable-' + measurementId;
  const measurePage = document.currentScript.hasAttribute('data-analytics');

  let choice = savedChoice();
  let tagLoaded = false;

  function savedChoice() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function applyChoice(value) {
    choice = value;
    if (!measurePage) return;

    window[disableFlag] = choice !== 'granted';
    if (choice !== 'granted') {
      if (tagLoaded) gtag('consent', 'update', { analytics_storage: 'denied' });
      return;
    }

    if (tagLoaded) {
      gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }

    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
    tagLoaded = true;
  }

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'cookie-settings';
  settings.textContent = 'Cookie settings';
  settings.setAttribute('aria-controls', 'cookie-consent');
  document.querySelector('.footer-links').append(settings);

  document.body.insertAdjacentHTML('beforeend', `
    <div class="cookie-consent" id="cookie-consent" role="dialog"
         aria-labelledby="cookie-consent-title" aria-describedby="cookie-consent-description" hidden>
      <p class="cookie-consent-title" id="cookie-consent-title">Count visits with Google Analytics?</p>
      <p class="cookie-consent-description" id="cookie-consent-description">
        We would like to count visits and clicks to pricing and checkout so we can see which pages help.
        Analytics only starts if you accept. You can change your mind any time in Cookie settings.
        <a href="/legal/#privacy">Read how</a>
      </p>
      <div class="cookie-consent-actions">
        <button type="button" data-consent="denied">Decline</button>
        <button type="button" data-consent="granted">Accept</button>
      </div>
    </div>`);

  const banner = document.getElementById('cookie-consent');

  function hideBanner() {
    banner.hidden = true;
    settings.setAttribute('aria-expanded', 'false');
    if (banner.contains(document.activeElement)) settings.focus({ preventScroll: true });
  }

  function showBanner() {
    banner.hidden = false;
    settings.setAttribute('aria-expanded', 'true');
  }

  applyChoice(choice);
  if (choice === 'denied' || choice === 'granted') hideBanner();
  else showBanner();

  settings.addEventListener('click', () => {
    showBanner();
    banner.querySelector('button').focus({ preventScroll: true });
  });

  banner.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideBanner();
  });

  banner.addEventListener('click', event => {
    const button = event.target.closest('button[data-consent]');
    if (!button) return;

    const value = button.dataset.consent;
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // The choice still applies to this page if the browser blocks storage.
    }
    applyChoice(value);
    hideBanner();
  });

  window.addEventListener('storage', event => {
    if (event.storageArea !== window.localStorage) return;
    if (event.key !== storageKey && event.key !== null) return;

    applyChoice(savedChoice());
    if (choice === 'denied' || choice === 'granted') hideBanner();
    else showBanner();
  });

  if (measurePage) {
    document.addEventListener('click', event => {
      if (choice === 'granted' && event.target.closest('a[data-castlock-cta]')) {
        gtag('event', 'click_whop_cta');
      }
    });
  }
})();
