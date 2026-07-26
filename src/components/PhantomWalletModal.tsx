import React, { useState } from 'react';
import { WalletState } from '../types';
import { connectWallet, disconnectWallet, signCyberMessage, formatAddress } from '../utils/solana';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import { Zap, Copy, Check, LogOut, FileSignature, Sparkles, Plus, X, ShieldCheck } from 'lucide-react';

interface PhantomWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletState;
  onWalletChange: (newWalletState: WalletState) => void;
}

export const PhantomWalletModal: React.FC<PhantomWalletModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onWalletChange,
}) => {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConnect = async () => {
    setLoading(true);
    playCyberBeep(1100, 'triangle', 0.08);

    try {
      const newState = await connectWallet();
      onWalletChange(newState);
      playSuccessChime();
    } catch (err: any) {
      alert(err?.message || 'Failed to connect Phantom wallet');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    playCyberBeep(700, 'sine', 0.08);
    const newState = await disconnectWallet();
    onWalletChange(newState);
    setSignature(null);
  };

  const handleCopyPubkey = () => {
    if (wallet.publicKey) {
      navigator.clipboard.writeText(wallet.publicKey);
      setCopied(true);
      playSuccessChime();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSignMessage = async () => {
    playCyberBeep(950, 'sine', 0.08);
    try {
      const sig = await signCyberMessage(`Verify $XXX Solana Cyber Army Membership: ${Date.now()}`, wallet.isSimulated);
      setSignature(sig);
      playSuccessChime();
    } catch (err: any) {
      alert(err?.message || 'Message signing cancelled');
    }
  };

  const handleFaucetAdd = () => {
    playSuccessChime();
    onWalletChange({
      ...wallet,
      solBalance: wallet.solBalance + 2.5,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195] max-w-md w-full">
        <div className="bg-[#050507] p-6 sm:p-8 relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/50 hover:text-white p-1 bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#9945FF] to-[#14F195] p-0.5 flex items-center justify-center rotate-45 shrink-0">
              <Zap className="w-6 h-6 text-black -rotate-45" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">
                PHANTOM WALLET HUD
              </h3>
              <p className="text-xs font-mono text-[#14F195]">SOLANA NETWORK CONNECTIVITY</p>
            </div>
          </div>

          {/* Connected State */}
          {wallet.connected ? (
            <div className="space-y-5 font-mono text-xs">
              {/* Wallet Info Box */}
              <div className="bg-black p-4 border border-white/10 space-y-3">
                <div className="flex justify-between items-center text-white/50">
                  <span>STATUS:</span>
                  <span className="text-[#14F195] font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
                    CONNECTED ({wallet.providerName})
                  </span>
                </div>

                <div className="flex justify-between items-center bg-[#050507] p-2.5 border border-white/10">
                  <span className="text-[#14F195] font-bold font-mono">
                    {formatAddress(wallet.publicKey)}
                  </span>
                  <button
                    onClick={handleCopyPubkey}
                    className="text-white/50 hover:text-white p-1"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#14F195]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-[#050507] p-2.5 border border-white/10">
                    <div className="text-[10px] text-white/40">SOL BALANCE</div>
                    <div className="text-sm font-bold text-white">{wallet.solBalance.toFixed(3)} SOL</div>
                  </div>
                  <div className="bg-[#050507] p-2.5 border border-white/10">
                    <div className="text-[10px] text-white/40">$XXX HOLDINGS</div>
                    <div className="text-sm font-bold text-[#14F195]">{wallet.xxxBalance.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              {/* Test Signature & Faucet Actions */}
              <div className="space-y-2">
                <button
                  onClick={handleSignMessage}
                  className="w-full py-2.5 bg-black hover:bg-white/10 text-[#14F195] font-mono text-xs font-bold border border-[#14F195]/40 flex items-center justify-center gap-2 transition-colors"
                >
                  <FileSignature className="w-4 h-4" />
                  <span>TEST PHANTOM MESSAGE SIGNATURE</span>
                </button>

                <button
                  onClick={handleFaucetAdd}
                  className="w-full py-2.5 bg-[#14F195]/20 hover:bg-[#14F195]/30 text-[#14F195] font-mono text-xs font-bold border border-[#14F195]/40 flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>BOOST DEMO SOL BALANCE (+2.5 SOL)</span>
                </button>
              </div>

              {signature && (
                <div className="p-3 bg-black border border-[#14F195] text-[10px] text-[#14F195] break-all">
                  ✓ VERIFIED SIGNATURE: {signature}
                </div>
              )}

              {/* Disconnect button */}
              <button
                onClick={handleDisconnect}
                className="w-full py-3 bg-black hover:bg-white/10 text-white font-bold uppercase transition-colors border border-white/20 flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4 text-[#14F195]" />
                <span>DISCONNECT PHANTOM</span>
              </button>
            </div>
          ) : (
            /* Disconnected State */
            <div className="space-y-6">
              <p className="text-white/70 text-xs font-mono leading-relaxed">
                Connect your Phantom wallet to swap $XXX tokens, stake in the Solana Cyber Vault, and unlock AI Meme features.
              </p>

              <button
                onClick={handleConnect}
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black text-sm uppercase tracking-wider skew-x-[-12deg] transition-all shadow-[0_0_25px_rgba(20,241,149,0.4)] flex items-center justify-center gap-2 hover:brightness-110"
              >
                <div className="skew-x-[12deg] flex items-center gap-2">
                  <Zap className="w-5 h-5 text-black animate-bounce" />
                  <span>{loading ? 'CONNECTING PHANTOM...' : 'CONNECT PHANTOM WALLET'}</span>
                </div>
              </button>

              <div className="text-center text-[10px] font-mono text-white/40">
                Compatible with Phantom browser extension & Solana mobile web3 wallets.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
