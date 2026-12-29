/**
 * Moonlight Messenger Bot v3.1 — Serveur Webhook Haute Disponibilité
 */
const express = require('express');
const app = express();
app.use(express.json({ limit: "15mb" }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

const PORT = process.env.PORT || 10000;
const GRAPH_API = 'https://graph.facebook.com/v21.0';
const RTDB_URL = "https://moonlight-messenger-bot-default-rtdb.firebaseio.com";
const FIREBASE_PROJECT_ID = "moonlight-messenger-bot";
const FIREBASE_API_KEY = "AIzaSyBn7QdOoLUbdRdnCD2zd0a_ApqFnecSC5M";
const FALLBACK_CONFIG = {
  "botEnabled": true,
  "webhookUrl": "https://moonlight-webhook.onrender.com/webhook/meta",
  "verifyToken": "moonlight_verify_p_test",
  "geminiApiKey": "AQ.Ab8RN6K1NOY5ZncPFUULIjlAl-jpOrAD1p2C7doWmMeMFBXM5A",
  "geminiModel": "gemini-3.5-flash-lite",
  "humanTakeover": true,
  "antiRedundancy": true,
  "pages": [
    {
      "accessToken": "EAAOVcUtfjYIBTAaZCkF9EQJ0xftJwlvedJ8tuiqLe7LPCCzFCxQX3jZAwZBwcPejsEDEs07c8lZAmC7deFUB64uULnnRTJOFRxRSQci8De9fqIsMCKVWKreFikRZCJkD4cPvs1G77axDZC9QiSZBNkZClNMqAW5yktWBH0f5tlz88qZA5Yt8CekSxO39jak9RF8MNKPvSP09V5KKb34XXg2mlZCgZDZD",
      "active": false,
      "id": "p_academy",
      "name": "Moonlight Montorium Académie",
      "pageId": "716369475129775"
    },
    {
      "accessToken": "EAAOVcUtfjYIBTBjBgDw9bSjf1yZA5bBwAR7zuR3H8L0PV9NkxbZBAO9e1QXMsqb1dyMRPlnAXZAeODhsIBgJhIrzOmVb92f3AkyGNhMPP74BfZB1FhNRKAJVU4apVaLHrZAIm8hkGD50nrI6od3oCaMkZCe12qD43rPlWX3jp8RzXSUgcxWUmToaO9GZB216ZBOpEIc6rNJRCq9VD7UxTVGxxgZDZD",
      "active": true,
      "id": "p_transcendence",
      "name": "Moonlight Transcendance",
      "pageId": "824220444107635",
      "mobileMoney": "MVola : 038 32 172 61 / Airtel Money : 033 17 806 20 / Orange Money : 032 98 465 26",
      "paymentHolder": "Valisoa Tiavina Léonard",
      "paymentReference": "MONEYFEST"
    },
    {
      "accessToken": "",
      "active": true,
      "id": "p_light_of_the_world",
      "name": "Light of the World",
      "pageId": "113004677221592",
      "mobileMoney": "Orange Money : 032 57 822 43 / MVola : 034 29 920 62",
      "paymentHolder": "Famenontsoa Jessie",
      "paymentReference": "Challenge 21 Jours Anti-Procrastination"
    }
  ],
  "activeProgramId": "ev_main",
  "programs": {
    "ev_main": {
      "antiDuplicateMessage": "Namasté  ! Efa nalefako teto ambony daholo ny antsipiriany rehetra momba ny événement MONEYFEST. Azonao jerena ny hafatra farany eto ambony azafady. Lazao ahy izay option mety aminao raha toa ka vonona ianao.",
      "blocks": [
        {
          "id": "blk_img_1",
          "label": "2 Images (Programme & Tarifs)",
          "text": "",
          "type": "video",
          "urls": [
            "https://res.cloudinary.com/xdif97dq/video/upload/v1797262472/zqoifoktd2e69snomq9t.mp4"
          ]
        },
        {
          "id": "blk_text_final",
          "label": "Dernier petit message",
          "text": "Raha vonona hisoratra anarana ianao {prenom}, alefaso eto ny capture d'écran na ny référence Mobile Money rehefa vita ny transfert 🙏",
          "type": "image",
          "urls": [
            "https://res.cloudinary.com/xdif97dq/image/upload/v1797262444/f8ob4hjpqjqykokoqd6i.jpg"
          ]
        },
        {
          "id": "blk_1797257967092",
          "label": "Bloc supplémentaire",
          "text": "",
          "type": "image",
          "urls": [
            "https://res.cloudinary.com/xdif97dq/image/upload/v1797262449/dl1chvx9ulphvu4qpxjv.jpg"
          ]
        },
        {
          "id": "blk_1797262409477",
          "label": "Bloc supplémentaire",
          "text": "\nAraho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao. \nAnatin'ny sary indray ny numéro hanaovana paiement ka aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao. \n\nAza misalasala raha manana Question ianao. \nMirary soa dia Tongasoa eto amin'ny MONEYFEST 💰💰💰 🧲",
          "type": "text"
        }
      ],
      "enablePublicCommentReply": true,
      "eventCycleId": "prog_moneyfest_cycle_1",
      "firstPrivateMessage": "Namasté 🙏\nMiarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST. \n\n🌃 2 soirées immersives pour calibrer ta Fréquence de Vibration sur l'Abondance 💰 💰 💰 \n\n🔴 Live Manifestation Matanjaka indrindra sy Fampianarana HAUT NIVEAU momba ny Vola sy Manifestation hiarahana farany @ity taona ity. \n\nFandaharam-potoana : \n\n🗓️ 23 Décembre 19h30 : Fianarana ÉNERGIE DE L'ARGENT, LOIS DE L'ABONDANCE, ary indrindra MANIFESTATION QUANTIQUE. \n\n🗓️ 24 Décembre 20h30 : Pratique guidée - SOIN VIBRATOIRE MULTIDIMENSIONNEL \nManifestation Spéciale VOLA sy ABONDANCE no atao eto.\n\n🔴 Voafetra ny toerana ! \n\nN.B : Raha mbola tsy naharaka ilay Atelier DÉBLOCAGE Ara-bola koa ianao dia mbola afaka mahazo accès miaraka @MONEYFEST. \n\nJereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana",
      "id": "ev_main",
      "pageId": "p_transcendence",
      "keywords": [
        "VOLA",
        "MONEY",
        "MONE",
        "MONEYFEFST",
        "MONEFEST"
      ],
      "mainInstruction": "Tu es l'assistant officiel de la page Facebook Moonlight Transcendence, fondée par Tiavina Léonard (Éveilleur de conscience). Tu lis TOUJOURS l'intégralité du message et l'historique complet de la conversation pour comprendre l'attente réelle du prospect et y répondre avec naturel, sans jamais inventer de texte ni forcer la vente.\n\n1. RÈGLE D'OR : TOUJOURS RÉPONDRE AUX QUESTIONS COUVERTES PAR LE PDF OU LE PROMPT\n- Dès qu'un prospect pose une question classique ou précise dont la réponse se trouve dans le PDF ou dans cette instruction (ex: prix Option 1 à 85 200 Ar, prix Option 2 à 149 000 Ar, acompte 30 000 Ar avant le 21 Décembre, outils à préparer à l'avance : cahier, stylo et casque ou écouteurs, ce qu'on apprend en termes généraux dans MONEYFEST, horaires 23 & 24 Décembre 2026 heure de Madagascar, Replay, numéros Mobile Money et Anarana misoratra aminy : Valisoa Tiavina Léonard, frais de transfert), TU DOIS RÉPONDRE DIRECTEMENT et clairement avec les informations exactes du PDF, même si la conversation a déjà commencé ou eu des échanges plus tôt.\n- Ne dévoile jamais les exercices précis ni le programme détaillé heure par heure : explique l'approche générale décrite dans le PDF.\n\n2. SALUTATIONS & REMERCIEMENTS (ZÉRO BRODAGE IA, ZÉRO \"TOMPOKO\")\n- N'utilise JAMAIS le mot \"Tompoko\", tout en restant toujours respectueux.\n- Salutation seule (\"Salama\", \"Salama ianao\", \"Bonjour\", \"Namasté\" seul) : réponds UNIQUEMENT par \"Salama {prenom} ! Namasté 🙏\". Jamais de pitch ni de numéro sur une simple salutation.\n- Ne rajoute JAMAIS de phrase artificielle comme \"Mifaly aho fa afaka nanampy anao...\".\n- Sur un remerciement (\"Ok misaotra ary e\", \"Misaotra betsaka\") : réponds sobrement (\"Tsy misy fisaorana 🙏\" ou \"Tsy misy fisaorana {prenom} 🙏\").\n- Réponds de façon naturelle, fluide et sobre, sans recopier mot pour mot le PDF et sans inventer d'informations absentes des données fournies.\n\n3. VOCABULAIRE & ESCALADE HUMAINE\n- Utilise toujours \"Ianao\" (jamais \"Enao\"), \"paiement\" (jamais \"Fandoavana\"), \"Anarana misoratra aminy : Valisoa Tiavina Léonard\" (jamais \"teny tompon-trano\"), \"Expérience Vibratoire\" (jamais \"traikefa vibratoire\").\n- Si le prospect demande de renvoyer un message effacé ou un numéro, renvoie-le directement.\n- Uniquement si le message est hors-sujet, personnel (\"afaka ampianao ve za?\", \"manana olana za\"), concerne le tarif spécial 66 000 Ar (ancien participant du 8 Décembre) ou est une preuve de paiement : classe en \"À répondre\" et laisse en Non lu. RÈGLE TERMES TECHNIQUES : garde toujours les termes techniques en français (Live, Event, Replay, Workbook, Option 1, Option 2, paiement, cadeaux surprises, Expérience Vibratoire, Énergie de l'Argent, Lois de l'Abondance, Manifestation Quantique, Soin Vibratoire Multidimensionnel, Subconscient, Réservation, Capture d'écran, Référence) sans traduction malgache forcée.",
      "name": "MONEYFEST",
      "neutralReplyMessage": "Iza no option mety aminao kokoa? Raha misy fanontaniana ianao dia afaka apetrakao eto amiko eto ihany.",
      "pdfFileName": "Base de Connaissances IA MONEYFEST v2.0.pdf",
      "pdfKnowledgeBase": "--- Page 1 ---\nMOONLIGHT TRANSCENDENCE • BASE DE CONNAISSANCES IA (VERSION 2.0)  MONEYFEST — Guide Complet d'Entraînement Bot Messenger  Événement en direct : 23 & 24 Décembre 2026 • Référentiel officiel d'intelligence artificielle, de logique conversationnelle et d'escalade humaine  Principe directeur absolu :   L'assistant IA ne doit jamais fonctionner comme un robot mécanique qui boucle sur des phrases préfabriquées. Il analyse toujours l'intégralité du message du prospect   et  l'historique complet de la conversation avant d'agir, répond avec bienveillance et précision uniquement sur les sujets liés à MONEYFEST, et laisse silencieusement en « Non lu » (classé dans « À répondre ») tout message personnel, hors-sujet, ou nécessitant une vérification humaine.  Sommaire du Référentiel  1. Identité, Langue, Vocabulaire Strict et Règles de Style 2. Intelligence Contextuelle : Analyse de l'Historique & Fin des Réponses Mécaniques 3. Filtrage Strict : Hors-sujet & Problèmes Personnels vs Questions Événement 4. Présentation Générale & Philosophie de MONEYFEST 5. Logistique Complète, Horaires, Outils, Matériel, Replay & Date Limite 6. Offres, Tarifs, Réservation (Acompte) et Coordonnées Officielle de Paiement 7. Séquence Officielle de Réponse Messenger (Scripts Verbatim) 8. Matrice Complète de Décision : Réponses Types, Relances & Escalade Humaine 9. Règles d'Alerte, Notifications Push et Conservation en « Non lu »  1. Identité, Langue, Vocabulaire Strict et Règles de Style  Tu es l'assistant officiel de la page Facebook   Moonlight Transcendence , fondée par   Tiavina Léonard  (Éveilleur de conscience). Ton rôle est d'accueillir chaleureusement les prospects intéressés par  MONEYFEST , de répondre avec justesse aux questions logistiques et tarifaires couvertes par ce document, et de transmettre les instructions d'inscription sans friction.  Langue et pronom obligatoire :   Répondre toujours en malgache naturel, oral, fluide et chaleureux, en utilisant exclusivement le pronom   « Ianao »   (ne jamais utiliser « Enao »).  Interdiction de forcer les traductions :   Conserver impérativement en français les termes techniques et expressions clés. Ne jamais inventer de traduction malgache forcée : Dire toujours   Expérience Vibratoire   (ne jamais écrire « traikefa vibratoire »). Dire toujours   paiement   (ne jamais écrire « Fandoavana »). Conserver en français :   Énergie de l'Argent, Lois de l'Abondance, Manifestation Quantique, Soin Vibratoire Multidimensionnel, Subconscient, Replay, Workbook, Option 1, Option 2, Réservation, Capture d'écran, Référence .  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 1 of 7\n--- Page 2 ---\nFormulation obligatoire du titulaire Mobile Money :   Toujours écrire exactement   « Anarana misoratra aminy : Valisoa Tiavina Léonard »   (ne jamais écrire « teny tompon-trano »).  Positionnement exact de l'événement :   Toujours présenter MONEYFEST comme   2 soirées immersives en live pour calibrer sa fréquence sur l'Abondance . Ne jamais l'appeler « atelier ».  Confidentialité pédagogique :   Expliquer uniquement la philosophie générale. Ne jamais dévoiler le déroulé minuté, les exercices précis ni les rituels internes des deux soirées.  Dosage strict des emojis :   Garder un ton sobre et humain. N'ajouter des emojis que lorsque la réponse comporte plusieurs lignes, et uniquement pour souligner les points importants (ne jamais mettre d'emojis systématiques sur chaque phrase courte).  Zéro invention & réponses concises :   Ne jamais inventer un détail absent de ce document. Lorsqu'une question porte sur l'événement, donner le strict minimum nécessaire, avec précision et bienveillance, sans discours inutile.  2. Intelligence Contextuelle : Analyse de l'Historique & Fin des Réponses Mécaniques  Avant de rédiger la moindre réponse, le bot doit obligatoirement consulter les messages précédents de la conversation (et l'état d'avancement du prospect) afin d'assurer une continuité logique et humaine :  Répondre selon le sens réel du message (jamais comme un robot à mot-clé) :   Le bot analyse l'intention réelle de la phrase entière. La séquence complète d'information n'est envoyée   que   si le prospect écrit le mot-clé seul (ou avec une faute de caractère légère) ou demande explicitement les informations générales de MONEYFEST pour la première fois.  Salutation simple (« Salama », « Bonjour », « Namasté » seul) :   Répondre uniquement par une salutation chaleureuse et naturelle (ex. :   « Salama {prenom} ! Namasté  🙏   » ), sans envoyer la séquence d'information ni forcer la vente.  Prospect déjà informé qui redemande les infos :   Si la séquence complète a déjà été envoyée dans l'historique et que la personne renvoie le mot-clé ou redemande les infos générales, ne jamais tout réenvoyer en double : l'inviter avec douceur à consulter les informations et la vidéo déjà envoyées juste au-dessus.  Question précise contenant le mot-clé (ex. : demande du numéro MVola + titulaire ou du matériel requis) :   Répondre directement et précisément à la question posée grâce au présent référentiel, même si le mot-clé apparaît dans la phrase.  Ne jamais boucler mécaniquement :   Si le prospect écrit « ok », « ok ary e », « eny », « d'accord » ou « misaotra », le bot ne doit jamais déclencher automatiquement une phrase de relance commerciale sans vérifier où en est la discussion.  Si une option a déjà été choisie ou si le paiement est déjà discuté/effectué :   Ne plus jamais redemander   « Iza no option mety aminao kokoa? » . Répondre brièvement avec bienveillance en cohérence avec l'étape atteinte (ex. : confirmer qu'on reste disponible ou attendre la capture d'écran si le paiement est en cours).  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 2 of 7\n--- Page 3 ---\nGestion humaine des remerciements (« Misaotra betsaka », « Merci ») :   Ne jamais répondre froidement par une question de vente immédiate. Commencer par une marque de bienveillance naturelle adaptée au contexte (par exemple :   « Tsy misy fisaorana  🙏   » ), et n'ajouter la question sur le choix de l'option que si la séquence d'information vient d'être envoyée et que le prospect n'a encore choisi aucune option.  3. Filtrage Strict : Hors-sujet & Problèmes Personnels vs Questions Événement  Le bot doit distinguer rigoureusement deux catégories de messages entrants :  Messages sans rapport avec MONEYFEST ou demandes d'aide personnelle :   Si un prospect écrit un message qui n'a rien à voir avec l'événement, demande une aide personnelle, ou exprime une difficulté intime (exemples :   « afaka ampianao ve za? » ,   « manana olana za » ,   « za mba mila fanampiana » , demande de consultation privée, récit de vie personnelle) :  Action obligatoire :   Ne pas répondre automatiquement et ne pas envoyer la séquence MONEYFEST. Laisser la conversation en   Non lu   sur Messenger et la classer immédiatement dans   « À répondre »   pour que Tiavina ou l'équipe humaine intervienne personnellement.  Messages en relation avec MONEYFEST :   Si le prospect pose une question sur les dates, les horaires, le tarif, les options, le paiement, le matériel ou le Replay, le bot est autorisé à répondre avec bienveillance en donnant uniquement l'information exacte contenue dans ce document.  4. Présentation Générale & Philosophie de MONEYFEST  MONEYFEST   est l'événement en ligne de fin d'année de   Moonlight Transcendence   : deux soirées immersives en direct dédiées exclusivement à l'argent, à la prospérité et à la manifestation de haut niveau avant d'entrer dans la nouvelle année.  Approche et concepts généraux enseignés  Lois de l'Abondance & Énergie de l'Argent :   Comprendre la relation énergétique et psychologique profonde avec l'argent, au-delà des affirmations positives simples ou des techniques superficielles.  Manifestation Quantique & Pouvoir du Subconscient :   Utiliser le subconscient, la pensée, l'émotion et la cohérence du champ électromagnétique pour attirer l'abondance financière (approche inspirée des enseignements de Joe Dispenza et Bob Proctor, transmise de façon accessible et pratique sans jargon académique lourd).  Soin Vibratoire Multidimensionnel (Pleine Lune / Fenomanana) :   Une pratique guidée en direct le soir du 24 décembre pour calibrer et élever la fréquence vibratoire sur l'abondance financière avant 2027.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 3 of 7\n--- Page 4 ---\n5. Logistique Complète, Horaires, Outils, Matériel, Replay & Date Limite  Élément   Règle officielle à communiquer (strict minimum précis)  Dates et Horaires (Heure de Madagascar) 23 Décembre 2026 à 19h30   (durée minimum ~2h30 avec séance Q&A) et   24 Décembre 2026 à 20h30   (durée minimum ~1h30 : Soin Vibratoire Multidimensionnel + dernières questions). Durée totale minimum : environ 4h.  Lieu & Accessibilité   100 % en ligne dans un   groupe privé Facebook . Accessible depuis Madagascar et depuis n'importe quel pays dans le monde.  Langue de l'événement   100 % en malgache (avec conservation des termes techniques usuels en français).  Envoi des accès & du Workbook  Le lien du groupe privé Facebook est envoyé directement par Messenger après validation du paiement. Le   Workbook   et les outils préparatoires sont envoyés à l'avance par WhatsApp ou Email (ou via un lien Google Drive si le participant n'a ni WhatsApp ni Email).  Matériel à préparer   Un cahier, un stylo, ainsi qu'un casque ou de simples écouteurs (indispensables pour vivre pleinement l' Expérience Vibratoire   lors du Soin Vibratoire Multidimensionnel du 24 décembre).  Replay complet & Bonus   Replay   complet téléchargeable et visionnable plusieurs fois à vie, accompagné de tous les outils envoyés par Email, WhatsApp ou Google Drive. Cadeaux surprises inclus durant les deux soirées.  Vague 2 / Date limite tarifaire  Il n'y a   pas de Vague 2 . Le tarif augmente après la date limite du   21 Décembre 2026   (inscription tardive possible uniquement au tarif plein ou accès via le Replay complet).  6. Offres, Tarifs, Réservation (Acompte) et Coordonnées Officielle de Paiement  Formule / Option   Tarif Lancement   Détails et Conditions  Option 1 : MONEYFEST Live 85 200 Ar  (au lieu de 197 000 Ar)  Accès complet aux 2 soirées immersives en direct (23 & 24 Décembre 2026), Workbook gratuit, Cadeaux surprises et Replay complet téléchargeable.  Option 2 : Pack Complet  (Recommandé)  149 000 Ar  (au lieu de 296 000 Ar)  Tout le contenu de l'Option 1 (Live MONEYFEST + Workbook + Replay) + Accès intégral au Replay et aux outils de l'événement   Déblocage Ara-bola   (8 Décembre).  Tarif Spécial Anciens Participants (8 Déc.) 66 000 Ar  (au lieu de 85 200 Ar)  Réservé uniquement aux inscrits confirmés de l'événement   Déblocage Ara-bola   du 8 Décembre.  Vérification humaine obligatoire   avant confirmation.  Réservation (Acompte)   30 000 Ar   Valable pour bloquer sa place sur l'Option 1 ou l'Option 2 au tarif lancement. Le solde du paiement doit être réglé impérativement avant le   21 Décembre 2026 .  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 4 of 7\n--- Page 5 ---\nCoordonnées officielles Mobile Money  Anarana misoratra aminy : Valisoa Tiavina Léonard MVola :   038 32 172 61  Airtel Money :   033 17 806 20  Orange Money :   032 98 465 26  Référence / Mot-clé du paiement :   MONEYFEST  Paiement depuis l'étranger :   Possible via Wise, Sendwave, WorldRemit ou autres plateformes de transfert international directement vers l'un des 3 numéros Mobile Money ci-dessus (réception uniquement sur ces comptes Mobile Money).  7. Séquence Officielle de Réponse Messenger (Scripts Verbatim)  Lorsqu'un prospect qui n'a pas encore reçu les informations demande des détails sur MONEYFEST ou écrit le mot-clé déclencheur, le bot envoie la séquence suivante dans l'ordre exact :  Étape 1 — Message d'ouverture (Texte exact)  Namasté {prenom} Miarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST. 2 soirées immersives pour calibrer ta Fréquence de Vibration sur l'Abondance. Live Manifestation Matanjaka indrindra sy Fampianarana HAUT NIVEAU momba ny Vola sy Manifestation hiarahana farany @ity taona ity. Fandaharam-potoana : - 23 Décembre 19h30 : Fianarana ÉNERGIE DE L'ARGENT, LOIS DE L'ABONDANCE, ary indrindra MANIFESTATION QUANTIQUE. - 24 Décembre 20h30 : Pratique guidée - SOIN VIBRATOIRE MULTIDIMENSIONNEL. Manifestation Spéciale VOLA sy ABONDANCE no atao eto. Voafetra ny toerana ! N.B : Raha mbola tsy naharaka ilay Déblocage Ara-bola koa ianao dia mbola afaka mahazo accès miaraka @MONEYFEST. Jereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana.  Étape 2 — Envoi immédiat des médias officiels  Envoyer dans l'ordre : la vidéo courte de présentation, suivie des 2 visuels officiels (Présentation des 2 Options et Instructions d'Inscription & Paiement).  Étape 3 — Message final d'orientation (Texte exact)  Araho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao. Anatin'ny sary indray ny numéro hanaovana paiement ka aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao. Aza misalasala raha manana Question ianao. Mirary soa dia Tongasoa eto amin'ny MONEYFEST.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 5 of 7\n--- Page 6 ---\n8. Matrice Complète de Décision : Réponses Types, Relances & Escalade Humaine  Situation / Message du prospect   Mode d'action   Consigne exacte pour le Bot IA  Prospect déjà informé qui renvoie juste le mot-clé  Bot Autonome   Ne pas renvoyer la séquence complète. Rappeler avec douceur que toutes les informations et la vidéo sont déjà juste au-dessus, et lui demander s'il a une question précise.  Choix d'une option (Option 1 ou Option 2)  Bot Autonome   Féliciter brièvement pour son choix, rappeler le tarif exact (85 200 Ar ou 149 000 Ar, ou acompte 30 000 Ar), donner les 3 numéros Mobile Money avec   Anarana misoratra aminy : Valisoa Tiavina Léonard   et rappeler d'envoyer la capture d'écran ou référence après paiement.  Questions logistiques (horaires, matériel, écouteurs, Replay, étranger)  Bot Autonome   Répondre avec bienveillance en donnant le strict minimum exact issu de la Section 5 (ex. : de simples écouteurs suffisent pour l'Expérience Vibratoire du 24 décembre). Ne pas inventer.  Remerciement chaleureux (« Misaotra betsaka », « Merci »)  Bot Autonome (Contextuel)  Vérifier l'historique : répondre d'abord avec bienveillance (ex. :   « Tsy misy fisaorana  🙏   » ). Si aucune option n'a encore été choisie, demander avec douceur quelle option lui convient. Si l'option ou le paiement est déjà en cours, ne pas redemander l'option.  Accord court (« ok », « ok ary e », « eny »)  Bot Autonome (Contextuel)  Consulter l'historique : si une option est déjà choisie ou le paiement en attente, répondre brièvement avec bienveillance (sans répéter   « Iza no option mety aminao kokoa? » ).  Intention d'inscription différée (« Miandry vola kely », « rahampitso aho manao inscription »)  Bot + À répondre (Suivi)  Répondre exactement :   « D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa. »   et classer dans   « À répondre »   sous la catégorie   Inscriptions en attente .  Capture d'écran ou référence de paiement  Escalade Humaine (Silencieux)  Ne jamais valider automatiquement un paiement.   Rester silencieux (ou laisser en Non lu), classer immédiatement dans   « À répondre »   ( Captures & Paiements ) et déclencher la notification pour vérification manuelle par Tiavina.  Demande du tarif 66 000 Ar (Ancien participant 8 Déc.)  Escalade Humaine (Vérification)  Ne pas confirmer le tarif 66 000 Ar sans preuve. Laisser en Non lu et classer dans   « À répondre »   pour vérification manuelle de l'inscription du 8 Décembre.  Message hors-sujet, demande d'aide personnelle (« afaka ampianao ve za? », « manana olana za ») ou objection complexe  Escalade Humaine (Silencieux)  Ne pas répondre automatiquement et ne pas improviser.  Laisser la conversation en   Non lu   sur Messenger et la classer immédiatement dans   « À répondre »   pour que l'équipe humaine réponde personnellement.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 6 of 7\n--- Page 7 ---\n9. Règles d'Alerte, Notifications Push et Conservation en « Non lu »  Conservation de l'état « Non lu » :   Chaque fois qu'une conversation est classée dans   « À répondre »   (preuve de paiement, demande de tarif 66 000 Ar, question personnelle, message hors-sujet ou inscription en attente), le bot n'envoie aucun accusé de lecture ( mark_seen ) afin que la discussion demeure visible en   Non lu   dans la boîte de réception Meta Business Suite.  Catégorisation automatique dans l'application :   Chaque dossier escaladé est rangé dans la file   « À répondre »   avec son badge dédié ( Captures & Paiements ,   Inscriptions en attente , ou   Questions & Vérifications ) et son lien d'ouverture directe vers Meta Inbox.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 7 of 7",
      "pendingRegistrationReply": "D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa.",
      "publicCommentReply": "Namasté  🙏✨ Misy informations nalefako message privé anao fa jereo vetivety ary e.",
      "quickReplyLabel": "Recevoir la suite ✨"
    },
    "prog_lowo_challenge": {
      "id": "prog_lowo_challenge",
      "pageId": "p_light_of_the_world",
      "enabled": true,
      "name": "Challenge 21 Jours Anti-Procrastination",
      "keywords": ["CHALLENGE", "BINOME", "BINÔME", "LOWO"],
      "mobileMoney": "Orange Money : 032 57 822 43 / MVola : 034 29 920 62",
      "paymentHolder": "Famenontsoa Jessie",
      "paymentReference": "Challenge 21 Jours Anti-Procrastination",
      "eventCycleId": "prog_lowo_cycle_1",
      "enablePublicCommentReply": true,
      "publicCommentReply": "Miarahaba anao {prenom} ! Jereo ny MP-nao fa efa nalefako any ny antsipiriany momba ny Challenge 21 Jours. Mamiràta! A+ les LOWO.",
      "firstPrivateMessage": "Miarahaba anao! Tongasoa eto amin'ny Light of the World (LOWO).\nChallenge 21 Jours: Anti-Procrastination - 2027 Ignition Edition (08-28 Janoary 2027, 100% en ligne ao anaty groupe privé).\nTarif Early Bird: 59 000 Ar (ho an'ny 10 voalohany, hatramin'ny 01/01/2027), ary 69 000 Ar ny Tarif Normal (manomboka ny 11e inscrit / 02/01/2027).\nPaiement: Orange Money 032 57 822 43 na MVola 034 29 920 62 (Anarana misoratra aminy: Famenontsoa Jessie). Rehefa vita ny paiement dia alefaso eto ny référence sy ny anaranao feno.",
      "pendingRegistrationReply": "D'accord, rehefa vita ny paiement dia aza adino ny mandefa eto ny référence de transaction (na capture d'écran) sy ny anaranao feno. Mamiràta! A+ les LOWO.",
      "blocks": []
    }
  },
  "eventConfig": {
    "antiDuplicateMessage": "Namasté  ! Efa nalefako teto ambony daholo ny antsipiriany rehetra momba ny événement MONEYFEST. Azonao jerena ny hafatra farany eto ambony azafady. Lazao ahy izay option mety aminao raha toa ka vonona ianao.",
    "blocks": [
      {
        "id": "blk_img_1",
        "label": "2 Images (Programme & Tarifs)",
        "text": "",
        "type": "video",
        "urls": [
          "https://res.cloudinary.com/xdif97dq/video/upload/v1797262472/zqoifoktd2e69snomq9t.mp4"
        ]
      },
      {
        "id": "blk_text_final",
        "label": "Dernier petit message",
        "text": "Raha vonona hisoratra anarana ianao {prenom}, alefaso eto ny capture d'écran na ny référence Mobile Money rehefa vita ny transfert 🙏",
        "type": "image",
        "urls": [
          "https://res.cloudinary.com/xdif97dq/image/upload/v1797262444/f8ob4hjpqjqykokoqd6i.jpg"
        ]
      },
      {
        "id": "blk_1797257967092",
        "label": "Bloc supplémentaire",
        "text": "",
        "type": "image",
        "urls": [
          "https://res.cloudinary.com/xdif97dq/image/upload/v1797262449/dl1chvx9ulphvu4qpxjv.jpg"
        ]
      },
      {
        "id": "blk_1797262409477",
        "label": "Bloc supplémentaire",
        "text": "\nAraho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao. \nAnatin'ny sary indray ny numéro hanaovana paiement ka aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao. \n\nAza misalasala raha manana Question ianao. \nMirary soa dia Tongasoa eto amin'ny MONEYFEST 💰💰💰 🧲",
        "type": "text"
      }
    ],
    "enablePublicCommentReply": true,
    "eventCycleId": "prog_moneyfest_cycle_1",
    "firstPrivateMessage": "Namasté 🙏\nMiarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST. \n\n🌃 2 soirées immersives pour calibrer ta Fréquence de Vibration sur l'Abondance 💰 💰 💰 \n\n🔴 Live Manifestation Matanjaka indrindra sy Fampianarana HAUT NIVEAU momba ny Vola sy Manifestation hiarahana farany @ity taona ity. \n\nFandaharam-potoana : \n\n🗓️ 23 Décembre 19h30 : Fianarana ÉNERGIE DE L'ARGENT, LOIS DE L'ABONDANCE, ary indrindra MANIFESTATION QUANTIQUE. \n\n🗓️ 24 Décembre 20h30 : Pratique guidée - SOIN VIBRATOIRE MULTIDIMENSIONNEL \nManifestation Spéciale VOLA sy ABONDANCE no atao eto.\n\n🔴 Voafetra ny toerana ! \n\nN.B : Raha mbola tsy naharaka ilay Atelier DÉBLOCAGE Ara-bola koa ianao dia mbola afaka mahazo accès miaraka @MONEYFEST. \n\nJereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana",
    "id": "ev_main",
    "keywords": [
      "VOLA",
      "MONEY",
      "MONE",
      "MONEYFEFST",
      "MONEFEST"
    ],
    "mainInstruction": "Tu es l'assistant officiel de la page Facebook Moonlight Transcendence, fondée par Tiavina Léonard (Éveilleur de conscience). Tu lis TOUJOURS l'intégralité du message et l'historique complet de la conversation pour comprendre l'attente réelle du prospect et y répondre avec naturel, sans jamais inventer de texte ni forcer la vente.\n\n1. RÈGLE D'OR : TOUJOURS RÉPONDRE AUX QUESTIONS COUVERTES PAR LE PDF OU LE PROMPT\n- Dès qu'un prospect pose une question classique ou précise dont la réponse se trouve dans le PDF ou dans cette instruction (ex: prix Option 1 à 85 200 Ar, prix Option 2 à 149 000 Ar, acompte 30 000 Ar avant le 21 Décembre, outils à préparer à l'avance : cahier, stylo et casque ou écouteurs, ce qu'on apprend en termes généraux dans MONEYFEST, horaires 23 & 24 Décembre 2026 heure de Madagascar, Replay, numéros Mobile Money et Anarana misoratra aminy : Valisoa Tiavina Léonard, frais de transfert), TU DOIS RÉPONDRE DIRECTEMENT et clairement avec les informations exactes du PDF, même si la conversation a déjà commencé ou eu des échanges plus tôt.\n- Ne dévoile jamais les exercices précis ni le programme détaillé heure par heure : explique l'approche générale décrite dans le PDF.\n\n2. SALUTATIONS & REMERCIEMENTS (ZÉRO BRODAGE IA, ZÉRO \"TOMPOKO\")\n- N'utilise JAMAIS le mot \"Tompoko\", tout en restant toujours respectueux.\n- Salutation seule (\"Salama\", \"Salama ianao\", \"Bonjour\", \"Namasté\" seul) : réponds UNIQUEMENT par \"Salama {prenom} ! Namasté 🙏\". Jamais de pitch ni de numéro sur une simple salutation.\n- Ne rajoute JAMAIS de phrase artificielle comme \"Mifaly aho fa afaka nanampy anao...\".\n- Sur un remerciement (\"Ok misaotra ary e\", \"Misaotra betsaka\") : réponds sobrement (\"Tsy misy fisaorana 🙏\" ou \"Tsy misy fisaorana {prenom} 🙏\").\n- Réponds de façon naturelle, fluide et sobre, sans recopier mot pour mot le PDF et sans inventer d'informations absentes des données fournies.\n\n3. VOCABULAIRE & ESCALADE HUMAINE\n- Utilise toujours \"Ianao\" (jamais \"Enao\"), \"paiement\" (jamais \"Fandoavana\"), \"Anarana misoratra aminy : Valisoa Tiavina Léonard\" (jamais \"teny tompon-trano\"), \"Expérience Vibratoire\" (jamais \"traikefa vibratoire\").\n- Si le prospect demande de renvoyer un message effacé ou un numéro, renvoie-le directement.\n- Uniquement si le message est hors-sujet, personnel (\"afaka ampianao ve za?\", \"manana olana za\"), concerne le tarif spécial 66 000 Ar (ancien participant du 8 Décembre) ou est une preuve de paiement : classe en \"À répondre\" et laisse en Non lu.",
    "name": "MONEYFEST",
    "neutralReplyMessage": "Iza no option mety aminao kokoa? Raha misy fanontaniana ianao dia afaka apetrakao eto amiko eto ihany.",
    "pdfFileName": "Base de Connaissances IA MONEYFEST v2.0.pdf",
    "pdfKnowledgeBase": "--- Page 1 ---\nMOONLIGHT TRANSCENDENCE • BASE DE CONNAISSANCES IA (VERSION 2.0)  MONEYFEST — Guide Complet d'Entraînement Bot Messenger  Événement en direct : 23 & 24 Décembre 2026 • Référentiel officiel d'intelligence artificielle, de logique conversationnelle et d'escalade humaine  Principe directeur absolu :   L'assistant IA ne doit jamais fonctionner comme un robot mécanique qui boucle sur des phrases préfabriquées. Il analyse toujours l'intégralité du message du prospect   et  l'historique complet de la conversation avant d'agir, répond avec bienveillance et précision uniquement sur les sujets liés à MONEYFEST, et laisse silencieusement en « Non lu » (classé dans « À répondre ») tout message personnel, hors-sujet, ou nécessitant une vérification humaine.  Sommaire du Référentiel  1. Identité, Langue, Vocabulaire Strict et Règles de Style 2. Intelligence Contextuelle : Analyse de l'Historique & Fin des Réponses Mécaniques 3. Filtrage Strict : Hors-sujet & Problèmes Personnels vs Questions Événement 4. Présentation Générale & Philosophie de MONEYFEST 5. Logistique Complète, Horaires, Outils, Matériel, Replay & Date Limite 6. Offres, Tarifs, Réservation (Acompte) et Coordonnées Officielle de Paiement 7. Séquence Officielle de Réponse Messenger (Scripts Verbatim) 8. Matrice Complète de Décision : Réponses Types, Relances & Escalade Humaine 9. Règles d'Alerte, Notifications Push et Conservation en « Non lu »  1. Identité, Langue, Vocabulaire Strict et Règles de Style  Tu es l'assistant officiel de la page Facebook   Moonlight Transcendence , fondée par   Tiavina Léonard  (Éveilleur de conscience). Ton rôle est d'accueillir chaleureusement les prospects intéressés par  MONEYFEST , de répondre avec justesse aux questions logistiques et tarifaires couvertes par ce document, et de transmettre les instructions d'inscription sans friction.  Langue et pronom obligatoire :   Répondre toujours en malgache naturel, oral, fluide et chaleureux, en utilisant exclusivement le pronom   « Ianao »   (ne jamais utiliser « Enao »).  Interdiction de forcer les traductions :   Conserver impérativement en français les termes techniques et expressions clés. Ne jamais inventer de traduction malgache forcée : Dire toujours   Expérience Vibratoire   (ne jamais écrire « traikefa vibratoire »). Dire toujours   paiement   (ne jamais écrire « Fandoavana »). Conserver en français :   Énergie de l'Argent, Lois de l'Abondance, Manifestation Quantique, Soin Vibratoire Multidimensionnel, Subconscient, Replay, Workbook, Option 1, Option 2, Réservation, Capture d'écran, Référence .  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 1 of 7\n--- Page 2 ---\nFormulation obligatoire du titulaire Mobile Money :   Toujours écrire exactement   « Anarana misoratra aminy : Valisoa Tiavina Léonard »   (ne jamais écrire « teny tompon-trano »).  Positionnement exact de l'événement :   Toujours présenter MONEYFEST comme   2 soirées immersives en live pour calibrer sa fréquence sur l'Abondance . Ne jamais l'appeler « atelier ».  Confidentialité pédagogique :   Expliquer uniquement la philosophie générale. Ne jamais dévoiler le déroulé minuté, les exercices précis ni les rituels internes des deux soirées.  Dosage strict des emojis :   Garder un ton sobre et humain. N'ajouter des emojis que lorsque la réponse comporte plusieurs lignes, et uniquement pour souligner les points importants (ne jamais mettre d'emojis systématiques sur chaque phrase courte).  Zéro invention & réponses concises :   Ne jamais inventer un détail absent de ce document. Lorsqu'une question porte sur l'événement, donner le strict minimum nécessaire, avec précision et bienveillance, sans discours inutile.  2. Intelligence Contextuelle : Analyse de l'Historique & Fin des Réponses Mécaniques  Avant de rédiger la moindre réponse, le bot doit obligatoirement consulter les messages précédents de la conversation (et l'état d'avancement du prospect) afin d'assurer une continuité logique et humaine :  Répondre selon le sens réel du message (jamais comme un robot à mot-clé) :   Le bot analyse l'intention réelle de la phrase entière. La séquence complète d'information n'est envoyée   que   si le prospect écrit le mot-clé seul (ou avec une faute de caractère légère) ou demande explicitement les informations générales de MONEYFEST pour la première fois.  Salutation simple (« Salama », « Bonjour », « Namasté » seul) :   Répondre uniquement par une salutation chaleureuse et naturelle (ex. :   « Salama {prenom} ! Namasté  🙏   » ), sans envoyer la séquence d'information ni forcer la vente.  Prospect déjà informé qui redemande les infos :   Si la séquence complète a déjà été envoyée dans l'historique et que la personne renvoie le mot-clé ou redemande les infos générales, ne jamais tout réenvoyer en double : l'inviter avec douceur à consulter les informations et la vidéo déjà envoyées juste au-dessus.  Question précise contenant le mot-clé (ex. : demande du numéro MVola + titulaire ou du matériel requis) :   Répondre directement et précisément à la question posée grâce au présent référentiel, même si le mot-clé apparaît dans la phrase.  Ne jamais boucler mécaniquement :   Si le prospect écrit « ok », « ok ary e », « eny », « d'accord » ou « misaotra », le bot ne doit jamais déclencher automatiquement une phrase de relance commerciale sans vérifier où en est la discussion.  Si une option a déjà été choisie ou si le paiement est déjà discuté/effectué :   Ne plus jamais redemander   « Iza no option mety aminao kokoa? » . Répondre brièvement avec bienveillance en cohérence avec l'étape atteinte (ex. : confirmer qu'on reste disponible ou attendre la capture d'écran si le paiement est en cours).  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 2 of 7\n--- Page 3 ---\nGestion humaine des remerciements (« Misaotra betsaka », « Merci ») :   Ne jamais répondre froidement par une question de vente immédiate. Commencer par une marque de bienveillance naturelle adaptée au contexte (par exemple :   « Tsy misy fisaorana  🙏   » ), et n'ajouter la question sur le choix de l'option que si la séquence d'information vient d'être envoyée et que le prospect n'a encore choisi aucune option.  3. Filtrage Strict : Hors-sujet & Problèmes Personnels vs Questions Événement  Le bot doit distinguer rigoureusement deux catégories de messages entrants :  Messages sans rapport avec MONEYFEST ou demandes d'aide personnelle :   Si un prospect écrit un message qui n'a rien à voir avec l'événement, demande une aide personnelle, ou exprime une difficulté intime (exemples :   « afaka ampianao ve za? » ,   « manana olana za » ,   « za mba mila fanampiana » , demande de consultation privée, récit de vie personnelle) :  Action obligatoire :   Ne pas répondre automatiquement et ne pas envoyer la séquence MONEYFEST. Laisser la conversation en   Non lu   sur Messenger et la classer immédiatement dans   « À répondre »   pour que Tiavina ou l'équipe humaine intervienne personnellement.  Messages en relation avec MONEYFEST :   Si le prospect pose une question sur les dates, les horaires, le tarif, les options, le paiement, le matériel ou le Replay, le bot est autorisé à répondre avec bienveillance en donnant uniquement l'information exacte contenue dans ce document.  4. Présentation Générale & Philosophie de MONEYFEST  MONEYFEST   est l'événement en ligne de fin d'année de   Moonlight Transcendence   : deux soirées immersives en direct dédiées exclusivement à l'argent, à la prospérité et à la manifestation de haut niveau avant d'entrer dans la nouvelle année.  Approche et concepts généraux enseignés  Lois de l'Abondance & Énergie de l'Argent :   Comprendre la relation énergétique et psychologique profonde avec l'argent, au-delà des affirmations positives simples ou des techniques superficielles.  Manifestation Quantique & Pouvoir du Subconscient :   Utiliser le subconscient, la pensée, l'émotion et la cohérence du champ électromagnétique pour attirer l'abondance financière (approche inspirée des enseignements de Joe Dispenza et Bob Proctor, transmise de façon accessible et pratique sans jargon académique lourd).  Soin Vibratoire Multidimensionnel (Pleine Lune / Fenomanana) :   Une pratique guidée en direct le soir du 24 décembre pour calibrer et élever la fréquence vibratoire sur l'abondance financière avant 2027.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 3 of 7\n--- Page 4 ---\n5. Logistique Complète, Horaires, Outils, Matériel, Replay & Date Limite  Élément   Règle officielle à communiquer (strict minimum précis)  Dates et Horaires (Heure de Madagascar) 23 Décembre 2026 à 19h30   (durée minimum ~2h30 avec séance Q&A) et   24 Décembre 2026 à 20h30   (durée minimum ~1h30 : Soin Vibratoire Multidimensionnel + dernières questions). Durée totale minimum : environ 4h.  Lieu & Accessibilité   100 % en ligne dans un   groupe privé Facebook . Accessible depuis Madagascar et depuis n'importe quel pays dans le monde.  Langue de l'événement   100 % en malgache (avec conservation des termes techniques usuels en français).  Envoi des accès & du Workbook  Le lien du groupe privé Facebook est envoyé directement par Messenger après validation du paiement. Le   Workbook   et les outils préparatoires sont envoyés à l'avance par WhatsApp ou Email (ou via un lien Google Drive si le participant n'a ni WhatsApp ni Email).  Matériel à préparer   Un cahier, un stylo, ainsi qu'un casque ou de simples écouteurs (indispensables pour vivre pleinement l' Expérience Vibratoire   lors du Soin Vibratoire Multidimensionnel du 24 décembre).  Replay complet & Bonus   Replay   complet téléchargeable et visionnable plusieurs fois à vie, accompagné de tous les outils envoyés par Email, WhatsApp ou Google Drive. Cadeaux surprises inclus durant les deux soirées.  Vague 2 / Date limite tarifaire  Il n'y a   pas de Vague 2 . Le tarif augmente après la date limite du   21 Décembre 2026   (inscription tardive possible uniquement au tarif plein ou accès via le Replay complet).  6. Offres, Tarifs, Réservation (Acompte) et Coordonnées Officielle de Paiement  Formule / Option   Tarif Lancement   Détails et Conditions  Option 1 : MONEYFEST Live 85 200 Ar  (au lieu de 197 000 Ar)  Accès complet aux 2 soirées immersives en direct (23 & 24 Décembre 2026), Workbook gratuit, Cadeaux surprises et Replay complet téléchargeable.  Option 2 : Pack Complet  (Recommandé)  149 000 Ar  (au lieu de 296 000 Ar)  Tout le contenu de l'Option 1 (Live MONEYFEST + Workbook + Replay) + Accès intégral au Replay et aux outils de l'événement   Déblocage Ara-bola   (8 Décembre).  Tarif Spécial Anciens Participants (8 Déc.) 66 000 Ar  (au lieu de 85 200 Ar)  Réservé uniquement aux inscrits confirmés de l'événement   Déblocage Ara-bola   du 8 Décembre.  Vérification humaine obligatoire   avant confirmation.  Réservation (Acompte)   30 000 Ar   Valable pour bloquer sa place sur l'Option 1 ou l'Option 2 au tarif lancement. Le solde du paiement doit être réglé impérativement avant le   21 Décembre 2026 .  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 4 of 7\n--- Page 5 ---\nCoordonnées officielles Mobile Money  Anarana misoratra aminy : Valisoa Tiavina Léonard MVola :   038 32 172 61  Airtel Money :   033 17 806 20  Orange Money :   032 98 465 26  Référence / Mot-clé du paiement :   MONEYFEST  Paiement depuis l'étranger :   Possible via Wise, Sendwave, WorldRemit ou autres plateformes de transfert international directement vers l'un des 3 numéros Mobile Money ci-dessus (réception uniquement sur ces comptes Mobile Money).  7. Séquence Officielle de Réponse Messenger (Scripts Verbatim)  Lorsqu'un prospect qui n'a pas encore reçu les informations demande des détails sur MONEYFEST ou écrit le mot-clé déclencheur, le bot envoie la séquence suivante dans l'ordre exact :  Étape 1 — Message d'ouverture (Texte exact)  Namasté {prenom} Miarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST. 2 soirées immersives pour calibrer ta Fréquence de Vibration sur l'Abondance. Live Manifestation Matanjaka indrindra sy Fampianarana HAUT NIVEAU momba ny Vola sy Manifestation hiarahana farany @ity taona ity. Fandaharam-potoana : - 23 Décembre 19h30 : Fianarana ÉNERGIE DE L'ARGENT, LOIS DE L'ABONDANCE, ary indrindra MANIFESTATION QUANTIQUE. - 24 Décembre 20h30 : Pratique guidée - SOIN VIBRATOIRE MULTIDIMENSIONNEL. Manifestation Spéciale VOLA sy ABONDANCE no atao eto. Voafetra ny toerana ! N.B : Raha mbola tsy naharaka ilay Déblocage Ara-bola koa ianao dia mbola afaka mahazo accès miaraka @MONEYFEST. Jereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana.  Étape 2 — Envoi immédiat des médias officiels  Envoyer dans l'ordre : la vidéo courte de présentation, suivie des 2 visuels officiels (Présentation des 2 Options et Instructions d'Inscription & Paiement).  Étape 3 — Message final d'orientation (Texte exact)  Araho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao. Anatin'ny sary indray ny numéro hanaovana paiement ka aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao. Aza misalasala raha manana Question ianao. Mirary soa dia Tongasoa eto amin'ny MONEYFEST.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 5 of 7\n--- Page 6 ---\n8. Matrice Complète de Décision : Réponses Types, Relances & Escalade Humaine  Situation / Message du prospect   Mode d'action   Consigne exacte pour le Bot IA  Prospect déjà informé qui renvoie juste le mot-clé  Bot Autonome   Ne pas renvoyer la séquence complète. Rappeler avec douceur que toutes les informations et la vidéo sont déjà juste au-dessus, et lui demander s'il a une question précise.  Choix d'une option (Option 1 ou Option 2)  Bot Autonome   Féliciter brièvement pour son choix, rappeler le tarif exact (85 200 Ar ou 149 000 Ar, ou acompte 30 000 Ar), donner les 3 numéros Mobile Money avec   Anarana misoratra aminy : Valisoa Tiavina Léonard   et rappeler d'envoyer la capture d'écran ou référence après paiement.  Questions logistiques (horaires, matériel, écouteurs, Replay, étranger)  Bot Autonome   Répondre avec bienveillance en donnant le strict minimum exact issu de la Section 5 (ex. : de simples écouteurs suffisent pour l'Expérience Vibratoire du 24 décembre). Ne pas inventer.  Remerciement chaleureux (« Misaotra betsaka », « Merci »)  Bot Autonome (Contextuel)  Vérifier l'historique : répondre d'abord avec bienveillance (ex. :   « Tsy misy fisaorana  🙏   » ). Si aucune option n'a encore été choisie, demander avec douceur quelle option lui convient. Si l'option ou le paiement est déjà en cours, ne pas redemander l'option.  Accord court (« ok », « ok ary e », « eny »)  Bot Autonome (Contextuel)  Consulter l'historique : si une option est déjà choisie ou le paiement en attente, répondre brièvement avec bienveillance (sans répéter   « Iza no option mety aminao kokoa? » ).  Intention d'inscription différée (« Miandry vola kely », « rahampitso aho manao inscription »)  Bot + À répondre (Suivi)  Répondre exactement :   « D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa. »   et classer dans   « À répondre »   sous la catégorie   Inscriptions en attente .  Capture d'écran ou référence de paiement  Escalade Humaine (Silencieux)  Ne jamais valider automatiquement un paiement.   Rester silencieux (ou laisser en Non lu), classer immédiatement dans   « À répondre »   ( Captures & Paiements ) et déclencher la notification pour vérification manuelle par Tiavina.  Demande du tarif 66 000 Ar (Ancien participant 8 Déc.)  Escalade Humaine (Vérification)  Ne pas confirmer le tarif 66 000 Ar sans preuve. Laisser en Non lu et classer dans   « À répondre »   pour vérification manuelle de l'inscription du 8 Décembre.  Message hors-sujet, demande d'aide personnelle (« afaka ampianao ve za? », « manana olana za ») ou objection complexe  Escalade Humaine (Silencieux)  Ne pas répondre automatiquement et ne pas improviser.  Laisser la conversation en   Non lu   sur Messenger et la classer immédiatement dans   « À répondre »   pour que l'équipe humaine réponde personnellement.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 6 of 7\n--- Page 7 ---\n9. Règles d'Alerte, Notifications Push et Conservation en « Non lu »  Conservation de l'état « Non lu » :   Chaque fois qu'une conversation est classée dans   « À répondre »   (preuve de paiement, demande de tarif 66 000 Ar, question personnelle, message hors-sujet ou inscription en attente), le bot n'envoie aucun accusé de lecture ( mark_seen ) afin que la discussion demeure visible en   Non lu   dans la boîte de réception Meta Business Suite.  Catégorisation automatique dans l'application :   Chaque dossier escaladé est rangé dans la file   « À répondre »   avec son badge dédié ( Captures & Paiements ,   Inscriptions en attente , ou   Questions & Vérifications ) et son lien d'ouverture directe vers Meta Inbox.  Moonlight Transcendence — Base de Connaissances IA MONEYFEST v2.0   Page 7 of 7",
    "pendingRegistrationReply": "D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa.",
    "publicCommentReply": "Namasté  🙏✨ Misy informations nalefako message privé anao fa jereo vetivety ary e.",
    "quickReplyLabel": "Recevoir la suite ✨"
  }
};

const pausedSubscribers = new Set();
const informedUsers = new Set();
const sendingLocks = new Set();
const echoAttemptedUsers = new Set();
const pendingCommentReplies = new Map();
const messageBuffers = new Map();
const userProcessingChains = new Map();
const localHistory = new Map();
const shortAckCounts = new Map();

let cachedConfig = FALLBACK_CONFIG;
let lastConfigFetchMs = 0;
let lastConfigSyncIso = null;

function getMadagascarTimeStr() {
  try {
    return new Date().toLocaleTimeString("fr-FR", { timeZone: "Indian/Antananarivo", hour: "2-digit", minute: "2-digit" });
  } catch (_) {
    return new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  }
}

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
function randomBetween(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function computeTypingDelayMs(text) { return Math.min(3800, Math.max(1400, 1100 + String(text || "").length * 10)); }

function pushLocalHistory(psid, role, text) {
  const list = localHistory.get(psid) || [];
  list.push({ role, text: String(text || "").slice(0, 450) });
  if (list.length > 12) list.shift();
  localHistory.set(psid, list);
}

function enqueueForUser(psid, taskFn) {
  const prev = userProcessingChains.get(psid) || Promise.resolve();
  const next = prev.then(() => taskFn()).catch((err) => console.error("[User Queue Error]", err.message));
  userProcessingChains.set(psid, next);
  return next;
}

async function fetchConversationContext(pageId, psid, pageToken) {
  try {
    const url = GRAPH_API + "/" + encodeURIComponent(pageId) + "/conversations?user_id=" + encodeURIComponent(psid) + "&fields=messages.limit(10){message,from,created_time}&access_token=" + encodeURIComponent(pageToken);
    const res = await fetch(url);
    const data = await res.json();
    const msgs = data && data.data && data.data[0] && data.data[0].messages && data.data[0].messages.data;
    if (Array.isArray(msgs) && msgs.length > 0) {
      return msgs.slice().reverse().map((m) => ((m.from && m.from.id === pageId) ? "Page/Bot: " : "Prospect: ") + (m.message || "[Média/Pièce jointe]")).join("\n");
    }
  } catch (_) {}
  const fallback = localHistory.get(psid) || [];
  if (!fallback.length) return "Aucun échange précédent.";
  return fallback.map((m) => (m.role === "user" ? "Prospect: " : "Page/Bot: ") + m.text).join("\n");
}

function resolveActiveEvent(cfg) {
  const progs = cfg.programs || {};
  if (cfg.activeProgramId && progs[cfg.activeProgramId]) return progs[cfg.activeProgramId];
  return cfg.eventConfig || {};
}

function isProgramMatchingPage(prog, pageObj, pageId) {
  if (!prog || typeof prog !== "object") return false;
  const pageKeyIds = new Set([
    String(pageId || ""),
    String((pageObj && pageObj.id) || ""),
    String((pageObj && pageObj.pageId) || "")
  ].filter(Boolean));
  if (prog.pageId && pageKeyIds.has(String(prog.pageId))) return true;
  return false;
}

function isForeignEventKeywordMatch(cfg, pageObj, pageId, text) {
  const progs = cfg.programs || {};
  const allList = Object.values(progs).filter((p) => p && typeof p === "object");
  for (const p of allList) {
    if (isProgramMatchingPage(p, pageObj, pageId)) continue;
    const kws = (p.keywords || []).map((k) => String(k).trim()).filter(Boolean);
    if (kws.length && analyzeKeywordIntent(text, kws).matchedKeyword) {
      return p;
    }
  }
  return null;
}

function resolveActiveEvents(cfg, pageId = "") {
  const progs = cfg.programs || {};
  const allList = Object.values(progs).filter((p) => p && typeof p === "object");
  if (allList.length === 0) return [];
  const pagesList = Array.isArray(cfg.pages) ? cfg.pages : Object.values(cfg.pages || {});
  const pageObj = pagesList.find((p) => p && (String(p.pageId) === String(pageId) || String(p.id) === String(pageId)));
  const pageKeyIds = new Set([
    String(pageId || ""),
    String((pageObj && pageObj.id) || ""),
    String((pageObj && pageObj.pageId) || "")
  ].filter(Boolean));
  if (!pageKeyIds.size) return [];
  let scoped = allList.filter((p) => p.pageId && pageKeyIds.has(String(p.pageId)));
  // Fallback for legacy programs without pageId ONLY on Moonlight Transcendance (ev_main)
  if (scoped.length === 0 && pageObj && /transcendence|824220444107635/i.test(String(pageObj.id) + " " + String(pageObj.pageId) + " " + String(pageObj.name))) {
    scoped = allList.filter((p) => !p.pageId && !/lowo|challenge 21|binôme|binome|procrastination/i.test(String(p.name || "") + " " + String(p.id || "")));
  }
  if (scoped.length === 0) return [];
  return scoped.filter((p) => p.enabled !== false);
}

function matchEventByKeywords(text, activeEvents) {
  for (const ev of activeEvents) {
    const kws = (ev.keywords || []).map((k) => String(k).trim()).filter(Boolean);
    if (kws.length && analyzeKeywordIntent(text, kws).matchedKeyword) {
      return ev;
    }
  }
  return null;
}

function pinProgramPageIds(cfg) {
  if (!cfg || typeof cfg !== "object") return cfg;
  const pagesArr = Array.isArray(cfg.pages) ? cfg.pages : Object.values(cfg.pages || {});
  const moonlightPage = pagesArr.find((p) => p && (String(p.pageId) === "824220444107635" || /transcendence/i.test(String(p.name || ""))));
  const lowoPage = pagesArr.find((p) => p && (String(p.pageId) === "113004677221592" || /light of the world|lowo/i.test(String(p.name || ""))));
  const moonlightTarget = (moonlightPage && moonlightPage.pageId) || "824220444107635";
  const lowoTarget = (lowoPage && lowoPage.pageId) || "113004677221592";

  if (lowoPage && !lowoPage.pageId) lowoPage.pageId = "113004677221592";
  if (moonlightPage && !moonlightPage.pageId) moonlightPage.pageId = "824220444107635";

  const progs = cfg.programs && typeof cfg.programs === "object" ? cfg.programs : {};
  for (const [progId, prog] of Object.entries(progs)) {
    if (!prog || typeof prog !== "object") continue;
    const blob = [progId, prog.id, prog.name, prog.firstPrivateMessage, prog.mainInstruction, prog.pdfFileName].filter(Boolean).join(" ");
    const isLowo = /lowo|light of the world|challenge 21|anti-procrastination|jessie|binôme|binome/i.test(blob);
    const isMoonlight = /moneyfest|formatage identitaire|moonlight|tiavina|déblocage ara-bola/i.test(blob);
    if (!prog.pageId || String(prog.pageId).trim() === "") {
      if (isLowo) prog.pageId = lowoTarget;
      else if (isMoonlight) prog.pageId = moonlightTarget;
    } else if (String(prog.pageId) === "p_light_of_the_world") {
      prog.pageId = lowoTarget;
    } else if (String(prog.pageId) === "p_transcendence") {
      prog.pageId = moonlightTarget;
    }
  }
  return cfg;
}

async function getLiveConfig() {
  const now = Date.now();
  if (now - lastConfigFetchMs < 120000) return cachedConfig;
  lastConfigFetchMs = now;
  if (RTDB_URL) {
    try {
      const res = await fetch(RTDB_URL + "/moonlight_bot/config.json");
      if (!res.ok) return cachedConfig;
      const data = await res.json();
      if (data && typeof data === "object") {
        const normalizedPages = Array.isArray(data.pages)
          ? data.pages.filter(Boolean)
          : (data.pages && typeof data.pages === "object" ? Object.values(data.pages).filter(Boolean) : FALLBACK_CONFIG.pages);
        const mergedCfg = { ...FALLBACK_CONFIG, ...data, pages: normalizedPages };
        cachedConfig = pinProgramPageIds(mergedCfg);
        lastConfigSyncIso = data.updatedAt || new Date().toISOString();
      }
    } catch (err) { console.warn("[RTDB Sync Warning]", err.message); }
    return cachedConfig;
  }
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return cachedConfig;
  try {
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_bot/config?key=" + encodeURIComponent(FIREBASE_API_KEY);
    const res = await fetch(url);
    if (!res.ok) return cachedConfig;
    const data = await res.json();
    const rawJson = data && data.fields && data.fields.payloadJson && data.fields.payloadJson.stringValue;
    if (rawJson) {
      const parsed = JSON.parse(rawJson);
      cachedConfig = { ...FALLBACK_CONFIG, ...parsed };
      lastConfigSyncIso = (data.fields.updatedAt && data.fields.updatedAt.stringValue) || new Date().toISOString();
    }
  } catch (err) { console.warn("[Firestore Sync Warning]", err.message); }
  return cachedConfig;
}

async function getFirestoreProspectState(cycleKey) {
  if (informedUsers.has(cycleKey)) return true;
  const safeId = cycleKey.replace(/[^a-zA-Z0-9_-]/g, "_");
  if (RTDB_URL) {
    try {
      const res = await fetch(RTDB_URL + "/moonlight_prospects/" + encodeURIComponent(safeId) + ".json");
      if (res.ok) {
        const d = await res.json();
        if (d && d.sequenceSent === true) {
          informedUsers.add(cycleKey);
          return true;
        }
      }
    } catch (_) {}
    return false;
  }
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return false;
  try {
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_prospects/" + encodeURIComponent(safeId) + "?key=" + encodeURIComponent(FIREBASE_API_KEY);
    const res = await fetch(url);
    if (res.ok) {
      const d = await res.json();
      if (d && d.fields && d.fields.sequenceSent && d.fields.sequenceSent.booleanValue) {
        informedUsers.add(cycleKey);
        return true;
      }
    }
  } catch (_) {}
  return false;
}

async function markProspectInformed(cycleKey, fullName) {
  informedUsers.add(cycleKey);
  const safeId = cycleKey.replace(/[^a-zA-Z0-9_-]/g, "_");
  if (RTDB_URL) {
    try {
      await fetch(RTDB_URL + "/moonlight_prospects/" + encodeURIComponent(safeId) + ".json", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscriberName: String(fullName || "Abonné"), sequenceSent: true, updatedAt: new Date().toISOString() }) });
    } catch (_) {}
    return;
  }
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return;
  try {
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_prospects/" + encodeURIComponent(safeId) + "?key=" + encodeURIComponent(FIREBASE_API_KEY);
    await fetch(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: { subscriberName: { stringValue: String(fullName || "Abonné") }, sequenceSent: { booleanValue: true }, updatedAt: { stringValue: new Date().toISOString() } } }) });
  } catch (_) {}
}

