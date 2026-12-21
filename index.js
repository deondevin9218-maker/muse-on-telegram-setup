// Muse on Telegram — setup bot Worker
// A tiny Telegram bot that walks a new user through deploying their own copy.
// Bindings: SETUP_BOT_TOKEN (Telegram bot token), SETUP_WEBHOOK_SECRET (webhook secret token).

const REPO = 'https://github.com/deondevin9218-maker/muse-on-telegram'
const DEPLOY = 'https://deploy.workers.cloudflare.com/?url=' + REPO

const STEPS = {
  1: `*Step 1 — Deploy your own copy*\n\n` +
    `Tap this link and follow the wizard:\n${DEPLOY}\n\n` +
    `- Sign in to Cloudflare and connect GitHub. It copies the repo to your account and builds a Worker for you.\n` +
    `- It will ask for three secrets. Make up the first two and keep them:\n` +
    `  • MCP_ADMIN_TOKEN — a long random string (32+ letters/digits)\n` +
    `  • CREDENTIAL_ENCRYPTION_KEY — 64 random hex characters (0-9, a-f)\n` +
    `  • MUSE_SDK_TOKEN — create it at https://gadgets.muse.ai/settings/sdk-tokens\n` +
    `- When the build says Ready, copy your Worker URL (like https://museknock.yourname.workers.dev).`,
  2: `*Step 2 — Create your own Telegram bot*\n\n` +
    `1. Open @BotFather in Telegram and send /newbot.\n` +
    `2. Pick a name and a username that ends in bot.\n` +
    `3. Copy the token BotFather gives you (looks like 123456789:AA...).\n\n` +
    `That token is for the steps ahead — do not paste it here.`,
  3: `*Step 3 — Add your settings in Cloudflare*\n\n` +
    `Cloudflare dashboard → Workers & Pages → your Worker → Settings → Variables and Secrets → Production → Add:\n\n` +
    `• TELEGRAM_BOT_TOKEN (Secret) = the token from BotFather\n` +
    `• TELEGRAM_WEBHOOK_SECRET (Secret) = any random 32-char string you invent\n` +
    `• TELEGRAM_ALLOWED_USER_ID (plain variable) = your numeric Telegram ID\n` +
    `• TELEGRAM_CHAT_ID (plain variable) = the same number\n\n` +
    `Don't know your ID? Message @userinfobot and it replies with it.\n` +
    `Save — the Worker redeploys by itself.`,
  4: `*Step 4 — Connect Muse*\n\n` +
    `1. On muse.ai, tell Muse: “Add a custom connector named Muse Knock for https://YOUR-WORKER-URL/mcp with Bearer token <your MCP_ADMIN_TOKEN>”.\n` +
    `2. Open Muse's Connect card and paste the token in the secure field.\n` +
    `3. Create a side chat named Alerts and tell Muse: “Create a browser setup link for this chat with MuseKnock.”\n` +
    `4. Open the link she gives you right away (it lasts ~10 minutes), then enter your Muse email, password and the code it emails.\n\n` +
    `Then ask Muse: “Run MuseKnock get_setup_status and send a test notification.” A test message should show in Alerts.`,
  5: `*Step 5 — Point your Telegram bot at your Worker*\n\n` +
    `Paste your bot token in place of TOKEN (no brackets) in this address and open it in a browser:\n\n` +
    `https://api.telegram.org/botTOKEN/setWebhook?url=https://YOUR-WORKER-URL/v1/hooks/telegram&secret_token=YOUR_WEBHOOK_SECRET\n\n` +
    `It should say {“ok”:true,“result”:true,“description”:“Webhook was set”}.\n` +
    `(If you changed the Worker name, your webhook URL changes the same way.)`,
  6: `*Step 6 — Teach Muse to answer you in Telegram*\n\n` +
    `In the Alerts chat tell Muse:\n\n` +
    `“Your MuseKnock custom connector has a tool called send_telegram_message. Refresh the connector's tool list. From now on, when a Telegram notification arrives here, answer me by calling send_telegram_message with your reply. If you generate a video or photo for a Telegram request, send it with POST https://YOUR-WORKER-URL/v1/telegram/media?kind=video&caption=... (raw file bytes as the body, Authorization: Bearer <your MCP admin token>, Content-Type like video/mp4).”\n\n` +
    `Approve any permission cards Muse shows; “Always allow this site” stops them coming back.`,
  7: `*Step 7 — Test it*\n\n` +
    `Message your new bot in Telegram. Within a second or two it appears in Alerts and Muse replies to you in Telegram. Send a photo and ask “what is this?” — she can see it.\n\n` +
    `Stuck at any step? Send /help or tell me which step you are on.`,
}

const INTRO = `Hi! I'm the setup guide for *Muse on Telegram* — a small free Worker that puts your muse.ai agent behind your own Telegram bot, text and photos both ways.\n\n` +
  `You'll need: a GitHub account, a Cloudflare account (free plan is fine), a muse.ai account and Telegram.\n` +
  `The whole setup is 7 short steps, about 15 minutes.\n\n` +
  `Tap a step for the full instructions, or send /1 … /7.\n` +
  `• /1 Deploy the Worker\n• /2 Create your bot\n• /3 Add settings in Cloudflare\n• /4 Connect Muse\n• /5 Point the bot at your Worker\n• /6 Teach Muse to reply\n• /7 Test\n\n` +
  `Already deployed? Send /check <your worker URL> and I'll see how far it is set up.\n` +
  `I never ask for tokens or passwords — keep those in Cloudflare and Muse.`

