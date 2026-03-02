import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Noto_Sans_TC } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Moon } from "lucide-react";

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-tc",
});

export const metadata: Metadata = {
  title: "茶道事典百科",
  description: "日本抹茶茶道學習第一站。茶杓銘、季語、家元等必備術語日文念法通通有，分門別類簡單好查詢，圖文介紹好理解。茶道事典百科－Chadopedia分享給您最正確的日式茶道知識與風雅趣聞。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body
        className={`${notoSansTC.variable} font-sans antialiased text-[#100F0F] bg-[#E9E7E7]`}
      >
        <div className="flex min-h-screen">
          <Sidebar />

          <div className="flex-1 flex flex-col relative w-full lg:w-auto">
            {/* Minimal Top Header placeholder */}
            <header className="h-[64px] bg-[#D3CFCF]/80 backdrop-blur-sm sticky top-0 z-50 flex items-center justify-between px-6 lg:px-8 shadow-sm">
              <div className="text-xl font-bold tracking-widest text-[#100F0F]">茶道事典百科</div>
              <button aria-label="Toggle Theme" className="p-2 rounded-full hover:bg-black/5 transition-colors">
                <Moon className="w-6 h-6 text-[#100F0F]" />
              </button>
            </header>

            <main className="flex-1 px-8 py-8 lg:px-16 lg:py-12 w-full max-w-[1200px] mx-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