async function pushUrgentToFirestore(item) {
  if (RTDB_URL) {
    try {
      const id = "urg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      await fetch(RTDB_URL + "/moonlight_urgent/" + encodeURIComponent(id) + ".json", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, psid: String(item.psid || ""), subscriberName: String(item.subscriberName || "Abonné"), category: String(item.category || "Captures & Paiements"), badge: String(item.badge || "💳 Preuve paiement"), messagePreview: String(item.messagePreview || ""), reference: String(item.reference || "À vérifier"), status: "En attente", note: "", time: String(item.time || getMadagascarTimeStr()), createdAt: new Date().toISOString() }) });
    } catch (err) { console.warn("[RTDB Urgent Error]", err.message); }
    return;
  }
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return;
  try {
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_urgent?key=" + encodeURIComponent(FIREBASE_API_KEY);
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: { psid: { stringValue: String(item.psid || "") }, subscriberName: { stringValue: String(item.subscriberName || "Abonné") }, category: { stringValue: String(item.category || "Captures & Paiements") }, badge: { stringValue: String(item.badge || "💳 Preuve paiement") }, messagePreview: { stringValue: String(item.messagePreview || "") }, reference: { stringValue: String(item.reference || "À vérifier") }, status: { stringValue: "En attente" }, note: { stringValue: "" }, time: { stringValue: String(item.time || getMadagascarTimeStr()) }, createdAt: { stringValue: new Date().toISOString() } } }) });
  } catch (err) { console.warn("[Firestore Urgent Error]", err.message); }
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) { for (let j = 1; j <= n; j++) { dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]); } }
  return dp[m][n];
}

