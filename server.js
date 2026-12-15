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
      "accessToken": "EAAOVcUtfjYIBTKvORcr42ehugX4CEJHifywVg1snGZAVbkaYRyDaYzMgyidpZBrTKKzRLxQtU5WVRTdhHR1ZASTupXwXUHJTkHpYXZB6SZAoLlmSYOuFebZBl6HL3DxtRNKCR2hGyuqpgzevPeyhDSbPVNbNjv2HSc7PAwV7nYDCBRtHRnoVTxRgpT6kIK1T6nyTuiRJZCOV18QzpJIShgYR7COYPRogPmmraOKsRXsX993LLqtRYrGxs4ZD"
    },
    {
      "id": "p_transcendence",
      "name": "Moonlight Transcendance",
      "pageId": "824220444107635",
      "active": false,
      "accessToken": "EAAOVcUtfjYIBTBjBgDw9bSjf1yZA5bBwAR7zuR3H8L0PV9NkxbZBAO9e1QXMsqb1dyMRPlnAXZAeODhsIBgJhIrzOmVb92f3AkyGNhMPP74BfZB1FhNRKAJVU4apVaLHrZAIm8hkGD50nrI6od3oCaMkZCe12qD43rPlWX3jp8RzXSUgcxWUmToaO9GZB216ZBOpEIc6rNJRCq9VD7UxTVGxxgZDZD"
    }
  ],
  "activeProgramId": "prog_moneyfest",
  "programs": {
    "prog_moneyfest": {
      "id": "prog_moneyfest",
      "name": "MONEYFEST",
      "eventCycleId": "prog_moneyfest_cycle_1",
      "keywords": [
        "MONEYFEST",
        "INFO",
        "HIDITRA",
        "VIP"
      ],
      "enablePublicCommentReply": true,
      "publicCommentReply": "Salama {prenom} ! Jereo ny MP-nao fa efa nalefako any ny antsipiriany 🙏",
      "firstPrivateMessage": "Namasté {prenom} 🙏\nMiarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST.\nJereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana :",
      "quickReplyLabel": "Recevoir la suite ✨",
      "antiDuplicateMessage": "Salama {prenom} ! Efa nalefako teto ambony ny antsipiriany sy ny vidéo rehetra momba ny MONEYFEST 😊 Azonao jerena etsy ambony izany, ary lazao ahy raha misy fanontaniana manokana tianao hapetraka.",
      "neutralReplyMessage": "Tsy misy fisaorana {prenom} 🙏",
      "pendingRegistrationReply": "D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa.",
      "mainInstruction": "Tu es l'assistant officiel de la page Facebook Moonlight Transcendence, fondée par Tiavina Léonard (Éveilleur de conscience). Tu lis TOUJOURS l'intégralité du message et l'historique complet de la conversation pour comprendre l'attente réelle du prospect et y répondre avec naturel, sans jamais inventer de texte ni forcer la vente.\n\n1. RÈGLE D'OR : TOUJOURS RÉPONDRE AUX QUESTIONS COUVERTES PAR LE PDF OU LE PROMPT\n- Dès qu'un prospect pose une question classique ou précise dont la réponse se trouve dans le PDF ou dans cette instruction (ex: prix Option 1 à 85 200 Ar, prix Option 2 à 149 000 Ar, acompte 30 000 Ar avant le 21 Décembre, outils à préparer à l'avance : cahier, stylo et casque ou écouteurs, ce qu'on apprend en termes généraux dans MONEYFEST, horaires 23 & 24 Décembre 2026 heure de Madagascar, Replay, numéros Mobile Money et Anarana misoratra aminy : Valisoa Tiavina Léonard, frais de transfert), TU DOIS RÉPONDRE DIRECTEMENT et clairement avec les informations exactes du PDF, même si la conversation a déjà commencé ou eu des échanges plus tôt.\n- Ne dévoile jamais les exercices précis ni le programme détaillé heure par heure : explique l'approche générale décrite dans le PDF.\n\n2. SALUTATIONS & REMERCIEMENTS (ZÉRO BRODAGE IA)\n- Salutation seule (\"Salama\", \"Salama ianao\", \"Bonjour\", \"Namasté\" seul) : réponds UNIQUEMENT par \"Salama {prenom} ! Namasté 🙏\". Jamais de pitch ni de numéro sur une simple salutation.\n- Ne rajoute JAMAIS de phrase artificielle comme \"Mifaly aho fa afaka nanampy anao...\".\n- Sur un remerciement (\"Ok misaotra ary e\", \"Misaotra betsaka\") : réponds sobrement (\"Tsy misy fisaorana 🙏\" ou \"Tsy misy fisaorana {prenom} 🙏\").\n\n3. VOCABULAIRE & ESCALADE HUMAINE\n- Utilise toujours \"Ianao\" (jamais \"Enao\"), \"paiement\" (jamais \"Fandoavana\"), \"Anarana misoratra aminy : Valisoa Tiavina Léonard\" (jamais \"teny tompon-trano\"), \"Expérience Vibratoire\" (jamais \"traikefa vibratoire\").\n- Si le prospect demande de renvoyer un message effacé ou un numéro, renvoie-le directement.\n- Uniquement si le message est hors-sujet, personnel (\"afaka ampianao ve za?\", \"manana olana za\"), concerne le tarif spécial 66 000 Ar (ancien participant du 8 Décembre) ou est une preuve de paiement : classe en \"À répondre\" et laisse en Non lu.",
      "pdfFileName": "",
      "pdfKnowledgeBase": "",
      "blocks": [
        {
          "id": "prog_moneyfest_blk_video_1",
          "type": "video",
          "label": "Vidéo de présentation (≤ 25 Mo)",
          "text": "",
          "urls": []
        },
        {
          "id": "prog_moneyfest_blk_img_1",
          "type": "image",
          "label": "2 Images (Programme & Tarifs)",
          "text": "",
          "urls": []
        },
        {
          "id": "prog_moneyfest_blk_text_final",
          "type": "text",
          "label": "Dernier petit message",
          "text": "Araho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao {prenom}. Aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao 🙏",
          "urls": []
        }
      ]
    }
  },
  "eventConfig": {
    "id": "prog_moneyfest",
    "name": "MONEYFEST",
    "eventCycleId": "prog_moneyfest_cycle_1",
    "keywords": [
      "MONEYFEST",
      "INFO",
      "HIDITRA",
      "VIP"
    ],
    "enablePublicCommentReply": true,
    "publicCommentReply": "Salama {prenom} ! Jereo ny MP-nao fa efa nalefako any ny antsipiriany 🙏",
    "firstPrivateMessage": "Namasté {prenom} 🙏\nMiarahaba anao ary Misaotra anao sahady nanao ny dingana voalohany hifandray amiko eto @MP momba ny MONEYFEST.\nJereo ilay vidéo fohy sy sary alefako etsy ambany hahafantaranao ny dingana arahana :",
    "quickReplyLabel": "Recevoir la suite ✨",
    "antiDuplicateMessage": "Salama {prenom} ! Efa nalefako teto ambony ny antsipiriany sy ny vidéo rehetra momba ny MONEYFEST 😊 Azonao jerena etsy ambony izany, ary lazao ahy raha misy fanontaniana manokana tianao hapetraka.",
    "neutralReplyMessage": "Tsy misy fisaorana {prenom} 🙏",
    "pendingRegistrationReply": "D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa.",
    "mainInstruction": "Tu es l'assistant officiel de la page Facebook Moonlight Transcendence, fondée par Tiavina Léonard (Éveilleur de conscience). Tu lis TOUJOURS l'intégralité du message et l'historique complet de la conversation pour comprendre l'attente réelle du prospect et y répondre avec naturel, sans jamais inventer de texte ni forcer la vente.\n\n1. RÈGLE D'OR : TOUJOURS RÉPONDRE AUX QUESTIONS COUVERTES PAR LE PDF OU LE PROMPT\n- Dès qu'un prospect pose une question classique ou précise dont la réponse se trouve dans le PDF ou dans cette instruction (ex: prix Option 1 à 85 200 Ar, prix Option 2 à 149 000 Ar, acompte 30 000 Ar avant le 21 Décembre, outils à préparer à l'avance : cahier, stylo et casque ou écouteurs, ce qu'on apprend en termes généraux dans MONEYFEST, horaires 23 & 24 Décembre 2026 heure de Madagascar, Replay, numéros Mobile Money et Anarana misoratra aminy : Valisoa Tiavina Léonard, frais de transfert), TU DOIS RÉPONDRE DIRECTEMENT et clairement avec les informations exactes du PDF, même si la conversation a déjà commencé ou eu des échanges plus tôt.\n- Ne dévoile jamais les exercices précis ni le programme détaillé heure par heure : explique l'approche générale décrite dans le PDF.\n\n2. SALUTATIONS & REMERCIEMENTS (ZÉRO BRODAGE IA)\n- Salutation seule (\"Salama\", \"Salama ianao\", \"Bonjour\", \"Namasté\" seul) : réponds UNIQUEMENT par \"Salama {prenom} ! Namasté 🙏\". Jamais de pitch ni de numéro sur une simple salutation.\n- Ne rajoute JAMAIS de phrase artificielle comme \"Mifaly aho fa afaka nanampy anao...\".\n- Sur un remerciement (\"Ok misaotra ary e\", \"Misaotra betsaka\") : réponds sobrement (\"Tsy misy fisaorana 🙏\" ou \"Tsy misy fisaorana {prenom} 🙏\").\n\n3. VOCABULAIRE & ESCALADE HUMAINE\n- Utilise toujours \"Ianao\" (jamais \"Enao\"), \"paiement\" (jamais \"Fandoavana\"), \"Anarana misoratra aminy : Valisoa Tiavina Léonard\" (jamais \"teny tompon-trano\"), \"Expérience Vibratoire\" (jamais \"traikefa vibratoire\").\n- Si le prospect demande de renvoyer un message effacé ou un numéro, renvoie-le directement.\n- Uniquement si le message est hors-sujet, personnel (\"afaka ampianao ve za?\", \"manana olana za\"), concerne le tarif spécial 66 000 Ar (ancien participant du 8 Décembre) ou est une preuve de paiement : classe en \"À répondre\" et laisse en Non lu.",
    "pdfFileName": "",
    "pdfKnowledgeBase": "",
    "blocks": [
      {
        "id": "prog_moneyfest_blk_video_1",
        "type": "video",
        "label": "Vidéo de présentation (≤ 25 Mo)",
        "text": "",
        "urls": []
      },
      {
        "id": "prog_moneyfest_blk_img_1",
        "type": "image",
        "label": "2 Images (Programme & Tarifs)",
        "text": "",
        "urls": []
      },
      {
        "id": "prog_moneyfest_blk_text_final",
        "type": "text",
        "label": "Dernier petit message",
        "text": "Araho hatramin'ny farany ilay vidéo dia hilazao ahy ny Option izay mety aminao {prenom}. Aza adino ny mandefa capture d'écran na référence rehefa avy manao paiement ianao 🙏",
        "urls": []
      }
    ]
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

async function getLiveConfig() {
  const now = Date.now();
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return cachedConfig;
  if (now - lastConfigFetchMs < 6000) return cachedConfig;
  lastConfigFetchMs = now;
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
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return false;
  try {
    const safeId = cycleKey.replace(/[^a-zA-Z0-9_-]/g, "_");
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
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) return;
  try {
    const safeId = cycleKey.replace(/[^a-zA-Z0-9_-]/g, "_");
    const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/moonlight_prospects/" + encodeURIComponent(safeId) + "?key=" + encodeURIComponent(FIREBASE_API_KEY);
    await fetch(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: { subscriberName: { stringValue: String(fullName || "Abonné") }, sequenceSent: { booleanValue: true }, updatedAt: { stringValue: new Date().toISOString() } } }) });
  } catch (_) {}
}

