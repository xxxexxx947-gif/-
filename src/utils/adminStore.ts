import { MemecoinToken, BlockchainNetwork, AdminSettings, MarketStats } from '../types';

export const DEFAULT_NETWORKS: BlockchainNetwork[] = [
  {
    id: 'solana',
    name: 'Solana',
    nativeSymbol: 'SOL',
    chainId: 'solana-mainnet',
    explorerBaseUrl: 'https://solscan.io/token/',
    color: '#14F195',
    isActive: true,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    nativeSymbol: 'ETH',
    chainId: '1',
    explorerBaseUrl: 'https://etherscan.io/token/',
    color: '#627EEA',
    isActive: true,
  },
  {
    id: 'bsc',
    name: 'BNB Smart Chain',
    nativeSymbol: 'BNB',
    chainId: '56',
    explorerBaseUrl: 'https://bscscan.com/token/',
    color: '#F3BA2F',
    isActive: true,
  },
  {
    id: 'base',
    name: 'Base Chain',
    nativeSymbol: 'ETH',
    chainId: '8453',
    explorerBaseUrl: 'https://basescan.org/token/',
    color: '#0052FF',
    isActive: true,
  },
  {
    id: 'arbitrum',
    name: 'Arbitrum One',
    nativeSymbol: 'ETH',
    chainId: '42161',
    explorerBaseUrl: 'https://arbiscan.io/token/',
    color: '#28A0F0',
    isActive: true,
  },
  {
    id: 'ton',
    name: 'TON Network',
    nativeSymbol: 'TON',
    chainId: 'ton-mainnet',
    explorerBaseUrl: 'https://tonviewer.com/',
    color: '#0098EA',
    isActive: true,
  },
  {
    id: 'sui',
    name: 'Sui Network',
    nativeSymbol: 'SUI',
    chainId: 'sui-mainnet',
    explorerBaseUrl: 'https://suiscan.xyz/mainnet/coin/',
    color: '#4CA2FF',
    isActive: true,
  },
];

export const DEFAULT_MEMECOINS: MemecoinToken[] = [
  {
    id: 'token-xxx',
    name: 'NeoSol Anime',
    symbol: '$XXX',
    contractAddress: '7xKXtg2CW87d97TXJSDp15X7fK4X2Y4X3Y4X5X6X7X8X',
    network: 'Solana',
    priceUsd: '0.000077',
    marketCap: '$42,069,000',
    holders: '13,370',
    volume24h: '$12,450,800',
    decimals: 9,
    status: 'Live',
    isMainToken: true,
    dexUrl: 'https://dexscreener.com/solana',
    explorerUrl: 'https://solscan.io/token/7xKXtg2CW87d97TXJSDp15X7fK4X2Y4X3Y4X5X6X7X8X',
    description: 'Official Cyberpunk Anime Memecoin on Solana Mainnet. 100% LP burned, zero tax.',
    iconSymbol: '⚡',
  },
  {
    id: 'token-pepesol',
    name: 'Pepe Solana',
    symbol: '$PEPESOL',
    contractAddress: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm',
    network: 'Solana',
    priceUsd: '0.000012',
    marketCap: '$18,500,000',
    holders: '8,420',
    volume24h: '$4,120,000',
    decimals: 9,
    status: 'Trending',
    dexUrl: 'https://dexscreener.com/solana',
    explorerUrl: 'https://solscan.io/token/EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm',
    description: 'The green frog mascot adapted for ultra-fast Solana DEX swaps.',
    iconSymbol: '🐸',
  },
  {
    id: 'token-pepeeth',
    name: 'Pepe Original',
    symbol: '$PEPE',
    contractAddress: '0x6982508145454Ce325dDbE47a25d4ec3d2311933',
    network: 'Ethereum',
    priceUsd: '0.0000094',
    marketCap: '$3,950,000,000',
    holders: '240,000',
    volume24h: '$450,000,000',
    decimals: 18,
    status: 'Live',
    dexUrl: 'https://dexscreener.com/ethereum',
    explorerUrl: 'https://etherscan.io/token/0x6982508145454Ce325dDbE47a25d4ec3d2311933',
    description: 'The most memeable memecoin in existence on Ethereum network.',
    iconSymbol: '👑',
  },
  {
    id: 'token-brett',
    name: 'Brett Base',
    symbol: '$BRETT',
    contractAddress: '0x532f27101965dd16442E59d40670FaF5eBB142E4',
    network: 'Base Chain',
    priceUsd: '0.084',
    marketCap: '$840,000,000',
    holders: '95,000',
    volume24h: '$32,000,000',
    decimals: 18,
    status: 'Trending',
    dexUrl: 'https://dexscreener.com/base',
    explorerUrl: 'https://basescan.org/token/0x532f27101965dd16442E59d40670FaF5eBB142E4',
    description: 'Bases blue mascot and premier memecoin on Coinbase L2.',
    iconSymbol: '🔵',
  },
  {
    id: 'token-babydoge',
    name: 'Baby Doge BSC',
    symbol: '$BABYDOGE',
    contractAddress: '0xc748673057861a797275CD8A068AbB95A902e8de',
    network: 'BNB Smart Chain',
    priceUsd: '0.0000000018',
    marketCap: '$260,000,000',
    holders: '1,750,000',
    volume24h: '$8,900,000',
    decimals: 9,
    status: 'Live',
    dexUrl: 'https://dexscreener.com/bsc',
    explorerUrl: 'https://bscscan.com/token/0xc748673057861a797275CD8A068AbB95A902e8de',
    description: 'Community token on BNB Chain with hyper-deflationary mechanics.',
    iconSymbol: '🐕',
  },
  {
    id: 'token-suicat',
    name: 'Sui CyberCat',
    symbol: '$SUICAT',
    contractAddress: '0x2::sui::SUI_CYBER_CAT_MEMECOIN_V2',
    network: 'Sui Network',
    priceUsd: '0.0042',
    marketCap: '$12,300,000',
    holders: '14,200',
    volume24h: '$1,850,000',
    decimals: 9,
    status: 'Presale',
    dexUrl: 'https://dexscreener.com/sui',
    explorerUrl: 'https://suiscan.xyz/mainnet/coin/0x2::sui::SUI_CYBER_CAT_MEMECOIN_V2',
    description: 'High-speed anime cat meme token built on Move language Sui chain.',
    iconSymbol: '🐱',
  },
  {
    id: 'token-fish-ton',
    name: 'Ton Fish',
    symbol: '$FISH',
    contractAddress: 'EQATC_2b2_2b2_2b2_2b2_2b2_2b2_2b2_2b2_2b2_2b2',
    network: 'TON Network',
    priceUsd: '0.000045',
    marketCap: '$9,100,000',
    holders: '32,000',
    volume24h: '$1,200,000',
    decimals: 9,
    status: 'Airdrop',
    dexUrl: 'https://dexscreener.com/ton',
    explorerUrl: 'https://tonviewer.com/',
    description: 'First viral social memecoin integrated inside Telegram TON ecosystem.',
    iconSymbol: '🐟',
  },
];

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  adminPin: '1337',
  announcementBanner: '🔥 ADMIN MODE ENABLED // ADD MEMECOINS FROM ANY CHAIN (SOLANA, ETHEREUM, BASE, TON, SUI, BNB)',
  telegramLink: 'https://t.me',
  twitterLink: 'https://x.com',
  dexScreenerLink: 'https://dexscreener.com',
};

