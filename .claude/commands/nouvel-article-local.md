Crée et publie un article SEO local (liste d'entreprises) pour la requête : **$ARGUMENTS**

Suis le **pipeline de publication** de `CLAUDE.md` (anti-doublon, rédaction, vérification, maillage interne, image hero, `npm run check`, git jusqu'à `main`). Les règles éditoriales, le frontmatter et la direction artistique sont dans `CLAUDE.md`. Ce qui suit est propre aux articles locaux.

## 1. Anti-doublon

Cherche un article existant sur le même métier et la même ville (commandes dans `CLAUDE.md`). S'il en existe un, arrête-toi et propose de le mettre à jour.

## 2. Collecte des données

```bash
node scripts/scrape-local-maps.mjs "$ARGUMENTS"
```

Le script renvoie en JSON jusqu'à 10 résultats : `name`, `rating`, `reviewCount`, `placeUrl`, `schedule`, `rawLines`. Dans `rawLines`, repère l'adresse (numéro + rue ou code postal), le téléphone (10 chiffres), la catégorie (courte ligne d'activité).

Écarte les résultats sans rapport avec la requête, fermés définitivement, ou avec moins de 5 avis.

**Si moins de 5 entreprises restent** : complète par une recherche web (sites officiels, Pages Jaunes, annuaires professionnels). Chaque entreprise ajoutée doit avoir une source vérifiable : son site ou une fiche annuaire avec adresse. Si la liste reste courte, publie une liste plus courte (minimum 5, sinon arrête-toi et signale-le à l'utilisateur).

**Ne jamais inventer** une entreprise, une adresse, une note ou un nombre d'avis. Un champ inconnu s'écrit « Non communiqué ».

## 3. Métadonnées propres au local

- **title** : « Les [N] meilleures [entreprises / métier] à [Ville] : notre sélection », sans année. [N] = nombre réel d'entreprises de la liste.
- **categories** : souvent `Services` ou `Entreprise`, plus la catégorie du secteur.

## 4. Rédaction

Structure :

- **Intro (~150 mots)** : contexte local, ce que la liste apporte, critères de sélection (note, volume d'avis, spécialités, présence locale).
- **Infographie récapitulative** après l'intro : nombre d'entreprises, note moyenne, nombre total d'avis (modèle 1 de `.claude/references/infographies.html`). Uniquement avec les données réelles collectées.
- **Une section H2 par entreprise**, format exact (sans emoji ni tiret cadratin) :

      ## 1. [Nom de l'entreprise] : 4,6/5 ([X] avis)

      - **Adresse** : [adresse complète]
      - **Téléphone** : [numéro ou « Non communiqué »]
      - **Horaires** : [horaires ou « Non communiqués »]
      - **Spécialité** : [type d'activité]

      [3 à 5 phrases factuelles : spécialités, type de clientèle, ce qui ressort des informations publiques. Ne rien affirmer qui ne vienne pas des données collectées.]

  Pour une entreprise sans note Google, titre : `## 3. [Nom de l'entreprise]`.

- **`## Comment choisir [un prestataire] à [Ville] ?`** : 5 critères numérotés, environ 200 mots, avec des conseils propres au métier (devis, assurances, labels, délais).
- **`## FAQ`** : 5 questions locales minimum en H3 (prix moyens à vérifier par recherche web, délais, démarches), réponses de 60 à 100 mots.
- **Note de bas de page**, avant le JSON-LD, avec le mois et l'année réels du jour :

      *Données collectées sur Google Maps et sur les sites des entreprises en [mois année]. Horaires et informations susceptibles d'avoir évolué : vérifiez sur le site ou la fiche Google de chaque établissement.*

## 5. JSON-LD

En fin de fichier, sans backticks ni indentation : le bloc **FAQPage** (modèle dans `CLAUDE.md`) puis le bloc **ItemList** ci-dessous. Ne mettre `aggregateRating` que pour les entreprises dont la note vient du scraping.

    <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"ItemList","name":"[title]","numberOfItems":[N],"itemListElement":[
    {"@type":"ListItem","position":1,"item":{"@type":"LocalBusiness","name":"[Nom]","address":{"@type":"PostalAddress","streetAddress":"[rue]","postalCode":"[CP]","addressLocality":"[Ville]","addressCountry":"FR"},"telephone":"[tél si connu]","aggregateRating":{"@type":"AggregateRating","ratingValue":"[4.6]","reviewCount":"[X]"}}}
    ]}
    </script>

(`ratingValue` avec un point décimal dans le JSON.)

## 6. Maillage et image hero

- 2 à 4 liens internes vers des articles existants liés (métier, création d'entreprise, devis…).
- Image hero : personne exerçant le métier dans son vrai lieu de travail (ligne « Article local » du tableau de `CLAUDE.md`), contrôle visuel, puis `heroImage` et `heroImageAlt`.

## 7. Vérification et publication

```bash
npm run check -- [slug]
npm run build
```

Corrige tout, puis exécute le pipeline git de `CLAUDE.md` jusqu'au push sur `main`. Vérifie que la page répond en ligne, puis mets à jour la ligne de l'article dans Notion (section « Suivi Notion » de `CLAUDE.md`).

Termine par un récapitulatif court : URL, nombre d'entreprises retenues, combien viennent du scraping et combien de la recherche web.
