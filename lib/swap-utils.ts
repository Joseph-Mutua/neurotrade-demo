import { parseUnits } from "viem";
import { WETH_ADDRESS } from "./contracts";
import type { TokenInfo } from "./types";

const NATIVE = "ETH";

/** Build Uniswap V2 path. Use WETH for native ETH. */
export function buildPath(
  tokenInAddress: string,
  tokenOutAddress: string
): `0x${string}`[] {
  const weth = WETH_ADDRESS as `0x${string}`;
  const inAddr = tokenInAddress as `0x${string}`;
  const outAddr = tokenOutAddress as `0x${string}`;

  if (tokenInAddress === NATIVE && tokenOutAddress === NATIVE) return [weth, weth];
  if (tokenInAddress === NATIVE) return [weth, outAddr];
  if (tokenOutAddress === NATIVE) return [inAddr, weth];
  return [inAddr, weth, outAddr];
}

/** Resolve token address: "ETH" -> WETH for path/contract, else return as-is */
export function resolveTokenAddress(token: string): `0x${string}` {
  if (token === NATIVE) return WETH_ADDRESS as `0x${string}`;
  return token as `0x${string}`;
}

export function parseAmount(amount: string, decimals: number): bigint {
  if (!amount || amount === ".") return 0n;
  try {
    return parseUnits(amount, decimals);
  } catch {
    return 0n;
  }
}

export function getTokenByAddress(
  address: string,
  tokens: TokenInfo[]
): TokenInfo | undefined {
  if (address === NATIVE) {
    return { address: NATIVE, symbol: "ETH", name: "Ethereum", decimals: 18 };
  }
  return tokens.find((t) => t.address.toLowerCase() === address.toLowerCase());
}
