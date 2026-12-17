# La salle de jeux

Site de petits jeux de révision avec classements, jouable sans compte.

## Contenu

- `index.html` : accueil, par rubrique (BTS, Première, Terminale, Perso), avec le podium de chaque jeu
- `classement.html` : classements complets, un onglet par jeu (meilleur score de chaque joueur, ou toutes les parties)
- `jeux/` : un fichier par jeu
- `js/games.js` : les rubriques et la liste des jeux (titre, description, couleurs, empreinte du code)
- `js/access.js` : les codes d'accès
- `js/endings.js` : classement par fins découvertes (Saint-Gratien)
- `js/scores.js` : enregistrement et lecture des scores
- `js/qrcode.js` : petite bibliothèque libre (MIT, « qrcode-generator ») qui dessine les QR codes ; rien à régler
- `js/codes.js` : la liste des codes de la page « Les codes » (rubrique Perso), **chiffrée** ; rien n'y est lisible sans le code à 6 chiffres
- `js/config.js` : adresse et clé publique de la base Supabase
- `css/site.css` : style de l'accueil et du classement

## QR codes

Chaque jeu affiche son QR code dans son menu déroulant de l'accueil. Il est calculé automatiquement à partir de l'adresse du site et du fichier du jeu : un nouveau jeu ajouté dans `js/games.js` a donc son QR sans rien faire de plus. Il ouvre la page du jeu ; si le jeu ou sa rubrique a un code, la page le redemande (le QR ne contourne rien). Le QR reste noir sur blanc en mode sombre pour bien se scanner. Pour le projeter ou l'imprimer, une capture d'écran suffit.

## Codes d'accès

- La rubrique **Perso** est fermée par un code à 4 chiffres. Ses jeux n'apparaissent ni sur l'accueil ni dans les classements tant que le code n'a pas été saisi.
- Un jeu peut avoir son **propre code** (champ `codeHash`). La page du jeu le demande avant de s'ouvrir.
- Les codes ne sont jamais écrits en clair dans le dépôt : on garde leur empreinte (SHA-256). C'est une barrière douce, qui guide les élèves mais ne protège pas contre quelqu'un de très motivé.
- Pour changer un code, il suffit de recalculer l'empreinte : `sha256("mesjeux:" + code en minuscules)`.

Le Greffier (rubrique Première) est protégé par un code de jeu. La banque est dans `jeux/greffier.html` : 2 dossiers de tri, 6 usagers de guichet, 13 affirmations vrai ou faux ; chaque partie en tire au hasard (1 dossier, 1 usager, 8 affirmations dont au moins 3 fausses).

## Escape game LogiFun (Terminale, RHC)

L'escape game se joue sur la fiche papier. La page `jeux/escape-logifun.html` (sans code d'accès) sert seulement à ouvrir le cadenas : prénom + initiale, puis code à 5 chiffres. Un mauvais code affiche « Ce n'est pas le bon code », sans indice.

