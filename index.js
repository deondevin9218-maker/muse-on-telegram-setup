// Muse on Telegram — setup bot Worker (card UI, English + Arabic, channel gate)
// Bindings: SETUP_BOT_TOKEN, SETUP_WEBHOOK_SECRET

const PHOTO = 'https://raw.githubusercontent.com/deondevin9218-maker/muse-on-telegram-setup/main/welcome.jpg?v=2'
const CHANNEL = '@Agentnewsw'
const CHANNEL_LINK = 'https://t.me/Agentnewsw'

const T = {
  en: {
    ask: 'Muse on Telegram\nChoose your language.',
    home: 'Muse on Telegram\nPut your Muse AI agent on Telegram — text, photos and video, both ways.\n\n7 short steps, about 10 minutes.\nTap Next to follow, or Steps for the list.',
    steps: [
      'Step 1 — Your Telegram bot\nOpen @BotFather (it opens as an app) and send /newbot. Pick a name and a username ending in bot.\n\nCopy the token he sends — you will paste it in Cloudflare in step 3. Keep it out of chats.',
      'Step 2 — Deploy\nOpen:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nSign in, connect GitHub, press Create.\nIt asks for 3 secrets — tap 🎲 Secrets here to get ready-made values you can paste.\n\nCopy your Worker URL when it says Ready.',
      'Step 3 — Cloudflare settings\nYour Worker → Settings → Variables and Secrets → Add:\n• TELEGRAM_BOT_TOKEN (Secret) — the token from step 1\n• TELEGRAM_WEBHOOK_SECRET (Secret) — tap 🎲 Secrets\n• TELEGRAM_ALLOWED_USER_ID (Variable) — your ID\n• TELEGRAM_CHAT_ID (Variable) — same ID\n\nGet your ID from @userinfobot.',
      'Step 4 — Connect Muse\nIn muse.ai tell Muse:\nAdd a custom connector named Muse Knock for https://YOUR-WORKER/mcp with Bearer <MCP_ADMIN_TOKEN>\n\nOpen the Connect card and paste the token.\nIn an Alerts side chat ask Muse:\nCreate a browser setup link for this chat with MuseKnock.\nOpen the link right away and sign in.',
      'Step 5 — Webhook\nOpen one browser link (put your bot token and webhook secret in):\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&secret_token=YOUR_WEBHOOK_SECRET\n\nIt should say Webhook was set.',
      'Step 6 — Muse replies in Telegram\nIn the Alerts chat tell Muse:\nRefresh the MuseKnock tools. Answer Telegram messages with send_telegram_message. Send videos with POST https://YOUR-WORKER/v1/telegram/media?kind=video (Bearer MCP_ADMIN_TOKEN, raw bytes, Content-Type video/mp4).\n\nApprove her cards, choosing Always allow for this site.',
      'Step 7 — Test\nMessage your bot. It should show in Alerts and Muse should answer you in Telegram.\n\nSend her a photo and ask: what is this? — she can see it.\n\nStuck? Send /check <your Worker URL> to see what is done.',
    ],
    menu: 'Steps — tap one:',
    prev: 'Back', next: 'Next', start: 'Start ▸', menuLabel: '☰ Steps', checkLabel: '🔍 Check', secretsLabel: '🎲 Secrets',
    backHome: '⌂ Home', stepTitle: 'Step',
    checkAsk: 'Send: /check https://your-worker.workers.dev',
    secrets: (a, b, c) => 'Here are ready-made values — copy each into Cloudflare as asked.\n\nMCP_ADMIN_TOKEN:\n' + a + '\n\nCREDENTIAL_ENCRYPTION_KEY:\n' + b + '\n\nTELEGRAM_WEBHOOK_SECRET:\n' + c + '\n\nKeep them secret. Tap 🎲 Secrets again for fresh ones.',
    gate: 'To use this bot, join our channel first.',
    joined: 'I joined ✅',
    notYet: 'You are not in the channel yet — join, then tap I joined.',
  },
  ar: {
    ask: 'Muse on Telegram\nاختر لغتك.',
    home: 'Muse on Telegram\nضع وكيل Muse الخاص بك على تليجرام — نصوص وصور وفيديو في الاتجاهين.\n\n7 خطوات قصيرة، نحو 10 دقائق.\nاضغط التالي للمتابعة، أو الخطوات للقائمة.',
    steps: [
      'الخطوة 1 — بوتك على تليجرام\nافتح @BotFather (صار تطبيقًا) وأرسل /newbot. اختر اسمًا ومعرّفًا ينتهي بـ bot.\n\nانسخ التوكن — ستضعه في Cloudflare في الخطوة 3. لا تضعه في أي محادثة.',
      'الخطوة 2 — النشر\nافتح:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nسجّل الدخول واربط GitHub واضغط Create.\nيطلب 3 أسرار — اضغط 🎲 أسرار هنا لتحصل على قيم جاهزة تنسخها.\n\nانسخ رابط العامل عند ظهور Ready.',
      'الخطوة 3 — إعدادات Cloudflare\nالعامل ← Settings ← Variables and Secrets ← Add:\n• TELEGRAM_BOT_TOKEN (Secret) — التوكن من الخطوة 1\n• TELEGRAM_WEBHOOK_SECRET (Secret) — اضغط 🎲 أسرار\n• TELEGRAM_ALLOWED_USER_ID (Variable) — معرّفك\n• TELEGRAM_CHAT_ID (Variable) — نفس المعرّف\n\nمعرّفك من @userinfobot.',
      'الخطوة 4 — ربط Muse\nفي muse.ai قل لـ Muse:\nAdd a custom connector named Muse Knock for https://YOUR-WORKER/mcp with Bearer <MCP_ADMIN_TOKEN>\n\nافتح بطاقة الربط وضع التوكن هناك.\nفي محادثة جانبية باسم Alerts اطلب من Muse:\nCreate a browser setup link for this chat with MuseKnock.\nوافتح الرابط فورًا وسجّل الدخول.',
      'الخطوة 5 — الويب هوك\nافتح هذا الرابط في المتصفح مع توكن البوت والسر:\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&secret_token=YOUR_WEBHOOK_SECRET\n\nيجب أن يظهر Webhook was set.',
      'الخطوة 6 — ردود Muse في تليجرام\nفي محادثة Alerts قل لـ Muse:\nRefresh the MuseKnock tools. Answer Telegram messages with send_telegram_message. Send videos with POST https://YOUR-WORKER/v1/telegram/media?kind=video (Bearer MCP_ADMIN_TOKEN, raw bytes, Content-Type video/mp4).\n\nوافق على بطاقات الأذونات واختر Always allow لهذا الموقع.',
      'الخطوة 7 — جرّب\nأرسل رسالة لبوتك. ستظهر في Alerts ويرد Muse عليك في تليجرام.\n\nأرسل صورة واسأل: ما هذه؟ — يستطيع رؤيتها.\n\nعلقت؟ أرسل /check <رابط العامل> لتعرف ما أُنجز.',
    ],
    menu: 'الخطوات — اختر واحدة:',
    prev: 'السابق', next: 'التالي', start: 'ابدأ ◂', menuLabel: '☰ الخطوات', checkLabel: '🔍 فحص', secretsLabel: '🎲 أسرار',
    backHome: '⌂ الرئيسية', stepTitle: 'خطوة',
    checkAsk: 'أرسل: /check https://your-worker.workers.dev',
    secrets: (a, b, c) => 'قيم جاهزة — انسخ كل واحدة إلى Cloudflare كما يُطلب.\n\nMCP_ADMIN_TOKEN:\n' + a + '\n\nCREDENTIAL_ENCRYPTION_KEY:\n' + b + '\n\nTELEGRAM_WEBHOOK_SECRET:\n' + c + '\n\nاحفظها سرًا. اضغط 🎲 أسرار لقيم جديدة.',
    gate: 'لاستخدام هذا البوت، انضم إلى قناتنا أولاً.',
    joined: 'انضممت ✅',
    notYet: 'لم تنضم إلى القناة بعد — انضم ثم اضغط انضممت.',
  },
}

