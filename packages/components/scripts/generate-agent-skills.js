/**
 * Post-build script: generates the Agent Skill that ships in the npm package
 * (dist/skills/scale-components). AI coding agents read it to use Scale.
 *
 * Goal: small files that an agent loads only when it needs them. Every
 * generated line comes from a source in this repo. The script adds no facts.
 *
 * Input:
 *  - dist/scale-components.json: Stencil docs-json (API and class JSDoc)
 *  - dist/scale-components/scale-components.css: design token names
 *  - agent-skills/scale-components: hand-written SKILL.md and references
 *  - ../storybook-vue/stories/components/<folder>/<name>.md: design guidelines
 *
 * Output (dist/skills/scale-components):
 *  - SKILL.md: hand-written rules + generated component index
 *  - references/components/<tag>.md: when to use, API
 *  - references/guidelines/<tag>.md: full design guideline (load on demand)
 *  - references/css/<tag>.md: CSS custom properties (load on demand)
 *  - references/icons.md, references/tokens.md
 *
 * Deduced, not hand-written:
 *  - Status: the class JSDoc starts with "Internal." (no page) or
 *    "Deprecated." (replacements = the `scale-*` tags in the sentence that
 *    starts with the word "use").
 *  - Guideline: the Storybook folder whose name matches the tag best (see
 *    matchRank). One folder belongs to one tag.
 *  - Summary: first sentence of the class JSDoc, else of the guideline.
 *  - Parent: a tag without its own guideline is listed under the tag that it
 *    starts with (scale-list-item -> scale-list), or under the first tag that
 *    its summary names, if both start with the same word
 *    (scale-tab-header -> scale-tab-nav).
 *
 * Exit code 1 when a check fails: broken link, SKILL.md too long, component
 * without JSDoc, deprecated component without a valid replacement, or a
 * guideline folder that matches two tags equally.
 */
const fs = require('fs');
const path = require('path');

const PKG_ROOT = path.join(__dirname, '..');
const DOCS_JSON = path.join(PKG_ROOT, 'dist', 'scale-components.json');
const CSS_FILE = path.join(
  PKG_ROOT,
  'dist',
  'scale-components',
  'scale-components.css'
);
const SRC_DIR = path.join(PKG_ROOT, 'agent-skills');
const OUT_DIR = path.join(PKG_ROOT, 'dist', 'skills');
const STORIES_DIR = path.join(
  PKG_ROOT,
  '..',
  'storybook-vue',
  'stories',
  'components'
);
const SKILL = 'scale-components';
const INDEX_MARKER = '<!-- GENERATED:COMPONENT_INDEX -->';
const MAX_SKILL_LINES = 500;
const MAX_DESCRIPTION = 1024;

const docs = JSON.parse(fs.readFileSync(DOCS_JSON, 'utf8'));
const errors = [];

// ---------------------------------------------------------------- helpers

/** Make text safe for one Markdown table cell. */
const cell = (text) =>
  String(text == null ? '' : text)
    .replace(/\r?\n+/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .trim();

const code = (text) => (text ? '`' + cell(text).replace(/`/g, "'") + '`' : '');

const table = (head, rows) =>
  [
    '| ' + head.join(' | ') + ' |',
    '|' + head.map(() => '---').join('|') + '|',
    ...rows.map((r) => '| ' + r.join(' | ') + ' |'),
  ].join('\n');

/** Text of a JSDoc comment without the "(optional)" prefix of Stencil props. */
const docText = (text) =>
  cell(String(text || '').replace(/^\(optional\)\s*/i, ''));

/**
 * A prop, event or method whose JSDoc starts with "Internal" or "(do not use)"
 * is not for app code. The page does not list it.
 */
const isInternal = (item) =>
  /^(internal\b|\(do not use\))/i.test(docText(item.docs));

/** Capitalize the first letter (JSDoc after a removed "Deprecated:" prefix). */
const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * Outside fenced code: remove indentation of 4+ spaces (Markdown would make
 * it a code block) and lines that are only an empty HTML element.
 */
function unindent(text) {
  let fenced = false;
  return text
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) fenced = !fenced;
      return fenced ? line : line.replace(/^[ \t]{4,}(?=\S)/, '');
    })
    .join('\n');
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

/**
 * Delete all files below dir. Keep a folder that Windows does not let us
 * delete (for example the working folder of an open shell); it is empty.
 */
function emptyDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (!entry.isDirectory()) {
      fs.unlinkSync(p);
      continue;
    }
    emptyDir(p);
    try {
      fs.rmdirSync(p);
    } catch (e) {
      if (e.code !== 'EPERM' && e.code !== 'EBUSY') throw e;
    }
  }
}

