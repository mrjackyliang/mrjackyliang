import { readFileSync } from 'node:fs';

import {
  describe,
  expect,
  it,
} from 'vitest';

import { Runner } from '../../src/lib/consent.js';

import type {
  Tests_Lib_Consent_Banner_BannerTag,
  Tests_Lib_Consent_Banner_BannerTagIndex,
  Tests_Lib_Consent_Banner_LayoutSource,
  Tests_Lib_Consent_Banner_PolicyTag,
  Tests_Lib_Consent_Banner_PolicyTagIndex,
  Tests_Lib_Consent_Banner_ScriptTags,
  Tests_Lib_Consent_Cleanup,
  Tests_Lib_Consent_CreateBrowser_Browser,
  Tests_Lib_Consent_CreateBrowser_CookieWrites,
  Tests_Lib_Consent_CreateBrowser_Returns,
  Tests_Lib_Consent_CreateBrowser_Scripts,
  Tests_Lib_Consent_CreateCookieGate_Handlers,
  Tests_Lib_Consent_CreateCookieGate_Opened,
  Tests_Lib_Consent_CreateCookieGate_Returns,
  Tests_Lib_Consent_CreateCookieGate_Status,
  Tests_Lib_Consent_CreateCookieGate_Themes,
  Tests_Lib_Consent_Entries,
  Tests_Lib_Consent_Queue,
  Tests_Lib_Consent_QueueEntry,
  Tests_Lib_Consent_ReadEntries_Returns,
  Tests_Lib_Consent_Start,
} from '../../src/types/tests/lib/consent.d.ts';

/**
 * Consent - Create Browser.
 *
 * Builds a stand-in for "window" that records inserted scripts and cookie
 * writes, so each test can see exactly what a tracker loaded or cleared.
 *
 * @returns {Tests_Lib_Consent_CreateBrowser_Returns}
 *
 * @since 1.1.0
 */
function createBrowser(): Tests_Lib_Consent_CreateBrowser_Returns {
  const scripts: Tests_Lib_Consent_CreateBrowser_Scripts = [];
  const cookieWrites: Tests_Lib_Consent_CreateBrowser_CookieWrites = [];
  const browser: Tests_Lib_Consent_CreateBrowser_Browser = {
    document: {
      get cookie() {
        return '_ga=GA1.1.1; _ga_4P0KHCMPS3=GS1.1; _clck=abc; _clsk=def; mrjackyliang-theme=dark';
      },
      set cookie(value) {
        cookieWrites.push(value);

        return;
      },
      createElement: () => ({
        async: false,
        src: '',
      }),
      head: {
        appendChild: (node) => {
          scripts.push(node);

          return node;
        },
      },
    },
    location: {
      hostname: 'mrjackyliang.github.io',
    },
  };

  return {
    browser,
    cookieWrites,
    scripts,
  };
}

/**
 * Consent - Create Cookie Gate.
 *
 * Builds a stand-in for the "window.CookieGate" API that keeps each
 * registered consent handler, so tests decide when permission is granted.
 *
 * @param {Tests_Lib_Consent_CreateCookieGate_Status} status - Status.
 *
 * @returns {Tests_Lib_Consent_CreateCookieGate_Returns}
 *
 * @since 1.1.0
 */
function createCookieGate(status: Tests_Lib_Consent_CreateCookieGate_Status): Tests_Lib_Consent_CreateCookieGate_Returns {
  const handlers: Tests_Lib_Consent_CreateCookieGate_Handlers = new Map();
  const opened: Tests_Lib_Consent_CreateCookieGate_Opened = { count: 0 };
  const themes: Tests_Lib_Consent_CreateCookieGate_Themes = [];

  return {
    api: {
      getState: () => ({ status }),
      onConsent: (tag, start) => {
        handlers.set(tag, start);

        return;
      },
      openPreferences: () => {
        Reflect.set(opened, 'count', opened['count'] + 1);

        return;
      },
      setTheme: (theme) => {
        themes.push(theme);

        return;
      },
    },
    handlers,
    opened,
    themes,
  };
}

