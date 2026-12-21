// Muse on Telegram — setup bot Worker (card UI, English + Arabic, channel gate)
// Bindings: SETUP_BOT_TOKEN, SETUP_WEBHOOK_SECRET, SETUP_KV (KV namespace)
// Optional vars: SETUP_CHANNEL_ID (numeric id or @username), SETUP_CHANNEL_LINK (invite link)

const PHOTO = 'https://raw.githubusercontent.com/deondevin9218-maker/muse-on-telegram-setup/main/welcome.jpg?v=2'
const DEFAULT_CHANNEL = '@Agentnewsw'
const DEFAULT_CHANNEL_LINK = 'https://t.me/+WRpcW9juRaJkMTI0'
const channel = (env) => (env.SETUP_CHANNEL_ID || DEFAULT_CHANNEL).trim()
const channelLink = (env) => (env.SETUP_CHANNEL_LINK || DEFAULT_CHANNEL_LINK).trim()

const T = {
  en: {
    ask: 'Muse on Telegram\nChoose your language.',
    home: 'Muse on Telegram\nPut your Muse AI agent on Telegram — text, photos and video, both ways.\n\n7 short steps, about 10 minutes.\nTap Next to follow, or Steps for the list.\n\nTip: grey names copy on tap; blue links open on tap.',
    steps: [
      'Step 1 — Make your bot\nOpen @BotFather (it opens as an app), send <code>/newbot</code>, pick a name and a username ending in bot.\n\nBotFather shows your bot with a token box — tap Copy. You paste it in Cloudflare in step 3.',
      'Step 2 — Deploy\nOpen this link:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nSign in, connect GitHub, press Create. The wizard asks for 3 secrets:\n\n<code>MCP_ADMIN_TOKEN</code>\nyou invent it — tap Generate below\n\n<code>CREDENTIAL_ENCRYPTION_KEY</code>\nalso from Generate below\n\n<code>MUSE_SDK_TOKEN</code>\ncopy from https://gadgets.muse.ai/settings/sdk-tokens\n\nKeep the first two for step 4. Copy your Worker URL when it says Ready.',
      'Step 3 — Cloudflare settings\nYour Worker → Settings → Variables and Secrets → Add.\n\nAs Secret:\n\n<code>TELEGRAM_BOT_TOKEN</code>\nthe token BotFather gave you in step 1\n\n<code>TELEGRAM_WEBHOOK_SECRET</code>\ntap Generate below, keep it for step 5\n\nAs Variable:\n\n<code>TELEGRAM_ALLOWED_USER_ID</code>\nyour ID from @userinfobot\n\n<code>TELEGRAM_CHAT_ID</code>\nthe same ID\n\nTip: tap a grey name to copy.',
      'Step 4 — Connect Muse\nIn muse.ai tell Muse (tap the prompt to copy):\n\n<code>Add a custom connector named Muse Knock for https://YOUR-WORKER/mcp with Bearer token MCP_ADMIN_TOKEN</code>\n\nOpen the Connect card and paste the MCP_ADMIN_TOKEN you invented in step 2.\n\nIn an Alerts side chat ask Muse (tap to copy):\n\n<code>Create a browser setup link for this chat with MuseKnock.</code>\n\nOpen the link right away and sign in.',
      'Step 5 — Webhook\nOpen this link in a browser (put your bot token and the webhook secret from step 3 into it):\n\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&amp;secret_token=YOUR_WEBHOOK_SECRET\n\nIt should say Webhook was set.',
      'Step 6 — Muse replies in Telegram\nIn the Alerts chat tell Muse (tap to copy):\n\n<code>Refresh the MuseKnock tools. Answer Telegram messages with send_telegram_message. Send videos with POST https://YOUR-WORKER/v1/telegram/media?kind=video (Bearer MCP_ADMIN_TOKEN, raw bytes, Content-Type video/mp4).</code>\n\nApprove her cards, choosing Always allow for this site.',
      'Step 7 — Test\nMessage your bot. It should show in Alerts and Muse should answer you in Telegram.\n\nSend her a photo and ask: what is this? — she can see it.\n\nStuck? Send <code>/check https://your-worker.workers.dev</code> to see what is done.',
    ],
    menu: 'Steps — tap one:',
    prev: 'Back', next: 'Next', start: 'Start ▸', menuLabel: '☰ Steps', checkLabel: '🔍 Check',
    genLabel: '🎲 Generate webhook secret',
    genLabel2: '🎲 Generate MCP token + encryption key',
    genResult2: (a, b) => 'MCP_ADMIN_TOKEN\ntap to copy:\n\n<code>' + a + '</code>\n\nCREDENTIAL_ENCRYPTION_KEY\ntap to copy:\n\n<code>' + b + '</code>\n\nPaste each where the deploy wizard asks.',
    genResult: (s) => 'TELEGRAM_WEBHOOK_SECRET\ntap the code to copy:\n\n<code>' + s + '</code>\n\nPut it in Cloudflare as a Secret, and use the same text in the step 5 link.',
    backHome: '⌂ Home', stepTitle: 'Step',
    checkAsk: 'Send: /check https://your-worker.workers.dev',
    gate: 'To use this bot, join our channel first, then tap I joined.',
    joinBtn: 'Join channel',
    joined: 'I joined ✅',
    notYet: 'Not in the channel yet — tap Join channel, then tap I joined.',
    approved: 'You are in — let us start.',
  },
  ar: {
    ask: 'Muse on Telegram\nاختر لغتك.',
    home: 'Muse on Telegram\nضع وكيل Muse الخاص بك على تليجرام — نصوص وصور وفيديو في الاتجاهين.\n\n7 خطوات قصيرة، نحو 10 دقائق.\nاضغط التالي للمتابعة، أو الخطوات للقائمة.\n\nملاحظة: الأسماء الرمادية تنسخ بلمسة، والروابط الزرقاء تفتح بلمسة.',
    steps: [
      'الخطوة 1 — اعمل بوتك\nافتح @BotFather وأرسل <code>/newbot</code>، اختر اسمًا وعنوانًا ينتهي بـ bot.\n\nBotFather يعرض بوتك مع خانة توكن — اضغط Copy. هنحطه في Cloudflare في الخطوة 3.',
      'الخطوة 2 — النشر\nافتح هذا الرابط:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nسجّل الدخول واربط GitHub واضغط Create. الويزارد يطلب 3 أسرار:\n\n<code>MCP_ADMIN_TOKEN</code>\nأنت اللي تخترعه — اضغط توليد بالأسفل\n\n<code>CREDENTIAL_ENCRYPTION_KEY</code>\nبرضه من زر التوليد تحت\n\n<code>MUSE_SDK_TOKEN</code>\nانسخه من https://gadgets.muse.ai/settings/sdk-tokens\n\nاحفظ أول اتنين للخطوة 4. انسخ رابط العامل عند ظهور Ready.',
      'الخطوة 3 — إعدادات Cloudflare\nالعامل ← Settings ← Variables and Secrets ← Add.\n\nبنوع Secret:\n\n<code>TELEGRAM_BOT_TOKEN</code>\nتوكن BotFather من الخطوة 1\n\n<code>TELEGRAM_WEBHOOK_SECRET</code>\nاضغط توليد بالأسفل واحفظه للخطوة 5\n\nبنوع Variable:\n\n<code>TELEGRAM_ALLOWED_USER_ID</code>\nمعرّفك من @userinfobot\n\n<code>TELEGRAM_CHAT_ID</code>\nنفس المعرّف\n\nملاحظة: اضغط على الاسم الرمادي لنسخه.',
      'الخطوة 4 — ربط Muse\nفي muse.ai قل لـ Muse (اضغط على البرومبت لنسخه):\n\n<code>Add a custom connector named Muse Knock for https://YOUR-WORKER/mcp with Bearer token MCP_ADMIN_TOKEN</code>\n\nافتح بطاقة الربط وضع الـ MCP_ADMIN_TOKEN اللي اخترعته في الخطوة 2.\n\nفي محادثة جانبية باسم Alerts اطلب من Muse (اضغط للنسخ):\n\n<code>Create a browser setup link for this chat with MuseKnock.</code>\n\nوافتح الرابط فورًا وسجّل الدخول.',
      'الخطوة 5 — الويب هوك\nافتح هذا الرابط في المتصفح (مع توكن البوت وسر الويب هوك من الخطوة 3):\n\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&amp;secret_token=YOUR_WEBHOOK_SECRET\n\nيجب أن يظهر Webhook was set.',
      'الخطوة 6 — ردود Muse في تليجرام\nفي محادثة Alerts قل لـ Muse (اضغط للنسخ):\n\n<code>Refresh the MuseKnock tools. Answer Telegram messages with send_telegram_message. Send videos with POST https://YOUR-WORKER/v1/telegram/media?kind=video (Bearer MCP_ADMIN_TOKEN, raw bytes, Content-Type video/mp4).</code>\n\nوافق على بطاقات الأذونات واختر Always allow لهذا الموقع.',
      'الخطوة 7 — جرّب\nأرسل رسالة لبوتك. ستظهر في Alerts ويرد Muse عليك في تليجرام.\n\nأرسل صورة واسأل: ما هي؟ — يستطيع رؤيتها.\n\nعلقت؟ أرسل <code>/check https://your-worker.workers.dev</code> لتعرف ما أُنجز.',
    ],
    menu: 'الخطوات — اختر واحدة:',
    prev: 'السابق', next: 'التالي', start: 'ابدأ ◂', menuLabel: '☰ الخطوات', checkLabel: '🔍 فحص',
    genLabel: '🎲 توليد سر الويب هوك',
    genLabel2: '🎲 توليد توكن MCP ومفتاح التشفير',
    genResult2: (a, b) => 'MCP_ADMIN_TOKEN\nاضغط للنسخ:\n\n<code>' + a + '</code>\n\nCREDENTIAL_ENCRYPTION_KEY\nاضغط للنسخ:\n\n<code>' + b + '</code>\n\nضعهما مكان ما يطلبهما الويزارد.',
    genResult: (s) => 'TELEGRAM_WEBHOOK_SECRET\nاضغط على الكود لنسخه:\n\n<code>' + s + '</code>\n\nضعه في Cloudflare بنوع Secret، واستخدم نفس النص في رابط الخطوة 5.',
    backHome: '⌂ الرئيسية', stepTitle: 'خطوة',
    checkAsk: 'أرسل: /check https://your-worker.workers.dev',
    gate: 'لاستخدام البوت، انضم لقناتنا الأول وبعدين اضغط انضممت.',
    joinBtn: 'انضم للقناة',
    joined: 'انضممت ✅',
    notYet: 'لسه مش في القناة — اضغط انضم للقناة وبعدين اضغط انضممت.',
    approved: 'أهلاً بيك — يلا نبدأ.',
  },
}

