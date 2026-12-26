/**
 * Lib - Regex - Atx Closing Hashes.
 *
 * Matches a CommonMark closing hash sequence preceded by spaces or tabs on
 * an ATX heading so trailing "#" characters in titles like "C#" stay intact.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_ATX_CLOSING_HASHES = /[ \t]#+$/;

/**
 * Lib - Regex - Atx Heading Line.
 *
 * Matches any CommonMark ATX heading line (1 to 6 hashes, up to 3 leading
 * spaces) so rejected all-hash headings are never promoted to Setext H1.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_ATX_HEADING_LINE = /^ {0,3}#{1,6}(?:[ \t]|$)/;

/**
 * Lib - Regex - Blockquote Line.
 *
 * Matches a CommonMark blockquote opener (up to 3 leading spaces then ">")
 * so blockquotes are never promoted to Setext headings.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_BLOCKQUOTE_LINE = /^ {0,3}>/;

/**
 * Lib - Regex - Calendar Date.
 *
 * Matches a "YYYY-MM-DD" date such as "2026-11-21" in a version entry.
 * The scripts collection rejects any other date format at build time.
 *
 * @since 1.0.0
 */
export const LIB_REGEX_CALENDAR_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Lib - Regex - Clarity Cookie.
 *
 * Matches the "_clck" and "_clsk" cookies that Microsoft Clarity sets.
 * They are cleared when a visitor turns Clarity off in their privacy choices.
 *
 * @since 1.1.0
 */
export const LIB_REGEX_CLARITY_COOKIE = /^_cl(?:ck|sk)$/;

/**
 * Lib - Regex - English Day Month Year.
 *
 * Captures day-first English dates such as "22 December 2026" or "22 Dec 2026"
 * so policy headers can become ISO dates. Apply the "i" flag at the call site.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_ENGLISH_DAY_MONTH_YEAR = /^(\d{1,2})\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{4})\b/;

/**
 * Lib - Regex - English Month Day Year.
 *
 * Captures month-first English dates such as "December 22, 2026" or "Dec 22, 2026"
 * for CookieGate's "lastUpdated" field. Apply the "i" flag at the call site.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_ENGLISH_MONTH_DAY_YEAR = /^(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2}),?\s+(\d{4})\b/;

/**
 * Lib - Regex - Fence Marker.
 *
 * Matches the opening or closing fence of a Markdown code block so date
 * extraction skips examples inside backtick or tilde fences.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_FENCE_MARKER = /^ {0,3}(`{3,}(?!`)|~{3,}(?!~))([^\r\n]*)$/;

/**
 * Lib - Regex - Frontmatter Close.
 *
 * Matches the closing "---" or "..." delimiter line of a YAML frontmatter
 * block at the top of a Markdown policy file.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_FRONTMATTER_CLOSE = /^(?:---|\.\.\.)[ \t]*$/;

/**
 * Lib - Regex - Frontmatter Key Value.
 *
 * Captures a top-level YAML key and scalar value from a frontmatter line so
 * optional policy titles and dates can be read without a YAML dependency.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_FRONTMATTER_KEY_VALUE = /^([A-Za-z_][A-Za-z0-9_-]*)[ \t]*:([^\r\n]*)$/;

/**
 * Lib - Regex - Frontmatter Open.
 *
 * Matches the opening "---" delimiter line of a YAML frontmatter block at
 * the start of a normalized Markdown document.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_FRONTMATTER_OPEN = /^---[ \t]*\n/;

/**
 * Lib - Regex - Google Analytics Cookie.
 *
 * Matches the "_ga" cookie and the per-property "_ga_<id>" cookies.
 * They are cleared when a visitor turns Google Analytics off.
 *
 * @since 1.1.0
 */
export const LIB_REGEX_GOOGLE_ANALYTICS_COOKIE = /^_ga(?:_[A-Za-z0-9]+)?$/;

