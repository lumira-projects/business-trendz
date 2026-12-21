# business-trendz.com : instructions Claude

## Contexte du projet

Site de contenu business/finance en français, construit avec **Astro**, hébergé sur **Cloudflare Pages**.
Déploiement automatique à chaque push sur `main`.

Repo GitHub : `lumira-projects/business-trendz`
URL d'un article : `https://business-trendz.com/[slug]/` (slash final obligatoire)

Ce fichier est la **source unique** des règles. Les commandes `/nouvel-article`, `/nouvel-article-local` et `/nouvel-article-sponsorise` décrivent seulement ce qui est propre à chaque type et renvoient ici pour le reste.

---

## Ce que l'utilisateur fournit

| Type | Entrée | Commande |
|---|---|---|
| Informationnel | la requête cible | `/nouvel-article [requête]` |
| Local | la requête avec la ville | `/nouvel-article-local [requête ville]` |
| Sponsorisé | le brief ou le texte du client, les liens et ancres à placer | `/nouvel-article-sponsorise [sujet]` |
| Batch | plusieurs requêtes | voir « Création en batch » |

Rien d'autre n'est nécessaire : l'image hero est générée automatiquement. Si l'utilisateur fournit sa propre image, elle remplace l'image générée (voir « Image fournie par l'utilisateur »).

---

## Pipeline de publication (commun à tous les types)

1. **Anti-doublon** : avant d'écrire, chercher un article existant sur le même sujet :
   ```bash
   grep -ril "[mot-clé principal]" src/content/articles/ | head
   grep -h "^title:" src/content/articles/*.md | grep -i "[mot-clé]"
   ```
   Si un article couvre déjà la même intention, **ne pas en créer un second** : s'arrêter et proposer de mettre à jour l'existant.
   Chercher aussi la ligne de l'article dans Notion (voir « Suivi Notion ») : si elle existe, reprendre son titre (`Page`), son slug (`Chemin`), son mot-clé et ses `Notes` comme brief.
2. **Rédaction** selon la commande du type.
3. **Vérification des chiffres** : tout chiffre susceptible d'évoluer (taux, seuils, frais, prix, salaires, barèmes) est vérifié par une recherche web sur une source officielle ou la source primaire (service-public.fr, impots.gouv.fr, URSSAF, INSEE, site officiel de la marque). Citer la source dans le texte avec un lien. Un chiffre qui ne peut pas être vérifié est retiré, jamais estimé.
4. **Maillage interne** : ajouter 2 à 4 liens vers des articles existants réellement liés au sujet, au fil du texte, avec une ancre descriptive : `[ancre descriptive](/slug-existant/)`. Ne lier qu'à des slugs qui existent dans `src/content/articles/`.
5. **Image hero** : générer l'image (voir « Image hero »), puis la regarder avant de continuer.
6. **Vérification automatique** :
   ```bash
   npm run check -- [slug]
   npm run build
   ```
   Corriger toutes les erreurs (✗). Les avertissements (!) sont à corriger sauf raison valable.
7. **Git** : pipeline complet ci-dessous, jusqu'au push sur `main`.
8. **Mise en ligne** : attendre que `https://business-trendz.com/[slug]/` réponde 200 (déploiement Cloudflare, environ 1 minute).
9. **Suivi Notion** : mettre à jour la ligne de l'article (voir ci-dessous). Étape obligatoire à chaque publication ou mise à jour d'article.

---

## Suivi Notion

Base « Pages du site » (page Notion business-trendz.com > Structure du site), data source `collection://43caacf2-f10e-812c-9bb1-000ba6f87322`. Une ligne par URL.

**Trouver la ligne** : recherche Notion sur le titre ou le mot-clé, ou requête sur la data source avec `Chemin` = `/[slug]/`. Si aucune ligne n'existe, en créer une.

**Après publication d'un nouvel article**, remplir toutes les colonnes vides de la ligne :

