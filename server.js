/**
 * MOONLIGHT MESSENGER BOT — WEBHOOK SERVER (Node.js 18+ / Express)
 * Syncs live with Firestore (project: bard-frontend)
 * Handles:
 *  - GET /webhook/meta (Meta Webhook Verification)
 *  - POST /webhook/meta (Feed Comments -> 1st DM, Quick Replies, Deliveries, Echoes)
 *  - Automatic VIP / Payment Screenshot / Urgent Question detection -> "À répondre" tab
 */

const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const GRAPH_API = 'https://graph.facebook.com/v21.0';
const FIRESTORE_PROJECT = 'bard-frontend';
const APP_ID = 'c_2d4121b09f2d69d1_moonlight-messenger-bot.jsx-83';
const OWNER_UID = '18059621035810885284';

// Fallback config baked at download time (overridden in real-time by Firestore)
const FALLBACK_CONFIG = {
  "verifyToken": "moonlight_verify_p_test",
  "pages": [
    {
      "id": "716369475129775",
      "name": "Moonlight Montorium Académie",
      "active": true,
      "pageAccessToken": "EAAOVcUtfjYIBTFNiSHZAj7QAeMdcfC21faThVX7JCR4vPN7tnaYKCdZBG4Q6Gxex6LtYGdl7sNv7tp7voQOnxNTelxuG2z3FGVOTgsPqSsFC3xIIeqH5LgPH4CiNFTssXAi8697wpPfsR9uQmMQZCLlJwT6XZClYWA8qdy93woVrQKXZAy8pLIOUoSPPYuoSlwapfXIZCX0uOoZAZBUL1qUpfgZDZD"
    },
    {
      "id": "824238644100303",
      "name": "Moonlight Transcendence",
      "active": false,
      "pageAccessToken": ""
    }
  ],
  "keywords": [
    "MONEY",
    "MONE",
    "MONEYFEST",
    "VOLA"
  ],
  "publicCommentReply": "Namasté {prenom} 🙏 ! Nandefasako message ianao fa jereo vetivety anie mba hahazoanao ny détails rehetra.",
  "firstPrivateMessage": "Namasté {prenom} 🙏\nMiarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST. \n\n🌃 2 soirées immersives pour calibrer ta Fréquence de Vibration sur l'Abondance 💰 💰 💰 \n\n🔴 Live Manifestation Matanjaka indrindra sy Fampianarana HAUT NIVEAU momba ny Vola sy Manifestation hiarahana farany @ity taona ity. \n\nFandaharam-potoana : \n\n🗓️ 23 Décembre 19h30 : Fianarana ÉNERGIE DE L'ARGENT, LOIS DE L'ABONDANCE, ary indrindra MANIFESTATION QUANTIQUE. \n\n🗓️ 24 Décembre 20h30 : Pratique guidée - SOIN VIBRATOIRE MULTIDIMENSIONNEL \nManifestation Spéciale VOLA sy ABONDANCE no atao eto.\n\n🔴 Voafetra ny toerana ! \n\nN.B : Raha mbola tsy naharaka ilay Atelier DÉBLOCAGE Ara-bola koa ianao dia mbola afaka mahazo accès miaraka @MONEYFEST. \n\nJereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana",
  "quickReplyLabel": "📩 Recevoir la vidéo & infos",
  "blocks": [
    {
      "id": "blk_vid_1797248913980",
      "type": "video",
      "label": "Vidéo de présentation",
      "url": "",
      "text": ""
    },
    {
      "id": "blk_img1_1797248913980",
      "type": "image",
      "label": "Image 1 (Programme)",
      "url": "",
      "text": ""
    },
    {
      "id": "blk_img2_1797248913980",
      "type": "image",
      "label": "Image 2 (Tarifs & Inscription)",
      "url": "",
      "text": ""
    },
    {
      "id": "blk_txt_1797248913980",
      "type": "text",
      "label": "Petit texte final",
      "url": "",
      "text": "Araho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao. \n\nAnatin'ny sary indray ny numéro hanaovana paiement ka aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao. \n\nAza misalasala raha manana Question ianao. \n\nMirary soa dia Tongasoa eto amin'ny MONEYFEST 💰💰💰 🧲"
    }
  ],
  "humanTakeover": true,
  "antiRedundancy": true
};

