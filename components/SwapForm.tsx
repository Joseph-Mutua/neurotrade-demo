"use client";

import { useCallback, useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { useSwap } from "@/hooks/useSwap";
import type { TokenInfo } from "@/lib/types";

const SLIPPAGE_OPTIONS = [0.5, 1, 2];

export function SwapForm({ tokens }: { tokens: TokenInfo[] }) {
  const { isConnected } = useAccount();
  const [tokenIn, setTokenIn] = useState<TokenInfo>(() => tokens[0] ?? { address: "ETH", symbol: "ETH", name: "Ethereum", decimals: 18 });
  const [tokenOut, setTokenOut] = useState<TokenInfo>(() => tokens[1] ?? { address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", symbol: "USDC", name: "USD Coin", decimals: 6 });
  const [amountIn, setAmountIn] = useState("");
  const [slippage, setSlippage] = useState(1);
  const [simulateResult, setSimulateResult] = useState<{ success: boolean; error?: string } | null>(null);
  const [executeResult, setExecuteResult] = useState<{ success: boolean; error?: string } | null>(null);

  const { simulate, execute, isExecuting } = useSwap(
    tokenIn,
    tokenOut,
    amountIn,
    slippage * 100
  );

  useEffect(() => {
    setSimulateResult(null);
    setExecuteResult(null);
  }, [tokenIn.address, tokenOut.address, amountIn]);

  const handleSimulate = useCallback(async () => {
    setSimulateResult(null);
    const result = await simulate();
    setSimulateResult(result);
  }, [simulate]);

  const handleExecute = useCallback(async () => {
    setExecuteResult(null);
    const result = await execute();
    setExecuteResult(result);
  }, [execute]);

  const disabled = !isConnected || !amountIn || amountIn === "0" || isExecuting;

  return (
    <div className="rounded-2xl border border-[hsl(var(--border))] bg-surface p-6 shadow-lg">
      <h2 className="text-lg font-semibold mb-4">Swap</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[hsl(var(--foreground))]/70 mb-1.5">From</label>
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="decimal"
              placeholder="0.0"
              value={amountIn}
              onChange={(e) => setAmountIn(e.target.value)}
              className="flex-1 rounded-xl border border-[hsl(var(--border))] bg-surface-muted px-4 py-3 font-mono focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <select
              value={tokenIn.address}
              onChange={(e) => {
                const t = tokens.find((x) => x.address === e.target.value);
                if (t) setTokenIn(t);
              }}
              className="rounded-xl border border-[hsl(var(--border))] bg-surface-muted px-3 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-accent min-w-[120px]"
            >
              {tokens.map((t) => (
                <option key={t.address} value={t.address}>
                  {t.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[hsl(var(--foreground))]/70 mb-1.5">To</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="0.0"
              readOnly
              className="flex-1 rounded-xl border border-[hsl(var(--border))] bg-surface-muted/50 px-4 py-3 font-mono text-[hsl(var(--foreground))]/60"
            />
            <select
              value={tokenOut.address}
              onChange={(e) => {
                const t = tokens.find((x) => x.address === e.target.value);
                if (t) setTokenOut(t);
              }}
              className="rounded-xl border border-[hsl(var(--border))] bg-surface-muted px-3 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-accent min-w-[120px]"
            >
              {tokens.map((t) => (
                <option key={t.address} value={t.address}>
                  {t.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[hsl(var(--foreground))]/70 mb-1.5">Slippage (%)</label>
          <div className="flex gap-2">
            {SLIPPAGE_OPTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlippage(s)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  slippage === s
                    ? "bg-accent text-white"
                    : "bg-surface-muted hover:bg-[hsl(var(--border))]"
                }`}
              >
                {s}%
              </button>
            ))}
          </div>
        </div>

        {simulateResult && (
          <div
            className={`rounded-xl px-4 py-3 text-sm ${
              simulateResult.success
                ? "bg-green-500/10 text-green-700 dark:text-green-400"
                : "bg-red-500/10 text-red-600 dark:text-red-400"
            }`}
          >
            {simulateResult.success ? "Simulation succeeded." : simulateResult.error}
          </div>
        )}

        {executeResult && (
          <div
            className={`rounded-xl px-4 py-3 text-sm ${
              executeResult.success
                ? "bg-green-500/10 text-green-700 dark:text-green-400"
                : "bg-red-500/10 text-red-600 dark:text-red-400"
            }`}
          >
            {executeResult.success ? "Transaction submitted." : executeResult.error}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={handleSimulate}
            disabled={disabled}
            className="flex-1 rounded-xl border-2 border-accent py-3 font-medium text-accent hover:bg-accent/10 disabled:opacity-50 disabled:pointer-events-none transition-colors"
          >
            Simulate
          </button>
          <button
            type="button"
            onClick={handleExecute}
            disabled={disabled}
            className="flex-1 rounded-xl bg-accent py-3 font-medium text-white hover:opacity-90 disabled:opacity-50 disabled:pointer-events-none transition-opacity"
          >
            {isExecuting ? "Confirm in wallet…" : "Execute swap"}
          </button>
        </div>
      </div>

      {!isConnected && (
        <p className="mt-4 text-sm text-[hsl(var(--foreground))]/60">Connect a wallet to simulate or execute swaps.</p>
      )}
      {isConnected && tokenIn.address !== "ETH" && amountIn && (
        <p className="mt-3 text-xs text-[hsl(var(--foreground))]/50">
          For token → swap: ensure the router has allowance for {tokenIn.symbol} (approve in your wallet if needed).
        </p>
      )}
    </div>
  );
}
