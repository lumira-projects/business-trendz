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
| Publication automatique | rien : les mots-clés viennent de Notion | `/publication-auto` (lancée chaque jour par une tâche planifiée) |

Ce repo est le **seul circuit de création de contenu** du site. L'ancien dossier `~/Side Projects/seo-content-pipeline` est archivé : ses bonnes pratiques (analyse de la SERP, fan-out, liens entrants, relecture) sont intégrées ici.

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
2. **Analyse de la SERP** (articles informationnels ; pas pour les articles locaux ni sponsorisés) :
   - Top 10 Google France : outil Ahrefs `serp-overview` (pays `fr`), sinon recherche web sur la requête.
   - Lire les 3 à 5 premiers résultats accessibles : format dominant (guide, définition, comparatif, calcul), longueur approximative, H2 récurrents, tableaux, chiffres cités et leurs sources.
   - Fan-out : 8 à 12 sous-questions que se pose l'internaute (« Autres questions posées », suggestions de recherche, Ahrefs `keywords-explorer-search-suggestions` si disponible).
   - En déduire en quelques lignes : l'intention, le format attendu, la longueur cible (proche de la médiane du top, entre 1 200 et 3 000 mots), ce que tous les concurrents couvrent (à couvrir aussi) et le **manque** qu'aucun ne traite bien (notre angle).
   Cette analyse reste dans la session : rien n'est écrit dans le repo.
3. **Rédaction** selon la commande du type, en appliquant « Structure answer-first » (plus bas). Les H2 reprennent les sous-questions réelles du fan-out, la FAQ celles qui restent.
4. **Vérification des chiffres** : tout chiffre susceptible d'évoluer (taux, seuils, frais, prix, salaires, barèmes) est vérifié par une recherche web sur une source officielle ou la source primaire (service-public.fr, impots.gouv.fr, URSSAF, INSEE, site officiel de la marque). Citer la source dans le texte avec un lien. Un chiffre qui ne peut pas être vérifié est retiré, jamais estimé.
5. **Maillage interne**, dans les deux sens :
   - **Sortants** : 2 à 4 liens vers des articles existants réellement liés au sujet, au fil du texte, 1 par section H2 au maximum, avec une ancre descriptive qui nomme le sujet de la page cible : `[ancre descriptive](/slug-existant/)`. Jamais « cliquez ici », « en savoir plus », « ici ». Ne lier qu'à des slugs qui existent dans `src/content/articles/`.
   - **Entrants** : dans 1 à 2 articles existants qui évoquent le sujet sans le développer, transformer une phrase existante en lien vers le nouvel article (modification minimale : une phrase, pas de réécriture, ne pas toucher au titre ni à `updatedDate`). Si aucun article ne s'y prête, ne rien forcer. Exception : si le paragraphe qui reçoit le lien contient une erreur factuelle avérée (contredite par une source officielle ou par le nouvel article), corriger aussi cette erreur, au plus le paragraphe concerné, et la signaler dans le récapitulatif avec la source.
6. **Image hero** : générer l'image (voir « Image hero »), puis la regarder avant de continuer.
7. **Vérification automatique**, sur le nouvel article et sur chaque article modifié pour les liens entrants :
   ```bash
   npm run check -- [slug] [slugs-modifiés...]
   npm run build
   ```
   Corriger toutes les erreurs (✗). Les avertissements (!) sont à corriger dans le nouvel article sauf raison valable.
8. **Relecture** (obligatoire en publication automatique et en batch, conseillée sinon) : un sous-agent qui n'a pas écrit l'article le relit avec la checklist de « Relecture avant publication » et renvoie la liste des défauts. Les corriger, puis relancer l'étape 7.
9. **Git** : pipeline complet ci-dessous, jusqu'au push sur `main`.
10. **Mise en ligne** : attendre que `https://business-trendz.com/[slug]/` réponde 200 (déploiement Cloudflare, environ 1 minute).
11. **Suivi Notion** : mettre à jour la ligne de l'article (voir ci-dessous). Étape obligatoire à chaque publication ou mise à jour d'article.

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
git add src/content/articles/[slug].md public/uploads/[YYYY]/[MM]/[slug].webp [articles modifiés pour les liens entrants]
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

