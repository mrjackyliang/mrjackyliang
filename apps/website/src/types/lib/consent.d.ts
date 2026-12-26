import type { Shared_ThemeChoice } from '../shared.d.ts';

/**
 * Lib - Consent - Script Node.
 *
 * @since 1.1.0
 */
export type Lib_Consent_ScriptNode_Async = boolean;

export type Lib_Consent_ScriptNode_Src = string;

export type Lib_Consent_ScriptNode = {
  async: Lib_Consent_ScriptNode_Async;
  src: Lib_Consent_ScriptNode_Src;
};

/**
 * Lib - Consent - Cookie Gate.
 *
 * @since 1.1.0
 */
export type Lib_Consent_CookieGate_Cleanup = () => void;

export type Lib_Consent_CookieGate_Start = () => Lib_Consent_CookieGate_Cleanup;

export type Lib_Consent_CookieGate_State_Status = string;

export type Lib_Consent_CookieGate_State = {
  status: Lib_Consent_CookieGate_State_Status;
};

export type Lib_Consent_CookieGate_Theme = 'auto' | 'light' | 'dark';

export type Lib_Consent_CookieGate = {
  getState?: () => Lib_Consent_CookieGate_State;
  onConsent?: (tag: string, start: Lib_Consent_CookieGate_Start) => void;
  openPreferences?: () => void;
  setTheme?: (theme: Lib_Consent_CookieGate_Theme) => void;
};

/**
 * Lib - Consent - Browser.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Browser_Document_Cookie = string;

export type Lib_Consent_Browser_Document_Head<Node extends Lib_Consent_ScriptNode> = {
  appendChild: (node: Node) => unknown;
};

export type Lib_Consent_Browser_Document<Node extends Lib_Consent_ScriptNode> = {
  cookie: Lib_Consent_Browser_Document_Cookie;
  createElement: (tagName: 'script') => Node;
  head: Lib_Consent_Browser_Document_Head<Node>;
};

export type Lib_Consent_Browser_Location_Hostname = string;

export type Lib_Consent_Browser_Location = {
  hostname: Lib_Consent_Browser_Location_Hostname;
};

export type Lib_Consent_Browser_Command = (...args: unknown[]) => void;

export type Lib_Consent_Browser_ClarityQueue = unknown[];

export type Lib_Consent_Browser_Clarity = Lib_Consent_Browser_Command & {
  q?: Lib_Consent_Browser_ClarityQueue;
};

export type Lib_Consent_Browser_DataLayer = unknown[];

export type Lib_Consent_Browser<Node extends Lib_Consent_ScriptNode> = {
  CookieGate?: Lib_Consent_CookieGate | undefined;
  clarity?: Lib_Consent_Browser_Clarity | undefined;
  dataLayer?: Lib_Consent_Browser_DataLayer | undefined;
  document: Lib_Consent_Browser_Document<Node>;
  gtag?: Lib_Consent_Browser_Command | undefined;
  location: Lib_Consent_Browser_Location;
};

/**
 * Lib - Consent - Banner ID.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_BannerId = string;

/**
 * Lib - Consent - Banner Script Url.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_BannerScriptUrl_Endpoint = string;

export type Lib_Consent_Runner_BannerScriptUrl_Returns = string;

/**
 * Lib - Consent - Clarity Project ID.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_ClarityProjectId = string;

/**
 * Lib - Consent - Clear Cookies.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_ClearCookies_Pattern = RegExp;

export type Lib_Consent_Runner_ClearCookies_Returns = void;

export type Lib_Consent_Runner_ClearCookies_Names = string[];

export type Lib_Consent_Runner_ClearCookies_Labels = string[];

export type Lib_Consent_Runner_ClearCookies_Domains = string[];

/**
 * Lib - Consent - Connect.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_Connect_Returns = boolean;

export type Lib_Consent_Runner_Connect_CookieGate = Lib_Consent_CookieGate | undefined;

/**
 * Lib - Consent - Endpoint.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_Endpoint = string;

/**
 * Lib - Consent - Google Analytics ID.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_GoogleAnalyticsId = string;

/**
 * Lib - Consent - Insert Script.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_InsertScript_Src = string;

export type Lib_Consent_Runner_InsertScript_Returns = void;

/**
 * Lib - Consent - Open Preferences.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_OpenPreferences_Returns = boolean;

export type Lib_Consent_Runner_OpenPreferences_CookieGate = Lib_Consent_CookieGate | undefined;

/**
 * Lib - Consent - Policy Element ID.
 *
 * @since 1.2.0
 */
export type Lib_Consent_Runner_PolicyElementId = string;

/**
 * Lib - Consent - Start Clarity.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_StartClarity_ProjectId = string;

export type Lib_Consent_Runner_StartClarity_Returns = Lib_Consent_CookieGate_Cleanup;

export type Lib_Consent_Runner_StartClarity_Queue = Lib_Consent_Browser_ClarityQueue;

export type Lib_Consent_Runner_StartClarity_Clarity = Lib_Consent_Browser_Clarity;

export type Lib_Consent_Runner_StartClarity_Existing = Lib_Consent_Browser_Clarity | undefined;

/**
 * Lib - Consent - Start Google Analytics.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_StartGoogleAnalytics_MeasurementId = string;

export type Lib_Consent_Runner_StartGoogleAnalytics_Returns = Lib_Consent_CookieGate_Cleanup;

export type Lib_Consent_Runner_StartGoogleAnalytics_DataLayer = Lib_Consent_Browser_DataLayer;

export type Lib_Consent_Runner_StartGoogleAnalytics_DisableKey = string;

export type Lib_Consent_Runner_StartGoogleAnalytics_Existing = Lib_Consent_Browser_Command | undefined;

export type Lib_Consent_Runner_StartGoogleAnalytics_Gtag = Lib_Consent_Browser_Command;

/**
 * Lib - Consent - Sync Theme.
 *
 * @since 1.1.0
 */
export type Lib_Consent_Runner_SyncTheme_Choice = Shared_ThemeChoice;

export type Lib_Consent_Runner_SyncTheme_Returns = void;

export type Lib_Consent_Runner_SyncTheme_CookieGate = Lib_Consent_CookieGate | undefined;