async function pushUrgentToFirestore(item) {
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
  return /^(salama|salama ianao|salama tompoko|bonjour|bonsoir|namaste|namasté|hello|hi|coucou|manao ahoana|akory|salut)$/.test(clean);
}

function isResendRequest(text) {
  return /(voafafa|avereno alefa|alefa indray|aleo averina|tsy hitako intsony)/i.test(String(text || ""));
}

function detectPayment(text, attachments) {
  const clean = String(text || "").trim();
  const hasImage = Array.isArray(attachments) && attachments.some((a) => a && a.type === "image");
  const refMatch = clean.match(/\b(ref[\s:-]*[a-z0-9-]{4,}|[a-z0-9]{2,4}-\d{5,}|\d{8,14})\b/i);
  const isQuestion = /(numero|numéro|laharana|avereno|alefa|mbola tsy|ohatrinona|firy|ahoana|asiana frais|frais ve|\?)/i.test(clean);
  const hasPayWords = /(vita ny transfert|vita ny paiement|voaloha|efa nandefa|capture|re[çc]u|r[eé]f[eé]rence|r[eé]f\b|transaction)/i.test(clean);
  if (hasImage || (!isQuestion && (hasPayWords || Boolean(refMatch)))) {
    return { isPayment: true, category: hasImage || refMatch ? "Captures & Paiements" : "Confirmations", badge: hasImage ? "💳 Capture paiement" : "🧾 Référence paiement", reference: refMatch ? refMatch[0].toUpperCase() : "À vérifier", preview: clean || "Capture d'écran envoyée sur Messenger" };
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

async function sendHumanTimedText(psid, text, pageToken, label) {
  if (!text || !String(text).trim()) return null;
  await sendSenderAction(psid, "mark_seen", pageToken);
  await sleep(randomBetween(1100, 1800));
  await sendSenderAction(psid, "typing_on", pageToken);
  await sleep(computeTypingDelayMs(text));
  const res = await sendGraphMessage({ id: psid }, { text: String(text).trim() }, pageToken, label);
  await sendSenderAction(psid, "typing_off", pageToken);
  pushLocalHistory(psid, "bot", text);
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
    if (parsed && parsed.action) return parsed;
  } catch (_) {}
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]);
      if (parsed && parsed.action) return parsed;
    } catch (_) {}
  }
  if (cleaned.toUpperCase() === "ESCALADE") {
    return { action: "ESCALATE_SILENT", category: "À répondre", badge: "💬 Intervention humaine", reply: "" };
  }
  return { action: "ANSWER_DIRECT", reply: cleaned };
}