// In-memory state for rapid anti-redundancy & human takeover checks
const deliveredUsers = new Set();
const pausedForHumanUsers = new Set();
const awaitingPackUsers = new Set();

// ============================================================================
// FIRESTORE REST HELPERS (NO EXTRA SDK DEPENDENCIES NEEDED)
// ============================================================================
function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map(fromFirestoreValue);
  }
  if ('mapValue' in val) {
    const obj = {};
    const fields = val.mapValue.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      obj[k] = fromFirestoreValue(v);
    }
    return obj;
  }
  return null;
}

function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'string') return { stringValue: val };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(toFirestoreValue) } };
  }
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

async function fetchLiveConfig() {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents/artifacts/${APP_ID}/public/data/bot_configs/main`;
    const res = await fetch(url);
    if (!res.ok) {
      console.log('[Firestore] Using fallback config (status:', res.status, ')');
      return FALLBACK_CONFIG;
    }
    const json = await res.json();
    if (!json.fields) return FALLBACK_CONFIG;
    const parsed = fromFirestoreValue({ mapValue: { fields: json.fields } });
    return { ...FALLBACK_CONFIG, ...parsed };
  } catch (err) {
    console.error('[Firestore] Read error, using fallback:', err.message);
    return FALLBACK_CONFIG;
  }
}

async function createPriorityLead(leadData) {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents/artifacts/${APP_ID}/public/data/priority_leads`;
    const fields = {};
    for (const [k, v] of Object.entries(leadData)) {
      fields[k] = toFirestoreValue(v);
    }
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields })
    });
    console.log('[Priority Lead] Saved to Firestore:', leadData.subscriberName, '| Category:', leadData.category, '| HTTP:', res.status);
  } catch (err) {
    console.error('[Priority Lead] Failed to write to Firestore:', err.message);
  }
}

// ============================================================================
// META GRAPH API HELPERS
// ============================================================================
async function getUserFirstName(userId, pageToken) {
  try {
    const res = await fetch(`${GRAPH_API}/${userId}?fields=first_name,name&access_token=${encodeURIComponent(pageToken)}`);
    const data = await res.json();
    return {
      firstName: data.first_name || 'Ami(e)',
      fullName: data.name || data.first_name || `Abonné ${userId.slice(-4)}`
    };
  } catch {
    return { firstName: 'Ami(e)', fullName: `Abonné ${userId.slice(-4)}` };
  }
}

async function replyToComment(commentId, text, pageToken) {
  const url = `${GRAPH_API}/${commentId}/comments?access_token=${encodeURIComponent(pageToken)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: text })
  });
  const data = await res.json();
  console.log('[Meta Comment Reply]', commentId, '->', JSON.stringify(data));
}

async function sendPrivateReplyToComment(commentId, text, quickReplyLabel, pageToken) {
  const url = `${GRAPH_API}/me/messages?access_token=${encodeURIComponent(pageToken)}`;
  const payload = {
    recipient: { comment_id: commentId },
    message: {
      text,
      quick_replies: [
        {
          content_type: 'text',
          title: (quickReplyLabel || '📩 Recevoir les infos').slice(0, 20),
          payload: 'TRIGGER_FULL_SEQUENCE'
        }
      ]
    }
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  console.log('[Meta 1st DM via Comment]', commentId, '->', JSON.stringify(data));
  return data;
}

async function sendDirectMessage(psid, messageObj, pageToken) {
  const url = `${GRAPH_API}/me/messages?access_token=${encodeURIComponent(pageToken)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipient: { id: psid },
      messaging_type: 'RESPONSE',
      message: messageObj
    })
  });
  const data = await res.json();
  console.log('[Meta DM Sent]', psid, '->', JSON.stringify(data));
  return data;
}

async function sendFullMediaSequence(psid, config, pageToken) {
  const blocks = Array.isArray(config.blocks) ? config.blocks : [];
  console.log(`[Sequence] Sending ${blocks.length} blocks to ${psid}...`);

  for (const block of blocks) {
    if (block.type === 'video' && block.url) {
      await sendDirectMessage(
        psid,
        {
          attachment: {
            type: 'video',
            payload: { url: block.url, is_reusable: true }
          }
        },
        pageToken
      );
    } else if (block.type === 'image' && block.url) {
      await sendDirectMessage(
        psid,
        {
          attachment: {
            type: 'image',
            payload: { url: block.url, is_reusable: true }
          }
        },
        pageToken
      );
    } else if (block.type === 'text' && block.text) {
      await sendDirectMessage(psid, { text: block.text }, pageToken);
    }
    await new Promise((r) => setTimeout(r, 900));
  }

  deliveredUsers.add(psid);
  awaitingPackUsers.delete(psid);
  console.log(`[Sequence] Completed for ${psid}`);
}

