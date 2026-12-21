Crée et publie un article sponsorisé (partenariat éditorial) sur : **$ARGUMENTS**

Suis le **pipeline de publication** de `CLAUDE.md`. Ce qui suit est propre aux articles sponsorisés.

## 1. Ce qu'il faut avant de commencer

Il faut que l'utilisateur ait fourni :

- le nom du client et son site ;
- soit un texte à intégrer, soit un brief (sujet, angle, longueur) ;
- les liens à placer avec leurs ancres (en général 1 à 3).

S'il manque le client ou les liens, demande-les avant d'écrire. Le reste peut être déduit du sujet.

## 2. Anti-doublon

Vérifie qu'aucun article existant ne traite déjà le même sujet (commandes dans `CLAUDE.md`). Si c'est le cas, signale-le avant de continuer : le client devra choisir un autre angle.

## 3. Rédaction

- **Texte fourni par le client** : le reprendre en appliquant toutes les règles éditoriales de `CLAUDE.md` (tiret cadratin, H1, emoji, structure H2). Corriger le style et les fautes sans changer le fond. Retirer les affirmations invérifiables ou trompeuses et le signaler à l'utilisateur.
- **Brief** : rédiger 1 000 à 1 800 mots avec la structure d'un article informationnel (intro, sections H2, FAQ si pertinent).
- **Point de vue** : Business Trendz parle du client à la troisième personne, par son nom. Jamais « nous » pour le client, jamais « la maison ».
- Ton informatif : l'article doit rester utile au lecteur même sans les liens du client.

## 4. Liens

- Liens vers le client : HTML obligatoire, jamais en markdown (`npm run check` le refuse) :

      <a href="https://site-du-client.fr/page" rel="sponsored nofollow">ancre fournie</a>

- Les liens internes vers d'autres articles du site restent en markdown : `[ancre](/slug/)`.
- Pas d'autres liens externes commerciaux.

## 5. Frontmatter

Comme dans `CLAUDE.md`, avec `author: "Partenariat éditorial"`.

## 6. Image hero, vérification et publication

- Image hero générée selon la direction artistique de `CLAUDE.md`, sans logo ni marque du client.
- `npm run check -- [slug]` puis `npm run build`, corrige tout.
- Pipeline git de `CLAUDE.md` jusqu'au push sur `main`, puis mise à jour de la ligne Notion (section « Suivi Notion » de `CLAUDE.md`, Auteur = Partenariat éditorial).

Termine par l'URL publiée et la liste des liens sponsorisés placés (ancre et URL), prête à envoyer au client.