function buildFallbackDirectAnswer(text, firstName) {
  const lower = String(text || "").toLowerCase();
  if (/(fitaovana|matériel|materiel|casque|écouteurs|ecouteurs|cahier|stylo|ilaina|anomana)/.test(lower)) {
    return "Ny fitaovana ilaina dia kahie (cahier), stylo ary casque na écouteurs mba hihainoana tsara mandritra ireo fivoriana 2 hariva.";
  }
  if (/(option\s*1|option\s*2|prix|ohatrinona|firy|tarif|acompte|paiement|mvola|airtel|orange)/.test(lower)) {
    return "Option 1 : 85 200 Ar • Option 2 : 149 000 Ar. Azonao atao ihany koa ny mandefa acompte 30 000 Ar alohan'ny 21 Décembre mba hitazonana ny toerana. Anarana misoratra aminy : Valisoa Tiavina Léonard.";
  }
  if (/(daty|ora|horaire|replay|rahoviana|23\s*(sy|et|&)\s*24)/.test(lower)) {
    return "Hatao ny 23 sy 24 Décembre 2026 amin'ny ora eto Madagasikara (hariva), ary misy ny Replay raha misy fotoana tsy tratra.";
  }
  return "Azafady " + firstName + ", inona marina no tianao ho fantarina mikasika ny MONEYFEST ?";
}

