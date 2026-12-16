import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Organiza Doc",
  description: "Organização inteligente de documentos PDF por pessoa e categoria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