function keyboard() {
  return {
    inline_keyboard: [
      [{ text: '1  Deploy', callback_data: 'step:1' }, { text: '2  Bot', callback_data: 'step:2' }, { text: '3  Cloudflare', callback_data: 'step:3' }],
      [{ text: '4  Connect Muse', callback_data: 'step:4' }, { text: '5  Webhook', callback_data: 'step:5' }],
      [{ text: '6  Muse replies', callback_data: 'step:6' }, { text: '7  Test', callback_data: 'step:7' }],
      [{ text: 'Check my Worker', callback_data: 'check' }],
    ],
  }
}

async function send(env, chatId, text, replyMarkup, replyTo) {
  await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown', reply_markup: replyMarkup, reply_to_message_id: replyTo, disable_web_page_preview: true }),
  })
}

async function checkWorker(env, chatId, url) {
  let u = (url || '').trim()
  if (!u) return send(env, chatId, 'Send /check followed by your Worker URL, like:\n/check https://museknock.yourname.workers.dev')
  if (!/^https?:\/\//.test(u)) u = 'https://' + u
  u = u.replace(/\/+$/, '')
  try {
    const r = await fetch(u + '/health', { headers: { accept: 'application/json' }, cf: { cacheTtl: 0 } })
    if (!r.ok) return send(env, chatId, `Hmm — ${u}/health answered ${r.status}. Make sure the Worker is deployed and the URL is right.`)
    const h = await r.json()
    if (h.app !== 'muse-on-telegram') return send(env, chatId, `That URL answered, but it doesn't look like a Muse on Telegram Worker. Check the URL.`)
    const lines = [
      h.telegramConfigured ? '✅ TELEGRAM_BOT_TOKEN saved' : '❌ TELEGRAM_BOT_TOKEN missing (step 3)',
      h.webhookSecretSet ? '✅ TELEGRAM_WEBHOOK_SECRET saved' : '❌ TELEGRAM_WEBHOOK_SECRET missing (step 3)',
      h.allowedUserSet && h.chatIdSet ? '✅ TELEGRAM_ALLOWED_USER_ID and TELEGRAM_CHAT_ID saved' : '❌ TELEGRAM_ALLOWED_USER_ID / TELEGRAM_CHAT_ID missing (step 3)',
      h.mcpAdminTokenSet && h.encryptionKeySet ? '✅ MCP_ADMIN_TOKEN and CREDENTIAL_ENCRYPTION_KEY saved' : '❌ MCP_ADMIN_TOKEN / CREDENTIAL_ENCRYPTION_KEY missing (step 1)',
      h.museSdkTokenSet ? '✅ MUSE_SDK_TOKEN saved' : '❌ MUSE_SDK_TOKEN missing (step 1)',
      h.musePaired ? '✅ Muse connected (device paired)' : '➖ Muse not connected yet (step 4)',
    ]
    await send(env, chatId, `*Setup status for ${u}*\n\n` + lines.join('\n'))
  } catch (e) {
    await send(env, chatId, `Couldn't reach ${u} — check the URL (it should look like https://museknock.yourname.workers.dev).`)
  }
}

async function handleUpdate(env, update) {
  if (update?.callback_query) {
    const q = update.callback_query
    await fetch(`https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/answerCallbackQuery`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ callback_query_id: q.id }),
    })
    const data = q.data || ''
    if (data.startsWith('step:')) {
      const n = data.split(':')[1]
      return send(env, q.message.chat.id, STEPS[n] || 'Unknown step.', keyboard())
    }
    if (data === 'check') return send(env, q.message.chat.id, 'Send /check and paste your Worker URL:\n/check https://musenock.yourname.workers.dev')
    return
  }
  const msg = update?.message
  if (!msg || !msg.text) return
  const chatId = msg.chat.id
  const text = msg.text.trim()
  const lower = text.toLowerCase()
  if (lower === '/start' || lower === 'start' || lower === '/help' || lower === 'help') return send(env, chatId, INTRO, keyboard())
  const m = /^\/([1-7])$/.exec(text)
  if (m) return send(env, chatId, STEPS[m[1]], keyboard())
  if (lower.startsWith('/check')) return checkWorker(env, chatId, text.slice(6).trim())
  return send(env, chatId, `I'm the setup guide — I only explain how to set up Muse on Telegram. Send /start to see the steps, a number like /3 for one step, or /check <your Worker URL>.`)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (request.method === 'GET' && url.pathname === '/') {
      return new Response('<h1>Muse on Telegram — setup bot</h1><p>Message <b>@Muse_on_telegram_bot</b> in Telegram to get step-by-step setup help.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } })
    }
    if (request.method === 'GET' && url.pathname === '/health') {
      return Response.json({ app: 'muse-on-telegram-setup', ok: true, configured: Boolean(env.SETUP_BOT_TOKEN && env.SETUP_WEBHOOK_SECRET) })
    }
    if (request.method === 'GET' && url.pathname === '/set-webhook') {
      if (!env.SETUP_WEBHOOK_SECRET || url.searchParams.get('key') !== env.SETUP_WEBHOOK_SECRET) {
        return new Response('Not authorized', { status: 403 })
      }
      if (!env.SETUP_BOT_TOKEN) return new Response('SETUP_BOT_TOKEN is not set in this Worker yet.', { status: 500 })
      const hook = `https://api.telegram.org/bot${env.SETUP_BOT_TOKEN}/setWebhook`
      const r = await fetch(hook, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          url: `${url.origin}/v1/hooks/telegram`,
          secret_token: env.SETUP_WEBHOOK_SECRET,
          allowed_updates: ['message', 'callback_query'],
        }),
      })
      const text = await r.text()
      return new Response(text, { status: r.status, headers: { 'content-type': 'application/json' } })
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
