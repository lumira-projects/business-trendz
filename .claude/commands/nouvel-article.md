Crée et publie un article SEO informationnel pour la requête : **$ARGUMENTS**

Suis le **pipeline de publication** de `CLAUDE.md` (anti-doublon, rédaction, vérification des chiffres, maillage interne, image hero, `npm run check`, git jusqu'à `main`). Les règles éditoriales, le frontmatter, le JSON-LD et la direction artistique sont dans `CLAUDE.md`. Ce qui suit est propre à ce type d'article.

## 1. Anti-doublon

Cherche un article existant sur le même sujet (commandes dans `CLAUDE.md`). S'il en existe un sur la même intention, arrête-toi et propose de le mettre à jour.

## 2. Analyse de la SERP et intention de recherche

Fais l'analyse de la SERP (étape 2 du pipeline de `CLAUDE.md`) : top 10, fan-out, longueur cible, angle différenciant. Identifie l'intention et adapte la structure :

| Intention | Exemple | Ce que l'article doit contenir |
|---|---|---|
| Informative / données | « salaire médian France » | chiffres clés sourcés, tableau, infographie |
| Comparative | « meilleur logiciel comptabilité » | critères, tableau comparatif, recommandation par profil |
| Définition | « qu'est-ce que le closing » | définition en 2 phrases dès l'intro, exemples, erreurs fréquentes |
| Pratique / calcul | « calculer son chiffre d'affaires » | formule, exemples chiffrés pas à pas |

Décide si l'année a sa place dans le titre (règle evergreen de `CLAUDE.md`).

## 3. Rédaction

Longueur : la longueur cible issue de l'analyse SERP (1 200 à 3 000 mots). Viser l'exhaustivité sur l'intention, pas le volume. Appliquer « Structure answer-first » de `CLAUDE.md`.

Structure :

- **Intro (~120-150 mots)** : réponse directe à la requête dès les 2 premières phrases (chiffre clé ou définition), puis ce que le lecteur va trouver.
- **4 à 6 sections H2** : chaque H2 répond à une sous-question réelle de la requête. H3 si nécessaire.
- **Section pratique** : conseils, erreurs à éviter ou méthode en 3 à 5 points numérotés.
- **FAQ** (`## FAQ`) : 5 questions minimum en H3, des questions de longue traîne différentes des H2, réponses directes de 50 à 100 mots.
- **JSON-LD FAQPage** en fin de fichier (modèle dans `CLAUDE.md`), sans backticks.

Infographies : 1 ou 2 si les chiffres s'y prêtent, en copiant un modèle de `.claude/references/infographies.html`.

## 4. Vérification des chiffres et maillage

- Vérifie par recherche web chaque chiffre susceptible d'évoluer, cite la source avec un lien.
- Ajoute 2 à 4 liens internes sortants, et 1 à 2 liens entrants depuis des articles existants (étape 5 du pipeline de `CLAUDE.md`).

## 5. Image hero

Génère l'image selon la direction artistique de `CLAUDE.md` (profil différent des 3 derniers articles), contrôle-la visuellement, puis renseigne `heroImage` et `heroImageAlt`.

## 6. Vérification et publication

```bash
npm run check -- [slug]
npm run build
```

Corrige tout, puis exécute le pipeline git de `CLAUDE.md` jusqu'au push sur `main`. Vérifie que la page répond en ligne, puis mets à jour la ligne de l'article dans Notion (section « Suivi Notion » de `CLAUDE.md`).

Termine par un récapitulatif court : URL `https://business-trendz.com/[slug]/`, titre, nombre de mots, sources principales, liens internes ajoutés, colonnes Notion mises à jour.
