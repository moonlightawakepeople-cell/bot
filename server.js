/**
 * Moonlight Messenger Bot — Serveur Webhook Permanent (Live-Sync Firestore)
 * Node.js 18+ • Dépendance unique : express
 * Ce fichier lit automatiquement tes dernières modifications dans Firebase Firestore.
 */
const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 10000;
const GRAPH_API = 'https://graph.facebook.com/v21.0';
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
      "id": "p_academy",
      "name": "Moonlight Montorium Académie",
      "pageId": "716369475129775",
      "active": true,
      "accessToken": "EAAOVcUtfjYIBTFNiSHZAj7QAeMdcfC21faThVX7JCR4vPN7tnaYKCdZBG4Q6Gxex6LtYGdl7sNv7tp7voQOnxNTelxuG2z3FGVOTgsPqSsFC3xIIeqH5LgPH4CiNFTssXAi8697wpPfsR9uQmMQZCLlJwT6XZClYWA8qdy93woVrQKXZAy8pLIOUoSPPYuoSlwapfXIZCX0uOoZAZBUL1qUpfgZDZD"
    },
    {
      "id": "p_transcendence",
      "name": "Moonlight Transcendance",
      "pageId": "824238644100303",
      "active": false,
      "accessToken": ""
    }
  ],
  "eventConfig": {
    "id": "ev_main",
    "keywords": [
      "VOLA",
      "MONEY",
      "MONE",
      "MONEYFEFST",
      "MONEFEST"
    ],
    "enablePublicCommentReply": true,
    "publicCommentReply": "Namasté {prenom} 🙏✨ Misy informations nalefako message privé anao fa jereo vetivety ary e.",
    "firstPrivateMessage": "Namasté {prenom} 🙏\nMiarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST. \n\n🌃 2 soirées immersives pour calibrer ta Fréquence de Vibration sur l'Abondance 💰 💰 💰 \n\n🔴 Live Manifestation Matanjaka indrindra sy Fampianarana HAUT NIVEAU momba ny Vola sy Manifestation hiarahana farany @ity taona ity. \n\nFandaharam-potoana : \n\n🗓️ 23 Décembre 19h30 : Fianarana ÉNERGIE DE L'ARGENT, LOIS DE L'ABONDANCE, ary indrindra MANIFESTATION QUANTIQUE. \n\n🗓️ 24 Décembre 20h30 : Pratique guidée - SOIN VIBRATOIRE MULTIDIMENSIONNEL \nManifestation Spéciale VOLA sy ABONDANCE no atao eto.\n\n🔴 Voafetra ny toerana ! \n\nN.B : Raha mbola tsy naharaka ilay Atelier DÉBLOCAGE Ara-bola koa ianao dia mbola afaka mahazo accès miaraka @MONEYFEST. \n\nJereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana",
    "quickReplyLabel": "Recevoir la suite ✨",
    "antiDuplicateMessage": "Salama {prenom} ! Efa nalefako teto ambony ny antsipiriany rehetra momba ny événement 😊 Azonao jerena ny hafatra farany eto ambony azafady.",
    "mainInstruction": "Tu es l'assistant officiel de Moonlight Montorium Académie. Réponds en malgache naturel avec les termes clés en français. Si le message est hors-sujet, renvoie IGNORER.",
    "blocks": [
      {
        "id": "blk_video_1",
        "type": "video",
        "label": "Vidéo de présentation (≤ 25 Mo)",
        "text": "",
        "urls": [
          "blob:https://5rdzkis1jmutm4c3qd9nphaxod1p9pfndftkv543q2sqrjvw32-h1039199418.scf.usercontent.goog/9352dad3-0b53-4c95-b25d-ae91df2f30a1"
        ]
      },
      {
        "id": "blk_img_1",
        "type": "image",
        "label": "2 Images (Programme & Tarifs)",
        "text": "",
        "urls": [
          "blob:https://5rdzkis1jmutm4c3qd9nphaxod1p9pfndftkv543q2sqrjvw32-h1039199418.scf.usercontent.goog/3430cbf7-d212-452b-8074-69316022e136"
        ]
      },
      {
        "id": "blk_text_final",
        "type": "image",
        "label": "Dernier petit message",
        "text": "Raha vonona hisoratra anarana ianao {prenom}, alefaso eto ny capture d'écran na ny référence Mobile Money rehefa vita ny transfert 🙏",
        "urls": [
          "blob:https://5rdzkis1jmutm4c3qd9nphaxod1p9pfndftkv543q2sqrjvw32-h1039199418.scf.usercontent.goog/ce26ed20-5576-495d-ab76-0edbfc95a8be"
        ]
      },
      {
        "id": "blk_1797257967092",
        "type": "text",
        "label": "Bloc supplémentaire",
        "text": "Namasté {prenom} 🙏 efa nalefako aminao ireo ambony ireo daholo ny information rehetra, azonao jerena manomboka any ambony.\n\nAraho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao. \nAnatin'ny sary indray ny numéro hanaovana paiement ka aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao. \n\nAza misalasala raha manana Question ianao. \nMirary soa dia Tongasoa eto amin'ny MONEYFEST 💰💰💰 🧲",
        "urls": []
      }
    ]
  }
};