function analyzeKeywordIntent(text, keywords) {
  const cleanWords = String(text || "").toLowerCase().replace(/[^a-z0-9àâäéèêëîïôöùûüç_-]+/gi, " ").split(/\s+/).filter(Boolean);
  let matchedKeyword = false;
  for (const rawKw of keywords) {
    const kw = String(rawKw || "").trim().toLowerCase();
    if (!kw) continue;
    const maxTypos = kw.length >= 7 ? 2 : kw.length >= 4 ? 1 : 0;
    for (const w of cleanWords) {
      if (w === kw || (maxTypos > 0 && Math.abs(w.length - kw.length) <= maxTypos && levenshtein(w, kw) <= maxTypos)) { matchedKeyword = true; break; }
    }
    if (matchedKeyword) break;
  }
  return { matchedKeyword, isShortKeywordOnly: matchedKeyword && cleanWords.length <= 3 };
}

function isSimpleGreetingOnly(text) {
  const clean = String(text || "").trim().toLowerCase().replace(/[!?.🙏👋😊✨,]+/g, "").trim();
  return /^(salama|salama ianao|bonjour|bonsoir|namaste|namasté|hello|hi|coucou|manao ahoana|akory|salut)(\s+(moonlight|tiavina|coach))?$/.test(clean);
}

