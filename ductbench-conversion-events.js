/* DuctBench marketing events v1. Disabled until explicitly connected to an approved analytics adapter. */
(function () {
  'use strict';
  if (window.DuctBenchTracking) return;
  let adapter = null;
  const routes = new Set(['/','/hvac-duct-sizing-calculator','/joist-bay-duct-clearance','/trunk-and-branch-duct-layout','/hvac-job-reports','/sheet-metal-duct-area-takeoff','/ductbench-field/sample-job','/check-undersized-ductwork','/round-vs-rectangular-duct-sizing','/flexible-duct-sizing-guide','/return-air-duct-sizing-guide','/duct-velocity-and-friction-rate']);
  function page() {
    try {
      const canonical = document.querySelector('link[rel="canonical"]');
      const url = new URL(canonical.href);
      if (url.origin === 'https://ductbench.com' && routes.has(url.pathname)) return url.pathname;
    } catch (_) {}
    return null;
  }
  function emit(name, placement) {
    try {
      if (!adapter || adapter.hasConsent() !== true) return;
      const path = page();
      if (!path) return;
      adapter.send(name, {guide_path: path, placement: placement});
    } catch (_) { /* Tracking failures must never interfere with the page. */ }
  }
  function clicked(event) {
    if ((event.type === 'click' && event.button !== 0) || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.target && event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    let url;
    try { url = new URL(link.href); } catch (_) { return; }
    const placement = link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : link.closest('#pricing') ? 'pricing' : 'content';
    if (url.origin === 'https://apps.apple.com' && /\/id6846629318\/?$/.test(url.pathname)) emit('app_store_cta_click', placement);
    else if (url.origin === 'https://www.youtube.com' && url.pathname === '/shorts/60aU4YN5I_4') emit('product_demo_click', placement);
    else if (url.origin === 'https://ductbench.com' && url.pathname.endsWith('/sample-ductwork-report.pdf')) emit('sample_report_click', placement);
  }
  document.addEventListener('click', clicked, true);
  document.addEventListener('auxclick', clicked, true);
  document.addEventListener('submit', function (event) {
    if (event.target && event.target.id === 'public-duct-form' && page() === '/hvac-duct-sizing-calculator') {
      emit('web_calculator_submit', 'calculator');
    }
  }, true);
  window.DuctBenchTracking = Object.freeze({
    configure(config) {
      if (!config || typeof config.hasConsent !== 'function' || typeof config.send !== 'function') throw new TypeError('Consent callback and approved analytics sender are required');
      adapter = {hasConsent: config.hasConsent, send: config.send};
    },
    disable() { adapter = null; }
  });
})();
