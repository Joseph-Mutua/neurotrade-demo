"use client";

import { useCallback, useMemo } from "react";
import { useAccount, usePublicClient, useWriteContract } from "wagmi";
import {
  UNISWAP_V2_ROUTER_ADDRESS,
  uniswapV2RouterAbi,
} from "@/lib/contracts";
import { buildPath, parseAmount } from "@/lib/swap-utils";
import type { TokenInfo } from "@/lib/types";

const DEADLINE_MINUTES = 20;

export function useSwap(
  tokenIn: TokenInfo,
  tokenOut: TokenInfo,
  amountInRaw: string,
  slippageBps: number
) {
  const { address: userAddress } = useAccount();
  const publicClient = usePublicClient();
  const { writeContractAsync, isPending: isWritePending } = useWriteContract();

  const amountIn = useMemo(
    () => parseAmount(amountInRaw, tokenIn.decimals),
    [amountInRaw, tokenIn.decimals]
  );

  const path = useMemo(
    () => buildPath(tokenIn.address, tokenOut.address),
    [tokenIn.address, tokenOut.address]
  );

  const deadline = useMemo(
    () => BigInt(Math.floor(Date.now() / 1000) + DEADLINE_MINUTES * 60),
    []
  );

  const isEthIn = tokenIn.address === "ETH";
  const isEthOut = tokenOut.address === "ETH";

  const simulate = useCallback(async () => {
    if (!publicClient || !userAddress || amountIn === 0n) {
      return { success: false as const, error: "Missing params or zero amount" };
    }

    try {
      if (isEthIn) {
        await publicClient.simulateContract({
          address: UNISWAP_V2_ROUTER_ADDRESS,
          abi: uniswapV2RouterAbi,
          functionName: "swapExactETHForTokens",
          args: [0n, path, userAddress as `0x${string}`, deadline],
          value: amountIn,
          account: userAddress as `0x${string}`,
        });
      } else if (isEthOut) {
        await publicClient.simulateContract({
          address: UNISWAP_V2_ROUTER_ADDRESS,
          abi: uniswapV2RouterAbi,
          functionName: "swapExactTokensForETH",
          args: [amountIn, 0n, path, userAddress as `0x${string}`, deadline],
          account: userAddress as `0x${string}`,
        });
      } else {
        await publicClient.simulateContract({
          address: UNISWAP_V2_ROUTER_ADDRESS,
          abi: uniswapV2RouterAbi,
          functionName: "swapExactTokensForTokens",
          args: [amountIn, 0n, path, userAddress as `0x${string}`, deadline],
          account: userAddress as `0x${string}`,
        });
      }
      return { success: true as const };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Simulation failed";
      return { success: false as const, error: message };
    }
  }, [
    publicClient,
    userAddress,
    amountIn,
    isEthIn,
    isEthOut,
    path,
    deadline,
  ]);

  const execute = useCallback(async () => {
    if (!userAddress || amountIn === 0n) {
      return { success: false as const, error: "Missing params or zero amount" };
    }

    try {
      if (isEthIn) {
        await writeContractAsync({
          address: UNISWAP_V2_ROUTER_ADDRESS,
          abi: uniswapV2RouterAbi,
          functionName: "swapExactETHForTokens",
          args: [0n, path, userAddress as `0x${string}`, deadline],
          value: amountIn,
        });
      } else if (isEthOut) {
        await writeContractAsync({
          address: UNISWAP_V2_ROUTER_ADDRESS,
          abi: uniswapV2RouterAbi,
          functionName: "swapExactTokensForETH",
          args: [amountIn, 0n, path, userAddress as `0x${string}`, deadline],
        });
      } else {
        await writeContractAsync({
          address: UNISWAP_V2_ROUTER_ADDRESS,
          abi: uniswapV2RouterAbi,
          functionName: "swapExactTokensForTokens",
          args: [amountIn, 0n, path, userAddress as `0x${string}`, deadline],
        });
      }
      return { success: true as const };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Transaction failed";
      return { success: false as const, error: message };
    }
  }, [
    userAddress,
    amountIn,
    isEthIn,
    isEthOut,
    path,
    deadline,
    writeContractAsync,
  ]);

  return {
    simulate,
    execute,
    isExecuting: isWritePending,
    path,
    deadline,
  };
}