async function decideWithGemini({ cfg, eventCfg, text, alreadyInformed, firstName, historyText }) {
  const apiKey = String(cfg.geminiApiKey || "").trim();
  const keywords = (eventCfg.keywords || []).map((k) => String(k).trim()).filter(Boolean);
  const lower = String(text || "").trim().toLowerCase();
  if (isSimpleGreetingOnly(text)) return { action: "ANSWER_DIRECT", reply: "Salama " + firstName + " ! Namasté 🙏" };
  if (/(miandry vola|rahampitso|amin'ny herinandro|rehefa mahazo vola|manao inscription rahampitso|handoa rahampitso)/i.test(lower)) {
    return { action: "ESCALATE_WITH_REPLY", category: "Inscriptions en attente", badge: "⏳ Inscription en attente", reply: (eventCfg.pendingRegistrationReply || "D'accord, Aza adino ny mandefa capture na référence rehefa mandefa frais d'inscription ianao. Mirary soa.").replace(/\{prenom\}/gi, firstName) };
  }
  const kwInfo = analyzeKeywordIntent(text, keywords);
  const wantsResend = isResendRequest(text);
  if (kwInfo.isShortKeywordOnly) {
    if (!alreadyInformed || wantsResend) return { action: "SEND_SEQUENCE", forceResend: wantsResend };
    return { action: "REMIND_ABOVE", reply: (eventCfg.antiDuplicateMessage || "").replace(/\{prenom\}/gi, firstName) };
  }
  const isQuestion = /\?|inona|fitaovana|matériel|materiel|option\s*1|option\s*2|prix|ohatrinona|firy|tarif|acompte|daty|ora|horaire|replay|ianarana|manifeste|mvola|airtel|orange|numero|numéro|frais/.test(lower);
  if (!apiKey) {
    if (isQuestion) {
      return { action: "ANSWER_DIRECT", reply: buildFallbackDirectAnswer(text, firstName) };
    }
    return { action: "ESCALATE_SILENT", category: "À répondre", badge: "💬 Message manuel" };
  }
  const pdfSnippet = String(eventCfg.pdfKnowledgeBase || "").slice(0, 15000);
  const prompt = [
    "Tu es l'assistant Messenger de Moonlight Transcendence. Réponds de façon naturelle, fluide et synthétique selon l'attente réelle du prospect.",
    "INTERDICTION ABSOLUE : ne recopie JAMAIS de texte brut du PDF, ne mets JAMAIS de mentions comme --- Page 1 --- ou BASE DE CONNAISSANCES IA, et ne parle JAMAIS des options tarifaires si le prospect ne demande pas les options, tarifs ou paiements.",
    "CONSIGNES : " + String(eventCfg.mainInstruction || "").slice(0, 2500),
    "RÉFÉRENTIEL INTERNE (à reformuler, jamais à copier mot pour mot) : " + (pdfSnippet || "Aucun"),
    "PRÉNOM : " + firstName + " | SÉQUENCE ENVOYÉE : " + (alreadyInformed ? "OUI" : "NON"),
    "HISTORIQUE :\n" + historyText,
    "MESSAGE : " + JSON.stringify(text),
    "Réponds UNIQUEMENT en JSON : {\"action\":\"SEND_SEQUENCE|ANSWER_DIRECT|ESCALATE_WITH_REPLY|ESCALATE_SILENT\",\"forceResend\":false,\"category\":\"\",\"badge\":\"\",\"reply\":\"\"}"
  ].join("\n");
  const model = String(cfg.geminiModel || "gemini-2.5-flash").trim();
  try {
    const endpoint = new URL("[https://generativelanguage.googleapis.com/v1beta/models/](https://generativelanguage.googleapis.com/v1beta/models/)" + encodeURIComponent(model) + ":generateContent");
    endpoint.searchParams.set("key", apiKey);
    const res = await fetch(endpoint.toString(), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.25 } }) });
    const data = await res.json();
    if (!data.error) {
      const raw = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
      const parsed = parseGeminiDecision(raw);
      if (parsed && parsed.action && parsed.action !== "REMIND_ABOVE") {
        if (parsed.reply && /---\s*page\s*\d+|base de connaissances ia/i.test(parsed.reply)) {
          return { action: "ANSWER_DIRECT", reply: buildFallbackDirectAnswer(text, firstName) };
        }
        return parsed;
      }
    }
  } catch (_) {}
  if (isQuestion) {
    return { action: "ANSWER_DIRECT", reply: buildFallbackDirectAnswer(text, firstName) };
  }
  return { action: "ESCALATE_SILENT", category: "À répondre", badge: "💬 À vérifier" };
}