function write(file, lines) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const text = (Array.isArray(lines) ? lines.join('\n') : lines)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  fs.writeFileSync(file, text + '\n');
}

/** First sentence of a text, at most 200 characters. */
function firstSentence(text) {
  const t = String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
  const first = (t.match(/^.*?[.!?](\s|$)/) || [t])[0].trim();
  return first.length > 200 ? first.slice(0, 197) + '...' : first;
}

// ----------------------------------------------------------------- status

const STATUS_PREFIX = /^(Deprecated|Internal)\b[.:]?\s*/i;

/**
 * Status from the first word of the class JSDoc: "Internal." -> internal,
 * "Deprecated." -> deprecated, else public. The replacements of a deprecated
 * component are all `scale-*` tags in the sentence that starts at the first
 * word "use" ("Use `scale-text-field`, `scale-textarea` or ...").
 */
function statusOf(c) {
  const text = (c.docs || '').trim();
  const m = text.match(STATUS_PREFIX);
  if (!m) return { kind: 'public' };
  if (m[1].toLowerCase() === 'internal') return { kind: 'internal' };
  const use = text.search(/\buse\b/i);
  const rest = use < 0 ? '' : text.slice(use);
  const end = rest.search(/[.!?](\s|$)/);
  const sentenceText = end < 0 ? rest : rest.slice(0, end);
  const replacements = [
    ...new Set(
      [...sentenceText.matchAll(/`(scale-[a-z0-9-]+)`/g)].map((r) => r[1])
    ),
  ];
  return { kind: 'deprecated', replacements };
}

/** Class JSDoc without the "Deprecated." / "Internal." prefix. */
const docsText = (c) => (c.docs || '').trim().replace(STATUS_PREFIX, '');

/**
 * Index note for a public component whose JSDoc says "work in progress":
 * the sentence with "prefer" names the tag to use.
 */
function wipNote(c) {
  const text = docsText(c).replace(/\s+/g, ' ');
  if (!/work in progress/i.test(text)) return '';
  const prefer = (text.match(/[^.]*\bprefer\b[^.]*\./i) || [''])[0].trim();
  return ' **Work in progress, do not add.**' + (prefer ? ' ' + prefer : '');
}

// ------------------------------------------------------------- guidelines

const words = (name) => name.replace(/^scale-/, '').split('-');

/** True if a story file of the folder has a title under "Deprecated Components/". */
const isDeprecatedStory = (dir) =>
  fs
    .readdirSync(dir)
    .filter((f) => /\.stories\.(js|ts|mdx)$/.test(f))
    .some((f) =>
      /title:\s*['"]Deprecated Components\//.test(
        fs.readFileSync(path.join(dir, f), 'utf8')
      )
    );

/**
 * Storybook folders that have an English guideline (.md, not _de.md).
 * `deprecated`: the story is in "Deprecated Components". Its tag must then be
 * deprecated in JSDoc too (checked below), and it gets no guideline.
 */
if (!fs.existsSync(STORIES_DIR))
  errors.push(`guideline folder not found: ${STORIES_DIR}`);
const GUIDELINE_FOLDERS = fs.existsSync(STORIES_DIR)
  ? fs
      .readdirSync(STORIES_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => ({
        name: d.name,
        file: fs
          .readdirSync(path.join(STORIES_DIR, d.name))
          .filter((f) => f.endsWith('.md') && !f.endsWith('_de.md'))
          .map((f) => path.join(STORIES_DIR, d.name, f))[0],
        deprecated: isDeprecatedStory(path.join(STORIES_DIR, d.name)),
      }))
      .filter((f) => f.file)
  : [];

/**
 * How well a Storybook folder name matches a tag. 1 is best, 0 is no match.
 *  1: same name without hyphens (text-area = textarea)
 *  2: same words in any order (flyout-menu = menu-flyout)
 *  3: two or more tag words are word starts of the folder, in order
 *     (tab-nav -> tab-navigation, telekom-header -> telekom-brand-header-navigation)
 */
function matchRank(tag, folder) {
  const w = words(tag);
  if (folder.replace(/-/g, '') === w.join('')) return 1;
  if (words(folder).sort().join('-') === [...w].sort().join('-')) return 2;
  if (w.length >= 2) {
    let i = 0;
    for (const fw of folder.split('-'))
      if (i < w.length && fw.startsWith(w[i])) i++;
    if (i === w.length) return 3;
  }
  return 0;
}