| Colonne | Valeur |
|---|---|
| Statut | `Publié` |
| Lien | `https://business-trendz.com/[slug]/` |
| Auteur | `François Aublin` ou `Partenariat éditorial` |
| Mots | nombre de mots du corps (hors HTML et JSON-LD) |
| Date de publication | date du jour |
| Dernière mise à jour | date du jour |
| Page, Chemin, Mot-clé, Type, Format, Intention, Thématique, Topics, Topic principal | à compléter s'ils sont vides, cohérents avec l'article |
| Notes | compléter si une consigne des notes a été traitée (ex : lien croisé ajouté) |

Laisser `Brouillon` vide pour un article publié, et ne jamais modifier `Volume`, `Tendance YoY (%)`, `Priorité` ni `Source` (données d'entrée).

**Après mise à jour d'un article existant** : `Dernière mise à jour` = date du jour, `Mots` recalculé, `Statut` = `Publié`.

---

## Git

Toujours exécuter le pipeline complet en une seule opération, sans demander de validation :

```bash
git checkout main && git pull --ff-only origin main
git checkout -b articles/[slug]
git add src/content/articles/[slug].md public/uploads/[YYYY]/[MM]/[slug].webp
git commit -m "feat: publish article [slug]"
git checkout staging && git merge articles/[slug] --no-ff -m "Merge articles/[slug] into staging"
git checkout main && git merge staging --no-ff -m "Merge staging into main ([slug])"
git push origin main
git branch -d articles/[slug]
```

Pour une modification d'article existant : branche `fix/[slug]`, message `fix([slug]): ...`, même pipeline.

Exception : si l'utilisateur dit explicitement « je veux relire avant de merger », s'arrêter après le merge dans `staging` et le lui signaler.

---

## Frontmatter

Fichier : `src/content/articles/[slug].md`. Seuls ces champs existent (tout autre champ est ignoré par Astro) :

```yaml
---
title: "Titre de l'article"
description: "140 à 160 caractères, avec la requête principale et une valeur différenciante"
pubDate: "YYYY-MM-DDT00:00:00.000Z"
updatedDate: "YYYY-MM-DDT00:00:00.000Z"
author: "François Aublin"
categories:
  - "Catégorie1"
  - "Catégorie2"
heroImage: "/uploads/YYYY/MM/[slug].webp"
heroImageAlt: "Description de ce que montre l'image"
readingTime: 6
---
```

- **slug** : kebab-case de la requête, sans accents ni mots vides inutiles (ex : `salaire-median-france`).
- **title** : contient la requête principale, idéalement 60 caractères maximum (il sert aussi de balise `<title>`).
- **pubDate / updatedDate** : date du jour. Pour une mise à jour, ne changer que `updatedDate`.
- **author** : `"François Aublin"`, ou `"Partenariat éditorial"` pour un article sponsorisé.
- **heroImage** : le chemin affiché par `generate-hero.mjs` (dossier du mois en cours).
- **heroImageAlt** : décrit l'image (personne, action, lieu), jamais une copie du titre.
- **readingTime** : nombre de mots / 250, arrondi.

### Catégories valides

Business, Entreprise, Entrepreneuriat, Finance, Fiscalité, Formation, High Tech, Immobilier, Investissement, Lifestyle, Marketing, Stratégie, Services

1 à 3 catégories, la plus pertinente en premier (elle sert au fil d'Ariane). Une nouvelle catégorie doit être ajoutée à `categoryMap` dans `src/pages/c/[category].astro` ET à `categorySlugMap` dans `src/layouts/ArticleLayout.astro`.

---

## Règles éditoriales (non négociables)

- **Jamais de tiret cadratin « — »** : utiliser des parenthèses, deux-points ou une virgule.
- **Jamais de H1 dans le corps** : le layout l'injecte depuis `title`. Le corps commence par l'intro, puis des H2.
- **Pas d'emoji**, y compris dans les titres de section (pas de ⭐ pour les notes : écrire « 4,6/5 »).
- **Pas de « la maison »** pour désigner un client : utiliser le nom de l'entreprise.
- **Aucune donnée inventée** : entreprises, adresses, notes, avis, chiffres, citations. Ce qui n'est pas vérifiable est retiré.
- **Ton** : vouvoiement, factuel, phrases courtes, pas de superlatifs creux (« incontournable », « véritable », « n'hésitez pas »).
- **Liens externes** vers des sources fiables uniquement. Liens internes au format `/slug/`.

### Année : règle evergreen

Pas d'année dans le titre ni le corps, sauf contenu intrinsèquement daté :

| Mettre l'année | Ne pas mettre l'année |
|---|---|
| Salaires | Définitions et guides conceptuels |
| Taux fiscaux, seuils réglementaires | Faits historiques |
| Comparatifs de produits/services | Guides pratiques stables, « comment faire X » |
| Classements annuels | Listes d'entreprises locales |

Pour signaler la fraîcheur : mettre à jour `updatedDate`. Dans le corps, préférer « aujourd'hui », « actuellement », « en France ».

---

## HTML inline dans le markdown

### Règle 1 : zéro ligne vide à l'intérieur d'un bloc HTML

En CommonMark, une ligne vide dans un `<figure>`, `<div>`, `<script>`… termine le bloc : la suite s'affiche comme du code sur la page. Écrire les blocs HTML sur des lignes consécutives.

### Règle 2 : jamais de code fence dans un article

Aucune ligne commençant par ` ``` ` dans un fichier d'article. Le JSON-LD et les infographies s'écrivent en HTML brut, directement dans le markdown.

### Règle 3 : JSON-LD

Le layout génère déjà **Article** et **BreadcrumbList** pour chaque article. Ne jamais les réécrire dans le corps. Seuls schémas à ajouter, en fin d'article :

- **FAQPage** : dès qu'il y a une section FAQ, avec les mêmes questions et réponses que dans le texte.
- **ItemList** : pour les articles locaux (voir la commande dédiée).

Modèle FAQPage (à copier tel quel, sans backticks) :

    <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
    {"@type":"Question","name":"[Question 1] ?","acceptedAnswer":{"@type":"Answer","text":"[Réponse 1]"}},
    {"@type":"Question","name":"[Question 2] ?","acceptedAnswer":{"@type":"Answer","text":"[Réponse 2]"}}
    ]}
    </script>

(Modèle indenté ici pour l'affichage : dans l'article, aucune indentation.)

---

## Infographies

Modèles prêts à copier : `.claude/references/infographies.html` (grille de métriques, barres de comparaison). Les lire avant d'en insérer une.

- 1 ou 2 par article, seulement quand des chiffres se prêtent à la visualisation. Pas d'infographie qui répète un tableau.
- Ordre dans une section : H2, texte intro court, infographie, texte d'explication, tableau.
- Toujours indiquer la source dans la légende.

---

## Image hero

### Génération

```bash
node scripts/generate-hero.mjs [slug] "[prompt en anglais]"
```

FLUX.2 klein 4B via **Cloudflare Workers AI** (quota gratuit : 10 000 Neurons par jour, environ 60 images, remis à zéro à 00:00 UTC). Identifiants dans `.env.local` : `CLOUDFLARE_ACCOUNT_ID` et `CLOUDFLARE_API_TOKEN` (token avec la permission « Workers AI »). Le script écrit `public/uploads/YYYY/MM/[slug].webp` (1344x768, webp qualité 85) et affiche la valeur de `heroImage`. Une erreur 429 signifie que le quota du jour est atteint.

### Direction artistique

Une photo éditoriale réaliste : **une seule personne en action, visage visible**, en lien direct avec le sujet, lumière naturelle, faible profondeur de champ, tons chauds et neutres.

**Modèle de prompt :**

```
Realistic editorial photograph of a [AGE]-year-old [GENDER] [ETHNICITY] [PROFESSION],
face clearly visible, [ACTION précise liée au sujet], [LIEU],
natural window light, shallow depth of field, warm neutral tones,
candid moment, 35mm lens, no text, no logos, no watermark
```

**Diversité** : avant de choisir le profil, lire le `heroImageAlt` des 3 derniers articles publiés (`ls -t src/content/articles | head -3`) et choisir un profil différent (genre, tranche d'âge 25-30 / 35-45 / 50-60, origine).

**Action et lieu selon le thème :**

| Thème | Action | Lieu |
|---|---|---|
| Fiscalité, comptabilité | reviewing documents on a laptop, pen in hand | modern minimalist office |
| Finance, investissement | analyzing charts on dual monitors | modern office with glass walls |
| RH, carrière, salaire | conducting a video call, smiling | bright meeting room |
| Marketing | sketching ideas on a whiteboard | creative studio |
| Tech, IA, cybersécurité | typing on a keyboard, focused | tech office, screens in background |
| Management, stratégie | leading a small team meeting | meeting room |
| Immobilier | examining architectural plans | bright apartment or agency |
| E-commerce, vente | packing a parcel at a desk | small business workspace |
| Article local (métier) | le geste du métier (painting a wall, repairing a laptop…) | le lieu réel du métier (chantier, atelier, boutique), pas un bureau |

**À éviter** (rendu raté ou cliché) : poignée de main, plusieurs personnes au premier plan, écrans ou documents avec du texte lisible, mains en gros plan, logos et marques, symboles abstraits (ampoules, flèches, pièces de monnaie qui volent).

### Contrôle

Après génération, ouvrir l'image (outil Read sur le .webp) et vérifier : visage net et naturel, mains correctes, aucun texte parasite, rapport avec le sujet. Si un défaut est visible, regénérer avec un prompt ajusté (2 essais maximum, puis garder le meilleur et le signaler).

Renseigner ensuite `heroImageAlt` en français, à partir de l'image obtenue (ex : « Comptable d'une quarantaine d'années relisant des factures sur son ordinateur »).

### Image fournie par l'utilisateur

Si l'utilisateur dépose une image (« j'ai mis l'image X dans le dossier ») :

1. La localiser dans `public/uploads/`.
2. La convertir en webp qualité 85, nommée d'après le slug, dans le dossier du mois :
   ```bash
   node -e "require('sharp')('[input]').webp({quality:85}).toFile('public/uploads/YYYY/MM/[slug].webp').then(()=>console.log('OK'))"
   ```
3. Supprimer l'original (`rm`), mettre à jour `heroImage` et `heroImageAlt`, supprimer l'image générée devenue inutile.
4. Commiter et pousser (pipeline `fix/[slug]`).

Ne jamais commiter un `.jpg` ou `.png` (`npm run check` le signale).

---

## Création en batch

Pour plusieurs articles d'un coup, utiliser l'outil **Workflow** (la demande d'un batch vaut accord pour lancer le workflow) :

- Phase 1 (parallèle) : un agent par article, qui suit le pipeline étapes 1 à 6 de sa commande (anti-doublon, rédaction, chiffres, maillage, image, `npm run check`).
- Phase 2 (parallèle) : relecture qualité de chaque article par un autre agent (règles éditoriales, chiffres, cohérence FAQ / JSON-LD).
- Phase 3 (séquentielle) : `npm run build`, puis un commit par article, merges et un seul push.

Dans un même batch, attribuer à l'avance un profil différent à chaque image hero.

---

## Pages légales

Les pages `mentions-legales`, `politique-confidentialite`, `politique-de-cookies`, `nous-contacter` ont `noindex: true` automatiquement via `[slug].astro` et sont exclues du sitemap. Ne pas les modifier sans raison.
