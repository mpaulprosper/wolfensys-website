import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WolfenSys Axis | Auditable Trading Infrastructure",
  description:
    "WolfenSys Axis is deterministic trading infrastructure focused on risk control, restart-safe recovery, auditability, and controlled Binance testnet validation.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
