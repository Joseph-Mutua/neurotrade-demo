export interface TokenInfo {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
}

export interface SwapParams {
  tokenInAddress: string;
  tokenOutAddress: string;
  amountIn: string;
  amountOutMin: string;
  /** Path for router: [tokenIn, ..., tokenOut]. Use WETH for native ETH. */
  path: `0x${string}`[];
  deadline: bigint;
}