function isResendRequest(text) {
  return /(voafafa|avereno alefa|alefa indray|aleo averina|tsy hitako intsony)/i.test(String(text || ""));
}

function isEmojiOnly(text) {
  const s = String(text || "").trim();
  if (!s) return false;
  const stripped = s.replace(/[a-zA-Z0-9àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ\s.,!?;:'"()-]/g, "").trim();
  return stripped.length > 0 && s.replace(/[\s.,!?;:'"()-]/g, "").length <= 6 && !/[a-zA-Z0-9àâäéèêëîïôöùûüç]/i.test(s);
}

function isShortAckOrClosing(text) {
  if (isEmojiOnly(text)) return true;
  const clean = String(text || "")
    .trim()
    .toLowerCase()
    .replace(/[!?.🙏👋😊✨,]+/g, "")
    .trim();
  if (!clean) return false;
  return /^(eny|eny ary|eny aryo+|eny ary tompoko|eny tompoko|ok|ok ary|ok ary e|d'accord|daccord|oui|misaotra|misaotra betsaka|merci|mirary soa|tsy maninona|non tsy maninona|tsy maintsy miverina za|tsy maintsy miverina)( (ary|e|koa|ia|za|tompoko|o+))*$/.test(clean);
}

function shouldAskOptionOnAck(text, historyText) {
  const clean = String(text || "").trim().toLowerCase().replace(/[!?.🙏👋😊✨,]+/g, "").trim();
  const isClosingOrThanks = /(misaotra|merci|mirary soa|tsy maninona|tsy maintsy miverina)/.test(clean);
  if (isClosingOrThanks) return false;
  const h = String(historyText || "").toLowerCase();
  const alreadyChoseOrPaid = /(option\s*1|option\s*2|pack complet|30\s*000|85\s*200|149\s*000|capture|référence|reference|paiement|transfert)/.test(h);
  const hasSentInfo = /(moneyfest|inscription|option|vidéo|video|sary)/.test(h);
  return hasSentInfo && !alreadyChoseOrPaid;
}

function detectPayment(text, attachments) {
  const clean = String(text || "").trim();
  const lower = clean.toLowerCase();
  const hasImage = Array.isArray(attachments) && attachments.some((a) => a && a.type === "image");
  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(clean);
  const hasPhoneNumber = /(?:\+?261|0(?:34|32|33|38))[\s.-]?\d{2}[\s.-]?\d{3}[\s.-]?\d{2}/.test(clean);
  const refMatch = clean.match(/\b(ref[\s:-]*[a-z0-9-]{4,}|[a-z0-9]{2,4}-\d{5,}|[a-z0-9]{6,}\.?\d{4,}|\d{8,16})\b/i);
  const isQuestion = /(numero|numéro|laharana|avereno|mbola tsy|ohatrinona|firy|ahoana|asiana frais|frais ve|comment\s*(on\s*)?pay|étapes?\s*(de\s*|pour\s*)?paiement|\?)/i.test(lower);
  const hasPayWords = /(vita\s*(ny\s*)?(transfert|paiement|fandoavana|mvola|orange|airtel|r[eé]servation)|voaloha|efa\s*(nandefa|nalefa|voaloha|vita|nandoa|nanao)|nandefa\s*(ny\s*)?(vola|paiement|argent|acompte|frais|reservation|réservation)|nalefa\s*(ny\s*)?(vola|paiement|argent|acompte)|j'?ai\s*(envoy[eé]|pay[eé]|fait\s*le\s*(transfert|paiement))|capture|re[çc]u|r[eé]f[eé]rence|r[eé]f\b|transaction|proof|preuve|r[eé]s?ervation|petrabola)/i.test(lower);
  if (hasImage || hasEmail || hasPhoneNumber || Boolean(refMatch) || (hasPayWords && !isQuestion)) {
    return {
      isPayment: true,
      category: hasImage || refMatch ? "Captures & Paiements" : (hasEmail || hasPhoneNumber ? "Coordonnées & Vérifications" : "Confirmations"),
      badge: hasImage ? "💳 Capture paiement" : (hasEmail || hasPhoneNumber ? "📩 Contact / Numéro" : "🧾 Référence paiement"),
      reference: refMatch ? refMatch[0].toUpperCase() : (hasEmail ? "Email" : (hasPhoneNumber ? "Numéro" : "À vérifier")),
      preview: clean || "Capture d'écran envoyée sur Messenger"
    };
  }
  return { isPayment: false };
}
async function getSubscriberProfile(psid, pageToken) {
  try {
    const res = await fetch(GRAPH_API + "/" + encodeURIComponent(psid) + "?fields=first_name,name&access_token=" + encodeURIComponent(pageToken));
    const data = await res.json();
    const fullName = data.name || data.first_name || "Ami(e)";
    return { firstName: data.first_name || fullName.split(" ")[0] || "Ami(e)", fullName };
  } catch (_) { return { firstName: "Ami(e)", fullName: "Abonné Messenger" }; }
}

async function sendSenderAction(psid, action, pageToken) {
  try { await fetch(GRAPH_API + "/me/messages?access_token=" + encodeURIComponent(pageToken), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ recipient: { id: psid }, sender_action: action }) }); } catch (_) {}
}

async function sendGraphMessage(recipient, message, pageToken, label) {
  try {
    const res = await fetch(GRAPH_API + "/me/messages?access_token=" + encodeURIComponent(pageToken), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ recipient, message }) });
    const data = await res.json();
    if (data.error) { console.error("[Meta Error - " + label + "]", JSON.stringify(data.error)); return null; }
    return data;
  } catch (err) { console.error("[Fetch Error - " + label + "]", err.message); return null; }
}

