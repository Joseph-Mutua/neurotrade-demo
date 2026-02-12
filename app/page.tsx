"use client";

import { useCallback, useEffect, useState } from "react";
import { ConnectWallet } from "@/components/ConnectWallet";
import { SwapForm } from "@/components/SwapForm";
import type { TokenInfo } from "@/lib/types";

export default function Home() {
  const [tokens, setTokens] = useState<TokenInfo[]>([]);

  const fetchTokens = useCallback(async () => {
    try {
      const res = await fetch("/api/tokens");
      if (res.ok) {
        const data = await res.json();
        setTokens(Array.isArray(data) ? data : []);
      }
    } catch {
      setTokens([]);
    }
  }, []);

  useEffect(() => {
    fetchTokens();
  }, [fetchTokens]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <header className="flex flex-col items-center gap-4">
          <h1 className="text-2xl font-bold tracking-tight">NeuroTrade</h1>
          <p className="text-sm text-[hsl(var(--foreground))]/70">Connect your wallet and swap tokens</p>
          <ConnectWallet />
        </header>

        <SwapForm tokens={tokens.length > 0 ? tokens : defaultTokens} />
      </div>
    </main>
  );
}

const defaultTokens: TokenInfo[] = [
  { address: "ETH", symbol: "ETH", name: "Ethereum", decimals: 18 },
  {
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
  },
];
