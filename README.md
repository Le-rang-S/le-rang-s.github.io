# Rang S

Appli web personnelle de nutrition, de musculation et de suivi de composition corporelle, en français.
Elle s'installe sur un téléphone Android depuis Chrome et fonctionne sans réseau.

- Calories et protéines du jour, avec ce qu'il reste à manger après un écart
- Menus de la semaine en mesures ménagères, liste de courses ; un ingrédient se retire d'un repas en le décochant, un autre s'y ajoute (une tranche de gouda, une cuillère de mayonnaise), pour un jour ou pour de bon, et les valeurs se recalculent
- Horaires des repas : heure habituelle et heure à ne pas dépasser pour chaque repas, délai avant le suivant, dîner conseillé deux heures et demie avant le coucher ; après un repas pris tard, la suite de la journée se décale sans pousser le dîner trop loin ; un repas en retard reste notable, rien n'est bloqué
- Journal alimentaire : repas prévus, recherche parmi plus de 400 aliments et plats courants en portions simples, dont les classiques de McDonald's, Quick et O'Tacos, tes propres aliments créés une fois pour toutes (« Mes aliments »), calories saisies à la main, estimation d'après une photo
- Séances Push et Pull : charges, séries, répétitions, historique, et une photo personnelle par exercice ; les deux séances se lancent depuis deux grandes cases, et une séance enregistrée se termine par une scène « Terminée ! » avec ses chiffres en tuiles
- Petits effets : un éclat d'impact quand on valide un repas, une série, le cardio ou un verre d'eau (aucun avec « réduire les animations ») ; jauges cernées d'encre ; verres qui montrent leur eau
- Repos entre deux séries : décompte, puis notification « Repos terminé » avec la série suivante (ou vibration si les notifications ne sont pas autorisées)
- Poids, tour de taille, bilans de composition corporelle, objectif daté
- Feuille Tanita « Body Composition Analyzer » en PDF : les valeurs sont lues sur le téléphone, dans le texte du fichier, sans clé ni appel extérieur ; deux bilans trop rapprochés pour juger le muscle sont signalés comme tels
- Rang de régularité, de E à S : à chaque rang le tampon s'équipe (flamme, étoiles, ailes, éclairs, couronne, puis tout en or), avec une scène à chaque passage de rang
- Jauge d'XP : chaque objectif atteint la remplit, et une jauge pleine fait passer au rang suivant. Par jour, 10 XP au plus : 5 pour la cible d'eau, 3 pour au moins deux repas notés, 2 pour les protéines à 85 % de la cible (l'eau vaut plus que les repas depuis le 2 janvier 2027 ; les XP gagnés avec le barème d'avant sont gardés). Par semaine : 19 XP par séance prévue et 20 XP pour une pesée ou un bilan, soit 128 XP pour une semaine complète. Les missions du jour et de la semaine s'affichent sous la jauge, chaque gain s'annonce (« +6 XP »), et rien ne fait perdre d'XP : manger moins ou maigrir plus vite ne rapporte rien
- Le ciel de l'appli, dessiné pour elle : des nuages traditionnels à volutes, jaunes et cernés d'encre, dans l'en-tête, autour du grand tampon et dans les états vides. La case du rang a son ciel (acier au rang E, avant l'aube ; orange avec le soleil derrière le tampon dès le rang D) et une étincelle marque la tête de la jauge. En haut de tous les écrans, le rang reprend ce dessin en petit. La case des calories a ses nuages au bas de la partie bleue, sans trame à points. Chaque page se termine par une mer de nuages devant un soleil rouge et des pics orange. L'onglet Corps a son icône : une silhouette dans son aura
- Avatar de rang (facultatif) : une image personnelle par rang, affichée sans cadre dans la case du jour et changée à chaque passage de rang ; une planche de six images se découpe d'un coup, dans l'ordre de lecture, et chaque personnage est détouré sur le téléphone (contours noirs ou traits fins colorés) ; l'avatar dit un mot d'encouragement différent chaque jour (à couper dans « Avatars de rang »)
- Scène du rang : derrière l'avatar, la case du jour prend une teinte profonde de la couleur du rang (acier, orange brûlé, vert profond, bleu nuit, rouge sombre, puis la nuit et des rayons d'or au rang S) ; les vignettes et la scène de passage de rang reprennent cette carte
- Import sans se tromper : la planche se choisit par le bouton du haut, ou à la place d'une seule image (l'appli reconnaît une planche de six et remplit tous les rangs) ; si deux avatars voisins portent chacun la couleur du rang de l'autre, ils sont échangés, et l'appli le dit
- Apparence : automatique (comme le téléphone), claire ou sombre, au choix dans les réglages
- Eau : une fourchette par jour, de 1,5 à 2 L d'origine (objectif atteint au minimum, aucun verre compté au-delà du plafond), ou une cible unique, au choix dans les réglages
- Séries : jours d'eau de suite et semaines de sport de suite, remises à zéro au premier jour ou à la première semaine manqués
- Rappels sur le téléphone (voir plus bas) : eau qu'il reste à boire, série du jour en jeu le soir, série de sport le vendredi

