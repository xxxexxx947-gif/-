import React, { useState } from 'react';
import { MemeOutput } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import { Sparkles, Bot, Copy, Check, Send, RefreshCw, MessageSquareQuote, Flame, Download } from 'lucide-react';

export const MemeForgeAi: React.FC = () => {
  const [promptInput, setPromptInput] = useState('');
  const [style, setStyle] = useState('Cyberpunk Anime');
  const [loading, setLoading] = useState(false);
  const [memeResult, setMemeResult] = useState<MemeOutput | null>({
    title: "NEON $XXX OVERLOAD",
    slogan: "BUY $XXX OR GET REKT IN THE SOLANA CYBERPUNK ERA! 🚀💎",
    loreSnippet: "In 2077 Neo-Tokyo, $XXX became the primary currency of freedom. Holders enjoy infinite APY and diamond hands immunity.",
    hashtags: ["#SolanaMemecoin", "#XXXCoin", "#AnimeCrypto", "#ToTheMoon"],
    characterDialogue: "‘Hey baka! Don't sell your $XXX, we are going straight to Jupiter!’",
  });
  const [copied, setCopied] = useState(false);

  const presets = [
    "Waifu Captain HODL $XXX",
    "Solana Speed vs Ethereum Gas",
    "Paper Hands Rekt in Neo-Tokyo",
    "Staking $XXX APY 420%",
  ];

  const handleGenerate = async (topicToUse?: string) => {
    const input = topicToUse || promptInput || "Diamond hands $XXX Solana moon rocket";
    setLoading(true);
    playCyberBeep(1100, 'triangle', 0.1);

    try {
      const res = await fetch('/api/gemini/meme-gen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: input, style }),
      });
      const data = await res.json();
      setMemeResult(data);
      playSuccessChime();
    } catch (err) {
      console.error('Meme AI error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopySlogan = () => {
    if (!memeResult) return;
    navigator.clipboard.writeText(`${memeResult.slogan}\n${memeResult.hashtags.join(' ')}`);
    setCopied(true);
    playSuccessChime();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="memeforge" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-[#e0e0e0]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Bot className="w-3.5 h-3.5 text-[#14F195] animate-pulse" />
            <span>POWERED BY GEMINI 3.6 AI</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            AI <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">ANIME MEME FORGE</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Generate epic cyberpunk slogans, waifu quotes, and lore for the $XXX community instantly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 bg-black/60 border border-white/10 p-6 space-y-5">
            <div>
              <label className="block text-xs font-mono text-[#14F195] uppercase mb-2 font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#14F195]" /> TOPIC OR MEME PROMPT:
              </label>
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="e.g. Captain Zero-Three fighting bears..."
                className="w-full bg-[#050507] text-white font-mono text-sm px-4 py-3 border border-white/20 focus:outline-none focus:border-[#14F195] transition-colors"
              />
            </div>

            {/* Presets */}
            <div>
              <div className="text-[11px] font-mono text-white/50 uppercase mb-2">QUICK PRESETS:</div>
              <div className="flex flex-wrap gap-2">
                {presets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setPromptInput(p);
                      handleGenerate(p);
                    }}
                    className="px-3 py-1.5 bg-[#050507] hover:bg-white/10 border border-white/10 text-white/80 text-xs font-mono transition-colors"
                  >
                    ⚡ {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Style Selector */}
            <div>
              <label className="block text-xs font-mono text-white/50 uppercase mb-2">ANIME STYLE:</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-[#050507] text-[#14F195] font-mono text-sm px-4 py-2.5 border border-white/20 focus:outline-none"
              >
                <option value="Cyberpunk Anime">Cyberpunk Neo-Tokyo</option>
                <option value="Battle Shonen">High Hype Battle Shonen</option>
                <option value="Sassy Waifu">Sassy Cyber Waifu Captain</option>
                <option value="Mecha Sci-Fi">Mecha Solana Pilot</option>
              </select>
            </div>

            {/* Generate Button */}
            <button
              onClick={() => handleGenerate()}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black text-sm uppercase tracking-wider skew-x-[-12deg] transition-all shadow-[0_0_20px_rgba(20,241,149,0.3)] flex items-center justify-center gap-2 hover:brightness-110"
            >
              <div className="skew-x-[12deg] flex items-center gap-2">
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>FORGING MEME AI...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>FORGE MEME NOW</span>
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Output Display Column */}
          <div className="lg:col-span-7 p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
            <div className="bg-[#050507] p-6 sm:p-8 relative overflow-hidden">
              <div className="flex justify-between items-center mb-6 pb-3 border-b border-white/10">
                <span className="text-xs font-mono text-[#14F195] font-bold uppercase flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#14F195]" /> FORGED MEME CARD
                </span>
                <button
                  onClick={handleCopySlogan}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-[#14F195] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors border border-[#14F195]/40"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'COPIED!' : 'COPY MEME'}</span>
                </button>
              </div>

              {memeResult && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                      {memeResult.title}
                    </h3>
                    <p className="text-base sm:text-lg font-bold font-mono text-[#14F195] bg-black p-4 border border-[#14F195]/30 mt-2">
                      "{memeResult.slogan}"
                    </p>
                  </div>

                  {/* Character Dialogue Box */}
                  <div className="bg-[#9945FF]/10 border-l-4 border-[#14F195] p-4 flex items-start gap-3">
                    <MessageSquareQuote className="w-6 h-6 text-[#14F195] shrink-0 mt-1" />
                    <div>
                      <div className="text-[10px] font-mono text-[#14F195] uppercase font-bold">
                        CAPTAIN ZERO-THREE SAYS:
                      </div>
                      <div className="text-sm font-semibold italic text-white/90">
                        {memeResult.characterDialogue}
                      </div>
                    </div>
                  </div>

                  {/* Lore Snippet */}
                  <div>
                    <div className="text-xs font-mono text-white/50 uppercase mb-1">CYBERPUNK LORE:</div>
                    <p className="text-xs text-white/80 leading-relaxed font-mono bg-black p-3 border border-white/10">
                      {memeResult.loreSnippet}
                    </p>
                  </div>

                  {/* Hashtags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {memeResult.hashtags.map((h, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-black text-[#14F195] font-mono text-xs border border-[#14F195]/30"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
