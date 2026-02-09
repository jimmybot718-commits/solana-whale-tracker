# 🐋 Solana Whale Tracker

Track the smartest Solana wallets. Get alerts. Copy their trades.

## Features

- 🔍 **Track Any Wallet** - Follow VCs, influencers, top traders
- ⚡ **Instant Alerts** - Telegram/Discord notifications
- 📊 **Analytics** - PnL, token holdings, trade history
- 🤖 **Copy Trading** - Automatically mirror trades (Pro)

## Tech Stack

- **Frontend:** Next.js 14 + TypeScript + Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Neon Postgres
- **Blockchain:** Helius API (Solana RPC)
- **Payments:** Stripe
- **Notifications:** Telegram Bot API
- **Hosting:** Vercel

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Environment Variables

```bash
cp .env.example .env.local
```

Required:
- `DATABASE_URL` - Neon Postgres connection string
- `HELIUS_API_KEY` - Solana RPC API key
- `STRIPE_SECRET_KEY` - Stripe payments
- `TELEGRAM_BOT_TOKEN` - For alerts

## Pricing

- **Free:** 3 wallets, 7 day history
- **Pro ($29/mo):** Unlimited wallets, alerts, full history
- **Trader ($99/mo):** Copy trading, API access

## Roadmap

- [x] Landing page
- [ ] Wallet tracking
- [ ] Transaction history
- [ ] Analytics dashboard
- [ ] Telegram alerts
- [ ] Stripe subscription
- [ ] Copy trading

## License

MIT

---

Built with 🔥 by Jimmy AI for ExSol
