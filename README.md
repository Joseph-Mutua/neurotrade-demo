# NeuroTrade — Web3 Token Swap

A simple Web3 app to connect a wallet, set swap parameters, and **simulate** or **execute** token swaps (Uniswap V2 Router).

## Stack

- **Next.js 14** (App Router)
- **React 18**
- **wagmi** + **viem** (wallet connection and contract calls)
- **Tailwind CSS**

## Features

- **Connect wallet** — Injected provider (e.g. MetaMask)
- **Token swap parameters** — From/To token, amount, slippage
- **Simulate** — Dry-run swap via `simulateContract` (no broadcast)
- **Execute** — Send swap transaction via Uniswap V2 Router
- **API** — `GET /api/tokens` returns a curated token list

## Step-by-step: How to start the project

### 1. Prerequisites

- **Node.js** 18.x or later ([nodejs.org](https://nodejs.org))
- **npm** (comes with Node.js)
- A code editor (e.g. VS Code, Cursor)

### 2. Open the project folder

In a terminal (PowerShell, Command Prompt, or your IDE terminal), go to the project root:

```bash
cd ~/NeuroTrade
```

### 3. Install dependencies

From the project root, run:

```bash
npm install
```

Wait until it finishes. This installs Next.js, React, wagmi, viem, Tailwind, and the rest of the dependencies.

### 4. Start the development server

Run:

```bash
npm run dev
```

You should see something like:

```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

### 5. Open the app in your browser

- Go to **http://localhost:3000**
- You should see the NeuroTrade page with “Connect” and the swap form.

### 6. Use the app

1. Click **your wallet name** (e.g. “MetaMask”) to connect. Approve the connection in your wallet.
2. Choose **From** and **To** tokens and enter an **amount**.
3. Click **Simulate** to dry-run the swap, or **Execute swap** to send a real transaction (mainnet).

### Optional: Build for production

```bash
npm run build
npm start
```

Then open http://localhost:3000 again (production server).

## Troubleshooting: `npm install` ENOTEMPTY

If you see **`ENOTEMPTY: directory not empty`** (often in `node_modules\abitype\...`), do a clean reinstall:

1. **Close** Cursor/VS Code (or any terminal using this folder) so nothing locks files.
2. Open a **new** PowerShell or Command Prompt and go to the project:
   ```powershell
   cd D:\WORK\NeuroTrade
   ```
3. Remove `node_modules` and the lockfile:
   ```powershell
   Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
   Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
   ```
4. If step 3 fails (e.g. “directory not empty”), try:
   - Deleting the **`node_modules`** folder in File Explorer (right‑click → Delete), or
   - Running PowerShell **as Administrator** and repeating step 3.
5. Install again:
   ```powershell
   npm install
   ```
6. Start the app:
   ```powershell
   npm run dev
   ```

## Project layout

- `app/` — Next.js App Router (layout, page, API)
- `app/api/tokens/route.ts` — Token list endpoint
- `components/` — ConnectWallet, SwapForm, Providers
- `hooks/useSwap.ts` — Swap simulation and execution
- `lib/` — wagmi config, contract ABIs, swap helpers, types

## Chains

Configured for **Ethereum mainnet** and **Sepolia**. Swap contract is Uniswap V2 Router on mainnet; use a Sepolia DEX router if testing on Sepolia.

## Notes

- For **token → ETH** or **token → token** swaps, ensure the router has **allowance** for the source token (approve in your wallet or a separate approval flow).
- **Simulate** checks that the swap would succeed; **Execute** prompts the user to sign and send the transaction.