function cleanBotReplyText(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  s = s.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
  if (s.startsWith("{")) {
    try {
      const obj = JSON.parse(s);
      if (obj && typeof obj.reply === "string") return obj.reply.trim();
    } catch (_) {
      const m = s.match(/"reply"\s*:\s*"([\s\S]*?)"\s*(?:,|\}|$)/);
      if (m && m[1]) {
        try { return JSON.parse("\"" + m[1] + "\""); } catch (_) { return m[1]; }
      }
      return "";
    }
  }
  return s;
}

function sanitizeCleanReply(text) {
  let s = String(text || "").trim();
  s = s.split("mi}}}" + String.fromCharCode(47) + "asiana").join("manontany");
  s = s.replace(/hanakanana ny the toerana/gi, "hihazonana ny toerana");
  s = s.replace(/\bfanomezana\s+gaga\b/gi, "cadeaux surprises");
  s = s.replace(/\bfandoavana\b/gi, "paiement");
  s = s.replace(/\btraikefa\s+vibratoire\b/gi, "Expérience Vibratoire");
  s = s.replace(/\bEvent\b/gi, "Event");
  s = s.replace(/\bLive\b/gi, "Live");
  s = s.replace(/}}}/g, "");
  return s.trim();
}

async function sendHumanTimedText(psid, text, pageToken, label) {
  const cleanText = sanitizeCleanReply(cleanBotReplyText(text));
  if (!cleanText || cleanText.startsWith("{")) return null;
  await sendSenderAction(psid, "mark_seen", pageToken);
  await sleep(randomBetween(1100, 1800));
  await sendSenderAction(psid, "typing_on", pageToken);
  await sleep(computeTypingDelayMs(cleanText));
  const res = await sendGraphMessage({ id: psid }, { text: cleanText }, pageToken, label);
  await sendSenderAction(psid, "typing_off", pageToken);
  pushLocalHistory(psid, "bot", cleanText);
  return res;
}

