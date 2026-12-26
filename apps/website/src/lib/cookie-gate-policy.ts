import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  LIB_REGEX_ATX_CLOSING_HASHES,
  LIB_REGEX_ATX_HEADING_LINE,
  LIB_REGEX_BLOCKQUOTE_LINE,
  LIB_REGEX_CALENDAR_DATE,
  LIB_REGEX_ENGLISH_DAY_MONTH_YEAR,
  LIB_REGEX_ENGLISH_MONTH_DAY_YEAR,
  LIB_REGEX_FENCE_MARKER,
  LIB_REGEX_FRONTMATTER_CLOSE,
  LIB_REGEX_FRONTMATTER_KEY_VALUE,
  LIB_REGEX_FRONTMATTER_OPEN,
  LIB_REGEX_HORIZONTAL_WHITESPACE_ONLY,
  LIB_REGEX_HTML_BLOCK_LINE,
  LIB_REGEX_INDENTED_CODE_LINE,
  LIB_REGEX_ISO_DATE_PREFIX,
  LIB_REGEX_LEADING_H1,
  LIB_REGEX_LIST_ITEM_LINE,
  LIB_REGEX_POLICY_BODY_DATE_LABEL,
  LIB_REGEX_SETEXT_H1_UNDERLINE,
  LIB_REGEX_THEMATIC_BREAK_LINE,
  LIB_REGEX_UTF8_BOM,
} from './regex.js';

import type {
  Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter,
  Lib_CookieGatePolicy_Runner_BuildPayload_LastUpdated,
  Lib_CookieGatePolicy_Runner_BuildPayload_Normalized,
  Lib_CookieGatePolicy_Runner_BuildPayload_RawMarkdown,
  Lib_CookieGatePolicy_Runner_BuildPayload_Returns,
  Lib_CookieGatePolicy_Runner_BuildPayload_Stripped,
  Lib_CookieGatePolicy_Runner_BuildPayload_Title,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_ActiveFenceChar,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_ActiveFenceLength,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceMatch,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceRest,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceToken,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_InHtmlComment,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_InspectedLines,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_LabelMatch,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_LabelPattern,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_Lines,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_Markdown,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_Parsed,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_RawDateValue,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_Returns,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine,
  Lib_CookieGatePolicy_Runner_ExtractBodyDate_Trimmed,
  Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Parsed,
  Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Returns,
  Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Value,
  Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Candidates,
  Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_PolicyPath,
  Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_RawMarkdown,
  Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Returns,
  Lib_CookieGatePolicy_Runner_MonthMap,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Candidate,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Cleaned,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstCandidate,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstDayNumber,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMatch,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMonthKey,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMonthNumber,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstPattern,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstYearNumber,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayNumber,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_IsoDate,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_IsoMatch,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthFirstMatch,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthFirstPattern,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthKey,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthNumber,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_RawValue,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Returns,
  Lib_CookieGatePolicy_Runner_ParseFlexibleDate_YearNumber,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_Body,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_CandidateValue,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_CloseIndex,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_Fields,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_FieldValue,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterBody,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterDate,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterTitle,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_KeyValueMatch,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_Lines,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_Normalized,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_ParsedDate,
  Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns,
  Lib_CookieGatePolicy_Runner_SerializePayload_Payload,
  Lib_CookieGatePolicy_Runner_SerializePayload_Raw,
  Lib_CookieGatePolicy_Runner_SerializePayload_Returns,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_CloseIndex,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Cursor,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_InHtmlComment,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_InlineCloseIndex,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Line,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_OpenIndex,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_StartInComment,
  Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_VisibleLine,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_AtxMatch,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_Body,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_FirstContentIndex,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_HeadingText,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_HtmlBlockPattern,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_Lines,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_NextLine,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_RawFirstLine,
  Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns,
  Lib_CookieGatePolicy_Runner_TrimBlankLines_End,
  Lib_CookieGatePolicy_Runner_TrimBlankLines_Lines,
  Lib_CookieGatePolicy_Runner_TrimBlankLines_Returns,
  Lib_CookieGatePolicy_Runner_TrimBlankLines_Start,
  Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_End,
  Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Returns,
  Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Value,
  Lib_CookieGatePolicy_Runner_UnquoteScalar_RawValue,
  Lib_CookieGatePolicy_Runner_UnquoteScalar_Returns,
  Lib_CookieGatePolicy_Runner_UnquoteScalar_Trimmed,
} from '../types/lib/cookie-gate-policy.d.ts';

