import {
  LIB_REGEX_CLARITY_COOKIE,
  LIB_REGEX_GOOGLE_ANALYTICS_COOKIE,
} from './regex.js';

import type {
  Lib_Consent_Browser,
  Lib_Consent_Runner_BannerId,
  Lib_Consent_Runner_BannerScriptUrl_Endpoint,
  Lib_Consent_Runner_BannerScriptUrl_Returns,
  Lib_Consent_Runner_ClarityProjectId,
  Lib_Consent_Runner_ClearCookies_Domains,
  Lib_Consent_Runner_ClearCookies_Labels,
  Lib_Consent_Runner_ClearCookies_Names,
  Lib_Consent_Runner_ClearCookies_Pattern,
  Lib_Consent_Runner_ClearCookies_Returns,
  Lib_Consent_Runner_Connect_CookieGate,
  Lib_Consent_Runner_Connect_Returns,
  Lib_Consent_Runner_Endpoint,
  Lib_Consent_Runner_GoogleAnalyticsId,
  Lib_Consent_Runner_InsertScript_Returns,
  Lib_Consent_Runner_InsertScript_Src,
  Lib_Consent_Runner_OpenPreferences_CookieGate,
  Lib_Consent_Runner_OpenPreferences_Returns,
  Lib_Consent_Runner_PolicyElementId,
  Lib_Consent_Runner_StartClarity_Clarity,
  Lib_Consent_Runner_StartClarity_Existing,
  Lib_Consent_Runner_StartClarity_ProjectId,
  Lib_Consent_Runner_StartClarity_Queue,
  Lib_Consent_Runner_StartClarity_Returns,
  Lib_Consent_Runner_StartGoogleAnalytics_DataLayer,
  Lib_Consent_Runner_StartGoogleAnalytics_DisableKey,
  Lib_Consent_Runner_StartGoogleAnalytics_Existing,
  Lib_Consent_Runner_StartGoogleAnalytics_Gtag,
  Lib_Consent_Runner_StartGoogleAnalytics_MeasurementId,
  Lib_Consent_Runner_StartGoogleAnalytics_Returns,
  Lib_Consent_Runner_SyncTheme_Choice,
  Lib_Consent_Runner_SyncTheme_CookieGate,
  Lib_Consent_Runner_SyncTheme_Returns,
  Lib_Consent_ScriptNode,
} from '../types/lib/consent.d.ts';

/**
 * Lib - Consent.
 *
 * Connects the site to the personal CookieGate banner and loads Google
 * Analytics and Microsoft Clarity only while the banner allows each one.
 *
 * @since 1.1.0
 */
export class Runner {
  /**
   * Lib - Consent - Banner ID.
   *
   * Names the personal banner that the personal documentation sites share.
   * Its tracker keys and regional rules live in the CookieGate config.
   *
   * @since 1.1.0
   */
  public static readonly bannerId: Lib_Consent_Runner_BannerId = 'mrjackyliang-github-io';

  /**
   * Lib - Consent - Clarity Project ID.
   *
   * Names the Microsoft Clarity project that the personal documentation
   * sites already report to, so this site joins the same project.
   *
   * @since 1.1.0
   */
  public static readonly clarityProjectId: Lib_Consent_Runner_ClarityProjectId = 'zjw8yxuvyg';

  /**
   * Lib - Consent - Endpoint.
   *
   * Points to the personal CookieGate Worker. Personal sites use only this
   * origin, never the CBN Ventures Worker.
   *
   * @since 1.1.0
   */
  public static readonly endpoint: Lib_Consent_Runner_Endpoint = 'https://crumbs.liang.casa';

  /**
   * Lib - Consent - Google Analytics ID.
   *
   * Names the GA4 property that the personal documentation sites already
   * report to, so this site joins the same property.
   *
   * @since 1.1.0
   */
  public static readonly googleAnalyticsId: Lib_Consent_Runner_GoogleAnalyticsId = 'G-4P0KHCMPS3';

  /**
   * Lib - Consent - Policy Element ID.
   *
   * Links CookieGate's "data-policy-element" attribute to the inline JSON
   * script that embeds "privacy.md" at build time.
   *
   * @since 1.2.0
   */
  public static readonly policyElementId: Lib_Consent_Runner_PolicyElementId = 'cookiegate-policy';

  /**
   * Lib - Consent - Banner Script URL.
   *
   * Returns the banner script address on the Worker's origin. Any path on
   * the endpoint is dropped because the Worker serves the script at its root.
   *
   * @param {Lib_Consent_Runner_BannerScriptUrl_Endpoint} endpoint - Endpoint.
   *
   * @returns {Lib_Consent_Runner_BannerScriptUrl_Returns}
   *
   * @since 1.1.0
   */
  public static bannerScriptUrl(endpoint: Lib_Consent_Runner_BannerScriptUrl_Endpoint = Runner['endpoint']): Lib_Consent_Runner_BannerScriptUrl_Returns {
    return `${new URL(endpoint).origin}/v1/banner.js`;
  }

