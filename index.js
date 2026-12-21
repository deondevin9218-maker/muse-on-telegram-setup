// Muse on Telegram — setup bot Worker (card UI, English + Arabic)
// Bindings: SETUP_BOT_TOKEN, SETUP_WEBHOOK_SECRET

const PHOTO = 'https://raw.githubusercontent.com/deondevin9218-maker/muse-on-telegram-setup/main/welcome.jpg'

const T = {
  en: {
    ask: '👋 *Muse on Telegram*\nChoose your language.',
    home: '👋 *Muse on Telegram*\nPut your Muse AI agent on Telegram — text, photos and video, both ways.\n\n7 short steps, about 15 minutes.\nTap ▶ to follow, or ☰ for the list.',
    steps: [
      '🚀 *Step 1 — Deploy*\nOpen the deploy link:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nConnect GitHub + Cloudflare. It asks for 3 secrets:\n• MCP_ADMIN_TOKEN (random, 32+ chars)\n• CREDENTIAL_ENCRYPTION_KEY (64 hex chars)\n• MUSE_SDK_TOKEN (gadgets.muse.ai/settings/sdk-tokens)\n\nCopy your Worker URL when it says Ready.',
      '🤖 *Step 2 — Your Telegram bot*\nOpen @BotFather → /newbot → pick a name and a username ending in bot.\n\nCopy the token he sends. Keep it out of chats.',
      '⚙️ *Step 3 — Cloudflare settings*\nYour Worker → Settings → Variables and Secrets:\n• TELEGRAM_BOT_TOKEN — secret, from BotFather\n• TELEGRAM_WEBHOOK_SECRET — secret, any 32-char random string\n• TELEGRAM_ALLOWED_USER_ID — your ID\n• TELEGRAM_CHAT_ID — same ID\n\nGet your ID from @userinfobot.',
      '🔗 *Step 4 — Connect Muse*\nIn muse.ai tell Muse:\n“Add a custom connector named Muse Knock for https://YOUR-WORKER/mcp with Bearer <MCP_ADMIN_TOKEN>”.\n\nOpen the Connect card and paste the token there.\nIn an *Alerts* side chat ask:\n“Create a browser setup link for this chat with MuseKnock.”\nOpen the link right away and sign in.',
      '🪝 *Step 5 — Webhook*\nOpen one browser link (put your bot token and secret in):\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&secret_token=YOUR_WEBHOOK_SECRET\n\nIt should say Webhook was set.',
      '💬 *Step 6 — Muse replies in Telegram*\nIn the Alerts chat tell Muse:\n“Refresh the MuseKnock tools. Answer Telegram messages with send_telegram_message. Send videos with POST https://YOUR-WORKER/v1/telegram/media?kind=video (Bearer MCP_ADMIN_TOKEN, raw bytes, Content-Type video/mp4).”\n\nApprove her permission cards, picking Always allow for this site.',
      '✅ *Step 7 — Test*\nMessage your bot. It should show in Alerts and Muse should answer you in Telegram.\n\nSend her a photo and ask “what is this?” — she can see it.\n\nStuck? Send /check <your Worker URL> to see what is done.',
    ],
    menu: '☰ *Steps* — tap one:',
    prev: '◀', next: '▶', menuLabel: '☰ Steps', checkLabel: '🔍 Check',
    backHome: '⌂', stepOf: (n, total) => `${n}/${total}`,
    checkAsk: 'Send: /check https://your-worker.workers.dev',
    checkRunning: 'Checking your Worker…',
    hidePhoto: true,
  },
  ar: {
    ask: '👋 *Muse on Telegram*\nاختر لغتك.',
    home: '👋 *Muse on Telegram*\nضع وكيل Muse الخاص بك على تليجرام — نصوص وصور وفيديو في الاتجاهين.\n\n7 خطوات قصيرة، نحو 15 دقيقة.\nاضغط ▶ للمتابعة، أو ☰ للقائمة.',
    steps: [
      '🚀 *الخطوة 1 — النشر*\nافتح رابط النشر:\nhttps://deploy.workers.cloudflare.com/?url=https://github.com/deondevin9218-maker/muse-on-telegram\n\nاربط GitHub وCloudflare. يطلب 3 أسرار:\n• MCP_ADMIN_TOKEN (عشوائي 32+ حرفًا)\n• CREDENTIAL_ENCRYPTION_KEY (64 حرف hex)\n• MUSE_SDK_TOKEN (gadgets.muse.ai/settings/sdk-tokens)\n\nانسخ رابط العامل (Worker URL) عند ظهور Ready.',
      '🤖 *الخطوة 2 — بوتك على تليجرام*\nافتح @BotFather ← /newbot ← اختر اسمًا ومعرّفًا ينتهي بـ bot.\n\nانسخ التوكن ولا تضعه في أي محادثة.',
      '⚙️ *الخطوة 3 — إعدادات Cloudflare*\nالعامل ← Settings ← Variables and Secrets:\n• TELEGRAM_BOT_TOKEN — سر، من BotFather\n• TELEGRAM_WEBHOOK_SECRET — سر، 32 حرفًا عشوائيًا\n• TELEGRAM_ALLOWED_USER_ID — معرّفك\n• TELEGRAM_CHAT_ID — نفس المعرّف\n\nمعرّفك من @userinfobot.',
      '🔗 *الخطوة 4 — ربط Muse*\nفي muse.ai قل لـ Muse:\n«Add a custom connector named Muse Knock for https://YOUR-WORKER/mcp with Bearer <MCP_ADMIN_TOKEN>».\n\nافتح بطاقة الربط وضع التوكن هناك.\nفي محادثة جانبية باسم *Alerts* اطلب:\n«Create a browser setup link for this chat with MuseKnock.»\nوافتح الرابط فورًا وسجّل الدخول.',
      '🪝 *الخطوة 5 — الويب هوك*\nافتح هذا الرابط في المتصفح مع توكن البوت والسر:\nhttps://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER/v1/hooks/telegram&secret_token=YOUR_WEBHOOK_SECRET\n\nيجب أن يظهر Webhook was set.',
      '💬 *الخطوة 6 — ردود Muse في تليجرام*\nفي محادثة Alerts قل لـ Muse:\n«Refresh the MuseKnock tools. Answer Telegram messages with send_telegram_message. Send videos with POST https://YOUR-WORKER/v1/telegram/media?kind=video (Bearer MCP_ADMIN_TOKEN, raw bytes, Content-Type video/mp4).»\n\nوافق على بطاقات الأذونات واختر Always allow لهذا الموقع.',
      '✅ *الخطوة 7 — جرّب*\nأرسل رسالة لبوتك. ستظهر في Alerts ويرد Muse عليك في تليجرام.\n\nأرسل صورة واسأل «ما هذه؟» — يستطيع رؤيتها.\n\nعلقت؟ أرسل /check <رابط العامل> لتعرف ما أُنجز.',
    ],
    menu: '☰ *الخطوات* — اختر واحدة:',
    prev: '▶', next: '◀', menuLabel: '☰ الخطوات', checkLabel: '🔍 فحص',
    backHome: '⌂', stepOf: (n, total) => `${n}/${total}`,
    checkAsk: 'أرسل: /check https://your-worker.workers.dev',
    checkRunning: 'جارٍ فحص العامل…',
    hidePhoto: true,
  },
}