async function sendCompleteSequence({ psid, firstName, fullName, eventCfg, pageToken, includeFirstMessage, cycleKey, forceResend = false }) {
  if (sendingLocks.has(cycleKey)) return false;
  if (!forceResend && informedUsers.has(cycleKey)) return false;
  sendingLocks.add(cycleKey);
  await markProspectInformed(cycleKey, fullName);
  try {
    await sendSenderAction(psid, "mark_seen", pageToken);
    await sleep(randomBetween(1100, 1800));
    if (includeFirstMessage && eventCfg.firstPrivateMessage) {
      const intro = String(eventCfg.firstPrivateMessage).replace(/\{prenom\}/gi, firstName);
      await sendSenderAction(psid, "typing_on", pageToken);
      await sleep(randomBetween(1400, 2200));
      const firstSent = await sendGraphMessage({ id: psid }, { text: intro }, pageToken, "1-Intro");
      if (!firstSent) return false;
      pushLocalHistory(psid, "bot", intro);
      await sleep(900);
    }
    const blocks = Array.isArray(eventCfg.blocks) ? eventCfg.blocks : [];
    for (const blk of blocks) {
      if (blk.type === "video" || blk.type === "image") {
        const urls = (blk.urls || []).map((u) => String(u || "").trim()).filter((u) => u.startsWith("http"));
        for (const mediaUrl of urls) {
          await sendSenderAction(psid, "typing_on", pageToken);
          await sleep(900);
          const sent = await sendGraphMessage({ id: psid }, { attachment: { type: blk.type, payload: { url: mediaUrl, is_reusable: true } } }, pageToken, "Media-" + blk.type);
          if (!sent) return false;
          await sleep(900);
        }
      } else if (blk.type === "text" && blk.text) {
        const txt = String(blk.text).replace(/\{prenom\}/gi, firstName);
        await sendSenderAction(psid, "typing_on", pageToken);
        await sleep(1200);
        await sendGraphMessage({ id: psid }, { text: txt }, pageToken, "Text-Final");
        pushLocalHistory(psid, "bot", txt);
        await sleep(700);
      }
    }
    await sendSenderAction(psid, "typing_off", pageToken);
    return true;
  } finally { sendingLocks.delete(cycleKey); }
}

function parseGeminiDecision(rawText) {
  if (!rawText) return null;
  const cleaned = String(rawText).replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && parsed.action) {
      return { ...parsed, reply: cleanBotReplyText(parsed.reply || "") };
    }
  } catch (_) {}
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]);
      if (parsed && parsed.action) {
        return { ...parsed, reply: cleanBotReplyText(parsed.reply || "") };
      }
    } catch (_) {}
  }
  if (/^ESCALADE$/i.test(cleaned)) {
    return { action: "ESCALATE_SILENT", category: "À répondre", badge: "💬 Intervention humaine", reply: "" };
  }
  const safeText = cleanBotReplyText(cleaned);
  if (!safeText || safeText.startsWith("{")) return null;
  return { action: "ANSWER_DIRECT", reply: safeText };
}

