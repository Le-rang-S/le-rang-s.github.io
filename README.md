# Rang S

Appli web personnelle de nutrition, de musculation et de suivi de composition corporelle, en français.
Elle s'installe sur un téléphone Android depuis Chrome et fonctionne sans réseau.

- Calories et protéines du jour, avec ce qu'il reste à manger après un écart
- Menus de la semaine en mesures ménagères, liste de courses
- Journal alimentaire : repas prévus, recherche, calories saisies à la main, estimation d'après une photo
- Séances Push et Pull : charges, séries, répétitions, historique, et une photo personnelle par exercice
- Poids, tour de taille, bilans de composition corporelle, objectif daté
- Rang de régularité, de E à S : à chaque rang le tampon s'équipe (flamme, étoiles, ailes, éclairs, couronne, puis tout en or), avec une scène à chaque passage de rang

## Installer sur le téléphone

1. Ouvre l'adresse du site (GitHub Pages) dans Chrome, sur le téléphone.
2. Menu ⋮, puis « Ajouter à l'écran d'accueil » ou « Installer l'application ».
3. Lance Rang S depuis son icône, l'étoile jaune marquée d'un S. Pour reprendre des données existantes : Réglages, puis « Importer ».

## Où sont les données

Les données restent dans le stockage du navigateur, sur le téléphone. Ce dépôt ne contient que le code : aucune donnée personnelle, aucune clé.

Pense à exporter une sauvegarde de temps en temps (Réglages, « Exporter mes données »). Si tu vides les données du navigateur ou changes de téléphone, elle seule permet de tout retrouver. Ne range jamais ces fichiers d'export dans ce dépôt : il est public.

## Assistant (facultatif)

L'estimation d'un repas en photo, la lecture d'un bilan et les questions au coach appellent l'API de Claude avec une clé personnelle, à saisir dans Réglages. La clé est gardée sur le téléphone et n'est envoyée qu'à `api.anthropic.com`. Elle ne doit jamais apparaître dans ce dépôt. Sans clé, tout le reste fonctionne.

## Organisation du dépôt

| Emplacement | Contenu |
| --- | --- |
| `index.html`, `app.js`, `sw.js`, `manifest.webmanifest` | Le site tel qu'il est servi par GitHub Pages |
| `fonts/`, `icons/`, `vendor/` | Polices, icônes, lecteur de PDF |
| `source/` | Les sources et le script qui assemble le site |
| `licences/` | Licences des composants tiers |

## Modifier puis reconstruire

```bash
cd source
npm install
npm run build
```

`npm run build` réécrit les fichiers du site à la racine du dépôt. Après un envoi sur la branche `main`, GitHub Pages publie la nouvelle version, et le téléphone la récupère à l'ouverture suivante.

Le code vit dans `source/src/` : `core.js` (aliments, menus, calculs), `ui-1.js` à `ui-3.js` (interface), `index.src.html` (styles et ossature), `sw.src.js` (fonctionnement hors ligne).

## Avertissement

Cette appli accompagne, elle ne remplace pas un avis médical. Les cibles sont plafonnées : jamais sous le métabolisme de base, jamais plus de 25 % de déficit ni plus de 1 % du poids perdu par semaine.

## Composants tiers

Voir `LICENCES.md`.
