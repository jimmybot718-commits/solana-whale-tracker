# 🐋 Solana Whale Tracker - Business Plan

## Concept
Plateforme pour suivre les wallets Solana performants et copier leurs trades.

## Problème
- Les traders veulent savoir ce que font les "whales" et smart money
- Pas d'outil simple pour suivre des wallets et recevoir des alertes
- Le copy trading manuel est lent et on rate les opportunités

## Solution
1. **Track**: Ajoute des wallets à suivre
2. **Analyze**: Vois leur historique, PnL, tokens
3. **Alert**: Reçois une notif quand ils tradent
4. **Copy** (Pro): Copie automatiquement leurs trades

## Revenue Model
- **Free**: Track 3 wallets, historique 7 jours
- **Pro $29/mois**: 
  - Wallets illimités
  - Historique complet
  - Alerts Telegram/Discord
  - Analytics avancés
- **Trader $99/mois**:
  - Tout Pro +
  - Copy trading automatique
  - API access

## Target: $1000/mois
- 35 users Pro = $1,015/mois
- ou 10 users Trader = $990/mois

## Stack Technique
- **Frontend**: Next.js + Tailwind
- **Backend**: Next.js API routes
- **Database**: Neon Postgres
- **Blockchain**: Helius/QuickNode API (Solana RPC)
- **Payments**: Stripe
- **Notifications**: Telegram Bot API
- **Hosting**: Vercel

## MVP Features (v1)
1. [ ] Landing page
2. [ ] Auth (email + wallet connect)
3. [ ] Add wallet to track
4. [ ] View wallet transactions
5. [ ] Basic analytics (PnL, tokens held)
6. [ ] Telegram alerts (new trade)
7. [ ] Stripe subscription

## Competitors
- Nansen ($100+/mois) - trop cher, Ethereum focus
- Arkham - intelligence platform, complex
- Birdeye - bon mais pas de copy trading
- **Notre angle**: Simple + Affordable + Copy Trading

## Timeline
- Day 1-2: Setup + Landing + Auth
- Day 3-4: Wallet tracking + Helius integration
- Day 5: Analytics + Alerts
- Day 6: Stripe + Polish
- Day 7: Launch!

---

*Created: 2026-02-09 23:00 UTC*
