import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from './providers';
import DevTools from '@/components/dev/DevTools';
import { Toaster } from '@/lib/toast';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ranking Category - 커뮤니티 랭킹 플랫폼",
  description: "카테고리별로 게시물을 등록하고 평가하여 최고의 콘텐츠를 찾아보세요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
          <DevTools />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
