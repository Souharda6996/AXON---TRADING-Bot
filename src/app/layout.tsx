import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AXON — AI Trading Bot Platform",
  description: "Trade smarter. Sleep better. AX explains every trade, protects you from macro events, and learns your style.",
  keywords: ["trading bot", "crypto trading", "AI trading", "algorithmic trading", "AXON"],
  openGraph: {
    title: "AXON — AI Trading Bot Platform",
    description: "Trade smarter. Sleep better.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
