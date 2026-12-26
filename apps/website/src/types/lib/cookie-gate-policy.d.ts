import type { Shared_CookieGatePolicyPayload } from '../shared.d.ts';

/**
 * Lib - Cookie Gate Policy - Build Payload.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_BuildPayload_RawMarkdown = string;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Returns = Shared_CookieGatePolicyPayload;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Normalized = string;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter_Body = string;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter = {
  body: Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter_Body;
  frontmatterDate: Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter_FrontmatterDate;
  frontmatterTitle: Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter_FrontmatterTitle;
};

export type Lib_CookieGatePolicy_Runner_BuildPayload_Stripped_HeadingTitle = string | undefined;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Stripped_Markdown = string;

export type Lib_CookieGatePolicy_Runner_BuildPayload_Stripped = {
  headingTitle: Lib_CookieGatePolicy_Runner_BuildPayload_Stripped_HeadingTitle;
  markdown: Lib_CookieGatePolicy_Runner_BuildPayload_Stripped_Markdown;
};

export type Lib_CookieGatePolicy_Runner_BuildPayload_Title = string | undefined;

export type Lib_CookieGatePolicy_Runner_BuildPayload_LastUpdated = string | undefined;

/**
 * Lib - Cookie Gate Policy - Extract Body Date.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_Markdown = string;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_Returns = string | undefined;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_LabelPattern = RegExp;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_Lines = string[];

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_ActiveFenceChar = string | undefined;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_ActiveFenceLength = number;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_InHtmlComment = boolean;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_InspectedLines = number;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceToken = string;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceRest = string;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine_InHtmlComment = boolean;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine_VisibleLine = string;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine = {
  inHtmlComment: Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine_InHtmlComment;
  visibleLine: Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine_VisibleLine;
};

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_Trimmed = string;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_LabelMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_RawDateValue = string;

export type Lib_CookieGatePolicy_Runner_ExtractBodyDate_Parsed = string | undefined;

/**
 * Lib - Cookie Gate Policy - Is Valid Calendar Date.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Value = string;

export type Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Returns = boolean;

export type Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Parsed = Date;

/**
 * Lib - Cookie Gate Policy - Load Privacy Policy.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Returns = Shared_CookieGatePolicyPayload;

export type Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Candidates = string[];

export type Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_PolicyPath = string;

export type Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_RawMarkdown = string;

/**
 * Lib - Cookie Gate Policy - Month Map.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_MonthMap = Record<string, string>;

/**
 * Lib - Cookie Gate Policy - Parse Flexible Date.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_RawValue = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Returns = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Cleaned = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_IsoMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_IsoDate = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthFirstPattern = RegExp;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthFirstMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthKey = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthNumber = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayNumber = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_YearNumber = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Candidate = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstPattern = RegExp;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstDayNumber = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMonthKey = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMonthNumber = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstYearNumber = string;

export type Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstCandidate = string;

/**
 * Lib - Cookie Gate Policy - Parse Frontmatter.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Normalized = string;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns_Body = string;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns = {
  body: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns_Body;
  frontmatterDate: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns_FrontmatterDate;
  frontmatterTitle: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns_FrontmatterTitle;
};

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Fields = Map<string, string>;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Body = string;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterBody = string;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_Lines = string[];

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_CloseIndex = number;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_KeyValueMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_FieldValue = string;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_CandidateValue = string | undefined;

export type Lib_CookieGatePolicy_Runner_ParseFrontmatter_ParsedDate = string | undefined;

/**
 * Lib - Cookie Gate Policy - Serialize Payload.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_SerializePayload_Payload = Shared_CookieGatePolicyPayload;

export type Lib_CookieGatePolicy_Runner_SerializePayload_Returns = string;

export type Lib_CookieGatePolicy_Runner_SerializePayload_Raw = string;

/**
 * Lib - Cookie Gate Policy - Strip HTML Comments From Line.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Line = string;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_StartInComment = boolean;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns_InHtmlComment = boolean;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns_VisibleLine = string;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns = {
  inHtmlComment: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns_InHtmlComment;
  visibleLine: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns_VisibleLine;
};

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_InHtmlComment = boolean;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Cursor = number;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_VisibleLine = string;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_CloseIndex = number;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_OpenIndex = number;

export type Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_InlineCloseIndex = number;

/**
 * Lib - Cookie Gate Policy - Strip Leading Heading.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_Body = string;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns_HeadingTitle = string | undefined;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns_Markdown = string;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns = {
  headingTitle: Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns_HeadingTitle;
  markdown: Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns_Markdown;
};

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_Lines = string[];

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_FirstContentIndex = number;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_RawFirstLine = string;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_AtxMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_HeadingText = string;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_NextLine = string | undefined;

export type Lib_CookieGatePolicy_Runner_StripLeadingHeading_HtmlBlockPattern = RegExp;

/**
 * Lib - Cookie Gate Policy - Trim Blank Lines.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_TrimBlankLines_Lines = string[];

export type Lib_CookieGatePolicy_Runner_TrimBlankLines_Returns = string;

export type Lib_CookieGatePolicy_Runner_TrimBlankLines_Start = number;

export type Lib_CookieGatePolicy_Runner_TrimBlankLines_End = number;

/**
 * Lib - Cookie Gate Policy - Trim Trailing Ascii Horizontal.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Value = string;

export type Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Returns = string;

export type Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_End = number;

/**
 * Lib - Cookie Gate Policy - Unquote Scalar.
 *
 * @since 1.2.0
 */
export type Lib_CookieGatePolicy_Runner_UnquoteScalar_RawValue = string;

export type Lib_CookieGatePolicy_Runner_UnquoteScalar_Returns = string;

export type Lib_CookieGatePolicy_Runner_UnquoteScalar_Trimmed = string;