const TOTAL = 7
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const P = (pass, data) => (pass ? 'p:' + data : data)

function kb(lang, screen, pass) {
  const L = T[lang]
  if (screen === 'home') return { inline_keyboard: [[{ text: L.start, callback_data: P(pass, `s:${lang}:1`) }], [{ text: L.menuLabel, callback_data: P(pass, `m:${lang}`) }]] }
  if (screen === 'menu') {
    return { inline_keyboard: [[1, 2, 3, 4].map(i => ({ text: String(i), callback_data: P(pass, `s:${lang}:${i}`) })), [5, 6, 7].map(i => ({ text: String(i), callback_data: P(pass, `s:${lang}:${i}`) })), [{ text: L.backHome, callback_data: P(pass, `s:${lang}:0`) }]] }
  }
  const n = Number(screen)
  const row = [{ text: L.prev, callback_data: P(pass, `s:${lang}:${Math.max(1, n - 1)}`) }, { text: `${L.stepTitle} ${n}/${TOTAL}`, callback_data: P(pass, `m:${lang}`) }, { text: L.next, callback_data: P(pass, `s:${lang}:${Math.min(TOTAL, n + 1)}`) }]
  const rows = [row, [{ text: L.menuLabel, callback_data: P(pass, `m:${lang}`) }, { text: L.checkLabel, callback_data: P(pass, `c:${lang}`) }]]
  if (n === 2) rows.push([{ text: L.genLabel2, callback_data: P(pass, `w2:${lang}`) }])
  if (n === 3) rows.push([{ text: L.genLabel, callback_data: P(pass, `w:${lang}`) }])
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
    const r = await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/getChatMember?chat_id=${encodeURIComponent(channel(env))}&user_id=${userId}`)
    const j = await r.json()
    const s = j?.result?.status
    return Boolean(j.ok && (s === 'creator' || s === 'administrator' || s === 'member'))
  } catch { return false }
}

async function hasRequested(env, userId) {
  try {
    if (!env.SETUP_KV) return false
    return Boolean(await env.SETUP_KV.get('req:' + userId))
  } catch { return false }
}

async function isAllowed(env, userId) {
  return (await isMember(env, userId)) || (await hasRequested(env, userId))
}

async function gateKb(env) {
  const link = await joinLink(env)
  return { inline_keyboard: [[{ text: T.en.joinBtn, url: link || channelLink(env) }], [{ text: T.en.joined, callback_data: 'joined' }]] }
}

async function joinLink(env) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/createChatInviteLink`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: channel(env), creates_join_request: true, name: 'setup bot' }),
    })
    const j = await r.json()
    if (j?.ok && j.result?.invite_link) return j.result.invite_link
    console.log('mk-invite-error', r.status, j?.description || JSON.stringify(j))
  } catch (e) { console.log('mk-invite-error', e instanceof Error ? e.message : String(e)) }
  return null
}