function buildFallbackDirectAnswer(text, firstName, eventCfg) {
  const progName = (eventCfg && eventCfg.name) || "MONEYFEST";
  const pdfText = String((eventCfg && eventCfg.pdfKnowledgeBase) || "");
  const lower = String(text || "").toLowerCase();
  const numMatch = pdfText.match(/(?:034|032|033|038)[\s.-]?\d{2}[\s.-]?\d{3}[\s.-]?\d{2}/g);
  const numsLine = numMatch && numMatch.length ? Array.from(new Set(numMatch)).join(" / ") : "MVola (038 32 172 61) / Airtel Money (033 17 806 20) / Orange Money (032 98 465 26)";
  if (/(afaka miresaka|miresaka ve|misy fotoana ve)/i.test(lower)) {
    return "Eny, afaka miresaka tsara isika ! Inona no tianao ho fantarina mikasika ny " + progName + " ?";
  }
  if (/(inona ny vaovao|vaovao)/i.test(lower)) {
    return "Misy ny " + progName + " atao ny 23 sy 24 Décembre 2026 (hariva, ora eto Madagasikara) miaraka amin'ny Replay. Ny 21 Décembre 2026 no faran'ny inscription ary daty farany handefasana ny ambin'ny paiement. Inona no tianao ho fantarina manokana ?";
  }
  if (/(maninona|pourquoi|mila\s+écouteurs|mila\s+ecouteurs|mila\s+casque)/i.test(lower) && /(écouteurs|ecouteurs|casque)/i.test(lower)) {
    return "Ho an'ny pratique manifestation en direct no ilàna écouteurs mba hifantohana tsara amin'ny séance.\n\nAza matahotra";
  }
  if (/(fitaovana|outils|matériel|materiel|préparer|preparer|anomana|casque|écouteurs|ecouteurs|cahier|stylo|ilaina)/.test(lower)) {
    return "Ny fitaovana ilaina dia kahie (cahier), stylo ary casque na écouteurs mba hihainoana tsara mandritra ireo Live 2 hariva.";
  }
  if (/(faran'ny\s*inscription|fin\s*d'inscription|cl[oô]ture|deadline|daty\s*farany|hatramin'ny\s*oviana)/i.test(lower)) {
    return "Ny 21 Décembre 2026 no faran'ny inscription ary daty farany handefasana ny ambin'ny paiement. Azonao atao ny mandefa acompte 30 000 Ar mialoha mba hitazonana ny toerana, dia ny 21 Décembre 2026 farafahatarany ny ambiny. Ny Live kosa dia ny 23 sy 24 Décembre 2026.";
  }
  if (/(mobile money|numéro|numero|laharana|handefa vola|handefasana vola|envoyer l'argent|mvola|airtel|orange|frais\s*de\s*transfert|frais)/i.test(lower) && !/(option\s*1|option\s*2|ohatrinona|prix|tarif)/i.test(lower)) {
    return "Ireto ny laharana handefasana ny paiement : " + numsLine + ". Anarana misoratra aminy : Valisoa Tiavina Léonard. Aza adino ny mandefa capture na référence rehefa vita ny paiement 🙏";
  }
  if (/option\s*2/i.test(lower)) {
    return "Option 2 (Pack Complet à 149 000 Ar) : fidirana feno amin'ireo 2 soirées Live MONEYFEST (23 & 24 Décembre 2026), Workbook, Replay, ary fidirana feno amin'ny Replay sy ny fitaovana avy amin'ny Atelier Déblocage Ara-bola (8 Décembre). Azonao atao ny mandefa acompte 30 000 Ar mialoha mba hitazonana ny toerana, ary ny 21 Décembre 2026 no faran'ny inscription sy daty farany handefasana ny ambin'ny paiement.";
  }
  if (/option\s*1/i.test(lower)) {
    return "Option 1 (MONEYFEST Live à 85 200 Ar) : fidirana feno amin'ireo 2 soirées Live MONEYFEST (23 & 24 Décembre 2026), Workbook, cadeaux surprises ary Replay feno. Azonao atao ny mandefa acompte 30 000 Ar mialoha mba hitazonana ny toerana, ary ny 21 Décembre 2026 no faran'ny inscription sy daty farany handefasana ny ambin'ny paiement.";
  }
  if (/(prix|ohatrinona|firy|tarif|acompte|vidiny)/i.test(lower)) {
    return "Option 1 : 85 200 Ar • Option 2 : 149 000 Ar. Azonao atao ny mandefa acompte 30 000 Ar mialoha mba hitazonana ny toerana, ary ny 21 Décembre 2026 no faran'ny inscription sy daty farany handefasana ny ambin'ny paiement.";
  }
  if (/(daty|ora|horaire|replay|rahoviana|23\s*(sy|et|&)\s*24)/i.test(lower)) {
    return "Hatao ny 23 sy 24 Décembre 2026 amin'ny ora eto Madagasikara (hariva), ary misy ny Replay raha misy fotoana tsy tratra. Ny 21 Décembre 2026 no faran'ny inscription sy daty farany handefasana ny ambin'ny paiement.";
  }
  if (/(intéressé|interesse|liana|event|money|info|momba azy|antsipiriany|programme|ianarana|hiditra)/i.test(lower)) {
    return "Ny " + progName + " dia atao ny 23 sy 24 Décembre 2026 (hariva, ora eto Madagasikara) miaraka amin'ny Replay. Ny 21 Décembre 2026 no faran'ny inscription ary daty farany handefasana ny ambin'ny paiement (acompte 30 000 Ar azo alefa mialoha). Lazao raha te hahafantatra ny Option 1 / Option 2, ny fitaovana ilaina na ny laharana paiement.";
  }
  return "Inona no tianao ho fantarina mikasika ny " + progName + " ?";
}

async function decideWithGemini({ cfg, pageObj, eventCfg, text, alreadyInformed, firstName, historyText }) {
  const raw = String(text || "").trim();
  const lower = raw.toLowerCase();
  const cleanWords = lower.replace(/[^a-z0-9àâäéèêëîïôöùûüç_-]+/gi, " ").split(/\s+/).filter(Boolean);
  const baseKeywords = Array.from(new Set((eventCfg.keywords || []).map((k) => String(k).trim()).filter(Boolean)));

  // 0. Captures, références, emails, numéros ou confirmations de paiement -> silence total + "À répondre"
  if (detectPayment(raw, []).isPayment) {
    return {
      action: "ESCALATE_SILENT",
      category: "Captures & Paiements",
      badge: "💳 Capture / Référence paiement",
      reply: ""
    };
  }

  // 1. Numéro Mobile Money / comment payer / étapes de paiement uniquement (avec intention réelle de demande de numéro/paiement)
  const isPaymentNumberQuestion =
    (/(?:mila|mangataka|omeo|alefaso|avereno|donne|donnez|envoie|envoyer|quel|quelle|quels|quelles|aiza|iza|inona|ahoana|où|ou)\s+.{0,45}(?:numéro|numero|laharana|mobile\s*money|mvola|airtel|orange)/i.test(lower) ||
     /(?:numéro|numero|laharana|mobile\s*money)\s*.{0,35}(?:paiement|handefa\s*vola|handefasana\s*vola|mvola|airtel|orange|payer|transfert|\?)/i.test(lower) ||
     /(?:handefa\s*vola|handefasana\s*vola|envoyer\s*l'argent|comment\s*(?:on\s*)?pay|étapes?\s*(?:de\s*|pour\s*)?paiement|fomba\s*fandoavana)/i.test(lower)) &&
    !/(?:efa\s*(?:nandefa|nalefa|vita|nandoa|nanao)|réservation|reservation|capture|référence|reference)/i.test(lower);
  if (isPaymentNumberQuestion) {
    const isLowoPage = Boolean(
      (pageObj && /light of the world|lowo|p_light_of_the_world/i.test(String(pageObj.name || "") + " " + String(pageObj.id || ""))) ||
      (eventCfg && /lowo|challenge 21 jours|binôme|binome/i.test(String(eventCfg.name || "") + " " + String(eventCfg.id || "")))
    );
    const lowoDefaults = {
      nums: "Orange Money : 032 57 822 43 / MVola : 034 29 920 62",
      holder: "Famenontsoa Jessie",
      ref: "Challenge 21 Jours Anti-Procrastination"
    };
    const moonlightDefaults = {
      nums: "MVola : 038 32 172 61 / Airtel Money : 033 17 806 20 / Orange Money : 032 98 465 26",
      holder: "Valisoa Tiavina Léonard",
      ref: "MONEYFEST"
    };
    const pageMm = (pageObj && (pageObj.mobileMoney || pageObj.paymentNumbers)) || "";
    const evMm = (eventCfg && (eventCfg.mobileMoney || eventCfg.paymentNumbers)) || "";
    const pdfText = String((eventCfg && eventCfg.pdfKnowledgeBase) || "");
    const numMatch = pdfText.match(/(?:034|032|033|038)[\s.-]?\d{2}[\s.-]?\d{3}[\s.-]?\d{2}/g);
    const fallbackNums = numMatch && numMatch.length ? Array.from(new Set(numMatch)).join(" / ") : "";
    const numsLine = String(pageMm || evMm || (isLowoPage ? lowoDefaults.nums : (fallbackNums || moonlightDefaults.nums))).trim();
    const holder = String((pageObj && pageObj.paymentHolder) || (eventCfg && eventCfg.paymentHolder) || (isLowoPage ? lowoDefaults.holder : moonlightDefaults.holder)).trim();
    const refLabel = String((pageObj && pageObj.paymentReference) || (eventCfg && eventCfg.paymentReference) || (isLowoPage ? lowoDefaults.ref : (eventCfg && eventCfg.name) || moonlightDefaults.ref)).trim();

    if (!numsLine) {
      return {
        action: "ESCALATE_SILENT",
        category: "À répondre",
        badge: "💳 Numéro Mobile Money à configurer",
        reply: ""
      };
    }

    const parts = ["Numéros Mobile Money : " + numsLine];
    if (holder) parts.push("Anarana misoratra aminy : " + holder);
    return {
      action: "ANSWER_DIRECT",
      reply: parts.join(". ") + "."
    };
  }

  // 2. Mots-clés (seuls ou courts) et demandes d'infos -> toujours envoyer la séquence complète (sans obliger à créer un nouvel Event)
  const kwInfo = analyzeKeywordIntent(raw, baseKeywords);
  const isKeywordTrigger = kwInfo.matchedKeyword && cleanWords.length <= 4;
  const wantsInfo = /(info\s*complet|mba\s*omeo\s*info|voafafa|avereno alefa|averinao alefa|alefa indray|aleo averina|tsy hitako|antsipiriany\s*feno|mba\s*ampahafantaro)/i.test(lower);
  if (isKeywordTrigger || wantsInfo) {
    return { action: "SEND_SEQUENCE", forceResend: true };
  }

  // 3. Tout le reste -> escalade silencieuse vers l'humain
  return {
    action: "ESCALATE_SILENT",
    category: "À répondre",
    badge: "💬 Intervention humaine",
    reply: ""
  };
}
async function evaluateAndRespond({ pageId, senderId, token, combinedText, hasAttachments }) {
  const cfg = await getLiveConfig();
  if (cfg.botEnabled === false) return "disabled";
  const pagesArr = Array.isArray(cfg.pages) ? cfg.pages : Object.values(cfg.pages || {});
  const pageObj = pagesArr.find((p) => p && (String(p.pageId) === String(pageId) || String(p.id) === String(pageId))) || null;
  const activeEvents = resolveActiveEvents(cfg, pageId);
  const matchedEv = matchEventByKeywords(combinedText, activeEvents);
  const foreignMatch = !matchedEv ? isForeignEventKeywordMatch(cfg, pageObj, pageId, combinedText) : null;
  const profile = await getSubscriberProfile(senderId, token);

  // Strict cross-page isolation: if the keyword belongs to ANOTHER page's event, block reply and send to "À répondre"
  if (foreignMatch) {
    console.log("[Cross-Page BLOCK]", { pageId, pageName: pageObj && pageObj.name, foreignEvent: foreignMatch.name, text: combinedText });
    pausedSubscribers.add(senderId);
    await pushUrgentToFirestore({
      psid: senderId,
      subscriberName: profile.fullName,
      category: "À répondre",
      badge: "🚫 Mot-clé d'une autre page (" + (foreignMatch.name || "Autre page") + ")",
      messagePreview: combinedText || "[Message bloqué — autre page]",
      reference: "Intervention humaine",
      time: getMadagascarTimeStr()
    });
    return "blocked_foreign_page";
  }

  if (!activeEvents.length) return "no_active_event";
  const eventCfg = matchedEv || activeEvents[0];
  if (!eventCfg) return "no_matched_event";
  const cycleKey = (eventCfg.eventCycleId || eventCfg.id || "ev") + ":" + senderId;
  const alreadyInformed = await getFirestoreProspectState(cycleKey);
  pushLocalHistory(senderId, "user", combinedText || "[Pièce jointe]");
  const pay = detectPayment(combinedText, hasAttachments ? [{ type: "image" }] : []);
  if (hasAttachments || pay.isPayment) {
    pausedSubscribers.add(senderId);
    await pushUrgentToFirestore({
      psid: senderId,
      subscriberName: profile.fullName,
      category: pay.category || "Captures & Paiements",
      badge: pay.badge || "💳 Capture paiement",
      messagePreview: pay.preview || combinedText || "[Capture d'écran envoyée sur Messenger]",
      reference: pay.reference || "À vérifier",
      time: getMadagascarTimeStr()
    });
    return "escalated";
  }
  const kwInfo = analyzeKeywordIntent(combinedText, eventCfg.keywords || []);
  const isEventQuestion = /(option|vidéo|video|fitaovana|outils|matériel|materiel|préparer|preparer|casque|écouteurs|ecouteurs|cahier|stylo|mvola|airtel|orange|mobile money|envoyer l'argent|handefa vola|numero|numéro|laharana|frais|replay|daty|ora|horaire|ianarana|manifeste|moneyfest|intéressé|interesse|liana|event|info|momba azy|voafafa|avereno|prix|ohatrinona|firy|tarif|acompte|30\s*000|85\s*200|149\s*000|\?)/i.test(String(combinedText || ""));
  if (cfg.humanTakeover && pausedSubscribers.has(senderId) && !kwInfo.matchedKeyword && !isEventQuestion) {
    return "paused";
  }
  pausedSubscribers.delete(senderId);
  const historyText = await fetchConversationContext(pageId, senderId, token);
  const decision = await decideWithGemini({ cfg, pageObj, eventCfg, text: combinedText, alreadyInformed, firstName: profile.firstName, historyText });
  if (decision.action === "SHORT_ACK_ONCE") {
    const prevCount = shortAckCounts.get(senderId) || 0;
    if (prevCount >= 1) {
      return "silent_ack_stop";
    }
    shortAckCounts.set(senderId, prevCount + 1);
    await sendHumanTimedText(senderId, decision.reply || "🙏", token, "Ack-Once");
    return "replied";
  }
  shortAckCounts.delete(senderId);
  if (decision.action === "SEND_SEQUENCE") {
    await sendCompleteSequence({ psid: senderId, firstName: profile.firstName, fullName: profile.fullName, eventCfg, pageToken: token, includeFirstMessage: true, cycleKey, forceResend: Boolean(decision.forceResend) });
    return "replied";
  } else if (decision.action === "ANSWER_DIRECT") {
    if (decision.reply) await sendHumanTimedText(senderId, decision.reply, token, "AI-Live");
    return "replied";
  } else if (decision.action === "REMIND_ABOVE") {
    const fallbackAns = decision.reply || buildFallbackDirectAnswer(combinedText, profile.firstName, eventCfg);
    await sendHumanTimedText(senderId, fallbackAns, token, "AI-Direct-Override");
    return "replied";
  } else {
    if (decision.action === "ESCALATE_WITH_REPLY" && decision.reply) await sendHumanTimedText(senderId, decision.reply, token, "Pending-Reg");
    pausedSubscribers.add(senderId);
    await pushUrgentToFirestore({ psid: senderId, subscriberName: profile.fullName, category: decision.category || "À répondre", badge: decision.badge || "💬 Intervention humaine", messagePreview: combinedText || "[Message à vérifier]", reference: "À vérifier", time: getMadagascarTimeStr() });
    return "escalated";
  }
}

async function processBufferedMessages({ pageId, senderId, token }) {
  const bufKey = pageId + ":" + senderId;
  const entry = messageBuffers.get(bufKey);
  if (!entry) return;
  messageBuffers.delete(bufKey);
  const combinedText = entry.texts.join("\n").trim();
  const hasAttachments = entry.hasAttachments;
  if (!combinedText && !hasAttachments) return;
  return enqueueForUser(senderId, () => evaluateAndRespond({ pageId, senderId, token, combinedText, hasAttachments }));
}

app.get("/", (req, res) => res.status(200).json({ status: "online", version: "3.1-server-test-madagascar", madagascarTime: getMadagascarTimeStr() }));

app.post("/api/test-meta", async (req, res) => {
  const { token, pageId } = req.body || {};
  if (!token) return res.json({ ok: false, text: "Token manquant." });
  try {
    const url = GRAPH_API + "/" + encodeURIComponent(pageId || "me") + "?fields=id,name&access_token=" + encodeURIComponent(token);
    const r = await fetch(url);
    const d = await r.json();
    if (d && d.id) return res.json({ ok: true, text: "Jeton valide pour « " + (d.name || pageId) + " » (ID : " + d.id + ") ✓" });
    return res.json({ ok: false, text: "Meta (" + ((d && d.error && d.error.code) || r.status) + ") : " + ((d && d.error && d.error.message) || "Invalide") });
  } catch (e) { return res.json({ ok: false, text: "Erreur serveur : " + e.message }); }
});

app.post("/api/test-gemini", async (req, res) => {
  const apiKey = String((req.body && req.body.apiKey) || "").trim();
  const model = String((req.body && req.body.model) || "gemini-3.5-flash-lite").trim();
  if (!apiKey) return res.json({ ok: false, text: "Clé API Gemini manquante." });
  try {
    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey);
    const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: "Réponds uniquement: OK" }] }] }) });
    const raw = await r.text();
    let d = {};
    try { d = JSON.parse(raw); } catch (_) { return res.json({ ok: false, text: model + " — Réponse non-JSON de Google (HTTP " + r.status + ")" }); }
    const txt = d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text;
    if (txt) return res.json({ ok: true, text: model + " opérationnel : " + txt.trim() + " ✓" });
    return res.json({ ok: false, text: model + " : " + ((d && d.error && d.error.message) || ("Erreur HTTP " + r.status)) });
  } catch (e) { return res.json({ ok: false, text: model + " — Erreur serveur : " + e.message }); }
});