/**
 * Consent - Read Entries.
 *
 * Turns queued "arguments" objects into plain arrays so tests can compare
 * the commands that gtag or Clarity received.
 *
 * @param {Tests_Lib_Consent_Queue} queue - Queue.
 *
 * @returns {Tests_Lib_Consent_ReadEntries_Returns}
 *
 * @since 1.1.0
 */
function readEntries(queue: Tests_Lib_Consent_Queue): Tests_Lib_Consent_ReadEntries_Returns {
  return (queue ?? []).map((entry) => Array.from(entry as Tests_Lib_Consent_QueueEntry));
}

/**
 * Consent - Banner.
 *
 * Confirms the banner script URL and the tracker IDs match the personal
 * CookieGate banner that the personal documentation sites share.
 *
 * @since 1.1.0
 */
describe('Banner', () => {
  it('builds the banner script URL from the endpoint origin', () => {
    expect(Runner.bannerScriptUrl('https://consent.example.com')).toBe('https://consent.example.com/v1/banner.js');

    expect(Runner.bannerScriptUrl('https://consent.example.com/extra/path/')).toBe('https://consent.example.com/v1/banner.js');

    expect(Runner.bannerScriptUrl()).toBe('https://crumbs.liang.casa/v1/banner.js');

    return;
  });

  it('uses the shared personal banner and tracker IDs', () => {
    expect(Runner['bannerId']).toBe('mrjackyliang-github-io');

    expect(Runner['googleAnalyticsId']).toBe('G-4P0KHCMPS3');

    expect(Runner['clarityProjectId']).toBe('zjw8yxuvyg');

    expect(Runner['policyElementId']).toBe('cookiegate-policy');

    return;
  });

  it('wires the declarative policy element in layout.astro', () => {
    const layoutSource: Tests_Lib_Consent_Banner_LayoutSource = readFileSync(new URL('../../src/layouts/layout.astro', import.meta.url), 'utf-8');
    const scriptTags: Tests_Lib_Consent_Banner_ScriptTags = layoutSource.split('<script').slice(1).map((segment) => segment.split('>', 1)[0] ?? '');
    const policyTagIndex: Tests_Lib_Consent_Banner_PolicyTagIndex = scriptTags.findIndex((tag) => tag.includes('type="application/json"'));
    const bannerTagIndex: Tests_Lib_Consent_Banner_BannerTagIndex = scriptTags.findIndex((tag) => tag.includes('src={Consent.bannerScriptUrl()}'));
    const policyTag: Tests_Lib_Consent_Banner_PolicyTag = scriptTags[policyTagIndex];
    const bannerTag: Tests_Lib_Consent_Banner_BannerTag = scriptTags[bannerTagIndex];

    expect(layoutSource).toContain('const cookieGatePolicyJson = CookieGatePolicy.serializePayload(CookieGatePolicy.loadPrivacyPolicy());');

    expect(policyTag).toBeDefined();

    expect(policyTag).toContain('id={Consent[\'policyElementId\']}');

    expect(policyTag).toContain('set:html={cookieGatePolicyJson}');

    expect(bannerTag).toBeDefined();

    expect(bannerTag).toContain('data-banner-id={Consent[\'bannerId\']}');

    expect(bannerTag).toContain('data-policy-element={Consent[\'policyElementId\']}');

    expect(policyTagIndex).toBeLessThan(bannerTagIndex);

    expect(layoutSource).not.toContain('privacy@liang.casa');

    return;
  });

  return;
});

/**
 * Consent - Connect.
 *
 * Confirms trackers stay off until CookieGate grants each tag, including
 * when the banner script never loads.
 *
 * @since 1.1.0
 */
describe('Connect', () => {
  it('loads nothing when CookieGate is missing or incomplete', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();

    expect(Runner.connect(created['browser'])).toBe(false);

    Reflect.set(created['browser'], 'CookieGate', {});

    expect(Runner.connect(created['browser'])).toBe(false);

    expect(created['scripts']).toHaveLength(0);

    expect(created['browser']['gtag']).toBeUndefined();

    expect(created['browser']['clarity']).toBeUndefined();

    return;
  });

  it('registers Google Analytics and Microsoft Clarity without loading them', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cookieGate: Tests_Lib_Consent_CreateCookieGate_Returns = createCookieGate('ready');

    Reflect.set(created['browser'], 'CookieGate', cookieGate['api']);

    expect(Runner.connect(created['browser'])).toBe(true);

    expect([...cookieGate['handlers'].keys()].sort()).toEqual([
      'google_analytics',
      'microsoft_clarity',
    ]);

    expect(created['scripts']).toHaveLength(0);

    return;
  });

  return;
});