const TOTAL = 7
const strip = (s) => String(s).replace(/[*_`]/g, '')

function kb(lang, screen) {
  const L = T[lang]
  if (screen === 'home') return { inline_keyboard: [[{ text: L.start, callback_data: `s:${lang}:1` }], [{ text: L.menuLabel, callback_data: `m:${lang}` }, { text: L.secretsLabel, callback_data: `g:${lang}` }]] }
  if (screen === 'menu') {
    return { inline_keyboard: [[{ text: '1', callback_data: `s:${lang}:1` }, { text: '2', callback_data: `s:${lang}:2` }, { text: '3', callback_data: `s:${lang}:3` }, { text: '4', callback_data: `s:${lang}:4` }], [{ text: '5', callback_data: `s:${lang}:5` }, { text: '6', callback_data: `s:${lang}:6` }, { text: '7', callback_data: `s:${lang}:7` }], [{ text: L.secretsLabel, callback_data: `g:${lang}` }, { text: L.backHome, callback_data: `s:${lang}:0` }]] }
  }
  const n = Number(screen)
  const row = [{ text: L.prev, callback_data: `s:${lang}:${Math.max(1, n - 1)}` }, { text: `${L.stepTitle} ${n}/${TOTAL}`, callback_data: `m:${lang}` }, { text: L.next, callback_data: `s:${lang}:${Math.min(TOTAL, n + 1)}` }]
  return { inline_keyboard: [row, [{ text: L.menuLabel, callback_data: `m:${lang}` }, { text: L.checkLabel, callback_data: `c:${lang}` }, { text: L.secretsLabel, callback_data: `g:${lang}` }]] }
}

function cardText(lang, screen) {
  const L = T[lang]
  if (screen === 'home' || screen === '0') return L.home
  if (screen === 'menu') return L.menu
  const n = Math.min(TOTAL, Math.max(1, Number(screen)))
  return L.steps[n - 1]
}

async function api(env, method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
  })
  return r.ok
}

async function isMember(env, userId) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/getChatMember?chat_id=${encodeURIComponent(CHANNEL)}&user_id=${userId}`)
    const j = await r.json()
    const s = j?.result?.status
    return Boolean(j.ok && (s === 'creator' || s === 'administrator' || s === 'member'))
  } catch { return false }
}

