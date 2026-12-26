import type {
  Lib_Consent_Browser,
  Lib_Consent_CookieGate,
  Lib_Consent_CookieGate_Cleanup,
  Lib_Consent_CookieGate_Start,
  Lib_Consent_CookieGate_Theme,
  Lib_Consent_ScriptNode,
} from '../../lib/consent.d.ts';

/**
 * Tests - Lib - Consent - Banner.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Consent_Banner_LayoutSource = string;

export type Tests_Lib_Consent_Banner_ScriptTags = string[];

export type Tests_Lib_Consent_Banner_PolicyTagIndex = number;

export type Tests_Lib_Consent_Banner_BannerTagIndex = number;

export type Tests_Lib_Consent_Banner_PolicyTag = string | undefined;

export type Tests_Lib_Consent_Banner_BannerTag = string | undefined;

/**
 * Tests - Lib - Consent - Create Browser.
 *
 * @since 1.1.0
 */
export type Tests_Lib_Consent_CreateBrowser_Scripts = Lib_Consent_ScriptNode[];

export type Tests_Lib_Consent_CreateBrowser_CookieWrites = string[];

export type Tests_Lib_Consent_CreateBrowser_Browser = Lib_Consent_Browser<Lib_Consent_ScriptNode>;

export type Tests_Lib_Consent_CreateBrowser_Returns = {
  browser: Tests_Lib_Consent_CreateBrowser_Browser;
  cookieWrites: Tests_Lib_Consent_CreateBrowser_CookieWrites;
  scripts: Tests_Lib_Consent_CreateBrowser_Scripts;
};

/**
 * Tests - Lib - Consent - Create Cookie Gate.
 *
 * @since 1.1.0
 */
export type Tests_Lib_Consent_CreateCookieGate_Status = string;

export type Tests_Lib_Consent_CreateCookieGate_Handlers = Map<string, Lib_Consent_CookieGate_Start>;

export type Tests_Lib_Consent_CreateCookieGate_Themes = Lib_Consent_CookieGate_Theme[];

export type Tests_Lib_Consent_CreateCookieGate_Opened = {
  count: number;
};

export type Tests_Lib_Consent_CreateCookieGate_Returns = {
  api: Lib_Consent_CookieGate;
  handlers: Tests_Lib_Consent_CreateCookieGate_Handlers;
  opened: Tests_Lib_Consent_CreateCookieGate_Opened;
  themes: Tests_Lib_Consent_CreateCookieGate_Themes;
};

/**
 * Tests - Lib - Consent - Read Entries.
 *
 * @since 1.1.0
 */
export type Tests_Lib_Consent_Queue = unknown[] | undefined;

export type Tests_Lib_Consent_QueueEntry = ArrayLike<unknown>;

export type Tests_Lib_Consent_ReadEntries_Returns = unknown[][];

/**
 * Tests - Lib - Consent - Shared.
 *
 * @since 1.1.0
 */
export type Tests_Lib_Consent_Cleanup = Lib_Consent_CookieGate_Cleanup;

export type Tests_Lib_Consent_Entries = unknown[][];

export type Tests_Lib_Consent_Start = Lib_Consent_CookieGate_Start | undefined;