// ============================================================================
// PRIORITY / VIP LEAD DETECTOR (SCREENSHOTS, PAYMENTS, CONFIRMATIONS, URGENT)
// ============================================================================
function detectPriorityCategory(text, attachments) {
  const hasImage = Array.isArray(attachments) && attachments.some((a) => a.type === 'image');
  const norm = (text || '').toLowerCase();

  const paymentWords = ['capture', 'paiement', 'paye', 'payé', 'mvola', 'orange money', 'airtel', 'transfert', 'recu', 'reçu', 'preuve', 'bordereau'];
  const confirmWords = ['inscrit', 'inscription', 'confirmation', 'confirme', 'confirmé', 'valide', 'validé', 'c est fait', "c'est fait", 'envoye', 'envoyé'];
  const urgentWords = ['urgent', 'question', 'aide', 'comment', 'combien', 'prix', 'tarif', 'adresse', 'lieu', 'date', 'heure', 'place', 'telephone', 'téléphone', 'appeler'];

  if (hasImage || paymentWords.some((w) => norm.includes(w))) {
    return {
      category: 'Captures & Paiements',
      preview: hasImage ? `📸 Capture d'écran envoyée ${text ? ': ' + text : ''}` : text
    };
  }
  if (confirmWords.some((w) => norm.includes(w))) {
    return {
      category: "Confirmations d'inscription",
      preview: text
    };
  }
  if (urgentWords.some((w) => norm.includes(w)) || norm.includes('?')) {
    return {
      category: 'Questions urgentes',
      preview: text
    };
  }
  return null;
}

// ============================================================================
// ROUTES
// ============================================================================
app.get('/', (req, res) => {
  res.status(200).send('Moonlight Messenger Bot Webhook is LIVE and Ready.');
});

// 1. Meta Webhook Verification
app.get('/webhook/meta', async (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  const config = await fetchLiveConfig();
  console.log('[Webhook GET Verification] mode:', mode, '| token:', token);

  if (mode === 'subscribe' && token === config.verifyToken) {
    console.log('[Webhook GET] Verification SUCCEEDED!');
    return res.status(200).send(challenge);
  }
  console.warn('[Webhook GET] Verification FAILED. Expected:', config.verifyToken);
  return res.sendStatus(403);
});

