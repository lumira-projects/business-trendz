#!/usr/bin/env node
/**
 * Vérifie un ou plusieurs articles avant publication.
 *
 * Usage :
 *   npm run check -- [slug] [slug2...]
 *   npm run check -- --all
 *
 * Code de sortie 1 si au moins une erreur (les avertissements ne bloquent pas).
 */
import { readFileSync, existsSync, readdirSync } from 'fs';
import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';
import { FAQ_HEADING } from '../src/lib/rehype-faq-schema.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARTICLES_DIR = path.join(ROOT, 'src/content/articles');

const layout = readFileSync(path.join(ROOT, 'src/layouts/ArticleLayout.astro'), 'utf8');
const mapBlock = layout.match(/categorySlugMap[^{]*\{([\s\S]*?)\};/)?.[1] ?? '';
const VALID_CATEGORIES = [...mapBlock.matchAll(/'([^']+)'\s*:/g)].map((m) => m[1]);

const CATEGORY_SLUGS = [...mapBlock.matchAll(/:\s*'([^']+)'/g)].map((m) => m[1]);
const PAGES_DIR = path.join(ROOT, 'src/content/pages');
const KNOWN_PATHS = new Set([
  ...readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')),
  ...(existsSync(PAGES_DIR) ? readdirSync(PAGES_DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')) : []),
  'nous-contacter',
]);

// Formulations creuses ou typiques d'un texte généré : à reformuler (avertissement).
const BANNED_PHRASES = [
  'dans cet article',
  'au fil des prochaines sections',
  'vous allez découvrir',
  'pour conclure',
  'en conclusion',
  'il est important de noter',
  'il convient de',
  'sans aucun doute',
  "n'hésitez pas",
  'incontournable',
  'véritable',
  'cliquez ici',
];

const REQUIRED = ['title', 'description', 'pubDate', 'updatedDate', 'author', 'categories', 'heroImage', 'heroImageAlt', 'readingTime'];
const ALLOWED = new Set([...REQUIRED, 'draft']);
const BLOCK_TAGS = ['figure', 'div', 'script', 'table', 'section', 'ul', 'ol', 'aside', 'details'];

function checkArticle(slug) {
  const errors = [];
  const warnings = [];
  const file = path.join(ARTICLES_DIR, `${slug}.md`);
  if (!existsSync(file)) return { errors: [`fichier introuvable : src/content/articles/${slug}.md`], warnings };

  const raw = readFileSync(file, 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) return { errors: ['frontmatter absent ou mal fermé'], warnings };

  let data;
  try {
    data = yaml.load(fm[1]) ?? {};
  } catch (e) {
    return { errors: [`frontmatter YAML invalide : ${e.message}`], warnings };
  }
  const body = raw.slice(fm[0].length);
  const lines = body.split('\n');

  for (const key of REQUIRED) {
    if (data[key] === undefined || data[key] === '' || (Array.isArray(data[key]) && !data[key].length)) {
      errors.push(`frontmatter : champ "${key}" manquant`);
    }
  }
  for (const key of Object.keys(data)) {
    if (!ALLOWED.has(key)) warnings.push(`frontmatter : champ "${key}" ignoré par Astro, à supprimer`);
  }

  if (typeof data.description === 'string') {
    const len = data.description.length;
    if (len < 120 || len > 165) warnings.push(`description : ${len} caractères (viser 140 à 160)`);
  }
  if (typeof data.title === 'string') {
    if (data.title.length > 70) warnings.push(`title : ${data.title.length} caractères (tronqué dans Google au-delà de ~60)`);
    if (/\b20\d\d\b/.test(data.title)) warnings.push('title : contient une année, OK seulement si le sujet est daté (salaires, taux, comparatifs)');
  }

  for (const cat of data.categories ?? []) {
    if (!VALID_CATEGORIES.includes(cat)) errors.push(`catégorie invalide : "${cat}" (valides : ${VALID_CATEGORIES.join(', ')})`);
  }

  if (typeof data.heroImage === 'string') {
    if (!data.heroImage.endsWith('.webp')) errors.push(`heroImage n'est pas un .webp : ${data.heroImage}`);
    if (!existsSync(path.join(ROOT, 'public', data.heroImage))) errors.push(`heroImage introuvable : public${data.heroImage}`);
  }
  if (typeof data.heroImageAlt === 'string' && data.heroImageAlt.trim() === String(data.title).trim()) {
    warnings.push('heroImageAlt identique au titre : décrire ce que montre l\'image');
  }

  const emDash = lines.filter((l) => l.includes('—')).length + (fm[1].includes('—') ? 1 : 0);
  if (emDash) errors.push(`${emDash} ligne(s) avec un tiret cadratin "—"`);

  lines.forEach((l, i) => {
    if (/^\s*```/.test(l)) errors.push(`ligne ${i + 1} : code fence interdit (JSON-LD ou HTML affiché comme du code)`);
    if (/^# /.test(l)) errors.push(`ligne ${i + 1} : H1 interdit dans le corps`);
    if (/(?![©®™])\p{Extended_Pictographic}/u.test(l)) errors.push(`ligne ${i + 1} : emoji`);
  });

  let depth = 0;
  lines.forEach((l, i) => {
    if (depth > 0 && l.trim() === '') {
      const next = lines.slice(i + 1).find((n) => n.trim() !== '') ?? '';
      if (/^(\s{2,}|<)/.test(next)) errors.push(`ligne ${i + 1} : ligne vide à l'intérieur d'un bloc HTML`);
      else depth = 0;
    }
    for (const tag of BLOCK_TAGS) {
      depth += (l.match(new RegExp(`<${tag}[\\s>]`, 'g')) ?? []).length;
      depth -= (l.match(new RegExp(`</${tag}>`, 'g')) ?? []).length;
    }
    if (depth < 0) depth = 0;
  });

  for (const m of body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const json = JSON.parse(m[1]);
      const type = json['@type'];
      if (type === 'Article' || type === 'BlogPosting') errors.push('JSON-LD Article dans le corps : déjà généré par le layout, à supprimer');
      if (type === 'BreadcrumbList') errors.push('JSON-LD BreadcrumbList dans le corps : déjà généré par le layout, à supprimer');
    } catch (e) {
      errors.push(`JSON-LD invalide : ${e.message}`);
    }
  }
  if (/"FAQPage"/.test(body)) errors.push('JSON-LD FAQPage dans le corps : généré au build depuis la section FAQ, à supprimer');
  const faqSection = body.split(/^(?=## )/m).find((s) => s.startsWith('## ') && FAQ_HEADING.test(s.split('\n')[0]));
  if (faqSection) {
    const questions = [...faqSection.matchAll(/^### (.+)$/gm)].map((m) => m[1]);
    if (!questions.length) errors.push('section FAQ sans question en H3 : aucun JSON-LD FAQPage ne sera généré');
    for (const q of questions) {
      if (/^\d+[.)]\s|\*\*/.test(q)) warnings.push(`question de FAQ numérotée ou en gras : ${q}`);
    }
  }

  // Les liens en adresse complète vers le site sont contrôlés comme les liens relatifs.
  const linkBody = body.replace(/(\]\(|href=")https?:\/\/(?:www\.)?business-trendz\.com(?=[/)"#\s])\/?/g, '$1/');
  const internalLinks = [
    ...[...linkBody.matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1]),
    ...[...linkBody.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]),
  ];
  for (const link of new Set(internalLinks)) {
    if (link.startsWith('/uploads/')) continue;
    const parts = link.split('/').filter(Boolean);
    let ok = parts.length === 0;
    if (parts.length === 1) ok = KNOWN_PATHS.has(parts[0]);
    else if (parts[0] === 'c' && parts.length === 2) ok = CATEGORY_SLUGS.includes(parts[1]);
    else if (parts[0] === 'auteurs' && parts.length === 2) ok = existsSync(path.join(ROOT, 'src/pages/auteurs', `${parts[1]}.astro`));
    if (!ok) errors.push(`lien interne cassé : ${link} (aucune page correspondante)`);
    else if (!link.endsWith('/')) warnings.push(`lien interne sans slash final : ${link}`);
  }

  const text = body.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 1000) warnings.push(`${words} mots : article court (moins de 1 000 mots)`);

  const lower = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) warnings.push(`formulation à éviter : « ${phrase} »`);
  }
  const claim = lower.match(/(la plupart des|peu de|aucun des|beaucoup de) [^.!?]{0,40}(oublient|ignorent|négligent|n'expliquent|ne disent|omettent|passent sous silence)/);
  if (claim) warnings.push(`affirmation invérifiable sur les autres : « ${claim[0]} »`);
  if (/^## (Conclusion|En conclusion)\b/m.test(body)) warnings.push('H2 « Conclusion » : préférer « Ce qu\'il faut retenir »');
  const expected = Math.max(1, Math.round(words / 250));
  if (typeof data.readingTime === 'number' && Math.abs(data.readingTime - expected) > Math.max(2, expected * 0.3)) {
    warnings.push(`readingTime ${data.readingTime} min, ${words} mots → ~${expected} min attendu`);
  }

  if (data.author === 'Partenariat éditorial') {
    if (/\]\(https?:\/\/(?!(www\.)?business-trendz\.com)/.test(body)) {
      errors.push('article sponsorisé : liens externes en markdown, utiliser <a href="..." rel="sponsored nofollow">');
    }
  }

  return { errors, warnings };
}

const args = process.argv.slice(2);
const slugs = args.includes('--all')
  ? readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''))
  : args;

if (!slugs.length) {
  console.error('Usage : npm run check -- [slug] [slug2...] | --all');
  process.exit(1);
}

let failed = 0;
for (const slug of slugs) {
  const { errors, warnings } = checkArticle(slug);
  if (errors.length) failed++;
  const status = errors.length ? 'ERREUR' : warnings.length ? 'OK (avertissements)' : 'OK';
  console.log(`\n${slug} : ${status}`);
  errors.forEach((e) => console.log(`  ✗ ${e}`));
  warnings.forEach((w) => console.log(`  ! ${w}`));
}

try {
  const untracked = execSync('git ls-files --others --exclude-standard public/uploads', { cwd: ROOT, encoding: 'utf8' })
    .split('\n')
    .filter((f) => /\.(jpe?g|png)$/i.test(f));
  if (untracked.length) {
    failed++;
    console.log('\nImages non converties (jpg/png non suivis par git) :');
    untracked.forEach((f) => console.log(`  ✗ ${f}`));
  }
} catch {}

console.log(`\n${slugs.length} article(s) vérifié(s), ${failed} en erreur.`);
process.exit(failed ? 1 : 0);