// Storage keys
const MEMECOINS_KEY = 'neosol_memecoins_list_v1';
const NETWORKS_KEY = 'neosol_networks_list_v1';
const SETTINGS_KEY = 'neosol_admin_settings_v1';
const STATS_KEY = 'neosol_market_stats_v1';

export function getStoredMemecoins(): MemecoinToken[] {
  try {
    const raw = localStorage.getItem(MEMECOINS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse memecoins from storage', e);
  }
  saveMemecoins(DEFAULT_MEMECOINS);
  return DEFAULT_MEMECOINS;
}

export function saveMemecoins(tokens: MemecoinToken[]): void {
  try {
    localStorage.setItem(MEMECOINS_KEY, JSON.stringify(tokens));
  } catch (e) {
    console.error('Failed to save memecoins', e);
  }
}

export function getStoredNetworks(): BlockchainNetwork[] {
  try {
    const raw = localStorage.getItem(NETWORKS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse networks from storage', e);
  }
  saveNetworks(DEFAULT_NETWORKS);
  return DEFAULT_NETWORKS;
}

export function saveNetworks(networks: BlockchainNetwork[]): void {
  try {
    localStorage.setItem(NETWORKS_KEY, JSON.stringify(networks));
  } catch (e) {
    console.error('Failed to save networks', e);
  }
}

export function getStoredAdminSettings(): AdminSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse settings', e);
  }
  saveAdminSettings(DEFAULT_ADMIN_SETTINGS);
  return DEFAULT_ADMIN_SETTINGS;
}

export function saveAdminSettings(settings: AdminSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save admin settings', e);
  }
}

export function getStoredMarketStats(): MarketStats | null {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse market stats', e);
  }
  return null;
}

export function saveMarketStats(stats: MarketStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save market stats', e);
  }
}

export function resetAdminDataToDefaults(): void {
  saveMemecoins(DEFAULT_MEMECOINS);
  saveNetworks(DEFAULT_NETWORKS);
  saveAdminSettings(DEFAULT_ADMIN_SETTINGS);
  localStorage.removeItem(STATS_KEY);
}

export const loadStoredMemecoins = getStoredMemecoins;
export const saveStoredMemecoins = saveMemecoins;

export const loadStoredNetworks = getStoredNetworks;
export const saveStoredNetworks = saveNetworks;

export const loadStoredAdminSettings = getStoredAdminSettings;
export const saveStoredAdminSettings = saveAdminSettings;

export const getStoredStats = (): MarketStats => {
  return getStoredMarketStats() || {
    solPriceUsd: 184.50,
    change24h: 8.42,
    xxxPriceUsd: "0.000077",
    xxxPriceSol: 0.00042,
    marketCap: "$42,069,000",
    holders: "13,370",
    volume24h: "$12,450,800",
  };
};
export const saveStoredStats = saveMarketStats;
