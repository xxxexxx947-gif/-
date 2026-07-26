import React, { useState } from 'react';
import { WalletState, MemecoinToken } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import confetti from 'canvas-confetti';
import { ArrowDownUp, RefreshCw, Zap, Shield, Sparkles, ExternalLink, CheckCircle2, ChevronDown, Copy, Check } from 'lucide-react';

interface DexSwapWidgetProps {
  wallet: WalletState;
  solPriceUsd: number;
  memecoins: MemecoinToken[];
  onUpdateWalletBalance: (newSol: number, newXxx: number) => void;
  onOpenWalletModal: () => void;
}

export const DexSwapWidget: React.FC<DexSwapWidgetProps> = ({
  wallet,
  solPriceUsd,
  memecoins,
  onUpdateWalletBalance,
  onOpenWalletModal,
}) => {
  const [selectedTokenId, setSelectedTokenId] = useState<string>(memecoins[0]?.id || 'token-xxx');
  const [solInput, setSolInput] = useState<string>('0.5');
  const [slippage, setSlippage] = useState<number>(0.5);
  const [swapping, setSwapping] = useState<boolean>(false);
  const [txReceipt, setTxReceipt] = useState<string | null>(null);
  const [copiedCa, setCopiedCa] = useState<boolean>(false);

  const activeToken = memecoins.find((t) => t.id === selectedTokenId) || memecoins[0];

  const solAmount = parseFloat(solInput) || 0;
  // Dynamic calculation based on token price
  const tokenPrice = parseFloat(activeToken?.priceUsd || '0.000077') || 0.000077;
  const tokenAmountEst = Math.floor((solAmount * solPriceUsd) / tokenPrice);
  const usdEstimated = (solAmount * solPriceUsd).toFixed(2);

  const handleCopyCa = () => {
    if (activeToken?.contractAddress) {
      navigator.clipboard.writeText(activeToken.contractAddress);
      setCopiedCa(true);
      playSuccessChime();
      setTimeout(() => setCopiedCa(false), 2000);
    }
  };

  const handleSwap = () => {
    if (!wallet.connected) {
      onOpenWalletModal();
      return;
    }

    if (solAmount <= 0) return;
    if (solAmount > wallet.solBalance) {
      alert(`Insufficient SOL balance! You have ${wallet.solBalance.toFixed(2)} SOL.`);
      return;
    }

    playCyberBeep(1000, 'sawtooth', 0.1);
    setSwapping(true);

    setTimeout(() => {
      setSwapping(false);
      const newSol = wallet.solBalance - solAmount;
      const addedXxx = tokenAmountEst;
      const newXxx = wallet.xxxBalance + addedXxx;

      onUpdateWalletBalance(newSol, newXxx);

      const fakeTxHash = '0x' + Array.from({ length: 44 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setTxReceipt(fakeTxHash);

      playSuccessChime();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#14F195', '#9945FF', '#38bdf8', '#fbbf24'],
      });
    }, 1800);
  };

  return (
    <section id="swap" className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Zap className="w-3.5 h-3.5 text-[#14F195] animate-bounce" />
            <span>MULTI-CHAIN MEMECOIN DEX AGGREGATOR</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            SWAP <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">ANY MEMECOIN</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Swap native crypto for custom memecoins across Solana, Ethereum, BNB Chain, Base, Sui, and TON networks.
          </p>
        </div>

        {/* DEX Swap Box */}
        <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195] rounded-sm">
          <div className="bg-[#050507] p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden">
            {/* Top Config row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14F195] animate-ping" />
                <span className="text-xs font-mono font-bold text-white/80 uppercase">
                  ACTIVE NETWORK: <span className="text-[#14F195]">{activeToken?.network || 'Solana'}</span>
                </span>
              </div>

              {/* Slippage controls */}
              <div className="flex items-center gap-1.5 bg-black p-1 border border-white/10 self-start sm:self-auto">
                <span className="text-[10px] text-white/40 font-mono px-2">SLIPPAGE:</span>
                {[0.5, 1.0, 2.5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSlippage(s)}
                    className={`px-2.5 py-1 text-xs font-mono font-bold transition-colors ${
                      slippage === s
                        ? 'bg-[#14F195] text-black'
                        : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {s}%
                  </button>
                ))}
              </div>
            </div>

            {/* Select Target Memecoin Row */}
            <div className="mb-4 bg-black/80 p-3 border border-white/10 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-white/60">
                <span>SELECT TARGET MEMECOIN:</span>
                <span className="text-[#14F195] font-bold">{memecoins.length} TOKENS LISTED</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <select
                  value={selectedTokenId}
                  onChange={(e) => setSelectedTokenId(e.target.value)}
                  className="bg-[#050507] text-[#14F195] font-mono font-bold text-sm p-2.5 border border-white/20 focus:outline-none focus:border-[#14F195]"
                >
                  {memecoins.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.iconSymbol || '🪙'} {t.name} ({t.symbol}) — {t.network}
                    </option>
                  ))}
                </select>

                {activeToken && (
                  <div className="bg-[#050507] p-2 border border-white/10 flex items-center justify-between font-mono text-xs">
                    <div className="truncate">
                      <span className="text-white/40">CA: </span>
                      <code className="text-[#14F195] font-bold">{activeToken.contractAddress}</code>
                    </div>
                    <button
                      onClick={handleCopyCa}
                      className="p-1 hover:text-[#14F195] text-white/60 shrink-0 ml-1"
                      title="Copy Contract Address"
                    >
                      {copiedCa ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Pay Input Block */}
            <div className="bg-black/60 p-4 sm:p-5 border border-white/10 mb-3 hover:border-[#14F195]/40 transition-colors">
              <div className="flex justify-between text-xs font-mono text-white/50 mb-2">
                <span>YOU PAY ({activeToken?.network?.toUpperCase() || 'SOLANA'})</span>
                <span>
                  BALANCE: <strong className="text-[#14F195]">{wallet.solBalance.toFixed(3)} SOL</strong>
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <input
                  type="number"
                  value={solInput}
                  onChange={(e) => setSolInput(e.target.value)}
                  placeholder="0.0"
                  min="0"
                  step="0.1"
                  className="bg-transparent text-2xl sm:text-3xl font-black font-mono text-white focus:outline-none w-full"
                />
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setSolInput((wallet.solBalance * 0.5).toFixed(2))}
                    className="px-2.5 py-1 bg-white/10 text-white/70 text-xs font-mono hover:bg-white/20"
                  >
                    HALF
                  </button>
                  <button
                    onClick={() => setSolInput((wallet.solBalance * 0.95).toFixed(2))}
                    className="px-2.5 py-1 bg-[#9945FF]/30 text-[#14F195] text-xs font-mono hover:bg-[#9945FF]/50 border border-[#9945FF]/50 font-bold"
                  >
                    MAX
                  </button>
                  <div className="flex items-center gap-2 bg-black px-3 py-1.5 text-xs font-bold text-white border border-white/20">
                    <span className="w-5 h-5 rounded-full bg-[#14F195]/20 text-[#14F195] flex items-center justify-center text-[10px] font-black">
                      SOL
                    </span>
                    <span>SOL</span>
                  </div>
                </div>
              </div>
              <div className="text-right text-[11px] font-mono text-white/40 mt-1">
                ≈ ${usdEstimated} USD
              </div>
            </div>

            {/* Swap Direction Divider Icon */}
            <div className="flex justify-center -my-3 relative z-10">
              <div className="w-10 h-10 bg-[#050507] border-2 border-[#14F195] text-[#14F195] flex items-center justify-center shadow-[0_0_15px_rgba(20,241,149,0.3)] hover:rotate-180 transition-transform duration-300 cursor-pointer">
                <ArrowDownUp className="w-4 h-4" />
              </div>
            </div>

            {/* Receive Output Block */}
            <div className="bg-black/60 p-4 sm:p-5 border border-white/10 mt-1 mb-6 hover:border-[#14F195]/40 transition-colors">
              <div className="flex justify-between text-xs font-mono text-white/50 mb-2">
                <span>YOU RECEIVE EST.</span>
                <span>
                  MEMECOIN: <strong className="text-[#14F195]">{activeToken?.symbol}</strong>
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="text-2xl sm:text-3xl font-black font-mono text-[#14F195] truncate">
                  {tokenAmountEst.toLocaleString()}
                </div>
                <div className="flex items-center gap-2 bg-[#9945FF]/20 px-3 py-1.5 text-xs font-bold text-[#14F195] border border-[#14F195]/40 shrink-0">
                  <span>{activeToken?.iconSymbol || '⚡'}</span>
                  <span>{activeToken?.symbol}</span>
                </div>
              </div>
              <div className="text-right text-[11px] font-mono text-[#14F195] mt-1">
                PRICE: ${activeToken?.priceUsd} USD // NETWORK: {activeToken?.network}
              </div>
            </div>

            {/* Swap CTA Button */}
            <button
              onClick={handleSwap}
              disabled={swapping}
              className={`w-full py-4 font-black text-sm uppercase tracking-wider skew-x-[-12deg] transition-all duration-300 flex items-center justify-center gap-2 ${
                swapping
                  ? 'bg-white/10 text-white/40 cursor-wait'
                  : 'bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black shadow-[0_0_25px_rgba(20,241,149,0.4)] hover:brightness-110'
              }`}
            >
              <div className="skew-x-[12deg] flex items-center gap-2">
                {swapping ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>EXECUTING MULTI-CHAIN SWAP...</span>
                  </>
                ) : wallet.connected ? (
                  <>
                    <Zap className="w-5 h-5" />
                    <span>SWAP FOR {activeToken?.symbol} NOW</span>
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    <span>CONNECT PHANTOM TO SWAP</span>
                  </>
                )}
              </div>
            </button>

            {/* Transaction Receipt Modal */}
            {txReceipt && (
              <div className="mt-6 p-4 bg-black border border-[#14F195] text-[#14F195] text-xs font-mono space-y-2 animate-fade-in">
                <div className="flex items-center justify-between font-bold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> SWAP CONFIRMED ON {activeToken?.network?.toUpperCase()} NETWORK!
                  </span>
                  <button onClick={() => setTxReceipt(null)} className="text-white/50 hover:text-white">✕</button>
                </div>
                <p>Received {tokenAmountEst.toLocaleString()} {activeToken?.symbol} tokens into your Web3 Wallet!</p>
                <div className="text-[11px] text-white/60 truncate">
                  TX HASH: <span className="text-white font-bold">{txReceipt}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
