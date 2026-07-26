import React, { useState } from 'react';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import { Bot, Send, Sparkles, MessageSquare, Terminal, RefreshCw } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'oracle';
  text: string;
}

export const CyberOracleChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'oracle',
      text: "⚡ [CYBER SYSTEM]: Konnichiwa! I'm Zero-Three, your AI Cyberpunk Oracle for $XXX on Solana. Ask me anything about $XXX price predictions, tokenomics, or why Solana is the future! 💎✨",
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const quickQuestions = [
    "Why will $XXX reach 100M Market Cap on Solana?",
    "Tell me about Captain Zero-Three's anime lore!",
    "Is $XXX liquidity burned?",
    "How do I buy $XXX with Phantom?",
  ];

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim()) return;

    playCyberBeep(950, 'sine', 0.06);
    setMessages((prev) => [...prev, { sender: 'user', text: prompt }]);
    if (!textToSend) setInputPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/cyber-oracle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { sender: 'oracle', text: data.reply || '⚡ $XXX to the moon!' },
      ]);
      playSuccessChime();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'oracle', text: '⚡ System glitch! But $XXX is still bullish!' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="oracle" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-[#e0e0e0]">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Bot className="w-3.5 h-3.5 text-[#14F195] animate-pulse" />
            <span>AI CYBERPUNK ORACLE HUD</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            CHAT WITH <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">CAPTAIN ZERO-THREE</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Get instant AI crypto wisdom, anime lore secrets, and Solana trading tips directly from our AI mascot!
          </p>
        </div>

        {/* Chat Terminal Box */}
        <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
          <div className="bg-[#050507] p-6 flex flex-col h-[500px]">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono text-[#14F195]">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#14F195]" />
                <span>TERMINAL // ZERO_THREE_AI_v3.6</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#14F195] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
                ONLINE
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2 scrollbar-thin">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    m.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-4 text-xs sm:text-sm font-mono leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#9945FF]/30 text-white border border-[#9945FF]'
                        : 'bg-black text-[#14F195] border border-[#14F195]/40'
                    }`}
                  >
                    <div className="text-[10px] font-bold opacity-75 mb-1">
                      {m.sender === 'user' ? 'YOU (SOLANA HOLDER)' : 'CAPTAIN ZERO-THREE AI'}
                    </div>
                    <div>{m.text}</div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-black text-[#14F195] p-3 text-xs font-mono border border-[#14F195]/40 flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#14F195]" />
                    <span>Zero-Three is analyzing the Solana blockchain matrix...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="py-2 border-t border-white/10 flex gap-2 overflow-x-auto scrollbar-none">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="px-3 py-1 bg-black hover:bg-white/10 text-white/70 text-[11px] font-mono whitespace-nowrap border border-white/10 shrink-0"
                >
                  ⚡ {q}
                </button>
              ))}
            </div>

            {/* Input Row */}
            <div className="pt-3 border-t border-white/10 flex items-center gap-2">
              <input
                type="text"
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Captain Zero-Three anything..."
                className="flex-1 bg-black text-white font-mono text-xs sm:text-sm px-4 py-3 border border-white/20 focus:outline-none focus:border-[#14F195]"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading}
                className="px-5 py-3 bg-[#14F195] hover:bg-[#10c87b] text-black font-black font-mono text-xs uppercase transition-all shadow-[0_0_15px_rgba(20,241,149,0.3)] flex items-center gap-1 shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>SEND</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
