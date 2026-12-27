# Le tam-tam de minuit (conte original, participatif)

Univers : village imaginaire de Zanoua, la nuit. Chaque nuit à minuit, un tam-tam joue tout seul. Son joueur a disparu il y a 7 ans.
Personnage : Awa, petite fille curieuse (silhouette, bandeau doré). Son grand-père dort dans la case voisine.
Ton : mystère et émerveillement, jamais d'horreur. Prévu en 7 épisodes environ, avec une vraie fin.

| Épisode | Résumé | Choix proposé | Résultat du vote |
| --- | --- | --- | --- |
| 1 | Le tam-tam frappe le prénom d'Awa. Dessous, une trappe éclairée ; quelqu'un frappe de l'autre côté. | A : ouvrir la trappe / B : réveiller son grand-père | B (1 vote clair : A 0, B 1) |
| 2 | Awa court chez son grand-père, qui l'attendait, une clé brillante à la main. Il écoute les coups et sourit : ce rythme est celui de son frère, le joueur disparu. | A : ouvrir la trappe avec la clé / B : répondre sur le tam-tam | B (1 vote clair : A 0, B 1) |
| 3 | Awa frappe trois coups. Silence, puis cent tam-tams répondent sous la terre et la trappe s'ouvre toute seule : dessous, un ciel étoilé et un escalier de lumière. Tout en bas, le joueur appelle : « Mon frère ! Aide-moi à rentrer ! » | A : descendre avec le grand-père / B : jouer encore pour guider le joueur | à relever le 28 décembre au matin |

Légende de l'épisode 1 : « Ce tam-tam joue tout seul, chaque nuit, à minuit… 🌙🥁 Que doit faire Awa ? Écris A ou B : c'est toi qui décides de la suite ! 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode1 »

Narration : voix de synthèse française « ff_siwis » (Kokoro v1.0, Apache 2.0 ; données SIWIS, CC BY 4.0). Même voix pour tous les épisodes. Script : modele/voix/voix.py ; mixage voix + ambiance : modele/conte/music.py.

Légende de l'épisode 2 : « Vous avez choisi : réveiller le grand-père ! Et il sait qui frappe sous le tam-tam… 🗝️🥁 Épisode 2. A : ouvrir la trappe avec la clé, ou B : répondre sur le tam-tam ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode2 »

Légende de l'épisode 3 : « Vous avez choisi : répondre sur le tam-tam ! Et cent tam-tams ont répondu… 🥁✨ Épisode 3. A : descendre avec le grand-père, ou B : jouer encore pour guider le joueur ? Écris A ou B 👇 #Conte #Histoire #CotedIvoire #Mystere #Episode3 »

À partir de l'épisode 2 : un dossier modele/conte/episode-N (scenes.js, build.py, film.py, music.py, narration.json). Dans la narration, écrire « ritme » pour que la voix prononce bien « rythme ».
