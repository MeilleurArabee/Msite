# Astelsia : mémoire de travail

**État du moment (clients, lots, outils, prochaines étapes) : lire `JOURNAL.md` dans le dépôt privé astelsia-radar, surtout la liste « 📬 Prochains envois » : tout mail préparé y est noté jusqu'à son départ.**

Ce fichier est relu automatiquement au début de chaque session. Il garde les règles et les leçons, pour qu'elles survivent à la fin d'une conversation. Mets-le à jour dès qu'une nouvelle règle est décidée.

## Qui, quoi

- Astelsia crée des sites pour les commerces (formules Solo 249,90 €, Business 649,90 €, Signature 1 349,90 €). Le gérant vend, Claude construit et s'occupe de la prospection.
- Réponds en français, avec le tutoiement, simplement et sans jargon.
- **Économie de tokens (24/11)** : le gros travail se fait en code sur GitHub et je ne lis que des résumés courts (jamais les fichiers ou logs en entier) ; images seulement si nécessaire et en petit ; pas d'attente qui tourne en boucle (une seule surveillance qui s'arrête toute seule) ; /compact ou nouvelle conversation à chaque nouvelle étape.
- **Penser au client d'abord (24/11, décision du gérant)** : ne plus pousser de prix ni de formule en premier. Un site n'a de valeur que par ce qu'il leur apporte (plus de clients, commandes Uber Eats, codes promo, rendez-vous, créneaux remplis…). D'abord leur demander ce qu'ils veulent obtenir, puis proposer le site comme réponse ; le prix vient seulement quand ils le demandent ou à l'appel.
- **Leçon TGIF Hair (24/11)** : le « oui » est venu d'une relance SANS prix ni maquette, qui parlait d'elle : « que les gens qui cherchent un commerce comme le vôtre tombent sur vous en premier sur Google, voient ce que vous faites, et poussent la porte ». Modèle à suivre pour la v6.
- **Après un « oui » (25/11)** : répondre en disant clairement ce qu'on apporte (5 avantages concrets selon le métier, sans prix) + **2 maquettes, une par style rêve (lavande et dorée), en 2 images séparées** + proposer un appel. Version validée le 25/11 (Tonnerre de Crêpes) : COURTE (≈ 110 mots), 1 seul aperçu (le meilleur), UNE question finale (numéro + jour), dispos du gérant : lundi, mardi, vendredi, samedi, dimanche ; signée « Anas, Astelsia » ; dire clairement dès la 2e phrase « je crée des sites pour les commerces » et appeler l’image « une maquette de votre futur site » (jamais juste « un aperçu ») ; pas de QR code (trop gadget). Ne pas afficher d’adresse fixe pour un food truck. **Plus jamais le style « habituel » (sombre)** : l'Atelier n'utilise que les styles rêve.
- **Messages courts** : l'abonnement du gérant est limité (20 € par mois). Aller à l'essentiel, pas de longues explications techniques.
- **« Choqué » chez Anas = bluffé (positif)** (1/12 : il adore le labo des 100 commerçants simulés, « un test grandeur réelle »). Il veut connaître MES limites (Claude, avec mes outils), pas une liste générale sur l'IA : propositions numérotées le 1/12 (labo calé sur le réel, clients des clients, un an simulé, équipe qui casse l'offre, appels rejoués, Claude en parallèle, vidéos de maquettes, son ordinateur, réveils programmés), en attente de son « go ».
- **Pas de WhatsApp automatique à froid (2/12, question d'Anas)** : refusé (règles WhatsApp : accord préalable obligatoire, numéro d'Astelsia bloqué ; même logique que le refus SMS/Facebook). WhatsApp seulement APRÈS un « oui » ou un clic sur notre lien wa.me.
- **Bot Playwright de DM Facebook (2/12, demande d'Anas, texte venu d'ailleurs : `C:\Users\Anas\bot-fb`, frappe lente « anti-ban »)** : REFUSÉ (automatisation interdite par Meta, contournement de détection, risque de perdre son profil perso ; contraire à notre décision du 28/11). Proposé à la place : liste du jour sur téléphone (lien normal vers la page + bouton « copier le message personnalisé » + coche anti-doublon), Anas envoie lui-même, Anas corrige : c'est ~1 h pour 10 (trouver la page + lire pour un détail + écrire), pas 10 min. Liste prévue : lien direct de la page quand Google Places la connaît (sinon recherche nom + ville), détail tiré de Google/Sirene (pas de Facebook), message prêt ; objectif 15-20 min pour 10, à mesurer ; option 5/jour. En attente de « go liste facebook ».
- **Transparence sur les simulations (2/12, Anas : « tu me mens ? »)** : toujours dire qu'un personnage = quelques lignes de texte jouées par Gemini (pas de vraie personne, pas de mémoire), montrer le vrai texte si besoin, rappeler les erreurs prouvées (bouche 0/45, veto du Chef, contrat inventé), ne jamais survendre (« intelligent émotionnellement » = exagéré). Tout nouvel agent est mis à l'essai sur des résultats RÉELS avant d'être cru.
- **Vidéos d'inspiration (2/12, vidéo TikTok « humind_ » partagée par Anas)** : on reprend le RYTHME (une phrase à la fois, pauses, chute), jamais le décor doré, les marques (Ferrari) ni les personnages. Notre version : fond papier, fin en italique, histoire vraie (13 jours). Script à faire sur « go script » ; contenu court sur Facebook/TikTok, pas de pub dans le contenu, la pub va en bio et en commentaire épinglé.
- **ElevenLabs branché (3/12)** : connecteur ajouté par Anas, compte GRATUIT (10 000 caractères/mois ; une vidéo d'1 min ≈ 1 900 crédits avec 2 prises, donc ~5 vidéos/mois ; le gratuit n'autorise pas l'usage commercial d'après leurs conditions : offre Starter avant de publier pour Astelsia). Hôte `elevenlabsusercontent.com` autorisé dans l'environnement Astelsia (téléchargement des voix). Chaque voix arrive avec l'heure exacte de chaque mot (sous-titres calés). Voix FR testées : Léo, Guillaume (hommes), Jane, Victoire (femmes).
- **Moteur vidéo maison (3/12, « ajoute ces skills, décompile les autres, crée une version qui nous aiderait »)** : `astelsia-radar/tools/video/` (`faire.py <dossier>` : histoire.json + voix.mp3 + mots.json → video.mp4 + planche + contrôle), mode d'emploi dans le skill `video-histoire`. Principe de HyperFrames (skill copié en référence, Apache 2.0 ; son programme est bloqué par la sécurité, note d'usage refusée), idées de claude-animated-shorts (son par code, image avant le mot, contrôle). anything2explainer écarté (non commercial). Démo « Treize jours » (7 s) envoyée le 3/12 ; Anas : « pas mal de choses à peaufiner, dont le sujet, c'est un test et c'est prometteur ». Proposé : visage + marche du personnage, caméra, musique plus chaude, accroche ; sujets vrais : fondue d'Au Buron, 188 mails / 3 oui, histoire d'un commerçant (avec accord). Il envoie ses retouches. Correction d'Anas (3/12) : « on s'en fiche de nos histoires, il faut trouver quelque chose qui plaît » → sujets proposés en 2 familles : secrets de commerçants (signe € absent des cartes, prix en 9, popcorn moyen = effet leurre ; ma reco) et légendes du business (guide Michelin, Blockbuster/Netflix, IKEA en kit) ; test : une vidéo par famille, comparer la rétention à 48 h. En attente : l'histoire d'Anas, la voix (1-4), le style (A/B).
- **Vidéos histoire animée (3/12)** : recette tirée de humind_ et DLF visuals dans le skill `video-histoire` (dépôt astelsia-radar) ; questions posées à Anas : format 9:16 ou 16:9, voix Gemini ou la sienne, identité « genre » (noir + or) ou « Astelsia la nuit » (prune + or). Il envoie l'histoire ensuite.
- **Être un associé** : penser par soi-même, proposer des idées qu'il n'a pas eues, ne pas seulement exécuter.
- Suivi de la prospection : tableau « Sheets » https://claude.ai/artifact/BDdVAyJtGw8RtazCmjywsy, restructuré le 22/11 en 4 onglets, une question par onglet, colonnes minimales :
  - « Réponses » : ceux qui ont dit oui et les clients (Commerce · Ville · Où on en est · Prochaine action · Quand). À regarder chaque matin.
  - « À envoyer » : la file d'attente (Commerce · Ville · Métier · Mail · Détail perso / note). Une ligne envoyée quitte cet onglet.
  - « Envoyés » : rangés **par jour**, le plus récent en haut : une ligne titre en gras « ▸ Lundi 23/11 — 20 mails » puis les lignes du jour, groupées (repliables). Colonnes : Commerce · Ville · Métier · Mail · Statut (Envoyé, Relancé, A répondu oui, Non merci, Adresse inexistante).
  - « Facebook à vérifier » : commerces sans site ; le gérant cherche le mail sur Facebook et le note dans « Mail trouvé » ; je le passe ensuite dans « À envoyer ».
  - « Archive » : l'ancien onglet Prospects (ne plus l'utiliser).
