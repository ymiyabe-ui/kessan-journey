import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import { Backdrop } from "@/components/common/Backdrop";

const sans = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const serif = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "決算書の旅 ─ 物語で学ぶ決算書の読み方",
  description:
    "新米M&Aアドバイザーになって、町工場の事業承継の物語を進めながら、決算書の読み方を学ぶ学習アプリ。入口は家計とお店のたとえ、最後はM&Aの値付けの目線まで。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060a17",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <ProgressProvider>
          <Backdrop />
          {children}
        </ProgressProvider>
      </body>
    </html>
  );
}