const TOTAL = 7
function kb(lang, screen) {
  const L = T[lang]
  if (screen === 'home') return { inline_keyboard: [[{ text: L.prev + ' ... ' + L.next, callback_data: 'x' }, { text: L.menuLabel, callback_data: `m:${lang}` }], [{ text: L.next, callback_data: `s:${lang}:2` }]] }
  if (screen === 'menu') {
    return { inline_keyboard: [[{ text: '1', callback_data: `s:${lang}:1` }, { text: '2', callback_data: `s:${lang}:2` }, { text: '3', callback_data: `s:${lang}:3` }, { text: '4', callback_data: `s:${lang}:4` }], [{ text: '5', callback_data: `s:${lang}:5` }, { text: '6', callback_data: `s:${lang}:6` }, { text: '7', callback_data: `s:${lang}:7` }], [{ text: L.backHome, callback_data: `s:${lang}:0` }]] }
  }
  const n = Number(screen)
  const row = [{ text: L.prev, callback_data: `s:${lang}:${n - 1}` }, { text: L.stepOf(n, TOTAL), callback_data: `m:${lang}` }, { text: L.next, callback_data: `s:${lang}:${n + 1}` }]
  return { inline_keyboard: [row, [{ text: L.menuLabel, callback_data: `m:${lang}` }, { text: L.checkLabel, callback_data: `c:${lang}` }]] }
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

async function sendPhoto(env, chatId) {
  await api(env, 'sendPhoto', {
    chat_id: chatId, photo: PHOTO, caption: T.en.ask, parse_mode: 'Markdown',
    reply_markup: { inline_keyboard: [[{ text: 'English 🇬🇧', callback_data: 'lang:en' }, { text: 'العربية', callback_data: 'lang:ar' }]] },
  })
}

async function showCard(env, chatId, messageId, lang, screen) {
  await api(env, 'editMessageCaption', {
    chat_id: chatId, message_id: messageId, caption: cardText(lang, screen), parse_mode: 'Markdown',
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
    const yes = '✅', no = '❌'
    const lines = [
      h.telegramConfigured ? `${yes} TELEGRAM_BOT_TOKEN` : `${no} TELEGRAM_BOT_TOKEN (step 3)`,
      h.webhookSecretSet ? `${yes} TELEGRAM_WEBHOOK_SECRET` : `${no} TELEGRAM_WEBHOOK_SECRET (step 3)`,
      h.allowedUserSet && h.chatIdSet ? `${yes} TELEGRAM_ALLOWED_USER_ID + CHAT_ID` : `${no} TELEGRAM_ALLOWED_USER_ID / CHAT_ID (step 3)`,
      h.mcpAdminTokenSet && h.encryptionKeySet ? `${yes} MCP_ADMIN_TOKEN + CREDENTIAL_ENCRYPTION_KEY` : `${no} MCP_ADMIN_TOKEN / CREDENTIAL_ENCRYPTION_KEY (step 1)`,
      h.museSdkTokenSet ? `${yes} MUSE_SDK_TOKEN` : `${no} MUSE_SDK_TOKEN (step 1)`,
      h.musePaired ? `${yes} Muse connected` : `➖ Muse not connected yet (step 4)`,
    ]
    return api(env, 'sendMessage', { chat_id: chatId, text: `*${u}*\n` + lines.join('\n'), parse_mode: 'Markdown' })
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
    if (!chatId || !msgId) return
    if (data.startsWith('lang:')) {
      const lang = data.slice(5) === 'ar' ? 'ar' : 'en'
      return showCard(env, chatId, msgId, lang, 'home')
    }
    const [kind, lang, n] = data.split(':')
    if (kind === 'm') return showCard(env, chatId, msgId, lang === 'ar' ? 'ar' : 'en', 'menu')
    if (kind === 's') return showCard(env, chatId, msgId, lang === 'ar' ? 'ar' : 'en', n === '0' ? 'home' : n || '1')
    if (kind === 'c') return api(env, 'sendMessage', { chat_id: chatId, text: T[lang === 'ar' ? 'ar' : 'en'].checkAsk })
    return
  }
  const msg = update?.message
  if (!msg || !msg.text) return
  const chatId = msg.chat.id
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