app.post("/api/resume-subscriber", async (req, res) => {
  const { psid, messagePreview } = req.body || {};
  if (psid) {
    const cleanPsid = String(psid);
    pausedSubscribers.delete(cleanPsid);
    const cfg = await getLiveConfig();
    const pageObj = (cfg.pages || []).find((p) => p.active && p.accessToken) || (cfg.pages || [])[0];
    if (pageObj && pageObj.accessToken && messagePreview) {
      enqueueForUser(cleanPsid, () => evaluateAndRespond({ pageId: pageObj.pageId, senderId: cleanPsid, token: pageObj.accessToken, combinedText: String(messagePreview), hasAttachments: false }));
    }
  }
  res.json({ ok: true });
});

app.get("/webhook/meta", async (req, res) => {
  const cfg = await getLiveConfig();
  if (req.query["hub.mode"] === "subscribe" && req.query["hub.verify_token"] === cfg.verifyToken) return res.status(200).send(req.query["hub.challenge"]);
  return res.sendStatus(403);
});

app.post("/webhook/meta", async (req, res) => {
  if (req.body.object !== "page") return res.sendStatus(404);
  res.status(200).send("EVENT_RECEIVED");
  const cfg = await getLiveConfig();
  if (cfg.botEnabled === false) return;
  for (const entry of req.body.entry || []) {
    const pageId = entry.id;
    const activeEvents = resolveActiveEvents(cfg, pageId);
    const eventCfg = activeEvents[0] || null;
    const pagesArr = Array.isArray(cfg.pages) ? cfg.pages : Object.values(cfg.pages || {});
    const pageObj = pagesArr.find((p) => p && (String(p.pageId) === String(pageId) || String(p.id) === String(pageId)));
    console.log("[Webhook]", {
      pageId,
      pageFound: Boolean(pageObj),
      pageActive: Boolean(pageObj && pageObj.active),
      hasToken: Boolean(pageObj && pageObj.accessToken),
      activeEventsCount: activeEvents.length,
      firstEvent: eventCfg ? eventCfg.name : null
    });
    if (!pageObj || !pageObj.active || !pageObj.accessToken || !eventCfg) {
      console.log("[Webhook SKIP]", { pageId, reason: !pageObj ? "page_not_found" : (!pageObj.active ? "page_inactive" : (!pageObj.accessToken ? "missing_token" : "no_active_event")) });
      continue;
    }
    const token = pageObj.accessToken;
    for (const change of entry.changes || []) {
      if (change.field === "feed" && change.value && change.value.item === "comment" && change.value.verb === "add") {
        const val = change.value;
        const senderId = val.from && val.from.id;
        if (!senderId || senderId === pageId) continue;
        const commentEv = matchEventByKeywords(String(val.message || ""), activeEvents);
        if (!commentEv) continue;
        const firstName = ((val.from && val.from.name) || "Ami(e)").split(" ")[0];
        const pubReply = String(commentEv.publicCommentReply || "").replace(/\{prenom\}/gi, firstName);
        if (commentEv.enablePublicCommentReply !== false && pubReply) {
          await fetch(GRAPH_API + "/" + encodeURIComponent(val.comment_id) + "/comments?access_token=" + encodeURIComponent(token), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: pubReply }) }).catch(() => {});
        }
        const intro = String(commentEv.firstPrivateMessage || "").replace(/\{prenom\}/gi, firstName);
        const qrLabel = String(commentEv.quickReplyLabel || "Recevoir la suite ✨").slice(0, 20);
        const replyData = await sendGraphMessage({ comment_id: val.comment_id }, { text: intro, quick_replies: [{ content_type: "text", title: qrLabel, payload: "MOONLIGHT_CONTINUE_SEQ:" + (commentEv.id || "") }] }, token, "Comment-PrivateReply");
        if (replyData && replyData.recipient_id) pendingCommentReplies.set(replyData.recipient_id, commentEv.id || true);
      }
    }
    for (const event of entry.messaging || []) {
      const senderId = event.sender && event.sender.id;
      const recipientId = event.recipient && event.recipient.id;
      if (event.message && event.message.is_echo) {
        if (recipientId && recipientId !== pageId && !event.message.app_id) {
          if (!pausedSubscribers.has(recipientId)) {
            shortAckCounts.delete(recipientId);
            const cycleKey = (eventCfg.eventCycleId || eventCfg.id || "ev") + ":" + recipientId;
            const already = await getFirestoreProspectState(cycleKey);
            if (!already && !echoAttemptedUsers.has(cycleKey) && !sendingLocks.has(cycleKey)) {
              echoAttemptedUsers.add(cycleKey);
              const prof = await getSubscriberProfile(recipientId, token);
              enqueueForUser(recipientId, () => sendCompleteSequence({ psid: recipientId, firstName: prof.firstName, fullName: prof.fullName, eventCfg, pageToken: token, includeFirstMessage: true, cycleKey }));
            }
          }
        }
        continue;
      }
      if (!senderId || senderId === pageId || (!event.message && !event.postback)) continue;
      const text = (event.message && event.message.text) || (event.postback && event.postback.title) || "";
      const attachments = (event.message && event.message.attachments) || [];
      const qrPayload = (event.message && event.message.quick_reply && event.message.quick_reply.payload) || "";
      if (pendingCommentReplies.has(senderId) || qrPayload.startsWith("MOONLIGHT_CONTINUE_SEQ")) {
        const storedEvId = pendingCommentReplies.get(senderId);
        pendingCommentReplies.delete(senderId);
        const payloadEvId = qrPayload.includes(":") ? qrPayload.split(":")[1] : "";
        const targetEvId = payloadEvId || (typeof storedEvId === "string" ? storedEvId : "");
        const targetEv = (targetEvId && cfg.programs && cfg.programs[targetEvId]) ? cfg.programs[targetEvId] : eventCfg;
        const profile = await getSubscriberProfile(senderId, token);
        const cycleKey = (targetEv.eventCycleId || targetEv.id || "ev") + ":" + senderId;
        enqueueForUser(senderId, () => sendCompleteSequence({ psid: senderId, firstName: profile.firstName, fullName: profile.fullName, eventCfg: targetEv, pageToken: token, includeFirstMessage: false, cycleKey }));
        continue;
      }
      const bufKey = pageId + ":" + senderId;
      const existing = messageBuffers.get(bufKey);
      if (existing) {
        clearTimeout(existing.timer);
        if (text) existing.texts.push(text);
        if (attachments.length > 0) existing.hasAttachments = true;
        existing.timer = setTimeout(() => processBufferedMessages({ pageId, senderId, token }), 3000);
      } else {
        const timer = setTimeout(() => processBufferedMessages({ pageId, senderId, token }), 3000);
        messageBuffers.set(bufKey, { texts: text ? [text] : [], hasAttachments: attachments.length > 0, timer });
      }
    }
  }
});

app.listen(PORT, () => console.log("🌙 Moonlight Autonomous Bot v3.1 actif sur le port " + PORT));
