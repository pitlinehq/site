// Google Analytics, by the rules in /privacy/. There is no banner: visitors who may be in the EEA,
// the UK or Switzerland get no tag, and nothing here contacts Google before every check has passed.
import { analyticsId } from '../data/site.mjs';

const choice = 'pitline-analytics';
const disabled = `ga-disable-${analyticsId}`;
const cookies = ['_ga', `_ga_${analyticsId.slice(2)}`];

// A time zone counts as outside only by name. Everything else, also a missing one, gets no tag.
const outside = /^(America|Asia|Africa|Australia|Pacific|Indian)\//;
// These belong to EU countries.
const inside = [
  'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta', 'America/Guadeloupe', 'America/Martinique', 'America/Cayenne',
  'America/Marigot', 'America/St_Barthelemy', 'America/Miquelon', 'Indian/Reunion', 'Indian/Mayotte',
];

/** 'on', or the reason why Google Analytics does not run. */
export function analyticsState() {
  if (!analyticsId) return 'unset';
  if (location.hostname !== 'pitline.dev' || location.protocol !== 'https:') return 'address';
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return 'signal';
  try {
    if (localStorage.getItem(choice) === 'off') return 'off';
  } catch {
    return 'storage';
  }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return outside.test(zone) && !inside.includes(zone) ? 'on' : 'zone';
}

// Google's script sends some events seconds after they happened, or when the page closes, and the flag above does
// not hold those back. Once stopped, the page reaches only its own address, until the next page load: the policy
// covers images, scripts and XMLHttpRequest, and guard() covers fetch and sendBeacon, which some browsers let past it.
let stopped = false;
const held = (url) => stopped && new URL(url?.url ?? url, location.href).origin !== location.origin;
function guard() {
  const { fetch } = window;
  window.fetch = (input, init) => (held(input) ? Promise.resolve(new Response(null, { status: 204 })) : fetch.call(window, input, init));
  const { sendBeacon } = navigator;
  navigator.sendBeacon = (url, data) => held(url) || sendBeacon.call(navigator, url, data);
}
function stop() {
  window[disabled] = true;
  if (stopped) return;
  stopped = true;
  const policy = document.createElement('meta');
  policy.httpEquiv = 'Content-Security-Policy';
  policy.content = "connect-src 'self'; img-src 'self' data:; script-src-elem 'self' 'unsafe-inline'; frame-src 'self'";
  document.head.append(policy);
}

let started = false;
function start() {
  if (started || analyticsState() !== 'on') return;
  started = true;
  guard();
  window.dataLayer = window.dataLayer || [];
  // Google's script expects the arguments object, not an array.
  const gtag = (window.gtag = function () { window.dataLayer.push(arguments); });
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('set', 'allow_google_signals', false);
  gtag('set', 'allow_ad_personalization_signals', false);
  // 'none' keeps the cookies on this host, away from other pitline.dev subdomains. Both are set here and not in
  // 'config', because Google's script skips the values in 'config' when the tag ignores on-page configuration.
  gtag('set', { cookie_domain: 'none', cookie_expires: 365 * 24 * 60 * 60 });
  gtag('js', new Date());
  gtag('config', analyticsId);

  // A choice made in another tab, or before coming back to this page, holds here too.
  const follow = () => { if (analyticsState() !== 'on') stop(); };
  addEventListener('storage', follow);
  addEventListener('pageshow', follow);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
  document.head.append(script);
}

/** The visitor's choice on /privacy/. Turning it off also stops the open pages; turning it on again reloads this one. */
export function setAnalytics(on) {
  if (on) {
    localStorage.removeItem(choice);
    if (stopped) location.reload();
    else start();
  } else {
    localStorage.setItem(choice, 'off');
    stop();
    for (const name of cookies) document.cookie = `${name}=; path=/; max-age=0`;
  }
}

// After the page, so that the tag does not compete with it.
if (document.readyState === 'complete') start();
else addEventListener('load', start);