  /**
   * Lib - Consent - Connect.
   *
   * Hands both trackers to CookieGate, which starts each one when its tag
   * is allowed and runs the returned cleanup when the visitor turns it off.
   *
   * @param {Lib_Consent_Browser<Node>} browser - Browser.
   *
   * @returns {Lib_Consent_Runner_Connect_Returns}
   *
   * @since 1.1.0
   */
  public static connect<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>): Lib_Consent_Runner_Connect_Returns {
    const cookieGate: Lib_Consent_Runner_Connect_CookieGate = browser['CookieGate'];

    if (cookieGate === undefined || typeof cookieGate['onConsent'] !== 'function') {
      return false;
    }

    cookieGate.onConsent('google_analytics', () => Runner.startGoogleAnalytics(browser, Runner['googleAnalyticsId']));

    cookieGate.onConsent('microsoft_clarity', () => Runner.startClarity(browser, Runner['clarityProjectId']));

    return true;
  }

  /**
   * Lib - Consent - Open Preferences.
   *
   * Opens the banner's privacy choices for the footer button. It fails
   * until the banner is ready, so the footer can ask the visitor to retry.
   *
   * @param {Lib_Consent_Browser<Node>} browser - Browser.
   *
   * @returns {Lib_Consent_Runner_OpenPreferences_Returns}
   *
   * @since 1.1.0
   */
  public static openPreferences<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>): Lib_Consent_Runner_OpenPreferences_Returns {
    try {
      const cookieGate: Lib_Consent_Runner_OpenPreferences_CookieGate = browser['CookieGate'];

      if (
        cookieGate === undefined
        || typeof cookieGate['getState'] !== 'function'
        || typeof cookieGate['openPreferences'] !== 'function'
        || cookieGate.getState()['status'] !== 'ready'
      ) {
        return false;
      }

      cookieGate.openPreferences();

      return true;
    } catch {
      return false;
    }
  }

  /**
   * Lib - Consent - Start Clarity.
   *
   * Loads Microsoft Clarity once and signals consent. The cleanup withdraws
   * consent, which Clarity also uses to clear its cookies.
   *
   * @param {Lib_Consent_Browser<Node>}                 browser   - Browser.
   * @param {Lib_Consent_Runner_StartClarity_ProjectId} projectId - Project id.
   *
   * @returns {Lib_Consent_Runner_StartClarity_Returns}
   *
   * @since 1.1.0
   */
  public static startClarity<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>, projectId: Lib_Consent_Runner_StartClarity_ProjectId): Lib_Consent_Runner_StartClarity_Returns {
    const existing: Lib_Consent_Runner_StartClarity_Existing = browser['clarity'];

    if (existing === undefined) {
      const queue: Lib_Consent_Runner_StartClarity_Queue = [];

      /**
       * Lib - Consent - Start Clarity - Clarity.
       *
       * Queues Clarity commands until the tag loads and replays them.
       * Matches Clarity's own snippet, which queues "arguments" objects.
       *
       * @returns {void}
       *
       * @since 1.1.0
       */
      const clarity: Lib_Consent_Runner_StartClarity_Clarity = function clarity() {
        // eslint-disable-next-line prefer-rest-params
        queue.push(arguments);

        return;
      };

      Reflect.set(clarity, 'q', queue);
      Reflect.set(browser, 'clarity', clarity);

      Runner.#insertScript(browser, `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`);

      clarity('consent');
    } else {
      existing('consent');
    }

    return () => {
      const current: Lib_Consent_Runner_StartClarity_Existing = browser['clarity'];

      if (current !== undefined) {
        current('consent', false);
      }

      Runner.#clearCookies(browser, LIB_REGEX_CLARITY_COOKIE);

      return;
    };
  }

  /**
   * Lib - Consent - Start Google Analytics.
   *
   * Loads gtag.js once with analytics storage granted and ad storage denied.
   * The cleanup sets Google's opt-out flag and clears the "_ga" cookies.
   *
   * @param {Lib_Consent_Browser<Node>}                             browser       - Browser.
   * @param {Lib_Consent_Runner_StartGoogleAnalytics_MeasurementId} measurementId - Measurement id.
   *
   * @returns {Lib_Consent_Runner_StartGoogleAnalytics_Returns}
   *
   * @since 1.1.0
   */
  public static startGoogleAnalytics<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>, measurementId: Lib_Consent_Runner_StartGoogleAnalytics_MeasurementId): Lib_Consent_Runner_StartGoogleAnalytics_Returns {
    const disableKey: Lib_Consent_Runner_StartGoogleAnalytics_DisableKey = `ga-disable-${measurementId}`;

    const existing: Lib_Consent_Runner_StartGoogleAnalytics_Existing = browser['gtag'];

    Reflect.set(browser, disableKey, false);

    if (existing === undefined) {
      const dataLayer: Lib_Consent_Runner_StartGoogleAnalytics_DataLayer = browser['dataLayer'] ?? [];

      /**
       * Lib - Consent - Start Google Analytics - Gtag.
       *
       * Queues gtag commands on the data layer for gtag.js to read.
       * gtag.js reads only "arguments" objects there, never plain arrays.
       *
       * @returns {void}
       *
       * @since 1.1.0
       */
      const gtag: Lib_Consent_Runner_StartGoogleAnalytics_Gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        dataLayer.push(arguments);

        return;
      };

      Reflect.set(browser, 'dataLayer', dataLayer);
      Reflect.set(browser, 'gtag', gtag);

      gtag('consent', 'default', {
        ad_personalization: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        analytics_storage: 'granted',
      });

      gtag('js', new Date());

      Runner.#insertScript(browser, `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`);

      gtag('config', measurementId);
    } else {
      existing('consent', 'update', { analytics_storage: 'granted' });

      existing('event', 'page_view');
    }

    return () => {
      const current: Lib_Consent_Runner_StartGoogleAnalytics_Existing = browser['gtag'];

      Reflect.set(browser, disableKey, true);

      if (current !== undefined) {
        current('consent', 'update', { analytics_storage: 'denied' });
      }

      Runner.#clearCookies(browser, LIB_REGEX_GOOGLE_ANALYTICS_COOKIE);

      return;
    };
  }

  /**
   * Lib - Consent - Sync Theme.
   *
   * Passes the site's color theme choice to the banner so both match.
   * The "system" choice hands the banner back to the system setting.
   *
   * @param {Lib_Consent_Browser<Node>}           browser - Browser.
   * @param {Lib_Consent_Runner_SyncTheme_Choice} choice  - Choice.
   *
   * @returns {Lib_Consent_Runner_SyncTheme_Returns}
   *
   * @since 1.1.0
   */
  public static syncTheme<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>, choice: Lib_Consent_Runner_SyncTheme_Choice): Lib_Consent_Runner_SyncTheme_Returns {
    const cookieGate: Lib_Consent_Runner_SyncTheme_CookieGate = browser['CookieGate'];

    if (cookieGate === undefined || typeof cookieGate['setTheme'] !== 'function') {
      return;
    }

    // "auto" is passed on purpose, so the site toggle always wins over the banner's configured theme.
    cookieGate.setTheme((choice === 'system') ? 'auto' : choice);

    return;
  }

  /**
   * Lib - Consent - Clear Cookies.
   *
   * Expires every cookie whose name matches, on the page host and each
   * parent domain that could hold it, skipping the bare top-level domain.
   *
   * @param {Lib_Consent_Browser<Node>}               browser - Browser.
   * @param {Lib_Consent_Runner_ClearCookies_Pattern} pattern - Pattern.
   *
   * @private
   *
   * @returns {Lib_Consent_Runner_ClearCookies_Returns}
   *
   * @since 1.1.0
   */
  static #clearCookies<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>, pattern: Lib_Consent_Runner_ClearCookies_Pattern): Lib_Consent_Runner_ClearCookies_Returns {
    const names: Lib_Consent_Runner_ClearCookies_Names = browser['document']['cookie'].split(';').map((part) => part.trim().split('=', 1)[0] ?? '').filter((name) => pattern.test(name));
    const labels: Lib_Consent_Runner_ClearCookies_Labels = browser['location']['hostname'].split('.');
    const domains: Lib_Consent_Runner_ClearCookies_Domains = labels.slice(0, -1).map((_label, index) => `.${labels.slice(index).join('.')}`);

    for (const name of names) {
      Reflect.set(browser['document'], 'cookie', `${name}=; Max-Age=0; Path=/`);

      for (const domain of domains) {
        Reflect.set(browser['document'], 'cookie', `${name}=; Max-Age=0; Path=/; Domain=${domain}`);
      }
    }

    return;
  }

  /**
   * Lib - Consent - Insert Script.
   *
   * Adds an async tracker script to the page head. Trackers are inserted
   * only from consent handlers, never from the page markup.
   *
   * @param {Lib_Consent_Browser<Node>}           browser - Browser.
   * @param {Lib_Consent_Runner_InsertScript_Src} src     - Src.
   *
   * @private
   *
   * @returns {Lib_Consent_Runner_InsertScript_Returns}
   *
   * @since 1.1.0
   */
  static #insertScript<Node extends Lib_Consent_ScriptNode>(browser: Lib_Consent_Browser<Node>, src: Lib_Consent_Runner_InsertScript_Src): Lib_Consent_Runner_InsertScript_Returns {
    const script: Node = browser['document'].createElement('script');

    Reflect.set(script, 'async', true);
    Reflect.set(script, 'src', src);

    browser['document']['head'].appendChild(script);

    return;
  }
}
