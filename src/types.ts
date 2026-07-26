export interface WalletState {
  connected: boolean;
  publicKey: string | null;
  solBalance: number;
  xxxBalance: number;
  providerName: string | null;
  isSimulated?: boolean;
  avatarUrl?: string;
}

export interface MarketStats {
  solPriceUsd: number;
  change24h: number;
  xxxPriceUsd: string;
  xxxPriceSol: number;
  marketCap: string;
  holders: string;
  volume24h: string;
}

export interface TokenomicsItem {
  label: string;
  percentage: number;
  amount: string;
  color: string;
  description: string;
  iconName: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeline: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  points: string[];
}

export interface MemeOutput {
  title: string;
  slogan: string;
  loreSnippet: string;
  hashtags: string[];
  characterDialogue: string;
}

export interface CharacterBio {
  id: string;
  name: string;
  role: string;
  quote: string;
  bio: string;
  stats: {
    power: number;
    cyberLevel: number;
    diamondHands: number;
  };
  avatarUrl?: string;
}

export interface MemecoinToken {
  id: string;
  name: string;
  symbol: string;
  contractAddress: string;
  network: string; // e.g. "Solana", "Ethereum", "BNB Chain", "Base", "Arbitrum", "TON", "Sui"
  priceUsd: string;
  marketCap: string;
  holders: string;
  volume24h: string;
  decimals: number;
  status: 'Live' | 'Presale' | 'Trending' | 'Airdrop';
  isMainToken?: boolean;
  dexUrl?: string;
  explorerUrl?: string;
  description?: string;
  iconSymbol?: string;
}

export interface BlockchainNetwork {
  id: string;
  name: string;
  nativeSymbol: string;
  chainId: string;
  explorerBaseUrl: string;
  rpcUrl?: string;
  color: string;
  isActive: boolean;
}

export interface AdminSettings {
  adminPin: string;
  announcementBanner: string;
  telegramLink: string;
  twitterLink: string;
  dexScreenerLink: string;
}
