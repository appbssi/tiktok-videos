# Le tam-tam de minuit (conte original, participatif)

Univers : village imaginaire de Zanoua, la nuit. Chaque nuit à minuit, un tam-tam joue tout seul. Son joueur a disparu il y a 7 ans.
Personnage : Awa, petite fille curieuse (silhouette, bandeau doré). Son grand-père dort dans la case voisine.
Ton : mystère et émerveillement, jamais d'horreur. Prévu en 7 épisodes environ, avec une vraie fin.

| Épisode | Résumé | Choix proposé | Résultat du vote |
| --- | --- | --- | --- |
| 1 | Le tam-tam frappe le prénom d'Awa. Dessous, une trappe éclairée ; quelqu'un frappe de l'autre côté. | A : ouvrir la trappe / B : réveiller son grand-père | B (1 vote clair : A 0, B 1) |
| 2 | Awa court chez son grand-père, qui l'attendait, une clé brillante à la main. Il écoute les coups et sourit : ce rythme est celui de son frère, le joueur disparu. | A : ouvrir la trappe avec la clé / B : répondre sur le tam-tam | B (1 vote clair : A 0, B 1) |
| 3 | Awa frappe trois coups. Silence, puis cent tam-tams répondent sous la terre et la trappe s'ouvre toute seule : dessous, un ciel étoilé et un escalier de lumière. Tout en bas, le joueur appelle : « Mon frère ! Aide-moi à rentrer ! » | A : descendre avec le grand-père / B : jouer encore pour guider le joueur | aucun vote relevé le 28/12 à 20 h 35 ; suite choisie par l'auteur : A |
| 4 | Awa et son grand-père descendent, et l'escalier de lumière s'éteint derrière eux, marche après marche. Ils trouvent le joueur, disparu depuis 7 ans : il n'a pas vieilli d'un seul jour. | A : courir vers le joueur / B : rallumer l'escalier | aucun vote relevé le 29/12 à 20 h 36 ; suite choisie par l'auteur : A (1 vote A visible après coup, le 30/12) |
| 5 | Awa et son grand-père rejoignent le joueur, mais il ne reconnaît pas son propre frère. Sept ans ont passé au village ; pour lui, une seule nuit. | A : lui dire la vérité / B : jouer leur rythme d'enfance | A (1 vote clair : A 1, B 0) |
| 6 | Le joueur apprend la vérité et veut rentrer chez lui. Mais s'il arrête de jouer, les étoiles s'éteignent : seul son tam-tam éclaire l'escalier du retour, au bout duquel on voit le village. | A : Awa joue à sa place / B : appeler le village | aucun vote relevé le 31/12 à 20 h 36 ; suite choisie par l'auteur : B |
| 7 (fin) | Tout le village joue du tam-tam et les étoiles se rallument. Le joueur, perdu depuis 7 ans, remonte l'escalier de lumière avec son frère et Awa. Son tam-tam ne jouera plus jamais seul. Fin du conte. | Conte suivant : A : la pirogue volante / B : la ville invisible | aucun vote relevé le 01/01 à 20 h 35 ; thème choisi par l'auteur : A, la pirogue volante |

Légende de l'épisode 1 : « Ce tam-tam joue tout seul, chaque nuit, à minuit… 🌙🥁 Que doit faire Awa ? Écris A ou B : c'est toi qui décides de la suite ! 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode1 »

Narration : voix de synthèse française « ff_siwis » (Kokoro v1.0, Apache 2.0 ; données SIWIS, CC BY 4.0). Même voix pour tous les épisodes. Script : modele/voix/voix.py ; mixage voix + ambiance : modele/conte/music.py.

Légende de l'épisode 2 : « Vous avez choisi : réveiller le grand-père ! Et il sait qui frappe sous le tam-tam… 🗝️🥁 Épisode 2. A : ouvrir la trappe avec la clé, ou B : répondre sur le tam-tam ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode2 »

Légende de l'épisode 3 : « Vous avez choisi : répondre sur le tam-tam ! Et cent tam-tams ont répondu… 🥁✨ Épisode 3. A : descendre avec le grand-père, ou B : jouer encore pour guider le joueur ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode3 »

À partir de l'épisode 2 : un dossier modele/conte/episode-N (scenes.js, build.py, film.py, music.py, narration.json). Dans la narration, écrire « ritme » pour que la voix prononce bien « rythme ».

Légende de l'épisode 4 : « L'escalier de lumière s'éteint derrière Awa… et le joueur disparu n'a pas vieilli d'un seul jour 😮🥁 Épisode 4. A : courir vers lui, ou B : rallumer l'escalier ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode4 »

Depuis l'épisode 4 : format 15 à 20 s, accroche et question A/B dès les premières secondes. Partir de modele/conte/episode-4 (personnages papiUp, young, cartes card, escalier stairs ; reprend aussi les fonctions de episode-3).

Légende de l'épisode 5 : « Son propre frère ne le reconnaît pas… car pour lui, une seule nuit a passé 😮🌙 Épisode 5. A : lui dire la vérité, ou B : jouer leur rythme d'enfance ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode5 »

Légende de l'épisode 6 : « Vous avez choisi : lui dire la vérité ! Il veut rentrer… mais s'il arrête de jouer, les étoiles s'éteignent 😮🌌 Épisode 6. A : Awa joue à sa place, ou B : appeler le village ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode6 »

Épisode 7 = dernier épisode : vraie fin, et la question A/B du début et de la fin porte sur le thème du conte suivant. Réutilisables depuis l'épisode 6 : home (village dans la lune), bigStars et dim (étoiles qui s'éteignent).

Légende de l'épisode 7 : « Tout le village joue… et les étoiles se rallument ! 🥁✨ Épisode 7, la fin du Tam-tam de minuit. Prochain conte, A : la pirogue volante, ou B : la ville invisible ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode7 »

# Conte suivant (épisode 1 le 1er janvier 2027)

Le vote de l'épisode 7 décide du thème : A = la pirogue volante, B = la ville invisible. Nouvel univers et nouveaux personnages originaux ; la numérotation repart à l'épisode 1. Réutilisables depuis modele/conte/episode-7/scenes.js : pirogue (pirogue volante), ghost (ville invisible en pointillés), vil (villageois au tam-tam), walker (personnage debout).

# La pirogue volante (conte original, participatif, depuis le 1er janvier 2027)

Univers : un village de pêcheurs imaginaire, sur pilotis, au bord d'une lagune au coucher du soleil.
Personnages : Yao, jeune garçon curieux (tunique jaune, short bleu) ; un petit nuage timide, tombé du ciel ; la pirogue turquoise à bande rouge et losanges dorés.
Ton : émerveillement, tendresse, un peu d'humour. Prévu en 7 épisodes environ, avec une vraie fin.

| Épisode | Résumé | Choix proposé | Résultat du vote |
| --- | --- | --- | --- |
| 1 | La pirogue de Yao sort de l'eau et s'envole ; il la tient par la corde. Sous un panier, quelqu'un se cache : un petit nuage tombé du ciel, qui veut rentrer chez lui. | A : monter à bord avec le nuage / B : retenir la pirogue | à relever le 2 janvier 2027 au soir |

Légende de l'épisode 1 : « La pirogue de Yao s'envole… et quelqu'un se cache dedans ! 🛶☁️ Nouveau conte, épisode 1. A : monter à bord avec le petit nuage, ou B : retenir la pirogue ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode1 »

Modèle : modele/conte/pirogue/episode-1 (scenes.js : lagoon, dock, hull, rope, yao, cloud, basket, held ; build.py, film.py, music.py, narration.json).