const pausedSubscribers = new Set();
const informedUsers = new Set();
const pendingCommentReplies = new Map();

let cachedConfig = FALLBACK_CONFIG;
let lastConfigFetchMs = 0;
let lastConfigSyncIso = null;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getLiveConfig() {
  const now = Date.now();
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return cachedConfig;
  if (now - lastConfigFetchMs < 10000) return cachedConfig;
  lastConfigFetchMs = now;
  try {
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_bot/config?key=" + encodeURIComponent(FIREBASE_API_KEY);
    const res = await fetch(url);
    if (!res.ok) {
      console.warn("[Firestore Config] HTTP " + res.status + " — utilisation du cache.");
      return cachedConfig;
    }
    const data = await res.json();
    const rawJson = data && data.fields && data.fields.payloadJson && data.fields.payloadJson.stringValue;
    if (rawJson) {
      const parsed = JSON.parse(rawJson);
      cachedConfig = { ...FALLBACK_CONFIG, ...parsed };
      lastConfigSyncIso = (data.fields.updatedAt && data.fields.updatedAt.stringValue) || new Date().toISOString();
      console.log("[Firestore Sync OK] Config live chargée (" + lastConfigSyncIso + ")");
    }
  } catch (err) {
    console.warn("[Firestore Sync Warning]", err.message);
  }
  return cachedConfig;
}

async function pushUrgentToFirestore(item) {
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return;
  try {
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_urgent?key=" + encodeURIComponent(FIREBASE_API_KEY);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          subscriberName: { stringValue: String(item.subscriberName || "Abonné") },
          category: { stringValue: String(item.category || "Captures & Paiements") },
          badge: { stringValue: String(item.badge || "💳 Preuve paiement") },
          messagePreview: { stringValue: String(item.messagePreview || "") },
          reference: { stringValue: String(item.reference || "À vérifier") },
          status: { stringValue: "En attente" },
          note: { stringValue: "" },
          time: { stringValue: String(item.time || "") },
          createdAt: { stringValue: new Date().toISOString() }
        }
      })
    });
    if (res.ok) {
      console.log("[Firestore Urgent OK] Ajouté dans À répondre pour " + item.subscriberName);
    } else {
      console.warn("[Firestore Urgent HTTP " + res.status + "] Vérifie les règles Firestore.");
    }
  } catch (err) {
    console.warn("[Firestore Urgent Error]", err.message);
  }
}

function detectPayment(text, attachments) {
  const clean = String(text || '').trim();
  const hasImage = Array.isArray(attachments) && attachments.some((a) => a && a.type === "image");
  const refMatch = clean.match(/\b(ref[\s:-]*[a-z0-9-]{4,}|[a-z0-9]{2,4}-\d{5,}|\d{8,14})\b/i);
  const hasWords = /(mvola|orange\s*money|airtel|pay[eé]|paiement|virement|transfert|transac|capture|re[çc]u|r[eé]f[eé]rence|r[eé]f\b|confirmation|inscription|\bar\b|ariary)/i.test(clean);
  if (hasImage || hasWords || Boolean(refMatch)) {
    return {
      isPayment: true,
      category: hasImage || refMatch ? "Captures & Paiements" : "Confirmations",
      badge: hasImage ? "💳 Capture paiement" : "🧾 Référence paiement",
      reference: refMatch ? refMatch[0].toUpperCase() : 'À vérifier',
      preview: clean || "Capture d'écran envoyée sur Messenger"
    };
  }
  return { isPayment: false };
}

