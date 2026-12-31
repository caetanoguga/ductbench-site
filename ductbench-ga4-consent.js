/* DuctBench marketing website: basic, opt-in GA4 analytics. No GTM or advertising tag. */
(function () {
  'use strict';
  const ID = 'G-DRCKT8353R';
  const KEY = 'ductbench_analytics_consent_v1';
  const PREFIX = 'dbmkt';
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const DISABLE = 'ga-disable-' + ID;
  if (window.DuctBenchConsent || !['ductbench.com','www.ductbench.com'].includes(location.hostname)) return;
  window[DISABLE] = true;
  const privacySignal = navigator.globalPrivacyControl === true;
  const DENIED = {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  const GRANTED = {...DENIED,analytics_storage:'granted'};
  const ROUTES = new Set(['/','/hvac-duct-sizing-calculator','/joist-bay-duct-clearance','/trunk-and-branch-duct-layout','/hvac-job-reports','/sheet-metal-duct-area-takeoff','/ductbench-field/sample-job','/check-undersized-ductwork','/round-vs-rectangular-duct-sizing','/flexible-duct-sizing-guide','/return-air-duct-sizing-guide','/duct-velocity-and-friction-rate']);
  const EVENT_NAMES = new Set(['app_store_cta_click','product_demo_click','sample_report_click','web_calculator_submit']);
  const PLACEMENTS = new Set(['header','footer','pricing','content','calculator']);
  let choice = readChoice(), started = false, banner, prefButton, status, previousFocus;
  function readChoice() {
    if (privacySignal) return 'denied';
    try {
      const record = JSON.parse(localStorage.getItem(KEY));
      if (record && ['granted','denied'].includes(record.choice) && Number.isFinite(record.time) && record.time <= Date.now() && Date.now() - record.time < MAX_AGE) return record.choice;
    } catch (_) {}
    return null;
  }
  function saveChoice(v) {
    try { localStorage.setItem(KEY, JSON.stringify({choice:v,time:Date.now()})); } catch (_) {}
  }
  function pageLocation() {
    try {
      const c = new URL(document.querySelector('link[rel="canonical"]').href);
      if (c.origin === 'https://ductbench.com' && ROUTES.has(c.pathname)) {
        // No arbitrary query strings or user-entered values. Allow only controlled campaign vocabulary.
        const q = new URL(location.href).searchParams;
        const known = {
          utm_source: ['youtube','facebook','instagram','google','bing','linkedin','newsletter'],
          utm_medium: ['social','organic','video','email','referral','cpc','paid_social'],
          utm_campaign: ['mkt-001','mkt-002','check-before-you-replace','phase2a','phase2b']
        };
        c.search = ''; c.hash = '';
        for (const [key,values] of Object.entries(known)) {
          const value = q.get(key);
          if (value && values.includes(value.toLowerCase())) c.searchParams.set(key,value.toLowerCase());
        }
        return c.href;
      }
    } catch (_) {}
    return null;
  }
  function referrer() {
    try {
      const r = new URL(document.referrer);
      if (r.protocol === 'https:' || r.protocol === 'http:') return r.origin + '/';
    } catch (_) {}
    return '';
  }
  function hasOtherTag() {
    return typeof window.gtag === 'function' || Boolean(window.dataLayer) ||
      Boolean(document.querySelector('script[src*="googletagmanager.com"],script[src*="google-analytics.com"],iframe[src*="googletagmanager.com"]'));
  }
  function enable() {
    if (privacySignal || choice !== 'granted' || started) return;
    const loc = pageLocation();
    if (!loc || !window.DuctBenchTracking || hasOtherTag()) {
      // Fail closed: do not install a second tag or collect from an unexpected route.
      return;
    }
    started = true;
    window[DISABLE] = false;
    window.dataLayer = [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const tag = window.gtag;
    tag('consent','default',DENIED);
    tag('consent','update',GRANTED);
    tag('set','ads_data_redaction',true);
    tag('js',new Date());
    tag('config', ID, {
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      cookie_prefix:PREFIX,
      cookie_domain:location.hostname,
      cookie_expires:60 * 60 * 24 * 180,
      cookie_update:false,
      cookie_flags:'SameSite=Lax;Secure',
      page_location:loc,
      page_referrer:referrer(),
      page_title:document.title,
      send_page_view:true
    });
    window.DuctBenchTracking.configure({
      hasConsent: () => choice === 'granted' && !privacySignal && window[DISABLE] === false,
      send: (event, params) => {
        if (!EVENT_NAMES.has(event) || !params || !ROUTES.has(params.guide_path) || !PLACEMENTS.has(params.placement)) return;
        tag('event', event, {guide_path:params.guide_path,placement:params.placement,send_to:ID,page_location:loc,page_referrer:referrer()});
      }
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    script.referrerPolicy = 'origin';
    document.head.appendChild(script);
  }
  function clearAnalyticsCookies() {
    // Only cookies created with this marketing-specific prefix. Never clear other site/app cookies.
    try {
      for (const pair of document.cookie.split(';')) {
        const name = pair.split('=')[0].trim();
        if (!/^dbmkt_ga(?:_[A-Z0-9]+)?$/.test(name)) continue;
        for (const domain of ['',location.hostname,'.'+location.hostname]) {
          document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+(domain?'; Domain='+domain:'');
        }
      }
    } catch (_) {}
  }
  function disable() {
    window[DISABLE] = true;
    if (window.DuctBenchTracking) window.DuctBenchTracking.disable();
    if (started && typeof window.gtag === 'function') window.gtag('consent','update',DENIED);
    clearAnalyticsCookies();
  }
  function setChoice(next) {
    const oldStarted = started;
    choice = privacySignal ? 'denied' : next;
    saveChoice(choice);
    if (choice === 'granted') enable();
    else disable();
    banner.hidden = true;
    // Return focus only to the control that opened preferences, never jump to the footer.
    const target = previousFocus;
    previousFocus = null;
    if (target && target !== document.body && target.isConnected && typeof target.focus === 'function') {
      try { target.focus({preventScroll:true}); } catch (_) { /* Do not force scrolling on older browsers. */ }
    }
    if (choice === 'denied' && oldStarted) location.reload();
  }
  function showPreferences() {
    if (banner.hidden) {
      const active = document.activeElement;
      previousFocus = active && !banner.contains(active) ? active : null;
    }
    banner.hidden = false;
    status.textContent = privacySignal
      ? 'Your browser privacy signal is enabled. Analytics remain off.'
      : choice === 'granted' ? 'Analytics are currently allowed.' : choice === 'denied' ? 'Analytics are currently off.' : 'Analytics are optional.';
  }
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function addUI() {
    banner = el('section','', 'db-analytics-banner');
    banner.setAttribute('aria-labelledby','db-analytics-heading');
    banner.hidden = true;
    const content = el('div','','db-analytics-copy');
    const title = el('h2','Analytics cookies');
    title.id = 'db-analytics-heading';
    const copy = el('p','With your permission, DuctBench uses Google Analytics to understand website visits and interactions. You can decline and still use the site. Change your choice any time in Analytics preferences.');
    const privacy = el('a','Privacy policy'); privacy.href = '/privacy/';
    const choices = el('a','Privacy choices'); choices.href = '/privacy-choices/';
    const policyLinks = el('div','','db-analytics-policy');
    policyLinks.append(privacy,choices);
    status = el('p','','db-analytics-status');
    status.setAttribute('aria-live','polite');
    content.append(title,copy,policyLinks,status);
    const buttons = el('div','','db-analytics-actions');
    const decline = el('button','Decline analytics','db-analytics-choice');
    const accept = el('button','Accept analytics','db-analytics-choice');
    decline.type = accept.type = 'button';
    if (privacySignal) accept.disabled = true;
    decline.addEventListener('click',() => setChoice('denied'));
    accept.addEventListener('click',() => setChoice('granted'));
    buttons.append(decline,accept);
    banner.append(content,buttons);
    prefButton = el('button','Analytics preferences','db-analytics-preferences');
    prefButton.type = 'button';
    prefButton.addEventListener('click',showPreferences);
    // Keep preferences directly below the legal links in the footer's center column.
    // On other footer layouts, use a centered full-width row instead.
    const footer = document.querySelector('footer');
    const links = footer && footer.querySelector('.foot-links');
    const prefRow = el('div','','db-analytics-preferences-row');
    prefRow.append(prefButton);
    if (links) links.insertAdjacentElement('afterend',prefRow);
    else (footer || document.body).append(prefRow);
    document.body.append(banner);

    if (choice === 'granted') enable(); else disable();
    if ((!choice && !privacySignal) || location.hash === '#privacy-settings') showPreferences();
    window.addEventListener('hashchange',() => {if (location.hash === '#privacy-settings') showPreferences();});
    window.addEventListener('storage',(e) => {
      if (e.key !== KEY && e.key !== null) return;
      const next = readChoice();
      if (next === choice) return;
      const wasStarted = started;
      choice = next;
      if (choice === 'granted') { enable(); banner.hidden = true; }
      else { disable(); if (wasStarted) location.reload(); else if (!choice) showPreferences(); else banner.hidden=true; }
    });
    // Handle a page restored from browser back/forward cache after a choice in another tab/page.
    window.addEventListener('pageshow',(e) => {
      if (!e.persisted) return;
      const next = readChoice();
      if (next !== choice) {choice=next;if (choice==='granted') enable();else {disable();if (started) location.reload();else showPreferences();}}
    });
  }
  window.DuctBenchConsent = Object.freeze({open:()=>{if(banner)showPreferences();}});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',addUI,{once:true}); else addUI();
})();