- Chaque partie réussie ajoute une ligne au classement (1 point), avec le nombre d'essais et la classe dans les détails.
- Récompense : cadenas animé, confettis et diplôme au nom de l'élève, avec son ordre d'arrivée.
- Le code du cadenas n'est pas écrit en clair : la page garde son empreinte (`EMPREINTE`).
- Identifiant dans la table `scores` : `logifun-cadenas-2` (l'ancienne version à 5 salles utilisait `escape-logifun`).

## Le tri du facteur (Terminale, RHC)

Jeu sur le chapitre 6 (santé et sécurité), score sur 190, sans chronomètre, environ 8 minutes : 12 cartes tirées d'un pool de 20 par type (accident/maladie professionnelle, risque TMS/RPS/harcèlement/accident, qui agit ou paie), un dossier d'accident ou de maladie professionnelle en 5 étapes (démarches, CPAM, prévention), puis 2 situations « qui est responsable ? » (cases à cocher). Fichier : `jeux/tri-facteur.html` ; pas de code d'accès.

## Le calculateur fou (Terminale, RHC)

Jeu sur les indicateurs sociaux du chapitre 6 (taux de fréquence, taux de gravité, absentéisme, rotation). Fichier : `jeux/calculateur-bazar.html` ; pas de code d'accès. Prénom + initiale, puis 10 restaurants fictifs (« Burger Bazar ») tirés au hasard : à chacun, l'élève calcule un indicateur en 60 secondes, pose le diagnostic (sécurité, climat social, les deux ou aucun) et choisit l'action à recommander.

- **Score sur 100** : par restaurant, calcul 4 points (2 au second essai, +1 si réponse juste au premier essai en 25 s ou moins), diagnostic 3 points, action 2 points. Utiliser la formule coûte 2 points sur le calcul. Détails stockés : calculs, diagnostics et actions réussis, formules utilisées, meilleure série, classe.
- Les données sont générées à chaque partie (fonction `genere`). Les objectifs du groupe sont dans `OBJ` (fréquence 25, gravité 0,5, absentéisme 5 %, rotation 25 %) ; les actions proposées dans `ACTIONS`.

## Page « Les codes » (Perso)

Dans la rubrique Perso, un menu déroulant « Les codes » est fermé par un code à 6 chiffres. Il affiche les codes des jeux et celui de la rubrique Perso.

- La liste est chiffrée dans `js/codes.js` (AES-GCM, clé tirée du code à 6 chiffres avec PBKDF2, 1 million de tours). Ni les codes ni le code à 6 chiffres ne sont écrits en clair dans le dépôt.
- Le code saisi n'est jamais enregistré dans le navigateur : il faut le retaper à chaque visite.
- C'est une barrière douce : six chiffres font un million de combinaisons, qu'une personne très motivée, équipée d'un bon ordinateur et ayant téléchargé `js/codes.js`, pourrait toutes essayer. Elle suffit pour des élèves, pas pour un secret important.
- Pour ajouter ou changer un code, il faut redonner à Claude les codes et le code à 6 chiffres : il régénère `js/codes.js`.

## Scores

Chaque partie envoie son score à la table `scores` de Supabase (colonnes `game`, `player`, `score`, `details`, `created_at`). Chaque partie jouée ajoute une ligne au classement ; la page `classement.html` permet aussi de n'afficher que le meilleur score de chaque joueur.

| Jeu | Score sur 100 |
| --- | --- |
| Le Franchisé | 70 % de bonnes réponses + 30 % de trésorerie finale. **Faillite** : si la trésorerie tombe à zéro (ou en dessous) à la fin d'une étape, la partie s'arrête (un écran « Faillite » puis le résultat, avec le titre « Dépôt de bilan » ou « Faillite honorable »). Pas d'arrêt si le zéro arrive pendant la dernière année : le bilan s'affiche normalement. Le champ `bankrupt` des détails du score donne l'année d'arrêt (0 = partie jouée en entier) |
| Le DRH du Festival | score en points (jusqu'à environ 2 000) : bonnes décisions et gestion des trois jauges (trésorerie, ambiance, conformité) ; une jauge à zéro, ou le renvoi par le conseil d'administration, arrête la partie et fige le score |
| Le Greffier (Première, 1STMG1) | **note sur 10** : 8 points d'exactitude (tri des phrases d'un litige 2,5 ; guichet 3,5 ; vrai ou faux 2) + 2 points de rapidité (références : 30 s par réponse, 20 s par affirmation). La note affichée évolue en direct, arrondie à la fin. Dans la base, le score est stocké en **dixièmes de point** (0 à 100) ; le champ `fmt` de `js/games.js` le réaffiche en note sur 10 |
| DRH pour un jour (Terminale, RHC) | score en points (environ 200 à 700) : indice global sur 100 × 6 + taux de bonnes réponses aux défis × 1,5 + 50 points de bonus si santé, motivation, marque employeur et ventes finissent toutes à 55 ou plus. Le détail (`details`) garde le nombre de bonnes réponses, de réponses données, les jauges finales et la classe |
| Direction Saint-Gratien | pas de points : classement au nombre de **fins différentes découvertes** (à égalité, le premier arrivé). Un clic sur son prénom affiche ses fins, uniquement depuis l'appareil où il a joué (liste gardée dans son navigateur) |

### Fin de partie

À la fin d'une partie, Le Franchisé, Le DRH du Festival et Le Greffier affichent le score en points, la place dans le classement (de la classe sélectionnée) et l'écart avec le joueur juste devant. Direction Saint-Gratien fait de même avec le nombre de fins découvertes.

## Le DRH du Festival (Terminale)

Jeu à choix sur les trois premiers chapitres de RHC (besoin en recrutement, relations de travail, évaluation) : trois éditions de festival, des dilemmes, des entretiens à mener. Le scénario et le moteur sont dans `jeux/drh-festival.html` (les scènes sont dans le tableau `EDITIONS`). Protégé par un code d'accès (seule son empreinte est dans le dépôt).

- **Variantes** : cinq scènes existent en deux versions (tableau `ALT`), tirées au hasard à chaque partie, pour que deux parties ne se ressemblent pas.
- **Le pari de Michel** : avant chaque recette de festival, Michel propose un pari facultatif de 10 de trésorerie. S'il est accepté, un mini-jeu se lance (Pong, jauge à arrêter dans le vert, mélodie à retenir). Gagner : +10 de trésorerie et +20 points ; perdre : −10 de trésorerie (jamais jusqu'à la faillite) ; refuser : rien. Pour essayer un mini-jeu sans jouer toute la partie : ajouter `?mini=pong`, `?mini=stop` ou `?mini=simon` à l'adresse du jeu (mode essai, rien n'est enregistré). Ces points ne comptent pas dans le score maximal, donc ils n'abaissent pas le palier atteint.