function gateKb() {
  return { inline_keyboard: [[{ text: 'Join channel', url: CHANNEL_LINK }], [{ text: 'I joined ✅', callback_data: 'joined' }]] }
}

async function sendGate(env, chatId) {
  await api(env, 'sendMessage', { chat_id: chatId, text: T.en.gate, reply_markup: gateKb() })
}

function randomStr(n, alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789') {
  const bytes = crypto.getRandomValues(new Uint8Array(n))
  return Array.from(bytes, b => alphabet[b % alphabet.length]).join('')
}

async function sendSecrets(env, chatId, lang) {
  const L = T[lang]
  await api(env, 'sendMessage', { chat_id: chatId, text: strip(L.secrets(randomStr(40), randomStr(64, '0123456789abcdef'), randomStr(32))) })
}

async function sendPhoto(env, chatId) {
  await api(env, 'sendPhoto', {
    chat_id: chatId, photo: PHOTO, caption: strip(T.en.ask),
    reply_markup: { inline_keyboard: [[{ text: 'English 🇬🇧', callback_data: 'lang:en' }, { text: 'العربية', callback_data: 'lang:ar' }]] },
  })
}

async function showCard(env, chatId, messageId, lang, screen) {
  await api(env, 'editMessageCaption', {
    chat_id: chatId, message_id: messageId, caption: strip(cardText(lang, screen)),
    reply_markup: kb(lang, screen === 'home' ? 'home' : screen),
  })
}