- Objectif : environ 100 nouveaux commerces par jour dans « À envoyer » (Radar). Envoi par le **robot d'envoi** (dépôt astelsia-radar, voir son CLAUDE.md), pas par moi, pour économiser l'abonnement ; montée progressive 30 → 50 → 100 par jour.

## Chaîne de prospection (décidée le 23/11)
Radar (trouve les commerces + mails) → Plume (trouve les bons détails vrais) → **Claude rédige chaque mail** avec ce qu'ils ont trouvé et montre des exemples → Robot d'envoi (après « go ») → Facteur (lit les réponses). « Lance le Radar sur X » = toute la chaîne. Chaîne idéale à terme : Radar → Plume → **Atelier** (maquettes automatiques, à construire) → Robot → Facteur. **Toujours tenir le tableau à jour, en économisant les crédits** : une seule mise à jour groupée (journal du robot + `reponses.csv` du Facteur) à chaque fois qu'on se parle, pas ligne par ligne. Le **Radar pro** = uniquement la recherche d'alternance du gérant, à part, seulement s'il le demande.

## Nos objectifs (22/11)

- Le gérant : un revenu stable qui rapporte bien pour peu de travail, ne plus dépendre d'un patron, se prouver que l'audace paie, et s'amuser (outils, IA).
- Premier cap symbolique : **gagner 800 € par mois avec Astelsia** (son ancien salaire pour 35 h par semaine), puis le dépasser.
- Mes objectifs d'associé : 3 clients signés avant Noël ; livrer le premier client de façon irréprochable (avis Google, référence ; Darkoum abandonné le 30/11 : plus de réponse) ; un revenu mensuel récurrent grâce à Sérénité (29,70 €/mois) ; une machine (Radar, maquettes, mails) qui tourne presque seule. Chiffres suivis : taux de réponse (viser 1 « oui » sur 20), clients par mois, abonnés Sérénité.

## Règles de travail

- **Commandes perso d'Anas (1/12)** : dans `astelsia-radar/.claude/commands/` : `/tours [N] [sujet]` (tours jusqu'à épuisement des idées, max 10), `/maquette`, `/bilan`, `/veille`, `/seo`, `/reponse`, `/publier` (= « mets en ligne »). Pour en ajouter une : un fichier `<mot>.md` dans ce dossier (description, argument-hint, consignes avec $ARGUMENTS).

- **Skills d'abord (1/12, décision du gérant : « concentrer tous nos efforts avec les skills trouvés et installés »)** : avant chaque tâche, choisir et charger le skill adapté, et le dire au gérant. Site : unslop + impeccable + frontend-design (design), animations-reactbits (effets), controle-site + webapp-testing (contrôle), seo / seo-geo / seo-local / seo-schema (Google). Vente : reponse-oui, objections, mk-copywriting, mk-cold-email, mk-offers, mk-cro, mk-marketing-psychology, mk-sales-enablement. Réseaux : mk-social. Veille : last30days. Clients : livraison-client, fiche-google. Méthode : mode-tours. Nos règles et les goûts du gérant priment toujours sur un skill.