## DRH pour un jour (Terminale, RHC)

Jeu de gestion sur le chapitre « La recherche du mieux vivre au travail est-elle compatible avec les objectifs de performance ? » (Leroy Merlin / ADEO). Le fichier est `jeux/drh-pour-un-jour.html` ; il n'a pas de code d'accès. Les élèves saisissent prénom + initiale du nom.

- **Déroulement** : 12 mois (12 événements, 4 choix chacun, mélangés à chaque partie). Cinq jauges : santé, motivation, marque employeur, ventes, budget (une action trop chère est grisée). Un indice global sur 100 évolue en direct avec les jauges et la réussite aux défis.
- **Défis** après chaque décision, en rotation : « interne ou externe ? » (`INTERNE_EXTERNE`), étude d'indicateurs sociaux (`INDICATEURS`, avec calculs d'évolution), « quelle notion du cours ? » (`NOTIONS`) et « vrai, faux ou ça dépend ? » (`VFS`). Une bonne réponse améliore des jauges, une mauvaise les dégrade.
- **Banques de questions** : 40 questions par type et 10 scénarios d'indicateurs ; chaque partie en tire 9 de chaque type et 3 scénarios. Pour en ajouter : compléter les tableaux au début du script (une ligne par question).
- Les scénarios « Bricolo Plus » sont fictifs ; les données ADEO viennent du rapport d'impacts 2025.

### Connexion qui coupe

Si l'envoi d'un score échoue, le site réessaie deux fois (après 2 s puis 5 s). Si ça échoue encore, le score est gardé dans le navigateur du joueur et renvoyé automatiquement dès que la connexion revient (et toutes les minutes tant que la page est ouverte).

### Sauvegarde

Le fichier `.github/workflows/sauvegarde.yml` copie chaque lundi la table `scores` dans un fichier JSON, récupérable sur GitHub (onglet **Actions** > « Sauvegarde des scores » > la dernière exécution > fichier en bas de page), conservé 90 jours. Cette lecture régulière évite aussi la mise en pause du projet Supabase gratuit. On peut la lancer à la main avec « Run workflow ».

## Classes

Chaque rubrique a sa classe, définie dans `js/games.js` (champ `classes`) : 1STMG1, TSTMG1, BTS MCO JV1. Dans Le Franchisé, l'élève choisit sa classe et saisit son prénom suivi de l'initiale de son nom (jamais le nom complet). Les classements se filtrent par classe.

## Direction Saint-Gratien : prénom et personnage

Le joueur saisit d'abord **son prénom** (il apparaît dans le classement et sert à retrouver ses fins), puis choisit **le personnage qu'il incarne**, qui peut être quelqu'un d'autre. Le choix du personnage ne change jamais le prénom saisi. Le prénom et le dernier personnage choisi sont mémorisés sur l'appareil. Si aucun personnage n'a encore été choisi et que le prénom tapé correspond à l'un d'eux, celui-ci est proposé automatiquement.

## Ajouter un jeu

1. Déposer le fichier du jeu dans `jeux/`.
2. Ajouter une entrée dans `js/games.js`, avec sa rubrique (`section`) et, si besoin, `codeHash`. En Terminale, ajouter aussi `sub: "msdgn"` ou `sub: "rhc"` pour le ranger dans la bonne matière (les sous-catégories sont déclarées dans `subs` de la rubrique).
3. Dans la page du jeu, charger `games.js` et `access.js`, et déclarer `window.MESJEUX_GAME = "identifiant"`.
4. À la fin de la partie, appeler `MesJeux.save("identifiant", pseudo, score, details)`.

## Direction Saint-Gratien : anonymat, images et classeur

- **Anonymat** : tant qu'on n'a pas fini une partie chez l'hôte, le jeu masque son nom (« l'hôte ») et le lieu (« ??? ») partout (textes, carte, fins, page d'accueil du site). Le filtre est dans `MASK` (affichage seulement, les scènes gardent les vrais noms). Une fois une fin gagnante ou perdue atteinte chez l'hôte, les vrais noms apparaissent pour ce prénom, sur tous les appareils (la fin est retrouvée dans la table `scores`).
- **Images** : un dessin par scène et par fin, généré dans le code (`IMG`, SVG) ; une photo peut remplacer n'importe lequel.
- **Classeur** : une carte par fin (60), grisée tant que la fin n'est pas trouvée, rangée en 7 catégories, par prénom. Paliers de titres à 10, 25, 45 et 60 fins (diplôme à 60). Les fins regroupées (épicier, Carrefour City, « Tu aurais pu ramener mieux ») comptent pour une seule ; `js/endings.js` (`LEG`) et le classeur convertissent les anciens identifiants pour que les parties déjà jouées ne gonflent pas le décompte. Le total affiché au classement vient de la partie la plus récente.

