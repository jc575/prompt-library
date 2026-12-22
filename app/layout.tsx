import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import EcosystemFooter from "@/components/EcosystemFooter";
import { getEcosystem } from "@/lib/ecosystem";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "JC | Prompts", template: "%s · JC | Prompts" },
  description: "A personal prompt library and a Second Brain Kit for design work.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { mapUrl, surfaces } = await getEcosystem();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <EcosystemFooter mapUrl={mapUrl} surfaces={surfaces} />
      </body>
    </html>
  );
}
