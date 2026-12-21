Publication automatique du jour : crée et met en ligne **3 articles** à partir des mots-clés « À créer » de Notion, sans intervention.

Cette commande est lancée chaque matin par une tâche planifiée. Personne ne relit pendant le run : ne pose aucune question, prends les décisions prévues ci-dessous et note-les dans le récapitulatif final. Toutes les règles (pipeline, éditorial, image, git, Notion) sont dans `CLAUDE.md` : lis-le en entier avant de commencer.

## 0. Préparation

```bash
cd "/Users/francoisaublin/Side Projects/business-trendz.com/site"
git status --porcelain
git checkout main && git pull --ff-only origin main
```

- Si `git status` montre des modifications non commitées : **arrête le run** sans rien toucher (c'est un travail en cours de François) et termine par le récapitulatif « Run annulé : modifications locales non commitées » avec la liste des fichiers.
- Si le pull échoue : arrête le run et signale l'erreur.

## 1. Sélection des mots-clés (une seule requête Notion)

Le quota de requêtes Notion est très limité : fais **une seule** requête de lecture pour toute la sélection, en mode `rows`, sur la data source `collection://43caacf2-f10e-812c-9bb1-000ba6f87322` :

- filtre : `Statut` (status) = option `À créer` ET `Type` (select) = `Article` ET `Format` (select) n'est aucun de `Calcul / simulateur`, `Avis`, `Liste locale`, `Actualité`, `Partenariat`, `Hub` ;
- tri : `Priorité` croissant, puis `Volume` décroissant ;
- `limit` : 30 ; propriétés : `Page`, `Mot-clé`, `Chemin`, `Priorité`, `Volume`, `Format`, `Intention`, `Thématique`, `Topics`, `Topic principal`, `Notes`.

Ordre de traitement : l'ordre renvoyé, sauf que les lignes avec un `Volume` inférieur à 100 (ou vide) passent après toutes les autres.

Si Notion répond que le quota est atteint : attends le délai indiqué dans l'erreur (par tranches de `sleep` de 9 minutes au plus), réessaie **une fois**, puis arrête le run et signale-le si ça échoue encore.

Si la requête ne renvoie **aucune ligne** : passe directement à la section 4 (« Backlog vide »).

## 2. Production : un article après l'autre

Objectif : **3 articles publiés**. Essaie au plus **5 lignes** dans le run. Traite chaque article **de bout en bout jusqu'à sa mise en ligne** avant de passer au suivant : un échec sur un article ne bloque pas les autres.

Pour chaque ligne, applique le pipeline de `CLAUDE.md` avec la commande `.claude/commands/nouvel-article.md` (lis-la), en reprenant de la ligne Notion : `Page` comme base du titre, `Chemin` comme slug s'il est rempli, `Mot-clé` comme requête, `Notes` comme brief. Précisions propres au run automatique :

- **Doublon** (un article existant couvre déjà la même intention) : ne pas écrire. Passer la ligne Notion en `Abandonné` et ajouter dans `Notes` : « Doublon de /[slug-existant]/ (publication auto du [date]) ». Passer à la ligne suivante.
- **Sujet hors périmètre** (santé, politique, sujet qui ne sert pas un site business et finance) : ne pas écrire, laisser la ligne telle quelle, le signaler dans le récapitulatif.
- **Profil de l'image hero** : différent des 3 derniers articles publiés, y compris ceux publiés plus tôt dans ce run.
- **Relecture** (étape 8 du pipeline) : obligatoire. Lance un sous-agent avec le chemin du fichier et la checklist « Relecture avant publication » de `CLAUDE.md`, corrige ce qu'il remonte, puis relance `npm run check` et `npm run build`.
- **Liens entrants** : ne modifie pas un article existant déjà modifié plus tôt dans ce run. Si le paragraphe qui reçoit le lien contient une erreur factuelle avérée, corrige-la (exception prévue à l'étape 5 du pipeline) et indique-la dans « Points d'attention » avec sa source.
- **Échec** (check ou build toujours en erreur après 2 tentatives de correction, quota d'image atteint, chiffre clé invérifiable qui vide l'article de son sens) : ne rien publier pour cet article. Remets le repo propre (`git checkout main`, supprime la branche locale et les fichiers créés, annule les modifications des articles existants), passe la ligne Notion en `En rédaction` avec dans `Notes` la raison de l'échec, et passe à la ligne suivante.
- **Publication** : pipeline git de `CLAUDE.md` jusqu'au push sur `main`, un commit par article. Puis attendre que `https://business-trendz.com/[slug]/` réponde 200 (jusqu'à 5 minutes, contrôle toutes les 30 secondes). Si la page ne répond pas, le noter dans le récapitulatif sans revenir en arrière.
- **Notion** : après la mise en ligne, mise à jour de la ligne selon « Suivi Notion » de `CLAUDE.md` (Statut `Publié`, Lien, Auteur `François Aublin`, Mots, dates du jour…). La mise à jour d'une page ne consomme pas le quota de requêtes : ne relance pas de requête de lecture pour retrouver la ligne, utilise l'URL obtenue à l'étape 1.

## 3. Récapitulatif final

Termine le run par ce message, court et factuel (c'est lui que François lit) :

    Publication auto du [date] : [N]/3 articles en ligne

    En ligne :
    - [Titre] : https://business-trendz.com/[slug]/ ([mots] mots, liens entrants depuis /[a]/, /[b]/)

    Écartés ou en échec :
    - [mot-clé] : [doublon de /x/ | hors périmètre | échec : raison]

    Points d'attention : [chiffres retirés faute de source, image regénérée, page lente à répondre… ou « aucun »]

    Reste en file : [nombre de lignes renvoyées à l'étape 1 moins celles traitées, en précisant « au moins » si la requête en a renvoyé 30]

## 4. Backlog vide

Quand l'étape 1 ne renvoie aucune ligne :

- **Si on est lundi** : fais l'analyse complète ci-dessous.
- **Les autres jours** : termine par le seul message « Plus d'articles disponibles dans Notion. Analyse des articles à enrichir et des nouveaux mots-clés : lundi prochain. » et n'utilise aucun outil de plus.

Analyse du lundi (lecture seule : ne modifie ni le repo ni Notion) :

1. **Articles à enrichir** :
   - une requête Notion `rows` sur la même data source avec `Statut` = `À enrichir` ;
   - `npm run check -- --all` : relève les articles signalés comme courts (moins de 1 000 mots) ;
   - les articles datés (salaires, taux, seuils, barèmes) dont `updatedDate` a plus de 12 mois.

   Classe-les par intérêt (volume Notion si connu) et indique pour chacun ce qu'il faudrait faire en une ligne. Ne propose pas de changer les titres longs ni les années dans les titres : ils sont gelés jusqu'à la refonte de 2027.
2. **Nouveaux mots-clés à valider** : 10 à 20 propositions, chacune avec sa source et son volume quand il est connu :
   - requêtes Search Console où le site se classe entre la 8e et la 30e position sans page dédiée (Ahrefs `gsc-keywords`) ;
   - mots-clés des clusters faibles : Immobilier, Investissement, Entrepreneuriat, Stratégie (Ahrefs `keywords-explorer-matching-terms` ou `related-terms`, volume FR) ;
   - vérifie pour chacun qu'aucun article existant ni aucune ligne Notion ne le couvre déjà.

   Si Ahrefs refuse l'accès, dis-le et propose à partir de recherches web, sans inventer de volume. **N'ajoute rien dans Notion** : François valide la pertinence lui-même.

Message final :

    Plus d'articles disponibles dans Notion.

    Articles à enrichir ([N]) :
    - /[slug]/ : [raison] → [action proposée]

    Nouveaux mots-clés à valider ([N]) :
    - [mot-clé] : [volume ou « volume inconnu »], [source], [format pressenti]
