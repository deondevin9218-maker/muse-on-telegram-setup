// Muse on Telegram — setup bot Worker (card UI, English + Arabic, channel gate)
// Bindings: SETUP_BOT_TOKEN, SETUP_WEBHOOK_SECRET

const PHOTO = 'https://raw.githubusercontent.com/deondevin9218-maker/muse-on-telegram-setup/main/welcome.jpg?v=2'
const CHANNEL = '@Agentnewsw'
const CHANNEL_LINK = 'https://t.me/Agentnewsw'

const T = {
  en: {
    ask: 'Muse on Telegram\nChoose your language.',
    home: 'Muse on Telegram\nPut your Muse AI agent on Telegram — text, photos and video, both ways.\n\n7 short steps, about 10 minutes.\nTap Next to follow, or Steps for the list.\n\nTip: grey names copy on tap; blue links open on tap.',
    steps: [
      'Step 1 — Your Telegram bot\nOpen @BotFather (it opens as an app) and send <code>/newbot</code>. Pick a name and a username ending in bot.\n\nCopy the token he sends — you paste it in Cloudflare in step 3. Keep it out of chats.',
      'Step 2 — Deploy\nOpen this link:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nSign in, connect GitHub, press Create.\n\nIt asks for 3 secrets:\n\n<code>MCP_ADMIN_TOKEN</code>\nany long random text you invent\n\n<code>CREDENTIAL_ENCRYPTION_KEY</code>\n64 random hex chars (0-9, a-f)\n\n<code>MUSE_SDK_TOKEN</code>\nfrom https://gadgets.muse.ai/settings/sdk-tokens\n\nTap a grey name to copy it. Copy your Worker URL when it says Ready.',
      'Step 3 — Cloudflare settings\nYour Worker → Settings → Variables and Secrets → Add:\n\n<code>TELEGRAM_BOT_TOKEN</code> (Secret)\nthe token BotFather gave you in step 1\n\n<code>TELEGRAM_WEBHOOK_SECRET</code> (Secret)\ntap Generate below, keep it for step 5\n\n<code>TELEGRAM_ALLOWED_USER_ID</code> (Variable)\nyour ID from @userinfobot\n\n<code>TELEGRAM_CHAT_ID</code> (Variable)\nthe same ID\n\nTip: tap a grey name to copy.',
      'Step 4 — Connect Muse\nIn muse.ai tell Muse:\n\nAdd a custom connector named Muse Knock for <code>https://YOUR-WORKER/mcp</code> with Bearer token <code>MCP_ADMIN_TOKEN</code>\n\nOpen the Connect card and paste the token.\n\nIn an Alerts side chat ask Muse:\nCreate a browser setup link for this chat with MuseKnock.\n\nOpen the link right away and sign in.',
      'Step 5 — Webhook\nOpen this link in a browser (put your bot token and the webhook secret from step 3 into it):\n\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&amp;secret_token=YOUR_WEBHOOK_SECRET\n\nIt should say Webhook was set.',
      'Step 6 — Muse replies in Telegram\nIn the Alerts chat tell Muse:\n\nRefresh the MuseKnock tools. Answer Telegram messages with <code>send_telegram_message</code>. Send videos with POST <code>https://YOUR-WORKER/v1/telegram/media?kind=video</code> (Bearer <code>MCP_ADMIN_TOKEN</code>, raw bytes, Content-Type video/mp4).\n\nApprove her cards, choosing Always allow for this site.',
      'Step 7 — Test\nMessage your bot. It should show in Alerts and Muse should answer you in Telegram.\n\nSend her a photo and ask: what is this? — she can see it.\n\nStuck? Send <code>/check https://your-worker.workers.dev</code> to see what is done.',
    ],
    menu: 'Steps — tap one:',
    prev: 'Back', next: 'Next', start: 'Start ▸', menuLabel: '☰ Steps', checkLabel: '🔍 Check',
    genLabel: '🎲 Generate webhook secret',
    genResult: (s) => 'TELEGRAM_WEBHOOK_SECRET\ntap the code to copy:\n\n<code>' + s + '</code>\n\nPut it in Cloudflare as a Secret, and use the same text in the step 5 link.',
    backHome: '⌂ Home', stepTitle: 'Step',
    checkAsk: 'Send: /check https://your-worker.workers.dev',
    gate: 'To use this bot, join our channel first.',
    joined: 'I joined ✅',
    notYet: 'You are not in the channel yet — join, then tap I joined.',
  },
  ar: {
    ask: 'Muse on Telegram\nاختر لغتك.',
    home: 'Muse on Telegram\nضع وكيل Muse الخاص بك على تليجرام — نصوص وصور وفيديو في الاتجاهين.\n\n7 خطوات قصيرة، نحو 10 دقائق.\nاضغط التالي للمتابعة، أو الخطوات للقائمة.\n\nملاحظة: الأسماء الرمادية تنسخ بلمسة، والروابط الزرقاء تفتح بلمسة.',
    steps: [
      'الخطوة 1 — بوتك على تليجرام\nافتح @BotFather (صار تطبيقًا) وأرسل <code>/newbot</code>. اختر اسمًا ومعرّفًا ينتهي بـ bot.\n\nانسخ التوكن — ستضعه في Cloudflare في الخطوة 3. لا تضعه في أي محادثة.',
      'الخطوة 2 — النشر\nافتح هذا الرابط:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nسجّل الدخول واربط GitHub واضغط Create.\n\nيطلب 3 أسرار:\n\n<code>MCP_ADMIN_TOKEN</code>\nأي نص طويل عشوائي تختاره\n\n<code>CREDENTIAL_ENCRYPTION_KEY</code>\n64 حرف hex عشوائي (0-9، a-f)\n\n<code>MUSE_SDK_TOKEN</code>\nمن https://gadgets.muse.ai/settings/sdk-tokens\n\nاضغط على الاسم الرمادي لنسخه. انسخ رابط العامل عند ظهور Ready.',
      'الخطوة 3 — إعدادات Cloudflare\nالعامل ← Settings ← Variables and Secrets ← Add:\n\n<code>TELEGRAM_BOT_TOKEN</code> (Secret)\nتوكن BotFather من الخطوة 1\n\n<code>TELEGRAM_WEBHOOK_SECRET</code> (Secret)\nاضغط توليد بالأسفل واحفظه للخطوة 5\n\n<code>TELEGRAM_ALLOWED_USER_ID</code> (Variable)\nمعرّفك من @userinfobot\n\n<code>TELEGRAM_CHAT_ID</code> (Variable)\nنفس المعرّف\n\nملاحظة: اضغط على الاسم الرمادي لنسخه.',
      'الخطوة 4 — ربط Muse\nفي muse.ai قل لـ Muse:\n\nAdd a custom connector named Muse Knock for <code>https://YOUR-WORKER/mcp</code> with Bearer token <code>MCP_ADMIN_TOKEN</code>\n\nافتح بطاقة الربط وضع التوكن هناك.\n\nفي محادثة جانبية باسم Alerts اطلب من Muse:\nCreate a browser setup link for this chat with MuseKnock.\n\nوافتح الرابط فورًا وسجّل الدخول.',
      'الخطوة 5 — الويب هوك\nافتح هذا الرابط في المتصفح (مع توكن البوت وسر الويب هوك من الخطوة 3):\n\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&amp;secret_token=YOUR_WEBHOOK_SECRET\n\nيجب أن يظهر Webhook was set.',
      'الخطوة 6 — ردود Muse في تليجرام\nفي محادثة Alerts قل لـ Muse:\n\nRefresh the MuseKnock tools. Answer Telegram messages with <code>send_telegram_message</code>. Send videos with POST <code>https://YOUR-WORKER/v1/telegram/media?kind=video</code> (Bearer <code>MCP_ADMIN_TOKEN</code>, raw bytes, Content-Type video/mp4).\n\nوافق على بطاقات الأذونات واختر Always allow لهذا الموقع.',
      'الخطوة 7 — جرّب\nأرسل رسالة لبوتك. ستظهر في Alerts ويرد Muse عليك في تليجرام.\n\nأرسل صورة واسأل: ما هذه؟ — يستطيع رؤيتها.\n\nعلقت؟ أرسل <code>/check https://your-worker.workers.dev</code> لتعرف ما أُنجز.',
    ],
    menu: 'الخطوات — اختر واحدة:',
    prev: 'السابق', next: 'التالي', start: 'ابدأ ◂', menuLabel: '☰ الخطوات', checkLabel: '🔍 فحص',
    genLabel: '🎲 توليد سر الويب هوك',
    genResult: (s) => 'TELEGRAM_WEBHOOK_SECRET\nاضغط على الكود لنسخه:\n\n<code>' + s + '</code>\n\nضعه في Cloudflare كـ Secret، واستخدم نفس النص في رابط الخطوة 5.',
    backHome: '⌂ الرئيسية', stepTitle: 'خطوة',
    checkAsk: 'أرسل: /check https://your-worker.workers.dev',
    gate: 'لاستخدام هذا البوت، انضم إلى قناتنا أولاً.',
    joined: 'انضممت ✅',
    notYet: 'لم تنضم إلى القناة بعد — انضم ثم اضغط انضممت.',
  },
}