/**
 * Lib - Cookie Gate Policy.
 *
 * Reads "src/content/privacy.md" at build time and turns it into the
 * declarative JSON payload that CookieGate v2 embeds in its modal.
 *
 * @since 1.2.0
 */
export class Runner {
  /**
   * Lib - Cookie Gate Policy - Month Map.
   *
   * Maps three-letter lowercase English month abbreviations to two-digit ISO
   * month strings so human-readable effective dates normalize cleanly.
   *
   * @private
   *
   * @since 1.2.0
   */
  static readonly #monthMap: Lib_CookieGatePolicy_Runner_MonthMap = {
    jan: '01',
    feb: '02',
    mar: '03',
    apr: '04',
    may: '05',
    jun: '06',
    jul: '07',
    aug: '08',
    sep: '09',
    oct: '10',
    nov: '11',
    dec: '12',
  };

  /**
   * Lib - Cookie Gate Policy - Build Payload.
   *
   * Parses raw privacy policy Markdown into CookieGate v2's declarative
   * object shape, deriving the modal title and "lastUpdated" from the source.
   *
   * @param {Lib_CookieGatePolicy_Runner_BuildPayload_RawMarkdown} rawMarkdown - Raw markdown.
   *
   * @returns {Lib_CookieGatePolicy_Runner_BuildPayload_Returns}
   *
   * @since 1.2.0
   */
  public static buildPayload(rawMarkdown: Lib_CookieGatePolicy_Runner_BuildPayload_RawMarkdown): Lib_CookieGatePolicy_Runner_BuildPayload_Returns {
    const normalized: Lib_CookieGatePolicy_Runner_BuildPayload_Normalized = rawMarkdown
      .replace(LIB_REGEX_UTF8_BOM, '')
      .replaceAll('\r\n', '\n')
      .replaceAll('\r', '\n');
    const frontmatter: Lib_CookieGatePolicy_Runner_BuildPayload_Frontmatter = Runner.parseFrontmatter(normalized);
    const stripped: Lib_CookieGatePolicy_Runner_BuildPayload_Stripped = Runner.stripLeadingHeading(frontmatter['body']);

    if (stripped['markdown'] === '') {
      throw new Error('CookieGate privacy policy Markdown is empty.');
    }

    const title: Lib_CookieGatePolicy_Runner_BuildPayload_Title = frontmatter['frontmatterTitle'] ?? stripped['headingTitle'];
    const lastUpdated: Lib_CookieGatePolicy_Runner_BuildPayload_LastUpdated = frontmatter['frontmatterDate'] ?? Runner.extractBodyDate(stripped['markdown']);

    return {
      ...(title !== undefined) ? { title } : {},
      markdown: stripped['markdown'],
      ...(lastUpdated !== undefined) ? { lastUpdated } : {},
    };
  }

  /**
   * Lib - Cookie Gate Policy - Load Privacy Policy.
   *
   * Loads the site's single-source "src/content/privacy.md" file at build
   * time so the banner popup stays in lockstep with the "/privacy/" page.
   *
   * @returns {Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Returns}
   *
   * @since 1.2.0
   */
  public static loadPrivacyPolicy(): Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Returns {
    const candidates: Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_Candidates = [
      fileURLToPath(new URL('../content/privacy.md', import.meta.url)),
      resolve(process.cwd(), 'src/content/privacy.md'),
      resolve(process.cwd(), 'apps/website/src/content/privacy.md'),
    ];
    const policyPath: Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_PolicyPath = candidates.find((candidate) => existsSync(candidate) === true) ?? resolve(process.cwd(), 'src/content/privacy.md');
    const rawMarkdown: Lib_CookieGatePolicy_Runner_LoadPrivacyPolicy_RawMarkdown = readFileSync(policyPath, 'utf-8');

    return Runner.buildPayload(rawMarkdown);
  }

  /**
   * Lib - Cookie Gate Policy - Serialize Payload.
   *
   * Serializes a policy payload as JSON and escapes every "<" so embedded
   * text can never break out of an inline "<script type="application/json">".
   *
   * @param {Lib_CookieGatePolicy_Runner_SerializePayload_Payload} payload - Payload.
   *
   * @returns {Lib_CookieGatePolicy_Runner_SerializePayload_Returns}
   *
   * @since 1.2.0
   */
  public static serializePayload(payload: Lib_CookieGatePolicy_Runner_SerializePayload_Payload): Lib_CookieGatePolicy_Runner_SerializePayload_Returns {
    const raw: Lib_CookieGatePolicy_Runner_SerializePayload_Raw = JSON.stringify(payload);

    return raw.replaceAll('<', '\\u003c');
  }

  /**
   * Lib - Cookie Gate Policy - Extract Body Date.
   *
   * Scans the opening lines of the Markdown body outside fenced code blocks
   * for an "Effective" or "Last Updated" date and converts it to ISO format.
   *
   * @param {Lib_CookieGatePolicy_Runner_ExtractBodyDate_Markdown} markdown - Markdown.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_ExtractBodyDate_Returns}
   *
   * @since 1.2.0
   */
  private static extractBodyDate(markdown: Lib_CookieGatePolicy_Runner_ExtractBodyDate_Markdown): Lib_CookieGatePolicy_Runner_ExtractBodyDate_Returns {
    const labelPattern: Lib_CookieGatePolicy_Runner_ExtractBodyDate_LabelPattern = new RegExp(LIB_REGEX_POLICY_BODY_DATE_LABEL.source, 'i');
    const lines: Lib_CookieGatePolicy_Runner_ExtractBodyDate_Lines = markdown.split('\n');

    let activeFenceChar: Lib_CookieGatePolicy_Runner_ExtractBodyDate_ActiveFenceChar = undefined;
    let activeFenceLength: Lib_CookieGatePolicy_Runner_ExtractBodyDate_ActiveFenceLength = 0;
    let inHtmlComment: Lib_CookieGatePolicy_Runner_ExtractBodyDate_InHtmlComment = false;
    let inspectedLines: Lib_CookieGatePolicy_Runner_ExtractBodyDate_InspectedLines = 0;

    for (const line of lines) {
      if (inHtmlComment === false) {
        const fenceMatch: Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceMatch = LIB_REGEX_FENCE_MARKER.exec(line);

        if (fenceMatch !== null && fenceMatch[1] !== undefined) {
          const fenceToken: Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceToken = fenceMatch[1];
          const fenceRest: Lib_CookieGatePolicy_Runner_ExtractBodyDate_FenceRest = fenceMatch[2] ?? '';

          if (activeFenceChar === undefined) {
            if (fenceToken[0] !== '`' || fenceRest.includes('`') === false) {
              activeFenceChar = fenceToken[0];
              activeFenceLength = fenceToken.length;
            }
          } else if (
            fenceToken[0] === activeFenceChar
            && fenceToken.length >= activeFenceLength
            && LIB_REGEX_HORIZONTAL_WHITESPACE_ONLY.test(fenceRest) === true
          ) {
            activeFenceChar = undefined;
            activeFenceLength = 0;
          }

          continue;
        }
      }

      if (activeFenceChar !== undefined) {
        continue;
      }

      if (inHtmlComment === false && LIB_REGEX_INDENTED_CODE_LINE.test(line) === true) {
        continue;
      }

      const strippedLine: Lib_CookieGatePolicy_Runner_ExtractBodyDate_StrippedLine = Runner.stripHtmlCommentsFromLine(line, inHtmlComment);

      inHtmlComment = strippedLine['inHtmlComment'];

      const trimmed: Lib_CookieGatePolicy_Runner_ExtractBodyDate_Trimmed = strippedLine['visibleLine'].trim();

      if (trimmed === '') {
        continue;
      }

      inspectedLines += 1;

      if (inspectedLines > 30) {
        break;
      }

      const labelMatch: Lib_CookieGatePolicy_Runner_ExtractBodyDate_LabelMatch = labelPattern.exec(trimmed);

      if (labelMatch !== null && labelMatch[1] !== undefined) {
        let rawDateValue: Lib_CookieGatePolicy_Runner_ExtractBodyDate_RawDateValue = labelMatch[1].trim();

        while (rawDateValue.endsWith('*') === true || rawDateValue.endsWith('_') === true) {
          rawDateValue = rawDateValue.slice(0, -1).trimEnd();
        }

        const parsed: Lib_CookieGatePolicy_Runner_ExtractBodyDate_Parsed = Runner.parseFlexibleDate(rawDateValue);

        if (parsed !== undefined) {
          return parsed;
        }
      }
    }

    return undefined;
  }

  /**
   * Lib - Cookie Gate Policy - Is Valid Calendar Date.
   *
   * Checks that a date matches "YYYY-MM-DD" and represents a real calendar
   * day rather than a rolled-over date such as "2026-02-30".
   *
   * @param {Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Value} value - Value.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Returns}
   *
   * @since 1.2.0
   */
  private static isValidCalendarDate(value: Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Value): Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Returns {
    if (LIB_REGEX_CALENDAR_DATE.test(value) === false) {
      return false;
    }

    const parsed: Lib_CookieGatePolicy_Runner_IsValidCalendarDate_Parsed = new Date(`${value}T00:00:00.000Z`);

    return Number.isNaN(parsed.getTime()) === false && parsed.toISOString().slice(0, 10) === value;
  }

  /**
   * Lib - Cookie Gate Policy - Parse Flexible Date.
   *
   * Converts an ISO "YYYY-MM-DD" value or an English month-name date into a
   * calendar-valid ISO date string for CookieGate's "lastUpdated" field.
   *
   * @param {Lib_CookieGatePolicy_Runner_ParseFlexibleDate_RawValue} rawValue - Raw value.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Returns}
   *
   * @since 1.2.0
   */
  private static parseFlexibleDate(rawValue: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_RawValue): Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Returns {
    const cleaned: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Cleaned = Runner.unquoteScalar(rawValue);
    const isoMatch: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_IsoMatch = LIB_REGEX_ISO_DATE_PREFIX.exec(cleaned);

    if (isoMatch !== null && isoMatch[1] !== undefined) {
      const isoDate: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_IsoDate = isoMatch[1];

      return (Runner.isValidCalendarDate(isoDate) === true) ? isoDate : undefined;
    }

    const monthFirstPattern: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthFirstPattern = new RegExp(LIB_REGEX_ENGLISH_MONTH_DAY_YEAR.source, 'i');
    const monthFirstMatch: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthFirstMatch = monthFirstPattern.exec(cleaned);

    if (
      monthFirstMatch !== null
      && monthFirstMatch[1] !== undefined
      && monthFirstMatch[2] !== undefined
      && monthFirstMatch[3] !== undefined
    ) {
      const monthKey: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthKey = monthFirstMatch[1].slice(0, 3).toLowerCase();
      const monthNumber: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_MonthNumber = Runner.#monthMap[monthKey];
      const dayNumber: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayNumber = monthFirstMatch[2].padStart(2, '0');
      const yearNumber: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_YearNumber = monthFirstMatch[3];

      if (monthNumber !== undefined) {
        const candidate: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_Candidate = `${yearNumber}-${monthNumber}-${dayNumber}`;

        return (Runner.isValidCalendarDate(candidate) === true) ? candidate : undefined;
      }
    }

    const dayFirstPattern: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstPattern = new RegExp(LIB_REGEX_ENGLISH_DAY_MONTH_YEAR.source, 'i');
    const dayFirstMatch: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMatch = dayFirstPattern.exec(cleaned);

    if (
      dayFirstMatch !== null
      && dayFirstMatch[1] !== undefined
      && dayFirstMatch[2] !== undefined
      && dayFirstMatch[3] !== undefined
    ) {
      const dayFirstDayNumber: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstDayNumber = dayFirstMatch[1].padStart(2, '0');
      const dayFirstMonthKey: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMonthKey = dayFirstMatch[2].slice(0, 3).toLowerCase();
      const dayFirstMonthNumber: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstMonthNumber = Runner.#monthMap[dayFirstMonthKey];
      const dayFirstYearNumber: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstYearNumber = dayFirstMatch[3];

      if (dayFirstMonthNumber !== undefined) {
        const dayFirstCandidate: Lib_CookieGatePolicy_Runner_ParseFlexibleDate_DayFirstCandidate = `${dayFirstYearNumber}-${dayFirstMonthNumber}-${dayFirstDayNumber}`;

        return (Runner.isValidCalendarDate(dayFirstCandidate) === true) ? dayFirstCandidate : undefined;
      }
    }

    return undefined;
  }

  /**
   * Lib - Cookie Gate Policy - Parse Frontmatter.
   *
   * Strips an optional leading YAML frontmatter block and reads any title or
   * date field declared there without altering the Markdown body below it.
   *
   * @param {Lib_CookieGatePolicy_Runner_ParseFrontmatter_Normalized} normalized - Normalized.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns}
   *
   * @since 1.2.0
   */
  private static parseFrontmatter(normalized: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Normalized): Lib_CookieGatePolicy_Runner_ParseFrontmatter_Returns {
    const fields: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Fields = new Map();

    let body: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Body = normalized;

    if (LIB_REGEX_FRONTMATTER_OPEN.test(normalized) === true) {
      const frontmatterBody: Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterBody = normalized.replace(LIB_REGEX_FRONTMATTER_OPEN, '');
      const lines: Lib_CookieGatePolicy_Runner_ParseFrontmatter_Lines = frontmatterBody.split('\n');
      const closeIndex: Lib_CookieGatePolicy_Runner_ParseFrontmatter_CloseIndex = lines.findIndex((line) => LIB_REGEX_FRONTMATTER_CLOSE.test(line) === true);

      if (closeIndex !== -1) {
        for (const line of lines.slice(0, closeIndex)) {
          const keyValueMatch: Lib_CookieGatePolicy_Runner_ParseFrontmatter_KeyValueMatch = LIB_REGEX_FRONTMATTER_KEY_VALUE.exec(line);

          if (
            keyValueMatch !== null
            && keyValueMatch[1] !== undefined
            && keyValueMatch[2] !== undefined
          ) {
            const fieldValue: Lib_CookieGatePolicy_Runner_ParseFrontmatter_FieldValue = Runner.unquoteScalar(keyValueMatch[2]);

            if (fieldValue !== '') {
              fields.set(keyValueMatch[1], fieldValue);
            }
          }
        }

        body = lines.slice(closeIndex + 1).join('\n');
      }
    }

    const frontmatterTitle: Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterTitle = fields.get('title');

    let frontmatterDate: Lib_CookieGatePolicy_Runner_ParseFrontmatter_FrontmatterDate = undefined;

    for (const dateKey of [
      'lastUpdated',
      'last_updated',
      'effectiveDate',
      'effective_date',
      'date',
    ]) {
      const candidateValue: Lib_CookieGatePolicy_Runner_ParseFrontmatter_CandidateValue = fields.get(dateKey);

      if (candidateValue !== undefined) {
        const parsedDate: Lib_CookieGatePolicy_Runner_ParseFrontmatter_ParsedDate = Runner.parseFlexibleDate(candidateValue);

        if (parsedDate !== undefined) {
          frontmatterDate = parsedDate;

          break;
        }
      }
    }

    return {
      body,
      frontmatterDate,
      frontmatterTitle,
    };
  }

  /**
   * Lib - Cookie Gate Policy - Strip HTML Comments From Line.
   *
   * Removes single-line and multi-line HTML comments in linear time while
   * tracking comment state across lines for body date extraction.
   *
   * @param {Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Line}           line           - Line.
   * @param {Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_StartInComment} startInComment - Start in comment.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns}
   *
   * @since 1.2.0
   */
  private static stripHtmlCommentsFromLine(
    line: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Line,
    startInComment: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_StartInComment,
  ): Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Returns {
    let inHtmlComment: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_InHtmlComment = startInComment;
    let cursor: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_Cursor = 0;
    let visibleLine: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_VisibleLine = '';

    if (inHtmlComment === true) {
      const closeIndex: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_CloseIndex = line.indexOf('-->');

      if (closeIndex === -1) {
        return {
          inHtmlComment: true,
          visibleLine: '',
        };
      }

      cursor = closeIndex + 3;
      inHtmlComment = false;
    }

    while (cursor < line.length) {
      const openIndex: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_OpenIndex = line.indexOf('<!--', cursor);

      if (openIndex === -1) {
        visibleLine += line.slice(cursor);

        break;
      }

      visibleLine += line.slice(cursor, openIndex);

      const inlineCloseIndex: Lib_CookieGatePolicy_Runner_StripHtmlCommentsFromLine_InlineCloseIndex = line.indexOf('-->', openIndex + 4);

      if (inlineCloseIndex === -1) {
        inHtmlComment = true;

        break;
      }

      cursor = inlineCloseIndex + 3;
    }

    return {
      inHtmlComment,
      visibleLine,
    };
  }

  /**
   * Lib - Cookie Gate Policy - Strip Leading Heading.
   *
   * Drops a leading ATX or Setext level-1 heading from the Markdown body so
   * CookieGate shows the title once in its modal header instead of twice.
   *
   * @param {Lib_CookieGatePolicy_Runner_StripLeadingHeading_Body} body - Body.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns}
   *
   * @since 1.2.0
   */
  private static stripLeadingHeading(body: Lib_CookieGatePolicy_Runner_StripLeadingHeading_Body): Lib_CookieGatePolicy_Runner_StripLeadingHeading_Returns {
    const lines: Lib_CookieGatePolicy_Runner_StripLeadingHeading_Lines = body.split('\n');
    const firstContentIndex: Lib_CookieGatePolicy_Runner_StripLeadingHeading_FirstContentIndex = lines.findIndex((line) => line.trim() !== '');

    if (firstContentIndex === -1) {
      return {
        headingTitle: undefined,
        markdown: '',
      };
    }

    const rawFirstLine: Lib_CookieGatePolicy_Runner_StripLeadingHeading_RawFirstLine = lines[firstContentIndex] ?? '';
    const atxMatch: Lib_CookieGatePolicy_Runner_StripLeadingHeading_AtxMatch = LIB_REGEX_LEADING_H1.exec(rawFirstLine);

    if (atxMatch !== null && atxMatch[1] !== undefined) {
      const headingText: Lib_CookieGatePolicy_Runner_StripLeadingHeading_HeadingText = Runner.trimTrailingAsciiHorizontal(
        Runner.trimTrailingAsciiHorizontal(atxMatch[1]).replace(LIB_REGEX_ATX_CLOSING_HASHES, ''),
      );

      if (headingText !== '' && headingText.split('').every((character) => character === '#') === false) {
        return {
          headingTitle: headingText,
          markdown: Runner.trimBlankLines(lines.slice(firstContentIndex + 1)),
        };
      }
    }

    const nextLine: Lib_CookieGatePolicy_Runner_StripLeadingHeading_NextLine = lines[firstContentIndex + 1];
    const htmlBlockPattern: Lib_CookieGatePolicy_Runner_StripLeadingHeading_HtmlBlockPattern = new RegExp(LIB_REGEX_HTML_BLOCK_LINE.source, 'i');

    if (
      nextLine !== undefined
      && LIB_REGEX_SETEXT_H1_UNDERLINE.test(nextLine) === true
      && LIB_REGEX_INDENTED_CODE_LINE.test(rawFirstLine) === false
      && LIB_REGEX_ATX_HEADING_LINE.test(rawFirstLine) === false
      && LIB_REGEX_FENCE_MARKER.test(rawFirstLine) === false
      && LIB_REGEX_BLOCKQUOTE_LINE.test(rawFirstLine) === false
      && LIB_REGEX_LIST_ITEM_LINE.test(rawFirstLine) === false
      && LIB_REGEX_THEMATIC_BREAK_LINE.test(rawFirstLine) === false
      && htmlBlockPattern.test(rawFirstLine) === false
    ) {
      return {
        headingTitle: rawFirstLine.trim(),
        markdown: Runner.trimBlankLines(lines.slice(firstContentIndex + 2)),
      };
    }

    return {
      headingTitle: undefined,
      markdown: Runner.trimBlankLines(lines),
    };
  }

  /**
   * Lib - Cookie Gate Policy - Trim Blank Lines.
   *
   * Drops only leading and trailing blank lines from a Markdown slice so
   * meaningful indentation on the first remaining content line is preserved.
   *
   * @param {Lib_CookieGatePolicy_Runner_TrimBlankLines_Lines} lines - Lines.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_TrimBlankLines_Returns}
   *
   * @since 1.2.0
   */
  private static trimBlankLines(lines: Lib_CookieGatePolicy_Runner_TrimBlankLines_Lines): Lib_CookieGatePolicy_Runner_TrimBlankLines_Returns {
    let start: Lib_CookieGatePolicy_Runner_TrimBlankLines_Start = 0;
    let end: Lib_CookieGatePolicy_Runner_TrimBlankLines_End = lines.length;

    while (start < end && (lines[start] ?? '').trim() === '') {
      start += 1;
    }

    while (end > start && (lines[end - 1] ?? '').trim() === '') {
      end -= 1;
    }

    return lines.slice(start, end).join('\n');
  }

  /**
   * Lib - Cookie Gate Policy - Trim Trailing Ascii Horizontal.
   *
   * Strips trailing ASCII spaces and tabs in linear time while preserving
   * non-ASCII whitespace such as non-breaking spaces in ATX headings.
   *
   * @param {Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Value} value - Value.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Returns}
   *
   * @since 1.2.0
   */
  private static trimTrailingAsciiHorizontal(value: Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Value): Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_Returns {
    let end: Lib_CookieGatePolicy_Runner_TrimTrailingAsciiHorizontal_End = value.length;

    while (
      end > 0
      && (
        value[end - 1] === ' '
        || value[end - 1] === '\t'
      )
    ) {
      end -= 1;
    }

    return value.slice(0, end);
  }

  /**
   * Lib - Cookie Gate Policy - Unquote Scalar.
   *
   * Trims surrounding whitespace and strips matching single or double quotes
   * around a simple YAML scalar value from policy frontmatter.
   *
   * @param {Lib_CookieGatePolicy_Runner_UnquoteScalar_RawValue} rawValue - Raw value.
   *
   * @private
   *
   * @returns {Lib_CookieGatePolicy_Runner_UnquoteScalar_Returns}
   *
   * @since 1.2.0
   */
  private static unquoteScalar(rawValue: Lib_CookieGatePolicy_Runner_UnquoteScalar_RawValue): Lib_CookieGatePolicy_Runner_UnquoteScalar_Returns {
    const trimmed: Lib_CookieGatePolicy_Runner_UnquoteScalar_Trimmed = rawValue.trim();

    if (trimmed.length >= 2) {
      if (trimmed.startsWith('"') === true && trimmed.endsWith('"') === true) {
        return trimmed.slice(1, -1).trim();
      }

      if (trimmed.startsWith('\'') === true && trimmed.endsWith('\'') === true) {
        return trimmed.slice(1, -1).trim();
      }
    }

    return trimmed;
  }
}
