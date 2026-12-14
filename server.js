/**
 * Moonlight Messenger Bot — Moteur Webhook Autonome 24h/24
 * Compatible Render.com (Gratuit sans carte bancaire) — Node.js 18+
 */
const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const FIREBASE_PROJECT_ID = 'moonlight-messenger-bot';
const BAKED_GLOBAL = {
  "webhookUrl": "https://moonlight-webhook.onrender.com/webhook/meta",
  "geminiApiKey": "",
  "cloudinaryCloudName": "xdlf97dlq",
  "cloudinaryUploadPreset": "moonlight_preset",
  "humanHandover": true,
  "typingDelay": "2.5",
  "scheduleMode": "24_7",
  "scheduleStart": "18:00",
  "scheduleEnd": "08:00"
};
const BAKED_PAGES = {
  "716369475129775": {
    "name": "Moonlight Montorium Akademy",
    "pageId": "716369475129775",
    "active": true,
    "accessToken": "",
    "verifyToken": "moonlight_verify_p_test",
    "activeEventId": "ev_1",
    "events": [
      {
        "id": "ev_1",
        "title": "Événement Principal — Lancement",
        "mainInstruction": "Tu es l'assistant officiel de Moonlight Montorium Akademy.\nRÈGLES STRICTES :\n1. Réponds UNIQUEMENT aux demandes concernant notre événement prochain (détails, programme, tarif, inscription) et aux demandes de numéro de paiement Mobile Money.\n2. Si un abonné pose une question personnelle ou hors sujet qui n'a rien à voir avec l'événement, renvoie uniquement le code exact : IGNORER (laisse le message non lu pour l'équipe humaine).\n3. Style d'écriture : Malgache naturel et chaleureux avec les termes techniques/clés gardés en français (ex: \"Salama {prenom} ! Ito ny antsipiriany momba ny événement...\").\n4. Paiement Mobile Money :\n- MVola : 034 00 000 00 (Anarana : Rakoto Jean)\n- Orange Money : 032 00 000 00 (Anarana : Rakoto Jean)\nRehefa vita ny transfert dia alefaso eto ny capture d'écran na ny référence azafady.",
        "instructionMedia": [],
        "ocrPayment": true,
        "voiceNote": true,
        "commentToDm": {
          "enabled": true,
          "keywords": "INFO, HIDITRA, ANTIPIRATY, VIP",
          "publicReply": "Salama {prenom} ! Jereo ny MP-nao fa efa nalefako any ny antsipiriany 🙏",
          "privateIntro": "Salama {prenom} ! Misaotra naneho hevitra. Ito avy hatrany ny fanazavana feno momba ny événement :"
        },
        "sequences": [
          {
            "id": "seq_1",
            "name": "Séquence 1 : Infos complètes Événement",
            "triggers": "info, antsipiriany, programme, détail, oviana, aiza, événement",
            "markAsInformed": true,
            "requireReplyContext": false,
            "blocks": [
              {
                "id": "blk_1",
                "type": "text",
                "text": "Salama {prenom} ! Tongasoa eto amin'ny pejy. Ito ny vidéo sy ny sary manazava ny fandaharam-potoana rehetra :",
                "urls": []
              },
              {
                "id": "blk_2",
                "type": "video",
                "text": "Vidéo de présentation officielle",
                "urls": [
                  "https://placehold.co/640x360/121216/f59e0b?text=VIDEO+PRESENTATION+EVENEMENT"
                ]
              },
              {
                "id": "blk_3",
                "type": "image",
                "text": "Affiche programme & tarifs",
                "urls": [
                  "https://placehold.co/600x600/121216/fbbf24?text=AFFICHE+1+PROGRAMME",
                  "https://placehold.co/600x600/121216/34d399?text=AFFICHE+2+TARIFS+VIP"
                ]
              },
              {
                "id": "blk_4",
                "type": "text",
                "text": "Raha vonona hisoratra anarana ianao {prenom}, soraty fotsiny hoe « HANDOA VOLA » dia alefako ny laharana Mobile Money.",
                "urls": []
              }
            ]
          },
          {
            "id": "seq_2",
            "name": "Séquence 2 : Numéro de Paiement Mobile Money",
            "triggers": "handoa vola, paiement, numéro, mvola, orange money, sarany, tarif, inscrire",
            "markAsInformed": false,
            "requireReplyContext": false,
            "blocks": [
              {
                "id": "blk_p1",
                "type": "text",
                "text": "Ito ny laharana handoavana ny saram-pisoratana anarana {prenom} :\n\n📱 MVola : 034 00 000 00\n📱 Orange Money : 032 00 000 00\n👤 Anarana : RAKOTO Jean\n\nAlefaso eto ny capture d'écran rehefa vita ny fandefasana mba hanamarinana ny toeranao.",
                "urls": []
              }
            ]
          }
        ],
        "quickReplies": [
          "Haka ny antsipiriany",
          "Handoa vola",
          "Fanontaniana hafa"
        ],
        "antiDuplicate": {
          "enabled": true,
          "message": "Salama {prenom} ! Efa nalefako teto ambony ny antsipiriany rehetra momba ny événement 😊 Azonao jerena eto ambony ihany, ary raha hisoratra anarana dia tsindrio ny « Handoa vola ».",
          "informedUsers": [
            "user_demo_99"
          ]
        },
        "softFollowup": {
          "enabled": true,
          "delayHours": "12",
          "message": "Salama {prenom} ! Mbola misy toerana vitsivitsy sisa ho an'ny événement. Misy fanontaniana ve sa alefako ny laharana fisoratana anarana ?"
        }
      }
    ]
  },
  "824220441101631": {
    "name": "Moonlight Transcendance",
    "pageId": "824220441101631",
    "active": false,
    "accessToken": "",
    "verifyToken": "moonlight_verify_p_main",
    "activeEventId": "ev_1",
    "events": [
      {
        "id": "ev_1",
        "title": "Événement Principal — Lancement",
        "mainInstruction": "Tu es l'assistant officiel de Moonlight Transcendance.\nRÈGLES STRICTES :\n1. Réponds UNIQUEMENT aux demandes concernant notre événement prochain (détails, programme, tarif, inscription) et aux demandes de numéro de paiement Mobile Money.\n2. Si un abonné pose une question personnelle ou hors sujet qui n'a rien à voir avec l'événement, renvoie uniquement le code exact : IGNORER (laisse le message non lu pour l'équipe humaine).\n3. Style d'écriture : Malgache naturel et chaleureux avec les termes techniques/clés gardés en français (ex: \"Salama {prenom} ! Ito ny antsipiriany momba ny événement...\").\n4. Paiement Mobile Money :\n- MVola : 034 00 000 00 (Anarana : Rakoto Jean)\n- Orange Money : 032 00 000 00 (Anarana : Rakoto Jean)\nRehefa vita ny transfert dia alefaso eto ny capture d'écran na ny référence azafady.",
        "instructionMedia": [],
        "ocrPayment": true,
        "voiceNote": true,
        "commentToDm": {
          "enabled": true,
          "keywords": "INFO, HIDITRA, ANTIPIRATY, VIP",
          "publicReply": "Salama {prenom} ! Jereo ny MP-nao fa efa nalefako any ny antsipiriany 🙏",
          "privateIntro": "Salama {prenom} ! Misaotra naneho hevitra. Ito avy hatrany ny fanazavana feno momba ny événement :"
        },
        "sequences": [
          {
            "id": "seq_1",
            "name": "Séquence 1 : Infos complètes Événement",
            "triggers": "info, antsipiriany, programme, détail, oviana, aiza, événement",
            "markAsInformed": true,
            "requireReplyContext": false,
            "blocks": [
              {
                "id": "blk_1",
                "type": "text",
                "text": "Salama {prenom} ! Tongasoa eto amin'ny pejy. Ito ny vidéo sy ny sary manazava ny fandaharam-potoana rehetra :",
                "urls": []
              },
              {
                "id": "blk_2",
                "type": "video",
                "text": "Vidéo de présentation officielle",
                "urls": [
                  "https://placehold.co/640x360/121216/f59e0b?text=VIDEO+PRESENTATION+EVENEMENT"
                ]
              },
              {
                "id": "blk_3",
                "type": "image",
                "text": "Affiche programme & tarifs",
                "urls": [
                  "https://placehold.co/600x600/121216/fbbf24?text=AFFICHE+1+PROGRAMME",
                  "https://placehold.co/600x600/121216/34d399?text=AFFICHE+2+TARIFS+VIP"
                ]
              },
              {
                "id": "blk_4",
                "type": "text",
                "text": "Raha vonona hisoratra anarana ianao {prenom}, soraty fotsiny hoe « HANDOA VOLA » dia alefako ny laharana Mobile Money.",
                "urls": []
              }
            ]
          },
          {
            "id": "seq_2",
            "name": "Séquence 2 : Numéro de Paiement Mobile Money",
            "triggers": "handoa vola, paiement, numéro, mvola, orange money, sarany, tarif, inscrire",
            "markAsInformed": false,
            "requireReplyContext": false,
            "blocks": [
              {
                "id": "blk_p1",
                "type": "text",
                "text": "Ito ny laharana handoavana ny saram-pisoratana anarana {prenom} :\n\n📱 MVola : 034 00 000 00\n📱 Orange Money : 032 00 000 00\n👤 Anarana : RAKOTO Jean\n\nAlefaso eto ny capture d'écran rehefa vita ny fandefasana mba hanamarinana ny toeranao.",
                "urls": []
              }
            ]
          }
        ],
        "quickReplies": [
          "Haka ny antsipiriany",
          "Handoa vola",
          "Fanontaniana hafa"
        ],
        "antiDuplicate": {
          "enabled": true,
          "message": "Salama {prenom} ! Efa nalefako teto ambony ny antsipiriany rehetra momba ny événement 😊 Azonao jerena eto ambony ihany, ary raha hisoratra anarana dia tsindrio ny « Handoa vola ».",
          "informedUsers": [
            "user_demo_99"
          ]
        },
        "softFollowup": {
          "enabled": true,
          "delayHours": "12",
          "message": "Salama {prenom} ! Mbola misy toerana vitsivitsy sisa ho an'ny événement. Misy fanontaniana ve sa alefako ny laharana fisoratana anarana ?"
        }
      }
    ]
  }
};
const informedMemory = new Set();

function parseFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map(parseFirestoreValue);
  }
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const k of Object.keys(fields)) out[k] = parseFirestoreValue(fields[k]);
    return out;
  }
  return null;
}

async function getLivePageConfig(pageId) {
  const fallback = BAKED_PAGES[pageId] || Object.values(BAKED_PAGES)[0] || null;
  try {
    const url = 'https://firestore.googleapis.com/v1/projects/' + FIREBASE_PROJECT_ID + '/databases/(default)/documents/pages/' + encodeURIComponent(pageId);
    const res = await fetch(url);
    if (!res.ok) return { page: fallback, global: BAKED_GLOBAL };
    const docData = await res.json();
    if (!docData.fields) return { page: fallback, global: BAKED_GLOBAL };
    const parsed = parseFirestoreValue({ mapValue: { fields: docData.fields } });
    return {
      page: { ...(fallback || {}), ...parsed },
      global: { ...BAKED_GLOBAL, ...(parsed.global || {}) }
    };
  } catch (_) {
    return { page: fallback, global: BAKED_GLOBAL };
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function getSenderFirstName(pageToken, senderId) {
  try {
    const res = await fetch('https://graph.facebook.com/v21.0/' + encodeURIComponent(senderId) + '?fields=first_name&access_token=' + encodeURIComponent(pageToken));
    const data = await res.json();
    return data.first_name || 'namana';
  } catch (_) {
    return 'namana';
  }
}

async function sendTyping(pageToken, recipientId) {
  try {
    await fetch('https://graph.facebook.com/v21.0/me/messages?access_token=' + encodeURIComponent(pageToken), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipient: { id: recipientId }, sender_action: 'typing_on' })
    });
  } catch (_) {}
}

