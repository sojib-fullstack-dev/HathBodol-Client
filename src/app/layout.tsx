import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AiAssistantWidget from "@/components/chat/ai-assistant-widget";
import { Toaster } from "@/components/ui/toast";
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
  title: "HathBodol | Good things, shared",
  description:
    "Discover thoughtful pre-loved finds or pass along something you love on HathBodol, the community marketplace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <AiAssistantWidget />
        <Toaster />
      </body>
    </html>
  );
}
