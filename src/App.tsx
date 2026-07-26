import React, { useState, useEffect } from 'react';
import { WalletState, MarketStats, MemecoinToken, BlockchainNetwork, AdminSettings } from './types';
import { getPhantomProvider, fetchRealSolBalance } from './utils/solana';
import {
  loadStoredMemecoins,
  loadStoredNetworks,
  loadStoredAdminSettings,
  saveStoredMemecoins,
  saveStoredNetworks,
  saveStoredAdminSettings,
  getStoredStats,
  saveStoredStats,
} from './utils/adminStore';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DexSwapWidget } from './components/DexSwapWidget';
import { TokenomicsSection } from './components/TokenomicsSection';
import { MemeForgeAi } from './components/MemeForgeAi';
import { CyberTradingBot } from './components/CyberTradingBot';
import { CyberAvatarGenerator } from './components/CyberAvatarGenerator';
import { StakingCalculator } from './components/StakingCalculator';
import { CyberOracleChat } from './components/CyberOracleChat';
import { AnimeLoreSection } from './components/AnimeLoreSection';
import { RoadmapSection } from './components/RoadmapSection';
import { PhantomWalletModal } from './components/PhantomWalletModal';
import { AdminPanelModal } from './components/AdminPanelModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);

  // Admin dynamic state loaded from localStorage
  const [memecoins, setMemecoins] = useState<MemecoinToken[]>(loadStoredMemecoins);
  const [networks, setNetworks] = useState<BlockchainNetwork[]>(loadStoredNetworks);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(loadStoredAdminSettings);

  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    publicKey: null,
    solBalance: 0,
    xxxBalance: 0,
    providerName: null,
    isSimulated: false,
  });

  const [stats, setStats] = useState<MarketStats>(getStoredStats);

  // Sync state changes to storage
  const handleSaveMemecoins = (updated: MemecoinToken[]) => {
    setMemecoins(updated);
    saveStoredMemecoins(updated);
  };

  const handleSaveNetworks = (updated: BlockchainNetwork[]) => {
    setNetworks(updated);
    saveStoredNetworks(updated);
  };

  const handleSaveAdminSettings = (updated: AdminSettings) => {
    setAdminSettings(updated);
    saveStoredAdminSettings(updated);
  };

  const handleSaveStats = (updated: MarketStats) => {
    setStats(updated);
    saveStoredStats(updated);
  };

  // Fetch Live SOL Market Data
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/solana/price');
        if (res.ok) {
          const data = await res.json();
          setStats((prev) => ({
            ...prev,
            solPriceUsd: data.solPriceUsd || prev.solPriceUsd,
            xxxPriceUsd: data.xxxPriceUsd || prev.xxxPriceUsd,
            change24h: data.change24h || prev.change24h,
          }));
        }
      } catch (err) {
        console.warn('Price ticker fetch fallback active');
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 15000);
    return () => clearInterval(interval);
  }, []);

  // Check if Phantom extension is trusted/connected already
  useEffect(() => {
    const provider = getPhantomProvider();
    if (provider) {
      provider
        .connect({ onlyIfTrusted: true })
        .then(async (resp) => {
          const pubKey = resp.publicKey.toString();
          const solBal = await fetchRealSolBalance(pubKey);
          setWallet({
            connected: true,
            publicKey: pubKey,
            solBalance: solBal || 5.25,
            xxxBalance: 1420690,
            providerName: 'Phantom Wallet',
            isSimulated: false,
          });
        })
        .catch(() => {
          // User not trusted yet
        });
    }
  }, []);

  const handleUpdateWalletBalance = (newSol: number, newXxx: number) => {
    setWallet((prev) => ({
      ...prev,
      solBalance: Math.max(0, newSol),
      xxxBalance: Math.max(0, newXxx),
    }));
  };

  const handleSetWalletAvatar = (avatarUrl: string) => {
    setWallet((prev) => ({ ...prev, avatarUrl }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        wallet={wallet}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        solPriceUsd={stats.solPriceUsd}
        announcementText={adminSettings.announcementBanner}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          stats={stats}
          wallet={wallet}
          memecoins={memecoins}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
          onOpenSwap={() => {
            const elem = document.getElementById('swap');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <DexSwapWidget
          wallet={wallet}
          solPriceUsd={stats.solPriceUsd}
          memecoins={memecoins}
          onUpdateWalletBalance={handleUpdateWalletBalance}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
        />

        <CyberTradingBot
          wallet={wallet}
          memecoins={memecoins}
          onUpdateWalletBalance={handleUpdateWalletBalance}
        />

        <TokenomicsSection />

        <MemeForgeAi />

        <CyberAvatarGenerator
          wallet={wallet}
          onSetWalletAvatar={handleSetWalletAvatar}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
        />

        <StakingCalculator
          wallet={wallet}
          onUpdateWalletBalance={handleUpdateWalletBalance}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
        />

        <CyberOracleChat />

        <AnimeLoreSection />

        <RoadmapSection />
      </main>

      {/* Phantom Wallet HUD Modal */}
      <PhantomWalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        wallet={wallet}
        onWalletChange={setWallet}
      />

      {/* Admin Management Panel Modal */}
      <AdminPanelModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        memecoins={memecoins}
        networks={networks}
        adminSettings={adminSettings}
        stats={stats}
        onUpdateMemecoins={handleSaveMemecoins}
        onUpdateNetworks={handleSaveNetworks}
        onUpdateSettings={handleSaveAdminSettings}
        onUpdateStats={handleSaveStats}
      />

      {/* Footer */}
      <Footer onOpenAdminModal={() => setIsAdminModalOpen(true)} />
    </div>
  );
}
