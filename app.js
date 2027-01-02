/* Icônes Lucide (licence ISC), tracés repris tels quels. */
const ICONS = {
 "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />",
 "dumbbell": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\" /><path d=\"m2.5 21.5 1.4-1.4\" /><path d=\"m20.1 3.9 1.4-1.4\" /><path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\" /><path d=\"m9.6 14.4 4.8-4.8\" />",
 "ruler": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /><path d=\"m14.5 12.5 2-2\" /><path d=\"m11.5 9.5 2-2\" /><path d=\"m8.5 6.5 2-2\" /><path d=\"m17.5 15.5 2-2\" />",
 "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />",
 "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
 "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
 "minus": "<path d=\"M5 12h14\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
 "arrow-left-right": "<path d=\"M8 3 4 7l4 4\" /><path d=\"M4 7h16\" /><path d=\"m16 21 4-4-4-4\" /><path d=\"M20 17H4\" />",
 "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />",
 "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /><path d=\"M20.7 3.3 9.34 14.66\" />",
 "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />",
 "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />",
 "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
 "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />",
 "trending-down": "<path d=\"M16 17h6v-6\" /><path d=\"m22 17-8.5-8.5-5 5L2 7\" />",
 "trending-up": "<path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" />",
 "equal": "<line x1=\"5\" x2=\"19\" y1=\"9\" y2=\"9\" /><line x1=\"5\" x2=\"19\" y1=\"15\" y2=\"15\" />",
 "camera": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /><circle cx=\"12\" cy=\"13\" r=\"3\" />",
 "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />",
 "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />",
 "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /><circle cx=\"9\" cy=\"9\" r=\"2\" /><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />",
 "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />",
 "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />"
};
/* Aliments et plats du quotidien, pour le journal. Fichier produit par tools/aliments/generer.py à partir de tools/aliments/liste.txt :
   ne pas le modifier à la main.
   Valeurs pour 100 g : Anses, table de composition nutritionnelle des aliments Ciqual 2025, https://ciqual.anses.fr/ ; les lignes dont le treizième
   champ vaut 1 sont des estimations, hors table. Portions : mesures ménagères courantes, estimées.
   Produits d'enseigne (quatorzième champ) : m, valeurs publiées par McDonald's Belgique (mcdonalds.be) ; q, par Quick Belgique (quick.be), relevées
   fin 2026 et ramenées à 100 g ; o, O'Tacos, qui ne publie pas ses valeurs : estimation d'après le dossier de la CLCV du 25 mai 2023.
   Une ligne : identifiant, nom, kcal, protéines, glucides, lipides (pour 100 g), unité au singulier, au pluriel, grammes par unité,
   options (n pièces, d demi-pièces, f fractions, c cuillères, l liquide, s poids affiché, un nombre : quantité proposée), rayon du magasin,
   mots pour la recherche, estimation (1), enseigne. */
const BASE = [
 ["c22010","Œuf dur",134,13.5,0.5,8.6,"œuf","œufs",55,"n","fr","cuit mollet"],
 ["c22014","Œuf à la coque",142,12.2,1.1,9.8,"œuf","œufs",55,"n","fr"],
 ["c22505","Œuf au plat",157,14.6,1.4,10.4,"œuf","œufs",55,"n","fr","sur le plat miroir cheval"],
 ["c22502","Œufs brouillés",167,11.9,0.4,13.0,"œuf","œufs",60,"n","fr","brouille brouillade"],
 ["c22011","Œuf poché",139,12.5,0.9,9.5,"œuf","œufs",55,"n","fr"],
 ["c22500","Omelette nature",196,13.8,0.9,15.3,"œuf","œufs",60,"n","fr","omelette"],
 ["c22506","Omelette au fromage",255,17.7,2.6,19.3,"œuf","œufs",70,"n","fr"],
 ["c22507","Omelette aux lardons",267,12.5,1.5,23.5,"œuf","œufs",75,"n","fr","jambon"],
 ["c22008","Blanc d’œuf cuit",47.3,10.3,1.1,0.2,"blanc","blancs",33,"n","fr"],
 ["c7001","Pain blanc",287,8.3,58.3,1.4,"tranche","tranches",30,"ns","fe","pain de menage"],
 ["c7001_2","Baguette",287,8.3,58.3,1.4,"quart","quarts",60,"ns","fe","pain francais ficelle"],
 ["c7001_3","Pistolet, petit pain blanc",287,8.3,58.3,1.4,"pièce","pièces",55,"ns","fe","petit pain sandwich rond"],
 ["c7100","Pain de campagne",253,7.5,50.0,1.3,"tranche","tranches",40,"ns","fe","gris"],
 ["c7255","Pain aux céréales",269,9.6,46.9,3.2,"tranche","tranches",35,"ns","fe","graines multicereales"],
 ["c7125","Pain de seigle",260,8.3,51.5,1.0,"tranche","tranches",35,"ns","fe"],
 ["c7200","Pain de mie blanc",279,7.1,50.4,4.4,"tranche","tranches",28,"ns","fe","toast carre"],
 ["c7111","Pain de mie complet",257,7.3,41.8,4.1,"tranche","tranches",28,"ns","fe","toast"],
 ["c7004","Pain grillé, toast",317,9.5,64.0,1.3,"tranche","tranches",25,"ns","fe","grille-pain"],
 ["c7300","Biscotte",394,10.0,73.2,5.4,"biscotte","biscottes",8,"n","fe"],
 ["c7407","Petit pain grillé suédois",411,8.7,71.6,8.4,"pièce","pièces",12,"n","fe","krisprolls"],
 ["c7410","Tartine craquante",385,9.0,75.8,3.6,"tartine","tartines",6,"n","fe","cracotte"],
 ["c7352","Galette de riz soufflé",381,8.4,77.9,3.0,"galette","galettes",9,"n","fe"],
 ["c7180","Pain pita",249,7.5,48.8,1.5,"pain","pains",60,"ns","fe","kebab"],
 ["c7258","Bagel",301,9.8,53.0,4.6,"bagel","bagels",85,"ns","fe"],
 ["c7257","Muffin anglais",228,9.1,42.5,1.1,"muffin","muffins",60,"ns","fe"],
 ["c7815","Tortilla de blé, wrap",320,8.0,53.0,7.5,"tortilla","tortillas",60,"ns","fe","galette"],
 ["c7710","Pain au lait, sandwich mou",376,8.6,49.0,15.4,"pièce","pièces",35,"ns","fe","piccolo"],
 ["c7225","Pain brioché, cramique",338,8.9,48.6,11.2,"tranche","tranches",40,"ns","fe","craquelin viennois"],
 ["c7259","Pain à hamburger",283,8.2,47.2,4.9,"pain","pains",55,"ns","fe","bun burger"],
 ["c7620","Croissant",420,6.6,45.7,22.6,"croissant","croissants",60,"ns","ep"],
 ["c7650","Croissant aux amandes",449,7.6,36.5,29.1,"croissant","croissants",110,"ns","ep"],
 ["c7730","Pain au chocolat",423,7.5,45.4,22.5,"pièce","pièces",70,"ns","ep","chocolatine couque"],
 ["c7720","Pain aux raisins",345,5.8,53.4,11.5,"pièce","pièces",110,"ns","ep","couque suisse escargot"],
 ["c7740","Brioche",356,8.0,52.7,12.1,"tranche","tranches",40,"ns","ep"],
 ["c23480","Chausson aux pommes",360,4.2,42.2,18.7,"chausson","chaussons",110,"ns","ep","gosette"],
 ["c23850","Gaufre",301,8.0,36.1,13.4,"gaufre","gaufres",90,"ns","ep","bruxelles liege sucre"],
 ["c23849","Gaufre fine fourrée",455,4.6,67.0,18.3,"gaufre","gaufres",30,"ns","ep","galette stroopwafel miel"],
 ["c23880","Beignet, donut",404,7.2,39.4,23.7,"beignet","beignets",60,"ns","ep","boule de berlin"],
 ["c23952","Muffin au chocolat",444,5.6,52.5,23.0,"muffin","muffins",80,"ns","ep"],
 ["c23799","Crêpe nature",257,6.3,41.6,6.8,"crêpe","crêpes",50,"ns","ep"],
 ["c23821","Crêpe au chocolat",388,7.8,54.3,15.1,"crêpe","crêpes",70,"ns","ep","nutella"],
 ["c23827","Pancake",358,5.5,45.3,16.6,"pancake","pancakes",40,"ns","ep"],
 ["c23477","Éclair",264,5.8,31.6,11.8,"éclair","éclairs",100,"ns","ep","chocolat cafe patisserie"],
 ["c23490","Tarte aux pommes",227,2.5,32.7,8.8,"part","parts",120,"ns","ep"],
 ["c23495","Tarte aux fruits",231,3.5,36.5,6.9,"part","parts",120,"ns","ep","fraises"],
 ["c23525","Flan pâtissier",211,4.0,33.2,6.8,"part","parts",130,"ns","ep"],
 ["c23684","Galette des rois à la frangipane",438,7.6,33.4,30.0,"part","parts",90,"fs","ep","epiphanie pithiviers feve"],
 ["c24666","Mille-feuille",292,3.9,43.7,11.3,"pièce","pièces",120,"ns","ep","millefeuille"],
 ["c23032","Brownie",458,5.9,50.6,25.4,"part","parts",60,"ns","ep"],
 ["c23080","Quatre-quarts, cake",440,5.9,46.0,25.6,"tranche","tranches",40,"ns","ep","gateau"],
 ["c23585","Gâteau au chocolat",445,5.9,51.0,24.0,"part","parts",80,"ns","ep","moelleux fondant"],
 ["c23588","Gâteau au yaourt",409,5.9,52.0,19.1,"part","parts",70,"ns","ep"],
 ["c24632","Madeleine",441,5.5,55.3,21.6,"madeleine","madeleines",25,"n","ep"],
 ["c24684","Cookie",493,6.4,61.0,23.8,"cookie","cookies",20,"n","ep","biscuit pepites"],
 ["c24009","Spéculoos",476,5.6,71.2,18.1,"biscuit","biscuits",8,"n","ep","speculaas"],
 ["c24015","Petit-beurre",450,7.8,73.4,13.3,"biscuit","biscuits",8,"n","ep","biscuit sec"],
 ["c24016","Biscuit au chocolat",485,5.6,68.8,20.0,"biscuit","biscuits",12,"n","ep","petit ecolier"],
 ["c24311","Gaufrette au chocolat",534,6.6,56.6,30.5,"gaufrette","gaufrettes",10,"n","ep"],
 ["c23024","Macaron",448,11.0,56.5,19.0,"macaron","macarons",15,"n","ep"],
 ["c19698","Tiramisu",242,4.2,30.2,9.8,"portion","portions",100,"ns","ep"],
 ["c39210","Mousse au chocolat",319,7.4,23.8,21.1,"pot","pots",90,"ns","ep"],
 ["c39200","Crème dessert au chocolat",121,3.5,17.9,3.5,"pot","pots",125,"ns","ep","danette"],
 ["c39212","Riz au lait",121,3.0,18.9,3.4,"pot","pots",115,"ns","ep"],
 ["c19674","Flan aux œufs",113,4.2,17.7,2.7,"pot","pots",100,"ns","ep","caramel"],
 ["c39213","Crème brûlée",269,4.4,17.5,20.1,"pot","pots",100,"ns","ep"],
 ["c13038","Compote de pommes",107,0.2,25.8,0.2,"pot","pots",100,"ns","ep","gourde"],
 ["c13187","Compote sans sucre ajouté",56.4,1.1,11.6,0.3,"pot","pots",100,"ns","ep","pomme gourde"],
 ["c39515","Glace, crème glacée",191,2.5,26.1,8.4,"boule","boules",50,"ns","ep","vanille chocolat creme glacee"],
 ["c39524","Sorbet",122,0.4,28.7,0.6,"boule","boules",50,"ns","ep"],
 ["c39509","Cornet de glace",290,3.5,36.8,13.5,"cornet","cornets",75,"ns","ep","cone"],
 ["c39503","Glace en bâtonnet",329,3.3,33.3,20.0,"bâtonnet","bâtonnets",70,"ns","ep","magnum esquimau"],
 ["c32004","Muesli",433,8.9,63.4,14.3,"bol","bols",45,"fs","ep","cereales"],
 ["c32109","Muesli croustillant, granola",446,9.2,64.7,15.1,"bol","bols",45,"fs","ep","cruesli"],
 ["c32014","Corn flakes",372,6.9,82.4,0.7,"bol","bols",30,"fs","ep","petales de mais cereales"],
 ["c32001","Céréales chocolatées",393,8.2,74.7,5.1,"bol","bols",35,"fs","ep","chocapic"],
 ["c32140","Flocons d’avoine",369,10.6,57.7,7.8,"c. à soupe","c. à soupe",10,"cs","ep","porridge gruau"],
 ["c16400","Beurre",753,0.6,0.7,83.0,"noisette","noisettes",10,"ns","ep","beurre doux tartine"],
 ["c16402","Beurre demi-sel",725,0.8,0.5,80.0,"noisette","noisettes",10,"ns","ep","sale"],
 ["c16590","Margarine",650,0.0,0.1,72.1,"noisette","noisettes",10,"ns","ep"],
 ["c31024","Confiture",248,0.2,60.5,0.5,"c. à café","c. à café",10,"cs","ep","gelee marmelade"],
 ["c31008","Miel",331,0.7,82.1,0.0,"c. à café","c. à café",7,"cs","ep"],
 ["c31032","Pâte à tartiner chocolat noisette",549,5.0,57.9,32.4,"c. à soupe","c. à soupe",15,"cs","ep","nutella choco"],
 ["e1","Pâte de spéculoos",585,3.0,57.0,38.0,"c. à soupe","c. à soupe",15,"cs","ep","lotus",1],
 ["c15202","Beurre de cacahuète",643,22.2,17.3,51.4,"c. à soupe","c. à soupe",15,"cs","ep","arachide"],
 ["c31034","Sirop d’érable",269,0.0,67.2,0.1,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c31016","Sucre",399,0.0,99.7,0.0,"morceau","morceaux",5,"n","ep","sucre en poudre"],
 ["c19041","Lait demi-écrémé",47.7,3.5,5.0,1.6,"verre","verres",200,"fl","fr"],
 ["c19023","Lait entier",64.6,3.5,4.8,3.5,"verre","verres",200,"fl","fr"],
 ["c19050","Lait écrémé",34.4,3.6,5.0,0.0,"verre","verres",200,"fl","fr"],
 ["c18900","Boisson au soja",42.4,3.2,1.9,2.1,"verre","verres",200,"fl","fr","lait de soja vegetal"],
 ["c18107","Boisson à l’amande",35.8,1.1,0.7,3.2,"verre","verres",200,"fl","fr","lait d'amande vegetal"],
 ["c18899","Boisson à l’avoine",41.0,0.2,7.8,1.1,"verre","verres",200,"fl","fr","lait d'avoine vegetal"],
 ["c19118","Lait chocolaté",72.8,3.5,11.0,1.6,"verre","verres",200,"fl","fr","cacao cecemel chocolat froid"],
 ["c19593","Yaourt nature",50.1,3.8,4.3,1.7,"pot","pots",125,"fs","fr","yogourt"],
 ["c19594","Yaourt nature 0 %",39.1,4.2,4.9,0.1,"pot","pots",125,"fs","fr","yogourt maigre"],
 ["c19587","Yaourt aux fruits",88.9,3.2,12.6,2.4,"pot","pots",125,"fs","fr","yogourt"],
 ["c19860","Yaourt à la grecque",103,3.0,3.7,8.2,"pot","pots",150,"fs","fr","yogourt grec"],
 ["c19508","Yaourt à boire",65.9,3.2,10.7,0.9,"bouteille","bouteilles",100,"fl","fr","actimel"],
 ["c19644","Fromage blanc 0 %",48.4,7.3,4.2,0.1,"pot","pots",100,"fs","fr","maigre"],
 ["c19646","Fromage blanc",75.7,7.3,3.9,3.2,"pot","pots",100,"fs","fr","demi-ecreme"],
 ["c19664","Petit-suisse",88.0,9.7,3.1,3.9,"pot","pots",60,"n","fr"],
 ["c19410","Crème fraîche",285,2.3,1.4,29.9,"c. à soupe","c. à soupe",15,"cs","fr","creme epaisse"],
 ["c19430","Crème légère",189,2.8,4.3,17.6,"c. à soupe","c. à soupe",15,"cs","fr"],
 ["c19420","Crème chantilly",305,2.1,10.6,28.2,"c. à soupe","c. à soupe",10,"cs","fr","fouettee"],
 ["c12115","Emmental",373,27.9,0.0,28.8,"tranche","tranches",25,"ns","fr","gruyere"],
 ["c12736","Gouda",369,24.7,0.0,30.2,"tranche","tranches",25,"ns","fr","fromage hollande jeune"],
 ["c12726","Cheddar",399,24.7,1.2,32.6,"tranche","tranches",20,"ns","fr"],
 ["c12110","Comté",413,27.8,0.0,33.8,"portion","portions",30,"ns","fr"],
 ["c12007","Camembert",275,19.2,1.3,21.5,"portion","portions",30,"ns","fr"],
 ["c12021","Brie",276,21.4,1.2,20.7,"portion","portions",30,"ns","fr"],
 ["c12812","Fromage de chèvre",285,18.8,0.0,23.3,"rondelle","rondelles",20,"ns","fr","buche"],
 ["c12500","Roquefort, bleu",384,19.5,0.0,33.9,"portion","portions",30,"ns","fr","fromage bleu"],
 ["c12749","Fromage à raclette",342,23.4,0.0,27.5,"tranche","tranches",30,"ns","fr"],
 ["c12029","Maroilles, fromage à croûte lavée",338,22.3,0.0,27.8,"portion","portions",30,"ns","fr","herve"],
 ["c12120","Parmesan",411,31.1,1.1,31.0,"c. à soupe","c. à soupe",7,"cs","fr","grana rape"],
 ["c12300","Fromage fondu en tranchette",246,14.1,5.3,18.5,"tranchette","tranchettes",20,"n","fr","toastinette burger"],
 ["c12303","Fromage fondu en portion",238,11.2,8.5,17.6,"portion","portions",17,"n","fr","vache qui rit kiri"],
 ["c12070","Fromage frais à tartiner ail et fines herbes",320,8.0,2.7,30.8,"c. à soupe","c. à soupe",20,"cs","fr","boursin tartare"],
 ["c12068","Fromage frais à tartiner",225,6.2,3.3,20.7,"c. à soupe","c. à soupe",20,"cs","fr","philadelphia"],
 ["c19585","Ricotta",145,8.1,4.1,10.7,"c. à soupe","c. à soupe",30,"cs","fr"],
 ["c19584","Mascarpone",369,6.0,3.1,37.0,"c. à soupe","c. à soupe",25,"cs","fr"],
 ["c12118","Fromage râpé",368,27.6,0.6,28.2,"poignée","poignées",20,"fs","fr","gruyere rape"],
 ["c6251","Steak haché 5 % cuit",155,25.5,0.0,5.8,"steak","steaks",100,"ds","vi","boeuf hache maigre"],
 ["c6255","Steak haché 15 % cuit",239,23.6,0.0,16.1,"steak","steaks",100,"ds","vi","boeuf hache burger"],
 ["c6200","Steak de bœuf grillé",128,27.6,0.0,1.9,"steak","steaks",130,"ds","vi","bifteck"],
 ["c6100","Entrecôte",198,25.5,0.0,10.7,"pièce","pièces",180,"ds","vi","boeuf"],
 ["c6210","Rosbif",126,24.1,0.3,3.2,"tranche","tranches",40,"ns","vi","roti de boeuf"],
 ["c6230","Bœuf mijoté",172,34.0,0.0,4.0,"portion","portions",130,"fs","vi","bourguignon carbonnade pot-au-feu"],
 ["c36018","Blanc de poulet cuit",141,30.1,0.0,2.0,"blanc","blancs",120,"ds","vi","filet escalope"],
 ["c36006","Cuisse de poulet rôtie",171,24.8,0.0,8.0,"cuisse","cuisses",150,"ds","vi","pilon"],
 ["c36005","Poulet rôti",204,28.9,0.0,9.9,"portion","portions",130,"fs","vi"],
 ["c36308","Escalope de dinde cuite",139,30.1,0.0,2.1,"escalope","escalopes",120,"ds","vi","filet"],
 ["c28101","Côte de porc grillée",211,29.6,0.0,10.3,"côte","côtes",130,"ds","vi","cotelette"],
 ["c28301","Rôti de porc",163,30.5,0.7,4.3,"tranche","tranches",50,"ns","vi"],
 ["c28203","Filet mignon de porc cuit",168,26.1,0.0,7.1,"portion","portions",130,"fs","vi"],
 ["c6520","Escalope de veau",147,31.0,0.0,2.5,"escalope","escalopes",120,"ds","vi"],
 ["c21501","Côtelette d’agneau",240,25.7,0.0,15.2,"côtelette","côtelettes",60,"ns","vi"],
 ["c21503","Gigot d’agneau",169,26.8,0.0,6.8,"tranche","tranches",60,"ns","vi"],
 ["c34002","Lapin",167,20.5,0.5,9.2,"portion","portions",150,"fs","vi"],
 ["c36205","Magret de canard",188,26.7,0.0,9.1,"portion","portions",130,"fs","vi"],
 ["c25163","Boulettes de viande",217,18.5,5.7,13.3,"boulette","boulettes",30,"n","vi","boulet"],
 ["c30011","Saucisse de porc",279,18.8,1.3,22.1,"saucisse","saucisses",100,"ds","vi","campagne chipolata barbecue"],
 ["c30005","Chipolata",283,18.8,0.8,22.4,"saucisse","saucisses",50,"n","vi"],
 ["c30155","Merguez",283,19.8,1.8,21.8,"merguez","merguez",50,"n","vi"],
 ["c30134","Saucisse de Francfort",279,13.7,3.4,23.4,"saucisse","saucisses",45,"n","vi","knack strasbourg hot dog"],
 ["c30730","Cervelas",278,11.9,1.6,24.8,"pièce","pièces",100,"ds","vi"],
 ["c8801","Boudin blanc",244,10.0,3.6,21.0,"boudin","boudins",100,"ds","vi"],
 ["c8703","Boudin noir",297,12.2,0.3,27.1,"boudin","boudins",100,"ds","vi"],
 ["c25089","Cordon bleu",226,14.0,14.6,12.2,"pièce","pièces",100,"ns","vi"],
 ["c36027","Nuggets de poulet",250,15.6,19.4,11.6,"nugget","nuggets",18,"n","vi","croquette poulet"],
 ["c40107","Foie",140,19.0,9.2,3.0,"portion","portions",120,"fs","vi","abats"],
 ["c28900","Jambon blanc",113,21.0,0.8,2.8,"tranche","tranches",40,"n","vi","jambon cuit"],
 ["c28800","Jambon cru",239,25.9,4.3,13.2,"tranche","tranches",20,"n","vi","parme serrano ardenne"],
 ["c28963","Blanc de poulet ou de dinde en tranches",105,20.7,1.4,1.8,"tranche","tranches",30,"n","vi","blanc de poulet"],
 ["c28727","Filet de bacon",118,23.1,0.7,2.6,"tranche","tranches",15,"n","vi","lard"],
 ["c28725","Lardons",277,14.7,4.8,22.1,"poignée","poignées",50,"fs","vi","lard"],
 ["c30300","Saucisson sec",418,24.2,5.5,33.1,"rondelle","rondelles",5,"n","vi","salami"],
 ["c30350","Salami",457,17.7,2.6,41.8,"tranche","tranches",10,"n","vi"],
 ["c30315","Chorizo",425,23.5,1.2,36.1,"rondelle","rondelles",5,"n","vi"],
 ["c30789","Mortadelle",310,15.2,0.7,27.4,"tranche","tranches",15,"n","vi","saucisson de jambon"],
 ["c8211","Pâté",323,15.5,1.5,28.2,"tranche","tranches",40,"ns","vi","terrine pate de foie"],
 ["c8001","Rillettes",413,16.7,0.1,38.3,"c. à soupe","c. à soupe",20,"cs","vi"],
 ["e2","Américain préparé",250,16.0,2.0,20.0,"c. à soupe","c. à soupe",30,"cs","vi","filet americain tartare prepare",1],
 ["c6250","Filet américain nature",130,21.9,0.3,4.6,"portion","portions",120,"fs","vi","steak tartare boeuf hache cru"],
 ["c26038","Saumon cuit",199,23.0,0.9,11.5,"pavé","pavés",120,"ds","fr","pave"],
 ["c26037","Saumon fumé",184,22.2,0.1,10.5,"tranche","tranches",30,"n","fr"],
 ["c26025","Cabillaud cuit",106,24.5,0.0,0.9,"filet","filets",130,"ds","fr","poisson blanc morue"],
 ["c26039","Thon au naturel",143,26.8,0.0,3.9,"petite boîte","petites boîtes",100,"fs","fr","boite"],
 ["c26180","Thon à l’huile",206,23.3,0.8,12.2,"petite boîte","petites boîtes",100,"fs","fr","boite"],
 ["c26034","Sardines à l’huile",217,23.3,0.3,13.7,"sardine","sardines",20,"n","fr","boite"],
 ["c26097","Maquereau en conserve",202,17.8,1.0,14.1,"filet","filets",80,"ns","fr"],
 ["c26030","Poisson pané",194,11.9,13.5,10.0,"bâtonnet","bâtonnets",30,"n","fr","fish stick batonnet"],
 ["c10007","Crevettes cuites",91.3,20.5,0.2,0.8,"poignée","poignées",60,"fs","fr","scampi gambas"],
 ["c10013","Moules",108,17.2,5.1,2.1,"portion","portions",150,"fs","fr","moules-frites"],
 ["c26046","Surimi",117,7.5,11.8,4.3,"bâtonnet","bâtonnets",17,"n","fr"],
 ["c25456","Sushi, maki",171,6.7,26.9,3.7,"pièce","pièces",28,"n","fr","nigiri california"],
 ["c9811","Pâtes cuites",167,6.1,31.4,1.1,"assiette","assiettes",200,"fs","fe","spaghetti penne macaroni nouilles"],
 ["c9871","Pâtes complètes cuites",179,7.3,31.3,1.4,"assiette","assiettes",200,"fs","fe","spaghetti"],
 ["c9104","Riz blanc cuit",155,3.1,33.2,0.7,"bol","bols",150,"fs","fe","basmati thai"],
 ["c9103","Riz complet cuit",187,3.9,37.6,1.8,"bol","bols",150,"fs","fe"],
 ["c9683","Semoule cuite",164,5.8,31.0,0.9,"bol","bols",150,"fs","fe","couscous"],
 ["c9341","Quinoa cuit",149,4.7,27.9,1.1,"bol","bols",150,"fs","fe"],
 ["c9691","Boulgour cuit",131,4.3,24.1,1.0,"bol","bols",150,"fs","fe"],
 ["c4014","Pommes de terre vapeur",76.0,1.8,15.8,0.2,"pomme de terre","pommes de terre",100,"ds","fe","nature bouillie patate"],
 ["c4026","Pomme de terre au four",91.4,2.5,19.0,0.1,"pomme de terre","pommes de terre",180,"ds","fe","robe des champs"],
 ["c4040","Purée de pommes de terre",117,2.0,11.3,6.7,"assiette","assiettes",200,"fs","fe","stoemp"],
 ["c4032","Frites",258,3.3,32.7,11.9,"portion","portions",150,"fs","fe","friterie cornet"],
 ["c4032_2","Cornet de frites de friterie",258,3.3,32.7,11.9,"petit cornet","petits cornets",250,"fs","fe","fritkot baraque"],
 ["c4027","Pommes de terre sautées",156,2.8,23.0,4.8,"portion","portions",150,"fs","fe","rissolees"],
 ["c4049","Croquettes de pommes de terre",164,2.5,22.4,6.6,"croquette","croquettes",25,"n","fe","pommes duchesse noisette"],
 ["c25056","Gratin dauphinois",113,3.4,14.5,4.2,"portion","portions",200,"fs","fe"],
 ["c4102","Patate douce cuite",79.1,1.7,16.3,0.1,"portion","portions",150,"fs","fe"],
 ["c25510","Gnocchis",178,5.0,34.1,2.0,"assiette","assiettes",200,"fs","fe"],
 ["c9615","Polenta",76.1,1.4,16.9,0.1,"portion","portions",150,"fs","fe"],
 ["c9081","Blé cuit (type Ebly)",153,5.4,28.2,1.1,"bol","bols",150,"fs","fe"],
 ["c25243","Nouilles asiatiques cuites",164,3.8,21.1,6.9,"bol","bols",200,"fs","fe","ramen chinoises riz"],
 ["c20587","Lentilles cuites",125,10.1,16.2,0.6,"bol","bols",150,"fs","ep"],
 ["c20507","Pois chiches cuits",148,8.3,17.7,3.0,"bol","bols",150,"fs","ep"],
 ["c20503","Haricots rouges cuits",116,9.6,12.3,0.6,"bol","bols",150,"fs","ep"],
 ["c20502","Haricots blancs cuits",112,6.8,12.0,1.1,"bol","bols",150,"fs","ep","cassoulet"],
 ["c20904","Tofu",147,13.4,2.9,8.5,"portion","portions",100,"fs","ep","soja"],
 ["c25621","Houmous",258,8.1,9.0,19.9,"c. à soupe","c. à soupe",25,"cs","ep","hummus"],
 ["c25590","Falafels",211,7.4,17.7,10.8,"falafel","falafels",25,"n","ep"],
 ["c20276","Tomate",17.5,0.5,3.4,0.2,"tomate","tomates",120,"d","fl"],
 ["c20172","Tomates cerises",31.8,1.3,5.6,0.2,"tomate","tomates",12,"n","fl"],
 ["c20019","Concombre",16.8,0.7,2.9,0.1,"quart","quarts",75,"n","fl"],
 ["c20009","Carotte crue",30.2,0.8,5.2,0.2,"carotte","carottes",80,"d","fl","rapee"],
 ["c20307","Carottes cuites",40.3,0.6,7.3,0.3,"portion","portions",150,"fs","fl"],
 ["c20031","Salade verte",14.7,1.4,1.2,0.2,"bol","bols",50,"fs","fl","laitue mache roquette"],
 ["c20030","Haricots verts",29.4,2.0,3.0,0.2,"portion","portions",150,"fs","fl","princesses"],
 ["c20037","Petits pois",61.4,5.8,4.7,0.9,"portion","portions",150,"fs","fl"],
 ["c20304","Brocoli",38.0,4.1,2.5,0.7,"portion","portions",150,"fs","fl"],
 ["c20312","Chou-fleur",30.5,2.6,3.4,0.3,"portion","portions",150,"fs","fl"],
 ["c20021","Courgettes cuites",15.5,0.9,1.4,0.4,"portion","portions",150,"fs","fl"],
 ["c20027","Épinards",19.6,3.2,0.2,0.1,"portion","portions",150,"fs","fl"],
 ["c20327","Poireaux",24.7,2.6,2.2,0.1,"portion","portions",150,"fs","fl"],
 ["c20056","Champignons",21.0,2.1,1.8,0.4,"portion","portions",100,"fs","fl"],
 ["c20085","Poivron",22.5,0.8,3.4,0.2,"demi","demis",75,"n","fl"],
 ["c20002","Aubergine cuite",27.1,0.8,4.2,0.2,"portion","portions",150,"fs","fl"],
 ["c20116","Chou",35.2,1.4,4.6,0.6,"portion","portions",150,"fs","fl","chou rouge"],
 ["c20058","Choux de Bruxelles",43.9,3.4,4.6,0.3,"portion","portions",150,"fs","fl"],
 ["c20026","Chicon, endive",16.6,1.2,2.8,0.2,"chicon","chicons",120,"d","fl","witloof"],
 ["c25073","Chicons au gratin",109,7.4,4.7,6.3,"portion","portions",250,"fs","fl","endive au jambon"],
 ["c20003","Betterave rouge",41.5,1.4,7.1,0.4,"portion","portions",100,"fs","fl"],
 ["c20066","Maïs doux",105,2.7,18.3,1.7,"c. à soupe","c. à soupe",25,"cs","fl"],
 ["c13004","Avocat",203,1.6,0.0,20.6,"demi","demis",80,"n","fl","guacamole"],
 ["c20034","Oignon",39.0,1.1,6.2,0.6,"oignon","oignons",100,"d","fl"],
 ["c25018","Ratatouille",57.1,1.2,5.0,3.1,"portion","portions",200,"fs","fl"],
 ["c20051","Macédoine de légumes",40.4,2.3,5.6,0.3,"portion","portions",150,"fs","fl","jardiniere"],
 ["c13184","Olives",165,1.3,0.7,16.6,"poignée","poignées",30,"fs","fl","vertes noires"],
 ["c11097","Cornichons",36.0,1.2,5.0,0.3,"cornichon","cornichons",8,"n","fl"],
 ["c13039","Pomme",54.0,0.2,11.6,0.2,"pomme","pommes",150,"d","fl"],
 ["c13005","Banane",87.6,1.1,19.7,0.2,"banane","bananes",120,"d","fl"],
 ["c13034","Orange",42.0,0.8,8.0,0.2,"orange","oranges",150,"d","fl"],
 ["c13024","Clémentine, mandarine",45.5,0.8,9.2,0.2,"clémentine","clémentines",70,"n","fl"],
 ["c13037","Poire",56.6,0.4,12.3,0.3,"poire","poires",150,"d","fl"],
 ["c13044","Raisin",71.6,0.8,16.6,0.2,"grappe","grappes",100,"fs","fl"],
 ["c13014","Fraises",35.1,0.6,6.0,0.2,"bol","bols",150,"fs","fl"],
 ["c13015","Framboises",47.9,1.2,5.8,0.8,"poignée","poignées",60,"fs","fl"],
 ["c13028","Myrtilles",57.7,0.9,10.6,0.3,"poignée","poignées",60,"fs","fl"],
 ["c13008","Cerises",53.7,0.8,13.0,0.1,"poignée","poignées",80,"fs","fl"],
 ["c13021","Kiwi",60.9,0.9,11.0,0.6,"kiwi","kiwis",75,"n","fl"],
 ["c13043","Pêche, nectarine",37.9,0.9,7.5,0.2,"pêche","pêches",130,"n","fl"],
 ["c13000","Abricot",44.1,0.8,9.0,0.2,"abricot","abricots",45,"n","fl"],
 ["c13100","Prune",51.6,0.7,9.9,0.3,"prune","prunes",40,"n","fl"],
 ["c13026","Melon",59.8,1.1,14.8,0.2,"tranche","tranches",150,"ns","fl"],
 ["c13036","Pastèque",35.4,0.7,8.3,0.2,"tranche","tranches",200,"ns","fl"],
 ["c13002","Ananas",51.6,0.2,11.7,0.2,"tranche","tranches",80,"ns","fl"],
 ["c13025","Mangue",71.1,0.6,14.3,0.2,"demi","demis",150,"ns","fl"],
 ["c13040","Pamplemousse",33.5,0.8,5.9,0.2,"demi","demis",150,"n","fl"],
 ["c13009","Citron",24.3,0.2,1.6,0.2,"citron","citrons",60,"d","fl","jus"],
 ["c13134","Salade de fruits",79.3,0.6,18.0,0.2,"bol","bols",150,"fs","fl"],
 ["c13011","Dattes",287,1.8,64.7,0.2,"datte","dattes",8,"n","fl"],
 ["c13046","Raisins secs",322,3.0,73.2,0.9,"c. à soupe","c. à soupe",15,"cs","fl"],
 ["c13001","Abricots secs",239,2.9,59.1,0.5,"abricot","abricots",8,"n","fl"],
 ["c13042","Pruneaux",229,1.6,55.4,0.4,"pruneau","pruneaux",8,"n","fl"],
 ["c13013","Figues sèches",261,2.9,55.0,1.2,"figue","figues",20,"n","fl"],
 ["c15000","Amandes",615,18.8,9.5,51.3,"poignée","poignées",25,"fs","ep"],
 ["c15005","Noix",709,13.3,6.9,67.3,"poignée","poignées",25,"fs","ep","cerneaux"],
 ["c15004","Noisettes",632,14.4,7.2,56.9,"poignée","poignées",25,"fs","ep"],
 ["c15019","Noix de cajou",632,15.2,26.7,49.5,"poignée","poignées",25,"fs","ep"],
 ["c15009","Pistaches",617,18.9,15.9,49.5,"poignée","poignées",25,"fs","ep"],
 ["c15002","Cacahuètes salées",635,22.9,14.2,50.8,"poignée","poignées",30,"fs","ep","arachides"],
 ["c15048","Mélange de noix et fruits secs",493,8.3,51.0,26.3,"poignée","poignées",30,"fs","ep","etudiant"],
 ["c15047","Graines de chia",454,16.5,7.7,30.7,"c. à soupe","c. à soupe",10,"cs","ep"],
 ["c15011","Graines de tournesol",653,21.3,10.1,55.5,"c. à soupe","c. à soupe",10,"cs","ep","courge"],
 ["c17270","Huile d’olive",899,0.2,0.0,99.9,"c. à soupe","c. à soupe",10,"cs","ep"],
 ["c17440","Huile de tournesol",900,0.2,0.0,100,"c. à soupe","c. à soupe",10,"cs","ep","huile de cuisson friture"],
 ["c11054","Mayonnaise",692,1.3,3.4,74.5,"c. à soupe","c. à soupe",15,"cs","ep","mayo"],
 ["c11008","Ketchup",108,1.2,23.7,0.2,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c11013","Moutarde",151,6.9,4.3,11.2,"c. à café","c. à café",5,"cs","ep"],
 ["c11100","Sauce barbecue",136,0.6,30.3,0.6,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["e3","Sauce andalouse",330,1.0,10.0,32.0,"c. à soupe","c. à soupe",15,"cs","ep","friterie",1],
 ["e4","Sauce samouraï",360,1.0,8.0,36.0,"c. à soupe","c. à soupe",15,"cs","ep","friterie piquante",1],
 ["c11051","Sauce tartare",500,0.9,5.1,52.7,"c. à soupe","c. à soupe",15,"cs","ep","friterie"],
 ["c11244","Sauce cocktail",572,1.3,9.2,58.7,"c. à soupe","c. à soupe",15,"cs","ep","friterie"],
 ["c11102","Sauce béarnaise",455,0.9,4.9,47.7,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c11110","Vinaigrette",475,0.6,2.9,51.0,"c. à soupe","c. à soupe",10,"cs","ep","sauce salade"],
 ["c11104","Sauce soja",39.9,7.2,1.7,0.2,"c. à soupe","c. à soupe",10,"cs","ep"],
 ["c11107","Sauce tomate",78.8,1.5,7.7,4.2,"portion","portions",100,"fs","ep","coulis napolitaine"],
 ["c11114","Sauce bolognaise",93.8,4.2,7.3,4.8,"portion","portions",125,"fs","ep"],
 ["c11179","Pesto",370,3.9,6.6,35.4,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c11101","Sauce béchamel",105,2.6,6.2,7.4,"portion","portions",60,"fs","ep","sauce blanche"],
 ["c11115","Sauce au poivre",88.9,1.3,5.3,6.7,"portion","portions",50,"fs","ep","creme champignons archiduc"],
 ["c11132","Sauce curry",77.4,1.0,10.6,3.2,"portion","portions",60,"fs","ep"],
 ["c25081","Lasagnes à la bolognaise",134,6.3,13.5,5.7,"portion","portions",300,"fs","ep","lasagne"],
 ["c25085","Spaghetti bolognaise",116,5.3,13.6,4.1,"assiette","assiettes",350,"fs","ep","pates bolo"],
 ["c25135","Pâtes carbonara",161,5.9,14.2,8.7,"assiette","assiettes",300,"fs","ep","spaghetti"],
 ["c25435","Pizza",228,10.7,26.2,8.5,"part","parts",100,"fs","ep","quart de pizza"],
 ["c25405","Quiche lorraine",269,8.4,21.5,16.4,"part","parts",130,"fs","ep","tarte salee"],
 ["c25009","Hachis parmentier",138,6.0,9.4,8.2,"portion","portions",300,"fs","ep"],
 ["c25138","Couscous garni",130,7.5,15.6,3.9,"assiette","assiettes",350,"fs","ep"],
 ["c25031","Paella",148,7.9,17.1,4.9,"assiette","assiettes",300,"fs","ep"],
 ["c25111","Chili con carne",118,7.1,13.0,3.4,"assiette","assiettes",300,"fs","ep"],
 ["c25088","Riz cantonais",164,5.5,23.6,4.9,"assiette","assiettes",250,"fs","ep","nasi goreng"],
 ["c25174","Poulet au curry",125,10.6,4.1,6.9,"portion","portions",250,"fs","ep"],
 ["c25001","Blanquette de veau",113,15.4,3.1,4.0,"portion","portions",250,"fs","ep"],
 ["c25033","Bœuf bourguignon",84.3,10.3,4.2,2.6,"portion","portions",250,"fs","ep","carbonnade"],
 ["c25580","Vol-au-vent",252,6.4,19.1,16.3,"portion","portions",200,"fs","ep","bouchee a la reine"],
 ["c25003","Choucroute garnie",109,5.1,2.8,8.1,"assiette","assiettes",350,"fs","ep"],
 ["c25019","Raviolis",95.3,4.2,12.5,2.8,"assiette","assiettes",250,"fs","ep","ravioli tortellini"],
 ["c25122","Gratin de pâtes",179,7.1,16.4,9.2,"portion","portions",250,"fs","ep","macaroni jambon fromage"],
 ["c25137","Tartiflette",161,6.0,13.5,8.9,"portion","portions",250,"fs","ep"],
 ["c25123","Moussaka",147,5.8,5.2,10.8,"portion","portions",250,"fs","ep"],
 ["c25103","Tomates farcies",127,6.0,3.0,9.7,"tomate","tomates",150,"n","ep"],
 ["c25583","Nem",237,6.9,22.6,12.7,"nem","nems",40,"n","ep","loempia rouleau de printemps"],
 ["c25428","Kebab, dürüm",232,15.2,17.0,10.9,"pièce","pièces",300,"ds","ep","durum pita grec"],
 ["c25413","Hamburger",251,13.3,29.5,8.4,"burger","burgers",110,"ns","ep","fast-food burger"],
 ["c25644","Cheeseburger",265,13.6,22.7,13.0,"burger","burgers",120,"ns","ep","fast-food"],
 ["c25521","Sandwich jambon fromage",298,13.4,30.2,13.2,"demi-baguette","demi-baguettes",200,"ds","ep","club dagobert"],
 ["c25543","Sandwich garni",293,11.7,33.2,12.1,"demi-baguette","demi-baguettes",200,"ds","ep","baguette"],
 ["c25547","Croque-monsieur",253,10.6,26.1,11.4,"croque","croques",120,"ns","ep"],
 ["c25403","Hot-dog",278,10.9,26.3,13.8,"pièce","pièces",130,"ns","ep"],
 ["c25647","Wrap au poulet",222,9.6,23.6,9.2,"wrap","wraps",200,"ds","ep"],
 ["c26269","Taboulé",176,5.9,20.1,7.5,"portion","portions",150,"fs","ep"],
 ["c25628","Salade César",151,8.1,4.9,10.0,"assiette","assiettes",250,"fs","ep"],
 ["c26257","Carottes râpées assaisonnées",74.2,0.8,5.7,4.8,"portion","portions",100,"fs","ep"],
 ["c25606","Salade de pommes de terre",127,2.7,9.9,8.2,"portion","portions",150,"fs","ep"],
 ["c25903","Soupe de légumes",36.8,0.8,4.5,1.4,"bol","bols",250,"fl","ep","potage"],
 ["c25914","Soupe à la tomate",36.2,0.8,5.9,0.9,"bol","bols",250,"fl","ep","potage"],
 ["c25945","Velouté de potiron",36.2,0.7,4.5,1.5,"bol","bols",250,"fl","ep","soupe"],
 ["e5","Croquettes au fromage",300,10.0,22.0,19.0,"croquette","croquettes",60,"n","ep","fondu parmesan",1],
 ["c25578","Friand, pâté croûte",311,8.4,27.5,18.2,"pièce","pièces",120,"ns","ep","pain-saucisse feuillete saucisse"],
 ["e6","Fricadelle",250,13.0,1.0,21.0,"pièce","pièces",100,"n","ep","fricandelle friterie",1],
 ["e7","Boulets sauce lapin",215,12.0,8.0,15.0,"boulet","boulets",130,"n","ep","liegeois boulette",1],
 ["e8","Mitraillette",255,9.0,27.0,12.0,"demi-baguette","demi-baguettes",450,"d","ep","friterie",1],
 ["c31074","Chocolat noir",591,10.4,26.9,46.3,"carré","carrés",10,"n","ep"],
 ["c31004","Chocolat au lait",550,7.5,58.9,30.8,"carré","carrés",10,"n","ep"],
 ["c31010","Chocolat blanc",563,6.2,57.1,34.2,"carré","carrés",10,"n","ep"],
 ["c31001","Barre chocolatée",496,3.7,66.4,24.1,"barre","barres",45,"n","ep","mars snickers twix"],
 ["c31063","Praline",558,9.1,51.5,34.7,"praline","pralines",12,"n","ep","chocolat belge bonbon"],
 ["c31060","Bonbons",339,4.9,76.9,0.5,"poignée","poignées",25,"fs","ep","haribo"],
 ["c31106","Barre de céréales",451,6.5,73.0,14.9,"barre","barres",25,"n","ep"],
 ["e9","Barre protéinée",365,36.0,33.0,11.0,"barre","barres",55,"n","ep","proteine",1],
 ["c4004","Chips",532,6.0,51.0,32.7,"poignée","poignées",30,"fs","ep"],
 ["c38399","Biscuits apéritifs",480,10.2,61.2,20.9,"poignée","poignées",30,"fs","ep","tuc crackers"],
 ["c9230","Pop-corn",477,8.3,50.2,24.6,"bol","bols",30,"fs","ep"],
 ["c18018","Cola",40.1,0.0,10.0,0.0,"canette","canettes",330,"fl","ep","coca soda"],
 ["c18060","Cola sans sucre",1.0,0.0,0.2,0.0,"canette","canettes",330,"fl","ep","coca zero light"],
 ["c18010","Limonade",33.0,0.0,8.2,0.0,"canette","canettes",330,"fl","ep","sprite soda"],
 ["c18049","Soda à l’orange",33.6,0.0,8.4,0.0,"canette","canettes",330,"fl","ep","fanta"],
 ["c18075","Thé glacé",23.2,0.0,5.8,0.0,"canette","canettes",330,"fl","ep","ice tea"],
 ["c18352","Boisson énergisante",40.9,0.1,10.2,0.0,"canette","canettes",250,"fl","ep","red bull"],
 ["c2013","Jus d’orange",44.8,0.7,9.2,0.2,"verre","verres",200,"fl","ep"],
 ["c2074","Jus de pomme",48.9,0.2,11.4,0.1,"verre","verres",200,"fl","ep"],
 ["c2035","Jus multifruits",46.5,0.2,11.2,0.1,"verre","verres",200,"fl","ep"],
 ["c2500","Smoothie",60.2,0.6,12.9,0.3,"verre","verres",250,"fl","ep"],
 ["c5001","Bière blonde, pils",39.0,0.4,3.1,0.0,"verre","verres",250,"fl","ep","pils jupiler"],
 ["c5002","Bière spéciale",62.5,0.5,4.6,0.0,"bouteille","bouteilles",330,"fl","ep","trappiste triple abbaye"],
 ["c5030","Bière sans alcool",29.4,0.2,6.1,0.1,"bouteille","bouteilles",250,"fl","ep"],
 ["c5214","Vin rouge",75.7,0.2,0.0,0.2,"verre","verres",125,"fl","ep"],
 ["c5215","Vin blanc",55.3,0.2,0.2,0.0,"verre","verres",125,"fl","ep"],
 ["c5216","Vin rosé",69.2,0.1,1.4,0.0,"verre","verres",125,"fl","ep"],
 ["c5207","Champagne, vin mousseux",76.1,0.3,1.4,0.0,"coupe","coupes",100,"fl","ep","cava prosecco"],
 ["c1005","Whisky, alcool fort",252,0.0,0.1,0.0,"dose","doses",40,"fl","ep","rhum vodka gin"],
 ["c1000","Pastis",274,0.0,2.9,0.0,"dose","doses",20,"fl","ep","apero"],
 ["c5006","Cidre",35.9,0.0,2.6,0.0,"verre","verres",200,"fl","ep"],
 ["c18104","Chocolat chaud",65.9,3.8,9.5,1.4,"tasse","tasses",200,"fl","ep","cacao"],
 ["c18071","Café noir",6.5,0.2,1.2,0.2,"tasse","tasses",100,"fl","ep","expresso"],
 ["c18151","Cappuccino",21.5,1.4,2.3,0.8,"tasse","tasses",200,"fl","ep","cafe au lait latte"],
 ["m_hamburger","Hamburger (McDonald’s)",241.75,12.62,28.16,8.45,"burger","burgers",103,"n","ep","mcdo macdo macdonald mc do burger",0,"m"],
 ["m_cheeseburger","Cheeseburger (McDonald’s)",254.7,13.68,25.64,11.11,"burger","burgers",117,"n","ep","mcdo macdo macdonald mc do cheese burger",0,"m"],
 ["m_double_cheese","Double Cheese (McDonald’s)",261.31,15.48,18.45,13.69,"burger","burgers",168,"n","ep","mcdo macdo macdonald mc do cheeseburger burger",0,"m"],
 ["m_big_mac","Big Mac (McDonald’s)",228.82,11.79,18.78,11.79,"burger","burgers",229,"n","ep","mcdo macdo macdonald mc do bigmac burger",0,"m"],
 ["m_royal_cheese","Royal Cheese (McDonald’s)",253.62,14.98,18.36,13.04,"burger","burgers",207,"n","ep","mcdo macdo macdonald mc do burger",0,"m"],
 ["m_royal_crispy_bacon","Royal Crispy Bacon (McDonald’s)",313.4,17.53,17.53,19.07,"burger","burgers",194,"n","ep","mcdo macdo macdonald mc do burger",0,"m"],
 ["m_mcchicken","McChicken (McDonald’s)",221.54,9.74,25.13,8.72,"burger","burgers",195,"n","ep","mcdo macdo macdonald mc do chicken poulet burger",0,"m"],
 ["m_mccrispy","McCrispy (McDonald’s)",241.99,10.82,25.97,9.96,"burger","burgers",231,"n","ep","mcdo macdo macdonald mc do crispy poulet burger",0,"m"],
 ["m_maestro_jack","Maestro Generous Jack (McDonald’s)",245.99,14.35,14.77,13.92,"burger","burgers",237,"n","ep","mcdo macdo macdonald mc do burger",0,"m"],
 ["m_chicken_bacon","Chicken Bacon Burger (McDonald’s)",312.3,11.48,30.33,15.57,"burger","burgers",122,"n","ep","mcdo macdo macdonald mc do poulet burger",0,"m"],
 ["m_frites_p","Frites petites (McDonald’s)",286.25,3.62,36.25,13.75,"portion","portions",80,"d","ep","mcdo macdo macdonald mc do petite frite",0,"m"],
 ["m_frites_m","Frites moyennes (McDonald’s)",286.84,3.6,35.96,13.16,"portion","portions",114,"d","ep","mcdo macdo macdonald mc do moyenne frite",0,"m"],
 ["m_frites_g","Frites grandes (McDonald’s)",286.67,3.6,36.0,13.33,"portion","portions",150,"d","ep","mcdo macdo macdonald mc do grande frite",0,"m"],
 ["m_nuggets","Chicken McNuggets (McDonald’s)",248.06,15.56,17.22,12.78,"nugget","nuggets",18,"n6","ep","mcdo macdo macdonald mc do nuggets poulet",0,"m"],
 ["m_mayonnaise","Mayonnaise (McDonald’s)",737.14,1.14,2.29,80.0,"pot","pots",35,"d","ep","mcdo macdo macdonald mc do mayo sauce",0,"m"],
 ["m_ketchup","Ketchup (McDonald’s)",114.29,1.71,26.0,0.29,"pot","pots",35,"d","ep","mcdo macdo macdonald mc do sauce",0,"m"],
 ["m_barbecue","Sauce barbecue (McDonald’s)",165.52,0.69,37.93,1.03,"pot","pots",29,"d","ep","mcdo macdo macdonald mc do bbq",0,"m"],
 ["m_curry","Sauce curry (McDonald’s)",164.0,0.8,36.0,1.2,"pot","pots",25,"d","ep","mcdo macdo macdonald mc do",0,"m"],
 ["m_aigre_douce","Sauce aigre-douce (McDonald’s)",172.0,0.0,40.0,0.0,"pot","pots",25,"d","ep","mcdo macdo macdonald mc do chinoise sweet sour",0,"m"],
 ["m_sundae_caramel","Sundae caramel (McDonald’s)",187.01,3.12,34.42,3.96,"pot","pots",154,"n","ep","mcdo macdo macdonald mc do glace dessert",0,"m"],
 ["m_sundae_chocolat","Sundae chocolat (McDonald’s)",115.98,2.05,18.44,3.69,"pot","pots",244,"n","ep","mcdo macdo macdonald mc do glace dessert",0,"m"],
 ["m_mcflurry_mms","McFlurry M&M’s (McDonald’s)",198.82,4.41,28.82,7.06,"pot","pots",170,"n","ep","mcdo macdo macdonald mc do glace dessert flurry",0,"m"],
 ["m_mcflurry_oreo","McFlurry Oreo (McDonald’s)",176.97,3.82,29.09,4.97,"pot","pots",165,"n","ep","mcdo macdo macdonald mc do glace dessert flurry",0,"m"],
 ["m_milkshake_vanille","Milkshake vanille moyen (McDonald’s)",116.0,3.05,21.09,2.15,"gobelet","gobelets",275,"n","ep","mcdo macdo macdonald mc do shake",0,"m"],
 ["m_cola_p","Cola petit (McDonald’s)",42.0,0.0,10.0,0.0,"gobelet","gobelets",250,"nl","ep","mcdo macdo macdonald mc do coca soda",0,"m"],
 ["m_cola_m","Cola moyen (McDonald’s)",42.0,0.0,10.0,0.0,"gobelet","gobelets",400,"nl","ep","mcdo macdo macdonald mc do coca soda",0,"m"],
 ["m_cola_g","Cola grand (McDonald’s)",42.0,0.0,10.0,0.0,"gobelet","gobelets",500,"nl","ep","mcdo macdo macdonald mc do coca soda",0,"m"],
 ["q_giant","Giant (Quick)",305.85,13.45,15.96,20.7,"burger","burgers",171,"n","ep","burger",0,"q"],
 ["q_junior_giant","Junior Giant (Quick)",301.64,12.87,21.97,17.79,"burger","burgers",122,"n","ep","burger",0,"q"],
 ["q_big_giant","Big Giant (Quick)",309.64,14.06,18.88,19.68,"burger","burgers",249,"n","ep","burger",0,"q"],
 ["q_mega_giant","Mega Giant (Quick)",302.33,16.5,13.88,19.83,"burger","burgers",343,"n","ep","burger",0,"q"],
 ["q_giant_chicken","Giant Chicken (Quick)",288.0,11.31,21.26,17.26,"burger","burgers",175,"n","ep","poulet burger",0,"q"],
 ["q_quick_n_toast","Quick’N Toast (Quick)",268.86,13.29,15.5,16.89,"burger","burgers",289,"n","ep","quickntoast burger",0,"q"],
 ["q_supreme_cheese","Suprême Cheese (Quick)",250.0,13.29,16.02,14.47,"burger","burgers",322,"n","ep","burger",0,"q"],
 ["q_supreme_bacon","Suprême Bacon (Quick)",311.51,15.65,17.55,19.57,"burger","burgers",278,"n","ep","burger",0,"q"],
 ["q_supreme_chicken_bacon","Suprême Chicken & Bacon (Quick)",260.19,10.32,23.22,13.63,"burger","burgers",314,"n","ep","poulet burger",0,"q"],
 ["q_hamburger","Hamburger (Quick)",253.0,12.1,28.0,9.9,"burger","burgers",100,"n","ep","burger",0,"q"],
 ["q_cheeseburger","Cheeseburger (Quick)",265.81,13.5,24.44,12.39,"burger","burgers",117,"n","ep","cheese burger",0,"q"],
 ["q_double_cheeseburger","Double Cheeseburger (Quick)",271.01,15.92,17.34,15.15,"burger","burgers",169,"n","ep","cheese burger",0,"q"],
 ["q_chicken_filet","Chicken Filet (Quick)",302.94,11.76,21.41,18.65,"burger","burgers",170,"n","ep","fillet poulet burger",0,"q"],
 ["q_wrap_giant_chicken","Wrap Giant Chicken (Quick)",289.95,11.16,23.54,16.46,"wrap","wraps",189,"n","ep","poulet",0,"q"],
 ["q_frites_m","Frites medium (Quick)",295.83,4.0,36.42,14.08,"portion","portions",120,"d","ep","moyenne frite",0,"q"],
 ["q_frites_g","Frites maxi (Quick)",296.25,4.0,36.38,14.12,"portion","portions",160,"d","ep","grande frite",0,"q"],
 ["q_chicken_dips","Chicken Dips (Quick)",222.22,14.72,16.94,10.0,"dip","dips",18,"n7","ep","nuggets poulet",0,"q"],
 ["q_mayonnaise","Mayonnaise (Quick)",742.42,1.21,1.52,81.21,"pot","pots",33,"d","ep","mayo sauce",0,"q"],
 ["q_ketchup","Ketchup (Quick)",115.0,2.0,26.5,0.5,"pot","pots",20,"d","ep","sauce",0,"q"],
 ["q_andalouse","Sauce andalouse (Quick)",562.86,1.71,9.43,57.71,"pot","pots",35,"d","ep","",0,"q"],
 ["q_samourai","Sauce samouraï (Quick)",691.18,1.47,3.24,74.71,"pot","pots",34,"d","ep","samurai",0,"q"],
 ["o_tacos_m","Tacos M, 1 viande (O’Tacos)",267,8.5,23.4,15.1,"tacos","tacos",442,"d","ep","otacos french tacos",1,"o"],
 ["o_tacos_l","Tacos L, 2 viandes (O’Tacos)",267,8.5,23.4,15.1,"tacos","tacos",454,"d","ep","otacos french tacos",1,"o"],
 ["o_tacos_xl","Tacos XL, 3 viandes (O’Tacos)",267,8.5,23.4,15.1,"tacos","tacos",784,"d","ep","otacos french tacos",1,"o"],
];
'use strict';
/* =====================================================================
   CŒUR : données (aliments, repas, exercices) et calculs.
   Aucun accès à la page ici : tout se teste séparément.
   ===================================================================== */

const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const JOURS_L = { lun: 'Lundi', mar: 'Mardi', mer: 'Mercredi', jeu: 'Jeudi', ven: 'Vendredi', sam: 'Samedi', dim: 'Dimanche' };
const SLOTS = ['pdj', 'dej', 'col', 'din'];
const SLOTS_L = { pdj: 'Petit-déjeuner', dej: 'Déjeuner', col: 'Collation', din: 'Dîner', extra: 'En plus' };
const TYPES_L = { repos: 'Repos', push: 'Push', pull: 'Pull' };
const RAYONS = [['fl', 'Fruits et légumes'], ['vi', 'Viandes et volailles'], ['fr', 'Frais et œufs'], ['fe', 'Féculents et pain'],
  ['ep', 'Épicerie et conserves'], ['su', 'Surgelés'], ['co', 'Compléments'], ['pl', 'Placard à vérifier']];

/* ---------- Outils ---------- */
const r5 = x => Math.round(x / 5) * 5;
const r10 = x => Math.round(x / 10) * 10;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const norm = s => String(s || '').trim().toLowerCase();
function nf(x, d) { d = d || 0; return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function sgn(x, d) { const v = +(+x).toFixed(d || 0); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d || 0); }
function isoOf(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
function dateOf(iso) { const a = String(iso).split('-').map(Number); return new Date(a[0], a[1] - 1, a[2], 12); }
function addDays(iso, n) { const d = dateOf(iso); d.setDate(d.getDate() + n); return isoOf(d); }
function dayNum(iso) { const a = String(iso).split('-').map(Number); return Math.round(Date.UTC(a[0], a[1] - 1, a[2]) / 864e5); }
function jourKey(iso) { return JOURS[(dateOf(iso).getDay() + 6) % 7]; }
function mondayOf(iso) { return addDays(iso, -((dateOf(iso).getDay() + 6) % 7)); }

/* =====================================================================
   1. Aliments
   Valeurs pour 100 g (ou 100 ml), moyennes de tables de composition.
   u1 / uN : mesure ménagère (singulier, pluriel) ; ug : grammes par mesure.
   m : 'f' fractions de mesure, 'n' pièces, 'c' cuillères.
   liq : quantités en ml. sg : afficher aussi les grammes. half : demi-pièces admises.
   pk : conditionnement courant [taille, singulier, pluriel]. pl : produit de placard.
   ===================================================================== */
const F = {};
function al(id, n, r, k, p, g, l, u1, uN, ug, m, o) { F[id] = Object.assign({ id, n, r, k, p, g, l, u1, uN, ug, m }, o || {}); }

al('poulet', 'Blanc de poulet', 'vi', 110, 23, 0, 1.8, 'blanc', 'blancs', 150, 'n', { sg: 1, half: 1 });
al('dinde', 'Escalope de dinde', 'vi', 105, 23.5, 0, 1.2, 'escalope', 'escalopes', 150, 'n', { sg: 1, half: 1 });
al('boeuf', 'Bœuf haché 5 % MG', 'vi', 125, 21, 0, 5, 'steak haché', 'steaks hachés', 125, 'n', { sg: 1, half: 1 });
al('porc', 'Filet mignon de porc', 'vi', 120, 22, 0, 3.5, 'part', 'parts', 175, 'n', { sg: 1, half: 1 });
al('jambon', 'Jambon blanc dégraissé', 'vi', 110, 20, 1, 3, 'tranche', 'tranches', 40, 'n');
al('blancdinde', 'Blanc de dinde en tranches', 'vi', 105, 21, 1.5, 1.5, 'tranche', 'tranches', 30, 'n');

al('oeuf', 'Œufs', 'fr', 143, 12.6, 0.7, 9.9, '', '', 55, 'n');
al('skyr', 'Skyr nature', 'fr', 60, 10.5, 4, 0.2, 'pot', 'pots', 150, 'f', { sg: 1, pk: [150, 'pot', 'pots'] });
al('lait', 'Lait demi-écrémé sans lactose', 'fr', 46, 3.3, 4.8, 1.5, 'verre', 'verres', 250, 'f', { liq: 1, pk: [1000, 'brique d’un litre', 'briques d’un litre'] });
al('emmental', 'Emmental râpé', 'fr', 370, 27, 0, 29, 'poignée', 'poignées', 30, 'f', { sg: 1, pk: [200, 'sachet', 'sachets'] });
al('mozza', 'Mozzarella', 'fr', 250, 18, 2, 19, 'boule', 'boules', 125, 'f', { pk: [125, 'boule', 'boules'] });
al('feta', 'Feta', 'fr', 265, 14, 1, 22, 'bloc', 'blocs', 200, 'f', { sg: 1, pk: [200, 'bloc', 'blocs'] });
al('parmesan', 'Parmesan râpé', 'fr', 400, 36, 0, 28, 'c. à soupe', 'c. à soupe', 7, 'c', { pl: 1 });
al('creme', 'Crème légère 15 %', 'fr', 160, 2.5, 4, 15, 'c. à soupe', 'c. à soupe', 15, 'c', { pk: [200, 'briquette', 'briquettes'] });

al('avoine', 'Flocons d’avoine', 'fe', 370, 13, 59, 7, 'c. à soupe', 'c. à soupe', 10, 'c', { sg: 1 });
al('pain', 'Pain complet', 'fe', 250, 9, 44, 3, 'tranche', 'tranches', 40, 'n');
al('riz', 'Riz basmati (cru)', 'fe', 350, 7.5, 77, 0.8, 'verre', 'verres', 180, 'f', { sg: 1 });
al('pates', 'Pâtes complètes (crues)', 'fe', 350, 13, 66, 2.5, 'verre', 'verres', 80, 'f', { sg: 1 });
al('semoule', 'Semoule de couscous (crue)', 'fe', 360, 12.5, 72, 1.5, 'verre', 'verres', 170, 'f', { sg: 1 });
al('wrap', 'Tortillas de blé', 'fe', 300, 8, 50, 7, '', '', 60, 'n');
al('painburger', 'Pain burger complet', 'fe', 270, 9.5, 46, 4.5, '', '', 75, 'n');
al('galette', 'Galettes de riz', 'fe', 385, 8, 81, 3, '', '', 9, 'n', { pk: [120, 'paquet', 'paquets'] });

al('lentilles', 'Lentilles corail (sèches)', 'ep', 340, 25, 50, 1.5, 'verre', 'verres', 180, 'f', { sg: 1 });
al('haricotsr', 'Haricots rouges en boîte', 'ep', 110, 8, 15, 0.6, 'boîte', 'boîtes', 250, 'f', { sg: 1, pk: [250, 'boîte', 'boîtes'] });
al('poischiches', 'Pois chiches en boîte', 'ep', 130, 7, 17, 2.5, 'boîte', 'boîtes', 240, 'f', { sg: 1, pk: [240, 'boîte', 'boîtes'] });
al('tomconc', 'Tomates concassées', 'ep', 22, 1.1, 3.5, 0.2, 'boîte', 'boîtes', 400, 'f', { pk: [400, 'boîte', 'boîtes'] });
al('coulis', 'Coulis de tomate', 'ep', 35, 1.5, 6, 0.3, 'verre', 'verres', 200, 'f', { sg: 1, pk: [500, 'brique', 'briques'] });
al('coco', 'Lait de coco léger', 'ep', 75, 0.8, 2, 7, 'briquette', 'briquettes', 200, 'f', { liq: 1, pk: [200, 'briquette', 'briquettes'] });
al('mais', 'Maïs doux', 'ep', 90, 3, 16, 1.5, 'petite boîte', 'petites boîtes', 140, 'f', { pk: [140, 'petite boîte', 'petites boîtes'] });
al('huile', 'Huile d’olive', 'ep', 900, 0, 0, 100, 'c. à soupe', 'c. à soupe', 10, 'c', { pl: 1 });
al('bcac', 'Beurre de cacahuète', 'ep', 625, 25, 13, 52, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });
al('amandes', 'Amandes ou noix', 'ep', 610, 20, 8, 54, 'poignée', 'poignées', 25, 'f', { sg: 1 });
al('miel', 'Miel', 'ep', 304, 0.3, 82, 0, 'c. à café', 'c. à café', 7, 'c', { pl: 1 });
al('choco', 'Chocolat noir 70 %', 'ep', 580, 9, 35, 43, 'carré', 'carrés', 10, 'n');
al('pesto', 'Pesto', 'ep', 470, 5, 5, 47, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });
al('whey', 'Whey', 'co', 390, 78, 7, 6, 'dose', 'doses', 30, 'n', { sg: 1, pl: 1 });

al('banane', 'Bananes', 'fl', 89, 1.1, 20, 0.3, '', '', 120, 'n');
al('pomme', 'Pommes', 'fl', 52, 0.3, 12, 0.2, '', '', 150, 'n');
al('clementine', 'Clémentines', 'fl', 47, 0.8, 10.5, 0.2, '', '', 70, 'n');
al('brocoli', 'Brocoli', 'fl', 30, 3, 3, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('courgette', 'Courgettes', 'fl', 17, 1.2, 2.2, 0.3, '', '', 200, 'n', { half: 1 });
al('poivron', 'Poivrons', 'fl', 27, 1, 5, 0.3, '', '', 150, 'n', { half: 1 });
al('tomate', 'Tomates', 'fl', 18, 0.9, 3, 0.2, '', '', 120, 'n', { half: 1 });
al('carotte', 'Carottes', 'fl', 36, 0.8, 7, 0.2, '', '', 80, 'n');
al('oignon', 'Oignons', 'fl', 40, 1.1, 8, 0.1, '', '', 100, 'n', { half: 1 });
al('salade', 'Salade verte', 'fl', 15, 1.3, 1.5, 0.2, 'poignée', 'poignées', 30, 'f', { pk: [200, 'sachet ou une salade', 'sachets ou salades'] });
al('concombre', 'Concombre', 'fl', 12, 0.6, 2, 0.1, '', '', 300, 'n', { half: 1 });
al('champignons', 'Champignons de Paris', 'fl', 22, 3, 1.5, 0.3, 'barquette', 'barquettes', 250, 'f', { sg: 1, pk: [250, 'barquette', 'barquettes'] });
al('pdt', 'Pommes de terre', 'fl', 80, 2, 17, 0.1, '', '', 150, 'n', { sg: 1, half: 1 });

al('fruitsrouges', 'Fruits rouges surgelés', 'su', 45, 1, 8, 0.4, 'poignée', 'poignées', 80, 'f', { sg: 1 });
al('haricotsv', 'Haricots verts surgelés', 'su', 30, 2, 4, 0.2, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('epinards', 'Épinards surgelés', 'su', 23, 2.9, 1.5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('wok', 'Légumes pour wok surgelés', 'su', 35, 2, 5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });

/* ---------- Recherche d'un aliment ----------
   Sans accents ni majuscules, « oe » pour « œ », pluriels confondus, mots dans n'importe quel ordre, petits mots ignorés,
   et une faute de frappe tolérée sur les mots d'au moins cinq lettres. */
const VIDES = new Set(['a', 'au', 'aux', 'd', 'de', 'des', 'du', 'en', 'et', 'l', 'la', 'le', 'les', 'un', 'une']);
const platTexte = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
const racineMot = w => (w.length > 3 ? w.replace(/[sx]$/, '') : w);
function motsCles(texte, tous) { return platTexte(texte).split(' ').filter(w => w && (tous || !VIDES.has(w))).map(racineMot); }
function fautes(a, b) {                                    // nombre de lettres à changer, ajouter ou enlever pour passer de a à b
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/* Une faute admise à partir de cinq lettres, deux à partir de sept ; le mot cherché peut n'être que le début du mot trouvé. */
function presque(w, m) {
  const max = m.length >= 7 ? 2 : m.length >= 5 ? 1 : 0; if (!max || w[0] !== m[0]) return false;
  return [w, w.slice(0, m.length), w.slice(0, m.length + 1)].some(x => Math.abs(x.length - m.length) <= max && fautes(x, m) <= max);
}
/* Note d'un libellé pour les mots cherchés : 0 si l'un d'eux ne s'y retrouve pas ; plus c'est haut, mieux ça colle. */
function noteRecherche(mots, nom, alias) {
  const n = motsCles(nom, true), a = alias ? motsCles(alias, true) : [];
  let note = 0;
  for (const m of mots) {
    let s = 0;
    n.forEach((w, i) => {
      const v = w === m ? (i === 0 ? 100 : 80) : w.startsWith(m) ? (i === 0 ? 72 : 56) : presque(w, m) ? 22 : 0;      // pas de recherche au milieu des mots : « oeuf » ne doit pas ramener le bœuf
      if (v > s) s = v;
    });
    if (s < 50) for (const w of a) { const v = w === m ? 50 : w.startsWith(m) ? 40 : 0; if (v > s) s = v; }
    if (!s) return 0;
    note += s;
  }
  return note / mots.length - Math.min(12, n.length);        // à égalité, le libellé le plus court passe devant
}

/* Aliments et plats du quotidien (src/aliments.js, d'après la table Ciqual de l'Anses) : ils rejoignent la même table, marqués b.
   Ils servent au journal ; les recettes et les courses n'utilisent que les aliments ci-dessus, qui gardent la priorité à nom égal.
   src : produit d'une enseigne (m McDonald's, q Quick, o O'Tacos), aux valeurs publiées pour une unité, ou estimées (est) quand l'enseigne
   ne publie rien ; n0 : nombre de pièces proposé d'abord, pour ce qui se vend par boîte. */
if (typeof BASE !== 'undefined') {
  const cle = n => motsCles(n, true).join(' '), quotidien = new Set(BASE.map(b => cle(b[1])));
  for (const id of Object.keys(F)) if (quotidien.has(cle(F[id].n))) F[id].dbl = 1;      // même aliment des deux côtés : le journal montre celui du quotidien
  for (const [ord, b] of BASE.entries()) {
    const o = b[9], f = { ord, id: b[0], n: b[1], r: b[10], k: b[2], p: b[3], g: b[4], l: b[5], u1: b[6], uN: b[7], ug: b[8], m: o.includes('c') ? 'c' : o.includes('f') ? 'f' : 'n', b: 1, al: b[11] || '' };
    if (o.includes('d')) f.half = 1; if (o.includes('s')) f.sg = 1; if (o.includes('l')) f.liq = 1; if (b[12]) f.est = 1;
    if (b[13]) f.src = b[13]; const n0 = +(o.match(/\d+/) || [0])[0]; if (n0 > 1) f.n0 = n0;
    F[f.id] = f;
  }
}
/* Aliments correspondant à une recherche, du meilleur au moins bon. À note égale : les aliments courants par ordre alphabétique, puis les produits
   d'enseigne dans l'ordre de leur carte (petite, moyenne, grande). Quand tout vient d'une même enseigne, c'est l'ordre de sa carte qui est suivi. */
const rangAliment = (a, b) => ((a.src || '') === (b.src || '') ? (a.src ? a.ord - b.ord : a.n.localeCompare(b.n, 'fr')) : (a.src || '') < (b.src || '') ? -1 : 1);
function chercherAliments(q, max, sansEnseigne) {            // sansEnseigne : pour compléter un plat, où un produit de fast-food n'a pas sa place (ni dans les courses)
  const mots = motsCles(q); if (!mots.length) return [];
  const out = [];
  for (const id of Object.keys(F)) { const f = F[id]; if (f.dbl || (sansEnseigne && f.src)) continue; const s = noteRecherche(mots, f.n, f.al); if (s > 0) out.push([s + (f.b ? 1.5 : 0), f]); }
  out.sort((x, y) => y[0] - x[0] || rangAliment(x[1], y[1]));
  const net = out.filter(x => x[0] >= 40);                    // dès qu'un libellé colle vraiment, les « à une faute près » ne s'affichent plus
  const r = (net.length ? net : out).map(x => x[1]);
  if (r.length > 1 && r[0].src && r.every(f => f.src === r[0].src)) r.sort((a, b) => a.ord - b.ord);
  return r.slice(0, max || 30);
}

/* =====================================================================
   2. Repas
   s : créneaux possibles (pdj, dej, col, cols = collation des jours de séance, din).
   ing : [aliment, grammes, 1 si c'est le féculent qui s'ajuste à la cible du jour].
   ===================================================================== */
const MEALS = [];
function repas(id, s, n, t, tags, ing, st, steps, tip) { MEALS.push({ id, s, n, t, tags, ing, st: st || [], steps, tip: tip || '' }); }

/* Petits-déjeuners */
repas('b1', ['pdj'], 'Porridge protéiné à la banane', 5, ['rapide'],
  [['avoine', 40, 1], ['lait', 200], ['whey', 30], ['banane', 120], ['amandes', 12.5]], ['cannelle'],
  ['Chauffe les flocons avec le lait 2 min au micro-ondes (ou 4 min à la casserole) en remuant.',
    'Hors du feu, ajoute la whey et mélange bien. Un trait de lait si c’est trop épais.',
    'Ajoute la banane en rondelles, les amandes et une pincée de cannelle.'],
  'Sans whey : mange un pot de skyr à côté.');
repas('b2', ['pdj'], 'Tartines aux œufs brouillés', 8, ['rapide'],
  [['pain', 80, 1], ['oeuf', 110], ['jambon', 80], ['tomate', 120]], [],
  ['Fais griller le pain.', 'Bats les œufs et cuis-les 2 min à feu doux dans une poêle antiadhésive, en remuant.',
    'Sers sur les tartines avec le jambon et la tomate en tranches.']);
repas('b3', ['pdj'], 'Bol de skyr, flocons et fruits rouges', 3, ['rapide'],
  [['skyr', 300], ['avoine', 40, 1], ['fruitsrouges', 80], ['amandes', 12.5], ['miel', 7]], [],
  ['Verse le skyr dans un bol.', 'Ajoute les flocons, les fruits rouges (décongelés la veille ou 30 s au micro-ondes) et les amandes.',
    'Termine par le miel.']);
repas('b4', ['pdj'], 'Pancakes banane-avoine', 10, ['famille'],
  [['banane', 120], ['oeuf', 110], ['avoine', 40, 1], ['skyr', 150], ['miel', 7]], [],
  ['Écrase la banane, mélange avec les œufs et les flocons (mixés si tu veux une pâte lisse).',
    'Cuis 4 petits pancakes, 1 à 2 min par face, dans une poêle antiadhésive.', 'Sers avec le skyr et le miel.'],
  'La pâte se double facilement pour toute la famille.');
repas('b5', ['pdj'], 'Shake whey-banane et tartine', 2, ['rapide', 'à emporter'],
  [['lait', 300], ['whey', 30], ['banane', 120], ['pain', 40, 1]], [],
  ['Mixe le lait, la whey et la banane.', 'Mange la tartine grillée à côté.']);
repas('b6', ['pdj'], 'Omelette jambon-fromage', 8, ['rapide'],
  [['oeuf', 110], ['jambon', 80], ['emmental', 15], ['pain', 80, 1]], [],
  ['Bats les œufs et verse-les dans une poêle chaude.', 'Ajoute le jambon en lanières et le fromage, replie quand l’omelette est prise.',
    'Sers avec le pain grillé.']);
repas('b7', ['pdj'], 'Overnight oats chocolat-cacahuète', 3, ['à préparer la veille', 'à emporter'],
  [['avoine', 40, 1], ['lait', 200], ['whey', 30], ['bcac', 15]], ['cacao non sucré'],
  ['La veille, mélange dans un bocal les flocons, le lait, la whey et une cuillère à café de cacao non sucré.',
    'Laisse au frigo toute la nuit.', 'Le matin, ajoute le beurre de cacahuète. Ça se mange froid, même en route.']);

/* Déjeuners */
repas('l1', ['dej', 'din'], 'Bowl poulet, riz et brocoli', 15, ['se garde 2 jours', 'à emporter'],
  [['poulet', 150], ['riz', 90, 1], ['brocoli', 200], ['huile', 10]], ['sauce soja'],
  ['Lance le riz (10 min dans l’eau bouillante).', 'Coupe le poulet en dés et fais-le dorer 6 à 8 min dans l’huile.',
    'Cuis le brocoli 5 min à la vapeur ou au micro-ondes.', 'Assemble et arrose d’un trait de sauce soja.'],
  'Double les quantités : le bowl se garde 2 jours au frigo.');
repas('l2', ['dej'], 'Wraps poulet-crudités', 10, ['rapide', 'à emporter'],
  [['wrap', 120], ['poulet', 120], ['salade', 30], ['tomate', 120], ['skyr', 50], ['emmental', 20]], ['paprika'],
  ['Fais dorer le poulet en lanières 6 min, ou utilise un reste de poulet cuit.',
    'Tartine les tortillas de skyr assaisonné (sel, poivre, paprika).', 'Garnis de poulet, salade, tomate et fromage, puis roule.'],
  'Pour le bureau : prépare-les le matin, emballés serrés dans du papier.');
repas('l3', ['dej'], 'Salade poulet, feta et pois chiches', 10, ['rapide', 'à emporter'],
  [['poulet', 120], ['feta', 40], ['poischiches', 120], ['salade', 60], ['tomate', 120], ['concombre', 150], ['huile', 10], ['pain', 40, 1]], ['vinaigre', 'moutarde'],
  ['Fais dorer le poulet en dés 6 min, ou utilise un reste.', 'Rince les pois chiches, coupe la tomate et le concombre.',
    'Mélange le tout avec la salade et la feta émiettée.', 'Assaisonne : huile d’olive, vinaigre, moutarde. Sers avec le pain.']);
repas('l4', ['dej'], 'Sandwichs jambon-œuf et skyr', 5, ['rapide', 'à emporter'],
  [['pain', 120, 1], ['jambon', 80], ['oeuf', 110], ['tomate', 120], ['salade', 30], ['skyr', 150]], ['moutarde'],
  ['Cuis les œufs durs 9 min (ça se fait la veille).', 'Monte les sandwichs : pain, jambon, œuf en rondelles, tomate, salade, un peu de moutarde.',
    'Skyr en dessert.']);
repas('l5', ['dej', 'din'], 'Pâtes au poulet et pesto', 15, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['pesto', 15], ['courgette', 200], ['parmesan', 7], ['tomate', 120], ['huile', 5]], [],
  ['Cuis les pâtes.', 'Pendant ce temps, fais revenir le poulet en dés et la courgette en demi-rondelles 8 min dans l’huile.',
    'Mélange avec les pâtes égouttées, le pesto et la tomate en dés. Parmesan au-dessus.']);
repas('l6', ['dej', 'din'], 'Omelette aux champignons, pommes de terre et salade', 15, ['sans viande rouge'],
  [['oeuf', 165], ['jambon', 40], ['champignons', 125], ['pdt', 300, 1], ['salade', 60], ['huile', 5]], [],
  ['Cuis les pommes de terre en cubes 8 min au micro-ondes avec un fond d’eau (ou 15 min à l’eau).',
    'Fais revenir les champignons émincés, ajoute les œufs battus et le jambon en dés.', 'Sers avec les pommes de terre et la salade.']);
repas('l8', ['dej', 'din'], 'Burrito bowl bœuf et haricots rouges', 15, ['se garde 2 jours'],
  [['boeuf', 125], ['riz', 60, 1], ['haricotsr', 125], ['mais', 70], ['tomate', 120], ['skyr', 50], ['huile', 5]], ['paprika', 'cumin'],
  ['Lance le riz.', 'Fais revenir le bœuf dans l’huile avec paprika et cumin, ajoute les haricots rincés et le maïs 3 min.',
    'Sers sur le riz avec la tomate en dés et une cuillère de skyr.']);
repas('l9', ['dej', 'din'], 'Couscous express poulet et légumes', 12, ['rapide', 'famille'],
  [['semoule', 57, 1], ['poulet', 130], ['courgette', 200], ['carotte', 80], ['poischiches', 80], ['huile', 10]], ['ras el hanout ou cumin', 'bouillon'],
  ['Fais revenir le poulet en dés, la carotte et la courgette en petits cubes 8 min dans l’huile avec les épices.',
    'Ajoute les pois chiches et un demi-verre de bouillon, laisse 3 min.',
    'Verse la même hauteur d’eau bouillante sur la semoule, couvre 5 min, égrène.']);
repas('l10', ['dej'], 'Croque-madame, salade et skyr', 10, ['famille'],
  [['pain', 80, 1], ['jambon', 80], ['emmental', 30], ['oeuf', 55], ['salade', 60], ['tomate', 120], ['skyr', 150], ['pomme', 150]], [],
  ['Monte le croque : pain, jambon, fromage, pain. Fais-le dorer à la poêle ou à l’appareil à croques.',
    'Cuis l’œuf au plat et pose-le dessus.', 'Sers avec la salade et la tomate. Skyr et pomme en dessert.']);

/* Dîners */
repas('d1', ['din', 'dej'], 'Chili con carne et riz', 25, ['famille', 'se congèle'],
  [['boeuf', 125], ['haricotsr', 125], ['tomconc', 200], ['oignon', 50], ['poivron', 75], ['riz', 60, 1], ['huile', 10]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron émincés dans l’huile, ajoute le bœuf et les épices.',
    'Verse les tomates concassées et les haricots rincés, laisse mijoter 15 min.', 'Sers avec le riz.'],
  'Prévois une portion de plus : elle fait le déjeuner du lendemain.');
repas('d2', ['din', 'dej'], 'Poulet curry coco, riz et haricots verts', 20, ['famille'],
  [['poulet', 150], ['coco', 100], ['oignon', 50], ['haricotsv', 200], ['riz', 90, 1], ['huile', 5]], ['curry'],
  ['Lance le riz.', 'Fais revenir l’oignon puis le poulet en dés dans l’huile, ajoute une cuillère à soupe de curry.',
    'Verse le lait de coco et laisse 8 min à feu doux.', 'Cuis les haricots verts 6 min à l’eau ou à la vapeur.']);
repas('d3', ['din', 'dej'], 'Pâtes bolognaise maison', 20, ['famille', 'se congèle'],
  [['pates', 80, 1], ['boeuf', 125], ['coulis', 150], ['oignon', 50], ['carotte', 80], ['parmesan', 14], ['huile', 5], ['salade', 60]], ['herbes de Provence'],
  ['Fais revenir l’oignon et la carotte râpée dans l’huile, ajoute le bœuf.', 'Verse le coulis et les herbes, laisse mijoter 10 min.',
    'Cuis les pâtes, mélange avec la sauce, parmesan au-dessus. Salade à côté.']);
repas('d4', ['din'], 'Fajitas de poulet', 20, ['famille'],
  [['wrap', 120], ['poulet', 150], ['poivron', 150], ['oignon', 100], ['skyr', 50], ['emmental', 20], ['huile', 5], ['salade', 30]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron en lanières 5 min dans l’huile.', 'Ajoute le poulet en lanières et les épices, 7 min.',
    'Réchauffe les tortillas, garnis, ajoute skyr, fromage et salade.'],
  'Chacun garnit la sienne à table.');
repas('d5', ['din'], 'Burger maison et potatoes au four', 30, ['famille', 'plaisir'],
  [['painburger', 75], ['boeuf', 125], ['emmental', 20], ['tomate', 60], ['salade', 30], ['pdt', 225, 1], ['huile', 5], ['oignon', 30]], ['paprika'],
  ['Coupe les pommes de terre en quartiers, mélange avec l’huile et le paprika, enfourne 25 min à 210 °C.',
    'Cuis le steak 3 min par face et pose le fromage dessus en fin de cuisson.',
    'Monte le burger : pain grillé, salade, tomate, oignon, steak.']);
repas('d6', ['din'], 'Filet mignon à la moutarde, pommes de terre et haricots verts', 25, ['famille'],
  [['porc', 175], ['creme', 30], ['pdt', 300, 1], ['haricotsv', 200], ['huile', 5], ['oignon', 50]], ['moutarde'],
  ['Cuis les pommes de terre à l’eau 15 min et les haricots verts 6 min.',
    'Fais dorer le filet mignon en médaillons 3 min par face dans l’huile avec l’oignon.',
    'Ajoute la crème et une cuillère à soupe de moutarde, laisse 2 min.']);
repas('d7', ['din', 'dej'], 'Wok de dinde aux légumes et riz', 15, ['rapide'],
  [['dinde', 150], ['wok', 300], ['riz', 90, 1], ['huile', 10], ['amandes', 12.5]], ['sauce soja', 'ail'],
  ['Lance le riz.', 'Saisis la dinde en lanières 4 min dans l’huile bien chaude.',
    'Ajoute les légumes surgelés, 6 min à feu vif, puis la sauce soja. Parsème d’amandes ou de noix concassées.']);
repas('d8', ['din', 'dej'], 'Dahl de lentilles corail et riz', 25, ['sans viande', 'économique', 'se congèle'],
  [['lentilles', 90], ['coco', 100], ['tomconc', 200], ['oignon', 50], ['epinards', 100], ['riz', 45, 1], ['huile', 10], ['skyr', 150]], ['curry', 'ail'],
  ['Fais revenir l’oignon dans l’huile avec le curry.',
    'Ajoute les lentilles rincées, les tomates, le lait de coco et un verre d’eau. Laisse 15 min.',
    'Ajoute les épinards 3 min avant la fin. Sers avec le riz, skyr en dessert.']);
repas('d9', ['din', 'dej'], 'Gratin de pâtes poulet-brocoli', 25, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['brocoli', 200], ['creme', 45], ['emmental', 30]], [],
  ['Cuis les pâtes et ajoute le brocoli dans la casserole 4 min avant la fin.', 'Fais dorer le poulet en dés.',
    'Mélange le tout avec la crème dans un plat, fromage au-dessus, 10 min sous le gril.']);
repas('d10', ['din'], 'Pizzas tortilla jambon-champignons', 12, ['rapide', 'famille', 'plaisir'],
  [['wrap', 120], ['coulis', 80], ['mozza', 62.5], ['jambon', 120], ['champignons', 125], ['salade', 60], ['huile', 5]], ['origan'],
  ['Étale le coulis sur les tortillas, ajoute jambon, champignons émincés, mozzarella et origan.', 'Enfourne 8 min à 220 °C.',
    'Sers avec la salade assaisonnée.']);
repas('d11', ['din', 'dej'], 'Poulet rôti, pommes de terre et carottes au four', 40, ['famille', 'une seule plaque'],
  [['poulet', 160], ['pdt', 300, 1], ['carotte', 160], ['oignon', 100], ['huile', 10]], ['herbes de Provence', 'paprika'],
  ['Coupe pommes de terre, carottes et oignon en morceaux, mélange avec l’huile et les herbes sur une plaque.',
    'Pose le poulet assaisonné au milieu.', 'Enfourne 30 min à 200 °C, en retournant à mi-cuisson.'],
  '10 min de préparation, le four fait le reste. Avec un poulet entier pour la famille, garde le blanc pour toi.');
repas('d14', ['din', 'dej'], 'Boulettes de bœuf à la tomate, semoule et courgettes', 25, ['famille'],
  [['boeuf', 150], ['coulis', 150], ['semoule', 85, 1], ['courgette', 200], ['oignon', 50], ['huile', 5], ['parmesan', 7]], ['herbes de Provence'],
  ['Forme des boulettes avec le bœuf, l’oignon haché, du sel et du poivre.',
    'Fais-les dorer dans l’huile, ajoute le coulis et la courgette en dés, couvre 12 min.',
    'Prépare la semoule : même hauteur d’eau bouillante, 5 min à couvert.']);

/* Collations des jours de repos */
repas('s1', ['col'], 'Skyr, fruits rouges et amandes', 2, ['rapide'], [['skyr', 150], ['fruitsrouges', 80], ['amandes', 25]], [],
  ['Mélange le tout dans un bol.']);
repas('s2', ['col'], 'Shake whey au lait', 1, ['rapide', 'à emporter'], [['whey', 30], ['lait', 250]], [],
  ['Secoue la whey avec le lait bien froid.']);
repas('s3', ['col'], 'Pomme, beurre de cacahuète et skyr', 2, ['rapide'], [['pomme', 150], ['bcac', 15], ['skyr', 150]], [],
  ['Coupe la pomme en quartiers et trempe-les dans le beurre de cacahuète. Skyr à côté.']);
repas('s4', ['col'], 'Galettes de riz, blanc de dinde et amandes', 3, ['rapide', 'à emporter'], [['galette', 27], ['blancdinde', 90], ['tomate', 120], ['amandes', 12.5]], [],
  ['Pose une tranche de dinde et une rondelle de tomate sur chaque galette. Les amandes à côté.']);
repas('s5', ['col'], 'Œufs durs et clémentines', 2, ['à emporter'], [['oeuf', 110], ['clementine', 140]], [],
  ['Cuis les œufs 9 min (plusieurs à la fois, ils se gardent 4 jours au frigo).']);
repas('s6', ['col'], 'Skyr et chocolat noir', 1, ['rapide', 'plaisir'], [['skyr', 150], ['choco', 20], ['clementine', 70]], [],
  ['Deux carrés de chocolat noir avec le skyr, une clémentine pour finir.']);

/* Collations des jours de séance : une partie avant (glucides), le reste après (protéines) */
repas('x1', ['cols'], 'Banane avant, shake whey-avoine après', 3, ['autour de la séance'],
  [['banane', 120], ['whey', 30], ['lait', 300], ['avoine', 30, 1]], [],
  ['Banane 30 à 45 min avant la séance.', 'Après : mixe la whey, le lait et les flocons.']);
repas('x2', ['cols'], 'Tartines miel-cacahuète avant, whey après', 3, ['autour de la séance'],
  [['pain', 80, 1], ['bcac', 15], ['miel', 7], ['whey', 30]], [],
  ['Tartines 45 min avant la séance.', 'Après : whey dans un grand verre d’eau.']);
repas('x3', ['cols'], 'Bol de skyr, banane et flocons', 2, ['autour de la séance'],
  [['skyr', 300], ['banane', 120], ['avoine', 30, 1], ['miel', 7]], [],
  ['Une moitié 45 min avant la séance, l’autre dans l’heure qui suit. Ou tout après si tu t’entraînes à jeun.']);

const MEAL = {};
for (const m of MEALS) MEAL[m.id] = m;

/* Semaine type : les déjeuners du mardi, du jeudi et du vendredi sont les restes du dîner de la veille. */
const SEMAINE = {
  lun: { pdj: 'b1', dej: 'l1', col: 's1', cols: 'x1', din: 'd1' },
  mar: { pdj: 'b2', dej: 'd1', col: 's3', cols: 'x2', din: 'd7' },
  mer: { pdj: 'b3', dej: 'l4', col: 's4', cols: 'x3', din: 'd3' },
  jeu: { pdj: 'b5', dej: 'd3', col: 's5', cols: 'x1', din: 'd2' },
  ven: { pdj: 'b7', dej: 'd2', col: 's2', cols: 'x2', din: 'd4' },
  sam: { pdj: 'b4', dej: 'l10', col: 's6', cols: 'x1', din: 'd5' },
  dim: { pdj: 'b6', dej: 'd11', col: 's1', cols: 'x3', din: 'd8' },
};

/* =====================================================================
   3. Quantités ménagères
   ===================================================================== */
const FRACS = (() => { const s = new Set(); for (let k = 1; k <= 24; k++) { s.add(+(k / 4).toFixed(2)); s.add(+(k / 3).toFixed(2)); } return [...s].sort((a, b) => a - b); })();
const GLYPH = { 25: '¼', 33: '⅓', 50: '½', 67: '⅔', 75: '¾' };

/* Fraction lisible la plus proche de n (¼, ⅓, ½, ⅔, ¾ et entiers), ou null si rien n'est assez proche. */
function fracText(n, tol) {
  let best = null, bd = 9;
  for (const f of FRACS) { const d = Math.abs(f - n); if (d < bd) { bd = d; best = f; } }
  if (best == null || bd > (tol == null ? 0.09 : tol)) return null;
  const w = Math.floor(best + 0.001), rest = Math.round((best - w) * 100);
  const g = GLYPH[rest] || '';
  return { v: best, t: (w ? String(w) : '') + (w && g ? ' ' : '') + g || '0' };
}
function grText(q) { const g = q >= 30 ? r5(q) : Math.round(q); return g >= 1000 ? nf(g / 1000, 1) + ' kg' : nf(g) + ' g'; }
function clText(q) { return q >= 1000 ? nf(q / 1000, 1) + ' L' : nf(Math.round(q / 10)) + ' cl'; }

/* « ½ verre (90 g) », « 2 tranches », « 1 c. à soupe », « 130 g » */
function qtyText(id, q) {
  const f = F[id];
  const poids = f.liq ? clText(q) : grText(q);
  const fr = fracText(q / f.ug);
  if (!fr) return poids;
  const unite = f.u1 ? ' ' + (fr.v >= 2 ? f.uN : f.u1) : '';
  return fr.t + unite + (f.sg || f.liq ? ' (' + poids + ')' : '');
}

/* Crans possibles pour un aliment qui s'ajuste (en grammes). */
function crans(id) {
  const f = F[id];
  if (f.m === 'f') return FRACS.map(x => x * f.ug);
  const pas = f.half ? 0.5 : 1;
  return Array.from({ length: 24 }, (_, i) => (i + 1) * pas * f.ug);
}
function cranProche(id, q, lo, hi) {
  let best = null, bd = 1e9;
  for (const c of crans(id)) { if (c < lo - 0.5 || c > hi + 0.5) continue; const d = Math.abs(c - q); if (d < bd) { bd = d; best = c; } }
  return best == null ? q : best;
}

function macros(ings) {
  const t = { k: 0, p: 0, g: 0, l: 0 };
  for (const i of ings) {
    if (i.v) { const x = i.x || 1; t.k += i.v.k * x; t.p += i.v.p * x; t.g += i.v.g * x; t.l += i.v.l * x; continue; }      // aliment à soi : valeurs par portion, x portions
    const f = F[i.f || i[0]], q = (i.q != null ? i.q : i[1]) / 100; t.k += f.k * q; t.p += f.p * q; t.g += f.g * q; t.l += f.l * q;
  }
  return t;
}
function macrosRepas(id) { return macros(MEAL[id].ing); }

/* =====================================================================
   4. Menus du jour, ajustés à la cible
   ===================================================================== */
function idsDuJour(plan, jour, type) {
  const d = Object.assign({}, SEMAINE[jour], plan && plan.sem && plan.sem[jour]);
  return { pdj: d.pdj, dej: d.dej, col: type && type !== 'repos' ? d.cols : d.col, din: d.din };
}

/* Ingrédients retirés d'un repas.
   plan.sans[repas] = [aliments] : ta version habituelle du plat, chaque fois qu'il revient.
   sansJour[créneau] = { id: repas, f: [aliments] } : pour un jour précis ; elle prime, même vide (« aujourd'hui, la recette complète »),
   tant que le repas prévu à ce créneau n'a pas changé. Un plat garde toujours au moins un ingrédient. */
/* Ingrédients ajoutés à un repas, au plus huit. Un ajout : [aliment, grammes] pour un aliment de la table, ou, pour un aliment à soi,
   une copie de sa fiche { n, k, p, g, l, u, x } (valeurs par portion, x portions) : elle ne dépend plus de « Mes aliments ».
   plan.plus[repas] : ajouts habituels ; sansJour[créneau].plus : ceux d'un jour précis. */
const MAX_PLUS = 8;
function plusPropre(a) {
  const out = [], nb = (v, lo, hi) => (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi ? v : null);
  for (const e of Array.isArray(a) ? a : []) {
    if (out.length >= MAX_PLUS) break;
    if (Array.isArray(e)) { if (typeof e[0] === 'string' && F[e[0]] && nb(e[1], 0.5, 3000) != null) out.push([e[0], e[1]]); }
    else if (e && typeof e === 'object' && typeof e.n === 'string' && e.n.trim() && nb(e.k, 0, 5000) != null)
      out.push({ n: e.n.trim().slice(0, 80), k: e.k, p: nb(e.p, 0, 500) || 0, g: nb(e.g, 0, 1000) || 0, l: nb(e.l, 0, 500) || 0, u: typeof e.u === 'string' ? e.u.slice(0, 30) : '', x: nb(e.x, 0.1, 10) || 1 });
  }
  return out;
}
function sansDe(plan, m, s, sansJour) {
  const j = sansJour && sansJour[s], tous = m.ing.map(x => x[0]);
  const propre = a => (Array.isArray(a) ? tous.filter(f => a.includes(f)) : []);
  const hab = propre(plan && plan.sans && plan.sans[m.id]), parJour = !!(j && j.id === m.id && Array.isArray(j.f));
  let f = parJour ? propre(j.f) : hab;
  if (f.length >= tous.length) f = [];
  const habPlus = plusPropre(plan && plan.plus && plan.plus[m.id]);
  return { f, hab: hab.length >= tous.length ? [] : hab, jour: parJour, plus: parJour ? plusPropre(j.plus) : habPlus, habPlus };
}
/* Valeurs d'un repas noté au journal, d'après ses ingrédients : [aliment, grammes] pour ceux de la recette (moins ceux qui ont été
   retirés), [aliment, grammes, 1] pour un ajout, ou la fiche d'un aliment à soi. */
function macrosItem(ing, sans) {
  const s = sans || [];
  return macros((ing || []).map(i => (Array.isArray(i) ? (F[i[0]] && (i[2] || !s.includes(i[0])) ? i : null) : i && typeof i === 'object' && typeof i.k === 'number' ? { v: i, x: i.x } : null)).filter(Boolean));
}
/* Nom et quantité d'un ingrédient, qu'il vienne de la table ou d'une fiche à soi. */
function nomIng(i) { const v = i.v || (!Array.isArray(i) && !i.f ? i : null); return v ? v.n : F[i.f || i[0]].n; }
function qteIng(i, mult) {
  const v = i.v || (!Array.isArray(i) && !i.f ? i : null), m = mult || 1;
  if (!v) return qtyText(i.f || i[0], (i.q != null ? i.q : i[1]) * m);
  const x = (i.x || v.x || 1) * m, fr = fracText(x, 0.02), n = fr ? fr.t : nf(x, 1);
  return v.u ? (x === 1 ? v.u : n + ' × ' + v.u) : n + (x >= 2 ? ' portions' : ' portion');
}
/* « gouda et mayonnaise » : pour dire ce qui a été ajouté. */
function nomsPlus(liste) {
  const a = (liste || []).filter(i => (Array.isArray(i) ? i[2] && F[i[0]] : i && (i.plus || (!i.f && i.n)))).map(i => { const n = nomIng(i); return i.v || (!Array.isArray(i) && !i.f) ? n : n.charAt(0).toLowerCase() + n.slice(1); });
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}
/* « sans jambon et tomates, avec gouda » */
function versionTexte(sans, plus) { const s = nomsSans(sans), p = nomsPlus(plus); return (s ? 'sans ' + s : '') + (s && p ? ', ' : '') + (p ? 'avec ' + p : ''); }
/* « jambon blanc dégraissé et tomates » : pour dire ce qui a été retiré. */
function nomsSans(sans) {
  const a = (sans || []).filter(f => F[f]).map(f => F[f].n.charAt(0).toLowerCase() + F[f].n.slice(1));
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}

/* Construit les 4 repas d'un jour. Les féculents marqués s'ajustent par crans ménagers
   (¼ de verre, une tranche, une demi-pomme de terre) pour approcher la cible en kcal.
   Ils sont calculés sur la recette complète : retirer un ingrédient ne fait donc pas grossir une autre portion,
   l'énergie du repas baisse, simplement. */
function buildDay(plan, jour, type, cible, sansJour) {
  const ids = idsDuJour(plan, jour, type), slots = {}, leviers = [];
  let fixe = 0;
  for (const s of SLOTS) {
    const m = MEAL[ids[s]]; if (!m) continue;
    const ing = m.ing.map(x => ({ f: x[0], q: x[1], base: x[1], lv: !!x[2] }));
    slots[s] = { id: m.id, meal: m, ing };
    for (const i of ing) { if (i.lv) leviers.push(i); else fixe += F[i.f].k * i.q / 100; }
  }
  const kcalLev = () => leviers.reduce((a, i) => a + F[i.f].k * i.q / 100, 0);
  if (cible && leviers.length) {
    const base = kcalLev();
    const ech = clamp((cible - fixe) / base, 0.5, 1.8);
    for (const i of leviers) i.q = cranProche(i.f, i.base * ech, i.base * 0.5, i.base * 1.8);
    for (let n = 0; n < 10; n++) {                       // affinage : un cran à la fois tant que l'écart diminue
      const ecart = cible - fixe - kcalLev();
      if (Math.abs(ecart) < 25) break;
      let mieux = null;
      for (const i of leviers) {
        const cs = crans(i.f); let idx = 0, bd = 1e9;
        cs.forEach((c, j) => { const d = Math.abs(c - i.q); if (d < bd) { bd = d; idx = j; } });
        const j = idx + (ecart > 0 ? 1 : -1); if (j < 0 || j >= cs.length) continue;
        const q2 = cs[j]; if (q2 < i.base * 0.5 - 0.5 || q2 > i.base * 1.8 + 0.5) continue;
        const reste = Math.abs(ecart - F[i.f].k * (q2 - i.q) / 100);
        if (reste < Math.abs(ecart) - 5 && (!mieux || reste < mieux.reste)) mieux = { i, q2, reste };
      }
      if (!mieux) break;
      mieux.i.q = mieux.q2;
    }
  }
  const tot = { k: 0, p: 0, g: 0, l: 0 };
  for (const s of SLOTS) {
    const sl = slots[s]; if (!sl) continue;
    const r = sansDe(plan, sl.meal, s, sansJour);
    sl.tous = sl.ing; for (const i of sl.tous) i.off = r.f.includes(i.f);                 // tous : la recette entière, dans l'ordre, puis les ajouts ; ing : ce qui se mange
    for (const e of r.plus) sl.tous.push(Array.isArray(e) ? { f: e[0], q: e[1], base: e[1], lv: false, plus: true } : { f: null, v: e, x: e.x, q: 0, base: 0, lv: false, plus: true });
    sl.ing = sl.tous.filter(i => !i.off); sl.sans = r.f; sl.hab = r.hab; sl.plus = r.plus; sl.habPlus = r.habPlus; sl.sansJour = r.jour;
    const t = macros(sl.ing); sl.tot = t; for (const x in tot) tot[x] += t[x];
  }
  return { jour, type: type || 'repos', slots, tot, cible };
}

/* Repas équivalents pour un créneau, du plus proche au plus éloigné (énergie et protéines). */
function alternatives(creneau, idActuel) {
  const ref = idActuel && MEAL[idActuel] ? macrosRepas(idActuel) : null;
  return MEALS.filter(m => m.s.includes(creneau)).map(m => { const t = macrosRepas(m.id); return { m, t, ecart: ref ? Math.abs(t.k - ref.k) + 6 * Math.abs(t.p - ref.p) : 0 }; })
    .sort((a, b) => a.ecart - b.ecart);
}

/* Tire une nouvelle semaine : pas deux fois le même plat, des restes au déjeuner un jour sur deux environ. */
function nouvelleSemaine(rnd) {
  rnd = rnd || Math.random;
  const pick = (pool, deja) => { const libres = pool.filter(m => !deja.has(m.id)); const src = libres.length ? libres : pool; return src[Math.floor(rnd() * src.length)]; };
  const par = c => MEALS.filter(m => m.s[0] === c || (c === 'dej' && m.s[0] === 'dej'));
  const pdj = par('pdj'), dej = par('dej'), col = par('col'), cols = par('cols'), din = MEALS.filter(m => m.s[0] === 'din');
  const sem = {}, vu = { pdj: new Set(), dej: new Set(), col: new Set(), cols: new Set(), din: new Set() };
  let hier = null;
  JOURS.forEach((j, n) => {
    const d = {};
    let m = pick(pdj, vu.pdj); vu.pdj.add(m.id); if (vu.pdj.size >= pdj.length) vu.pdj.clear(); d.pdj = m.id;
    if (hier && MEAL[hier].s.includes('dej') && n % 2 === 1) d.dej = hier;
    else { m = pick(dej, vu.dej); vu.dej.add(m.id); d.dej = m.id; }
    m = pick(col, vu.col); vu.col.add(m.id); if (vu.col.size >= col.length) vu.col.clear(); d.col = m.id;
    m = pick(cols, vu.cols); vu.cols.add(m.id); if (vu.cols.size >= cols.length) vu.cols.clear(); d.cols = m.id;
    m = pick(din, vu.din); vu.din.add(m.id); d.din = m.id; hier = m.id;
    sem[j] = d;
  });
  return sem;
}

/* =====================================================================
   5. Liste de courses
   ===================================================================== */
function achatText(id, q) {
  const f = F[id], arr = v => (f.b && v < 100 ? Math.ceil(v / 5) * 5 : Math.ceil(v / 50) * 50);            // un ajout pèse souvent peu : arrondi à 5 g sous 100 g
  if (f.pl) { const n = Math.max(1, Math.ceil(q / f.ug)); return n + ' ' + (n >= 2 ? f.uN : f.u1); }
  if (f.pk) { const n = Math.max(1, Math.ceil(q / f.pk[0] - 0.05)); return n + ' ' + (n >= 2 ? f.pk[2] : f.pk[1]); }
  if (f.liq) return clText(arr(q));
  if (f.m === 'n') {
    const n = Math.max(1, Math.ceil(q / f.ug - 0.05));
    return n + (f.u1 ? ' ' + (n >= 2 ? f.uN : f.u1) : '') + (f.sg ? ' (environ ' + grText(arr(q)) + ')' : '');
  }
  return 'environ ' + grText(arr(q));
}

function courses(plan, profile, T) {
  const sommes = {}, placard = new Set();
  const fam = Math.max(1, (profile && profile.famille) || 1);
  for (const j of JOURS) {
    const type = (profile && profile.jours && profile.jours[j]) || 'repos';
    const jour = buildDay(plan, j, type, T ? (type === 'repos' ? T.repos : T.sport) : null);
    for (const s of SLOTS) {
      const sl = jour.slots[s]; if (!sl) continue;
      const mult = s === 'din' ? fam : 1;
      for (const i of sl.ing) if (i.f) sommes[i.f] = (sommes[i.f] || 0) + i.q * mult;          // un aliment à soi, ajouté à un plat, n'a ni poids ni rayon : il reste hors de la liste
      for (const x of sl.meal.st) placard.add(x);
    }
  }
  const rayons = RAYONS.map(r => ({ id: r[0], nom: r[1], items: [] }));
  const par = {}; rayons.forEach(r => { par[r.id] = r; });
  for (const id of Object.keys(sommes)) { const f = F[id]; (par[f.pl ? 'pl' : f.r] || par.ep).items.push({ id, n: f.n, q: achatText(id, sommes[id]), g: sommes[id] }); }
  for (const x of [...placard].sort()) par.pl.items.push({ id: 'st:' + x, n: x.charAt(0).toUpperCase() + x.slice(1), q: '' });
  rayons.forEach(r => r.items.sort((a, b) => a.n.localeCompare(b.n, 'fr')));
  return rayons.filter(r => r.items.length);
}

/* =====================================================================
   6. Corps : mesures, bilans, cibles
   ===================================================================== */
function mesures(body) { return Object.keys((body && body.m) || {}).sort().map(d => Object.assign({ d }, body.m[d])); }
function bilans(body) { return Object.keys((body && body.b) || {}).sort().map(d => Object.assign({ d }, body.b[d])); }
function serie(body, champ) { return mesures(body).filter(x => x[champ] != null).map(x => ({ d: x.d, v: x[champ] })); }
function latestWeight(body) { const a = serie(body, 'p'); return a.length ? a[a.length - 1] : null; }
function latestBilan(body) { const a = bilans(body); return a.length ? a[a.length - 1] : null; }

const RYTHMES = { maintien: [0, 'Maintien'], doux: [0.10, 'Doux'], progressif: [0.17, 'Progressif'], soutenu: [0.22, 'Soutenu'], date: [null, 'Selon ma date d’objectif'] };
const ACTIVITES = { assis: [1.25, 'Surtout assis'], debout: [1.4, 'Souvent debout ou en déplacement'], physique: [1.55, 'Travail physique'] };
const MARGES = { poids: 0.5, mg: 1.0, tg: 1.0, mm: 1.0, tronc: 1.0, bras: 0.3, jambes: 0.6, visc: 1, taille: 1.0 };

/* Plan daté : une ligne droite du point de départ (date, poids) jusqu'à l'objectif (date, poids).
   Le point de départ est fixé quand l'objectif est enregistré, pour que les cibles ne bougent pas chaque jour. */
function planObjectif(profile, body) {
  const o = (profile && profile.obj) || {};
  if (!o.poids || !/^\d{4}-\d{2}-\d{2}$/.test(o.date || '')) return null;
  const a = serie(body, 'p');
  const de = o.de && o.de.d && o.de.v ? o.de : ((profile.depart && a.find(x => x.d >= profile.depart)) || a[0]);
  if (!de) return null;
  const jours = dayNum(o.date) - dayNum(de.d);
  if (jours < 7) return null;
  const kg = de.v - o.poids;
  return { de: { d: de.d, v: de.v }, fin: o.date, cible: o.poids, jours, kg, parSemaine: kg / (jours / 7) };
}
/* Poids prévu par le plan un jour donné. */
function poidsPlan(plan, iso) { return plan.de.v - plan.kg * clamp((dayNum(iso) - dayNum(plan.de.d)) / plan.jours, 0, 1); }
/* Rythme le plus rapide que l'application accepte : 25 % de déficit et 1 % du poids par semaine, en kcal par jour. */
function deficitMax(tdee, poids) { return Math.min(tdee * 0.25, 0.01 * poids * 7700 / 7); }

/* Cibles du moment. Garde-fous : jamais sous le métabolisme de base (formule de Mifflin-St Jeor),
   jamais plus de 25 % de déficit, pas de déficit si l'IMC est déjà bas. */
function computeTargets(profile, body, today) {
  const p = profile || {};
  const lw = latestWeight(body), lb = latestBilan(body);
  const poids = lw ? lw.v : (lb ? lb.poids : null);
  if (!poids || !p.taille) return null;
  const age = clamp(dateOf(today).getFullYear() - (p.naissance || 1990), 14, 100);
  const bmrM = 10 * poids + 6.25 * p.taille - 5 * age + (p.sexe === 'f' ? -161 : 5);
  const lbm = lb && lb.mg != null && lb.poids ? lb.poids - lb.mg : null;
  let bmr = bmrM, src = 'formule de Mifflin-St Jeor';
  if (lb && lb.bmr) { bmr = (bmrM + lb.bmr) / 2; src = 'moyenne entre la formule de Mifflin-St Jeor et la mesure Tanita'; }
  else if (lbm) { bmr = (bmrM + 370 + 21.6 * lbm) / 2; src = 'moyenne des formules de Mifflin-St Jeor et de Katch-McArdle'; }
  const seances = Object.values(p.jours || {}).filter(t => t && t !== 'repos').length;
  const fact = Math.min(1.9, (ACTIVITES[p.activite] || ACTIVITES.assis)[0] + 0.0625 * seances);
  const tdee = bmr * fact;
  const imc = poids / Math.pow(p.taille / 100, 2);
  const enPause = !!(p.pause && today <= p.pause);
  const bas = imc < 20;
  const rythme = RYTHMES[p.rythme] ? p.rythme : 'progressif';
  let def = RYTHMES[rythme][0], plan = null;
  if (rythme === 'date') {
    plan = planObjectif(p, body);
    if (!plan) def = RYTHMES.progressif[0];                               // pas de date valable : rythme progressif
    else if (plan.kg <= 0 || poids <= plan.cible + 0.2) { def = 0; plan.atteint = true; }
    else if (today >= plan.fin) { def = RYTHMES.progressif[0]; plan.passe = true; }
    else {
      const besoin = plan.parSemaine * 7700 / 7, max = deficitMax(tdee, poids);
      def = Math.min(besoin, max) / tdee;
      if (besoin > max + 1) plan.limite = 'rythme';
    }
  }
  if (bas || enPause) def = 0;
  const plancher = r10(Math.max(bmrM, tdee * 0.75));
  const adj = clamp(p.adj || 0, -300, 400);
  let moyenne = r10(tdee * (1 - def)) + (def > 0 ? adj : Math.max(0, adj));
  if (def > 0 && moyenne < plancher) { moyenne = plancher; if (plan && !plan.limite) plan.limite = 'plancher'; }
  const bonus = 200;
  const repos = Math.max(r10(moyenne - seances * bonus / 7), r10(bmrM));
  const sport = repos + bonus;
  const prot = clamp(r5(lbm ? 2.3 * lbm : 1.8 * poids), r5(1.4 * poids), r5(2.2 * poids));
  const lip = Math.max(50, r5(0.75 * poids));
  const gl = k => Math.max(0, Math.round((k - prot * 4 - lip * 9) / 4));
  const deficit = Math.round(tdee - moyenne);
  if (plan && plan.limite && deficit > 0) plan.arrivee = addDays(plan.de.d, Math.ceil(plan.kg / (deficit * 7 / 7700) * 7));   // date réaliste au rythme plafonné
  return {
    poids, age, imc, lbm, bmrM: Math.round(bmrM), bmrT: (lb && lb.bmr) || null, bmr: Math.round(bmr), src, fact, seances,
    tdee: r10(tdee), rythme, def, plancher, adj, moyenne, repos, sport, prot, lip, glRepos: gl(repos), glSport: gl(sport),
    deficit, parSemaine: deficit * 7 / 7700, enPause, bas, auPlancher: def > 0 && moyenne <= plancher, eau: eauDe(p).min, eauMax: eauDe(p).max, plan,
  };
}
/* Eau du jour. Avec une fourchette, « eau » est le minimum à atteindre et « eauMax » le plafond, les mêmes tous les jours.
   Avec une cible unique, un demi-litre s'ajoute les jours de séance. */
function cibleJour(T, type) {
  const sp = !!type && type !== 'repos';
  return { k: sp ? T.sport : T.repos, p: T.prot, l: T.lip, g: sp ? T.glSport : T.glRepos, eau: T.eauMax ? T.eau : T.eau + (sp ? 500 : 0), eauMax: T.eauMax || null, sport: sp };
}
/* L'objectif d'eau du profil : { min, max } en millilitres, par verres de 25 cl. max nul : cible unique.
   profile.eau : le minimum ; profile.eauMax : le plafond, 0 pour une cible unique. Réglage d'origine : de 1,5 à 2 L.
   Un profil créé avant la fourchette et resté sur l'ancien réglage d'origine (2,5 L) suit le nouveau. */
const EAU_DEF = { min: 1500, max: 2000 };
function eauDe(p) {
  p = p || {};
  const v = x => (typeof x === 'number' && isFinite(x) && x >= 1000 && x <= 6000 ? Math.round(x / 250) * 250 : null), min = v(p.eau);
  if (!('eauMax' in p)) return min == null || min === 2500 ? { min: EAU_DEF.min, max: EAU_DEF.max } : { min, max: null };
  const m = min == null ? EAU_DEF.min : min, max = v(p.eauMax);
  return { min: m, max: max != null && max > m ? max : null };
}

/* Tendance du poids : droite de régression sur les `fen` derniers jours.
   Il faut au moins 4 pesées étalées sur 10 jours pour conclure. */
function tendance(points, today, fen) {
  fen = fen || 21;
  const t0 = dayNum(today) - fen;
  const pts = points.filter(s => dayNum(s.d) > t0).map(s => ({ x: dayNum(s.d), y: s.v }));
  if (pts.length < 4 || pts[pts.length - 1].x - pts[0].x < 10) return null;
  const n = pts.length, mx = pts.reduce((a, q) => a + q.x, 0) / n, my = pts.reduce((a, q) => a + q.y, 0) / n;
  let num = 0, den = 0;
  for (const q of pts) { num += (q.x - mx) * (q.y - my); den += (q.x - mx) * (q.x - mx); }
  const pente = den ? num / den : 0, dernier = pts[n - 1].y;
  return { semaine: pente * 7, pct: -pente * 7 / dernier * 100, n, jours: pts[n - 1].x - pts[0].x, dernier };
}

/* Moyenne glissante sur 7 jours, pour lisser les variations d'eau. */
function lissage(points) {
  return points.map((s, i) => {
    const x = dayNum(s.d); let a = 0, c = 0;
    for (let j = i; j >= 0 && x - dayNum(points[j].d) < 7; j--) { a += points[j].v; c++; }
    return { d: s.d, v: a / c };
  });
}

/* Lecture d'un écart entre deux bilans, en tenant compte de la marge d'erreur de la mesure. */
function lecture(delta, marge) { return Math.abs(delta) <= marge + 1e-9 ? 'marge' : delta < 0 ? 'baisse' : 'hausse'; }
/* Deux bilans trop rapprochés pour juger le muscle. Au-delà de la marge d'erreur, le corps ne gagne ni ne perd guère plus de 0,3 kg de muscle par semaine :
   un écart plus rapide vient de la mesure (eau du corps, repas, séance, heure). La balance déduit le muscle de l'eau qu'elle lit, et la graisse du reste :
   quand cet écart-là est trop rapide, la répartition entre graisse et muscle n'est pas fiable entre ces deux bilans. Seul le poids l'est. */
const VITESSE_MUSCLE = 0.3;
function fiabiliteBilans(a, b, marges) {
  const M = Object.assign({}, MARGES, marges || {}), jours = a && b && a.d && b.d ? Math.max(0, dayNum(b.d) - dayNum(a.d)) : null;
  const maigre = x => (x.mm != null ? x.mm : x.poids != null && x.mg != null ? x.poids - x.mg : null), ma = a ? maigre(a) : null, mb = b ? maigre(b) : null;
  if (jours == null || ma == null || mb == null) return { jours, rapide: false, d: null, max: null, eau: null };
  const d = +(mb - ma).toFixed(2), max = +(M.mm + VITESSE_MUSCLE * jours / 7).toFixed(2);
  const eau = x => (x.poids != null && x.eau != null ? x.poids * x.eau / 100 : null), ea = eau(a), eb = eau(b);
  return { jours, rapide: Math.abs(d) > max + 1e-9, d, max, eau: ea != null && eb != null ? +(eb - ea).toFixed(1) : null };
}
function segSomme(v) { return Array.isArray(v) ? v.reduce((a, x) => a + (x || 0), 0) : v; }
function comparer(a, b, marges) {
  const M = Object.assign({}, MARGES, marges || {}), rapide = fiabiliteBilans(a, b, marges).rapide, compo = ['mg', 'tg', 'mm', 'tronc', 'bras', 'jambes'];
  const lignes = [
    ['poids', 'Poids', 'kg', 1, a.poids, b.poids, null],
    ['mg', 'Masse grasse', 'kg', 1, a.mg, b.mg, 'bas'],
    ['tg', 'Taux de masse grasse', '%', 1, a.tg, b.tg, 'bas'],
    ['mm', 'Masse musculaire', 'kg', 1, a.mm, b.mm, 'haut'],
    ['tronc', 'Muscle du tronc', 'kg', 1, a.seg && a.seg.mt, b.seg && b.seg.mt, 'haut'],
    ['bras', 'Muscle des bras', 'kg', 1, a.seg && segSomme(a.seg.mb), b.seg && segSomme(b.seg.mb), 'haut'],
    ['jambes', 'Muscle des jambes', 'kg', 1, a.seg && segSomme(a.seg.mj), b.seg && segSomme(b.seg.mj), 'haut'],
    ['visc', 'Graisse viscérale', '', 1, a.visc, b.visc, 'bas'],
  ];
  return lignes.filter(l => l[4] != null && l[5] != null).map(l => {
    const d = +(l[5] - l[4]).toFixed(2), l0 = lecture(d, M[l[0]]), lec = rapide && l0 !== 'marge' && compo.includes(l[0]) ? 'eau' : l0;      // « eau » : écart trop rapide pour être réel
    const bon = lec === 'marge' || lec === 'eau' || !l[6] ? null : (lec === 'baisse') === (l[6] === 'bas');
    return { id: l[0], nom: l[1], unite: l[2], dec: l[3], a: l[4], b: l[5], d, marge: M[l[0]], lec, bon };
  });
}

/* Date imprimée sur une feuille : « 2/01/2027 » se lit jour/mois ou mois/jour selon la balance. On garde les lectures qui existent et ne tombent pas
   dans le futur ; s'il en reste deux, la date du fichier tranche, sinon l'ordre habituel de la feuille (moisDabord), et la date est à faire vérifier. */
function dateFeuille(imprime, o) {
  o = o || {}; const t = String(imprime || ''), today = o.today || null;
  const iso = (y, m, d) => { if (y < 100) y += 2000; if (!(y >= 2000 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null; const x = new Date(Date.UTC(y, m - 1, d)); return x.getUTCMonth() === m - 1 ? y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0') : null; };
  const ok = d => !!d && (!today || d <= today);
  let m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
  if (m) { const d = iso(+m[1], +m[2], +m[3]); return { date: ok(d) ? d : null, doute: false }; }
  m = /(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4}|\d{2})(?!\d)/.exec(t);
  if (!m) return { date: null, doute: false };
  const jm = iso(+m[3], +m[2], +m[1]), mj = iso(+m[3], +m[1], +m[2]), c = [jm, mj].filter((d, i, a) => ok(d) && a.indexOf(d) === i);
  if (c.length < 2) return { date: c[0] || null, doute: false };
  if (o.modif && c.includes(o.modif)) return { date: o.modif, doute: false };
  return { date: o.moisDabord ? mj : jm, doute: true };
}
/* Feuille Tanita « Body Composition Analyzer » en PDF : les valeurs sont écrites dans le fichier, chacune à une place fixe (les libellés, eux, sont dessinés).
   morceaux : [{ s, x, y, w }], positions en fraction de la page, origine en haut à gauche (x : bord gauche du texte, y : sa ligne de base, w : sa largeur).
   Rend { v, date } quand la feuille est reconnue et que ses chiffres se recoupent (poids × taux = masse grasse, eau en kg et en %, IMC, kJ et kcal) ;
   sinon null, et la lecture par image prend le relais. Aucune valeur n'est estimée : une case vide reste vide. */
function lireTanitaTexte(morceaux) {
  const its = (morceaux || []).map(m => ({ s: String((m && m.s) || '').trim(), x: +m.x, y: +m.y, w: +m.w || 0 })).filter(m => m.s && isFinite(m.x) && isFinite(m.y));
  if (!its.some(m => /body\s+composition\s+analy[sz]er/i.test(m.s))) return null;
  const nb = s => (/^\d+(?:[.,]\d+)?$/.test(s) ? parseFloat(s.replace(',', '.')) : null);
  // la valeur dont le bord droit (« d ») ou le centre tombe entre x0 et x1, à la hauteur y (± t) ; la plus proche de y s'il y en a plusieurs
  const lis = (x0, x1, y, t, bord) => {
    let best = null;
    for (const m of its) { const v = nb(m.s); if (v == null) continue; const px = bord === 'd' ? m.x + m.w : m.x + m.w / 2, e = Math.abs(m.y - y); if (px < x0 || px > x1 || e > t) continue; if (!best || e < best.e) best = { v, e }; }
    return best ? best.v : null;
  };
  const col = y => lis(0.19, 0.27, y, 0.011, 'd'), seg = (x, y) => lis(x - 0.055, x + 0.055, y, 0.012);
  const v = { poids: col(0.261), tg: col(0.286), mg: col(0.311), mm: col(0.336), os: col(0.361), imc: col(0.386), agem: col(0.411), eau: lis(0.15, 0.24, 0.479, 0.008), visc: lis(0.62, 0.71, 0.515, 0.01) };
  const taille = lis(0.6, 0.66, 0.161, 0.01, 'd'), eauKg = lis(0.15, 0.24, 0.461, 0.008); let kj = lis(0.62, 0.71, 0.464, 0.006), bmr = lis(0.62, 0.71, 0.478, 0.006);
  if (bmr != null && bmr < 20) bmr *= 1000;          // « 1.850 kcal » : le point sépare les milliers
  if (kj != null && kj < 100) kj *= 1000;
  v.bmr = bmr != null ? Math.round(bmr) : null;
  const sg = { mt: seg(0.275, 0.61), mb: [seg(0.137, 0.656), seg(0.421, 0.656)], mj: [seg(0.129, 0.756), seg(0.413, 0.756)], gt: seg(0.741, 0.61), gb: [seg(0.6, 0.656), seg(0.882, 0.656)], gj: [seg(0.6, 0.756), seg(0.882, 0.756)] };
  v.seg = {}; for (const k of Object.keys(sg)) { const x = sg[k]; if (Array.isArray(x) ? x[0] != null && x[1] != null : x != null) v.seg[k] = x; }
  if (!Object.keys(v.seg).length) delete v.seg;
  for (const k of Object.keys(v)) if (v[k] == null) delete v[k];
  // recoupements : chacun doit tomber juste, et il en faut au moins deux
  const tests = [];
  if (v.poids != null && v.tg != null && v.mg != null) tests.push(Math.abs(v.poids * v.tg / 100 - v.mg) <= 0.5);
  if (v.poids != null && v.eau != null && eauKg != null) tests.push(Math.abs(eauKg / v.poids * 100 - v.eau) <= 0.5);
  if (v.poids != null && v.imc != null && taille > 100) tests.push(Math.abs(v.poids / Math.pow(taille / 100, 2) - v.imc) <= 0.5);
  if (v.bmr != null && kj != null) tests.push(Math.abs(kj / 4.184 - v.bmr) <= 25);
  if (v.poids == null || tests.length < 2 || tests.includes(false)) return null;
  const dt = its.find(m => m.y < 0.22 && /^\d{1,2}\s*[\/.\-]\s*\d{1,2}\s*[\/.\-]\s*\d{2,4}(\s+\d{1,2}:\d{2}(:\d{2})?)?$/.test(m.s));
  return { v, date: dt ? dt.s : null };
}

/* =====================================================================
   7. Journal et séances
   ===================================================================== */
function totalJour(day) {
  const t = { k: 0, p: 0, g: 0, l: 0, n: 0, whey: 0 };
  if (!day || !day.meals) return t;
  for (const s of Object.keys(day.meals)) for (const it of day.meals[s] || []) {
    const x = it.x || 1; t.k += (it.k || 0) * x; t.p += (it.p || 0) * x; t.g += (it.g || 0) * x; t.l += (it.l || 0) * x; t.n++; t.whey += (it.w || 0) * x;
  }
  return t;
}

/* Moyennes des journées bien renseignées (au moins 900 kcal notées) sur les n jours précédents. */
function statsJournal(days, today, n) {
  let k = 0, p = 0, c = 0, eau = 0, ce = 0; const faim = [], ener = [], recup = [];
  for (let i = 0; i <= n; i++) {
    const d = days[addDays(today, -i)]; if (!d) continue;
    if (d.ci) { if (d.ci.f) faim.push(d.ci.f); if (d.ci.e) ener.push(d.ci.e); if (d.ci.r) recup.push(d.ci.r); }
    if (i === 0) continue;
    const t = totalJour(d);
    if (t.k >= 900) { k += t.k; p += t.p; c++; }
    if (d.eau) { eau += d.eau; ce++; }
  }
  const moy = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  return { n: c, k: c ? k / c : null, p: c ? p / c : null, eau: ce ? eau / ce : null, faim: moy(faim), ener: moy(ener), recup: moy(recup), nci: faim.length };
}

/* Après un écart : ce qu'il reste pour la journée, et les repas à venir allégés par crans ménagers.
   Règles : on ne touche qu'aux féculents marqués (un féculent peut être laissé de côté pour un repas), jamais aux protéines
   ni aux légumes, aucun repas n'est supprimé, et l'allègement s'arrête dès que la journée revient à la cible : il ne creuse
   jamais le déficit. Si cela ne suffit pas, la journée finit au-dessus de la cible, sans rattrapage le lendemain. */
/* ---------- Horaires des repas ----------
   Des repères, jamais des interdits : chaque repas a son heure habituelle et une heure à ne pas dépasser, un délai sépare deux repas,
   et le dîner se termine avant une heure conseillée, calculée d'après l'heure du coucher. Un repas en retard reste notable.
   Les heures sont en minutes depuis minuit. profile.heures = { on, h: { pdj, dej, col, din }, fin: { pdj, dej, col }, coucher, ecart }. */
const HEURES_DEF = { h: { pdj: 480, dej: 750, col: 990, din: 1170 }, marge: { pdj: 90, dej: 90, col: 60 }, coucher: 0, ecart: 180, avantCoucher: 150 };
const ECARTS = [120, 150, 180, 210, 240];
const minDe = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(typeof t === 'string' ? t.trim() : ''); if (!m) return null; const v = +m[1] * 60 + +m[2]; return +m[1] < 24 && +m[2] < 60 ? v : null; };
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
/* « 8 h », « 12 h 30 » ; « 45 min », « 2 h 40 ». Espaces insécables : une heure ne se coupe pas en fin de ligne. */
const hTexte = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return Math.floor(m / 60) + '\u00a0h' + (m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''); };
const dureeTexte = m => { m = Math.max(1, Math.round(m)); const h = Math.floor(m / 60), r = m % 60; return h ? h + '\u00a0h' + (r ? '\u00a0' + String(r).padStart(2, '0') : '') : r + '\u00a0min'; };
/* Les horaires en vigueur : ceux du profil, complétés et remis d'aplomb. */
function heuresDe(profile) {
  const x = profile && profile.heures && typeof profile.heures === 'object' ? profile.heures : {}, D = HEURES_DEF;
  const min = v => (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1439 ? Math.round(v) : null);
  let c = min(x.coucher); if (c == null) c = D.coucher;
  const out = { on: x.on !== false, ecart: ECARTS.includes(x.ecart) ? x.ecart : D.ecart, coucher: c < 720 ? c + 1440 : c };          // un coucher après minuit termine la même soirée
  let avant = -60;
  SLOTS.forEach((s, i) => {
    let h = min(x.h && x.h[s]); if (h == null) h = D.h[s];
    if (h < avant + 30) h = Math.min(1380, avant + 60);                                      // les repas se suivent dans l'ordre de la journée
    let fin;
    if (i === SLOTS.length - 1) fin = Math.max(h + 30, Math.min(1410, out.coucher - D.avantCoucher));          // dîner : deux heures et demie avant le coucher
    else { fin = min(x.fin && x.fin[s]); if (fin == null || fin <= h) fin = Math.min(1439, h + D.marge[s]); }
    out[s] = { h, fin }; avant = h;
  });
  return out;
}
/* Ce qui s'enregistre dans le profil, d'après les horaires en vigueur. */
function heuresBrutes(profile) {
  const H = heuresDe(profile), o = { on: H.on, h: {}, fin: {}, coucher: H.coucher % 1440, ecart: H.ecart };
  SLOTS.forEach((s, i) => { o.h[s] = H[s].h; if (i < SLOTS.length - 1) o.fin[s] = H[s].fin; });
  return o;
}
/* Où en est chaque repas du jour, à l'heure qu'il est (minutes depuis minuit).
   note : noté au journal ; saute : sauté ; passe : pas noté alors qu'un repas plus tardif l'est ; attente : le délai depuis le dernier repas court encore ;
   ok : c'est le moment ; retard : l'heure limite est passée ; tard : son heure viendra ; trop : plus de place aujourd'hui (la collation, quand la journée est trop courte).
   Après un repas pris tard, la suite se décale : chaque repas garde son délai après le précédent. Si le dîner devait alors dépasser l'heure conseillée,
   les repas se rapprochent, jusqu'à deux heures d'écart ; si cela ne suffit pas, la collation cède sa place.
   prochain : le repas à mettre en avant. dernier : heure du dernier repas noté. vers : heure prévue de chaque repas à venir. */
const ECART_MIN = 120, COLLATION = 'col';
function etatRepas(day, pj, H, now) {
  if (!H || !H.on || !pj) return null;
  const meals = (day && day.meals) || {}, saute = (day && day.saute) || {}, out = { slots: {}, prochain: null, dernier: null, decale: false, serre: false, hors: null, ecart: H.ecart, limite: H[SLOTS[SLOTS.length - 1]].fin };
  let iNote = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) iNote = i; });
  for (const s of SLOTS) for (const it of meals[s] || []) if (typeof it.h === 'number' && isFinite(it.h) && (out.dernier == null || it.h > out.dernier)) out.dernier = it.h;
  const din = SLOTS[SLOTS.length - 1], Td = H[din].fin - 30;                                    // dîner commencé au plus tard une demi-heure avant l'heure conseillée
  let liste = SLOTS.filter((s, i) => i > iNote && pj.slots[s] && !saute[s]), g = H.ecart;
  const chaine = (l, x) => { let t = out.dernier; const c = {}; for (const s of l) { c[s] = t == null ? H[s].h : Math.max(H[s].h, t + x); t = c[s]; } return c; };
  const tient = (l, c) => !l.includes(din) || c[din] <= Td;
  let plan = chaine(liste, g);
  if (out.dernier != null && !tient(liste, plan)) {
    const essai = l => { for (let x = H.ecart; x >= ECART_MIN; x -= 5) { const c = chaine(l, x); if (tient(l, c)) return { g: x, c }; } return null; };
    let r = essai(liste);
    if (!r && liste.includes(COLLATION) && liste.length > 1) { out.hors = COLLATION; liste = liste.filter(s => s !== COLLATION); plan = chaine(liste, g); r = tient(liste, plan) ? { g, c: plan } : essai(liste); }
    if (r) { g = r.g; plan = r.c; } else { g = Math.min(H.ecart, ECART_MIN); plan = chaine(liste, g); for (const s of liste) plan[s] = Math.max(out.dernier, Math.min(plan[s], Td)); }
    out.serre = g < H.ecart; out.ecart = g;
  }
  let premier = true;
  SLOTS.forEach((s, i) => {
    const R = H[s], e = { s, h: R.h, vers: R.h, fin: R.fin, dispo: null, etat: null, din: s === din };
    if ((meals[s] || []).length) e.etat = 'note';
    else if (!pj.slots[s]) e.etat = null;
    else if (saute[s]) e.etat = 'saute';
    else if (i < iNote) e.etat = 'passe';
    else if (s === out.hors) e.etat = 'trop';
    else {
      e.vers = plan[s]; e.decale = e.vers > R.h + 10;
      if (premier && out.dernier != null) e.dispo = e.din ? Math.max(out.dernier, Math.min(out.dernier + g, Td)) : out.dernier + g;
      if (!e.din && e.decale) e.fin = Math.max(R.fin, e.vers + 45);                              // un repas décalé garde trois quarts d'heure pour être à l'heure
      e.etat = e.dispo != null && now < e.dispo ? 'attente' : now > e.fin ? 'retard' : premier || now >= e.vers - 30 ? 'ok' : 'tard';
      if (e.etat === 'attente') e.reste = e.dispo - now;
      if (e.decale) out.decale = true;
      premier = false;
    }
    out.slots[s] = e;
  });
  const de = (...t) => SLOTS.filter(s => t.includes(out.slots[s].etat)), retard = de('retard');
  out.prochain = de('attente', 'ok')[0] || retard[retard.length - 1] || de('tard')[0] || null;
  return out;
}
/* La ligne d'horaire d'un repas prévu : { ton, t }. */
function quandRepas(e, now) {
  if (!e) return null;
  if (e.etat === 'attente') return { ton: 'attente', t: 'Pas avant ' + hTexte(e.dispo) + ' : encore ' + dureeTexte(e.reste) };
  if (e.etat === 'retard') return { ton: 'retard', t: e.din ? 'Heure conseillée dépassée : ' + hTexte(e.fin) : 'En retard depuis ' + hTexte(e.fin) };
  if (e.etat === 'trop') return { ton: 'retard', t: 'Plus le temps avant le dîner : à sauter' };
  if (e.etat === 'ok') return { ton: 'ok', t: (now > e.vers ? 'C’est l’heure' : 'Vers ' + hTexte(e.vers)) + (e.din ? ', à finir avant ' : ', au plus tard ') + hTexte(e.fin) };
  if (e.etat === 'tard') return { ton: 'tard', t: 'Vers ' + hTexte(e.vers) };
  return null;
}
/* Quand la journée est décalée : la suite, en une phrase. noms : { pdj: 'petit-déjeuner', … } */
function planTexte(er, noms) {
  if (!er || (!er.decale && !er.hors)) return '';
  const a = SLOTS.filter(s => ['attente', 'ok', 'tard'].includes((er.slots[s] || {}).etat)).map(s => noms[s] + ' vers ' + hTexte(er.slots[s].vers));
  return (a.length ? 'Journée décalée : ' + (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0]) + '.' : 'Journée décalée.')
    + (er.serre ? ' Repas rapprochés, ' + dureeTexte(er.ecart) + ' d’écart, pour dîner avant ' + hTexte(er.limite) + '.' : '')
    + (er.hors ? ' Plus le temps pour la collation : saute-la, ou prends-la avec un repas.' : '');
}

function resteDuJour(day, pj, cj) {
  const tot = totalJour(day), meals = (day && day.meals) || {}, saute = (day && day.saute) || {};
  let dernier = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) dernier = i; });
  const aVenir = SLOTS.filter((s, i) => i > dernier && pj.slots[s] && !saute[s]);
  const sautes = SLOTS.filter(s => saute[s] && pj.slots[s] && !(meals[s] || []).length);          // sautés : ils ne sont plus à venir, et leurs protéines manquent
  const reste = cj.k - tot.k, prevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.k, 0), protPrevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.p, 0);
  const out = { tot, reste, protReste: Math.max(0, cj.p - tot.p), protManque: sautes.length ? Math.max(0, cj.p - tot.p - protPrevu) : 0, sautes, aVenir, prevu, fin: tot.k + prevu, cas: 'fini', aj: null, gain: 0, depasse: 0, lignes: [] };
  if (!aVenir.length) { out.depasse = Math.max(0, Math.round(-reste)); return out; }
  if (tot.n === 0 && !sautes.length) { out.cas = 'debut'; return out; }
  const ecart = prevu - reste;                                      // positif : les repas prévus dépassent ce qu'il reste
  if (ecart <= 100) { out.cas = ecart < -150 ? 'marge' : 'ok'; return out; }          // à 100 kcal près, la journée est dans la cible
  const lev = [];
  for (const s of aVenir) for (const i of pj.slots[s].ing) if (i.lv) lev.push({ s, i, q: i.q });
  let gagne = 0;
  for (let n = 0; n < 40; n++) {
    const besoin = ecart - gagne; if (besoin <= 40) break;
    let mieux = null;
    for (const l of lev) {
      if (l.q <= 0) continue;
      const plusBas = crans(l.i.f).filter(c => c < l.q - 0.5);
      const q2 = plusBas.length ? plusBas[plusBas.length - 1] : 0, g = F[l.i.f].k * (l.q - q2) / 100, apres = Math.abs(besoin - g);
      if (apres < besoin - 1 && (!mieux || apres < mieux.apres)) mieux = { l, q2, g, apres };
    }
    if (!mieux) break;
    mieux.l.q = mieux.q2; gagne += mieux.g;
  }
  if (gagne >= 60) {                                                  // en dessous, l'allègement ne vaut pas le dérangement
    out.aj = {}; out.gain = gagne;
    for (const l of lev) if (l.q < l.i.q - 0.5) {
      (out.aj[l.s] = out.aj[l.s] || { id: pj.slots[l.s].id, q: {} }).q[l.i.f] = l.q;
      out.lignes.push({ s: l.s, f: l.i.f, avant: l.i.q, apres: l.q });
    }
  }
  out.fin = tot.k + prevu - out.gain;
  out.depasse = Math.max(0, Math.round(out.fin - cj.k));
  out.cas = out.fin - cj.k <= 100 ? 'ajuste' : 'depasse';
  return out;
}
/* Applique au plan du jour les portions adaptées enregistrées (day.aj), si le repas prévu n'a pas changé depuis. */
function appliquerAj(pj, aj) {
  if (!aj) return pj;
  let touche = false;
  for (const s of Object.keys(aj)) {
    const sl = pj.slots[s], a = aj[s]; if (!sl || !a || a.id !== sl.id || !a.q) continue;
    for (const i of sl.ing) if (i.lv && typeof a.q[i.f] === 'number' && a.q[i.f] >= 0 && a.q[i.f] <= i.q) { i.q = a.q[i.f]; touche = true; }
    sl.aj = true; sl.tot = macros(sl.ing);
  }
  if (touche) { pj.tot = { k: 0, p: 0, g: 0, l: 0 }; for (const s of SLOTS) if (pj.slots[s]) for (const x in pj.tot) pj.tot[x] += pj.slots[s].tot[x]; pj.aj = true; }
  return pj;
}

function epley(kg, reps) { return reps > 1 ? kg * (1 + reps / 30) : kg; }
function seancesFaites(workouts) {
  return Object.values(workouts || {}).filter(w => w && w.done).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.t0 || 0) - (b.t0 || 0));
}
function resumeSeance(w) {
  let series = 0, reps = 0, vol = 0, exos = 0;
  for (const e of (w && w.ex) || []) {
    const ok = (e.sets || []).filter(s => s.ok !== false && s.reps > 0);
    if (ok.length) exos++;
    for (const s of ok) { series++; reps += s.reps; vol += s.reps * (s.kg || 0); }
  }
  return { series, reps, vol, exos };
}
/* ---------- Planche d'images (avatars de rang) ----------
   Une image qui réunit n dessins sur un fond uni, rangés en grille. On y retrouve le fond, la grille, les séparations (qui ne tombent
   pas toujours au tiers ou à la moitié de l'image : chaque ligne a les siennes) et l'étendue de chaque dessin. Chaque dessin reçoit ensuite
   le même cadre, de proportion 2:3, à la même échelle : centré, posé sur la même ligne de sol.
   px : octets RGBA d'une image de w × h (comme ImageData.data). Les cases sont rendues dans l'ordre de lecture, en pixels de cette image ;
   dx et dy disent où poser le coin de la case dans le cadre commun. Sur un fond qui n'est pas uni (une photo), la grille est régulière et
   chaque case est recadrée au centre. */
const CADRE_AVATAR = 2 / 3;
function lirePlanche(px, w, h, n) {
  n = Math.max(1, n | 0); if (!px || w < 8 * n || h < 8 || px.length < w * h * 4) return null;
  // fond : couleur médiane du pourtour
  const t = Math.max(1, Math.round(Math.min(w, h) / 200)), bord = [[], [], []];
  const prend = (x, y) => { const i = (y * w + x) * 4; bord[0].push(px[i]); bord[1].push(px[i + 1]); bord[2].push(px[i + 2]); };
  for (let y = 0; y < h; y++) { if (y < t || y >= h - t) for (let x = 0; x < w; x++) prend(x, y); else for (let k = 0; k < t; k++) { prend(k, y); prend(w - 1 - k, y); } }
  const fond = bord.map(c => { const s = c.slice().sort((a, b) => a - b); return s[s.length >> 1]; });
  // contenu : tout ce qui s'écarte nettement du fond
  const occ = new Uint8Array(w * h); let horsFond = 0;
  for (let i = 0, j = 0; j < occ.length; i += 4, j++) if (Math.max(Math.abs(px[i] - fond[0]), Math.abs(px[i + 1] - fond[1]), Math.abs(px[i + 2] - fond[2])) > 26) occ[j] = 1;
  for (let k = 0; k < bord[0].length; k++) if (Math.max(Math.abs(bord[0][k] - fond[0]), Math.abs(bord[1][k] - fond[1]), Math.abs(bord[2][k] - fond[2])) > 26) horsFond++;
  const uni = horsFond / bord[0].length < 0.3;
  // grille : celle dont les cases sont les plus proches d'un portrait
  let cols = n, rows = 1, ecart = Infinity;
  for (let c = 1; c <= n; c++) if (n % c === 0) { const r = n / c, e = Math.abs(Math.log((w / c) / (h / r) / 0.68)); if (e < ecart) { ecart = e; cols = c; rows = r; } }
  /* Meilleure séparation près d'une position attendue : le milieu de la plus longue plage la plus vide.
     sale retient la séparation la moins nette : la part de dessin que traverse la pire des coupes. */
  let sale = 0;
  const coupe = (profil, attendu, fen) => {
    const lo = Math.max(1, Math.round(attendu - fen)), hi = Math.min(profil.length - 1, Math.round(attendu + fen)); if (hi <= lo) { sale = 1; return Math.round(attendu); }
    let m = Infinity; for (let i = lo; i < hi; i++) if (profil[i] < m) m = profil[i];
    let mieux = null;
    for (let i = lo; i < hi; i++) if (profil[i] <= m + 0.004) { let j = i; while (j + 1 < hi && profil[j + 1] <= m + 0.004) j++; const c = (i + j) / 2, cand = [-(j - i + 1), Math.abs(c - attendu), c]; if (!mieux || cand[0] < mieux[0] || (cand[0] === mieux[0] && cand[1] < mieux[1])) mieux = cand; i = j; }
    const c = Math.round(mieux[2]); if (profil[c] > sale) sale = profil[c];
    return c;
  };
  const ys = [0];
  if (uni && rows > 1) { const pr = new Float32Array(h); for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) s += occ[y * w + x]; pr[y] = s / w; } for (let r = 1; r < rows; r++) ys.push(coupe(pr, r * h / rows, 0.18 * h / rows)); }
  else for (let r = 1; r < rows; r++) ys.push(Math.round(r * h / rows));
  ys.push(h);
  const cases = [];
  for (let r = 0; r < rows; r++) {
    const y0 = ys[r], y1 = ys[r + 1], xs = [0];
    if (uni && cols > 1) { const pc = new Float32Array(w); for (let x = 0; x < w; x++) { let s = 0; for (let y = y0; y < y1; y++) s += occ[y * w + x]; pc[x] = s / Math.max(1, y1 - y0); } for (let c = 1; c < cols; c++) xs.push(coupe(pc, c * w / cols, 0.18 * w / cols)); }
    else for (let c = 1; c < cols; c++) xs.push(Math.round(c * w / cols));
    xs.push(w);
    for (let c = 0; c < cols; c++) {
      const x0 = xs[c], x1 = xs[c + 1], k = { x0, y0, x1, y1, bx0: x0, by0: y0, bx1: x1, by1: y1 };
      if (uni) {          // étendue du dessin : lignes et colonnes qui portent au moins deux points de contenu
        let a = -1, b = -1, g = -1, d = -1;
        let tout = 0;
        for (let y = y0; y < y1; y++) { let s = 0; for (let x = x0; x < x1; x++) s += occ[y * w + x]; tout += s; if (s >= 2) { if (a < 0) a = y; b = y; } }
        k.part = tout / Math.max(1, (x1 - x0) * (y1 - y0));          // part de la case qu'occupe son dessin
        for (let x = x0; x < x1; x++) { let s = 0; for (let y = y0; y < y1; y++) s += occ[y * w + x]; if (s >= 2) { if (g < 0) g = x; d = x; } }
        if (a >= 0 && g >= 0) { k.bx0 = g; k.bx1 = d + 1; k.by0 = a; k.by1 = b + 1; }
      }
      cases.push(k);
    }
  }
  let cw, ch;
  if (uni) {
    const BW = Math.max(...cases.map(k => k.bx1 - k.bx0)), BH = Math.max(...cases.map(k => k.by1 - k.by0));
    ch = Math.max(BH, BW / CADRE_AVATAR) * 1.03; cw = ch * CADRE_AVATAR;
    for (const k of cases) { k.dx = cw / 2 - ((k.bx0 + k.bx1) / 2 - k.x0); k.dy = ch - (ch - BH) / 2 - (k.by1 - k.y0); }
  } else {
    const mw = Math.min(...cases.map(k => k.x1 - k.x0)), mh = Math.min(...cases.map(k => k.y1 - k.y0));
    cw = Math.min(mw, mh * CADRE_AVATAR); ch = cw / CADRE_AVATAR;
    for (const k of cases) { k.dx = (cw - (k.x1 - k.x0)) / 2; k.dy = (ch - (k.y1 - k.y0)) / 2; }
  }
  // une vraie planche de n dessins : fond uni, des séparations qui ne traversent presque rien, et un dessin dans chaque case
  const net = uni && n > 1 && sale <= 0.02 && cases.every(k => k.part >= 0.03);
  return { fond, uni, cols, rows, cases, cadre: { w: cw, h: ch }, net };
}

/* ---------- Détourage d'un dessin sur fond uni ----------
   Le personnage reste plein ; le fond disparaît ; ce qui l'entoure (aura, lueurs, ombre au sol) devient translucide et s'éteint en ovale
   avant les bords, pour se fondre dans n'importe quel décor. Une ombre franche du seul personnage est glissée dessous.
   Principe : les contours sombres du dessin forment un réseau d'un seul tenant. Tout ce que ce réseau enferme est le personnage ;
   ce qu'on atteint depuis les bords sans le traverser est l'extérieur. À l'extérieur, chaque point est lu comme un mélange du fond et
   d'une couleur pure, et c'est la part de cette couleur qui donne sa transparence.
   Un contour n'est pas toujours noir : des cheveux blancs ou argentés peuvent être cernés d'un trait fin, coloré, trop pâle pour compter
   comme de l'encre. Les traits fins qui se rattachent au réseau en font donc partie, quelle que soit leur teinte. Sans eux, ces parties
   claires, proches du fond, seraient prises pour de l'extérieur et deviendraient translucides.
   px : octets RGBA d'une image de w × h, déjà posée sur son fond. Rend de nouveaux octets RGBA, ou null si le dessin ne s'y prête pas
   (fond sombre, pas de contours, résultat invraisemblable) : l'appelant garde alors l'image entière. */
function detourer(px, w, h, fond) {
  const N = w * h; if (!px || px.length < N * 4 || w < 24 || h < 24 || !fond) return null;
  if (0.299 * fond[0] + 0.587 * fond[1] + 0.114 * fond[2] < 150) return null;                       // il faut un fond clair, sur lequel les traits ressortent
  const u = h / 683, R = v => Math.max(1, Math.round(v * u));                                       // les rayons suivent la taille de l'image
  const voisins = (a, n, garde) => {                                                                // n passes en croix : garde = 1 étend, 0 rogne
    for (let k = 0; k < n; k++) {
      const b = new Uint8Array(N);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
        const g = x > 0 ? a[i - 1] : 0, d = x < w - 1 ? a[i + 1] : 0, t = y > 0 ? a[i - w] : 0, s = y < h - 1 ? a[i + w] : 0;
        b[i] = garde ? (a[i] | g | d | t | s) : (a[i] & g & d & t & s);
      }
      a = b;
    }
    return a;
  };
  const etendre = (a, n) => voisins(a, n, 1), rogner = (a, n) => voisins(a, n, 0);
  /* Remplissage de proche en proche depuis des graines, à travers les points permis (4 voisins). */
  const gagner = (graines, permis) => {
    const vu = new Uint8Array(N), pile = new Int32Array(N); let n = 0;
    for (let i = 0; i < N; i++) if (graines[i] && permis[i]) { vu[i] = 1; pile[n++] = i; }
    while (n) {
      const i = pile[--n], x = i % w;
      if (x > 0 && permis[i - 1] && !vu[i - 1]) { vu[i - 1] = 1; pile[n++] = i - 1; }
      if (x < w - 1 && permis[i + 1] && !vu[i + 1]) { vu[i + 1] = 1; pile[n++] = i + 1; }
      if (i >= w && permis[i - w] && !vu[i - w]) { vu[i - w] = 1; pile[n++] = i - w; }
      if (i < N - w && permis[i + w] && !vu[i + w]) { vu[i + w] = 1; pile[n++] = i + w; }
    }
    return vu;
  };
  const D = new Float32Array(N), sombre = new Uint8Array(N), grise = new Uint8Array(N), lum = new Float32Array(N);
  for (let i = 0, j = 0; j < N; i += 4, j++) {
    const r = px[i], g = px[i + 1], b = px[i + 2], l = 0.299 * r + 0.587 * g + 0.114 * b, qr = r / fond[0], qg = g / fond[1], qb = b / fond[2];
    D[j] = Math.max(Math.abs(r - fond[0]), Math.abs(g - fond[1]), Math.abs(b - fond[2]));
    const neutre = Math.max(qr, qg, qb) - Math.min(qr, qg, qb) < 0.09 && l > 85;                    // le fond simplement assombri : une ombre douce
    grise[j] = l >= 55 && l < 175 && Math.max(r, g, b) - Math.min(r, g, b) <= 60 ? 1 : 0;
    sombre[j] = l < 135 && !neutre ? 1 : 0; lum[j] = l;
  }
  // l'ombre portée au sol est une tache grise, épaisse : ce n'est pas un contour
  const tache = etendre(rogner(grise, R(5)), R(8));
  const encre = new Uint8Array(N); for (let j = 0; j < N; j++) encre[j] = sombre[j] && !(tache[j] && grise[j]) ? 1 : 0;
  // le plus grand réseau de traits (8 voisins, traits épaissis d'un point)
  const gras = etendre(encre, 1), marque = new Int32Array(N), pile = new Int32Array(N); let nb = 0, gros = 0, taille = 0;
  for (let s = 0; s < N; s++) if (gras[s] && !marque[s]) {
    let n = 0, t = 0; nb++; marque[s] = nb; pile[n++] = s;
    while (n) {
      const i = pile[--n], x = i % w; t++;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, k = i + dy * w + dx; if (X < 0 || X >= w || k < 0 || k >= N) continue; if (gras[k] && !marque[k]) { marque[k] = nb; pile[n++] = k; } }
    }
    if (t > taille) { taille = t; gros = nb; }
  }
  if (!gros) return null;
  const trait = new Uint8Array(N); for (let j = 0; j < N; j++) trait[j] = marque[j] === gros && encre[j] ? 1 : 0;
  // traits fins, clairs ou colorés : un point nettement plus sombre que ce qui se trouve de part et d'autre de lui, dans une direction au moins
  const dv = R(3), pas = dv * w, fin = new Uint8Array(N);
  for (let y = dv; y < h - dv; y++) for (let x = dv, j = y * w + dv; x < w - dv; x++, j++) {
    if (trait[j]) continue;
    const l = lum[j] + 40;
    if ((lum[j - dv] >= l && lum[j + dv] >= l) || (lum[j - pas] >= l && lum[j + pas] >= l) || (lum[j - pas - dv] >= l && lum[j + pas + dv] >= l) || (lum[j - pas + dv] >= l && lum[j + pas - dv] >= l)) fin[j] = 1;
  }
  // seuls comptent ceux qu'on rejoint depuis le réseau en suivant des traits fins : les filets d'une aura, plus loin, restent dehors
  const rattache = gagner(etendre(trait, 1), etendre(fin, 1));
  for (let j = 0; j < N; j++) if (rattache[j] && fin[j]) trait[j] = 1;
  const mur = etendre(trait, R(2)), libre = new Uint8Array(N), bords = new Uint8Array(N);          // murs épaissis : les petites brèches des contours sont fermées
  for (let j = 0; j < N; j++) libre[j] = mur[j] ? 0 : 1;
  for (let x = 0; x < w; x++) { bords[x] = 1; bords[N - w + x] = 1; }
  for (let y = 0; y < h; y++) { bords[y * w] = 1; bords[y * w + w - 1] = 1; }
  let dehors = etendre(gagner(bords, libre), R(2));                                                 // on regagne la marge prise par l'épaississement
  const dedans = new Uint8Array(N); let nDedans = 0;
  for (let j = 0; j < N; j++) { if (trait[j]) dehors[j] = 0; dedans[j] = dehors[j] ? 0 : 1; nDedans += dedans[j]; }
  if (nDedans < N * 0.03 || nDedans > N * 0.8) return null;
  // poches : du fond enfermé (entre les jambes, entre un bras et le corps), avec la lueur qui le teinte
  const pur = new Uint8Array(N), proche = new Uint8Array(N);
  for (let j = 0; j < N; j++) { pur[j] = dedans[j] && D[j] <= 10 ? 1 : 0; proche[j] = dedans[j] && D[j] <= 34 ? 1 : 0; }
  const poche = gagner(etendre(rogner(pur, 1), 1), proche);
  const plein = new Uint8Array(N), vide = new Uint8Array(N);
  for (let j = 0; j < N; j++) { plein[j] = dedans[j] && !poche[j] ? 1 : 0; vide[j] = plein[j] ? 0 : 1; }
  const frange = etendre(vide, 1);                                                                  // le bord extérieur du contour prend sa vraie part de fond : pas de liseré clair
  for (let j = 0; j < N; j++) if (frange[j]) plein[j] = 0;
  // ombre franche du personnage, décalée vers le bas à droite, à peine adoucie
  const ox = R(9), oy = R(10), ombre = new Float32Array(N);
  for (let y = oy; y < h; y++) for (let x = ox; x < w; x++) if (plein[(y - oy) * w + x - ox]) ombre[y * w + x] = 1;
  const flou = new Float32Array(N);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { let s = 0, c = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && X < w && Y >= 0 && Y < h) { s += ombre[Y * w + X]; c++; } } flou[i] = s / c; }
  const out = new Uint8ClampedArray(N * 4), ENCRE = [14, 16, 36];
  for (let y = 0, j = 0; y < h; y++) for (let x = 0; x < w; x++, j++) {
    const i = j * 4;
    if (plein[j]) { out[i] = px[i]; out[i + 1] = px[i + 1]; out[i + 2] = px[i + 2]; out[i + 3] = 255; continue; }
    let part = 0; const c = [0, 0, 0];
    // part de couleur du point ; les tout petits écarts au fond (grain, compression) comptent pour rien
    for (let k = 0; k < 3; k++) { const e0 = px[i + k] - fond[k], e = e0 > 5 ? e0 - 5 : e0 < -5 ? e0 + 5 : 0, p = e > 0 ? e / Math.max(250 - fond[k], 1) : -e / Math.max(fond[k] - 5, 1); if (p > part) part = p; }
    const doux = Math.min(1, part / 0.72);                                                          // les couleurs franches restent pleines ; seules les lueurs et les ombres sont translucides
    for (let k = 0; k < 3; k++) c[k] = Math.min(255, Math.max(0, fond[k] + (px[i + k] - fond[k]) / Math.max(doux, 1e-4)));
    const rx = (x - (w - 1) / 2) / (w / 2), ry = (y - (h - 1) / 2) / (h / 2), t = Math.min(1, Math.max(0, (1 - Math.sqrt(rx * rx + ry * ry)) / 0.24));
    const a = doux * t * t * (3 - 2 * t), o = flou[j] * 0.5, tout = a + o * (1 - a);                // l'aura passe devant l'ombre
    if (tout <= 0.002) { out[i + 3] = 0; continue; }
    for (let k = 0; k < 3; k++) out[i + k] = (c[k] * a + ENCRE[k] * o * (1 - a)) / tout;
    out[i + 3] = Math.round(tout * 255);
  }
  return out;
}
/* ---------- Teinte d'un avatar détouré, accord avec les couleurs des rangs ----------
   La teinte de ce qui entoure le personnage (aura, lueurs) : un angle de 0 à 360, ou null s'il n'y a rien de net.
   On ne lit que les points translucides, clairs et colorés : ni le personnage (plein), ni les ombres (sombres), ni le blanc.
   px : octets RGBA rendus par detourer. */
function teinteAvatar(px, w, h) {
  const N = w * h; if (!px || px.length < N * 4) return null;
  let sx = 0, sy = 0, poids = 0, n = 0;
  for (let i = 0; i < N * 4; i += 4) {
    const a = px[i + 3]; if (a < 30 || a > 235) continue;
    const r = px[i], g = px[i + 1], b = px[i + 2], mx = Math.max(r, g, b), e = mx - Math.min(r, g, b);
    if (mx < 110 || e < mx * 0.28) continue;
    const t = (mx === r ? (g - b) / e : mx === g ? (b - r) / e + 2 : (r - g) / e + 4) * Math.PI / 3, p = (a / 255) * e / mx;
    sx += Math.cos(t) * p; sy += Math.sin(t) * p; poids += p; n++;
  }
  if (n < N * 0.015 || Math.hypot(sx, sy) < poids * 0.5) return null;          // trop peu de lueur, ou des teintes qui se contredisent
  return Math.round(Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360;
}
/* Teinte de la couleur de chaque rang, de E à S, telle que la feuille de style la donne (le gris du rang E n'en a pas). */
const TEINTES_RANG = [null, 21, 168, 217, 351, 49];
const ecartTeinte = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
/* Deux avatars voisins portent chacun la couleur du rang de l'autre (un rouge au rang bleu, un bleu au rang rouge) : mieux vaut les échanger.
   Rend les paires [i, i + 1] à échanger ; un avatar ne bouge qu'une fois, et seulement si l'accord est net des deux côtés. */
function accordRangs(teintes, rangs) {
  rangs = rangs || TEINTES_RANG; const out = [];
  for (let i = 0; i + 1 < rangs.length; i++) {
    const a = teintes ? teintes[i] : null, b = teintes ? teintes[i + 1] : null, ra = rangs[i], rb = rangs[i + 1];
    if (a == null || b == null || ra == null || rb == null) continue;
    if (ecartTeinte(a, rb) <= 40 && ecartTeinte(b, ra) <= 40 && ecartTeinte(a, ra) >= 80 && ecartTeinte(b, rb) >= 80) { out.push([i, i + 1]); i++; }
  }
  return out;
}
/* Sans détourage possible : l'image entière, fondue en ovale vers ses bords (jamais de rectangle posé sur le décor). */
function fondreBords(px, w, h) {
  const out = new Uint8ClampedArray(px.length);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    const rx = (x - (w - 1) / 2) / (w / 2), ry = (y - (h - 1) / 2) / (h / 2), t = Math.min(1, Math.max(0, (1 - Math.sqrt(rx * rx + ry * ry)) / 0.3));
    out[i] = px[i]; out[i + 1] = px[i + 1]; out[i + 2] = px[i + 2]; out[i + 3] = Math.round(px[i + 3] * t * t * (3 - 2 * t));
  }
  return out;
}

/* ---------- Le mot du jour de l'avatar ----------
   Une phrase d'encouragement par jour, la même du matin au soir. Elle suit le jour (séance ou repos) et, de temps en temps, un fait du
   moment : un rang tout proche, une série en cours. Jamais de reproche, jamais d'appel à manger moins : la régularité d'abord. */
const MOTS = {
  jour: [
    'Pas besoin d’être parfait. Juste d’être là aujourd’hui.',
    'Un repas noté, un verre d’eau : c’est comme ça qu’on monte de rang.',
    'Chaque jour noté compte, même les jours moyens.',
    'On avance pas à pas, et on ne s’arrête pas.',
    'Le plus dur, c’est de commencer. Tu as déjà ouvert l’appli.',
    'La régularité bat la motivation. Aujourd’hui encore.',
    'Un écart, ça se note et on continue. Rien n’est perdu.',
    'Petit effort, tous les jours : c’est ça, la vraie force.',
    'Tu n’es pas en retard. Tu es en route.',
    'Bois un verre d’eau, et on y va.',
    'Aujourd’hui, on fait simple et on le fait bien.',
    'La constance, c’est ta force cachée.',
    'Même une petite journée fait avancer le compteur.',
    'Un jour après l’autre. Celui-ci est à toi.',
    'Tu construis une habitude, pas un exploit.',
    'Mange à ta faim, note ce que tu manges, et laisse le temps faire.',
    'Fier de toi : tu es encore là.',
    'On ne lâche rien, et on ne se punit jamais.',
    'Le rang suivant se gagne aujourd’hui, pas demain.',
    'Dors bien ce soir : récupérer fait partie du plan.',
    'Ta meilleure série, c’est celle que tu continues.',
    'Un repas, un verre, une séance : dans l’ordre, sans se presser.',
    'Tu as déjà traversé plus dur que cette journée.',
    'Chaque pesée est une information, jamais une note.',
    'Ce n’est pas une course. C’est ton rythme.',
    'Le progrès se voit sur des semaines. Fais ta part d’aujourd’hui.',
    'Dans trois mois, tu te diras merci pour aujourd’hui.',
    'Reste dans ta cible sans te priver : c’est tout le plan.',
  ],
  seance: [
    'Jour de séance : on y va, même pour une séance courte.',
    'Aujourd’hui, on soulève. Ce soir, tu seras content de l’avoir fait.',
    'Séance au programme : une série après l’autre.',
    'Pas besoin de battre un record. Il suffit d’y aller.',
    'Échauffe-toi bien, et donne ce que tu as aujourd’hui.',
    'La salle t’attend. Moi aussi.',
  ],
  repos: [
    'Jour de repos : c’est là que le muscle se construit.',
    'Aujourd’hui, on récupère. Ça fait partie de l’entraînement.',
    'Repos mérité. Garde juste tes repas et ton eau.',
    'Pas de séance aujourd’hui : marche un peu, bois, dors.',
  ],
};
function motDuJour(d, c) {
  c = c || {}; const q = String(d || '').split('-').map(Number), n = Math.round(Date.UTC(q[0] || 2026, (q[1] || 1) - 1, q[2] || 1) / 86400000) - 20454;          // jours depuis le 1er janvier 2026
  const tour = (t, k) => t[((Math.floor(k) % t.length) + t.length) % t.length], seance = !!c.type && c.type !== 'repos', faits = [];
  if (c.manque > 0 && c.manque <= 40 && c.suivant) faits.push('Plus que ' + c.manque + ' XP avant le rang ' + c.suivant + '. On y est presque.');
  if (c.eau >= 3) faits.push(c.eau + ' jours d’eau de suite. On garde la série.');
  if (c.sport >= 2) faits.push(c.sport + ' semaines de sport de suite : continue comme ça.');
  let m;
  if (faits.length && n % 3 === 0) m = tour(faits, n / 3);
  else if (seance && n % 2 === 0) m = tour(MOTS.seance, n / 2);
  else if (!seance && n % 5 === 0) m = tour(MOTS.repos, n / 5);
  else m = tour(MOTS.jour, n);
  return c.prenom && ((n % 4) + 4) % 4 === 1 ? c.prenom + ', ' + m.charAt(0).toLowerCase() + m.slice(1) : m;
}

/* Ce qui attend après un repos : la prochaine série à valider, d'abord dans l'exercice qu'on vient de travailler, sinon dans les suivants
   (puis ceux d'avant, s'il en reste). null quand toutes les séries sont validées. */
function suiteSeance(w, ei) {
  const ex = (w && w.ex) || [], n = ex.length, de = Math.min(Math.max(0, ei | 0), Math.max(0, n - 1));
  for (let k = 0; k < n; k++) {
    const i = (de + k) % n, sets = (ex[i] && ex[i].sets) || [], si = sets.findIndex(s => !s.ok);
    if (si >= 0) return { ei: i, si, n: ex[i].n || '', total: sets.length, reps: sets[si].reps || 0, kg: sets[si].kg || 0, autre: k > 0 };
  }
  return null;
}
/* Rang de régularité, de E à S, en XP. Chaque jour rapporte jusqu'à 10 XP : 5 quand la cible d'eau est atteinte, 3 quand au moins deux repas sont notés,
   2 quand les protéines atteignent 85 % de leur cible. Chaque semaine ajoute 38 XP pour les séances prévues et 20 pour une pesée : 128 au plus.
   Les XP ne récompensent ni la vitesse de perte ni le fait de manger moins : un écart noté compte comme un repas noté, et noter plus ne fait jamais perdre d'XP
   (c'est pourquoi rester sous une cible de calories ne rapporte rien).
   Les semaines récentes sont recalculées d'après les données chargées, les plus anciennes viennent du registre (S.rang).
   Registre d'une semaine : [jours notés, séances, pesée, séances prévues, jours d'eau, jours de protéines].
   Changer le barème ne fait perdre d'XP à personne : tant que le registre ne porte pas le numéro du barème en cours (S.rang.r), le total vaut le plus haut
   des deux barèmes ; l'écart est ensuite figé une fois pour toutes dans S.rang.b (XP acquis), et tout ce qui suit se compte au nouveau barème. */
const RANGS = [['E', 0], ['D', 150], ['C', 400], ['B', 800], ['A', 1300], ['S', 1900]];
const XP = { repas: 3, eau: 5, prot: 2, seances: 38, pesee: 20 }, XP_JOUR = XP.repas + XP.eau + XP.prot, XP_SEMAINE = 7 * XP_JOUR + XP.seances + XP.pesee, PART_PROT = 0.85;
const REGLES_XP = 2, XP_AVANT = { repas: 6, eau: 2, prot: 2, seances: 38, pesee: 20 };          // barème 1, jusqu'au 2 janvier 2027 : les repas valaient 6, l'eau 2
function repasNotes(day) { if (!day || !day.meals) return 0; let n = 0; for (const s of Object.keys(day.meals)) if ((day.meals[s] || []).length) n++; return n; }
function jourNote(day) { return repasNotes(day) >= 2; }
function typeDuJour(S, d) { const j = (S.days || {})[d]; return (j && j.type) || ((S.profile || {}).jours || {})[jourKey(d)] || 'repos'; }
/* Les trois missions d'un jour : repas notés, eau, protéines. La cible d'un jour passé est celle notée ce jour-là (ec, pc), sinon celle de son type de journée. */
function missionsJour(S, d, today, T) {
  const day = (S.days || {})[d], cj = T ? cibleJour(T, typeDuJour(S, d)) : null, repas = repasNotes(day), prot = totalJour(day).p, bu = (day && day.eau) || 0;
  const ce = cj ? (d === today ? cj.eau : (day && day.ec) || cj.eau) : 0, cp = cj ? (d === today ? cj.p : (day && day.pc) || cj.p) : 0, seuil = Math.ceil(cp * PART_PROT);
  const r = { repas, repasOk: repas >= 2, eau: bu, eauCible: ce, eauOk: ce > 0 && bu > 0 && bu >= ce, prot, protCible: cp, protSeuil: seuil, protOk: seuil > 0 && prot > 0 && prot >= seuil };
  r.xp = (r.repasOk ? XP.repas : 0) + (r.eauOk ? XP.eau : 0) + (r.protOk ? XP.prot : 0);
  return r;
}
function ptsSemaine(e, X) { X = X || XP; const n = Math.max(1, e[3] || 2); return Math.round(Math.min(7, e[0] || 0) * X.repas + X.seances * Math.min(e[1] || 0, n) / n + (e[2] ? X.pesee : 0) + Math.min(7, e[4] || 0) * X.eau + Math.min(7, e[5] || 0) * X.prot); }
function semaineRang(lundi, S, prevues, T, today) {
  const fin = addDays(lundi, 6), m = (S.body && S.body.m) || {}, b = (S.body && S.body.b) || {};
  let j = 0, e = 0, pr = 0;
  for (let i = 0; i < 7; i++) { const d = addDays(lundi, i); if (!(S.days || {})[d]) continue; const mi = missionsJour(S, d, today, T); if (mi.repasOk) j++; if (mi.eauOk) e++; if (mi.protOk) pr++; }
  const s = Math.min(prevues, seancesFaites(S.workouts).filter(w => w.date >= lundi && w.date <= fin).length);
  const p = Object.keys(m).some(d => d >= lundi && d <= fin && m[d] && m[d].p != null) || Object.keys(b).some(d => d >= lundi && d <= fin) ? 1 : 0;
  return [j, s, p, prevues, e, pr];
}
function rangEtat(S, today) {
  const p = S.profile || {}, prevues = Math.max(1, Object.values(p.jours || {}).filter(t => t && t !== 'repos').length || 2), T = computeTargets(p, S.body, today);
  const w = {}, vieux = (S.rang && S.rang.w) || {};
  for (const k of Object.keys(vieux)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(vieux[k])) w[k] = vieux[k].slice(0, 6).map(x => +x || 0);
  const cette = mondayOf(today), limite = addDays(cette, -56);          // neuf semaines : toujours couvertes par les données chargées
  for (let l = cette; l >= limite; l = addDays(l, -7)) {
    const e = semaineRang(l, S, l === cette ? prevues : ((w[l] && w[l][3]) || prevues), T, today);
    if (l !== cette && w[l]) { e[4] = Math.max(e[4], w[l][4] || 0); e[5] = Math.max(e[5], w[l][5] || 0); }      // eau et protéines d'une semaine passée : acquis, même si les cibles changent ensuite
    if (e[0] || e[1] || e[2] || e[4] || e[5]) w[l] = e; else delete w[l];
  }
  let total = 0, avant = 0; for (const k of Object.keys(w)) { total += ptsSemaine(w[k]); avant += ptsSemaine(w[k], XP_AVANT); }
  const aJour = !!S.rang && S.rang.r === REGLES_XP, acquis = aJour ? Math.max(0, Math.round(+S.rang.b || 0)) : Math.max(0, avant - total);
  total += acquis;
  let idx = 0; RANGS.forEach((r, i) => { if (total >= r[1]) idx = i; });
  const suiv = RANGS[idx + 1] || null, base = RANGS[idx][1], e = w[cette] || [0, 0, 0, prevues, 0, 0], jours = [];
  for (let i = 0; i < 7; i++) { const d = addDays(cette, i); jours.push({ d, xp: d > today ? null : missionsJour(S, d, today, T).xp }); }
  return {
    w, total, acquis, aJour, idx, lettre: RANGS[idx][0], base, suivant: suiv ? { lettre: suiv[0], seuil: suiv[1], manque: suiv[1] - total } : null,
    pct: suiv ? clamp((total - base) / (suiv[1] - base) * 100, 0, 100) : 100, etoiles: suiv ? 0 : Math.floor((total - base) / 500),
    semaine: { j: e[0], s: e[1], p: e[2], n: prevues, e: e[4] || 0, pr: e[5] || 0, pts: ptsSemaine([e[0], e[1], e[2], prevues, e[4], e[5]]), max: XP_SEMAINE, jours },
    jour: Object.assign(missionsJour(S, today, today, T), { max: XP_JOUR, actif: !!T }),
  };
}

/* Meilleure série d'un exercice : force estimée (formule d'Epley), ou répétitions si la charge est nulle. */
function forceExo(e) {
  let best = 0, top = null, vol = 0;
  for (const s of (e && e.sets) || []) {
    if (s.ok === false || !(s.reps > 0)) continue;
    const v = s.kg > 0 ? epley(s.kg, s.reps) : s.reps / 1000;
    vol += (s.kg || 0) * s.reps;
    if (v > best) { best = v; top = s; }
  }
  return top ? { v: best, kg: top.kg || 0, reps: top.reps, vol } : null;
}
function histoExo(workouts, nom) {
  const key = norm(nom), out = [];
  for (const w of seancesFaites(workouts)) for (const e of w.ex || []) if (norm(e.n) === key) { const f = forceExo(e); if (f) out.push(Object.assign({ d: w.date }, f)); }
  return out;
}
function dernierExo(workouts, nom, type) {
  const key = norm(nom), done = seancesFaites(workouts);
  for (let i = done.length - 1; i >= 0; i--) { if (type && done[i].type !== type) continue; const e = (done[i].ex || []).find(x => norm(x.n) === key); if (e) return { e, d: done[i].date }; }
  for (let i = done.length - 1; i >= 0; i--) { const e = (done[i].ex || []).find(x => norm(x.n) === key); if (e) return { e, d: done[i].date }; }
  return null;
}
/* Compare les deux dernières séances de chaque type, exercice par exercice. */
function tendancePerf(workouts) {
  const done = seancesFaites(workouts); let up = 0, down = 0, n = 0;
  for (const type of ['push', 'pull']) {
    const s = done.filter(w => w.type === type); if (s.length < 2) continue;
    const a = s[s.length - 2], b = s[s.length - 1];
    for (const e of b.ex || []) {
      const pa = (a.ex || []).find(x => norm(x.n) === norm(e.n)); if (!pa) continue;
      const fa = forceExo(pa), fb = forceExo(e); if (!fa || !fb) continue;
      n++; if (fb.v > fa.v * 1.01) up++; else if (fb.v < fa.v * 0.98) down++;
    }
  }
  return { up, down, n };
}

/* =====================================================================
   8. Coach : lecture de la progression et ajustements prudents
   ===================================================================== */
function peutBaisser(profile, T, today) {
  if (!T || T.def <= 0) return false;
  if (T.moyenne - 100 < T.plancher) return false;
  if ((profile.adj || 0) - 100 < -300) return false;
  const bas = (profile.adjLog || []).filter(a => a.delta < 0).map(a => a.d).sort().pop();
  return !bas || dayNum(today) - dayNum(bas) >= 14;
}
/* Une hausse à la fois : on laisse 7 jours à un ajustement avant d'en proposer un autre. */
function derniereHausse(profile) { return (profile.adjLog || []).filter(a => a.delta > 0).map(a => a.d).sort().pop() || null; }
function peutMonter(profile, today) {
  if ((profile.adj || 0) + 100 > 400) return false;
  const h = derniereHausse(profile);
  return !h || dayNum(today) - dayNum(h) >= 7;
}

function analyse(S, today) {
  const profile = S.profile || {}, T = computeTargets(profile, S.body, today);
  if (!T) return { T: null, cartes: [], titre: 'Profil incomplet', ton: 'info' };
  const tr = tendance(serie(S.body, 'p'), today, 21);
  const st = statsJournal(S.days || {}, today, 7);
  const perf = tendancePerf(S.workouts);
  const bl = bilans(S.body);
  const cartes = [];
  const monter = (delta, pourquoi) => peutMonter(profile, today) ? { type: 'adj', delta, label: 'Ajouter ' + delta + ' kcal par jour', pourquoi } : null;
  const perte = T.def > 0;

  if (T.bas) cartes.push({ id: 'imc', ton: 'warn', titre: 'Pas de déficit avec cet IMC', texte: 'Ton IMC est sous 20 : les cibles sont au maintien. Pour perdre du poids à partir de là, vois un médecin ou un diététicien.' });
  if (T.enPause) cartes.push({ id: 'pause', ton: 'info', titre: 'Semaine de maintenance en cours', texte: 'Jusqu’au ' + dateOf(profile.pause).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ', tu manges à ton niveau de maintien (' + nf(T.moyenne) + ' kcal en moyenne). Le déficit reprend ensuite tout seul.' });

  if (!tr) {
    const n = serie(S.body, 'p').length;
    cartes.push({ id: 'pesees', ton: 'info', titre: 'Pas encore assez de pesées', texte: 'Il me faut 4 pesées étalées sur au moins 10 jours pour lire une tendance fiable' + (n ? ' (' + n + ' pour l’instant)' : '') + '. Pèse-toi 2 à 3 fois par semaine, le matin à jeun.' });
  } else if (perte) {
    const kg = -tr.semaine, pct = tr.pct;
    if (pct > 1) cartes.push({ id: 'rapide', ton: 'warn', titre: 'Perte trop rapide', texte: 'Tu perds environ ' + nf(kg, 1) + ' kg par semaine, soit ' + nf(pct, 1) + ' % de ton poids. Au-delà de 1 % par semaine, le risque de perdre du muscle augmente.', action: monter(150, 'perte trop rapide') });
    else if (pct >= 0.25) cartes.push({ id: 'ok', ton: 'ok', titre: 'Rythme dans la cible', texte: 'Environ ' + nf(kg, 1) + ' kg par semaine sur les ' + tr.jours + ' derniers jours. On ne change rien.' });
    else {
      const sens = pct <= -0.15 ? 'Ton poids remonte légèrement' : 'Ton poids est stable';
      if (st.n < 4) cartes.push({ id: 'journal', ton: 'info', titre: sens + ', journal incomplet', texte: 'Avant de toucher aux calories, note tes repas au moins 5 jours cette semaine : je saurai si l’écart vient de l’assiette ou de la cible.' });
      else if (st.k > T.moyenne * 1.08) cartes.push({ id: 'audessus', ton: 'info', titre: sens + ' : apports au-dessus de la cible', texte: 'Moyenne de ' + nf(r10(st.k)) + ' kcal pour une cible de ' + nf(T.moyenne) + '. Reviens d’abord à la cible, sans la baisser.' });
      else if (peutBaisser(profile, T, today)) cartes.push({ id: 'plateau', ton: 'info', titre: sens + ' depuis ' + tr.jours + ' jours', texte: 'Tu suis bien la cible et la balance ne bouge plus. Deux options : retirer 100 kcal par jour (un cran de féculents en moins, les menus s’adaptent), ou ajouter 2 000 à 3 000 pas par jour sans rien changer à l’assiette.', action: { type: 'adj', delta: -100, label: 'Retirer 100 kcal par jour', pourquoi: 'poids stable' } });
      else cartes.push({ id: 'plancher', ton: 'info', titre: sens + ', sans marge pour baisser', texte: T.auPlancher ? 'Ta cible est déjà au plancher (' + nf(T.plancher) + ' kcal). Je ne descends pas plus bas : ajoute plutôt 2 000 à 3 000 pas par jour.' : 'Le dernier ajustement à la baisse date de moins de 14 jours. Laisse-lui le temps d’agir, et ajoute un peu de marche si tu veux accélérer.' });
    }
  }

  if (T.plan && T.plan.limite) cartes.push({ id: 'date', ton: 'warn', titre: 'Date trop proche pour un rythme sûr', texte: 'Atteindre ' + nf(T.plan.cible, 1) + ' kg le ' + dateOf(T.plan.fin).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ' demanderait ' + nf(T.plan.parSemaine, 1) + ' kg par semaine. Je plafonne à ' + nf(T.parSemaine, 1) + ' kg pour protéger ton muscle' + (T.plan.arrivee ? ' : arrivée vers le ' + dateOf(T.plan.arrivee).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : '.') });
  if (T.plan && T.plan.passe) cartes.push({ id: 'datepassee', ton: 'info', titre: 'Date d’objectif passée', texte: 'Tu es à ' + nf(T.poids - T.plan.cible, 1) + ' kg de ton objectif. Choisis une nouvelle date dans tes objectifs : en attendant, le rythme progressif s’applique.' });
  if (T.plan && T.plan.atteint) cartes.push({ id: 'atteint', ton: 'ok', titre: 'Objectif de poids atteint', texte: 'Tes cibles sont passées au maintien. Fixe un nouvel objectif quand tu veux, ou reste à ce niveau quelques semaines pour le stabiliser.' });
  if (T.plan && perte && !T.plan.limite && !T.plan.passe && tr && dayNum(today) - dayNum(T.plan.de.d) >= 14) {
    const li = lissage(serie(S.body, 'p')), cur = li[li.length - 1], ecartPlan = cur.v - poidsPlan(T.plan, cur.d);
    if (ecartPlan > 1) cartes.push({ id: 'retard', ton: 'info', titre: 'Un peu au-dessus de la ligne du plan', texte: 'Ta moyenne est ' + nf(ecartPlan, 1) + ' kg au-dessus du poids prévu à cette date. Rien à rattraper d’un coup : la régularité des prochaines semaines compte plus qu’un jour parfait.' });
    else if (ecartPlan < -1) cartes.push({ id: 'avance', ton: 'ok', titre: 'En avance sur ton plan', texte: 'Ta moyenne est ' + nf(-ecartPlan, 1) + ' kg sous le poids prévu à cette date. Pas besoin d’aller plus vite : garde tes apports.' });
  }

  if (st.n >= 3 && st.p < T.prot * 0.85) cartes.push({ id: 'prot', ton: 'warn', titre: 'Protéines trop basses', texte: 'Moyenne de ' + nf(Math.round(st.p)) + ' g pour une cible de ' + nf(T.prot) + ' g. C’est le levier principal pour garder ton muscle : ajoute une collation protéinée (skyr ou whey).' });
  if (st.faim != null && st.faim >= 4) cartes.push({ id: 'faim', ton: 'info', titre: 'Faim élevée ces derniers jours', texte: 'Ajoute des légumes à volonté aux deux repas, garde la collation et bois un grand verre d’eau avant de manger.' + (tr && tr.pct >= 0.6 ? ' Comme la perte est déjà rapide, tu peux aussi remonter un peu.' : ''), action: tr && tr.pct >= 0.6 ? monter(100, 'faim élevée') : null });
  if ((st.ener != null && st.ener <= 2) || (st.recup != null && st.recup <= 2)) cartes.push({ id: 'recup', ton: 'warn', titre: 'Énergie ou récupération en baisse', texte: 'Signe classique d’un déficit trop marqué ou d’un sommeil trop court. Vise 7 heures de sommeil et remonte légèrement les apports.', action: perte ? monter(100, 'récupération en baisse') : null });
  if (perf.n >= 3 && perf.down >= 2 && perf.down > perf.up) cartes.push({ id: 'perfbas', ton: 'warn', titre: 'Charges en baisse sur ' + perf.down + ' exercices', texte: 'Une séance moins bonne arrive. Si cela se répète, le déficit pèse sur ta force.', action: perte && tr && tr.pct > 0.7 ? monter(150, 'performances en baisse') : null });
  else if (perf.n >= 3 && perf.up >= 2 && perf.up > perf.down) cartes.push({ id: 'perfhaut', ton: 'ok', titre: 'Performances en hausse', texte: 'Progression sur ' + perf.up + ' exercices par rapport à la séance précédente. Ton muscle est bien nourri.' });
  if (st.eau != null && st.eau < T.eau * 0.6) cartes.push({ id: 'eau', ton: 'info', titre: 'Hydratation basse', texte: 'Moyenne de ' + nf(st.eau / 1000, 1) + ' L par jour pour un objectif de ' + nf(T.eau / 1000, 1) + ' L. Garde une gourde à portée de main, surtout avec la créatine.' });

  if (bl.length >= 2) {
    const a = bl[bl.length - 2], b = bl[bl.length - 1], M = Object.assign({}, MARGES, profile.marges || {}), fb = fiabiliteBilans(a, b, profile.marges);
    if (fb.rapide) cartes.push({ id: 'bilanrapide', ton: 'info', titre: 'Bilans trop rapprochés pour juger le muscle', texte: sgn(fb.d, 1) + ' kg de muscle en ' + fb.jours + ' jour' + (fb.jours > 1 ? 's' : '') + ' : le corps ne change pas si vite. L’écart vient surtout de la mesure, qui suit l’eau du corps (hydratation, repas, séance, heure). Ne change rien à ton plan, et refais un bilan dans trois à quatre semaines, dans les mêmes conditions.' });
    else if (a.mm != null && b.mm != null && b.mm - a.mm < -M.mm) cartes.push({ id: 'muscle', ton: 'warn', titre: 'Masse musculaire en baisse au-delà de la marge', texte: nf(b.mm - a.mm, 1) + ' kg entre les deux derniers bilans, pour une marge de ±' + nf(M.mm, 1) + ' kg. Vérifie tes protéines et ralentis un peu la perte.', action: perte ? monter(150, 'masse musculaire en baisse') : null });
    if (!fb.rapide && a.mg != null && b.mg != null && b.mg - a.mg < -M.mg) cartes.push({ id: 'graisse', ton: 'ok', titre: 'Graisse en baisse nette', texte: nf(b.mg - a.mg, 1) + ' kg de masse grasse entre les deux derniers bilans : au-delà de la marge d’erreur, la perte est réelle.' });
  }
  if (perte && profile.depart && dayNum(today) - dayNum(profile.depart) >= 84 && !(profile.pauses || []).some(d => dayNum(today) - dayNum(d) < 84)) {
    cartes.push({ id: 'longue', ton: 'info', titre: '12 semaines de déficit', texte: 'Une semaine au niveau de maintien aide à tenir sur la durée, sans effacer les progrès.', action: { type: 'pause', jours: 7, label: 'Lancer une semaine de maintenance' } });
  }
  if (!cartes.length) cartes.push({ id: 'rien', ton: 'ok', titre: 'Tout est dans la cible', texte: 'Continue comme ça.' });
  const ordre = { warn: 0, info: 1, ok: 2 };
  cartes.sort((x, y) => ordre[x.ton] - ordre[y.ton]);
  /* Un seul ajustement proposé à la fois, et un rappel si une hausse vient d'être faite. */
  let vu = false;
  for (const c of cartes) if (c.action && c.action.type === 'adj') { if (vu) c.action = null; else vu = true; }
  const h = derniereHausse(profile);
  if (h && dayNum(today) - dayNum(h) < 7) { const c = cartes.find(x => ['rapide', 'recup', 'perfbas', 'muscle'].includes(x.id)); if (c) c.texte += ' Tu as déjà remonté tes apports le ' + dateOf(h).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ' : laisse une semaine à ce changement avant de juger.'; }
  return { T, tr, st, perf, cartes, titre: cartes[0].titre, ton: cartes[0].ton };
}

/* Applique un ajustement du coach en respectant les garde-fous. */
function appliquerAdj(profile, delta, today, pourquoi) {
  const p = profile;
  p.adj = clamp((p.adj || 0) + delta, -300, 400);
  p.adjLog = (p.adjLog || []).concat([{ d: today, delta, why: pourquoi || '' }]).slice(-30);
  return p;
}

/* =====================================================================
   9. Exercices proposés à la saisie
   ===================================================================== */
const EXERCICES = ['Machine papillon', 'Presse pour les pectoraux', 'Développé couché', 'Développé couché avec haltères sur banc incliné', 'Écarté à la poulie',
  'Élévation latérale avec haltères', 'Seated shoulder press', 'Développé militaire', 'Machine à dips', 'Triceps barre de traction avec poulie',
  'Extensions des triceps avec poulie', 'Barre au front', 'Pompes', 'Cable Lat Pulldown', 'Tractions assistées', 'Seated cable row', 'Seated row wide grip',
  'Rowing haltère', 'Tirage buste penché', 'Face Pull - Cable - Rope', 'Oiseau à la machine', 'Bayesian Curls', 'Seated bicep curl', 'Curl marteau',
  'Curl à la barre', 'Shrugs', 'Extension lombaires', 'Presse à abdos', 'Gainage', 'Presse à cuisses', 'Leg extension', 'Leg curl'];
const CARDIOS = ['Vélo', 'Tapis de course', 'Elliptique', 'Rameur', 'Stepper', 'Marche inclinée'];

/* =====================================================================
   Séries : jours d'eau à la suite, semaines de sport à la suite
   ===================================================================== */
const PALIERS_EAU = [3, 7, 14, 30, 60, 100, 200, 365], PALIERS_SPORT = [2, 4, 8, 12, 26, 52, 104];
/* Hauteur de la flamme : 0 éteinte, puis un cran à chaque palier franchi (5 au plus). */
function cranSerie(n, paliers) { if (n < 1) return 0; let c = 1; for (const p of paliers) if (n >= p) c++; return Math.min(5, c); }
function ecartJours(a, b) { return Math.round((dateOf(b) - dateOf(a)) / 864e5); }
/* Série de jours où la cible d'eau est atteinte. Un jour manqué la remet à zéro ; la journée en cours reste « en jeu » jusqu'à minuit.
   cible(d) : cible du jour en ml. reg : registre gardé d'une fois à l'autre ({ d : dernier jour réussi, n : longueur ce jour-là, m : record }),
   qui prolonge la série quand les jours plus anciens ne sont plus chargés (complet = false). */
function serieEau(days, today, cible, reg, complet) {
  days = days || {};
  const ok = d => { const j = days[d]; return !!j && (j.eau || 0) > 0 && (j.eau || 0) >= (d === today ? cible(d) : j.ec || cible(d)); };
  const hier = addDays(today, -1), auj = ok(today), fin = auj ? today : ok(hier) ? hier : null;
  let n = 0, deb = null;
  if (fin) {
    deb = fin; n = 1;
    while (ok(addDays(deb, -1))) { deb = addDays(deb, -1); n++; }
    if (!complet && reg && reg.d && reg.n > 0) {
      const premier = Object.keys(days).sort()[0], deb0 = addDays(reg.d, 1 - reg.n);
      if (premier && deb <= premier && reg.d >= addDays(deb, -1) && deb0 < deb) { n += ecartJours(deb0, deb); deb = deb0; }
    }
  }
  // record : la plus longue suite connue
  let record = Math.max(n, (reg && reg.m) || 0), suite = 0, prec = null;
  for (const d of Object.keys(days).sort()) {
    if (!ok(d)) continue;
    suite = prec && addDays(prec, 1) === d ? suite + 1 : 1; prec = d; if (suite > record) record = suite;
  }
  const cj = cible(today), bu = (days[today] && days[today].eau) || 0;
  const dern = !n && reg && reg.n > 0 && reg.d ? { n: reg.n, d: reg.d } : null;          // dernière série, quand il n'y en a plus en cours
  return { n, deb, fin, auj, enJeu: !auj && n > 0, record, cible: cj, bu, verres: Math.max(0, Math.ceil((cj - bu) / 250)), cran: cranSerie(n, PALIERS_EAU), palier: PALIERS_EAU.find(p => p > n) || null, dern };
}
/* Registre à garder après un calcul : le dernier jour réussi, la longueur ce jour-là, le record. Rien ne change tant qu'aucune série ne court. */
function registreEau(se, reg) {
  const r = { d: (reg && reg.d) || null, n: (reg && reg.n) || 0, m: Math.max(se.record, (reg && reg.m) || 0) };
  if (se.fin) { r.d = se.fin; r.n = se.n; }
  return r;
}
/* Série de semaines (du lundi au dimanche) où les séances prévues sont faites, deux par défaut. La semaine en cours reste « en jeu » jusqu'à dimanche soir.
   w : registre des semaines du rang, { lundi : [jours notés, séances, pesée, séances prévues] }. */
function serieSport(w, today) {
  w = w || {};
  const ok = l => { const e = w[l]; return !!e && (e[1] || 0) >= Math.max(1, e[3] || 2); };
  const cette = mondayOf(today), avant = addDays(cette, -7), auj = ok(cette), fin = auj ? cette : ok(avant) ? avant : null;
  let n = 0; if (fin) for (let l = fin; ok(l); l = addDays(l, -7)) n++;
  let record = n, suite = 0, prec = null, dern = null;
  for (const l of Object.keys(w).sort()) {
    if (!ok(l)) continue;
    suite = prec && addDays(prec, 7) === l ? suite + 1 : 1; prec = l; if (suite > record) record = suite;
    if (!n) dern = { n: suite, d: l };
  }
  const e = w[cette] || [0, 0, 0, 0], prevues = Math.max(1, e[3] || 2);
  return { n, fin, auj, enJeu: !auj && n > 0, record, faites: Math.min(e[1] || 0, prevues), prevues, reste: Math.max(0, prevues - (e[1] || 0)), cran: cranSerie(n, PALIERS_SPORT), palier: PALIERS_SPORT.find(p => p > n) || null, dern };
}

/* =====================================================================
   INTERFACE (1/3) : état, sauvegarde, rendu, graphiques, accueil
   ===================================================================== */
/* Apparence : automatique (comme le téléphone), claire ou sombre. Le choix est gardé sur cet appareil, et posé avant le premier affichage. */
const THEME = {
  lire() { try { const t = localStorage.getItem('fj1:theme'); return t === 'dark' || t === 'light' ? t : ''; } catch (e) { return ''; } },
  appliquer(t) { const r = document.documentElement; if (t === 'dark' || t === 'light') r.setAttribute('data-theme', t); else r.removeAttribute('data-theme'); },
  choisir(t) {
    t = t === 'dark' || t === 'light' ? t : '';
    try { if (t) localStorage.setItem('fj1:theme', t); else localStorage.removeItem('fj1:theme'); } catch (e) { /* stockage indisponible : le choix vaut jusqu'à la fermeture */ }
    THEME.appliquer(t);
  },
};
THEME.appliquer(THEME.lire());
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.').replace(/[^\d.\-]/g, '')); return isFinite(x) ? x : null; };
const fv = v => (v == null ? '' : String(v).replace('.', ','));
const ic = (n, c) => '<svg class="ic' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
/* Icône de l'onglet Corps, dessinée pour l'appli : une silhouette dans son aura. */
ICONS.aura = '<path d="M4.5 21C3.2 18.8 2.6 16.4 3 14c.3-1.8 1-3.2 2-4.5.2 1.1.8 1.8 1.8 2.2C7.2 8 9 4.8 12 2.2c3 2.6 4.8 5.8 5.2 9.5 1-.4 1.6-1.1 1.8-2.2 1 1.3 1.7 2.7 2 4.5.4 2.4-.2 4.8-1.5 7"/><circle cx="12" cy="13" r="2.3"/><path d="M8 21c0-2.6 1.8-4.2 4-4.2s4 1.6 4 4.2"/>';
/* ---------- Le ciel de l'appli ----------
   Dessiné pour elle : nuages traditionnels à volutes, tous en rondeurs, et pics rocheux. Chaque forme est une réunion de lobes ronds ; son contour vient
   d'un trait épais passé sous l'aplat, et chaque volute prolonge le bord d'un lobe vers l'intérieur, en demi-cercles de plus en plus petits. */
const NU = (() => {
  const r1 = x => Math.round(x * 10) / 10, rad = d => d * Math.PI / 180;
  const volute = (cx, cy, R0, a0, a1, s, k2, k3) => {
    const R = R0 + 1.25, P = a => [cx + R * Math.cos(rad(a)), cy + R * Math.sin(rad(a))], p0 = P(a0), p1 = P(a1);
    const u = [(cx - p1[0]) / R, (cy - p1[1]) / R], r2 = R * k2, p2 = [p1[0] + 2 * r2 * u[0], p1[1] + 2 * r2 * u[1]], r3 = r2 * k3, p3 = [p2[0] - 2 * r3 * u[0], p2[1] - 2 * r3 * u[1]];
    return '<path d="M' + r1(p0[0]) + ' ' + r1(p0[1]) + 'A' + R + ' ' + R + ' 0 ' + (Math.abs(a1 - a0) > 180 ? 1 : 0) + ' ' + s + ' ' + r1(p1[0]) + ' ' + r1(p1[1]) + 'A' + r1(r2) + ' ' + r1(r2) + ' 0 0 ' + s + ' ' + r1(p2[0]) + ' ' + r1(p2[1]) + 'A' + r1(r3) + ' ' + r1(r3) + ' 0 0 ' + s + ' ' + r1(p3[0]) + ' ' + r1(p3[1]) + '"/>';
  };
  /* lobes : [cx, cy, rayon] ; plus : queue ou roche ; vol : [lobe, angle de départ, angle d'entrée, sens, rapports des demi-cercles] ; fils : traits intérieurs */
  const D = {
    a: { w: 150, h: 76, lobes: [[42, 45, 12], [66, 35, 19], [100, 32, 24], [62, 53, 10], [88, 55, 11], [114, 51, 11]], plus: '<path d="M38 37C26 39 14 46 2 47C16 54 36 61 56 59Z"/>', vol: [[2, 250, 450, 1, 0.62, 0.5], [1, 215, 385, 1, 0.6, 0.5]] },
    b: { w: 118, h: 62, lobes: [[30, 30, 19], [58, 24, 21], [82, 36, 14], [44, 44, 10], [66, 46, 10]], plus: '<path d="M84 28C94 31 104 37 116 38C104 44 92 50 76 48Z"/>', vol: [[1, 290, 110, 0, 0.62, 0.5], [0, 300, 140, 0, 0.6, 0.5]] },
    c: { w: 74, h: 40, lobes: [[24, 22, 13], [44, 18, 15], [36, 28, 9]], plus: '<path d="M50 16C58 19 64 24 72 25C64 29 56 33 44 31Z"/>', vol: [[1, 300, 120, 0, 0.6, 0.5]] },
    d: { w: 196, h: 70, lobes: [[30, 44, 13], [52, 35, 17], [82, 29, 22], [114, 33, 19], [142, 41, 15], [164, 47, 10], [64, 50, 12], [98, 52, 13], [128, 53, 11]], plus: '<path d="M26 36C16 39 8 45 1 47C12 53 28 59 56 57Z"/><path d="M162 40C172 42 182 47 195 48C182 54 166 60 136 58Z"/>', vol: [[2, 240, 440, 1, 0.62, 0.5], [1, 300, 130, 0, 0.6, 0.5], [3, 235, 400, 1, 0.58, 0.5]] },
    pic1: { w: 46, h: 100, lobes: [], plus: '<path d="M2 100L8 52C10 36 14 20 19 9C21 3 27 3 29 9C34 22 37 38 38 54L43 100Z"/>', vol: [], fils: '<path d="M15 40l-2 20M27 30l2 18M33 62l2 22M11 74l-1 16"/>' },
    pic2: { w: 66, h: 80, lobes: [], plus: '<path d="M2 80L8 44C10 30 15 18 21 12C24 8 29 9 31 14L34 24C36 16 41 6 46 4C50 2 54 6 55 12C58 26 60 42 61 56L63 80Z"/>', vol: [], fils: '<path d="M17 34l-2 18M44 22l2 18M52 48l2 18M27 50l1 16"/>' },
  }, out = {};
  for (const k in D) { const n = D[k]; out[k] = { w: n.w, h: n.h, f: n.lobes.map(l => '<circle cx="' + l[0] + '" cy="' + l[1] + '" r="' + l[2] + '"/>').join('') + n.plus, s: n.vol.map(v => volute(n.lobes[v[0]][0], n.lobes[v[0]][1], n.lobes[v[0]][2], v[1], v[2], v[3], v[4], v[5])).join('') + (n.fils || '') }; }
  return out;
})();
const nuCorps = (u, ombre) => (ombre ? '<g class="nu-d">' + u.f + '</g>' : '') + '<g class="nu-o">' + u.f + '</g><g class="nu-f">' + u.f + '</g><g class="nu-s">' + u.s + '</g>';
const nuage = (n, cls) => '<svg class="nu' + (cls ? ' ' + cls : '') + '" viewBox="0 0 ' + NU[n].w + ' ' + NU[n].h + '" aria-hidden="true">' + nuCorps(NU[n], true) + '</svg>';
/* Fin de page : une mer de nuages ronds d'où sortent quelques pics, devant le soleil. Décor seulement. */
const FIN = (() => {
  const pose = (n, x, y, s, miroir, c) => '<g class="' + c + '" transform="translate(' + (miroir ? x + NU[n].w * s : x) + ' ' + y + ') scale(' + (miroir ? -s : s) + ' ' + s + ')">' + nuCorps(NU[n]) + '</g>';
  return '<svg class="fin" viewBox="0 0 412 132" aria-hidden="true"><circle class="fin-a" cx="300" cy="78" r="36"/>'
    + pose('pic1', 56, 30, 1, 0, 'roc loin') + pose('pic2', 84, 56, 1, 0, 'roc') + pose('pic1', 350, 42, 0.9, 1, 'roc') + pose('pic2', 232, 74, 0.8, 1, 'roc loin')
    + pose('d', 118, 76, 0.95, 1, 'nua') + pose('b', 296, 80, 1.05, 0, 'nua') + pose('a', -22, 74, 1.02, 0, 'nua')
    + pose('d', 196, 98, 1.15, 0, 'nua') + pose('c', 150, 100, 1.1, 1, 'nua') + pose('d', -70, 104, 1.1, 1, 'nua') + pose('b', 92, 112, 0.9, 1, 'nua') + '</svg>';
})();
/* Un état vide : un petit nuage et la phrase qui dit quoi faire. */
const vide = (txt, id) => '<div class="rien"' + (id ? ' id="' + id + '"' : '') + '>' + nuage('c') + '<p>' + txt + '</p></div>';
const fmtJ = (iso, o) => dateOf(iso).toLocaleDateString('fr-FR', o || { day: 'numeric', month: 'short' });
const fmtLong = iso => dateOf(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pl = (n, un, des) => n + ' ' + (n > 1 ? des : un);
const VIEWS = {}, ACTIONS = {}, CHANGES = {}, INPUTS = {}, FORMS = {}, SHEETS = {};
const VERSION = '2 janvier 2027 (eae82c08)';

/* ---------- État ---------- */
const S = { profile: null, plan: null, program: null, body: null, foods: null, coach: null, rang: null, days: {}, workouts: {} };
const TOP = ['profile', 'plan', 'program', 'body', 'foods', 'coach', 'rang'];
const UI = { tab: 'accueil', repas: 'journal', sport: 'seance', corps: 'suivi', jour: null, menuJour: null, plage: '3m', exo: null, cmpA: null, cmpB: null, top: false };
let SHEET = null, TODAY = isoOf(new Date()), TG = null, RANG = null, SERIES = null;
/* Hors de Claude, la page tourne comme une appli installée : données sur le téléphone, assistant par clé API personnelle. */
const AUTONOME = !(window.claude && typeof window.claude.use === 'function');
const Sync = { mode: 'boot', db: null, uid: null, key: 'local', synced: false, got: {}, late: false, err: null, saveErr: null, dirty: new Set(), hasMirror: false, timer: 0 };
const DEFAUT = {
  plan: () => ({ v: 1 }), program: () => ({ v: 1, push: [], pull: [], cardio: { type: 'Vélo', min: 20 } }),
  body: () => ({ v: 1, m: {}, b: {} }), foods: () => ({ v: 1, list: [] }), coach: () => ({ v: 1, chat: [] }), profile: () => ({ v: 1 }), rang: () => ({ v: 1, w: {} }),
};

/* ---------- Copie locale (affichage immédiat, saisies hors connexion) ---------- */
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; /* stockage indisponible ou plein */ } },
};
function resetState() { for (const k of TOP) S[k] = null; S.days = {}; S.workouts = {}; Sync.dirty = new Set(); }
function loadMirror(key) {
  const m = LS.get('fj1:' + key); if (!m || !m.S) return false;
  for (const k of TOP) S[k] = m.S[k] || null;
  S.days = m.S.days || {}; S.workouts = m.S.workouts || {}; Sync.dirty = new Set(m.dirty || []);
  return true;
}
let mirrorT = 0;
function saveMirror() {
  clearTimeout(mirrorT);
  mirrorT = setTimeout(() => {
    /* En ligne, la copie locale ne garde que les 70 derniers jours (le reste est dans la sauvegarde). Sur le téléphone seul, elle garde tout. */
    const local = Sync.mode === 'local', lim = addDays(TODAY, -70), days = {}, m = { days, workouts: S.workouts };
    for (const d of Object.keys(S.days)) if (local || d >= lim || Sync.dirty.has('days/' + d)) days[d] = S.days[d];
    for (const k of TOP) m[k] = S[k];
    const ok = LS.set('fj1:' + Sync.key, { S: m, dirty: [...Sync.dirty], t: Date.now() });
    LS.set('fj1:last', Sync.key);
    if (local && !ok !== (Sync.saveErr === 'plein')) { Sync.saveErr = ok ? null : 'plein'; banner(); }
  }, 250);
}

/* ---------- Sauvegarde en ligne : un espace privé par personne ---------- */
function getDoc(key) { return key.startsWith('days/') ? S.days[key.slice(5)] : key.startsWith('workouts/') ? S.workouts[key.slice(9)] : S[key]; }
function putDoc(key, v) {
  if (key.startsWith('days/')) { if (v == null) delete S.days[key.slice(5)]; else S.days[key.slice(5)] = v; }
  else if (key.startsWith('workouts/')) { if (v == null) delete S.workouts[key.slice(9)]; else S.workouts[key.slice(9)] = v; }
  else S[key] = v;
}
function refOf(key) {
  const base = 'data/users/' + Sync.uid;
  if (key.startsWith('days/')) return Sync.db.doc(base + '/journal').collection('days').doc(key.slice(5));
  if (key.startsWith('workouts/')) return Sync.db.doc(base + '/sport').collection('workouts').doc(key.slice(9));
  return Sync.db.collection(base).doc(key);
}

async function initSync() {
  const cl = window.claude;
  if (!cl || typeof cl.use !== 'function') { Sync.mode = 'local'; Sync.key = 'local'; Sync.hasMirror = loadMirror('local'); Sync.synced = true; afterSync(); return; }
  const last = LS.get('fj1:last');
  if (last && last !== 'local') { Sync.key = last; Sync.hasMirror = loadMirror(last); render(); }
  let db = null, user = null, id = null;
  try { [db, user] = await Promise.all([cl.use('db'), cl.use('user')]); } catch (e) { /* vue sans stockage */ }
  try { id = user ? await user.id() : null; } catch (e) { id = null; }
  if (!db || !id) {
    if (Sync.hasMirror && Sync.key !== 'local') { Sync.mode = 'miroir'; afterSync(); return; }
    Sync.mode = 'local'; Sync.key = 'local'; resetState(); Sync.hasMirror = loadMirror('local'); Sync.synced = true; afterSync(); return;
  }
  if (Sync.key !== id) { resetState(); Sync.key = id; Sync.hasMirror = loadMirror(id); }
  Sync.mode = 'cloud'; Sync.db = db; Sync.uid = id;
  try { subscribe(); } catch (e) { Sync.err = 'unavailable'; }
  banner(); render();
}

function subscribe() {
  const base = 'data/users/' + Sync.uid, db = Sync.db;
  Sync.timer = setTimeout(() => { if (!Sync.synced) { Sync.late = true; banner(); render(); } }, 10000);
  const fail = e => { Sync.err = (e && e.code) || 'unavailable'; clearTimeout(Sync.timer); banner(); render(); };
  db.collection(base).onSnapshot(snap => {
    const vus = new Set();
    for (const d of snap.docs) { vus.add(d.id); if (TOP.includes(d.id) && !Sync.dirty.has(d.id)) S[d.id] = clone(d.data()); }
    if (!snap.metadata.fromCache) { for (const k of TOP) if (!vus.has(k) && !Sync.dirty.has(k)) S[k] = null; got('root'); }
    changed();
  }, fail);
  db.doc(base + '/journal').collection('days').orderBy('date', 'desc').limit(70).onSnapshot(snap => {
    for (const d of snap.docs) if (!Sync.dirty.has('days/' + d.id)) S.days[d.id] = clone(d.data());
    if (!snap.metadata.fromCache) got('days');
    changed();
  }, fail);
  db.doc(base + '/sport').collection('workouts').orderBy('date', 'desc').limit(300).onSnapshot(snap => {
    const vus = new Set();
    for (const d of snap.docs) { vus.add(d.id); if (!Sync.dirty.has('workouts/' + d.id)) S.workouts[d.id] = clone(d.data()); }
    if (!snap.metadata.fromCache) { for (const id of Object.keys(S.workouts)) if (!vus.has(id) && !Sync.dirty.has('workouts/' + id)) delete S.workouts[id]; got('wk'); }
    changed();
  }, fail);
}
function got(k) {
  Sync.got[k] = true;
  if (Sync.got.root && Sync.got.days && Sync.got.wk && !Sync.synced) {
    Sync.synced = true; Sync.late = false; clearTimeout(Sync.timer);
    for (const key of Sync.dirty) planifier(key, 60);          // saisies faites hors connexion
    afterSync();
  }
}
function changed() { saveMirror(); scheduleRender(30); }
function afterSync() { banner(); saveMirror(); render(); }

/* Une écriture à la fois par document, regroupée après une courte pause. */
const WQ = {};
function planifier(key, delai) { const w = WQ[key] || (WQ[key] = { t: 0, busy: false, again: false, tries: 0 }); clearTimeout(w.t); w.t = setTimeout(() => envoyer(key), delai == null ? 500 : delai); }
async function envoyer(key) {
  const w = WQ[key]; if (!w || Sync.mode !== 'cloud' || !Sync.synced) return;
  if (w.busy) { w.again = true; return; }
  w.busy = true; w.again = false;
  try {
    const data = getDoc(key), ref = refOf(key);
    if (data == null) await ref.delete(); else await ref.set(clone(data));
    w.tries = 0;
    if (!w.again) { Sync.dirty.delete(key); saveMirror(); }
    if (Sync.saveErr && !Sync.dirty.size) { Sync.saveErr = null; banner(); }
  } catch (e) {
    const code = e && e.code;
    if (code === 'quota_exceeded') Sync.saveErr = 'quota';
    else if (code === 'revoked' || code === 'not_granted') Sync.err = code;
    else if (code === 'invalid_argument' || code === 'transform_error') Sync.saveErr = 'refus';
    else { w.tries++; if (w.tries <= 3) w.again = true; else Sync.saveErr = 'offline'; }
    banner();
  } finally {
    w.busy = false;
    if (w.again) planifier(key, w.tries ? [4000, 20000, 60000][w.tries - 1] + Math.random() * 1500 : 300);
  }
}
window.addEventListener('online', () => { if (Sync.mode !== 'cloud' || !Sync.synced) return; for (const k of Sync.dirty) { if (WQ[k]) WQ[k].tries = 0; planifier(k, 200); } });

function canWrite() { return Sync.mode === 'local' || (Sync.mode === 'cloud' && (Sync.synced || Sync.hasMirror)); }
/* Toute modification passe par ici : mise à jour immédiate à l'écran, puis sauvegarde. */
function mutate(key, fn, o) {
  if (!canWrite()) { toast(Sync.mode === 'miroir' ? 'Lecture seule : connexion à tes données impossible ici.' : 'Tes données se chargent. Réessaie dans un instant.'); return false; }
  let cur = getDoc(key);
  cur = cur ? clone(cur) : key.startsWith('days/') ? { date: key.slice(5), meals: {} } : key.startsWith('workouts/') ? { id: key.slice(9) } : DEFAUT[key]();
  const r = fn(cur);
  putDoc(key, r === null ? null : cur);
  if (Sync.mode === 'cloud') { Sync.dirty.add(key); if (Sync.synced) planifier(key); }
  saveMirror();
  if (key !== 'rang' && (key === 'body' || key === 'profile' || key.startsWith('days/') || key.startsWith('workouts/'))) majRang();
  if (!o || !o.quiet) scheduleRender(o && o.wait ? 90 : 0);
  return true;
}
/* Barème changé : les XP déjà gagnés sont figés une fois dans le registre, sans attendre, pour que la saisie suivante compte déjà au nouveau barème. */
function figerXp() {
  if (!RANG || RANG.aJour || !S.profile || !canWrite() || (Sync.mode === 'cloud' && !Sync.synced)) return;
  const et = RANG;
  if (mutate('rang', r => { r.v = 1; r.w = et.w; r.b = et.acquis; r.r = REGLES_XP; }, { quiet: true })) RANG = rangEtat(S, TODAY);
}
/* Registre du rang : mis à jour après une saisie, jamais au simple chargement (sauf pour figer les XP acquis, ci-dessus). */
let rangT = 0;
function majRang() {
  clearTimeout(rangT);
  rangT = setTimeout(() => {
    if (!S.profile || !canWrite() || (Sync.mode === 'cloud' && !Sync.synced)) return;
    const jr = S.days && S.days[TODAY], cp = TG && jr && totalJour(jr).n > 0 ? cibleJour(TG, typeOf(TODAY)).p : null;
    if (cp && jr.pc !== cp) mutate('days/' + TODAY, day => { day.pc = cp; }, { quiet: true });      // la cible de protéines du jour reste notée avec lui : les XP d'un jour passé ne bougent plus
    const et = rangEtat(S, TODAY), w = et.w, e0 = (S.rang && S.rang.e) || null, e = TG ? registreEau(serieEau(S.days, TODAY, cibleEau, e0, tousLesJours()), e0) : e0;
    // barème changé : les XP déjà gagnés sont figés une fois (r.b), puis tout se compte au nouveau barème
    if (!et.aJour || JSON.stringify(w) !== JSON.stringify((S.rang && S.rang.w) || {}) || JSON.stringify(e) !== JSON.stringify(e0)) mutate('rang', r => { r.v = 1; r.w = w; if (e) r.e = e; if (r.r !== REGLES_XP) { r.b = et.acquis; r.r = REGLES_XP; } }, { quiet: true });
  }, 1200);
}

function banner() {
  let t = '';
  if (Sync.mode === 'miroir') t = 'Connexion à tes données impossible dans cette vue. Tu vois la dernière copie gardée sur cet appareil, en lecture seule.';
  else if (Sync.err) t = 'La sauvegarde en ligne s’est interrompue. Tes dernières saisies restent sur cet appareil : rouvre l’application pour reprendre.';
  else if (Sync.saveErr === 'quota') t = 'Espace de sauvegarde plein : les nouvelles saisies ne s’enregistrent plus en ligne.';
  else if (Sync.saveErr === 'refus') t = 'Cette vue ne peut pas enregistrer tes saisies en ligne.';
  else if (Sync.saveErr === 'offline') t = 'Hors connexion : tes saisies sont gardées sur cet appareil et partiront au retour du réseau.';
  else if (Sync.saveErr === 'plein') t = 'Le stockage de ce téléphone est plein ou bloqué : tes dernières saisies risquent de ne pas être gardées. Exporte tes données depuis les réglages.';
  else if (Sync.late && !Sync.synced) t = Sync.hasMirror ? 'Tes données mettent du temps à arriver. Ce que tu vois date peut-être de ta dernière visite.' : 'Tes données mettent du temps à arriver. Vérifie ta connexion.';
  const b = $('#banner'); b.textContent = t; b.hidden = !t;
}

/* ---------- Claude dans la page (lecture de photos, coach) ---------- */
const AI = { fn: null, lim: null, off: false };
async function initAI() {
  if (AUTONOME) { AI.fn = Cle.get() ? clientApi() : null; AI.lim = AI.fn ? { images: { maxCount: 4 } } : null; AI.off = false; if (AI.fn) majModeles(false); scheduleRender(); return; }
  try { const s = window.claude && window.claude.use ? await window.claude.use('sample') : null; if (!s) return; AI.fn = s; try { AI.lim = await s.limits(); } catch (e) { AI.lim = null; } scheduleRender(); }
  catch (e) { /* pas d'assistant dans cette vue */ }
}
const aiOk = () => !!AI.fn && !AI.off;
const aiImg = () => aiOk() && !!(AI.lim && AI.lim.images);
/* Lecture d'images et estimations : même appel dans Claude et sur le téléphone. `cote` réduit la photo avant l'envoi. */
async function aiJson(prompt, o) {
  o = o || {}; const p = { signal: o.signal };
  if (o.images && o.images.length) { const c = o.cote || (AUTONOME ? 1568 : 0); p.images = c ? await Promise.all(o.images.map(b => reduire(b, c))) : o.images; }
  return AI.fn.json(prompt, p);
}
async function reduire(blob, cote) {
  let bmp;
  try { bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { try { bmp = await createImageBitmap(blob); } catch (e2) { throw { code: 'image_rejected' }; } }
  const k = Math.min(1, cote / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h); if (bmp.close) bmp.close();
  return await new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko({ code: 'image_rejected' })), 'image/jpeg', 0.86));
}

/* ---------- Sur le téléphone : appels directs à l'API de Claude, avec la clé de la personne ----------
   La clé n'est écrite que dans le stockage de cet appareil. Elle n'apparaît ni dans le code ni dans le dépôt. */
const API = { url: 'https://api.anthropic.com/v1/', version: '2026-10-21', secours: { precis: ['claude-sonnet-5-6', 'Claude Sonnet'], eco: ['claude-haiku-5-5', 'Claude Haiku'] } };
const Cle = {
  get() { try { return localStorage.getItem('fj1:cle') || ''; } catch (e) { return ''; } },
  set(v) { try { if (v) localStorage.setItem('fj1:cle', v); else localStorage.removeItem('fj1:cle'); return true; } catch (e) { return false; } },
};
const apiEntetes = cle => ({ 'content-type': 'application/json', 'x-api-key': cle, 'anthropic-version': API.version, 'anthropic-dangerous-direct-browser-access': 'true' });
async function apiErreur(r) {
  let m = ''; try { const j = await r.json(); m = String((j && j.error && j.error.message) || ''); } catch (e) { /* corps illisible */ }
  const d = m.replace(/\s+/g, ' ').trim().slice(0, 200), avec = code => (d ? { code, detail: d } : { code });      // la réponse de l'API, pour que la personne sache à quoi s'en tenir
  if (r.status === 401) return { code: /^CORS requests are not allowed/i.test(m) ? 'navigateur_bloque' : 'cle_invalide' };
  if (r.status === 400 && /credit balance/i.test(m)) return avec('credit');                    // solde de crédits prépayés à zéro
  if (r.status === 402) return avec('facturation');                                            // paiement ou facturation à régler
  if (r.status === 400 && /spend limit|usage limit/i.test(m)) return avec('plafond');           // limite de dépense réglée dans la console
  if (r.status === 400 && /credit|billing/i.test(m)) return avec('credit');
  if (r.status === 403) return avec('cle_refusee');
  if (r.status === 404) return { code: 'modele' };
  if (r.status === 413 || (r.status === 400 && /image/i.test(m))) return { code: 'image_rejected' };
  if (r.status === 429) return avec('rate_limited');
  return avec('service');
}
const reseau = e => (e && e.code ? e : e && e.name === 'AbortError' ? { code: 'cancelled' } : { code: 'hors_ligne' });
/* Les modèles changent avec le temps : on demande la liste à l'API et on garde le plus récent de chaque gamme. */
async function listerModeles(cle) {
  let r; try { r = await fetch(API.url + 'models?limit=100', { headers: apiEntetes(cle) }); } catch (e) { throw reseau(e); }
  if (!r.ok) throw await apiErreur(r);
  const j = await r.json(), out = { t: Date.now() };
  for (const m of (j && j.data) || []) {
    if (!m || (m.lifecycle && m.lifecycle !== 'active')) continue;
    const cap = m.capabilities || {}, niveau = m.line === 'sonnet' ? 'precis' : m.line === 'haiku' ? 'eco' : null;
    if (!niveau || out[niveau] || (cap.image_input && cap.image_input.supported === false)) continue;
    out[niveau] = { id: String(m.id), nom: String(m.display_name || m.id).slice(0, 40), effort: !!(cap.effort && cap.effort.low && cap.effort.low.supported) };
  }
  return out;
}
async function majModeles(force) {
  const vu = LS.get('fj1:modeles');
  if (!force && vu && Date.now() - (vu.t || 0) < 7 * 864e5) return vu;
  try { const m = await listerModeles(Cle.get()); LS.set('fj1:modeles', m); return m; } catch (e) { if (force) throw e; return vu; }
}
function niveauIA() { return (LS.get('fj1:ia') || {}).niveau === 'eco' ? 'eco' : 'precis'; }
function modeleCourant() { const n = niveauIA(), m = (LS.get('fj1:modeles') || {})[n]; return m && m.id ? m : { id: API.secours[n][0], nom: API.secours[n][1], effort: true }; }
async function apiMessage(corps, o, retente) {
  const cle = Cle.get(); if (!cle) throw { code: 'cle_invalide' };
  const m = modeleCourant(), body = Object.assign({ model: m.id, max_tokens: 6000 }, corps);
  delete body.effort;
  if (m.effort && corps.effort) body.output_config = { effort: corps.effort };     // la réflexion compte dans max_tokens et se paie comme la réponse
  let r; try { r = await fetch(API.url + 'messages', { method: 'POST', headers: apiEntetes(cle), body: JSON.stringify(body), signal: o && o.signal }); } catch (e) { throw reseau(e); }
  if (r.ok) return r;
  const err = await apiErreur(r);
  if (err.code === 'modele' && !retente) { try { await majModeles(true); } catch (e) { throw err; } return apiMessage(corps, o, true); }
  throw err;
}
async function lireFlux(r, onText) {
  const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = null;
  for (;;) {
    const { done, value } = await rd.read(); if (done) break;
    buf = (buf + dec.decode(value, { stream: true })).replace(/\r\n/g, '\n');
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const bloc = buf.slice(0, i); buf = buf.slice(i + 2);
      for (const ligne of bloc.split('\n')) {
        if (!ligne.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(ligne.slice(5).trim()); } catch (e) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { text += ev.delta.text; if (onText) onText({ text }); }
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === 'error') throw { code: 'service', text };
      }
    }
  }
  return { text, stop };
}
const base64De = blob => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1] || ''); f.onerror = () => ko({ code: 'image_rejected' }); f.readAsDataURL(blob); });
function clientApi() {
  /* Même forme que l'assistant fourni par Claude : fn(tours, {onText, signal}) et fn.json(consigne, {images, signal}). */
  const fn = async (input, o) => {
    o = o || {}; const tours = [];
    for (const t of typeof input === 'string' ? [{ role: 'user', content: input }] : input) {     // deux tours de suite du même côté sont réunis
      const d = tours[tours.length - 1]; if (d && d.role === t.role) d.content += '\n\n' + t.content; else tours.push({ role: t.role, content: String(t.content) });
    }
    const r = await apiMessage({ messages: tours, stream: true, max_tokens: 3000, effort: 'low' }, o);    // conversation courte : effort bas, réponse rapide
    let res; try { res = await lireFlux(r, o.onText); } catch (e) { throw reseau(e); }
    if (res.stop === 'refusal') throw { code: 'refused', text: res.text };
    return { text: res.text, truncated: res.stop === 'max_tokens' };
  };
  fn.json = async (prompt, o) => {
    o = o || {}; const content = [];
    for (const b of o.images || []) content.push({ type: 'image', source: { type: 'base64', media_type: /^image\/(png|gif|webp)$/.test(b.type) ? b.type : 'image/jpeg', data: await base64De(b) } });
    content.push({ type: 'text', text: prompt });
    const r = await apiMessage({ messages: [{ role: 'user', content }] }, o);
    let j; try { j = await r.json(); } catch (e) { throw reseau(e); }
    if (j.stop_reason === 'refusal') throw { code: 'refused' };
    const txt = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), a = txt.indexOf('{'), z = txt.lastIndexOf('}');
    if (a < 0 || z <= a) throw { code: 'invalid_json' };
    try { return JSON.parse(txt.slice(a, z + 1)); } catch (e) { throw { code: 'invalid_json' }; }
  };
  return fn;
}

function aiErr(e) {
  const c = e && e.code, det = e && e.detail ? ' Réponse de l’API : « ' + e.detail + ' »' : '';
  if (c === 'cle_invalide') return 'Ta clé API n’est pas acceptée. Vérifie-la dans les réglages.';
  if (c === 'cle_refusee') return 'Cette clé API n’a pas le droit d’utiliser ce modèle. Vérifie-la dans la console Claude.' + det;
  if (c === 'navigateur_bloque') return 'Ton compte API refuse les appels faits depuis un navigateur. Ce réglage se change dans la console Claude.';
  if (c === 'credit') return 'L’API de Claude refuse la demande : le solde de crédits du compte de ta clé est à zéro. Ce solde est à part de ton abonnement Claude. Il se consulte et se recharge dans la console Claude, page Billing.' + det;
  if (c === 'facturation') return 'L’API de Claude signale un problème de paiement sur le compte de ta clé. Vérifie la page Billing de la console Claude.' + det;
  if (c === 'plafond') return 'Le compte de ta clé a atteint la limite de dépense réglée dans la console Claude.' + det;
  if (c === 'hors_ligne') return 'Pas de connexion. Réessaie quand le réseau revient.';
  if (c === 'modele') return 'Ce modèle n’est plus proposé. Ouvre les réglages pour actualiser la liste.';
  if (c === 'service') return 'Le service ne répond pas. Réessaie dans un instant.' + det;
  if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(c)) { AI.off = true; scheduleRender(); return 'L’assistant n’est pas disponible dans cette vue.'; }
  if (c === 'images_unavailable') { if (AI.lim) AI.lim.images = null; return 'La lecture d’images n’est pas disponible ici. Saisis les valeurs à la main.'; }
  if (c === 'rate_limited') return (e.reason === 'usage_limit' ? 'Tu as atteint ta limite d’utilisation de Claude. Réessaie plus tard.' : 'Trop de demandes à la fois, ou plafond mensuel du compte atteint. Réessaie dans un instant.') + det;
  if (c === 'session_expired') return 'Ta session a expiré. Reconnecte-toi à Claude puis réessaie.';
  if (c === 'image_rejected') return 'Cette image n’est pas lisible. Essaie une photo plus nette ou une capture d’écran.';
  if (c === 'refused') return 'Claude n’a pas pu traiter cette demande. Reformule-la.';
  if (c === 'invalid_json') return 'La lecture n’a pas abouti. Réessaie, ou saisis les valeurs à la main.';
  if (c === 'cancelled') return '';
  return 'Le service ne répond pas. Réessaie dans un instant.';
}

/* ---------- Rendu ---------- */
const TABS = [['accueil', 'Accueil', 'house'], ['repas', 'Repas', 'utensils'], ['sport', 'Sport', 'dumbbell'], ['corps', 'Corps', 'aura'], ['coach', 'Coach', 'message-circle']];
/* Un caractère japonais en filigrane par rubrique : maintenant, manger, s'entraîner, corps, maître. Décor seulement. */
const KANJI = { accueil: '今', repas: '食', sport: '鍛', corps: '体', coach: '師' };
let rT = 0, rPending = false;
function scheduleRender(ms) { clearTimeout(rT); rT = setTimeout(render, ms || 0); }
function typing() { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox' && $('#view').contains(a); }
document.addEventListener('focusout', () => { if (rPending) scheduleRender(140); });
/* Règle de la maison : rien ne bouge à l'écran entre l'appui et le relâché d'un doigt. Après une saisie, le rendu attend donc la fin du geste. */

function chrome(on) {
  $('#tabs').hidden = !on; $('#gear').hidden = !on;
  const rb = $('#rangbtn'), kj = $('#kanji'), ci = $('#ciel');
  if (ci && !ci.firstChild) { ci.innerHTML = nuage('b') + nuage('c'); $('#fin').innerHTML = FIN; }          // le ciel de l'en-tête et la fin de page, posés une fois
  $('.bar').classList.toggle('nu', !on);
  if (!on) { $('#title').textContent = 'Rang S'; $('#subtitle').textContent = ''; rb.hidden = true; kj.textContent = '力'; return; }
  const t = TABS.find(x => x[0] === UI.tab) || TABS[0];
  $('#title').textContent = UI.tab === 'accueil' && S.profile.prenom ? 'Bonjour ' + S.profile.prenom : t[1];
  $('#subtitle').textContent = UI.tab === 'accueil' ? cap(fmtLong(TODAY)) : '';
  kj.textContent = KANJI[UI.tab] || '';
  rb.hidden = !RANG;
  if (RANG) { rb.className = 'rkb r-' + RANG.lettre; rb.innerHTML = xpJauge(RANG); rb.setAttribute('aria-label', xpLabel(RANG) + '. Voir le détail'); }
  for (const b of $$('#tabs button')) { if (b.dataset.tab === UI.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
}
/* Passage de rang : un message et le tampon qui claque, sans rien ouvrir sous le doigt. */
let NIVEAU = null;      // passage de rang à fêter dès qu'aucune feuille n'occupe l'écran
function suiviRang() {
  if (!RANG || Sync.mode === 'miroir' || (Sync.mode === 'cloud' && !Sync.synced)) return;
  const k = 'fj1:rangvu:' + Sync.key, vu = LS.get(k);
  if (vu == null || RANG.idx < vu) { LS.set(k, RANG.idx); return; }
  if (RANG.idx > vu) { LS.set(k, RANG.idx); NIVEAU = { de: vu, a: RANG.idx }; }
}
/* Un rang gagné s'annonce par sa scène, avec trois petites vibrations puis une longue au moment où le nouveau tampon tombe (téléphones qui vibrent). */
/* Séries : jours d'eau et semaines de sport à la suite. La cible d'eau d'un jour passé est celle notée ce jour-là, sinon celle de son type de journée.
   Dans Claude, seuls les 70 derniers jours du journal sont chargés : au-delà, le registre gardé avec le rang prend le relais. */
const cibleEau = d => cibleJour(TG, typeOf(d)).eau;
const tousLesJours = () => Sync.mode !== 'cloud' || Object.keys(S.days).length < 70;
/* Une série qui grandit s'annonce une fois : son compteur saute et un message passe. Rien au chargement, rien quand elle baisse. */
const serieFete = {};
function suiviSeries() {
  if (!SERIES || Sync.mode === 'miroir' || (Sync.mode === 'cloud' && !Sync.synced)) return;
  const k = 'fj1:serievu:' + Sync.key, vu = LS.get(k), a = [SERIES.eau.n, SERIES.sport.n];
  if (!Array.isArray(vu)) { LS.set(k, a); return; }
  if (a[0] > vu[0]) { serieFete.eau = true; toast(a[0] === 1 ? 'Série d’eau lancée' : 'Série d’eau : ' + a[0] + ' jours de suite'); }
  if (a[1] > vu[1]) { serieFete.sport = true; toast(a[1] === 1 ? 'Série de sport lancée' : 'Série de sport : ' + a[1] + ' semaines de suite'); }
  if (a[0] !== vu[0] || a[1] !== vu[1]) LS.set(k, a);
}
function feterRang() {
  if (!NIVEAU || SHEET || !RANG) return;
  if (retourEnCours) { setTimeout(feterRang, 120); return; }          // la feuille d'avant remonte encore l'historique : ouvrir la scène maintenant pourrait la refermer aussitôt
  const n = NIVEAU; NIVEAU = null;
  clearTimeout(toastT); $('#toast').classList.remove('on');          // un message en cours (« Ajouté au journal ») ne doit pas couvrir la scène
  openSheet('niveau', n);
  try { if (navigator.vibrate && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate([25, 150, 25, 150, 25, 325, 110 + 30 * n.a]); } catch (e) { /* pas de vibreur */ }
}

function render() {
  if (typing()) { rPending = true; return; }
  rPending = false; TODAY = isoOf(new Date());
  const v = $('#view'), sc = $('#scroll');
  if (!S.profile) {
    chrome(false);
    const attente = Sync.mode === 'boot' || (Sync.mode === 'cloud' && !Sync.synced && !Sync.err);
    v.innerHTML = attente ? '<div class="load"><i></i><p>Chargement de tes données…</p></div>' : Sync.mode === 'miroir' || Sync.err ? '<p class="empty">Impossible de charger tes données pour l’instant. Rouvre l’application depuis Claude.</p>' : viewBienvenue();
    return;
  }
  TG = computeTargets(S.profile, S.body, TODAY);
  RANG = TG ? rangEtat(S, TODAY) : null; figerXp(); suiviRang(); suiviXp();
  SERIES = RANG ? { eau: serieEau(S.days, TODAY, cibleEau, (S.rang || {}).e, tousLesJours()), sport: serieSport(RANG.w, TODAY) } : null; suiviSeries();
  chrome(true);
  const y = sc.scrollTop;
  v.innerHTML = TG ? VIEWS[UI.tab]() : '<p class="empty">Il manque une pesée pour calculer tes cibles.</p><button class="btn" data-a="mesure">Noter une pesée</button>';
  mount(v);
  if (!ecVu) { ecVu = true; setTimeout(ecAJour, 0); }
  heureVu = heureSigne();
  sc.scrollTop = UI.top ? 0 : y; UI.top = false;
  renderRest();
  feterRang();
  if (AUTONOME) RAPPELS.noter();
}
function mount(root) {
  for (const el of $$('[data-tape]', root)) mountTape(el);
  for (const el of $$('[data-chart]', root)) { const f = CHARTS[el.dataset.chart]; if (f) f(el); }
}
let rsT = 0;
window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { if (!typing()) mount($('#view')); }, 200); });

function go(tab) {
  UI.top = true;
  if (AUTONOME) { try { history.replaceState(history.state, '', '#' + tab); } catch (e) { /* adresse non modifiable */ } UI.tab = tab; render(); return; }      // appli installée : les rubriques n'empilent pas d'historique
  if (location.hash.replace('#', '') === tab) { UI.tab = tab; render(); return; }
  try { location.hash = tab; } catch (e) { UI.tab = tab; render(); }
  setTimeout(() => { if (UI.tab !== tab) { UI.tab = tab; render(); } }, 80);      // si la vue ne transmet pas le changement d'ancre
}
window.addEventListener('hashchange', () => { const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h) && h !== UI.tab) { UI.tab = h; UI.top = true; if (SHEET) closeSheet(true, true); render(); } });
ACTIONS.go = el => { if (el.dataset.sub) UI[el.dataset.tab] = el.dataset.sub; go(el.dataset.tab); };
ACTIONS.sub = el => { UI[el.dataset.k] = el.dataset.v; render(); };

/* ---------- Feuilles, messages ---------- */
/* Appli installée : le bouton Retour du téléphone ferme la feuille ouverte au lieu de quitter l'appli. */
let retourFeuille = false, retourEnCours = false;      // retourEnCours : l'appli vient de demander un retour d'historique, qui n'est pas encore arrivé
function openSheet(name, p) {
  SHEET = Object.assign({ name }, p || {}); renderSheet();
  if (AUTONOME && !retourFeuille) { try { history.pushState({ feuille: 1 }, ''); retourFeuille = true; } catch (e) { /* historique indisponible */ } }
}
function closeSheet(silent, parRetour) {
  if (!SHEET) return;
  if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } }
  if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } }
  SHEET = null; renderSheet(); if (!silent) scheduleRender();
  if (!retourFeuille) return;
  if (parRetour) retourFeuille = false;
  else setTimeout(() => { if (!SHEET && retourFeuille) { retourFeuille = false; retourEnCours = true; setTimeout(() => { retourEnCours = false; }, 600); try { history.back(); } catch (e) { retourEnCours = false; } } }, 0);    // sauf si une autre feuille s'est ouverte entre-temps
}
window.addEventListener('popstate', () => { retourEnCours = false; if (retourFeuille && SHEET) closeSheet(false, true); else if (!SHEET) retourFeuille = false; });
function renderSheet() {
  const root = $('#sheets'), old = $('.sheet-b', root), y = old && root.dataset.n === (SHEET && SHEET.name + (SHEET.etape || '')) ? old.scrollTop : 0;
  if (!SHEET || !SHEETS[SHEET.name]) { root.innerHTML = ''; root.dataset.n = ''; return; }
  const c = SHEETS[SHEET.name](SHEET);
  root.dataset.n = SHEET.name + (SHEET.etape || '');
  root.innerHTML = '<div class="scrim" data-a="close"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(c.t) + '"><header class="sheet-h">'
    + (c.back ? '<button class="ibtn" data-a="' + c.back + '" aria-label="Retour">' + ic('chevron-left') + '</button>' : '')
    + '<h2>' + esc(c.t) + '</h2><button class="ibtn" data-a="close" aria-label="Fermer">' + ic('x') + '</button></header><div class="sheet-b">' + c.h + '</div>'
    + (c.f ? '<footer class="sheet-f">' + c.f + '</footer>' : '') + '</section>';
  mount(root);
  const nb = $('.sheet-b', root); if (nb) nb.scrollTop = y;
}
ACTIONS.close = () => closeSheet();
let toastT = 0;
/* Éclat d'impact au centre d'un bouton qu'on vient de valider. La position est lue tout de suite : le bouton peut être redessiné ensuite. */
function eclat(el, couleur) {
  try {
    if (!el || !el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(); if (!r.width) return;
    const e = document.createElement('i'); e.className = 'eclat'; e.setAttribute('aria-hidden', 'true');
    e.style.left = (r.left + r.width / 2) + 'px'; e.style.top = (r.top + r.height / 2) + 'px'; if (couleur) e.style.setProperty('--ec', couleur);
    document.body.appendChild(e); setTimeout(() => e.remove(), 700);
  } catch (e) { /* décor seulement */ }
}
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), clamp(1200 + String(t).length * 50, 2600, 6000)); }      // un message plus long reste plus longtemps
/* Horaires des repas : l'heure qu'il est, où en sont les repas d'aujourd'hui, et la ligne à afficher sous un repas prévu. */
const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
const etatDuJour = d => (d === TODAY && S.profile ? etatRepas(S.days[d], planJour(d), heuresDe(S.profile), nowMin()) : null);
const quandLigne = e => { const q = e ? quandRepas(e, nowMin()) : null; return q ? '<span class="quand q-' + q.ton + '" data-s="' + e.s + '">' + ic('clock', 's') + '<span>' + esc(q.t) + '</span></span>' : ''; };
/* La cible d'eau gardée avec la journée en cours (pour la série, une fois le jour passé) suit le réglage et le type de journée du moment. */
let ecVu = false;
function ecAJour() { const j = S.days && S.days[TODAY]; if (S.profile && TG && j && j.eau > 0 && j.ec !== cibleEau(TODAY) && canWrite()) mutate('days/' + TODAY, day => { day.ec = cibleEau(TODAY); }, { quiet: true }); }
/* Journée décalée par un repas tardif : la suite prévue, en une note. */
const NOMS_REPAS = { pdj: 'petit-déjeuner', dej: 'déjeuner', col: 'collation', din: 'dîner' };
const decaleNote = er => { const t = planTexte(er, NOMS_REPAS); return t ? '<p class="decale">' + ic('clock', 's') + '<span>' + esc(t) + '</span></p>' : ''; };
/* L'heure avance : chaque minute, les lignes d'horaire se mettent à jour sur place. L'écran n'est redessiné que si un repas change d'état
   (le délai est écoulé, l'heure limite est passée), et jamais pendant un geste : rien ne bouge sous le doigt. */
const heureSigne = () => { const er = etatDuJour(TODAY); return er ? SLOTS.map(s => (er.slots[s] || {}).etat).join() + '>' + er.prochain + '>' + planTexte(er, NOMS_REPAS) : ''; };
const heureVue = () => !SHEET && !!S.profile && !!TG && (UI.tab === 'accueil' || (UI.tab === 'repas' && UI.repas === 'journal' && !UI.jour));
let heureVu = '', doigt = false, defile = 0, heureT = 0;
function heureTic() {
  clearTimeout(heureT);
  if (document.hidden || !heureVue()) return;
  const er = etatDuJour(TODAY); if (!er) return;
  if (heureSigne() !== heureVu) { if (doigt || typing() || Date.now() - defile < 600) heureT = setTimeout(heureTic, 1500); else scheduleRender(); return; }
  const now = nowMin();
  for (const el of document.querySelectorAll('#view .quand[data-s]')) { const q = quandRepas(er.slots[el.dataset.s], now); if (q && el.lastChild) el.lastChild.textContent = q.t; }
}
/* Demande de confirmation, dans la page. */
function confirmer(t, texte, oui, cb) { openSheet('confirm', { t, texte, oui, cb }); }
SHEETS.confirm = s => ({ t: s.t, h: '<p style="padding:10px 0">' + esc(s.texte) + '</p>', f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="confirm-oui">' + esc(s.oui) + '</button>' });
ACTIONS['confirm-oui'] = () => { const cb = SHEET && SHEET.cb; closeSheet(true); if (cb) cb(); scheduleRender(); };

/* ---------- Petits composants ---------- */
const fld = (id, label, val, o) => { o = o || {}; return '<div class="f"><label for="' + id + '">' + label + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + (o.type || 'text') + '"' + (o.mode ? ' inputmode="' + o.mode + '"' : '') + ' value="' + esc(val == null ? '' : val) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.max ? ' max="' + o.max + '"' : '') + (o.min ? ' min="' + o.min + '"' : '') + (o.list ? ' list="' + o.list + '"' : '') + (o.c ? ' data-c="' + o.c + '"' : '') + (o.i ? ' data-i="' + o.i + '"' : '') + ' autocomplete="off">' + (o.hint ? '<span class="hint">' + o.hint + '</span>' : '') + '</div>'; };
const sel = (id, label, val, opts, c) => '<div class="f"><label for="' + id + '">' + label + '</label><select class="in" id="' + id + '" name="' + id + '"' + (c ? ' data-c="' + c + '"' : '') + '>' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></div>';
const seg = (k, opts) => '<div class="seg" role="group">' + opts.map(o => '<button data-a="sub" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (UI[k] === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
const TON = { ok: ['circle-check', 't-ok'], info: ['info', 't-info'], warn: ['triangle-alert', 't-warn'], crit: ['circle-alert', 't-crit'] };
const pill = (ton, txt) => '<span class="pill ' + TON[ton][1] + '">' + ic(TON[ton][0]) + esc(txt) + '</span>';
/* Exemples affichés entre parenthèses sous chaque famille de nutriments, pour savoir de quoi on parle. */
const EX_MACRO = { 'Protéines': 'viande, œufs, yaourt, whey', 'Glucides': 'pain, riz, pâtes, fruits', 'Lipides': 'huile, beurre, fromage, noix' };
function meterRow(label, val, cible, unit, color) {
  const pct = cible ? clamp(val / cible * 100, 0, 100) : 0;
  return '<div class="mrow"><div class="mrow-h"><span><i class="sw" style="background:' + color + '"></i>' + label + (EX_MACRO[label] ? '<small class="ex">(' + EX_MACRO[label] + ')</small>' : '') + '</span><span class="num"><b>' + nf(Math.round(val)) + '</b> sur ' + nf(cible) + ' ' + unit + '</span></div>'
    + '<span class="meter" style="--c:' + color + ';--v:' + pct.toFixed(1) + '" role="img" aria-label="' + label + ' : ' + nf(Math.round(val)) + ' sur ' + nf(cible) + ' ' + unit + '"><i></i></span></div>';
}
function typeOf(d) { const dd = S.days[d]; return (dd && dd.type) || (S.profile.jours || {})[jourKey(d)] || 'repos'; }
function planJour(d) { const t = typeOf(d), day = S.days[d] || {}; return appliquerAj(buildDay(S.plan, jourKey(d), t, t === 'repos' ? TG.repos : TG.sport, day.sans), day.aj); }
function brouillon() { return Object.values(S.workouts).find(w => w && !w.done) || null; }

/* Résumé des apports : énergie restante, répartition, puis une jauge par macronutriment. */
function apports(tot, cj) {
  const reste = Math.round(cj.k - tot.k), pct = clamp(tot.k / cj.k * 100, 0, 100), haut = tot.k > cj.k * 1.1;
  let h = '<div class="energy"><p class="energy-n">';
  h += reste >= 0 ? '<b class="big num">' + nf(reste) + '</b><span>kcal restantes</span>' : '<b class="big num">' + nf(-reste) + '</b><span>kcal au-dessus de la cible</span>';
  h += '</p><p class="sub num">' + nf(Math.round(tot.k)) + ' mangées sur ' + nf(cj.k) + (haut ? ' ' + pill('warn', 'au-dessus de la cible') : '') + '</p>';
  h += '<span class="meter thick" style="--v:' + pct.toFixed(1) + (haut ? ';--c:var(--serious)' : '') + '" role="img" aria-label="Énergie : ' + nf(Math.round(tot.k)) + ' sur ' + nf(cj.k) + ' kcal"><i></i></span></div>';
  const kp = tot.p * 4, kg = tot.g * 4, kl = tot.l * 9, kt = kp + kg + kl;
  if (kt > 20) h += '<div class="split" role="img" aria-label="Répartition de l’énergie : protéines ' + Math.round(kp / kt * 100) + ' %, glucides ' + Math.round(kg / kt * 100) + ' %, lipides ' + Math.round(kl / kt * 100) + ' %">'
    + '<i style="flex:' + kp.toFixed(0) + ';background:var(--s1)"></i><i style="flex:' + kg.toFixed(0) + ';background:var(--s2)"></i><i style="flex:' + kl.toFixed(0) + ';background:var(--s3)"></i></div>';
  h += '<div class="mlist">' + meterRow('Protéines', tot.p, cj.p, 'g', 'var(--s1)') + meterRow('Glucides', tot.g, cj.g, 'g', 'var(--s2)') + meterRow('Lipides', tot.l, cj.l, 'g', 'var(--s3)') + '</div>';
  return h;
}
const litres = v => nf(v / 1000, 2).replace(/,?0+$/, '');
/* Les verres du jour. Avec une fourchette : les verres jusqu'au minimum, puis ceux qui mènent au plafond, en pointillé. Rien au-delà. */
function eauBloc(d, day, cj) {
  const ml = (day && day.eau) || 0, nMin = Math.round(cj.eau / 250), n = Math.round((cj.eauMax || cj.eau) / 250);
  let h = '<div class="water"><div class="mrow-h"><span>Eau</span><span class="num"><b>' + litres(ml) + ' L</b> sur ' + (cj.eauMax ? litres(cj.eau) + ' à ' + litres(cj.eauMax) : nf(cj.eau / 1000, 1)) + ' L</span></div><div class="glasses" role="group" aria-label="Verres d’eau de 25 cl">';
  for (let i = 1; i <= n; i++) h += '<button class="glass' + (i > nMin ? ' plus' : '') + '" data-a="eau" data-d="' + d + '" data-n="' + i + '" aria-pressed="' + (ml >= i * 250) + '" aria-label="' + i + ' verre' + (i > 1 ? 's' : '') + (i > nMin ? ', au-delà du minimum' : '') + '"></button>';
  return h + '</div><span class="hint">Un verre vaut 25 cl. Touche le dernier verre plein pour le retirer.' + (cj.eauMax ? ' Objectif atteint dès ' + litres(cj.eau) + ' L ; les verres en pointillé mènent à ' + litres(cj.eauMax) + ' L, ton plafond.' + (cj.sport ? ' Jour de séance : vise plutôt le haut de la fourchette.' : '') : '') + '</span></div>';
}
function suppBloc(d, day, tot) {
  const sv = S.profile.suivi || {}; if (!sv.whey && !sv.crea) return '';
  let h = '<div class="supp">';
  if (sv.crea) h += '<button class="chip" data-a="crea" data-d="' + d + '" aria-pressed="' + !!(day && day.crea) + '">' + (day && day.crea ? ic('check', 's') : '') + 'Créatine prise</button>';
  if (sv.whey) h += '<button class="chip" data-a="whey" data-d="' + d + '">' + ic('plus', 's') + 'Whey' + (tot.whey ? ' (' + nf(tot.whey, tot.whey % 1 ? 1 : 0) + ' aujourd’hui)' : '') + '</button>';
  return h + '</div>';
}
ACTIONS.eau = el => { const d = el.dataset.d, n = +el.dataset.n; let plus = false; mutate('days/' + d, day => { const cur = day.eau || 0; day.eau = cur === n * 250 ? (n - 1) * 250 : n * 250; plus = day.eau > cur; day.ec = cibleEau(d); }); if (plus) eclat(el, 'var(--blue)'); };      // ec : la cible de ce jour-là, gardée pour la série
ACTIONS.crea = el => mutate('days/' + el.dataset.d, day => { day.crea = !day.crea; });
ACTIONS.whey = el => { const f = F.whey; mutate('days/' + el.dataset.d, day => { day.meals = day.meals || {}; (day.meals.extra = day.meals.extra || []).push({ id: newId(), n: 'Whey (1 dose)', k: Math.round(f.k * 0.3), p: +(f.p * 0.3).toFixed(1), g: +(f.g * 0.3).toFixed(1), l: +(f.l * 0.3).toFixed(1), x: 1, w: 1 }); }); toast('Dose de whey ajoutée au journal'); };

/* ---------- Jauge d'aura : la règle graduée du poids et du tour de taille ----------
   Une bande sombre et penchée, cernée d'encre comme les titres, avec son ombre franche. Graduations claires, repères jaunes,
   étoile sur l'objectif. Le chemin parcouru se remplit d'énergie, de l'orange au jaune ; un recul se lit en hachures, sans éclat. */
let tapeVu = false, tapeN = 0;
const etoile = (cx, cy, R, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
function drawTape(el, o) {
  const id = 'tp' + (++tapeN), Wt = Math.max(240, el.clientWidth || 328), W = Wt - 5, top = 20, th = 44, bas = top + th, H = bas + 26, dx = 10, f = v => v.toFixed(1);
  const vals = [o.start, o.cur, o.goal].filter(v => v != null);
  let lo = Math.min(...vals), hi = Math.max(...vals); const span = Math.max(hi - lo, o.min || 2); const c = (lo + hi) / 2; lo = Math.min(lo, c - span / 2) - span * 0.1; hi = Math.max(hi, c + span / 2) + span * 0.1;
  const rev = o.goal != null && o.start != null ? o.goal < o.start : true;
  const X = v => (rev ? hi - v : v - lo) / (hi - lo) * W, px = W / (hi - lo);
  const pas = [0.1, 0.2, 0.5, 1, 2, 5, 10].find(p => p * px >= 5) || 10, gros = [1, 2, 5, 10, 20, 50].find(p => p * px >= 36) || 50;
  const xs = o.start != null ? X(o.start) : null, xc = o.cur != null ? X(o.cur) : null, xg = o.goal != null ? X(o.goal) : null;
  const forme = dx + ',' + top + ' ' + W + ',' + top + ' ' + (W - dx) + ',' + bas + ' 0,' + bas;
  const defs = '<clipPath id="' + id + 'c"><polygon points="' + forme + '"/></clipPath>'
    + '<linearGradient id="' + id + 'o" x1="0" x2="1"><stop offset="0" stop-color="#1f6ef2" stop-opacity="0"/><stop offset="1" stop-color="#1f6ef2" stop-opacity=".55"/></linearGradient>'
    + '<pattern id="' + id + 'd" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.5" cy="3.5" r="1.1" fill="#fff" opacity=".13"/></pattern>'
    + '<linearGradient id="' + id + 'f" x1="0" x2="1"><stop offset="0" stop-color="#ff6b1a"/><stop offset="1" stop-color="#ffd31a"/></linearGradient>'
    + '<pattern id="' + id + 's" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)"><rect width="5" height="16" fill="#fff" opacity=".28"/></pattern>'
    + '<pattern id="' + id + 'h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.4" height="7" fill="#fff" opacity=".3"/></pattern>';
  let g = '<polygon class="omb" points="' + forme + '" transform="translate(4,4)"/><polygon class="body" points="' + forme + '"/>', dans = '<rect x="0" y="' + top + '" width="' + W + '" height="' + th + '" fill="url(#' + id + 'o)"/><rect x="0" y="' + top + '" width="' + W + '" height="' + th + '" fill="url(#' + id + 'd)"/>';
  // le chemin parcouru : de l'énergie s'il rapproche de l'objectif, des hachures sinon
  const ecart = xs != null && xc != null && Math.abs(xs - xc) > 1, vers = ecart && xg != null && Math.sign(xc - xs) === Math.sign(xg - xs), anime = vers && !tapeVu;
  if (ecart) {
    const x1 = Math.min(xs, xc), l = Math.abs(xc - xs), y = bas - 15;
    dans += vers ? '<g class="fait" style="transform-origin:' + f(xs) + 'px 0;transform:scaleX(' + (anime ? 0 : 1) + ')"><rect x="' + f(x1) + '" y="' + y + '" width="' + f(l) + '" height="15" fill="url(#' + id + 'f)"/><rect x="' + f(x1) + '" y="' + y + '" width="' + f(l) + '" height="15" fill="url(#' + id + 's)"/><rect x="' + f(xc - 1.5) + '" y="' + (y - 3) + '" width="3" height="18" fill="#fff"/></g>'
      : '<rect x="' + f(x1) + '" y="' + y + '" width="' + f(l) + '" height="15" fill="url(#' + id + 'h)"/>';
  }
  g += '<g clip-path="url(#' + id + 'c)">' + dans + '</g>';
  for (let i = Math.ceil(lo / pas); i * pas <= hi; i++) {
    const v = +(i * pas).toFixed(2), x = X(v); if (x < dx + 2 || x > W - 3) continue;
    const maj = Math.abs(v / gros - Math.round(v / gros)) < 1e-6, mid = !maj && Math.abs(v * 2 / gros - Math.round(v * 2 / gros)) < 1e-6;
    g += '<line class="tk' + (maj ? ' M' : mid ? ' m' : '') + '" x1="' + f(x) + '" x2="' + f(x) + '" y1="' + (top + 1) + '" y2="' + (top + (maj ? 16 : mid ? 10 : 6)) + '"/>';
    if (maj && x > 16 && x < W - 16) g += '<text class="tn" x="' + f(x) + '" y="' + (top + 30) + '" text-anchor="middle">' + nf(v) + '</text>';
  }
  const nom = (x, t) => '<text class="ml" x="' + f(x) + '" y="' + (H - 3) + '" text-anchor="' + (x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle') + '">' + t + '</text>';
  const loin = xs != null && xg != null ? Math.abs(xs - xg) > 150 : true;
  if (xs != null && (loin || xg == null)) g += '<line class="mk" x1="' + f(xs) + '" x2="' + f(xs) + '" y1="' + (bas - 9) + '" y2="' + (bas + 6) + '"/><line class="mk in" x1="' + f(xs) + '" x2="' + f(xs) + '" y1="' + (bas - 9) + '" y2="' + (bas - 1.5) + '"/>' + nom(xs, 'Départ ' + nf(o.start, 1));
  if (xg != null) g += '<path class="star" d="' + etoile(xg, bas + 1, 9.5, 4.2) + '"/>' + nom(xg, 'Objectif ' + nf(o.goal, 1));
  const x0 = xs != null && !tapeVu ? xs : xc;
  if (xc != null) g += '<g class="ptr" style="transform:translate(' + f(x0) + 'px,0)"><path class="lz" d="M0,' + (top + 1) + ' L-9,' + (top - 9) + ' L0,' + (top - 19) + ' L9,' + (top - 9) + ' Z"/><path class="co" d="M0,' + (top - 4.5) + ' L-4,' + (top - 9) + ' L0,' + (top - 13.5) + ' L4,' + (top - 9) + ' Z"/></g>';
  el.innerHTML = '<svg viewBox="0 0 ' + Wt + ' ' + H + '" role="img" aria-label="' + esc(o.label) + '"><defs>' + defs + '</defs>' + g + '</svg>';
  if (xc != null && (x0 !== xc || anime)) requestAnimationFrame(() => requestAnimationFrame(() => { const p = $('.ptr', el), z = $('.fait', el); if (p) p.style.transform = 'translate(' + f(xc) + 'px,0)'; if (z) z.style.transform = 'scaleX(1)'; }));
  tapeVu = true;
}
function depart(champ) { const a = serie(S.body, champ); if (!a.length) return null; const d0 = S.profile.depart; return (d0 && a.find(x => x.d >= d0)) || a[0]; }
function mountTape(el) {
  const k = el.dataset.tape, champ = k === 'taille' ? 't' : 'p', a = serie(S.body, champ); if (!a.length) return;
  const st = depart(champ), cur = a[a.length - 1], obj = (S.profile.obj || {})[k === 'taille' ? 'taille' : 'poids'];
  const u = k === 'taille' ? 'cm' : 'kg';
  drawTape(el, { start: st.v, cur: cur.v, goal: obj || null, min: k === 'taille' ? 4 : 2, label: (k === 'taille' ? 'Tour de taille' : 'Poids') + ' : départ ' + nf(st.v, 1) + ' ' + u + ', actuel ' + nf(cur.v, 1) + ' ' + u + (obj ? ', objectif ' + nf(obj, 1) + ' ' + u : '') });
}

/* ---------- Graphiques ---------- */
const CHARTS = {};
function ticksY(lo, hi, n) {
  const brut = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(brut))), f = brut / p, st = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, a = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) a.push(+v.toFixed(6));
  return a;
}
const fmtTick = v => (v < 0 ? '−' : '') + nf(Math.abs(v), Math.abs(v % 1) > 1e-6 ? 1 : 0);
function tableVue(el, tetes, lignes) {
  const d = document.createElement('details'); d.className = 'tbl';
  const s = document.createElement('summary'); s.textContent = 'Voir les valeurs'; d.appendChild(s);
  const w = document.createElement('div'); w.className = 'tscroll'; const t = document.createElement('table');
  const tr = t.insertRow(); for (const x of tetes) { const th = document.createElement('th'); th.textContent = x; tr.appendChild(th); }
  for (const l of lignes) { const r = t.insertRow(); for (const x of l) r.insertCell().textContent = x; }
  w.appendChild(t); d.appendChild(w); el.appendChild(d);
}
function infobulle(el, x, lignes, titre) {
  let t = $('.tip', el); if (!t) { t = document.createElement('div'); t.className = 'tip'; el.appendChild(t); }
  t.textContent = '';
  const h = document.createElement('div'); h.textContent = titre; t.appendChild(h);
  for (const l of lignes) { const r = document.createElement('div'); if (l.c) { const k = document.createElement('i'); k.style.background = l.c; r.appendChild(k); } const b = document.createElement('b'); b.textContent = l.v; r.appendChild(b); r.appendChild(document.createTextNode(' ' + l.n)); t.appendChild(r); }
  const w = el.clientWidth, half = t.offsetWidth / 2; t.style.left = clamp(x, half + 2, w - half - 2) + 'px';
}
/* Courbe dans le temps. series : [{name, color, pts:[{x: numéro de jour, y}], line, faint}] */
function lineChart(el, cfg) {
  el.textContent = '';
  const ser = cfg.series.filter(s => s.pts.length); if (!ser.length) return;
  const W = Math.max(240, el.clientWidth || 328), H = cfg.h || 200, fmt = cfg.fmt || (v => nf(v, 1));
  const traces = ser.filter(s => s.line !== false);
  const m = { l: 40, r: 14 + Math.max(0, ...traces.map(s => fmt(s.pts[s.pts.length - 1].y).length)) * 7.4, t: 14, b: 24 };
  const xs = [...new Set(ser.flatMap(s => s.pts.map(p => p.x)))].sort((a, b) => a - b);
  let x0 = xs[0], x1 = xs[xs.length - 1]; if (x1 === x0) { x0 -= 3; x1 += 3; }
  const yv = ser.flatMap(s => s.pts.map(p => p.y)).concat((cfg.refs || []).map(r => r.y)); if (cfg.band) yv.push(cfg.band.lo, cfg.band.hi);
  let y0 = Math.min(...yv), y1 = Math.max(...yv); const pad = (y1 - y0) * 0.16 || Math.max(0.5, Math.abs(y1) * 0.01); y0 -= pad; y1 += pad;
  const X = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), Y = y => m.t + (y1 - y) / (y1 - y0) * (H - m.t - m.b);
  let g = '';
  for (const t of ticksY(y0, y1, 4)) g += '<line class="gr" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text x="' + (m.l - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + fmtTick(t) + '</text>';
  if (cfg.band) g += '<rect x="' + m.l + '" y="' + Y(cfg.band.hi).toFixed(1) + '" width="' + (W - m.l - m.r) + '" height="' + (Y(cfg.band.lo) - Y(cfg.band.hi)).toFixed(1) + '" fill="var(--ink2)" opacity=".13"/><text x="' + (m.l + 5) + '" y="' + (Y(cfg.band.hi) + 13).toFixed(1) + '">' + esc(cfg.band.label) + '</text>';
  /* Dates sous l'axe : la première, la dernière, et celle du milieu seulement si elle a la place. Deux dates trop proches s'écriraient l'une sur l'autre
     (une pesée une semaine après le départ, sur un plan de six mois) : on garde alors les deux extrêmes. */
  const xt = [...new Set(xs.length > 2 ? [xs[0], xs[Math.floor(xs.length / 2)], xs[xs.length - 1]] : xs)].map((x, i, a) => {
    const t = fmtJ(isoOf(new Date(x * 864e5))), l = t.length * 6.9 + 4, px = X(x), anc = i === 0 ? 'start' : i === a.length - 1 ? 'end' : 'middle';
    return { t, px, anc, g: anc === 'start' ? px : anc === 'end' ? px - l : px - l / 2, d: anc === 'start' ? px + l : anc === 'end' ? px : px + l / 2 };
  });
  xt.filter((c, i, a) => i === 0 || (i === a.length - 1 ? c.g >= a[0].d + 6 : c.g >= a[0].d + 8 && c.d <= a[a.length - 1].g - 8)).forEach(c => { g += '<text class="xd" x="' + c.px.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + c.anc + '">' + esc(c.t) + '</text>'; });
  g += '<line class="ax" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
  for (const r of cfg.refs || []) g += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(r.y).toFixed(1) + '" y2="' + Y(r.y).toFixed(1) + '"/><text x="' + (W - m.r) + '" y="' + (Y(r.y) - 5).toFixed(1) + '" text-anchor="end">' + esc(r.label) + '</text>';
  for (const s of ser) {
    const P = s.pts.map(p => [X(p.x), Y(p.y)]);
    if (s.line === false) { for (const q of P) g += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.5" fill="var(--base)"/>'; continue; }
    const dpath = P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('');
    if (s.dash) {                                       // ligne de repère (le plan) : tirets neutres, sans points
      if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>';
      const f = P[P.length - 1]; g += '<text class="end" x="' + (f[0] + 7).toFixed(1) + '" y="' + (f[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
      continue;
    }
    if (cfg.area && traces.filter(t => !t.dash).length === 1 && P.length > 1) g += '<path d="' + dpath + 'L' + P[P.length - 1][0].toFixed(1) + ',' + (H - m.b) + 'L' + P[0][0].toFixed(1) + ',' + (H - m.b) + 'Z" fill="' + s.color + '" opacity=".1"/>';
    if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    if (P.length <= 16) for (const q of P.slice(0, -1)) g += '<circle class="dot" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.5" fill="' + s.color + '"/>';
    const e = P[P.length - 1];
    g += '<circle class="dot" cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="5" fill="' + s.color + '"/><text class="end" x="' + (e[0] + 9).toFixed(1) + '" y="' + (e[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
  }
  g += '<line class="cross" y1="' + m.t + '" y2="' + (H - m.b) + '" visibility="hidden"/><rect class="hit" x="' + m.l + '" y="0" width="' + (W - m.l - m.r) + '" height="' + H + '" fill="transparent"/>';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', cfg.label || 'Graphique');
  svg.innerHTML = g; el.appendChild(svg);
  if (ser.length > 1) { const lg = document.createElement('div'); lg.className = 'legend'; for (const s of ser) { const sp = document.createElement('span'); const k = document.createElement('i'); if (s.dash) k.className = 'tir'; else k.style.background = s.line === false ? 'var(--base)' : s.color; sp.appendChild(k); sp.appendChild(document.createTextNode(s.name)); lg.appendChild(sp); } el.appendChild(lg); }
  let idx = -1; const cross = $('.cross', svg);
  const montrer = i => {
    idx = clamp(i, 0, xs.length - 1); const x = xs[idx], px = X(x);
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
    infobulle(el, px / W * el.clientWidth, ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? { c: s.dash ? 'var(--ink2)' : s.line === false ? 'var(--base)' : s.color, v: fmt(p.y) + (cfg.unit ? ' ' + cfg.unit : ''), n: s.name } : null; }).filter(Boolean), fmtJ(isoOf(new Date(x * 864e5)), { weekday: 'short', day: 'numeric', month: 'short' }));
  };
  const cacher = () => { cross.setAttribute('visibility', 'hidden'); const t = $('.tip', el); if (t) t.remove(); idx = -1; };
  const proche = ev => { const r = svg.getBoundingClientRect(), vx = (ev.clientX - r.left) / r.width * W; let b = 0, bd = 1e9; xs.forEach((x, i) => { const d = Math.abs(X(x) - vx); if (d < bd) { bd = d; b = i; } }); montrer(b); };
  svg.addEventListener('pointermove', proche); svg.addEventListener('pointerdown', proche); svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') cacher(); });
  svg.addEventListener('blur', cacher);
  svg.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { montrer(idx < 0 ? xs.length - 1 : idx + 1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { montrer(idx < 0 ? xs.length - 1 : idx - 1); ev.preventDefault(); } else if (ev.key === 'Escape') cacher(); });
  tableVue(el, ['Date'].concat(ser.map(s => s.name + (cfg.unit ? ' (' + cfg.unit + ')' : ''))), xs.slice().reverse().map(x => [fmtJ(isoOf(new Date(x * 864e5)), { day: 'numeric', month: 'short', year: 'numeric' })].concat(ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? fmt(p.y) : ''; }))));
}
/* Barres par jour, avec une ligne de repère (la cible). items : [{label, v, long}] */
function barChart(el, cfg) {
  el.textContent = '';
  const it = cfg.items, W = Math.max(240, el.clientWidth || 328), H = cfg.h || 170, m = { l: 40, r: 14, t: 16, b: 24 };
  const max = Math.max(...it.map(i => i.v || 0), cfg.ref ? cfg.ref.y : 0) * 1.14 || 1;
  const Y = v => m.t + (1 - v / max) * (H - m.t - m.b), pas = (W - m.l - m.r) / it.length, bw = Math.min(24, pas - 6);
  let g = '';
  for (const t of ticksY(0, max, 3)) g += '<line class="gr" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text x="' + (m.l - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + nf(t) + '</text>';
  it.forEach((i, n) => {
    const cx = m.l + pas * (n + 0.5), y = Y(i.v || 0), b = H - m.b;
    if (i.v > 0) { const r = Math.min(4, (b - y) / 2); g += '<path d="M' + (cx - bw / 2).toFixed(1) + ',' + b + 'V' + (y + r).toFixed(1) + 'q0,-' + r + ' ' + r + ',-' + r + 'h' + (bw - 2 * r).toFixed(1) + 'q' + r + ',0 ' + r + ',' + r + 'V' + b + 'Z" fill="' + cfg.color + '"/>'; }
    g += '<text x="' + cx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(i.label) + '</text><rect class="hit" data-n="' + n + '" x="' + (cx - pas / 2).toFixed(1) + '" y="0" width="' + pas.toFixed(1) + '" height="' + (H - m.b) + '" fill="transparent"/>';
  });
  g += '<line class="ax" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
  if (cfg.ref) g += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(cfg.ref.y).toFixed(1) + '" y2="' + Y(cfg.ref.y).toFixed(1) + '"/><text x="' + (W - m.r) + '" y="' + (Y(cfg.ref.y) - 5).toFixed(1) + '" text-anchor="end">' + esc(cfg.ref.label) + '</text>';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', cfg.label || 'Graphique');
  svg.innerHTML = g; el.appendChild(svg);
  let idx = -1;
  const montrer = n => { idx = clamp(n, 0, it.length - 1); const i = it[idx]; infobulle(el, (m.l + pas * (idx + 0.5)) / W * el.clientWidth, [{ v: i.v ? nf(Math.round(i.v)) + ' ' + cfg.unit : 'rien de noté', n: '' }], i.long); };
  const cacher = () => { const t = $('.tip', el); if (t) t.remove(); idx = -1; };
  const sur = ev => { const r = ev.target.closest('.hit'); if (r) montrer(+r.dataset.n); };
  svg.addEventListener('pointermove', sur); svg.addEventListener('pointerdown', sur); svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') cacher(); }); svg.addEventListener('blur', cacher);
  svg.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { montrer(idx + 1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { montrer(idx < 0 ? it.length - 1 : idx - 1); ev.preventDefault(); } else if (ev.key === 'Escape') cacher(); });
  tableVue(el, ['Jour', cfg.name + ' (' + cfg.unit + ')'], it.slice().reverse().map(i => [i.long, i.v ? nf(Math.round(i.v)) : 'rien de noté']));
}

/* =====================================================================
   Première ouverture
   ===================================================================== */
function viewBienvenue() {
  const an = new Date().getFullYear();
  return '<section class="welcome"><h2>Bienvenue</h2><p class="sub" style="margin-top:6px;max-width:60ch">Quelques repères pour calculer tes cibles. Tout reste modifiable ensuite, et tes données ' + (AUTONOME ? 'restent sur ce téléphone.' : 'ne sont visibles que par toi.') + '</p>'
    + '<form data-f="bienvenue">' + fld('prenom', 'Prénom (facultatif)', '') + '<div class="grid2">' + sel('sexe', 'Sexe', 'h', [['h', 'Homme'], ['f', 'Femme']]) + fld('naissance', 'Année de naissance', '', { mode: 'numeric', ph: String(an - 30) }) + '</div>'
    + '<div class="grid2">' + fld('taille', 'Taille (cm)', '', { mode: 'numeric', ph: '170' }) + fld('poids', 'Poids actuel (kg)', '', { mode: 'decimal', ph: '80,0' }) + '</div>'
    + fld('obj', 'Poids visé (kg, facultatif)', '', { mode: 'decimal' })
    + '<h3 style="margin-top:20px">À quelles heures manges-tu d’habitude ?</h3><div class="grid2">' + SLOTS.map(s => fld('h-' + s, SLOTS_L[s], hhmm(HEURES_DEF.h[s]), { type: 'time' })).join('') + '</div>'
    + fld('coucher', 'Vers quelle heure te couches-tu en général ?', hhmm(HEURES_DEF.coucher), { type: 'time' })
    + '<p class="hint" style="max-width:60ch">Ces repères servent à espacer tes repas et à te conseiller une heure pour le dîner. Rien n’est bloqué : un repas en retard se note quand même.</p>'
    + '<button class="btn wide" style="margin-top:10px">Créer mon carnet</button></form>'
    + (Sync.mode === 'local' ? '<p class="hint" style="margin-top:22px">Tu as déjà un carnet ailleurs ?</p><div class="acts" style="margin-top:8px"><button class="btn line" data-a="importer">Importer une sauvegarde</button></div>' : '') + '</section>';
}
FORMS.bienvenue = f => {
  const v = { prenom: f.prenom.value.trim().slice(0, 30), sexe: f.sexe.value, naissance: num(f.naissance.value), taille: num(f.taille.value), poids: num(f.poids.value), obj: num(f.obj.value) };
  const an = new Date().getFullYear();
  if (!v.naissance || v.naissance < an - 100 || v.naissance > an - 14) return toast('Indique une année de naissance valide.');
  if (!v.taille || v.taille < 120 || v.taille > 230) return toast('Indique ta taille en centimètres.');
  if (!v.poids || v.poids < 35 || v.poids > 300) return toast('Indique ton poids en kilos.');
  const heures = { on: true, h: {}, coucher: minDe(f.coucher.value), ecart: HEURES_DEF.ecart };
  for (const s of SLOTS) { const m = minDe(f['h-' + s].value); heures.h[s] = m == null ? HEURES_DEF.h[s] : m; }
  if (heures.coucher == null) heures.coucher = HEURES_DEF.coucher;
  if (SLOTS.some((s, i) => i && heures.h[s] <= heures.h[SLOTS[i - 1]])) return toast('Indique tes heures de repas dans l’ordre de la journée.');
  if (!canWrite()) return toast('Tes données se chargent. Réessaie dans un instant.');
  mutate('body', b => { b.m = b.m || {}; b.m[TODAY] = { p: v.poids }; }, { quiet: true });
  mutate('profile', p => Object.assign(p, { v: 1, prenom: v.prenom, sexe: v.sexe, naissance: v.naissance, taille: v.taille, activite: 'assis', jours: {}, rythme: 'progressif', adj: 0, adjLog: [], obj: { poids: v.obj || null }, prefs: '', eau: EAU_DEF.min, eauMax: EAU_DEF.max, suivi: { whey: true, crea: true }, famille: 1, marges: {}, repos: 90, depart: TODAY, heures }));
};

/* =====================================================================
   Accueil
   ===================================================================== */
function deltaTxt(d, dec, unite, bonSens, marge) {
  if (d == null) return '';
  const nul = Math.abs(d) < Math.pow(10, -dec) / 2, bon = nul || !bonSens || Math.abs(d) <= (marge || 0) + 1e-9 ? null : (d < 0) === (bonSens === 'bas');
  return '<span class="pill ' + (bon == null ? 't-info' : bon ? 't-ok' : 't-warn') + '">' + ic(nul ? 'equal' : d < 0 ? 'trending-down' : 'trending-up') + '<span class="num">' + sgn(d, dec) + ' ' + unite + '</span></span>';
}
const liste = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0] || '');

/* La case du jour : ce qu'il reste à manger, en grand, puis les trois jauges. */
/* L'avatar du rang, debout dans la case du jour, là d'où partent les rayons : détouré, sans cadre. Il ouvre la fiche du rang. */
function avatarCase() {
  const i = RANG ? AVATARS.pour(RANG.idx) : -1; if (i < 0) return '';
  return '<button class="ava" data-a="rang" aria-label="Ton avatar du rang ' + RANGS[i][0] + '. Voir ton rang"><img src="' + AVATARS.url(i) + '" alt=""></button>';
}
/* Son mot du jour, dans une bulle sous la case : la pointe remonte vers lui. */
function avatarMot(d, type) {
  if (!RANG || S.profile.avatarMot === false) return '';
  const m = motDuJour(d, { type, prenom: S.profile.prenom, manque: RANG.suivant ? RANG.suivant.manque : 0, suivant: RANG.suivant ? RANG.suivant.lettre : '', eau: SERIES ? SERIES.eau.n : 0, sport: SERIES ? SERIES.sport.n : 0 });
  return '<div class="today-m"><p class="bulle haut"><span>' + esc(m) + '</span></p></div>';
}
function caseDuJour(d, type, tot, cj) {
  const reste = Math.round(cj.k - tot.k), pct = clamp(tot.k / cj.k * 100, 0, 100), av = avatarCase();
  return '<section class="today"><div class="today-a' + (av ? ' av r-' + RANG.lettre : '') + '"><i class="today-fx" aria-hidden="true"></i><span class="ciel" aria-hidden="true">' + nuage('c') + nuage('d') + '</span>' + av + '<div class="today-h"><span class="plate">' + (type === 'repos' ? 'Jour de repos' : 'Jour de séance ' + TYPES_L[type]) + '</span><button class="chip" data-a="type" data-d="' + d + '">Changer' + ic('chevron-down', 's') + '</button></div>'
    + '<p class="today-n"><b class="fig num">' + nf(Math.abs(reste)) + '</b><span class="plate">' + (reste >= 0 ? 'kcal restantes' : 'kcal au-dessus de la cible') + '</span></p>'
    + '<span class="meter thick" style="--c:var(--yellow);--v:' + pct.toFixed(1) + '" role="img" aria-label="Énergie : ' + nf(Math.round(tot.k)) + ' sur ' + nf(cj.k) + ' kcal"><i></i></span>'
    + '<p class="today-s"><span class="plate num" style="font-size:13px;font-weight:700">' + nf(Math.round(tot.k)) + ' mangées sur ' + nf(cj.k) + '</span></p></div>' + (av ? avatarMot(d, type) : '')
    + '<div class="today-b">' + meterRow('Protéines', tot.p, cj.p, 'g', 'var(--s1)') + meterRow('Glucides', tot.g, cj.g, 'g', 'var(--s2)') + meterRow('Lipides', tot.l, cj.l, 'g', 'var(--s3)') + '</div>' + resteBloc(d) + '</section>';
}

/* Après ce qui a été noté aujourd'hui : ce qu'il reste, et les repas à venir adaptés si besoin. */
function resteBloc(d) {
  if (d !== TODAY || !TG) return '';
  const day = S.days[d], cj = cibleJour(TG, typeOf(d)), pj = planJour(d), r = resteDuJour(day, pj, cj);
  if (r.cas === 'debut') return '';
  const noms = liste(r.aVenir.map(s => SLOTS_L[s].toLowerCase())), plusieurs = r.aVenir.length > 1, adapte = !!(day && day.aj && pj.aj);
  let t, p, corps = '';
  const nomSaute = r.sautes.length > 1 ? 'les repas sautés' : r.sautes.length ? 'le ' + SLOTS_L[r.sautes[0]].toLowerCase() + ' sauté' : '', marge = r.cas === 'marge' && r.sautes.length > 0, sauteP = r.sautes.length > 0 && r.protManque > 15;
  if (r.cas === 'fini') {
    if (r.reste >= -60) { t = 'Journée bouclée'; p = r.reste > 150 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal. Si tu as encore faim, un fruit ou un skyr passent sans problème.' : 'Tu termines dans ta cible.'; }
    else { t = 'Journée au-dessus de la cible'; p = 'Tu dépasses de ' + nf(r.depasse) + ' kcal. Rien à rattraper : un jour au-dessus ne change pas la tendance. Reprends simplement ton plan demain.'; }
  } else if (r.cas === 'ok' || r.cas === 'marge') {
    t = 'Pour finir la journée';
    p = 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal et ' + (plusieurs ? 'tes repas à venir (' + noms + ') en comptent ' : 'ton ' + noms + ' en compte ') + nf(Math.round(r.prevu)) + '. '
      + (r.cas === 'marge' && r.sautes.length ? 'Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal' + (r.protManque > 15 ? ' et ' + nf(Math.round(r.protManque)) + ' g de protéines' : '') + ' ce soir : ajoute des œufs, un skyr ou du blanc de poulet à un repas.'
        : r.cas === 'marge' ? 'Tu gardes environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal de marge : un fruit ou un skyr en plus si tu as faim.' : r.prevu - r.reste > 20 ? 'Tu termines dans ta cible, à ' + nf(Math.round(r.prevu - r.reste)) + ' kcal près.' : 'Tu termines dans ta cible.');
  } else {
    t = r.cas === 'ajuste' ? 'Ce que tu peux encore manger' : 'Journée un peu au-dessus';
    p = (r.reste > 0 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal pour ' + (plusieurs ? 'tes repas à venir (' + noms + '), qui en comptent ' : 'ton ' + noms + ', qui en compte ') + nf(Math.round(r.prevu)) + '. ' : 'Ta cible du jour est atteinte, et il reste ' + (plusieurs ? 'des repas prévus (' + noms + '). ' : 'ton ' + noms + '. '))
      + (r.cas === 'ajuste' ? 'Avec des féculents allégés, tu termines dans ta cible' + (r.depasse > 20 ? ', à ' + nf(r.depasse) + ' kcal près' : '') + ', sans toucher aux protéines ni aux légumes.' : (r.aj ? 'Même avec des féculents allégés, la' : 'La') + ' journée finira environ ' + nf(r.depasse) + ' kcal au-dessus. Ce n’est pas grave : garde tes repas, sans en sauter, et reprends ton plan demain.');
    if (r.lignes.length) corps += '<ul>' + r.lignes.map(l => '<li>' + SLOTS_L[l.s] + ' : ' + (l.apres > 0 ? esc(F[l.f].n.toLowerCase()) + ', ' + esc(qtyText(l.f, l.apres)) + ' au lieu de ' + esc(qtyText(l.f, l.avant)) : 'sans ' + esc(F[l.f].n.toLowerCase()) + ' cette fois (' + esc(qtyText(l.f, l.avant)) + ' prévu)') + '</li>').join('') + '</ul>';
    if (r.aj) corps += '<div class="acts"><button class="btn sm" data-a="aj-ok">Adapter mes repas</button></div>';
  }
  if (r.aVenir.length && r.protReste > 25 && !marge && !sauteP) p += ' Il te manque encore ' + nf(Math.round(r.protReste)) + ' g de protéines : garde la viande, les œufs ou le skyr de tes repas.';
  if (sauteP && !marge && r.cas !== 'fini') p += ' Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.protManque)) + ' g de protéines ce soir : ajoute des œufs, un skyr ou du blanc de poulet à un repas.';
  if (adapte) corps += '<p>' + pill('ok', 'Portions adaptées à ce que tu as noté') + ' <button class="link" data-a="aj-raz">Revenir aux portions prévues</button></p>';
  return '<div class="today-c"><h3>' + t + '</h3><p>' + p + '</p>' + corps + '</div>';
}
ACTIONS['aj-ok'] = () => {
  const d = TODAY, r = resteDuJour(S.days[d], planJour(d), cibleJour(TG, typeOf(d))); if (!r.aj) return;
  if (mutate('days/' + d, day => { day.aj = Object.assign({}, day.aj, r.aj); })) toast('Repas adaptés');
};
ACTIONS['aj-raz'] = () => { if (mutate('days/' + TODAY, day => { delete day.aj; })) toast('Portions prévues rétablies'); };

/* Rang de régularité */
/* ---------- XP : la jauge du rang, et les missions du jour et de la semaine ---------- */
/* La jauge va du rang actuel au suivant : pleine, elle fait passer de rang. Au rang S, elle reste pleine. */
function xpJauge(r) {
  const s = r.suivant ? r.suivant.lettre : 'S';
  return '<span class="xpj" aria-hidden="true"><b class="xpj-r r-' + r.lettre + '">' + r.lettre + '</b><span class="xpj-b r-' + s + '" style="--v:' + r.pct.toFixed(1) + '"><i></i>' + (r.suivant && r.pct >= 2 ? '<em class="xpj-e"></em>' : '') + '</span><b class="xpj-r suiv r-' + s + '">' + (r.suivant ? s : ic('star', 's')) + '</b></span>';
}
const xpTexte = r => '<b>' + nf(r.total) + '</b>' + (r.suivant ? ' / ' + nf(r.suivant.seuil) : '') + ' XP';
const xpSuite = r => (r.suivant ? 'Encore ' + nf(r.suivant.manque) + ' XP avant le rang ' + r.suivant.lettre + ' et ' + GAIN[r.suivant.lettre][0] : 'Le plus haut rang. Tu peux être fier de ta régularité.');
const xpLabel = r => 'Rang ' + r.lettre + ', ' + nf(r.total) + ' XP' + (r.suivant ? ' sur ' + nf(r.suivant.seuil) + ' pour passer au rang ' + r.suivant.lettre : '');
/* Une mission : une case, ce qu'il faut faire, où on en est, et les XP qu'elle rapporte. Celles qui mènent quelque part se touchent. */
function mission(fait, titre, detail, xp, o) {
  o = o || {}; const tag = o.a ? 'button' : 'div', vers = o.a ? ' data-a="' + o.a + '"' + (o.tab ? ' data-tab="' + o.tab + '"' : '') + (o.sub ? ' data-sub="' + o.sub + '"' : '') : '';
  return '<' + tag + ' class="mis' + (fait ? ' fait' : o.part ? ' part' : '') + '"' + vers + ' aria-label="' + titre + ' : ' + detail + ', ' + xp + (fait ? ', fait' : ', à faire') + '"><i class="mis-c" aria-hidden="true">' + (fait ? ic('check', 's') : '') + '</i>'
    + '<span class="mis-m"><span class="mis-t">' + titre + '</span><span class="sub num">' + detail + '</span></span><b class="mis-x num">' + xp + '</b></' + tag + '>';
}
/* Les sept jours de la semaine : ce que chacun a rapporté, sur 10 XP. */
function semainier(s) {
  return '<div class="sem7" role="img" aria-label="XP gagnés chaque jour de la semaine : ' + s.jours.filter(x => x.xp != null).map(x => JOURS_L[jourKey(x.d)] + ' ' + x.xp).join(', ') + '">'
    + s.jours.map(x => { const v = x.xp || 0; return '<span class="' + (x.xp == null ? 'avenir' : v >= XP_JOUR ? 'plein' : v ? 'part' : 'vide') + (x.d === TODAY ? ' auj' : '') + '"><small>' + JOURS_L[jourKey(x.d)][0] + '</small><i style="--v:' + Math.round(v / XP_JOUR * 100) + '"></i><b class="num">' + (x.xp == null ? '' : v) + '</b></span>'; }).join('') + '</div>';
}
function missionsHtml(r) {
  const j = r.jour, s = r.semaine, parSeance = Math.round(XP.seances / s.n), gagne = Math.round(XP.seances * Math.min(s.s, s.n) / s.n), encours = s.s > 0 && s.s < s.n;
  return '<div class="mis-g"><h3 class="mis-h">Aujourd’hui<small class="num"><b>' + j.xp + '</b> XP sur ' + j.max + '</small></h3>'
    + (j.actif ? mission(j.eauOk, 'Boire ' + litres(j.eauCible) + ' L d’eau', litres(j.eau) + ' L sur ' + litres(j.eauCible) + ' L', '+' + XP.eau + ' XP') : '')          // l'eau d'abord : c'est la mission qui rapporte le plus
    + mission(j.repasOk, 'Noter au moins 2 repas', j.repas ? pl(j.repas, 'repas noté', 'repas notés') : 'aucun pour l’instant', '+' + XP.repas + ' XP', { a: 'go', tab: 'repas', sub: 'journal' })
    + (j.actif ? mission(j.protOk, 'Atteindre ' + nf(j.protSeuil) + ' g de protéines', nf(Math.round(j.prot)) + ' g' + (j.protOk ? '' : ' pour l’instant'), '+' + XP.prot + ' XP', { a: 'go', tab: 'repas', sub: 'journal' }) : '') + '</div>'
    + '<div class="mis-g"><h3 class="mis-h">Cette semaine<small class="num"><b>' + s.pts + '</b> XP sur ' + s.max + '</small></h3>' + semainier(s)
    + mission(s.s >= s.n, s.n > 1 ? 'Faire tes ' + s.n + ' séances' : 'Faire ta séance', s.s + ' sur ' + s.n + (s.n > 1 ? ', ' + parSeance + ' XP par séance' : ''), encours ? gagne + ' / ' + XP.seances + ' XP' : '+' + XP.seances + ' XP', { a: 'go', tab: 'sport', part: encours })
    + mission(!!s.p, 'Te peser une fois', s.p ? 'fait' : 'un bilan compte aussi', '+' + XP.pesee + ' XP', s.p ? {} : { a: 'mesure' }) + '</div>';
}
/* Le barème, en clair. */
function reglesXp(n) {
  const kv = (t, x) => '<div class="kv"><span>' + t + '</span><b class="num">' + x + ' XP</b></div>';
  return '<p style="margin-top:6px;max-width:62ch">Chaque objectif atteint remplit la jauge. Quand elle est pleine, tu passes au rang suivant.</p>'
    + '<h4 class="xp-h">Chaque jour</h4><div class="rows">' + kv('Ta cible d’eau atteinte', XP.eau) + kv('Au moins 2 repas notés', XP.repas) + kv('Tes protéines à 85 % de la cible, ou plus', XP.prot) + '</div>'
    + '<h4 class="xp-h">Chaque semaine</h4><div class="rows">' + kv(n > 1 ? 'Chaque séance prévue (' + n + ' par semaine)' : 'Ta séance de la semaine', Math.round(XP.seances / n)) + kv('Une pesée ou un bilan', XP.pesee) + '</div>'
    + '<p class="hint num" style="margin-top:10px">Soit ' + XP_JOUR + ' XP par jour au plus, et ' + XP_SEMAINE + ' XP pour une semaine complète. Les XP s’additionnent d’une semaine à l’autre.</p>'
    + '<p style="margin-top:10px;max-width:62ch">Le rang récompense la régularité, jamais la vitesse. Un écart noté compte autant qu’un repas du plan, et noter quelque chose en plus ne fait jamais perdre d’XP. Manger moins ou perdre plus vite ne rapporte rien : c’est voulu.</p>';
}
/* Un gain d'XP s'annonce près de l'écusson du rang. Rien au chargement ni après un import : seulement ce qui vient d'être gagné. */
let XP_VU = null;
function xpPop(n) {
  try {
    const rb = $('#rangbtn'); if (!rb || rb.hidden) return;
    const r = rb.getBoundingClientRect(); if (!r.width) return;
    const e = document.createElement('b'); e.className = 'xp-pop num'; e.textContent = '+' + n + ' XP'; e.setAttribute('role', 'status');
    e.style.left = (r.left + r.width / 2) + 'px'; e.style.top = (r.bottom + 8) + 'px';
    document.body.appendChild(e); eclat(rb, 'var(--yellow)'); setTimeout(() => e.remove(), 1700);
  } catch (err) { /* un gain non annoncé ne doit rien casser */ }
}
function suiviXp() {
  if (!RANG || Sync.mode === 'miroir' || (Sync.mode === 'cloud' && !Sync.synced)) { XP_VU = null; return; }
  const t = RANG.total, gain = XP_VU == null ? 0 : t - XP_VU; XP_VU = t;
  if (gain > 0 && gain <= 60) setTimeout(() => xpPop(gain), 120);
}
/* Tampon du rang. Au-dessus du rang E, une aura à la couleur du rang peut l'entourer ; « eveil » la fait jaillir au passage de rang. */
/* Tampon d'un rang. Avec son aura, il gagne un effet à chaque rang : étincelles à partir de B (3, 5, puis 7), rayons au rang S. */
const ETINCELLES = [[12, 52, 1.9, -.3], [84, 48, 2.1, -1.1], [30, 30, 1.7, -.7], [68, 26, 2.2, -1.6], [6, 30, 2, -.2], [90, 26, 1.8, -1.3], [48, 14, 2.3, -.9]];      // x %, y %, durée et retard en secondes
/* Ornements dessinés autour du tampon (repère : le tampon fait 100 de côté, centre en 0,0). Chaque rang en gagne un et garde les précédents :
   D le galon et sa première étoile, C les ailes, B les éclairs et des ailes plus grandes, A la couronne, S le tout en or. Dessin original. */
const polaire = (r, a) => (r * Math.cos(a * Math.PI / 180)).toFixed(1) + ',' + (-r * Math.sin(a * Math.PI / 180)).toFixed(1);
const plume = ([a, R]) => '<polygon points="' + [[34, a - 17], [R * .72, a - 9], [R, a + 5], [R * .66, a + 13], [34, a + 15]].map(p => polaire(p[0], p[1])).join(' ') + '"/>';
const PLUMES = [null, null, [[8, 90], [-15, 78]], [[24, 99], [3, 96], [-18, 80]], [[36, 104], [17, 106], [-2, 98], [-20, 84]], [[36, 104], [17, 106], [-2, 98], [-20, 84]]];      // par rang : angle et longueur de chaque plume
const ECLAIRS = [null, null, null, [[-62, -74, -20], [66, -68, 24]], [[-90, -86, -24], [92, -80, 26], [-102, 38, -34], [104, 30, 32]], [[-90, -86, -24], [92, -80, 26], [-102, 38, -34], [104, 30, 32]]];      // par rang : x, y, inclinaison
const etoile5 = (x, y, r) => Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .44 : r, t = (-90 + i * 36) * Math.PI / 180; return (x + q * Math.cos(t)).toFixed(1) + ',' + (y + q * Math.sin(t)).toFixed(1); }).join(' ');
function ornements(n, court) {
  if (n < 1) return '';
  const pl = court ? null : PLUMES[n], pas = court ? 14.5 : 17, w = court ? 9 + 7.4 * n : 12 + 9 * n;          // sur l'accueil, le galon se resserre pour tenir sous le petit tampon
  let h = '<svg class="orn" viewBox="-130 -130 260 260" aria-hidden="true" focusable="false">';
  if (pl) h += '<g class="ailes"><g>' + pl.map(plume).join('') + '</g><g transform="scale(-1,1)">' + pl.map(plume).join('') + '</g></g>';
  if (!court && ECLAIRS[n]) h += '<g class="eclairs">' + ECLAIRS[n].map((e, i) => '<polygon class="ec" style="--d:' + (-.63 * i).toFixed(2) + 's" transform="translate(' + e[0] + ',' + e[1] + ') rotate(' + e[2] + ') scale(1.25)" points="5,-16 -7,1 0,1 -5,16 9,-4 1,-4"/>').join('') + '</g>';
  if (!court && n >= 4) h += '<g class="couronne"><polygon points="-26,-52 -31,-84 -14,-68 0,-92 14,-68 31,-84 26,-52"/><circle cx="-31" cy="-86" r="4.6"/><circle cx="0" cy="-94" r="4.6"/><circle cx="31" cy="-86" r="4.6"/></g>';
  h += '<g class="galon"><polygon points="' + [-w, 58, w, 58, w + 9, 68, w, 78, -w, 78, -w - 9, 68].join(',') + '"/>' + Array.from({ length: n }, (_, i) => '<polygon class="pip" style="--i:' + i + '" points="' + etoile5((i - (n - 1) / 2) * pas, 68, court ? 6.4 : 7.2) + '"/>').join('') + '</g>';
  return h + '</svg>';
}
/* Ce que chaque rang apporte : [annonce avant de l'atteindre, annonce au moment du passage] */
const GAIN = { D: ['sa première flamme', 'ta première flamme et ta première étoile'], C: ['ses ailes', 'les ailes'], B: ['ses éclairs', 'les éclairs et des ailes plus grandes'], A: ['sa couronne', 'la couronne'], S: ['son or', 'l’or et les rayons'] };
function tampon(lettre, o) {
  o = o || {}; const n = RANGS.findIndex(x => x[0] === lettre), aura = !!o.aura && n > 0, vif = aura && !o.avant, ne = !vif ? 0 : n >= 5 ? 7 : n === 4 ? 5 : n === 3 ? 3 : 0, galon = !aura && !!o.galon && n > 0;
  return '<span class="stamp r-' + lettre + (o.xl ? ' xl' : '') + (aura ? ' av' : '') + (galon ? ' gl' : '') + (o.avant ? ' avant' : '') + (o.pop ? ' pop' : '') + (aura && o.eveil ? ' eveil' : '') + '" aria-hidden="true">'
    + (aura ? (vif && n >= 5 ? '<i class="rais"></i>' : '') + '<i class="onde"></i><i class="aura"></i>'
      + (ne ? '<i class="ets">' + ETINCELLES.slice(0, ne).map(e => '<i style="--x:' + e[0] + '%;--y:' + e[1] + '%;--t:' + e[2] + 's;--d:' + e[3] + 's"></i>').join('') + '</i>' : '')
      + ornements(n, false) + (lettre === 'S' ? '<i class="ombre"></i>' : '') : galon ? ornements(n, true) : '')
    + '<b>' + lettre + '</b></span>';
}
/* ---------- Séries : deux compteurs en feu ----------
   La flamme monte d'un cran à chaque palier, pâlit tant que le jour ou la semaine reste à valider, et s'éteint à zéro. */
const SERIE_L = { eau: ['jour', 'jours', 'Série d’eau', 'Eau', 'droplet'], sport: ['semaine', 'semaines', 'Série de sport', 'Sport', 'dumbbell'] };
const serieTon = s => (s.auj ? 'ok' : s.n ? 'jeu' : 'zero');
function serieEtat(k) {
  const s = SERIES[k];
  if (k === 'eau') return s.auj ? 'Cible atteinte aujourd’hui' : 'Encore ' + pl(s.verres, 'verre', 'verres') + (s.n ? ' pour la garder' : ' pour la lancer');
  return s.auj ? 'Semaine validée' : 'Encore ' + pl(s.reste, 'séance', 'séances') + ' cette semaine' + (s.n ? ' pour la garder' : ' pour la lancer');
}
const feu = (s, taille) => '<span class="feu' + (taille ? ' ' + taille : '') + '" aria-hidden="true"><i></i><b class="num">' + s.n + '</b></span>';
function serieTuile(k) {
  const s = SERIES[k], L = SERIE_L[k], pop = !!serieFete[k]; serieFete[k] = false;
  return '<button class="serie s-' + k + ' sr' + s.cran + ' ' + serieTon(s) + (pop ? ' pop' : '') + '" data-a="serie" data-k="' + k + '" aria-label="' + L[2] + ' : ' + pl(s.n, L[0], L[1]) + ' de suite. ' + serieEtat(k) + '. Record : ' + s.record + '. Voir le détail">'
    + '<span class="serie-e">' + (s.auj ? ic('check', 's') + 'Validé' : s.n ? 'En jeu' : 'À lancer') + '</span><span class="serie-t">' + ic(L[4], 's') + L[3] + '</span>' + feu(s)
    + '<span class="serie-l">' + (s.n > 1 ? L[1] : L[0]) + '<small>de suite</small></span><span class="serie-s">' + serieEtat(k) + '</span><span class="serie-r num">' + (s.record ? 'Record : ' + s.record : 'Pas encore de record') + '</span></button>';
}
/* Rappels activés puis perdus (abonnement expiré, ou code changé) : sans ce mot, les notifications s'arrêteraient sans que personne le sache. */
function rappelsAvis() {
  if (!AUTONOME) return '';
  const c = RAPPELS.conf(); if (!c || !c.change) return '';
  return '<p class="hint" id="rappels-avis" style="margin:14px 5px 0 3px">' + (c.e ? 'Le code des rappels a changé : ' : 'Les rappels ne passent plus sur ce téléphone : ')
    + '<button class="link" data-a="reglages" style="padding:0">' + (c.e ? 'recopie-le depuis les réglages' : 'réactive-les dans les réglages') + '</button>.</p>';
}
function seriesBloc() { return SERIES ? '<section class="sec"><div class="sec-h"><h2>Séries</h2></div><div class="series">' + serieTuile('eau') + serieTuile('sport') + '</div>' + rappelsAvis() + '</section>' : ''; }
/* Version sur une ligne, pour l'onglet Sport */
function serieLigne(k) {
  const s = SERIES && SERIES[k]; if (!s) return ''; const L = SERIE_L[k];
  return '<button class="serie-m s-' + k + ' sr' + s.cran + ' ' + serieTon(s) + '" data-a="serie" data-k="' + k + '">' + feu(s, 'sm') + '<span class="row-m"><span class="row-t">' + pl(s.n, L[0], L[1]) + ' de sport de suite</span><span class="sub">' + serieEtat(k) + '</span></span>' + ic('chevron-right') + '</button>';
}
SHEETS.serie = sh => {
  const k = sh.k === 'sport' ? 'sport' : 'eau', s = SERIES[k], L = SERIE_L[k];
  let h = '<div class="serie-g s-' + k + ' sr' + s.cran + ' ' + serieTon(s) + '">' + feu(s, 'xl') + '<p class="serie-gl">' + (s.n > 1 ? L[1] : L[0]) + (k === 'eau' ? ' d’eau' : ' de sport') + ' de suite</p><p class="sub">' + serieEtat(k) + '</p></div>';
  if (k === 'eau') {
    h += '<h3 style="margin-top:18px">Les 14 derniers jours</h3><div class="hist h14" role="img" aria-label="Cible d’eau atteinte ou non sur les 14 derniers jours">';
    for (let i = 13; i >= 0; i--) { const d = addDays(TODAY, -i), j = S.days[d], bu = (j && j.eau) || 0, okj = bu > 0 && bu >= ((j && j.ec) || cibleEau(d)); h += '<span class="' + (okj ? 'ok' : bu ? 'part' : 'vide') + (i ? '' : ' auj') + '"><small>' + JOURS_L[jourKey(d)][0] + '</small><i></i></span>'; }
    h += '</div><p class="hint" style="margin-top:8px">Verre plein : cible atteinte. Demi-verre : de l’eau notée, mais pas assez.</p>';
  } else {
    h += '<h3 style="margin-top:18px">Les 8 dernières semaines</h3><div class="hist h8" role="img" aria-label="Séances faites sur les 8 dernières semaines">';
    for (let i = 7; i >= 0; i--) { const l = addDays(mondayOf(TODAY), -7 * i), e = RANG.w[l] || [0, 0, 0, 0], n = Math.max(1, e[3] || s.prevues), f = Math.min(e[1] || 0, n); h += '<span class="' + (f >= n ? 'ok' : f ? 'part' : 'vide') + (i ? '' : ' auj') + '"><small>' + l.slice(8) + '/' + l.slice(5, 7) + '</small><b class="num">' + f + '/' + n + '</b></span>'; }
    h += '</div><p class="hint" style="margin-top:8px">Chaque case est une semaine, datée de son lundi.</p>';
  }
  const P = k === 'eau' ? PALIERS_EAU : PALIERS_SPORT, un = k === 'eau' ? ['jour', 'jours'] : ['semaine', 'semaines'];
  h += '<div class="rows" style="margin-top:10px"><div class="kv"><span>Record</span><b class="num">' + (s.record ? pl(s.record, un[0], un[1]) : 'à établir') + '</b></div>'
    + (s.palier ? '<div class="kv"><span>Prochain palier</span><b class="num">' + pl(s.palier, un[0], un[1]) + '</b></div>' : '')
    + (s.dern ? '<div class="kv"><span>Dernière série</span><b class="num">' + pl(s.dern.n, un[0], un[1]) + '</b></div>' : '') + '</div>';
  h += '<h3 style="margin-top:18px">La règle</h3><p style="margin-top:6px;max-width:62ch">' + (k === 'eau'
    ? (TG.eauMax ? 'Un jour compte dès que tu bois ' + litres(TG.eau) + ' L, le bas de ta fourchette. Elle s’arrête à ' + litres(TG.eauMax) + ' L : l’appli ne compte pas de verre au-delà.' : 'Un jour compte quand tu atteins ta cible d’eau : ' + nf(TG.eau / 1000, 1).replace(/,0$/, '') + ' L, et ' + nf((TG.eau + 500) / 1000, 1).replace(/,0$/, '') + ' L les jours de séance.') + ' Un jour manqué, et la série repart de zéro. La journée en cours reste en jeu jusqu’à minuit.'
    : 'Une semaine compte quand tu fais tes ' + pl(s.prevues, 'séance prévue', 'séances prévues') + ', du lundi au dimanche. Une semaine manquée, et la série repart de zéro. La semaine en cours reste en jeu jusqu’à dimanche soir.') + '</p>'
    + '<p style="margin-top:8px;max-width:62ch">La flamme grandit à chaque palier : ' + P.slice(0, 4).join(', ') + ' ' + un[1] + ', puis au-delà.</p>';
  return { t: L[2], h, f: '<button class="btn" data-a="close">Fermer</button>' };
};
ACTIONS.serie = el => openSheet('serie', { k: el.dataset.k });
function rangBloc() {
  const r = RANG;
  return '<section class="sec" id="xp"><div class="sec-h"><h2>Rang et XP</h2><button class="link" data-a="rang" data-vers="regles">Gagner des XP</button></div>'
    + '<button class="rank r-' + r.lettre + '" data-a="rang" aria-label="' + xpLabel(r) + '. Voir le détail"><span class="ciel">' + nuage('b') + nuage('c') + nuage('d') + '</span>' + tampon(r.lettre, { galon: true })
    + '<span class="rank-m"><span class="xp-l"><span class="row-t">Rang ' + r.lettre + '</span><span class="xp-n num">' + xpTexte(r) + '</span></span>' + xpJauge(r) + '<span class="sub num">' + xpSuite(r) + '</span></span></button>'
    + missionsHtml(r) + '</section>';
}
ACTIONS.rang = el => { openSheet('rang'); if (el && el.dataset && el.dataset.vers === 'regles') setTimeout(() => { const x = $('#xp-regles'); if (x && x.scrollIntoView) x.scrollIntoView({ block: 'start' }); }, 90); };
/* Passage de rang : l'ancien tampon se charge et disparaît, le nouveau tombe avec son aura. La même scène sert d'aperçu depuis l'échelle. */
SHEETS.niveau = sh => {
  const a = RANGS[sh.a] || RANGS[0], de = sh.a > 0 ? RANGS[Math.max(0, Math.min(sh.de, sh.a - 1))] : null, suiv = RANGS[sh.a + 1], r = RANG || rangEtat(S, TODAY);
  const texte = !sh.apercu ? 'Tu gagnes ' + GAIN[a[0]][1] + '. ' + (suiv ? 'Prochain palier : le rang ' + suiv[0] + ', à ' + nf(suiv[1]) + ' XP.' : 'C’est le plus haut rang : tu peux être fier de ta régularité.')
    : !sh.a ? 'Le rang de départ : le tampon nu. La flamme arrive au rang D.'
    : sh.a <= r.idx ? 'Rang atteint, à ' + nf(a[1]) + ' XP. Tu y as gagné ' + GAIN[a[0]][1] + '.'
    : 'À ' + nf(a[1]) + ' XP, tu gagnes ' + GAIN[a[0]][1] + '. Il t’en manque ' + nf(a[1] - r.total) + '.';
  const h = '<div class="lvl r-' + a[0] + ' n' + sh.a + '"><i class="lvl-r"></i><div class="scn"><span class="ciel">' + nuage('a') + nuage('b') + '</span>' + (de ? tampon(de[0], { xl: true, aura: true, avant: true }) : '') + tampon(a[0], { xl: true, pop: true, aura: true, eveil: true }) + '</div>'
    + '<p class="lvl-k">' + (sh.apercu ? 'Aperçu' : 'Niveau supérieur') + '</p><p class="lvl-t">Rang ' + a[0] + '</p>'
    + (AVATARS.url(sh.a) ? '<p class="lvl-a"><img src="' + AVATARS.url(sh.a) + '" alt="Ton avatar du rang ' + a[0] + '"></p>' : '') + '<p class="lvl-p num">' + texte + '</p></div>';
  return { t: sh.apercu ? 'Aperçu du rang ' + a[0] : 'Nouveau rang', back: sh.apercu ? 'rang' : null, h,
    f: '<button class="btn line" data-a="niveau-rejoue">Revoir</button><button class="btn" data-a="' + (sh.apercu ? 'rang' : 'close') + '">' + (sh.apercu ? 'Retour aux rangs' : 'Continuer') + '</button>' };
};
ACTIONS['rang-apercu'] = el => openSheet('niveau', { a: +el.dataset.i, de: +el.dataset.i - 1, apercu: true });
ACTIONS['niveau-rejoue'] = () => renderSheet();
SHEETS.rang = sh => {
  const r = RANG || rangEtat(S, TODAY), s = r.semaine, sem = r.suivant ? Math.ceil(r.suivant.manque / XP_SEMAINE) : 0;
  let h = '<div class="scn r-' + r.lettre + '"><span class="ciel">' + nuage('a') + nuage('b') + '</span>' + tampon(r.lettre, { xl: true, pop: true, aura: true }) + '</div><p class="xp-grand num">' + xpTexte(r) + '</p><div class="xp-large">' + xpJauge(r) + '</div>'
    + '<p class="sub num" style="text-align:center;margin-top:8px">' + xpSuite(r) + (r.suivant ? '. ' + (sem <= 1 ? 'Une semaine complète suffit.' : 'Compte au moins ' + sem + ' semaines complètes.') : '') + '</p>';
  if (AVATARS.nb()) h += '<div class="ava-rangs" aria-hidden="true">' + RANGS.map((x, i) => '<span class="r-' + x[0] + (AVATARS.url(i) ? '' : ' vide') + (i <= r.idx ? ' fait' : '') + (i === r.idx ? ' ici' : '') + '">' + (AVATARS.url(i) ? '<img src="' + AVATARS.url(i) + '" alt="">' : '') + '</span>').join('') + '</div>';
  h += '<div class="ladder" role="group" aria-label="Échelle des rangs">' + RANGS.map((x, i) => '<button class="r-' + x[0] + (i <= r.idx ? ' fait' : '') + (i === r.idx ? ' ici' : '') + '" data-a="rang-apercu" data-i="' + i + '" aria-label="Rang ' + x[0] + ', ' + nf(x[1]) + ' XP' + (i === r.idx ? ', ton rang actuel' : i < r.idx ? ', atteint' : '') + '. Voir son passage">'
    + (x[0] === 'S' ? '<i class="stamp mini r-S"><b>S</b></i>' : '<b>' + x[0] + '</b>') + nf(x[1]) + '</button>').join('') + '</div><p class="hint" style="text-align:center;margin-top:10px">Touche un rang pour voir son passage.' + (PHOTOS.ok ? ' <button class="link" data-a="avatars" data-de="rang">' + (AVATARS.nb() ? 'Mes avatars' : 'Ajouter un avatar par rang') + '</button>' : '') + '</p>';
  h += '<h3 style="margin-top:22px">Tes missions</h3>' + missionsHtml(r);
  h += '<h3 id="xp-regles" style="margin-top:24px;scroll-margin-top:12px">Comment gagner des XP</h3>' + reglesXp(s.n);
  return { t: 'Rang et XP', h, f: '<button class="btn" data-a="close">Fermer</button>' };
};

VIEWS.accueil = () => {
  const d = TODAY, type = typeOf(d), cj = cibleJour(TG, type), day = S.days[d], tot = totalJour(day);
  const lw = latestWeight(S.body), st = depart('p'), obj = (S.profile.obj || {}).poids, tr = tendance(serie(S.body, 'p'), d, 21), plan = TG.plan;
  let h = caseDuJour(d, type, tot, cj);
  h += '<section class="sec" style="margin-top:26px"><div class="sec-h"><h2>Eau et compléments</h2></div>' + eauBloc(d, day, cj) + suppBloc(d, day, tot) + '</section>';
  h += rangBloc() + seriesBloc();          // le rang et ses missions juste sous l'eau : ce qu'il reste à faire aujourd'hui pour remplir la jauge

  /* À suivre : prochain repas prévu et séance du jour */
  const pj = planJour(d), meals = (day && day.meals) || {};
  const hh = new Date().getHours() + new Date().getMinutes() / 60, rang = hh < 10.5 ? 0 : hh < 15 ? 1 : hh < 18.5 ? 2 : 3, er = etatDuJour(d);
  const prochain = er ? er.prochain : SLOTS.slice(rang).concat(SLOTS.slice(0, rang)).find(s => !(meals[s] && meals[s].length));          // avec des horaires : le repas du moment ; sans : celui de la tranche de la journée
  const eq = er && prochain ? er.slots[prochain] : null, toutNote = SLOTS.every(s => (meals[s] && meals[s].length) || !pj.slots[s]);
  h += '<section class="sec"><div class="sec-h"><h2>À suivre</h2><button class="link" data-a="go" data-tab="repas" data-sub="journal">Ouvrir le journal</button></div>' + decaleNote(er) + '<div class="rows">';
  if (prochain && pj.slots[prochain]) {
    const sl = pj.slots[prochain];
    h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + prochain + '" data-d="' + d + '"><span class="sub">' + SLOTS_L[prochain] + ' prévu' + (sl.aj ? ', portions adaptées' : '') + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines</span>' + quandLigne(eq) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + prochain + '">Mangé</button></div>'
      + '<div class="plan"><div class="row-m"><span class="sub">Tu as mangé autre chose ? Photo, étiquette ou calories.</span></div><button class="btn sm line" data-a="ajout" data-d="' + d + '" data-s="' + prochain + '">' + ic(aiImg() ? 'camera' : 'pencil', 's') + 'Noter un écart</button></div>'
      + (eq && eq.etat === 'retard' && !eq.din ? '<div class="plan"><div class="row-m"><span class="sub">Tu ne le prendras pas ? Les repas suivants gardent leurs horaires.</span></div><button class="btn sm line" data-a="sauter" data-d="' + d + '" data-s="' + prochain + '">Sauter</button></div>' : '');
  } else h += '<div class="row"><div class="row-m"><span class="row-t">' + (toutNote ? 'Les quatre repas du jour sont notés' : 'Plus de repas à venir aujourd’hui') + '</span><span class="sub">Ajoute un extra depuis le journal si besoin.</span></div></div>';
  const br = brouillon(), faite = Object.values(S.workouts).some(w => w.done && w.date === d);
  if (br) h += '<div class="plan"><div class="row-m"><span class="sub">Séance en cours</span><span class="row-t">' + TYPES_L[br.type] + '</span></div><button class="btn sm" data-a="go" data-tab="sport" data-sub="seance">Reprendre</button></div>';
  else if (type !== 'repos' && !faite) h += '<div class="plan"><div class="row-m"><span class="sub">Séance du jour</span><span class="row-t">' + TYPES_L[type] + '</span><span class="sub">' + pl(((S.program && S.program[type]) || []).length, 'exercice', 'exercices') + ' au programme</span></div><button class="btn sm" data-a="seance-go" data-t="' + type + '">Démarrer</button></div>';
  else if (faite) h += '<div class="row"><div class="row-m"><span class="row-t">Séance du jour faite</span></div>' + pill('ok', 'notée') + '</div>';
  h += '</div></section>';


  /* Objectif : poids, plan daté, mètre ruban */
  h += '<section class="sec"><div class="sec-h"><h2>Objectif</h2><button class="link" data-a="objectifs">' + (obj ? 'Modifier' : 'Fixer un objectif') + '</button></div>';
  h += '<div class="goal-n"><div><span class="lbl">Poids</span><div class="big num">' + nf(lw.v, 1) + '<small>kg</small></div><span class="sub">pesée du ' + fmtJ(lw.d) + '</span></div><dl class="hero-k">';
  h += '<div><dt>Depuis le ' + fmtJ(st.d) + '</dt><dd class="num">' + (lw.d === st.d ? 'point de départ' : sgn(lw.v - st.v, 1) + ' kg') + '</dd></div>';
  if (obj) h += '<div><dt>Jusqu’à l’objectif</dt><dd class="num">' + (Math.abs(lw.v - obj) < 0.05 ? 'atteint' : nf(Math.abs(lw.v - obj), 1) + ' kg') + '</dd></div>';
  h += '<div><dt>Tendance</dt><dd class="num">' + (tr ? sgn(tr.semaine, 1) + ' kg par semaine' : 'lisible dès 4 pesées') + '</dd></div></dl></div>';
  h += '<div class="tape" data-tape="poids"></div>';
  if (plan && !plan.atteint && !plan.passe) h += '<p class="sub num" style="margin-top:4px">Plan : ' + nf(plan.cible, 1) + ' kg le ' + fmtJ(plan.fin, { day: 'numeric', month: 'long', year: 'numeric' }) + ', soit ' + nf(TG.parSemaine, 2) + ' kg par semaine' + (plan.limite ? ' (rythme plafonné)' : '') + '.</p>';
  if (serie(S.body, 'p').length > 1 || (plan && !plan.passe)) h += '<div class="chart" data-chart="poids-accueil" style="margin-top:10px"></div>';
  h += '<div class="acts"><button class="btn" data-a="mesure">Noter une pesée</button></div></section>';

  /* Composition */
  const bl = bilans(S.body), b = bl[bl.length - 1], bp = bl[bl.length - 2], ta = serie(S.body, 't'), tl = ta[ta.length - 1], tp = ta[ta.length - 2], MG = Object.assign({}, MARGES, S.profile.marges || {});
  const flou = !!bp && fiabiliteBilans(bp, b, S.profile.marges).rapide;          // bilans trop rapprochés : les écarts de graisse et de muscle restent neutres
  h += '<section class="sec"><div class="sec-h"><h2>Composition</h2><button class="link" data-a="go" data-tab="corps" data-sub="suivi">Voir le suivi</button></div>';
  if (b) {
    const quand = bp ? 'depuis le ' + fmtJ(bp.d) : 'bilan du ' + fmtJ(b.d);
    h += '<div class="tiles"><button class="tile" data-a="go" data-tab="corps" data-sub="bilans"><span class="lbl">Masse grasse</span><b class="num">' + nf(b.mg, 1) + '<small> kg</small></b><span class="sub num">' + (b.tg != null ? nf(b.tg, 1) + ' %' : '') + '</span>' + (bp ? deltaTxt(b.mg - bp.mg, 1, 'kg', flou ? null : 'bas', MG.mg) : '') + '</button>'
      + '<button class="tile" data-a="go" data-tab="corps" data-sub="bilans"><span class="lbl">Muscle</span><b class="num">' + nf(b.mm, 1) + '<small> kg</small></b><span class="sub">' + quand + '</span>' + (bp ? deltaTxt(b.mm - bp.mm, 1, 'kg', flou ? null : 'haut', MG.mm) : '') + '</button>'
      + '<button class="tile" data-a="' + (tl ? 'go' : 'mesure') + '" data-tab="corps"><span class="lbl">Tour de taille</span>' + (tl ? '<b class="num">' + nf(tl.v, 1) + '<small> cm</small></b><span class="sub">le ' + fmtJ(tl.d) + '</span>' + (tp ? deltaTxt(tl.v - tp.v, 1, 'cm', 'bas') : '') : '<b>à mesurer</b><span class="sub">au niveau du nombril</span>') + '</button></div>'
      + (flou ? '<p class="hint" id="compo-flou" style="margin-top:8px">Bilans trop rapprochés : ces écarts de graisse et de muscle viennent surtout de la mesure. À confirmer au prochain bilan.</p>' : '');
  } else h += vide('Ajoute ton premier bilan de composition corporelle pour suivre la graisse et le muscle séparément.') + '<div class="acts"><button class="btn line" data-a="go" data-tab="corps" data-sub="bilans">Ajouter un bilan</button></div>';
  h += '</section>';

  const an = analyse(S, d), c = an.cartes[0];
  h += '<section class="sec"><div class="sec-h"><h2>Coach</h2></div><div class="bulle"><button class="note" data-a="go" data-tab="coach"><span class="' + TON[c.ton][1] + '">' + ic(TON[c.ton][0]) + '</span><b>' + esc(c.titre) + '</b><p>' + esc(c.texte) + '</p></button></div></section>';
  return h;
};

/* Type de jour (repos, Push, Pull) pour une date */
ACTIONS.type = el => openSheet('type', { d: el.dataset.d });
SHEETS.type = s => {
  const cur = typeOf(s.d);
  return { t: 'Quel jour est-ce ?', h: '<p class="sub" style="padding:8px 0">Les jours de séance, la cible monte de 200 kcal et la collation se place autour de l’entraînement.</p>'
    + ['repos', 'push', 'pull'].map(t => '<button class="opt" data-a="type-set" data-t="' + t + '" aria-pressed="' + (cur === t) + '"><span class="row-m"><span class="row-t">' + (t === 'repos' ? 'Jour de repos' : 'Séance ' + TYPES_L[t]) + '</span><span class="sub num">' + nf(cibleJour(TG, t).k) + ' kcal</span></span>' + (cur === t ? ic('check') : '') + '</button>').join('') };
};
ACTIONS['type-set'] = el => { const d = SHEET.d, t = el.dataset.t; closeSheet(true); mutate('days/' + d, day => { day.type = t; if (day.eau) day.ec = cibleJour(TG, t).eau; }); };      // la cible d'eau du jour suit le type de journée

/* =====================================================================
   INTERFACE (2/3) : repas (journal, menus, courses)
   ===================================================================== */
VIEWS.repas = () => seg('repas', [['journal', 'Journal'], ['menus', 'Menus'], ['courses', 'Courses']]) + ({ journal: vJournal, menus: vMenus, courses: vCourses }[UI.repas] || vJournal)();

function facts(t) {
  return '<div class="facts"><div class="kv"><b>Énergie</b><b class="num">' + nf(Math.round(t.k)) + ' kcal</b></div><div class="kv"><span>Protéines</span><span class="num">' + nf(Math.round(t.p)) + ' g</span></div>'
    + '<div class="kv"><span>Glucides</span><span class="num">' + nf(Math.round(t.g)) + ' g</span></div><div class="kv"><span>Lipides</span><span class="num">' + nf(Math.round(t.l)) + ' g</span></div></div>';
}
const typeChip = (d, type) => '<button class="chip" data-a="type" data-d="' + d + '">' + (type === 'repos' ? 'Jour de repos' : 'Jour ' + TYPES_L[type]) + ic('chevron-down', 's') + '</button>';

/* ---------- Journal ---------- */
function slotBloc(d, s, items, sl, e) {
  const k = items.reduce((a, it) => a + (it.k || 0) * (it.x || 1), 0), hs = items.map(it => it.h).filter(v => typeof v === 'number'), saute = !!(e && e.etat === 'saute');
  let h = '<article class="slot"><header><h3>' + SLOTS_L[s] + '</h3>' + (items.length ? '<span class="sub num">' + (hs.length ? 'à ' + esc(hTexte(Math.min(...hs))) + (items[0].tard ? ' (en retard)' : '') + ', ' : '') + nf(Math.round(k)) + ' kcal</span>' : '') + '</header>';
  for (const it of items) {
    const x = it.x || 1, fr = fracText(x, 0.02);
    h += '<button class="item" data-a="item" data-d="' + d + '" data-s="' + s + '" data-i="' + esc(it.id) + '">' + ic('check', 's') + '<span>' + esc(it.n) + (it.ing && versionTexte(it.sans, it.ing) ? ' <small class="sub">' + esc(versionTexte(it.sans, it.ing)) + '</small>' : '') + (x !== 1 ? ' <small class="sub">× ' + (fr ? fr.t : fv(x)) + '</small>' : '') + '</span><span class="num sub">' + nf(Math.round((it.p || 0) * x)) + ' g prot.</span><span class="num">' + nf(Math.round((it.k || 0) * x)) + ' kcal</span></button>';
  }
  if (!items.length && sl && saute) h += '<div class="plan"><div class="row-m"><span class="row-t saute">' + esc(sl.meal.n) + '</span><span class="sub">Repas sauté</span></div><button class="btn sm line" data-a="sauter-non" data-d="' + d + '" data-s="' + s + '">Annuler</button></div>';
  else if (!items.length && sl) h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + s + '" data-d="' + d + '"><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + (sl.aj ? 'Portions adaptées : ' : 'Prévu : ') + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines' + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span>' + quandLigne(e) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + s + '">Mangé</button></div>';
  h += '<div class="liens"><button class="link" data-a="ajout" data-d="' + d + '" data-s="' + s + '">' + (s === 'extra' ? 'Ajouter un extra' : items.length ? 'Ajouter autre chose' : 'J’ai mangé autre chose') + '</button>'
    + (!items.length && sl && e && ((e.etat === 'retard' && !e.din) || e.etat === 'trop') ? '<button class="link" data-a="sauter" data-d="' + d + '" data-s="' + s + '">Sauter ce repas</button>' : '') + '</div></article>';
  return h;
}
function ressenti(d, day) {
  const ci = (day && day.ci) || {};
  const q = [['f', 'Faim', 'aucune', 'constante'], ['e', 'Énergie', 'à plat', 'en pleine forme'], ['r', 'Récupération et sommeil', 'mauvais', 'excellents']];
  return '<section class="sec"><div class="sec-h"><h2>Ressenti du jour</h2></div><p class="hint">Facultatif. Le coach s’en sert pour ajuster tes apports.</p>'
    + q.map(x => '<div class="f"><span class="flabel">' + x[1] + ' <small class="sub">de 1 (' + x[2] + ') à 5 (' + x[3] + ')</small></span><div class="dots" role="group" aria-label="' + x[1] + '">'
      + [1, 2, 3, 4, 5].map(n => '<button data-a="ci" data-d="' + d + '" data-k="' + x[0] + '" data-n="' + n + '" aria-pressed="' + (ci[x[0]] === n) + '">' + n + '</button>').join('') + '</div></div>').join('') + '</section>';
}
function vJournal() {
  const d = UI.jour || TODAY, type = typeOf(d), cj = cibleJour(TG, type), day = S.days[d], tot = totalJour(day), pj = planJour(d), meals = (day && day.meals) || {};
  const titre = d === TODAY ? 'Aujourd’hui' : d === addDays(TODAY, -1) ? 'Hier' : d === addDays(TODAY, 1) ? 'Demain' : cap(fmtJ(d, { weekday: 'long' }));
  let h = '<div class="dnav"><button class="ibtn" data-a="jour" data-n="-1" aria-label="Jour précédent">' + ic('chevron-left') + '</button><button class="dnav-c" data-a="jour-auj" aria-label="Revenir à aujourd’hui"><b>' + titre + '</b><span class="sub">' + fmtJ(d, { day: 'numeric', month: 'long' }) + '</span></button><button class="ibtn" data-a="jour" data-n="1" aria-label="Jour suivant"' + (d >= addDays(TODAY, 7) ? ' disabled' : '') + '>' + ic('chevron-right') + '</button></div>';
  const rb = resteBloc(d);
  h += '<section class="sec" style="margin-top:8px"><div class="sec-h"><h2>Apports</h2>' + typeChip(d, type) + '</div>' + apports(tot, cj) + (rb ? '<div class="reste">' + rb + '</div>' : '') + '</section>';
  const er = etatDuJour(d);
  h += '<section class="sec"><div class="sec-h"><h2>Repas</h2><button class="link" data-a="aliments">Mes aliments</button></div>' + decaleNote(er) + '<div class="rows">';
  for (const s of SLOTS) h += slotBloc(d, s, meals[s] || [], pj.slots[s], er ? er.slots[s] : null);
  h += slotBloc(d, 'extra', meals.extra || [], null) + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Eau et compléments</h2></div>' + eauBloc(d, day, cj) + suppBloc(d, day, tot) + '</section>';
  return h + ressenti(d, day);
}
const joursVus = new Set();
async function chargerJour(d) {
  if (Sync.mode !== 'cloud' || !Sync.synced || S.days[d] || joursVus.has(d) || d > addDays(TODAY, -60)) return;
  joursVus.add(d);
  try { const snap = await refOf('days/' + d).get(); if (snap.exists && !Sync.dirty.has('days/' + d)) { S.days[d] = clone(snap.data()); scheduleRender(); } } catch (e) { joursVus.delete(d); }
}
ACTIONS.jour = el => { const d = addDays(UI.jour || TODAY, +el.dataset.n); if (d > addDays(TODAY, 7)) return; UI.jour = d === TODAY ? null : d; chargerJour(d); render(); };
ACTIONS['jour-auj'] = () => { UI.jour = null; render(); };
ACTIONS.ci = el => mutate('days/' + el.dataset.d, day => { day.ci = day.ci || {}; const n = +el.dataset.n; if (day.ci[el.dataset.k] === n) delete day.ci[el.dataset.k]; else day.ci[el.dataset.k] = n; });

function itemDuCreneau(sl) {
  const w = sl.ing.filter(i => i.f === 'whey').reduce((a, i) => a + i.q / 30, 0);
  const it = { id: newId(), n: sl.meal.n, k: Math.round(sl.tot.k), p: +sl.tot.p.toFixed(2), g: +sl.tot.g.toFixed(2), l: +sl.tot.l.toFixed(2), x: 1, mid: sl.meal.id };     // deux décimales : le journal affiche les mêmes arrondis que la recette
  if (w) it.w = +w.toFixed(2);
  it.ing = ingDuCreneau(sl);                                                         // la recette telle qu'elle était prévue ce jour-là, ajouts compris
  if (sl.sans.length) it.sans = sl.sans.filter(f => it.ing.some(v => !estAjout(v) && v[0] === f));
  return it;
}
ACTIONS.mange = el => {
  const d = el.dataset.d, s = el.dataset.s, sl = planJour(d).slots[s]; if (!sl) return;
  eclat(el, 'var(--orange)');
  if (SHEET) closeSheet(true);
  if (mutate('days/' + d, day => { day.meals = day.meals || {}; (day.meals[s] = day.meals[s] || []).push(Object.assign(itemDuCreneau(sl), heureDeSaisie(d, s))); plusSaute(day, s); })) toast(SLOTS_L[s] + ' noté' + suiteRepas(d));
};
/* Un repas noté aujourd'hui garde son heure : le délai avant le suivant part de là. S'il est pris après son heure limite, il est marqué « en retard ». */
const enRetardA = (d, s, h) => {                                         // d'après les repas d'avant seulement : le repas se juge sur sa propre heure limite
  const day = S.days[d] || {}, m = {}; SLOTS.slice(0, SLOTS.indexOf(s)).forEach(x => { if (day.meals && day.meals[x]) m[x] = day.meals[x]; });
  const er = etatRepas({ meals: m }, planJour(d), heuresDe(S.profile), h);
  return !!(er && er.slots[s] && er.slots[s].etat === 'retard');
};
const heureDeSaisie = (d, s) => {
  if (d !== TODAY || s === 'extra') return {};
  const meals = (S.days[d] || {}).meals || {}, h = nowMin();
  if (SLOTS.slice(SLOTS.indexOf(s) + 1).some(x => (meals[x] || []).length)) return {};          // noté après un repas plus tardif : son heure n'est pas connue, elle se complète à la main
  return !(meals[s] || []).length && enRetardA(d, s, h) ? { h, tard: true } : { h };
};
const plusSaute = (day, s) => { if (!day.saute || !day.saute[s]) return; day.saute = Object.assign({}, day.saute); delete day.saute[s]; if (!Object.keys(day.saute).length) delete day.saute; };
function suiteRepas(d) {
  const er = etatDuJour(d), e = er && er.prochain ? er.slots[er.prochain] : null; if (!e) return '';
  const quand = e.etat === 'attente' ? ' pas avant ' + hTexte(e.dispo) : ' vers ' + hTexte(e.vers);
  if (er.decale || er.hors) return '. Journée décalée : ' + NOMS_REPAS[e.s] + quand + '.';          // la suite complète reste affichée dans la page
  return e.etat === 'attente' ? '. ' + SLOTS_L[e.s] + ' :' + quand + '.' : '';
}
ACTIONS.sauter = el => { const d = el.dataset.d, s = el.dataset.s; if (mutate('days/' + d, day => { day.saute = Object.assign({}, day.saute); day.saute[s] = true; })) toast(SLOTS_L[s] + ' sauté'); };
ACTIONS['sauter-non'] = el => { const d = el.dataset.d, s = el.dataset.s; mutate('days/' + d, day => plusSaute(day, s)); };

/* Élément du journal : portion, retrait */
ACTIONS.item = el => openSheet('item', { d: el.dataset.d, s: el.dataset.s, i: el.dataset.i });
function itemCourant() { const day = SHEET && S.days[SHEET.d]; return day && day.meals && (day.meals[SHEET.s] || []).find(x => x.id === SHEET.i); }
/* Ingrédients d'un plat du carnet noté au journal : ceux gardés à la saisie ; pour une saisie plus ancienne, ceux du plan du jour,
   à condition que les valeurs notées soient bien celles de ce plan.
   Un ingrédient noté : [aliment, grammes] s'il vient de la recette, [aliment, grammes, 1] s'il a été ajouté, ou la fiche d'un aliment à soi. */
const ingDuCreneau = sl => sl.tous.filter(i => i.v || i.q > 0).map(i => (i.v ? Object.assign({}, i.v, { x: i.x }) : i.plus ? [i.f, +i.q.toFixed(1), 1] : [i.f, +i.q.toFixed(1)]));
const estAjout = i => !Array.isArray(i) || !!i[2];
function ingDeItem(it, d, s) {
  if (Array.isArray(it.ing) && it.ing.length) return { ing: it.ing, sans: it.sans || [] };
  if (!it.mid) return null;
  const sl = planJour(d).slots[s]; if (!sl || sl.id !== it.mid) return null;
  const ing = ingDuCreneau(sl), sans = sl.sans.filter(f => ing.some(v => !estAjout(v) && v[0] === f)), t = macrosItem(ing, sans);
  return Math.abs(t.k - it.k) <= 1.5 && Math.abs(t.p - it.p) <= 0.3 ? { ing, sans } : null;
}
/* Une ligne d'ingrédient à cocher. cle : l'aliment pour un ingrédient de la recette, « p » et son rang pour un ajout. */
const ligneIng = (c, cle, nom, coche, qte, note) => '<label class="check ing"><input type="checkbox" id="ing-' + cle + '" data-c="' + c + '" data-f="' + cle + '"' + (coche ? ' checked' : '') + '><span>' + esc(nom) + (note ? ' <small class="sub">' + note + '</small>' : '') + '</span><em class="num">' + (coche ? esc(qte) : 'retiré') + '</em></label>';
const boutonPlus = a => '<p style="margin-top:10px"><button class="link" data-a="' + a + '">Ajouter un ingrédient</button></p>';
SHEETS.item = () => {
  const it = itemCourant(); if (!it) return { t: 'Journal', h: '<p class="empty">Cet élément n’est plus dans le journal.</p>' };
  const x = it.x || 1, src = ingDeItem(it, SHEET.d, SHEET.s);
  let h = facts({ k: it.k * x, p: it.p * x, g: it.g * x, l: it.l * x }) + '<div class="f"><span class="flabel">Portion mangée</span><div class="chips">'
    + [0.5, 0.75, 1, 1.25, 1.5, 2].map(v => '<button class="chip" data-a="item-x" data-x="' + v + '" aria-pressed="' + (x === v) + '">' + fracText(v, 0.02).t + '</button>').join('') + '</div></div>';
  if (src) {
    let n = 0;
    h += '<h3 style="margin-top:16px">Dans ton assiette</h3><div class="rows">' + src.ing.map(i => (estAjout(i) ? ligneIng('item-plus', 'p' + (n++), nomIng(i), true, qteIng(i, x), 'ajouté') : ligneIng('item-ing', i[0], F[i[0]].n, !src.sans.includes(i[0]), qtyText(i[0], i[1] * x)))).join('') + '</div>'
      + boutonPlus('item-ajout') + '<p class="hint" style="margin-top:8px">Décoche ce que tu n’as pas mangé, ajoute ce que tu as mis en plus : les calories et les protéines se recalculent.</p>';
  }
  if (SHEET.s !== 'extra' && (typeof it.h === 'number' || SHEET.d === TODAY)) h += fld('item-h', 'Heure du repas', typeof it.h === 'number' ? hhmm(it.h) : '', { type: 'time', c: 'item-h' })
    + '<p class="hint">Le délai avant le repas suivant part de cette heure. Corrige-la si tu notes ton repas après coup.</p>';
  return { t: it.n, h, f: '<button class="btn line" data-a="item-del">Retirer du journal</button><button class="btn" data-a="close">Terminé</button>' };
};
CHANGES['item-h'] = el => {
  const { d, s, i } = SHEET, m = minDe(el.value), tard = m != null && d === TODAY && enRetardA(d, s, m);
  mutate('days/' + d, day => { const l = (day.meals || {})[s] || [], q = l.find(v => v.id === i); if (!q) return; if (m == null) delete q.h; else q.h = m; if (l[0] === q) { if (tard) q.tard = true; else delete q.tard; } });
};
/* Réécrit un repas noté d'après ses ingrédients. */
function majItem(d, s, i, ing, sans) {
  return mutate('days/' + d, day => {
    const q = ((day.meals || {})[s] || []).find(v => v.id === i); if (!q) return;
    const t = macrosItem(ing, sans), w = ing.filter(v => Array.isArray(v) && v[0] === 'whey' && (v[2] || !sans.includes('whey'))).reduce((a, v) => a + v[1] / 30, 0);
    q.ing = JSON.parse(JSON.stringify(ing)); if (sans.length) q.sans = sans; else delete q.sans;
    q.k = Math.round(t.k); q.p = +t.p.toFixed(2); q.g = +t.g.toFixed(2); q.l = +t.l.toFixed(2);
    if (w) q.w = +w.toFixed(2); else delete q.w;
  });
}
const VIDE = 'Garde au moins un ingrédient de la recette, ou retire le repas du journal.';
CHANGES['item-ing'] = el => {
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s), f = el.dataset.f; if (!src) return;
  const recette = src.ing.filter(v => !estAjout(v)).map(v => v[0]), garde = src.sans.filter(v => v !== f).concat(el.checked ? [] : [f]), sans = recette.filter(v => garde.includes(v));
  if (sans.length >= recette.length) { el.checked = true; return toast(VIDE); }
  majItem(d, s, i, src.ing, sans); renderSheet();
};
CHANGES['item-plus'] = el => {                               // décocher un ajout le retire de l'assiette
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s), n = +String(el.dataset.f).slice(1); if (!src) return;
  let k = -1; const ing = src.ing.filter(v => !estAjout(v) || ++k !== n);
  majItem(d, s, i, ing, src.sans); renderSheet();
};
ACTIONS['item-ajout'] = () => {
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s); if (!src) return;
  if (src.ing.filter(estAjout).length >= MAX_PLUS) return toast('Huit ajouts au plus par plat.');
  openSheet('ajout', { d, s, etape: 'liste', q: '', dest: { vue: 'item', d, s, i } });
};
ACTIONS['item-x'] = el => { const { d, s, i } = SHEET, x = +el.dataset.x; mutate('days/' + d, day => { const it = (day.meals[s] || []).find(q => q.id === i); if (it) it.x = x; }); renderSheet(); };
ACTIONS['item-del'] = () => { const { d, s, i } = SHEET; closeSheet(true); mutate('days/' + d, day => { day.meals[s] = (day.meals[s] || []).filter(q => q.id !== i); }); toast('Retiré du journal'); };

/* ---------- Ajouter un aliment, noter un écart ---------- */
const plat = platTexte;
ACTIONS.ajout = el => openSheet('ajout', { d: el.dataset.d, s: el.dataset.s, etape: 'liste', q: '' });
/* Sans rien taper : quelques aliments courants, pour montrer ce que la liste contient. */
const IDEES_PLAT = ['Gouda', 'Emmental', 'Fromage râpé', 'Mayonnaise', 'Ketchup', 'Beurre', 'Avocat', 'Jambon blanc', 'Œuf au plat', 'Huile d’olive'];
const IDEES = ['Œuf dur', 'Pain blanc', 'Banane', 'Yaourt nature', 'Pâtes cuites', 'Riz blanc cuit', 'Blanc de poulet cuit', 'Frites', 'Pizza', 'Sandwich garni', 'Hamburger', 'Cola'];
const kcalProt = (k, p) => nf(Math.round(k)) + ' kcal, ' + nf(Math.round(p)) + ' g de protéines';
/* Produits d'enseigne : d'où viennent les chiffres, en une phrase sous la liste, et plus en détail au moment de choisir la quantité. */
const SRC_LISTE = { m: 'McDonald’s : valeurs publiées par l’enseigne en Belgique.', q: 'Quick : valeurs publiées par l’enseigne en Belgique.', o: 'O’Tacos : estimations, l’enseigne ne publie pas les valeurs de ses tacos.' };
const SRC_FICHE = { m: 'Valeurs publiées par McDonald’s Belgique, relevées fin 2026.', q: 'Valeurs publiées par Quick Belgique, relevées fin 2026.',
  o: 'Estimation : O’Tacos ne publie pas les valeurs de ses tacos. Chiffres tirés de l’analyse de l’association CLCV (2023), pour un tacos avec frites et sauce fromagère. Les viandes et les sauces choisies changent le total.' };
const ligneAliment = f => { const q = f.ug * (f.n0 || 1); return ['f:' + f.id, f.n, (f.u1 ? qtyText(f.id, q) : 'la pièce (' + grText(f.ug) + ')') + ' : ' + kcalProt(f.k * q / 100, f.p * q / 100) + (f.est ? ', estimation' : '')]; };
function resultats(q) {
  const mots = motsCles(q), k = mots.length > 0, out = [], plat1 = !!(SHEET && SHEET.dest);          // plat1 : on complète un plat, on ne note pas un repas
  const tri = (liste, nom, max) => (k ? liste.map(x => [noteRecherche(mots, nom(x)), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]) : liste).slice(0, max);
  const mes = tri((S.foods && S.foods.list) || [], f => f.n, k ? 12 : 6);
  if (mes.length) out.push(['Mes aliments', mes.map(f => ['c:' + f.id, f.n, (f.u ? f.u + ' : ' : '') + kcalProt(f.k, f.p)])]);
  let quotidien = false, vus = [];
  const creer = '<p style="margin-top:14px"><button class="link" data-a="aliment" data-nom="' + esc(q.trim().slice(0, 80)) + '">' + (k ? 'Créer « ' + esc(q.trim().slice(0, 40)) + ' » dans mes aliments' : 'Créer un aliment à moi') + '</button></p>';
  if (k) {
    const pl = plat1 ? [] : tri(MEALS, m => m.n, 5), fo = chercherAliments(q, pl.length ? 14 : 30, plat1);
    if (fo.length) { out.push(['Aliments et plats', fo.map(ligneAliment)]); quotidien = fo.some(f => f.b); vus = fo; }
    if (pl.length) out.push(['Plats du carnet', pl.map(m => { const t = macrosRepas(m.id); return ['m:' + m.id, m.n, kcalProt(t.k, t.p)]; })]);
  } else {
    const idees = (plat1 ? IDEES_PLAT : IDEES).map(n => Object.values(F).find(f => f.b && f.n === n)).filter(Boolean);
    if (idees.length) { out.push(['Quelques idées', idees.map(ligneAliment)]); quotidien = true; vus = idees; }
  }
  if (plat1 && !out.length) return '<p class="empty">Rien ne correspond. Essaie un mot plus simple. Un aliment absent de la liste se crée dans « Mes aliments », depuis le journal.</p>';
  if (!out.length) return '<p class="empty">Rien ne correspond. Essaie un mot plus simple, ou note les calories toi-même' + (aiOk() ? ', ou fais estimer ton repas' : '') + '.</p>' + creer;
  return out.map(g => '<h3 style="margin-top:14px">' + g[0] + '</h3>' + g[1].map(r => '<button class="opt" data-a="ajout-sel" data-k="' + esc(r[0]) + '"><span class="row-m"><span class="row-t">' + esc(r[1]) + '</span><span class="sub num">' + esc(r[2]) + '</span></span>' + ic('plus') + '</button>').join('')).join('')
    + (plat1 ? '' : creer) + (quotidien ? '<p class="hint" style="margin-top:12px">' + [k ? '' : 'Tape quelques lettres : la liste compte ' + nf(Object.values(F).filter(f => !f.dbl && !(plat1 && f.src)).length) + ' aliments et plats' + (plat1 ? '.' : ', dont les classiques de McDonald’s, Quick et O’Tacos.'),
      vus.some(f => f.b && !f.src) ? 'Valeurs pour 100 g : table Ciqual 2025 de l’Anses. Les portions sont des repères : indique les grammes si tu connais le poids.' : '']
      .concat(['m', 'q', 'o'].filter(e => vus.some(f => f.src === e)).map(e => SRC_LISTE[e])).filter(Boolean).join(' ') + '</p>' : '');
}
function selection(k) {
  const t = k.slice(0, 1), id = k.slice(2);
  if (t === 'f') { const f = F[id]; return { type: 'f', id, n: f.n, pas: f.m === 'f' ? 0.25 : f.half ? 0.5 : 1, n0: f.n0 || 1 }; }
  if (t === 'm') { const m = MEAL[id], x = macrosRepas(id); return { type: 'x', n: m.n, k: x.k, p: x.p, g: x.g, l: x.l, mid: id, w: m.ing.filter(i => i[0] === 'whey').reduce((a, i) => a + i[1] / 30, 0) }; }
  const c = ((S.foods && S.foods.list) || []).find(f => f.id === id); return c ? { type: 'x', n: c.n, k: c.k, p: c.p, g: c.g, l: c.l, cid: c.id, u: c.u || '' } : null;
}
const totalEst = res => res.filter(x => x.on).reduce((a, x) => { a.k += x.k; a.p += x.p * x.f; return a; }, { k: 0, p: 0 });
const totalEstTxt = res => { const t = totalEst(res); return nf(Math.round(t.k)) + ' kcal, ' + nf(Math.round(t.p)) + ' g de protéines'; };
SHEETS.ajout = s => {
  if (s.etape === 'portion') {
    const c = s.sel; let t, corps;
    if (c.type === 'f') {
      const f = F[c.id], q = s.g != null ? s.g : s.n * f.ug; t = { k: f.k * q / 100, p: f.p * q / 100, g: f.g * q / 100, l: f.l * q / 100 };
      corps = '<div class="kv"><span>Quantité</span><span class="step"><button class="ibtn" data-a="ajout-n" data-n="-1" aria-label="Moins">' + ic('minus') + '</button><b class="num" id="ajout-qte" style="min-width:150px">' + esc(s.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(c.id, q)) + '</b><button class="ibtn" data-a="ajout-n" data-n="1" aria-label="Plus">' + ic('plus') + '</button></span></div>'
        + fld('ajout-g', f.liq ? 'Ou une quantité précise (ml)' : 'Ou une quantité précise (g)', s.g != null ? fv(s.g) : '', { mode: 'decimal', i: 'ajout-g' })
        + (f.src ? '<p class="hint" id="ajout-src">' + SRC_FICHE[f.src] + '</p>' : '');
    } else {
      const x = s.n; t = { k: c.k * x, p: c.p * x, g: c.g * x, l: c.l * x };
      corps = '<div class="f"><span class="flabel">Portion' + (c.u ? ' <small class="sub">1 = ' + esc(c.u) + '</small>' : '') + '</span><div class="chips">' + [0.5, 0.75, 1, 1.25, 1.5, 2].map(v => '<button class="chip" data-a="ajout-x" data-x="' + v + '" aria-pressed="' + (x === v) + '">' + fracText(v, 0.02).t + '</button>').join('') + '</div></div>';
    }
    return { t: c.n, back: 'ajout-retour', h: '<div id="ajout-facts">' + facts(t) + '</div>' + corps, f: '<button class="btn" data-a="ajout-ok">' + (s.dest ? 'Ajouter à ce plat' : 'Ajouter au journal') + '</button>' };
  }
  if (s.etape === 'libre') {
    const v = s.val || {};
    return { t: 'Noter les calories', back: 'ajout-retour', h: '<form data-f="ajout-libre" id="f-libre">' + fld('k', 'Énergie (kcal)', fv(v.k), { mode: 'decimal', ph: '650' }) + fld('n', 'Nom (facultatif)', v.n || '', { ph: 'Sandwich du midi' })
      + '<div class="grid3">' + fld('p', 'Protéines (g)', fv(v.p), { mode: 'decimal' }) + fld('g', 'Glucides (g)', fv(v.g), { mode: 'decimal' }) + fld('l', 'Lipides (g)', fv(v.l), { mode: 'decimal' }) + '</div>'
      + '<p class="hint">Seules les calories sont nécessaires. Les protéines, glucides et lipides se lisent sur l’emballage quand il y en a un.</p>'
      + '<label class="check"><input type="checkbox" id="garder" name="garder"><span>Garder dans mes aliments pour la prochaine fois</span></label></form>',
      f: '<button class="btn" form="f-libre">Ajouter au journal</button>' };
  }
  if (s.etape === 'ia') {
    const photo = s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Photo du repas à estimer">' : '';
    return { t: s.img ? 'Photo du repas' : 'Décrire le repas', back: 'ajout-retour', h: photo + '<form data-f="ajout-ia" id="f-ia"><div class="f"><label for="desc">' + (s.img ? 'Précision (facultatif)' : 'Qu’as-tu mangé ?') + '</label><textarea class="in" id="desc" name="desc" data-i="ajout-desc" placeholder="' + (s.img ? 'J’ai mangé la moitié de l’assiette, sans le pain' : 'Une assiette de spaghetti bolognaise au restaurant et une eau pétillante') + '">' + esc(s.desc || '') + '</textarea>'
      + '<span class="hint">Claude estime les calories, tu vérifies avant d’ajouter.' + (AUTONOME ? ' La photo part directement chez Anthropic avec ta clé API.' : '') + '</span></div></form>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : ''),
      f: (aiImg() ? '<label class="btn line filebtn">' + ic('camera', 's') + (s.img ? 'Changer' : 'Photo') + '<input type="file" accept="image/*" id="ajout-photo2" data-c="ajout-photo"' + (s.busy ? ' disabled' : '') + '></label>' : '') + '<button class="btn" form="f-ia"' + (s.busy ? ' disabled' : '') + '>' + (s.busy ? 'Estimation en cours…' : 'Estimer') + '</button>' };
  }
  if (s.etape === 'est') {
    const conf = { haute: 'Estimation assez sûre', moyenne: 'Estimation moyenne, à vérifier', faible: 'Estimation incertaine, à vérifier de près' }[s.conf] || 'Estimation à vérifier';
    return { t: 'Vérifie l’estimation', back: 'ajout-est-retour', h: (s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Photo du repas estimé" style="max-height:22vh">' : '')
      + '<p style="padding:8px 0 2px">' + pill(s.conf === 'haute' ? 'ok' : 'info', conf) + '</p>' + (s.rem ? '<p class="hint">' + esc(s.rem) + '</p>' : '')
      + '<div class="rows" style="margin-top:6px">' + s.res.map((x, i) => '<div class="est"><input type="checkbox" class="okc" id="est-on-' + i + '" data-c="est-on" data-n="' + i + '"' + (x.on ? ' checked' : '') + ' aria-label="Compter ' + esc(x.n) + '"><label for="est-on-' + i + '" class="row-m"><span class="row-t">' + esc(x.n) + '</span><span class="sub">' + esc(x.portion) + '</span></label><input class="nin" id="est-k-' + i + '" inputmode="numeric" value="' + Math.round(x.k) + '" data-i="est-k" data-n="' + i + '" aria-label="Calories de ' + esc(x.n) + '"></div>').join('') + '</div>'
      + '<div class="kv" style="border-top:3px solid var(--line);margin-top:4px"><b>Total</b><b class="num" id="est-total">' + totalEstTxt(s.res) + '</b></div><p class="hint">Corrige les calories d’une ligne ou décoche ce que tu n’as pas mangé. Une estimation sur photo peut s’écarter d’un quart de la réalité.</p>',
      f: '<button class="btn" data-a="est-ok">Ajouter au journal</button>' };
  }
  if (s.dest) return { t: 'Ajouter à ce plat', back: 'ajout-dest-retour', h: '<div class="f" style="margin-top:10px"><label for="ajout-q">Cherche l’aliment à ajouter</label><input class="in" id="ajout-q" data-i="ajout-q" value="' + esc(s.q) + '" placeholder="gouda, mayonnaise, avocat" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="ajout-res">' + resultats(s.q) + '</div>' };
  const titre = { pdj: 'Ajouter au petit-déjeuner', dej: 'Ajouter au déjeuner', col: 'Ajouter à la collation', din: 'Ajouter au dîner', extra: 'Ajouter un extra' }[s.s];
  let rapide = '<div class="quick">';
  if (aiImg()) rapide += '<label class="btn filebtn">' + ic('camera') + 'Photo du repas<input type="file" accept="image/*" id="ajout-photo" data-c="ajout-photo"></label>';
  else if (AUTONOME && !aiOk()) rapide += '<button class="btn" data-a="reglages">' + ic('camera') + 'Activer la photo</button>';   // sans clé : l'option reste visible et mène aux réglages
  if (aiOk()) rapide += '<button class="btn line" data-a="ajout-etape" data-e="ia">' + ic('message-circle') + 'Décrire</button>';
  rapide += '<button class="btn line" data-a="ajout-etape" data-e="libre">' + ic('pencil') + 'Noter les calories</button></div>';
  if (aiImg()) rapide += '<p class="hint" style="margin-top:8px">En photo : ton plat, ou l’étiquette de l’emballage.</p>';
  if (AUTONOME && !aiOk()) rapide += '<p class="hint" style="margin-top:8px">Pour estimer un repas d’après une photo du plat ou de l’étiquette, <button class="link" data-a="reglages" style="padding:0">ajoute ta clé API dans les réglages</button>.</p>';
  return { t: titre, h: rapide + '<div class="f" style="margin-top:16px"><label for="ajout-q">Ou cherche un aliment, un plat</label><input class="in" id="ajout-q" data-i="ajout-q" value="' + esc(s.q) + '" placeholder="œuf, pain, pizza, big mac" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="ajout-res">' + resultats(s.q) + '</div>' };
};
INPUTS['ajout-q'] = el => { SHEET.q = el.value; $('#ajout-res').innerHTML = resultats(el.value); };
INPUTS['ajout-desc'] = el => { SHEET.desc = el.value; };
ACTIONS['ajout-sel'] = el => { const c = selection(el.dataset.k); if (!c) return; SHEET.sel = c; SHEET.n = c.n0 || 1; SHEET.g = null; SHEET.etape = 'portion'; renderSheet(); };
ACTIONS['ajout-retour'] = () => { if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } } if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } } Object.assign(SHEET, { etape: 'liste', msg: '', busy: false, img: null, url: null, res: null }); renderSheet(); };
ACTIONS['ajout-est-retour'] = () => { SHEET.etape = 'ia'; SHEET.msg = ''; renderSheet(); };
ACTIONS['ajout-etape'] = el => { SHEET.etape = el.dataset.e; SHEET.val = null; SHEET.msg = ''; renderSheet(); };
ACTIONS['ajout-n'] = el => { const c = SHEET.sel; SHEET.g = null; SHEET.n = Math.max(c.pas, +(SHEET.n + c.pas * +el.dataset.n).toFixed(2)); renderSheet(); };
ACTIONS['ajout-x'] = el => { SHEET.n = +el.dataset.x; renderSheet(); };
INPUTS['ajout-g'] = el => {
  const g = num(el.value), f = F[SHEET.sel.id]; SHEET.g = g && g > 0 ? Math.min(g, 3000) : null;
  const q = SHEET.g != null ? SHEET.g : SHEET.n * f.ug;
  $('#ajout-facts').innerHTML = facts({ k: f.k * q / 100, p: f.p * q / 100, g: f.g * q / 100, l: f.l * q / 100 });
  $('#ajout-qte').textContent = SHEET.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(f.id, q);
};
function ajouterAuJournal(items, message) {
  const { d, s } = SHEET, a = Array.isArray(items) ? items : [items]; closeSheet(true);
  if (mutate('days/' + d, day => { day.meals = day.meals || {}; const l = (day.meals[s] = day.meals[s] || []); for (const it of a) l.push(Object.assign({ id: newId(), x: 1 }, heureDeSaisie(d, s), it)); plusSaute(day, s); })) toast((message || 'Ajouté au journal') + suiteRepas(d));
}
/* Compléter un plat : l'aliment choisi rejoint la recette du jour, celle des menus ou le repas déjà noté, puis on y revient. */
function retourAuPlat(dest) { if (dest.vue === 'item') openSheet('item', { d: dest.d, s: dest.s, i: dest.i }); else openSheet('recette', { j: dest.j, s: dest.s, d: dest.d || null }); }
ACTIONS['ajout-dest-retour'] = () => retourAuPlat(SHEET.dest);
function ajouterAuPlat() {
  const sh = SHEET, c = sh.sel, dest = sh.dest; let e, fait;
  if (c.type === 'f') { const f = F[c.id], q = sh.g != null ? sh.g : sh.n * f.ug; e = [c.id, +q.toFixed(1)]; }
  else e = { n: c.n, k: Math.round(c.k), p: +c.p.toFixed(1), g: +c.g.toFixed(1), l: +c.l.toFixed(1), u: c.u || '', x: sh.n };
  if (dest.vue === 'item') {
    const day = S.days[dest.d], it = day && day.meals && (day.meals[dest.s] || []).find(v => v.id === dest.i), src = it && ingDeItem(it, dest.d, dest.s);
    fait = src && majItem(dest.d, dest.s, dest.i, src.ing.concat([Array.isArray(e) ? [e[0], e[1], 1] : e]), src.sans);
  } else { const s = { j: dest.j, s: dest.s, d: dest.d || null }, sl = creneauFeuille(s); fait = ecrireVersion(s, sl, sl.sans, sl.plus.concat([e])); }
  if (fait) toast('Ajouté à ce plat');
  retourAuPlat(dest);
}
ACTIONS['ajout-ok'] = () => {
  if (SHEET.dest) return ajouterAuPlat();
  const c = SHEET.sel;
  if (c.type === 'f') { const f = F[c.id], q = SHEET.g != null ? SHEET.g : SHEET.n * f.ug; const it = { n: f.n + ', ' + (SHEET.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(c.id, q)), k: Math.round(f.k * q / 100), p: +(f.p * q / 100).toFixed(1), g: +(f.g * q / 100).toFixed(1), l: +(f.l * q / 100).toFixed(1) }; if (c.id === 'whey') it.w = +(q / 30).toFixed(2); return ajouterAuJournal(it); }
  const it = { n: c.n, k: Math.round(c.k), p: +c.p.toFixed(1), g: +c.g.toFixed(1), l: +c.l.toFixed(1), x: SHEET.n }; if (c.mid) it.mid = c.mid; if (c.w) it.w = +c.w.toFixed(2);
  ajouterAuJournal(it);
};
FORMS['ajout-libre'] = f => {
  const nom = f.n.value.trim().slice(0, 80), it = { n: nom || 'Repas hors plan', k: num(f.k.value), p: num(f.p.value) || 0, g: num(f.g.value) || 0, l: num(f.l.value) || 0 };
  if (it.k == null || it.k <= 0 || it.k > 5000) return toast('Indique les calories, en kcal.');
  it.k = Math.round(it.k);
  if (f.garder.checked && !nom) return toast('Donne un nom à cet aliment pour le garder.');
  if (f.garder.checked) mutate('foods', fo => { fo.list = (fo.list || []).filter(x => plat(x.n) !== plat(it.n)); fo.list.unshift(Object.assign({ id: newId() }, it)); fo.list = fo.list.slice(0, MAX_MES); }, { quiet: true });
  ajouterAuJournal(it);
};

/* ---------- Mes aliments : ceux qu'on crée soi-même, pour les retrouver dans la recherche. Les créer ne note rien au journal. ---------- */
const MAX_MES = 200;
const mesAliments = () => (S.foods && S.foods.list) || [];
ACTIONS.aliments = () => openSheet('aliments', {});
SHEETS.aliments = () => {
  const l = mesAliments();
  return { t: 'Mes aliments', h: '<p class="sub" style="padding:8px 0">Tes aliments à toi, avec leurs valeurs. Ils sortent en premier quand tu cherches. En ajouter un ici ne note rien au journal.</p>'
    + (l.length ? '<div class="rows">' + l.map(f => '<button class="opt" data-a="aliment" data-id="' + esc(f.id) + '" aria-label="Modifier ' + esc(f.n) + '"><span class="row-m"><span class="row-t">' + esc(f.n) + '</span><span class="sub num">' + esc((f.u ? f.u + ' : ' : '') + kcalProt(f.k, f.p)) + '</span></span>' + ic('pencil') + '</button>').join('') + '</div>'
      : '<p class="empty">Aucun pour l’instant. Ajoute par exemple ta barre, ton pain du boulanger ou un plat que tu fais souvent.</p>'),
    f: '<button class="btn" data-a="aliment">Ajouter un aliment</button>' };
};
/* Fiche d'un aliment à soi : nouveau ou à modifier. Ouverte depuis la recherche, elle y ramène ensuite. */
ACTIONS.aliment = el => openSheet('aliment', { id: el.dataset.id || null, nom: el.dataset.nom || '', vers: SHEET && SHEET.name === 'ajout' ? { d: SHEET.d, s: SHEET.s } : null });
function apresAliment(s, nom) { if (s.vers) openSheet('ajout', { d: s.vers.d, s: s.vers.s, etape: 'liste', q: nom || '' }); else openSheet('aliments', {}); }
SHEETS.aliment = s => {
  const f = s.id ? mesAliments().find(x => x.id === s.id) : null, v = f || { n: s.nom || '' };
  if (s.id && !f) return { t: 'Mes aliments', back: 'aliment-retour', h: '<p class="empty">Cet aliment n’est plus dans ta liste.</p>' };
  return { t: f ? 'Modifier l’aliment' : 'Nouvel aliment', back: 'aliment-retour', h: '<form data-f="aliment" id="f-aliment">' + fld('n', 'Nom', v.n || '', { ph: 'Barre protéinée au chocolat' })
    + fld('u', 'Pour quelle quantité (facultatif)', v.u || '', { ph: '1 barre, 1 pot, 100 g' }) + fld('k', 'Énergie (kcal)', fv(v.k), { mode: 'decimal', ph: '200' })
    + '<div class="grid3">' + fld('p', 'Protéines (g)', fv(v.p), { mode: 'decimal' }) + fld('g', 'Glucides (g)', fv(v.g), { mode: 'decimal' }) + fld('l', 'Lipides (g)', fv(v.l), { mode: 'decimal' }) + '</div>'
    + '<p class="hint">Recopie les valeurs de l’emballage, pour la quantité que tu manges d’habitude. Le nom et les calories suffisent.</p></form>',
    f: (f ? '<button class="btn line" data-a="aliment-del">Supprimer</button>' : '') + '<button class="btn" form="f-aliment">Enregistrer</button>' };
};
ACTIONS['aliment-retour'] = () => apresAliment(SHEET, SHEET.nom);
FORMS.aliment = f => {
  const s = SHEET, n = f.n.value.trim().slice(0, 80), k = num(f.k.value), u = f.u.value.trim().slice(0, 30);
  if (!n) return toast('Donne un nom à cet aliment.');
  if (k == null || k < 0 || k > 5000) return toast('Indique les calories, en kcal.');
  if (!s.id && mesAliments().length >= MAX_MES && !mesAliments().some(x => plat(x.n) === plat(n))) return toast('Ta liste est pleine (' + MAX_MES + ' aliments) : supprimes-en un d’abord.');
  const it = { n, k: Math.round(k), p: clamp(num(f.p.value) || 0, 0, 500), g: clamp(num(f.g.value) || 0, 0, 1000), l: clamp(num(f.l.value) || 0, 0, 500) }; if (u) it.u = u;
  if (!mutate('foods', fo => {
    const l = fo.list || [], i = s.id ? l.findIndex(x => x.id === s.id) : -1;
    if (i >= 0) { l[i] = Object.assign({ id: s.id }, it); fo.list = l; }
    else fo.list = [Object.assign({ id: newId() }, it)].concat(l.filter(x => plat(x.n) !== plat(n)));            // même nom : la nouvelle fiche remplace l'ancienne
  })) return;
  toast(s.id ? 'Aliment modifié' : 'Ajouté à tes aliments'); apresAliment(s, n);
};
ACTIONS['aliment-del'] = () => { const s = SHEET; if (!s.id || !mutate('foods', fo => { fo.list = (fo.list || []).filter(x => x.id !== s.id); })) return; toast('Aliment supprimé'); apresAliment(s, ''); };

/* Estimation par photo ou par description : Claude propose, la personne valide ligne par ligne. */
CHANGES['ajout-photo'] = async el => {
  const file = el.files && el.files[0]; el.value = ''; if (!file || !SHEET || SHEET.name !== 'ajout') return;
  const sh = SHEET; let img;
  try { img = await reduire(file, 1280); } catch (e) { if (SHEET === sh) { sh.etape = 'ia'; sh.msg = 'Cette image n’est pas lisible. Essaie une autre photo.'; renderSheet(); } return; }
  if (SHEET !== sh) return;
  if (sh.url) { try { URL.revokeObjectURL(sh.url); } catch (e) { /* rien */ } }
  sh.img = img; sh.url = URL.createObjectURL(img); sh.etape = 'ia'; sh.msg = ''; renderSheet();
};
const PROMPT_REPAS = 'Tu estimes les valeurs nutritionnelles d’un repas pour un journal alimentaire. '
  + 'S’il y a une photo, identifie chaque aliment ou plat visible et estime la quantité servie d’après la taille de l’assiette, des couverts et des contenants. Si la photo montre une étiquette nutritionnelle ou un emballage, relève les valeurs imprimées et applique-les à la quantité indiquée. '
  + 'Si la personne ajoute une description, elle prime sur ce que tu crois voir. Donne une estimation réaliste, ni basse ni haute, en comptant l’huile, le beurre, les sauces et les boissons sucrées visibles ou probables. Pour une quantité non précisée, prends une portion courante. '
  + 'Réponds avec un seul objet JSON, sans texte autour : {"plats":[{"nom":"libellé court en français","portion":"quantité estimée, par exemple 1 assiette (300 g)","kcal":nombre,"p":protéines en g,"g":glucides en g,"l":lipides en g}],"confiance":"haute, moyenne ou faible","remarque":"ce qui rend l’estimation incertaine, en une courte phrase, ou une chaîne vide"}. Huit plats au plus. Si rien ne correspond à de la nourriture, renvoie une liste "plats" vide et explique-le dans "remarque".';
FORMS['ajout-ia'] = async f => {
  const desc = f.desc.value.trim().slice(0, 600), sh = SHEET;
  if (!aiOk() || sh.busy) return;
  if (!desc && !sh.img) return toast('Ajoute une photo ou décris ton repas.');
  sh.desc = desc; sh.busy = true; sh.msg = ''; sh.ctl = new AbortController(); renderSheet();
  try {
    const r = await aiJson(PROMPT_REPAS + (desc ? '\n\nDescription de la personne : « ' + desc + ' »' : ''), { images: sh.img ? [sh.img] : null, signal: sh.ctl.signal });
    if (SHEET !== sh) return;
    const res = (r && Array.isArray(r.plats) ? r.plats : []).slice(0, 8).map(x => { const k = num(x && x.kcal); return k != null && k > 0 && k <= 5000 ? { n: String((x && x.nom) || 'Plat').slice(0, 60), portion: String((x && x.portion) || '').slice(0, 60), k: Math.round(k), k0: Math.round(k), p: clamp(num(x.p) || 0, 0, 400), g: clamp(num(x.g) || 0, 0, 800), l: clamp(num(x.l) || 0, 0, 400), f: 1, on: true } : null; }).filter(Boolean);
    sh.busy = false;
    if (!res.length) sh.msg = (r && r.remarque ? String(r.remarque).slice(0, 200) + ' ' : '') + 'Aucun aliment reconnu. Reprends la photo de plus près, ou note les calories toi-même.';
    else { sh.res = res; sh.conf = ['haute', 'moyenne', 'faible'].includes(r.confiance) ? r.confiance : 'moyenne'; sh.rem = String(r.remarque || '').slice(0, 200); sh.etape = 'est'; }
  } catch (e) { if (SHEET !== sh) return; sh.busy = false; sh.msg = aiErr(e) || 'Estimation interrompue.'; }
  renderSheet();
};
/* Corriger les calories d'une ligne garde ses proportions de protéines, glucides et lipides. */
INPUTS['est-k'] = el => { const x = SHEET.res[+el.dataset.n], k = num(el.value); if (!x) return; x.k = k != null && k >= 0 ? Math.min(Math.round(k), 5000) : 0; x.f = x.k0 ? x.k / x.k0 : 1; $('#est-total').textContent = totalEstTxt(SHEET.res); };
CHANGES['est-on'] = el => { const x = SHEET.res[+el.dataset.n]; if (!x) return; x.on = el.checked; $('#est-total').textContent = totalEstTxt(SHEET.res); };
ACTIONS['est-ok'] = () => {
  const a = SHEET.res.filter(x => x.on && x.k > 0).map(x => ({ n: x.n + (x.portion ? ', ' + x.portion : ''), k: x.k, p: +(x.p * x.f).toFixed(1), g: +(x.g * x.f).toFixed(1), l: +(x.l * x.f).toFixed(1), est: 1 }));
  if (!a.length) return toast('Garde au moins une ligne, avec ses calories.');
  ajouterAuJournal(a, a.length > 1 ? a.length + ' éléments ajoutés au journal' : 'Ajouté au journal');
};

/* ---------- Menus de la semaine ---------- */
function typeSemaine(j) { return (S.profile.jours || {})[j] || 'repos'; }
function vMenus() {
  const j = UI.menuJour || jourKey(TODAY), type = typeSemaine(j), day = buildDay(S.plan, j, type, type === 'repos' ? TG.repos : TG.sport), auj = jourKey(TODAY);
  const veille = idsDuJour(S.plan, JOURS[(JOURS.indexOf(j) + 6) % 7], 'repos').din;
  let h = '<div class="week" role="group" aria-label="Jour de la semaine">' + JOURS.map(x => { const t = typeSemaine(x); return '<button data-a="menu-jour" data-j="' + x + '" aria-pressed="' + (x === j) + '"' + (x === auj ? ' class="auj"' : '') + ' aria-label="' + JOURS_L[x] + (t !== 'repos' ? ', séance ' + TYPES_L[t] : '') + '">' + JOURS_L[x].slice(0, 3) + '<small>' + (t !== 'repos' ? TYPES_L[t] : 'repos') + '</small></button>'; }).join('') + '</div>';
  h += '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>' + JOURS_L[j] + '</h2><button class="chip" data-a="type-sem" data-j="' + j + '">' + (type === 'repos' ? 'Repos' : 'Séance ' + TYPES_L[type]) + ic('chevron-down', 's') + '</button></div>';
  h += '<p class="sub num">' + nf(Math.round(day.tot.k)) + ' kcal prévues pour une cible de ' + nf(day.cible) + '. Protéines ' + nf(Math.round(day.tot.p)) + ' g, glucides ' + nf(Math.round(day.tot.g)) + ' g, lipides ' + nf(Math.round(day.tot.l)) + ' g.</p><div class="rows" style="margin-top:6px">';
  for (const s of SLOTS) {
    const sl = day.slots[s];
    h += '<div class="row"><button class="plan-n" data-a="recette" data-j="' + j + '" data-s="' + s + '"><span class="sub">' + SLOTS_L[s] + (s === 'dej' && sl.id === veille ? ', reste de la veille' : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines, ' + sl.meal.t + ' min' + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span></button><button class="ibtn" data-a="swap" data-j="' + j + '" data-s="' + s + '" aria-label="Remplacer ce repas">' + ic('arrow-left-right') + '</button></div>';
  }
  h += '</div></section><div class="acts"><button class="btn line" data-a="sem-nouvelle">Tirer une nouvelle semaine</button>' + (S.plan && S.plan.sem ? '<button class="btn quiet" data-a="sem-type">Revenir à la semaine type</button>' : '') + '</div>';
  return h + '<p class="hint" style="margin-top:14px;max-width:62ch">Les féculents s’ajustent tout seuls à ta cible du jour, par crans simples : un quart de verre, une tranche, une demi-pomme de terre. Un verre, c’est un verre de cuisine de 20 cl.</p>';
}
ACTIONS['menu-jour'] = el => { UI.menuJour = el.dataset.j; render(); };
ACTIONS['sem-nouvelle'] = () => { if (mutate('plan', p => { p.sem = nouvelleSemaine(); })) toast('Nouvelle semaine de menus'); };
ACTIONS['sem-type'] = () => { if (mutate('plan', p => { delete p.sem; })) toast('Semaine type rétablie'); };
ACTIONS['type-sem'] = el => openSheet('typesem', { j: el.dataset.j });
SHEETS.typesem = s => {
  const cur = typeSemaine(s.j);
  return { t: JOURS_L[s.j] + ', chaque semaine', h: '<p class="sub" style="padding:8px 0">Ton rythme habituel. Pour un jour précis, change-le depuis l’accueil ou le journal.</p>'
    + ['repos', 'push', 'pull'].map(t => '<button class="opt" data-a="typesem-set" data-t="' + t + '" aria-pressed="' + (cur === t) + '"><span class="row-m"><span class="row-t">' + (t === 'repos' ? 'Jour de repos' : 'Séance ' + TYPES_L[t]) + '</span></span>' + (cur === t ? ic('check') : '') + '</button>').join('') };
};
ACTIONS['typesem-set'] = el => { const j = SHEET.j, t = el.dataset.t; closeSheet(true); mutate('profile', p => { p.jours = Object.assign({}, p.jours); if (t === 'repos') delete p.jours[j]; else p.jours[j] = t; }); };

ACTIONS.recette = el => openSheet('recette', { j: el.dataset.j, s: el.dataset.s, d: el.dataset.d || null });
function typeFeuille(s) { return s.d ? typeOf(s.d) : typeSemaine(s.j); }
function creneauFeuille(s) { const type = typeFeuille(s), day = s.d ? planJour(s.d) : buildDay(S.plan, s.j, type, type === 'repos' ? TG.repos : TG.sport); return day.slots[s.s]; }
const memesAliments = (a, b) => a.length === b.length && a.every(f => b.includes(f));
SHEETS.recette = s => {
  const sl = creneauFeuille(s), m = sl.meal, pareil = memesAliments(sl.sans, sl.hab) && JSON.stringify(sl.plus) === JSON.stringify(sl.habPlus); let np = 0;
  let h = '<p class="sub" style="padding-top:8px">' + SLOTS_L[s.s] + ' du ' + JOURS_L[s.j].toLowerCase() + ', ' + m.t + ' min</p><div class="tags">' + m.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' + facts(sl.tot);
  h += '<h3 style="margin-top:16px">Pour une personne</h3><div class="rows">' + sl.tous.map(i => (i.plus ? ligneIng('ing-plus', 'p' + (np++), nomIng(i), true, qteIng(i), 'ajouté')
    : ligneIng('ing', i.f, F[i.f].n, !i.off, i.q > 0 ? qtyText(i.f, i.q) : 'laissé de côté', i.lv && !i.off && Math.abs(i.q - i.base) > 1 ? (sl.aj ? 'adapté à ta journée' : 'ajusté à ta cible') : ''))).join('') + '</div>' + boutonPlus('ing-ajout');
  h += '<p class="hint" style="margin-top:8px">Décoche ce que tu ne manges pas, ajoute ce que tu mets en plus : les calories et les protéines se recalculent.</p>';
  if (s.d && !pareil) h += '<p class="hint">Vaut pour ce repas seulement. <button class="link" data-a="ing-tjs" style="padding:0">' + (sl.sans.length || sl.plus.length ? 'Toujours préparer ce plat comme ça' : 'Revenir pour de bon à la recette d’origine') + '</button></p>';
  else if (sl.hab.length || sl.habPlus.length) h += '<p class="hint">C’est ta version de ce plat : elle vaut chaque fois qu’il revient dans tes menus, et la liste de courses suit.</p>';
  if (m.st.length) h += '<p class="hint" style="margin-top:8px">Du placard : ' + esc(m.st.join(', ')) + '.</p>';
  h += '<h3 style="margin-top:18px">Préparation</h3><ol class="steps">' + m.steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>';
  if (m.tip) h += '<p class="hint" style="margin-top:12px;max-width:62ch">' + esc(m.tip) + '</p>';
  return { t: m.n, h, f: '<button class="btn line" data-a="swap" data-j="' + s.j + '" data-s="' + s.s + '">Remplacer</button>' + (s.d ? '<button class="btn" data-a="mange" data-d="' + s.d + '" data-s="' + s.s + '">Mangé</button>' : '<button class="btn" data-a="close">Fermer</button>') };
};
/* Retirer, remettre ou ajouter un ingrédient. Depuis le journal ou l'accueil : pour ce repas de ce jour. Depuis les menus : pour ce plat, chaque fois qu'il revient. */
const sansPlan = (p, id, set) => { p.sans = Object.assign({}, p.sans); if (set.length) p.sans[id] = set; else delete p.sans[id]; if (!Object.keys(p.sans).length) delete p.sans; };
const plusPlan = (p, id, plus) => { p.plus = Object.assign({}, p.plus); if (plus.length) p.plus[id] = plus; else delete p.plus[id]; if (!Object.keys(p.plus).length) delete p.plus; };
function ecrireVersion(s, sl, sans, plus) {
  const pareil = memesAliments(sans, sl.hab) && JSON.stringify(plus) === JSON.stringify(sl.habPlus);
  if (s.d) return mutate('days/' + s.d, day => { if (pareil) sansJourOte(day, s.s); else { day.sans = Object.assign({}, day.sans); day.sans[s.s] = Object.assign({ id: sl.id, f: sans }, plus.length ? { plus } : {}); } });
  return mutate('plan', p => { sansPlan(p, sl.id, sans); plusPlan(p, sl.id, plus); });
}
const sansJourOte = (day, s) => { if (!day.sans) return; day.sans = Object.assign({}, day.sans); delete day.sans[s]; if (!Object.keys(day.sans).length) delete day.sans; };
CHANGES.ing = el => {
  const s = SHEET; if (!s || s.name !== 'recette') return;
  const sl = creneauFeuille(s), f = el.dataset.f, garde = sl.sans.filter(v => v !== f).concat(el.checked ? [] : [f]), set = sl.tous.filter(i => !i.plus).map(i => i.f).filter(v => garde.includes(v));
  if (set.length >= sl.tous.filter(i => !i.plus).length) { el.checked = true; return toast('Garde au moins un ingrédient de la recette. Pour un autre repas, touche « Remplacer ».'); }
  ecrireVersion(s, sl, set, sl.plus); renderSheet();
};
CHANGES['ing-plus'] = el => {                                // décocher un ajout le retire du plat
  const s = SHEET; if (!s || s.name !== 'recette') return;
  const sl = creneauFeuille(s), n = +String(el.dataset.f).slice(1);
  ecrireVersion(s, sl, sl.sans, sl.plus.filter((_, k) => k !== n)); renderSheet();
};
ACTIONS['ing-ajout'] = () => {
  const s = SHEET, sl = creneauFeuille(s);
  if (sl.plus.length >= MAX_PLUS) return toast('Huit ajouts au plus par plat.');
  openSheet('ajout', { d: s.d, s: s.s, etape: 'liste', q: '', dest: { vue: 'recette', j: s.j, s: s.s, d: s.d || null } });
};
ACTIONS['ing-tjs'] = () => {
  const s = SHEET; if (!s || !s.d) return;
  const sl = creneauFeuille(s), set = sl.sans.slice(), plus = sl.plus.slice(), texte = versionTexte(set, sl.tous);
  if (!mutate('plan', p => { sansPlan(p, sl.id, set); plusPlan(p, sl.id, plus); })) return;
  mutate('days/' + s.d, day => sansJourOte(day, s.s));
  toast(texte ? 'Ce plat sera toujours préparé ' + texte : 'Recette d’origine rétablie');
  renderSheet();
};
ACTIONS.swap = el => openSheet('swap', { j: el.dataset.j, s: el.dataset.s, d: (SHEET && SHEET.d) || null });
SHEETS.swap = s => {
  const type = typeFeuille(s), cle = s.s === 'col' && type !== 'repos' ? 'cols' : s.s, cur = idsDuJour(S.plan, s.j, type)[s.s];
  return { t: 'Autres idées de ' + SLOTS_L[s.s].toLowerCase(), h: '<p class="sub" style="padding:8px 0">Pour le ' + JOURS_L[s.j].toLowerCase() + ', chaque semaine. Du plus proche au plus éloigné en énergie et en protéines.</p>'
    + alternatives(cle, cur).map(a => '<button class="opt" data-a="swap-set" data-id="' + a.m.id + '" aria-pressed="' + (a.m.id === cur) + '"><span class="row-m"><span class="row-t">' + esc(a.m.n) + '</span><span class="sub num">' + nf(Math.round(a.t.k)) + ' kcal, ' + nf(Math.round(a.t.p)) + ' g de protéines, ' + a.m.t + ' min</span></span></button>').join('') };
};
ACTIONS['swap-set'] = el => {
  const j = SHEET.j, type = typeFeuille(SHEET), cle = SHEET.s === 'col' && type !== 'repos' ? 'cols' : SHEET.s, id = el.dataset.id;
  closeSheet(true);
  if (mutate('plan', p => { p.sem = p.sem || {}; p.sem[j] = Object.assign({}, p.sem[j]); p.sem[j][cle] = id; })) toast('Menu du ' + JOURS_L[j].toLowerCase() + ' mis à jour');
};

/* ---------- Liste de courses ---------- */
function vCourses() {
  const shop = (S.plan && S.plan.shop) || {}, ck = shop.ck || {}, extra = shop.extra || [], fam = Math.max(1, S.profile.famille || 1);
  const ray = courses(S.plan, S.profile, TG);
  const total = ray.reduce((a, r) => a + r.items.length, 0) + extra.length, fait = ray.reduce((a, r) => a + r.items.filter(i => ck[i.id]).length, 0) + extra.filter(e => e.ck).length;
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Courses de la semaine</h2><span class="sub num">' + fait + ' sur ' + total + '</span></div>';
  h += '<div class="kv" style="align-items:center"><span>Dîners cuisinés pour</span><span class="step"><button class="ibtn" data-a="fam" data-n="-1" aria-label="Une personne de moins">' + ic('minus') + '</button><b class="num">' + fam + '</b><button class="ibtn" data-a="fam" data-n="1" aria-label="Une personne de plus">' + ic('plus') + '</button></span></div>';
  h += '<p class="hint" style="max-width:62ch">Calculée d’après tes menus : tes portions pour sept jours, et les dîners multipliés par le nombre de personnes à table.</p></section>';
  for (const r of ray) h += '<section class="sec"><div class="sec-h"><h2>' + r.nom + '</h2></div><div class="rows">' + r.items.map(i => '<label class="check barre"><input type="checkbox" id="ck-' + esc(i.id.replace(/[^a-z0-9]/gi, '-')) + '" data-c="course" data-id="' + esc(i.id) + '"' + (ck[i.id] ? ' checked' : '') + '><span>' + esc(i.n) + '</span><em class="num">' + esc(i.q) + '</em></label>').join('') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Autres articles</h2></div><div class="rows">' + extra.map(e => '<label class="check barre"><input type="checkbox" id="cx-' + esc(e.id) + '" data-c="course-x" data-id="' + esc(e.id) + '"' + (e.ck ? ' checked' : '') + '><span>' + esc(e.n) + '</span><button class="ibtn" data-a="course-del" data-id="' + esc(e.id) + '" aria-label="Retirer ' + esc(e.n) + '">' + ic('x') + '</button></label>').join('')
    + '</div><form data-f="course-add" class="ask"><input class="in" name="n" id="course-n" placeholder="Ajouter un article" aria-label="Ajouter un article" autocomplete="off"><button class="btn">Ajouter</button></form></section>';
  return h + '<div class="acts"><button class="btn line" data-a="course-copie">Copier la liste</button><button class="btn quiet" data-a="course-raz">Tout décocher</button></div>';
}
ACTIONS.fam = el => mutate('profile', p => { p.famille = clamp((p.famille || 1) + +el.dataset.n, 1, 10); });
CHANGES.course = el => mutate('plan', p => { p.shop = p.shop || {}; p.shop.ck = Object.assign({}, p.shop.ck); if (el.checked) p.shop.ck[el.dataset.id] = true; else delete p.shop.ck[el.dataset.id]; }, { wait: true });
CHANGES['course-x'] = el => mutate('plan', p => { const e = ((p.shop || {}).extra || []).find(x => x.id === el.dataset.id); if (e) e.ck = el.checked; }, { wait: true });
ACTIONS['course-del'] = (el, ev) => { ev.preventDefault(); mutate('plan', p => { p.shop.extra = (p.shop.extra || []).filter(x => x.id !== el.dataset.id); }); };
FORMS['course-add'] = f => { const n = f.n.value.trim().slice(0, 60); if (!n) return; f.n.value = ''; f.n.blur(); mutate('plan', p => { p.shop = p.shop || {}; (p.shop.extra = p.shop.extra || []).push({ id: newId(), n, ck: false }); }); };
ACTIONS['course-raz'] = () => { if (mutate('plan', p => { p.shop = p.shop || {}; p.shop.ck = {}; (p.shop.extra || []).forEach(e => { e.ck = false; }); })) toast('Liste remise à zéro'); };
ACTIONS['course-copie'] = async () => {
  const shop = (S.plan && S.plan.shop) || {}, ck = shop.ck || {}, lignes = ['Courses, semaine du ' + fmtJ(mondayOf(TODAY))];
  for (const r of courses(S.plan, S.profile, TG)) { const it = r.items.filter(i => !ck[i.id]); if (!it.length) continue; lignes.push('', r.nom); for (const i of it) lignes.push('- ' + i.n + (i.q ? ' : ' + i.q : '')); }
  const ex = (shop.extra || []).filter(e => !e.ck); if (ex.length) { lignes.push('', 'Autres articles'); for (const e of ex) lignes.push('- ' + e.n); }
  const txt = lignes.join('\n');
  try { await navigator.clipboard.writeText(txt); toast('Liste copiée'); } catch (e) { openSheet('texte', { t: 'Liste de courses', txt }); }
};
SHEETS.texte = s => ({ t: s.t, h: '<p class="hint" style="padding:8px 0">La copie automatique n’est pas permise ici. Sélectionne le texte et copie-le.</p><textarea class="in" style="min-height:50vh" readonly>' + esc(s.txt) + '</textarea>' });

/* =====================================================================
   INTERFACE (3/3) : sport, corps, coach, réglages, démarrage
   ===================================================================== */
const heure = t => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const kgTxt = v => nf(v, Math.abs(v % 1) > 1e-6 ? (Math.abs(v * 10 % 1) > 1e-6 ? 2 : 1) : 0);
/* « 4 × 8 à 57,5 kg » si toutes les séries sont identiques, sinon la liste « 10 × 65, 10 × 72,5 kg » */
function resumeSets(sets) {
  const a = (sets || []).filter(s => s.ok !== false); if (!a.length) return 'aucune série';
  if (a.every(s => s.kg === a[0].kg && s.reps === a[0].reps)) return a.length + ' × ' + a[0].reps + ' à ' + kgTxt(a[0].kg || 0) + ' kg';
  return a.map(s => s.reps + ' × ' + kgTxt(s.kg || 0)).join(', ') + ' kg';
}

/* ---------- Sport ---------- */
VIEWS.sport = () => seg('sport', [['seance', 'Séance'], ['programme', 'Programme'], ['historique', 'Historique']]) + ({ seance: vSeance, programme: vProgramme, historique: vHistorique }[UI.sport] || vSeance)();

function ficheSeance(w) {
  const r = resumeSeance(w);
  return '<div class="rows">' + (w.dur ? '<div class="kv"><span>Temps total</span><b class="num">' + w.dur + ' min</b></div>' : '')
    + (w.cardio ? '<div class="kv"><span>Cardio</span><b class="num">' + esc(w.cardio.type || 'Cardio') + ', ' + (w.cardio.min || 0) + ' min</b></div>' : '')
    + '<div class="kv"><span>Poids déplacés</span><b class="num">' + kgTxt(r.vol) + ' kg</b></div><div class="kv"><span>Exercices de musculation</span><b class="num">' + r.exos + '</b></div>'
    + '<div class="kv"><span>Séries</span><b class="num">' + r.series + '</b></div><div class="kv"><span>Répétitions</span><b class="num">' + r.reps + '</b></div></div>';
}
/* Les chiffres d'une séance en tuiles : le poids déplacé d'abord, en jaune. */
function tuilesSeance(w) {
  const r = resumeSeance(w), t = (v, u, l, fort) => '<div class="tuile' + (fort ? ' fort' : '') + '"><b class="num">' + v + (u ? '<small>' + u + '</small>' : '') + '</b><span>' + l + '</span></div>';
  return '<div class="tuiles">' + t(nf(Math.round(r.vol)), 'kg', 'déplacés', true) + t(r.series, '', r.series > 1 ? 'séries' : 'série') + t(nf(r.reps), '', r.reps > 1 ? 'répétitions' : 'répétition')
    + (w.dur ? t(w.dur, 'min', 'en tout') : '') + t(r.exos, '', r.exos > 1 ? 'exercices' : 'exercice') + (w.cardio ? t(w.cardio.min || 0, 'min', esc((w.cardio.type || 'Cardio').toLowerCase())) : '') + '</div>';
}
function vSeance() {
  const br = brouillon(); if (br) return vEnCours(br);
  const prog = S.program || DEFAUT.program(), done = seancesFaites(S.workouts), last = done[done.length - 1];
  if (!(prog.push || []).length && !(prog.pull || []).length) {
    return '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Ton programme est vide</h2></div>' + vide('Ajoute tes exercices Push et Pull pour démarrer une séance.') + '<div class="acts">'
      + (aiImg() ? '<button class="btn" data-a="prog-import">Importer une capture d’écran</button>' : '') + '<button class="btn line" data-a="prog-modele">Partir d’un modèle</button><button class="btn line" data-a="sub" data-k="sport" data-v="programme">Créer à la main</button></div></section>';
  }
  const tj = typeOf(TODAY), suiv = tj !== 'repos' ? tj : last && last.type === 'push' ? 'pull' : 'push';
  let h = serieLigne('sport') + '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Démarrer une séance</h2></div><div class="duel">';
  for (const t of [suiv, suiv === 'push' ? 'pull' : 'push']) {
    const l = done.filter(w => w.type === t).pop(), go = t === suiv;
    h += '<article class="combat' + (go ? ' go' : '') + '">' + (go ? '<span class="plate">La prochaine</span>' : '') + '<h3>' + TYPES_L[t] + '</h3><p class="combat-d">' + pl((prog[t] || []).length, 'exercice', 'exercices') + (l ? ', dernière fois le ' + fmtJ(l.date) : '') + '</p><button class="btn' + (go ? '' : ' line sm') + '" data-a="seance-go" data-t="' + t + '">Démarrer</button></article>';
  }
  h += '</div><p class="hint" style="max-width:62ch">Les charges et répétitions de ta dernière séance sont déjà remplies : tu valides chaque série, ou tu corriges ce qui change. Une charge modifiée se reporte sur les séries suivantes.</p></section>';
  if (last) h += '<section class="sec"><div class="sec-h"><h2>Dernière séance</h2><span class="sub">' + TYPES_L[last.type] + ', ' + fmtJ(last.date, { weekday: 'short', day: 'numeric', month: 'short' }) + '</span></div>' + tuilesSeance(last) + '</section>';
  return h;
}
ACTIONS['seance-go'] = el => {
  const t = el.dataset.t;
  if (!brouillon()) {
    const prog = S.program || DEFAUT.program(), id = newId();
    const ex = (prog[t] || []).map(e => ({ id: newId(), n: e.n, sets: (e.sets && e.sets.length ? e.sets : [{ kg: 0, reps: 10 }]).map(s => ({ kg: s.kg || 0, reps: s.reps || 0, ok: false })) }));
    if (!mutate('workouts/' + id, w => { Object.assign(w, { id, date: TODAY, type: t, done: false, t0: Date.now(), cardio: Object.assign({ type: 'Vélo', min: 20 }, prog.cardio, { ok: false }), ex }); }, { quiet: true })) return;
    if (typeOf(TODAY) !== t) mutate('days/' + TODAY, day => { day.type = t; }, { quiet: true });
  }
  UI.sport = 'seance'; go('sport');
};
function vEnCours(w) {
  const r = resumeSeance({ ex: w.ex.map(e => ({ sets: e.sets.filter(s => s.ok) })) }), c = w.cardio || {};
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Séance ' + TYPES_L[w.type] + '</h2><button class="btn sm" data-a="seance-fin">Terminer</button></div>';
  h += '<p class="sub num">Commencée à ' + heure(w.t0) + '. ' + pl(r.series, 'série validée', 'séries validées') + ', ' + kgTxt(r.vol) + ' kg déplacés. <button class="link" data-a="seance-abandon" style="padding:0 0 0 6px">Abandonner</button></p><div class="rows">';
  h += '<article class="exo"><header><h3>Cardio</h3></header><div class="setrow' + (c.ok ? ' ok' : '') + '" style="grid-template-columns:1.6fr 1fr auto 46px"><select class="nin" id="c-type" data-c="cardio" data-k="type" aria-label="Appareil de cardio">'
    + [...new Set(CARDIOS.concat(c.type ? [c.type] : []))].map(x => '<option' + (x === c.type ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select><input class="nin" id="c-min" inputmode="numeric" value="' + fv(c.min) + '" data-c="cardio" data-k="min" aria-label="Minutes de cardio"><span class="sub">min</span><button class="okb" data-a="cardio-ok" aria-pressed="' + !!c.ok + '" aria-label="Valider le cardio">' + ic('check') + '</button></div></article>';
  w.ex.forEach((e, ei) => {
    const d = dernierExo(S.workouts, e.n, w.type);
    h += '<article class="exo"><header>' + vignette(e.n) + '<h3>' + esc(e.n) + '</h3>' + (PHOTOS.ok && !PHOTOS.url(e.n) ? '<label class="ibtn filebtn" aria-label="Ajouter une photo de ' + esc(e.n) + '">' + ic('camera') + '<input type="file" accept="image/*" data-c="exo-photo-f" data-n="' + esc(e.n) + '"></label>' : '') + '<button class="ibtn" data-a="exo-menu" data-e="' + ei + '" aria-label="Modifier ' + esc(e.n) + '">' + ic('pencil') + '</button></header>';
    if (d) h += '<p class="sub num">Le ' + fmtJ(d.d) + ' : ' + esc(resumeSets(d.e.sets)) + '</p>';
    e.sets.forEach((s, si) => {
      h += '<div class="setrow' + (s.ok ? ' ok' : '') + '" style="grid-template-columns:22px 1fr auto 1fr auto 46px"><span class="sn">' + (si + 1) + '</span><input class="nin" id="s' + ei + '-' + si + '-r" inputmode="numeric" value="' + fv(s.reps) + '" data-c="set" data-e="' + ei + '" data-s="' + si + '" data-k="reps" aria-label="Répétitions, série ' + (si + 1) + '"><span class="sub">×</span>'
        + '<input class="nin" id="s' + ei + '-' + si + '-k" inputmode="decimal" value="' + fv(s.kg) + '" data-c="set" data-e="' + ei + '" data-s="' + si + '" data-k="kg" aria-label="Charge en kilos, série ' + (si + 1) + '"><span class="sub">kg</span><button class="okb" data-a="set-ok" data-e="' + ei + '" data-s="' + si + '" aria-pressed="' + !!s.ok + '" aria-label="Valider la série ' + (si + 1) + '">' + ic('check') + '</button></div>';
    });
    h += '<div class="exo-f"><button class="link" data-a="set-add" data-e="' + ei + '">Ajouter une série</button>' + (e.sets.length > 1 ? '<button class="link" data-a="set-del" data-e="' + ei + '">Retirer la dernière</button>' : '') + '</div></article>';
  });
  return h + '</div><div class="acts"><button class="btn line" data-a="exo-add">Ajouter un exercice</button></div><div class="acts"><button class="btn wide" data-a="seance-fin">Terminer la séance</button></div><p style="text-align:center;margin-top:6px"><button class="link" data-a="seance-abandon">Abandonner cette séance</button></p></section>';
}
function majSeance(fn, o) { const w = brouillon(); return w ? mutate('workouts/' + w.id, fn, o) : false; }
CHANGES.set = el => {
  const brut = num(el.value), k = el.dataset.k, ei = +el.dataset.e, si = +el.dataset.s, suivies = [];
  const v = brut == null || brut < 0 ? 0 : k === 'reps' ? Math.round(brut) : Math.min(brut, 999);
  majSeance(w => {
    const sets = w.ex[ei] && w.ex[ei].sets; if (!sets || !sets[si]) return;
    const avant = sets[si][k]; sets[si][k] = v;
    for (let j = si + 1; j < sets.length; j++) if (!sets[j].ok && sets[j][k] === avant) { sets[j][k] = v; suivies.push(j); }
  }, { quiet: true });
  for (const j of suivies) { const i = $('#s' + ei + '-' + j + '-' + (k === 'kg' ? 'k' : 'r')); if (i) i.value = fv(v); }
};
CHANGES.cardio = el => majSeance(w => { w.cardio = w.cardio || {}; w.cardio[el.dataset.k] = el.dataset.k === 'min' ? clamp(Math.round(num(el.value) || 0), 0, 300) : el.value; }, { quiet: true });
ACTIONS['set-ok'] = el => { let on = false; if (majSeance(w => { const s = w.ex[+el.dataset.e].sets[+el.dataset.s]; s.ok = !s.ok; on = s.ok; }) && on) { eclat(el, 'var(--yellow)'); lancerRepos(suiteTexte(brouillon(), +el.dataset.e)); } };
ACTIONS['cardio-ok'] = el => { let on = false; if (majSeance(w => { w.cardio = w.cardio || {}; w.cardio.ok = !w.cardio.ok; on = w.cardio.ok; }) && on) eclat(el, 'var(--yellow)'); };
ACTIONS['set-add'] = el => majSeance(w => { const e = w.ex[+el.dataset.e], l = e.sets[e.sets.length - 1] || { kg: 0, reps: 10 }; e.sets.push({ kg: l.kg, reps: l.reps, ok: false }); });
ACTIONS['set-del'] = el => majSeance(w => { const e = w.ex[+el.dataset.e]; if (e.sets.length > 1) e.sets.pop(); });
ACTIONS['seance-abandon'] = () => confirmer('Abandonner la séance ?', 'Les séries déjà validées ne seront pas gardées.', 'Abandonner', () => { const w = brouillon(); if (w) mutate('workouts/' + w.id, () => null); stopRepos(); });
ACTIONS['seance-fin'] = () => {
  const w = brouillon(); if (!w) return;
  if (!w.ex.some(e => e.sets.some(s => s.ok)) && !(w.cardio && w.cardio.ok)) return toast('Valide au moins une série ou le cardio avant de terminer.');
  openSheet('fin', { dur: clamp(Math.round((Date.now() - w.t0) / 60000), 1, 600), feel: null });
};
SHEETS.fin = s => {
  const w = brouillon(); if (!w) return { t: 'Séance', h: '' };
  const fait = { cardio: w.cardio && w.cardio.ok ? w.cardio : null, ex: w.ex.map(e => ({ sets: e.sets.filter(x => x.ok) })) };
  return { t: 'Terminer la séance ' + TYPES_L[w.type], h: ficheSeance(fait) + '<form data-f="fin" id="f-fin">' + fld('dur', 'Durée (min)', s.dur, { mode: 'numeric' })
    + '<div class="f"><span class="flabel">Ressenti <small class="sub">de 1 (très dur) à 5 (très facile)</small></span><div class="dots">' + [1, 2, 3, 4, 5].map(n => '<button type="button" data-a="fin-feel" data-n="' + n + '" aria-pressed="' + (s.feel === n) + '">' + n + '</button>').join('') + '</div></div>'
    + '<div class="f"><label for="note">Note (facultatif)</label><textarea class="in" id="note" name="note" data-i="fin-note">' + esc(s.note || '') + '</textarea></div></form>', f: '<button class="btn" form="f-fin">Enregistrer la séance</button>' };
};
INPUTS['fin-note'] = el => { SHEET.note = el.value; };
ACTIONS['fin-feel'] = el => { const f = $('#dur'); if (f) SHEET.dur = f.value; SHEET.feel = SHEET.feel === +el.dataset.n ? null : +el.dataset.n; renderSheet(); };
FORMS.fin = f => {
  const w = brouillon(); if (!w) return closeSheet();
  const dur = clamp(Math.round(num(f.dur.value) || 0), 1, 600), note = f.note.value.trim().slice(0, 400), feel = SHEET.feel;
  closeSheet(true);
  mutate('workouts/' + w.id, x => {
    x.ex = x.ex.map(e => ({ id: e.id, n: e.n, sets: e.sets.filter(s => s.ok && s.reps > 0).map(s => ({ kg: s.kg || 0, reps: s.reps })) })).filter(e => e.sets.length);
    if (x.cardio && x.cardio.ok) x.cardio = { type: x.cardio.type, min: x.cardio.min }; else delete x.cardio;
    x.done = true; x.dur = dur; x.t1 = Date.now(); if (feel) x.feel = feel; if (note) x.note = note;
  }, { quiet: true });
  const faits = (S.workouts[w.id] || {}).ex || [];
  mutate('program', p => { for (const e of faits) { const pe = (p[w.type] || []).find(x => norm(x.n) === norm(e.n)); if (pe) pe.sets = e.sets.map(s => ({ kg: s.kg, reps: s.reps })); } }, { quiet: true });
  stopRepos(); UI.sport = 'historique'; UI.top = true; render();
  openSheet('victoire', { id: w.id });
};
/* Fin de séance : une scène, avec l'avatar du rang sur sa carte, les chiffres en tuiles et où en est la semaine. */
SHEETS.victoire = s => {
  const w = S.workouts[s.id]; if (!w) return { t: 'Séance enregistrée', h: '', f: '<button class="btn" data-a="close">Continuer</button>' };
  const sem = RANG && RANG.semaine, a = RANG ? AVATARS.pour(RANG.idx) : -1, reste = sem ? Math.max(0, sem.n - sem.s) : 0;
  const xps = sem ? '+' + Math.round(XP.seances / sem.n) + ' XP. ' : '';
  const mot = !sem ? 'Séance enregistrée dans ton historique.' : reste ? xps + 'Séance ' + sem.s + ' sur ' + sem.n + ' cette semaine. Encore ' + pl(reste, 'séance', 'séances') + ' pour valider la semaine.' : sem.s > sem.n ? 'Semaine déjà validée : cette séance, c’est du bonus.' : xps + 'Semaine validée : ' + sem.s + ' séances sur ' + sem.n + '. Ta série de sport tient.';
  return { t: 'Séance enregistrée', h: '<div class="vic' + (RANG ? ' r-' + RANG.lettre : '') + '"><p class="vic-k">Séance ' + TYPES_L[w.type] + '</p><p class="vic-t">Terminée !</p>'
    + (a >= 0 ? '<p class="lvl-a"><img src="' + AVATARS.url(a) + '" alt="Ton avatar"></p>' : '') + tuilesSeance(w) + '<p class="vic-p num">' + mot + '</p></div>',
    f: '<button class="btn" data-a="close">Continuer</button>' };
};

/* Minuteur de repos entre deux séries.
   Le décompte suit l'heure : il reste juste si l'appli a été mise de côté un moment, et il se termine même sur une autre rubrique.
   À la fin, le téléphone prévient : il vibre si l'appli est à l'écran, et une notification part si l'appli est installée et les notifications autorisées.
   La notification part du service worker (sw.js), qui compte de son côté et continue quand l'appli passe à l'arrière-plan ; l'appli lui
   redit l'heure de fin toutes les 20 s, ce qui le garde éveillé. L'écran reste allumé pendant le repos : un téléphone endormi ne compte plus. */
let repos = null;
const REPOS = {
  verrou: null, dite: null,
  possible() { return AUTONOME && 'serviceWorker' in navigator && 'Notification' in window; },
  /* Il faut aussi que le service worker tienne déjà la page : sans lui, personne pour annoncer, et il ne reste que la vibration. */
  notif() { return this.possible() && Notification.permission === 'granted' && !!navigator.serviceWorker.controller && !!S.profile && S.profile.reposNotif !== false; },
  dire(m) { try { const sw = navigator.serviceWorker.controller; if (sw) sw.postMessage({ pause: m }); } catch (e) { /* service worker indisponible : le décompte continue dans l'appli */ } },
  armer() { if (!repos || !this.notif()) return; repos.arme = Date.now(); this.dire({ id: repos.id, fin: repos.fin, titre: 'Repos terminé', texte: repos.suite }); },
  /* L'annonce de fin n'a plus lieu d'être dès qu'on est revenu dans l'appli : elle est retirée du téléphone. */
  ranger() { if (!this.dite) return; const id = this.dite; this.dite = null; this.dire({ id, stop: true }); },
  async veiller() {
    if (!repos || this.verrou || document.hidden || !navigator.wakeLock) return;
    try {
      const v = await navigator.wakeLock.request('screen');
      if (!repos || this.verrou) { v.release().catch(() => {}); return; }
      this.verrou = v; v.addEventListener('release', () => { if (this.verrou === v) this.verrou = null; });
    } catch (e) { /* refusé (économie d'énergie, par exemple) : le décompte continue */ }
  },
  relacher() { const v = this.verrou; this.verrou = null; if (v) v.release().catch(() => {}); },
};
/* « Développé couché, série 3 sur 4 : 10 × 40 kg » : ce que dit la notification de fin de repos. */
function suiteTexte(w, ei) {
  const s = suiteSeance(w, ei); if (!s) return 'Toutes tes séries sont validées : tu peux terminer ta séance.';
  const quoi = s.reps > 0 ? (s.kg > 0 ? s.reps + ' × ' + kgTxt(s.kg) + ' kg' : pl(s.reps, 'répétition', 'répétitions')) : '';
  return (s.autre ? 'Exercice suivant : ' : '') + s.n + ', série ' + (s.si + 1) + ' sur ' + s.total + (quoi ? ' : ' + quoi : '');
}
function lancerRepos(suite) {
  const s = S.profile.repos == null ? 90 : S.profile.repos; if (!s) return;
  const avant = repos; if (avant) clearInterval(avant.t);
  REPOS.ranger();
  repos = { id: newId(), fin: Date.now() + s * 1000, t: setInterval(ticRepos, 500), suite: suite || '', arme: 0 };
  REPOS.armer(); if (avant && avant.arme && !repos.arme) REPOS.dire({ id: avant.id, stop: true });          // le repos d'avant, remplacé, ne doit plus rien annoncer
  REPOS.veiller(); renderRest();
}
function arreterRepos() { if (repos) clearInterval(repos.t); repos = null; REPOS.relacher(); }
/* Repos passé, séance terminée ou abandonnée : plus rien à annoncer. */
function stopRepos() { const r = repos; arreterRepos(); if (r && r.arme) REPOS.dire({ id: r.id, stop: true }); REPOS.ranger(); renderRest(); }
function finRepos() {
  const r = repos, tard = Date.now() - r.fin > 5000;                  // l'appli dormait : le moment est passé
  arreterRepos(); toast('Repos terminé');
  // la vibration ne dépend ni du mode silencieux des notifications ni de leur autorisation ; elle n'a d'effet que si l'appli est à l'écran
  if (!tard && !document.hidden) { try { if (navigator.vibrate) navigator.vibrate([220, 110, 220, 110, 420]); } catch (e) { /* pas de vibreur */ } }
  if (r.arme) {
    // le service worker a sans doute déjà annoncé la fin ; l'appli le lui redit au cas où il aurait été relancé entre-temps (il n'annonce qu'une fois)
    if (!tard) { REPOS.dire({ id: r.id, fin: r.fin, titre: 'Repos terminé', texte: r.suite }); REPOS.dite = r.id; }
    else if (!document.hidden) REPOS.dire({ id: r.id, stop: true });   // l'appli vient d'être rouverte : inutile de sonner, et l'annonce partie entre-temps est retirée
    else REPOS.dite = r.id;
  }
  renderRest();
}
function ticRepos() {
  if (!repos) return;
  if (Date.now() >= repos.fin) return finRepos();
  if (repos.arme && Date.now() - repos.arme >= 20000) REPOS.armer();
  renderRest();
}
function renderRest() {
  const el = $('#rest');
  if (!repos || UI.tab !== 'sport') { if (el.firstChild) el.textContent = ''; return; }
  const r = Math.max(0, Math.ceil((repos.fin - Date.now()) / 1000));
  if (!el.firstChild) el.innerHTML = '<div class="restbar" role="timer" aria-label="Minuteur de repos"><b></b><span>de repos</span><button data-a="repos-plus">+ 30 s</button><button data-a="repos-stop">Passer</button></div>';
  $('b', el).textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0');
}
ACTIONS['repos-plus'] = () => { if (repos) { repos.fin += 30000; REPOS.armer(); renderRest(); } };
ACTIONS['repos-stop'] = () => stopRepos();
/* Réglages : ce que fait le téléphone à la fin du repos. La case n'apparaît que là où une notification est possible. */
function reglagesRepos(p) {
  if (!REPOS.possible()) return '<p class="hint" id="r-repos-t" style="max-width:62ch">À la fin du décompte, l’appli l’annonce à l’écran. Pour une notification sur le téléphone, il faut l’appli installée.</p>';
  const perm = Notification.permission, on = perm === 'granted' && p.reposNotif !== false;
  return '<label class="check"><input type="checkbox" id="r-reposnotif" data-c="repos-notif"' + (on ? ' checked' : '') + (perm === 'denied' ? ' disabled' : '') + '><span>Notification à la fin du repos</span></label>'
    + '<p class="hint" id="r-repos-t" style="max-width:62ch">' + (perm === 'denied' ? 'Les notifications de Rang S sont bloquées sur ce téléphone. Autorise-les dans les réglages du téléphone (Applications, Rang S, Notifications), puis reviens ici.'
      : on ? 'À la fin du décompte, ton téléphone te prévient et t’indique la série suivante. L’écran reste allumé pendant le repos. Si tu verrouilles le téléphone ou passes sur une autre appli, la notification peut arriver en retard.'
      : perm === 'granted' ? 'Sans notification, le téléphone vibre seulement, à la fin du décompte, quand l’appli est à l’écran.'
      : 'Coche la case pour être prévenu à la fin du décompte : ton téléphone te demandera d’autoriser les notifications.') + '</p>';
}
CHANGES.theme = el => { THEME.choisir(el.value); scheduleRender(); };
CHANGES['repos-notif'] = async el => {
  const veut = el.checked; let perm = Notification.permission;
  if (veut && perm === 'default') { try { perm = await Notification.requestPermission(); } catch (e) { perm = 'default'; } }
  mutate('profile', p => { if (!veut) p.reposNotif = false; else if (perm === 'granted') delete p.reposNotif; }, { quiet: true });
  if (SHEET && SHEET.name === 'reglages') renderSheet();
};

/* ---------- Photos d'exercice ----------
   Une photo par exercice, choisie par la personne (appareil photo ou galerie) pour reconnaître la machine et le mouvement.
   Elle est rangée dans le navigateur de cet appareil (IndexedDB) : jamais envoyée, ni dans la sauvegarde, ni dans le dépôt.
   La clé est le nom de l'exercice. Si ce stockage n'est pas disponible, la fonction ne s'affiche pas. */
const PHOTOS = {
  ok: false, db: null, urls: {},
  ouvrir() {
    return new Promise(fin => {
      try {
        const r = indexedDB.open('rang-s', 1);
        r.onupgradeneeded = () => { r.result.createObjectStore('photos'); };
        r.onsuccess = () => { PHOTOS.db = r.result; PHOTOS.ok = true; fin(true); };
        r.onerror = r.onblocked = () => fin(false);
      } catch (e) { fin(false); }
    });
  },
  depot(mode) { return PHOTOS.db.transaction('photos', mode).objectStore('photos'); },
  async charger() {
    if (!(await PHOTOS.ouvrir())) return 0;
    return new Promise(fin => {
      let n = 0;
      try {
        const c = PHOTOS.depot('readonly').openCursor();
        c.onsuccess = () => { const k = c.result; if (!k) return fin(n); if (k.value instanceof Blob) { PHOTOS.urls[k.key] = URL.createObjectURL(k.value); n++; } k.continue(); };
        c.onerror = () => fin(n);
      } catch (e) { fin(n); }
    });
  },
  url(nom) { return PHOTOS.urls[norm(nom)] || ''; },
  lire(cle) { return new Promise(fin => { try { const q = PHOTOS.depot('readonly').get(cle); q.onsuccess = () => fin(q.result instanceof Blob ? q.result : null); q.onerror = () => fin(null); } catch (e) { fin(null); } }); },
  ecrire(cle, blob) { return new Promise(fin => { try { const d = PHOTOS.depot('readwrite'), q = blob ? d.put(blob, cle) : d.delete(cle); q.onsuccess = () => fin(true); q.onerror = () => fin(false); } catch (e) { fin(false); } }); },
  lacher(cle) { if (PHOTOS.urls[cle]) { try { URL.revokeObjectURL(PHOTOS.urls[cle]); } catch (e) { /* rien */ } delete PHOTOS.urls[cle]; } },
  async mettre(nom, blob) { const k = norm(nom); if (!PHOTOS.ok || !k || !(await PHOTOS.ecrire(k, blob))) return false; PHOTOS.lacher(k); PHOTOS.urls[k] = URL.createObjectURL(blob); return true; },
  async oter(nom) { const k = norm(nom); if (!PHOTOS.ok || !(await PHOTOS.ecrire(k, null))) return false; PHOTOS.lacher(k); return true; },
  /* L'exercice change de nom dans le programme : sa photo le suit, sauf si le nouveau nom en a déjà une. */
  async renommer(ancien, neuf) {
    const a = norm(ancien), b = norm(neuf); if (!PHOTOS.ok || !b || a === b || !PHOTOS.urls[a] || PHOTOS.urls[b]) return false;
    const blob = await PHOTOS.lire(a); if (!blob || !(await PHOTOS.ecrire(b, blob))) return false;
    await PHOTOS.ecrire(a, null); PHOTOS.lacher(a); PHOTOS.urls[b] = URL.createObjectURL(blob); return true;
  },
};
/* Vignette d'un exercice qui a une photo : bouton qui l'ouvre en grand, ou simple image dans une ligne déjà cliquable. */
function vignette(nom, fixe) {
  const u = PHOTOS.url(nom); if (!u) return '';
  return fixe ? '<span class="exo-ph"><img src="' + u + '" alt=""></span>' : '<button class="exo-ph" data-a="exo-photo" data-n="' + esc(nom) + '" aria-label="Voir la photo de ' + esc(nom) + '"><img src="' + u + '" alt=""></button>';
}
function boutonPhoto(nom, texte) { return '<label class="btn line sm filebtn">' + ic('camera', 's') + texte + '<input type="file" accept="image/*" data-c="exo-photo-f" data-n="' + esc(nom) + '"></label>'; }
ACTIONS['exo-photo'] = el => openSheet('photo', { n: el.dataset.n });
SHEETS.photo = s => {
  const u = PHOTOS.url(s.n);
  return { t: s.n, h: (u ? '<img class="photo grande" src="' + u + '" alt="Photo de l’exercice ' + esc(s.n) + '">' : '<p class="empty">Pas encore de photo pour cet exercice.</p>') + '<p class="hint">Cette photo reste sur cet appareil : elle n’est ni envoyée, ni comprise dans la sauvegarde.</p>',
    f: boutonPhoto(s.n, u ? 'Changer' : 'Ajouter une photo') + (u ? '<button class="btn quiet sm" data-a="exo-photo-suppr" data-n="' + esc(s.n) + '">Retirer</button>' : '') };
};
CHANGES['exo-photo-f'] = async el => {
  const f = el.files && el.files[0], nom = el.dataset.n; el.value = ''; if (!f || !nom) return;
  let img; try { img = await reduire(f, 1000); } catch (e) { return toast('Cette image n’est pas lisible. Essaie une autre photo.'); }
  if (!(await PHOTOS.mettre(nom, img))) return toast('La photo n’a pas pu être enregistrée sur cet appareil.');
  toast('Photo enregistrée'); if (SHEET) renderSheet(); scheduleRender();
};
ACTIONS['exo-photo-suppr'] = el => { const nom = el.dataset.n; confirmer('Retirer la photo ?', 'Elle sera effacée de cet appareil.', 'Retirer', async () => { await PHOTOS.oter(nom); toast('Photo retirée'); scheduleRender(); }); };

/* ---------- Avatars de rang ----------
   Un avatar par rang, de E à S : celui du rang atteint s'affiche dans la case du jour, et il change quand le rang monte.
   Les images sont celles de la personne. Elles sont rangées avec les photos d'exercice, dans le navigateur de cet appareil :
   jamais envoyées, ni dans la sauvegarde, ni dans le dépôt. Une planche qui réunit les six dessins est découpée d'un coup
   (lirePlanche), dans l'ordre de lecture ; chaque rang peut aussi recevoir sa propre image. */
const AVATARS = {
  cle: i => '\u0001avatar/' + i,                                       // une clé qu'aucun nom d'exercice ne peut prendre
  url: i => PHOTOS.urls[AVATARS.cle(i)] || '',
  nb: () => RANGS.reduce((a, x, i) => a + (AVATARS.url(i) ? 1 : 0), 0),
  /* L'avatar à montrer à un rang donné : le sien, sinon celui du rang le plus proche en dessous. */
  pour(idx) { for (let i = Math.min(idx, RANGS.length - 1); i >= 0; i--) if (AVATARS.url(i)) return i; return -1; },
  mettre: (i, blob) => PHOTOS.mettre(AVATARS.cle(i), blob),
  oter: i => PHOTOS.oter(AVATARS.cle(i)),
  async echanger(i, j) {
    const a = await PHOTOS.lire(AVATARS.cle(i)), b = await PHOTOS.lire(AVATARS.cle(j));
    const un = b ? await AVATARS.mettre(i, b) : await AVATARS.oter(i), deux = a ? await AVATARS.mettre(j, a) : await AVATARS.oter(j);
    return !!(un && deux);
  },
};
async function ouvrirImage(blob) { try { return await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { try { return await createImageBitmap(blob); } catch (e2) { throw { code: 'image_rejected' }; } } }
/* Découpe une image en n avatars de même cadre, détourés. La lecture se fait sur une copie réduite. La découpe et le détourage se font
   dans l'image d'origine, point pour point : un trait fin adouci par un changement de taille ne fermerait plus son contour. L'image
   n'est réduite qu'ensuite, une fois le personnage séparé de son fond. */
async function cadrerAvatars(fichier, n) {
  const bmp = await ouvrirImage(fichier), W = bmp.width, H = bmp.height;
  try {
    const k = Math.min(1, 900 / Math.max(W, H)), w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h);
    const P = lirePlanche(cx.getImageData(0, 0, w, h).data, w, h, n), kx = W / w, ky = H / h;
    if (!P || P.cadre.h * ky < 96) throw { code: 'petite' };
    // cadre de travail : à la taille de l'image d'origine (1400 px de haut au plus, pour les très grandes images)
    const q = Math.min(1, 1400 / (P.cadre.h * ky)), tw = Math.max(1, Math.round(P.cadre.w * kx * q)), th = Math.max(1, Math.round(P.cadre.h * ky * q));
    const f = Math.min(1, 720 / th), ow = Math.max(1, Math.round(tw * f)), oh = Math.max(1, Math.round(th * f)), out = [];
    out.teintes = [];                                                   // la teinte de chaque avatar détouré (null sans aura nette, ou sans détourage)
    for (const c of P.cases) {
      const o = document.createElement('canvas'); o.width = tw; o.height = th;
      const ox = o.getContext('2d', { willReadFrequently: true }); ox.fillStyle = 'rgb(' + P.fond.join(',') + ')'; ox.fillRect(0, 0, tw, th); ox.imageSmoothingQuality = 'high';
      const sx = Math.round(c.x0 * kx), sy = Math.round(c.y0 * ky), sw = Math.round(c.x1 * kx) - sx, sh = Math.round(c.y1 * ky) - sy;
      ox.drawImage(bmp, sx, sy, sw, sh, Math.round(c.dx * kx * q), Math.round(c.dy * ky * q), q === 1 ? sw : sw * q, q === 1 ? sh : sh * q);
      // le personnage est détouré pour tenir dans n'importe quel décor ; si le dessin ne s'y prête pas, l'image est fondue vers ses bords
      const im = ox.getImageData(0, 0, tw, th), det = P.uni ? detourer(im.data, tw, th, P.fond) : null;
      out.teintes.push(det ? teinteAvatar(det, tw, th) : null);
      im.data.set(det || fondreBords(im.data, tw, th)); ox.putImageData(im, 0, 0);
      let fin = o;
      if (f < 1) { fin = document.createElement('canvas'); fin.width = ow; fin.height = oh; const fx = fin.getContext('2d'); fx.imageSmoothingQuality = 'high'; fx.drawImage(o, 0, 0, ow, oh); }
      out.push(await new Promise((ok, ko) => fin.toBlob(b => (b ? ok(b) : ko({ code: 'image_rejected' })), 'image/webp', 0.92)));          // WebP garde la transparence ; un navigateur qui ne sait pas l'écrire rend un PNG
    }
    return out;
  } finally { if (bmp.close) bmp.close(); }
}
/* L'image réunit-elle un dessin par rang, bien séparés sur un fond uni ? Sert quand on choisit une planche là où une seule image est attendue. */
async function estPlanche(fichier) {
  let bmp; try { bmp = await ouvrirImage(fichier); } catch (e) { return false; }
  try {
    const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h);
    const P = lirePlanche(cx.getImageData(0, 0, w, h).data, w, h, RANGS.length);
    return !!(P && P.net);
  } catch (e) { return false; } finally { if (bmp.close) bmp.close(); }
}
const avatarErreur = e => toast(e && e.code === 'petite' ? 'Cette image est trop petite. Essaie un fichier plus grand.' : 'Cette image n’est pas lisible. Essaie un autre fichier.');
ACTIONS.avatars = el => openSheet('avatars', { de: (el && el.dataset && el.dataset.de) || (SHEET && SHEET.de) || '' });
SHEETS.avatars = s => {
  const n = AVATARS.nb();
  const planche = txt => '<label class="btn filebtn">' + ic('image', 's') + txt + '<input type="file" accept="image/*" data-c="avatars-planche"></label>';
  const h = '<p style="margin-top:10px;max-width:62ch">Un avatar par rang, de E à S. Celui de ton rang s’affiche sur l’accueil, et il change quand tu montes.</p>'
    + (n ? '' : '<div class="ava-depart">' + planche('Choisir ma planche de 6 avatars') + '<p class="hint">Une seule image qui réunit tes six avatars : l’appli la découpe et remplit les six rangs d’un coup.</p></div><p class="ava-ou">Ou une image à la fois, en touchant un rang :</p>')
    + '<div class="ava-grille">' + RANGS.map((x, i) => { const u = AVATARS.url(i); return '<button class="ava-c r-' + x[0] + (u ? '' : ' vide') + '" data-a="avatar" data-i="' + i + '" aria-label="Avatar du rang ' + x[0] + (u ? '' : ', pas encore d’image') + '"><span>' + (u ? '<img src="' + u + '" alt="">' : ic('plus')) + '</span><b>Rang ' + x[0] + '</b></button>'; }).join('') + '</div>'
    + '<label class="check"><input type="checkbox" id="ava-mot" data-c="avatar-mot"' + (S.profile.avatarMot === false ? '' : ' checked') + '><span>Mon avatar me dit un mot chaque jour</span></label>'
    + '<p class="hint" style="max-width:62ch">Une planche est une seule image qui réunit les six avatars, sur un fond uni et clair. L’appli la découpe, détoure chaque personnage et les range dans l’ordre de lecture, de gauche à droite puis ligne après ligne : le premier va au rang E, le dernier au rang S. Si deux avatars voisins portent chacun la couleur du rang de l’autre (un bleu au rang rouge, un rouge au rang bleu), l’appli les échange. Touche un rang pour choisir, changer ou déplacer son image.</p>'
    + '<p class="hint" style="max-width:62ch">Tes images restent sur cet appareil : elles ne sont ni envoyées, ni comprises dans la sauvegarde.</p>';
  return { t: 'Avatars de rang', back: s.de === 'rang' ? 'rang' : 'reglages', h,
    f: n ? planche('Autre planche') + '<button class="btn quiet" data-a="avatars-vider">Tout retirer</button>' : '' };
};
/* Une planche : découpée, détourée, rangée dans l'ordre de lecture. Deux voisins qui portent chacun la couleur du rang de l'autre sont échangés. */
function importerPlanche(f, de) {
  const ranger = async () => {
    toast('Découpe de la planche…'); await new Promise(r => setTimeout(r, 60));          // le temps d'afficher le message : découper et détourer occupe le téléphone quelques secondes
    let imgs; try { imgs = await cadrerAvatars(f, RANGS.length); } catch (e) { openSheet('avatars', { de }); return avatarErreur(e); }
    const ordre = imgs.slice(), paires = accordRangs(imgs.teintes);
    for (const [i, j] of paires) { const x = ordre[i]; ordre[i] = ordre[j]; ordre[j] = x; }
    let n = 0; for (let i = 0; i < ordre.length; i++) if (await AVATARS.mettre(i, ordre[i])) n++;
    toast(n !== RANGS.length ? 'Les avatars n’ont pas pu être enregistrés sur cet appareil.'
      : paires.length ? 'Six avatars rangés. ' + paires.map(p => RANGS[p[0]][0] + ' et ' + RANGS[p[1]][0]).join(', ') + ' échangés, chacun à la couleur de son rang' : 'Six avatars rangés, du rang E au rang S');
    openSheet('avatars', { de }); scheduleRender();
  };
  if (AVATARS.nb()) confirmer('Remplacer tes avatars ?', 'Les images déjà rangées seront remplacées par celles de la planche.', 'Remplacer', ranger); else ranger();
}
CHANGES['avatars-planche'] = el => { const f = el.files && el.files[0], de = SHEET && SHEET.de; el.value = ''; if (f) importerPlanche(f, de); };
ACTIONS['avatars-vider'] = () => { const de = SHEET && SHEET.de; confirmer('Retirer tous les avatars ?', 'Les images seront effacées de cet appareil.', 'Tout retirer', async () => { for (let i = 0; i < RANGS.length; i++) await AVATARS.oter(i); toast('Avatars retirés'); openSheet('avatars', { de }); scheduleRender(); }); };
ACTIONS.avatar = el => openSheet('avatar', { i: +el.dataset.i, de: (SHEET && SHEET.de) || '' });
SHEETS.avatar = s => {
  const i = clamp(s.i | 0, 0, RANGS.length - 1), L = RANGS[i][0], u = AVATARS.url(i), repli = AVATARS.pour(i);
  const voisin = j => (j >= 0 && j < RANGS.length && (u || AVATARS.url(j)) ? '<button class="btn line sm" data-a="avatar-echange" data-i="' + i + '" data-j="' + j + '">' + ic('arrow-left-right', 's') + 'Échanger avec le rang ' + RANGS[j][0] + '</button>' : '');
  const h = (u ? '<p class="ava-grand r-' + L + '"><img src="' + u + '" alt="Avatar du rang ' + L + '"></p>' : '<p class="empty">Pas encore d’image pour le rang ' + L + '.' + (repli >= 0 ? ' En attendant, c’est celle du rang ' + RANGS[repli][0] + ' qui s’affiche.' : '') + '</p>'
      + '<p class="hint" style="text-align:center;max-width:44ch;margin-inline:auto">Tu peux choisir ici une image de ce seul avatar, ou ta planche de six : l’appli la reconnaît, la découpe et remplit tous les rangs.</p>')
    + (voisin(i - 1) || voisin(i + 1) ? '<div class="acts" style="justify-content:center">' + voisin(i - 1) + voisin(i + 1) + '</div>' : '');
  return { t: 'Avatar du rang ' + L, back: 'avatars', h,
    f: '<label class="btn filebtn">' + ic('image', 's') + (u ? 'Changer l’image' : 'Choisir une image') + '<input type="file" accept="image/*" data-c="avatar-f" data-i="' + i + '"></label>' + (u ? '<button class="btn quiet" data-a="avatar-suppr" data-i="' + i + '">Retirer</button>' : '') };
};
CHANGES['avatar-mot'] = el => { mutate('profile', p => { if (el.checked) delete p.avatarMot; else p.avatarMot = false; }); };
CHANGES['avatar-f'] = async el => {
  const f = el.files && el.files[0], i = +el.dataset.i, de = SHEET && SHEET.de; el.value = ''; if (!f) return;
  if (await estPlanche(f)) return importerPlanche(f, de);                 // une planche de six choisie pour un seul rang : on remplit les six
  toast('Détourage de l’image…'); await new Promise(r => setTimeout(r, 60));
  let img; try { img = (await cadrerAvatars(f, 1))[0]; } catch (e) { return avatarErreur(e); }
  if (!(await AVATARS.mettre(i, img))) return toast('L’image n’a pas pu être enregistrée sur cet appareil.');
  toast('Avatar du rang ' + RANGS[i][0] + ' enregistré'); if (SHEET) renderSheet(); scheduleRender();
};
ACTIONS['avatar-suppr'] = el => { const i = +el.dataset.i, de = SHEET && SHEET.de; confirmer('Retirer cet avatar ?', 'L’image du rang ' + RANGS[i][0] + ' sera effacée de cet appareil.', 'Retirer', async () => { await AVATARS.oter(i); toast('Avatar retiré'); openSheet('avatars', { de }); scheduleRender(); }); };
/* L'image passe au rang voisin, et la feuille la suit : on peut la déplacer de proche en proche. */
ACTIONS['avatar-echange'] = async el => {
  const i = +el.dataset.i, j = +el.dataset.j, de = SHEET && SHEET.de;
  if (!(await AVATARS.echanger(i, j))) return toast('L’échange n’a pas pu être enregistré sur cet appareil.');
  toast('Rangs ' + RANGS[Math.min(i, j)][0] + ' et ' + RANGS[Math.max(i, j)][0] + ' échangés'); openSheet('avatar', { i: j, de }); scheduleRender();
};

/* Exercice : dans la séance en cours (ctx « seance ») ou dans le programme (ctx « prog ») */
ACTIONS['exo-add'] = () => openSheet('exo', { ctx: 'seance' });
ACTIONS['exo-menu'] = el => openSheet('exo', { ctx: 'seance', e: +el.dataset.e });
ACTIONS['prog-add'] = el => openSheet('exo', { ctx: 'prog', type: el.dataset.t });
ACTIONS['prog-exo'] = el => openSheet('exo', { ctx: 'prog', type: el.dataset.t, e: +el.dataset.e });
SHEETS.exo = s => {
  const neuf = s.e == null;
  if (s.nom == null) {
    if (neuf) { s.nom = ''; s.sets = [{ kg: 0, reps: 10 }, { kg: 0, reps: 10 }, { kg: 0, reps: 10 }]; }
    else if (s.ctx === 'seance') { s.nom = brouillon().ex[s.e].n; s.sets = null; }
    else { const e = S.program[s.type][s.e]; s.nom = e.n; s.sets = clone(e.sets && e.sets.length ? e.sets : [{ kg: 0, reps: 10 }]); }
    s.nom0 = s.nom;                                             // nom enregistré : c'est lui qui porte la photo
  }
  let h = '<form data-f="exo" id="f-exo">' + fld('exo-n', 'Exercice', s.nom, { list: 'exos', ph: 'Presse pour les pectoraux', i: 'exo-n' }) + '<datalist id="exos">' + EXERCICES.map(x => '<option value="' + esc(x) + '">').join('') + '</datalist>';
  if (s.ctx === 'prog') {
    h += '<span class="flabel">Séries prévues</span>' + s.sets.map((x, i) => '<div class="setrow" style="grid-template-columns:22px 1fr auto 1fr auto"><span class="sn">' + (i + 1) + '</span><input class="nin" id="ps' + i + '-r" inputmode="numeric" value="' + fv(x.reps) + '" data-c="pset" data-s="' + i + '" data-k="reps" aria-label="Répétitions, série ' + (i + 1) + '"><span class="sub">×</span><input class="nin" id="ps' + i + '-k" inputmode="decimal" value="' + fv(x.kg) + '" data-c="pset" data-s="' + i + '" data-k="kg" aria-label="Charge en kilos, série ' + (i + 1) + '"><span class="sub">kg</span></div>').join('')
      + '<div class="exo-f"><button type="button" class="link" data-a="pset-add">Ajouter une série</button>' + (s.sets.length > 1 ? '<button type="button" class="link" data-a="pset-del">Retirer la dernière</button>' : '') + '</div>';
  }
  h += '</form>';
  if (!neuf && PHOTOS.ok) {
    const u = PHOTOS.url(s.nom0);
    h += '<div class="f"><span class="flabel">Photo de l’exercice</span>' + (u ? '<img class="photo" src="' + u + '" alt="Photo de l’exercice">' : '') + '<div class="acts" style="margin:8px 0 0">' + boutonPhoto(s.nom0, u ? 'Changer la photo' : 'Ajouter une photo') + (u ? '<button type="button" class="btn quiet sm" data-a="exo-photo-suppr" data-n="' + esc(s.nom0) + '">Retirer la photo</button>' : '') + '</div><span class="hint">Prends la machine en photo, ou choisis une image de ta galerie. Elle reste sur cet appareil.</span></div>';
  }
  if (!neuf) {
    const seance = s.ctx === 'seance';
    h += '<div class="f"><span class="flabel">' + (seance ? 'Ordre dans cette séance' : 'Ordre dans le programme') + '</span><div class="acts" style="margin:8px 0 0"><button class="btn quiet sm" data-a="exo-bouge" data-n="-1">Monter</button><button class="btn quiet sm" data-a="exo-bouge" data-n="1">Descendre</button>' + (seance ? '<button class="btn quiet sm" data-a="exo-bouge" data-n="fin">À la fin</button>' : '') + '</div></div>'
      + '<div class="acts"><button class="btn line sm" data-a="exo-suppr">' + (seance ? 'Retirer de cette séance' : 'Retirer du programme') + '</button></div>'
      + (seance ? '<p class="hint" style="max-width:62ch">Machine prise ou pas le temps : change l’ordre ou retire l’exercice. Cela ne vaut que pour cette séance, ton programme reste tel quel.</p>' : '');
  }
  return { t: neuf ? 'Nouvel exercice' : 'Modifier l’exercice', h, f: '<button class="btn" form="f-exo">' + (neuf ? 'Ajouter' : 'Enregistrer') + '</button>' };
};
INPUTS['exo-n'] = el => { SHEET.nom = el.value; };
CHANGES.pset = el => { const v = num(el.value), k = el.dataset.k; SHEET.sets[+el.dataset.s][k] = v == null || v < 0 ? 0 : k === 'reps' ? Math.round(v) : Math.min(v, 999); };
ACTIONS['pset-add'] = () => { const l = SHEET.sets[SHEET.sets.length - 1]; SHEET.sets.push({ kg: l.kg, reps: l.reps }); renderSheet(); };
ACTIONS['pset-del'] = () => { if (SHEET.sets.length > 1) SHEET.sets.pop(); renderSheet(); };
FORMS.exo = () => {
  const s = SHEET, nom = String(s.nom || '').trim().slice(0, 80); if (!nom) return toast('Donne un nom à l’exercice.');
  closeSheet(true);
  if (s.ctx === 'seance') {
    majSeance(w => {
      if (s.e != null) { w.ex[s.e].n = nom; return; }
      const d = dernierExo(S.workouts, nom), src = d ? d.e.sets.filter(x => x.ok !== false) : [{ kg: 0, reps: 10 }, { kg: 0, reps: 10 }, { kg: 0, reps: 10 }];
      w.ex.push({ id: newId(), n: nom, sets: src.map(x => ({ kg: x.kg || 0, reps: x.reps || 0, ok: false })) });
    });
  } else {
    if (s.e != null && S.program[s.type] && S.program[s.type][s.e]) PHOTOS.renommer(S.program[s.type][s.e].n, nom).then(ok => { if (ok) scheduleRender(); });
    mutate('program', p => { p[s.type] = p[s.type] || []; const e = { n: nom, sets: s.sets.filter(x => x.reps > 0).map(x => ({ kg: x.kg || 0, reps: x.reps })) }; if (!e.sets.length) e.sets = [{ kg: 0, reps: 10 }]; if (s.e != null) p[s.type][s.e] = e; else p[s.type].push(e); });
  }
};
ACTIONS['exo-suppr'] = () => { const s = SHEET; closeSheet(true); if (s.ctx === 'seance') { if (majSeance(w => { w.ex.splice(s.e, 1); })) toast('Retiré de cette séance, ton programme ne change pas'); } else if (mutate('program', p => { p[s.type].splice(s.e, 1); })) toast('Retiré du programme'); };
/* Monter, descendre ou envoyer à la fin : dans la séance en cours (pour aujourd'hui seulement) ou dans le programme. La fiche reste ouverte. */
ACTIONS['exo-bouge'] = el => {
  const s = SHEET, seance = s.ctx === 'seance', a = seance ? (brouillon() || {}).ex : (S.program || {})[s.type]; if (!a || s.e == null) return;
  const fin = el.dataset.n === 'fin', j = fin ? a.length - 1 : s.e + (+el.dataset.n), de = s.e;
  if (j < 0) return toast('Déjà en premier'); if (j >= a.length || j === de) return toast('Déjà en dernier');
  const bouger = l => { const x = l.splice(de, 1)[0]; l.splice(j, 0, x); };
  if (!(seance ? majSeance(w => bouger(w.ex)) : mutate('program', p => bouger(p[s.type])))) return;
  s.e = j; toast(fin ? 'Placé à la fin de la séance' : j < de ? 'Monté d’un rang' : 'Descendu d’un rang');
};

function vProgramme() {
  const prog = S.program || DEFAUT.program(), c = prog.cardio || { type: 'Vélo', min: 20 }; let h = '';
  for (const t of ['push', 'pull']) {
    const l = prog[t] || [];
    h += '<section class="sec" style="margin-top:' + (t === 'push' ? 16 : 28) + 'px"><div class="sec-h"><h2>' + TYPES_L[t] + '</h2><span class="sub">' + pl(l.length, 'exercice', 'exercices') + '</span></div><div class="rows">'
      + (l.length ? l.map((e, i) => '<button class="row" data-a="prog-exo" data-t="' + t + '" data-e="' + i + '">' + vignette(e.n, true) + '<span class="row-m"><span class="row-t">' + esc(e.n) + '</span><span class="sub num">' + esc(resumeSets(e.sets)) + '</span></span>' + ic('chevron-right') + '</button>').join('') : '<p class="empty">Aucun exercice pour l’instant.</p>')
      + '</div><div class="acts"><button class="btn line sm" data-a="prog-add" data-t="' + t + '">Ajouter un exercice</button></div></section>';
  }
  h += '<p class="hint" style="margin-top:14px;max-width:62ch">Après chaque séance, les charges et répétitions réalisées remplacent celles du programme : il reste toujours à jour.</p><section class="sec"><div class="sec-h"><h2>Avant chaque séance</h2></div><div class="grid2"><div class="f"><label for="pc-type">Cardio</label><select class="in" id="pc-type" data-c="prog-cardio" data-k="type">' + [...new Set(CARDIOS.concat([c.type]))].map(x => '<option' + (x === c.type ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></div>'
    + '<div class="f"><label for="pc-min">Durée (min)</label><input class="in" id="pc-min" inputmode="numeric" value="' + fv(c.min) + '" data-c="prog-cardio" data-k="min"></div></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Mettre à jour depuis une capture</h2></div><p class="hint" style="max-width:62ch">Quand ton programme change dans l’appli de ta salle, importe une capture d’écran de la séance : les exercices, charges et répétitions sont relus, puis tu valides.</p><div class="acts">'
    + (aiImg() ? '<button class="btn line" data-a="prog-import">Importer une capture d’écran</button>' : '<span class="hint">La lecture d’images n’est pas disponible dans cette vue.</span>') + '</div></section>';
  return h;
}
CHANGES['prog-cardio'] = el => mutate('program', p => { p.cardio = Object.assign({ type: 'Vélo', min: 20 }, p.cardio); p.cardio[el.dataset.k] = el.dataset.k === 'min' ? clamp(Math.round(num(el.value) || 0), 0, 300) : el.value; }, { quiet: true });
ACTIONS['prog-modele'] = () => {
  const m = n => ({ n, sets: [{ kg: 0, reps: 10 }, { kg: 0, reps: 10 }, { kg: 0, reps: 10 }] });
  if (mutate('program', p => { p.push = ['Presse pour les pectoraux', 'Développé couché avec haltères sur banc incliné', 'Machine papillon', 'Élévation latérale avec haltères', 'Extensions des triceps avec poulie', 'Machine à dips'].map(m); p.pull = ['Cable Lat Pulldown', 'Seated cable row', 'Face Pull - Cable - Rope', 'Seated bicep curl', 'Curl marteau'].map(m); })) { UI.sport = 'programme'; toast('Modèle chargé : règle tes charges'); }
};
const PROMPT_PROG = 'Tu lis une ou plusieurs captures d’écran d’une application de salle de sport montrant une séance de musculation. Relève les exercices dans l’ordre, avec chaque série (répétitions et charge en kg). Ignore les boutons, la publicité et les statistiques globales. Les appareils de cardio (vélo, tapis, rameur, elliptique) vont dans "cardio" et pas dans "exercices". Si une même série apparaît sur deux captures qui se chevauchent, ne la compte qu’une fois. Ne devine rien : ce qui est illisible est laissé de côté. Réponds avec un seul objet JSON, sans texte autour : {"titre":"nom de la séance s’il est visible, sinon vide","cardio":{"type":"Vélo","min":20},"exercices":[{"nom":"Machine papillon","series":[{"reps":10,"kg":65}]}]} (cardio vaut null s’il n’y en a pas).';
ACTIONS['prog-import'] = () => openSheet('progimport', { dest: 'push' });
SHEETS.progimport = s => {
  if (s.res) {
    return { t: 'Vérifie la lecture', h: '<p class="hint" style="padding:8px 0">' + pl(s.res.exercices.length, 'exercice lu', 'exercices lus') + (s.res.cardio ? ', cardio : ' + esc(s.res.cardio.type) + ' ' + s.res.cardio.min + ' min' : '') + '. Tu pourras corriger chaque ligne ensuite dans le programme.</p><div class="rows">'
      + s.res.exercices.map(e => '<div class="kv"><span>' + esc(e.n) + '</span><b class="num" style="text-align:right">' + esc(resumeSets(e.sets)) + '</b></div>').join('') + '</div><div class="f"><span class="flabel">Ranger dans</span><div class="chips">'
      + ['push', 'pull'].map(t => '<button class="chip" data-a="progimport-dest" data-t="' + t + '" aria-pressed="' + (s.dest === t) + '">' + TYPES_L[t] + '</button>').join('') + '</div></div>',
      f: '<button class="btn" data-a="progimport-ok">Remplacer le programme ' + TYPES_L[s.dest] + '</button>' };
  }
  return { t: 'Importer un programme', h: '<p style="padding:10px 0;max-width:62ch">Choisis une ou plusieurs captures d’écran d’une même séance. Claude relit les exercices, les charges et les répétitions, puis tu vérifies avant d’enregistrer.</p>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '')
    + '<label class="btn wide filebtn">' + (s.busy ? 'Lecture en cours…' : 'Choisir les captures') + '<input type="file" id="progimport-f" accept="image/*" multiple data-c="progimport-f"' + (s.busy ? ' disabled' : '') + '></label>' };
};
CHANGES['progimport-f'] = async el => {
  const max = (AI.lim && AI.lim.images && AI.lim.images.maxCount) || 4, files = Array.from(el.files || []).slice(0, max);
  if (!files.length || !aiImg()) return;
  const sh = SHEET; sh.busy = true; sh.msg = ''; sh.ctl = new AbortController(); renderSheet();
  try {
    const r = await aiJson(PROMPT_PROG, { images: files, signal: sh.ctl.signal });
    if (SHEET !== sh) return;
    const ex = (r && Array.isArray(r.exercices) ? r.exercices : []).map(e => ({ n: String((e && e.nom) || '').trim().slice(0, 80), sets: (e && Array.isArray(e.series) ? e.series : []).map(x => ({ kg: clamp(num(x && x.kg) || 0, 0, 999), reps: clamp(Math.round(num(x && x.reps) || 0), 0, 200) })).filter(x => x.reps > 0).slice(0, 12) })).filter(e => e.n && e.sets.length).slice(0, 30);
    if (!ex.length) throw { code: 'invalid_json' };
    sh.res = { exercices: ex, cardio: r.cardio && r.cardio.type ? { type: String(r.cardio.type).slice(0, 30), min: clamp(Math.round(num(r.cardio.min) || 20), 1, 300) } : null };
    sh.dest = /pull|tirage|dos/i.test(String(r.titre || '')) ? 'pull' : 'push';
  } catch (e) { if (SHEET !== sh) return; sh.msg = aiErr(e); }
  sh.busy = false; renderSheet();
};
ACTIONS['progimport-dest'] = el => { SHEET.dest = el.dataset.t; renderSheet(); };
ACTIONS['progimport-ok'] = () => { const s = SHEET; closeSheet(true); if (mutate('program', p => { p[s.dest] = s.res.exercices; if (s.res.cardio) p.cardio = s.res.cardio; })) { UI.sport = 'programme'; toast('Programme ' + TYPES_L[s.dest] + ' mis à jour'); } };

function vHistorique() {
  const done = seancesFaites(S.workouts);
  if (!done.length) return '<div style="margin-top:16px">' + vide('Tes séances terminées apparaîtront ici, avec la progression de chaque exercice.') + '</div>';
  const noms = [...new Set(done.flatMap(w => (w.ex || []).map(e => e.n)))];
  if (!noms.includes(UI.exo)) UI.exo = noms[0];
  let h = '';
  if (UI.exo) {
    const hx = histoExo(S.workouts, UI.exo), zero = hx.every(x => !x.kg), l = hx[hx.length - 1], best = hx.reduce((a, x) => (x.v > a.v ? x : a), hx[0]);
    h += '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Progression</h2></div><div class="f"><label for="exo-choix">Exercice</label><select class="in" id="exo-choix" data-c="exo-choix">' + noms.map(n => '<option' + (n === UI.exo ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select></div>';
    h += '<div class="rows"><div class="kv"><span>Meilleure série, le ' + fmtJ(l.d) + '</span><b class="num">' + l.reps + ' × ' + kgTxt(l.kg) + ' kg</b></div>' + (zero ? '' : '<div class="kv"><span>Force estimée sur une répétition</span><b class="num">' + nf(l.v, 1) + ' kg</b></div>') + (hx.length > 1 ? '<div class="kv"><span>Record</span><b class="num">' + best.reps + ' × ' + kgTxt(best.kg) + ' kg, le ' + fmtJ(best.d) + '</b></div>' : '') + '</div>';
    h += hx.length > 1 ? '<div class="chart" data-chart="exo"></div>' : '<p class="hint">La courbe se dessine à partir de la deuxième séance avec cet exercice.</p>';
    if (!zero) h += '<p class="hint" style="max-width:62ch">La force estimée est la charge que tu soulèverais une seule fois, calculée d’après ta meilleure série (formule d’Epley). Elle permet de comparer des séries de longueurs différentes.</p>';
    h += '</section>';
  }
  h += '<section class="sec"><div class="sec-h"><h2>Séances</h2><span class="sub num">' + done.length + '</span></div><div class="rows">' + done.slice().reverse().slice(0, 60).map(w => { const r = resumeSeance(w); return '<button class="row" data-a="seance-voir" data-id="' + esc(w.id) + '"><span class="row-m"><span class="row-t">' + TYPES_L[w.type] + ', ' + fmtJ(w.date, { weekday: 'short', day: 'numeric', month: 'short' }) + '</span><span class="sub num">' + (w.dur ? w.dur + ' min, ' : '') + pl(r.series, 'série', 'séries') + ', ' + kgTxt(r.vol) + ' kg déplacés</span></span>' + ic('chevron-right') + '</button>'; }).join('') + '</div></section>';
  return h;
}
CHANGES['exo-choix'] = el => { UI.exo = el.value; scheduleRender(60); el.blur(); };
CHARTS.exo = el => {
  const hx = histoExo(S.workouts, UI.exo), zero = hx.every(x => !x.kg);
  lineChart(el, { series: [{ name: zero ? 'Répétitions' : 'Force estimée', color: 'var(--s1)', pts: hx.map(x => ({ x: dayNum(x.d), y: zero ? x.reps : +x.v.toFixed(1) })) }], fmt: v => nf(v, zero ? 0 : 1), unit: zero ? 'rép.' : 'kg', area: true, h: 180, label: 'Progression de ' + UI.exo });
};
ACTIONS['seance-voir'] = el => openSheet('seance', { id: el.dataset.id });
SHEETS.seance = s => {
  const w = S.workouts[s.id]; if (!w) return { t: 'Séance', h: '<p class="empty">Cette séance n’existe plus.</p>' };
  let h = ficheSeance(w) + (w.note ? '<p class="hint" style="margin-top:8px">' + esc(w.note) + '</p>' : '') + '<h3 style="margin-top:18px">Exercices</h3><div class="rows">' + (w.ex || []).map(e => '<div class="kv"><span>' + esc(e.n) + '</span><b class="num" style="text-align:right">' + esc(resumeSets(e.sets)) + '</b></div>').join('') + '</div>';
  return { t: TYPES_L[w.type] + ', ' + fmtJ(w.date, { weekday: 'short', day: 'numeric', month: 'short' }), h, f: '<button class="btn line" data-a="seance-suppr">Supprimer</button><button class="btn" data-a="close">Fermer</button>' };
};
ACTIONS['seance-suppr'] = () => { const id = SHEET.id; confirmer('Supprimer cette séance ?', 'Elle disparaîtra de l’historique et des courbes de progression.', 'Supprimer', () => mutate('workouts/' + id, () => null)); };

/* ---------- Corps ---------- */
VIEWS.corps = () => seg('corps', [['suivi', 'Suivi'], ['bilans', 'Bilans']]) + (UI.corps === 'bilans' ? vBilans() : vSuivi());
function dansPlage(a) { const n = UI.plage === '1m' ? 31 : UI.plage === '3m' ? 92 : 1e6, t = dayNum(TODAY) - n; return a.filter(x => dayNum(x.d) >= t); }
function vSuivi() {
  const pts = dansPlage(serie(S.body, 'p')), ta = serie(S.body, 't'), tp = dansPlage(ta), obj = S.profile.obj || {}, bl = dansPlage(bilans(S.body)), lw = latestWeight(S.body);
  let h = '<div class="chips" style="margin-top:14px" role="group" aria-label="Période affichée">' + [['1m', '1 mois'], ['3m', '3 mois'], ['tout', 'Tout']].map(o => '<button class="chip" data-a="sub" data-k="plage" data-v="' + o[0] + '" aria-pressed="' + (UI.plage === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  h += '<section class="sec" style="margin-top:14px"><div class="sec-h"><h2>Poids</h2><span class="sub num">' + nf(lw.v, 1) + ' kg le ' + fmtJ(lw.d) + '</span></div>' + (pts.length > 1 ? '<div class="chart" data-chart="poids"></div>' : vide('Une seule pesée sur la période : la courbe se dessine à partir de la deuxième. Pèse-toi 2 à 3 fois par semaine, le matin à jeun.')) + '<div class="acts"><button class="btn" data-a="mesure">Noter une mesure</button></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Tour de taille</h2>' + (ta.length ? '<span class="sub num">' + nf(ta[ta.length - 1].v, 1) + ' cm le ' + fmtJ(ta[ta.length - 1].d) + '</span>' : '') + '</div>';
  if (!ta.length) h += vide('Pas encore de mesure. Mesure-toi au niveau du nombril, debout, en fin d’expiration, sans serrer le mètre.');
  else h += (obj.taille ? '<div class="tape" data-tape="taille"></div>' : '') + (tp.length > 1 ? '<div class="chart" data-chart="taille"></div>' : '<p class="hint">La courbe se dessine à partir de la deuxième mesure.</p>');
  h += '<p class="hint" style="max-width:62ch">Repère santé : moins de 94 cm chez l’homme, moins de 80 cm chez la femme.</p></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Graisse et muscle</h2></div>' + (bl.length > 1 ? '<p class="sub">Écart depuis le bilan du ' + fmtJ(bl[0].d) + '</p><div class="chart" data-chart="compo"></div>' : vide('Ce graphique compare tes bilans : il apparaîtra au deuxième. Il montrera si le poids perdu vient bien de la graisse, en tenant compte de la marge d’erreur de la balance.')) + '</section>';
  /* Objectifs */
  const lb = latestBilan(S.body), tr = tendance(serie(S.body, 'p'), TODAY, 21);
  h += '<section class="sec"><div class="sec-h"><h2>Objectifs</h2><button class="link" data-a="objectifs">Modifier</button></div><div class="rows">'
    + '<div class="kv"><span>Poids</span><b class="num">' + (obj.poids ? nf(obj.poids, 1) + ' kg' : 'à définir') + '</b></div><div class="kv"><span>Taux de masse grasse</span><b class="num">' + (obj.graisse ? nf(obj.graisse, 1) + ' %' + (lb && lb.tg != null ? ' <small class="sub">(' + nf(lb.tg, 1) + ' % au dernier bilan)</small>' : '') : 'à définir') + '</b></div>'
    + '<div class="kv"><span>Tour de taille</span><b class="num">' + (obj.taille ? nf(obj.taille, 1) + ' cm' : 'à définir') + '</b></div>'
    + (obj.date ? '<div class="kv"><span>Date visée pour le poids</span><b class="num">' + fmtJ(obj.date, { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></div>' : '') + '</div>';
  if (TG.plan && !TG.plan.atteint && !TG.plan.passe) h += '<p class="hint" style="max-width:62ch">Ton plan demande ' + nf(TG.plan.parSemaine, 2) + ' kg par semaine' + (TG.plan.limite ? ', mais l’appli plafonne à ' + nf(TG.parSemaine, 2) + ' kg pour protéger ton muscle' + (TG.plan.arrivee ? ' : arrivée vers le ' + fmtJ(TG.plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') : ' : tes calories sont calculées pour tenir ce rythme') + '.</p>';
  else if (obj.poids && lw.v > obj.poids + 0.2) {
    const v = tr && tr.semaine < -0.1 ? -tr.semaine : TG.parSemaine;
    if (v > 0.05) { const d = addDays(TODAY, Math.round((lw.v - obj.poids) / v * 7)); h += '<p class="hint" style="max-width:62ch">' + (tr && tr.semaine < -0.1 ? 'À ton rythme actuel' : 'Au rythme prévu') + ' (' + nf(v, 1) + ' kg par semaine), tu atteindrais ' + nf(obj.poids, 1) + ' kg vers le ' + fmtJ(d, { day: 'numeric', month: 'long', year: 'numeric' }) + '.</p>'; }
  }
  h += '</section>';
  const ms = mesures(S.body).reverse().slice(0, 12);
  h += '<section class="sec"><div class="sec-h"><h2>Mesures notées</h2></div><div class="rows">' + ms.map(m => '<button class="row" data-a="mesure" data-d="' + esc(m.d) + '"><span class="row-m"><span class="row-t">' + cap(fmtJ(m.d, { weekday: 'short', day: 'numeric', month: 'long' })) + '</span></span><span class="row-v num">' + (m.p != null ? nf(m.p, 1) + ' kg' : '') + (m.p != null && m.t != null ? ', ' : '') + (m.t != null ? nf(m.t, 1) + ' cm' : '') + '</span>' + ic('chevron-right') + '</button>').join('') + '</div></section>';
  return h;
}
const jx = a => a.map(x => ({ x: dayNum(x.d), y: x.v }));
/* Ligne du plan daté, aux dates données (et bornée au plan). */
function lignePlan(dates) {
  const plan = TG && TG.plan; if (!plan || plan.passe || plan.atteint) return null;
  const xs = [...new Set(dates.filter(d => d >= plan.de.d && d <= plan.fin))].sort();
  return xs.length > 1 ? { name: 'Plan', dash: true, pts: xs.map(d => ({ x: dayNum(d), y: +poidsPlan(plan, d).toFixed(2) })) } : null;
}
CHARTS.poids = el => {
  const all = serie(S.body, 'p'), pts = dansPlage(all), obj = (S.profile.obj || {}).poids, dates = new Set(pts.map(p => p.d));
  const series = pts.length >= 8 ? [{ name: 'Moyenne sur 7 jours', color: 'var(--s1)', pts: jx(lissage(all).filter(x => dates.has(x.d))) }, { name: 'Pesées', line: false, pts: jx(pts) }] : [{ name: 'Poids', color: 'var(--s1)', pts: jx(pts) }];
  const lp = lignePlan(pts.map(p => p.d)); if (lp) series.push(lp);
  lineChart(el, { series, refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' kg' }] : [], unit: 'kg', area: pts.length < 8, label: 'Évolution du poids' });
};
/* Accueil : avec un plan daté, la courbe va du départ à la date visée, pour voir le chemin entier. */
CHARTS['poids-accueil'] = el => {
  const all = serie(S.body, 'p'), plan = TG && TG.plan && !TG.plan.passe && !TG.plan.atteint ? TG.plan : null, obj = (S.profile.obj || {}).poids;
  if (plan) {
    const pts = all.filter(x => x.d >= plan.de.d), lp = lignePlan(pts.map(p => p.d).concat([plan.de.d, plan.fin]));
    return lineChart(el, { series: [{ name: 'Poids', color: 'var(--s1)', pts: jx(pts.length ? pts : all.slice(-1)) }].concat(lp ? [lp] : []), unit: 'kg', area: true, h: 190, label: 'Poids depuis le départ du plan, et ligne du plan jusqu’à l’objectif' });
  }
  const t = dayNum(TODAY) - 92, pts = all.filter(x => dayNum(x.d) >= t), src = pts.length > 1 ? pts : all.slice(-2);
  lineChart(el, { series: [{ name: 'Poids', color: 'var(--s1)', pts: jx(src) }], refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' kg' }] : [], unit: 'kg', area: true, h: 170, label: 'Évolution du poids sur trois mois' });
};
CHARTS.taille = el => { const obj = (S.profile.obj || {}).taille; lineChart(el, { series: [{ name: 'Tour de taille', color: 'var(--s1)', pts: jx(dansPlage(serie(S.body, 't'))) }], refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' cm' }] : [], unit: 'cm', area: true, h: 180, label: 'Évolution du tour de taille' }); };
CHARTS.compo = el => {
  const bl = dansPlage(bilans(S.body)), b0 = bl[0], M = Object.assign({}, MARGES, S.profile.marges || {}), mg = Math.max(M.mg, M.mm);
  lineChart(el, { series: [{ name: 'Masse grasse', color: 'var(--s1)', pts: bl.filter(b => b.mg != null).map(b => ({ x: dayNum(b.d), y: +(b.mg - b0.mg).toFixed(2) })) }, { name: 'Masse musculaire', color: 'var(--s2)', pts: bl.filter(b => b.mm != null).map(b => ({ x: dayNum(b.d), y: +(b.mm - b0.mm).toFixed(2) })) }],
    band: { lo: -mg, hi: mg, label: 'marge d’erreur ±' + nf(mg, 1) + ' kg' }, fmt: v => sgn(v, 1), unit: 'kg', label: 'Écart de masse grasse et de masse musculaire depuis le premier bilan affiché' });
};

/* Mesure rapide : poids et tour de taille */
ACTIONS.mesure = el => openSheet('mesure', { d: (el && el.dataset.d) || TODAY });
SHEETS.mesure = s => {
  const m = (S.body && S.body.m && S.body.m[s.d]) || {};
  return { t: 'Noter une mesure', h: '<form data-f="mesure" id="f-mesure">' + fld('date', 'Date', s.d, { type: 'date', max: TODAY, c: 'mesure-date' }) + '<div class="grid2">' + fld('poids', 'Poids (kg)', fv(m.p), { mode: 'decimal', ph: '80,0' }) + fld('tour', 'Tour de taille (cm)', fv(m.t), { mode: 'decimal', ph: 'facultatif' }) + '</div>'
    + '<p class="hint" style="max-width:62ch">Toujours dans les mêmes conditions : le matin à jeun, après les toilettes. Le tour de taille se prend au niveau du nombril, en fin d’expiration.</p></form>',
    f: (m.p != null || m.t != null ? '<button class="btn line" data-a="mesure-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-mesure">Enregistrer</button>' };
};
CHANGES['mesure-date'] = el => { if (!el.value || el.value > TODAY) return; SHEET.d = el.value; const f = el.form, m = (S.body && S.body.m && S.body.m[el.value]) || {}; if (!f.poids.value && !f.tour.value) { f.poids.value = fv(m.p); f.tour.value = fv(m.t); } };
FORMS.mesure = f => {
  const d = f.date.value, p = num(f.poids.value), t = num(f.tour.value);
  if (!d || d > TODAY) return toast('Choisis une date passée ou aujourd’hui.');
  if (p == null && t == null) return toast('Indique au moins une valeur.');
  if (p != null && (p < 30 || p > 300)) return toast('Ce poids ne semble pas correct.');
  if (t != null && (t < 40 || t > 200)) return toast('Ce tour de taille ne semble pas correct.');
  closeSheet(true);
  if (mutate('body', b => { b.m = b.m || {}; const m = {}; if (p != null) m.p = p; if (t != null) m.t = t; b.m[d] = m; })) toast('Mesure enregistrée');
};
ACTIONS['mesure-suppr'] = () => { const d = SHEET.d; if (serie(S.body, 'p').length <= 1 && S.body.m[d] && S.body.m[d].p != null) return toast('Garde au moins une pesée : elle sert au calcul de tes cibles.'); closeSheet(true); mutate('body', b => { delete b.m[d]; }); };

ACTIONS.objectifs = () => openSheet('objectifs');
/* Point de départ d'un plan daté : gardé tant que le poids visé et la date ne changent pas, sinon repris à aujourd'hui. */
function departPlan(poids, date) {
  const o = S.profile.obj || {}; if (o.de && o.poids === poids && o.date === date) return o.de;
  const li = lissage(serie(S.body, 'p')), cur = li[li.length - 1];
  return cur ? { d: TODAY, v: +cur.v.toFixed(1) } : null;
}
function apercuPlan(v) {
  const poids = num(v.poids), date = v.date;
  if (!poids || !date) return '<p class="hint">Indique un poids et une date : l’appli calcule le rythme et les calories qui vont avec.</p>';
  const de = departPlan(poids, date), prof = Object.assign(clone(S.profile), { rythme: 'date', obj: { poids, date, de } }), T = computeTargets(prof, S.body, TODAY), plan = T && T.plan;
  if (!plan) return '<p class="hint">Choisis une date à plus de deux semaines d’ici.</p>';
  if (plan.atteint) return '<p class="hint">Ce poids est déjà atteint : tes cibles resteront au maintien.</p>';
  let t = nf(plan.kg, 1) + ' kg à perdre en ' + Math.round(plan.jours / 7) + ' semaines, soit ' + nf(plan.parSemaine, 2) + ' kg par semaine. ';
  if (plan.limite) t += 'C’est plus rapide que ce que l’appli accepte pour protéger ton muscle : elle plafonne à ' + nf(T.parSemaine, 2) + ' kg par semaine' + (plan.arrivee ? ', ce qui mène vers le ' + fmtJ(plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') + '. ';
  return '<p class="hint num">' + t + (v.auto ? 'Cibles : ' + nf(T.repos) + ' kcal les jours de repos, ' + nf(T.sport) + ' les jours de séance.' : 'Coche la case ci-dessous pour que tes calories suivent ce plan.') + '</p>';
}
SHEETS.objectifs = s => {
  const o = S.profile.obj || {};
  if (!s.val) s.val = { poids: fv(o.poids), date: o.date || '', auto: S.profile.rythme === 'date' || !o.date, graisse: fv(o.graisse), taille: fv(o.taille) };
  const v = s.val;
  return { t: 'Tes objectifs', h: '<form data-f="objectifs" id="f-obj"><div class="grid2">' + fld('poids', 'Poids visé (kg)', v.poids, { mode: 'decimal', i: 'obj' }) + fld('date', 'Pour le', v.date, { type: 'date', min: o.date && o.date < addDays(TODAY, 14) ? o.date : addDays(TODAY, 14), max: addDays(TODAY, 1095), c: 'obj' }) + '</div><div id="obj-plan">' + apercuPlan(v) + '</div>'
    + '<label class="check"><input type="checkbox" id="auto" name="auto" data-c="obj"' + (v.auto ? ' checked' : '') + '><span>Calculer mes calories d’après cette date</span></label>'
    + fld('graisse', 'Taux de masse grasse visé (%)', v.graisse, { mode: 'decimal', i: 'obj' }) + fld('taille', 'Tour de taille visé (cm)', v.taille, { mode: 'decimal', i: 'obj', hint: 'Repère santé : moins de 94 cm chez l’homme, moins de 80 cm chez la femme.' }) + '</form>'
    + '<p class="hint" style="max-width:62ch">Laisse une case vide pour ne pas suivre cet objectif. L’appli ne dépasse jamais 1 % de ton poids par semaine ni 25 % de déficit, quelle que soit la date.</p>', f: '<button class="btn" form="f-obj">Enregistrer</button>' };
};
/* La saisie met à jour l'aperçu sur place, sans redessiner la feuille. */
function majApercuPlan(el) { const f = el.form, v = SHEET.val; Object.assign(v, { poids: f.poids.value, date: f.date.value, auto: f.auto.checked, graisse: f.graisse.value, taille: f.taille.value }); $('#obj-plan').innerHTML = apercuPlan(v); }
INPUTS.obj = majApercuPlan; CHANGES.obj = majApercuPlan;
FORMS.objectifs = f => {
  const o = { poids: num(f.poids.value), graisse: num(f.graisse.value), taille: num(f.taille.value) }, h = S.profile.taille / 100, date = f.date.value, auto = f.auto.checked;
  if (o.poids != null && (o.poids < 35 || o.poids > 300)) return toast('Ce poids visé ne semble pas correct.');
  if (o.poids != null && o.poids / (h * h) < 18.5) return toast('Ce poids correspond à un IMC sous 18,5. Choisis un objectif plus haut, ou parles-en à un médecin.');
  if (o.graisse != null && (o.graisse < (S.profile.sexe === 'f' ? 14 : 8) || o.graisse > 60)) return toast('Ce taux de masse grasse est trop bas pour être un objectif sain.');
  if (o.taille != null && (o.taille < 50 || o.taille > 200)) return toast('Ce tour de taille ne semble pas correct.');
  if (date && date !== (S.profile.obj || {}).date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < addDays(TODAY, 14) || date > addDays(TODAY, 1095))) return toast('Choisis une date entre deux semaines et trois ans d’ici.');
  if (date && o.poids != null) { o.date = date; const de = departPlan(o.poids, date); if (de) o.de = de; }
  const suit = auto && !!o.date;
  closeSheet(true);
  if (mutate('profile', p => { p.obj = o; if (suit) p.rythme = 'date'; else if (p.rythme === 'date') p.rythme = 'progressif'; })) toast(suit ? 'Objectif enregistré, calories recalculées' : 'Objectifs enregistrés');
};

/* Bilans de composition corporelle */
const CHAMPS = [['poids', 'Poids', 'kg', 1], ['tg', 'Taux de masse grasse', '%', 1], ['mg', 'Masse grasse', 'kg', 1], ['mm', 'Masse musculaire', 'kg', 1], ['os', 'Masse osseuse', 'kg', 1], ['eau', 'Eau corporelle', '%', 1], ['visc', 'Graisse viscérale', 'niveau', 1], ['bmr', 'Métabolisme de base', 'kcal', 0], ['agem', 'Âge métabolique', 'ans', 0], ['imc', 'IMC', '', 1]];
const SEGS = [['mt', 'Muscle du tronc', 'kg', 1], ['mb', 'Muscle des bras', 'kg', 2], ['mj', 'Muscle des jambes', 'kg', 2], ['gt', 'Graisse du tronc', '%', 1], ['gb', 'Graisse des bras', '%', 2], ['gj', 'Graisse des jambes', '%', 2]];
function ficheBilan(b) {
  let h = '<div class="rows">' + CHAMPS.filter(c => b[c[0]] != null).map(c => '<div class="kv"><span>' + c[1] + '</span><b class="num">' + nf(b[c[0]], c[0] === 'visc' && b.visc % 1 === 0 ? 0 : c[3]) + (c[2] && c[2] !== 'niveau' ? ' ' + c[2] : '') + '</b></div>').join('');
  if (b.seg) h += SEGS.filter(c => b.seg[c[0]] != null).map(c => { const v = b.seg[c[0]]; return '<div class="kv"><span>' + c[1] + '</span><b class="num">' + (Array.isArray(v) ? v.map(x => nf(x, 1)).join(' et ') + ' ' + c[2] + (c[2] === 'kg' ? ' <small class="sub">(' + nf(segSomme(v), 1) + ' au total)</small>' : '') : nf(v, 1) + ' ' + c[2]) + '</b></div>'; }).join('');
  return h + '</div>' + (b.visc != null ? '<p class="hint" style="margin-top:6px">Graisse viscérale : Tanita situe la zone saine entre les niveaux 1 et 12.</p>' : '');
}
function vBilans() {
  const bl = bilans(S.body), M = Object.assign({}, MARGES, S.profile.marges || {});
  /* Deux entrées séparées : réservé au PDF, le premier bouton ouvre les fichiers du téléphone (et non la galerie de photos, où un PDF n'apparaît pas). */
  let h = '<label class="btn wide filebtn" style="margin-top:14px">Importer le PDF Tanita<input type="file" id="bilan-pdf" accept="application/pdf,.pdf" data-c="bilan-f"></label>'
    + '<div class="acts" style="margin-top:12px"><label class="btn line filebtn">Photo ou capture<input type="file" id="bilan-f" accept="image/*" data-c="bilan-f"></label><button class="btn line" data-a="bilan-new">Saisir à la main</button></div>';
  h += '<p class="hint" style="margin-top:8px">Le PDF de ta feuille Tanita se lit sur place, sans clé ni crédit. Une photo ou une capture d’écran sont relues par Claude, avec ta clé. Dans tous les cas, tu valides avant d’enregistrer.</p>';
  if (!bl.length) return h + vide('Aucun bilan pour l’instant. Le premier sert de point de départ.');
  const b = bl.find(x => x.d === UI.cmpB) || bl[bl.length - 1];
  if (bl.length >= 2) {
    const a = bl.find(x => x.d === UI.cmpA && x.d < b.d) || bl[Math.max(0, bl.indexOf(b) - 1)], lg = comparer(a, b, S.profile.marges);
    const o = (id, cur, liste) => '<select class="in" id="' + id + '" data-c="cmp" data-k="' + id + '" aria-label="' + (id === 'cmpA' ? 'Premier bilan' : 'Second bilan') + '">' + liste.map(x => '<option value="' + esc(x.d) + '"' + (x.d === cur.d ? ' selected' : '') + '>' + fmtJ(x.d, { day: 'numeric', month: 'short', year: 'numeric' }) + '</option>').join('') + '</select>';
    h += '<section class="sec"><div class="sec-h"><h2>Comparer deux bilans</h2></div><div class="grid2">' + o('cmpA', a, bl.filter(x => x.d < b.d)) + o('cmpB', b, bl.slice(1)) + '</div>';
    const dg = lg.find(l => l.id === 'mg'), dm = lg.find(l => l.id === 'mm'), dp = lg.find(l => l.id === 'poids'), fb = fiabiliteBilans(a, b, S.profile.marges);
    if (fb.rapide) {          // trop rapproché pour juger le muscle : on le dit, au lieu d'annoncer une perte ou un gain
      const perdu = fb.d < 0, jours = fb.jours + ' jour' + (fb.jours > 1 ? 's' : '');
      h += '<div class="note" id="cmp-rapide" style="margin-top:10px"><span class="t-info">' + ic('info') + '</span><b>Bilans trop rapprochés pour juger le muscle</b><p>Ces deux bilans n’ont que ' + jours + ' d’écart, et la balance affiche ' + sgn(fb.d, 1) + ' kg de muscle. Le corps ne peut pas en ' + (perdu ? 'perdre' : 'gagner') + ' autant si vite : l’écart vient surtout de la mesure.'
        + ' La balance estime le muscle d’après l’eau du corps, qui varie avec l’hydratation, un repas, une séance ou l’heure. Quand elle lit ' + (perdu ? 'moins' : 'plus') + ' d’eau, elle compte ' + (perdu ? 'moins' : 'plus') + ' de muscle et, du même coup, ' + (perdu ? 'plus' : 'moins') + ' de graisse.'
        + (fb.eau != null && Math.abs(fb.eau) >= 0.3 && (fb.eau < 0) === perdu ? ' L’eau mesurée a d’ailleurs ' + (perdu ? 'baissé' : 'monté') + ' de ' + nf(Math.abs(fb.eau), 1) + ' kg.' : '')
        + (dp ? ' Le poids, lui, est sûr : ' + sgn(dp.d, 1) + ' kg.' : '') + ' Pour juger graisse et muscle, compare des bilans espacés de trois à quatre semaines, pris dans les mêmes conditions.</p></div>';
    } else if (dg && dp && dp.d < -M.poids && dg.d < 0) h += '<p style="margin-top:10px;max-width:62ch">Sur ' + nf(-dp.d, 1) + ' kg perdus, ' + nf(Math.min(100, Math.round(dg.d / dp.d * 100))) + ' % viennent de la masse grasse' + (dm ? (dm.lec === 'marge' ? ', et ta masse musculaire est stable.' : dm.d < 0 ? ', mais ta masse musculaire recule aussi.' : ', et ta masse musculaire progresse.') : '.') + '</p>';
    h += '<div class="rows" style="margin-top:6px">' + lg.map(l => {
      const txt = l.lec === 'marge' ? 'dans la marge d’erreur (±' + nf(l.marge, 1) + ')' : l.lec === 'eau' ? 'trop rapide pour être réel' : (l.lec === 'baisse' ? 'baisse réelle' : 'hausse réelle');
      return '<div class="row"><div class="row-m"><span class="row-t">' + l.nom + '</span>' + pill(l.lec === 'marge' || l.bon == null ? 'info' : l.bon ? 'ok' : 'warn', txt) + '</div><div class="row-v num"><b>' + sgn(l.d, 1) + (l.unite ? ' ' + l.unite : '') + '</b><br><span class="sub">' + nf(l.a, 1) + ' → ' + nf(l.b, 1) + '</span></div></div>';
    }).join('') + '</div></section>';
  }
  h += '<section class="sec"><div class="sec-h"><h2>Bilan du ' + fmtJ(b.d, { day: 'numeric', month: 'long' }) + '</h2><button class="link" data-a="bilan-edit" data-d="' + esc(b.d) + '">Modifier</button></div>' + ficheBilan(b) + '</section>';
  if (bl.length < 2) h += '<section class="sec"><div class="sec-h"><h2>Comparer deux bilans</h2></div>' + vide('La comparaison apparaîtra au deuxième bilan. Un bilan par mois suffit.') + '</section>';
  h += '<section class="sec"><div class="sec-h"><h2>Lire un bilan sans se tromper</h2></div><p style="max-width:62ch">Une balance à impédance estime la graisse et le muscle à partir de l’eau du corps. D’un jour à l’autre, l’hydratation, un repas ou une séance déplacent le résultat. Tant qu’un écart reste sous la marge, il ne dit rien : ±'
    + nf(M.mg, 1) + ' kg pour la masse grasse, ±' + nf(M.mm, 1) + ' kg pour la masse musculaire, ±' + nf(M.bras, 1) + ' kg pour les bras.</p><p class="hint" style="margin-top:8px;max-width:62ch">Pour des bilans comparables : même balance, même heure, à jeun ou à distance d’un repas, pas juste après une séance, et bien hydraté la veille. Les marges se règlent dans les réglages.</p></section>';
  if (bl.length > 1) h += '<section class="sec"><div class="sec-h"><h2>Tous les bilans</h2></div><div class="rows">' + bl.slice().reverse().map(x => '<button class="row" data-a="bilan-edit" data-d="' + esc(x.d) + '"><span class="row-m"><span class="row-t">' + fmtJ(x.d, { day: 'numeric', month: 'long', year: 'numeric' }) + '</span><span class="sub num">' + nf(x.poids, 1) + ' kg' + (x.mg != null ? ', graisse ' + nf(x.mg, 1) + ' kg' : '') + (x.mm != null ? ', muscle ' + nf(x.mm, 1) + ' kg' : '') + '</span></span>' + ic('chevron-right') + '</button>').join('') + '</div></section>';
  return h;
}
CHANGES.cmp = el => { UI[el.dataset.k] = el.value; scheduleRender(60); el.blur(); };
ACTIONS['bilan-new'] = () => openSheet('bilan', { val: { date: TODAY } });
ACTIONS['bilan-edit'] = el => { const b = S.body.b[el.dataset.d]; if (b) openSheet('bilan', { val: Object.assign({ date: el.dataset.d }, clone(b)), orig: el.dataset.d }); };
SHEETS.bilan = s => {
  const v = s.val || {}, sg = v.seg || {}, deux = k => { const a = Array.isArray(sg[k]) ? sg[k] : []; return [a[0], a[1]]; };
  let h = (s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Bilan importé">' : '') + (s.busy ? '<p class="empty">Lecture du bilan en cours…</p>' : '') + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '') + (s.lu === 'pdf' ? '<p class="hint" id="bilan-lu" style="padding-top:8px">Valeurs lues directement dans le PDF, sans passer par Claude. Jette un œil, puis enregistre.</p>' : s.lu ? '<p class="hint" id="bilan-lu" style="padding-top:8px">Valeurs relues par Claude : compare-les à la feuille et corrige ce qui ne colle pas.</p>' : '')
    + (s.dateLue ? '<p class="hint" id="bilan-date" style="padding-top:6px">' + pill('warn', 'Date à vérifier') + ' La feuille indique « ' + esc(s.dateLue) + ' ». ' + (s.dateOk ? 'Je l’ai lue comme le ' + fmtJ(s.dateOk, { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : 'Je n’ai pas su la lire : choisis la date du bilan.') + '</p>' : '');
  h += '<form data-f="bilan" id="f-bilan">' + fld('date', 'Date du bilan', v.date || TODAY, { type: 'date', max: TODAY }) + '<div class="grid2">'
    + CHAMPS.map(c => fld('b-' + c[0], c[1] + (c[2] ? ' (' + c[2] + ')' : ''), fv(v[c[0]]), { mode: 'decimal' })).join('') + '</div>'
    + '<h3 style="margin-top:14px">Analyse par segment <small class="sub">facultatif</small></h3><div class="grid2">' + fld('s-mt', 'Muscle du tronc (kg)', fv(sg.mt), { mode: 'decimal' }) + fld('s-gt', 'Graisse du tronc (%)', fv(sg.gt), { mode: 'decimal' })
    + fld('s-mb0', 'Muscle, bras 1 (kg)', fv(deux('mb')[0]), { mode: 'decimal' }) + fld('s-mb1', 'Muscle, bras 2 (kg)', fv(deux('mb')[1]), { mode: 'decimal' }) + fld('s-mj0', 'Muscle, jambe 1 (kg)', fv(deux('mj')[0]), { mode: 'decimal' }) + fld('s-mj1', 'Muscle, jambe 2 (kg)', fv(deux('mj')[1]), { mode: 'decimal' })
    + fld('s-gb0', 'Graisse, bras 1 (%)', fv(deux('gb')[0]), { mode: 'decimal' }) + fld('s-gb1', 'Graisse, bras 2 (%)', fv(deux('gb')[1]), { mode: 'decimal' }) + fld('s-gj0', 'Graisse, jambe 1 (%)', fv(deux('gj')[0]), { mode: 'decimal' }) + fld('s-gj1', 'Graisse, jambe 2 (%)', fv(deux('gj')[1]), { mode: 'decimal' }) + '</div></form>';
  return { t: s.orig ? 'Modifier le bilan' : 'Nouveau bilan', h, f: (s.orig ? '<button class="btn line" data-a="bilan-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-bilan"' + (s.busy ? ' disabled' : '') + '>Enregistrer le bilan</button>' };
};
FORMS.bilan = f => {
  const d = f.date.value, b = {}, g = id => num(f.elements[id].value);
  if (!d || d > TODAY) return toast('Choisis la date du bilan.');
  for (const c of CHAMPS) { const x = g('b-' + c[0]); if (x != null && x >= 0) b[c[0]] = x; }
  if (b.poids == null || b.poids < 30 || b.poids > 300) return toast('Indique au moins le poids du bilan.');
  if (b.tg != null && (b.tg < 2 || b.tg > 70)) return toast('Le taux de masse grasse ne semble pas correct.');
  if (b.mg == null && b.tg != null) b.mg = +(b.poids * b.tg / 100).toFixed(1);
  if (b.tg == null && b.mg != null) b.tg = +(b.mg / b.poids * 100).toFixed(1);
  const seg = {}, un = k => { const x = g('s-' + k); if (x != null && x > 0) seg[k] = x; }, paire = k => { const a = g('s-' + k + '0'), c = g('s-' + k + '1'); if (a != null && c != null && a > 0 && c > 0) seg[k] = [a, c]; };
  un('mt'); un('gt'); paire('mb'); paire('mj'); paire('gb'); paire('gj');
  if (Object.keys(seg).length) b.seg = seg;
  const orig = SHEET.orig; closeSheet(true);
  if (mutate('body', bo => { bo.b = bo.b || {}; bo.m = bo.m || {}; if (orig && orig !== d) delete bo.b[orig]; bo.b[d] = b; bo.m[d] = Object.assign({}, bo.m[d], { p: b.poids }); })) { UI.cmpB = null; UI.cmpA = null; toast('Bilan enregistré'); }
};
ACTIONS['bilan-suppr'] = () => { const d = SHEET.orig; confirmer('Supprimer ce bilan ?', 'Les valeurs de ce bilan seront effacées. La pesée du même jour est conservée.', 'Supprimer', () => mutate('body', b => { delete b.b[d]; })); };

const PROMPT_BILAN = 'Tu lis la photo, la capture ou le PDF d’une feuille de résultats de balance à impédance (Tanita ou équivalent). Relève uniquement les valeurs imprimées de la colonne des résultats, sans rien estimer ni calculer, et sans confondre avec les colonnes « désirable » ou « objectifs ». Réponds avec un seul objet JSON, sans texte autour, avec exactement ces clés, null quand la valeur n’apparaît pas : '
  + '{"titre":"titre imprimé en haut de la feuille","date":"date de la mesure, recopiée telle qu’elle est imprimée, sans la convertir","poids":kg,"tg":taux de masse grasse en %,"mg":masse grasse en kg,"mm":masse musculaire en kg,"os":masse osseuse en kg,"imc":nombre,"agem":âge métabolique,"eau":eau corporelle totale en %,"bmr":métabolisme de base en kcal,"visc":niveau de graisse viscérale,"seg":{"mt":muscle du tronc en kg,"mb":[bras à gauche de la feuille, bras à droite],"mj":[jambe à gauche, jambe à droite],"gt":graisse du tronc en %,"gb":[bras à gauche, bras à droite],"gj":[jambe à gauche, jambe à droite]}} '
  + 'Pièges fréquents : sur certaines feuilles, la ligne « Masse maigre » de 2 à 4 kg est en réalité la masse osseuse, à ranger dans "os". Le point peut servir de séparateur de milliers : « 1.850 kcal » vaut 1850 kcal. Ne devine pas l’ordre du jour et du mois : recopie la date comme elle est écrite.';
function chargerScript(src) { return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('script')); document.head.appendChild(s); }); }
async function pdfVersImage(file) {
  const base = AUTONOME ? 'vendor/' : 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';      // sur le téléphone, la bibliothèque est livrée avec l'appli
  if (!window.pdfjsLib) await chargerScript(base + 'pdf.min.js');
  const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js';
  const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise, page = await pdf.getPage(1);
  const v0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: Math.min(3, 1900 / Math.max(v0.width, v0.height)) });
  let textes = [];          // morceaux de texte et leur place, en fraction de la page : une feuille Tanita se lit ainsi sans passer par Claude
  try { const tc = await page.getTextContent(); textes = (tc.items || []).filter(i => i.str && i.str.trim() && i.transform).map(i => ({ s: i.str, x: i.transform[4] / v0.width, y: 1 - i.transform[5] / v0.height, w: (i.width || 0) / v0.width })); } catch (e) { textes = []; }
  const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
  await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
  return { img: await new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko(new Error('image'))), 'image/jpeg', 0.9)), textes };
}
function nettoyerBilan(r) {
  const v = {}, n = (x, lo, hi) => { const y = num(x); return y != null && y >= lo && y <= hi ? y : null; };
  if (r && /^\d{4}-\d{2}-\d{2}$/.test(r.date || '') && r.date <= TODAY) v.date = r.date;
  const lim = { poids: [30, 300], tg: [2, 70], mg: [1, 200], mm: [10, 150], os: [0.5, 8], imc: [10, 70], agem: [10, 99], eau: [20, 80], bmr: [600, 5000], visc: [1, 59] };
  for (const k of Object.keys(lim)) { const x = n(r && r[k], lim[k][0], lim[k][1]); if (x != null) v[k] = x; }
  const sg = (r && r.seg) || {}, seg = {};
  for (const k of ['mt', 'gt']) { const x = n(sg[k], 0.5, 90); if (x != null) seg[k] = x; }
  for (const k of ['mb', 'mj', 'gb', 'gj']) if (Array.isArray(sg[k]) && sg[k].length === 2) { const a = n(sg[k][0], 0.3, 90), c = n(sg[k][1], 0.3, 90); if (a != null && c != null) seg[k] = [a, c]; }
  if (Object.keys(seg).length) v.seg = seg;
  return v;
}
CHANGES['bilan-f'] = async el => {
  const file = el.files && el.files[0]; el.value = ''; if (!file) return;
  openSheet('bilan', { val: { date: TODAY }, busy: true });
  const sh = SHEET, estPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name); let img = file, textes = null;
  const modif = file.lastModified ? isoOf(new Date(file.lastModified)) : null;
  /* La date lue sur la feuille, résolue ; s'il reste un doute (jour et mois permutables) ou qu'elle est illisible, la fiche le dit. */
  const dater = (imprime, moisDabord) => { const dt = dateFeuille(imprime, { today: TODAY, modif, moisDabord }); if (imprime && (dt.doute || !dt.date)) { sh.dateLue = String(imprime).slice(0, 40); sh.dateOk = dt.date; } return dt.date; };
  try { if (estPdf) { const r = await pdfVersImage(file); img = r.img; textes = r.textes; } }
  catch (e) { if (SHEET !== sh) return; sh.busy = false; sh.msg = 'Ce PDF ne peut pas être lu ici. Fais une capture d’écran du bilan et importe l’image, ou saisis les valeurs ci-dessous.'; return renderSheet(); }
  if (SHEET !== sh) return;
  sh.url = URL.createObjectURL(img);
  const direct = textes && textes.length ? lireTanitaTexte(textes) : null;          // feuille Tanita en PDF : les valeurs sont dans le fichier
  if (direct) { const v = nettoyerBilan(Object.assign({}, direct.v, { date: dater(direct.date, true) })); if (v.poids != null) { sh.val = Object.assign({ date: TODAY }, v); sh.lu = 'pdf'; sh.busy = false; return renderSheet(); } }
  const parPdf = estPdf ? '' : ' Si tu as le PDF de la feuille, passe plutôt par « Importer le PDF Tanita » : il se lit sans clé ni crédit.';
  if (!aiImg()) { sh.busy = false; sh.msg = (AUTONOME && !estPdf ? 'Pour relire une photo, il faut une clé API, à régler dans les réglages.' : 'La lecture automatique n’est pas disponible dans cette vue.') + ' Recopie les valeurs de la feuille ci-dessous.' + parPdf; return renderSheet(); }
  renderSheet(); sh.ctl = new AbortController();
  try {
    const r = await aiJson(PROMPT_BILAN, { images: [img], signal: sh.ctl.signal, cote: AUTONOME ? 2000 : 0 });
    if (SHEET !== sh) return;
    const v = nettoyerBilan(Object.assign({}, r, { date: dater(r && r.date, /body\s+composition\s+analy/i.test((r && r.titre) || '')) })); if (v.poids == null) throw { code: 'invalid_json' };
    sh.val = Object.assign({ date: TODAY }, v); sh.lu = true;
  } catch (e) { if (SHEET !== sh) return; sh.msg = (aiErr(e) || 'Lecture interrompue.') + ' Tu peux aussi remplir les cases à la main.' + parPdf; }
  sh.busy = false; renderSheet();
};

/* ---------- Coach ---------- */
function noteHtml(c) {
  return '<div class="note"><span class="' + TON[c.ton][1] + '">' + ic(TON[c.ton][0]) + '</span><b>' + esc(c.titre) + '</b><p>' + esc(c.texte) + '</p>' + (c.action ? '<button class="btn sm" data-a="coach-act" data-id="' + c.id + '">' + esc(c.action.label) + '</button>' : '') + '</div>';
}
let chatLive = null;
VIEWS.coach = () => {
  const an = analyse(S, TODAY), T = an.T, st = an.st, tr = an.tr, d14 = addDays(TODAY, -14), nb = seancesFaites(S.workouts).filter(w => w.date > d14).length;
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Où tu en es</h2></div><div class="rows">' + an.cartes.map(noteHtml).join('') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Sept derniers jours</h2></div><div class="rows">'
    + '<div class="kv"><span>Tendance du poids</span><b class="num">' + (tr ? sgn(tr.semaine, 1) + ' kg par semaine' : 'pas encore lisible') + '</b></div>'
    + '<div class="kv"><span>Énergie moyenne</span><b class="num">' + (st.n ? nf(r10(st.k)) + ' kcal <small class="sub">sur ' + st.n + ' jour' + (st.n > 1 ? 's' : '') + '</small>' : 'journal vide') + '</b></div>'
    + '<div class="kv"><span>Protéines moyennes</span><b class="num">' + (st.n ? nf(Math.round(st.p)) + ' g <small class="sub">pour ' + T.prot + '</small>' : 'journal vide') + '</b></div>'
    + '<div class="kv"><span>Séances sur 14 jours</span><b class="num">' + nb + (T.seances ? ' <small class="sub">pour ' + T.seances * 2 + ' prévues</small>' : '') + '</b></div></div>'
    + '<div class="chart" data-chart="semaine"></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Tes cibles</h2><button class="link" data-a="cibles">Le calcul</button></div><div class="rows">'
    + '<div class="kv"><span>Jour de repos</span><b class="num">' + nf(T.repos) + ' kcal</b></div><div class="kv"><span>Jour de séance</span><b class="num">' + nf(T.sport) + ' kcal</b></div><div class="kv"><span>Protéines</span><b class="num">' + T.prot + ' g par jour</b></div>'
    + '<div class="kv"><span>Perte prévue</span><b class="num">' + (T.def > 0 ? 'environ ' + nf(T.parSemaine, 1) + ' kg par semaine' : 'aucune, maintien') + '</b></div>'
    + (S.profile.adj ? '<div class="kv" style="align-items:center"><span>Ajustement du coach</span><span><b class="num">' + sgn(S.profile.adj) + ' kcal</b> <button class="link" data-a="adj-zero">Annuler</button></span></div>' : '') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Demander au coach</h2>' + (aiOk() && ((S.coach && S.coach.chat) || []).length ? '<button class="link" data-a="chat-raz">Effacer</button>' : '') + '</div>';
  if (aiOk()) {
    const chat = (S.coach && S.coach.chat) || [];
    if (!chat.length && !chatLive) h += '<div class="chips">' + ['Une idée de dîner rapide ce soir', 'J’ai faim en soirée, que faire ?', 'Que manger avant ma séance ?', 'Fais le point sur ma semaine'].map(q => '<button class="chip" data-a="chat-sug">' + q + '</button>').join('') + '</div>';
    h += '<div class="chat" id="chat" aria-live="polite">' + chat.map(m => '<div class="bubble ' + (m.r === 'u' ? 'u' : 'a') + '">' + esc(m.t) + '</div>').join('') + (chatLive ? '<div class="bubble a" id="chat-live">' + esc(chatLive.text || 'Réflexion en cours…') + '</div>' : '') + '</div>';
    h += '<form data-f="chat" class="ask"><textarea class="in" name="q" id="chat-q" placeholder="Pose ta question" aria-label="Ta question au coach"></textarea>' + (chatLive ? '<button type="button" class="btn line" data-a="chat-stop">Arrêter</button>' : '<button class="btn" aria-label="Envoyer">' + ic('send') + '</button>') + '</form>';
    h += '<p class="hint" style="margin-top:8px;max-width:62ch">Les réponses viennent de Claude, à partir de tes cibles, de ton journal et de tes préférences. ' + (AUTONOME ? 'Elles passent par ta clé API.' : 'Elles utilisent ton quota Claude.') + '</p>';
  } else h += AUTONOME ? '<p class="empty">Pour poser tes questions au coach, ajoute ta clé API dans les réglages. L’analyse ci-dessus fonctionne sans elle.</p><div class="acts"><button class="btn line" data-a="reglages">Ouvrir les réglages</button></div>' : '<p class="empty">Les questions libres ne sont pas disponibles dans cette vue. L’analyse ci-dessus, elle, fonctionne toujours.</p>';
  return h + '</section><p class="hint" style="margin-top:22px;max-width:62ch">Cette appli accompagne, elle ne remplace pas un avis médical. En cas de douleur, de malaise ou de maladie, vois un médecin ou un diététicien.</p>';
};
CHARTS.semaine = el => {
  const it = []; for (let i = 6; i >= 0; i--) { const d = addDays(TODAY, -i), t = totalJour(S.days[d]); it.push({ label: cap(fmtJ(d, { weekday: 'narrow' })), long: cap(fmtJ(d, { weekday: 'long', day: 'numeric', month: 'long' })), v: t.k }); }
  barChart(el, { items: it, ref: { y: TG.moyenne, label: 'Cible moyenne ' + nf(TG.moyenne) }, color: 'var(--s1)', unit: 'kcal', name: 'Énergie', label: 'Énergie notée par jour sur sept jours' });
};
ACTIONS['coach-act'] = el => {
  const c = analyse(S, TODAY).cartes.find(x => x.id === el.dataset.id); if (!c || !c.action) return;
  const a = c.action;
  if (a.type === 'pause') return confirmer('Semaine de maintenance', 'Pendant 7 jours, tes cibles remontent à ton niveau de maintien (environ ' + nf(TG.tdee) + ' kcal). Le déficit reprend ensuite tout seul.', 'Lancer la semaine', () => { mutate('profile', p => { p.pause = addDays(TODAY, 6); p.pauses = (p.pauses || []).concat([TODAY]).slice(-10); }); toast('Semaine de maintenance lancée'); });
  if (a.delta < 0 && !peutBaisser(S.profile, TG, TODAY)) return toast('Pas de baisse possible pour l’instant.');
  const apres = computeTargets(appliquerAdj(clone(S.profile), a.delta, TODAY, a.pourquoi), S.body, TODAY);
  confirmer(a.label + ' ?', 'Ta cible passe de ' + nf(TG.repos) + ' à ' + nf(apres.repos) + ' kcal les jours de repos, et de ' + nf(TG.sport) + ' à ' + nf(apres.sport) + ' kcal les jours de séance. Les menus et la liste de courses s’adaptent.', 'Appliquer', () => { mutate('profile', p => { appliquerAdj(p, a.delta, TODAY, a.pourquoi); }); toast('Cibles mises à jour'); });
};
ACTIONS['adj-zero'] = () => confirmer('Annuler l’ajustement ?', 'Tes cibles reviennent au calcul de base.', 'Annuler l’ajustement', () => mutate('profile', p => { p.adj = 0; }));
ACTIONS.cibles = () => openSheet('cibles');
SHEETS.cibles = () => {
  const T = TG, kv = (a, b) => '<div class="kv"><span>' + a + '</span><b class="num" style="text-align:right">' + b + '</b></div>';
  return { t: 'Le calcul de tes cibles', h: '<div class="rows">' + kv('Métabolisme de base, formule', nf(T.bmrM) + ' kcal') + (T.bmrT ? kv('Métabolisme de base, Tanita', nf(T.bmrT) + ' kcal') : '') + kv('Valeur retenue', nf(T.bmr) + ' kcal')
    + kv('Dépense quotidienne estimée', nf(T.tdee) + ' kcal') + (T.plan && !T.plan.passe ? kv('Plan', nf(T.plan.cible, 1) + ' kg le ' + fmtJ(T.plan.fin, { day: 'numeric', month: 'long', year: 'numeric' })) : '') + kv('Rythme choisi', RYTHMES[T.rythme][1] + (T.def > 0 ? ', −' + Math.round(T.def * 100) + ' %' : '')) + (T.adj ? kv('Ajustement du coach', sgn(T.adj) + ' kcal') : '') + kv('Cible moyenne', nf(T.moyenne) + ' kcal')
    + kv('Plancher', nf(T.plancher) + ' kcal') + kv('Protéines', T.prot + ' g') + kv('Lipides', T.lip + ' g') + kv('Glucides', T.glRepos + ' à ' + T.glSport + ' g') + '</div>'
    + '<p class="hint" style="margin-top:12px;max-width:62ch">Protéines (' + EX_MACRO['Protéines'] + ') : elles entretiennent le muscle. Glucides (' + EX_MACRO['Glucides'] + ') : l’énergie de la journée et de la séance. Lipides (' + EX_MACRO['Lipides'] + ') : les graisses, utiles en petite quantité et très caloriques.</p>'
    + '<p class="hint" style="margin-top:12px;max-width:62ch">Métabolisme retenu : ' + esc(T.src) + '. La dépense quotidienne multiplie ce chiffre par ' + nf(T.fact, 2) + ' (activité de tous les jours et ' + T.seances + ' séance' + (T.seances > 1 ? 's' : '') + ' par semaine). Les jours de séance reçoivent 200 kcal de plus, surtout en glucides.</p>'
    + '<p class="hint" style="margin-top:8px;max-width:62ch">Protéines : ' + (T.lbm ? '2,3 g par kilo de masse maigre' : '1,8 g par kilo de poids') + ', pour protéger le muscle pendant la perte. Garde-fous : jamais sous le plancher (le plus haut entre ton métabolisme de base et 75 % de ta dépense), jamais plus de 1 % de ton poids perdu par semaine, et pas de baisse des calories à moins de 14 jours d’intervalle.</p>' };
};

/* Questions libres au coach */
function contexteCoach() {
  const T = TG, p = S.profile, lb = latestBilan(S.body), an = analyse(S, TODAY), tot = totalJour(S.days[TODAY]), pj = planJour(TODAY), type = typeOf(TODAY), cj = cibleJour(T, type), prog = S.program || {};
  return JSON.stringify({
    date: TODAY, sexe: p.sexe === 'f' ? 'femme' : 'homme', age: T.age, taille_cm: p.taille, poids_kg: T.poids, objectif: { poids_kg: (p.obj || {}).poids || null, taux_graisse_pct: (p.obj || {}).graisse || null, tour_de_taille_cm: (p.obj || {}).taille || null, date: (p.obj || {}).date || null },
    plan: T.plan && !T.plan.passe ? { depart: T.plan.de, rythme_demande_kg_par_semaine: +T.plan.parSemaine.toFixed(2), plafonne: !!T.plan.limite } : null, rang_de_regularite: RANG ? RANG.lettre : null, dernier_bilan: lb ? { date: lb.d, masse_grasse_kg: lb.mg, taux_pct: lb.tg, masse_musculaire_kg: lb.mm, graisse_viscerale: lb.visc } : null,
    cibles: { repos_kcal: T.repos, seance_kcal: T.sport, proteines_g: T.prot, lipides_g: T.lip, plancher_kcal: T.plancher, maintien_kcal: T.tdee, perte_prevue_kg_par_semaine: +T.parSemaine.toFixed(2) },
    aujourdhui: { type, cible_kcal: cj.k, mange_kcal: Math.round(tot.k), proteines_g: Math.round(tot.p), eau_ml: (S.days[TODAY] || {}).eau || 0, menu_prevu: SLOTS.map(s => SLOTS_L[s] + ' : ' + pj.slots[s].meal.n) },
    sept_jours: { jours_notes: an.st.n, kcal_moyennes: an.st.k ? Math.round(an.st.k) : null, proteines_moyennes_g: an.st.p ? Math.round(an.st.p) : null, faim_sur_5: an.st.faim, energie_sur_5: an.st.ener, recuperation_sur_5: an.st.recup },
    tendance_poids_kg_par_semaine: an.tr ? +an.tr.semaine.toFixed(2) : null, constats: an.cartes.map(c => c.titre),
    seances_par_semaine: T.seances, programme: { push: (prog.push || []).map(e => e.n), pull: (prog.pull || []).map(e => e.n) }, complements: Object.keys(p.suivi || {}).filter(k => p.suivi[k]).map(k => (k === 'crea' ? 'créatine' : k)),
    preferences_alimentaires: p.prefs || 'aucune indiquée',
  });
}
const REGLES_COACH = 'Tu es le coach nutrition et musculation intégré à une application personnelle de suivi. Réponds en français, en tutoyant, en six phrases au plus ou en une courte liste à tirets, en texte simple : pas de Markdown, pas de titres, pas de gras.\n'
  + 'Règles : conseils prudents, progressifs et concrets. Ne propose jamais un apport sous le plancher indiqué, ni un déficit de plus de 25 %, ni jeûne prolongé, régime très restrictif, produit « brûle-graisse » ou dopant. Tu ne donnes pas d’avis médical : pour un symptôme, une douleur, un traitement ou une maladie, renvoie vers un médecin ou un diététicien. Si la personne parle de se priver fortement, de se faire vomir ou de compenser ses repas, ne donne aucun chiffre et encourage-la avec douceur à en parler à un professionnel de santé.\n'
  + 'Respecte strictement ses préférences alimentaires. Propose des aliments simples, peu chers, faciles à trouver en supermarché, en mesures ménagères (verre, cuillère, poignée, tranche) plutôt qu’en grammes. Appuie-toi sur ses données ci-dessous sans les réciter. Si une information te manque, dis-le au lieu d’inventer.\n';
async function demander(q) {
  if (!aiOk() || chatLive) return;
  const hist = ((S.coach && S.coach.chat) || []).slice(-8);
  if (!mutate('coach', c => { c.chat = (c.chat || []).concat([{ r: 'u', t: q }]).slice(-16); }, { quiet: true })) return;
  chatLive = { text: '', ctl: new AbortController() }; render();
  const turns = [{ role: 'user', content: REGLES_COACH + 'Données de la personne : ' + contexteCoach() }].concat(hist.map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t })), [{ role: 'user', content: q }]);
  let fin = '';
  try {
    const r = await AI.fn(turns, { cache: false, signal: chatLive.ctl.signal, onText: u => { if (!chatLive) return; chatLive.text = u.text; const b = $('#chat-live'); if (b) { b.textContent = u.text; b.scrollIntoView({ block: 'nearest' }); } } });
    fin = r.text + (r.truncated ? '\n(Réponse coupée : pose une question plus précise.)' : '');
  } catch (e) { const m = aiErr(e); fin = (e && e.code !== 'refused' && e.text ? e.text + '\n' : '') + (m ? '(' + m + ')' : ''); }
  chatLive = null;
  if (fin.trim()) mutate('coach', c => { c.chat = (c.chat || []).concat([{ r: 'a', t: fin.trim().slice(0, 4000) }]).slice(-16); }, { quiet: true });
  render();
}
FORMS.chat = f => { const q = f.q.value.trim().slice(0, 800); if (!q) return; f.q.value = ''; f.q.blur(); demander(q); };
ACTIONS['chat-sug'] = el => demander(el.textContent);
ACTIONS['chat-stop'] = () => { if (chatLive) chatLive.ctl.abort(); };
ACTIONS['chat-raz'] = () => { if (chatLive) chatLive.ctl.abort(); mutate('coach', c => { c.chat = []; }); };

/* ---------- Réglages ---------- */
ACTIONS.reglages = () => openSheet('reglages');
const eauTxt = p => { const e = eauDe(p); return e.max ? 'Objectif atteint dès ' + litres(e.min) + ' L, sans dépasser ' + litres(e.max) + ' L : la même fourchette tous les jours. Vide « Au plus » pour une cible unique.' : 'Cible unique de ' + litres(e.min) + ' L, et un demi-litre de plus les jours de séance. Remplis « Au plus » pour une fourchette.'; };
const ciblesTxt = T => (T ? 'Cibles actuelles : ' + nf(T.repos) + ' kcal les jours de repos, ' + nf(T.sport) + ' les jours de séance' + (T.def > 0 ? ', soit environ ' + nf(T.parSemaine, 1) + ' kg par semaine.' : ', sans déficit.') : '');
SHEETS.reglages = sh => {
  const p = S.profile, T = TG, M = Object.assign({}, MARGES, p.marges || {}), sv = p.suivi || {};
  const etat = Sync.mode === 'cloud' ? (Sync.synced ? (Sync.dirty.size ? 'Sauvegarde en cours…' : 'Tes données sont sauvegardées en ligne, dans un espace que toi seul peux lire.') : 'Connexion à la sauvegarde en cours…') : Sync.mode === 'miroir' ? 'Lecture seule : sauvegarde en ligne injoignable.' : 'Tes données sont gardées sur cet appareil uniquement.';
  let h = '<h3 style="margin-top:14px">Profil</h3>' + fld('r-prenom', 'Prénom', p.prenom || '', { c: 'reg' }) + '<div class="grid2">' + sel('r-sexe', 'Sexe', p.sexe, [['h', 'Homme'], ['f', 'Femme']], 'reg') + fld('r-naissance', 'Année de naissance', p.naissance, { mode: 'numeric', c: 'reg' }) + '</div>' + fld('r-taille', 'Taille (cm)', p.taille, { mode: 'numeric', c: 'reg' });
  h += '<h3 style="margin-top:18px">Apparence</h3>' + sel('r-theme', 'Thème', THEME.lire(), [['', 'Automatique, comme le téléphone'], ['light', 'Clair'], ['dark', 'Sombre']], 'theme')
    + (PHOTOS.ok ? '<div class="kv" style="align-items:center;margin-top:12px"><span>Avatars de rang<br><small class="sub">' + (AVATARS.nb() ? AVATARS.nb() + ' sur ' + RANGS.length + ', gardés sur cet appareil' : 'Une image par rang, affichée sur l’accueil') + '</small></span><button class="btn line sm" data-a="avatars">' + (AVATARS.nb() ? 'Gérer' : 'Ajouter') + '</button></div>' : '');
  h += '<h3 style="margin-top:18px">Rythme et activité</h3>' + sel('r-rythme', 'Rythme de perte', p.rythme || 'progressif', Object.keys(RYTHMES).filter(k => k !== 'date' || (p.obj && p.obj.date)).map(k => [k, RYTHMES[k][1] + (RYTHMES[k][0] ? ' (−' + Math.round(RYTHMES[k][0] * 100) + ' %)' : '')]), 'reg') + sel('r-activite', 'Au quotidien, hors sport', p.activite || 'assis', Object.keys(ACTIVITES).map(k => [k, ACTIVITES[k][1]]), 'reg');
  h += '<p class="hint" id="r-cibles">' + ciblesTxt(T) + '</p>';
  h += '<span class="flabel" style="display:block;margin-top:14px">Jours de séance habituels</span><div class="grid3">' + JOURS.map(j => sel('r-j-' + j, JOURS_L[j].slice(0, 3) + '.', (p.jours || {})[j] || 'repos', [['repos', 'Repos'], ['push', 'Push'], ['pull', 'Pull']], 'reg')).join('') + '</div>';
  h += '<h3 style="margin-top:18px">Alimentation</h3><div class="f"><label for="r-prefs">Préférences et aliments à éviter</label><textarea class="in" id="r-prefs" data-c="reg">' + esc(p.prefs || '') + '</textarea><span class="hint">Le coach les respecte dans ses réponses.</span></div>'
    + '<div class="grid2">' + fld('r-eau', 'Eau par jour, au moins (L)', fv(eauDe(p).min / 1000), { mode: 'decimal', c: 'reg' }) + fld('r-eaumax', 'Au plus (L)', eauDe(p).max ? fv(eauDe(p).max / 1000) : '', { mode: 'decimal', c: 'reg' }) + '</div>'
    + '<p class="hint" id="r-eau-t">' + esc(eauTxt(p)) + '</p>'
    + fld('r-repos', 'Repos entre séries (s)', p.repos == null ? 90 : p.repos, { mode: 'numeric', c: 'reg' }) + reglagesRepos(p)
    + '<label class="check"><input type="checkbox" id="r-crea" data-c="reg"' + (sv.crea ? ' checked' : '') + '><span>Suivre la créatine</span></label><label class="check"><input type="checkbox" id="r-whey" data-c="reg"' + (sv.whey ? ' checked' : '') + '><span>Suivre la whey</span></label>';
  h += reglagesHeures(p);
  h += '<h3 style="margin-top:18px">Marges d’erreur des bilans</h3><div class="grid2">' + fld('r-m-mg', 'Masse grasse (± kg)', fv(M.mg), { mode: 'decimal', c: 'reg' }) + fld('r-m-mm', 'Masse musculaire (± kg)', fv(M.mm), { mode: 'decimal', c: 'reg' }) + '</div>';
  if (AUTONOME) h += reglagesAssistant() + reglagesRappels(sh);
  const exp = LS.get('fj1:export');
  h += '<h3 style="margin-top:22px">Tes données</h3><p class="hint" style="margin-top:4px">' + etat + (AUTONOME ? ' Exporte une sauvegarde de temps en temps : si tu changes de téléphone ou vides les données du navigateur, elle seule permet de tout retrouver.' + (exp ? ' Dernier export le ' + new Date(exp).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : '') : '') + '</p>'
    + '<div class="acts"><button class="btn line" data-a="export">Exporter mes données</button>' + (Sync.mode === 'local' ? '<button class="btn line" data-a="importer">Importer</button>' : '') + '</div>';
  if (AUTONOME && !estInstallee()) h += '<h3 style="margin-top:22px">Installer Rang S</h3>' + (INSTALL ? '<div class="acts"><button class="btn line" data-a="installer">Installer sur l’écran d’accueil</button></div>' : '<p class="hint" style="margin-top:4px">Dans Chrome, ouvre le menu ⋮ puis « Ajouter à l’écran d’accueil ». Rang S s’ouvre ensuite comme une appli, même sans réseau.</p>');
  h += MAJ.possible() ? reglagesMaj() : '<p class="hint" style="margin-top:22px">Rang S, version du ' + VERSION + '.</p>';
  return { t: 'Réglages', h };
};

/* Horaires des repas : heure habituelle et heure à ne pas dépasser, coucher, délai entre deux repas. */
const limiteTxt = H => 'Dîner conseillé avant ' + hTexte(H.din.fin) + ', soit deux heures et demie avant ton coucher. Après un repas pris tard, les suivants se décalent sans dépasser cette heure. Un repas en retard se note quand même : ces horaires sont des repères.';
function reglagesHeures(p) {
  const H = heuresDe(p), t = (id, label, v) => fld(id, label, hhmm(v), { type: 'time', c: 'reg' });
  let h = '<h3 style="margin-top:18px">Horaires des repas</h3><label class="check"><input type="checkbox" id="r-hon" data-c="reg"' + (H.on ? ' checked' : '') + '><span>Suivre des horaires de repas</span></label>';
  for (const s of SLOTS.slice(0, -1)) h += '<div class="grid2">' + t('r-h-' + s, SLOTS_L[s], H[s].h) + t('r-f-' + s, 'Au plus tard', H[s].fin) + '</div>';
  h += '<div class="grid2">' + t('r-h-din', SLOTS_L.din, H.din.h) + t('r-coucher', 'Coucher', H.coucher) + '</div>'
    + sel('r-ecart', 'Délai entre deux repas', H.ecart, ECARTS.map(m => [m, dureeTexte(m).replace(/\u00a0/g, ' ')]), 'reg') + '<p class="hint" id="r-limite">' + esc(limiteTxt(H)) + '</p>';
  return h;
}

/* Assistant sur le téléphone : la clé API personnelle */
const nomModele = n => { const m = (LS.get('fj1:modeles') || {})[n]; return m && m.nom ? m.nom : API.secours[n][1]; };
function reglagesAssistant() {
  const cle = Cle.get(), msg = (SHEET && SHEET.iaMsg) || '';
  let h = '<h3 style="margin-top:22px">Assistant : photos et coach</h3>';
  if (cle) {
    h += '<p class="hint" style="margin-top:4px">Clé enregistrée sur ce téléphone : <code class="k">' + esc(cle.slice(0, 10)) + '…' + esc(cle.slice(-4)) + '</code></p>'
      + sel('r-ia', 'Modèle utilisé', niveauIA(), [['precis', 'Précis : ' + nomModele('precis')], ['eco', 'Économique : ' + nomModele('eco')]], 'ia')
      + '<p class="hint" id="r-ia-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line sm" data-a="cle-test">Tester la clé</button><button class="btn quiet sm" data-a="cle-suppr">Retirer la clé</button></div>';
  } else {
    h += '<p class="hint" style="margin-top:4px;max-width:62ch">Pour estimer un repas en photo, lire un bilan ou répondre à tes questions, l’appli appelle Claude avec ta clé API personnelle. Sans clé, tout le reste fonctionne.</p>'
      + '<form data-f="cle" class="ask" style="margin-top:10px"><input class="in" type="password" name="cle" id="r-cle" placeholder="sk-ant-…" aria-label="Clé API Claude" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Enregistrer</button></form><p class="hint" id="r-ia-msg" role="status" style="margin-top:8px">' + esc(msg) + '</p>';
  }
  return h + '<p class="hint" style="max-width:62ch">La clé se crée sur <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener noreferrer">platform.claude.com</a>, rubrique API keys. Elle reste sur ce téléphone : elle n’est envoyée qu’à Anthropic, avec tes photos et tes questions, sans passer par un autre serveur. L’usage est facturé à part de ton abonnement Claude, de l’ordre d’un à deux centimes par photo ou par question.</p>';
}
FORMS.cle = async f => {
  const v = f.cle.value.trim(), sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(v)) return dire('Cette clé ne ressemble pas à une clé API Claude : elle commence par sk-ant-.');
  dire('Vérification de la clé…');
  try { const m = await listerModeles(v); if (!Cle.set(v)) return dire('Ce téléphone refuse d’enregistrer la clé (stockage bloqué).'); LS.set('fj1:modeles', m); }
  catch (e) { return dire(aiErr(e)); }
  await initAI(); if (SHEET === sh) { sh.iaMsg = 'Clé enregistrée. Photos et coach sont actifs.'; renderSheet(); } scheduleRender();
};
ACTIONS['cle-test'] = async () => {
  const sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  dire('Vérification de la clé…');
  try { const m = await majModeles(true); dire('Clé valide. Modèles disponibles : ' + [m.precis, m.eco].filter(Boolean).map(x => x.nom).join(', ') + '.'); }
  catch (e) { dire(aiErr(e)); }
};
ACTIONS['cle-suppr'] = () => confirmer('Retirer la clé API ?', 'La clé sera effacée de ce téléphone. Les photos et le coach s’arrêtent, le reste continue de fonctionner.', 'Retirer', () => { Cle.set(''); try { localStorage.removeItem('fj1:modeles'); } catch (e) { /* rien */ } initAI(); toast('Clé retirée'); });
CHANGES.ia = el => { LS.set('fj1:ia', { niveau: el.value === 'eco' ? 'eco' : 'precis' }); };
let INSTALL = null;
const estInstallee = () => !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;

/* ---------- Mise à jour à la demande ----------
   L'appli se met à jour toute seule à l'ouverture (voir demarrerAppli). Le bouton des Réglages va chercher la dernière version tout de suite,
   attend qu'elle soit en place, puis recharge la page. L'icône de l'écran d'accueil, elle, appartient au téléphone : aucune page ne peut la remplacer. */
const MAJ = {
  enCours: false, msg: '',
  empreinte: (VERSION.match(/\(([0-9a-f]{8})\)/) || [])[1] || '',
  possible: () => AUTONOME && 'serviceWorker' in navigator && 'caches' in window && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)),
  dire(m) {                                                    // sans redessiner la feuille : un champ en cours de saisie garde son texte
    MAJ.msg = m; const el = $('#maj-etat'), b = $('button[data-a="maj"]');
    if (el) { el.textContent = m; el.hidden = !m; } if (b) b.disabled = MAJ.enCours;
  },
  attendre: (p, ms) => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error('delai')), ms))]),
  async chercher() {
    if (MAJ.enCours) return;
    MAJ.enCours = true; MAJ.dire('Recherche d’une nouvelle version…');
    try {
      if (navigator.onLine === false) throw new Error('hors-ligne');
      const reg = await MAJ.attendre(navigator.serviceWorker.getRegistration().then(r => r || navigator.serviceWorker.register('sw.js')), 15000);
      await MAJ.attendre(reg.update(), 30000);
      const sw = reg.installing || reg.waiting;               // présent : le fichier de fond a changé, une nouvelle version s'installe
      if (sw) {
        MAJ.dire('Nouvelle version trouvée, installation en cours…');
        await MAJ.attendre(new Promise((ok, ko) => { const voir = () => { if (sw.state === 'activated') ok(); else if (sw.state === 'redundant') ko(new Error('abandon')); }; sw.addEventListener('statechange', voir); voir(); }), 90000);
      }
      // Sans nouveau fichier de fond, la page peut quand même dater : une version arrivée pendant qu'une feuille était ouverte attend la prochaine ouverture.
      // Chaque version range ses fichiers dans un cache à son empreinte et efface les autres en s'activant : un cache à une autre empreinte que celle de
      // cette page vient donc d'une version plus récente, déjà en place (l'ancien cache peut encore traîner une seconde, d'où ce test plutôt que son absence).
      const autre = (await caches.keys()).some(k => /^rang-s-[0-9a-f]{8}$/.test(k) && k.slice(7) !== MAJ.empreinte);
      if (!sw && !(MAJ.empreinte && autre)) { MAJ.enCours = false; MAJ.dire('Tu as déjà la dernière version.'); return; }
      if (brouillon()) { MAJ.enCours = false; MAJ.dire('Nouvelle version installée. Elle s’affichera à la prochaine ouverture : ta séance en cours n’est pas interrompue.'); return; }
      try { sessionStorage.setItem('fj1:maj', '1'); } catch (e) { /* sans stockage de session : pas de message après le redémarrage */ }
      MAJ.dire('Nouvelle version installée. Rang S redémarre…');           // enCours reste vrai jusqu'au rechargement : un seul redémarrage, un seul message
      setTimeout(() => location.reload(), 700);
    } catch (e) {
      MAJ.enCours = false;
      MAJ.dire(navigator.onLine === false || (e && e.message === 'hors-ligne') ? 'Pas de connexion : réessaie quand tu as du réseau.' : 'La recherche n’a pas abouti. Réessaie dans un instant.');
    }
  }
};
ACTIONS.maj = () => MAJ.chercher();
function reglagesMaj() {
  const tel = estInstallee() && /Android/i.test(navigator.userAgent || '');
  return '<h3 style="margin-top:22px">Mise à jour</h3><p class="hint" style="margin-top:4px">Rang S, version du ' + VERSION + '. L’appli se met à jour toute seule quand tu l’ouvres ; ce bouton va chercher la dernière version tout de suite.</p>'
    + '<div class="acts"><button class="btn line" data-a="maj"' + (MAJ.enCours ? ' disabled' : '') + '>' + ic('refresh-cw', 's') + 'Chercher une mise à jour</button></div>'
    + '<p class="hint" id="maj-etat" role="status" style="margin-top:10px"' + (MAJ.msg ? '' : ' hidden') + '>' + esc(MAJ.msg) + '</p>'
    + (tel ? '<p class="hint" style="margin-top:10px">L’icône de l’écran d’accueil, elle, est gardée par le téléphone : il la remplace de lui-même, en général dans les jours qui suivent.</p>' : '');
}
ACTIONS.installer = async () => { if (!INSTALL) return; const e = INSTALL; INSTALL = null; try { await e.prompt(); } catch (err) { /* refusé */ } if (SHEET && SHEET.name === 'reglages') renderSheet(); };
CHANGES.reg = el => {
  const id = el.id, v = el.value; let relire = false, heures = false, eau = false;
  const ok = mutate('profile', p => {
    if (id === 'r-prenom') p.prenom = v.trim().slice(0, 30);
    else if (id === 'r-sexe') { p.sexe = v; relire = true; }
    else if (id === 'r-naissance') { const n = num(v), an = new Date().getFullYear(); if (n && n >= an - 100 && n <= an - 14) p.naissance = Math.round(n); relire = true; }
    else if (id === 'r-taille') { const n = num(v); if (n && n >= 120 && n <= 230) p.taille = Math.round(n); relire = true; }
    else if (id === 'r-rythme') { p.rythme = v; relire = true; }
    else if (id === 'r-activite') { p.activite = v; relire = true; }
    else if (id.startsWith('r-j-')) { p.jours = Object.assign({}, p.jours); if (v === 'repos') delete p.jours[id.slice(4)]; else p.jours[id.slice(4)] = v; relire = true; }
    else if (id === 'r-prefs') p.prefs = v.trim().slice(0, 600);
    else if (id === 'r-eau' || id === 'r-eaumax') {
      const e = eauDe(p), n = num(v), q = n && n >= 1 && n <= 6 ? Math.round(n * 4) * 250 : null; eau = true;
      if (id === 'r-eau') { if (q) e.min = q; } else e.max = q;                              // « au plus » vidé : cible unique
      p.eau = e.min; p.eauMax = e.max && e.max > e.min ? e.max : 0;
    }
    else if (id === 'r-repos') { const n = num(v); if (n != null && n >= 0 && n <= 600) p.repos = Math.round(n); }
    else if (id === 'r-crea' || id === 'r-whey') { p.suivi = Object.assign({}, p.suivi); p.suivi[id.slice(2)] = el.checked; }
    else if (id === 'r-m-mg' || id === 'r-m-mm') { const n = num(v); if (n != null && n >= 0.1 && n <= 5) { p.marges = Object.assign({}, p.marges); p.marges[id.slice(4)] = n; } }
    else if (id === 'r-hon' || id === 'r-ecart' || id === 'r-coucher' || id.startsWith('r-h-') || id.startsWith('r-f-')) {
      const b = heuresBrutes(p), m = minDe(v), s = id.slice(4); heures = true;
      if (id === 'r-hon') b.on = el.checked;
      else if (id === 'r-ecart') b.ecart = +v;
      else if (m != null) { if (id === 'r-coucher') b.coucher = m; else if (id.startsWith('r-h-')) b.h[s] = m; else b.fin[s] = m; }
      p.heures = b; p.heures = heuresBrutes(p);                                           // remis d'aplomb : un « au plus tard » reste après l'heure habituelle
    }
  }, { quiet: true });
  if (ok && heures) {                                                                     // les champs reprennent les valeurs retenues, sans redessiner toute la feuille
    const H = heuresDe(S.profile), poser = (i, m) => { const c = $('#' + i); if (c) c.value = hhmm(m); };
    for (const s of SLOTS) { poser('r-h-' + s, H[s].h); if (s !== 'din') poser('r-f-' + s, H[s].fin); }
    if (minDe(v) == null && el.type === 'time') el.value = hhmm(id === 'r-coucher' ? H.coucher : id.startsWith('r-h-') ? H[id.slice(4)].h : H[id.slice(4)].fin);
    const l = $('#r-limite'); if (l) l.textContent = limiteTxt(H); scheduleRender();
  }
  if (ok && eau) {                                                                        // les deux champs reprennent ce qui est retenu, et la cible gardée pour aujourd'hui suit
    const e = eauDe(S.profile), a = $('#r-eau'), b = $('#r-eaumax'), t = $('#r-eau-t'); if (a) a.value = fv(e.min / 1000); if (b) b.value = e.max ? fv(e.max / 1000) : ''; if (t) t.textContent = eauTxt(S.profile);
    TG = computeTargets(S.profile, S.body, TODAY); ecAJour(); scheduleRender();
  }
  if (ok && relire) { TG = computeTargets(S.profile, S.body, TODAY); const c = $('#r-cibles'); if (c) c.textContent = ciblesTxt(TG); }
};
ACTIONS.export = async () => {
  const data = { application: 'Rang S', exporte_le: new Date().toISOString(), profil: S.profile, corps: S.body, programme: S.program, menus: S.plan, mes_aliments: S.foods, journal: S.days, seances: S.workouts, rangs: S.rang };
  if (Sync.mode === 'cloud' && Sync.synced) {
    try { const base = 'data/users/' + Sync.uid, a = await Sync.db.doc(base + '/journal').collection('days').limit(1000).get(); const j = {}; for (const d of a.docs) j[d.id] = d.data(); data.journal = Object.assign(j, S.days); } catch (e) { /* on exporte ce qui est chargé */ }
  }
  const txt = JSON.stringify(data, null, 1);
  if (AUTONOME) {
    try { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.href = u; a.download = 'rang-s-' + TODAY + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); LS.set('fj1:export', Date.now()); toast('Sauvegarde enregistrée dans tes téléchargements'); }
    catch (e) { openSheet('texte', { t: 'Mes données', txt }); }
    return;
  }
  let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (!dl) return openSheet('texte', { t: 'Mes données', txt });
  try { await dl.save({ filename: 'rang-s-' + TODAY + '.json', data: txt }); toast('Export enregistré'); }
  catch (e) { const c = e && e.code; if (c === 'declined') return; if (c === 'rate_limited') return toast('Un enregistrement est déjà en cours.'); openSheet('texte', { t: 'Mes données', txt }); }
};

/* ---------- Importer une sauvegarde (données gardées sur l'appareil uniquement) ----------
   Le fichier est relu champ par champ : seuls les champs connus, aux formats attendus, sont repris. */
const ISO = /^\d{4}-\d{2}-\d{2}$/, IDOK = /^[A-Za-z0-9-]{1,40}$/;
const nb = (x, lo, hi) => { const v = typeof x === 'number' ? x : typeof x === 'string' ? num(x) : null; return v != null && isFinite(v) && v >= lo && v <= hi ? v : null; };
const tx = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
const idOk = x => (typeof x === 'string' && IDOK.test(x) ? x : newId());
function nettoyerImport(r) {
  if (!r || typeof r !== 'object' || !r.profil || typeof r.profil !== 'object') throw new Error('format');
  const p0 = r.profil, an = new Date().getFullYear(), taille = nb(p0.taille, 120, 230), naissance = nb(p0.naissance, an - 100, an - 14);
  if (!taille || !naissance) throw new Error('profil');
  const jours = {}; for (const j of JOURS) if (p0.jours && (p0.jours[j] === 'push' || p0.jours[j] === 'pull')) jours[j] = p0.jours[j];
  const o0 = (p0.obj && typeof p0.obj === 'object' ? p0.obj : {}), obj = { poids: nb(o0.poids, 35, 300), graisse: nb(o0.graisse, 5, 60), taille: nb(o0.taille, 50, 200) };
  if (ISO.test(o0.date || '')) obj.date = o0.date;
  if (o0.de && ISO.test(o0.de.d || '') && nb(o0.de.v, 30, 300)) obj.de = { d: o0.de.d, v: nb(o0.de.v, 30, 300) };
  const profile = {
    v: 2, prenom: tx(p0.prenom, 30), sexe: p0.sexe === 'f' ? 'f' : 'h', naissance: Math.round(naissance), taille: Math.round(taille), activite: ACTIVITES[p0.activite] ? p0.activite : 'assis', jours,
    rythme: RYTHMES[p0.rythme] && (p0.rythme !== 'date' || obj.date) ? p0.rythme : 'progressif', adj: nb(p0.adj, -300, 400) || 0,
    adjLog: (Array.isArray(p0.adjLog) ? p0.adjLog : []).filter(a => a && ISO.test(a.d || '') && nb(a.delta, -300, 400) != null).slice(-30).map(a => ({ d: a.d, delta: nb(a.delta, -300, 400), why: tx(a.why, 80) })),
    obj, prefs: tx(p0.prefs, 600), eau: nb(p0.eau, 1000, 6000) || 2500, ...('eauMax' in p0 ? { eauMax: nb(p0.eauMax, 1000, 6000) || 0 } : {}), suivi: { whey: !!(p0.suivi && p0.suivi.whey), crea: !!(p0.suivi && p0.suivi.crea) }, famille: Math.round(nb(p0.famille, 1, 10) || 1), marges: {},
    repos: nb(p0.repos, 0, 600) == null ? 90 : Math.round(nb(p0.repos, 0, 600)), ...(p0.reposNotif === false ? { reposNotif: false } : {}), ...(p0.avatarMot === false ? { avatarMot: false } : {}), depart: ISO.test(p0.depart || '') ? p0.depart : TODAY,
  };
  if (p0.marges && typeof p0.marges === 'object') for (const k of ['mg', 'mm']) { const v = nb(p0.marges[k], 0.1, 5); if (v != null) profile.marges[k] = v; }
  if (p0.heures && typeof p0.heures === 'object') profile.heures = heuresBrutes({ heures: p0.heures });          // horaires des repas, remis d'aplomb
  if (ISO.test(p0.pause || '')) profile.pause = p0.pause;
  if (Array.isArray(p0.pauses)) profile.pauses = p0.pauses.filter(d => ISO.test(d || '')).slice(-10);

  const body = { v: 1, m: {}, b: {} }, c0 = (r.corps && typeof r.corps === 'object' ? r.corps : {});
  for (const d of Object.keys(c0.m || {})) { if (!ISO.test(d) || !c0.m[d]) continue; const m = {}, p = nb(c0.m[d].p, 30, 300), t = nb(c0.m[d].t, 40, 200); if (p != null) m.p = p; if (t != null) m.t = t; if (p != null || t != null) body.m[d] = m; }
  for (const d of Object.keys(c0.b || {})) { if (!ISO.test(d) || !c0.b[d]) continue; const v = nettoyerBilan(c0.b[d]); delete v.date; if (v.poids != null) { const src = tx(c0.b[d].src, 30); if (src) v.src = src; body.b[d] = v; } }

  const series = (a, avecOk) => (Array.isArray(a) ? a : []).slice(0, 12).map(s => { const y = { kg: nb(s && s.kg, 0, 999) || 0, reps: Math.round(nb(s && s.reps, 0, 200) || 0) }; if (avecOk) y.ok = !!(s && s.ok); return y; });
  const exos = a => (Array.isArray(a) ? a : []).slice(0, 40).map(e => ({ n: tx(e && e.n, 80).trim(), sets: series(e && e.sets, false) })).filter(e => e.n);
  const g0 = (r.programme && typeof r.programme === 'object' ? r.programme : {});
  const program = { v: 1, push: exos(g0.push), pull: exos(g0.pull), cardio: { type: tx(g0.cardio && g0.cardio.type, 30) || 'Vélo', min: Math.round(nb(g0.cardio && g0.cardio.min, 0, 300) || 20) } };

  const workouts = {}, s0 = (r.seances && typeof r.seances === 'object' ? r.seances : {});
  for (const id of Object.keys(s0).slice(0, 3000)) {
    const w = s0[id]; if (!IDOK.test(id) || !w || !ISO.test(w.date || '') || (w.type !== 'push' && w.type !== 'pull')) continue;
    const x = { id, date: w.date, type: w.type, done: !!w.done, t0: nb(w.t0, 0, 4e12) || 0, ex: (Array.isArray(w.ex) ? w.ex : []).slice(0, 40).map(e => ({ id: idOk(e && e.id), n: tx(e && e.n, 80).trim(), sets: series(e && e.sets, !w.done) })).filter(e => e.n) };
    const dur = nb(w.dur, 1, 600), t1 = nb(w.t1, 0, 4e12), feel = nb(w.feel, 1, 5);
    if (dur) x.dur = Math.round(dur); if (t1) x.t1 = t1; if (feel) x.feel = Math.round(feel); if (tx(w.note, 400)) x.note = tx(w.note, 400);
    if (w.cardio && typeof w.cardio === 'object') { x.cardio = { type: tx(w.cardio.type, 30) || 'Cardio', min: Math.round(nb(w.cardio.min, 0, 300) || 0) }; if (!w.done) x.cardio.ok = !!w.cardio.ok; }
    workouts[id] = x;
  }

  const aDe = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
  const alims = a => (Array.isArray(a) ? a : []).filter(f => aDe(F, f)).slice(0, 30);                       // aliments connus, pour les ingrédients retirés
  const item = it => {
    if (!it || typeof it !== 'object') return null; const k = nb(it.k, 0, 5000); if (k == null) return null;
    const o = { id: idOk(it.id), n: tx(it.n, 120) || 'Aliment', k: Math.round(k), p: nb(it.p, 0, 500) || 0, g: nb(it.g, 0, 1000) || 0, l: nb(it.l, 0, 500) || 0, x: nb(it.x, 0.1, 10) || 1 };
    if (aDe(MEAL, it.mid)) o.mid = it.mid; const w = nb(it.w, 0, 10); if (w) o.w = w;
    const hr = typeof it.h === 'number' ? nb(it.h, 0, 1439) : null; if (hr != null) { o.h = Math.round(hr); if (it.tard === true) o.tard = true; }          // heure du repas, en minutes depuis minuit ; pris après son heure limite
    const ing = (Array.isArray(it.ing) ? it.ing : []).slice(0, 40).map(v => (Array.isArray(v) ? (aDe(F, v[0]) && nb(v[1], 0, 5000) ? (v[2] ? [v[0], nb(v[1], 0, 5000), 1] : [v[0], nb(v[1], 0, 5000)]) : null) : plusPropre([v])[0] || null)).filter(Boolean);
    if (ing.length) { o.ing = ing; const sans = alims(it.sans).filter(f => ing.some(v => Array.isArray(v) && !v[2] && v[0] === f)); if (sans.length && sans.length < ing.filter(v => Array.isArray(v) && !v[2]).length) o.sans = sans; }
    return o;
  };
  const days = {}, j0 = (r.journal && typeof r.journal === 'object' ? r.journal : {});
  for (const d of Object.keys(j0).slice(0, 5000)) {
    const j = j0[d]; if (!ISO.test(d) || !j || typeof j !== 'object') continue;
    const day = { date: d, meals: {} };
    for (const s of SLOTS.concat(['extra'])) { const a = (Array.isArray(j.meals && j.meals[s]) ? j.meals[s] : []).slice(0, 40).map(item).filter(Boolean); if (a.length) day.meals[s] = a; }
    const eau = nb(j.eau, 0, 10000), ec = nb(j.ec, 1000, 8000), pc = nb(j.pc, 20, 500); if (eau) day.eau = eau; if (eau && ec) day.ec = Math.round(ec); if (pc) day.pc = Math.round(pc); if (j.crea) day.crea = true; if (j.type === 'push' || j.type === 'pull' || j.type === 'repos') day.type = j.type;
    if (j.saute && typeof j.saute === 'object') { const sa = {}; for (const s of SLOTS) if (j.saute[s] && !day.meals[s]) sa[s] = true; if (Object.keys(sa).length) day.saute = sa; }          // repas sautés
    if (j.ci && typeof j.ci === 'object') { const ci = {}; for (const k of ['f', 'e', 'r']) { const v = nb(j.ci[k], 1, 5); if (v) ci[k] = Math.round(v); } if (Object.keys(ci).length) day.ci = ci; }
    if (j.sans && typeof j.sans === 'object') { const sa = {}; for (const s of SLOTS) { const v = j.sans[s]; if (v && typeof v === 'object' && aDe(MEAL, v.id) && Array.isArray(v.f)) { sa[s] = { id: v.id, f: alims(v.f) }; const pl = plusPropre(v.plus); if (pl.length) sa[s].plus = pl; } } if (Object.keys(sa).length) day.sans = sa; }     // ingrédients retirés ce jour-là
    days[d] = day;
  }

  const plan = { v: 1 }, m0 = (r.menus && typeof r.menus === 'object' ? r.menus : {});
  if (m0.sem && typeof m0.sem === 'object') { const sem = {}; for (const j of JOURS) { const dj = m0.sem[j]; if (!dj || typeof dj !== 'object') continue; const o = {}; for (const c of ['pdj', 'dej', 'col', 'cols', 'din']) if (typeof dj[c] === 'string' && Object.prototype.hasOwnProperty.call(MEAL, dj[c])) o[c] = dj[c]; if (Object.keys(o).length) sem[j] = o; } if (Object.keys(sem).length) plan.sem = sem; }
  if (m0.sans && typeof m0.sans === 'object') { const sa = {}; for (const id of Object.keys(m0.sans).slice(0, 200)) if (aDe(MEAL, id)) { const f = alims(m0.sans[id]); if (f.length) sa[id] = f; } if (Object.keys(sa).length) plan.sans = sa; }          // ta version des plats
  if (m0.plus && typeof m0.plus === 'object') { const pp = {}; for (const id of Object.keys(m0.plus).slice(0, 200)) if (aDe(MEAL, id)) { const pl = plusPropre(m0.plus[id]); if (pl.length) pp[id] = pl; } if (Object.keys(pp).length) plan.plus = pp; }             // ce que tu ajoutes à tes plats
  if (m0.shop && typeof m0.shop === 'object') {
    plan.shop = { ck: {}, extra: [] };
    for (const k of Object.keys(m0.shop.ck || {}).slice(0, 400)) if (k.length <= 60 && !/^(__proto__|constructor|prototype)$/.test(k) && m0.shop.ck[k]) plan.shop.ck[k] = true;
    for (const e of (Array.isArray(m0.shop.extra) ? m0.shop.extra : []).slice(0, 100)) if (e && tx(e.n, 60)) plan.shop.extra.push({ id: idOk(e.id), n: tx(e.n, 60), ck: !!e.ck });
  }
  const foods = { v: 1, list: (Array.isArray(r.mes_aliments && r.mes_aliments.list) ? r.mes_aliments.list : []).slice(0, MAX_MES).map(r0 => { const it = item(r0); if (!it) return null; const o = { id: it.id, n: it.n, k: it.k, p: it.p, g: it.g, l: it.l }, u = tx(r0.u, 30).trim(); if (u) o.u = u; return o; }).filter(Boolean) };
  const rang = { v: 1, w: {} }, w0 = (r.rangs && r.rangs.w && typeof r.rangs.w === 'object' ? r.rangs.w : {});
  for (const k of Object.keys(w0)) if (ISO.test(k) && Array.isArray(w0[k])) rang.w[k] = w0[k].slice(0, 6).map(x => Math.round(nb(x, 0, 7) || 0));
  if (r.rangs && r.rangs.r === REGLES_XP) { rang.r = REGLES_XP; rang.b = Math.round(nb(r.rangs.b, 0, 100000) || 0); }          // XP acquis avant le barème en cours ; une sauvegarde plus ancienne les recalcule
  const e0 = r.rangs && r.rangs.e; if (e0 && typeof e0 === 'object') rang.e = { d: ISO.test(e0.d || '') ? e0.d : null, n: Math.round(nb(e0.n, 0, 100000) || 0), m: Math.round(nb(e0.m, 0, 100000) || 0) };          // registre de la série d'eau
  return { profile, body, program, plan, foods, coach: null, rang, days, workouts };
}
ACTIONS.importer = () => openSheet('importer', {});
SHEETS.importer = s => {
  if (s.data) {
    const d = s.data, np = Object.keys(d.body.m).filter(k => d.body.m[k].p != null).length, nbil = Object.keys(d.body.b).length, ns = Object.values(d.workouts).filter(w => w.done).length, nj = Object.keys(d.days).length;
    return { t: 'Vérifie avant d’importer', back: 'import-retour', h: '<div class="rows" style="margin-top:8px"><div class="kv"><span>Carnet</span><b>' + esc(d.profile.prenom || 'sans prénom') + '</b></div><div class="kv"><span>Pesées</span><b class="num">' + np + '</b></div><div class="kv"><span>Bilans de composition</span><b class="num">' + nbil + '</b></div>'
      + '<div class="kv"><span>Séances terminées</span><b class="num">' + ns + '</b></div><div class="kv"><span>Jours de journal</span><b class="num">' + nj + '</b></div><div class="kv"><span>Programme</span><b class="num">' + d.program.push.length + ' Push, ' + d.program.pull.length + ' Pull</b></div></div>'
      + (S.profile ? '<p style="margin-top:12px;max-width:62ch">' + pill('warn', 'Cette sauvegarde remplacera les données de ce téléphone') + '</p><p class="hint" style="margin-top:6px">Exporte d’abord tes données actuelles si tu veux les garder.</p>' : ''),
      f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="import-ok">Importer</button>' };
  }
  return { t: 'Importer une sauvegarde', h: '<p style="padding:10px 0;max-width:62ch">Choisis le fichier exporté depuis un autre carnet. Dans Claude : Réglages, puis « Exporter mes données ».</p>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '')
    + '<label class="btn wide filebtn">Choisir le fichier<input type="file" accept=".json,application/json,text/plain" id="import-f" data-c="import-f"></label>'
    + '<div class="f" style="margin-top:20px"><label for="import-t">Ou colle ici le texte de la sauvegarde</label><textarea class="in" id="import-t" name="import-t" data-i="import-t" spellcheck="false">' + esc(s.txt || '') + '</textarea></div>', f: '<button class="btn line" data-a="import-lire">Lire ce texte</button>' };
};
function lireImport(txt) {
  const sh = SHEET; if (!sh || sh.name !== 'importer') return;
  try { if (!txt || txt.length > 8e6) throw new Error('taille'); sh.data = nettoyerImport(JSON.parse(txt)); sh.msg = ''; }
  catch (e) { sh.data = null; sh.msg = 'Ce fichier n’est pas une sauvegarde du carnet, ou il est abîmé.'; }
  renderSheet();
}
INPUTS['import-t'] = el => { SHEET.txt = el.value; };
CHANGES['import-f'] = async el => { const f = el.files && el.files[0]; el.value = ''; if (!f) return; const sh = SHEET; let t = ''; try { t = f.size > 8e6 ? '' : await f.text(); } catch (e) { t = ''; } if (SHEET === sh) lireImport(t); };
ACTIONS['import-lire'] = () => lireImport((SHEET.txt || '').trim());
ACTIONS['import-retour'] = () => { SHEET.data = null; renderSheet(); };
ACTIONS['import-ok'] = () => {
  const d = SHEET && SHEET.data; if (!d || Sync.mode !== 'local') return;
  for (const k of TOP) S[k] = d[k] || null;
  S.days = d.days; S.workouts = d.workouts;
  closeSheet(true); saveMirror(); XP_VU = null;          // un import n'est pas un gain d'XP
  TG = computeTargets(S.profile, S.body, TODAY); if (TG) LS.set('fj1:rangvu:' + Sync.key, rangEtat(S, TODAY).idx);     // pas d'annonce de rang pour des points déjà gagnés
  LS.set('fj1:serievu:' + Sync.key, null);          // ni d'annonce de série pour des jours déjà comptés
  UI.tab = 'accueil'; UI.top = true; render(); toast('Sauvegarde importée');
};

/* ---------- Événements et démarrage ---------- */
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const fn = ACTIONS[el.dataset.a]; if (fn) fn(el, e); });
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && CHANGES[el.dataset.c]) CHANGES[el.dataset.c](el, e); });
document.addEventListener('input', e => { const el = e.target.closest('[data-i]'); if (el && INPUTS[el.dataset.i]) INPUTS[el.dataset.i](el, e); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (f.dataset.f && FORMS[f.dataset.f]) FORMS[f.dataset.f](f); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && SHEET) closeSheet(); });
document.addEventListener('visibilitychange', () => {
  doigt = false; if (document.hidden) return;
  REPOS.ranger(); if (repos) { REPOS.veiller(); ticRepos(); }           // de retour dans l'appli : l'écran est de nouveau gardé allumé, le décompte se remet à l'heure
  if (isoOf(new Date()) !== TODAY || heureVue()) scheduleRender();
});
document.addEventListener('pointerdown', () => { doigt = true; REPOS.ranger(); }, true);
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, () => { doigt = false; }, true);
$('#scroll').addEventListener('scroll', () => { defile = Date.now(); }, { passive: true });
setInterval(heureTic, 60000);

/* ---------- Rappels (appli installée) ----------
   Une appli web fermée ne peut pas sonner seule : un envoi programmé sur GitHub la réveille aux heures prévues, sans rien lui dire.
   C'est le téléphone qui choisit le message (voir sw.js), d'après l'état noté ici à chaque affichage : eau bue, cibles des jours à venir, séries.
   Le code d'abonnement (adresse de réveil de ce téléphone et clé d'envoi) ne quitte l'appareil que par le presse-papiers, pour être collé dans GitHub. */
const b64uOctets = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const RAPPELS = {
  t: 0,
  adr: n => 'https://rang-s.invalid/' + n + '.json',
  possible() { return AUTONOME && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'caches' in window && !!(window.crypto && crypto.subtle); },
  conf() { const c = LS.get('fj1:rappels'); return c && c.k && c.k.d && c.k.x && c.k.y ? c : null; },
  actif() { const c = this.conf(); return !!(c && c.e) && this.possible() && Notification.permission === 'granted'; },
  async lire(n) { try { const r = await (await caches.open('etat-rang-s')).match(this.adr(n)); return r ? await r.json() : null; } catch (e) { return null; } },
  async ecrire(n, v) { try { const c = await caches.open('etat-rang-s'); if (v == null) await c.delete(this.adr(n)); else await c.put(this.adr(n), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); return true; } catch (e) { return false; } },
  /* Ce que le téléphone doit savoir pour choisir son message quand l'appli est fermée. */
  etat() {
    const cibles = {}; for (let i = 0; i < 10; i++) { const d = addDays(TODAY, i); cibles[d] = (S.days[d] && S.days[d].ec) || cibleEau(d); }
    const e = SERIES.eau, s = SERIES.sport;
    return { v: 1, maj: Date.now(), jour: TODAY, bu: e.bu, cibles, base: TG.eau, eau: { n: e.n, auj: e.auj }, sem: mondayOf(TODAY), faites: s.faites, prevues: s.prevues, sport: { n: s.n, auj: s.auj } };
  },
  noter() { clearTimeout(this.t); if (this.actif()) this.t = setTimeout(() => { if (!(SERIES && TG && S.profile)) return; this.ecrire('etat', this.etat()); this.ranger(); }, 500); },
  /* Une notification devenue fausse ne reste pas affichée : celle de l'eau quand la cible est atteinte, celle du sport quand la semaine est validée. */
  async ranger() { try { const reg = await navigator.serviceWorker.ready; for (const [tag, fini] of [['eau', SERIES.eau.auj], ['sport', SERIES.sport.auj]]) if (fini) for (const n of await reg.getNotifications({ tag })) n.close(); } catch (e) { /* rien à ranger */ } },
  /* Verres déclarés depuis une notification (« J'ai bu un verre ») : ajoutés au journal dès que l'appli est ouverte. */
  async reprendre() {
    if (!this.possible() || !S.profile || !TG || !canWrite()) return;
    const v = await this.lire('verres'); if (!v) return;
    let n = 0;
    for (const d of Object.keys(v)) {
      const k = Math.min(40, Math.round(+v[d]) || 0); if (!ISO.test(d) || k < 1) continue;
      const haut = cibleJour(TG, typeOf(d)).eauMax || 10000, avant = (S.days[d] && S.days[d].eau) || 0, apres = Math.max(avant, Math.min(haut, avant + k * 250));          // avec une fourchette, rien ne se compte au-delà du plafond
      if (apres > avant && mutate('days/' + d, day => { day.eau = apres; day.ec = day.ec || cibleEau(d); })) n += Math.round((apres - avant) / 250);
    }
    await this.ecrire('verres', null);
    if (n) toast(pl(n, 'verre ajouté', 'verres ajoutés') + ' depuis tes notifications');
  },
  code() { const c = this.conf(); return c && c.e ? btoa(JSON.stringify({ v: 1, e: c.e, k: c.k })) : ''; },
  /* Au démarrage : l'abonnement existe-t-il toujours ? S'il a changé, le code à coller dans GitHub aussi. */
  async verifier() {
    const c = this.conf(); if (!c || !c.e || !this.possible()) return;
    try {
      const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
      if (abo && abo.endpoint === c.e) return;
      c.e = abo ? abo.endpoint : null; c.change = Date.now(); LS.set('fj1:rappels', c);
      scheduleRender();                                                // l'accueil le signale sous les séries, tant que ce n'est pas réglé
    } catch (e) { /* vérification impossible pour l'instant */ }
  },
};
function reglagesRappels(sh) {
  let h = '<h3 style="margin-top:22px">Rappels sur ce téléphone</h3>';
  if (!RAPPELS.possible()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les rappels demandent l’appli installée sur un téléphone Android et ouverte depuis son icône.</p>';
  const c = RAPPELS.conf(), msg = sh.rpMsg || '';
  if (Notification.permission === 'denied') return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les notifications de Rang S sont bloquées sur ce téléphone. Autorise-les dans les réglages du téléphone (Applications, Rang S, Notifications), puis reviens ici.</p>';
  if (!RAPPELS.actif()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Rang S peut te prévenir quand il te reste de l’eau à boire, le soir quand ta série du jour est en jeu, et le vendredi s’il te manque une séance.' + (c && c.change ? ' L’abonnement de ce téléphone a expiré : réactive les rappels, puis recopie le nouveau code dans GitHub.' : '') + '</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line" data-a="rappels-on">' + ic('bell', 's') + 'Activer les rappels</button></div>';
  if (sh.rpRecu === undefined) { sh.rpRecu = null; RAPPELS.lire('recu').then(r => { if (SHEET === sh) { sh.rpRecu = (r && r.t) || 0; if (sh.rpRecu) renderSheet(); } }); }
  const recu = sh.rpRecu ? new Date(sh.rpRecu) : null;
  return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Ce téléphone accepte les notifications de Rang S. ' + (recu ? 'Dernier rappel reçu le ' + fmtJ(isoOf(recu), { weekday: 'long', day: 'numeric', month: 'long' }) + ' à ' + String(recu.getHours()).padStart(2, '0') + ' h ' + String(recu.getMinutes()).padStart(2, '0') + '.' : 'Aucun rappel reçu pour l’instant.') + '</p>'
    + '<div class="acts"><button class="btn line sm" data-a="rappels-essai" data-q="eau">Essayer : eau</button><button class="btn line sm" data-a="rappels-essai" data-q="serie">Essayer : série</button><button class="btn line sm" data-a="rappels-essai" data-q="sport">Essayer : sport</button></div>'
    + '<p class="hint" style="margin-top:14px;max-width:62ch">Pour que les rappels arrivent quand l’appli est fermée, copie ce code et colle-le dans GitHub, dans un secret nommé <b>RAPPELS</b>.' + (c.change ? ' <b>Le code a changé</b> : recopie-le.' : '') + ' Il ne sert qu’à réveiller cette appli. Garde-le pour toi.</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn sm" data-a="rappels-code">Copier le code</button><button class="btn quiet sm" data-a="rappels-off">Désactiver les rappels</button></div>';
}
const direRappels = m => { if (SHEET && SHEET.name === 'reglages') { SHEET.rpMsg = m; renderSheet(); } };
ACTIONS['rappels-on'] = async () => {
  if (!RAPPELS.possible()) return;
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return direRappels(perm === 'denied' ? '' : 'Autorisation non donnée : touche « Autoriser » quand le téléphone le demande.');
    direRappels('Activation en cours…');
    const reg = await navigator.serviceWorker.ready;
    let c = RAPPELS.conf();
    if (!c) { const paire = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), j = await crypto.subtle.exportKey('jwk', paire.privateKey); c = { k: { d: j.d, x: j.x, y: j.y } }; }
    const pub = Uint8Array.from([4, ...b64uOctets(c.k.x), ...b64uOctets(c.k.y)]);
    let abo = await reg.pushManager.getSubscription();
    const meme = abo && abo.options && abo.options.applicationServerKey && String(new Uint8Array(abo.options.applicationServerKey)) === String(pub);
    if (abo && !meme) { await abo.unsubscribe(); abo = null; }
    if (!abo) abo = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pub });
    c.e = abo.endpoint; c.t = Date.now(); delete c.change; LS.set('fj1:rappels', c);
    RAPPELS.noter(); scheduleRender(); direRappels('Rappels activés sur ce téléphone. Il reste à coller le code dans GitHub.');
  } catch (e) { direRappels('Activation impossible pour l’instant. Vérifie ta connexion, puis réessaie.'); }
};
ACTIONS['rappels-essai'] = async el => {
  try {
    if (SERIES && TG) await RAPPELS.ecrire('etat', RAPPELS.etat());
    const reg = await navigator.serviceWorker.ready; reg.active.postMessage({ rappels: 'essai', quoi: el.dataset.q === 'eau' ? true : el.dataset.q });
    const q = el.dataset.q, s = SERIES || {};
    direRappels(q === 'sport' && s.sport && s.sport.auj ? 'Ta semaine de sport est déjà validée : pas de rappel à montrer.' : q === 'serie' && s.eau && (s.eau.auj || !s.eau.n) ? (s.eau.auj ? 'Ta cible d’eau est atteinte : le rappel de série ne partirait pas ce soir.' : 'Pas de série en cours : c’est le rappel d’eau habituel qui s’affiche.') : 'Notification envoyée : regarde en haut de ton écran.');
  } catch (e) { direRappels('Essai impossible pour l’instant.'); }
};
ACTIONS['rappels-code'] = async () => {
  const code = RAPPELS.code(); if (!code) return;
  try { await navigator.clipboard.writeText(code); const c = RAPPELS.conf(); if (c.change) { delete c.change; LS.set('fj1:rappels', c); scheduleRender(); } direRappels('Code copié. Colle-le dans GitHub, dans le secret RAPPELS.'); }
  catch (e) { openSheet('texte', { t: 'Code des rappels', txt: code }); }
};
ACTIONS['rappels-off'] = () => confirmer('Désactiver les rappels ?', 'Ce téléphone ne recevra plus de notification de Rang S. Tes séries continuent dans l’appli.', 'Désactiver', async () => {
  try { const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (abo) await abo.unsubscribe(); } catch (e) { /* déjà désabonné */ }
  try { localStorage.removeItem('fj1:rappels'); } catch (e) { /* rien */ }
  for (const n of ['etat', 'envois', 'recu']) await RAPPELS.ecrire(n, null);
  toast('Rappels désactivés'); if (SHEET && SHEET.name === 'reglages') renderSheet();
});

function start(saved) {
  $('#gear').innerHTML = ic('settings');
  $('#tabs').innerHTML = TABS.map(t => '<button data-a="go" data-tab="' + t[0] + '">' + ic(t[2]) + '<span>' + t[1] + '</span></button>').join('');
  if (saved && saved.ui) for (const k of Object.keys(UI)) if (saved.ui[k] !== undefined) UI[k] = saved.ui[k];
  const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h)) UI.tab = h;
  render(); initSync(); initAI();
  PHOTOS.charger().then(() => { if (PHOTOS.ok) scheduleRender(); });
  if (AUTONOME) demarrerAppli();
}
/* Appli installée : fonctionnement hors ligne, stockage durable, proposition d'installation. */
function demarrerAppli() {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; if (SHEET && SHEET.name === 'reglages') renderSheet(); });
  window.addEventListener('appinstalled', () => { INSTALL = null; toast('Rang S est installé sur ton écran d’accueil'); });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* non géré */ }
  try { if (sessionStorage.getItem('fj1:maj')) { sessionStorage.removeItem('fj1:maj'); setTimeout(() => toast('Rang S est à jour : version du ' + VERSION + '.'), 500); } } catch (e) { /* stockage de session indisponible */ }
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) return;
  const avait = !!navigator.serviceWorker.controller; let fait = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!avait || fait || MAJ.enCours) return; fait = true;            // une nouvelle version vient de s'activer (demandée par le bouton des Réglages : c'est lui qui recharge)
    if (!SHEET && !typing() && !brouillon()) location.reload(); else toast('Nouvelle version prête : elle s’affichera à la prochaine ouverture.');
  });
  navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne ou navigation privée : l'appli marche quand même */ });
  // rappels : verres déclarés depuis une notification, ouverture sur la bonne rubrique, abonnement toujours valable
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {}; if (d.rappels === 'verres') RAPPELS.reprendre(); else if (d.rappels === 'ouvrir' && !SHEET) { if (d.tag === 'pause') { if (UI.tab !== 'sport') { UI.sport = 'seance'; go('sport'); } } else if (!brouillon()) go(d.tag === 'sport' ? 'sport' : 'accueil'); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) RAPPELS.reprendre(); });
  setTimeout(() => { RAPPELS.reprendre(); RAPPELS.verifier(); if (!repos) REPOS.dire({ stop: true }); }, 900);          // appli rouverte : une annonce de repos restée affichée n'a plus cours
}
if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ ui: { tab: UI.tab, repas: UI.repas, sport: UI.sport, corps: UI.corps, jour: UI.jour, menuJour: UI.menuJour, plage: UI.plage, exo: UI.exo } }));
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