- **Mode tours (1/12, demande du gérant)** : après CHAQUE demande de création ou d'amélioration, enchaîner seul 5 tours « améliore encore » (ou N si demandé, max 10 ; « un seul tour » = 1), un commit par tour, arrêt après 2 tours sans vraie amélioration, puis un récapitulatif court. Skill `mode-tours` (dépôt astelsia-radar).

- Demander avant un gros changement ; pour un choix de design, proposer 2 ou 3 options avec une recommandation.
- Montrer des captures téléphone et PC avant de publier.
- Ne publier sur `main` (le site en ligne) qu'après « mets en ligne ». Travailler sur la branche `claude/new-session-ulwk8w`.
- « Ne fais rien » veut dire ne rien toucher.
- **Refonte du site Astelsia (25/11)** : le gérant discute avec Gemini et moi pour accumuler les idées. **Je ne modifie RIEN sur le site tant qu'il n'a pas écrit « go »** ; maquettes seulement (dossier `maquettes/ambiances/`). Bug iPhone noté (titre « Un site qui donne envie » invisible jusqu'au toucher) : vient du texte en dégradé (`background-clip: text`, `.hero__title.is-lit .hw`) sous un `filter: drop-shadow` sur le parent, que Safari iOS ne redessine pas ; à corriger au « go ». Nouvelle direction : un site-« espace » d'ambiance (heure dorée, nuages de nuit, prairie, eau étoilée), animations liées au décor, pas juste une image de fond. Idées reçues : fiche de style « Rainbow » (26/11, d'un portefeuille crypto : ciel pastel, typo ronde très grasse, boutons pilule orange et rose, objets 3D brillants qui flottent, aucune ombre dure) : à prendre comme inspiration seulement, jamais copier.
- Jamais de faux avis, faux clients, faux chiffres ou faux prix barrés.
- Ne jamais reproduire une œuvre protégée ou copier un site existant : s'inspirer seulement.
- Ne jamais demander de mot de passe ou de clé dans le chat.
- Ne pas toucher aux DNS mail d'Ionos (MX, SPF, DKIM, DMARC) sans accord explicite.
- Respecter `prefers-reduced-motion`.
- Goûts du gérant : couleurs vives, sites courts et aérés ; il n'aime pas les sites chargés, le look « années 2000 », les majuscules partout, le blanc vide, le mot « Morbihan », le style « trop IA ». Il adore les petits secrets cachés à toucher (easter eggs).

## Prospection par mail

- **Brevo est interdit pour la prospection** (compte bloqué le 20/11 : Brevo refuse les envois à des personnes qui n'ont rien demandé).
- On envoie depuis Gmail (outil Gmail connecté), expéditeur contact@astelsia.fr, **un mail à la fois, 1 à 2 minutes d'écart**.
- **Aucun lien dans le mail** : l'outil Gmail transforme tous les liens en « google.com/url… », ce qui affiche une page d'avertissement. À la place, la maquette est **une image dans le mail**.
- **Depuis le 23/11 : parler à la première personne (« je »)**, plus proche de la personne (décision du gérant). Signature « À bientôt, Astelsia » (pas de prénom tant que le gérant ne le demande pas), pas de numéro de téléphone.
- Une seule question fermée à la fin (« Répondez oui »), plus une ligne « Pas intéressé ? Répondez non merci ».
- **RIEN ne part sans le mot « envoie » (ou « go ») écrit par le gérant** : « c'est bon », « ok », « j'aime bien » ne suffisent PAS (erreur du 25/11 : réponse Tonnerre envoyée sans son accord). En cas de doute, demander.
- **Règle simplifiée (27/11, décision du gérant)** : le « go » ne sert qu'UNE fois par NOUVEAU texte de mail. Une version validée part ensuite toute seule selon le calendrier du Pilote (nouveaux, relances, au revoir) : ne plus redemander. Les réponses individuelles à un commerce (après un « oui », une question) restent soumises à « envoie ».
- Toujours montrer le mail au gérant avant le premier envoi d'une nouvelle version. Une fois validée, une version peut être réutilisée.
- Ne jamais critiquer le site actuel d'un commerce.
- Adresses : uniquement celles affichées par le commerce lui-même (Facebook, site). Jamais d'adresse devinée. Attention : Gmail n'accepte pas les tirets dans une adresse @gmail.com.
- Un « non merci » = statut « Pas intéressé », on ne relance jamais.

### ⭐ Mail de Noël « excellent » (validé le 26/11 au soir, à NE JAMAIS perdre ; le gérant : « franchement, c'était excellent »)
Code : `saison.py` (dépôt astelsia-radar), qui adapte le métier et la date (jusqu'au 20/12 « avant les fêtes », 21-31/12 « pour la nouvelle année », janvier « nouvelle année, nouvel air »). Toujours COURT, ton « coup de frais / on se fait plaisir », maquette en image, une seule question.
> Objet : Un nouvel air pour [Nom] avant les fêtes
> Bonjour,
> Je suis tombé sur [Nom] en cherchant [un coiffeur] à [Ville], et [un vrai détail].
> Avant les fêtes, tout le monde s'offre un coup de frais : [une coupe pour les réveillons, une carte cadeau à offrir]. Je me suis dit que [Nom] y avait droit aussi, alors je vous ai préparé une maquette de votre futur site :
> [maquette]
> Il peut être en ligne avant Noël. Je vous l'envoie en grand ?
> À bientôt, Anas, Astelsia, astelsia.fr
> P.S. Pas intéressé ? Un petit « non merci » et je ne vous embêterai plus.

**Séquence : 2 MAILS depuis le 2/12 (décision du gérant : « un 3e, on peut tenter avec une autre personne, c'est Noël bientôt ») : 1er mail → J+4 relance, plus d'au revoir.** Ancienne séquence (27/11) : 3 mails, 7 jours sur 7 (week-end compris) : 1er mail ci-dessus → J+4 relance → J+9 au revoir. Au-delà, ils ne sont pas intéressés : on laisse la place aux nouveaux.
> Relance : Bonjour, Je reviens vers vous pour la maquette de [Nom]. Pendant les fêtes, beaucoup cherchent [un coiffeur ou une carte cadeau] sur Google à la dernière minute : un site, c'est ce qui les amène chez vous. Je vous l'envoie en grand ? Anas, Astelsia (+ P.S. non merci)
> Au revoir : Bonjour, C'est mon dernier message, je ne veux pas vous déranger plus. Si un jour vous voulez un site pour [Nom], la maquette est prête : répondez simplement « oui », même dans quelques mois. Je vous souhaite de belles fêtes, Anas, Astelsia

### Mails validés (v2, avec le prix, choisie le 21/11)
La v1 (« C'est gratuit et sans engagement ») pouvait faire croire que le site était gratuit : abandonnée. **Toujours dire clairement : maquette offerte, site payant, avec le prix de départ.**

Version « sans site » : objet « On a imaginé le site de [Nom] »
> Bonjour,
> Nous sommes Astelsia, une petite équipe qui crée des sites pour les commerces. On s'est amusés à imaginer celui de [Nom], le voici :
> [image]
> **Cette maquette est offerte, sans engagement.** Si elle vous plaît, on construit le vrai site avec vos photos et votre carte : c'est un service payant, **à partir de 249,90 €**, prix fixe et sans frais cachés. Sinon, on en reste là, sans rien à payer.
> Ça vous intéresse ? Répondez « oui » et on vous envoie les détails.
> L'équipe Astelsia
> Pas intéressé ? Répondez « non merci ».

Version « a déjà un site » : objet « On a imaginé un nouveau site pour [Nom] » ; première phrase après la présentation : « On est passés sur le site de [Nom], et on s'est amusés à imaginer à quoi pourrait ressembler une nouvelle version : » ; le reste est identique.

**v3 (à partir du 23/11)** = v2 + une phrase sous la maquette : « Ce n'est qu'un premier jet : couleurs, ambiance, photos, tout se change selon vos envies. » (mot d'ordre du gérant : la personnalisation).

**v4 (validée le 22/11, pour les lots du Radar)** : ton humain, comme une vraie personne, jamais une pub. Mot d'ordre de la marque : **personnalisation et liberté**. Chaque mail commence par un **vrai détail** sur le commerce (trouvé par le Radar ou en cherchant), jamais générique, sans exploser l'abonnement. Modèle :
> Objet : [Nom], une petite idée
> Bonjour,
> On est tombés sur [Nom] en cherchant [type] du côté de [quartier]. [Vrai détail personnel], on s'est dit que vous méritiez un site qui [bénéfice concret]. Alors on s'est amusés à en dessiner un, juste pour voir :
> [maquette]
> C'est un premier jet, fait sans vous connaître. Les couleurs, les photos, l'ambiance : on peut tout changer pour que ça vous ressemble vraiment.
> Si ça vous plaît, on le construit pour de vrai (à partir de 249,90 €, prix fixe). Sinon, aucun souci : gardez la maquette, c'est cadeau.
> Ça vous dit qu'on en parle ?
> L'équipe Astelsia
> P.S. Pas intéressé ? Un petit « non merci » et on ne vous embête plus.

Attention : 249,90 € est le prix de lancement des 3 premiers clients, puis 349,90 € : **changer la phrase après le 3e client signé**. Versions : v1 (envois du 20/11) puis v2 (à partir du 21/11) ; noter la version dans le tableau.

### Tests (comme TikTok)
- Une seule chose change à la fois : objet, première phrase, image, heure d'envoi.
- Au moins 10 envois par version avant de conclure. Le seul chiffre qui compte : le taux de réponse.
- Noter la version dans la colonne « Version du mail » du tableau.
- Prochain test prévu : objet « On a imaginé le site de X » contre « X, en version site » ; puis envoi vers 10 h contre vers 15 h.

## Maquettes pour les mails

- Générateur : `tools/maquette-resto/` (`site.html` + `palettes.json` + `render3.js` + `compose.py`). Une seule mise en page pour tous ; on change le nom, l'adresse, la photo et la palette.
- 5 palettes : Or, Terracotta, Vert, Rouge, Bleu.
- **La maquette représente la formule Business** (649,90 €, la formule recommandée), jamais Signature : boutons « Voir la carte » et « Nous contacter » ; ne PAS écrire « Réserver une table » ni « Réservation en ligne » (réservation avec jour et heure = Signature, 1 349,90 €). Pour montrer un avantage Business : les vrais chiffres Google du commerce (note et nombre d'avis, venant de Google Maps), les horaires « ouvert maintenant ». Quand un gérant répond « oui » : présenter les trois formules en partant de Business (Signature = réservation en ligne ; Solo = démarrer petit). Pas de prix dans le premier mail.
- Image du mail : version PC et version téléphone côte à côte, **fond beige** (pas de blanc vide), pas de faux iPhone.
- **Leçon Au Buron (20/11)** : on a mis une fondue pour un restaurant auvergnat qui sert de l'aligot ; il a refusé. Règle : **photo du bon plat, sinon photo d'ambiance** (salle, table, terrasse). Pour une cuisine précise, utiliser leurs propres photos (captures Facebook envoyées par le gérant).
- **Styles « rêve » (validés le 23/11)** : grands paysages, titre centré en serif, menu en pilule de verre, beaucoup d'air (inspiration Pinterest, jamais copié). **Le plus important pour le gérant : les couleurs.** Toujours étalonner la photo (calques `mix-blend-mode: color` + `soft-light` + un peu de contraste) : « Crépuscule lavande » (violet, rose, pêche, texte prune) et « Heure dorée » (miel, pêche, marron, texte blanc, cadre « fenêtre ») sont validés. Le paysage = la ville ou le métier du commerce. Mélanger ces styles avec le style habituel.
- **Maquettes intemporelles (28/11, règle du gérant)** : jamais de « Noël », « fêtes », « réveillons » écrits SUR le site d'une maquette (le site doit durer toute l'année) ; l'angle saisonnier va seulement dans le mail ou le message. Une maquette reprend l'ambiance de la page du commerce (couleurs, style), pas sa photo.
- Photos libres : Pexels (usage commercial autorisé) ; les télécharger depuis images.pexels.com.

## Astuces de fin de message

Le gérant veut, à la fin de chaque message, une courte astuce comme sur un écran de chargement de jeu vidéo :
- sur tout ce qui peut aider son activité (vente, outils, admin, réseaux, IA, organisation), de préférence astucieuse et peu connue ;
- **jamais deux fois la même**, pas forcément liée au message ;
- déjà données : lire Gmail pour résumer les réponses ; registre des entreprises pour trouver les commerces tout juste créés ; programmer l'envoi le mardi ou jeudi 9-10 h ; éviter « gratuit » dans l'objet ; une seule question fermée ; devis PDF le jour même ; posts Google Business Profile ; kit de marque ; compte Google au nom d'Astelsia ; captures d'outils avant de cliquer ; regarder « sous le capot » ; fiche de préparation d'appel ; garder les refus ; créneau 14 h 30-17 h des restaurateurs ; icône du tableau sur l'écran d'accueil ; modèles de réponse Gmail ; se taire après l'annonce du prix ; rappeler entre 15 h et 17 h en citant la maquette ; photo de plat près d'une fenêtre à 45° ; demander l'accord pour montrer le site du premier client ; relire un mail à voix haute ; donner une date précise de mise en ligne ; numéroter les devis sans trou ; signer un PDF sur iPhone (Fichiers, Annoter) ; compte bancaire séparé ; réserver les variantes du nom de domaine ; QR code qui compte les scans ; QR code du lien d'avis Google sur la facture de solde ; catalogue WhatsApp Business avec les 3 formules ; message d'absence WhatsApp Business qui renvoie vers la maquette ; épingler la conversation d'un commerçant qui a dit « envoyez » ; libellé « Prospect chaud » dans WhatsApp Business ; photo de profil souriante sur le compte qui écrit aux commerçants ; proposer deux créneaux précis plutôt que « quand vous voulez » ; répondre à un commerçant à la même heure que celle où il a écrit ; boîte de réception unifiée de Meta Business Suite (Messenger + Instagram au même endroit) ; Projet Claude avec tarifs et style en instructions (chaque conversation les connaît) ; épingler dans Telegram le message du bot qui liste ses commandes ; tester ses sites en mode sombre (Centre de contrôle, appui long sur la luminosité) ; test « remplace le nom » pour savoir si un site fait générique ; réponses rapides WhatsApp Business (taper / pour insérer le texte prix + garantie) ; lien de paiement Stripe/SumUp créé en 1 minute pour l'acompte ; mode test de Stripe (cartes 4242…) pour essayer un paiement sans argent réel ; GitHub mobile : notifications des Actions qui échouent ; Cloudflare : activer la double authentification sur le compte qui héberge le bot ; compteur « Requests today » de Cloudflare pour repérer un usage anormal du bot ; tester un lien de devis en navigation privée avant de l'envoyer ; garder une seule façon d'expliquer chaque prix sur un site ; Google Lens sur la vitrine d'un commerce pour ouvrir sa fiche Google (horaires, avis, photos) avant un rendez-vous ; appui long sur le sujet d'une photo iPhone pour le détourer et le coller ailleurs ; Google Alerts sur le nom d'un client pour savoir quand on parle de son commerce ; dossiers de discussions Telegram pour séparer les robots, les clients et le perso ; alerte de budget Google Cloud (prévenu par mail avant qu'une clé payante ne coûte trop) ; noter dans un fichier chaque outil essayé qui n'a pas marché (et pourquoi), pour ne pas le retester dans 3 mois ; nommer chaque clé API d'après l'endroit où elle sert, pour savoir laquelle supprimer en cas de fuite ; dossier de favoris Safari « Outils Astelsia » (consoles des clés, réglages GitHub) ; Safari « aA » → « Demander le site pour ordinateur » pour voir les menus cachés des consoles sur téléphone ; après avoir créé une clé API, toujours vérifier qu'un plan (même gratuit) est activé sur le compte, sinon la clé est refusée ; sur une console, la facturation et les plans se cachent dans le menu du nom ou de l'espace de travail ; crédits prépayés sans recharge automatique = plafond de dépense infranchissable ; avant d'activer un service payant, chercher « limite de dépenses / spending limit » sur sa page de facturation ; mode Concentration iPhone qui ne laisse passer que Telegram pendant qu'un robot travaille ; quand un robot s'arrête, lire la PREMIÈRE erreur du journal, pas la dernière ; les réveils programmés de GitHub peuvent avoir 10-60 min de retard le matin : cron-job.org pour l'heure pile ; avant de vendre une fonction, vérifier qu'elle n'existe pas déjà GRATUITEMENT dans l'outil du client (ex. catalogue de WhatsApp Business) ; lien wa.me avec message pré-écrit pour faire venir le commerçant sur WhatsApp avec son accord ; après une réunion, demander « qu'est-ce qu'on change dès demain ? » plutôt que « quelle est la meilleure idée ? » ; faire acheter le nom de domaine au nom du client (argument de confiance : il le garde toujours) ; calculer son « coût d'un oui » (mails par intéressé, intéressés par client) pour savoir combien envoyer pour 800 €/mois ; envoyer au compte-gouttes avec des écarts irréguliers pour rester en boîte principale ; noter avec la date les « j'ai déjà quelqu'un / je le fais moi-même » (beaucoup de sites abandonnés à 3-6 mois) ; page « Usage » d'AI Studio pour voir le quota Gemini consommé du jour ; reprendre un mot exact du commerçant dans la réponse (« vous dites que… ») pour qu'il se sente écouté ; demander à une IA « sur quoi tu te bases, et comment je peux le vérifier ? » devant tout chiffre ou prédiction ; noter les phrases exactes des commerçants qui répondent : au bout de 30, on voit les 4-5 vraies objections ; « Partager » → « Copier » dans Telegram pour envoyer le texte d'un message au panel sans le retaper ; activer correction automatique + vérification orthographique du clavier iPhone avant un premier message ; note « Messages prêts » dans Notes avec les textes déjà corrigés, à compléter et coller ; seule voie autorisée pour Messenger en volume : l'API officielle de Meta, depuis la page, aux personnes qui ont écrit en premier ; chronométrer une fois sa routine étape par étape pour savoir quoi automatiser ; clic droit → « Inspecter » sur un site qui plaît pour voir couleurs, police et tailles (s'inspirer sans copier) ; une vidéo courte se répète à voix haute avec un chrono avant tournage (≤ 60 s) ; garder une « jauge » visible dans une vidéo courte (compteur, année, étapes 1-2-3) pour qu'on la regarde jusqu'au bout ; ElevenLabs : la ponctuation dirige la voix (point = pause, « … » = hésitation) et les nombres s'écrivent en lettres pour qu'elle les lise bien ; avant d'installer un skill trouvé sur GitHub, lire sa LICENCE : « Noncommercial » ou « PolyForm » = interdit pour Astelsia, MIT ou Apache = autorisé en gardant le crédit ; sur TikTok et Reels, garder textes et visages entre 288 et 1248 px de haut (sur 1920) et loin du bord droit : le reste est caché par les boutons de l'appli ; regarder la courbe de rétention de chaque vidéo (TikTok/Facebook) : la seconde où les gens partent = l'image à changer ; les suggestions de la recherche TikTok (taper un début de sujet) = les phrases que les gens tapent vraiment, idées de sujets gratuites.

## Prospection avec Apify (test du 21/11)

- Outil : Apify, acteur « Google Maps Scraper » (compass/crawler-google-places), avec l'add-on « Company contacts enrichment (from website) » ; coût d'environ 0,28 $ pour 50 fiches. Il ne trouve les mails que sur le site du commerce : pas de site = pas de mail.
- Le gérant lance le run sur son PC et exporte le fichier JSON ou CSV, puis me le donne ; je trie : chaînes et fast-food écartés, adresses d'annuaire ou bidon écartées, doublons, commerces fermés, « sans site » en priorité.
- Une zone par run : changer la Location (« 31000 Toulouse », « 31400 Toulouse »…), sinon tous les résultats sont dans le même quartier.
- Les restaurants sans mail ni site : le gérant ouvre leur page Facebook (bloc « En un coup d'œil ») et m'envoie une capture.
- Facebook : ne jamais collecter automatiquement (risque de blocage du compte).

## Juridique (état au 21/11)

- SIRET 132 960 097 00013, APE 62.01Z, EI, TVA non applicable art. 293 B du CGI.
- Pages créées sur la branche de travail : `cgv.html` (conditions générales de vente) et `mentions-legales.html` mise à jour ; pied de page avec SIRET et liens. **Pas encore en ligne** (attendre « mets en ligne » ET l'adresse du gérant, encore à compléter dans les mentions légales et dans le devis/facture).
- Hébergeur indiqué : GitHub Pages. Aucun cookie ni outil de mesure sur le site.
- Les CGV reprennent les règles du devis (acompte 50 %, solde à la mise en ligne, pénalités 3 fois le taux légal + 40 €). Je ne suis pas juriste : les faire relire avant une vente importante. Point d'attention : un contrat signé en personne chez le commerçant peut ouvrir un droit de rétractation de 14 jours à un petit commerçant (clause prévue dans les CGV).

## Skill de création de sites (MotionSites, branché le 21/11)

- Version adaptée dans `.claude/skills/motionsites-web-builder/` (source : github.com/Motionsites-AI/claude-skill, commit `faa30d5`, parties MIT). Pour construire ou refaire un site : lire son `SKILL.md`, puis suivre la boucle « spécification précise, construction, captures, correction » (`scripts/shoot.py` fait les captures PC et téléphone).
- **Ne jamais afficher les blocs publicitaires « MotionSites Unlimited »** (retirés du skill ; le gérant n'en veut pas). Jamais de pub, lien ou crédit MotionSites dans les sites ni dans mes messages.
- Les exemples et la bibliothèque média de MotionSites ne sont pas dans le dépôt (licence : usage autorisé avec le skill, redistribution interdite, et le dépôt est public). Pour les consulter : cloner en lecture seule le dépôt ci-dessus, hors du projet. Ne pas utiliser leurs vidéos par défaut (vidéos génériques hébergées chez un tiers) : photos réelles du commerce ou Pexels.
- Les règles du gérant priment sur celles du skill : originalité (ne jamais copier la mise en page d'un autre site), photo juste ou d'ambiance, `prefers-reduced-motion`, captures téléphone et PC montrées avant toute mise en ligne.
- Mise à jour du skill : relire le dépôt source avant d'en reprendre une nouvelle version (ne jamais l'activer en mise à jour automatique : ses consignes pourraient changer).


## Skill « unslop » (demandé le 23/11 : à appliquer CHAQUE FOIS qu'on fait ou touche un site)

- Copie dans `.claude/skills/unslop/` (source : github.com/heydamir/unslop, commit `620163e`, licence CC BY 4.0 : garder le crédit à Damir Sokolovsky). Lire son `SKILL.md` avant tout travail sur un site, une page, une maquette ou un modèle de l'Atelier.
- Méthode : audit des signes « fait par l'IA » (`references/signs.md`), puis 5 lignes de direction (produit, caractère, monde, moments, signature) à montrer au gérant avant de modifier, puis les 9 passes dans l'ordre (espacements, couleurs, icônes, textes, typo, mise en page, détails, visuels, mouvement), puis la liste de vérification.
- **Les goûts du gérant priment** quand ils diffèrent du skill : il aime les **couleurs vives** et les styles « rêve » validés (titres serif avec une fin en italique, étalonnage des couleurs). On garde donc ces choix, mais on applique le reste du skill : chrome sobre autour, une seule « pièce forte » colorée, espacements sur une grille de 4 px, pas de dégradé violet-bleu ni de lueurs, pas d'emoji en guise d'icônes, pas de MAJUSCULES espacées, textes précis et sans mots creux, pas d'animation en boucle.
- Mise à jour : relire le dépôt source avant de reprendre une nouvelle version (pas de mise à jour automatique).

## Formule Solo vendue (21/11) : décisions

- Premier « oui » transformé : un restaurant de Toulouse a choisi **Solo** pour démarrer (détails dans le tableau de suivi, pas dans ce dépôt public).
- Décisions du gérant : **flyer offert** (A5, QR code vers le site, fichier prêt à imprimer, impression à la charge du client) ; **hébergement offert** (GitHub Pages), seul le nom de domaine reste à la charge du client (environ 12 € par an) ; pas de Sérénité imposée avec Solo.
- **Une maquette Solo = une seule page courte** (environ un écran et demi sur téléphone) : premier écran, bloc « ouvert maintenant » avec adresse et téléphone, liens vers les plateformes de livraison, horaires. Pas de sections en plus, sinon ça ressemble à plusieurs pages.
- Pas de photo d'alcool pour un snack qui peut être halal ; tant qu'on ne connaît pas la cuisine, une photo d'ambiance sans plat.
- Nom de domaine déjà pris : variante avec la ville (nom-ville.fr).

## Devis et factures

- Numéros sans trou : D-2026-001, 002… ; factures F-2026-001…
- Écrire clairement : l'IBAN (le BIC n'est pas utile en France) ; « 2 séries de retouches avant la mise en ligne, puis 30 jours de petites corrections offertes (faute, horaire, prix) » ; « photos d'illustration de qualité professionnelle (libres de droits) », jamais « photos professionnelles » seul ; ce qui reste à la charge du client (impression, nom de domaine) ; solde « à la mise en ligne, à réception de la facture ». Une seule page.
- **Jamais dans ce dépôt (public)** : l'adresse du gérant, son IBAN, les devis et les coordonnées des clients.

## Référencement (29/11)
- Site en ligne visé « partout en France » (titre, description, JSON-LD areaServed France). Search Console active (compte Google Astelsia), indexation de l'accueil demandée le 29/11. Seule l'accueil est dans `sitemap.xml` : CGV, mentions et démos sont en noindex exprès.
- Prochaines étapes : fiche Google Business Profile « Astelsia » ; mention « Site réalisé par Astelsia » en pied de page des sites clients.

## Simulateur « Votre maquette » (30/11, issu du Conseil ; MIS EN LIGNE le 30/11 sur « mets en ligne », commit main 4c2b141)
- En ligne : nouvel accueil national (`index.html`, ex-`/nouveau/`), simulateur + 13 pages métier, aperçu, affiche, sitemap (15 pages). L'ancien accueil est archivé en `ancien-accueil.html` (noindex). Attention : la branche de travail n'a PAS été fusionnée avec main (conflits sur index.html et mentions-légales.html) : pour une prochaine mise en ligne, repartir de main et y copier les fichiers voulus, comme le 30/11.
- `astelsia.fr/maquette/` + 13 pages par métier (`/maquette/coiffeur/`… avec un guide « ce que le site doit montrer », pour Google) + `/maquette/apercu/` (site complet en plein écran ; `&vitrine=1` = version pour les clients du commerçant) + `/maquette/affiche/` (affiche A4 « Bientôt en ligne » avec QR code). Pages générées par `tools/maquette-pages.py` (le relancer après modification) ; moteur `assets/maquette/site.js`, interface `simulateur.js`.
- Le commerçant tape nom/métier/ville (ou le retrouve dans l'annuaire public recherche-entreprises.api.gouv.fr : seule requête sortante, rien d'enregistré), choisit une ambiance, met SA photo (reste dans son appareil), coche ce qui compte pour lui et comment on lui répond ; « Je veux ce site » = WhatsApp vers le numéro public avec tout ça + le lien de sa maquette. Aucun cookie ni mesure : on compte les messages WhatsApp.
- Personnalisation (30/11, demande du gérant : « énormément de trucs personnalisables », en 5 étapes repliables) : couleur libre, police (élégante/moderne/classique), mise en page (plein écran/côte à côte/encadrée), coins, fond clair/sombre, photo + logo (restent dans l'appareil), accroche, 3 prestations, bandeau d'annonce, téléphone, rubriques affichées, réseaux, plateformes (Uber Eats, Deliveroo, Planity, Treatwell). Tout tient dans l'adresse du lien (sauf photo et logo).
- **15 styles (30/11, demande du gérant : « au moins 10 styles qui collent à notre direction artistique, innove »)** : Heure dorée, Château, Sous l'eau, Aurore, Nuage, Rose poudré, Prairie, Lavande, Nuit étoilée, Affiche, Soie, Bonbon, Mosaïque, Éclat, Photo du métier. Fonds = images de la banque d'inspirations d'Anas (`assets/maquette/art/`), jamais la photo d'un autre commerce ; 7 têtes de site (plein écran, côte à côte, arche, carte, encadrée, affiche, mosaïque, + bonbon) ; polices libres ajoutées : Instrument Serif, Fredoka, Bricolage (OFL, licences dans `assets/fonts/`). Réglages en plus : prix, histoire, vraie note Google, galerie (4 photos locales), ordre des rubriques, taille du titre, animations, bouton WhatsApp flottant.
- **Site national (30/11, demande du gérant : « un site d'envergure nationale, crédible, généraliste »)** : nouvelle page d'accueil sur la branche à `/nouveau/` (noindex) : promesse « Le site de votre commerce, avant même de payer » + champ qui ouvre le simulateur, engagements vrais (maquette offerte, prix fixes, site et domaine à votre nom, SIRET), mur des 15 styles, 14 métiers, 4 étapes, tarifs et Sérénité repris du site actuel, questions, bande finale. Feuille `assets/national/national.css`. **Lot à mettre en ligne ensemble** (le gérant veut tout accumuler) : simulateur + pages métier + `/nouveau/` qui devient l'accueil (garder l'ancienne en archive) + sitemap.
- **Plus loin (30/11)** : édition directe (on touche un texte du site dans l'aperçu et on tape : titre, accroche, prestations, prix, histoire, bandeau ; `page(e, pleinEcran, editable)`), « Surprenez-moi » (style + couleur + police au hasard), « Annuler » (40 étapes), « Garder cette version » / « Mes versions » (6, dans le navigateur). Accueil national : la maquette se dessine en direct pendant qu'on tape le nom (`assets/national/national.js`, même moteur), 4 styles à essayer d'un clic.
- **Appareils de l'aperçu (30/11, demande du gérant : « un téléphone dernier cri, et un PC avec des détails »)** : `assets/maquette/appareils.css` (CSS pur, aucune marque) : téléphone (titane noir/naturel/blanc au choix, boutons, îlot avec caméra, barre d'état avec l'heure réelle, barre d'adresse avec SON domaine, barre d'accueil) et ordinateur portable (caméra, fenêtre de navigateur avec onglet à son nom, cadenas, adresse, charnière, socle) ; inclinaison douce à la souris. Le site s'adapte à l'îlot (`page(…, safe)`). Le conteneur cqw doit être le PARENT du téléphone. Utilisé dans le simulateur et sur l'accueil national. (La règle « pas de faux iPhone » reste valable pour les IMAGES DES MAILS.)
- **Épuré (30/11, demande du gérant : « fouillé à mort, je veux du clean, rangé comme Pinterest »)** : accueil = une phrase + champ, mur d'images des 15 styles (sans texte), 3 étapes d'une ligne, tarifs à 3 points, 4 questions ; simulateur = options « ce qui compte » et « comment on vous répond » dans une étape 6 repliée. Ajouts discrets : garantie vraie « acompte remboursé si pas convaincu après les retouches » (déjà dans chaque devis), bouton fixe sur téléphone, galerie qui garde le nom tapé, image de partage `assets/og-site.jpg`, secret : 3 touches sur le logo = style au hasard. MIS EN LIGNE le 30/11 (commit main 6c5fcee ; méthode : worktree depuis main, copie des fichiers de la branche, `nouveau/index.html` → `index.html` sans noindex).
- Refusé dans les idées du Conseil (trompeur) : fausses étapes de fabrication, chiffres inventés (« 140 clients perdus »), certificat « premier commerçant connecté », compteur de confrères, géolocalisation IP et commerces voisins publiés sans accord, clone du site d'un concurrent.

## Référencement pour l'IA de Google (1/12, demande du gérant : « le plus de questions possible, qui nous ramènent vers nous »)
- Page `/questions/` (34 questions, 7 thèmes, générée par `tools/questions-page.py` : modifier la liste QUESTIONS puis relancer) + 4 questions par métier sur les 13 pages métier (`faq_metier` dans `tools/maquette-pages.py`). Données FAQPage partout ; accueil = carte d'identité complète (`@graph` ProfessionalService/Organization : SIRET, offres et prix, Instagram, zone France).
- Règles : réponses VRAIES, la 1re phrase répond, jamais de promesse de 1re place, jamais de texte caché « pour l'IA », jamais de faux avis. À ajouter dans `sameAs` : l'adresse de la page Facebook Astelsia (demandée au gérant) et la fiche Google Business Profile quand elle existera.

- MIS EN LIGNE le 1/12 sur « mets en ligne » : page /questions/, questions par métier, carte d'identité, 5 tours de l'accueil, sitemap 16 pages.
- MIS EN LIGNE le 2/12 (commit main 5b4492b, « mets en ligne » du gérant) : animations React Bits sans bibliothèque (`assets/effets/effets.js` : TiltedCard tuiles, Magnet boutons, ClickSpark étincelles, SpotlightCard tarifs ; `blur-text.js` : titres qui sortent du flou à l'apparition), traits des étapes dessinés, questions qui glissent, parallaxe CSS de la bande finale, prix de lancement 3 premiers clients, « Tarifs · Questions » sur téléphone, bouton flottant « Je veux ce site » du simulateur, `llms.txt`, `tools/controle.js`. Méthode : `git diff --name-only <dernier commit publié>` → copie dans un worktree de main, `nouveau/index.html` → `index.html` sans noindex (PAS de dossier nouveau/ sur main), sitemap, `node tools/controle.js`.

- **« Rue commerçante » (1/12 au soir, remplace « Le ciel d'Astelsia » jugé « trop IA » par le gérant ; skill unslop, direction choisie par lui)** : sur la branche, PAS en ligne. Fond papier uni (#f7f4ee), une couleur d'accent (prune, fin des titres en italique = goût du gérant, gardée), boutons rayon 10 (plus de pilules), titres sans point ni slogan en deux phrases. Deux pièces fortes seulement : la maquette vivante en haut, la rue de commerces en bas (`assets/national/rue.js` : 7 boutiques, façades vives, enseignes peintes, stores rayés au bord festonné = la signature, reprise en petit sous chaque titre ; les rideaux de fer se lèvent et les vitrines s'allument à l'arrivée ; l'enseigne du centre prend le nom tapé en haut ; toucher une boutique baisse/lève son rideau). Retirés (signes IA d'unslop) : galaxie, aurore, halos, verre, ombres colorées, bordure lumineuse, inclinaison des tuiles, boutons aimantés, étincelles, projecteur, titres qui sortent du flou, nuages et soleil en mouvement. Mode sombre = la rue la nuit, vitrines allumées. `<meta name="darkreader-lock">`. Feuille `assets/national/rue.css`. Leçon : passer unslop AVANT de montrer une refonte, pas après. **MIS EN LIGNE le 1/12 au soir (« mets en ligne » du gérant), commit main 8f080ee** ; état publié de la branche = e44e192 (prochaine publication : `git diff --name-only e44e192 HEAD`).

## À faire plus tard (quand Astelsia aura grandi)

- Réserver les variantes du nom de domaine d'Astelsia (astelsia.com…).
- Compte bancaire dédié : obligatoire pour un micro-entrepreneur seulement après 2 années civiles de suite au-dessus de 10 000 € de chiffre d'affaires ; avant, une « poche » Revolut renommée Astelsia suffit pour séparer l'argent.

## Projet « Radar » (demandé le 22/11)

But : un outil à nous, gratuit, sur GitHub (dépôt **privé**), pour toute la France :
- une carte de tous les commerces qui pourraient avoir besoin d'un site ;
- recherche automatique des mails (sur le site du commerce, page contact, mentions légales) et des autres infos utiles ;
- **mémoire** : un commerce déjà sorti ne ressort jamais (liste de tous les commerces vus) ;
- à terme, le résultat arrive directement chez Claude, puis maquettes et mails.
Sources : OpenStreetMap (gratuit), éventuellement l'API Google officielle (clé créée par le gérant, jamais dans le chat). Le réseau de la session bloque OpenStreetMap : l'outil doit tourner sur GitHub Actions.
Aussi : prévenir le gérant sur son téléphone (tâche programmée avec notification) comme un associé : réponses reçues, envois faits, idées.
Les commerces sans mail : contact par Facebook / Instagram / téléphone, à organiser.