## Installer sur le téléphone

1. Ouvre l'adresse du site (GitHub Pages) dans Chrome, sur le téléphone.
2. Menu ⋮, puis « Ajouter à l'écran d'accueil » ou « Installer l'application ».
3. Lance Rang S depuis son icône : l'étoile jaune marquée d'un S, devant un soleil rouge, au-dessus des nuages. Pour reprendre des données existantes : Réglages, puis « Importer ».

Quand l'icône change, l'écran d'accueil ne la remplace pas à la seconde : c'est Chrome qui refait l'appli installée, aucune page ne peut le faire à sa place. Il relit la fiche de l'appli (`manifest.webmanifest`) à l'ouverture, une fois par jour au plus, puis applique le changement une fois l'appli fermée, le téléphone branché et en Wi-Fi ; il peut demander de le valider. Pour ne pas attendre : dans Chrome, ouvrir `chrome://webapks`, toucher « Update Rang S », puis ouvrir Rang S et la refermer. Ne pas désinstaller l'appli pour ça : ses données vivent dans le navigateur.

Pour que Chrome voie la nouvelle icône dès cette ouverture, la fiche de l'appli est toujours lue sur le réseau d'abord (`sw.src.js`) ; le reste des fichiers vient du cache, ce qui fait marcher l'appli hors ligne.

## Où sont les données

Les données restent dans le stockage du navigateur, sur le téléphone. Ce dépôt ne contient que le code : aucune donnée personnelle, aucune clé, aucune image.

Les photos d'exercice et les avatars de rang sont des images que chacun choisit sur son propre téléphone. Elles sont rangées dans le stockage du navigateur de cet appareil et n'en sortent pas : elles ne sont ni envoyées, ni mises dans la sauvegarde exportée, ni présentes dans ce dépôt. Sur un nouveau téléphone, il faut donc les choisir de nouveau.

Pense à exporter une sauvegarde de temps en temps (Réglages, « Exporter mes données »). Si tu vides les données du navigateur ou changes de téléphone, elle seule permet de tout retrouver. Ne range jamais ces fichiers d'export dans ce dépôt : il est public.

## Assistant (facultatif)

L'estimation d'un repas en photo, la lecture d'un bilan en photo ou en capture d'écran et les questions au coach appellent l'API de Claude avec une clé personnelle, à saisir dans Réglages. L'usage de l'API se paie à part d'un abonnement Claude, avec des crédits achetés dans la console ; quand l'API refuse une demande, l'appli affiche sa réponse. La clé est gardée sur le téléphone et n'est envoyée qu'à `api.anthropic.com`. Elle ne doit jamais apparaître dans ce dépôt. Sans clé, tout le reste fonctionne.

## Fin du repos entre deux séries

Cette notification ne passe par aucun serveur. Quand une série est validée, l'appli donne l'heure de fin du décompte à son service worker (`sw.js`), qui compte de son côté et affiche « Repos terminé » à l'heure dite, même si l'appli est passée à l'arrière-plan. Pendant le décompte, l'appli garde l'écran allumé. Limite connue : si le téléphone est verrouillé, ou si Android met l'appli en sommeil parce qu'une autre est à l'écran, l'annonce peut partir en retard ; elle indique alors depuis combien de temps le repos est fini. Le réglage se trouve sous « Repos entre séries ».

## Rappels (facultatif)

Une appli web fermée ne peut pas sonner seule. Aux heures prévues (vers 9 h, 11 h, 13 h, 15 h, 17 h, 19 h et 20 h 30, heure de Bruxelles), le fichier `.github/workflows/rappels.yml` réveille donc l'appli installée sur le téléphone. Il n'envoie aucun texte : c'est le téléphone qui choisit le message, d'après ce qui est noté dans l'appli. Une fois la cible d'eau du jour atteinte, le rappel devient un message discret, sans son ni vibration.

