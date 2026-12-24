import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Painel LUNA", template: "%s · Painel LUNA" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
