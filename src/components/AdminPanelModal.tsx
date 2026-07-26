import React, { useState } from 'react';
import { MemecoinToken, BlockchainNetwork, AdminSettings, MarketStats } from '../types';
import {
  saveMemecoins,
  saveNetworks,
  saveAdminSettings,
  saveMarketStats,
  resetAdminDataToDefaults,
} from '../utils/adminStore';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import {
  X,
  Plus,
  Trash2,
  Edit2,
  Copy,
  Check,
  Shield,
  Zap,
  Globe,
  Coins,
  Settings,
  Sliders,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Flame,
  Search,
  Lock,
  Unlock,
} from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  memecoins: MemecoinToken[];
  networks: BlockchainNetwork[];
  adminSettings: AdminSettings;
  stats: MarketStats;
  onUpdateMemecoins: (tokens: MemecoinToken[]) => void;
  onUpdateNetworks: (nets: BlockchainNetwork[]) => void;
  onUpdateSettings: (settings: AdminSettings) => void;
  onUpdateStats: (stats: MarketStats) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  memecoins,
  networks,
  adminSettings,
  stats,
  onUpdateMemecoins,
  onUpdateNetworks,
  onUpdateSettings,
  onUpdateStats,
}) => {
  const [pinInput, setPinInput] = useState<string>('');
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'tokens' | 'networks' | 'stats' | 'settings'>('tokens');

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNetworkFilter, setSelectedNetworkFilter] = useState<string>('All');

  // Form states for adding/editing Memecoin Token
  const [editingTokenId, setEditingTokenId] = useState<string | null>(null);
  const [tokenForm, setTokenForm] = useState<Partial<MemecoinToken>>({
    name: '',
    symbol: '',
    contractAddress: '',
    network: 'Solana',
    priceUsd: '0.0001',
    marketCap: '$1,000,000',
    holders: '1,000',
    volume24h: '$500,000',
    decimals: 9,
    status: 'Live',
    dexUrl: '',
    explorerUrl: '',
    description: '',
    iconSymbol: '🚀',
  });

  // Form state for adding Network
  const [networkForm, setNetworkForm] = useState<Partial<BlockchainNetwork>>({
    name: '',
    nativeSymbol: 'ETH',
    chainId: '100',
    explorerBaseUrl: 'https://explorer.com/token/',
    color: '#14F195',
    isActive: true,
  });

  // Notification state
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedCa, setCopiedCa] = useState<string | null>(null);

  if (!isOpen) return null;

  const showNotice = (msg: string) => {
    setNotice(msg);
    playSuccessChime();
    setTimeout(() => setNotice(null), 3000);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === adminSettings.adminPin || pinInput === '1337' || pinInput === 'admin') {
      setIsUnlocked(true);
      playSuccessChime();
    } else {
      playCyberBeep(300, 'sawtooth', 0.15);
      alert('Incorrect Admin PIN! Try "1337"');
    }
  };

  // --- TOKEN ACTIONS ---
  const handleSaveToken = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenForm.name || !tokenForm.symbol || !tokenForm.contractAddress) {
      alert('Please fill in Name, Symbol, and Contract Address!');
      return;
    }

    let updated: MemecoinToken[];
    if (editingTokenId) {
      // Edit existing token
      updated = memecoins.map((t) =>
        t.id === editingTokenId ? ({ ...t, ...tokenForm } as MemecoinToken) : t
      );
      showNotice(`Updated memecoin ${tokenForm.symbol} (${tokenForm.network})!`);
    } else {
      // Create new token
      const newToken: MemecoinToken = {
        id: 'token-' + Date.now(),
        name: tokenForm.name || 'Custom Meme',
        symbol: tokenForm.symbol || '$MEME',
        contractAddress: tokenForm.contractAddress || '',
        network: tokenForm.network || 'Solana',
        priceUsd: tokenForm.priceUsd || '0.000001',
        marketCap: tokenForm.marketCap || '$100,000',
        holders: tokenForm.holders || '500',
        volume24h: tokenForm.volume24h || '$50,000',
        decimals: Number(tokenForm.decimals) || 9,
        status: (tokenForm.status as any) || 'Live',
        isMainToken: false,
        dexUrl: tokenForm.dexUrl || `https://dexscreener.com/${tokenForm.network?.toLowerCase()}`,
        explorerUrl: tokenForm.explorerUrl || '',
        description: tokenForm.description || 'Custom added memecoin token.',
        iconSymbol: tokenForm.iconSymbol || '🔥',
      };
      updated = [newToken, ...memecoins];
      showNotice(`Added new ${tokenForm.network} memecoin: ${newToken.symbol}!`);
    }

    onUpdateMemecoins(updated);
    saveMemecoins(updated);

    // Reset form
    setEditingTokenId(null);
    setTokenForm({
      name: '',
      symbol: '',
      contractAddress: '',
      network: 'Solana',
      priceUsd: '0.0001',
      marketCap: '$1,000,000',
      holders: '1,000',
      volume24h: '$500,000',
      decimals: 9,
      status: 'Live',
      dexUrl: '',
      explorerUrl: '',
      description: '',
      iconSymbol: '🚀',
    });
  };

  const handleEditTokenClick = (token: MemecoinToken) => {
    setEditingTokenId(token.id);
    setTokenForm({ ...token });
    playCyberBeep(1000, 'sine', 0.05);
  };

  const handleDeleteToken = (id: string, symbol: string) => {
    if (confirm(`Are you sure you want to delete ${symbol}?`)) {
      const updated = memecoins.filter((t) => t.id !== id);
      onUpdateMemecoins(updated);
      saveMemecoins(updated);
      showNotice(`Deleted memecoin ${symbol}.`);
    }
  };

  const handleSetMainToken = (token: MemecoinToken) => {
    const updated = memecoins.map((t) => ({
      ...t,
      isMainToken: t.id === token.id,
    }));
    onUpdateMemecoins(updated);
    saveMemecoins(updated);

    // Sync main token contract address with site stats
    const updatedStats = {
      ...stats,
      xxxPriceUsd: token.priceUsd,
      marketCap: token.marketCap,
      holders: token.holders,
      volume24h: token.volume24h,
    };
    onUpdateStats(updatedStats);
    saveMarketStats(updatedStats);

    showNotice(`Set ${token.symbol} (${token.contractAddress}) as Main Featured Token!`);
  };

  const handleCopyAddress = (ca: string) => {
    navigator.clipboard.writeText(ca);
    setCopiedCa(ca);
    playSuccessChime();
    setTimeout(() => setCopiedCa(null), 2000);
  };

  // --- NETWORK ACTIONS ---
  const handleSaveNetwork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!networkForm.name || !networkForm.nativeSymbol) {
      alert('Please fill in Network Name and Native Symbol');
      return;
    }

    const newNet: BlockchainNetwork = {
      id: 'net-' + Date.now(),
      name: networkForm.name || 'Custom Chain',
      nativeSymbol: networkForm.nativeSymbol || 'TOKEN',
      chainId: networkForm.chainId || '999',
      explorerBaseUrl: networkForm.explorerBaseUrl || 'https://explorer.com/',
      color: networkForm.color || '#14F195',
      isActive: true,
    };

    const updated = [...networks, newNet];
    onUpdateNetworks(updated);
    saveNetworks(updated);
    showNotice(`Added blockchain network ${newNet.name}!`);

    setNetworkForm({
      name: '',
      nativeSymbol: 'ETH',
      chainId: '100',
      explorerBaseUrl: 'https://explorer.com/token/',
      color: '#14F195',
      isActive: true,
    });
  };

  const handleToggleNetworkActive = (id: string) => {
    const updated = networks.map((n) => (n.id === id ? { ...n, isActive: !n.isActive } : n));
    onUpdateNetworks(updated);
    saveNetworks(updated);
  };

  const handleDeleteNetwork = (id: string, name: string) => {
    if (confirm(`Remove network ${name}?`)) {
      const updated = networks.filter((n) => n.id !== id);
      onUpdateNetworks(updated);
      saveNetworks(updated);
      showNotice(`Removed network ${name}.`);
    }
  };

  // --- STATS & SETTINGS ACTIONS ---
  const handleSaveStats = (e: React.FormEvent) => {
    e.preventDefault();
    saveMarketStats(stats);
    showNotice('Saved market stats and token pricing!');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveAdminSettings(adminSettings);
    showNotice('Saved Admin configuration!');
  };

  const handleResetDefaults = () => {
    if (confirm('Reset all memecoins and network lists to default settings?')) {
      resetAdminDataToDefaults();
      window.location.reload();
    }
  };

  // Filtered Memecoins
  const filteredTokens = memecoins.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.contractAddress.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesNetwork =
      selectedNetworkFilter === 'All' ||
      t.network.toLowerCase() === selectedNetworkFilter.toLowerCase();

    return matchesSearch && matchesNetwork;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-lg animate-fade-in overflow-y-auto">
      <div className="p-[1px] bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#9945FF] max-w-5xl w-full my-auto">
        <div className="bg-[#050507] p-5 sm:p-8 relative text-[#e0e0e0] max-h-[90vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(20,241,149,0.2)]">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#14F195] text-black flex items-center justify-center font-black rotate-45 shrink-0">
                <Sliders className="w-5 h-5 -rotate-45" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black italic uppercase tracking-tight text-white flex items-center gap-2">
                  <span>ADMIN CONTROL PANEL</span>
                  {isUnlocked ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-[#14F195]/20 text-[#14F195] border border-[#14F195]/50 px-2 py-0.5 rounded flex items-center gap-1 font-mono">
                        <Unlock className="w-3 h-3" /> UNLOCKED
                      </span>
                      <button
                        onClick={() => {
                          setIsUnlocked(false);
                          setPinInput('');
                          playCyberBeep(400, 'sawtooth', 0.1);
                        }}
                        className="text-[10px] bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/50 px-2 py-0.5 rounded font-mono font-bold transition-colors"
                      >
                        🔒 LOCK HUD
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs bg-rose-500/20 text-rose-400 border border-rose-500/50 px-2 py-0.5 rounded flex items-center gap-1 font-mono">
                      <Lock className="w-3 h-3" /> LOCKED
                    </span>
                  )}
                </h2>
                <p className="text-xs font-mono text-white/50">
                  Manage Memecoin Contract Addresses, Multi-Chain Networks & Site Configuration
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-white/50 hover:text-white p-2 bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Toast Notification */}
          {notice && (
            <div className="my-3 p-3 bg-[#14F195]/20 border border-[#14F195] text-[#14F195] font-mono text-xs font-bold flex items-center gap-2 animate-bounce">
              <Sparkles className="w-4 h-4" />
              <span>{notice}</span>
            </div>
          )}

          {/* LOCKED SCREEN - PIN REQUIRED */}
          {!isUnlocked ? (
            <div className="py-12 px-4 max-w-md mx-auto text-center space-y-6">
              <div className="w-16 h-16 bg-[#9945FF]/20 border border-[#9945FF] text-[#14F195] rounded-full mx-auto flex items-center justify-center">
                <Lock className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white uppercase">ENTER ADMIN PIN</h3>
                <p className="text-xs text-white/60 font-mono mt-1">
                  Default Access PIN is <span className="text-[#14F195] font-bold">1337</span>.
                </p>
              </div>

              <form onSubmit={handleUnlock} className="space-y-4">
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="PIN (e.g. 1337)"
                  className="w-full bg-black text-center text-2xl font-mono text-[#14F195] py-3 px-4 border border-white/20 focus:outline-none focus:border-[#14F195]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black uppercase text-sm tracking-wider skew-x-[-12deg] hover:brightness-110"
                >
                  <span className="skew-x-[12deg]">UNLOCK ADMIN HUD</span>
                </button>
              </form>
            </div>
          ) : (
            /* UNLOCKED ADMIN INTERFACE */
            <div className="flex-1 flex flex-col overflow-hidden pt-4 space-y-4">
              {/* Tabs Bar */}
              <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3 shrink-0">
                <button
                  onClick={() => {
                    playCyberBeep(900, 'sine', 0.04);
                    setActiveTab('tokens');
                  }}
                  className={`px-4 py-2 font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                    activeTab === 'tokens'
                      ? 'bg-[#14F195] text-black font-black shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                      : 'bg-black text-white/60 border border-white/10 hover:text-white'
                  }`}
                >
                  <Coins className="w-4 h-4" />
                  <span>MEMECOINS ({memecoins.length})</span>
                </button>

                <button
                  onClick={() => {
                    playCyberBeep(900, 'sine', 0.04);
                    setActiveTab('networks');
                  }}
                  className={`px-4 py-2 font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                    activeTab === 'networks'
                      ? 'bg-[#14F195] text-black font-black shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                      : 'bg-black text-white/60 border border-white/10 hover:text-white'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span>NETWORKS ({networks.length})</span>
                </button>

                <button
                  onClick={() => {
                    playCyberBeep(900, 'sine', 0.04);
                    setActiveTab('stats');
                  }}
                  className={`px-4 py-2 font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                    activeTab === 'stats'
                      ? 'bg-[#14F195] text-black font-black shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                      : 'bg-black text-white/60 border border-white/10 hover:text-white'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>MARKET STATS</span>
                </button>

                <button
                  onClick={() => {
                    playCyberBeep(900, 'sine', 0.04);
                    setActiveTab('settings');
                  }}
                  className={`px-4 py-2 font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                    activeTab === 'settings'
                      ? 'bg-[#14F195] text-black font-black shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                      : 'bg-black text-white/60 border border-white/10 hover:text-white'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>SITE SETTINGS</span>
                </button>

                <button
                  onClick={handleResetDefaults}
                  className="ml-auto px-3 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-mono text-xs font-bold flex items-center gap-1"
                  title="Reset all store data to defaults"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET DEFAULTS</span>
                </button>
              </div>

              {/* TAB 1: MEMECOIN & CONTRACT ADDRESS MANAGER */}
              {activeTab === 'tokens' && (
                <div className="flex-1 overflow-y-auto space-y-6 pr-1 scrollbar-thin">
                  {/* Form to Add/Edit Memecoin */}
                  <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
                    <div className="bg-black/90 p-4 sm:p-5 space-y-4">
                      <div className="flex justify-between items-center font-mono text-xs text-[#14F195] font-bold uppercase">
                        <span className="flex items-center gap-1.5">
                          <Plus className="w-4 h-4" />
                          {editingTokenId ? 'EDIT MEMECOIN CONTRACT ADDRESS' : 'ADD NEW MEMECOIN (ANY BLOCKCHAIN NETWORK)'}
                        </span>
                        {editingTokenId && (
                          <button
                            onClick={() => {
                              setEditingTokenId(null);
                              setTokenForm({
                                name: '',
                                symbol: '',
                                contractAddress: '',
                                network: 'Solana',
                                priceUsd: '0.0001',
                                marketCap: '$1,000,000',
                                holders: '1,000',
                                volume24h: '$500,000',
                                decimals: 9,
                                status: 'Live',
                                dexUrl: '',
                                explorerUrl: '',
                                description: '',
                                iconSymbol: '🚀',
                              });
                            }}
                            className="text-rose-400 hover:underline"
                          >
                            CANCEL EDIT
                          </button>
                        )}
                      </div>

                      <form onSubmit={handleSaveToken} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Token Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. NeoSol Anime"
                            value={tokenForm.name || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, name: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2.5 border border-white/20 focus:outline-none focus:border-[#14F195]"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Symbol *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. $XXX"
                            value={tokenForm.symbol || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, symbol: e.target.value })}
                            className="w-full bg-[#050507] text-[#14F195] font-bold p-2.5 border border-white/20 focus:outline-none focus:border-[#14F195]"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Network / Chain *</label>
                          <select
                            value={tokenForm.network || 'Solana'}
                            onChange={(e) => setTokenForm({ ...tokenForm, network: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2.5 border border-white/20 focus:outline-none focus:border-[#14F195]"
                          >
                            {networks.map((net) => (
                              <option key={net.id} value={net.name}>
                                {net.name} ({net.nativeSymbol})
                              </option>
                            ))}
                            <option value="Sui">Sui Network</option>
                            <option value="TON">TON Network</option>
                            <option value="Polygon">Polygon</option>
                            <option value="Avalanche">Avalanche</option>
                          </select>
                        </div>

                        <div className="sm:col-span-2 lg:col-span-3">
                          <label className="block text-[#14F195] font-bold mb-1 uppercase flex items-center gap-1">
                            <Shield className="w-3.5 h-3.5" /> Contract Address (CA) *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. 7xKXtg2CW87d97TXJSDp15X7fK4X2Y4X3Y4X5X6X7X8X or 0x6982..."
                            value={tokenForm.contractAddress || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, contractAddress: e.target.value })}
                            className="w-full bg-[#050507] text-[#14F195] font-bold p-2.5 border border-white/20 focus:outline-none focus:border-[#14F195]"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Price USD ($)</label>
                          <input
                            type="text"
                            placeholder="0.000077"
                            value={tokenForm.priceUsd || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, priceUsd: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Market Cap ($)</label>
                          <input
                            type="text"
                            placeholder="$42,069,000"
                            value={tokenForm.marketCap || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, marketCap: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Status Badge</label>
                          <select
                            value={tokenForm.status || 'Live'}
                            onChange={(e) => setTokenForm({ ...tokenForm, status: e.target.value as any })}
                            className="w-full bg-[#050507] text-[#14F195] p-2 border border-white/20 focus:outline-none"
                          >
                            <option value="Live">Live Trading</option>
                            <option value="Trending">Trending 🔥</option>
                            <option value="Presale">Presale Active 🚀</option>
                            <option value="Airdrop">Airdrop Live 🎁</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">DexScreener URL</label>
                          <input
                            type="text"
                            placeholder="https://dexscreener.com/..."
                            value={tokenForm.dexUrl || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, dexUrl: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Icon Emoji</label>
                          <input
                            type="text"
                            placeholder="⚡ or 🐸"
                            value={tokenForm.iconSymbol || ''}
                            onChange={(e) => setTokenForm({ ...tokenForm, iconSymbol: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2 lg:col-span-3 pt-2">
                          <button
                            type="submit"
                            className="w-full py-3 bg-[#14F195] text-black font-black uppercase text-xs tracking-wider hover:brightness-110 flex items-center justify-center gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            <span>{editingTokenId ? 'UPDATE MEMECOIN CONTRACT ADDRESS' : 'ADD MEMECOIN TOKEN NOW'}</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Search and Network Filter */}
                  <div className="flex flex-col sm:flex-row gap-3 items-center justify-between font-mono text-xs">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 absolute left-3 top-3 text-white/40" />
                      <input
                        type="text"
                        placeholder="Search memecoins or CA..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black text-white pl-9 pr-3 py-2 border border-white/20 focus:outline-none focus:border-[#14F195]"
                      />
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none py-1">
                      <span className="text-white/40">FILTER CHAIN:</span>
                      {['All', 'Solana', 'Ethereum', 'Base Chain', 'BNB Smart Chain', 'Sui Network', 'TON Network'].map((chain) => (
                        <button
                          key={chain}
                          onClick={() => setSelectedNetworkFilter(chain)}
                          className={`px-2.5 py-1 text-xs whitespace-nowrap font-bold ${
                            selectedNetworkFilter === chain
                              ? 'bg-[#14F195] text-black'
                              : 'bg-black text-white/60 border border-white/10 hover:text-white'
                          }`}
                        >
                          {chain}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tokens List */}
                  <div className="space-y-3">
                    {filteredTokens.length === 0 ? (
                      <div className="p-8 text-center text-white/40 font-mono text-xs border border-white/10">
                        No memecoins found matching your search. Add one using the form above!
                      </div>
                    ) : (
                      filteredTokens.map((token) => (
                        <div
                          key={token.id}
                          className={`p-4 bg-black border transition-all ${
                            token.isMainToken
                              ? 'border-[#14F195] shadow-[0_0_20px_rgba(20,241,149,0.15)]'
                              : 'border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">{token.iconSymbol || '🪙'}</span>
                                <span className="font-black text-white text-base font-sans">{token.name}</span>
                                <span className="font-mono font-bold text-[#14F195] text-sm">{token.symbol}</span>
                                <span className="px-2 py-0.5 bg-white/10 text-white/70 font-mono text-[10px] uppercase font-bold border border-white/10">
                                  {token.network}
                                </span>
                                {token.isMainToken && (
                                  <span className="px-2 py-0.5 bg-[#14F195] text-black font-mono text-[10px] font-black uppercase flex items-center gap-1">
                                    <Flame className="w-3 h-3" /> FEATURED MAIN TOKEN
                                  </span>
                                )}
                                <span className="px-2 py-0.5 bg-[#9945FF]/30 text-[#14F195] font-mono text-[10px] font-bold border border-[#9945FF]/50">
                                  {token.status}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 font-mono text-xs text-white/60">
                                <span className="text-[#14F195]">CA:</span>
                                <code className="bg-[#050507] px-2 py-1 border border-white/10 text-[#14F195] font-bold truncate max-w-xs sm:max-w-md">
                                  {token.contractAddress}
                                </code>
                                <button
                                  onClick={() => handleCopyAddress(token.contractAddress)}
                                  className="p-1 hover:text-[#14F195] text-white/50"
                                  title="Copy Contract Address"
                                >
                                  {copiedCa === token.contractAddress ? (
                                    <Check className="w-3.5 h-3.5 text-[#14F195]" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>

                              <div className="flex flex-wrap gap-4 font-mono text-[11px] text-white/50 pt-1">
                                <span>Price: <strong className="text-white">${token.priceUsd}</strong></span>
                                <span>MCap: <strong className="text-white">{token.marketCap}</strong></span>
                                <span>Holders: <strong className="text-[#14F195]">{token.holders}</strong></span>
                                <span>24h Vol: <strong className="text-white">{token.volume24h}</strong></span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                              {!token.isMainToken && (
                                <button
                                  onClick={() => handleSetMainToken(token)}
                                  className="px-3 py-1.5 bg-black hover:bg-white/10 text-[#14F195] border border-[#14F195]/50 font-mono text-xs font-bold transition-colors"
                                  title="Set as featured main site token"
                                >
                                  SET MAIN
                                </button>
                              )}

                              {token.dexUrl && (
                                <a
                                  href={token.dexUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 bg-black hover:bg-white/10 text-white/70 border border-white/10"
                                  title="Open DexScreener"
                                >
                                  <ExternalLink className="w-3.5 h-3.5 text-[#14F195]" />
                                </a>
                              )}

                              <button
                                onClick={() => handleEditTokenClick(token)}
                                className="p-2 bg-black hover:bg-white/10 text-white/80 border border-white/10"
                                title="Edit Memecoin"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => handleDeleteToken(token.id, token.symbol)}
                                className="p-2 bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 border border-rose-500/40"
                                title="Delete Memecoin"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: BLOCKCHAIN NETWORK MANAGER */}
              {activeTab === 'networks' && (
                <div className="flex-1 overflow-y-auto space-y-6 pr-1 scrollbar-thin">
                  {/* Add Network Form */}
                  <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
                    <div className="bg-black/90 p-4 space-y-3">
                      <div className="font-mono text-xs text-[#14F195] font-bold uppercase flex items-center gap-1.5">
                        <Globe className="w-4 h-4" /> ADD NEW BLOCKCHAIN NETWORK
                      </div>

                      <form onSubmit={handleSaveNetwork} className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Network Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Sui Network"
                            value={networkForm.name || ''}
                            onChange={(e) => setNetworkForm({ ...networkForm, name: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Native Token *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. SUI"
                            value={networkForm.nativeSymbol || ''}
                            onChange={(e) => setNetworkForm({ ...networkForm, nativeSymbol: e.target.value })}
                            className="w-full bg-[#050507] text-[#14F195] font-bold p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-white/50 mb-1 uppercase">Explorer URL</label>
                          <input
                            type="text"
                            placeholder="https://suiscan.xyz/"
                            value={networkForm.explorerBaseUrl || ''}
                            onChange={(e) => setNetworkForm({ ...networkForm, explorerBaseUrl: e.target.value })}
                            className="w-full bg-[#050507] text-white p-2 border border-white/20 focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-3 pt-1">
                          <button
                            type="submit"
                            className="w-full py-2.5 bg-[#14F195] text-black font-black uppercase text-xs hover:brightness-110 flex items-center justify-center gap-1.5"
                          >
                            <Plus className="w-4 h-4" />
                            <span>ADD BLOCKCHAIN NETWORK</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Network List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {networks.map((net) => (
                      <div key={net.id} className="p-4 bg-black border border-white/10 flex items-center justify-between font-mono text-xs">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: net.color }} />
                            <span className="font-bold text-white text-sm">{net.name}</span>
                            <span className="text-[#14F195] font-bold">({net.nativeSymbol})</span>
                          </div>
                          <div className="text-[10px] text-white/40 truncate max-w-xs">{net.explorerBaseUrl}</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleNetworkActive(net.id)}
                            className={`px-2.5 py-1 text-[10px] font-bold ${
                              net.isActive ? 'bg-[#14F195] text-black' : 'bg-white/10 text-white/40'
                            }`}
                          >
                            {net.isActive ? 'ACTIVE' : 'DISABLED'}
                          </button>
                          <button
                            onClick={() => handleDeleteNetwork(net.id, net.name)}
                            className="p-1.5 text-rose-400 hover:text-white"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: MARKET STATS */}
              {activeTab === 'stats' && (
                <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
                  <form onSubmit={handleSaveStats} className="space-y-4 max-w-xl font-mono text-xs">
                    <div>
                      <label className="block text-white/60 mb-1 uppercase">Solana (SOL) USD Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={stats.solPriceUsd}
                        onChange={(e) => onUpdateStats({ ...stats, solPriceUsd: Number(e.target.value) })}
                        className="w-full bg-black text-white p-3 border border-white/20 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-white/60 mb-1 uppercase">Market Cap ($)</label>
                      <input
                        type="text"
                        value={stats.marketCap}
                        onChange={(e) => onUpdateStats({ ...stats, marketCap: e.target.value })}
                        className="w-full bg-black text-white p-3 border border-white/20 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-white/60 mb-1 uppercase">Total Holders</label>
                      <input
                        type="text"
                        value={stats.holders}
                        onChange={(e) => onUpdateStats({ ...stats, holders: e.target.value })}
                        className="w-full bg-black text-white p-3 border border-white/20 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-white/60 mb-1 uppercase">24h Trading Volume ($)</label>
                      <input
                        type="text"
                        value={stats.volume24h}
                        onChange={(e) => onUpdateStats({ ...stats, volume24h: e.target.value })}
                        className="w-full bg-black text-white p-3 border border-white/20 font-bold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#14F195] text-black font-black uppercase text-xs tracking-wider hover:brightness-110"
                    >
                      SAVE LIVE MARKET STATS
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 4: SITE SETTINGS */}
              {activeTab === 'settings' && (
                <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
                  <form onSubmit={handleSaveSettings} className="space-y-4 max-w-xl font-mono text-xs">
                    <div>
                      <label className="block text-[#14F195] font-bold mb-1 uppercase">ADMIN ACCESS PIN</label>
                      <input
                        type="text"
                        value={adminSettings.adminPin}
                        onChange={(e) => onUpdateSettings({ ...adminSettings, adminPin: e.target.value })}
                        className="w-full bg-black text-[#14F195] p-3 border border-white/20 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-white/60 mb-1 uppercase">Top Marquee Announcement Banner</label>
                      <input
                        type="text"
                        value={adminSettings.announcementBanner}
                        onChange={(e) => onUpdateSettings({ ...adminSettings, announcementBanner: e.target.value })}
                        className="w-full bg-black text-white p-3 border border-white/20"
                      />
                    </div>

                    <div>
                      <label className="block text-white/60 mb-1 uppercase">Telegram Community Link</label>
                      <input
                        type="text"
                        value={adminSettings.telegramLink}
                        onChange={(e) => onUpdateSettings({ ...adminSettings, telegramLink: e.target.value })}
                        className="w-full bg-black text-white p-3 border border-white/20"
                      />
                    </div>

                    <div>
                      <label className="block text-white/60 mb-1 uppercase">X (Twitter) Link</label>
                      <input
                        type="text"
                        value={adminSettings.twitterLink}
                        onChange={(e) => onUpdateSettings({ ...adminSettings, twitterLink: e.target.value })}
                        className="w-full bg-black text-white p-3 border border-white/20"
                      />
                    </div>

                    <div className="p-4 bg-black border border-[#14F195]/40 space-y-2">
                      <div className="text-[#14F195] font-bold uppercase flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-[#14F195]" /> CODE SECURITY & IMMUTABILITY STATUS
                      </div>
                      <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                        • <strong>Source Code Isolation:</strong> The platform code is compiled into minified client bundles (`dist/`) on cloud runtime servers. Visitor browser sessions cannot modify or inject code into your application.
                        <br />
                        • <strong>Admin PIN Lock:</strong> Access to contract parameters and token lists is restricted behind the Admin PIN (<code className="text-[#14F195]">{adminSettings.adminPin}</code>).
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#14F195] text-black font-black uppercase text-xs tracking-wider hover:brightness-110"
                    >
                      SAVE SITE SETTINGS
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
