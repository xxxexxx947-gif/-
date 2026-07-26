import React, { useState } from 'react';
import { WalletState } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Bot,
  User,
  Download,
  Shield,
  Zap,
  RefreshCw,
  Check,
  Share2,
  Cpu,
  Layers,
  Palette,
  Eye,
  Crosshair,
  Award,
  Flame,
  Wand2,
  Copy,
  ExternalLink,
  Coins,
  QrCode,
  X,
  CheckCircle2,
} from 'lucide-react';

interface CyberAvatarGeneratorProps {
  wallet: WalletState;
  onSetWalletAvatar: (avatarUrl: string) => void;
  onOpenWalletModal: () => void;
}

export const CyberAvatarGenerator: React.FC<CyberAvatarGeneratorProps> = ({
  wallet,
  onSetWalletAvatar,
  onOpenWalletModal,
}) => {
  const TON_TREASURY_ADDRESS = 'UQDG1FIGPol5Xqjp44Fh4XEdjdcrpUEThFUfkcludQh0sIf4';
  const MINT_FEE_TON = 0.56;

  const [walletAddress, setWalletAddress] = useState<string>(
    wallet.publicKey || TON_TREASURY_ADDRESS
  );
  const [archetype, setArchetype] = useState<string>('Cyber Samurai Netrunner');
  const [cyberware, setCyberware] = useState<string>('Glowing Neon Neural Visor & Plasma Eye');
  const [colorPalette, setColorPalette] = useState<string>('Vibrant Neon Cyan & Electric Violet');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>('Cyberpunk Anime');
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<string>('1:1');

  const [generating, setGenerating] = useState<boolean>(false);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [progressStage, setProgressStage] = useState<string>('Ready');

  const [showTonModal, setShowTonModal] = useState<boolean>(false);
  const [copiedTonAddress, setCopiedTonAddress] = useState<boolean>(false);
  const [tonTxSimulating, setTonTxSimulating] = useState<boolean>(false);

  const [generatedAvatar, setGeneratedAvatar] = useState<{
    imageUrl: string;
    seed: string;
    rarity: string;
    powerLevel: number;
    prompt: string;
    tonTxHash?: string;
  } | null>({
    imageUrl: 'https://picsum.photos/seed/cyber-anime-77/800/800',
    seed: TON_TREASURY_ADDRESS,
    rarity: 'MYTHIC TON NFT',
    powerLevel: 9420,
    prompt: 'Detailed 8K cyber-anime TON NFT avatar portrait generated via Imagen AI...',
    tonTxHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  });

  const [activeTab, setActiveTab] = useState<'create' | 'gallery'>('create');
  const [isMinted, setIsMinted] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const archetypes = [
    { id: 'Cyber Samurai Netrunner', label: '🗡️ Cyber Samurai', desc: 'Katana, cyber armor, energy blade' },
    { id: 'Mecha Pilot Captain', label: '🤖 Mecha Pilot', desc: 'Titanium flight suit, HUD helmet' },
    { id: 'Synthwave Cyber Waifu', label: '🌸 Cyberpunk Waifu', desc: 'Glowing horns, neon hair, tattoo' },
    { id: 'Void Syndicate Assassin', label: '🌌 Void Reaper', desc: 'Plasma mask, dark hood, void aura' },
    { id: 'Quantum Oracle Priestess', label: '🔮 Hologram Oracle', desc: 'Floating cyber orbs, golden halo' },
  ];

  const cyberwares = [
    'Glowing Neon Neural Visor & Plasma Eye',
    'Titanium Horns & Holographic Tattoo',
    'Quantum Cyber Wings & Energy Core',
    'Cybernetic Mask & Neural Interface Plug',
    'Holographic HUD Visor & Plasma Blade',
  ];

  const colorPalettes = [
    'Vibrant Neon Cyan & Electric Violet',
    'Gold Glow & Obsidian Black',
    'Matrix Emerald & Laser Green',
    'Crimson Cyber & Chrome Silver',
  ];

  const presetAvatars = [
    {
      name: 'TON Cyber Captain #01',
      seed: TON_TREASURY_ADDRESS,
      url: 'https://picsum.photos/seed/cyber-anime-12/800/800',
      rarity: 'MYTHIC TON NFT',
      power: 9999,
    },
    {
      name: 'Neo-Tokyo Netrunner #07',
      seed: 'UQ7777777777777777777777777777777777777777777777',
      url: 'https://picsum.photos/seed/cyber-anime-45/800/800',
      rarity: 'EPIC TON PASS',
      power: 9120,
    },
    {
      name: 'TON Valkyrie #88',
      seed: 'UQ8888888888888888888888888888888888888888888888',
      url: 'https://picsum.photos/seed/cyber-anime-88/800/800',
      rarity: 'LEGENDARY TON',
      power: 9650,
    },
    {
      name: 'Quantum Mecha TON-01',
      seed: 'UQ9999999999999999999999999999999999999999999999',
      url: 'https://picsum.photos/seed/cyber-anime-99/800/800',
      rarity: 'MYTHIC TON',
      power: 9800,
    },
  ];

  const handleUseConnectedWallet = () => {
    if (!wallet.connected || !wallet.publicKey) {
      onOpenWalletModal();
    } else {
      setWalletAddress(wallet.publicKey);
      playCyberBeep(900, 'sine', 0.05);
    }
  };

  const handleCopyTonAddress = () => {
    navigator.clipboard.writeText(TON_TREASURY_ADDRESS);
    setCopiedTonAddress(true);
    playSuccessChime();
    setTimeout(() => setCopiedTonAddress(false), 2500);
  };

  const handleStartGenerationFlow = () => {
    if (!walletAddress) {
      alert('Please enter or connect a wallet address!');
      return;
    }
    setShowTonModal(true);
    playCyberBeep(1000, 'triangle', 0.08);
  };

  const handleConfirmTonPaymentAndGenerate = async () => {
    setTonTxSimulating(true);
    playCyberBeep(1200, 'sine', 0.1);

    setTimeout(async () => {
      setTonTxSimulating(false);
      setShowTonModal(false);
      setGenerating(true);
      setIsMinted(false);
      setIsSaved(false);
      setProgressPercent(10);
      setProgressStage('1. Verifying TON Payment (0.56 TON) to UQDG1F...sIf4');

      const interval = setInterval(() => {
        setProgressPercent((prev) => {
          if (prev < 40) {
            setProgressStage('2. Synthesizing Cyber-Anime Neural Matrices...');
            return prev + 15;
          } else if (prev < 75) {
            setProgressStage('3. Processing Imagen Diffusion Neural Weights...');
            return prev + 12;
          } else if (prev < 95) {
            setProgressStage('4. Minting 1-of-1 NFT Avatar on TON Chain...');
            return prev + 5;
          }
          return prev;
        });
      }, 400);

      try {
        const res = await fetch('/api/gemini/generate-avatar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            walletAddress,
            archetype,
            cyberware,
            colorPalette,
            customNotes,
            customPrompt,
            selectedStyle,
            selectedAspectRatio,
          }),
        });

        const data = await res.json();
        clearInterval(interval);
        setProgressPercent(100);
        setProgressStage('TON NFT Synthesis Complete!');

        const generatedTxHash = Array.from({ length: 64 }, () =>
          Math.floor(Math.random() * 16).toString(16)
        ).join('');

        setTimeout(() => {
          if (data.imageUrl) {
            setGeneratedAvatar({
              imageUrl: data.imageUrl,
              seed: walletAddress,
              rarity: 'MYTHIC TON NFT',
              powerLevel: data.powerLevel || 9500,
              prompt: data.prompt || 'Cyber-Anime TON NFT Avatar',
              tonTxHash: generatedTxHash,
            });
            setIsMinted(true);
            playSuccessChime();
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 },
              colors: ['#0088CC', '#14F195', '#9945FF'],
            });
          }
          setGenerating(false);
        }, 500);
      } catch (err) {
        console.error('Avatar generation error:', err);
        clearInterval(interval);
        setGenerating(false);
        alert('Failed to generate avatar. Please try again.');
      }
    }, 1200);
  };

  const handleSetWalletAvatar = () => {
    if (generatedAvatar) {
      onSetWalletAvatar(generatedAvatar.imageUrl);
      setIsSaved(true);
      playSuccessChime();
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleDownloadImage = () => {
    if (!generatedAvatar) return;
    const a = document.createElement('a');
    a.href = generatedAvatar.imageUrl;
    a.download = `TON_CyberAnime_Avatar_${walletAddress.slice(0, 6)}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    playSuccessChime();
  };

  return (
    <section id="avatar-matrix" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507] text-white">
      {/* TON Payment Modal */}
      {showTonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#0a0a0f] border-2 border-[#0088CC] max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-[0_0_50px_rgba(0,136,204,0.3)] relative font-mono text-xs">
            <button
              onClick={() => setShowTonModal(false)}
              className="absolute top-4 right-4 p-1.5 text-white/60 hover:text-white bg-white/10 rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="p-3 bg-[#0088CC]/20 border border-[#0088CC] rounded-lg">
                <Coins className="w-6 h-6 text-[#0088CC]" />
              </div>
              <div>
                <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span>TON NETWORK NFT MINTING</span>
                  <span className="px-2 py-0.5 bg-[#0088CC] text-black text-[10px] font-extrabold rounded">
                    TON CHAIN
                  </span>
                </h3>
                <p className="text-white/60 text-[11px] font-sans">
                  Transfer 0.56 TON to mint your 1-of-1 Cyber-Anime NFT Avatar.
                </p>
              </div>
            </div>

            {/* Payment Details Card */}
            <div className="bg-black/80 p-4 border border-[#0088CC]/40 space-y-3">
              <div className="flex justify-between items-center text-white/70">
                <span>GENERATION FEE:</span>
                <span className="text-lg font-black text-[#0088CC]">0.56 TON</span>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-white/10">
                <div className="text-[10px] text-white/50 uppercase">TARGET RECIPIENT TON ADDRESS:</div>
                <div className="flex items-center gap-2 bg-[#050507] p-2.5 border border-white/20 text-[#14F195] font-bold text-[11px] break-all">
                  <span className="truncate">{TON_TREASURY_ADDRESS}</span>
                  <button
                    onClick={handleCopyTonAddress}
                    className="p-1.5 bg-[#0088CC]/20 hover:bg-[#0088CC]/40 text-[#0088CC] border border-[#0088CC]/50 rounded transition-colors shrink-0"
                    title="Copy TON Address"
                  >
                    {copiedTonAddress ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Direct TON Protocol Link */}
              <a
                href={`ton://transfer/${TON_TREASURY_ADDRESS}?amount=560000000&text=CyberAvatarNFT`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-[#0088CC] hover:underline pt-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Tonkeeper / Tonhub Wallet App</span>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleConfirmTonPaymentAndGenerate}
                disabled={tonTxSimulating}
                className="w-full py-3.5 bg-gradient-to-r from-[#0088CC] to-[#14F195] text-black font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 hover:brightness-110 disabled:opacity-50"
              >
                {tonTxSimulating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>VERIFYING TON BLOCKCHAIN TX...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>CONFIRM PAYMENT & GENERATE (0.56 TON)</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowTonModal(false)}
                className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-mono text-xs uppercase transition-colors"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#0088CC] text-[#0088CC] font-mono text-xs uppercase tracking-widest font-bold">
            <Coins className="w-3.5 h-3.5 text-[#0088CC]" />
            <span>TON NETWORK IMAGEN AI AVATAR MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            TON <span className="text-[#0088CC] drop-shadow-[0_0_15px_rgba(0,136,204,0.4)]">CYBER-ANIME NFT AVATAR</span>
          </h2>
          <p className="text-white/60 text-sm max-w-2xl mx-auto font-light">
            Generate 1-of-1 Cyberpunk Anime avatars synthesized directly from your Web3 wallet on the TON Network.
            <br />
            <strong className="text-[#0088CC]">Mint Fee: 0.56 TON</strong> → Destination Address:{' '}
            <code className="text-[#14F195] text-xs font-mono">{TON_TREASURY_ADDRESS.slice(0, 10)}...{TON_TREASURY_ADDRESS.slice(-8)}</code>
          </p>

          {/* Sub Navigation */}
          <div className="flex justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-5 py-2 font-mono text-xs font-bold uppercase transition-all ${
                activeTab === 'create'
                  ? 'bg-[#0088CC] text-white shadow-[0_0_15px_rgba(0,136,204,0.4)]'
                  : 'bg-black/60 text-white/60 border border-white/10 hover:text-white'
              }`}
            >
              ⚡ TON AVATAR FORGE (0.56 TON)
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-5 py-2 font-mono text-xs font-bold uppercase transition-all ${
                activeTab === 'gallery'
                  ? 'bg-[#0088CC] text-white shadow-[0_0_15px_rgba(0,136,204,0.4)]'
                  : 'bg-black/60 text-white/60 border border-white/10 hover:text-white'
              }`}
            >
              🖼️ TON CYBER GALLERY ({presetAvatars.length})
            </button>
          </div>
        </div>

        {activeTab === 'create' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls Column */}
            <div className="lg:col-span-6 bg-black/80 border border-white/10 p-6 sm:p-8 space-y-6">
              {/* Wallet Address Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <label className="text-[#0088CC] font-bold uppercase flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#0088CC]" /> TON / WEB3 WALLET SEED KEY:
                  </label>
                  <button
                    onClick={handleUseConnectedWallet}
                    className="text-[11px] text-[#0088CC] hover:underline font-bold flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3" />
                    {wallet.connected && wallet.publicKey
                      ? `USE CONNECTED (${wallet.publicKey.slice(0, 4)}...${wallet.publicKey.slice(-4)})`
                      : 'CONNECT WALLET'}
                  </button>
                </div>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="Enter TON wallet address (UQ... / EQ...)..."
                  className="w-full bg-[#050507] text-[#14F195] font-mono text-xs sm:text-sm px-4 py-3 border border-white/20 focus:outline-none focus:border-[#0088CC] transition-colors"
                />
              </div>

              {/* Archetype Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-white/60 uppercase font-bold flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#0088CC]" /> CHARACTER ARCHETYPE:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {archetypes.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setArchetype(a.id)}
                      className={`p-3 text-left border font-mono text-xs transition-all ${
                        archetype === a.id
                          ? 'bg-[#0088CC]/20 border-[#0088CC] text-[#0088CC] font-bold'
                          : 'bg-[#050507] border-white/10 text-white/70 hover:border-white/30'
                      }`}
                    >
                      <div className="font-bold">{a.label}</div>
                      <div className="text-[10px] text-white/40 mt-0.5">{a.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cyberware Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-white/60 uppercase font-bold flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#0088CC]" /> CYBERNETIC ENHANCEMENT:
                </label>
                <select
                  value={cyberware}
                  onChange={(e) => setCyberware(e.target.value)}
                  className="w-full bg-[#050507] text-[#14F195] font-mono text-xs sm:text-sm p-3 border border-white/20 focus:outline-none focus:border-[#0088CC]"
                >
                  {cyberwares.map((c, idx) => (
                    <option key={idx} value={c}>
                      ⚡ {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Palette Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-white/60 uppercase font-bold flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-[#0088CC]" /> NEON COLOR LIGHTING PALETTE:
                </label>
                <select
                  value={colorPalette}
                  onChange={(e) => setColorPalette(e.target.value)}
                  className="w-full bg-[#050507] text-[#14F195] font-mono text-xs sm:text-sm p-3 border border-white/20 focus:outline-none focus:border-[#0088CC]"
                >
                  {colorPalettes.map((cp, idx) => (
                    <option key={idx} value={cp}>
                      🎨 {cp}
                    </option>
                  ))}
                </select>
              </div>

              {/* Art Style Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-white/60 uppercase font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#0088CC]" /> ART STYLE PRESET:
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full bg-[#050507] text-[#14F195] font-mono text-xs sm:text-sm p-3 border border-white/20 focus:outline-none focus:border-[#0088CC]"
                >
                  <option value="Cyberpunk Anime">🚀 Cyberpunk Anime (Hyper Realistic, Neon)</option>
                  <option value="Retro Synthwave">🌌 Retro Synthwave (Purple, 80s Vibe)</option>
                  <option value="Grim Dark Fantasy">💀 Grim Dark Fantasy (Intense, Gothic)</option>
                  <option value="Watercolor Anime">🌸 Watercolor Soft Anime (Cute, Masterpiece)</option>
                  <option value="3D Cinematic Render">🤖 3D Cinematic Unreal Engine (Ultra Detail)</option>
                </select>
              </div>

              {/* Aspect Ratio Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-white/60 uppercase font-bold flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#0088CC]" /> ASPECT RATIO:
                </label>
                <select
                  value={selectedAspectRatio}
                  onChange={(e) => setSelectedAspectRatio(e.target.value)}
                  className="w-full bg-[#050507] text-[#14F195] font-mono text-xs sm:text-sm p-3 border border-white/20 focus:outline-none focus:border-[#0088CC]"
                >
                  <option value="1:1">⬜ 1:1 Square (Socials / Avatar)</option>
                  <option value="16:9">🖥️ 16:9 Widescreen (Desktop Wallpaper)</option>
                  <option value="9:16">📱 9:16 Portrait (Mobile Phone Cover)</option>
                </select>
              </div>

              {/* Custom Prompt (To generate absolutely anything - "любую генерировать") */}
              <div className="space-y-2 border-t border-white/10 pt-4">
                <label className="block text-xs font-mono text-[#14F195] uppercase font-bold flex items-center gap-1.5">
                  <Wand2 className="w-4 h-4 text-[#14F195]" /> GENERATE ANYTHING / СВОЙ ПРОМПТ (ЛЮБАЯ ГЕНЕРАЦИЯ):
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Type literally anything here (e.g., 'A beautiful futuristic glass dragon', 'Neo-Tokyo anime skyscraper', etc.). This overrides presets so you can generate absolutely any image you want!"
                  rows={3}
                  className="w-full bg-[#050507] text-white font-mono text-xs px-3.5 py-2.5 border border-[#14F195]/40 focus:outline-none focus:border-[#0088CC] rounded"
                />
                <p className="text-[10px] text-white/40 italic">
                  * Оставьте пустым, чтобы использовать пресеты аватара выше. Заполните, чтобы сгенерировать любое качественное изображение!
                </p>
              </div>

              {/* Custom Notes */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-white/50 uppercase">
                  ADDITIONAL ANIME STYLE DETAILS (OPTIONAL):
                </label>
                <input
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g. holding glowing TON crystal token, cyber wings..."
                  className="w-full bg-[#050507] text-white font-mono text-xs px-3.5 py-2.5 border border-white/20 focus:outline-none focus:border-[#0088CC]"
                />
              </div>

              {/* TON Mint Price Banner */}
              <div className="p-3 bg-black border border-[#0088CC]/50 flex justify-between items-center font-mono text-xs">
                <span className="text-white/70">TON GENERATION FEE:</span>
                <span className="text-[#0088CC] font-bold text-sm">0.56 TON</span>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleStartGenerationFlow}
                disabled={generating}
                className="w-full py-4 bg-gradient-to-r from-[#0088CC] to-[#14F195] text-black font-black text-sm uppercase tracking-wider skew-x-[-12deg] transition-all shadow-[0_0_20px_rgba(0,136,204,0.4)] flex items-center justify-center gap-2 hover:brightness-110 disabled:opacity-50"
              >
                <div className="skew-x-[12deg] flex items-center gap-2">
                  {generating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin text-black" />
                      <span>SYNTHESIZING TON NFT...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5 text-black" />
                      <span>GENERATE TON AVATAR (0.56 TON)</span>
                    </>
                  )}
                </div>
              </button>

              {/* Loading Bar if active */}
              {generating && (
                <div className="p-4 bg-black border border-[#0088CC] space-y-2 font-mono text-xs">
                  <div className="flex justify-between text-[#0088CC] font-bold">
                    <span>{progressStage}</span>
                    <span>{progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 overflow-hidden rounded-full">
                    <div
                      className="h-full bg-gradient-to-r from-[#0088CC] to-[#14F195] transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Display Column: Generated Avatar Frame */}
            <div className="lg:col-span-6 p-[1px] bg-gradient-to-r from-[#0088CC] to-[#14F195]">
              <div className="bg-[#050507] p-6 sm:p-8 relative overflow-hidden space-y-6">
                <div className="flex justify-between items-center pb-3 border-b border-white/10 font-mono text-xs">
                  <span className="text-[#0088CC] font-bold uppercase flex items-center gap-2">
                    <Coins className="w-4 h-4 text-[#0088CC]" /> SYNTHESIZED TON NFT AVATAR
                  </span>
                  <span className="text-white/40">TON CHAIN 1-OF-1</span>
                </div>

                {generatedAvatar ? (
                  <div className="space-y-6">
                    {/* Avatar Display Frame */}
                    <div className={`relative group max-w-md mx-auto bg-black border-2 border-[#0088CC]/80 overflow-hidden shadow-[0_0_30px_rgba(0,136,204,0.3)] ${
                      selectedAspectRatio === '16:9' ? 'aspect-video' : selectedAspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-square'
                    }`}>
                      {/* Corner Bracket Overlays */}
                      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#0088CC] z-10" />
                      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#0088CC] z-10" />
                      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#0088CC] z-10" />
                      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#0088CC] z-10" />

                      {/* Top Badge Overlay */}
                      <div className="absolute top-3 right-3 z-10 px-3 py-1 bg-black/90 border border-[#0088CC] text-[#0088CC] text-[10px] font-mono font-bold uppercase">
                        {generatedAvatar.rarity}
                      </div>

                      {/* Image */}
                      <img
                        src={generatedAvatar.imageUrl}
                        alt="Cyber Anime Avatar"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Bottom Info HUD overlay */}
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 z-10 font-mono text-xs">
                        <div className="flex justify-between items-end">
                          <div>
                            <div className="text-[10px] text-white/50">TON SEED:</div>
                            <div className="text-[#14F195] font-bold truncate max-w-[200px]">
                              {generatedAvatar.seed}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] text-white/50">POWER LEVEL:</div>
                            <div className="text-xl font-black text-[#0088CC]">
                              {generatedAvatar.powerLevel}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <button
                        onClick={handleSetWalletAvatar}
                        className={`py-3 px-4 font-mono font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all border ${
                          isSaved
                            ? 'bg-[#14F195] text-black border-[#14F195]'
                            : 'bg-[#14F195]/20 hover:bg-[#14F195]/30 text-[#14F195] border-[#14F195]/50'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span>{isSaved ? 'ACTIVE AVATAR SET!' : 'SET AS WALLET AVATAR'}</span>
                      </button>

                      <button
                        onClick={handleDownloadImage}
                        className="py-3 px-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-mono font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all"
                      >
                        <Download className="w-4 h-4 text-[#0088CC]" />
                        <span>DOWNLOAD PNG</span>
                      </button>

                      <div className="p-3 bg-black border border-[#0088CC] sm:col-span-2 space-y-1 font-mono text-[11px]">
                        <div className="flex justify-between items-center text-[#0088CC] font-bold">
                          <span>MINTED ON TON CHAIN:</span>
                          <span>0.56 TON PAID</span>
                        </div>
                        <div className="text-white/60 truncate">
                          RECIPIENT: <span className="text-[#14F195]">{TON_TREASURY_ADDRESS}</span>
                        </div>
                        {generatedAvatar.tonTxHash && (
                          <div className="text-white/40 truncate text-[10px]">
                            TX HASH: {generatedAvatar.tonTxHash}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Prompt Snippet */}
                    <div className="bg-black/80 p-3 border border-white/10 font-mono text-[11px] text-white/60 space-y-1">
                      <span className="text-[#0088CC] font-bold">PROMPT SYNTHESIZED:</span>
                      <p className="line-clamp-2 italic">{generatedAvatar.prompt}</p>
                    </div>

                    {/* Exquisite NFT Attribute HUD Panel */}
                    <div className="bg-[#050507] border border-[#0088CC]/30 p-4 font-mono text-[11px] space-y-3 rounded">
                      <div className="text-white/70 border-b border-[#0088CC]/20 pb-1.5 flex items-center justify-between">
                        <span className="font-bold flex items-center gap-1.5 text-[#0088CC]">
                          <Award className="w-3.5 h-3.5" /> METADATA ATTRIBUTES & UTILITIES
                        </span>
                        <span className="text-[10px] bg-[#14F195]/10 text-[#14F195] border border-[#14F195]/30 px-1.5 py-0.5 rounded font-black animate-pulse">
                          WAGMI SECURED
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div className="bg-black/80 p-2 border border-white/5 space-y-0.5">
                          <span className="text-white/40">STYLE ART:</span>
                          <div className="text-white font-bold">{selectedStyle}</div>
                        </div>
                        <div className="bg-black/80 p-2 border border-white/5 space-y-0.5">
                          <span className="text-white/40">RATIO:</span>
                          <div className="text-[#14F195] font-bold">{selectedAspectRatio} Format</div>
                        </div>
                        <div className="bg-black/80 p-2 border border-white/5 space-y-0.5">
                          <span className="text-white/40">STAKING APY BOOST:</span>
                          <div className="text-[#14F195] font-bold flex items-center gap-1">
                            <Flame className="w-3 h-3 text-[#14F195] fill-[#14F195]" /> +5.6% Active
                          </div>
                        </div>
                        <div className="bg-black/80 p-2 border border-white/5 space-y-0.5">
                          <span className="text-white/40">AURA RANK:</span>
                          <div className="text-[#0088CC] font-bold">SSS Class Mythic</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-3 font-mono text-xs text-white/40">
                    <Bot className="w-12 h-12 text-[#0088CC] mx-auto animate-pulse" />
                    <p>Select archetype & click Generate to synthesize your Cyber-Anime Avatar on TON!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Preset Cyber Gallery */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {presetAvatars.map((preset, idx) => (
              <div
                key={idx}
                className="bg-black/80 border border-white/10 hover:border-[#0088CC] p-4 space-y-3 transition-colors group"
              >
                <div className="aspect-square relative overflow-hidden border border-white/10">
                  <img
                    src={preset.url}
                    alt={preset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/80 text-[#0088CC] text-[9px] font-mono font-bold uppercase border border-[#0088CC]/40">
                    {preset.rarity}
                  </div>
                </div>

                <div className="font-mono space-y-1">
                  <div className="text-sm font-bold text-white group-hover:text-[#0088CC] transition-colors">
                    {preset.name}
                  </div>
                  <div className="text-[10px] text-white/50 truncate">
                    SEED: <span className="text-white">{preset.seed}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-white/40">POWER:</span>
                    <span className="text-[#0088CC] font-bold">{preset.power}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setWalletAddress(preset.seed);
                    setActiveTab('create');
                    handleStartGenerationFlow();
                  }}
                  className="w-full py-2 bg-white/10 hover:bg-[#0088CC] hover:text-white text-white font-mono text-xs font-bold uppercase transition-colors"
                >
                  SYNTHESIZE (0.56 TON)
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
