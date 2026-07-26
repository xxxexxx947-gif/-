import React, { useState } from 'react';
import { MarketStats, WalletState, MemecoinToken } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import { Copy, Check, ExternalLink, Flame, ShieldCheck, Zap, Sparkles, Diamond, Rocket, Sliders } from 'lucide-react';

interface HeroSectionProps {
  stats: MarketStats;
  wallet: WalletState;
  memecoins: MemecoinToken[];
  onOpenWalletModal: () => void;
  onOpenAdminModal: () => void;
  onOpenSwap: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  stats,
  wallet,
  memecoins,
  onOpenWalletModal,
  onOpenAdminModal,
  onOpenSwap,
}) => {
  const [copied, setCopied] = useState(false);

  const mainToken = memecoins.find((t) => t.isMainToken) || memecoins[0];
  const activeCa = mainToken?.contractAddress || '7xKXtg2CW87d97TXJSDp15X7fK4X2Y4X3Y4X5X6X7X8X';

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCa);
    setCopied(true);
    playSuccessChime();
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-12 px-4 sm:px-6 lg:px-8 bg-[#050507] text-[#e0e0e0]">
      {/* Background Cyber Grid Decoration */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#9945FF 1px, transparent 1px), linear-gradient(90deg, #9945FF 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#14F195]/20 to-transparent rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#9945FF]/20 to-transparent rounded-full blur-[100px] -ml-40 -mb-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Main Copy & Hype */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Cyberpunk Tag */}
          <div className="inline-block">
            <span className="bg-white/10 px-3.5 py-1 text-[11px] uppercase tracking-widest text-[#14F195] border-l-2 border-[#14F195] font-mono font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
              {mainToken?.network?.toUpperCase() || 'SOLANA MAINNET'}: ACTIVE // 100% COMMUNITY OWNED
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black italic uppercase leading-[0.9] tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                Future of
              </span><br />
              <span className="text-[#14F195] drop-shadow-[0_0_20px_rgba(20,241,149,0.5)]">
                Meme-Fi
              </span>
            </h1>
            <p className="max-w-xl text-base sm:text-lg text-white/60 leading-relaxed font-light mx-auto lg:mx-0">
              Merging cyberpunk anime aesthetics with high-speed multi-chain DEX trading. Add contract addresses from Solana, Ethereum, BNB, Base, Sui, & TON.
            </p>
          </div>

          {/* Contract Address Box */}
          <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195] max-w-xl mx-auto lg:mx-0 rounded-sm">
            <div className="bg-[#050507] p-4 space-y-2">
              <div className="text-[10px] text-white/50 uppercase tracking-widest flex items-center justify-between font-mono">
                <span className="flex items-center gap-1.5 text-[#14F195] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> OFFICIAL {mainToken?.symbol || '$XXX'} CA ({mainToken?.network || 'Solana'}):
                </span>
                <span className="text-white/40">VERIFIED BLOCKCHAIN CA</span>
              </div>
              <div className="flex items-center gap-2 bg-black/60 p-2.5 border border-white/10 font-mono">
                <code className="text-xs sm:text-sm text-[#14F195] truncate font-bold flex-1">
                  {activeCa}
                </code>
                <button
                  onClick={handleCopy}
                  className="px-4 py-1.5 bg-[#14F195] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:brightness-110 transition-all flex items-center gap-1.5 shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'COPIED!' : 'COPY CA'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              onClick={() => {
                playCyberBeep(1100, 'sine', 0.08);
                onOpenSwap();
              }}
              className="px-8 py-4 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black text-sm uppercase tracking-wider skew-x-[-12deg] shadow-[0_0_25px_rgba(20,241,149,0.4)] hover:brightness-110 transition-all flex items-center gap-2"
            >
              <span className="skew-x-[12deg] flex items-center gap-2">
                <Rocket className="w-5 h-5 text-black" />
                <span>SWAP {mainToken?.symbol || '$XXX'} ON DEX</span>
              </span>
            </button>

            <button
              onClick={() => {
                playCyberBeep(900, 'sine', 0.08);
                onOpenAdminModal();
              }}
              className="px-7 py-4 bg-[#050507] hover:bg-white/5 text-[#14F195] border border-[#14F195]/60 font-bold text-sm uppercase tracking-wider skew-x-[-12deg] transition-all flex items-center gap-2"
            >
              <span className="skew-x-[12deg] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#14F195]" />
                <span>ADMIN CONTRACT HUD</span>
              </span>
            </button>

            <a
              href={mainToken?.dexUrl || "https://dexscreener.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-4 bg-black/60 hover:bg-black text-white/60 border border-white/10 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>DEX SCREENER</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#14F195]" />
            </a>
          </div>

          {/* Key Metrics HUD */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
              <div className="bg-[#050507] p-3 text-center lg:text-left">
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1 font-mono">Market Cap</div>
                <div className="text-lg font-mono font-bold text-white">{stats.marketCap}</div>
              </div>
            </div>
            <div className="p-[1px] bg-white/10">
              <div className="bg-[#050507] p-3 text-center lg:text-left">
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1 font-mono">{mainToken?.symbol || '$XXX'} Price</div>
                <div className="text-lg font-mono font-bold text-[#14F195]">${stats.xxxPriceUsd}</div>
              </div>
            </div>
            <div className="p-[1px] bg-white/10">
              <div className="bg-[#050507] p-3 text-center lg:text-left">
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1 font-mono">SOL Price</div>
                <div className="text-lg font-mono font-bold text-white">${stats.solPriceUsd}</div>
              </div>
            </div>
            <div className="p-[1px] bg-gradient-to-r from-[#14F195] to-[#9945FF]">
              <div className="bg-[#050507] p-3 text-center lg:text-left">
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1 font-mono">Listed Memecoins</div>
                <div className="text-lg font-mono font-bold text-[#14F195]">{memecoins.length} TOKENS</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Futuristic Anime Character Visual Frame */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-[#9945FF]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative w-full h-[520px] sm:h-[580px] border-l-2 border-t-2 border-[#14F195]/30 rounded-tl-[100px] flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
            {/* Anime Character Box */}
            <div className="relative w-full h-full rounded-tl-[90px] overflow-hidden border border-white/10 group">
              <img
                src="/src/assets/images/hero_anime_mascot_1785046896243.jpg"
                alt="$XXX Anime Captain Mascot"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Decorative HUD overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-90" />

              <div className="absolute top-6 left-6 bg-black/80 border border-[#14F195]/50 px-3.5 py-1.5 flex items-center gap-2 text-xs font-mono font-bold text-[#14F195]">
                <Diamond className="w-4 h-4 text-[#14F195] animate-pulse" />
                <span>[ UNIT_NEO_01 // CAPTAIN ZERO-THREE ]</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 bg-[#050507]/90 border border-white/10 p-4 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/40">ADMIN MULTI-CHAIN SYNC:</span>
                  <span className="text-[#14F195] font-bold">{memecoins.length} ACTIVE TOKENS</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 flex rounded-full overflow-hidden">
                  <div className="w-[100%] h-full bg-[#14F195] shadow-[0_0_10px_#14F195]" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-white/50 pt-1">
                  <span>HOLDERS: {stats.holders}</span>
                  <span className="text-[#9945FF] font-bold">MULTICHAIN ACTIVE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