async function checkWorker(env, chatId, url, lang) {
  const L = T[lang || 'en']
  let u = (url || '').trim()
  if (!u) return api(env, 'sendMessage', { chat_id: chatId, text: L.checkAsk })
  if (!/^https?:\/\//.test(u)) u = 'https://' + u
  u = u.replace(/\/+$/, '')
  try {
    const r = await fetch(u + '/health', { headers: { accept: 'application/json' } })
    if (!r.ok) return api(env, 'sendMessage', { chat_id: chatId, text: `${u}/health → ${r.status}. Check the Worker URL.` })
    const h = await r.json()
    if (h.app !== 'muse-on-telegram') return api(env, 'sendMessage', { chat_id: chatId, text: 'That URL is not a Muse on Telegram Worker.' })
    const lines = [
      (h.telegramConfigured ? '✅' : '❌') + ' TELEGRAM_BOT_TOKEN' + (h.telegramConfigured ? '' : ' (step 3)'),
      (h.webhookSecretSet ? '✅' : '❌') + ' TELEGRAM_WEBHOOK_SECRET' + (h.webhookSecretSet ? '' : ' (step 3)'),
      (h.allowedUserSet && h.chatIdSet ? '✅' : '❌') + ' TELEGRAM_ALLOWED_USER_ID + TELEGRAM_CHAT_ID' + (h.allowedUserSet && h.chatIdSet ? '' : ' (step 3)'),
      (h.mcpAdminTokenSet && h.encryptionKeySet ? '✅' : '❌') + ' MCP_ADMIN_TOKEN + CREDENTIAL_ENCRYPTION_KEY' + (h.mcpAdminTokenSet && h.encryptionKeySet ? '' : ' (step 2)'),
      (h.museSdkTokenSet ? '✅' : '❌') + ' MUSE_SDK_TOKEN' + (h.museSdkTokenSet ? '' : ' (step 2)'),
      h.musePaired ? '✅ Muse connected' : '➖ Muse not connected yet (step 4)',
    ]
    return api(env, 'sendMessage', { chat_id: chatId, text: `${u}\n` + lines.join('\n') })
  } catch {
    return api(env, 'sendMessage', { chat_id: chatId, text: `Couldn't reach ${u}. Check the URL.` })
  }
}

async function handleUpdate(env, update) {
  if (update?.callback_query) {
    const q = update.callback_query
    await api(env, 'answerCallbackQuery', { callback_query_id: q.id })
    const data = q.data || ''
    const chatId = q.message?.chat?.id
    const msgId = q.message?.message_id
    if (!chatId) return
    const member = await isMember(env, q.from.id)
    if (data === 'joined') {
      if (member) return sendPhoto(env, chatId)
      return api(env, 'sendMessage', { chat_id: chatId, text: T.en.notYet, reply_markup: gateKb() })
    }
    if (!member) return sendGate(env, chatId)
    if (!msgId) return
    if (data.startsWith('lang:')) {
      const lang = data.slice(5) === 'ar' ? 'ar' : 'en'
      return showCard(env, chatId, msgId, lang, 'home')
    }
    const [kind, lang, n] = data.split(':')
    const L = lang === 'ar' ? 'ar' : 'en'
    if (kind === 'm') return showCard(env, chatId, msgId, L, 'menu')
    if (kind === 's') return showCard(env, chatId, msgId, L, n === '0' ? 'home' : n || '1')
    if (kind === 'c') return api(env, 'sendMessage', { chat_id: chatId, text: T[L].checkAsk })
    if (kind === 'g') return sendSecrets(env, chatId, L)
    return
  }
  const msg = update?.message
  if (!msg || !msg.text) return
  const chatId = msg.chat.id
  if (!(await isMember(env, msg.from.id))) return sendGate(env, chatId)
  const text = msg.text.trim()
  const lower = text.toLowerCase()
  if (lower === '/start' || lower === 'start' || lower === '/help' || lower === 'help') return sendPhoto(env, chatId)
  if (lower.startsWith('/secrets')) return sendSecrets(env, chatId, /[\u0600-\u06FF]/.test(text) ? 'ar' : 'en')
  if (lower.startsWith('/check')) {
    const ar = /[\u0600-\u06FF]/.test(text)
    return checkWorker(env, chatId, text.slice(6).trim(), ar ? 'ar' : 'en')
  }
  return sendPhoto(env, chatId)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (request.method === 'GET' && url.pathname === '/') {
      return new Response('<h1>Muse on Telegram — setup bot</h1><p>Message <b>@Muse_on_telegram_bot</b> in Telegram and send /start.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } })
    }
    if (request.method === 'GET' && url.pathname === '/health') {
      return Response.json({ app: 'muse-on-telegram-setup', ok: true, configured: Boolean(env.SETUP_BOT_TOKEN && env.SETUP_WEBHOOK_SECRET) })
    }
    if (request.method === 'GET' && url.pathname === '/set-webhook') {
      if (!env.SETUP_WEBHOOK_SECRET || url.searchParams.get('key') !== env.SETUP_WEBHOOK_SECRET) return new Response('Not authorized', { status: 403 })
      if (!env.SETUP_BOT_TOKEN) return new Response('SETUP_BOT_TOKEN is not set in this Worker yet.', { status: 500 })
      const r = await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/setWebhook`, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url: `${url.origin}/v1/hooks/telegram`, secret_token: env.SETUP_WEBHOOK_SECRET, allowed_updates: ['message', 'callback_query'] }),
      })
      return new Response(await r.text(), { status: r.status, headers: { 'content-type': 'application/json' } })
    }
    if (request.method === 'POST' && url.pathname === '/v1/hooks/telegram') {
      if (env.SETUP_WEBHOOK_SECRET) {
        const token = request.headers.get('X-Telegram-Bot-Api-Secret-Token')
        if (token !== env.SETUP_WEBHOOK_SECRET) return new Response('Unauthorized', { status: 401 })
      }
      let update
      try { update = await request.json() } catch { return new Response('Bad request', { status: 400 }) }
      try { await handleUpdate(env, update) } catch (e) { console.error('handleUpdate failed', e) }
      return new Response('ok')
    }
    return new Response('Not found', { status: 404 })
  },
}