async function getSubscriberProfile(psid, pageToken) {
  try {
    const url = GRAPH_API + "/" + encodeURIComponent(psid) + "?fields=first_name,name&access_token=" + encodeURIComponent(pageToken);
    const res = await fetch(url);
    const data = await res.json();
    const fullName = data.name || data.first_name || "Ami(e)";
    const firstName = data.first_name || fullName.split(" ")[0] || "Ami(e)";
    return { firstName, fullName };
  } catch (_) {
    return { firstName: "Ami(e)", fullName: "Abonné Messenger" };
  }
}

async function sendGraphMessage(recipient, message, pageToken, label) {
  try {
    const res = await fetch(GRAPH_API + "/me/messages?access_token=" + encodeURIComponent(pageToken), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipient, message })
    });
    const data = await res.json();
    if (data.error) {
      console.error("[Meta Error - " + label + "]", JSON.stringify(data.error));
      return null;
    }
    console.log("[Meta OK - " + label + "] envoyé.");
    return data;
  } catch (err) {
    console.error("[Fetch Error - " + label + "]", err.message);
    return null;
  }
}

async function sendCompleteSequence({ psid, firstName, eventCfg, pageToken, includeFirstMessage }) {
  if (includeFirstMessage && eventCfg.firstPrivateMessage) {
    const intro = String(eventCfg.firstPrivateMessage).replace(/\{prenom\}/gi, firstName);
    await sendGraphMessage({ id: psid }, { text: intro }, pageToken, "1-Intro");
    await sleep(1200);
  }
  const blocks = Array.isArray(eventCfg.blocks) ? eventCfg.blocks : [];
  for (const blk of blocks) {
    if (blk.type === "video" || blk.type === "image") {
      const urls = (blk.urls || []).map((u) => String(u || "").trim()).filter((u) => u.startsWith("http"));
      for (const mediaUrl of urls) {
        const sent = await sendGraphMessage(
          { id: psid },
          { attachment: { type: blk.type, payload: { url: mediaUrl, is_reusable: true } } },
          pageToken,
          "Media-" + blk.type
        );
        if (!sent) {
          console.error("[Media Failed] Vérifie que le lien est public et <= 25 Mo :", mediaUrl);
        }
        await sleep(1200);
      }
    } else if (blk.type === "text" && blk.text) {
      const txt = String(blk.text).replace(/\{prenom\}/gi, firstName);
      await sendGraphMessage({ id: psid }, { text: txt }, pageToken, "Text-Final");
      await sleep(1200);
    }
  }
  informedUsers.add((eventCfg.id || "ev_main") + ":" + psid);
}

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    firestoreSync: Boolean(FIREBASE_PROJECT_ID && FIREBASE_API_KEY),
    lastConfigSync: lastConfigSyncIso
  });
});

