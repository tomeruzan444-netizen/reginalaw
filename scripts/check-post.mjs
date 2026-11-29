// Usage: node scripts/check-post.mjs src/content/posts/<file>.mdx [more files]
// Compiles the MDX, checks frontmatter fields, counts body words and flags banned AI tells.
import { readFileSync } from 'node:fs';
import { compile } from '@mdx-js/mdx';
import yaml from 'js-yaml';

const required = ['title', 'seoTitle', 'description', 'excerpt', 'path', 'category', 'answer', 'lead', 'updated', 'minutes', 'faq'];
const cats = ['רשלנות רפואית', 'ייפוי כוח מתמשך', 'סיעוד', 'זכויות חולי סרטן'];
const banned = [
  [/ - /, 'spaced hyphen'], [/[—–]/, 'em/en dash'], [/לא רק[^.]{0,60}אלא/, 'לא רק... אלא'],
  [/חשוב לציין|ראוי לציין|כדאי לציין/, 'חשוב לציין'], [/יתרה מזאת|יתר על כן/, 'stock transition'],
  [/בעידן ה|בעולם של היום|בואו נצלול|תהיתם פעם|אל תהססו/, 'generic phrase'],
  [/^\s*[-*]\s+\*\*[^*]+[.:]\*\*/m, 'bold lead-in bullet'], [/^#{2,3}\s*(\d|שלוש|ארבע|חמש|שש|שבע|שתי|שני)/m, 'heading starts with number'],
  [/זה לא [^.]{1,40}, זה /, 'not X, it is Y'], [/, מה שמאפשר|, מה שמבטיח/, 'trailing clause'],
];

let bad = false;
for (const f of process.argv.slice(2)) {
  const src = readFileSync(f, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { console.log(`✗ ${f}: no frontmatter`); bad = true; continue; }
  const fm = yaml.load(m[1]);
  const body = m[2];
  const errs = [];
  for (const k of required) if (fm[k] === undefined) errs.push(`missing ${k}`);
  if (fm.category && !cats.includes(fm.category)) errs.push(`bad category ${fm.category}`);
  if (fm.path && !/^\/.*\/$/.test(fm.path)) errs.push('path must start and end with /');
  if (fm.faq && (fm.faq.length < 3 || fm.faq.length > 5)) errs.push('faq must have 3-5 items');
  if (fm.seoTitle && fm.seoTitle.length > 60) errs.push(`seoTitle ${fm.seoTitle.length} chars (>60)`);
  if (fm.description && (fm.description.length < 120 || fm.description.length > 160)) errs.push(`description ${fm.description.length} chars`);
  try { await compile(body); } catch (e) { errs.push(`MDX compile: ${e.message}`); }
  const text = body.replace(/^import .*$/gm, '').replace(/<[^>]+>/g, ' ').replace(/[#*>\[\]()|`]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const links = [...body.matchAll(/\]\((\/[^)]*)\)/g)].map((x) => x[1]);
  const scan = src.replace(/^(\s*)[-*] /gm, '$1');
  const tells = banned.filter(([re, n]) => (n === "bold lead-in bullet" ? re.test(src) : re.test(scan))).map(([, n]) => n);
  if (tells.length) errs.push(`AI tells: ${tells.join(', ')}`);
  if (links.length < 2 || links.length > 5) errs.push(`${links.length} internal links (need 2-5)`);
  if (new Set(links).size !== links.length) errs.push('duplicate link target');
  if (errs.length) bad = true;
  console.log(`${errs.length ? '✗' : '✓'} ${f}  words≈${words}  links=${links.length}${errs.length ? '\n   - ' + errs.join('\n   - ') : ''}`);
}
process.exit(bad ? 1 : 0);
