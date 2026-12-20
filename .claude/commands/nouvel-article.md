Crée un article SEO complet (non-local) pour la requête : **$ARGUMENTS**

## Étape 1 — Recherche et analyse de l'intent

Identifie l'intent de la requête :
- **Informatif** (ex: "salaire médian France", "comment calculer la TVA") → guide complet avec données chiffrées
- **Comparatif** (ex: "meilleur logiciel comptabilité") → tableau comparatif + critères
- **Définition / explicatif** (ex: "qu'est-ce que le closing") → définition + exemples + FAQ
- **Calculateur / outil** (ex: "calculer son chiffre d'affaires") → explications + formules + exemples chiffrés

Adapte la structure et la profondeur selon cet intent.

## Étape 2 — Détermine les métadonnées de l'article

- **slug** : kebab-case de la requête (ex: `salaire-median-france`)
- **title** : titre optimisé SEO, inclut la requête principale + année si pertinent
- **title_tag** : max 60 chars, format "[Sujet] : [valeur ajoutée] | Business Trendz"
- **description / meta_description** : ~155 chars, inclure la requête + chiffre clé ou valeur différenciante
- **categories** : selon le secteur (Business, Finance, Entreprise, Fiscalité, Marketing…)
- **heroImage** : `/uploads/2026/05/[slug].webp` (placeholder)
- **heroImageAlt** : description visuelle précise de l'image
- **readingTime** : estimer (~1 min / 250 mots)
- **pubDate / updatedDate** : date du jour en ISO 8601
- **author** : `"François Aublin"` (toujours)

Frontmatter complet à utiliser :
```yaml
---
title: ""
title_tag: ""
description: ""
meta_description: ""
slug: ""
date: "YYYY-MM-DD"
pubDate: "YYYY-MM-DDT00:00:00.000Z"
updatedDate: "YYYY-MM-DDT00:00:00.000Z"
categories:
  - ""
image: "/uploads/2026/05/[slug].webp"
image_alt: ""
heroImage: "/uploads/2026/05/[slug].webp"
heroImageAlt: ""
author: "François Aublin"
readingTime: X
---
```

## Étape 3 — Rédige l'article

**Ne jamais inclure de H1 dans le corps markdown.** Le layout l'injecte depuis le frontmatter `title`.

### Structure recommandée

```
[Intro ~150 mots]
Accroche avec le chiffre ou fait clé + pourquoi ce sujet est important + 
ce que le lecteur va trouver dans l'article.

## [Section principale 1 — données ou concept central]

[Texte intro de section]
[Infographie si données visualisables — voir étape 3b]
[Texte d'explication]
[Tableau si données tabulaires]

## [Section 2 — approfondissement ou angle complémentaire]

## [Section 3 — cas pratiques, exemples, calculs]

## [Section 4 — comparaisons, contexte, limites]

## [Section conseil / comment choisir / erreurs à éviter]
[Guide pratique en 3-5 points numérotés. ~150-200 mots.]

## FAQ

### [Question 1 — requête longue traîne] ?
[Réponse directe ~60-100 mots]

### [Question 2] ?
[...]
[5 questions minimum, couvrant les doutes fréquents]
```

**Longueur cible** : 1 500–3 000 mots selon la complexité du sujet. Viser l'exhaustivité sur l'intent, pas le volume.

## Étape 3b — Infographies inline (si pertinent)

Ajoute une ou deux infographies HTML/CSS directement dans le markdown **quand les données s'y prêtent** : stats clés à retenir, comparaisons chiffrées, distributions, fourchettes, classements. Ne pas en ajouter si les données sont trop peu différenciées ou si l'infographie n'apporte pas de valeur au-delà du tableau.

**Ordre obligatoire dans chaque section :** H2 → Texte intro court → Infographie → Texte d'explication → Tableau. Jamais l'infographie après le tableau.

### Quand ajouter une infographie dans un article non-local

| Type de contenu | Infographie utile ? | Format recommandé |
|---|---|---|
| Article de données (salaires, stats, chiffres) | Oui | Grille de métriques clés |
| Guide / HowTo | Si étapes ou comparaison de valeurs | Barres ou grille |
| Définition / explicatif | Seulement si schéma conceptuel | Grille 2-3 cases |
| Comparatif produits/services | Oui | Barres horizontales |
| Calculateur / formules | Si résultat visualisable | Métrique centrale + contexte |

### Pattern HTML à respecter

