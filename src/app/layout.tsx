import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "MEU CEUMA 2.0 — Universidade Ceuma", template: "%s · MEU CEUMA 2.0" },
  description: "Tudo o que você precisa durante sua vida acadêmica: serviços, documentos, financeiro, biblioteca e atendimento da Universidade Ceuma.",
  applicationName: "MEU CEUMA 2.0",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#06155a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