async function sendGate(env, chatId) {
  await api(env, 'sendMessage', { chat_id: chatId, text: T.en.gate + '\n' + T.ar.gate, reply_markup: await gateKb(env) })
}

function randomStr(n) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  const bytes = crypto.getRandomValues(new Uint8Array(n))
  return Array.from(bytes, b => alphabet[b % alphabet.length]).join('')
}

function randomHex(n) {
  const bytes = crypto.getRandomValues(new Uint8Array(n))
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
}

async function sendPhoto(env, chatId, pass) {
  await api(env, 'sendPhoto', {
    chat_id: chatId, photo: PHOTO, caption: T.en.ask, parse_mode: 'HTML',
    reply_markup: { inline_keyboard: [[{ text: 'English 🇬🇧', callback_data: P(pass, 'lang:en') }, { text: 'العربية', callback_data: P(pass, 'lang:ar') }]] },
  })
}

async function showCard(env, chatId, messageId, lang, screen, pass) {
  await api(env, 'editMessageCaption', {
    chat_id: chatId, message_id: messageId, caption: cardText(lang, screen), parse_mode: 'HTML',
    reply_markup: kb(lang, screen === 'home' ? 'home' : screen, pass),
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
  if (update?.chat_join_request) {
    const req = update.chat_join_request
    const userId = req.from?.id
    if (!userId) return
    try { if (env.SETUP_KV) await env.SETUP_KV.put('req:' + userId, String(Date.now())) } catch {}
    return sendPhoto(env, userId, true)
  }
  if (update?.callback_query) {
    const q = update.callback_query
    await api(env, 'answerCallbackQuery', { callback_query_id: q.id })
    let data = q.data || ''
    const chatId = q.message?.chat?.id
    const msgId = q.message?.message_id
    if (!chatId) return
    let pass = data.startsWith('p:')
    if (pass) data = data.slice(2)
    const allowed = pass || (await isAllowed(env, q.from.id))
    if (data === 'joined') {
      if (allowed) return sendPhoto(env, chatId, true)
      return api(env, 'sendMessage', { chat_id: chatId, text: T.en.notYet + '\n' + T.ar.notYet, reply_markup: await gateKb(env) })
    }
    if (!allowed) return sendGate(env, chatId)
    if (!msgId) return
    if (data.startsWith('lang:')) {
      const lang = data.slice(5) === 'ar' ? 'ar' : 'en'
      return showCard(env, chatId, msgId, lang, 'home', pass)
    }
    const [kind, lang, n] = data.split(':')
    const L = lang === 'ar' ? 'ar' : 'en'
    if (kind === 'm') return showCard(env, chatId, msgId, L, 'menu', pass)
    if (kind === 's') return showCard(env, chatId, msgId, L, n === '0' ? 'home' : n || '1', pass)
    if (kind === 'c') return api(env, 'sendMessage', { chat_id: chatId, text: T[L].checkAsk })
    if (kind === 'w') return api(env, 'sendMessage', { chat_id: chatId, text: T[L].genResult(randomStr(32)), parse_mode: 'HTML' })
    if (kind === 'w2') return api(env, 'sendMessage', { chat_id: chatId, text: T[L].genResult2(randomStr(32), randomHex(32)), parse_mode: 'HTML' })
    return
  }
  const msg = update?.message
  if (!msg || !msg.text) return
  const chatId = msg.chat.id
  if (!(await isAllowed(env, msg.from.id))) return sendGate(env, chatId)
  const text = msg.text.trim()
  const lower = text.toLowerCase()
  if (lower === '/start' || lower === 'start' || lower === '/help' || lower === 'help') return sendPhoto(env, chatId, false)
  if (lower.startsWith('/check')) {
    const ar = /[\u0600-\u06FF]/.test(text)
    return checkWorker(env, chatId, text.slice(6).trim(), ar ? 'ar' : 'en')
  }
  return sendPhoto(env, chatId, false)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (request.method === 'GET' && url.pathname === '/') {
      return new Response('<h1>Muse on Telegram — setup bot</h1><p>Message <b>@Muse_on_telegram_bot</b> in Telegram and send /start.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } })
    }
    if (request.method === 'GET' && url.pathname === '/health') {
      return Response.json({ app: 'muse-on-telegram-setup', ok: true, configured: Boolean(env.SETUP_BOT_TOKEN && env.SETUP_WEBHOOK_SECRET), channel: channel(env), kv: Boolean(env.SETUP_KV) })
    }
    if (request.method === 'GET' && url.pathname === '/set-webhook') {
      if (!env.SETUP_WEBHOOK_SECRET || url.searchParams.get('key') !== env.SETUP_WEBHOOK_SECRET) return new Response('Not authorized', { status: 403 })
      if (!env.SETUP_BOT_TOKEN) return new Response('SETUP_BOT_TOKEN is not set in this Worker yet.', { status: 500 })
      const base = `https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}`
      await fetch(`${base}/deleteWebhook`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })
      const r = await fetch(`${base}/setWebhook`, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url: `${url.origin}/v1/hooks/telegram`, secret_token: env.SETUP_WEBHOOK_SECRET, allowed_updates: ['message', 'callback_query', 'chat_join_request'] }),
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