```html
<figure style="margin:2.5em 0;font-family:Inter,-apple-system,sans-serif;border:1px solid rgba(10,10,10,0.06);border-radius:16px;overflow:hidden">
<div style="height:5px;background:linear-gradient(135deg,#1E3A8A 0%,#6366F1 35%,#EC4899 70%,#FF6B6B 100%)"></div>
<div style="padding:1.5rem 1.75rem">
  <!-- Eyebrow label -->
  <p style="margin:0 0 1.25rem;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#9A9A9A;font-weight:600">
    [Titre descriptif court · Source si applicable]
  </p>

  <!-- Grille de métriques clés (adapter le nombre de colonnes) -->
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:1rem">
    <!-- Carte neutre -->
    <div style="padding:1rem;background:#FAFAFA;border-radius:12px;text-align:center;border:1px solid rgba(10,10,10,0.06)">
      <div style="font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#9A9A9A;margin-bottom:6px">[Label]</div>
      <div style="font-family:'Archivo Black',sans-serif;font-size:22px;color:#0A0A0A;margin-bottom:4px">[Valeur]</div>
      <div style="font-size:11px;color:#9A9A9A">[Sous-label]</div>
    </div>
    <!-- Carte mise en avant avec gradient -->
    <div style="padding:1rem;background:linear-gradient(135deg,rgba(30,58,138,0.05),rgba(255,107,107,0.05));border-radius:12px;text-align:center;border:1px solid rgba(30,58,138,0.15)">
      <div style="font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#9A9A9A;margin-bottom:6px">[Label clé]</div>
      <div style="font-family:'Archivo Black',sans-serif;font-size:22px;background:linear-gradient(135deg,#1E3A8A,#FF6B6B);-webkit-background-clip:text;background-clip:text;color:transparent;margin-bottom:4px">[Valeur]</div>
      <div style="font-size:11px;color:#9A9A9A">[Sous-label]</div>
    </div>
  </div>

  <!-- Barres de comparaison horizontales (optionnel) -->
  <!-- <div style="display:flex;flex-direction:column;gap:10px">
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:4px">
        <span style="font-size:13px;color:#0A0A0A">[Nom]</span>
        <span style="font-family:'Archivo Black',sans-serif;font-size:13px;color:#0A0A0A">[Valeur]</span>
      </div>
      <div style="height:8px;background:#F4F4F4;border-radius:999px;overflow:hidden">
        <div style="height:100%;width:[X]%;background:linear-gradient(135deg,#1E3A8A,#FF6B6B);border-radius:999px"></div>
      </div>
    </div>
  </div> -->

  <!-- Note de bas de figure -->
  <p style="margin:0;font-size:11px;color:#9A9A9A;border-top:1px solid rgba(10,10,10,0.06);padding-top:0.75rem">
    [Légende ou note méthodologique courte]
  </p>
</div>
</figure>
```

### Règles de design système

| Élément | Valeur |
|---|---|
| Gradient barre top | `linear-gradient(135deg,#1E3A8A 0%,#6366F1 35%,#EC4899 70%,#FF6B6B 100%)` |
| Fond figure | `#FAFAFA` ou `#FFFFFF` |
| Fond carte neutre | `#FAFAFA` + `border:1px solid rgba(10,10,10,0.06)` |
| Fond carte mise en avant | `linear-gradient(135deg,rgba(30,58,138,0.05),rgba(255,107,107,0.05))` + `border:1px solid rgba(30,58,138,0.15)` |
| Chiffre principal | `font-family:'Archivo Black',sans-serif` · 22-48px · `color:#0A0A0A` |
| Chiffre gradient | ajouter `background:linear-gradient(135deg,#1E3A8A,#FF6B6B);-webkit-background-clip:text;background-clip:text;color:transparent` |
| Eyebrow / labels | Inter 10-11px · `letter-spacing:0.14-0.16em` · `text-transform:uppercase` · `color:#9A9A9A` |
| Radius blocs internes | `12px` |
| Radius figure | `16px` |
| Barres de données | gradient ou `#0A0A0A` · `border-radius:999px` |
| Pas d'icônes ni emojis | — |

## Étape 4 — Schema.org JSON-LD

Choisir le type selon l'article :

**Article informatif / guide :**
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "[Titre de l'article]",
  "description": "[meta_description]",
  "author": {
    "@type": "Person",
    "name": "François Aublin"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Business Trendz"
  },
  "datePublished": "[pubDate]",
  "dateModified": "[updatedDate]"
}
</script>
```

**Article avec FAQ (toujours inclure si une section FAQ est présente) :**
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[Question 1] ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Réponse complète]"
      }
    }
  ]
}
</script>
```

Si les deux s'appliquent, inclure les deux blocs JSON-LD séparés.

## Étape 5 — Workflow git

```bash
git checkout main
git checkout -b articles/[slug]
# Créer src/content/articles/[slug].md avec le contenu complet
git add src/content/articles/[slug].md
git commit -m "feat: publish article [slug]"
git checkout staging
git merge articles/[slug] --no-ff -m "Merge articles/[slug] into staging"
git checkout main
```

Annonce à l'utilisateur que l'article est sur staging et prêt à relire avant merge sur main.
