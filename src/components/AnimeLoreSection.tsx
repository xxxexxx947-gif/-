import React, { useState } from 'react';
import { CharacterBio } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import { BookOpen, Sparkles, Shield, Flame, Zap, Copy, Check, Share2, Megaphone } from 'lucide-react';

export const AnimeLoreSection: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [copiedPost, setCopiedPost] = useState<boolean>(false);

  const officialPostText = `🚀 ПРОЕКТ $XXX (NeoSol-Anime Memecoin Hub) — В КЛЮЧЕВОЙ ФАЗЕ ЗАПУСКА! ⚡

Сообщество $XXX объединяет культовую Кибер-Аниме эстетику и мультичейн-агрегатор децентрализованных обменов (DEX).

🔥 Что готовит команда и сообщество $XXX:
1. 🌐 Multi-Chain DEX Aggregator: Мгновенные обмены $XXX и любых пользовательских мемкоинов в сетях Solana, Ethereum, BNB Chain, Base, Sui и TON.
2. 🎨 AI Imagen Cyber-Anime Avatar Generator: Генератор 1-of-1 кибер-аниме аватаров и Cyber-Pass NFT по хэшу вашего Web3-кошелька на нейросети Imagen.
3. ⚡ MemeForge AI Studio: Генератор вирусных аниме-мемов и карточек с нейросетью Gemini для продвижения в социальной сети X и Telegram.
4. 💎 Staking Vaults (420% APY): Долгосрочные стейкинг-пулы с пассивным доходом и сожженной на 100% ликвидностью (LP Burned).
5. 🔮 Cyber Oracle AI Assistant: Интерактивный кибер-оракул для анализа графиков, торговых сигналов и лора Neo-Tokyo.
6. 🛠️ Admin Management HUD: Панель администратора для управления контрактами, добавления новых токенов и настройки параметров пулов.

⚠️ СКОРО БОЛЬШОЕ ОБНОВЛЕНИЕ!
Следите за официальными новостями сообщества и объявлениями в наших каналах. Официальный адрес контракта (CA) и детали обновления будут опубликованы в ближайших анонсах!

Присоединяйтесь к Кибер-Аниме революции $XXX! 🚀🔥`;

  const handleCopyPost = () => {
    navigator.clipboard.writeText(officialPostText);
    setCopiedPost(true);
    playSuccessChime();
    setTimeout(() => setCopiedPost(false), 3000);
  };

  const chapters = [
    {
      title: "CHAPTER I: THE FALL OF HIGH-GAS EMPIRES",
      year: "YEAR 2077",
      content: "In the neon-soaked streets of Neo-Tokyo, the central crypto banks imposed insane 99% gas fees on everyday citizens. Trade collapsed. Hope faded—until Captain Zero-Three discovered the secret Solana Cyber Core.",
    },
    {
      title: "CHAPTER II: THE DIAMOND HANDS REVOLUTION",
      year: "YEAR 2078",
      content: "Forging $XXX with burned liquidity and instant 400 millisecond Solana block speeds, Zero-Three rallied the rebels. Every $XXX token held unlocked unstoppable cyber shields against market bears.",
    },
    {
      title: "CHAPTER III: INTERGALACTIC MOON EXPEDITION",
      year: "YEAR 2080",
      content: "Now, the $XXX Army builds the largest decentralized anime network in the galaxy. With 420% APY staking vaults and AI Meme Generators, the future of Solana belongs to $XXX!",
    },
  ];

  const characters: CharacterBio[] = [
    {
      id: 'zero-three',
      name: 'CAPTAIN ZERO-THREE',
      role: 'CYBER WAIFU COMMANDER',
      quote: '"We don\'t follow market trends—we set them on Solana at lightspeed!"',
      bio: 'Tattooed anime pilot with a military hat and glowing diamond cigarette. She leads the $XXX meme army.',
      stats: { power: 99, cyberLevel: 95, diamondHands: 100 },
      avatarUrl: '/src/assets/images/hero_anime_mascot_1785046896243.jpg',
    },
    {
      id: 'diamond-shogun',
      name: 'DIAMOND SHOGUN',
      role: 'SOLANA VAULT GUARDIAN',
      quote: '"Paper hands cut themselves; Diamond hands forge empires."',
      bio: 'Heavy mecha warrior guarding the 100% burned Raydium liquidity pool with neon katanas.',
      stats: { power: 98, cyberLevel: 90, diamondHands: 100 },
    },
  ];

  return (
    <section id="lore" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-[#e0e0e0]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <BookOpen className="w-3.5 h-3.5 text-[#14F195]" />
            <span>NEO-TOKYO CYBERPUNK CHRONICLES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            THE ANIME <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">$XXX LORE</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Discover the futuristic anime universe behind $XXX memecoin on the Solana network.
          </p>
        </div>

        {/* Chapter Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Chapter selector list */}
          <div className="lg:col-span-4 space-y-3">
            {chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => {
                  playCyberBeep(850, 'sine', 0.05);
                  setActiveChapter(idx);
                }}
                className={`w-full p-4 text-left transition-all border font-mono ${
                  activeChapter === idx
                    ? 'bg-[#14F195] border-[#14F195] text-black font-bold shadow-[0_0_20px_rgba(20,241,149,0.3)]'
                    : 'bg-black border-white/10 text-white/60 hover:text-white'
                }`}
              >
                <div className={`text-[10px] font-bold ${activeChapter === idx ? 'text-black' : 'text-[#14F195]'}`}>{ch.year}</div>
                <div className="text-xs font-black uppercase mt-1">{ch.title}</div>
              </button>
            ))}
          </div>

          {/* Active Chapter Reading Box */}
          <div className="lg:col-span-8 p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
            <div className="bg-[#050507] p-6 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="text-xs font-mono text-[#14F195] mb-2 flex items-center gap-2 font-bold">
                  <Sparkles className="w-4 h-4 text-[#14F195]" />
                  <span>ACTIVE ARCHIVE // {chapters[activeChapter].year}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase mb-4">
                  {chapters[activeChapter].title}
                </h3>
                <p className="text-sm sm:text-base text-white/90 font-mono leading-relaxed bg-black p-5 border border-white/10">
                  "{chapters[activeChapter].content}"
                </p>
              </div>

              <div className="pt-4 flex justify-between items-center text-xs font-mono text-white/40">
                <span>SOLANA ANIME CHAPTER {activeChapter + 1} OF 3</span>
                <span className="text-[#14F195] font-bold">TO BE CONTINUED...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Community Official Announcement Copy Widget */}
        <div className="mb-12 p-[1px] bg-gradient-to-r from-[#14F195] via-[#9945FF] to-[#14F195]">
          <div className="bg-[#050507] p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-white/10 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#14F195] font-bold uppercase">
                <Megaphone className="w-4 h-4 text-[#14F195] animate-bounce" />
                <span>ОФИЦИАЛЬНЫЙ АНОНС СООБЩЕСТВА $XXX ДЛЯ TELEGRAM И X (TWITTER)</span>
              </div>
              <button
                onClick={handleCopyPost}
                className={`px-4 py-2 font-mono font-bold text-xs uppercase flex items-center gap-2 transition-all border ${
                  copiedPost
                    ? 'bg-[#14F195] text-black border-[#14F195]'
                    : 'bg-[#14F195]/20 hover:bg-[#14F195]/30 text-[#14F195] border-[#14F195]/50'
                }`}
              >
                {copiedPost ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedPost ? 'ПОСТ СКОПИРОВАН В БУФЕР! 🚀' : 'СКОПИРОВАТЬ ГОТОВЫЙ ПОСТ'}</span>
              </button>
            </div>

            <div className="bg-black/80 p-4 sm:p-5 border border-white/10 font-mono text-xs text-white/80 whitespace-pre-wrap leading-relaxed select-all">
              {officialPostText}
            </div>
          </div>
        </div>

        {/* Character Bio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {characters.map((char) => (
            <div
              key={char.id}
              className="bg-black/60 border border-white/10 p-6 flex flex-col sm:flex-row gap-6 items-center hover:border-[#14F195]/50 transition-all"
            >
              {char.avatarUrl && (
                <div className="w-28 h-28 overflow-hidden shrink-0 border-2 border-[#14F195]">
                  <img
                    src={char.avatarUrl}
                    alt={char.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="space-y-2 flex-1">
                <div className="text-[10px] font-mono text-[#14F195] font-bold tracking-widest">
                  {char.role}
                </div>
                <h4 className="text-lg font-black text-white uppercase">{char.name}</h4>
                <p className="text-xs text-[#14F195] font-mono italic">{char.quote}</p>
                <p className="text-xs text-white/70 leading-relaxed font-light">{char.bio}</p>

                {/* RPG Stat Bars */}
                <div className="pt-2 space-y-1.5 text-[10px] font-mono">
                  <div className="flex justify-between text-white/50">
                    <span>DIAMOND HANDS:</span>
                    <span className="text-[#14F195] font-bold">{char.stats.diamondHands}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-black border border-white/10 overflow-hidden">
                    <div className="h-full bg-[#14F195] w-[100%]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