/** tag -> guideline file. Each folder goes to the tag with the best rank. */
function assignGuidelines(tags) {
  const result = {};
  for (const folder of GUIDELINE_FOLDERS.filter((f) => !f.deprecated)) {
    const ranked = tags
      .map((tag) => ({ tag, rank: matchRank(tag, folder.name) }))
      .filter((r) => r.rank > 0)
      .sort((a, b) => a.rank - b.rank);
    if (!ranked.length) {
      errors.push(`guideline folder ${folder.name} matches no component tag`);
      continue;
    }
    if (ranked[1] && ranked[1].rank === ranked[0].rank) {
      errors.push(
        `guideline folder ${folder.name} matches ${ranked[0].tag} and ${ranked[1].tag} equally`
      );
      continue;
    }
    if (result[ranked[0].tag]) {
      errors.push(`${ranked[0].tag} matches two guideline folders`);
      continue;
    }
    result[ranked[0].tag] = folder.file;
  }
  return result;
}

/**
 * Read a Storybook guideline and make it plain Markdown: remove the title
 * block, images, HTML tags, the H1 and Storybook-internal links. Headings
 * move one level down.
 */
function readGuideline(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const text = unindent(raw)
    .replace(/<div[\s\S]*?<\/div>\s*/i, '') // title block with AA badge
    .replace(/!\[[^\]]*\]\([^)]*\)\s*/g, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(
      /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi,
      (m, n, t) => '#'.repeat(+n) + ' ' + t.trim()
    )
    .replace(/<a [^>]*href="(https?:[^"]+)"[^>]*>([^<]*)<\/a>/gi, '[$2]($1)')
    .replace(/<\/?(div|span|br|p|a)[^>]*>/gi, '')
    .replace(/^# .*\n/m, '')
    .replace(/\[([^\]]*)\]\((?!https?:)[^)]*\)/g, '$1')
    .replace(/^(#{2,5}) /gm, '#$1 ')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return { text, accessibleAA: /aa\.png/.test(raw) };
}

/** Headings of the "when to use" sections in the guidelines. */
const WHEN = {
  'When to use': /^(when to use|us[ea] .+ when:?)$/i, // "Usa" is in date-picker.md
  'When not to use': /^(when not to use|don'?t use .+ when:?)$/i,
};

/** Body of the first section whose heading (any level) matches, or ''. */
function section(text, heading) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => {
    const m = l.match(/^#+ (.*?)\s*$/);
    return m && heading.test(m[1]);
  });
  if (start < 0) return '';
  const body = [];
  for (const line of lines.slice(start + 1)) {
    if (/^#+ /.test(line)) break;
    body.push(line);
  }
  return body.join('\n').trim();
}

/** First paragraph of a guideline (for the summary fallback). */
function firstParagraph(text) {
  const paragraph = [];
  for (const line of text.split('\n')) {
    if (line.startsWith('#') || line.startsWith('>')) continue;
    if (!line.trim()) {
      if (paragraph.length) break;
      continue;
    }
    paragraph.push(line.trim());
  }
  return paragraph.join(' ');
}

// --------------------------------------------------------- component pages

function propName(p) {
  if (!p.attr) return code(p.name) + ' (property only)';
  return p.attr === p.name ? code(p.name) : `${code(p.name)} / ${code(p.attr)}`;
}

const deprecationText = (item) =>
  cell(String(item.deprecation || '').replace(/^-\s*/, '')) || 'do not use';

function componentPage(c, ctx) {
  const { status, guideline, cssFile, guidelineFile } = ctx;
  const lines = [`# ${c.tag}`, ''];

  if (status.kind === 'deprecated')
    lines.push(
      `> **Deprecated.** Do not use in new code.` +
        (status.replacements.length
          ? ' Use ' +
            status.replacements.map((r) => `[\`${r}\`](./${r}.md)`).join(', ') +
            '.'
          : ''),
      ''
    );
  if (docsText(c)) lines.push(sentence(docsText(c)), '');

  const facts = [];
  if (!/shadow DOM/i.test(docsText(c)))
    facts.push(c.encapsulation === 'shadow' ? 'Shadow DOM.' : 'No shadow DOM.');
  if (guideline && guideline.accessibleAA)
    facts.push('Marked "Accessible AA" in the Scale docs.');
  if (facts.length) lines.push(facts.join(' '), '');

  if (guideline) {
    for (const [heading, pattern] of Object.entries(WHEN)) {
      const body = section(guideline.text, pattern);
      if (body) lines.push(`## ${heading}`, '', body, '');
    }
    lines.push(
      `Full design guideline: [guidelines/${c.tag}.md](${guidelineFile})`,
      ''
    );
  }

  const props = c.props.filter((p) => p.deprecation == null && !isInternal(p));
  if (props.length)
    lines.push(
      '## Properties',
      '',
      table(
        ['Name', 'Type', 'Default', 'Description'],
        props.map((p) => [
          propName(p),
          code(p.type),
          code(p.default),
          docText(p.docs),
        ])
      ),
      ''
    );
  const oldProps = c.props.filter((p) => p.deprecation != null);
  if (oldProps.length)
    lines.push(
      'Deprecated properties: ' +
        oldProps
          .map((p) => `${code(p.name)} (${deprecationText(p)})`)
          .join('; ') +
        '.',
      ''
    );

  const events = c.events.filter(
    (e) => e.deprecation == null && !isInternal(e)
  );
  if (events.length)
    lines.push(
      '## Events',
      '',
      table(
        ['Event', 'Detail', 'Description'],
        events.map((e) => [code(e.event), code(e.detail), docText(e.docs)])
      ),
      ''
    );

  const methods = c.methods.filter((m) => !isInternal(m));
  if (methods.length)
    lines.push(
      '## Methods',
      '',
      table(
        ['Signature', 'Description'],
        methods.map((m) => [code(m.signature), docText(m.docs)])
      ),
      ''
    );

  if (c.slots.length)
    lines.push(
      '## Slots',
      '',
      table(
        ['Slot', 'Description'],
        c.slots.map((s) => [
          s.name ? code(s.name) : '(default)',
          docText(s.docs),
        ])
      ),
      ''
    );

  if (c.parts.length)
    lines.push(
      '## CSS parts',
      '',
      table(
        ['Part', 'Description'],
        c.parts.map((p) => [code(p.name), docText(p.docs)])
      ),
      ''
    );

  if (cssFile)
    lines.push(
      `CSS custom properties (${c.styles.length}): [css/${c.tag}.md](${cssFile})`,
      ''
    );

  // The usage/*.md examples of the components are not used: they are not
  // checked against the API, and some use props and tags that do not exist.

  return lines;
}

function cssPage(c) {
  // Some components declare their properties on an inner element. Their
  // JSDoc then names the selector to use ("use the selector `a b`").
  const selector = (c.docs.match(/use the selector `([^`]+)`/i) || [])[1];
  const where = selector
    ? `Set them with the selector \`${selector}\`. The component declares them on an inner element, so a value on \`${c.tag}\` itself has no effect.`
    : `Set them on the tag, on a class or inline (\`style="--name: value"\`).`;
  return [
    `# ${c.tag}: CSS custom properties`,
    '',
    `${where} Use \`--telekom-*\` tokens as values.`,
    '',
    table(
      ['Property', 'Description'],
      c.styles.map((s) => [code(s.name), docText(s.docs)])
    ),
  ];
}

// ---------------------------------------------------------- icons, tokens

/** Group names by all segments but the last: a-b-c, a-b-d -> a-b-{c,d}. */
function groupByPrefix(names, strip) {
  const groups = {};
  for (const name of names) {
    const rest = name.slice(strip.length);
    const cut = rest.indexOf('-');
    const group = cut < 0 ? '' : rest.slice(0, cut);
    const leaf = cut < 0 ? rest : rest.slice(cut + 1);
    (groups[group] = groups[group] || []).push(leaf);
  }
  return groups;
}

function iconsPage(icons) {
  const groups = groupByPrefix(
    icons.map((c) => c.tag),
    'scale-icon-'
  );
  return [
    '# Icons',
    '',
    `Tag: \`scale-icon-<group>-<name>\`. Example: \`<scale-icon-action-search decorative></scale-icon-action-search>\`.`,
    'Properties: `decorative` (next to visible text), `accessibility-title` (icon alone carries meaning), `size` (px), `fill`.',
    '',
    ...Object.keys(groups)
      .sort()
      .map((g) => `- **${g}**: ${groups[g].sort().join(', ')}`),
  ];
}

function tokensPage() {
  const css = fs.readFileSync(CSS_FILE, 'utf8');
  const names = [
    ...new Set(
      [...css.matchAll(/(--telekom-[a-z0-9-]+)\s*:/g)].map((m) => m[1])
    ),
  ].sort();
  // Two levels: --telekom-<kind>-<group>-<rest>
  const byKind = {};
  for (const n of names) {
    const [kind, ...rest] = n.replace('--telekom-', '').split('-');
    (byKind[kind] = byKind[kind] || []).push(rest.join('-'));
  }
  const lines = [
    '# Design tokens',
    '',
    `${names.length} CSS custom properties from \`scale-components.css\`. Use them as \`var(--telekom-<kind>-<name>)\`. Color tokens have other values in dark mode.`,
    '',
  ];
  for (const kind of Object.keys(byKind).sort()) {
    lines.push(`## --telekom-${kind}-`, '');
    const groups = {};
    for (const r of byKind[kind]) {
      const cut = r.lastIndexOf('-');
      const g = cut < 0 ? '' : r.slice(0, cut);
      (groups[g] = groups[g] || []).push(cut < 0 ? r : r.slice(cut + 1));
    }
    for (const g of Object.keys(groups).sort())
      lines.push(
        g
          ? `- \`${g}-\`: ${groups[g].join(', ')}`
          : `- ${groups[g].map((x) => '`' + x + '`').join(', ')}`
      );
    lines.push('');
  }
  return { lines, count: names.length };
}

// ------------------------------------------------------------------ checks

function checkLinks(file) {
  const text = fs.readFileSync(file, 'utf8');
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), target.split('#')[0]);
    if (!fs.existsSync(resolved))
      errors.push(`${path.relative(OUT_DIR, file)}: broken link ${target}`);
  }
}

