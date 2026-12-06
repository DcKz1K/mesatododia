(() => {
  function trackVisit() {
    if (window.mesaViewContentSent) return;
    const eventId = crypto.randomUUID();
    window.mesaViewContentSent = true;

    const pixelId = '2194173557898138';
    const clickId = new URLSearchParams(location.search).get('fbclid');
    const body = JSON.stringify({ eventId, path: location.pathname, clickId });
    const send = () => fetch('/api/view-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      keepalive: true,
      body
    });
    // Both channels use the same ID, including on a transient delivery retry.
    const retry = () => setTimeout(() => send().catch(() => {}), 800);
    send().then(response => {
      if (response.status === 503) retry();
    }).catch(retry);

    if (!window.fbq) {
      function fbq() {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      }
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      window.fbq = fbq;
      window._fbq = window._fbq || fbq;
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    }
    window.fbq('init', pixelId);
    window.fbq('trackSingle', pixelId, 'ViewContent', {}, { eventID: eventId });
  }

  if (document.prerendering) {
    document.addEventListener('prerenderingchange', trackVisit, { once: true });
  } else {
    trackVisit();
  }
})();
