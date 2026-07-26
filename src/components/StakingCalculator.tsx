import React, { useState } from 'react';
import { WalletState } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import confetti from 'canvas-confetti';
import { Diamond, ShieldCheck, Zap, Sparkles, Award, Lock } from 'lucide-react';

interface StakingCalculatorProps {
  wallet: WalletState;
  onUpdateWalletBalance: (newSol: number, newXxx: number) => void;
  onOpenWalletModal: () => void;
}

export const StakingCalculator: React.FC<StakingCalculatorProps> = ({
  wallet,
  onUpdateWalletBalance,
  onOpenWalletModal,
}) => {
  const [stakeAmount, setStakeAmount] = useState<number>(100000);
  const [daysLocked, setDaysLocked] = useState<number>(90);
  const [isStaked, setIsStaked] = useState<boolean>(false);

  // APY multiplier calculation: 30 days = 69%, 90 days = 180%, 365 days = 420%
  const getApy = (days: number) => {
    if (days >= 365) return 420.69;
    if (days >= 90) return 180.0;
    if (days >= 30) return 69.0;
    return 25.0;
  };

  const getRank = (days: number) => {
    if (days >= 365) return { title: 'LEGENDARY DIAMOND SHOGUN', color: 'text-[#14F195]', badge: '👑' };
    if (days >= 90) return { title: 'GIGA WAIFU CAPTAIN', color: 'text-[#9945FF]', badge: '🚀' };
    if (days >= 30) return { title: 'NEON SAMURAI', color: 'text-[#14F195]', badge: '⚔️' };
    return { title: 'CYBER NOVICE', color: 'text-white', badge: '⚡' };
  };

  const apy = getApy(daysLocked);
  const rank = getRank(daysLocked);
  const projectedRewards = Math.floor(stakeAmount * (apy / 100) * (daysLocked / 365));

  const handleStake = () => {
    if (!wallet.connected) {
      onOpenWalletModal();
      return;
    }

    if (stakeAmount > wallet.xxxBalance) {
      alert(`Insufficient $XXX balance! You have ${wallet.xxxBalance.toLocaleString()} $XXX.`);
      return;
    }

    playCyberBeep(1200, 'triangle', 0.1);
    setIsStaked(true);
    playSuccessChime();

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#14F195', '#9945FF', '#ffffff'],
    });

    // Deduct staked tokens in state demo
    onUpdateWalletBalance(wallet.solBalance, wallet.xxxBalance - stakeAmount);
  };

  return (
    <section id="staking" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-[#e0e0e0]">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Diamond className="w-3.5 h-3.5 text-[#14F195]" />
            <span>CYBERPUNK STAKING VAULT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            STAKE $XXX & <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">EARN UP TO 420% APY</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Lock your $XXX tokens into the Solana Cyber Vault to earn daily reward emissions and unlock exclusive anime badges!
          </p>
        </div>

        {/* Staking Widget */}
        <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
          <div className="bg-[#050507] p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Controls */}
              <div className="lg:col-span-7 space-y-6">
                {/* Stake Amount Slider */}
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-white/50">STAKE AMOUNT ($XXX)</span>
                    <span className="text-[#14F195] font-bold">{stakeAmount.toLocaleString()} $XXX</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    step="10000"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(Number(e.target.value))}
                    className="w-full h-2 bg-black rounded-none appearance-none cursor-pointer accent-[#14F195]"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1">
                    <span>10,000 $XXX</span>
                    <span>1,000,000 $XXX</span>
                  </div>
                </div>

                {/* Lock Duration Buttons */}
                <div>
                  <div className="text-xs font-mono text-white/50 mb-2">LOCK PERIOD:</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[15, 30, 90, 365].map((days) => (
                      <button
                        key={days}
                        onClick={() => setDaysLocked(days)}
                        className={`py-3 font-mono text-xs font-bold transition-all ${
                          daysLocked === days
                            ? 'bg-[#14F195] text-black shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                            : 'bg-black text-white/50 hover:text-white border border-white/10'
                        }`}
                      >
                        {days} DAYS
                      </button>
                    ))}
                  </div>
                </div>

                {/* Staker Rank Banner */}
                <div className="bg-black p-4 border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-white/40">UNLOCKED ANIME STAKER RANK:</div>
                    <div className={`text-sm font-black font-mono ${rank.color}`}>
                      {rank.badge} {rank.title}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-white/40">APY BOOST</div>
                    <div className="text-xl font-black text-[#14F195] font-mono">{apy}%</div>
                  </div>
                </div>
              </div>

              {/* Results Column */}
              <div className="lg:col-span-5 bg-black p-6 border border-white/10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-white/50 uppercase">PROJECTED REWARDS SUMMARY</div>

                  <div className="border-b border-white/10 pb-3">
                    <div className="text-[11px] font-mono text-white/40">ESTIMATED $XXX YIELD:</div>
                    <div className="text-2xl font-black font-mono text-[#14F195]">
                      +{projectedRewards.toLocaleString()} $XXX
                    </div>
                  </div>

                  <div className="border-b border-white/10 pb-3">
                    <div className="text-[11px] font-mono text-white/40">TOTAL RETURN AT MATURITY:</div>
                    <div className="text-xl font-black font-mono text-white">
                      {(stakeAmount + projectedRewards).toLocaleString()} $XXX
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                    <ShieldCheck className="w-4 h-4 text-[#14F195]" />
                    <span>Solana Smart Contract Auto-Compounding</span>
                  </div>
                </div>

                {/* Stake CTA Button */}
                <button
                  onClick={handleStake}
                  disabled={isStaked}
                  className={`w-full py-4 font-black text-xs uppercase tracking-wider skew-x-[-12deg] transition-all flex items-center justify-center gap-2 ${
                    isStaked
                      ? 'bg-black text-[#14F195] border border-[#14F195]'
                      : 'bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black hover:brightness-110 shadow-[0_0_20px_rgba(20,241,149,0.3)]'
                  }`}
                >
                  <div className="skew-x-[12deg] flex items-center gap-2">
                    {isStaked ? (
                      <>
                        <ShieldCheck className="w-4 h-4 text-[#14F195]" />
                        <span>TOKENS LOCKED IN CYBER VAULT!</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>STAKE $XXX NOW</span>
                      </>
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