// 2. Meta Webhook Event Receiver
app.post('/webhook/meta', async (req, res) => {
  const body = req.body;
  console.log('[Webhook POST Received]', JSON.stringify(body));

  if (body.object !== 'page') {
    return res.sendStatus(404);
  }

  // Acknowledge immediately to prevent Meta retries
  res.status(200).send('EVENT_RECEIVED');

  const config = await fetchLiveConfig();
  const keywords = (config.keywords || []).map((k) => k.trim().toLowerCase()).filter(Boolean);

  for (const entry of body.entry || []) {
    const pageId = entry.id;
    const pageConfig = (config.pages || []).find((p) => p.id === pageId);

    if (!pageConfig || !pageConfig.active) {
      console.log(`[Page ${pageId}] Ignored (inactive or not configured).`);
      continue;
    }

    const pageToken = pageConfig.pageAccessToken;
    if (!pageToken) {
      console.warn(`[Page ${pageId}] Missing Page Access Token!`);
      continue;
    }

    // ------------------------------------------------------------------------
    // A. FEED COMMENTS (KEYWORD TRIGGER -> COMMENT REPLY + 1ST DM)
    // ------------------------------------------------------------------------
    if (Array.isArray(entry.changes)) {
      for (const change of entry.changes) {
        if (change.field === 'feed' && change.value && change.value.item === 'comment' && change.value.verb === 'add') {
          const val = change.value;
          const commentId = val.comment_id;
          const senderId = val.from && val.from.id;
          const senderName = (val.from && val.from.name) || 'Ami(e)';
          const firstName = senderName.split(' ')[0];
          const messageText = (val.message || '').trim();

          // Ignore comments made by the page itself
          if (senderId === pageId) continue;

          console.log(`[Comment] From ${senderName} (${senderId}): "${messageText}"`);

          const normComment = messageText.toLowerCase();
          const matched = keywords.some((kw) => normComment.includes(kw));

          if (!matched) {
            console.log('[Comment] No trigger keyword matched.');
            continue;
          }

          if (config.antiRedundancy && senderId && deliveredUsers.has(senderId)) {
            console.log(`[Anti-Redundancy] User ${senderName} already received full sequence.`);
            continue;
          }

          const pubReply = (config.publicCommentReply || '').replace(/\{prenom\}/gi, firstName);
          const privIntro = (config.firstPrivateMessage || '').replace(/\{prenom\}/gi, firstName);

          if (pubReply) {
            await replyToComment(commentId, pubReply, pageToken);
          }
          const dmRes = await sendPrivateReplyToComment(commentId, privIntro, config.quickReplyLabel, pageToken);
          if (dmRes && dmRes.recipient_id) {
            awaitingPackUsers.add(dmRes.recipient_id);
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // B. MESSAGING EVENTS (MESSAGES, QUICK REPLIES, DELIVERIES, ECHOES)
    // ------------------------------------------------------------------------
    if (Array.isArray(entry.messaging)) {
      for (const event of entry.messaging) {
        const senderId = event.sender && event.sender.id;
        const recipientId = event.recipient && event.recipient.id;

        // 1. MESSAGE ECHOES (Admin replied manually -> pause bot + mark delivered)
        if (event.message && event.message.is_echo) {
          if (recipientId && config.humanTakeover) {
            pausedForHumanUsers.add(recipientId);
            deliveredUsers.add(recipientId);
            console.log(`[Human Takeover] Manual reply detected for ${recipientId}. Bot paused for this user.`);
          }
          continue;
        }

        // 2. MESSAGE DELIVERIES (1st DM arrived -> deliver Video + 2 Images + Text if PSID unlocked)
        if (event.delivery && Array.isArray(event.delivery.mids)) {
          if (senderId && awaitingPackUsers.has(senderId) && !deliveredUsers.has(senderId) && !pausedForHumanUsers.has(senderId)) {
            console.log(`[Delivery Confirmed] 1st message delivered to ${senderId}. Sending full sequence...`);
            await sendFullMediaSequence(senderId, config, pageToken);
          }
          continue;
        }

        // 3. INCOMING USER MESSAGE OR QUICK REPLY POSTBACK
        if (senderId && (event.message || event.postback)) {
          const msgText = (event.message && event.message.text) || (event.postback && event.postback.title) || '';
          const payload = (event.message && event.message.quick_reply && event.message.quick_reply.payload) || (event.postback && event.postback.payload) || '';
          const attachments = (event.message && event.message.attachments) || [];

          console.log(`[Incoming DM] From ${senderId}: "${msgText}" | payload: "${payload}" | attachments: ${attachments.length}`);

          const profile = await getUserFirstName(senderId, pageToken);

          // Check if message is a screenshot, payment proof, registration confirmation, or urgent question
          const priorityHit = detectPriorityCategory(msgText, attachments);
          if (priorityHit) {
            pausedForHumanUsers.add(senderId);
            await createPriorityLead({
              subscriberId: senderId,
              subscriberName: profile.fullName,
              pageId: pageId,
              pageName: pageConfig.name,
              category: priorityHit.category,
              messagePreview: priorityHit.preview,
              status: 'pending',
              note: '',
              createdAt: Date.now(),
              timeLabel: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
            });
            continue;
          }

          if (config.humanTakeover && pausedForHumanUsers.has(senderId)) {
            console.log(`[Human Takeover] Skipping auto-reply for ${profile.fullName}`);
            continue;
          }

          const normMsg = msgText.toLowerCase();
          const isKeywordOrButton =
            payload === 'TRIGGER_FULL_SEQUENCE' ||
            awaitingPackUsers.has(senderId) ||
            keywords.some((kw) => normMsg.includes(kw));

          if (isKeywordOrButton) {
            if (config.antiRedundancy && deliveredUsers.has(senderId)) {
              console.log(`[Anti-Redundancy] Already sent full sequence to ${profile.fullName}`);
              continue;
            }
            await sendFullMediaSequence(senderId, config, pageToken);
          }
        }
      }
    }
  }
});

app.listen(PORT, () => {
  console.log(`🌙 Moonlight Messenger Bot Webhook listening on port ${PORT}`);
});
