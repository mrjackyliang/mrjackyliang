import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner } from '../../src/lib/cookie-gate-policy.js';
import {
  LIB_REGEX_CALENDAR_DATE,
  LIB_REGEX_FENCE_MARKER,
} from '../../src/lib/regex.js';

import type {
  Tests_Lib_CookieGatePolicy_BuildPayload_AtxBacktrackResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_AtxResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_AtxStartedAt,
  Tests_Lib_CookieGatePolicy_BuildPayload_AutolinkSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_BlockquoteSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_BodyDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_BreakSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_ClosedFenceDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_CommentSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_CrResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_CSharpClosingResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_CSharpResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_DayFirstResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_DivBannerSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_FenceBacktrackMatch,
  Tests_Lib_CookieGatePolicy_BuildPayload_FencedCommentOpenerResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_FencedResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_FenceStartedAt,
  Tests_Lib_CookieGatePolicy_BuildPayload_FrontmatterResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_HtmlSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_IndentedAtxResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_IndentedBodyResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_IndentedDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_IndentedFenceResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_IndentedSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_IneligibleSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_InfoFenceResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_InlineHtmlSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_InvalidDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_InvalidTimeDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_LeapDayResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_ListSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_LongWhitespace,
  Tests_Lib_CookieGatePolicy_BuildPayload_MixedTabDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_MixedTabSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_MultiLineCommentResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_NbspAtxResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_NbspFenceResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_OverIndentedSetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_PlainResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_SetextResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_SingleLineCommentResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_StartedAt,
  Tests_Lib_CookieGatePolicy_BuildPayload_TrailingTrashDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_ValidIsoDatetimeResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_ValidPlainIsoDateResult,
  Tests_Lib_CookieGatePolicy_BuildPayload_WhitespaceResult,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_CwdSpy,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_DecoyDir,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_DecoyPayload,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_ExpectedTitle,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_LoaderSource,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_OriginalCwd,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_ParsedDate,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_Payload,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_RawMarkdown,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_RepoRoot,
  Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_RootPayload,
  Tests_Lib_CookieGatePolicy_SerializePayload_Loaded,
  Tests_Lib_CookieGatePolicy_SerializePayload_Parsed,
  Tests_Lib_CookieGatePolicy_SerializePayload_Payload,
  Tests_Lib_CookieGatePolicy_SerializePayload_Serialized,
} from '../../src/types/tests/lib/cookie-gate-policy.d.ts';

/**
 * Cookie Gate Policy - Privacy Policy File.
 *
 * Confirms the declarative CookieGate payload is built directly from
 * "src/content/privacy.md" without hardcoded dates or duplicate body text.
 *
 * @since 1.2.0
 */
