'use client'

import { useState } from 'react'

export default function Home() {
  const [wallet, setWallet] = useState('')
  const [tracking, setTracking] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const addWallet = async () => {
    if (!wallet || wallet.length < 32) return
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 500))
    setTracking([...tracking, wallet])
    setWallet('')
    setLoading(false)
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
              🐋 Whale Tracker
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Follow the smartest Solana wallets. Get alerts when they trade. Copy their moves.
          </p>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <input
              type="text"
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
              placeholder="Enter Solana wallet address..."
              className="px-6 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 w-full sm:w-96 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={addWallet}
              disabled={loading || wallet.length < 32}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl font-bold text-white transition disabled:opacity-50"
            >
              {loading ? '...' : '🔍 Track Wallet'}
            </button>
          </div>

          <p className="text-slate-500 text-sm">
            Free: Track 3 wallets • Pro: Unlimited + Alerts for $29/month
          </p>
        </div>

        {/* Tracked Wallets */}
        {tracking.length > 0 && (
          <div className="bg-slate-800/30 rounded-2xl p-6 mb-16">
            <h2 className="text-xl font-bold mb-4">📊 Tracking {tracking.length} wallet(s)</h2>
            <div className="space-y-3">
              {tracking.map((w, i) => (
                <div key={i} className="flex items-center justify-between bg-slate-800/50 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      🐋
                    </div>
                    <div>
                      <p className="font-mono text-sm">{w.slice(0, 8)}...{w.slice(-8)}</p>
                      <p className="text-xs text-slate-500">Added just now</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-green-400 text-sm">+$12,345 (30d)</span>
                    <button className="text-slate-400 hover:text-red-400">✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">Track Any Wallet</h3>
            <p className="text-slate-400">
              Follow top traders, VCs, influencers. See what they buy before everyone else.
            </p>
          </div>
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Instant Alerts</h3>
            <p className="text-slate-400">
              Get notified on Telegram or Discord the moment they make a trade.
            </p>
          </div>
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">Copy Trading</h3>
            <p className="text-slate-400">
              Automatically mirror their trades. Set limits, manage risk, earn like a pro.
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-8">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-xl font-bold mb-2">Free</h3>
              <p className="text-3xl font-bold mb-4">$0</p>
              <ul className="text-slate-400 text-sm space-y-2 mb-6">
                <li>✓ Track 3 wallets</li>
                <li>✓ 7 day history</li>
                <li>✗ Alerts</li>
                <li>✗ Copy trading</li>
              </ul>
              <button className="w-full py-3 border border-slate-600 rounded-xl hover:bg-slate-700 transition">
                Get Started
              </button>
            </div>
            <div className="bg-gradient-to-b from-purple-900/50 to-slate-800/30 rounded-2xl p-6 border-2 border-purple-500 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 px-3 py-1 rounded-full text-xs font-bold">
                POPULAR
              </div>
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <p className="text-3xl font-bold mb-4">$29<span className="text-lg text-slate-400">/mo</span></p>
              <ul className="text-slate-400 text-sm space-y-2 mb-6">
                <li>✓ Unlimited wallets</li>
                <li>✓ Full history</li>
                <li>✓ Telegram/Discord alerts</li>
                <li>✓ Analytics dashboard</li>
              </ul>
              <button className="w-full py-3 bg-purple-500 hover:bg-purple-600 rounded-xl font-bold transition">
                Start Free Trial
              </button>
            </div>
            <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-xl font-bold mb-2">Trader</h3>
              <p className="text-3xl font-bold mb-4">$99<span className="text-lg text-slate-400">/mo</span></p>
              <ul className="text-slate-400 text-sm space-y-2 mb-6">
                <li>✓ Everything in Pro</li>
                <li>✓ Copy trading</li>
                <li>✓ API access</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="w-full py-3 border border-slate-600 rounded-xl hover:bg-slate-700 transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-slate-500 text-sm">
          <p>© 2026 ExSol. Built with 🔥</p>
        </footer>
      </div>
    </main>
  )
}