Mise en place :

1. Dans l'appli installée : Réglages, « Rappels sur ce téléphone », « Activer les rappels », puis « Copier le code ».
2. Dans ce dépôt : Settings, Secrets and variables, Actions, « New repository secret ». Nom : `RAPPELS`. Valeur : le code copié.

Ce code (l'adresse de réveil du téléphone et sa clé d'envoi) ne doit jamais apparaître dans un fichier du dépôt : il n'a sa place que dans ce secret. GitHub peut lancer les envois avec du retard, et en sauter quand ses serveurs sont chargés.

## Organisation du dépôt

| Emplacement | Contenu |
| --- | --- |
| `index.html`, `app.js`, `sw.js`, `manifest.webmanifest` | Le site tel qu'il est servi par GitHub Pages |
| `fonts/`, `icons/`, `vendor/` | Polices, icônes, lecteur de PDF |
| `source/` | Les sources et le script qui assemble le site |
| `.github/workflows/rappels.yml` | L'envoi programmé des rappels |
| `licences/` | Licences des composants tiers |

## Modifier puis reconstruire

```bash
cd source
npm install
npm run build
```

`npm run build` réécrit les fichiers du site à la racine du dépôt. Après un envoi sur la branche `main`, GitHub Pages publie la nouvelle version, et le téléphone la récupère à l'ouverture suivante. Pour l'avoir tout de suite : Réglages, puis « Chercher une mise à jour » ; l'appli installe la dernière version et redémarre, sans toucher aux données.

Le code vit dans `source/src/` : `core.js` (aliments des recettes, menus, calculs), `aliments.js` (aliments du quotidien), `ui-1.js` à `ui-3.js` (interface), `index.src.html` (styles et ossature), `sw.src.js` (fonctionnement hors ligne).

### La liste d'aliments

`source/src/aliments.js` est produit par un script, à ne pas modifier à la main. La liste se règle dans `source/tools/aliments/liste.txt` : une ligne par aliment, avec son nom, sa mesure ménagère, le poids de cette mesure et l'aliment correspondant dans la table Ciqual. Les titres de catégorie (`## Fromages`) fixent aussi le rayon où l'aliment se range dans la liste de courses, quand il est ajouté pour de bon à un plat.

Les valeurs pour 100 g viennent de la table de composition nutritionnelle des aliments Ciqual 2025 de l'Anses (https://ciqual.anses.fr/). Les portions sont des repères ménagers estimés. Neuf lignes, absentes de la table (fricadelle, sauce andalouse…), sont des estimations et sont signalées comme telles dans l'appli.

La section `## Fast-food` réunit les produits d'enseigne, avec une source à part :

- McDonald's et Quick : valeurs publiées par l'enseigne pour la Belgique, sur la fiche de chaque produit (mcdonalds.be, quick.be), relevées fin 2026. Elles sont données pour un produit entier (pour une boîte, ramenée à la pièce, dans le cas des nuggets et des dips) et se retrouvent telles quelles dans l'appli. Les recettes changent : à relever de nouveau de temps en temps.
- O'Tacos : l'enseigne ne publie pas les valeurs de ses tacos. Les trois lignes sont des estimations, signalées comme telles dans l'appli, d'après le dossier de presse de l'association CLCV sur les french tacos, du 25 mai 2023 (analyse en laboratoire d'un tacos avec frites et sauce fromagère, poids relevés pour chaque taille). Les viandes et les sauces choisies changent le total.

Une ligne de cette section s'écrit `enseigne:identifiant:kcal/protéines/glucides/lipides`, pour une unité. L'identifiant ne doit plus changer une fois en ligne. Les noms de produits sont ceux des enseignes, cités pour désigner ce qui a été mangé ; l'appli n'a aucun lien avec elles.

Pour régénérer la liste, télécharge la table au format CSV sur le site Ciqual, puis :

```bash
python3 tools/aliments/lire-ciqual.py Table_Ciqual.csv ciqual.json
python3 tools/aliments/generer.py ciqual.json tools/aliments/liste.txt src/aliments.js --revue
```

L'option `--revue` affiche, pour chaque ligne, l'aliment de la table qui a été retenu.

## Avertissement

Cette appli accompagne, elle ne remplace pas un avis médical. Les cibles sont plafonnées : jamais sous le métabolisme de base, jamais plus de 25 % de déficit ni plus de 1 % du poids perdu par semaine.

## Composants tiers

Voir `LICENCES.md`.
