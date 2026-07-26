import React, { useState, useEffect } from 'react';
import { ExternalLink, ShieldCheck, Heart, Sparkles, Shield } from 'lucide-react';

interface FooterProps {
  onOpenAdminModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminModal }) => {
  const [slot, setSlot] = useState(312489201);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlot((s) => s + Math.floor(Math.random() * 3) + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const tickerItems = [
    "$XXX TO THE MOON",
    "MULTI-CHAIN MEMECOIN NETWORK",
    "SOLANA + ETH + BNB + BASE + SUI + TON",
    "LOW SLIPPAGE GUARANTEED",
    "100% COMMUNITY OWNED",
    "ANIME MEME-FI REVOLUTION",
    "420% APY VAULT STAKING",
  ];

  return (
    <footer className="bg-[#050507] border-t border-[#9945FF]/30 relative z-10 text-white/50 font-mono text-xs overflow-hidden">
      {/* High-speed Neon Green Ticker Bar */}
      <div className="bg-[#14F195] text-black py-3 border-b border-black flex items-center overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap gap-8 font-black italic uppercase tracking-tighter text-lg sm:text-2xl">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-black rounded-full" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#9945FF] to-[#14F195] rounded-lg rotate-45 flex items-center justify-center font-black text-black">
              <span className="-rotate-45 text-xl">$</span>
            </div>
            <div>
              <div className="font-extrabold text-white text-base tracking-tight italic font-sans uppercase">
                NeoSol-<span className="text-[#14F195]">$XXX</span> MEMECOIN
              </div>
              <p className="text-[10px] text-white/40">MULTI-CHAIN ANIME MEMECOIN HUB 2026</p>
            </div>
          </div>

          {/* Social Links & Admin Button */}
          <div className="flex flex-wrap gap-3 text-xs font-bold items-center">
            {onOpenAdminModal && (
              <button
                onClick={onOpenAdminModal}
                className="px-4 py-2 bg-[#14F195]/20 hover:bg-[#14F195]/30 text-[#14F195] border border-[#14F195]/50 flex items-center gap-1.5 transition-colors uppercase font-mono"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>ADMIN PANEL (PIN: 1337)</span>
              </button>
            )}

            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-black/60 hover:bg-black text-[#14F195] border border-white/10 flex items-center gap-1.5 transition-colors"
            >
              <span>TELEGRAM ARMY</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-black/60 hover:bg-black text-white border border-white/10 flex items-center gap-1.5 transition-colors"
            >
              <span>X (TWITTER)</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#14F195]" />
            </a>

            <a
              href="https://dexscreener.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-black/60 hover:bg-black text-[#14F195] border border-white/10 flex items-center gap-1.5 transition-colors"
            >
              <span>DEXSCREENER</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Live Slot Counter & Legal Note */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-white/40">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
            <span>SOLANA SLOT: <strong className="text-[#14F195] font-mono">#{slot.toLocaleString()}</strong></span>
          </div>

          <p className="text-center sm:text-right max-w-xl text-[10px] text-white/30 leading-relaxed">
            Disclaimer: $XXX is an anime cyberpunk memecoin created for community entertainment and decentralized digital art on the Solana blockchain. Cryptocurrency investments involve market risk.
          </p>
        </div>

        <div className="text-center text-[10px] text-white/30 pt-2">
          © 2026 $XXX SOLANA ANIME COMMUNITY. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};
