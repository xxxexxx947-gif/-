import React from 'react';
import { WalletState } from '../types';
import { formatAddress } from '../utils/solana';
import { playCyberBeep, toggleMute, getIsMuted } from '../utils/sound';
import { Shield, Volume2, VolumeX, Flame, Zap, Sparkles } from 'lucide-react';

interface NavbarProps {
  wallet: WalletState;
  onOpenWalletModal: () => void;
  onOpenAdminModal: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  solPriceUsd: number;
  announcementText?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  wallet,
  onOpenWalletModal,
  onOpenAdminModal,
  activeSection,
  setActiveSection,
  solPriceUsd,
  announcementText,
}) => {
  const [muted, setMuted] = React.useState(getIsMuted());

  const handleMuteToggle = () => {
    const isNowMuted = toggleMute();
    setMuted(isNowMuted);
  };

  const navItems = [
    { id: 'swap', label: 'DEX Swap', icon: '🔥' },
    { id: 'trading-bot', label: 'ИИ-Бот', icon: '📈' },
    { id: 'avatar-matrix', label: 'AI Avatar', icon: '🎨' },
    { id: 'tokenomics', label: 'Tokenomics', icon: '📊' },
    { id: 'memeforge', label: 'AI Meme Forge', icon: '⚡' },
    { id: 'staking', label: 'Staking', icon: '💎' },
    { id: 'oracle', label: 'Cyber AI Oracle', icon: '🤖' },
    { id: 'lore', label: 'Anime Lore', icon: '📖' },
    { id: 'roadmap', label: 'Roadmap', icon: '🚀' },
  ];

  const handleNavClick = (id: string) => {
    playCyberBeep(900, 'sine', 0.05);
    setActiveSection(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#050507]/90 border-b border-[#9945FF]/30 shadow-[0_4px_25px_rgba(153,69,255,0.15)]">
      {/* Top Cyberpunk Marquee */}
      <div className="bg-black/80 text-[#14F195] text-[11px] font-mono py-1 px-4 border-b border-[#9945FF]/20 flex justify-between items-center overflow-hidden">
        <div className="flex items-center space-x-3 tracking-widest uppercase truncate">
          <span className="inline-flex items-center text-[#14F195] font-bold shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping mr-1.5" />
            MULTI-CHAIN DEX
          </span>
          <span className="text-white/20">|</span>
          <span className="text-white/70 shrink-0">SOL/USD: <span className="text-white font-bold">${solPriceUsd ? solPriceUsd.toFixed(2) : '184.50'}</span></span>
          <span className="text-white/20">|</span>
          <span className="text-[#14F195] font-semibold truncate flex items-center gap-1">
            <Flame className="w-3 h-3 text-[#9945FF] animate-bounce shrink-0" />
            {announcementText || '$XXX LP: 100% BURNED // MULTI-CHAIN MEMECOINS ACTIVE'}
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-4 shrink-0">
          <button
            onClick={() => {
              playCyberBeep(1100, 'sine', 0.05);
              onOpenAdminModal();
            }}
            className="text-[#14F195] hover:text-white bg-[#14F195]/20 hover:bg-[#14F195]/30 border border-[#14F195]/50 px-2 py-0.5 rounded font-mono font-bold text-[10px] flex items-center gap-1 uppercase transition-colors"
          >
            <Shield className="w-3 h-3 text-[#14F195]" />
            <span>ADMIN HUD</span>
          </button>

          <button
            onClick={handleMuteToggle}
            className="text-white/50 hover:text-[#14F195] transition-colors p-0.5 rounded flex items-center gap-1 text-xs"
            title={muted ? "Unmute Sound" : "Mute Sound"}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#14F195]" />}
            <span>SFX {muted ? 'OFF' : 'ON'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#9945FF] to-[#14F195] rounded-lg rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(20,241,149,0.4)] group-hover:shadow-[0_0_25px_rgba(20,241,149,0.8)] transition-all">
              <span className="text-black font-black text-xl -rotate-45">$</span>
            </div>
            <Sparkles className="w-4 h-4 text-[#14F195] absolute -top-1 -right-1 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-xl italic uppercase tracking-tighter text-white">
                NeoSol-<span className="text-[#14F195]">$XXX</span>
              </span>
              <span className="text-[10px] bg-[#9945FF]/20 text-[#14F195] font-mono px-1.5 py-0.5 rounded border border-[#14F195]/40 uppercase font-bold">
                SOL 2.0
              </span>
            </div>
            <p className="text-[10px] font-mono text-white/40 tracking-widest uppercase">
              FUTURISTIC ANIME MEME-FI
            </p>
          </div>
        </div>

        {/* Navigation Items - Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-black/50 p-1.5 rounded-xl border border-white/10 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#14F195] text-black shadow-[0_0_15px_rgba(20,241,149,0.5)] font-black'
                    : 'text-white/60 hover:text-[#14F195] hover:bg-white/5'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Wallet Connection Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playCyberBeep(1200, 'triangle', 0.06);
              onOpenWalletModal();
            }}
            className={`relative group px-6 py-2.5 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-bold text-xs uppercase tracking-wider rounded-sm skew-x-[-12deg] flex items-center gap-2 hover:brightness-110 shadow-[0_0_20px_rgba(153,69,255,0.4)] transition-all`}
          >
            <div className="skew-x-[12deg] flex items-center gap-2">
              {wallet.connected ? (
                <>
                  {wallet.avatarUrl ? (
                    <img
                      src={wallet.avatarUrl}
                      alt="Avatar"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full border border-black object-cover shrink-0"
                    />
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
                  )}
                  <div className="text-left">
                    <div className="text-[9px] text-black/70 leading-tight">
                      {wallet.isSimulated ? 'PHANTOM VIRTUAL' : 'PHANTOM CONNECTED'}
                    </div>
                    <div className="font-black font-mono text-xs text-black">
                      {formatAddress(wallet.publicKey)} ({wallet.solBalance.toFixed(2)} SOL)
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-black animate-bounce" />
                  <span>CONNECT PHANTOM</span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav subbar */}
      <div className="lg:hidden flex overflow-x-auto gap-2 px-4 py-2 bg-black/90 border-t border-white/10 scrollbar-none">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap flex items-center gap-1 font-semibold ${
              activeSection === item.id
                ? 'bg-[#14F195] text-black font-bold'
                : 'bg-white/5 text-white/70'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </header>
  );
};