describe('Privacy policy file', () => {
  it('loads the CookieGate v2 payload directly from privacy.md', () => {
    const rawMarkdown: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_RawMarkdown = readFileSync(new URL('../../src/content/privacy.md', import.meta.url), 'utf-8');
    const payload: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_Payload = Runner.loadPrivacyPolicy();
    const expectedTitle: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_ExpectedTitle = (rawMarkdown.split('\n')[0] ?? '').trim();

    expect(Object.keys(payload).sort()).toEqual([
      'lastUpdated',
      'markdown',
      'title',
    ]);

    expect(payload['title']).toBe(expectedTitle);

    expect(payload['lastUpdated']).toMatch(LIB_REGEX_CALENDAR_DATE);

    expect(payload['lastUpdated']).toBe('2026-12-29');

    if (payload['lastUpdated'] !== undefined) {
      const parsedDate: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_ParsedDate = new Date(`${payload['lastUpdated']}T00:00:00.000Z`);

      expect(parsedDate.toISOString().slice(0, 10)).toBe(payload['lastUpdated']);
    }

    expect(payload['markdown'].startsWith(expectedTitle)).toBe(false);

    expect(payload['markdown']).toContain('privacy@liang.casa');

    expect(payload['markdown']).toContain('## Cookie Choices');

    expect(payload['markdown']).not.toContain('is used only to improve the documentation');

    expect(payload['markdown']).toContain('Microsoft Clarity and Microsoft Advertising');

    expect(payload['markdown']).toContain('independent controller');

    expect(payload['markdown']).toContain('site optimization, fraud and security purposes, and advertising');

    expect(payload['markdown']).toContain('records the default for your region');

    expect(payload['markdown']).toContain('localStorage');

    expect(payload['markdown']).toContain('policy_version');

    expect(rawMarkdown).toContain(payload['markdown']);

    return;
  });

  it('resolves privacy.md even when process.cwd() is the repository root', () => {
    const originalCwd: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_OriginalCwd = process.cwd();
    const repoRoot: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_RepoRoot = resolve(originalCwd, '../..');
    const payload: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_Payload = Runner.loadPrivacyPolicy();
    const cwdSpy: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(repoRoot);

    try {
      const rootPayload: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_RootPayload = Runner.loadPrivacyPolicy();

      expect(rootPayload).toEqual(payload);
    } finally {
      cwdSpy.mockRestore();
    }

    return;
  });

  it('prefers the canonical module-relative privacy.md over a conflicting cwd file', () => {
    const decoyDir: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_DecoyDir = mkdtempSync(join(tmpdir(), 'mrjackyliang-policy-decoy-'));
    const payload: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_Payload = Runner.loadPrivacyPolicy();
    const cwdSpy: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(decoyDir);

    try {
      mkdirSync(join(decoyDir, 'src/content'), { recursive: true });
      writeFileSync(join(decoyDir, 'src/content/privacy.md'), [
        '# Decoy Policy',
        '',
        'Decoy body.',
      ].join('\n'), 'utf-8');

      const decoyPayload: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_DecoyPayload = Runner.loadPrivacyPolicy();

      expect(decoyPayload).toEqual(payload);
    } finally {
      cwdSpy.mockRestore();

      rmSync(decoyDir, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('keeps the policy loader free of hardcoded dates and policy copy', () => {
    const loaderSource: Tests_Lib_CookieGatePolicy_PrivacyPolicyFile_LoaderSource = readFileSync(new URL('../../src/lib/cookie-gate-policy.ts', import.meta.url), 'utf-8');

    expect(loaderSource).not.toContain('2026-12-22');

    expect(loaderSource).not.toContain('December 22, 2026');

    expect(loaderSource).not.toContain('privacy@liang.casa');

    return;
  });

  return;
});

/**
 * Cookie Gate Policy - Build Payload.
 *
 * Confirms frontmatter, headings, date formats, fenced code blocks, and
 * invalid inputs follow CookieGate v2 declarative policy rules.
 *
 * @since 1.2.0
 */
describe('Build payload', () => {
  it('strips UTF-8 BOM, normalizes CRLF and CR, parses frontmatter, and drops ATX H1', () => {
    const frontmatterResult: Tests_Lib_CookieGatePolicy_BuildPayload_FrontmatterResult = Runner.buildPayload([
      '\uFEFF---',
      'title: "Custom Policy"',
      'effective_date: 2026-12-22T00:00:00Z',
      '---',
      '',
      '# Ignored Heading ###',
      '',
      'Policy body paragraph.',
    ].join('\r\n'));
    const crResult: Tests_Lib_CookieGatePolicy_BuildPayload_CrResult = Runner.buildPayload([
      'Privacy Policy',
      '==============',
      '',
      '_Effective December 22, 2026_',
      '',
      'Standalone CR body.',
    ].join('\r'));

    expect(frontmatterResult).toEqual({
      title: 'Custom Policy',
      markdown: 'Policy body paragraph.',
      lastUpdated: '2026-12-22',
    });

    expect(crResult).toEqual({
      title: 'Privacy Policy',
      markdown: [
        '_Effective December 22, 2026_',
        '',
        'Standalone CR body.',
      ].join('\n'),
      lastUpdated: '2026-12-22',
    });

    return;
  });

  it('derives title from ATX or Setext H1 and parses English and ISO body dates', () => {
    const atxResult: Tests_Lib_CookieGatePolicy_BuildPayload_AtxResult = Runner.buildPayload([
      '# Site Privacy Notice ###',
      '',
      '**Last Updated:** 2026-11-05',
      '',
      'We keep data minimal.',
    ].join('\n'));
    const setextResult: Tests_Lib_CookieGatePolicy_BuildPayload_SetextResult = Runner.buildPayload([
      'Privacy Policy',
      '==============',
      '',
      '_Effective December 22, 2026_',
      '',
      'Body text.',
    ].join('\n'));
    const dayFirstResult: Tests_Lib_CookieGatePolicy_BuildPayload_DayFirstResult = Runner.buildPayload([
      '---',
      'date: \'16 Oct 2026\'',
      '...',
      '',
      'Day-first frontmatter date.',
    ].join('\n'));
    const bodyDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_BodyDateResult = Runner.buildPayload([
      '**Effective Date**: 9 Jan 2026',
      '',
      'Day-first body date.',
    ].join('\n'));
    const leapDayResult: Tests_Lib_CookieGatePolicy_BuildPayload_LeapDayResult = Runner.buildPayload([
      '---',
      'lastUpdated: 2024-02-29',
      '---',
      '',
      'Valid leap day.',
    ].join('\n'));

    expect(atxResult).toEqual({
      title: 'Site Privacy Notice',
      markdown: [
        '**Last Updated:** 2026-11-05',
        '',
        'We keep data minimal.',
      ].join('\n'),
      lastUpdated: '2026-11-05',
    });

    expect(setextResult).toEqual({
      title: 'Privacy Policy',
      markdown: [
        '_Effective December 22, 2026_',
        '',
        'Body text.',
      ].join('\n'),
      lastUpdated: '2026-12-22',
    });

    expect(dayFirstResult).toEqual({
      markdown: 'Day-first frontmatter date.',
      lastUpdated: '2026-10-16',
    });

    expect(bodyDateResult).toEqual({
      markdown: [
        '**Effective Date**: 9 Jan 2026',
        '',
        'Day-first body date.',
      ].join('\n'),
      lastUpdated: '2026-01-09',
    });

    expect(leapDayResult).toEqual({
      markdown: 'Valid leap day.',
      lastUpdated: '2024-02-29',
    });

    return;
  });

  it('follows CommonMark rules for ATX closing hashes, Setext indent, and closing fences', () => {
    const cSharpResult: Tests_Lib_CookieGatePolicy_BuildPayload_CSharpResult = Runner.buildPayload([
      '# C#',
      '',
      'Body.',
    ].join('\n'));
    const cSharpClosingResult: Tests_Lib_CookieGatePolicy_BuildPayload_CSharpClosingResult = Runner.buildPayload([
      '# C# ###',
      '',
      'Body.',
    ].join('\n'));
    const nbspAtxResult: Tests_Lib_CookieGatePolicy_BuildPayload_NbspAtxResult = Runner.buildPayload([
      '# Notice ###\u00A0',
      '',
      'Body.',
    ].join('\n'));
    const indentedSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_IndentedSetextResult = Runner.buildPayload([
      'Privacy Policy',
      '   ===',
      '',
      'Indented Setext body.',
    ].join('\n'));
    const overIndentedSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_OverIndentedSetextResult = Runner.buildPayload([
      'Not A Heading',
      '    ===',
      '',
      'Four spaces is not a Setext underline.',
    ].join('\n'));
    const mixedTabSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_MixedTabSetextResult = Runner.buildPayload([
      ' \tNotice',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const blockquoteSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_BlockquoteSetextResult = Runner.buildPayload([
      '> Notice',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const listSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_ListSetextResult = Runner.buildPayload([
      '- Notice',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const breakSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_BreakSetextResult = Runner.buildPayload([
      '---',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const htmlSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_HtmlSetextResult = Runner.buildPayload([
      '<div>Notice</div>',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const infoFenceResult: Tests_Lib_CookieGatePolicy_BuildPayload_InfoFenceResult = Runner.buildPayload([
      '```md',
      '```ts',
      'Last Updated: 2026-01-01',
      '```',
      '',
      'Real body without a date.',
    ].join('\n'));
    const nbspFenceResult: Tests_Lib_CookieGatePolicy_BuildPayload_NbspFenceResult = Runner.buildPayload([
      '```md',
      '```\u00A0',
      'Last Updated: 2026-01-02',
      '```',
      '',
      'Body without a date.',
    ].join('\n'));
    const closedFenceDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_ClosedFenceDateResult = Runner.buildPayload([
      '```md',
      'Last Updated: 2026-01-01',
      '```   ',
      '',
      'Last Updated: 2026-12-22',
    ].join('\n'));
    const indentedAtxResult: Tests_Lib_CookieGatePolicy_BuildPayload_IndentedAtxResult = Runner.buildPayload([
      '    # Indented Code',
      '',
      'Body.',
    ].join('\n'));
    const indentedFenceResult: Tests_Lib_CookieGatePolicy_BuildPayload_IndentedFenceResult = Runner.buildPayload([
      '    ```md',
      'Last Updated: 2026-12-22',
    ].join('\n'));
    const indentedDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_IndentedDateResult = Runner.buildPayload([
      '    Last Updated: 2026-01-01',
      '',
      'Body.',
    ].join('\n'));
    const mixedTabDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_MixedTabDateResult = Runner.buildPayload([
      ' \tLast Updated: 2026-01-01',
      '',
      'Body.',
    ].join('\n'));
    const ineligibleSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_IneligibleSetextResult = Runner.buildPayload([
      '# ###',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const indentedBodyResult: Tests_Lib_CookieGatePolicy_BuildPayload_IndentedBodyResult = Runner.buildPayload([
      '# Title',
      '',
      '    codeLine()',
    ].join('\n'));

    expect(cSharpResult).toEqual({
      title: 'C#',
      markdown: 'Body.',
    });

    expect(cSharpClosingResult).toEqual({
      title: 'C#',
      markdown: 'Body.',
    });

    expect(nbspAtxResult).toEqual({
      title: 'Notice ###\u00A0',
      markdown: 'Body.',
    });

    expect(indentedSetextResult).toEqual({
      title: 'Privacy Policy',
      markdown: 'Indented Setext body.',
    });

    expect('title' in overIndentedSetextResult).toBe(false);

    expect('title' in mixedTabSetextResult).toBe(false);

    expect('title' in blockquoteSetextResult).toBe(false);

    expect('title' in listSetextResult).toBe(false);

    expect('title' in breakSetextResult).toBe(false);

    expect('title' in htmlSetextResult).toBe(false);

    expect('lastUpdated' in infoFenceResult).toBe(false);

    expect('lastUpdated' in nbspFenceResult).toBe(false);

    expect(closedFenceDateResult['lastUpdated']).toBe('2026-12-22');

    expect('title' in indentedAtxResult).toBe(false);

    expect(indentedAtxResult['markdown']).toBe([
      '    # Indented Code',
      '',
      'Body.',
    ].join('\n'));

    expect(indentedFenceResult['lastUpdated']).toBe('2026-12-22');

    expect('lastUpdated' in indentedDateResult).toBe(false);

    expect('lastUpdated' in mixedTabDateResult).toBe(false);

    expect('title' in ineligibleSetextResult).toBe(false);

    expect(indentedBodyResult).toEqual({
      title: 'Title',
      markdown: '    codeLine()',
    });

    return;
  });

  it('avoids quadratic backtracking on long whitespace with Unicode line separators', () => {
    const longWhitespace: Tests_Lib_CookieGatePolicy_BuildPayload_LongWhitespace = ' '.repeat(20000);
    const startedAt: Tests_Lib_CookieGatePolicy_BuildPayload_StartedAt = Date.now();
    const whitespaceResult: Tests_Lib_CookieGatePolicy_BuildPayload_WhitespaceResult = Runner.buildPayload([
      '---',
      `title:${longWhitespace}\u2028`,
      '---',
      '',
      `#${longWhitespace}\u2028`,
      '',
      `Effective${longWhitespace}\u2029`,
      '',
      'Body after adversarial whitespace.',
    ].join('\n'));

    expect(Date.now() - startedAt).toBeLessThan(200);

    expect(whitespaceResult['markdown']).toContain('Body after adversarial whitespace.');

    const atxStartedAt: Tests_Lib_CookieGatePolicy_BuildPayload_AtxStartedAt = Date.now();
    const atxBacktrackResult: Tests_Lib_CookieGatePolicy_BuildPayload_AtxBacktrackResult = Runner.buildPayload([
      `# A${longWhitespace}B`,
      '',
      'Body.',
    ].join('\n'));

    expect(Date.now() - atxStartedAt).toBeLessThan(200);

    expect(atxBacktrackResult['title']).toBe(`A${longWhitespace}B`);

    const fenceStartedAt: Tests_Lib_CookieGatePolicy_BuildPayload_FenceStartedAt = Date.now();
    const fenceBacktrackMatch: Tests_Lib_CookieGatePolicy_BuildPayload_FenceBacktrackMatch = LIB_REGEX_FENCE_MARKER.exec(`${'`'.repeat(30000)}\n`);

    expect(Date.now() - fenceStartedAt).toBeLessThan(200);

    expect(fenceBacktrackMatch).toBeNull();

    return;
  });

  it('ignores dates inside fenced code blocks and omits invalid or missing metadata', () => {
    const fencedResult: Tests_Lib_CookieGatePolicy_BuildPayload_FencedResult = Runner.buildPayload([
      '```md',
      'Last Updated: 2026-01-01',
      '```',
      '',
      '~~~',
      'Effective December 22, 2026',
      '~~~',
      '',
      'Plain body without a date.',
    ].join('\n'));
    const invalidDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_InvalidDateResult = Runner.buildPayload([
      '---',
      'lastUpdated: 2025-02-29',
      '---',
      '',
      '_Effective February 30, 2026_',
      '',
      'Body with invalid calendar dates.',
    ].join('\n'));
    const plainResult: Tests_Lib_CookieGatePolicy_BuildPayload_PlainResult = Runner.buildPayload('Effective privacy practices keep data minimal.');

    expect(fencedResult).toEqual({
      markdown: [
        '```md',
        'Last Updated: 2026-01-01',
        '```',
        '',
        '~~~',
        'Effective December 22, 2026',
        '~~~',
        '',
        'Plain body without a date.',
      ].join('\n'),
    });

    expect('lastUpdated' in fencedResult).toBe(false);

    expect('title' in fencedResult).toBe(false);

    expect('lastUpdated' in invalidDateResult).toBe(false);

    expect('lastUpdated' in plainResult).toBe(false);

    expect(plainResult).toEqual({
      markdown: 'Effective privacy practices keep data minimal.',
    });

    return;
  });

  it('ignores dates inside single-line and multi-line HTML comments while respecting fenced code blocks', () => {
    const multiLineCommentResult: Tests_Lib_CookieGatePolicy_BuildPayload_MultiLineCommentResult = Runner.buildPayload([
      '<!--',
      'Last Updated: 2025-01-01',
      '-->',
      '',
      'Last Updated: 2026-12-22',
      '',
      'Body.',
    ].join('\n'));
    const singleLineCommentResult: Tests_Lib_CookieGatePolicy_BuildPayload_SingleLineCommentResult = Runner.buildPayload([
      '<!-- Last Updated: 2025-01-01 -->',
      '',
      'Last Updated: 2026-12-22',
      '',
      'Body.',
    ].join('\n'));
    const fencedCommentOpenerResult: Tests_Lib_CookieGatePolicy_BuildPayload_FencedCommentOpenerResult = Runner.buildPayload([
      '```html',
      '<!--',
      '```',
      '',
      'Last Updated: 2026-12-22',
      '',
      'Body.',
    ].join('\n'));

    expect(multiLineCommentResult['lastUpdated']).toBe('2026-12-22');

    expect(singleLineCommentResult['lastUpdated']).toBe('2026-12-22');

    expect(fencedCommentOpenerResult['lastUpdated']).toBe('2026-12-22');

    return;
  });

  it('accepts autolinks and inline HTML as Setext H1 titles while rejecting HTML blocks', () => {
    const autolinkSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_AutolinkSetextResult = Runner.buildPayload([
      '<https://example.com>',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const inlineHtmlSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_InlineHtmlSetextResult = Runner.buildPayload([
      '<em>Privacy</em>',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const divBannerSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_DivBannerSetextResult = Runner.buildPayload([
      '<div class="banner">',
      '===',
      '',
      'Body.',
    ].join('\n'));
    const commentSetextResult: Tests_Lib_CookieGatePolicy_BuildPayload_CommentSetextResult = Runner.buildPayload([
      '<!-- comment -->',
      '===',
      '',
      'Body.',
    ].join('\n'));

    expect(autolinkSetextResult).toEqual({
      title: '<https://example.com>',
      markdown: 'Body.',
    });

    expect(inlineHtmlSetextResult).toEqual({
      title: '<em>Privacy</em>',
      markdown: 'Body.',
    });

    expect('title' in divBannerSetextResult).toBe(false);

    expect('title' in commentSetextResult).toBe(false);

    return;
  });

  it('rejects invalid ISO datetime suffixes and out-of-range time components', () => {
    const trailingTrashDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_TrailingTrashDateResult = Runner.buildPayload([
      'Last Updated: 2026-12-22Trash',
      '',
      'Body.',
    ].join('\n'));
    const invalidTimeDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_InvalidTimeDateResult = Runner.buildPayload([
      'Last Updated: 2026-12-22T24:00:00Z',
      '',
      'Body.',
    ].join('\n'));
    const validPlainIsoDateResult: Tests_Lib_CookieGatePolicy_BuildPayload_ValidPlainIsoDateResult = Runner.buildPayload([
      'Last Updated: 2026-12-22',
      '',
      'Body.',
    ].join('\n'));
    const validIsoDatetimeResult: Tests_Lib_CookieGatePolicy_BuildPayload_ValidIsoDatetimeResult = Runner.buildPayload([
      'Last Updated: 2026-12-22T14:30:00Z',
      '',
      'Body.',
    ].join('\n'));

    expect('lastUpdated' in trailingTrashDateResult).toBe(false);

    expect('lastUpdated' in invalidTimeDateResult).toBe(false);

    expect(validPlainIsoDateResult['lastUpdated']).toBe('2026-12-22');

    expect(validIsoDatetimeResult['lastUpdated']).toBe('2026-12-22');

    return;
  });

  it('throws when no Markdown body remains after stripping frontmatter and heading', () => {
    expect(() => Runner.buildPayload([
      '   ',
      '\t  ',
    ].join('\n'))).toThrow();

    expect(() => Runner.buildPayload([
      '---',
      'title: Privacy Policy',
      '---',
      '',
      '   ',
    ].join('\n'))).toThrow();

    expect(() => Runner.buildPayload([
      'Privacy Policy',
      '==============',
      '',
    ].join('\n'))).toThrow();

    return;
  });

  return;
});

/**
 * Cookie Gate Policy - Serialize Payload.
 *
 * Confirms inline script serialization escapes "<" so policy content can
 * never break out of "<script type="application/json">" tags.
 *
 * @since 1.2.0
 */
describe('Serialize payload', () => {
  it('escapes less-than signs while keeping valid JSON round-trip fidelity', () => {
    const payload: Tests_Lib_CookieGatePolicy_SerializePayload_Payload = {
      title: 'Privacy <Policy>',
      markdown: 'Contains </script><script>alert(1)</script>, <!-- comment -->, and \u2028 / \u2029 safely.',
      lastUpdated: '2026-12-22',
    };
    const serialized: Tests_Lib_CookieGatePolicy_SerializePayload_Serialized = Runner.serializePayload(payload);
    const parsed: Tests_Lib_CookieGatePolicy_SerializePayload_Parsed = JSON.parse(serialized) as Tests_Lib_CookieGatePolicy_SerializePayload_Parsed;

    expect(serialized).not.toContain('<');

    expect(serialized).not.toContain('</script>');

    expect(serialized).toContain('\\u003c/script>');

    expect(serialized).toContain('\\u003c!--');

    expect(parsed).toEqual(payload);

    return;
  });

  it('serializes the loaded privacy.md payload into CookieGate v2 JSON', () => {
    const loaded: Tests_Lib_CookieGatePolicy_SerializePayload_Loaded = Runner.loadPrivacyPolicy();
    const serialized: Tests_Lib_CookieGatePolicy_SerializePayload_Serialized = Runner.serializePayload(loaded);
    const parsed: Tests_Lib_CookieGatePolicy_SerializePayload_Parsed = JSON.parse(serialized) as Tests_Lib_CookieGatePolicy_SerializePayload_Parsed;

    expect(serialized).not.toContain('<');

    expect(parsed).toEqual(loaded);

    return;
  });

  return;
});
