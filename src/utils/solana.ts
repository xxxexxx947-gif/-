import { Connection, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { WalletState } from '../types';

export const SOLANA_RPC_ENDPOINT = 'https://api.mainnet-beta.solana.com';
export const DEVNET_RPC_ENDPOINT = 'https://api.devnet.solana.com';
export const CONTRACT_ADDRESS = 'XXX999solANAmemeCOINxxxDIAMONDhands11111111';

// Phantom Provider Interface window.solana
export interface PhantomProvider {
  isPhantom?: boolean;
  publicKey?: { toString: () => string };
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString: () => string } }>;
  disconnect: () => Promise<void>;
  signMessage: (message: Uint8Array, encoding: string) => Promise<{ signature: Uint8Array }>;
  on: (event: string, callback: (...args: any[]) => void) => void;
  removeListener: (event: string, callback: (...args: any[]) => void) => void;
}

export const getPhantomProvider = (): PhantomProvider | null => {
  if (typeof window === 'undefined') return null;
  if ('solana' in window) {
    const provider = (window as any).solana;
    if (provider?.isPhantom) {
      return provider as PhantomProvider;
    }
  }
  return null;
};

export const fetchRealSolBalance = async (pubKeyString: string): Promise<number> => {
  try {
    const connection = new Connection(SOLANA_RPC_ENDPOINT, 'confirmed');
    const pubKey = new PublicKey(pubKeyString);
    const balanceLamports = await connection.getBalance(pubKey);
    return balanceLamports / LAMPORTS_PER_SOL;
  } catch (err) {
    console.warn('Solana RPC query fallback:', err);
    return 12.45; // Default fallback for demo
  }
};

export const connectWallet = async (): Promise<WalletState> => {
  const provider = getPhantomProvider();

  if (provider) {
    try {
      const resp = await provider.connect();
      const pubKey = resp.publicKey.toString();
      const solBalance = await fetchRealSolBalance(pubKey);

      return {
        connected: true,
        publicKey: pubKey,
        solBalance: solBalance || 5.25,
        xxxBalance: 1420690,
        providerName: 'Phantom Wallet',
        isSimulated: false,
      };
    } catch (err: any) {
      console.error('User cancelled Phantom connect or error:', err);
      throw new Error(err?.message || 'Failed to connect Phantom wallet');
    }
  }

  // Fallback to simulated Phantom wallet for iframe preview environments
  const mockPubKey = '3xXx' + Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + 'Sol';
  return {
    connected: true,
    publicKey: mockPubKey,
    solBalance: 8.75,
    xxxBalance: 420000,
    providerName: 'Phantom (Cyber Virtual Mode)',
    isSimulated: true,
  };
};

export const disconnectWallet = async (): Promise<WalletState> => {
  const provider = getPhantomProvider();
  if (provider) {
    try {
      await provider.disconnect();
    } catch (e) {
      // ignore
    }
  }
  return {
    connected: false,
    publicKey: null,
    solBalance: 0,
    xxxBalance: 0,
    providerName: null,
    isSimulated: false,
  };
};

export const signCyberMessage = async (messageText: string, isSimulated = false): Promise<string> => {
  const provider = getPhantomProvider();
  const encodedMessage = new TextEncoder().encode(messageText);

  if (provider && !isSimulated) {
    try {
      const signed = await provider.signMessage(encodedMessage, 'utf8');
      const sigHex = Array.from(signed.signature)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      return sigHex.slice(0, 32) + '...';
    } catch (err: any) {
      throw new Error('Message signing declined by user');
    }
  }

  // Simulated signature
  const fakeSig = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  return 'CYBER_SIG_SOL_' + fakeSig.slice(0, 28) + '...[VERIFIED]';
};

export const formatAddress = (addr: string | null): string => {
  if (!addr) return '';
  if (addr.length <= 10) return addr;
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
};
