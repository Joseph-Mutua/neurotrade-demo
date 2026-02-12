import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "NeuroTrade — Token Swap",
  description: "Connect wallet and swap tokens on Ethereum",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