/**
 * Consent - Google Analytics.
 *
 * Confirms Google Analytics loads once when granted, stops and clears its
 * cookies when revoked, and resumes without a second script.
 *
 * @since 1.1.0
 */
describe('Google Analytics', () => {
  it('loads gtag.js and queues the config call when granted', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();

    Runner.startGoogleAnalytics(created['browser'], 'G-4P0KHCMPS3');

    expect(created['scripts']).toEqual([{
      async: true,
      src: 'https://www.googletagmanager.com/gtag/js?id=G-4P0KHCMPS3',
    }]);

    // gtag.js only reads "arguments" objects, so plain arrays would be ignored.
    expect((created['browser']['dataLayer'] ?? []).every((entry) => Object.prototype.toString.call(entry) === '[object Arguments]')).toBe(true);

    expect(readEntries(created['browser']['dataLayer'])).toEqual([
      [
        'consent',
        'default',
        {
          ad_personalization: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          analytics_storage: 'granted',
        },
      ],
      [
        'js',
        expect.any(Date),
      ],
      [
        'config',
        'G-4P0KHCMPS3',
      ],
    ]);

    return;
  });

  it('stops collection and clears only its cookies when revoked', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cleanup: Tests_Lib_Consent_Cleanup = Runner.startGoogleAnalytics(created['browser'], 'G-4P0KHCMPS3');

    cleanup();

    expect(Reflect.get(created['browser'], 'ga-disable-G-4P0KHCMPS3')).toBe(true);

    expect(readEntries(created['browser']['dataLayer']).at(-1)).toEqual([
      'consent',
      'update',
      { analytics_storage: 'denied' },
    ]);

    expect(created['cookieWrites']).toContain('_ga=; Max-Age=0; Path=/');

    expect(created['cookieWrites']).toContain('_ga_4P0KHCMPS3=; Max-Age=0; Path=/; Domain=.mrjackyliang.github.io');

    expect(created['cookieWrites'].some((write) => write.startsWith('_clck=') || write.startsWith('mrjackyliang-theme='))).toBe(false);

    // A top-level domain such as "io" can never hold the cookie.
    expect(created['cookieWrites'].some((write) => write.endsWith('Domain=.io'))).toBe(false);

    return;
  });

  it('resumes without inserting a second script when granted again', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cleanup: Tests_Lib_Consent_Cleanup = Runner.startGoogleAnalytics(created['browser'], 'G-4P0KHCMPS3');

    cleanup();

    Runner.startGoogleAnalytics(created['browser'], 'G-4P0KHCMPS3');

    expect(created['scripts']).toHaveLength(1);

    expect(Reflect.get(created['browser'], 'ga-disable-G-4P0KHCMPS3')).toBe(false);

    expect(readEntries(created['browser']['dataLayer']).slice(-2)).toEqual([
      [
        'consent',
        'update',
        { analytics_storage: 'granted' },
      ],
      [
        'event',
        'page_view',
      ],
    ]);

    return;
  });

  it('starts through the registered CookieGate handler', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cookieGate: Tests_Lib_Consent_CreateCookieGate_Returns = createCookieGate('ready');

    Reflect.set(created['browser'], 'CookieGate', cookieGate['api']);

    Runner.connect(created['browser']);

    const start: Tests_Lib_Consent_Start = cookieGate['handlers'].get('google_analytics');

    expect(start).toBeTypeOf('function');

    if (start !== undefined) {
      expect(start()).toBeTypeOf('function');
    }

    expect(created['scripts'].map((script) => script['src'])).toEqual([`https://www.googletagmanager.com/gtag/js?id=${Runner['googleAnalyticsId']}`]);

    return;
  });

  return;
});

/**
 * Consent - Microsoft Clarity.
 *
 * Confirms Clarity loads once when granted, withdraws consent when
 * revoked, and grants it again without a second script.
 *
 * @since 1.1.0
 */
