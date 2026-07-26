import React from 'react';
import { TokenomicsItem } from '../types';
import { Flame, ShieldCheck, Lock, Users, Sparkles, Coins, Zap } from 'lucide-react';

export const TokenomicsSection: React.FC = () => {
  const tokenomicsData: TokenomicsItem[] = [
    {
      label: 'Liquidity Pool (LP)',
      percentage: 60,
      amount: '600,000,000 $XXX',
      color: 'from-[#9945FF] to-[#14F195]',
      description: '100% LP Tokens permanently burned on Raydium LP creation. Unruggable.',
      iconName: 'flame',
    },
    {
      label: 'Community Staking & Airdrops',
      percentage: 20,
      amount: '200,000,000 $XXX',
      color: 'from-[#14F195] to-emerald-400',
      description: 'Allocated for active stakers, anime lore meme contests, and active holders.',
      iconName: 'sparkles',
    },
    {
      label: 'Cyber Anime Ecosystem',
      percentage: 10,
      amount: '100,000,000 $XXX',
      color: 'from-[#9945FF] to-purple-400',
      description: 'Funding anime animation production, DEX listings, and AI Meme Forge GPUs.',
      iconName: 'coins',
    },
    {
      label: 'Team & Core Contributors',
      percentage: 10,
      amount: '100,000,000 $XXX',
      color: 'from-gray-500 to-gray-300',
      description: 'Vested linearly over 24 months via Streamflow Solana smart contract.',
      iconName: 'lock',
    },
  ];

  return (
    <section id="tokenomics" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-[#e0e0e0]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Coins className="w-3.5 h-3.5 text-[#14F195]" />
            <span>TRANSPARENT SOLANA TOKENOMICS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            $XXX <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">TOKENOMICS</span> MATRIX
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Designed for long-term growth, community governance, and maximum diamond hands incentive.
          </p>
        </div>

        {/* Security Audit Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
            <div className="bg-[#050507] p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#14F195]/20 text-[#14F195] flex items-center justify-center shrink-0 border border-[#14F195]/40">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase">100% LP BURNED</h4>
                <p className="text-white/50 text-xs font-mono">Raydium LP burn tx verified on-chain</p>
              </div>
            </div>
          </div>

          <div className="p-[1px] bg-gradient-to-r from-[#14F195] to-[#9945FF]">
            <div className="bg-[#050507] p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#9945FF]/20 text-[#9945FF] flex items-center justify-center shrink-0 border border-[#9945FF]/40">
                <ShieldCheck className="w-6 h-6 text-[#14F195]" />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase">REVOKED AUTHORITIES</h4>
                <p className="text-white/50 text-xs font-mono">Mint & Freeze authority disabled forever</p>
              </div>
            </div>
          </div>

          <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
            <div className="bg-[#050507] p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#14F195]/20 text-[#14F195] flex items-center justify-center shrink-0 border border-[#14F195]/40">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase">0% BUY & SELL TAX</h4>
                <p className="text-white/50 text-xs font-mono">Pure 100% trading value for stakers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Token Distribution List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {tokenomicsData.map((item, idx) => (
            <div
              key={idx}
              className="bg-black/60 border border-white/10 p-6 transition-all hover:border-[#14F195]/50 group"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-[#14F195] transition-colors uppercase">
                    {item.label}
                  </h3>
                  <p className="text-white/50 text-xs font-mono">{item.amount}</p>
                </div>
                <span className="text-2xl font-black font-mono text-[#14F195]">
                  {item.percentage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-black border border-white/10 overflow-hidden mb-3">
                <div
                  className={`h-full bg-gradient-to-r ${item.color} transition-all duration-1000`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>

              <p className="text-white/70 text-xs leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