const TOTAL = 7
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function kb(lang, screen) {
  const L = T[lang]
  if (screen === 'home') return { inline_keyboard: [[{ text: L.start, callback_data: `s:${lang}:1` }], [{ text: L.menuLabel, callback_data: `m:${lang}` }]] }
  if (screen === 'menu') {
    return { inline_keyboard: [[{ text: '1', callback_data: `s:${lang}:1` }, { text: '2', callback_data: `s:${lang}:2` }, { text: '3', callback_data: `s:${lang}:3` }, { text: '4', callback_data: `s:${lang}:4` }], [{ text: '5', callback_data: `s:${lang}:5` }, { text: '6', callback_data: `s:${lang}:6` }, { text: '7', callback_data: `s:${lang}:7` }], [{ text: L.backHome, callback_data: `s:${lang}:0` }]] }
  }
  const n = Number(screen)
  const row = [{ text: L.prev, callback_data: `s:${lang}:${Math.max(1, n - 1)}` }, { text: `${L.stepTitle} ${n}/${TOTAL}`, callback_data: `m:${lang}` }, { text: L.next, callback_data: `s:${lang}:${Math.min(TOTAL, n + 1)}` }]
  const rows = [row, [{ text: L.menuLabel, callback_data: `m:${lang}` }, { text: L.checkLabel, callback_data: `c:${lang}` }]]
  if (n === 3) rows.push([{ text: L.genLabel, callback_data: `w:${lang}` }])
  return { inline_keyboard: rows }
}