function checkSkill(dir) {
  const text = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return errors.push('SKILL.md: no frontmatter');
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1];
  const description =
    (fm[1].match(/^description:\s*([\s\S]*?)(?=\n\w+:|$)/m) || [])[1] || '';
  if (name !== path.basename(dir))
    errors.push(
      `SKILL.md name "${name}" must equal folder "${path.basename(dir)}"`
    );
  if (!description.trim()) errors.push('SKILL.md has no description');
  if (description.replace(/\s+/g, ' ').length > MAX_DESCRIPTION)
    errors.push(
      `SKILL.md description is longer than ${MAX_DESCRIPTION} characters`
    );
  const count = text.split('\n').length;
  if (count > MAX_SKILL_LINES)
    errors.push(`SKILL.md has ${count} lines (max ${MAX_SKILL_LINES})`);
}

function walk(dir, fn) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, fn);
    else if (p.endsWith('.md')) fn(p);
  }
}

// -------------------------------------------------------------------- main

emptyDir(OUT_DIR);

// The neutral (whitelabel) package has another name and no Telekom brand.
// The skill text is for @telekom/scale-components, so do not ship it there.
if (process.env.WHITELABEL) {
  console.log('generate-agent-skills: skipped (WHITELABEL build)');
  process.exit(0);
}
const skillDir = path.join(OUT_DIR, SKILL);
const refDir = path.join(skillDir, 'references');
copyDir(path.join(SRC_DIR, SKILL), skillDir);