async function evaluateAndRespond({ pageId, senderId, token, combinedText, hasAttachments }) {
  const cfg = await getLiveConfig();
  if (cfg.botEnabled === false) return "disabled";
  const eventCfg = resolveActiveEvent(cfg);
  const profile = await getSubscriberProfile(senderId, token);
  const cycleKey = (eventCfg.eventCycleId || eventCfg.id || "ev") + ":" + senderId;
  const alreadyInformed = await getFirestoreProspectState(cycleKey);
  pushLocalHistory(senderId, "user", combinedText || "[Pièce jointe]");
  const pay = detectPayment(combinedText, hasAttachments ? [{ type: "image" }] : []);
  if (pay.isPayment) {
    pausedSubscribers.add(senderId);
    await pushUrgentToFirestore({ psid: senderId, subscriberName: profile.fullName, category: pay.category, badge: pay.badge, messagePreview: pay.preview, reference: pay.reference, time: getMadagascarTimeStr() });
    return "escalated";
  }
  const kwInfo = analyzeKeywordIntent(combinedText, eventCfg.keywords || []);
  const isEventQuestion = /(option|vidéo|video|fitaovana|matériel|materiel|casque|écouteurs|ecouteurs|cahier|stylo|mvola|airtel|orange|numero|numéro|frais|replay|daty|ora|horaire|ianarana|manifeste|moneyfest|voafafa|avereno|prix|ohatrinona|firy|tarif|acompte|30\s*000|85\s*200|149\s*000|\?)/i.test(String(combinedText || ""));
  if (cfg.humanTakeover && pausedSubscribers.has(senderId) && !kwInfo.matchedKeyword && !isEventQuestion) {
    return "paused";
  }
  pausedSubscribers.delete(senderId);
  const historyText = await fetchConversationContext(pageId, senderId, token);
  const decision = await decideWithGemini({ cfg, eventCfg, text: combinedText, alreadyInformed, firstName: profile.firstName, historyText });
  if (decision.action === "SEND_SEQUENCE") {
    await sendCompleteSequence({ psid: senderId, firstName: profile.firstName, fullName: profile.fullName, eventCfg, pageToken: token, includeFirstMessage: true, cycleKey, forceResend: Boolean(decision.forceResend) });
    return "replied";
  } else if (decision.action === "ANSWER_DIRECT") {
    if (decision.reply) await sendHumanTimedText(senderId, decision.reply, token, "AI-Live");
    return "replied";
  } else if (decision.action === "REMIND_ABOVE") {
    const fallbackAns = buildFallbackDirectAnswer(combinedText, profile.firstName);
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
  const model = String((req.body && req.body.model) || "gemini-2.5-flash").trim();
  if (!apiKey) return res.json({ ok: false, text: "Clé API Gemini manquante." });
  try {
    const endpoint = new URL("[https://generativelanguage.googleapis.com/v1beta/models/](https://generativelanguage.googleapis.com/v1beta/models/)" + encodeURIComponent(model) + ":generateContent");
    endpoint.searchParams.set("key", apiKey);
    const r = await fetch(endpoint.toString(), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: "Réponds uniquement: OK" }] }] }) });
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
  const eventCfg = resolveActiveEvent(cfg);
  const keywords = (eventCfg.keywords || []).map((k) => String(k).trim()).filter(Boolean);
  for (const entry of req.body.entry || []) {
    const pageId = entry.id;
    const pageObj = (cfg.pages || []).find((p) => p.pageId === pageId);
    if (!pageObj || !pageObj.active || !pageObj.accessToken) continue;
    const token = pageObj.accessToken;
    for (const change of entry.changes || []) {
      if (change.field === "feed" && change.value && change.value.item === "comment" && change.value.verb === "add") {
        const val = change.value;
        const senderId = val.from && val.from.id;
        if (!senderId || senderId === pageId) continue;
        if (keywords.length && !analyzeKeywordIntent(String(val.message || ""), keywords).matchedKeyword) continue;
        const firstName = ((val.from && val.from.name) || "Ami(e)").split(" ")[0];
        const pubReply = String(eventCfg.publicCommentReply || "").replace(/\{prenom\}/gi, firstName);
        if (eventCfg.enablePublicCommentReply !== false && pubReply) {
          await fetch(GRAPH_API + "/" + encodeURIComponent(val.comment_id) + "/comments?access_token=" + encodeURIComponent(token), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: pubReply }) }).catch(() => {});
        }
        const intro = String(eventCfg.firstPrivateMessage || "").replace(/\{prenom\}/gi, firstName);
        const qrLabel = String(eventCfg.quickReplyLabel || "Recevoir la suite ✨").slice(0, 20);
        const replyData = await sendGraphMessage({ comment_id: val.comment_id }, { text: intro, quick_replies: [{ content_type: "text", title: qrLabel, payload: "MOONLIGHT_CONTINUE_SEQ" }] }, token, "Comment-PrivateReply");
        if (replyData && replyData.recipient_id) pendingCommentReplies.set(replyData.recipient_id, true);
      }
    }
    for (const event of entry.messaging || []) {
      const senderId = event.sender && event.sender.id;
      const recipientId = event.recipient && event.recipient.id;
      if (event.message && event.message.is_echo) {
        if (recipientId && recipientId !== pageId && !event.message.app_id) {
          pausedSubscribers.delete(recipientId);
          const cycleKey = (eventCfg.eventCycleId || eventCfg.id || "ev") + ":" + recipientId;
          const already = await getFirestoreProspectState(cycleKey);
          if (!already && !echoAttemptedUsers.has(cycleKey) && !sendingLocks.has(cycleKey)) {
            echoAttemptedUsers.add(cycleKey);
            const prof = await getSubscriberProfile(recipientId, token);
            enqueueForUser(recipientId, () => sendCompleteSequence({ psid: recipientId, firstName: prof.firstName, fullName: prof.fullName, eventCfg, pageToken: token, includeFirstMessage: true, cycleKey }));
          }
        }
        continue;
      }
      if (!senderId || senderId === pageId || (!event.message && !event.postback)) continue;
      const text = (event.message && event.message.text) || (event.postback && event.postback.title) || "";
      const attachments = (event.message && event.message.attachments) || [];
      if (pendingCommentReplies.has(senderId) || (event.message && event.message.quick_reply && event.message.quick_reply.payload === "MOONLIGHT_CONTINUE_SEQ")) {
        pendingCommentReplies.delete(senderId);
        const profile = await getSubscriberProfile(senderId, token);
        const cycleKey = (eventCfg.eventCycleId || eventCfg.id || "ev") + ":" + senderId;
        enqueueForUser(senderId, () => sendCompleteSequence({ psid: senderId, firstName: profile.firstName, fullName: profile.fullName, eventCfg, pageToken: token, includeFirstMessage: false, cycleKey }));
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