function cardText(lang, screen) {
  if (screen === 'home' || screen === '0') return T[lang].home
  if (screen === 'menu') return T[lang].menu
  const n = Math.min(TOTAL, Math.max(1, Number(screen)))
  return T[lang].steps[n - 1]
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

function randomStr(n) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  const bytes = crypto.getRandomValues(new Uint8Array(n))
  return Array.from(bytes, b => alphabet[b % alphabet.length]).join('')
}

async function sendPhoto(env, chatId) {
  await api(env, 'sendPhoto', {
    chat_id: chatId, photo: PHOTO, caption: T.en.ask, parse_mode: 'HTML',
    reply_markup: { inline_keyboard: [[{ text: 'English 🇬🇧', callback_data: 'lang:en' }, { text: 'العربية', callback_data: 'lang:ar' }]] },
  })
}

async function showCard(env, chatId, messageId, lang, screen) {
  await api(env, 'editMessageCaption', {
    chat_id: chatId, message_id: messageId, caption: cardText(lang, screen), parse_mode: 'HTML',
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
    if (!r.ok) return api(env, 'sendMessage', { chat_id: chatId, text: esc(`${u}/health → ${r.status}. Check the Worker URL.`) })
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
    return api(env, 'sendMessage', { chat_id: chatId, text: `<code>${esc(u)}</code>\n` + lines.join('\n'), parse_mode: 'HTML' })
  } catch {
    return api(env, 'sendMessage', { chat_id: chatId, text: esc(`Couldn't reach ${u}. Check the URL.`) })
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
    if (kind === 'w') return api(env, 'sendMessage', { chat_id: chatId, text: T[L].genResult(randomStr(32)), parse_mode: 'HTML' })
    return
  }
  const msg = update?.message
  if (!msg || !msg.text) return
  const chatId = msg.chat.id
  if (!(await isMember(env, msg.from.id))) return sendGate(env, chatId)
  const text = msg.text.trim()
  const lower = text.toLowerCase()
  if (lower === '/start' || lower === 'start' || lower === '/help' || lower === 'help') return sendPhoto(env, chatId)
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