app.get('/webhook/meta', async (req, res) => {
  const cfg = await getLiveConfig();
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === cfg.verifyToken) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

app.post('/webhook/meta', async (req, res) => {
  const body = req.body;
  if (body.object !== 'page') return res.sendStatus(404);
  res.status(200).send('EVENT_RECEIVED');

  const cfg = await getLiveConfig();
  if (cfg.botEnabled === false) return;
  const eventCfg = cfg.eventConfig || {};
  const keywords = (eventCfg.keywords || []).map((k) => String(k).trim().toLowerCase()).filter(Boolean);

  for (const entry of body.entry || []) {
    const pageId = entry.id;
    const pageObj = (cfg.pages || []).find((p) => p.pageId === pageId) || (cfg.pages || [])[0];
    if (!pageObj || !pageObj.active || !pageObj.accessToken) continue;
    const token = pageObj.accessToken;

    // 1. Commentaires (feed)
    for (const change of entry.changes || []) {
      if (change.field === 'feed' && change.value && change.value.item === 'comment' && change.value.verb === 'add') {
        const val = change.value;
        const senderId = val.from && val.from.id;
        console.log("[Commentaire reçu] page=" + pageId + " from=" + senderId + " (" + ((val.from && val.from.name) || "Inconnu") + ") msg=" + JSON.stringify(val.message || ""));
        if (!senderId || senderId === pageId) {
          console.log("[Commentaire ignoré] Publié par la Page elle-même.");
          continue;
        }
        const msg = String(val.message || "");
        if (keywords.length && !keywords.some((kw) => msg.toLowerCase().includes(kw))) {
          console.log("[Commentaire ignoré] Aucun mot-clé détecté.");
          continue;
        }
        const firstName = ((val.from && val.from.name) || "Ami(e)").split(" ")[0];
        const pubReply = String(eventCfg.publicCommentReply || "").replace(/\{prenom\}/gi, firstName);
        if (eventCfg.enablePublicCommentReply !== false && pubReply) {
          await fetch(GRAPH_API + "/" + encodeURIComponent(val.comment_id) + "/comments?access_token=" + encodeURIComponent(token), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: pubReply })
          }).catch((e) => console.error("[Comment Reply Error]", e.message));
        }
        const intro = String(eventCfg.firstPrivateMessage || "").replace(/\{prenom\}/gi, firstName);
        const qrLabel = String(eventCfg.quickReplyLabel || "Recevoir la suite ✨").slice(0, 20);
        const replyData = await sendGraphMessage(
          { comment_id: val.comment_id },
          { text: intro, quick_replies: [{ content_type: "text", title: qrLabel, payload: "MOONLIGHT_CONTINUE_SEQ" }] },
          token,
          "Comment-PrivateReply"
        );
        if (replyData && replyData.recipient_id) {
          pendingCommentReplies.set(replyData.recipient_id, true);
        }
      }
    }

    // 2. Messages privés Messenger
    for (const event of entry.messaging || []) {
      const senderId = event.sender && event.sender.id;
      const recipientId = event.recipient && event.recipient.id;

      if (event.message && event.message.is_echo) {
        if (recipientId && cfg.humanTakeover && !event.message.app_id) {
          pausedSubscribers.add(recipientId);
        }
        continue;
      }

      if (event.delivery && senderId && pendingCommentReplies.has(senderId)) {
        pendingCommentReplies.delete(senderId);
        const prof = await getSubscriberProfile(senderId, token);
        await sendCompleteSequence({ psid: senderId, firstName: prof.firstName, eventCfg, pageToken: token, includeFirstMessage: false });
        continue;
      }

      if (!senderId || (!event.message && !event.postback)) continue;

      const text = (event.message && event.message.text) || (event.postback && event.postback.title) || "";
      const attachments = (event.message && event.message.attachments) || [];
      const profile = await getSubscriberProfile(senderId, token);

      if (pendingCommentReplies.has(senderId) || (event.message && event.message.quick_reply && event.message.quick_reply.payload === "MOONLIGHT_CONTINUE_SEQ")) {
        pendingCommentReplies.delete(senderId);
        await sendCompleteSequence({ psid: senderId, firstName: profile.firstName, eventCfg, pageToken: token, includeFirstMessage: false });
        continue;
      }

      // MODE SILENCIEUX : Preuve de paiement / référence -> Firestore À répondre SANS réponse auto
      const pay = detectPayment(text, attachments);
      if (pay.isPayment) {
        pausedSubscribers.add(senderId);
        console.log("[Mode Silencieux] Preuve détectée pour " + profile.fullName + " (" + pay.reference + ")");
        await pushUrgentToFirestore({
          subscriberName: profile.fullName,
          category: pay.category,
          badge: pay.badge,
          messagePreview: pay.preview,
          reference: pay.reference,
          time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
        });
        continue;
      }

      if (cfg.humanTakeover && pausedSubscribers.has(senderId)) continue;

      if (keywords.some((kw) => text.toLowerCase().includes(kw))) {
        const subKey = (eventCfg.id || "ev_main") + ":" + senderId;
        if (cfg.antiRedundancy && informedUsers.has(subKey)) {
          const dupMsg = String(eventCfg.antiDuplicateMessage || "").replace(/\{prenom\}/gi, profile.firstName);
          if (dupMsg) await sendGraphMessage({ id: senderId }, { text: dupMsg }, token, "Anti-Duplicate");
          continue;
        }
        await sendCompleteSequence({ psid: senderId, firstName: profile.firstName, eventCfg, pageToken: token, includeFirstMessage: true });
      }
    }
  }
});

app.listen(PORT, () => console.log("🌙 Moonlight Messenger Webhook (Live-Sync Firestore) actif sur le port " + PORT));