async function sendMessengerPayload(pageToken, recipientObj, messageObj) {
  if (!pageToken) return;
  await fetch('https://graph.facebook.com/v21.0/me/messages?access_token=' + encodeURIComponent(pageToken), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recipient: recipientObj, message: messageObj })
  });
}

function buildQuickReplies(ev) {
  const list = (ev && Array.isArray(ev.quickReplies) ? ev.quickReplies : []).map(x => String(x || '').trim()).filter(Boolean).slice(0, 3);
  if (!list.length) return undefined;
  return list.map(label => ({ content_type: 'text', title: label.slice(0, 20), payload: label }));
}

async function sendSequenceBlocks(pageToken, recipientObj, seq, firstName, quickReplies) {
  const blocks = Array.isArray(seq.blocks) ? seq.blocks : [];
  for (let i = 0; i < blocks.length; i++) {
    const blk = blocks[i];
    const isLast = i === blocks.length - 1;
    if (blk.type === 'text' && blk.text) {
      const txt = blk.text.replace(/\{prenom\}/gi, firstName);
      const msg = { text: txt };
      if (isLast && quickReplies) msg.quick_replies = quickReplies;
      await sendMessengerPayload(pageToken, recipientObj, msg);
    } else if ((blk.type === 'image' || blk.type === 'video') && Array.isArray(blk.urls)) {
      const validUrls = blk.urls.map(u => String(u || '').trim()).filter(u => u.startsWith('http'));
      for (let u = 0; u < validUrls.length; u++) {
        const msg = {
          attachment: {
            type: blk.type,
            payload: { url: validUrls[u], is_reusable: true }
          }
        };
        if (isLast && u === validUrls.length - 1 && quickReplies) msg.quick_replies = quickReplies;
        await sendMessengerPayload(pageToken, recipientObj, msg);
      }
    }
  }
}

async function askGemini(apiKey, promptText) {
  const models = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview', 'gemini-2.5-flash'];
  for (const model of models) {
    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(apiKey), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
      });
      const data = await res.json();
      const txt = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text) || '';
      if (txt.trim()) return txt.trim();
    } catch (_) {}
  }
  return '';
}