const all = docs.components;
const icons = all.filter((c) => c.tag.startsWith('scale-icon-'));
const components = all.filter(
  (c) => !c.tag.startsWith('scale-icon-') && statusOf(c).kind !== 'internal'
);
const publicTags = components
  .filter((c) => statusOf(c).kind === 'public')
  .map((c) => c.tag);
const guidelineFiles = assignGuidelines(publicTags);

// Pages
const summaries = {};
for (const c of components) {
  const status = statusOf(c);
  const guideline = guidelineFiles[c.tag]
    ? readGuideline(guidelineFiles[c.tag])
    : null;
  if (guideline)
    write(path.join(refDir, 'guidelines', `${c.tag}.md`), [
      `# ${c.tag}: design guideline`,
      '',
      guideline.text,
    ]);
  if (c.styles.length)
    write(path.join(refDir, 'css', `${c.tag}.md`), cssPage(c));
  write(
    path.join(refDir, 'components', `${c.tag}.md`),
    componentPage(c, {
      status,
      guideline,
      guidelineFile: `../guidelines/${c.tag}.md`,
      cssFile: c.styles.length ? `../css/${c.tag}.md` : null,
    })
  );
  summaries[c.tag] =
    firstSentence(docsText(c)) ||
    (guideline ? firstSentence(firstParagraph(guideline.text)) : '');
  if (!summaries[c.tag])
    errors.push(`${c.tag}: no summary. Add JSDoc to the component class.`);
}
write(path.join(refDir, 'icons.md'), iconsPage(icons));
const tokens = tokensPage();
write(path.join(refDir, 'tokens.md'), tokens.lines);