describe('Microsoft Clarity', () => {
  it('loads the Clarity tag and queues consent when granted', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();

    Runner.startClarity(created['browser'], 'zjw8yxuvyg');

    expect(created['scripts']).toEqual([{
      async: true,
      src: 'https://www.clarity.ms/tag/zjw8yxuvyg',
    }]);

    expect(readEntries(Reflect.get(created['browser']['clarity'] ?? {}, 'q'))).toEqual([['consent']]);

    return;
  });

  it('withdraws consent and clears only its cookies when revoked', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cleanup: Tests_Lib_Consent_Cleanup = Runner.startClarity(created['browser'], 'zjw8yxuvyg');

    cleanup();

    expect(readEntries(Reflect.get(created['browser']['clarity'] ?? {}, 'q'))).toEqual([
      ['consent'],
      [
        'consent',
        false,
      ],
    ]);

    expect(created['cookieWrites']).toContain('_clck=; Max-Age=0; Path=/');

    expect(created['cookieWrites']).toContain('_clsk=; Max-Age=0; Path=/; Domain=.mrjackyliang.github.io');

    expect(created['cookieWrites'].some((write) => write.startsWith('_ga'))).toBe(false);

    return;
  });

  it('restarts without inserting a second script when granted again', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cleanup: Tests_Lib_Consent_Cleanup = Runner.startClarity(created['browser'], 'zjw8yxuvyg');

    cleanup();

    Runner.startClarity(created['browser'], 'zjw8yxuvyg');

    expect(created['scripts']).toHaveLength(1);

    const entries: Tests_Lib_Consent_Entries = readEntries(Reflect.get(created['browser']['clarity'] ?? {}, 'q'));

    expect(entries).toEqual([
      ['consent'],
      [
        'consent',
        false,
      ],
      ['consent'],
    ]);

    return;
  });

  return;
});

/**
 * Consent - Privacy Choices.
 *
 * Confirms the footer button opens the banner preferences only when the
 * banner is ready, and reports failure so the footer can say so.
 *
 * @since 1.1.0
 */
describe('Privacy choices', () => {
  it('reports failure when the banner is missing, loading, or broken', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const loading: Tests_Lib_Consent_CreateCookieGate_Returns = createCookieGate('pending');

    expect(Runner.openPreferences(created['browser'])).toBe(false);

    Reflect.set(created['browser'], 'CookieGate', loading['api']);

    expect(Runner.openPreferences(created['browser'])).toBe(false);

    expect(loading['opened']['count']).toBe(0);

    // Parsing invalid JSON makes "getState" throw, like a broken banner script.
    Reflect.set(created['browser'], 'CookieGate', {
      getState: () => JSON.parse('{'),
      openPreferences: () => undefined,
    });

    expect(Runner.openPreferences(created['browser'])).toBe(false);

    return;
  });

  it('opens the preferences when the banner is ready', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cookieGate: Tests_Lib_Consent_CreateCookieGate_Returns = createCookieGate('ready');

    Reflect.set(created['browser'], 'CookieGate', cookieGate['api']);

    expect(Runner.openPreferences(created['browser'])).toBe(true);

    expect(cookieGate['opened']['count']).toBe(1);

    return;
  });

  return;
});

/**
 * Consent - Theme.
 *
 * Confirms the banner follows the site's color theme toggle, with the
 * "system" choice handing the banner back to the system setting.
 *
 * @since 1.1.0
 */
describe('Theme', () => {
  it('passes the site theme choice to the banner', () => {
    const created: Tests_Lib_Consent_CreateBrowser_Returns = createBrowser();
    const cookieGate: Tests_Lib_Consent_CreateCookieGate_Returns = createCookieGate('ready');

    Runner.syncTheme(created['browser'], 'dark');

    Reflect.set(created['browser'], 'CookieGate', cookieGate['api']);

    Runner.syncTheme(created['browser'], 'system');

    Runner.syncTheme(created['browser'], 'light');

    Runner.syncTheme(created['browser'], 'dark');

    expect(cookieGate['themes']).toEqual([
      'auto',
      'light',
      'dark',
    ]);

    return;
  });

  return;
});
