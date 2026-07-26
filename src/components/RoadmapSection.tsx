import React from 'react';
import { RoadmapPhase } from '../types';
import { Rocket, CheckCircle2, Clock, Sparkles, Flame, Shield, Trophy } from 'lucide-react';

export const RoadmapSection: React.FC = () => {
  const phases: RoadmapPhase[] = [
    {
      phase: 'PHASE 01',
      title: 'NEO GENESIS & SOLANA LAUNCH',
      timeline: 'Q1 2026',
      status: 'completed',
      points: [
        'Official $XXX Token Creation on Solana',
        '100% Liquidity Pool Burn on Raydium',
        'Mint & Freeze Authorities Revoked',
        'Phantom Wallet Integration & Cyber Landing Page',
        'Initial 1,000 Cyber Army Holders',
      ],
    },
    {
      phase: 'PHASE 02',
      title: 'CYBER TAKEOVER & AI FORGE',
      timeline: 'Q2 2026',
      status: 'in-progress',
      points: [
        'CoinGecko & CoinMarketCap Fast Track',
        'Gemini 3.6 AI Meme Generator Launch',
        'Solana Staking Vault (Up to 420% APY)',
        'Anime Waifu Lore Chapter 2 Release',
        'Community Meme Contests & Airdrops',
      ],
    },
    {
      phase: 'PHASE 03',
      title: 'INTERGALACTIC CEX & ANIME SERIES',
      timeline: 'Q3-Q4 2026',
      status: 'upcoming',
      points: [
        'Tier 1 Centralized Exchange Listings (CEX)',
        'Official $XXX Anime Animated Web Series',
        'Cross-Chain Solana DEX Aggregator Widget',
        '100,000+ Global Cyber Army Holders',
      ],
    },
  ];

  return (
    <section id="roadmap" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-[#e0e0e0]">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Rocket className="w-3.5 h-3.5 text-[#14F195] animate-bounce" />
            <span>SOLANA MISSION ROADMAP</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            CYBER <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">ROADMAP TO THE MOON</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Our strategic matrix to establish $XXX as the premier anime memecoin on Solana.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((p, idx) => (
            <div
              key={idx}
              className={`bg-black/60 border p-6 flex flex-col justify-between transition-all hover:scale-[1.02] ${
                p.status === 'completed'
                  ? 'border-[#14F195] shadow-[0_0_20px_rgba(20,241,149,0.2)]'
                  : p.status === 'in-progress'
                  ? 'border-[#9945FF] shadow-[0_0_25px_rgba(153,69,255,0.3)]'
                  : 'border-white/10 opacity-80'
              }`}
            >
              {/* Status Header */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#14F195] font-bold">{p.phase} // {p.timeline}</span>
                  {p.status === 'completed' && (
                    <span className="px-2.5 py-0.5 bg-[#14F195] text-black font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> DONE
                    </span>
                  )}
                  {p.status === 'in-progress' && (
                    <span className="px-2.5 py-0.5 bg-[#9945FF] text-white font-bold flex items-center gap-1 animate-pulse">
                      <Flame className="w-3 h-3 text-[#14F195]" /> IN PROGRESS
                    </span>
                  )}
                  {p.status === 'upcoming' && (
                    <span className="px-2.5 py-0.5 bg-white/10 text-white/50 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> NEXT
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-black text-white uppercase tracking-tight">
                  {p.title}
                </h3>
              </div>

              {/* Checkpoints */}
              <ul className="space-y-3 mb-6 font-mono text-xs">
                {p.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-white/80">
                    <span className="text-[#14F195] font-bold shrink-0">►</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Decorative Indicator */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40">
                <span>SOLANA MILESTONE {idx + 1}</span>
                <Trophy className="w-4 h-4 text-[#14F195]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