// Index: top-level tags, with their child tags
function parentOf(tag) {
  if (guidelineFiles[tag]) return null;
  const prefix = publicTags
    .filter((t) => t !== tag && tag.startsWith(t + '-'))
    .sort((a, b) => b.length - a.length)[0];
  if (prefix) return prefix;
  // A named tag is the parent only if both start with the same word
  // (scale-tab-header -> scale-tab-nav, but not scale-chart-stack-card -> scale-card).
  const first = words(tag)[0];
  const named = [...summaries[tag].matchAll(/`(scale-[a-z0-9-]+)`/g)]
    .map((m) => m[1])
    .find((t) => {
      const other = words(t)[0];
      return (
        t !== tag &&
        publicTags.includes(t) &&
        (other.startsWith(first) || first.startsWith(other))
      );
    });
  return named || null;
}
function rootOf(tag, seen = new Set()) {
  const parent = parentOf(tag);
  if (!parent || seen.has(parent)) return tag;
  seen.add(tag);
  return rootOf(parent, seen);
}
const children = {};
const roots = [];
for (const tag of publicTags) {
  const root = rootOf(tag);
  if (root === tag) roots.push(tag);
  else (children[root] = children[root] || []).push(tag);
}

const deprecated = components.filter((c) => statusOf(c).kind === 'deprecated');
const byReplacement = {};
for (const c of deprecated) {
  const r = statusOf(c)
    .replacements.map((t) => '`' + t + '`')
    .join(', ');
  (byReplacement[r] = byReplacement[r] || []).push('`' + c.tag + '`');
}
const index = [
  'Page for each tag: `references/components/<tag>.md`.',
  '',
  ...roots.map(
    (tag) =>
      `- \`${tag}\`: ${cell(summaries[tag])}` +
      wipNote(components.find((c) => c.tag === tag)) +
      (children[tag]
        ? ` Child tags: ${children[tag].map((t) => '`' + t + '`').join(', ')}.`
        : '')
  ),
  '',
  `Icons: ${icons.length} tags \`scale-icon-<group>-<name>\`. List: [icons](references/icons.md).`,
  '',
  'Deprecated. Do not add them. Replace them when you change that code:',
  '',
  ...Object.keys(byReplacement)
    .sort()
    .map((r) => `- ${byReplacement[r].join(', ')}` + (r ? ` → ${r}` : '')),
].join('\n');

const skillFile = path.join(skillDir, 'SKILL.md');
const skillText = fs.readFileSync(skillFile, 'utf8');
if (!skillText.includes(INDEX_MARKER))
  errors.push(`SKILL.md has no ${INDEX_MARKER}`);
fs.writeFileSync(skillFile, skillText.replace(INDEX_MARKER, index));

// Checks
checkSkill(skillDir);
walk(skillDir, checkLinks);
for (const c of deprecated) {
  const { replacements } = statusOf(c);
  if (!replacements.length)
    errors.push(
      `${c.tag}: deprecated, but its JSDoc names no replacement ("Use \`scale-...\`.")`
    );
  for (const r of replacements)
    if (!publicTags.includes(r))
      errors.push(`${c.tag}: replacement ${r} is not a public component`);
}

// A story in "Deprecated Components" must belong to a deprecated tag.
for (const folder of GUIDELINE_FOLDERS.filter((f) => f.deprecated)) {
  const best = components
    .map((c) => ({ c, rank: matchRank(c.tag, folder.name) }))
    .filter((r) => r.rank > 0)
    .sort((a, b) => a.rank - b.rank)[0];
  if (best && statusOf(best.c).kind !== 'deprecated')
    errors.push(
      `${best.c.tag}: its story is in "Deprecated Components", but its JSDoc does not start with "Deprecated."`
    );
}

if (errors.length) {
  console.error(`generate-agent-skills: ${errors.length} error(s)`);
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(
  `generate-agent-skills: ${components.length} components (${roots.length} in index), ` +
    `${Object.keys(guidelineFiles).length} guidelines, ${icons.length} icons, ` +
    `${tokens.count} tokens -> ${path.relative(PKG_ROOT, skillDir)}`
);