### Structure answer-first

Les moteurs de recherche et les IA (AI Overviews, ChatGPT, Perplexity) extraient surtout le début de la page et le début de chaque section.

- **Intro** : les 2 premières phrases répondent directement à la requête (chiffre clé, définition ou verdict), réutilisables telles quelles. Le contexte vient après.
- **Chaque H2** commence par sa réponse factuelle en 1 à 3 phrases, puis développe.
- **H2 explicites**, jamais créatifs : une sous-question réelle (« Comment calculer X ? », « Quelle différence entre X et Y ? »).
- **Paragraphes de 3 phrases maximum.** Un tableau dès qu'il y a 3 éléments ou plus à comparer.
- **Entités précises** plutôt que des formulations vagues : noms d'organismes, de lois, de dispositifs, de marques (« l'URSSAF », « le régime micro-BIC » plutôt que « l'administration », « certains régimes »).
- **FAQ** : chaque réponse commence par la réponse (chiffre, oui/non, définition), se comprend seule et met un lien vers la source de son chiffre clé. Une question déjà traitée par l'intro ou un H2 n'a pas sa place dans la FAQ. Pas de FAQ s'il ne reste aucune vraie question.
- **Dernière section avant la FAQ** : « Ce qu'il faut retenir » si utile, jamais « Conclusion ».

### Formulations interdites

« Dans cet article », « au fil des prochaines sections », « vous allez découvrir », « pour conclure », « en conclusion », « il est important de noter », « il convient de », « sans aucun doute », « n'hésitez pas », « incontournable », « véritable », et les adverbes de remplissage (« vraiment », « absolument », « tout simplement »). `npm run check` signale les principales.

Pas non plus d'affirmation invérifiable sur ce que font les autres : « la plupart des simulateurs oublient… », « peu de guides expliquent… », « ce que les autres sites ne disent pas… ». Notre angle se montre en le traitant, pas en le revendiquant.

### Relecture avant publication

Checklist du relecteur (étape 8 du pipeline) :

- La requête principale est dans le `title`, l'intro répond dès les 2 premières phrases.
- Chaque chiffre a une source vérifiable citée avec un lien ; aucun chiffre, nom, citation ou avis inventé.
- Les H2 couvrent ce que couvre le top Google, plus l'angle différenciant.
- Aucune règle éditoriale enfreinte (tiret cadratin, emoji, H1, formulations interdites, affirmation sur ce que font les autres, année hors règle evergreen).
- FAQ : questions en H3, réponse dès la première phrase, chiffres clés sourcés avec un lien, aucune question qui répète un H2 ou l'intro.
- Liens internes pertinents, ancres descriptives ; liens entrants limités à une phrase chacun.
- `description` de 140 à 160 caractères, avec la requête et une valeur différenciante.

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

- **ItemList** : pour les articles locaux (voir la commande dédiée).

**FAQPage** est généré au build à partir de la section FAQ affichée (`src/lib/rehype-faq-schema.mjs`). Ne jamais l'écrire dans l'article : `npm run check` le refuse. Pour que la FAQ soit reconnue :

- un H2 qui contient « FAQ » ou « Questions fréquentes » ;
- chaque question en H3, sans numéro ni gras, suivie de sa réponse ;
- le texte qui suit la FAQ est séparé par un H2, une ligne `---`, un bloc HTML ou un paragraphe entièrement en italique.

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

- Phase 1 (parallèle) : un agent par article, qui suit le pipeline étapes 1 à 7 de sa commande (anti-doublon, SERP, rédaction, chiffres, maillage, image, `npm run check`). Deux articles du batch ne modifient pas le même article existant pour les liens entrants.
- Phase 2 (parallèle) : relecture de chaque article par un autre agent (checklist « Relecture avant publication »).
- Phase 3 (séquentielle) : `npm run build`, puis un commit par article, merges et un seul push.

Dans un même batch, attribuer à l'avance un profil différent à chaque image hero.

---

## Pages légales

Les pages `mentions-legales`, `politique-confidentialite`, `politique-de-cookies`, `nous-contacter` ont `noindex: true` automatiquement via `[slug].astro` et sont exclues du sitemap. Ne pas les modifier sans raison.