app.get('/', (req, res) => {
  res.status(200).send('Moonlight Messenger Bot Webhook is RUNNING ✓');
});

// Vérification Webhook Meta (GET)
app.get('/webhook/meta', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  const knownTokens = Object.values(BAKED_PAGES).map(p => p.verifyToken).filter(Boolean);
  if (mode === 'subscribe' && token && (knownTokens.includes(token) || token.startsWith('moonlight_verify_'))) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Réception des messages et commentaires Meta (POST)
app.post('/webhook/meta', async (req, res) => {
  const body = req.body;
  if (body.object !== 'page') return res.sendStatus(404);
  res.status(200).send('EVENT_RECEIVED');

  for (const entry of body.entry || []) {
    const pageId = entry.id;
    const { page, global } = await getLivePageConfig(pageId);
    if (!page || !page.active) continue;
    const accessToken = process.env.PAGE_ACCESS_TOKEN || page.accessToken;
    const geminiKey = process.env.GEMINI_API_KEY || global.geminiApiKey;
    const events = Array.isArray(page.events) ? page.events : [];
    const ev = events.find(e => e.id === page.activeEventId) || events[0];
    if (!ev || !accessToken) continue;
    const quickReplies = buildQuickReplies(ev);

    // 1. Commentaire -> Message Privé
    for (const change of entry.changes || []) {
      const val = change.value || {};
      if (change.field === 'feed' && val.item === 'comment' && val.verb === 'add' && val.comment_id && val.from && val.from.id !== pageId) {
        const cText = String(val.message || '').toLowerCase();
        const cCfg = ev.commentToDm || {};
        if (cCfg.enabled) {
          const kws = String(cCfg.keywords || '').split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
          if (!kws.length || kws.some(k => cText.includes(k))) {
            const firstName = (val.from.name || 'namana').split(' ')[0];
            if (cCfg.publicReply) {
              await fetch('https://graph.facebook.com/v21.0/' + encodeURIComponent(val.comment_id) + '/comments?access_token=' + encodeURIComponent(accessToken), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: cCfg.publicReply.replace(/\{prenom\}/gi, firstName) })
              }).catch(() => {});
            }
            const firstSeq = (ev.sequences || [])[0];
            if (firstSeq) {
              await sendSequenceBlocks(accessToken, { comment_id: val.comment_id }, firstSeq, firstName, quickReplies);
            } else if (cCfg.privateIntro) {
              await sendMessengerPayload(accessToken, { comment_id: val.comment_id }, { text: cCfg.privateIntro.replace(/\{prenom\}/gi, firstName) });
            }
          }
        }
      }
    }

    // 2. Messages privés Messenger
    for (const event of entry.messaging || []) {
      const senderId = event.sender && event.sender.id;
      if (!senderId || senderId === pageId || (event.message && event.message.is_echo)) continue;
      const userText = (event.message && event.message.text) || (event.postback && event.postback.payload) || '';
      if (!userText.trim()) continue;

      const firstName = await getSenderFirstName(accessToken, senderId);
      await sendTyping(accessToken, senderId);
      const delayMs = Math.min(Math.max(Number(global.typingDelay || 2) * 1000, 800), 4500);
      await sleep(delayMs);

      const lower = userText.toLowerCase();
      const userKey = pageId + ':' + senderId;
      const isAskingInfos = /info|antsipiriany|programme|détail|événement/.test(lower);
      if (ev.antiDuplicate && ev.antiDuplicate.enabled && isAskingInfos && informedMemory.has(userKey)) {
        const reminder = String(ev.antiDuplicate.message || '').replace(/\{prenom\}/gi, firstName);
        await sendMessengerPayload(accessToken, { id: senderId }, { text: reminder, quick_replies: quickReplies });
        continue;
      }

      let matchedSeq = null;
      for (const seq of ev.sequences || []) {
        const kws = String(seq.triggers || '').split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
        if (kws.some(k => lower.includes(k))) {
          matchedSeq = seq;
          break;
        }
      }

      if (matchedSeq) {
        await sendSequenceBlocks(accessToken, { id: senderId }, matchedSeq, firstName, quickReplies);
        if (matchedSeq.markAsInformed) informedMemory.add(userKey);
        continue;
      }

      if (geminiKey) {
        const prompt = (ev.mainInstruction || '') + '\n\nPrénom de l\'abonné : ' + firstName + '\nMessage reçu : ' + userText;
        const aiReply = await askGemini(geminiKey, prompt);
        if (aiReply && aiReply !== 'IGNORER') {
          await sendMessengerPayload(accessToken, { id: senderId }, { text: aiReply.replace(/\{prenom\}/gi, firstName), quick_replies: quickReplies });
        }
      }
    }
  }
});

app.listen(PORT, () => console.log('Moonlight Webhook actif sur le port ' + PORT));