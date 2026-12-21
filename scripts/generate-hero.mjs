#!/usr/bin/env node
/**
 * Génère une image hero avec Cloudflare Workers AI (FLUX.2 klein 4B, quota gratuit quotidien).
 * Écrit public/uploads/YYYY/MM/[slug].webp (webp qualité 85, 1344x768) et affiche la valeur heroImage.
 *
 * Variables requises dans .env.local :
 *   CLOUDFLARE_ACCOUNT_ID=...
 *   CLOUDFLARE_API_TOKEN=...   (token avec la permission « Workers AI »)
 *
 * Usage :
 *   node scripts/generate-hero.mjs [slug] "[prompt en anglais]"
 */

import { mkdirSync, existsSync, readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const SITE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MODEL = '@cf/black-forest-labs/flux-2-klein-4b';
const WIDTH = 1344;
const HEIGHT = 768;

const envPath = path.join(SITE_ROOT, '.env.local');
if (existsSync(envPath)) {
  readFileSync(envPath, 'utf8').split('\n').forEach((line) => {
    const [key, ...val] = line.split('=');
    if (key && val.length && !process.env[key.trim()]) {
      process.env[key.trim()] = val.join('=').trim().replace(/^["']|["']$/g, '');
    }
  });
}

const { CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN } = process.env;
if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_API_TOKEN) {
  console.error('Erreur : CLOUDFLARE_ACCOUNT_ID et CLOUDFLARE_API_TOKEN doivent être définis dans .env.local');
  console.error('Token : https://dash.cloudflare.com/profile/api-tokens > Create Token > modèle « Workers AI »');
  process.exit(1);
}

const [, , slug, ...promptParts] = process.argv;
const prompt = promptParts.join(' ').trim();
if (!slug || !prompt) {
  console.error('Usage : node scripts/generate-hero.mjs [slug] "[prompt]"');
  process.exit(1);
}

const now = new Date();
const year = String(now.getFullYear());
const month = String(now.getMonth() + 1).padStart(2, '0');
const uploadDir = path.join(SITE_ROOT, 'public', 'uploads', year, month);
const webpPath = path.join(uploadDir, `${slug}.webp`);

console.log(`Génération de l'image pour "${slug}" (${MODEL})...`);

const form = new FormData();
form.append('prompt', prompt);
form.append('width', String(WIDTH));
form.append('height', String(HEIGHT));

const response = await fetch(
  `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/ai/run/${MODEL}`,
  { method: 'POST', headers: { Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}` }, body: form }
);

const payload = await response.json().catch(() => null);
const base64 = payload?.result?.image;
if (!response.ok || !base64) {
  console.error(`Erreur Cloudflare ${response.status} : ${JSON.stringify(payload?.errors ?? payload)}`);
  if (response.status === 429) console.error('Quota gratuit du jour atteint : réessayer après 00:00 UTC.');
  process.exit(1);
}

mkdirSync(uploadDir, { recursive: true });
await sharp(Buffer.from(base64, 'base64'))
  .resize(WIDTH, HEIGHT, { fit: 'cover' })
  .webp({ quality: 85 })
  .toFile(webpPath);

console.log(`Image enregistrée : ${path.relative(SITE_ROOT, webpPath)}`);
console.log(`\nheroImage: "/uploads/${year}/${month}/${slug}.webp"`);