/**
 * Lib - Regex - Horizontal Whitespace Only.
 *
 * Matches a string containing only ASCII spaces or tabs so CommonMark fence
 * closings reject non-ASCII whitespace such as non-breaking spaces.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_HORIZONTAL_WHITESPACE_ONLY = /^[ \t]*$/;

/**
 * Lib - Regex - HTML Block Line.
 *
 * Matches CommonMark HTML block openers (comments, declarations, CDATA, or
 * block-level tags) so inline HTML and autolinks remain valid Setext titles.
 * Apply the "i" flag at the call site.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_HTML_BLOCK_LINE = /^ {0,3}(?:<!--|<\?|<!\[CDATA\[|<![A-Za-z]|<(?:pre|script|style|textarea)(?:[ \t>]|$)|<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:[ \t]|\/?>|$))/;

/**
 * Lib - Regex - Indented Code Line.
 *
 * Matches a line starting with 4 spaces or 0 to 3 spaces followed by a tab
 * so CommonMark indented code blocks are skipped for headings and dates.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_INDENTED_CODE_LINE = /^(?: {4}| {0,3}\t)/;

/**
 * Lib - Regex - Iso Date Prefix.
 *
 * Captures a leading "YYYY-MM-DD" date from an exact ISO date or valid
 * ISO-8601 datetime string with bounded time and timezone offset components.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_ISO_DATE_PREFIX = /^(\d{4}-\d{2}-\d{2})(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?)?$/;

/**
 * Lib - Regex - Leading H1.
 *
 * Matches a level-1 ATX Markdown heading and captures its text so CookieGate
 * receives the title once in its modal header instead of twice.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_LEADING_H1 = /^ {0,3}#[ \t]+([^\r\n \t][^\r\n]*)$/;

/**
 * Lib - Regex - List Item Line.
 *
 * Matches a CommonMark bullet or ordered list item opener so list items are
 * never promoted to Setext headings.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_LIST_ITEM_LINE = /^ {0,3}(?:[-+*]|\d{1,9}[.)])(?:[ \t]|$)/;

/**
 * Lib - Regex - Policy Body Date Label.
 *
 * Matches an opening "Effective", "Effective Date", or "Last Updated" line
 * with optional emphasis and colon. Apply the "i" flag at the call site.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_POLICY_BODY_DATE_LABEL = /^(?:\*{1,2}|_)?(?:last[ \t]+updated|effective(?:[ \t]+date)?)(?:\*{1,2}|_)?(?:[ \t]*:(?:[ \t]*(?:\*{1,2}|_))?[ \t]*|[ \t]+(?:(?:\*{1,2}|_)[ \t]*)?)([^\r\n \t*_][^\r\n]*)$/;

/**
 * Lib - Regex - Script JSON Suffix.
 *
 * Matches the trailing "/script.json" of a script metadata file path.
 * Removing it turns the path into the "<category>/<slug>" entry ID.
 *
 * @since 1.0.0
 */
export const LIB_REGEX_SCRIPT_JSON_SUFFIX = /\/script\.json$/;

/**
 * Lib - Regex - Semantic Version.
 *
 * Matches a plain "major.minor.patch" version folder name such as "1.0.0".
 * Script version folders and version entries both follow this shape.
 *
 * @since 1.0.0
 */
export const LIB_REGEX_SEMANTIC_VERSION = /^(\d+)\.(\d+)\.(\d+)$/;

/**
 * Lib - Regex - Setext H1 Underline.
 *
 * Matches a Setext level-1 heading underline ("===") so a leading Setext
 * title such as "privacy.md" can move cleanly into the modal header.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_SETEXT_H1_UNDERLINE = /^ {0,3}=+[ \t]*$/;

/**
 * Lib - Regex - Thematic Break Line.
 *
 * Matches a CommonMark thematic break ("---", "___", "***") so horizontal
 * rules are never promoted to Setext headings.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_THEMATIC_BREAK_LINE = /^ {0,3}(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/;

/**
 * Lib - Regex - Utf8 Bom.
 *
 * Matches a leading UTF-8 byte order mark at the start of a Markdown file
 * so frontmatter and heading detection see clean text.
 *
 * @since 1.2.0
 */
export const LIB_REGEX_UTF8_BOM = /^\uFEFF/;
